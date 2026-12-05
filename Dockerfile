# syntax=docker/dockerfile:1

# ---- 构建阶段：装依赖 + 跑测试 + 产出数据与 js/kb-lib.js ----
FROM node:24-alpine AS build
WORKDIR /app

# 先复制清单，利用层缓存：只要 package-lock.json 没变就不重装依赖
COPY package.json package-lock.json ./
RUN npm ci

# 再复制源码与源数据
COPY tsconfig.json tsconfig.build.json ./
COPY src ./src
COPY tests ./tests
COPY build-words.mjs build-quiz.mjs build-kb.mjs ./
COPY words-data ./words-data
COPY quiz-data ./quiz-data
COPY knowledge-bank ./knowledge-bank

# 数据完整性测试要读编译后的 quiz.json / knowledge.json，必须先 build 再 check
RUN npm run build && npm run check

# ---- 运行阶段：只要 nginx + 静态文件，镜像小、无 Node 运行时 ----
FROM nginx:1.27-alpine AS runtime

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf

WORKDIR /usr/share/nginx/html

# 页面本体 + 依赖的静态资源
COPY index.html ./
COPY js ./js

# 用构建产物覆盖仓库里的编译文件，保证镜像内容与源数据一致
COPY --from=build /app/words.json /app/words.bundle.js ./
COPY --from=build /app/quiz.json /app/quiz.bundle.js ./
COPY --from=build /app/knowledge.json /app/knowledge.bundle.js ./
COPY --from=build /app/js/kb-lib.js ./js/kb-lib.js

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
