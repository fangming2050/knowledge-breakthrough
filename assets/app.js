(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) return;
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) processPreload(link);
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") continue;
      for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep) return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
var jsxRuntime = { exports: {} };
var reactJsxRuntime_production = {};
var hasRequiredReactJsxRuntime_production;
function requireReactJsxRuntime_production() {
  if (hasRequiredReactJsxRuntime_production) return reactJsxRuntime_production;
  hasRequiredReactJsxRuntime_production = 1;
  var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment");
  function jsxProd(type, config, maybeKey) {
    var key = null;
    void 0 !== maybeKey && (key = "" + maybeKey);
    void 0 !== config.key && (key = "" + config.key);
    if ("key" in config) {
      maybeKey = {};
      for (var propName in config)
        "key" !== propName && (maybeKey[propName] = config[propName]);
    } else maybeKey = config;
    config = maybeKey.ref;
    return {
      $$typeof: REACT_ELEMENT_TYPE,
      type,
      key,
      ref: void 0 !== config ? config : null,
      props: maybeKey
    };
  }
  reactJsxRuntime_production.Fragment = REACT_FRAGMENT_TYPE;
  reactJsxRuntime_production.jsx = jsxProd;
  reactJsxRuntime_production.jsxs = jsxProd;
  return reactJsxRuntime_production;
}
var hasRequiredJsxRuntime;
function requireJsxRuntime() {
  if (hasRequiredJsxRuntime) return jsxRuntime.exports;
  hasRequiredJsxRuntime = 1;
  {
    jsxRuntime.exports = requireReactJsxRuntime_production();
  }
  return jsxRuntime.exports;
}
var jsxRuntimeExports = requireJsxRuntime();
var react = { exports: {} };
var react_production = {};
var hasRequiredReact_production;
function requireReact_production() {
  if (hasRequiredReact_production) return react_production;
  hasRequiredReact_production = 1;
  var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = /* @__PURE__ */ Symbol.for("react.view_transition"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
  function getIteratorFn(maybeIterable) {
    if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
    maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
    return "function" === typeof maybeIterable ? maybeIterable : null;
  }
  var ReactNoopUpdateQueue = {
    isMounted: function() {
      return false;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, assign = Object.assign, emptyObject = {};
  function Component(props, context, updater) {
    this.props = props;
    this.context = context;
    this.refs = emptyObject;
    this.updater = updater || ReactNoopUpdateQueue;
  }
  Component.prototype.isReactComponent = {};
  Component.prototype.setState = function(partialState, callback) {
    if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, partialState, callback, "setState");
  };
  Component.prototype.forceUpdate = function(callback) {
    this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
  };
  function ComponentDummy() {
  }
  ComponentDummy.prototype = Component.prototype;
  function PureComponent(props, context, updater) {
    this.props = props;
    this.context = context;
    this.refs = emptyObject;
    this.updater = updater || ReactNoopUpdateQueue;
  }
  var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
  pureComponentPrototype.constructor = PureComponent;
  assign(pureComponentPrototype, Component.prototype);
  pureComponentPrototype.isPureReactComponent = true;
  var isArrayImpl = Array.isArray;
  function noop() {
  }
  var ReactSharedInternals = { H: null, A: null, T: null, S: null }, hasOwnProperty = Object.prototype.hasOwnProperty;
  function ReactElement(type, key, props) {
    var refProp = props.ref;
    return {
      $$typeof: REACT_ELEMENT_TYPE,
      type,
      key,
      ref: void 0 !== refProp ? refProp : null,
      props
    };
  }
  function cloneAndReplaceKey(oldElement, newKey) {
    return ReactElement(oldElement.type, newKey, oldElement.props);
  }
  function isValidElement(object) {
    return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
  }
  function escape(key) {
    var escaperLookup = { "=": "=0", ":": "=2" };
    return "$" + key.replace(/[=:]/g, function(match) {
      return escaperLookup[match];
    });
  }
  var userProvidedKeyEscapeRegex = /\/+/g;
  function getElementKey(element, index) {
    return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
  }
  function resolveThenable(thenable) {
    switch (thenable.status) {
      case "fulfilled":
        return thenable.value;
      case "rejected":
        throw thenable.reason;
      default:
        switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(
          function(fulfilledValue) {
            "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
          },
          function(error) {
            "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
          }
        )), thenable.status) {
          case "fulfilled":
            return thenable.value;
          case "rejected":
            throw thenable.reason;
        }
    }
    throw thenable;
  }
  function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
    var type = typeof children;
    if ("undefined" === type || "boolean" === type) children = null;
    var invokeCallback = false;
    if (null === children) invokeCallback = true;
    else
      switch (type) {
        case "bigint":
        case "string":
        case "number":
          invokeCallback = true;
          break;
        case "object":
          switch (children.$$typeof) {
            case REACT_ELEMENT_TYPE:
            case REACT_PORTAL_TYPE:
              invokeCallback = true;
              break;
            case REACT_LAZY_TYPE:
              return invokeCallback = children._init, mapIntoArray(
                invokeCallback(children._payload),
                array,
                escapedPrefix,
                nameSoFar,
                callback
              );
          }
      }
    if (invokeCallback)
      return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
        return c;
      })) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(
        callback,
        escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(
          userProvidedKeyEscapeRegex,
          "$&/"
        ) + "/") + invokeCallback
      )), array.push(callback)), 1;
    invokeCallback = 0;
    var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
    if (isArrayImpl(children))
      for (var i = 0; i < children.length; i++)
        nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
          nameSoFar,
          array,
          escapedPrefix,
          type,
          callback
        );
    else if (i = getIteratorFn(children), "function" === typeof i)
      for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
        nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
          nameSoFar,
          array,
          escapedPrefix,
          type,
          callback
        );
    else if ("object" === type) {
      if ("function" === typeof children.then)
        return mapIntoArray(
          resolveThenable(children),
          array,
          escapedPrefix,
          nameSoFar,
          callback
        );
      array = String(children);
      throw Error(
        "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return invokeCallback;
  }
  function mapChildren(children, func, context) {
    if (null == children) return children;
    var result = [], count = 0;
    mapIntoArray(children, result, "", "", function(child) {
      return func.call(context, child, count++);
    });
    return result;
  }
  function lazyInitializer(payload) {
    if (-1 === payload._status) {
      var ctor = payload._result, thenable = ctor();
      thenable.then(
        function(moduleObject) {
          if (0 === payload._status || -1 === payload._status)
            payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
        },
        function(error) {
          if (0 === payload._status || -1 === payload._status)
            payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
        }
      );
      -1 === payload._status && (payload._status = 0, payload._result = thenable);
    }
    if (1 === payload._status) return payload._result.default;
    throw payload._result;
  }
  var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
    if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
      var event = new window.ErrorEvent("error", {
        bubbles: true,
        cancelable: true,
        message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
        error
      });
      if (!window.dispatchEvent(event)) return;
    } else if ("object" === typeof process && "function" === typeof process.emit) {
      process.emit("uncaughtException", error);
      return;
    }
    console.error(error);
  };
  function startTransition(scope) {
    var prevTransition = ReactSharedInternals.T, currentTransition = {};
    currentTransition.types = null !== prevTransition ? prevTransition.types : null;
    ReactSharedInternals.T = currentTransition;
    try {
      var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
      null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
      "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
    } catch (error) {
      reportGlobalError(error);
    } finally {
      null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
    }
  }
  function addTransitionType(type) {
    var transition = ReactSharedInternals.T;
    if (null !== transition) {
      var transitionTypes = transition.types;
      null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
    } else startTransition(addTransitionType.bind(null, type));
  }
  var Children = {
    map: mapChildren,
    forEach: function(children, forEachFunc, forEachContext) {
      mapChildren(
        children,
        function() {
          forEachFunc.apply(this, arguments);
        },
        forEachContext
      );
    },
    count: function(children) {
      var n = 0;
      mapChildren(children, function() {
        n++;
      });
      return n;
    },
    toArray: function(children) {
      return mapChildren(children, function(child) {
        return child;
      }) || [];
    },
    only: function(children) {
      if (!isValidElement(children))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return children;
    }
  };
  react_production.Activity = REACT_ACTIVITY_TYPE;
  react_production.Children = Children;
  react_production.Component = Component;
  react_production.Fragment = REACT_FRAGMENT_TYPE;
  react_production.Profiler = REACT_PROFILER_TYPE;
  react_production.PureComponent = PureComponent;
  react_production.StrictMode = REACT_STRICT_MODE_TYPE;
  react_production.Suspense = REACT_SUSPENSE_TYPE;
  react_production.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
  react_production.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
  react_production.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(size) {
      return ReactSharedInternals.H.useMemoCache(size);
    }
  };
  react_production.addTransitionType = addTransitionType;
  react_production.cache = function(fn) {
    return function() {
      return fn.apply(null, arguments);
    };
  };
  react_production.cacheSignal = function() {
    return null;
  };
  react_production.cloneElement = function(element, config, children) {
    if (null === element || void 0 === element)
      throw Error(
        "The argument must be a React element, but you passed " + element + "."
      );
    var props = assign({}, element.props), key = element.key;
    if (null != config)
      for (propName in void 0 !== config.key && (key = "" + config.key), config)
        !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
    var propName = arguments.length - 2;
    if (1 === propName) props.children = children;
    else if (1 < propName) {
      for (var childArray = Array(propName), i = 0; i < propName; i++)
        childArray[i] = arguments[i + 2];
      props.children = childArray;
    }
    return ReactElement(element.type, key, props);
  };
  react_production.createContext = function(defaultValue) {
    defaultValue = {
      $$typeof: REACT_CONTEXT_TYPE,
      _currentValue: defaultValue,
      _currentValue2: defaultValue,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    };
    defaultValue.Provider = defaultValue;
    defaultValue.Consumer = {
      $$typeof: REACT_CONSUMER_TYPE,
      _context: defaultValue
    };
    return defaultValue;
  };
  react_production.createElement = function(type, config, children) {
    var propName, props = {}, key = null;
    if (null != config)
      for (propName in void 0 !== config.key && (key = "" + config.key), config)
        hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
    var childrenLength = arguments.length - 2;
    if (1 === childrenLength) props.children = children;
    else if (1 < childrenLength) {
      for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++)
        childArray[i] = arguments[i + 2];
      props.children = childArray;
    }
    if (type && type.defaultProps)
      for (propName in childrenLength = type.defaultProps, childrenLength)
        void 0 === props[propName] && (props[propName] = childrenLength[propName]);
    return ReactElement(type, key, props);
  };
  react_production.createRef = function() {
    return { current: null };
  };
  react_production.forwardRef = function(render) {
    return { $$typeof: REACT_FORWARD_REF_TYPE, render };
  };
  react_production.isValidElement = isValidElement;
  react_production.lazy = function(ctor) {
    return {
      $$typeof: REACT_LAZY_TYPE,
      _payload: { _status: -1, _result: ctor },
      _init: lazyInitializer
    };
  };
  react_production.memo = function(type, compare) {
    return {
      $$typeof: REACT_MEMO_TYPE,
      type,
      compare: void 0 === compare ? null : compare
    };
  };
  react_production.startTransition = startTransition;
  react_production.unstable_useCacheRefresh = function() {
    return ReactSharedInternals.H.useCacheRefresh();
  };
  react_production.use = function(usable) {
    return ReactSharedInternals.H.use(usable);
  };
  react_production.useActionState = function(action, initialState2, permalink) {
    return ReactSharedInternals.H.useActionState(action, initialState2, permalink);
  };
  react_production.useCallback = function(callback, deps) {
    return ReactSharedInternals.H.useCallback(callback, deps);
  };
  react_production.useContext = function(Context) {
    return ReactSharedInternals.H.useContext(Context);
  };
  react_production.useDebugValue = function() {
  };
  react_production.useDeferredValue = function(value, initialValue) {
    return ReactSharedInternals.H.useDeferredValue(value, initialValue);
  };
  react_production.useEffect = function(create, deps) {
    return ReactSharedInternals.H.useEffect(create, deps);
  };
  react_production.useEffectEvent = function(callback) {
    return ReactSharedInternals.H.useEffectEvent(callback);
  };
  react_production.useId = function() {
    return ReactSharedInternals.H.useId();
  };
  react_production.useImperativeHandle = function(ref, create, deps) {
    return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
  };
  react_production.useInsertionEffect = function(create, deps) {
    return ReactSharedInternals.H.useInsertionEffect(create, deps);
  };
  react_production.useLayoutEffect = function(create, deps) {
    return ReactSharedInternals.H.useLayoutEffect(create, deps);
  };
  react_production.useMemo = function(create, deps) {
    return ReactSharedInternals.H.useMemo(create, deps);
  };
  react_production.useOptimistic = function(passthrough, reducer2) {
    return ReactSharedInternals.H.useOptimistic(passthrough, reducer2);
  };
  react_production.useReducer = function(reducer2, initialArg, init) {
    return ReactSharedInternals.H.useReducer(reducer2, initialArg, init);
  };
  react_production.useRef = function(initialValue) {
    return ReactSharedInternals.H.useRef(initialValue);
  };
  react_production.useState = function(initialState2) {
    return ReactSharedInternals.H.useState(initialState2);
  };
  react_production.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
    return ReactSharedInternals.H.useSyncExternalStore(
      subscribe,
      getSnapshot,
      getServerSnapshot
    );
  };
  react_production.useTransition = function() {
    return ReactSharedInternals.H.useTransition();
  };
  react_production.version = "19.3.1";
  return react_production;
}
var hasRequiredReact;
function requireReact() {
  if (hasRequiredReact) return react.exports;
  hasRequiredReact = 1;
  {
    react.exports = requireReact_production();
  }
  return react.exports;
}
var reactExports = requireReact();
var client = { exports: {} };
var reactDomClient_production = {};
var scheduler = { exports: {} };
var scheduler_production = {};
var hasRequiredScheduler_production;
function requireScheduler_production() {
  if (hasRequiredScheduler_production) return scheduler_production;
  hasRequiredScheduler_production = 1;
  (function(exports) {
    function push(heap, node) {
      var index = heap.length;
      heap.push(node);
      a: for (; 0 < index; ) {
        var parentIndex = index - 1 >>> 1, parent = heap[parentIndex];
        if (0 < compare(parent, node))
          heap[parentIndex] = node, heap[index] = parent, index = parentIndex;
        else break a;
      }
    }
    function peek(heap) {
      return 0 === heap.length ? null : heap[0];
    }
    function pop(heap) {
      if (0 === heap.length) return null;
      var first = heap[0], last = heap.pop();
      if (last !== first) {
        heap[0] = last;
        a: for (var index = 0, length = heap.length, halfLength = length >>> 1; index < halfLength; ) {
          var leftIndex = 2 * (index + 1) - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
          if (0 > compare(left, last))
            rightIndex < length && 0 > compare(right, left) ? (heap[index] = right, heap[rightIndex] = last, index = rightIndex) : (heap[index] = left, heap[leftIndex] = last, index = leftIndex);
          else if (rightIndex < length && 0 > compare(right, last))
            heap[index] = right, heap[rightIndex] = last, index = rightIndex;
          else break a;
        }
      }
      return first;
    }
    function compare(a, b) {
      var diff = a.sortIndex - b.sortIndex;
      return 0 !== diff ? diff : a.id - b.id;
    }
    exports.unstable_now = void 0;
    if ("object" === typeof performance && "function" === typeof performance.now) {
      var localPerformance = performance;
      exports.unstable_now = function() {
        return localPerformance.now();
      };
    } else {
      var localDate = Date, initialTime = localDate.now();
      exports.unstable_now = function() {
        return localDate.now() - initialTime;
      };
    }
    var taskQueue = [], timerQueue = [], taskIdCounter = 1, currentTask = null, currentPriorityLevel = 3, isPerformingWork = false, isHostCallbackScheduled = false, isHostTimeoutScheduled = false, needsPaint = false, localSetTimeout = "function" === typeof setTimeout ? setTimeout : null, localClearTimeout = "function" === typeof clearTimeout ? clearTimeout : null, localSetImmediate = "undefined" !== typeof setImmediate ? setImmediate : null;
    function advanceTimers(currentTime) {
      for (var timer = peek(timerQueue); null !== timer; ) {
        if (null === timer.callback) pop(timerQueue);
        else if (timer.startTime <= currentTime)
          pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer);
        else break;
        timer = peek(timerQueue);
      }
    }
    function handleTimeout(currentTime) {
      isHostTimeoutScheduled = false;
      advanceTimers(currentTime);
      if (!isHostCallbackScheduled)
        if (null !== peek(taskQueue))
          isHostCallbackScheduled = true, isMessageLoopRunning || (isMessageLoopRunning = true, schedulePerformWorkUntilDeadline());
        else {
          var firstTimer = peek(timerQueue);
          null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
        }
    }
    var isMessageLoopRunning = false, taskTimeoutID = -1, frameInterval = 5, startTime = -1;
    function shouldYieldToHost() {
      return needsPaint ? true : exports.unstable_now() - startTime < frameInterval ? false : true;
    }
    function performWorkUntilDeadline() {
      needsPaint = false;
      if (isMessageLoopRunning) {
        var currentTime = exports.unstable_now();
        startTime = currentTime;
        var hasMoreWork = true;
        try {
          a: {
            isHostCallbackScheduled = false;
            isHostTimeoutScheduled && (isHostTimeoutScheduled = false, localClearTimeout(taskTimeoutID), taskTimeoutID = -1);
            isPerformingWork = true;
            var previousPriorityLevel = currentPriorityLevel;
            try {
              b: {
                advanceTimers(currentTime);
                for (currentTask = peek(taskQueue); null !== currentTask && !(currentTask.expirationTime > currentTime && shouldYieldToHost()); ) {
                  var callback = currentTask.callback;
                  if ("function" === typeof callback) {
                    currentTask.callback = null;
                    currentPriorityLevel = currentTask.priorityLevel;
                    var continuationCallback = callback(
                      currentTask.expirationTime <= currentTime
                    );
                    currentTime = exports.unstable_now();
                    if ("function" === typeof continuationCallback) {
                      currentTask.callback = continuationCallback;
                      advanceTimers(currentTime);
                      hasMoreWork = true;
                      break b;
                    }
                    currentTask === peek(taskQueue) && pop(taskQueue);
                    advanceTimers(currentTime);
                  } else pop(taskQueue);
                  currentTask = peek(taskQueue);
                }
                if (null !== currentTask) hasMoreWork = true;
                else {
                  var firstTimer = peek(timerQueue);
                  null !== firstTimer && requestHostTimeout(
                    handleTimeout,
                    firstTimer.startTime - currentTime
                  );
                  hasMoreWork = false;
                }
              }
              break a;
            } finally {
              currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = false;
            }
            hasMoreWork = void 0;
          }
        } finally {
          hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = false;
        }
      }
    }
    var schedulePerformWorkUntilDeadline;
    if ("function" === typeof localSetImmediate)
      schedulePerformWorkUntilDeadline = function() {
        localSetImmediate(performWorkUntilDeadline);
      };
    else if ("undefined" !== typeof MessageChannel) {
      var channel = new MessageChannel(), port = channel.port2;
      channel.port1.onmessage = performWorkUntilDeadline;
      schedulePerformWorkUntilDeadline = function() {
        port.postMessage(null);
      };
    } else
      schedulePerformWorkUntilDeadline = function() {
        localSetTimeout(performWorkUntilDeadline, 0);
      };
    function requestHostTimeout(callback, ms) {
      taskTimeoutID = localSetTimeout(function() {
        callback(exports.unstable_now());
      }, ms);
    }
    exports.unstable_IdlePriority = 5;
    exports.unstable_ImmediatePriority = 1;
    exports.unstable_LowPriority = 4;
    exports.unstable_NormalPriority = 3;
    exports.unstable_Profiling = null;
    exports.unstable_UserBlockingPriority = 2;
    exports.unstable_cancelCallback = function(task) {
      task.callback = null;
    };
    exports.unstable_forceFrameRate = function(fps) {
      0 > fps || 125 < fps ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : frameInterval = 0 < fps ? Math.floor(1e3 / fps) : 5;
    };
    exports.unstable_getCurrentPriorityLevel = function() {
      return currentPriorityLevel;
    };
    exports.unstable_next = function(eventHandler) {
      switch (currentPriorityLevel) {
        case 1:
        case 2:
        case 3:
          var priorityLevel = 3;
          break;
        default:
          priorityLevel = currentPriorityLevel;
      }
      var previousPriorityLevel = currentPriorityLevel;
      currentPriorityLevel = priorityLevel;
      try {
        return eventHandler();
      } finally {
        currentPriorityLevel = previousPriorityLevel;
      }
    };
    exports.unstable_requestPaint = function() {
      needsPaint = true;
    };
    exports.unstable_runWithPriority = function(priorityLevel, eventHandler) {
      switch (priorityLevel) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          priorityLevel = 3;
      }
      var previousPriorityLevel = currentPriorityLevel;
      currentPriorityLevel = priorityLevel;
      try {
        return eventHandler();
      } finally {
        currentPriorityLevel = previousPriorityLevel;
      }
    };
    exports.unstable_scheduleCallback = function(priorityLevel, callback, options) {
      var currentTime = exports.unstable_now();
      "object" === typeof options && null !== options ? (options = options.delay, options = "number" === typeof options && 0 < options ? currentTime + options : currentTime) : options = currentTime;
      switch (priorityLevel) {
        case 1:
          var timeout = -1;
          break;
        case 2:
          timeout = 250;
          break;
        case 5:
          timeout = 1073741823;
          break;
        case 4:
          timeout = 1e4;
          break;
        default:
          timeout = 5e3;
      }
      timeout = options + timeout;
      priorityLevel = {
        id: taskIdCounter++,
        callback,
        priorityLevel,
        startTime: options,
        expirationTime: timeout,
        sortIndex: -1
      };
      options > currentTime ? (priorityLevel.sortIndex = options, push(timerQueue, priorityLevel), null === peek(taskQueue) && priorityLevel === peek(timerQueue) && (isHostTimeoutScheduled ? (localClearTimeout(taskTimeoutID), taskTimeoutID = -1) : isHostTimeoutScheduled = true, requestHostTimeout(handleTimeout, options - currentTime))) : (priorityLevel.sortIndex = timeout, push(taskQueue, priorityLevel), isHostCallbackScheduled || isPerformingWork || (isHostCallbackScheduled = true, isMessageLoopRunning || (isMessageLoopRunning = true, schedulePerformWorkUntilDeadline())));
      return priorityLevel;
    };
    exports.unstable_shouldYield = shouldYieldToHost;
    exports.unstable_wrapCallback = function(callback) {
      var parentPriorityLevel = currentPriorityLevel;
      return function() {
        var previousPriorityLevel = currentPriorityLevel;
        currentPriorityLevel = parentPriorityLevel;
        try {
          return callback.apply(this, arguments);
        } finally {
          currentPriorityLevel = previousPriorityLevel;
        }
      };
    };
  })(scheduler_production);
  return scheduler_production;
}
var hasRequiredScheduler;
function requireScheduler() {
  if (hasRequiredScheduler) return scheduler.exports;
  hasRequiredScheduler = 1;
  {
    scheduler.exports = requireScheduler_production();
  }
  return scheduler.exports;
}
var reactDom = { exports: {} };
var reactDom_production = {};
var hasRequiredReactDom_production;
function requireReactDom_production() {
  if (hasRequiredReactDom_production) return reactDom_production;
  hasRequiredReactDom_production = 1;
  var React = requireReact();
  function formatProdErrorMessage(code) {
    var url = "https://react.dev/errors/" + code;
    if (1 < arguments.length) {
      url += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var i = 2; i < arguments.length; i++)
        url += "&args[]=" + encodeURIComponent(arguments[i]);
    }
    return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function noop() {
  }
  var Internals = {
    d: {
      f: noop,
      r: function() {
        throw Error(formatProdErrorMessage(522));
      },
      D: noop,
      C: noop,
      L: noop,
      m: noop,
      X: noop,
      S: noop,
      M: noop
    },
    p: 0,
    findDOMNode: null
  }, REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_RECOVERABLE_TYPE = /* @__PURE__ */ Symbol.for("react.recoverable"), REACT_OPTIMISTIC_KEY = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function createPortal$1(children, containerInfo, implementation) {
    var key = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
    return {
      $$typeof: REACT_PORTAL_TYPE,
      key: null == key ? null : key === REACT_OPTIMISTIC_KEY ? REACT_OPTIMISTIC_KEY : "" + key,
      children,
      containerInfo,
      implementation
    };
  }
  var ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function getCrossOriginStringAs(as, input) {
    if ("font" === as) return "";
    if ("string" === typeof input)
      return "use-credentials" === input ? input : "";
  }
  reactDom_production.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Internals;
  reactDom_production.browser = function(reason) {
    return { $$typeof: REACT_RECOVERABLE_TYPE, _reason: reason };
  };
  reactDom_production.createPortal = function(children, container) {
    var key = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
    if (!container || 1 !== container.nodeType && 9 !== container.nodeType && 11 !== container.nodeType)
      throw Error(formatProdErrorMessage(299));
    return createPortal$1(children, container, null, key);
  };
  reactDom_production.flushSync = function(fn) {
    var previousTransition = ReactSharedInternals.T, previousUpdatePriority = Internals.p;
    try {
      if (ReactSharedInternals.T = null, Internals.p = 2, fn) return fn();
    } finally {
      ReactSharedInternals.T = previousTransition, Internals.p = previousUpdatePriority, Internals.d.f();
    }
  };
  reactDom_production.preconnect = function(href, options) {
    "string" === typeof href && (options ? (options = options.crossOrigin, options = "string" === typeof options ? "use-credentials" === options ? options : "" : void 0) : options = null, Internals.d.C(href, options));
  };
  reactDom_production.prefetchDNS = function(href) {
    "string" === typeof href && Internals.d.D(href);
  };
  reactDom_production.preinit = function(href, options) {
    if ("string" === typeof href && options && "string" === typeof options.as) {
      var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = "string" === typeof options.integrity ? options.integrity : void 0, fetchPriority = "string" === typeof options.fetchPriority ? options.fetchPriority : void 0;
      "style" === as ? Internals.d.S(
        href,
        "string" === typeof options.precedence ? options.precedence : void 0,
        {
          crossOrigin,
          integrity,
          fetchPriority
        }
      ) : "script" === as && Internals.d.X(href, {
        crossOrigin,
        integrity,
        fetchPriority,
        nonce: "string" === typeof options.nonce ? options.nonce : void 0
      });
    }
  };
  reactDom_production.preinitModule = function(href, options) {
    if ("string" === typeof href)
      if ("object" === typeof options && null !== options) {
        if (null == options.as || "script" === options.as) {
          var crossOrigin = getCrossOriginStringAs(
            options.as,
            options.crossOrigin
          );
          Internals.d.M(href, {
            crossOrigin,
            integrity: "string" === typeof options.integrity ? options.integrity : void 0,
            nonce: "string" === typeof options.nonce ? options.nonce : void 0,
            fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
          });
        }
      } else null == options && Internals.d.M(href);
  };
  reactDom_production.preload = function(href, options) {
    if ("string" === typeof href && "object" === typeof options && null !== options && "string" === typeof options.as) {
      var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
      Internals.d.L(href, as, {
        crossOrigin,
        integrity: "string" === typeof options.integrity ? options.integrity : void 0,
        nonce: "string" === typeof options.nonce ? options.nonce : void 0,
        type: "string" === typeof options.type ? options.type : void 0,
        fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0,
        referrerPolicy: "string" === typeof options.referrerPolicy ? options.referrerPolicy : void 0,
        imageSrcSet: "string" === typeof options.imageSrcSet ? options.imageSrcSet : void 0,
        imageSizes: "string" === typeof options.imageSizes ? options.imageSizes : void 0,
        media: "string" === typeof options.media ? options.media : void 0
      });
    }
  };
  reactDom_production.preloadModule = function(href, options) {
    if ("string" === typeof href)
      if (options) {
        var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
        Internals.d.m(href, {
          as: "string" === typeof options.as && "script" !== options.as ? options.as : void 0,
          crossOrigin,
          integrity: "string" === typeof options.integrity ? options.integrity : void 0,
          nonce: "string" === typeof options.nonce ? options.nonce : void 0,
          fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
        });
      } else Internals.d.m(href);
  };
  reactDom_production.requestFormReset = function(form) {
    Internals.d.r(form);
  };
  reactDom_production.unstable_batchedUpdates = function(fn, a) {
    return fn(a);
  };
  reactDom_production.useFormState = function(action, initialState2, permalink) {
    return ReactSharedInternals.H.useFormState(action, initialState2, permalink);
  };
  reactDom_production.useFormStatus = function() {
    return ReactSharedInternals.H.useHostTransitionStatus();
  };
  reactDom_production.version = "19.3.1";
  return reactDom_production;
}
var hasRequiredReactDom;
function requireReactDom() {
  if (hasRequiredReactDom) return reactDom.exports;
  hasRequiredReactDom = 1;
  function checkDCE() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
      return;
    }
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
    } catch (err) {
      console.error(err);
    }
  }
  {
    checkDCE();
    reactDom.exports = requireReactDom_production();
  }
  return reactDom.exports;
}
var hasRequiredReactDomClient_production;
function requireReactDomClient_production() {
  if (hasRequiredReactDomClient_production) return reactDomClient_production;
  hasRequiredReactDomClient_production = 1;
  var Scheduler = requireScheduler(), React = requireReact(), ReactDOM = requireReactDom();
  function formatProdErrorMessage(code) {
    var url = "https://react.dev/errors/" + code;
    if (1 < arguments.length) {
      url += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var i = 2; i < arguments.length; i++)
        url += "&args[]=" + encodeURIComponent(arguments[i]);
    }
    return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function isValidContainer(node) {
    return !(!node || 1 !== node.nodeType && 9 !== node.nodeType && 11 !== node.nodeType);
  }
  function getNearestMountedFiber(fiber) {
    for (var node = fiber, nextNode = node; nextNode && !nextNode.alternate; )
      node = nextNode, 0 !== (node.flags & 4098) && (fiber = node.return), nextNode = node.return;
    for (; node.return; ) node = node.return;
    return 3 === node.tag ? fiber : null;
  }
  function getSuspenseInstanceFromFiber(fiber) {
    if (13 === fiber.tag) {
      var suspenseState = fiber.memoizedState;
      null === suspenseState && (fiber = fiber.alternate, null !== fiber && (suspenseState = fiber.memoizedState));
      if (null !== suspenseState) return suspenseState.dehydrated;
    }
    return null;
  }
  function getActivityInstanceFromFiber(fiber) {
    if (31 === fiber.tag) {
      var activityState = fiber.memoizedState;
      null === activityState && (fiber = fiber.alternate, null !== fiber && (activityState = fiber.memoizedState));
      if (null !== activityState) return activityState.dehydrated;
    }
    return null;
  }
  function assertIsMounted(fiber) {
    if (getNearestMountedFiber(fiber) !== fiber)
      throw Error(formatProdErrorMessage(188));
  }
  function findCurrentFiberUsingSlowPath(fiber) {
    var alternate = fiber.alternate;
    if (!alternate) {
      alternate = getNearestMountedFiber(fiber);
      if (null === alternate) throw Error(formatProdErrorMessage(188));
      return alternate !== fiber ? null : fiber;
    }
    for (var a = fiber, b = alternate; ; ) {
      var parentA = a.return;
      if (null === parentA) break;
      var parentB = parentA.alternate;
      if (null === parentB) {
        b = parentA.return;
        if (null !== b) {
          a = b;
          continue;
        }
        break;
      }
      if (parentA.child === parentB.child) {
        for (parentB = parentA.child; parentB; ) {
          if (parentB === a) return assertIsMounted(parentA), fiber;
          if (parentB === b) return assertIsMounted(parentA), alternate;
          parentB = parentB.sibling;
        }
        throw Error(formatProdErrorMessage(188));
      }
      if (a.return !== b.return) a = parentA, b = parentB;
      else {
        for (var didFindChild = false, child$0 = parentA.child; child$0; ) {
          if (child$0 === a) {
            didFindChild = true;
            a = parentA;
            b = parentB;
            break;
          }
          if (child$0 === b) {
            didFindChild = true;
            b = parentA;
            a = parentB;
            break;
          }
          child$0 = child$0.sibling;
        }
        if (!didFindChild) {
          for (child$0 = parentB.child; child$0; ) {
            if (child$0 === a) {
              didFindChild = true;
              a = parentB;
              b = parentA;
              break;
            }
            if (child$0 === b) {
              didFindChild = true;
              b = parentB;
              a = parentA;
              break;
            }
            child$0 = child$0.sibling;
          }
          if (!didFindChild) throw Error(formatProdErrorMessage(189));
        }
      }
      if (a.alternate !== b) throw Error(formatProdErrorMessage(190));
    }
    if (3 !== a.tag) throw Error(formatProdErrorMessage(188));
    return a.stateNode.current === a ? fiber : alternate;
  }
  function findCurrentHostFiberImpl(node) {
    var tag = node.tag;
    if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return node;
    for (node = node.child; null !== node; ) {
      tag = findCurrentHostFiberImpl(node);
      if (null !== tag) return tag;
      node = node.sibling;
    }
    return null;
  }
  function traverseVisibleInstancesAndTextInstances(child, searchWithinHosts, fn, a, b, c) {
    for (; null !== child; ) {
      if ((5 === child.tag || 27 === child.tag || 6 === child.tag) && fn(child, a, b, c) || (22 !== child.tag || null === child.memoizedState) && (searchWithinHosts || 5 !== child.tag && 27 !== child.tag) && traverseVisibleInstancesAndTextInstances(
        child.child,
        searchWithinHosts,
        fn,
        a,
        b,
        c
      ))
        return true;
      child = child.sibling;
    }
    return false;
  }
  function getFragmentParentInstanceOrContainerFiber(fiber) {
    for (fiber = fiber.return; null !== fiber; ) {
      if (3 === fiber.tag || 5 === fiber.tag || 27 === fiber.tag) return fiber;
      fiber = fiber.return;
    }
    return null;
  }
  function fiberIsPortaledIntoHost(fiber) {
    var foundPortalParent = false;
    for (fiber = fiber.return; null !== fiber; ) {
      4 === fiber.tag && (foundPortalParent = true);
      if (3 === fiber.tag || 5 === fiber.tag || 27 === fiber.tag) break;
      fiber = fiber.return;
    }
    return foundPortalParent;
  }
  function getFragmentInstanceOrTextInstanceSiblings(fiber) {
    var result = [null, null], parentHostFiber = getFragmentParentInstanceOrContainerFiber(fiber);
    if (null === parentHostFiber) return result;
    findFragmentInstanceOrTextInstanceSiblings(
      result,
      fiber,
      parentHostFiber.child,
      { foundSelf: false }
    );
    return result;
  }
  function findFragmentInstanceOrTextInstanceSiblings(result, self, child, state) {
    for (; null !== child; ) {
      if (child === self) state.foundSelf = true;
      else if (5 === child.tag || 27 === child.tag || 6 === child.tag) {
        if (state.foundSelf) return result[1] = child, true;
        result[0] = child;
      } else if ((22 !== child.tag || null === child.memoizedState) && findFragmentInstanceOrTextInstanceSiblings(
        result,
        self,
        child.child,
        state
      ))
        return true;
      child = child.sibling;
    }
    return false;
  }
  function getInstanceFromHostFiber(fiber) {
    switch (fiber.tag) {
      case 5:
      case 27:
      case 6:
        return fiber.stateNode;
      case 3:
        return fiber.stateNode.containerInfo;
      default:
        throw Error(formatProdErrorMessage(559));
    }
  }
  var searchTarget = null, searchBoundary = null;
  function isFiberPrecedingCheck(child, target, boundary) {
    return child === boundary ? true : child === target ? (searchTarget = child, true) : false;
  }
  function isFiberFollowingCheck(child, target, boundary) {
    return child === boundary ? (searchBoundary = child, false) : child === target ? (null !== searchBoundary && (searchTarget = child), true) : false;
  }
  function getParentForFragmentAncestors(inst) {
    if (null === inst) return null;
    do
      inst = null === inst ? null : inst.return;
    while (inst && 5 !== inst.tag && 27 !== inst.tag && 3 !== inst.tag);
    return inst ? inst : null;
  }
  function getLowestCommonAncestor(instA, instB, getParent2) {
    for (var depthA = 0, tempA = instA; tempA; tempA = getParent2(tempA)) depthA++;
    tempA = 0;
    for (var tempB = instB; tempB; tempB = getParent2(tempB)) tempA++;
    for (; 0 < depthA - tempA; ) instA = getParent2(instA), depthA--;
    for (; 0 < tempA - depthA; ) instB = getParent2(instB), tempA--;
    for (; depthA--; ) {
      if (instA === instB || null !== instB && instA === instB.alternate)
        return instA;
      instA = getParent2(instA);
      instB = getParent2(instB);
    }
    return null;
  }
  var assign = Object.assign, REACT_LEGACY_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.element"), REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = /* @__PURE__ */ Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy");
  var REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity"), REACT_LEGACY_HIDDEN_TYPE = /* @__PURE__ */ Symbol.for("react.legacy_hidden");
  var REACT_MEMO_CACHE_SENTINEL = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), REACT_VIEW_TRANSITION_TYPE = /* @__PURE__ */ Symbol.for("react.view_transition"), REACT_RECOVERABLE_TYPE = /* @__PURE__ */ Symbol.for("react.recoverable"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
  function getIteratorFn(maybeIterable) {
    if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
    maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
    return "function" === typeof maybeIterable ? maybeIterable : null;
  }
  var REACT_CLIENT_REFERENCE = /* @__PURE__ */ Symbol.for("react.client.reference");
  function getComponentNameFromType(type) {
    if (null == type) return null;
    if ("function" === typeof type)
      return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
    if ("string" === typeof type) return type;
    switch (type) {
      case REACT_FRAGMENT_TYPE:
        return "Fragment";
      case REACT_PROFILER_TYPE:
        return "Profiler";
      case REACT_STRICT_MODE_TYPE:
        return "StrictMode";
      case REACT_SUSPENSE_TYPE:
        return "Suspense";
      case REACT_SUSPENSE_LIST_TYPE:
        return "SuspenseList";
      case REACT_ACTIVITY_TYPE:
        return "Activity";
      case REACT_VIEW_TRANSITION_TYPE:
        return "ViewTransition";
    }
    if ("object" === typeof type)
      switch (type.$$typeof) {
        case REACT_PORTAL_TYPE:
          return "Portal";
        case REACT_CONTEXT_TYPE:
          return type.displayName || "Context";
        case REACT_CONSUMER_TYPE:
          return (type._context.displayName || "Context") + ".Consumer";
        case REACT_FORWARD_REF_TYPE:
          var innerType = type.render;
          type = type.displayName;
          type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
          return type;
        case REACT_MEMO_TYPE:
          return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
        case REACT_LAZY_TYPE:
          innerType = type._payload;
          type = type._init;
          try {
            return getComponentNameFromType(type(innerType));
          } catch (x) {
          }
      }
    return null;
  }
  var isArrayImpl = Array.isArray, ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ReactDOMSharedInternals = ReactDOM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, sharedNotPendingObject = {
    pending: false,
    data: null,
    method: null,
    action: null
  }, valueStack = [], index = -1;
  function createCursor(defaultValue) {
    return { current: defaultValue };
  }
  function pop(cursor) {
    0 > index || (cursor.current = valueStack[index], valueStack[index] = null, index--);
  }
  function push(cursor, value) {
    index++;
    valueStack[index] = cursor.current;
    cursor.current = value;
  }
  var contextStackCursor = createCursor(null), contextFiberStackCursor = createCursor(null), rootInstanceStackCursor = createCursor(null), hostTransitionProviderCursor = createCursor(null);
  function pushHostContainer(fiber, nextRootInstance) {
    push(rootInstanceStackCursor, nextRootInstance);
    push(contextFiberStackCursor, fiber);
    push(contextStackCursor, null);
    switch (nextRootInstance.nodeType) {
      case 9:
      case 11:
        fiber = (fiber = nextRootInstance.documentElement) ? (fiber = fiber.namespaceURI) ? getOwnHostContext(fiber) : 0 : 0;
        break;
      default:
        if (fiber = nextRootInstance.tagName, nextRootInstance = nextRootInstance.namespaceURI)
          nextRootInstance = getOwnHostContext(nextRootInstance), fiber = getChildHostContextProd(nextRootInstance, fiber);
        else
          switch (fiber) {
            case "svg":
              fiber = 1;
              break;
            case "math":
              fiber = 2;
              break;
            default:
              fiber = 0;
          }
    }
    pop(contextStackCursor);
    push(contextStackCursor, fiber);
  }
  function popHostContainer() {
    pop(contextStackCursor);
    pop(contextFiberStackCursor);
    pop(rootInstanceStackCursor);
  }
  function pushHostContext(fiber) {
    var stateHook = fiber.memoizedState;
    null !== stateHook && (HostTransitionContext._currentValue = stateHook.memoizedState, push(hostTransitionProviderCursor, fiber));
    stateHook = contextStackCursor.current;
    var JSCompiler_inline_result = getChildHostContextProd(stateHook, fiber.type);
    stateHook !== JSCompiler_inline_result && (push(contextFiberStackCursor, fiber), push(contextStackCursor, JSCompiler_inline_result));
  }
  function popHostContext(fiber) {
    contextFiberStackCursor.current === fiber && (pop(contextStackCursor), pop(contextFiberStackCursor));
    hostTransitionProviderCursor.current === fiber && (pop(hostTransitionProviderCursor), HostTransitionContext._currentValue = sharedNotPendingObject);
  }
  var prefix, suffix;
  function describeBuiltInComponentFrame(name) {
    if (void 0 === prefix)
      try {
        throw Error();
      } catch (x) {
        var match = x.stack.trim().match(/\n( *(at )?)/);
        prefix = match && match[1] || "";
        suffix = -1 < x.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < x.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return "\n" + prefix + name + suffix;
  }
  var reentry = false;
  function describeNativeComponentFrame(fn, construct) {
    if (!fn || reentry) return "";
    reentry = true;
    var previousPrepareStackTrace = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var RunInRootFrame = {
        DetermineComponentFrameRoot: function() {
          try {
            if (construct) {
              var Fake = function() {
                throw Error();
              };
              Object.defineProperty(Fake.prototype, "props", {
                set: function() {
                  throw Error();
                }
              });
              if ("object" === typeof Reflect && Reflect.construct) {
                try {
                  Reflect.construct(Fake, []);
                } catch (x) {
                  var control = x;
                }
                Reflect.construct(fn, [], Fake);
              } else {
                try {
                  Fake.call();
                } catch (x$1) {
                  control = x$1;
                }
                Fake = false;
                try {
                  var prevProps = Object.getOwnPropertyDescriptor(
                    fn.prototype,
                    "props"
                  );
                  Object.defineProperty(fn.prototype, "props", {
                    configurable: true,
                    set: function() {
                      throw Error();
                    }
                  });
                  Fake = true;
                  new fn();
                } finally {
                  Fake && (void 0 !== prevProps ? Object.defineProperty(fn.prototype, "props", prevProps) : delete fn.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (x$2) {
                control = x$2;
              }
              (Fake = fn()) && "function" === typeof Fake.catch && Fake.catch(function() {
              });
            }
          } catch (sample) {
            if (sample && control && "string" === typeof sample.stack)
              return [sample.stack, control.stack];
          }
          return [null, null];
        }
      };
      RunInRootFrame.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var namePropDescriptor = Object.getOwnPropertyDescriptor(
        RunInRootFrame.DetermineComponentFrameRoot,
        "name"
      );
      namePropDescriptor && namePropDescriptor.configurable && Object.defineProperty(
        RunInRootFrame.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var _RunInRootFrame$Deter = RunInRootFrame.DetermineComponentFrameRoot(), sampleStack = _RunInRootFrame$Deter[0], controlStack = _RunInRootFrame$Deter[1];
      if (sampleStack && controlStack) {
        var sampleLines = sampleStack.split("\n"), controlLines = controlStack.split("\n");
        for (namePropDescriptor = RunInRootFrame = 0; RunInRootFrame < sampleLines.length && !sampleLines[RunInRootFrame].includes("DetermineComponentFrameRoot"); )
          RunInRootFrame++;
        for (; namePropDescriptor < controlLines.length && !controlLines[namePropDescriptor].includes(
          "DetermineComponentFrameRoot"
        ); )
          namePropDescriptor++;
        if (RunInRootFrame === sampleLines.length || namePropDescriptor === controlLines.length)
          for (RunInRootFrame = sampleLines.length - 1, namePropDescriptor = controlLines.length - 1; 1 <= RunInRootFrame && 0 <= namePropDescriptor && sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]; )
            namePropDescriptor--;
        for (; 1 <= RunInRootFrame && 0 <= namePropDescriptor; RunInRootFrame--, namePropDescriptor--)
          if (sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
            if (1 !== RunInRootFrame || 1 !== namePropDescriptor) {
              do
                if (RunInRootFrame--, namePropDescriptor--, 0 > namePropDescriptor || sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
                  var frame = "\n" + sampleLines[RunInRootFrame].replace(" at new ", " at ");
                  fn.displayName && frame.includes("<anonymous>") && (frame = frame.replace("<anonymous>", fn.displayName));
                  return frame;
                }
              while (1 <= RunInRootFrame && 0 <= namePropDescriptor);
            }
            break;
          }
      }
    } finally {
      reentry = false, Error.prepareStackTrace = previousPrepareStackTrace;
    }
    return (previousPrepareStackTrace = fn ? fn.displayName || fn.name : "") ? describeBuiltInComponentFrame(previousPrepareStackTrace) : "";
  }
  function describeFiber(fiber, childFiber) {
    switch (fiber.tag) {
      case 26:
      case 27:
      case 5:
        return describeBuiltInComponentFrame(fiber.type);
      case 16:
        return describeBuiltInComponentFrame("Lazy");
      case 13:
        return fiber.child !== childFiber && null !== childFiber ? describeBuiltInComponentFrame("Suspense Fallback") : describeBuiltInComponentFrame("Suspense");
      case 19:
        return describeBuiltInComponentFrame("SuspenseList");
      case 0:
      case 15:
        return describeNativeComponentFrame(fiber.type, false);
      case 11:
        return describeNativeComponentFrame(fiber.type.render, false);
      case 1:
        return describeNativeComponentFrame(fiber.type, true);
      case 31:
        return describeBuiltInComponentFrame("Activity");
      case 30:
        return describeBuiltInComponentFrame("ViewTransition");
      default:
        return "";
    }
  }
  function getStackByFiberInDevAndProd(workInProgress2) {
    try {
      var info = "", previous = null;
      do
        info += describeFiber(workInProgress2, previous), previous = workInProgress2, workInProgress2 = workInProgress2.return;
      while (workInProgress2);
      return info;
    } catch (x) {
      return "\nError generating stack: " + x.message + "\n" + x.stack;
    }
  }
  var hasOwnProperty = Object.prototype.hasOwnProperty, scheduleCallback$3 = Scheduler.unstable_scheduleCallback, cancelCallback$1 = Scheduler.unstable_cancelCallback, shouldYield = Scheduler.unstable_shouldYield, requestPaint = Scheduler.unstable_requestPaint, now = Scheduler.unstable_now, getCurrentPriorityLevel = Scheduler.unstable_getCurrentPriorityLevel, ImmediatePriority = Scheduler.unstable_ImmediatePriority, UserBlockingPriority = Scheduler.unstable_UserBlockingPriority, NormalPriority$1 = Scheduler.unstable_NormalPriority, LowPriority = Scheduler.unstable_LowPriority, IdlePriority = Scheduler.unstable_IdlePriority, log$1 = Scheduler.log, unstable_setDisableYieldValue = Scheduler.unstable_setDisableYieldValue, rendererID = null, injectedHook = null;
  function setIsStrictModeForDevtools(newIsStrictMode) {
    "function" === typeof log$1 && unstable_setDisableYieldValue(newIsStrictMode);
    if (injectedHook && "function" === typeof injectedHook.setStrictMode)
      try {
        injectedHook.setStrictMode(rendererID, newIsStrictMode);
      } catch (err) {
      }
  }
  var clz32 = Math.clz32 ? Math.clz32 : clz32Fallback, log = Math.log, LN2 = Math.LN2;
  function clz32Fallback(x) {
    x >>>= 0;
    return 0 === x ? 32 : 31 - (log(x) / LN2 | 0) | 0;
  }
  var nextTransitionUpdateLane = 256, nextTransitionDeferredLane = 262144, nextRetryLane = 4194304;
  function getHighestPriorityLanes(lanes) {
    var pendingSyncLanes = lanes & 42;
    if (0 !== pendingSyncLanes) return pendingSyncLanes;
    switch (lanes & -lanes) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return lanes & -lanes;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return lanes & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return lanes & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return lanes;
    }
  }
  function getNextLanes(root2, wipLanes, rootHasPendingCommit) {
    var pendingLanes = root2.pendingLanes;
    if (0 === pendingLanes) return 0;
    var nextLanes = 0, suspendedLanes = root2.suspendedLanes, pingedLanes = root2.pingedLanes;
    root2 = root2.warmLanes;
    var nonIdlePendingLanes = pendingLanes & 134217727;
    0 !== nonIdlePendingLanes ? (pendingLanes = nonIdlePendingLanes & ~suspendedLanes, 0 !== pendingLanes ? nextLanes = getHighestPriorityLanes(pendingLanes) : (pingedLanes &= nonIdlePendingLanes, 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = nonIdlePendingLanes & ~root2, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))))) : (nonIdlePendingLanes = pendingLanes & ~suspendedLanes, 0 !== nonIdlePendingLanes ? nextLanes = getHighestPriorityLanes(nonIdlePendingLanes) : 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = pendingLanes & ~root2, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))));
    return 0 === nextLanes ? 0 : 0 !== wipLanes && wipLanes !== nextLanes && 0 === (wipLanes & suspendedLanes) && (suspendedLanes = nextLanes & -nextLanes, rootHasPendingCommit = wipLanes & -wipLanes, suspendedLanes >= rootHasPendingCommit || 32 === suspendedLanes && 0 !== (rootHasPendingCommit & 4194048)) ? wipLanes : nextLanes;
  }
  function checkIfRootIsPrerendering(root2, renderLanes2) {
    return 0 === (root2.pendingLanes & ~(root2.suspendedLanes & ~root2.pingedLanes) & renderLanes2);
  }
  function getEntangledLanes(root2, renderLanes2) {
    0 !== (renderLanes2 & 8) && (renderLanes2 |= renderLanes2 & 32);
    var allEntangledLanes = root2.entangledLanes;
    if (0 !== allEntangledLanes)
      for (root2 = root2.entanglements, allEntangledLanes &= renderLanes2; 0 < allEntangledLanes; ) {
        var index$4 = 31 - clz32(allEntangledLanes), lane = 1 << index$4;
        renderLanes2 |= root2[index$4];
        allEntangledLanes &= ~lane;
      }
    return renderLanes2;
  }
  function computeExpirationTime(lane, currentTime) {
    switch (lane) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return currentTime + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return currentTime + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function claimNextRetryLane() {
    var lane = nextRetryLane;
    nextRetryLane <<= 1;
    0 === (nextRetryLane & 62914560) && (nextRetryLane = 4194304);
    return lane;
  }
  function createLaneMap(initial) {
    for (var laneMap = [], i = 0; 31 > i; i++) laneMap.push(initial);
    return laneMap;
  }
  function markRootUpdated$1(root2, updateLane) {
    root2.pendingLanes |= updateLane;
    268435456 !== updateLane && (root2.suspendedLanes = 0, root2.pingedLanes = 0, root2.warmLanes = 0);
  }
  function markRootFinished(root2, finishedLanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes) {
    var previouslyPendingLanes = root2.pendingLanes;
    root2.pendingLanes = remainingLanes;
    root2.suspendedLanes = 0;
    root2.pingedLanes = 0;
    root2.warmLanes = 0;
    root2.expiredLanes &= remainingLanes;
    root2.entangledLanes &= remainingLanes;
    root2.errorRecoveryDisabledLanes &= remainingLanes;
    root2.shellSuspendCounter = 0;
    var entanglements = root2.entanglements, expirationTimes = root2.expirationTimes, hiddenUpdates = root2.hiddenUpdates;
    for (remainingLanes = previouslyPendingLanes & ~remainingLanes; 0 < remainingLanes; ) {
      var index$7 = 31 - clz32(remainingLanes), lane = 1 << index$7;
      entanglements[index$7] = 0;
      expirationTimes[index$7] = -1;
      var hiddenUpdatesForLane = hiddenUpdates[index$7];
      if (null !== hiddenUpdatesForLane)
        for (hiddenUpdates[index$7] = null, index$7 = 0; index$7 < hiddenUpdatesForLane.length; index$7++) {
          var update = hiddenUpdatesForLane[index$7];
          null !== update && (update.lane &= -536870913);
        }
      remainingLanes &= ~lane;
    }
    0 !== spawnedLane && markSpawnedDeferredLane(root2, spawnedLane, 0);
    0 !== suspendedRetryLanes && 0 === updatedLanes && 0 !== root2.tag && (root2.suspendedLanes |= suspendedRetryLanes & ~(previouslyPendingLanes & ~finishedLanes));
  }
  function markSpawnedDeferredLane(root2, spawnedLane, entangledLanes) {
    root2.pendingLanes |= spawnedLane;
    root2.suspendedLanes &= ~spawnedLane;
    var spawnedLaneIndex = 31 - clz32(spawnedLane);
    root2.entangledLanes |= spawnedLane;
    root2.entanglements[spawnedLaneIndex] = root2.entanglements[spawnedLaneIndex] | 1073741824 | entangledLanes & 261930;
  }
  function markRootEntangled(root2, entangledLanes) {
    var rootEntangledLanes = root2.entangledLanes |= entangledLanes;
    for (root2 = root2.entanglements; rootEntangledLanes; ) {
      var index$8 = 31 - clz32(rootEntangledLanes), lane = 1 << index$8;
      lane & entangledLanes | root2[index$8] & entangledLanes && (root2[index$8] |= entangledLanes);
      rootEntangledLanes &= ~lane;
    }
  }
  function getBumpedLaneForHydration(root2, renderLanes2) {
    var renderLane = renderLanes2 & -renderLanes2;
    renderLane = 0 !== (renderLane & 42) ? 1 : getBumpedLaneForHydrationByLane(renderLane);
    return 0 !== (renderLane & (root2.suspendedLanes | renderLanes2)) ? 0 : renderLane;
  }
  function getBumpedLaneForHydrationByLane(lane) {
    switch (lane) {
      case 2:
        lane = 1;
        break;
      case 8:
        lane = 4;
        break;
      case 32:
        lane = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        lane = 128;
        break;
      case 268435456:
        lane = 134217728;
        break;
      default:
        lane = 0;
    }
    return lane;
  }
  function lanesToEventPriority(lanes) {
    lanes &= -lanes;
    return 2 < lanes ? 8 < lanes ? 0 !== (lanes & 134217727) ? 32 : 268435456 : 8 : 2;
  }
  function resolveUpdatePriority() {
    var updatePriority = ReactDOMSharedInternals.p;
    if (0 !== updatePriority) return updatePriority;
    updatePriority = window.event;
    return void 0 === updatePriority ? 32 : getEventPriority(updatePriority.type);
  }
  function runWithPriority(priority, fn) {
    var previousPriority = ReactDOMSharedInternals.p;
    try {
      return ReactDOMSharedInternals.p = priority, fn();
    } finally {
      ReactDOMSharedInternals.p = previousPriority;
    }
  }
  var randomKey = Math.random().toString(36).slice(2), internalInstanceKey = "__reactFiber$" + randomKey, internalPropsKey = "__reactProps$" + randomKey, internalContainerInstanceKey = "__reactContainer$" + randomKey, internalEventHandlersKey = "__reactEvents$" + randomKey, internalEventHandlerListenersKey = "__reactListeners$" + randomKey, internalEventHandlesSetKey = "__reactHandles$" + randomKey, internalRootNodeResourcesKey = "__reactResources$" + randomKey, internalHoistableMarker = "__reactMarker$" + randomKey, internalLoadPendingKey = "__reactLoad$" + randomKey;
  function detachDeletedInstance(node) {
    delete node[internalInstanceKey];
    delete node[internalPropsKey];
    delete node[internalEventHandlerListenersKey];
    delete node[internalEventHandlesSetKey];
  }
  function getClosestInstanceFromNode(targetNode) {
    var targetInst;
    if (targetInst = targetNode[internalInstanceKey]) return targetInst;
    for (var parentNode = targetNode.parentNode; parentNode; ) {
      if (targetInst = parentNode[internalContainerInstanceKey] || parentNode[internalInstanceKey]) {
        parentNode = targetInst.alternate;
        if (null !== targetInst.child || null !== parentNode && null !== parentNode.child)
          for (targetNode = getParentHydrationBoundary(targetNode); null !== targetNode; ) {
            if (parentNode = targetNode[internalInstanceKey]) return parentNode;
            targetNode = getParentHydrationBoundary(targetNode);
          }
        return targetInst;
      }
      targetNode = parentNode;
      parentNode = targetNode.parentNode;
    }
    return null;
  }
  function getInstanceFromNode(node) {
    if (node = node[internalInstanceKey] || node[internalContainerInstanceKey]) {
      var tag = node.tag;
      if (5 === tag || 6 === tag || 13 === tag || 31 === tag || 26 === tag || 27 === tag || 3 === tag)
        return node;
    }
    return null;
  }
  function getNodeFromInstance(inst) {
    var tag = inst.tag;
    if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return inst.stateNode;
    throw Error(formatProdErrorMessage(33));
  }
  function getResourcesFromRoot(root2) {
    var resources = root2[internalRootNodeResourcesKey];
    resources || (resources = root2[internalRootNodeResourcesKey] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() });
    return resources;
  }
  function markNodeAsHoistable(node) {
    node[internalHoistableMarker] = true;
  }
  function clearPendingLoadOnNode(node) {
    node[internalLoadPendingKey] = void 0;
  }
  var allNativeEvents = /* @__PURE__ */ new Set(), registrationNameDependencies = {};
  function registerTwoPhaseEvent(registrationName, dependencies) {
    registerDirectEvent(registrationName, dependencies);
    registerDirectEvent(registrationName + "Capture", dependencies);
  }
  function registerDirectEvent(registrationName, dependencies) {
    registrationNameDependencies[registrationName] = dependencies;
    for (registrationName = 0; registrationName < dependencies.length; registrationName++)
      allNativeEvents.add(dependencies[registrationName]);
  }
  var VALID_ATTRIBUTE_NAME_REGEX = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), illegalAttributeNameCache = {}, validatedAttributeNameCache = {};
  function isAttributeNameSafe(attributeName) {
    if (hasOwnProperty.call(validatedAttributeNameCache, attributeName))
      return true;
    if (hasOwnProperty.call(illegalAttributeNameCache, attributeName)) return false;
    if (VALID_ATTRIBUTE_NAME_REGEX.test(attributeName))
      return validatedAttributeNameCache[attributeName] = true;
    illegalAttributeNameCache[attributeName] = true;
    return false;
  }
  var viewTransitionMutationContext = false;
  function pushMutationContext() {
    var prev = viewTransitionMutationContext;
    viewTransitionMutationContext = false;
    return prev;
  }
  function setValueForAttribute(node, name, value) {
    if (isAttributeNameSafe(name))
      if (null === value) node.removeAttribute(name);
      else {
        switch (typeof value) {
          case "undefined":
          case "function":
          case "symbol":
            node.removeAttribute(name);
            return;
          case "boolean":
            var prefix$10 = name.toLowerCase().slice(0, 5);
            if ("data-" !== prefix$10 && "aria-" !== prefix$10) {
              node.removeAttribute(name);
              return;
            }
        }
        node.setAttribute(name, value);
      }
  }
  function setValueForKnownAttribute(node, name, value) {
    if (null === value) node.removeAttribute(name);
    else {
      switch (typeof value) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          node.removeAttribute(name);
          return;
      }
      node.setAttribute(name, value);
    }
  }
  function setValueForNamespacedAttribute(node, namespace, name, value) {
    if (null === value) node.removeAttribute(name);
    else {
      switch (typeof value) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          node.removeAttribute(name);
          return;
      }
      node.setAttributeNS(namespace, name, value);
    }
  }
  function getToStringValue(value) {
    switch (typeof value) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return value;
      case "object":
        return value;
      default:
        return "";
    }
  }
  function isCheckable(elem) {
    var type = elem.type;
    return (elem = elem.nodeName) && "input" === elem.toLowerCase() && ("checkbox" === type || "radio" === type);
  }
  function trackValueOnNode(node, valueField, currentValue) {
    var descriptor = Object.getOwnPropertyDescriptor(
      node.constructor.prototype,
      valueField
    );
    if (!node.hasOwnProperty(valueField) && "undefined" !== typeof descriptor && "function" === typeof descriptor.get && "function" === typeof descriptor.set) {
      var get = descriptor.get, set = descriptor.set;
      Object.defineProperty(node, valueField, {
        configurable: true,
        get: function() {
          return get.call(this);
        },
        set: function(value) {
          currentValue = "" + value;
          set.call(this, value);
        }
      });
      Object.defineProperty(node, valueField, {
        enumerable: descriptor.enumerable
      });
      return {
        getValue: function() {
          return currentValue;
        },
        setValue: function(value) {
          currentValue = "" + value;
        },
        stopTracking: function() {
          node._valueTracker = null;
          delete node[valueField];
        }
      };
    }
  }
  function track(node) {
    if (!node._valueTracker) {
      var valueField = isCheckable(node) ? "checked" : "value";
      node._valueTracker = trackValueOnNode(
        node,
        valueField,
        "" + node[valueField]
      );
    }
  }
  function updateValueIfChanged(node) {
    if (!node) return false;
    var tracker = node._valueTracker;
    if (!tracker) return true;
    var lastValue = tracker.getValue();
    var value = "";
    node && (value = isCheckable(node) ? node.checked ? "true" : "false" : node.value);
    node = value;
    return node !== lastValue ? (tracker.setValue(node), true) : false;
  }
  var escapeSelectorAttributeValueInsideDoubleQuotesRegex = /[\n"\\]/g;
  function escapeSelectorAttributeValueInsideDoubleQuotes(value) {
    return value.replace(
      escapeSelectorAttributeValueInsideDoubleQuotesRegex,
      function(ch) {
        return "\\" + ch.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function updateInput(element, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name) {
    element.name = "";
    null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type ? element.type = type : element.removeAttribute("type");
    if (null != value)
      if ("number" === type) {
        if (0 === value && "" === element.value || element.value != value)
          element.value = "" + getToStringValue(value);
      } else
        element.value !== "" + getToStringValue(value) && (element.value = "" + getToStringValue(value));
    else
      "submit" !== type && "reset" !== type || element.removeAttribute("value");
    null != value ? "number" === type && element.value == value ? setDefaultValue(element, getToStringValue(element.value)) : setDefaultValue(element, getToStringValue(value)) : null != defaultValue ? setDefaultValue(element, getToStringValue(defaultValue)) : null != lastDefaultValue && element.removeAttribute("value");
    null == checked && null != defaultChecked && (element.defaultChecked = !!defaultChecked);
    null != checked && (element.checked = checked && "function" !== typeof checked && "symbol" !== typeof checked);
    null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name ? element.name = "" + getToStringValue(name) : element.removeAttribute("name");
  }
  function initInput(element, value, defaultValue, checked, defaultChecked, type, name, isHydrating2) {
    null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type && (element.type = type);
    if (null != value || null != defaultValue) {
      if (!("submit" !== type && "reset" !== type || void 0 !== value && null !== value)) {
        track(element);
        return;
      }
      defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
      value = null != value ? "" + getToStringValue(value) : defaultValue;
      isHydrating2 || value === element.value || (element.value = value);
      element.defaultValue = value;
    }
    checked = null != checked ? checked : defaultChecked;
    checked = "function" !== typeof checked && "symbol" !== typeof checked && !!checked;
    element.checked = isHydrating2 ? element.checked : !!checked;
    element.defaultChecked = !!checked;
    null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name && (element.name = name);
    track(element);
  }
  function setDefaultValue(node, value) {
    node.defaultValue !== "" + value && (node.defaultValue = "" + value);
  }
  function updateOptions(node, multiple, propValue, setDefaultSelected) {
    node = node.options;
    if (multiple) {
      multiple = {};
      for (var i = 0; i < propValue.length; i++)
        multiple["$" + propValue[i]] = true;
      for (propValue = 0; propValue < node.length; propValue++)
        i = multiple.hasOwnProperty("$" + node[propValue].value), node[propValue].selected !== i && (node[propValue].selected = i), i && setDefaultSelected && (node[propValue].defaultSelected = true);
    } else {
      propValue = "" + getToStringValue(propValue);
      multiple = null;
      for (i = 0; i < node.length; i++) {
        if (node[i].value === propValue) {
          node[i].selected = true;
          setDefaultSelected && (node[i].defaultSelected = true);
          return;
        }
        null !== multiple || node[i].disabled || (multiple = node[i]);
      }
      null !== multiple && (multiple.selected = true);
    }
  }
  function updateTextarea(element, value, defaultValue) {
    if (null != value && (value = "" + getToStringValue(value), value !== element.value && (element.value = value), null == defaultValue)) {
      element.defaultValue !== value && (element.defaultValue = value);
      return;
    }
    element.defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
  }
  function initTextarea(element, value, defaultValue, children) {
    if (null == value) {
      if (null != children) {
        if (null != defaultValue) throw Error(formatProdErrorMessage(92));
        if (isArrayImpl(children)) {
          if (1 < children.length) throw Error(formatProdErrorMessage(93));
          children = children[0];
        }
        defaultValue = children;
      }
      null == defaultValue && (defaultValue = "");
      value = defaultValue;
    }
    defaultValue = getToStringValue(value);
    element.defaultValue = defaultValue;
    children = element.textContent;
    children === defaultValue && "" !== children && null !== children && (element.value = children);
    track(element);
  }
  function setTextContent(node, text) {
    if (text) {
      var firstChild = node.firstChild;
      if (firstChild && firstChild === node.lastChild && 3 === firstChild.nodeType) {
        firstChild.nodeValue = text;
        return;
      }
    }
    node.textContent = text;
  }
  var unitlessNumbers = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function setValueForStyle(style2, styleName, value) {
    var isCustomProperty = 0 === styleName.indexOf("--");
    null == value || "boolean" === typeof value || "" === value ? isCustomProperty ? style2.setProperty(styleName, "") : "float" === styleName ? style2.cssFloat = "" : style2[styleName] = "" : isCustomProperty ? style2.setProperty(styleName, value) : "number" !== typeof value || 0 === value || unitlessNumbers.has(styleName) ? "float" === styleName ? style2.cssFloat = value : style2[styleName] = ("" + value).trim() : style2[styleName] = value + "px";
  }
  function setValueForStyles(node, styles, prevStyles) {
    if (null != styles && "object" !== typeof styles)
      throw Error(formatProdErrorMessage(62));
    node = node.style;
    if (null != prevStyles) {
      for (var styleName in prevStyles)
        !prevStyles.hasOwnProperty(styleName) || null != styles && styles.hasOwnProperty(styleName) || (0 === styleName.indexOf("--") ? node.setProperty(styleName, "") : "float" === styleName ? node.cssFloat = "" : node[styleName] = "", viewTransitionMutationContext = true);
      for (var styleName$16 in styles)
        styleName = styles[styleName$16], styles.hasOwnProperty(styleName$16) && prevStyles[styleName$16] !== styleName && (setValueForStyle(node, styleName$16, styleName), viewTransitionMutationContext = true);
    } else
      for (var styleName$17 in styles)
        styles.hasOwnProperty(styleName$17) && setValueForStyle(node, styleName$17, styles[styleName$17]);
  }
  function isCustomElement(tagName) {
    if (-1 === tagName.indexOf("-")) return false;
    switch (tagName) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var aliases = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), isJavaScriptProtocol = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function sanitizeURL(url) {
    return isJavaScriptProtocol.test("" + url) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : url;
  }
  function noop$1() {
  }
  var currentReplayingEvent = null;
  function getEventTarget(nativeEvent) {
    nativeEvent = nativeEvent.target || nativeEvent.srcElement || window;
    nativeEvent.correspondingUseElement && (nativeEvent = nativeEvent.correspondingUseElement);
    return 3 === nativeEvent.nodeType ? nativeEvent.parentNode : nativeEvent;
  }
  var restoreTarget = null, restoreQueue = null;
  function restoreStateOfTarget(target) {
    var internalInstance = getInstanceFromNode(target);
    if (internalInstance && (target = internalInstance.stateNode)) {
      var props = target[internalPropsKey] || null;
      a: switch (target = internalInstance.stateNode, internalInstance.type) {
        case "input":
          updateInput(
            target,
            props.value,
            props.defaultValue,
            props.defaultValue,
            props.checked,
            props.defaultChecked,
            props.type,
            props.name
          );
          internalInstance = props.name;
          if ("radio" === props.type && null != internalInstance) {
            for (props = target; props.parentNode; ) props = props.parentNode;
            props = props.querySelectorAll(
              'input[name="' + escapeSelectorAttributeValueInsideDoubleQuotes(
                "" + internalInstance
              ) + '"][type="radio"]'
            );
            for (internalInstance = 0; internalInstance < props.length; internalInstance++) {
              var otherNode = props[internalInstance];
              if (otherNode !== target && otherNode.form === target.form) {
                var otherProps = otherNode[internalPropsKey] || null;
                if (!otherProps) throw Error(formatProdErrorMessage(90));
                updateInput(
                  otherNode,
                  otherProps.value,
                  otherProps.defaultValue,
                  otherProps.defaultValue,
                  otherProps.checked,
                  otherProps.defaultChecked,
                  otherProps.type,
                  otherProps.name
                );
              }
            }
            for (internalInstance = 0; internalInstance < props.length; internalInstance++)
              otherNode = props[internalInstance], otherNode.form === target.form && updateValueIfChanged(otherNode);
          }
          break a;
        case "textarea":
          updateTextarea(target, props.value, props.defaultValue);
          break a;
        case "select":
          internalInstance = props.value, null != internalInstance && updateOptions(target, !!props.multiple, internalInstance, false);
      }
    }
  }
  var isInsideEventHandler = false;
  function batchedUpdates$1(fn, a, b) {
    if (isInsideEventHandler) return fn(a, b);
    isInsideEventHandler = true;
    try {
      var JSCompiler_inline_result = fn(a);
      return JSCompiler_inline_result;
    } finally {
      if (isInsideEventHandler = false, null !== restoreTarget || null !== restoreQueue) {
        if (flushSyncWork$1(), restoreTarget && (a = restoreTarget, fn = restoreQueue, restoreQueue = restoreTarget = null, restoreStateOfTarget(a), fn))
          for (a = 0; a < fn.length; a++) restoreStateOfTarget(fn[a]);
      }
    }
  }
  function getListener(inst, registrationName) {
    var stateNode = inst.stateNode;
    if (null === stateNode) return null;
    var props = stateNode[internalPropsKey] || null;
    if (null === props) return null;
    stateNode = props[registrationName];
    a: switch (registrationName) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (props = !props.disabled) || (inst = inst.type, props = !("button" === inst || "input" === inst || "select" === inst || "textarea" === inst));
        inst = !props;
        break a;
      default:
        inst = false;
    }
    if (inst) return null;
    if (stateNode && "function" !== typeof stateNode)
      throw Error(
        formatProdErrorMessage(231, registrationName, typeof stateNode)
      );
    return stateNode;
  }
  var canUseDOM = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), passiveBrowserEventsSupported = false;
  if (canUseDOM)
    try {
      var options = {};
      Object.defineProperty(options, "passive", {
        get: function() {
          passiveBrowserEventsSupported = true;
        }
      });
      window.addEventListener("test", options, options);
      window.removeEventListener("test", options, options);
    } catch (e) {
      passiveBrowserEventsSupported = false;
    }
  var root = null, startText = null, fallbackText = null;
  function getData() {
    if (fallbackText) return fallbackText;
    var start, startValue = startText, startLength = startValue.length, end, endValue = "value" in root ? root.value : root.textContent, endLength = endValue.length;
    for (start = 0; start < startLength && startValue[start] === endValue[start]; start++) ;
    var minEnd = startLength - start;
    for (end = 1; end <= minEnd && startValue[startLength - end] === endValue[endLength - end]; end++) ;
    return fallbackText = endValue.slice(start, 1 < end ? 1 - end : void 0);
  }
  function getEventCharCode(nativeEvent) {
    var keyCode = nativeEvent.keyCode;
    "charCode" in nativeEvent ? (nativeEvent = nativeEvent.charCode, 0 === nativeEvent && 13 === keyCode && (nativeEvent = 13)) : nativeEvent = keyCode;
    10 === nativeEvent && (nativeEvent = 13);
    return 32 <= nativeEvent || 13 === nativeEvent ? nativeEvent : 0;
  }
  function functionThatReturnsTrue() {
    return true;
  }
  function functionThatReturnsFalse() {
    return false;
  }
  function createSyntheticEvent(Interface) {
    function SyntheticBaseEvent(reactName, reactEventType, targetInst, nativeEvent, nativeEventTarget) {
      this._reactName = reactName;
      this._targetInst = targetInst;
      this.type = reactEventType;
      this.nativeEvent = nativeEvent;
      this.target = nativeEventTarget;
      this.currentTarget = null;
      for (var propName in Interface)
        Interface.hasOwnProperty(propName) && (reactName = Interface[propName], this[propName] = reactName ? reactName(nativeEvent) : nativeEvent[propName]);
      this.isDefaultPrevented = (null != nativeEvent.defaultPrevented ? nativeEvent.defaultPrevented : false === nativeEvent.returnValue) ? functionThatReturnsTrue : functionThatReturnsFalse;
      this.isPropagationStopped = functionThatReturnsFalse;
      return this;
    }
    assign(SyntheticBaseEvent.prototype, {
      preventDefault: function() {
        this.defaultPrevented = true;
        var event = this.nativeEvent;
        event && (event.preventDefault ? event.preventDefault() : "unknown" !== typeof event.returnValue && (event.returnValue = false), this.isDefaultPrevented = functionThatReturnsTrue);
      },
      stopPropagation: function() {
        var event = this.nativeEvent;
        event && (event.stopPropagation ? event.stopPropagation() : "unknown" !== typeof event.cancelBubble && (event.cancelBubble = true), this.isPropagationStopped = functionThatReturnsTrue);
      },
      persist: function() {
      },
      isPersistent: functionThatReturnsTrue
    });
    return SyntheticBaseEvent;
  }
  var EventInterface = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(event) {
      return event.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, SyntheticEvent = createSyntheticEvent(EventInterface), UIEventInterface = assign({}, EventInterface, { view: 0, detail: 0 }), SyntheticUIEvent = createSyntheticEvent(UIEventInterface), lastMovementX, lastMovementY, lastMouseEvent, MouseEventInterface = assign({}, UIEventInterface, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: getEventModifierState,
    button: 0,
    buttons: 0,
    relatedTarget: function(event) {
      return void 0 === event.relatedTarget ? event.fromElement === event.srcElement ? event.toElement : event.fromElement : event.relatedTarget;
    },
    movementX: function(event) {
      if ("movementX" in event) return event.movementX;
      event !== lastMouseEvent && (lastMouseEvent && "mousemove" === event.type ? (lastMovementX = event.screenX - lastMouseEvent.screenX, lastMovementY = event.screenY - lastMouseEvent.screenY) : lastMovementY = lastMovementX = 0, lastMouseEvent = event);
      return lastMovementX;
    },
    movementY: function(event) {
      return "movementY" in event ? event.movementY : lastMovementY;
    }
  }), SyntheticMouseEvent = createSyntheticEvent(MouseEventInterface), DragEventInterface = assign({}, MouseEventInterface, { dataTransfer: 0 }), SyntheticDragEvent = createSyntheticEvent(DragEventInterface), FocusEventInterface = assign({}, UIEventInterface, { relatedTarget: 0 }), SyntheticFocusEvent = createSyntheticEvent(FocusEventInterface), AnimationEventInterface = assign({}, EventInterface, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), SyntheticAnimationEvent = createSyntheticEvent(AnimationEventInterface), ClipboardEventInterface = assign({}, EventInterface, {
    clipboardData: function(event) {
      return "clipboardData" in event ? event.clipboardData : window.clipboardData;
    }
  }), SyntheticClipboardEvent = createSyntheticEvent(ClipboardEventInterface), CompositionEventInterface = assign({}, EventInterface, { data: 0 }), SyntheticCompositionEvent = createSyntheticEvent(CompositionEventInterface), normalizeKey = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, translateToKey = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, modifierKeyToProp = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function modifierStateGetter(keyArg) {
    var nativeEvent = this.nativeEvent;
    return nativeEvent.getModifierState ? nativeEvent.getModifierState(keyArg) : (keyArg = modifierKeyToProp[keyArg]) ? !!nativeEvent[keyArg] : false;
  }
  function getEventModifierState() {
    return modifierStateGetter;
  }
  var KeyboardEventInterface = assign({}, UIEventInterface, {
    key: function(nativeEvent) {
      if (nativeEvent.key) {
        var key = normalizeKey[nativeEvent.key] || nativeEvent.key;
        if ("Unidentified" !== key) return key;
      }
      return "keypress" === nativeEvent.type ? (nativeEvent = getEventCharCode(nativeEvent), 13 === nativeEvent ? "Enter" : String.fromCharCode(nativeEvent)) : "keydown" === nativeEvent.type || "keyup" === nativeEvent.type ? translateToKey[nativeEvent.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: getEventModifierState,
    charCode: function(event) {
      return "keypress" === event.type ? getEventCharCode(event) : 0;
    },
    keyCode: function(event) {
      return "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
    },
    which: function(event) {
      return "keypress" === event.type ? getEventCharCode(event) : "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
    }
  }), SyntheticKeyboardEvent = createSyntheticEvent(KeyboardEventInterface), PointerEventInterface = assign({}, MouseEventInterface, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), SyntheticPointerEvent = createSyntheticEvent(PointerEventInterface), SubmitEventInterface = assign({}, EventInterface, { submitter: 0 }), SyntheticSubmitEvent = createSyntheticEvent(SubmitEventInterface), TouchEventInterface = assign({}, UIEventInterface, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: getEventModifierState
  }), SyntheticTouchEvent = createSyntheticEvent(TouchEventInterface), TransitionEventInterface = assign({}, EventInterface, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), SyntheticTransitionEvent = createSyntheticEvent(TransitionEventInterface), WheelEventInterface = assign({}, MouseEventInterface, {
    deltaX: function(event) {
      return "deltaX" in event ? event.deltaX : "wheelDeltaX" in event ? -event.wheelDeltaX : 0;
    },
    deltaY: function(event) {
      return "deltaY" in event ? event.deltaY : "wheelDeltaY" in event ? -event.wheelDeltaY : "wheelDelta" in event ? -event.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), SyntheticWheelEvent = createSyntheticEvent(WheelEventInterface), ToggleEventInterface = assign({}, EventInterface, {
    newState: 0,
    oldState: 0,
    source: 0
  }), SyntheticToggleEvent = createSyntheticEvent(ToggleEventInterface), END_KEYCODES = [9, 13, 27, 32], canUseCompositionEvent = canUseDOM && "CompositionEvent" in window, documentMode = null;
  canUseDOM && "documentMode" in document && (documentMode = document.documentMode);
  var canUseTextInputEvent = canUseDOM && "TextEvent" in window && !documentMode, useFallbackCompositionData = canUseDOM && (!canUseCompositionEvent || documentMode && 8 < documentMode && 11 >= documentMode), SPACEBAR_CHAR = String.fromCharCode(32), hasSpaceKeypress = false;
  function isFallbackCompositionEnd(domEventName, nativeEvent) {
    switch (domEventName) {
      case "keyup":
        return -1 !== END_KEYCODES.indexOf(nativeEvent.keyCode);
      case "keydown":
        return 229 !== nativeEvent.keyCode;
      case "keypress":
      case "mousedown":
      case "focusout":
        return true;
      default:
        return false;
    }
  }
  function getDataFromCustomEvent(nativeEvent) {
    nativeEvent = nativeEvent.detail;
    return "object" === typeof nativeEvent && "data" in nativeEvent ? nativeEvent.data : null;
  }
  var isComposing = false;
  function getNativeBeforeInputChars(domEventName, nativeEvent) {
    switch (domEventName) {
      case "compositionend":
        return getDataFromCustomEvent(nativeEvent);
      case "keypress":
        if (32 !== nativeEvent.which) return null;
        hasSpaceKeypress = true;
        return SPACEBAR_CHAR;
      case "textInput":
        return domEventName = nativeEvent.data, domEventName === SPACEBAR_CHAR && hasSpaceKeypress ? null : domEventName;
      default:
        return null;
    }
  }
  function getFallbackBeforeInputChars(domEventName, nativeEvent) {
    if (isComposing)
      return "compositionend" === domEventName || !canUseCompositionEvent && isFallbackCompositionEnd(domEventName, nativeEvent) ? (domEventName = getData(), fallbackText = startText = root = null, isComposing = false, domEventName) : null;
    switch (domEventName) {
      case "paste":
        return null;
      case "keypress":
        if (!(nativeEvent.ctrlKey || nativeEvent.altKey || nativeEvent.metaKey) || nativeEvent.ctrlKey && nativeEvent.altKey) {
          if (nativeEvent.char && 1 < nativeEvent.char.length)
            return nativeEvent.char;
          if (nativeEvent.which) return String.fromCharCode(nativeEvent.which);
        }
        return null;
      case "compositionend":
        return useFallbackCompositionData && "ko" !== nativeEvent.locale ? null : nativeEvent.data;
      default:
        return null;
    }
  }
  var supportedInputTypes = {
    color: true,
    date: true,
    datetime: true,
    "datetime-local": true,
    email: true,
    month: true,
    number: true,
    password: true,
    range: true,
    search: true,
    tel: true,
    text: true,
    time: true,
    url: true,
    week: true
  };
  function isTextInputElement(elem) {
    var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
    return "input" === nodeName ? !!supportedInputTypes[elem.type] : "textarea" === nodeName ? true : false;
  }
  function createAndAccumulateChangeEvent(dispatchQueue, inst, nativeEvent, target) {
    restoreTarget ? restoreQueue ? restoreQueue.push(target) : restoreQueue = [target] : restoreTarget = target;
    inst = accumulateTwoPhaseListeners(inst, "onChange");
    0 < inst.length && (nativeEvent = new SyntheticEvent(
      "onChange",
      "change",
      null,
      nativeEvent,
      target
    ), dispatchQueue.push({ event: nativeEvent, listeners: inst }));
  }
  var activeElement$1 = null, activeElementInst$1 = null;
  function runEventInBatch(dispatchQueue) {
    processDispatchQueue(dispatchQueue, 0);
  }
  function getInstIfValueChanged(targetInst) {
    var targetNode = getNodeFromInstance(targetInst);
    if (updateValueIfChanged(targetNode)) return targetInst;
  }
  function getTargetInstForChangeEvent(domEventName, targetInst) {
    if ("change" === domEventName) return targetInst;
  }
  var isInputEventSupported = false;
  if (canUseDOM) {
    var JSCompiler_inline_result$jscomp$318;
    if (canUseDOM) {
      var isSupported$jscomp$inline_474 = "oninput" in document;
      if (!isSupported$jscomp$inline_474) {
        var element$jscomp$inline_475 = document.createElement("div");
        element$jscomp$inline_475.setAttribute("oninput", "return;");
        isSupported$jscomp$inline_474 = "function" === typeof element$jscomp$inline_475.oninput;
      }
      JSCompiler_inline_result$jscomp$318 = isSupported$jscomp$inline_474;
    } else JSCompiler_inline_result$jscomp$318 = false;
    isInputEventSupported = JSCompiler_inline_result$jscomp$318 && (!document.documentMode || 9 < document.documentMode);
  }
  function stopWatchingForValueChange() {
    activeElement$1 && (activeElement$1.detachEvent("onpropertychange", handlePropertyChange), activeElementInst$1 = activeElement$1 = null);
  }
  function handlePropertyChange(nativeEvent) {
    if ("value" === nativeEvent.propertyName && getInstIfValueChanged(activeElementInst$1)) {
      var dispatchQueue = [];
      createAndAccumulateChangeEvent(
        dispatchQueue,
        activeElementInst$1,
        nativeEvent,
        getEventTarget(nativeEvent)
      );
      batchedUpdates$1(runEventInBatch, dispatchQueue);
    }
  }
  function handleEventsForInputEventPolyfill(domEventName, target, targetInst) {
    "focusin" === domEventName ? (stopWatchingForValueChange(), activeElement$1 = target, activeElementInst$1 = targetInst, activeElement$1.attachEvent("onpropertychange", handlePropertyChange)) : "focusout" === domEventName && stopWatchingForValueChange();
  }
  function getTargetInstForInputEventPolyfill(domEventName) {
    if ("selectionchange" === domEventName || "keyup" === domEventName || "keydown" === domEventName)
      return getInstIfValueChanged(activeElementInst$1);
  }
  function getTargetInstForClickEvent(domEventName, targetInst) {
    if ("click" === domEventName) return getInstIfValueChanged(targetInst);
  }
  function getTargetInstForInputOrChangeEvent(domEventName, targetInst) {
    if ("input" === domEventName || "change" === domEventName)
      return getInstIfValueChanged(targetInst);
  }
  function is(x, y) {
    return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
  }
  var objectIs = "function" === typeof Object.is ? Object.is : is;
  function shallowEqual(objA, objB) {
    if (objectIs(objA, objB)) return true;
    if ("object" !== typeof objA || null === objA || "object" !== typeof objB || null === objB)
      return false;
    var keysA = Object.keys(objA), keysB = Object.keys(objB);
    if (keysA.length !== keysB.length) return false;
    for (keysB = 0; keysB < keysA.length; keysB++) {
      var currentKey = keysA[keysB];
      if (!hasOwnProperty.call(objB, currentKey) || !objectIs(objA[currentKey], objB[currentKey]))
        return false;
    }
    return true;
  }
  function getActiveElement(doc) {
    doc = doc || ("undefined" !== typeof document ? document : void 0);
    if ("undefined" === typeof doc) return null;
    try {
      return doc.activeElement || doc.body;
    } catch (e$20) {
      return doc.body;
    }
  }
  function getLeafNode(node) {
    for (; node && node.firstChild; ) node = node.firstChild;
    return node;
  }
  function getNodeForCharacterOffset(root2, offset) {
    var node = getLeafNode(root2);
    root2 = 0;
    for (var nodeEnd; node; ) {
      if (3 === node.nodeType) {
        nodeEnd = root2 + node.textContent.length;
        if (root2 <= offset && nodeEnd >= offset)
          return { node, offset: offset - root2 };
        root2 = nodeEnd;
      }
      a: {
        for (; node; ) {
          if (node.nextSibling) {
            node = node.nextSibling;
            break a;
          }
          node = node.parentNode;
        }
        node = void 0;
      }
      node = getLeafNode(node);
    }
  }
  function containsNode(outerNode, innerNode) {
    return outerNode && innerNode ? outerNode === innerNode ? true : outerNode && 3 === outerNode.nodeType ? false : innerNode && 3 === innerNode.nodeType ? containsNode(outerNode, innerNode.parentNode) : "contains" in outerNode ? outerNode.contains(innerNode) : outerNode.compareDocumentPosition ? !!(outerNode.compareDocumentPosition(innerNode) & 16) : false : false;
  }
  function getActiveElementDeep(containerInfo) {
    containerInfo = null != containerInfo && null != containerInfo.ownerDocument && null != containerInfo.ownerDocument.defaultView ? containerInfo.ownerDocument.defaultView : window;
    for (var element = getActiveElement(containerInfo.document); element instanceof containerInfo.HTMLIFrameElement; ) {
      try {
        var JSCompiler_inline_result = "string" === typeof element.contentWindow.location.href;
      } catch (err) {
        JSCompiler_inline_result = false;
      }
      if (JSCompiler_inline_result) containerInfo = element.contentWindow;
      else break;
      element = getActiveElement(containerInfo.document);
    }
    return element;
  }
  function hasSelectionCapabilities(elem) {
    var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
    return nodeName && ("input" === nodeName && ("text" === elem.type || "search" === elem.type || "tel" === elem.type || "url" === elem.type || "password" === elem.type) || "textarea" === nodeName || "true" === elem.contentEditable);
  }
  var skipSelectionChangeEvent = canUseDOM && "documentMode" in document && 11 >= document.documentMode, activeElement = null, activeElementInst = null, lastSelection = null, mouseDown = false;
  function constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget) {
    var doc = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget.document : 9 === nativeEventTarget.nodeType ? nativeEventTarget : nativeEventTarget.ownerDocument;
    mouseDown || null == activeElement || activeElement !== getActiveElement(doc) || (doc = activeElement, "selectionStart" in doc && hasSelectionCapabilities(doc) ? doc = { start: doc.selectionStart, end: doc.selectionEnd } : (doc = (doc.ownerDocument && doc.ownerDocument.defaultView || window).getSelection(), doc = {
      anchorNode: doc.anchorNode,
      anchorOffset: doc.anchorOffset,
      focusNode: doc.focusNode,
      focusOffset: doc.focusOffset
    }), lastSelection && shallowEqual(lastSelection, doc) || (lastSelection = doc, doc = accumulateTwoPhaseListeners(activeElementInst, "onSelect"), 0 < doc.length && (nativeEvent = new SyntheticEvent(
      "onSelect",
      "select",
      null,
      nativeEvent,
      nativeEventTarget
    ), dispatchQueue.push({ event: nativeEvent, listeners: doc }), nativeEvent.target = activeElement)));
  }
  function makePrefixMap(styleProp, eventName) {
    var prefixes = {};
    prefixes[styleProp.toLowerCase()] = eventName.toLowerCase();
    prefixes["Webkit" + styleProp] = "webkit" + eventName;
    prefixes["Moz" + styleProp] = "moz" + eventName;
    return prefixes;
  }
  var vendorPrefixes = {
    animationend: makePrefixMap("Animation", "AnimationEnd"),
    animationiteration: makePrefixMap("Animation", "AnimationIteration"),
    animationstart: makePrefixMap("Animation", "AnimationStart"),
    transitionrun: makePrefixMap("Transition", "TransitionRun"),
    transitionstart: makePrefixMap("Transition", "TransitionStart"),
    transitioncancel: makePrefixMap("Transition", "TransitionCancel"),
    transitionend: makePrefixMap("Transition", "TransitionEnd")
  }, prefixedEventNames = {}, style = {};
  canUseDOM && (style = document.createElement("div").style, "AnimationEvent" in window || (delete vendorPrefixes.animationend.animation, delete vendorPrefixes.animationiteration.animation, delete vendorPrefixes.animationstart.animation), "TransitionEvent" in window || delete vendorPrefixes.transitionend.transition);
  function getVendorPrefixedEventName(eventName) {
    if (prefixedEventNames[eventName]) return prefixedEventNames[eventName];
    if (!vendorPrefixes[eventName]) return eventName;
    var prefixMap = vendorPrefixes[eventName], styleProp;
    for (styleProp in prefixMap)
      if (prefixMap.hasOwnProperty(styleProp) && styleProp in style)
        return prefixedEventNames[eventName] = prefixMap[styleProp];
    return eventName;
  }
  var ANIMATION_END = getVendorPrefixedEventName("animationend"), ANIMATION_ITERATION = getVendorPrefixedEventName("animationiteration"), ANIMATION_START = getVendorPrefixedEventName("animationstart"), TRANSITION_RUN = getVendorPrefixedEventName("transitionrun"), TRANSITION_START = getVendorPrefixedEventName("transitionstart"), TRANSITION_CANCEL = getVendorPrefixedEventName("transitioncancel"), TRANSITION_END = getVendorPrefixedEventName("transitionend"), topLevelEventsToReactNames = /* @__PURE__ */ new Map(), simpleEventPluginEvents = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  simpleEventPluginEvents.push("scrollEnd");
  function registerSimpleEvent(domEventName, reactName) {
    topLevelEventsToReactNames.set(domEventName, reactName);
    registerTwoPhaseEvent(reactName, [domEventName]);
  }
  var globalClientIdCounter$1 = 0;
  function getViewTransitionName(props, instance) {
    if (null != props.name && "auto" !== props.name) return props.name;
    if (null !== instance.autoName) return instance.autoName;
    props = pendingEffectsRoot.identifierPrefix;
    var globalClientId = globalClientIdCounter$1++;
    props = "_" + props + "t_" + globalClientId.toString(32) + "_";
    return instance.autoName = props;
  }
  function getClassNameByType(classByType) {
    if (null == classByType || "string" === typeof classByType)
      return classByType;
    var className = null, activeTypes = pendingTransitionTypes;
    if (null !== activeTypes)
      for (var i = 0; i < activeTypes.length; i++) {
        var match = classByType[activeTypes[i]];
        if (null != match) {
          if ("none" === match) return "none";
          className = null == className ? match : className + (" " + match);
        }
      }
    return null == className ? classByType.default : className;
  }
  function getViewTransitionClassName(defaultClass, eventClass) {
    defaultClass = getClassNameByType(defaultClass);
    eventClass = getClassNameByType(eventClass);
    return null == eventClass ? "auto" === defaultClass ? null : defaultClass : "auto" === eventClass ? null : eventClass;
  }
  var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
    if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
      var event = new window.ErrorEvent("error", {
        bubbles: true,
        cancelable: true,
        message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
        error
      });
      if (!window.dispatchEvent(event)) return;
    } else if ("object" === typeof process && "function" === typeof process.emit) {
      process.emit("uncaughtException", error);
      return;
    }
    console.error(error);
  }, concurrentQueues = [], concurrentQueuesIndex = 0, concurrentlyUpdatedLanes = 0;
  function finishQueueingConcurrentUpdates() {
    for (var endIndex = concurrentQueuesIndex, i = concurrentlyUpdatedLanes = concurrentQueuesIndex = 0; i < endIndex; ) {
      var fiber = concurrentQueues[i];
      concurrentQueues[i++] = null;
      var queue = concurrentQueues[i];
      concurrentQueues[i++] = null;
      var update = concurrentQueues[i];
      concurrentQueues[i++] = null;
      var lane = concurrentQueues[i];
      concurrentQueues[i++] = null;
      if (null !== queue && null !== update) {
        var pending = queue.pending;
        null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
        queue.pending = update;
      }
      0 !== lane && markUpdateLaneFromFiberToRoot(fiber, update, lane);
    }
  }
  function enqueueUpdate$1(fiber, queue, update, lane) {
    concurrentQueues[concurrentQueuesIndex++] = fiber;
    concurrentQueues[concurrentQueuesIndex++] = queue;
    concurrentQueues[concurrentQueuesIndex++] = update;
    concurrentQueues[concurrentQueuesIndex++] = lane;
    concurrentlyUpdatedLanes |= lane;
    fiber.lanes |= lane;
    fiber = fiber.alternate;
    null !== fiber && (fiber.lanes |= lane);
  }
  function enqueueConcurrentHookUpdate(fiber, queue, update, lane) {
    enqueueUpdate$1(fiber, queue, update, lane);
    return getRootForUpdatedFiber(fiber);
  }
  function enqueueConcurrentRenderForLane(fiber, lane) {
    enqueueUpdate$1(fiber, null, null, lane);
    return getRootForUpdatedFiber(fiber);
  }
  function markUpdateLaneFromFiberToRoot(sourceFiber, update, lane) {
    sourceFiber.lanes |= lane;
    var alternate = sourceFiber.alternate;
    null !== alternate && (alternate.lanes |= lane);
    for (var isHidden = false, parent = sourceFiber.return; null !== parent; )
      parent.childLanes |= lane, alternate = parent.alternate, null !== alternate && (alternate.childLanes |= lane), 22 === parent.tag && (sourceFiber = parent.stateNode, null === sourceFiber || sourceFiber._visibility & 1 || (isHidden = true)), sourceFiber = parent, parent = parent.return;
    return 3 === sourceFiber.tag ? (parent = sourceFiber.stateNode, isHidden && null !== update && (isHidden = 31 - clz32(lane), sourceFiber = parent.hiddenUpdates, alternate = sourceFiber[isHidden], null === alternate ? sourceFiber[isHidden] = [update] : alternate.push(update), update.lane = lane | 536870912), parent) : null;
  }
  function getRootForUpdatedFiber(sourceFiber) {
    if (50 < nestedUpdateCount)
      throw nestedUpdateCount = 0, rootWithNestedUpdates = null, Error(formatProdErrorMessage(185));
    for (var parent = sourceFiber.return; null !== parent; )
      sourceFiber = parent, parent = sourceFiber.return;
    return 3 === sourceFiber.tag ? sourceFiber.stateNode : null;
  }
  var emptyContextObject = {};
  function FiberNode(tag, pendingProps, key, mode) {
    this.tag = tag;
    this.key = key;
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
    this.index = 0;
    this.refCleanup = this.ref = null;
    this.pendingProps = pendingProps;
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
    this.mode = mode;
    this.subtreeFlags = this.flags = 0;
    this.deletions = null;
    this.childLanes = this.lanes = 0;
    this.alternate = null;
  }
  function createFiberImplClass(tag, pendingProps, key, mode) {
    return new FiberNode(tag, pendingProps, key, mode);
  }
  function shouldConstruct(Component) {
    Component = Component.prototype;
    return !(!Component || !Component.isReactComponent);
  }
  function createWorkInProgress(current, pendingProps) {
    var workInProgress2 = current.alternate;
    null === workInProgress2 ? (workInProgress2 = createFiberImplClass(
      current.tag,
      pendingProps,
      current.key,
      current.mode
    ), workInProgress2.elementType = current.elementType, workInProgress2.type = current.type, workInProgress2.stateNode = current.stateNode, workInProgress2.alternate = current, current.alternate = workInProgress2) : (workInProgress2.pendingProps = pendingProps, workInProgress2.type = current.type, workInProgress2.flags = 0, workInProgress2.subtreeFlags = 0, workInProgress2.deletions = null);
    workInProgress2.flags = current.flags & 1206910976;
    workInProgress2.childLanes = current.childLanes;
    workInProgress2.lanes = current.lanes;
    workInProgress2.child = current.child;
    workInProgress2.memoizedProps = current.memoizedProps;
    workInProgress2.memoizedState = current.memoizedState;
    workInProgress2.updateQueue = current.updateQueue;
    pendingProps = current.dependencies;
    workInProgress2.dependencies = null === pendingProps ? null : { lanes: pendingProps.lanes, firstContext: pendingProps.firstContext };
    workInProgress2.sibling = current.sibling;
    workInProgress2.index = current.index;
    workInProgress2.ref = current.ref;
    workInProgress2.refCleanup = current.refCleanup;
    return workInProgress2;
  }
  function resetWorkInProgress(workInProgress2, renderLanes2) {
    workInProgress2.flags &= 1206910978;
    var current = workInProgress2.alternate;
    null === current ? (workInProgress2.childLanes = 0, workInProgress2.lanes = renderLanes2, workInProgress2.child = null, workInProgress2.subtreeFlags = 0, workInProgress2.memoizedProps = null, workInProgress2.memoizedState = null, workInProgress2.updateQueue = null, workInProgress2.dependencies = null, workInProgress2.stateNode = null) : (workInProgress2.childLanes = current.childLanes, workInProgress2.lanes = current.lanes, workInProgress2.child = current.child, workInProgress2.subtreeFlags = 0, workInProgress2.deletions = null, workInProgress2.memoizedProps = current.memoizedProps, workInProgress2.memoizedState = current.memoizedState, workInProgress2.updateQueue = current.updateQueue, workInProgress2.type = current.type, renderLanes2 = current.dependencies, workInProgress2.dependencies = null === renderLanes2 ? null : {
      lanes: renderLanes2.lanes,
      firstContext: renderLanes2.firstContext
    });
    return workInProgress2;
  }
  function createFiberFromTypeAndProps(type, key, pendingProps, owner, mode, lanes) {
    var fiberTag = 0;
    owner = type;
    if ("function" === typeof owner) shouldConstruct(owner) && (fiberTag = 1);
    else if ("string" === typeof owner)
      fiberTag = isHostHoistableType(
        type,
        pendingProps,
        contextStackCursor.current
      ) ? 26 : "html" === type || "head" === type || "body" === type ? 27 : 5;
    else
      a: switch (owner) {
        case REACT_ACTIVITY_TYPE:
          return type = createFiberImplClass(31, pendingProps, key, mode), type.elementType = REACT_ACTIVITY_TYPE, type.lanes = lanes, type;
        case REACT_FRAGMENT_TYPE:
          return createFiberFromFragment(pendingProps.children, mode, lanes, key);
        case REACT_STRICT_MODE_TYPE:
          fiberTag = 8;
          mode |= 24;
          break;
        case REACT_PROFILER_TYPE:
          return type = createFiberImplClass(12, pendingProps, key, mode | 2), type.elementType = REACT_PROFILER_TYPE, type.lanes = lanes, type;
        case REACT_SUSPENSE_TYPE:
          return type = createFiberImplClass(13, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_TYPE, type.lanes = lanes, type;
        case REACT_SUSPENSE_LIST_TYPE:
          return type = createFiberImplClass(19, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_LIST_TYPE, type.lanes = lanes, type;
        case REACT_LEGACY_HIDDEN_TYPE:
        case REACT_VIEW_TRANSITION_TYPE:
          return type = mode | 32, type = createFiberImplClass(30, pendingProps, key, type), type.elementType = REACT_VIEW_TRANSITION_TYPE, type.lanes = lanes, type.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, type;
        default:
          if ("object" === typeof owner && null !== owner)
            switch (owner.$$typeof) {
              case REACT_CONTEXT_TYPE:
                fiberTag = 10;
                break a;
              case REACT_CONSUMER_TYPE:
                fiberTag = 9;
                break a;
              case REACT_FORWARD_REF_TYPE:
                fiberTag = 11;
                break a;
              case REACT_MEMO_TYPE:
                fiberTag = 14;
                break a;
              case REACT_LAZY_TYPE:
                fiberTag = 16;
                owner = null;
                break a;
            }
          fiberTag = 29;
          pendingProps = Error(
            formatProdErrorMessage(130, null === type ? "null" : typeof type, "")
          );
          owner = null;
      }
    key = createFiberImplClass(fiberTag, pendingProps, key, mode);
    key.elementType = type;
    key.type = owner;
    key.lanes = lanes;
    return key;
  }
  function createFiberFromFragment(elements, mode, lanes, key) {
    elements = createFiberImplClass(7, elements, key, mode);
    elements.lanes = lanes;
    return elements;
  }
  function createFiberFromText(content, mode, lanes) {
    content = createFiberImplClass(6, content, null, mode);
    content.lanes = lanes;
    return content;
  }
  function createFiberFromDehydratedFragment(dehydratedNode) {
    var fiber = createFiberImplClass(18, null, null, 0);
    fiber.stateNode = dehydratedNode;
    return fiber;
  }
  function createFiberFromPortal(portal, mode, lanes) {
    mode = createFiberImplClass(
      4,
      null !== portal.children ? portal.children : [],
      portal.key,
      mode
    );
    mode.lanes = lanes;
    mode.stateNode = {
      containerInfo: portal.containerInfo,
      pendingChildren: null,
      implementation: portal.implementation
    };
    return mode;
  }
  var CapturedStacks = /* @__PURE__ */ new WeakMap();
  function createCapturedValueAtFiber(value, source) {
    if ("object" === typeof value && null !== value) {
      var existing = CapturedStacks.get(value);
      if (void 0 !== existing) return existing;
      source = {
        value,
        source,
        stack: getStackByFiberInDevAndProd(source)
      };
      CapturedStacks.set(value, source);
      return source;
    }
    return {
      value,
      source,
      stack: getStackByFiberInDevAndProd(source)
    };
  }
  var forkStack = [], forkStackIndex = 0, treeForkProvider = null, treeForkCount = 0, idStack = [], idStackIndex = 0, treeContextProvider = null, treeContextId = 1, treeContextOverflow = "";
  function pushTreeFork(workInProgress2, totalChildren) {
    forkStack[forkStackIndex++] = treeForkCount;
    forkStack[forkStackIndex++] = treeForkProvider;
    treeForkProvider = workInProgress2;
    treeForkCount = totalChildren;
  }
  function pushTreeId(workInProgress2, totalChildren, index2) {
    idStack[idStackIndex++] = treeContextId;
    idStack[idStackIndex++] = treeContextOverflow;
    idStack[idStackIndex++] = treeContextProvider;
    treeContextProvider = workInProgress2;
    var baseIdWithLeadingBit = treeContextId;
    workInProgress2 = treeContextOverflow;
    var baseLength = 32 - clz32(baseIdWithLeadingBit) - 1;
    baseIdWithLeadingBit &= ~(1 << baseLength);
    index2 += 1;
    var length = 32 - clz32(totalChildren) + baseLength;
    if (30 < length) {
      var numberOfOverflowBits = baseLength - baseLength % 5;
      length = (baseIdWithLeadingBit & (1 << numberOfOverflowBits) - 1).toString(32);
      baseIdWithLeadingBit >>= numberOfOverflowBits;
      baseLength -= numberOfOverflowBits;
      treeContextId = 1 << 32 - clz32(totalChildren) + baseLength | index2 << baseLength | baseIdWithLeadingBit;
      treeContextOverflow = length + workInProgress2;
    } else
      treeContextId = 1 << length | index2 << baseLength | baseIdWithLeadingBit, treeContextOverflow = workInProgress2;
  }
  function pushMaterializedTreeId(workInProgress2) {
    null !== workInProgress2.return && (pushTreeFork(workInProgress2, 1), pushTreeId(workInProgress2, 1, 0));
  }
  function popTreeContext(workInProgress2) {
    for (; workInProgress2 === treeForkProvider; )
      treeForkProvider = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null, treeForkCount = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null;
    for (; workInProgress2 === treeContextProvider; )
      treeContextProvider = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextOverflow = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextId = idStack[--idStackIndex], idStack[idStackIndex] = null;
  }
  function restoreSuspendedTreeContext(workInProgress2, suspendedContext) {
    idStack[idStackIndex++] = treeContextId;
    idStack[idStackIndex++] = treeContextOverflow;
    idStack[idStackIndex++] = treeContextProvider;
    treeContextId = suspendedContext.id;
    treeContextOverflow = suspendedContext.overflow;
    treeContextProvider = workInProgress2;
  }
  var hydrationParentFiber = null, nextHydratableInstance = null, isHydrating = false, hydrationErrors = null, rootOrSingletonContext = false, HydrationMismatchException = Error(formatProdErrorMessage(519));
  function throwOnHydrationMismatch(fiber) {
    var error = Error(
      formatProdErrorMessage(
        418,
        1 < arguments.length && void 0 !== arguments[1] && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    queueHydrationError(createCapturedValueAtFiber(error, fiber));
    throw HydrationMismatchException;
  }
  function prepareToHydrateHostInstance(fiber) {
    var instance = fiber.stateNode, type = fiber.type, props = fiber.memoizedProps;
    instance[internalInstanceKey] = fiber;
    instance[internalPropsKey] = props;
    switch (type) {
      case "dialog":
        listenToNonDelegatedEvent("cancel", instance);
        listenToNonDelegatedEvent("close", instance);
        break;
      case "iframe":
      case "object":
      case "embed":
        listenToNonDelegatedEvent("load", instance);
        break;
      case "video":
      case "audio":
        for (type = 0; type < mediaEventTypes.length; type++)
          listenToNonDelegatedEvent(mediaEventTypes[type], instance);
        break;
      case "source":
        listenToNonDelegatedEvent("error", instance);
        break;
      case "img":
      case "image":
      case "link":
        listenToNonDelegatedEvent("error", instance);
        listenToNonDelegatedEvent("load", instance);
        break;
      case "details":
        listenToNonDelegatedEvent("toggle", instance);
        break;
      case "input":
        listenToNonDelegatedEvent("invalid", instance);
        initInput(
          instance,
          props.value,
          props.defaultValue,
          props.checked,
          props.defaultChecked,
          props.type,
          props.name,
          true
        );
        break;
      case "select":
        listenToNonDelegatedEvent("invalid", instance);
        break;
      case "textarea":
        listenToNonDelegatedEvent("invalid", instance), initTextarea(instance, props.value, props.defaultValue, props.children);
    }
    type = props.children;
    "string" !== typeof type && "number" !== typeof type && "bigint" !== typeof type || instance.textContent === "" + type || true === props.suppressHydrationWarning || checkForUnmatchedText(instance.textContent, type) ? (null != props.popover && (listenToNonDelegatedEvent("beforetoggle", instance), listenToNonDelegatedEvent("toggle", instance)), null != props.onScroll && listenToNonDelegatedEvent("scroll", instance), null != props.onScrollEnd && listenToNonDelegatedEvent("scrollend", instance), null != props.onClick && (instance.onclick = noop$1), instance = true) : instance = false;
    instance || throwOnHydrationMismatch(fiber, true);
  }
  function popToNextHostParent(fiber) {
    for (hydrationParentFiber = fiber.return; hydrationParentFiber; )
      switch (hydrationParentFiber.tag) {
        case 5:
        case 31:
        case 13:
          rootOrSingletonContext = false;
          return;
        case 27:
        case 3:
          rootOrSingletonContext = true;
          return;
        default:
          hydrationParentFiber = hydrationParentFiber.return;
      }
  }
  function popHydrationState(fiber) {
    if (fiber !== hydrationParentFiber) return false;
    if (!isHydrating) return popToNextHostParent(fiber), isHydrating = true, false;
    var tag = fiber.tag, JSCompiler_temp;
    if (JSCompiler_temp = 3 !== tag && 27 !== tag) {
      if (JSCompiler_temp = 5 === tag)
        JSCompiler_temp = fiber.type, JSCompiler_temp = !("form" !== JSCompiler_temp && "button" !== JSCompiler_temp) || shouldSetTextContent(fiber.type, fiber.memoizedProps);
      JSCompiler_temp = !JSCompiler_temp;
    }
    JSCompiler_temp && nextHydratableInstance && throwOnHydrationMismatch(fiber);
    popToNextHostParent(fiber);
    if (13 === tag) {
      fiber = fiber.memoizedState;
      fiber = null !== fiber ? fiber.dehydrated : null;
      if (!fiber) throw Error(formatProdErrorMessage(317));
      nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
    } else if (31 === tag) {
      fiber = fiber.memoizedState;
      fiber = null !== fiber ? fiber.dehydrated : null;
      if (!fiber) throw Error(formatProdErrorMessage(317));
      nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
    } else
      27 === tag ? (tag = nextHydratableInstance, isSingletonScope(fiber.type) ? (fiber = previousHydratableOnEnteringScopedSingleton, previousHydratableOnEnteringScopedSingleton = null, nextHydratableInstance = fiber) : nextHydratableInstance = tag) : nextHydratableInstance = hydrationParentFiber ? getNextHydratable(fiber.stateNode.nextSibling) : null;
    return true;
  }
  function resetHydrationState() {
    nextHydratableInstance = hydrationParentFiber = null;
    isHydrating = false;
  }
  function upgradeHydrationErrorsToRecoverable() {
    var queuedErrors = hydrationErrors;
    null !== queuedErrors && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = queuedErrors : workInProgressRootRecoverableErrors.push.apply(
      workInProgressRootRecoverableErrors,
      queuedErrors
    ), hydrationErrors = null);
    return queuedErrors;
  }
  function queueHydrationError(error) {
    null === hydrationErrors ? hydrationErrors = [error] : hydrationErrors.push(error);
  }
  var valueCursor = createCursor(null), currentlyRenderingFiber$1 = null, lastContextDependency = null;
  function pushProvider(providerFiber, context, nextValue) {
    push(valueCursor, context._currentValue);
    context._currentValue = nextValue;
  }
  function popProvider(context) {
    context._currentValue = valueCursor.current;
    pop(valueCursor);
  }
  function scheduleContextWorkOnParentPath(parent, renderLanes2, propagationRoot) {
    for (; null !== parent; ) {
      var alternate = parent.alternate;
      (parent.childLanes & renderLanes2) !== renderLanes2 ? (parent.childLanes |= renderLanes2, null !== alternate && (alternate.childLanes |= renderLanes2)) : null !== alternate && (alternate.childLanes & renderLanes2) !== renderLanes2 && (alternate.childLanes |= renderLanes2);
      if (parent === propagationRoot) break;
      parent = parent.return;
    }
  }
  function propagateContextChanges(workInProgress2, contexts, renderLanes2, forcePropagateEntireTree) {
    var fiber = workInProgress2.child;
    null !== fiber && (fiber.return = workInProgress2);
    for (; null !== fiber; ) {
      var list = fiber.dependencies;
      if (null !== list) {
        var nextFiber = fiber.child;
        list = list.firstContext;
        a: for (; null !== list; ) {
          var dependency = list;
          list = fiber;
          for (var i = 0; i < contexts.length; i++)
            if (dependency.context === contexts[i]) {
              list.lanes |= renderLanes2;
              dependency = list.alternate;
              null !== dependency && (dependency.lanes |= renderLanes2);
              scheduleContextWorkOnParentPath(
                list.return,
                renderLanes2,
                workInProgress2
              );
              forcePropagateEntireTree || (nextFiber = null);
              break a;
            }
          list = dependency.next;
        }
      } else if (18 === fiber.tag) {
        nextFiber = fiber.return;
        if (null === nextFiber) throw Error(formatProdErrorMessage(341));
        nextFiber.lanes |= renderLanes2;
        list = nextFiber.alternate;
        null !== list && (list.lanes |= renderLanes2);
        scheduleContextWorkOnParentPath(nextFiber, renderLanes2, workInProgress2);
        nextFiber = null;
      } else
        13 === fiber.tag && null !== fiber.memoizedState && null === fiber.memoizedState.dehydrated ? (fiber.lanes |= renderLanes2, nextFiber = fiber.alternate, null !== nextFiber && (nextFiber.lanes |= renderLanes2), scheduleContextWorkOnParentPath(
          fiber.return,
          renderLanes2,
          workInProgress2
        ), nextFiber = fiber.child, nextFiber = null !== nextFiber ? nextFiber.sibling : null) : nextFiber = fiber.child;
      if (null !== nextFiber) nextFiber.return = fiber;
      else
        for (nextFiber = fiber; null !== nextFiber; ) {
          if (nextFiber === workInProgress2) {
            nextFiber = null;
            break;
          }
          fiber = nextFiber.sibling;
          if (null !== fiber) {
            fiber.return = nextFiber.return;
            nextFiber = fiber;
            break;
          }
          nextFiber = nextFiber.return;
        }
      fiber = nextFiber;
    }
  }
  function propagateParentContextChanges(current, workInProgress2, renderLanes2, forcePropagateEntireTree) {
    current = null;
    for (var parent = workInProgress2, isInsidePropagationBailout = false; null !== parent; ) {
      if (!isInsidePropagationBailout) {
        if (0 !== (parent.flags & 524288)) isInsidePropagationBailout = true;
        else if (0 !== (parent.flags & 262144)) break;
      }
      if (10 === parent.tag) {
        var currentParent = parent.alternate;
        if (null === currentParent) throw Error(formatProdErrorMessage(387));
        currentParent = currentParent.memoizedProps;
        if (null !== currentParent) {
          var context = parent.type;
          objectIs(parent.pendingProps.value, currentParent.value) || (null !== current ? current.push(context) : current = [context]);
        }
      } else if (parent === hostTransitionProviderCursor.current) {
        currentParent = parent.alternate;
        if (null === currentParent) throw Error(formatProdErrorMessage(387));
        currentParent.memoizedState.memoizedState !== parent.memoizedState.memoizedState && (null !== current ? current.push(HostTransitionContext) : current = [HostTransitionContext]);
      }
      parent = parent.return;
    }
    null !== current && propagateContextChanges(
      workInProgress2,
      current,
      renderLanes2,
      forcePropagateEntireTree
    );
    workInProgress2.flags |= 262144;
    return null !== current;
  }
  function checkIfContextChanged(currentDependencies) {
    for (currentDependencies = currentDependencies.firstContext; null !== currentDependencies; ) {
      if (!objectIs(
        currentDependencies.context._currentValue,
        currentDependencies.memoizedValue
      ))
        return true;
      currentDependencies = currentDependencies.next;
    }
    return false;
  }
  function prepareToReadContext(workInProgress2) {
    currentlyRenderingFiber$1 = workInProgress2;
    lastContextDependency = null;
    workInProgress2 = workInProgress2.dependencies;
    null !== workInProgress2 && (workInProgress2.firstContext = null);
  }
  function readContext(context) {
    return readContextForConsumer(currentlyRenderingFiber$1, context);
  }
  function readContextDuringReconciliation(consumer, context) {
    null === currentlyRenderingFiber$1 && prepareToReadContext(consumer);
    return readContextForConsumer(consumer, context);
  }
  function readContextForConsumer(consumer, context) {
    var value = context._currentValue;
    context = { context, memoizedValue: value, next: null };
    if (null === lastContextDependency) {
      if (null === consumer) throw Error(formatProdErrorMessage(308));
      lastContextDependency = context;
      consumer.dependencies = { lanes: 0, firstContext: context };
      consumer.flags |= 524288;
    } else lastContextDependency = lastContextDependency.next = context;
    return value;
  }
  var AbortControllerLocal = "undefined" !== typeof AbortController ? AbortController : function() {
    var listeners = [], signal = this.signal = {
      aborted: false,
      addEventListener: function(type, listener) {
        listeners.push(listener);
      }
    };
    this.abort = function() {
      signal.aborted = true;
      listeners.forEach(function(listener) {
        return listener();
      });
    };
  }, scheduleCallback$2 = Scheduler.unstable_scheduleCallback, NormalPriority = Scheduler.unstable_NormalPriority, CacheContext = {
    $$typeof: REACT_CONTEXT_TYPE,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function createCache() {
    return {
      controller: new AbortControllerLocal(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function releaseCache(cache) {
    cache.refCount--;
    0 === cache.refCount && scheduleCallback$2(NormalPriority, function() {
      cache.controller.abort();
    });
  }
  function queueTransitionTypes(root2, transitionTypes) {
    if (0 !== (root2.pendingLanes & 4194048)) {
      var queued = root2.transitionTypes;
      null === queued && (queued = root2.transitionTypes = []);
      for (root2 = 0; root2 < transitionTypes.length; root2++) {
        var transitionType = transitionTypes[root2];
        -1 === queued.indexOf(transitionType) && queued.push(transitionType);
      }
    }
  }
  var entangledTransitionTypes = null;
  function claimQueuedTransitionTypes(root2) {
    var claimed = root2.transitionTypes;
    root2.transitionTypes = null;
    return claimed;
  }
  var currentEntangledListeners = null, currentEntangledPendingCount = 0, currentEntangledLane = 0, currentEntangledActionThenable = null;
  function entangleAsyncAction(transition, thenable) {
    if (null === currentEntangledListeners) {
      var entangledListeners = currentEntangledListeners = [];
      currentEntangledPendingCount = 0;
      currentEntangledLane = requestTransitionLane();
      currentEntangledActionThenable = {
        status: "pending",
        value: void 0,
        then: function(resolve) {
          entangledListeners.push(resolve);
        }
      };
    }
    currentEntangledPendingCount++;
    thenable.then(pingEngtangledActionScope, pingEngtangledActionScope);
    return thenable;
  }
  function pingEngtangledActionScope() {
    if (0 === --currentEntangledPendingCount && (entangledTransitionTypes = null, null !== currentEntangledListeners)) {
      null !== currentEntangledActionThenable && (currentEntangledActionThenable.status = "fulfilled");
      var listeners = currentEntangledListeners;
      currentEntangledListeners = null;
      currentEntangledLane = 0;
      currentEntangledActionThenable = null;
      for (var i = 0; i < listeners.length; i++) (0, listeners[i])();
    }
  }
  function chainThenableValue(thenable, result) {
    var listeners = [], thenableWithOverride = {
      status: "pending",
      value: null,
      reason: null,
      then: function(resolve) {
        listeners.push(resolve);
      }
    };
    thenable.then(
      function() {
        thenableWithOverride.status = "fulfilled";
        thenableWithOverride.value = result;
        for (var i = 0; i < listeners.length; i++) (0, listeners[i])(result);
      },
      function(error) {
        thenableWithOverride.status = "rejected";
        thenableWithOverride.reason = error;
        for (error = 0; error < listeners.length; error++)
          (0, listeners[error])(void 0);
      }
    );
    return thenableWithOverride;
  }
  var prevOnStartTransitionFinish = ReactSharedInternals.S;
  ReactSharedInternals.S = function(transition, returnValue) {
    globalMostRecentTransitionTime = now();
    "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && entangleAsyncAction(transition, returnValue);
    if (null !== entangledTransitionTypes)
      for (var root$28 = firstScheduledRoot; null !== root$28; )
        queueTransitionTypes(root$28, entangledTransitionTypes), root$28 = root$28.next;
    root$28 = transition.types;
    if (null !== root$28) {
      for (var root$29 = firstScheduledRoot; null !== root$29; )
        queueTransitionTypes(root$29, root$28), root$29 = root$29.next;
      if (0 !== currentEntangledLane) {
        root$29 = entangledTransitionTypes;
        null === root$29 && (root$29 = entangledTransitionTypes = []);
        for (var i = 0; i < root$28.length; i++) {
          var transitionType = root$28[i];
          -1 === root$29.indexOf(transitionType) && root$29.push(transitionType);
        }
      }
    }
    null !== prevOnStartTransitionFinish && prevOnStartTransitionFinish(transition, returnValue);
  };
  var resumedCache = createCursor(null);
  function peekCacheFromPool() {
    var cacheResumedFromPreviousRender = resumedCache.current;
    return null !== cacheResumedFromPreviousRender ? cacheResumedFromPreviousRender : workInProgressRoot.pooledCache;
  }
  function pushTransition(offscreenWorkInProgress, prevCachePool) {
    null === prevCachePool ? push(resumedCache, resumedCache.current) : push(resumedCache, prevCachePool.pool);
  }
  function getSuspendedCache() {
    var cacheFromPool = peekCacheFromPool();
    return null === cacheFromPool ? null : { parent: CacheContext._currentValue, pool: cacheFromPool };
  }
  var SuspenseException = Error(formatProdErrorMessage(460)), SuspenseyCommitException = Error(formatProdErrorMessage(474)), SuspenseActionException = Error(formatProdErrorMessage(542)), noopSuspenseyCommitThenable = { then: function() {
  } };
  function isThenableResolved(thenable) {
    thenable = thenable.status;
    return "fulfilled" === thenable || "rejected" === thenable;
  }
  function trackUsedThenable(thenableState2, thenable, index2) {
    index2 = thenableState2[index2];
    void 0 === index2 ? thenableState2.push(thenable) : index2 !== thenable && (thenable.then(noop$1, noop$1), thenable = index2);
    switch (thenable.status) {
      case "fulfilled":
        return thenable.value;
      case "rejected":
        thenableState2 = thenable.reason;
        checkIfUseWrappedInAsyncCatch(thenableState2);
        if (void 0 === thenableState2 && !("reason" in thenable))
          throw Error(formatProdErrorMessage(600));
        throw thenableState2;
      default:
        if ("string" === typeof thenable.status) thenable.then(noop$1, noop$1);
        else {
          thenableState2 = workInProgressRoot;
          if (null !== thenableState2 && 100 < thenableState2.shellSuspendCounter)
            throw Error(formatProdErrorMessage(482));
          thenableState2 = thenable;
          thenableState2.status = "pending";
          thenableState2.then(
            function(fulfilledValue) {
              if ("pending" === thenable.status) {
                var fulfilledThenable = thenable;
                fulfilledThenable.status = "fulfilled";
                fulfilledThenable.value = fulfilledValue;
              }
            },
            function(error) {
              if ("pending" === thenable.status) {
                var rejectedThenable = thenable;
                rejectedThenable.status = "rejected";
                rejectedThenable.reason = error;
              }
            }
          );
        }
        switch (thenable.status) {
          case "fulfilled":
            return thenable.value;
          case "rejected":
            throw thenableState2 = thenable.reason, checkIfUseWrappedInAsyncCatch(thenableState2), thenableState2;
        }
        suspendedThenable = thenable;
        throw SuspenseException;
    }
  }
  function resolveLazy(lazyType) {
    try {
      var init = lazyType._init;
      return init(lazyType._payload);
    } catch (x) {
      if (null !== x && "object" === typeof x && "function" === typeof x.then)
        throw suspendedThenable = x, SuspenseException;
      throw x;
    }
  }
  var suspendedThenable = null;
  function getSuspendedThenable() {
    if (null === suspendedThenable) throw Error(formatProdErrorMessage(459));
    var thenable = suspendedThenable;
    suspendedThenable = null;
    return thenable;
  }
  function checkIfUseWrappedInAsyncCatch(rejectedReason) {
    if (rejectedReason === SuspenseException || rejectedReason === SuspenseActionException)
      throw Error(formatProdErrorMessage(483));
  }
  var thenableState$1 = null, thenableIndexCounter$1 = 0;
  function unwrapThenable(thenable) {
    var index2 = thenableIndexCounter$1;
    thenableIndexCounter$1 += 1;
    null === thenableState$1 && (thenableState$1 = []);
    return trackUsedThenable(thenableState$1, thenable, index2);
  }
  function coerceRef(workInProgress2, element) {
    element = element.props.ref;
    workInProgress2.ref = void 0 !== element ? element : null;
  }
  function throwOnInvalidObjectTypeImpl(returnFiber, newChild) {
    if (newChild.$$typeof === REACT_LEGACY_ELEMENT_TYPE)
      throw Error(formatProdErrorMessage(525));
    returnFiber = Object.prototype.toString.call(newChild);
    throw Error(
      formatProdErrorMessage(
        31,
        "[object Object]" === returnFiber ? "object with keys {" + Object.keys(newChild).join(", ") + "}" : returnFiber
      )
    );
  }
  function createChildReconciler(shouldTrackSideEffects) {
    function deleteChild(returnFiber, childToDelete) {
      if (shouldTrackSideEffects) {
        var deletions = returnFiber.deletions;
        null === deletions ? (returnFiber.deletions = [childToDelete], returnFiber.flags |= 16) : deletions.push(childToDelete);
      }
    }
    function deleteRemainingChildren(returnFiber, currentFirstChild) {
      if (!shouldTrackSideEffects) return null;
      for (; null !== currentFirstChild; )
        deleteChild(returnFiber, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
      return null;
    }
    function mapRemainingChildren(currentFirstChild) {
      for (var existingChildren = /* @__PURE__ */ new Map(); null !== currentFirstChild; )
        null === currentFirstChild.key ? existingChildren.set(currentFirstChild.index, currentFirstChild) : existingChildren.set(currentFirstChild.key, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
      return existingChildren;
    }
    function useFiber(fiber, pendingProps) {
      fiber = createWorkInProgress(fiber, pendingProps);
      fiber.index = 0;
      fiber.sibling = null;
      return fiber;
    }
    function placeChild(newFiber, lastPlacedIndex, newIndex) {
      newFiber.index = newIndex;
      if (!shouldTrackSideEffects)
        return newFiber.flags |= 1048576, lastPlacedIndex;
      newIndex = newFiber.alternate;
      if (null !== newIndex)
        return newIndex = newIndex.index, newIndex < lastPlacedIndex ? (newFiber.flags |= 2, lastPlacedIndex) : newIndex;
      newFiber.flags |= 134217730;
      return lastPlacedIndex;
    }
    function placeSingleChild(newFiber) {
      shouldTrackSideEffects && null === newFiber.alternate && (newFiber.flags |= 134217730);
      return newFiber;
    }
    function updateTextNode(returnFiber, current, textContent, lanes) {
      if (null === current || 6 !== current.tag)
        return current = createFiberFromText(textContent, returnFiber.mode, lanes), current.return = returnFiber, current;
      current = useFiber(current, textContent);
      current.return = returnFiber;
      return current;
    }
    function updateElement(returnFiber, current, element, lanes) {
      var elementType = element.type;
      if (elementType === REACT_FRAGMENT_TYPE)
        return returnFiber = updateFragment(
          returnFiber,
          current,
          element.props.children,
          lanes,
          element.key
        ), coerceRef(returnFiber, element), returnFiber;
      if (null !== current && (current.elementType === elementType || "object" === typeof elementType && null !== elementType && elementType.$$typeof === REACT_LAZY_TYPE && resolveLazy(elementType) === current.type))
        return current = useFiber(current, element.props), coerceRef(current, element), current.return = returnFiber, current;
      current = createFiberFromTypeAndProps(
        element.type,
        element.key,
        element.props,
        null,
        returnFiber.mode,
        lanes
      );
      coerceRef(current, element);
      current.return = returnFiber;
      return current;
    }
    function updatePortal(returnFiber, current, portal, lanes) {
      if (null === current || 4 !== current.tag || current.stateNode.containerInfo !== portal.containerInfo || current.stateNode.implementation !== portal.implementation)
        return current = createFiberFromPortal(portal, returnFiber.mode, lanes), current.return = returnFiber, current;
      current = useFiber(current, portal.children || []);
      current.return = returnFiber;
      return current;
    }
    function updateFragment(returnFiber, current, fragment, lanes, key) {
      if (null === current || 7 !== current.tag)
        return current = createFiberFromFragment(
          fragment,
          returnFiber.mode,
          lanes,
          key
        ), current.return = returnFiber, current;
      current = useFiber(current, fragment);
      current.return = returnFiber;
      return current;
    }
    function createChild(returnFiber, newChild, lanes) {
      if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild)
        return newChild = createFiberFromText(
          "" + newChild,
          returnFiber.mode,
          lanes
        ), newChild.return = returnFiber, newChild;
      if ("object" === typeof newChild && null !== newChild) {
        switch (newChild.$$typeof) {
          case REACT_ELEMENT_TYPE:
            return lanes = createFiberFromTypeAndProps(
              newChild.type,
              newChild.key,
              newChild.props,
              null,
              returnFiber.mode,
              lanes
            ), coerceRef(lanes, newChild), lanes.return = returnFiber, lanes;
          case REACT_PORTAL_TYPE:
            return newChild = createFiberFromPortal(
              newChild,
              returnFiber.mode,
              lanes
            ), newChild.return = returnFiber, newChild;
          case REACT_LAZY_TYPE:
            return newChild = resolveLazy(newChild), createChild(returnFiber, newChild, lanes);
        }
        if (isArrayImpl(newChild) || getIteratorFn(newChild))
          return newChild = createFiberFromFragment(
            newChild,
            returnFiber.mode,
            lanes,
            null
          ), newChild.return = returnFiber, newChild;
        if ("function" === typeof newChild.then)
          return createChild(returnFiber, unwrapThenable(newChild), lanes);
        if (newChild.$$typeof === REACT_CONTEXT_TYPE)
          return createChild(
            returnFiber,
            readContextDuringReconciliation(returnFiber, newChild),
            lanes
          );
        throwOnInvalidObjectTypeImpl(returnFiber, newChild);
      }
      return null;
    }
    function updateSlot(returnFiber, oldFiber, newChild, lanes) {
      var key = null !== oldFiber ? oldFiber.key : null;
      if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild)
        return null !== key ? null : updateTextNode(returnFiber, oldFiber, "" + newChild, lanes);
      if ("object" === typeof newChild && null !== newChild) {
        switch (newChild.$$typeof) {
          case REACT_ELEMENT_TYPE:
            return newChild.key === key ? updateElement(returnFiber, oldFiber, newChild, lanes) : null;
          case REACT_PORTAL_TYPE:
            return newChild.key === key ? updatePortal(returnFiber, oldFiber, newChild, lanes) : null;
          case REACT_LAZY_TYPE:
            return newChild = resolveLazy(newChild), updateSlot(returnFiber, oldFiber, newChild, lanes);
        }
        if (isArrayImpl(newChild) || getIteratorFn(newChild))
          return null !== key ? null : updateFragment(returnFiber, oldFiber, newChild, lanes, null);
        if ("function" === typeof newChild.then)
          return updateSlot(
            returnFiber,
            oldFiber,
            unwrapThenable(newChild),
            lanes
          );
        if (newChild.$$typeof === REACT_CONTEXT_TYPE)
          return updateSlot(
            returnFiber,
            oldFiber,
            readContextDuringReconciliation(returnFiber, newChild),
            lanes
          );
        throwOnInvalidObjectTypeImpl(returnFiber, newChild);
      }
      return null;
    }
    function updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes) {
      if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild)
        return existingChildren = existingChildren.get(newIdx) || null, updateTextNode(returnFiber, existingChildren, "" + newChild, lanes);
      if ("object" === typeof newChild && null !== newChild) {
        switch (newChild.$$typeof) {
          case REACT_ELEMENT_TYPE:
            return existingChildren = existingChildren.get(
              null === newChild.key ? newIdx : newChild.key
            ) || null, updateElement(returnFiber, existingChildren, newChild, lanes);
          case REACT_PORTAL_TYPE:
            return existingChildren = existingChildren.get(
              null === newChild.key ? newIdx : newChild.key
            ) || null, updatePortal(returnFiber, existingChildren, newChild, lanes);
          case REACT_LAZY_TYPE:
            return newChild = resolveLazy(newChild), updateFromMap(
              existingChildren,
              returnFiber,
              newIdx,
              newChild,
              lanes
            );
        }
        if (isArrayImpl(newChild) || getIteratorFn(newChild))
          return existingChildren = existingChildren.get(newIdx) || null, updateFragment(returnFiber, existingChildren, newChild, lanes, null);
        if ("function" === typeof newChild.then)
          return updateFromMap(
            existingChildren,
            returnFiber,
            newIdx,
            unwrapThenable(newChild),
            lanes
          );
        if (newChild.$$typeof === REACT_CONTEXT_TYPE)
          return updateFromMap(
            existingChildren,
            returnFiber,
            newIdx,
            readContextDuringReconciliation(returnFiber, newChild),
            lanes
          );
        throwOnInvalidObjectTypeImpl(returnFiber, newChild);
      }
      return null;
    }
    function reconcileChildrenArray(returnFiber, currentFirstChild, newChildren, lanes) {
      for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null; null !== oldFiber && newIdx < newChildren.length; newIdx++) {
        oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
        var newFiber = updateSlot(
          returnFiber,
          oldFiber,
          newChildren[newIdx],
          lanes
        );
        if (null === newFiber) {
          null === oldFiber && (oldFiber = nextOldFiber);
          break;
        }
        shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
        currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
        null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
        previousNewFiber = newFiber;
        oldFiber = nextOldFiber;
      }
      if (newIdx === newChildren.length)
        return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
      if (null === oldFiber) {
        for (; newIdx < newChildren.length; newIdx++)
          oldFiber = createChild(returnFiber, newChildren[newIdx], lanes), null !== oldFiber && (currentFirstChild = placeChild(
            oldFiber,
            currentFirstChild,
            newIdx
          ), null === previousNewFiber ? resultingFirstChild = oldFiber : previousNewFiber.sibling = oldFiber, previousNewFiber = oldFiber);
        isHydrating && pushTreeFork(returnFiber, newIdx);
        return resultingFirstChild;
      }
      for (oldFiber = mapRemainingChildren(oldFiber); newIdx < newChildren.length; newIdx++)
        nextOldFiber = updateFromMap(
          oldFiber,
          returnFiber,
          newIdx,
          newChildren[newIdx],
          lanes
        ), null !== nextOldFiber && (shouldTrackSideEffects && (newFiber = nextOldFiber.alternate, null !== newFiber && oldFiber.delete(null === newFiber.key ? newIdx : newFiber.key)), currentFirstChild = placeChild(
          nextOldFiber,
          currentFirstChild,
          newIdx
        ), null === previousNewFiber ? resultingFirstChild = nextOldFiber : previousNewFiber.sibling = nextOldFiber, previousNewFiber = nextOldFiber);
      shouldTrackSideEffects && oldFiber.forEach(function(child) {
        return deleteChild(returnFiber, child);
      });
      isHydrating && pushTreeFork(returnFiber, newIdx);
      return resultingFirstChild;
    }
    function reconcileChildrenIterator(returnFiber, currentFirstChild, newChildren, lanes) {
      if (null == newChildren) throw Error(formatProdErrorMessage(151));
      for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null, step = newChildren.next(); null !== oldFiber && !step.done; newIdx++, step = newChildren.next()) {
        oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
        var newFiber = updateSlot(returnFiber, oldFiber, step.value, lanes);
        if (null === newFiber) {
          null === oldFiber && (oldFiber = nextOldFiber);
          break;
        }
        shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
        currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
        null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
        previousNewFiber = newFiber;
        oldFiber = nextOldFiber;
      }
      if (step.done)
        return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
      if (null === oldFiber) {
        for (; !step.done; newIdx++, step = newChildren.next())
          step = createChild(returnFiber, step.value, lanes), null !== step && (currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
        isHydrating && pushTreeFork(returnFiber, newIdx);
        return resultingFirstChild;
      }
      for (oldFiber = mapRemainingChildren(oldFiber); !step.done; newIdx++, step = newChildren.next())
        step = updateFromMap(oldFiber, returnFiber, newIdx, step.value, lanes), null !== step && (shouldTrackSideEffects && (nextOldFiber = step.alternate, null !== nextOldFiber && oldFiber.delete(
          null === nextOldFiber.key ? newIdx : nextOldFiber.key
        )), currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
      shouldTrackSideEffects && oldFiber.forEach(function(child) {
        return deleteChild(returnFiber, child);
      });
      isHydrating && pushTreeFork(returnFiber, newIdx);
      return resultingFirstChild;
    }
    function reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes) {
      "object" === typeof newChild && null !== newChild && newChild.type === REACT_FRAGMENT_TYPE && null === newChild.key && void 0 === newChild.props.ref && (newChild = newChild.props.children);
      if ("object" === typeof newChild && null !== newChild) {
        switch (newChild.$$typeof) {
          case REACT_ELEMENT_TYPE:
            a: {
              for (var key = newChild.key; null !== currentFirstChild; ) {
                if (currentFirstChild.key === key) {
                  key = newChild.type;
                  if (key === REACT_FRAGMENT_TYPE) {
                    if (7 === currentFirstChild.tag) {
                      deleteRemainingChildren(
                        returnFiber,
                        currentFirstChild.sibling
                      );
                      lanes = useFiber(
                        currentFirstChild,
                        newChild.props.children
                      );
                      coerceRef(lanes, newChild);
                      lanes.return = returnFiber;
                      returnFiber = lanes;
                      break a;
                    }
                  } else if (currentFirstChild.elementType === key || "object" === typeof key && null !== key && key.$$typeof === REACT_LAZY_TYPE && resolveLazy(key) === currentFirstChild.type) {
                    deleteRemainingChildren(
                      returnFiber,
                      currentFirstChild.sibling
                    );
                    lanes = useFiber(currentFirstChild, newChild.props);
                    coerceRef(lanes, newChild);
                    lanes.return = returnFiber;
                    returnFiber = lanes;
                    break a;
                  }
                  deleteRemainingChildren(returnFiber, currentFirstChild);
                  break;
                } else deleteChild(returnFiber, currentFirstChild);
                currentFirstChild = currentFirstChild.sibling;
              }
              newChild.type === REACT_FRAGMENT_TYPE ? (lanes = createFiberFromFragment(
                newChild.props.children,
                returnFiber.mode,
                lanes,
                newChild.key
              ), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes) : (lanes = createFiberFromTypeAndProps(
                newChild.type,
                newChild.key,
                newChild.props,
                null,
                returnFiber.mode,
                lanes
              ), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes);
            }
            return placeSingleChild(returnFiber);
          case REACT_PORTAL_TYPE:
            a: {
              for (key = newChild.key; null !== currentFirstChild; ) {
                if (currentFirstChild.key === key)
                  if (4 === currentFirstChild.tag && currentFirstChild.stateNode.containerInfo === newChild.containerInfo && currentFirstChild.stateNode.implementation === newChild.implementation) {
                    deleteRemainingChildren(
                      returnFiber,
                      currentFirstChild.sibling
                    );
                    lanes = useFiber(currentFirstChild, newChild.children || []);
                    lanes.return = returnFiber;
                    returnFiber = lanes;
                    break a;
                  } else {
                    deleteRemainingChildren(returnFiber, currentFirstChild);
                    break;
                  }
                else deleteChild(returnFiber, currentFirstChild);
                currentFirstChild = currentFirstChild.sibling;
              }
              lanes = createFiberFromPortal(newChild, returnFiber.mode, lanes);
              lanes.return = returnFiber;
              returnFiber = lanes;
            }
            return placeSingleChild(returnFiber);
          case REACT_LAZY_TYPE:
            return newChild = resolveLazy(newChild), reconcileChildFibersImpl(
              returnFiber,
              currentFirstChild,
              newChild,
              lanes
            );
        }
        if (isArrayImpl(newChild))
          return reconcileChildrenArray(
            returnFiber,
            currentFirstChild,
            newChild,
            lanes
          );
        if (getIteratorFn(newChild)) {
          key = getIteratorFn(newChild);
          if ("function" !== typeof key) throw Error(formatProdErrorMessage(150));
          newChild = key.call(newChild);
          return reconcileChildrenIterator(
            returnFiber,
            currentFirstChild,
            newChild,
            lanes
          );
        }
        if ("function" === typeof newChild.then)
          return reconcileChildFibersImpl(
            returnFiber,
            currentFirstChild,
            unwrapThenable(newChild),
            lanes
          );
        if (newChild.$$typeof === REACT_CONTEXT_TYPE)
          return reconcileChildFibersImpl(
            returnFiber,
            currentFirstChild,
            readContextDuringReconciliation(returnFiber, newChild),
            lanes
          );
        throwOnInvalidObjectTypeImpl(returnFiber, newChild);
      }
      return "string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild ? (newChild = "" + newChild, null !== currentFirstChild && 6 === currentFirstChild.tag ? (deleteRemainingChildren(returnFiber, currentFirstChild.sibling), lanes = useFiber(currentFirstChild, newChild), lanes.return = returnFiber, returnFiber = lanes) : (deleteRemainingChildren(returnFiber, currentFirstChild), lanes = createFiberFromText(newChild, returnFiber.mode, lanes), lanes.return = returnFiber, returnFiber = lanes), placeSingleChild(returnFiber)) : deleteRemainingChildren(returnFiber, currentFirstChild);
    }
    return function(returnFiber, currentFirstChild, newChild, lanes) {
      try {
        thenableIndexCounter$1 = 0;
        var firstChildFiber = reconcileChildFibersImpl(
          returnFiber,
          currentFirstChild,
          newChild,
          lanes
        );
        thenableState$1 = null;
        return firstChildFiber;
      } catch (x) {
        if (x === SuspenseException || x === SuspenseActionException) throw x;
        var fiber = createFiberImplClass(29, x, null, returnFiber.mode);
        fiber.lanes = lanes;
        fiber.return = returnFiber;
        return fiber;
      } finally {
      }
    };
  }
  var reconcileChildFibers = createChildReconciler(true), mountChildFibers = createChildReconciler(false), hasForceUpdate = false;
  function initializeUpdateQueue(fiber) {
    fiber.updateQueue = {
      baseState: fiber.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function cloneUpdateQueue(current, workInProgress2) {
    current = current.updateQueue;
    workInProgress2.updateQueue === current && (workInProgress2.updateQueue = {
      baseState: current.baseState,
      firstBaseUpdate: current.firstBaseUpdate,
      lastBaseUpdate: current.lastBaseUpdate,
      shared: current.shared,
      callbacks: null
    });
  }
  function createUpdate(lane) {
    return { lane, tag: 0, payload: null, callback: null, next: null };
  }
  function enqueueUpdate(fiber, update, lane) {
    var updateQueue = fiber.updateQueue;
    if (null === updateQueue) return null;
    updateQueue = updateQueue.shared;
    if (0 !== (executionContext & 2)) {
      var pending = updateQueue.pending;
      null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
      updateQueue.pending = update;
      update = getRootForUpdatedFiber(fiber);
      markUpdateLaneFromFiberToRoot(fiber, null, lane);
      return update;
    }
    enqueueUpdate$1(fiber, updateQueue, update, lane);
    return getRootForUpdatedFiber(fiber);
  }
  function entangleTransitions(root2, fiber, lane) {
    fiber = fiber.updateQueue;
    if (null !== fiber && (fiber = fiber.shared, 0 !== (lane & 4194048))) {
      var queueLanes = fiber.lanes;
      queueLanes &= root2.pendingLanes;
      lane |= queueLanes;
      fiber.lanes = lane;
      markRootEntangled(root2, lane);
    }
  }
  function enqueueCapturedUpdate(workInProgress2, capturedUpdate) {
    var queue = workInProgress2.updateQueue, current = workInProgress2.alternate;
    if (null !== current && (current = current.updateQueue, queue === current)) {
      var newFirst = null, newLast = null;
      queue = queue.firstBaseUpdate;
      if (null !== queue) {
        do {
          var clone = {
            lane: queue.lane,
            tag: queue.tag,
            payload: queue.payload,
            callback: null,
            next: null
          };
          null === newLast ? newFirst = newLast = clone : newLast = newLast.next = clone;
          queue = queue.next;
        } while (null !== queue);
        null === newLast ? newFirst = newLast = capturedUpdate : newLast = newLast.next = capturedUpdate;
      } else newFirst = newLast = capturedUpdate;
      queue = {
        baseState: current.baseState,
        firstBaseUpdate: newFirst,
        lastBaseUpdate: newLast,
        shared: current.shared,
        callbacks: current.callbacks
      };
      workInProgress2.updateQueue = queue;
      return;
    }
    workInProgress2 = queue.lastBaseUpdate;
    null === workInProgress2 ? queue.firstBaseUpdate = capturedUpdate : workInProgress2.next = capturedUpdate;
    queue.lastBaseUpdate = capturedUpdate;
  }
  var didReadFromEntangledAsyncAction = false;
  function suspendIfUpdateReadFromEntangledAsyncAction() {
    if (didReadFromEntangledAsyncAction) {
      var entangledActionThenable = currentEntangledActionThenable;
      if (null !== entangledActionThenable) throw entangledActionThenable;
    }
  }
  function processUpdateQueue(workInProgress$jscomp$0, props, instance$jscomp$0, renderLanes2) {
    didReadFromEntangledAsyncAction = false;
    var queue = workInProgress$jscomp$0.updateQueue;
    hasForceUpdate = false;
    var firstBaseUpdate = queue.firstBaseUpdate, lastBaseUpdate = queue.lastBaseUpdate, pendingQueue = queue.shared.pending;
    if (null !== pendingQueue) {
      queue.shared.pending = null;
      var lastPendingUpdate = pendingQueue, firstPendingUpdate = lastPendingUpdate.next;
      lastPendingUpdate.next = null;
      null === lastBaseUpdate ? firstBaseUpdate = firstPendingUpdate : lastBaseUpdate.next = firstPendingUpdate;
      lastBaseUpdate = lastPendingUpdate;
      var current = workInProgress$jscomp$0.alternate;
      null !== current && (current = current.updateQueue, pendingQueue = current.lastBaseUpdate, pendingQueue !== lastBaseUpdate && (null === pendingQueue ? current.firstBaseUpdate = firstPendingUpdate : pendingQueue.next = firstPendingUpdate, current.lastBaseUpdate = lastPendingUpdate));
    }
    if (null !== firstBaseUpdate) {
      var newState = queue.baseState;
      lastBaseUpdate = 0;
      current = firstPendingUpdate = lastPendingUpdate = null;
      pendingQueue = firstBaseUpdate;
      do {
        var updateLane = pendingQueue.lane & -536870913, isHiddenUpdate = updateLane !== pendingQueue.lane;
        if (isHiddenUpdate ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes2 & updateLane) === updateLane) {
          0 !== updateLane && updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction = true);
          null !== current && (current = current.next = {
            lane: 0,
            tag: pendingQueue.tag,
            payload: pendingQueue.payload,
            callback: null,
            next: null
          });
          a: {
            var workInProgress2 = workInProgress$jscomp$0, update = pendingQueue;
            updateLane = props;
            var instance = instance$jscomp$0;
            switch (update.tag) {
              case 1:
                workInProgress2 = update.payload;
                if ("function" === typeof workInProgress2) {
                  newState = workInProgress2.call(instance, newState, updateLane);
                  break a;
                }
                newState = workInProgress2;
                break a;
              case 3:
                workInProgress2.flags = workInProgress2.flags & -65537 | 128;
              case 0:
                workInProgress2 = update.payload;
                updateLane = "function" === typeof workInProgress2 ? workInProgress2.call(instance, newState, updateLane) : workInProgress2;
                if (null === updateLane || void 0 === updateLane) break a;
                newState = assign({}, newState, updateLane);
                break a;
              case 2:
                hasForceUpdate = true;
            }
          }
          updateLane = pendingQueue.callback;
          null !== updateLane && (workInProgress$jscomp$0.flags |= 64, isHiddenUpdate && (workInProgress$jscomp$0.flags |= 8192), isHiddenUpdate = queue.callbacks, null === isHiddenUpdate ? queue.callbacks = [updateLane] : isHiddenUpdate.push(updateLane));
        } else
          isHiddenUpdate = {
            lane: updateLane,
            tag: pendingQueue.tag,
            payload: pendingQueue.payload,
            callback: pendingQueue.callback,
            next: null
          }, null === current ? (firstPendingUpdate = current = isHiddenUpdate, lastPendingUpdate = newState) : current = current.next = isHiddenUpdate, lastBaseUpdate |= updateLane;
        pendingQueue = pendingQueue.next;
        if (null === pendingQueue)
          if (pendingQueue = queue.shared.pending, null === pendingQueue)
            break;
          else
            isHiddenUpdate = pendingQueue, pendingQueue = isHiddenUpdate.next, isHiddenUpdate.next = null, queue.lastBaseUpdate = isHiddenUpdate, queue.shared.pending = null;
      } while (1);
      null === current && (lastPendingUpdate = newState);
      queue.baseState = lastPendingUpdate;
      queue.firstBaseUpdate = firstPendingUpdate;
      queue.lastBaseUpdate = current;
      null === firstBaseUpdate && (queue.shared.lanes = 0);
      workInProgressRootSkippedLanes |= lastBaseUpdate;
      workInProgress$jscomp$0.lanes = lastBaseUpdate;
      workInProgress$jscomp$0.memoizedState = newState;
    }
  }
  function callCallback(callback, context) {
    if ("function" !== typeof callback)
      throw Error(formatProdErrorMessage(191, callback));
    callback.call(context);
  }
  function commitCallbacks(updateQueue, context) {
    var callbacks = updateQueue.callbacks;
    if (null !== callbacks)
      for (updateQueue.callbacks = null, updateQueue = 0; updateQueue < callbacks.length; updateQueue++)
        callCallback(callbacks[updateQueue], context);
  }
  var currentTreeHiddenStackCursor = createCursor(null), prevEntangledRenderLanesCursor = createCursor(0);
  function pushHiddenContext(fiber, context) {
    fiber = entangledRenderLanes;
    push(prevEntangledRenderLanesCursor, fiber);
    push(currentTreeHiddenStackCursor, context);
    entangledRenderLanes = fiber | context.baseLanes;
  }
  function reuseHiddenContextOnStack() {
    push(prevEntangledRenderLanesCursor, entangledRenderLanes);
    push(currentTreeHiddenStackCursor, currentTreeHiddenStackCursor.current);
  }
  function popHiddenContext() {
    entangledRenderLanes = prevEntangledRenderLanesCursor.current;
    pop(currentTreeHiddenStackCursor);
    pop(prevEntangledRenderLanesCursor);
  }
  var suspenseHandlerStackCursor = createCursor(null), shellBoundary = null;
  function pushPrimaryTreeSuspenseHandler(handler) {
    var current = handler.alternate;
    push(suspenseStackCursor, suspenseStackCursor.current & 1);
    push(suspenseHandlerStackCursor, handler);
    null === shellBoundary && (null === current || null !== currentTreeHiddenStackCursor.current ? shellBoundary = handler : null !== current.memoizedState && (shellBoundary = handler));
  }
  function pushDehydratedActivitySuspenseHandler(fiber) {
    push(suspenseStackCursor, suspenseStackCursor.current);
    push(suspenseHandlerStackCursor, fiber);
    null === shellBoundary && (shellBoundary = fiber);
  }
  function pushOffscreenSuspenseHandler(fiber) {
    22 === fiber.tag ? (push(suspenseStackCursor, suspenseStackCursor.current), push(suspenseHandlerStackCursor, fiber), null === shellBoundary && (shellBoundary = fiber)) : reuseSuspenseHandlerOnStack();
  }
  function reuseSuspenseHandlerOnStack() {
    push(suspenseStackCursor, suspenseStackCursor.current);
    push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
  }
  function popSuspenseHandler(fiber) {
    pop(suspenseHandlerStackCursor);
    shellBoundary === fiber && (shellBoundary = null);
    pop(suspenseStackCursor);
  }
  var suspenseStackCursor = createCursor(0);
  function pushSuspenseListContext(fiber, newContext) {
    push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
    push(suspenseStackCursor, newContext);
  }
  function popSuspenseListContext(fiber) {
    pop(suspenseStackCursor);
    pop(suspenseHandlerStackCursor);
    shellBoundary === fiber && (shellBoundary = null);
  }
  function findFirstSuspended(row) {
    for (var node = row; null !== node; ) {
      if (13 === node.tag) {
        var state = node.memoizedState;
        if (null !== state && (state = state.dehydrated, null === state || isSuspenseInstancePending(state) || isSuspenseInstanceFallback(state)))
          return node;
      } else if (19 === node.tag && "independent" !== node.memoizedProps.revealOrder) {
        if (0 !== (node.flags & 128)) return node;
      } else if (null !== node.child) {
        node.child.return = node;
        node = node.child;
        continue;
      }
      if (node === row) break;
      for (; null === node.sibling; ) {
        if (null === node.return || node.return === row) return null;
        node = node.return;
      }
      node.sibling.return = node.return;
      node = node.sibling;
    }
    return null;
  }
  var renderLanes = 0, currentlyRenderingFiber = null, currentHook = null, workInProgressHook = null, didScheduleRenderPhaseUpdate = false, didScheduleRenderPhaseUpdateDuringThisPass = false, shouldDoubleInvokeUserFnsInHooksDEV = false, localIdCounter = 0, thenableIndexCounter = 0, thenableState = null, globalClientIdCounter = 0;
  function throwInvalidHookError() {
    throw Error(formatProdErrorMessage(321));
  }
  function areHookInputsEqual(nextDeps, prevDeps) {
    if (null === prevDeps) return false;
    for (var i = 0; i < prevDeps.length && i < nextDeps.length; i++)
      if (!objectIs(nextDeps[i], prevDeps[i])) return false;
    return true;
  }
  function renderWithHooks(current, workInProgress2, Component, props, secondArg, nextRenderLanes) {
    renderLanes = nextRenderLanes;
    currentlyRenderingFiber = workInProgress2;
    workInProgress2.memoizedState = null;
    workInProgress2.updateQueue = null;
    workInProgress2.lanes = 0;
    ReactSharedInternals.H = null === current || null === current.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate;
    shouldDoubleInvokeUserFnsInHooksDEV = false;
    nextRenderLanes = Component(props, secondArg);
    shouldDoubleInvokeUserFnsInHooksDEV = false;
    didScheduleRenderPhaseUpdateDuringThisPass && (nextRenderLanes = renderWithHooksAgain(
      workInProgress2,
      Component,
      props,
      secondArg
    ));
    finishRenderingHooks(current);
    return nextRenderLanes;
  }
  function finishRenderingHooks(current) {
    ReactSharedInternals.H = ContextOnlyDispatcher;
    var didRenderTooFewHooks = null !== currentHook && null !== currentHook.next;
    renderLanes = 0;
    workInProgressHook = currentHook = currentlyRenderingFiber = null;
    didScheduleRenderPhaseUpdate = false;
    thenableIndexCounter = 0;
    thenableState = null;
    if (didRenderTooFewHooks) throw Error(formatProdErrorMessage(300));
    null === current || didReceiveUpdate || (current = current.dependencies, null !== current && checkIfContextChanged(current) && (didReceiveUpdate = true));
  }
  function renderWithHooksAgain(workInProgress2, Component, props, secondArg) {
    currentlyRenderingFiber = workInProgress2;
    var numberOfReRenders = 0;
    do {
      didScheduleRenderPhaseUpdateDuringThisPass && (thenableState = null);
      thenableIndexCounter = 0;
      didScheduleRenderPhaseUpdateDuringThisPass = false;
      if (25 <= numberOfReRenders) throw Error(formatProdErrorMessage(301));
      numberOfReRenders += 1;
      workInProgressHook = currentHook = null;
      if (null != workInProgress2.updateQueue) {
        var children = workInProgress2.updateQueue;
        children.lastEffect = null;
        children.events = null;
        children.stores = null;
        null != children.memoCache && (children.memoCache.index = 0);
      }
      ReactSharedInternals.H = HooksDispatcherOnRerender;
      children = Component(props, secondArg);
    } while (didScheduleRenderPhaseUpdateDuringThisPass);
    return children;
  }
  function TransitionAwareHostComponent() {
    var dispatcher = ReactSharedInternals.H, maybeThenable = dispatcher.useState()[0];
    maybeThenable = "function" === typeof maybeThenable.then ? useThenable(maybeThenable) : maybeThenable;
    dispatcher = dispatcher.useState()[0];
    (null !== currentHook ? currentHook.memoizedState : null) !== dispatcher && (currentlyRenderingFiber.flags |= 1024);
    return maybeThenable;
  }
  function checkDidRenderIdHook() {
    var didRenderIdHook = 0 !== localIdCounter;
    localIdCounter = 0;
    return didRenderIdHook;
  }
  function bailoutHooks(current, workInProgress2, lanes) {
    workInProgress2.updateQueue = current.updateQueue;
    workInProgress2.flags &= -2053;
    current.lanes &= ~lanes;
  }
  function resetHooksOnUnwind(workInProgress2) {
    if (didScheduleRenderPhaseUpdate) {
      for (workInProgress2 = workInProgress2.memoizedState; null !== workInProgress2; ) {
        var queue = workInProgress2.queue;
        null !== queue && (queue.pending = null);
        workInProgress2 = workInProgress2.next;
      }
      didScheduleRenderPhaseUpdate = false;
    }
    renderLanes = 0;
    workInProgressHook = currentHook = currentlyRenderingFiber = null;
    didScheduleRenderPhaseUpdateDuringThisPass = false;
    thenableIndexCounter = localIdCounter = 0;
    thenableState = null;
  }
  function mountWorkInProgressHook() {
    var hook = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = hook : workInProgressHook = workInProgressHook.next = hook;
    return workInProgressHook;
  }
  function updateWorkInProgressHook() {
    if (null === currentHook) {
      var nextCurrentHook = currentlyRenderingFiber.alternate;
      nextCurrentHook = null !== nextCurrentHook ? nextCurrentHook.memoizedState : null;
    } else nextCurrentHook = currentHook.next;
    var nextWorkInProgressHook = null === workInProgressHook ? currentlyRenderingFiber.memoizedState : workInProgressHook.next;
    if (null !== nextWorkInProgressHook)
      workInProgressHook = nextWorkInProgressHook, currentHook = nextCurrentHook;
    else {
      if (null === nextCurrentHook) {
        if (null === currentlyRenderingFiber.alternate)
          throw Error(formatProdErrorMessage(467));
        throw Error(formatProdErrorMessage(310));
      }
      currentHook = nextCurrentHook;
      nextCurrentHook = {
        memoizedState: currentHook.memoizedState,
        baseState: currentHook.baseState,
        baseQueue: currentHook.baseQueue,
        queue: currentHook.queue,
        next: null
      };
      null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = nextCurrentHook : workInProgressHook = workInProgressHook.next = nextCurrentHook;
    }
    return workInProgressHook;
  }
  function createFunctionComponentUpdateQueue() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function useThenable(thenable) {
    var index2 = thenableIndexCounter;
    thenableIndexCounter += 1;
    null === thenableState && (thenableState = []);
    thenable = trackUsedThenable(thenableState, thenable, index2);
    index2 = currentlyRenderingFiber;
    null === (null === workInProgressHook ? index2.memoizedState : workInProgressHook.next) && (index2 = index2.alternate, ReactSharedInternals.H = null === index2 || null === index2.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate);
    return thenable;
  }
  function use(usable) {
    if (null !== usable && "object" === typeof usable) {
      if ("function" === typeof usable.then) return useThenable(usable);
      if (usable.$$typeof === REACT_RECOVERABLE_TYPE) return;
      if (usable.$$typeof === REACT_CONTEXT_TYPE) return readContext(usable);
    }
    throw Error(formatProdErrorMessage(438, String(usable)));
  }
  function useMemoCache(size) {
    var memoCache = null, updateQueue = currentlyRenderingFiber.updateQueue;
    null !== updateQueue && (memoCache = updateQueue.memoCache);
    if (null == memoCache) {
      var current = currentlyRenderingFiber.alternate;
      null !== current && (current = current.updateQueue, null !== current && (current = current.memoCache, null != current && (memoCache = {
        data: current.data.map(function(array) {
          return array.slice();
        }),
        index: 0
      })));
    }
    null == memoCache && (memoCache = { data: [], index: 0 });
    null === updateQueue && (updateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = updateQueue);
    updateQueue.memoCache = memoCache;
    updateQueue = memoCache.data[memoCache.index];
    if (void 0 === updateQueue)
      for (updateQueue = memoCache.data[memoCache.index] = Array(size), current = 0; current < size; current++)
        updateQueue[current] = REACT_MEMO_CACHE_SENTINEL;
    memoCache.index++;
    return updateQueue;
  }
  function basicStateReducer(state, action) {
    return "function" === typeof action ? action(state) : action;
  }
  function updateReducer(reducer2) {
    var hook = updateWorkInProgressHook();
    return updateReducerImpl(hook, currentHook, reducer2);
  }
  function updateReducerImpl(hook, current, reducer2) {
    var queue = hook.queue;
    if (null === queue) throw Error(formatProdErrorMessage(311));
    queue.lastRenderedReducer = reducer2;
    var baseQueue = hook.baseQueue, pendingQueue = queue.pending;
    if (null !== pendingQueue) {
      if (null !== baseQueue) {
        var baseFirst = baseQueue.next;
        baseQueue.next = pendingQueue.next;
        pendingQueue.next = baseFirst;
      }
      current.baseQueue = baseQueue = pendingQueue;
      queue.pending = null;
    }
    pendingQueue = hook.baseState;
    if (null === baseQueue) hook.memoizedState = pendingQueue;
    else {
      current = baseQueue.next;
      var newBaseQueueFirst = baseFirst = null, newBaseQueueLast = null, update = current, didReadFromEntangledAsyncAction$64 = false;
      do {
        var updateLane = update.lane & -536870913;
        if (updateLane !== update.lane ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
          var revertLane = update.revertLane;
          if (0 === revertLane)
            null !== newBaseQueueLast && (newBaseQueueLast = newBaseQueueLast.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: update.action,
              hasEagerState: update.hasEagerState,
              eagerState: update.eagerState,
              next: null
            }), updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction$64 = true);
          else if ((renderLanes & revertLane) === revertLane) {
            update = update.next;
            revertLane === currentEntangledLane && (didReadFromEntangledAsyncAction$64 = true);
            continue;
          } else
            updateLane = {
              lane: 0,
              revertLane: update.revertLane,
              gesture: null,
              action: update.action,
              hasEagerState: update.hasEagerState,
              eagerState: update.eagerState,
              next: null
            }, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = updateLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = updateLane, currentlyRenderingFiber.lanes |= revertLane, workInProgressRootSkippedLanes |= revertLane;
          updateLane = update.action;
          shouldDoubleInvokeUserFnsInHooksDEV && reducer2(pendingQueue, updateLane);
          pendingQueue = update.hasEagerState ? update.eagerState : reducer2(pendingQueue, updateLane);
        } else
          revertLane = {
            lane: updateLane,
            revertLane: update.revertLane,
            gesture: update.gesture,
            action: update.action,
            hasEagerState: update.hasEagerState,
            eagerState: update.eagerState,
            next: null
          }, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = revertLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = revertLane, currentlyRenderingFiber.lanes |= updateLane, workInProgressRootSkippedLanes |= updateLane;
        update = update.next;
      } while (null !== update && update !== current);
      null === newBaseQueueLast ? baseFirst = pendingQueue : newBaseQueueLast.next = newBaseQueueFirst;
      if (!objectIs(pendingQueue, hook.memoizedState) && (didReceiveUpdate = true, didReadFromEntangledAsyncAction$64 && (reducer2 = currentEntangledActionThenable, null !== reducer2)))
        throw reducer2;
      hook.memoizedState = pendingQueue;
      hook.baseState = baseFirst;
      hook.baseQueue = newBaseQueueLast;
      queue.lastRenderedState = pendingQueue;
    }
    null === baseQueue && (queue.lanes = 0);
    return [hook.memoizedState, queue.dispatch];
  }
  function rerenderReducer(reducer2) {
    var hook = updateWorkInProgressHook(), queue = hook.queue;
    if (null === queue) throw Error(formatProdErrorMessage(311));
    queue.lastRenderedReducer = reducer2;
    var dispatch = queue.dispatch, lastRenderPhaseUpdate = queue.pending, newState = hook.memoizedState;
    if (null !== lastRenderPhaseUpdate) {
      queue.pending = null;
      var update = lastRenderPhaseUpdate = lastRenderPhaseUpdate.next;
      do
        newState = reducer2(newState, update.action), update = update.next;
      while (update !== lastRenderPhaseUpdate);
      objectIs(newState, hook.memoizedState) || (didReceiveUpdate = true);
      hook.memoizedState = newState;
      null === hook.baseQueue && (hook.baseState = newState);
      queue.lastRenderedState = newState;
    }
    return [newState, dispatch];
  }
  function updateSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
    var fiber = currentlyRenderingFiber, hook = updateWorkInProgressHook(), isHydrating$jscomp$0 = isHydrating;
    if (isHydrating$jscomp$0) {
      if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
      getServerSnapshot = getServerSnapshot();
    } else getServerSnapshot = getSnapshot();
    var snapshotChanged = !objectIs(
      (currentHook || hook).memoizedState,
      getServerSnapshot
    );
    snapshotChanged && (hook.memoizedState = getServerSnapshot, didReceiveUpdate = true);
    hook = hook.queue;
    updateEffect(subscribeToStore.bind(null, fiber, hook, subscribe), [
      subscribe
    ]);
    subscribe = hook.getSnapshot !== getSnapshot || snapshotChanged || null !== workInProgressHook && 0 !== (workInProgressHook.memoizedState.tag & 1);
    pushSimpleEffect(
      subscribe ? 9 : 8,
      { destroy: void 0 },
      updateStoreInstance.bind(null, fiber, hook, getServerSnapshot, getSnapshot),
      null
    );
    if (subscribe) {
      fiber.flags |= 2048;
      if (null === workInProgressRoot) throw Error(formatProdErrorMessage(349));
      isHydrating$jscomp$0 || 0 !== (renderLanes & 127) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
    }
    return getServerSnapshot;
  }
  function pushStoreConsistencyCheck(fiber, getSnapshot, renderedSnapshot) {
    fiber.flags |= 16384;
    fiber = { getSnapshot, value: renderedSnapshot };
    getSnapshot = currentlyRenderingFiber.updateQueue;
    null === getSnapshot ? (getSnapshot = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = getSnapshot, getSnapshot.stores = [fiber]) : (renderedSnapshot = getSnapshot.stores, null === renderedSnapshot ? getSnapshot.stores = [fiber] : renderedSnapshot.push(fiber));
  }
  function updateStoreInstance(fiber, inst, nextSnapshot, getSnapshot) {
    inst.value = nextSnapshot;
    inst.getSnapshot = getSnapshot;
    checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
  }
  function subscribeToStore(fiber, inst, subscribe) {
    return subscribe(function() {
      checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
    });
  }
  function checkIfSnapshotChanged(inst) {
    var latestGetSnapshot = inst.getSnapshot;
    inst = inst.value;
    try {
      var nextValue = latestGetSnapshot();
      return !objectIs(inst, nextValue);
    } catch (error) {
      return true;
    }
  }
  function forceStoreRerender(fiber) {
    var root2 = enqueueConcurrentRenderForLane(fiber, 2);
    null !== root2 && scheduleUpdateOnFiber(root2, fiber, 2);
  }
  function mountStateImpl(initialState2) {
    var hook = mountWorkInProgressHook();
    if ("function" === typeof initialState2) {
      var initialStateInitializer = initialState2;
      initialState2 = initialStateInitializer();
      if (shouldDoubleInvokeUserFnsInHooksDEV) {
        setIsStrictModeForDevtools(true);
        try {
          initialStateInitializer();
        } finally {
          setIsStrictModeForDevtools(false);
        }
      }
    }
    hook.memoizedState = hook.baseState = initialState2;
    hook.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: basicStateReducer,
      lastRenderedState: initialState2
    };
    return hook;
  }
  function updateOptimisticImpl(hook, current, passthrough, reducer2) {
    hook.baseState = passthrough;
    return updateReducerImpl(
      hook,
      currentHook,
      "function" === typeof reducer2 ? reducer2 : basicStateReducer
    );
  }
  function dispatchActionState(fiber, actionQueue, setPendingState, setState, payload) {
    if (isRenderPhaseUpdate(fiber)) throw Error(formatProdErrorMessage(485));
    fiber = actionQueue.action;
    if (null !== fiber) {
      var actionNode = {
        payload,
        action: fiber,
        next: null,
        isTransition: true,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(listener) {
          actionNode.listeners.push(listener);
        }
      };
      null !== ReactSharedInternals.T ? setPendingState(true) : actionNode.isTransition = false;
      setState(actionNode);
      setPendingState = actionQueue.pending;
      null === setPendingState ? (actionNode.next = actionQueue.pending = actionNode, runActionStateAction(actionQueue, actionNode)) : (actionNode.next = setPendingState.next, actionQueue.pending = setPendingState.next = actionNode);
    }
  }
  function runActionStateAction(actionQueue, node) {
    var action = node.action, payload = node.payload, prevState = actionQueue.state;
    if (node.isTransition) {
      var prevTransition = ReactSharedInternals.T, currentTransition = {};
      currentTransition.types = null !== prevTransition ? prevTransition.types : null;
      ReactSharedInternals.T = currentTransition;
      try {
        var returnValue = action(prevState, payload), onStartTransitionFinish = ReactSharedInternals.S;
        null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
        handleActionReturnValue(actionQueue, node, returnValue);
      } catch (error) {
        onActionError(actionQueue, node, error);
      } finally {
        null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
      }
    } else
      try {
        prevTransition = action(prevState, payload), handleActionReturnValue(actionQueue, node, prevTransition);
      } catch (error$70) {
        onActionError(actionQueue, node, error$70);
      }
  }
  function handleActionReturnValue(actionQueue, node, returnValue) {
    null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then ? returnValue.then(
      function(nextState) {
        onActionSuccess(actionQueue, node, nextState);
      },
      function(error) {
        return onActionError(actionQueue, node, error);
      }
    ) : onActionSuccess(actionQueue, node, returnValue);
  }
  function onActionSuccess(actionQueue, actionNode, nextState) {
    actionNode.status = "fulfilled";
    actionNode.value = nextState;
    notifyActionListeners(actionNode);
    actionQueue.state = nextState;
    actionNode = actionQueue.pending;
    null !== actionNode && (nextState = actionNode.next, nextState === actionNode ? actionQueue.pending = null : (nextState = nextState.next, actionNode.next = nextState, runActionStateAction(actionQueue, nextState)));
  }
  function onActionError(actionQueue, actionNode, error) {
    var last = actionQueue.pending;
    actionQueue.pending = null;
    if (null !== last) {
      last = last.next;
      do
        actionNode.status = "rejected", actionNode.reason = error, notifyActionListeners(actionNode), actionNode = actionNode.next;
      while (actionNode !== last);
    }
    actionQueue.action = null;
  }
  function notifyActionListeners(actionNode) {
    actionNode = actionNode.listeners;
    for (var i = 0; i < actionNode.length; i++) (0, actionNode[i])();
  }
  function actionStateReducer(oldState, newState) {
    return newState;
  }
  function mountActionState(action, initialStateProp) {
    if (isHydrating) {
      var ssrFormState = workInProgressRoot.formState;
      if (null !== ssrFormState) {
        a: {
          var JSCompiler_inline_result = currentlyRenderingFiber;
          if (isHydrating) {
            if (nextHydratableInstance) {
              b: {
                var JSCompiler_inline_result$jscomp$0 = nextHydratableInstance;
                for (var inRootOrSingleton = rootOrSingletonContext; 8 !== JSCompiler_inline_result$jscomp$0.nodeType; ) {
                  if (!inRootOrSingleton) {
                    JSCompiler_inline_result$jscomp$0 = null;
                    break b;
                  }
                  JSCompiler_inline_result$jscomp$0 = getNextHydratable(
                    JSCompiler_inline_result$jscomp$0.nextSibling
                  );
                  if (null === JSCompiler_inline_result$jscomp$0) {
                    JSCompiler_inline_result$jscomp$0 = null;
                    break b;
                  }
                }
                inRootOrSingleton = JSCompiler_inline_result$jscomp$0.data;
                JSCompiler_inline_result$jscomp$0 = "F!" === inRootOrSingleton || "F" === inRootOrSingleton ? JSCompiler_inline_result$jscomp$0 : null;
              }
              if (JSCompiler_inline_result$jscomp$0) {
                nextHydratableInstance = getNextHydratable(
                  JSCompiler_inline_result$jscomp$0.nextSibling
                );
                JSCompiler_inline_result = "F!" === JSCompiler_inline_result$jscomp$0.data;
                break a;
              }
            }
            throwOnHydrationMismatch(JSCompiler_inline_result);
          }
          JSCompiler_inline_result = false;
        }
        JSCompiler_inline_result && (initialStateProp = ssrFormState[0]);
      }
    }
    ssrFormState = mountWorkInProgressHook();
    ssrFormState.memoizedState = ssrFormState.baseState = initialStateProp;
    JSCompiler_inline_result = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: actionStateReducer,
      lastRenderedState: initialStateProp
    };
    ssrFormState.queue = JSCompiler_inline_result;
    ssrFormState = dispatchSetState.bind(
      null,
      currentlyRenderingFiber,
      JSCompiler_inline_result
    );
    JSCompiler_inline_result.dispatch = ssrFormState;
    JSCompiler_inline_result = mountStateImpl(false);
    inRootOrSingleton = dispatchOptimisticSetState.bind(
      null,
      currentlyRenderingFiber,
      false,
      JSCompiler_inline_result.queue
    );
    JSCompiler_inline_result = mountWorkInProgressHook();
    JSCompiler_inline_result$jscomp$0 = {
      state: initialStateProp,
      dispatch: null,
      action,
      pending: null
    };
    JSCompiler_inline_result.queue = JSCompiler_inline_result$jscomp$0;
    ssrFormState = dispatchActionState.bind(
      null,
      currentlyRenderingFiber,
      JSCompiler_inline_result$jscomp$0,
      inRootOrSingleton,
      ssrFormState
    );
    JSCompiler_inline_result$jscomp$0.dispatch = ssrFormState;
    JSCompiler_inline_result.memoizedState = action;
    return [initialStateProp, ssrFormState, false];
  }
  function updateActionState(action) {
    var stateHook = updateWorkInProgressHook();
    return updateActionStateImpl(stateHook, currentHook, action);
  }
  function updateActionStateImpl(stateHook, currentStateHook, action) {
    currentStateHook = updateReducerImpl(
      stateHook,
      currentStateHook,
      actionStateReducer
    )[0];
    stateHook = updateReducer(basicStateReducer)[0];
    if ("object" === typeof currentStateHook && null !== currentStateHook && "function" === typeof currentStateHook.then)
      try {
        var state = useThenable(currentStateHook);
      } catch (x) {
        if (x === SuspenseException) throw SuspenseActionException;
        throw x;
      }
    else state = currentStateHook;
    currentStateHook = updateWorkInProgressHook();
    var actionQueue = currentStateHook.queue, dispatch = actionQueue.dispatch;
    action !== currentStateHook.memoizedState && (currentlyRenderingFiber.flags |= 2048, pushSimpleEffect(
      9,
      { destroy: void 0 },
      actionStateActionEffect.bind(null, actionQueue, action),
      null
    ));
    return [state, dispatch, stateHook];
  }
  function actionStateActionEffect(actionQueue, action) {
    actionQueue.action = action;
  }
  function rerenderActionState(action) {
    var stateHook = updateWorkInProgressHook(), currentStateHook = currentHook;
    if (null !== currentStateHook)
      return updateActionStateImpl(stateHook, currentStateHook, action);
    updateWorkInProgressHook();
    stateHook = stateHook.memoizedState;
    currentStateHook = updateWorkInProgressHook();
    var dispatch = currentStateHook.queue.dispatch;
    currentStateHook.memoizedState = action;
    return [stateHook, dispatch, false];
  }
  function pushSimpleEffect(tag, inst, create, deps) {
    tag = { tag, create, deps, inst, next: null };
    inst = currentlyRenderingFiber.updateQueue;
    null === inst && (inst = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = inst);
    create = inst.lastEffect;
    null === create ? inst.lastEffect = tag.next = tag : (deps = create.next, create.next = tag, tag.next = deps, inst.lastEffect = tag);
    return tag;
  }
  function updateRef() {
    return updateWorkInProgressHook().memoizedState;
  }
  function mountEffectImpl(fiberFlags, hookFlags, create, deps) {
    var hook = mountWorkInProgressHook();
    currentlyRenderingFiber.flags |= fiberFlags;
    hook.memoizedState = pushSimpleEffect(
      1 | hookFlags,
      { destroy: void 0 },
      create,
      void 0 === deps ? null : deps
    );
  }
  function updateEffectImpl(fiberFlags, hookFlags, create, deps) {
    var hook = updateWorkInProgressHook();
    deps = void 0 === deps ? null : deps;
    var inst = hook.memoizedState.inst;
    null !== currentHook && null !== deps && areHookInputsEqual(deps, currentHook.memoizedState.deps) ? hook.memoizedState = pushSimpleEffect(hookFlags, inst, create, deps) : (currentlyRenderingFiber.flags |= fiberFlags, hook.memoizedState = pushSimpleEffect(
      1 | hookFlags,
      inst,
      create,
      deps
    ));
  }
  function mountEffect(create, deps) {
    mountEffectImpl(8390656, 8, create, deps);
  }
  function updateEffect(create, deps) {
    updateEffectImpl(2048, 8, create, deps);
  }
  function useEffectEventImpl(payload) {
    currentlyRenderingFiber.flags |= 4;
    var componentUpdateQueue = currentlyRenderingFiber.updateQueue;
    if (null === componentUpdateQueue)
      componentUpdateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = componentUpdateQueue, componentUpdateQueue.events = [payload];
    else {
      var events = componentUpdateQueue.events;
      null === events ? componentUpdateQueue.events = [payload] : events.push(payload);
    }
  }
  function updateEvent(callback) {
    var ref = updateWorkInProgressHook().memoizedState;
    useEffectEventImpl({ ref, nextImpl: callback });
    return function() {
      if (0 !== (executionContext & 2)) throw Error(formatProdErrorMessage(440));
      return ref.impl.apply(void 0, arguments);
    };
  }
  function updateInsertionEffect(create, deps) {
    return updateEffectImpl(4, 2, create, deps);
  }
  function updateLayoutEffect(create, deps) {
    return updateEffectImpl(4, 4, create, deps);
  }
  function imperativeHandleEffect(create, ref) {
    if ("function" === typeof ref) {
      create = create();
      var refCleanup = ref(create);
      return function() {
        "function" === typeof refCleanup ? refCleanup() : ref(null);
      };
    }
    if (null !== ref && void 0 !== ref)
      return create = create(), ref.current = create, function() {
        ref.current = null;
      };
  }
  function updateImperativeHandle(ref, create, deps) {
    deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
    updateEffectImpl(4, 4, imperativeHandleEffect.bind(null, create, ref), deps);
  }
  function mountDebugValue() {
  }
  function updateCallback(callback, deps) {
    var hook = updateWorkInProgressHook();
    deps = void 0 === deps ? null : deps;
    var prevState = hook.memoizedState;
    if (null !== deps && areHookInputsEqual(deps, prevState[1]))
      return prevState[0];
    hook.memoizedState = [callback, deps];
    return callback;
  }
  function updateMemo(nextCreate, deps) {
    var hook = updateWorkInProgressHook();
    deps = void 0 === deps ? null : deps;
    var prevState = hook.memoizedState;
    if (null !== deps && areHookInputsEqual(deps, prevState[1]))
      return prevState[0];
    prevState = nextCreate();
    if (shouldDoubleInvokeUserFnsInHooksDEV) {
      setIsStrictModeForDevtools(true);
      try {
        nextCreate();
      } finally {
        setIsStrictModeForDevtools(false);
      }
    }
    hook.memoizedState = [prevState, deps];
    return prevState;
  }
  function mountDeferredValueImpl(hook, value, initialValue) {
    if (void 0 === initialValue || 0 !== (renderLanes & 1073741824) && 0 === (workInProgressRootRenderLanes & 261930))
      return hook.memoizedState = value;
    hook.memoizedState = initialValue;
    hook = requestDeferredLane();
    currentlyRenderingFiber.lanes |= hook;
    workInProgressRootSkippedLanes |= hook;
    return initialValue;
  }
  function updateDeferredValueImpl(hook, prevValue, value, initialValue) {
    if (objectIs(value, prevValue)) return value;
    if (null !== currentTreeHiddenStackCursor.current)
      return hook = mountDeferredValueImpl(hook, value, initialValue), objectIs(hook, prevValue) || (didReceiveUpdate = true), hook;
    if (0 === (renderLanes & 106) || 0 !== (renderLanes & 1073741824) && 0 === (workInProgressRootRenderLanes & 261930))
      return didReceiveUpdate = true, hook.memoizedState = value;
    hook = requestDeferredLane();
    currentlyRenderingFiber.lanes |= hook;
    workInProgressRootSkippedLanes |= hook;
    return prevValue;
  }
  function startTransition(fiber, queue, pendingState, finishedState, callback) {
    var previousPriority = ReactDOMSharedInternals.p;
    ReactDOMSharedInternals.p = 0 !== previousPriority && 8 > previousPriority ? previousPriority : 8;
    var prevTransition = ReactSharedInternals.T, currentTransition = {};
    currentTransition.types = null !== prevTransition ? prevTransition.types : null;
    ReactSharedInternals.T = currentTransition;
    dispatchOptimisticSetState(fiber, false, queue, pendingState);
    try {
      var returnValue = callback(), onStartTransitionFinish = ReactSharedInternals.S;
      null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
      if (null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then) {
        var thenableForFinishedState = chainThenableValue(
          returnValue,
          finishedState
        );
        dispatchSetStateInternal(
          fiber,
          queue,
          thenableForFinishedState,
          requestUpdateLane(fiber)
        );
      } else
        dispatchSetStateInternal(
          fiber,
          queue,
          finishedState,
          requestUpdateLane(fiber)
        );
    } catch (error) {
      dispatchSetStateInternal(
        fiber,
        queue,
        { then: function() {
        }, status: "rejected", reason: error },
        requestUpdateLane()
      );
    } finally {
      ReactDOMSharedInternals.p = previousPriority, null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
    }
  }
  function noop() {
  }
  function startHostTransition(formFiber, pendingState, action, formData) {
    if (5 !== formFiber.tag) throw Error(formatProdErrorMessage(476));
    var queue = ensureFormComponentIsStateful(formFiber).queue;
    startTransition(
      formFiber,
      queue,
      pendingState,
      sharedNotPendingObject,
      null === action ? noop : function() {
        requestFormReset$1(formFiber);
        return action(formData);
      }
    );
  }
  function ensureFormComponentIsStateful(formFiber) {
    var existingStateHook = formFiber.memoizedState;
    if (null !== existingStateHook) return existingStateHook;
    existingStateHook = {
      memoizedState: sharedNotPendingObject,
      baseState: sharedNotPendingObject,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: basicStateReducer,
        lastRenderedState: sharedNotPendingObject
      },
      next: null
    };
    var initialResetState = {};
    existingStateHook.next = {
      memoizedState: initialResetState,
      baseState: initialResetState,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: basicStateReducer,
        lastRenderedState: initialResetState
      },
      next: null
    };
    formFiber.memoizedState = existingStateHook;
    formFiber = formFiber.alternate;
    null !== formFiber && (formFiber.memoizedState = existingStateHook);
    return existingStateHook;
  }
  function requestFormReset$1(formFiber) {
    var stateHook = ensureFormComponentIsStateful(formFiber);
    null === stateHook.next && (stateHook = formFiber.alternate.memoizedState);
    dispatchSetStateInternal(
      formFiber,
      stateHook.next.queue,
      {},
      requestUpdateLane()
    );
  }
  function useHostTransitionStatus() {
    return readContext(HostTransitionContext);
  }
  function updateId() {
    return updateWorkInProgressHook().memoizedState;
  }
  function updateRefresh() {
    return updateWorkInProgressHook().memoizedState;
  }
  function refreshCache(fiber) {
    for (var provider = fiber.return; null !== provider; ) {
      switch (provider.tag) {
        case 24:
        case 3:
          var lane = requestUpdateLane();
          fiber = createUpdate(lane);
          var root$73 = enqueueUpdate(provider, fiber, lane);
          null !== root$73 && (scheduleUpdateOnFiber(root$73, provider, lane), entangleTransitions(root$73, provider, lane));
          provider = { cache: createCache() };
          fiber.payload = provider;
          return;
      }
      provider = provider.return;
    }
  }
  function dispatchReducerAction(fiber, queue, action) {
    var lane = requestUpdateLane();
    action = {
      lane,
      revertLane: 0,
      gesture: null,
      action,
      hasEagerState: false,
      eagerState: null,
      next: null
    };
    isRenderPhaseUpdate(fiber) ? enqueueRenderPhaseUpdate(queue, action) : (action = enqueueConcurrentHookUpdate(fiber, queue, action, lane), null !== action && (scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane)));
  }
  function dispatchSetState(fiber, queue, action) {
    var lane = requestUpdateLane();
    dispatchSetStateInternal(fiber, queue, action, lane);
  }
  function dispatchSetStateInternal(fiber, queue, action, lane) {
    var update = {
      lane,
      revertLane: 0,
      gesture: null,
      action,
      hasEagerState: false,
      eagerState: null,
      next: null
    };
    if (isRenderPhaseUpdate(fiber)) enqueueRenderPhaseUpdate(queue, update);
    else {
      var alternate = fiber.alternate;
      if (0 === fiber.lanes && (null === alternate || 0 === alternate.lanes) && (alternate = queue.lastRenderedReducer, null !== alternate))
        try {
          var currentState = queue.lastRenderedState, eagerState = alternate(currentState, action);
          update.hasEagerState = true;
          update.eagerState = eagerState;
          if (objectIs(eagerState, currentState))
            return enqueueUpdate$1(fiber, queue, update, 0), null === workInProgressRoot && finishQueueingConcurrentUpdates(), false;
        } catch (error) {
        } finally {
        }
      action = enqueueConcurrentHookUpdate(fiber, queue, update, lane);
      if (null !== action)
        return scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane), true;
    }
    return false;
  }
  function dispatchOptimisticSetState(fiber, throwIfDuringRender, queue, action) {
    action = {
      lane: 2,
      revertLane: requestTransitionLane(),
      gesture: null,
      action,
      hasEagerState: false,
      eagerState: null,
      next: null
    };
    if (isRenderPhaseUpdate(fiber)) {
      if (throwIfDuringRender) throw Error(formatProdErrorMessage(479));
    } else
      throwIfDuringRender = enqueueConcurrentHookUpdate(
        fiber,
        queue,
        action,
        2
      ), null !== throwIfDuringRender && scheduleUpdateOnFiber(throwIfDuringRender, fiber, 2);
  }
  function isRenderPhaseUpdate(fiber) {
    var alternate = fiber.alternate;
    return fiber === currentlyRenderingFiber || null !== alternate && alternate === currentlyRenderingFiber;
  }
  function enqueueRenderPhaseUpdate(queue, update) {
    didScheduleRenderPhaseUpdateDuringThisPass = didScheduleRenderPhaseUpdate = true;
    var pending = queue.pending;
    null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
    queue.pending = update;
  }
  function entangleTransitionUpdate(root2, queue, lane) {
    if (0 !== (lane & 4194048)) {
      var queueLanes = queue.lanes;
      queueLanes &= root2.pendingLanes;
      lane |= queueLanes;
      queue.lanes = lane;
      markRootEntangled(root2, lane);
    }
  }
  var ContextOnlyDispatcher = {
    readContext,
    use,
    useCallback: throwInvalidHookError,
    useContext: throwInvalidHookError,
    useEffect: throwInvalidHookError,
    useImperativeHandle: throwInvalidHookError,
    useLayoutEffect: throwInvalidHookError,
    useInsertionEffect: throwInvalidHookError,
    useMemo: throwInvalidHookError,
    useReducer: throwInvalidHookError,
    useRef: throwInvalidHookError,
    useState: throwInvalidHookError,
    useDebugValue: throwInvalidHookError,
    useDeferredValue: throwInvalidHookError,
    useTransition: throwInvalidHookError,
    useSyncExternalStore: throwInvalidHookError,
    useId: throwInvalidHookError,
    useHostTransitionStatus: throwInvalidHookError,
    useFormState: throwInvalidHookError,
    useActionState: throwInvalidHookError,
    useOptimistic: throwInvalidHookError,
    useMemoCache: throwInvalidHookError,
    useCacheRefresh: throwInvalidHookError,
    useEffectEvent: throwInvalidHookError
  }, HooksDispatcherOnMount = {
    readContext,
    use,
    useCallback: function(callback, deps) {
      mountWorkInProgressHook().memoizedState = [
        callback,
        void 0 === deps ? null : deps
      ];
      return callback;
    },
    useContext: readContext,
    useEffect: mountEffect,
    useImperativeHandle: function(ref, create, deps) {
      deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
      mountEffectImpl(
        4194308,
        4,
        imperativeHandleEffect.bind(null, create, ref),
        deps
      );
    },
    useLayoutEffect: function(create, deps) {
      return mountEffectImpl(4194308, 4, create, deps);
    },
    useInsertionEffect: function(create, deps) {
      mountEffectImpl(4, 2, create, deps);
    },
    useMemo: function(nextCreate, deps) {
      var hook = mountWorkInProgressHook();
      deps = void 0 === deps ? null : deps;
      var nextValue = nextCreate();
      if (shouldDoubleInvokeUserFnsInHooksDEV) {
        setIsStrictModeForDevtools(true);
        try {
          nextCreate();
        } finally {
          setIsStrictModeForDevtools(false);
        }
      }
      hook.memoizedState = [nextValue, deps];
      return nextValue;
    },
    useReducer: function(reducer2, initialArg, init) {
      var hook = mountWorkInProgressHook();
      if (void 0 !== init) {
        var initialState2 = init(initialArg);
        if (shouldDoubleInvokeUserFnsInHooksDEV) {
          setIsStrictModeForDevtools(true);
          try {
            init(initialArg);
          } finally {
            setIsStrictModeForDevtools(false);
          }
        }
      } else initialState2 = initialArg;
      hook.memoizedState = hook.baseState = initialState2;
      reducer2 = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: reducer2,
        lastRenderedState: initialState2
      };
      hook.queue = reducer2;
      reducer2 = reducer2.dispatch = dispatchReducerAction.bind(
        null,
        currentlyRenderingFiber,
        reducer2
      );
      return [hook.memoizedState, reducer2];
    },
    useRef: function(initialValue) {
      var hook = mountWorkInProgressHook();
      initialValue = { current: initialValue };
      return hook.memoizedState = initialValue;
    },
    useState: function(initialState2) {
      initialState2 = mountStateImpl(initialState2);
      var queue = initialState2.queue, dispatch = dispatchSetState.bind(null, currentlyRenderingFiber, queue);
      queue.dispatch = dispatch;
      return [initialState2.memoizedState, dispatch];
    },
    useDebugValue: mountDebugValue,
    useDeferredValue: function(value, initialValue) {
      var hook = mountWorkInProgressHook();
      return mountDeferredValueImpl(hook, value, initialValue);
    },
    useTransition: function() {
      var stateHook = mountStateImpl(false);
      stateHook = startTransition.bind(
        null,
        currentlyRenderingFiber,
        stateHook.queue,
        true,
        false
      );
      mountWorkInProgressHook().memoizedState = stateHook;
      return [false, stateHook];
    },
    useSyncExternalStore: function(subscribe, getSnapshot, getServerSnapshot) {
      var fiber = currentlyRenderingFiber, hook = mountWorkInProgressHook();
      if (isHydrating) {
        if (void 0 === getServerSnapshot)
          throw Error(formatProdErrorMessage(407));
        getServerSnapshot = getServerSnapshot();
      } else {
        getServerSnapshot = getSnapshot();
        if (null === workInProgressRoot)
          throw Error(formatProdErrorMessage(349));
        0 !== (workInProgressRootRenderLanes & 127) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
      }
      hook.memoizedState = getServerSnapshot;
      var inst = { value: getServerSnapshot, getSnapshot };
      hook.queue = inst;
      mountEffect(subscribeToStore.bind(null, fiber, inst, subscribe), [
        subscribe
      ]);
      fiber.flags |= 2048;
      pushSimpleEffect(
        9,
        { destroy: void 0 },
        updateStoreInstance.bind(
          null,
          fiber,
          inst,
          getServerSnapshot,
          getSnapshot
        ),
        null
      );
      return getServerSnapshot;
    },
    useId: function() {
      var hook = mountWorkInProgressHook(), identifierPrefix = workInProgressRoot.identifierPrefix;
      if (isHydrating) {
        var JSCompiler_inline_result = treeContextOverflow;
        var idWithLeadingBit = treeContextId;
        JSCompiler_inline_result = (idWithLeadingBit & ~(1 << 32 - clz32(idWithLeadingBit) - 1)).toString(32) + JSCompiler_inline_result;
        identifierPrefix = "_" + identifierPrefix + "R_" + JSCompiler_inline_result;
        JSCompiler_inline_result = localIdCounter++;
        0 < JSCompiler_inline_result && (identifierPrefix += "H" + JSCompiler_inline_result.toString(32));
        identifierPrefix += "_";
      } else
        JSCompiler_inline_result = globalClientIdCounter++, identifierPrefix = "_" + identifierPrefix + "r_" + JSCompiler_inline_result.toString(32) + "_";
      return hook.memoizedState = identifierPrefix;
    },
    useHostTransitionStatus,
    useFormState: mountActionState,
    useActionState: mountActionState,
    useOptimistic: function(passthrough) {
      var hook = mountWorkInProgressHook();
      hook.memoizedState = hook.baseState = passthrough;
      var queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      hook.queue = queue;
      hook = dispatchOptimisticSetState.bind(
        null,
        currentlyRenderingFiber,
        true,
        queue
      );
      queue.dispatch = hook;
      return [passthrough, hook];
    },
    useMemoCache,
    useCacheRefresh: function() {
      return mountWorkInProgressHook().memoizedState = refreshCache.bind(
        null,
        currentlyRenderingFiber
      );
    },
    useEffectEvent: function(callback) {
      var hook = mountWorkInProgressHook(), ref = { impl: callback };
      hook.memoizedState = ref;
      return function() {
        if (0 !== (executionContext & 2))
          throw Error(formatProdErrorMessage(440));
        return ref.impl.apply(void 0, arguments);
      };
    }
  }, HooksDispatcherOnUpdate = {
    readContext,
    use,
    useCallback: updateCallback,
    useContext: readContext,
    useEffect: updateEffect,
    useImperativeHandle: updateImperativeHandle,
    useInsertionEffect: updateInsertionEffect,
    useLayoutEffect: updateLayoutEffect,
    useMemo: updateMemo,
    useReducer: updateReducer,
    useRef: updateRef,
    useState: function() {
      return updateReducer(basicStateReducer);
    },
    useDebugValue: mountDebugValue,
    useDeferredValue: function(value, initialValue) {
      var hook = updateWorkInProgressHook();
      return updateDeferredValueImpl(
        hook,
        currentHook.memoizedState,
        value,
        initialValue
      );
    },
    useTransition: function() {
      var booleanOrThenable = updateReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
      return [
        "boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable),
        start
      ];
    },
    useSyncExternalStore: updateSyncExternalStore,
    useId: updateId,
    useHostTransitionStatus,
    useFormState: updateActionState,
    useActionState: updateActionState,
    useOptimistic: function(passthrough, reducer2) {
      var hook = updateWorkInProgressHook();
      return updateOptimisticImpl(hook, currentHook, passthrough, reducer2);
    },
    useMemoCache,
    useCacheRefresh: updateRefresh,
    useEffectEvent: updateEvent
  }, HooksDispatcherOnRerender = {
    readContext,
    use,
    useCallback: updateCallback,
    useContext: readContext,
    useEffect: updateEffect,
    useImperativeHandle: updateImperativeHandle,
    useInsertionEffect: updateInsertionEffect,
    useLayoutEffect: updateLayoutEffect,
    useMemo: updateMemo,
    useReducer: rerenderReducer,
    useRef: updateRef,
    useState: function() {
      return rerenderReducer(basicStateReducer);
    },
    useDebugValue: mountDebugValue,
    useDeferredValue: function(value, initialValue) {
      var hook = updateWorkInProgressHook();
      return null === currentHook ? mountDeferredValueImpl(hook, value, initialValue) : updateDeferredValueImpl(
        hook,
        currentHook.memoizedState,
        value,
        initialValue
      );
    },
    useTransition: function() {
      var booleanOrThenable = rerenderReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
      return [
        "boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable),
        start
      ];
    },
    useSyncExternalStore: updateSyncExternalStore,
    useId: updateId,
    useHostTransitionStatus,
    useFormState: rerenderActionState,
    useActionState: rerenderActionState,
    useOptimistic: function(passthrough, reducer2) {
      var hook = updateWorkInProgressHook();
      if (null !== currentHook)
        return updateOptimisticImpl(hook, currentHook, passthrough, reducer2);
      hook.baseState = passthrough;
      return [passthrough, hook.queue.dispatch];
    },
    useMemoCache,
    useCacheRefresh: updateRefresh,
    useEffectEvent: updateEvent
  };
  function applyDerivedStateFromProps(workInProgress2, ctor, getDerivedStateFromProps, nextProps) {
    ctor = workInProgress2.memoizedState;
    getDerivedStateFromProps = getDerivedStateFromProps(nextProps, ctor);
    getDerivedStateFromProps = null === getDerivedStateFromProps || void 0 === getDerivedStateFromProps ? ctor : assign({}, ctor, getDerivedStateFromProps);
    workInProgress2.memoizedState = getDerivedStateFromProps;
    0 === workInProgress2.lanes && (workInProgress2.updateQueue.baseState = getDerivedStateFromProps);
  }
  var classComponentUpdater = {
    enqueueSetState: function(inst, payload, callback) {
      inst = inst._reactInternals;
      var lane = requestUpdateLane(), update = createUpdate(lane);
      update.payload = payload;
      void 0 !== callback && null !== callback && (update.callback = callback);
      payload = enqueueUpdate(inst, update, lane);
      null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
    },
    enqueueReplaceState: function(inst, payload, callback) {
      inst = inst._reactInternals;
      var lane = requestUpdateLane(), update = createUpdate(lane);
      update.tag = 1;
      update.payload = payload;
      void 0 !== callback && null !== callback && (update.callback = callback);
      payload = enqueueUpdate(inst, update, lane);
      null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
    },
    enqueueForceUpdate: function(inst, callback) {
      inst = inst._reactInternals;
      var lane = requestUpdateLane(), update = createUpdate(lane);
      update.tag = 2;
      void 0 !== callback && null !== callback && (update.callback = callback);
      callback = enqueueUpdate(inst, update, lane);
      null !== callback && (scheduleUpdateOnFiber(callback, inst, lane), entangleTransitions(callback, inst, lane));
    }
  };
  function checkShouldComponentUpdate(workInProgress2, ctor, oldProps, newProps, oldState, newState, nextContext) {
    workInProgress2 = workInProgress2.stateNode;
    return "function" === typeof workInProgress2.shouldComponentUpdate ? workInProgress2.shouldComponentUpdate(newProps, newState, nextContext) : ctor.prototype && ctor.prototype.isPureReactComponent ? !shallowEqual(oldProps, newProps) || !shallowEqual(oldState, newState) : true;
  }
  function callComponentWillReceiveProps(workInProgress2, instance, newProps, nextContext) {
    workInProgress2 = instance.state;
    "function" === typeof instance.componentWillReceiveProps && instance.componentWillReceiveProps(newProps, nextContext);
    "function" === typeof instance.UNSAFE_componentWillReceiveProps && instance.UNSAFE_componentWillReceiveProps(newProps, nextContext);
    instance.state !== workInProgress2 && classComponentUpdater.enqueueReplaceState(instance, instance.state, null);
  }
  function resolveClassComponentProps(Component, baseProps) {
    var newProps = baseProps;
    if ("ref" in baseProps) {
      newProps = {};
      for (var propName in baseProps)
        "ref" !== propName && (newProps[propName] = baseProps[propName]);
    }
    if (Component = Component.defaultProps) {
      newProps === baseProps && (newProps = assign({}, newProps));
      for (var propName$77 in Component)
        void 0 === newProps[propName$77] && (newProps[propName$77] = Component[propName$77]);
    }
    return newProps;
  }
  function defaultOnUncaughtError(error) {
    reportGlobalError(error);
  }
  function defaultOnCaughtError(error) {
    console.error(error);
  }
  function defaultOnRecoverableError(error) {
    reportGlobalError(error);
  }
  function logUncaughtError(root2, errorInfo) {
    try {
      var onUncaughtError = root2.onUncaughtError;
      onUncaughtError(errorInfo.value, { componentStack: errorInfo.stack });
    } catch (e$78) {
      setTimeout(function() {
        throw e$78;
      });
    }
  }
  function logCaughtError(root2, boundary, errorInfo) {
    try {
      var onCaughtError = root2.onCaughtError;
      onCaughtError(errorInfo.value, {
        componentStack: errorInfo.stack,
        errorBoundary: 1 === boundary.tag ? boundary.stateNode : null
      });
    } catch (e$79) {
      setTimeout(function() {
        throw e$79;
      });
    }
  }
  function createRootErrorUpdate(root2, errorInfo, lane) {
    lane = createUpdate(lane);
    lane.tag = 3;
    lane.payload = { element: null };
    lane.callback = function() {
      logUncaughtError(root2, errorInfo);
    };
    return lane;
  }
  function createClassErrorUpdate(lane) {
    lane = createUpdate(lane);
    lane.tag = 3;
    return lane;
  }
  function initializeClassErrorUpdate(update, root2, fiber, errorInfo) {
    var getDerivedStateFromError = fiber.type.getDerivedStateFromError;
    if ("function" === typeof getDerivedStateFromError) {
      var error = errorInfo.value;
      update.payload = function() {
        return getDerivedStateFromError(error);
      };
      update.callback = function() {
        logCaughtError(root2, fiber, errorInfo);
      };
    }
    var inst = fiber.stateNode;
    null !== inst && "function" === typeof inst.componentDidCatch && (update.callback = function() {
      logCaughtError(root2, fiber, errorInfo);
      "function" !== typeof getDerivedStateFromError && (null === legacyErrorBoundariesThatAlreadyFailed ? legacyErrorBoundariesThatAlreadyFailed = /* @__PURE__ */ new Set([this]) : legacyErrorBoundariesThatAlreadyFailed.add(this));
      var stack = errorInfo.stack;
      this.componentDidCatch(errorInfo.value, {
        componentStack: null !== stack ? stack : ""
      });
    });
  }
  function throwException(root2, returnFiber, sourceFiber, value, rootRenderLanes) {
    sourceFiber.flags |= 32768;
    if (null !== value && "object" === typeof value && "function" === typeof value.then) {
      returnFiber = sourceFiber.alternate;
      null !== returnFiber && propagateParentContextChanges(
        returnFiber,
        sourceFiber,
        rootRenderLanes,
        true
      );
      sourceFiber = suspenseHandlerStackCursor.current;
      if (null !== sourceFiber) {
        switch (sourceFiber.tag) {
          case 31:
          case 13:
          case 19:
            return null === shellBoundary ? renderDidSuspendDelayIfPossible() : null === sourceFiber.alternate && 0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 3), sourceFiber.flags &= -257, sourceFiber.flags |= 65536, sourceFiber.lanes = rootRenderLanes, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? sourceFiber.updateQueue = /* @__PURE__ */ new Set([value]) : returnFiber.add(value), attachPingListener(root2, value, rootRenderLanes)), false;
          case 22:
            return sourceFiber.flags |= 65536, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? (returnFiber = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([value])
            }, sourceFiber.updateQueue = returnFiber) : (sourceFiber = returnFiber.retryQueue, null === sourceFiber ? returnFiber.retryQueue = /* @__PURE__ */ new Set([value]) : sourceFiber.add(value)), attachPingListener(root2, value, rootRenderLanes)), false;
        }
        throw Error(formatProdErrorMessage(435, sourceFiber.tag));
      }
      attachPingListener(root2, value, rootRenderLanes);
      renderDidSuspendDelayIfPossible();
      return false;
    }
    if (isHydrating)
      return returnFiber = suspenseHandlerStackCursor.current, null !== returnFiber ? (0 === (returnFiber.flags & 65536) && (returnFiber.flags |= 256), returnFiber.flags |= 65536, returnFiber.lanes = rootRenderLanes, value !== HydrationMismatchException && (root2 = Error(formatProdErrorMessage(422), { cause: value }), queueHydrationError(createCapturedValueAtFiber(root2, sourceFiber)))) : (value !== HydrationMismatchException && (returnFiber = Error(formatProdErrorMessage(423), {
        cause: value
      }), queueHydrationError(
        createCapturedValueAtFiber(returnFiber, sourceFiber)
      )), root2 = root2.current.alternate, root2.flags |= 65536, rootRenderLanes &= -rootRenderLanes, root2.lanes |= rootRenderLanes, value = createCapturedValueAtFiber(value, sourceFiber), rootRenderLanes = createRootErrorUpdate(
        root2.stateNode,
        value,
        rootRenderLanes
      ), enqueueCapturedUpdate(root2, rootRenderLanes), 4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2)), false;
    var wrapperError = Error(formatProdErrorMessage(520), { cause: value });
    wrapperError = createCapturedValueAtFiber(wrapperError, sourceFiber);
    null === workInProgressRootConcurrentErrors ? workInProgressRootConcurrentErrors = [wrapperError] : workInProgressRootConcurrentErrors.push(wrapperError);
    4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2);
    if (null === returnFiber) return true;
    value = createCapturedValueAtFiber(value, sourceFiber);
    sourceFiber = returnFiber;
    do {
      switch (sourceFiber.tag) {
        case 3:
          return sourceFiber.flags |= 65536, root2 = rootRenderLanes & -rootRenderLanes, sourceFiber.lanes |= root2, root2 = createRootErrorUpdate(sourceFiber.stateNode, value, root2), enqueueCapturedUpdate(sourceFiber, root2), false;
        case 1:
          returnFiber = sourceFiber.type;
          wrapperError = sourceFiber.stateNode;
          if (0 === (sourceFiber.flags & 128) && ("function" === typeof returnFiber.getDerivedStateFromError || null !== wrapperError && "function" === typeof wrapperError.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(wrapperError))))
            return sourceFiber.flags |= 65536, rootRenderLanes &= -rootRenderLanes, sourceFiber.lanes |= rootRenderLanes, rootRenderLanes = createClassErrorUpdate(rootRenderLanes), initializeClassErrorUpdate(
              rootRenderLanes,
              root2,
              sourceFiber,
              value
            ), enqueueCapturedUpdate(sourceFiber, rootRenderLanes), false;
          break;
        case 22:
          if (null !== sourceFiber.memoizedState)
            return sourceFiber.flags |= 65536, false;
      }
      sourceFiber = sourceFiber.return;
    } while (null !== sourceFiber);
    return false;
  }
  var SelectiveHydrationException = Error(formatProdErrorMessage(461)), didReceiveUpdate = false;
  function reconcileChildren(current, workInProgress2, nextChildren, renderLanes2) {
    workInProgress2.child = null === current ? mountChildFibers(workInProgress2, null, nextChildren, renderLanes2) : reconcileChildFibers(
      workInProgress2,
      current.child,
      nextChildren,
      renderLanes2
    );
  }
  function updateForwardRef(current, workInProgress2, Component, nextProps, renderLanes2) {
    Component = Component.render;
    var ref = workInProgress2.ref;
    if ("ref" in nextProps) {
      var propsWithoutRef = {};
      for (var key in nextProps)
        "ref" !== key && (propsWithoutRef[key] = nextProps[key]);
    } else propsWithoutRef = nextProps;
    prepareToReadContext(workInProgress2);
    nextProps = renderWithHooks(
      current,
      workInProgress2,
      Component,
      propsWithoutRef,
      ref,
      renderLanes2
    );
    key = checkDidRenderIdHook();
    if (null !== current && !didReceiveUpdate)
      return bailoutHooks(current, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
    isHydrating && key && pushMaterializedTreeId(workInProgress2);
    workInProgress2.flags |= 1;
    reconcileChildren(current, workInProgress2, nextProps, renderLanes2);
    return workInProgress2.child;
  }
  function updateMemoComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
    if (null === current) {
      var type = Component.type;
      if ("function" === typeof type && !shouldConstruct(type) && void 0 === type.defaultProps && null === Component.compare)
        return workInProgress2.tag = 15, workInProgress2.type = type, updateSimpleMemoComponent(
          current,
          workInProgress2,
          type,
          nextProps,
          renderLanes2
        );
      current = createFiberFromTypeAndProps(
        Component.type,
        null,
        nextProps,
        workInProgress2,
        workInProgress2.mode,
        renderLanes2
      );
      current.ref = workInProgress2.ref;
      current.return = workInProgress2;
      return workInProgress2.child = current;
    }
    type = current.child;
    if (!checkScheduledUpdateOrContext(current, renderLanes2)) {
      var prevProps = type.memoizedProps;
      Component = Component.compare;
      Component = null !== Component ? Component : shallowEqual;
      if (Component(prevProps, nextProps) && current.ref === workInProgress2.ref)
        return bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
    }
    workInProgress2.flags |= 1;
    current = createWorkInProgress(type, nextProps);
    current.ref = workInProgress2.ref;
    current.return = workInProgress2;
    return workInProgress2.child = current;
  }
  function updateSimpleMemoComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
    if (null !== current) {
      var prevProps = current.memoizedProps;
      if (shallowEqual(prevProps, nextProps) && current.ref === workInProgress2.ref)
        if (didReceiveUpdate = false, workInProgress2.pendingProps = nextProps = prevProps, checkScheduledUpdateOrContext(current, renderLanes2))
          0 !== (current.flags & 131072) && (didReceiveUpdate = true);
        else
          return workInProgress2.lanes = current.lanes, bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
    }
    return updateFunctionComponent(
      current,
      workInProgress2,
      Component,
      nextProps,
      renderLanes2
    );
  }
  function updateOffscreenComponent(current, workInProgress2, renderLanes2, nextProps) {
    var nextChildren = nextProps.children, prevState = null !== current ? current.memoizedState : null;
    null === current && null === workInProgress2.stateNode && (workInProgress2.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    });
    if ("hidden" === nextProps.mode) {
      if (0 !== (workInProgress2.flags & 128)) {
        prevState = null !== prevState ? prevState.baseLanes | renderLanes2 : renderLanes2;
        if (null !== current) {
          nextProps = workInProgress2.child = current.child;
          for (nextChildren = 0; null !== nextProps; )
            nextChildren = nextChildren | nextProps.lanes | nextProps.childLanes, nextProps = nextProps.sibling;
          nextProps = nextChildren & ~prevState;
        } else nextProps = 0, workInProgress2.child = null;
        return deferHiddenOffscreenComponent(
          current,
          workInProgress2,
          prevState,
          renderLanes2,
          nextProps
        );
      }
      if (0 !== (renderLanes2 & 536870912))
        workInProgress2.memoizedState = { baseLanes: 0, cachePool: null }, null !== current && pushTransition(
          workInProgress2,
          null !== prevState ? prevState.cachePool : null
        ), null !== prevState ? pushHiddenContext(workInProgress2, prevState) : reuseHiddenContextOnStack(), pushOffscreenSuspenseHandler(workInProgress2);
      else
        return nextProps = workInProgress2.lanes = 536870912, deferHiddenOffscreenComponent(
          current,
          workInProgress2,
          null !== prevState ? prevState.baseLanes | renderLanes2 : renderLanes2,
          renderLanes2,
          nextProps
        );
    } else
      null !== prevState ? (pushTransition(workInProgress2, prevState.cachePool), pushHiddenContext(workInProgress2, prevState), reuseSuspenseHandlerOnStack(), workInProgress2.memoizedState = null) : (null !== current && pushTransition(workInProgress2, null), reuseHiddenContextOnStack(), reuseSuspenseHandlerOnStack());
    reconcileChildren(current, workInProgress2, nextChildren, renderLanes2);
    return workInProgress2.child;
  }
  function bailoutOffscreenComponent(current, workInProgress2) {
    null !== current && 22 === current.tag || null !== workInProgress2.stateNode || (workInProgress2.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    });
    return workInProgress2.sibling;
  }
  function deferHiddenOffscreenComponent(current, workInProgress2, nextBaseLanes, renderLanes2, remainingChildLanes) {
    var JSCompiler_inline_result = peekCacheFromPool();
    JSCompiler_inline_result = null === JSCompiler_inline_result ? null : { parent: CacheContext._currentValue, pool: JSCompiler_inline_result };
    workInProgress2.memoizedState = {
      baseLanes: nextBaseLanes,
      cachePool: JSCompiler_inline_result
    };
    null !== current && pushTransition(workInProgress2, null);
    reuseHiddenContextOnStack();
    pushOffscreenSuspenseHandler(workInProgress2);
    null !== current && propagateParentContextChanges(current, workInProgress2, renderLanes2, true);
    workInProgress2.childLanes = remainingChildLanes;
    return null;
  }
  function mountActivityChildren(workInProgress2, nextProps) {
    nextProps = mountWorkInProgressOffscreenFiber(
      { mode: nextProps.mode, children: nextProps.children },
      workInProgress2.mode
    );
    nextProps.ref = workInProgress2.ref;
    workInProgress2.child = nextProps;
    nextProps.return = workInProgress2;
    return nextProps;
  }
  function retryActivityComponentWithoutHydrating(current, workInProgress2, renderLanes2) {
    reconcileChildFibers(workInProgress2, current.child, null, renderLanes2);
    current = mountActivityChildren(workInProgress2, workInProgress2.pendingProps);
    current.flags |= 2;
    popSuspenseHandler(workInProgress2);
    workInProgress2.memoizedState = null;
    return current;
  }
  function updateActivityComponent(current, workInProgress2, renderLanes2) {
    var nextProps = workInProgress2.pendingProps, didSuspend = 0 !== (workInProgress2.flags & 128);
    workInProgress2.flags &= -129;
    if (null === current) {
      if (isHydrating) {
        if ("hidden" === nextProps.mode)
          return current = mountActivityChildren(workInProgress2, nextProps), workInProgress2.lanes = 536870912, current.memoizedState = { baseLanes: 0, cachePool: null }, bailoutOffscreenComponent(null, current);
        pushDehydratedActivitySuspenseHandler(workInProgress2);
        (current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(
          current,
          rootOrSingletonContext
        ), current = null !== current && "&" === current.data ? current : null, null !== current && (workInProgress2.memoizedState = {
          dehydrated: current,
          treeContext: null !== treeContextProvider ? { id: treeContextId, overflow: treeContextOverflow } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, renderLanes2 = createFiberFromDehydratedFragment(current), renderLanes2.return = workInProgress2, workInProgress2.child = renderLanes2, hydrationParentFiber = workInProgress2, nextHydratableInstance = null)) : current = null;
        if (null === current) throw throwOnHydrationMismatch(workInProgress2);
        workInProgress2.lanes = 536870912;
        return null;
      }
      return mountActivityChildren(workInProgress2, nextProps);
    }
    var prevState = current.memoizedState;
    if (null !== prevState) {
      var dehydrated = prevState.dehydrated;
      pushDehydratedActivitySuspenseHandler(workInProgress2);
      if (didSuspend)
        if (workInProgress2.flags & 256)
          workInProgress2.flags &= -257, workInProgress2 = retryActivityComponentWithoutHydrating(
            current,
            workInProgress2,
            renderLanes2
          );
        else if (null !== workInProgress2.memoizedState)
          workInProgress2.child = current.child, workInProgress2.flags |= 128, workInProgress2 = null;
        else throw Error(formatProdErrorMessage(558));
      else if (didReceiveUpdate || propagateParentContextChanges(current, workInProgress2, renderLanes2, false), didSuspend = 0 !== (renderLanes2 & current.childLanes), didReceiveUpdate || didSuspend) {
        if (null === currentTreeHiddenStackCursor.current) {
          nextProps = workInProgressRoot;
          if (null !== nextProps && (dehydrated = getBumpedLaneForHydration(nextProps, renderLanes2), 0 !== dehydrated && dehydrated !== prevState.retryLane))
            throw prevState.retryLane = dehydrated, enqueueConcurrentRenderForLane(current, dehydrated), scheduleUpdateOnFiber(nextProps, current, dehydrated), SelectiveHydrationException;
          renderDidSuspendDelayIfPossible();
        }
        workInProgress2 = retryActivityComponentWithoutHydrating(
          current,
          workInProgress2,
          renderLanes2
        );
      } else
        current = prevState.treeContext, nextHydratableInstance = getNextHydratable(dehydrated.nextSibling), hydrationParentFiber = workInProgress2, isHydrating = true, hydrationErrors = null, rootOrSingletonContext = false, null !== current && restoreSuspendedTreeContext(workInProgress2, current), workInProgress2 = mountActivityChildren(workInProgress2, nextProps), workInProgress2.flags |= 134221824;
      return workInProgress2;
    }
    current = createWorkInProgress(current.child, {
      mode: nextProps.mode,
      children: nextProps.children
    });
    current.ref = workInProgress2.ref;
    workInProgress2.child = current;
    current.return = workInProgress2;
    return current;
  }
  function markRef(current, workInProgress2) {
    var ref = workInProgress2.ref;
    if (null === ref)
      null !== current && null !== current.ref && (workInProgress2.flags |= 4194816);
    else {
      if ("function" !== typeof ref && "object" !== typeof ref)
        throw Error(formatProdErrorMessage(284));
      if (null === current || current.ref !== ref)
        workInProgress2.flags |= 4194816;
    }
  }
  function updateFunctionComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
    prepareToReadContext(workInProgress2);
    Component = renderWithHooks(
      current,
      workInProgress2,
      Component,
      nextProps,
      void 0,
      renderLanes2
    );
    nextProps = checkDidRenderIdHook();
    if (null !== current && !didReceiveUpdate)
      return bailoutHooks(current, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
    isHydrating && nextProps && pushMaterializedTreeId(workInProgress2);
    workInProgress2.flags |= 1;
    reconcileChildren(current, workInProgress2, Component, renderLanes2);
    return workInProgress2.child;
  }
  function replayFunctionComponent(current, workInProgress2, nextProps, Component, secondArg, renderLanes2) {
    prepareToReadContext(workInProgress2);
    workInProgress2.updateQueue = null;
    nextProps = renderWithHooksAgain(
      workInProgress2,
      Component,
      nextProps,
      secondArg
    );
    finishRenderingHooks(current);
    Component = checkDidRenderIdHook();
    if (null !== current && !didReceiveUpdate)
      return bailoutHooks(current, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
    isHydrating && Component && pushMaterializedTreeId(workInProgress2);
    workInProgress2.flags |= 1;
    reconcileChildren(current, workInProgress2, nextProps, renderLanes2);
    return workInProgress2.child;
  }
  function updateClassComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
    prepareToReadContext(workInProgress2);
    if (null === workInProgress2.stateNode) {
      var context = emptyContextObject, contextType = Component.contextType;
      "object" === typeof contextType && null !== contextType && (context = readContext(contextType));
      context = new Component(nextProps, context);
      workInProgress2.memoizedState = null !== context.state && void 0 !== context.state ? context.state : null;
      context.updater = classComponentUpdater;
      workInProgress2.stateNode = context;
      context._reactInternals = workInProgress2;
      context = workInProgress2.stateNode;
      context.props = nextProps;
      context.state = workInProgress2.memoizedState;
      context.refs = {};
      initializeUpdateQueue(workInProgress2);
      contextType = Component.contextType;
      context.context = "object" === typeof contextType && null !== contextType ? readContext(contextType) : emptyContextObject;
      context.state = workInProgress2.memoizedState;
      contextType = Component.getDerivedStateFromProps;
      "function" === typeof contextType && (applyDerivedStateFromProps(
        workInProgress2,
        Component,
        contextType,
        nextProps
      ), context.state = workInProgress2.memoizedState);
      "function" === typeof Component.getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || (contextType = context.state, "function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount(), contextType !== context.state && classComponentUpdater.enqueueReplaceState(context, context.state, null), processUpdateQueue(workInProgress2, nextProps, context, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction(), context.state = workInProgress2.memoizedState);
      "function" === typeof context.componentDidMount && (workInProgress2.flags |= 4194308);
      nextProps = true;
    } else if (null === current) {
      context = workInProgress2.stateNode;
      var unresolvedOldProps = workInProgress2.memoizedProps, oldProps = resolveClassComponentProps(Component, unresolvedOldProps);
      context.props = oldProps;
      var oldContext = context.context, contextType$jscomp$0 = Component.contextType;
      contextType = emptyContextObject;
      "object" === typeof contextType$jscomp$0 && null !== contextType$jscomp$0 && (contextType = readContext(contextType$jscomp$0));
      var getDerivedStateFromProps = Component.getDerivedStateFromProps;
      contextType$jscomp$0 = "function" === typeof getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate;
      unresolvedOldProps = workInProgress2.pendingProps !== unresolvedOldProps;
      contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (unresolvedOldProps || oldContext !== contextType) && callComponentWillReceiveProps(
        workInProgress2,
        context,
        nextProps,
        contextType
      );
      hasForceUpdate = false;
      var oldState = workInProgress2.memoizedState;
      context.state = oldState;
      processUpdateQueue(workInProgress2, nextProps, context, renderLanes2);
      suspendIfUpdateReadFromEntangledAsyncAction();
      oldContext = workInProgress2.memoizedState;
      unresolvedOldProps || oldState !== oldContext || hasForceUpdate ? ("function" === typeof getDerivedStateFromProps && (applyDerivedStateFromProps(
        workInProgress2,
        Component,
        getDerivedStateFromProps,
        nextProps
      ), oldContext = workInProgress2.memoizedState), (oldProps = hasForceUpdate || checkShouldComponentUpdate(
        workInProgress2,
        Component,
        oldProps,
        nextProps,
        oldState,
        oldContext,
        contextType
      )) ? (contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || ("function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount()), "function" === typeof context.componentDidMount && (workInProgress2.flags |= 4194308)) : ("function" === typeof context.componentDidMount && (workInProgress2.flags |= 4194308), workInProgress2.memoizedProps = nextProps, workInProgress2.memoizedState = oldContext), context.props = nextProps, context.state = oldContext, context.context = contextType, nextProps = oldProps) : ("function" === typeof context.componentDidMount && (workInProgress2.flags |= 4194308), nextProps = false);
    } else {
      context = workInProgress2.stateNode;
      cloneUpdateQueue(current, workInProgress2);
      contextType = workInProgress2.memoizedProps;
      contextType$jscomp$0 = resolveClassComponentProps(Component, contextType);
      context.props = contextType$jscomp$0;
      getDerivedStateFromProps = workInProgress2.pendingProps;
      oldState = context.context;
      oldContext = Component.contextType;
      oldProps = emptyContextObject;
      "object" === typeof oldContext && null !== oldContext && (oldProps = readContext(oldContext));
      unresolvedOldProps = Component.getDerivedStateFromProps;
      (oldContext = "function" === typeof unresolvedOldProps || "function" === typeof context.getSnapshotBeforeUpdate) || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (contextType !== getDerivedStateFromProps || oldState !== oldProps) && callComponentWillReceiveProps(
        workInProgress2,
        context,
        nextProps,
        oldProps
      );
      hasForceUpdate = false;
      oldState = workInProgress2.memoizedState;
      context.state = oldState;
      processUpdateQueue(workInProgress2, nextProps, context, renderLanes2);
      suspendIfUpdateReadFromEntangledAsyncAction();
      var newState = workInProgress2.memoizedState;
      contextType !== getDerivedStateFromProps || oldState !== newState || hasForceUpdate || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies) ? ("function" === typeof unresolvedOldProps && (applyDerivedStateFromProps(
        workInProgress2,
        Component,
        unresolvedOldProps,
        nextProps
      ), newState = workInProgress2.memoizedState), (contextType$jscomp$0 = hasForceUpdate || checkShouldComponentUpdate(
        workInProgress2,
        Component,
        contextType$jscomp$0,
        nextProps,
        oldState,
        newState,
        oldProps
      ) || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies)) ? (oldContext || "function" !== typeof context.UNSAFE_componentWillUpdate && "function" !== typeof context.componentWillUpdate || ("function" === typeof context.componentWillUpdate && context.componentWillUpdate(nextProps, newState, oldProps), "function" === typeof context.UNSAFE_componentWillUpdate && context.UNSAFE_componentWillUpdate(
        nextProps,
        newState,
        oldProps
      )), "function" === typeof context.componentDidUpdate && (workInProgress2.flags |= 4), "function" === typeof context.getSnapshotBeforeUpdate && (workInProgress2.flags |= 1024)) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 1024), workInProgress2.memoizedProps = nextProps, workInProgress2.memoizedState = newState), context.props = nextProps, context.state = newState, context.context = oldProps, nextProps = contextType$jscomp$0) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 1024), nextProps = false);
    }
    context = nextProps;
    markRef(current, workInProgress2);
    nextProps = 0 !== (workInProgress2.flags & 128);
    context || nextProps ? (context = workInProgress2.stateNode, Component = nextProps && "function" !== typeof Component.getDerivedStateFromError ? null : context.render(), workInProgress2.flags |= 1, null !== current && nextProps ? (workInProgress2.child = reconcileChildFibers(
      workInProgress2,
      current.child,
      null,
      renderLanes2
    ), workInProgress2.child = reconcileChildFibers(
      workInProgress2,
      null,
      Component,
      renderLanes2
    )) : reconcileChildren(current, workInProgress2, Component, renderLanes2), workInProgress2.memoizedState = context.state, current = workInProgress2.child) : current = bailoutOnAlreadyFinishedWork(
      current,
      workInProgress2,
      renderLanes2
    );
    return current;
  }
  function mountHostRootWithoutHydrating(current, workInProgress2, nextChildren, renderLanes2) {
    resetHydrationState();
    workInProgress2.flags |= 256;
    reconcileChildren(current, workInProgress2, nextChildren, renderLanes2);
    return workInProgress2.child;
  }
  var SUSPENDED_MARKER = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function mountSuspenseOffscreenState(renderLanes2) {
    return { baseLanes: renderLanes2, cachePool: getSuspendedCache() };
  }
  function getRemainingWorkInPrimaryTree(current, primaryTreeDidDefer, renderLanes2) {
    current = null !== current ? current.childLanes & ~renderLanes2 : 0;
    primaryTreeDidDefer && (current |= workInProgressDeferredLane);
    return current;
  }
  function updateSuspenseComponent(current, workInProgress2, renderLanes2) {
    var nextProps = workInProgress2.pendingProps, showFallback = false, didSuspend = 0 !== (workInProgress2.flags & 128), JSCompiler_temp;
    (JSCompiler_temp = didSuspend) || (JSCompiler_temp = null !== current && null === current.memoizedState ? false : 0 !== (suspenseStackCursor.current & 2));
    JSCompiler_temp && (showFallback = true, workInProgress2.flags &= -129);
    JSCompiler_temp = 0 !== (workInProgress2.flags & 32);
    workInProgress2.flags &= -33;
    if (null === current) {
      if (isHydrating) {
        showFallback ? pushPrimaryTreeSuspenseHandler(workInProgress2) : reuseSuspenseHandlerOnStack();
        (current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(
          current,
          rootOrSingletonContext
        ), current = null !== current && "&" !== current.data ? current : null, null !== current && (workInProgress2.memoizedState = {
          dehydrated: current,
          treeContext: null !== treeContextProvider ? { id: treeContextId, overflow: treeContextOverflow } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, renderLanes2 = createFiberFromDehydratedFragment(current), renderLanes2.return = workInProgress2, workInProgress2.child = renderLanes2, hydrationParentFiber = workInProgress2, nextHydratableInstance = null)) : current = null;
        if (null === current) throw throwOnHydrationMismatch(workInProgress2);
        isSuspenseInstanceFallback(current) ? workInProgress2.lanes = 32 : workInProgress2.lanes = 536870912;
        return null;
      }
      didSuspend = nextProps.children;
      nextProps = nextProps.fallback;
      if (showFallback)
        return reuseSuspenseHandlerOnStack(), showFallback = workInProgress2.mode, didSuspend = mountWorkInProgressOffscreenFiber(
          { mode: "hidden", children: didSuspend },
          showFallback
        ), nextProps = createFiberFromFragment(
          nextProps,
          showFallback,
          renderLanes2,
          null
        ), didSuspend.return = workInProgress2, nextProps.return = workInProgress2, didSuspend.sibling = nextProps, workInProgress2.child = didSuspend, nextProps = workInProgress2.child, nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes2), nextProps.childLanes = getRemainingWorkInPrimaryTree(
          current,
          JSCompiler_temp,
          renderLanes2
        ), workInProgress2.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(null, nextProps);
      pushPrimaryTreeSuspenseHandler(workInProgress2);
      return mountSuspensePrimaryChildren(workInProgress2, didSuspend);
    }
    var prevState = current.memoizedState;
    if (null !== prevState) {
      var dehydrated$96 = prevState.dehydrated;
      if (null !== dehydrated$96)
        return updateDehydratedSuspenseComponent(
          current,
          workInProgress2,
          didSuspend,
          JSCompiler_temp,
          nextProps,
          dehydrated$96,
          prevState,
          renderLanes2
        );
    }
    if (showFallback)
      return reuseSuspenseHandlerOnStack(), showFallback = nextProps.fallback, didSuspend = workInProgress2.mode, prevState = current.child, dehydrated$96 = prevState.sibling, nextProps = createWorkInProgress(prevState, {
        mode: "hidden",
        children: nextProps.children
      }), nextProps.subtreeFlags = prevState.subtreeFlags & 1206910976, null !== dehydrated$96 ? showFallback = createWorkInProgress(dehydrated$96, showFallback) : (showFallback = createFiberFromFragment(
        showFallback,
        didSuspend,
        renderLanes2,
        null
      ), showFallback.flags |= 2), showFallback.return = workInProgress2, nextProps.return = workInProgress2, nextProps.sibling = showFallback, workInProgress2.child = nextProps, bailoutOffscreenComponent(null, nextProps), nextProps = workInProgress2.child, showFallback = current.child.memoizedState, null === showFallback ? showFallback = mountSuspenseOffscreenState(renderLanes2) : (didSuspend = showFallback.cachePool, null !== didSuspend ? (prevState = CacheContext._currentValue, didSuspend = didSuspend.parent !== prevState ? { parent: prevState, pool: prevState } : didSuspend) : didSuspend = getSuspendedCache(), showFallback = {
        baseLanes: showFallback.baseLanes | renderLanes2,
        cachePool: didSuspend
      }), nextProps.memoizedState = showFallback, nextProps.childLanes = getRemainingWorkInPrimaryTree(
        current,
        JSCompiler_temp,
        renderLanes2
      ), workInProgress2.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(current.child, nextProps);
    pushPrimaryTreeSuspenseHandler(workInProgress2);
    renderLanes2 = current.child;
    current = renderLanes2.sibling;
    renderLanes2 = createWorkInProgress(renderLanes2, {
      mode: "visible",
      children: nextProps.children
    });
    renderLanes2.return = workInProgress2;
    renderLanes2.sibling = null;
    null !== current && (JSCompiler_temp = workInProgress2.deletions, null === JSCompiler_temp ? (workInProgress2.deletions = [current], workInProgress2.flags |= 16) : JSCompiler_temp.push(current));
    workInProgress2.child = renderLanes2;
    workInProgress2.memoizedState = null;
    return renderLanes2;
  }
  function mountSuspensePrimaryChildren(workInProgress2, primaryChildren) {
    primaryChildren = mountWorkInProgressOffscreenFiber(
      { mode: "visible", children: primaryChildren },
      workInProgress2.mode
    );
    primaryChildren.return = workInProgress2;
    return workInProgress2.child = primaryChildren;
  }
  function mountWorkInProgressOffscreenFiber(offscreenProps, mode) {
    offscreenProps = createFiberImplClass(22, offscreenProps, null, mode);
    offscreenProps.lanes = 0;
    return offscreenProps;
  }
  function retrySuspenseComponentWithoutHydrating(current, workInProgress2, renderLanes2) {
    reconcileChildFibers(workInProgress2, current.child, null, renderLanes2);
    current = mountSuspensePrimaryChildren(
      workInProgress2,
      workInProgress2.pendingProps.children
    );
    current.flags |= 2;
    workInProgress2.memoizedState = null;
    return current;
  }
  function updateDehydratedSuspenseComponent(current, workInProgress2, didSuspend, didPrimaryChildrenDefer, nextProps, suspenseInstance, suspenseState, renderLanes2) {
    if (didSuspend) {
      if (workInProgress2.flags & 256)
        return pushPrimaryTreeSuspenseHandler(workInProgress2), workInProgress2.flags &= -257, retrySuspenseComponentWithoutHydrating(
          current,
          workInProgress2,
          renderLanes2
        );
      if (null !== workInProgress2.memoizedState)
        return reuseSuspenseHandlerOnStack(), workInProgress2.child = current.child, workInProgress2.flags |= 128, null;
      reuseSuspenseHandlerOnStack();
      suspenseInstance = nextProps.fallback;
      suspenseState = workInProgress2.mode;
      nextProps = mountWorkInProgressOffscreenFiber(
        { mode: "visible", children: nextProps.children },
        suspenseState
      );
      suspenseInstance = createFiberFromFragment(
        suspenseInstance,
        suspenseState,
        renderLanes2,
        null
      );
      suspenseInstance.flags |= 2;
      nextProps.return = workInProgress2;
      suspenseInstance.return = workInProgress2;
      nextProps.sibling = suspenseInstance;
      workInProgress2.child = nextProps;
      reconcileChildFibers(workInProgress2, current.child, null, renderLanes2);
      nextProps = workInProgress2.child;
      nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes2);
      nextProps.childLanes = getRemainingWorkInPrimaryTree(
        current,
        didPrimaryChildrenDefer,
        renderLanes2
      );
      workInProgress2.memoizedState = SUSPENDED_MARKER;
      return bailoutOffscreenComponent(null, nextProps);
    }
    pushPrimaryTreeSuspenseHandler(workInProgress2);
    if (isSuspenseInstanceFallback(suspenseInstance)) {
      didPrimaryChildrenDefer = suspenseInstance.nextSibling && suspenseInstance.nextSibling.dataset;
      if (didPrimaryChildrenDefer) var digest = didPrimaryChildrenDefer.dgst;
      didPrimaryChildrenDefer = digest;
      "" !== didPrimaryChildrenDefer && (nextProps = Error(formatProdErrorMessage(419)), nextProps.stack = "", nextProps.digest = didPrimaryChildrenDefer, queueHydrationError({ value: nextProps, source: null, stack: null }));
      return retrySuspenseComponentWithoutHydrating(
        current,
        workInProgress2,
        renderLanes2
      );
    }
    didReceiveUpdate || propagateParentContextChanges(current, workInProgress2, renderLanes2, false);
    didPrimaryChildrenDefer = 0 !== (renderLanes2 & current.childLanes);
    if (didReceiveUpdate || didPrimaryChildrenDefer) {
      if (null !== currentTreeHiddenStackCursor.current)
        return retrySuspenseComponentWithoutHydrating(
          current,
          workInProgress2,
          renderLanes2
        );
      didPrimaryChildrenDefer = workInProgressRoot;
      if (null !== didPrimaryChildrenDefer && (nextProps = getBumpedLaneForHydration(
        didPrimaryChildrenDefer,
        renderLanes2
      ), 0 !== nextProps && nextProps !== suspenseState.retryLane))
        throw suspenseState.retryLane = nextProps, enqueueConcurrentRenderForLane(current, nextProps), scheduleUpdateOnFiber(didPrimaryChildrenDefer, current, nextProps), SelectiveHydrationException;
      isSuspenseInstancePending(suspenseInstance) || renderDidSuspendDelayIfPossible();
      return retrySuspenseComponentWithoutHydrating(
        current,
        workInProgress2,
        renderLanes2
      );
    }
    if (isSuspenseInstancePending(suspenseInstance))
      return workInProgress2.flags |= 192, workInProgress2.child = current.child, null;
    current = suspenseState.treeContext;
    nextHydratableInstance = getNextHydratable(suspenseInstance.nextSibling);
    hydrationParentFiber = workInProgress2;
    isHydrating = true;
    hydrationErrors = null;
    rootOrSingletonContext = false;
    null !== current && restoreSuspendedTreeContext(workInProgress2, current);
    workInProgress2 = mountSuspensePrimaryChildren(
      workInProgress2,
      nextProps.children
    );
    workInProgress2.flags |= 134221824;
    return workInProgress2;
  }
  function scheduleSuspenseWorkOnFiber(fiber, renderLanes2, propagationRoot) {
    fiber.lanes |= renderLanes2;
    var alternate = fiber.alternate;
    null !== alternate && (alternate.lanes |= renderLanes2);
    scheduleContextWorkOnParentPath(fiber.return, renderLanes2, propagationRoot);
  }
  function findLastContentRow(firstChild) {
    for (var lastContentRow = null; null !== firstChild; ) {
      var currentRow = firstChild.alternate;
      null !== currentRow && null === findFirstSuspended(currentRow) && (lastContentRow = firstChild);
      firstChild = firstChild.sibling;
    }
    return lastContentRow;
  }
  function initSuspenseListRenderState(workInProgress2, isBackwards, tail, lastContentRow, tailMode, treeForkCount2) {
    var renderState = workInProgress2.memoizedState;
    null === renderState ? workInProgress2.memoizedState = {
      isBackwards,
      rendering: null,
      renderingStartTime: 0,
      last: lastContentRow,
      tail,
      tailMode,
      treeForkCount: treeForkCount2
    } : (renderState.isBackwards = isBackwards, renderState.rendering = null, renderState.renderingStartTime = 0, renderState.last = lastContentRow, renderState.tail = tail, renderState.tailMode = tailMode, renderState.treeForkCount = treeForkCount2);
  }
  function reverseChildren(fiber) {
    var row = fiber.child;
    for (fiber.child = null; null !== row; ) {
      var nextRow = row.sibling;
      row.sibling = fiber.child;
      fiber.child = row;
      row = nextRow;
    }
  }
  function updateSuspenseListComponent(current, workInProgress2, renderLanes2) {
    var nextProps = workInProgress2.pendingProps, revealOrder = nextProps.revealOrder, tailMode = nextProps.tail;
    nextProps = nextProps.children;
    var suspenseContext = suspenseStackCursor.current;
    if (workInProgress2.flags & 128)
      return pushSuspenseListContext(workInProgress2, suspenseContext), null;
    var shouldForceFallback = 0 !== (suspenseContext & 2);
    shouldForceFallback ? (suspenseContext = suspenseContext & 1 | 2, workInProgress2.flags |= 128) : suspenseContext &= 1;
    pushSuspenseListContext(workInProgress2, suspenseContext);
    "backwards" === revealOrder && null !== current ? (reverseChildren(current), reconcileChildren(current, workInProgress2, nextProps, renderLanes2), reverseChildren(current)) : reconcileChildren(current, workInProgress2, nextProps, renderLanes2);
    nextProps = isHydrating ? treeForkCount : 0;
    if (!shouldForceFallback && null !== current && 0 !== (current.flags & 128))
      a: for (current = workInProgress2.child; null !== current; ) {
        if (13 === current.tag)
          null !== current.memoizedState && scheduleSuspenseWorkOnFiber(current, renderLanes2, workInProgress2);
        else if (19 === current.tag)
          scheduleSuspenseWorkOnFiber(current, renderLanes2, workInProgress2);
        else if (null !== current.child) {
          current.child.return = current;
          current = current.child;
          continue;
        }
        if (current === workInProgress2) break a;
        for (; null === current.sibling; ) {
          if (null === current.return || current.return === workInProgress2)
            break a;
          current = current.return;
        }
        current.sibling.return = current.return;
        current = current.sibling;
      }
    switch (revealOrder) {
      case "backwards":
        renderLanes2 = findLastContentRow(workInProgress2.child);
        null === renderLanes2 ? (revealOrder = workInProgress2.child, workInProgress2.child = null) : (revealOrder = renderLanes2.sibling, renderLanes2.sibling = null, reverseChildren(workInProgress2));
        initSuspenseListRenderState(
          workInProgress2,
          true,
          revealOrder,
          null,
          tailMode,
          nextProps
        );
        break;
      case "unstable_legacy-backwards":
        renderLanes2 = null;
        revealOrder = workInProgress2.child;
        for (workInProgress2.child = null; null !== revealOrder; ) {
          current = revealOrder.alternate;
          if (null !== current && null === findFirstSuspended(current)) {
            workInProgress2.child = revealOrder;
            break;
          }
          current = revealOrder.sibling;
          revealOrder.sibling = renderLanes2;
          renderLanes2 = revealOrder;
          revealOrder = current;
        }
        initSuspenseListRenderState(
          workInProgress2,
          true,
          renderLanes2,
          null,
          tailMode,
          nextProps
        );
        break;
      case "together":
        initSuspenseListRenderState(
          workInProgress2,
          false,
          null,
          null,
          void 0,
          nextProps
        );
        break;
      case "independent":
        workInProgress2.memoizedState = null;
        break;
      default:
        renderLanes2 = findLastContentRow(workInProgress2.child), null === renderLanes2 ? (revealOrder = workInProgress2.child, workInProgress2.child = null) : (revealOrder = renderLanes2.sibling, renderLanes2.sibling = null), initSuspenseListRenderState(
          workInProgress2,
          false,
          revealOrder,
          renderLanes2,
          tailMode,
          nextProps
        );
    }
    return workInProgress2.child;
  }
  function updateContextProvider(current, workInProgress2, renderLanes2) {
    var newProps = workInProgress2.pendingProps;
    pushProvider(workInProgress2, workInProgress2.type, newProps.value);
    reconcileChildren(current, workInProgress2, newProps.children, renderLanes2);
    return workInProgress2.child;
  }
  function bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2) {
    null !== current && (workInProgress2.dependencies = current.dependencies);
    workInProgressRootSkippedLanes |= workInProgress2.lanes;
    if (0 === (renderLanes2 & workInProgress2.childLanes))
      if (null !== current) {
        if (propagateParentContextChanges(
          current,
          workInProgress2,
          renderLanes2,
          false
        ), 0 === (renderLanes2 & workInProgress2.childLanes))
          return null;
      } else return null;
    if (null !== current && workInProgress2.child !== current.child)
      throw Error(formatProdErrorMessage(153));
    if (null !== workInProgress2.child) {
      current = workInProgress2.child;
      renderLanes2 = createWorkInProgress(current, current.pendingProps);
      workInProgress2.child = renderLanes2;
      for (renderLanes2.return = workInProgress2; null !== current.sibling; )
        current = current.sibling, renderLanes2 = renderLanes2.sibling = createWorkInProgress(current, current.pendingProps), renderLanes2.return = workInProgress2;
      renderLanes2.sibling = null;
    }
    return workInProgress2.child;
  }
  function checkScheduledUpdateOrContext(current, renderLanes2) {
    if (0 !== (current.lanes & renderLanes2)) return true;
    current = current.dependencies;
    return null !== current && checkIfContextChanged(current) ? true : false;
  }
  function attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress2, renderLanes2) {
    switch (workInProgress2.tag) {
      case 3:
        pushHostContainer(workInProgress2, workInProgress2.stateNode.containerInfo);
        pushProvider(workInProgress2, CacheContext, current.memoizedState.cache);
        resetHydrationState();
        break;
      case 27:
      case 5:
        pushHostContext(workInProgress2);
        break;
      case 4:
        pushHostContainer(workInProgress2, workInProgress2.stateNode.containerInfo);
        break;
      case 10:
        pushProvider(
          workInProgress2,
          workInProgress2.type,
          workInProgress2.memoizedProps.value
        );
        break;
      case 31:
        if (null !== workInProgress2.memoizedState)
          return workInProgress2.flags |= 128, pushDehydratedActivitySuspenseHandler(workInProgress2), null;
        break;
      case 13:
        var state$108 = workInProgress2.memoizedState;
        if (null !== state$108) {
          if (null !== state$108.dehydrated)
            return pushPrimaryTreeSuspenseHandler(workInProgress2), workInProgress2.flags |= 128, null;
          state$108 = propagateParentContextChanges(
            current,
            workInProgress2,
            renderLanes2,
            false
          );
          var primaryChildLanes = workInProgress2.child.childLanes;
          if (state$108 || 0 !== (renderLanes2 & primaryChildLanes))
            return updateSuspenseComponent(current, workInProgress2, renderLanes2);
          pushPrimaryTreeSuspenseHandler(workInProgress2);
          current = bailoutOnAlreadyFinishedWork(
            current,
            workInProgress2,
            renderLanes2
          );
          return null !== current ? current.sibling : null;
        }
        pushPrimaryTreeSuspenseHandler(workInProgress2);
        break;
      case 19:
        if (workInProgress2.flags & 128)
          return updateSuspenseListComponent(
            current,
            workInProgress2,
            renderLanes2
          );
        primaryChildLanes = 0 !== (current.flags & 128);
        state$108 = 0 !== (renderLanes2 & workInProgress2.childLanes);
        state$108 || (propagateParentContextChanges(
          current,
          workInProgress2,
          renderLanes2,
          false
        ), state$108 = 0 !== (renderLanes2 & workInProgress2.childLanes));
        if (primaryChildLanes) {
          if (state$108)
            return updateSuspenseListComponent(
              current,
              workInProgress2,
              renderLanes2
            );
          workInProgress2.flags |= 128;
        }
        primaryChildLanes = workInProgress2.memoizedState;
        null !== primaryChildLanes && (primaryChildLanes.rendering = null, primaryChildLanes.tail = null, primaryChildLanes.lastEffect = null);
        pushSuspenseListContext(workInProgress2, suspenseStackCursor.current);
        if (state$108) break;
        else return null;
      case 22:
        return workInProgress2.lanes = 0, updateOffscreenComponent(
          current,
          workInProgress2,
          renderLanes2,
          workInProgress2.pendingProps
        );
      case 24:
        pushProvider(workInProgress2, CacheContext, current.memoizedState.cache);
    }
    return bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
  }
  function beginWork(current, workInProgress2, renderLanes2) {
    if (null !== current)
      if (current.memoizedProps !== workInProgress2.pendingProps)
        didReceiveUpdate = true;
      else {
        if (!checkScheduledUpdateOrContext(current, renderLanes2) && 0 === (workInProgress2.flags & 128))
          return didReceiveUpdate = false, attemptEarlyBailoutIfNoScheduledUpdate(
            current,
            workInProgress2,
            renderLanes2
          );
        didReceiveUpdate = 0 !== (current.flags & 131072) ? true : false;
      }
    else
      didReceiveUpdate = false, isHydrating && 0 !== (workInProgress2.flags & 1048576) && pushTreeId(workInProgress2, treeForkCount, workInProgress2.index);
    workInProgress2.lanes = 0;
    switch (workInProgress2.tag) {
      case 16:
        a: {
          var props = workInProgress2.pendingProps;
          current = resolveLazy(workInProgress2.elementType);
          workInProgress2.type = current;
          if ("function" === typeof current)
            shouldConstruct(current) ? (props = resolveClassComponentProps(current, props), workInProgress2.tag = 1, workInProgress2 = updateClassComponent(
              null,
              workInProgress2,
              current,
              props,
              renderLanes2
            )) : (workInProgress2.tag = 0, workInProgress2 = updateFunctionComponent(
              null,
              workInProgress2,
              current,
              props,
              renderLanes2
            ));
          else {
            if (void 0 !== current && null !== current) {
              var $$typeof = current.$$typeof;
              if ($$typeof === REACT_FORWARD_REF_TYPE) {
                workInProgress2.tag = 11;
                workInProgress2 = updateForwardRef(
                  null,
                  workInProgress2,
                  current,
                  props,
                  renderLanes2
                );
                break a;
              } else if ($$typeof === REACT_MEMO_TYPE) {
                workInProgress2.tag = 14;
                workInProgress2 = updateMemoComponent(
                  null,
                  workInProgress2,
                  current,
                  props,
                  renderLanes2
                );
                break a;
              } else if ($$typeof === REACT_CONTEXT_TYPE) {
                workInProgress2.tag = 10;
                workInProgress2.type = current;
                workInProgress2 = updateContextProvider(
                  null,
                  workInProgress2,
                  renderLanes2
                );
                break a;
              }
            }
            workInProgress2 = getComponentNameFromType(current) || current;
            throw Error(formatProdErrorMessage(306, workInProgress2, ""));
          }
        }
        return workInProgress2;
      case 0:
        return updateFunctionComponent(
          current,
          workInProgress2,
          workInProgress2.type,
          workInProgress2.pendingProps,
          renderLanes2
        );
      case 1:
        return props = workInProgress2.type, $$typeof = resolveClassComponentProps(
          props,
          workInProgress2.pendingProps
        ), updateClassComponent(
          current,
          workInProgress2,
          props,
          $$typeof,
          renderLanes2
        );
      case 3:
        a: {
          pushHostContainer(
            workInProgress2,
            workInProgress2.stateNode.containerInfo
          );
          if (null === current) throw Error(formatProdErrorMessage(387));
          props = workInProgress2.pendingProps;
          var prevState = workInProgress2.memoizedState;
          $$typeof = prevState.element;
          cloneUpdateQueue(current, workInProgress2);
          processUpdateQueue(workInProgress2, props, null, renderLanes2);
          var nextState = workInProgress2.memoizedState;
          props = nextState.cache;
          pushProvider(workInProgress2, CacheContext, props);
          props !== prevState.cache && propagateContextChanges(
            workInProgress2,
            [CacheContext],
            renderLanes2,
            true
          );
          suspendIfUpdateReadFromEntangledAsyncAction();
          props = nextState.element;
          if (prevState.isDehydrated)
            if (prevState = {
              element: props,
              isDehydrated: false,
              cache: nextState.cache
            }, workInProgress2.updateQueue.baseState = prevState, workInProgress2.memoizedState = prevState, workInProgress2.flags & 256) {
              workInProgress2 = mountHostRootWithoutHydrating(
                current,
                workInProgress2,
                props,
                renderLanes2
              );
              break a;
            } else if (props !== $$typeof) {
              $$typeof = createCapturedValueAtFiber(
                Error(formatProdErrorMessage(424)),
                workInProgress2
              );
              queueHydrationError($$typeof);
              workInProgress2 = mountHostRootWithoutHydrating(
                current,
                workInProgress2,
                props,
                renderLanes2
              );
              break a;
            } else {
              current = workInProgress2.stateNode.containerInfo;
              switch (current.nodeType) {
                case 9:
                  current = current.body;
                  break;
                default:
                  current = "HTML" === current.nodeName ? current.ownerDocument.body : current;
              }
              nextHydratableInstance = getNextHydratable(current.firstChild);
              hydrationParentFiber = workInProgress2;
              isHydrating = true;
              hydrationErrors = null;
              rootOrSingletonContext = true;
              renderLanes2 = mountChildFibers(
                workInProgress2,
                null,
                props,
                renderLanes2
              );
              for (workInProgress2.child = renderLanes2; renderLanes2; )
                renderLanes2.flags = renderLanes2.flags & -3 | 134221824, renderLanes2 = renderLanes2.sibling;
            }
          else {
            resetHydrationState();
            if (props === $$typeof) {
              workInProgress2 = bailoutOnAlreadyFinishedWork(
                current,
                workInProgress2,
                renderLanes2
              );
              break a;
            }
            reconcileChildren(current, workInProgress2, props, renderLanes2);
          }
          workInProgress2 = workInProgress2.child;
        }
        return workInProgress2;
      case 26:
        return markRef(current, workInProgress2), null === current ? (renderLanes2 = getResource(
          workInProgress2.type,
          null,
          workInProgress2.pendingProps,
          null
        )) ? workInProgress2.memoizedState = renderLanes2 : isHydrating || (workInProgress2.stateNode = createHoistableInstance(
          workInProgress2.type,
          workInProgress2.pendingProps,
          rootInstanceStackCursor.current,
          workInProgress2
        )) : workInProgress2.memoizedState = getResource(
          workInProgress2.type,
          current.memoizedProps,
          workInProgress2.pendingProps,
          current.memoizedState
        ), null;
      case 27:
        return pushHostContext(workInProgress2), null === current && isHydrating && (props = workInProgress2.stateNode = resolveSingletonInstance(
          workInProgress2.type,
          workInProgress2.pendingProps,
          rootInstanceStackCursor.current
        ), hydrationParentFiber = workInProgress2, rootOrSingletonContext = true, $$typeof = nextHydratableInstance, isSingletonScope(workInProgress2.type) ? (previousHydratableOnEnteringScopedSingleton = $$typeof, nextHydratableInstance = getNextHydratable(props.firstChild)) : nextHydratableInstance = $$typeof), reconcileChildren(
          current,
          workInProgress2,
          workInProgress2.pendingProps.children,
          renderLanes2
        ), markRef(current, workInProgress2), null === current && (workInProgress2.flags |= 4194304), workInProgress2.child;
      case 5:
        if (null === current && isHydrating) {
          if ($$typeof = props = nextHydratableInstance)
            props = canHydrateInstance(
              props,
              workInProgress2.type,
              workInProgress2.pendingProps,
              rootOrSingletonContext
            ), null !== props ? (workInProgress2.stateNode = props, hydrationParentFiber = workInProgress2, nextHydratableInstance = getNextHydratable(props.firstChild), rootOrSingletonContext = false, $$typeof = true) : $$typeof = false;
          $$typeof || throwOnHydrationMismatch(workInProgress2);
        }
        pushHostContext(workInProgress2);
        $$typeof = workInProgress2.type;
        prevState = workInProgress2.pendingProps;
        nextState = null !== current ? current.memoizedProps : null;
        props = prevState.children;
        shouldSetTextContent($$typeof, prevState) ? props = null : null !== nextState && shouldSetTextContent($$typeof, nextState) && (workInProgress2.flags |= 32);
        null !== workInProgress2.memoizedState && ($$typeof = renderWithHooks(
          current,
          workInProgress2,
          TransitionAwareHostComponent,
          null,
          null,
          renderLanes2
        ), HostTransitionContext._currentValue = $$typeof);
        markRef(current, workInProgress2);
        reconcileChildren(current, workInProgress2, props, renderLanes2);
        return workInProgress2.child;
      case 6:
        if (null === current && isHydrating) {
          if (current = renderLanes2 = nextHydratableInstance)
            renderLanes2 = canHydrateTextInstance(
              renderLanes2,
              workInProgress2.pendingProps,
              rootOrSingletonContext
            ), null !== renderLanes2 ? (workInProgress2.stateNode = renderLanes2, hydrationParentFiber = workInProgress2, nextHydratableInstance = null, current = true) : current = false;
          current || throwOnHydrationMismatch(workInProgress2);
        }
        return null;
      case 13:
        return updateSuspenseComponent(current, workInProgress2, renderLanes2);
      case 4:
        return pushHostContainer(
          workInProgress2,
          workInProgress2.stateNode.containerInfo
        ), props = workInProgress2.pendingProps, null === current ? workInProgress2.child = reconcileChildFibers(
          workInProgress2,
          null,
          props,
          renderLanes2
        ) : reconcileChildren(current, workInProgress2, props, renderLanes2), workInProgress2.child;
      case 11:
        return updateForwardRef(
          current,
          workInProgress2,
          workInProgress2.type,
          workInProgress2.pendingProps,
          renderLanes2
        );
      case 7:
        return props = workInProgress2.pendingProps, markRef(current, workInProgress2), reconcileChildren(current, workInProgress2, props, renderLanes2), workInProgress2.child;
      case 8:
        return reconcileChildren(
          current,
          workInProgress2,
          workInProgress2.pendingProps.children,
          renderLanes2
        ), workInProgress2.child;
      case 12:
        return reconcileChildren(
          current,
          workInProgress2,
          workInProgress2.pendingProps.children,
          renderLanes2
        ), workInProgress2.child;
      case 10:
        return updateContextProvider(current, workInProgress2, renderLanes2);
      case 9:
        return $$typeof = workInProgress2.type._context, props = workInProgress2.pendingProps.children, prepareToReadContext(workInProgress2), $$typeof = readContext($$typeof), props = props($$typeof), workInProgress2.flags |= 1, reconcileChildren(current, workInProgress2, props, renderLanes2), workInProgress2.child;
      case 14:
        return updateMemoComponent(
          current,
          workInProgress2,
          workInProgress2.type,
          workInProgress2.pendingProps,
          renderLanes2
        );
      case 15:
        return updateSimpleMemoComponent(
          current,
          workInProgress2,
          workInProgress2.type,
          workInProgress2.pendingProps,
          renderLanes2
        );
      case 19:
        return updateSuspenseListComponent(current, workInProgress2, renderLanes2);
      case 31:
        return updateActivityComponent(current, workInProgress2, renderLanes2);
      case 22:
        return updateOffscreenComponent(
          current,
          workInProgress2,
          renderLanes2,
          workInProgress2.pendingProps
        );
      case 24:
        return prepareToReadContext(workInProgress2), props = readContext(CacheContext), null === current ? ($$typeof = peekCacheFromPool(), null === $$typeof && ($$typeof = workInProgressRoot, prevState = createCache(), $$typeof.pooledCache = prevState, prevState.refCount++, null !== prevState && ($$typeof.pooledCacheLanes |= renderLanes2), $$typeof = prevState), workInProgress2.memoizedState = { parent: props, cache: $$typeof }, initializeUpdateQueue(workInProgress2), pushProvider(workInProgress2, CacheContext, $$typeof)) : (0 !== (current.lanes & renderLanes2) && (cloneUpdateQueue(current, workInProgress2), processUpdateQueue(workInProgress2, null, null, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction()), $$typeof = current.memoizedState, prevState = workInProgress2.memoizedState, $$typeof.parent !== props ? ($$typeof = { parent: props, cache: props }, workInProgress2.memoizedState = $$typeof, 0 === workInProgress2.lanes && (workInProgress2.memoizedState = workInProgress2.updateQueue.baseState = $$typeof), pushProvider(workInProgress2, CacheContext, props)) : (props = prevState.cache, pushProvider(workInProgress2, CacheContext, props), props !== $$typeof.cache && propagateContextChanges(
          workInProgress2,
          [CacheContext],
          renderLanes2,
          true
        ))), reconcileChildren(
          current,
          workInProgress2,
          workInProgress2.pendingProps.children,
          renderLanes2
        ), workInProgress2.child;
      case 30:
        return null === workInProgress2.stateNode && (workInProgress2.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), props = workInProgress2.pendingProps, null != props.name && "auto" !== props.name ? workInProgress2.flags |= null === current ? 18882560 : 18874368 : isHydrating && pushMaterializedTreeId(workInProgress2), null !== current && current.memoizedProps.name !== props.name ? workInProgress2.flags |= 4194816 : markRef(current, workInProgress2), reconcileChildren(current, workInProgress2, props.children, renderLanes2), workInProgress2.child;
      case 29:
        throw workInProgress2.pendingProps;
    }
    throw Error(formatProdErrorMessage(156, workInProgress2.tag));
  }
  function markUpdate(workInProgress2) {
    workInProgress2.flags |= 4;
  }
  function preloadInstanceAndSuspendIfNeeded(workInProgress2, type, oldProps, newProps, renderLanes2) {
    var JSCompiler_temp;
    if (JSCompiler_temp = 0 !== (workInProgress2.mode & 32))
      JSCompiler_temp = null === oldProps ? maySuspendCommit(type, newProps) : maySuspendCommit(type, newProps) && (newProps.src !== oldProps.src || newProps.srcSet !== oldProps.srcSet);
    if (JSCompiler_temp) {
      if (workInProgress2.flags |= 16777216, (renderLanes2 & 335544128) === renderLanes2)
        if (workInProgress2.stateNode.complete) workInProgress2.flags |= 8192;
        else if (shouldRemainOnPreviousScreen()) workInProgress2.flags |= 8192;
        else
          throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
    } else workInProgress2.flags &= -16777217;
  }
  function preloadResourceAndSuspendIfNeeded(workInProgress2, resource) {
    if ("stylesheet" !== resource.type || 0 !== (resource.state.loading & 4))
      workInProgress2.flags &= -16777217;
    else if (workInProgress2.flags |= 16777216, !preloadResource(resource))
      if (shouldRemainOnPreviousScreen()) workInProgress2.flags |= 8192;
      else
        throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
  }
  function scheduleRetryEffect(workInProgress2, retryQueue) {
    null !== retryQueue && (workInProgress2.flags |= 4);
    workInProgress2.flags & 16384 && (retryQueue = 22 !== workInProgress2.tag ? claimNextRetryLane() : 536870912, workInProgress2.lanes |= retryQueue, workInProgressSuspendedRetryLanes |= retryQueue);
  }
  function cutOffTailIfNeeded(renderState, hasRenderedATailFallback) {
    if (!isHydrating)
      switch (renderState.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var tailNode = renderState.tail, lastTailNode = null; null !== tailNode; )
            null !== tailNode.alternate && (lastTailNode = tailNode), tailNode = tailNode.sibling;
          null === lastTailNode ? hasRenderedATailFallback || null === renderState.tail ? renderState.tail = null : renderState.tail.sibling = null : lastTailNode.sibling = null;
          break;
        default:
          hasRenderedATailFallback = renderState.tail;
          for (tailNode = null; null !== hasRenderedATailFallback; )
            null !== hasRenderedATailFallback.alternate && (tailNode = hasRenderedATailFallback), hasRenderedATailFallback = hasRenderedATailFallback.sibling;
          null === tailNode ? renderState.tail = null : tailNode.sibling = null;
      }
  }
  function bubbleProperties(completedWork) {
    var didBailout = null !== completedWork.alternate && completedWork.alternate.child === completedWork.child, newChildLanes = 0, subtreeFlags = 0;
    if (didBailout)
      for (var child$113 = completedWork.child; null !== child$113; )
        newChildLanes |= child$113.lanes | child$113.childLanes, subtreeFlags |= child$113.subtreeFlags & 1206910976, subtreeFlags |= child$113.flags & 1206910976, child$113.return = completedWork, child$113 = child$113.sibling;
    else
      for (child$113 = completedWork.child; null !== child$113; )
        newChildLanes |= child$113.lanes | child$113.childLanes, subtreeFlags |= child$113.subtreeFlags, subtreeFlags |= child$113.flags, child$113.return = completedWork, child$113 = child$113.sibling;
    completedWork.subtreeFlags |= subtreeFlags;
    completedWork.childLanes = newChildLanes;
    return didBailout;
  }
  function completeWork(current, workInProgress2, renderLanes2) {
    var newProps = workInProgress2.pendingProps;
    popTreeContext(workInProgress2);
    switch (workInProgress2.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return bubbleProperties(workInProgress2), null;
      case 1:
        return bubbleProperties(workInProgress2), null;
      case 3:
        renderLanes2 = workInProgress2.stateNode;
        newProps = null;
        null !== current && (newProps = current.memoizedState.cache);
        workInProgress2.memoizedState.cache !== newProps && (workInProgress2.flags |= 2048);
        popProvider(CacheContext);
        popHostContainer();
        renderLanes2.pendingContext && (renderLanes2.context = renderLanes2.pendingContext, renderLanes2.pendingContext = null);
        if (null === current || null === current.child)
          popHydrationState(workInProgress2) ? markUpdate(workInProgress2) : null === current || current.memoizedState.isDehydrated && 0 === (workInProgress2.flags & 256) || (workInProgress2.flags |= 1024, upgradeHydrationErrorsToRecoverable());
        bubbleProperties(workInProgress2);
        return null;
      case 26:
        var type = workInProgress2.type, nextResource = workInProgress2.memoizedState;
        null === current ? (markUpdate(workInProgress2), null !== nextResource ? (bubbleProperties(workInProgress2), preloadResourceAndSuspendIfNeeded(workInProgress2, nextResource)) : (bubbleProperties(workInProgress2), preloadInstanceAndSuspendIfNeeded(
          workInProgress2,
          type,
          null,
          newProps,
          renderLanes2
        ))) : nextResource ? nextResource !== current.memoizedState ? (markUpdate(workInProgress2), bubbleProperties(workInProgress2), preloadResourceAndSuspendIfNeeded(workInProgress2, nextResource)) : (bubbleProperties(workInProgress2), workInProgress2.flags &= -16777217) : (current = current.memoizedProps, current !== newProps && markUpdate(workInProgress2), bubbleProperties(workInProgress2), preloadInstanceAndSuspendIfNeeded(
          workInProgress2,
          type,
          current,
          newProps,
          renderLanes2
        ));
        return null;
      case 27:
        popHostContext(workInProgress2);
        renderLanes2 = rootInstanceStackCursor.current;
        type = workInProgress2.type;
        if (null !== current && null != workInProgress2.stateNode)
          current.memoizedProps !== newProps && markUpdate(workInProgress2);
        else {
          if (!newProps) {
            if (null === workInProgress2.stateNode)
              throw Error(formatProdErrorMessage(166));
            bubbleProperties(workInProgress2);
            workInProgress2.subtreeFlags &= -33554433;
            return null;
          }
          current = contextStackCursor.current;
          popHydrationState(workInProgress2) ? prepareToHydrateHostInstance(workInProgress2) : (current = resolveSingletonInstance(type, newProps, renderLanes2), workInProgress2.stateNode = current, markUpdate(workInProgress2));
        }
        bubbleProperties(workInProgress2);
        workInProgress2.subtreeFlags &= -33554433;
        return null;
      case 5:
        popHostContext(workInProgress2);
        type = workInProgress2.type;
        if (null !== current && null != workInProgress2.stateNode)
          current.memoizedProps !== newProps && markUpdate(workInProgress2);
        else {
          if (!newProps) {
            if (null === workInProgress2.stateNode)
              throw Error(formatProdErrorMessage(166));
            bubbleProperties(workInProgress2);
            workInProgress2.subtreeFlags &= -33554433;
            return null;
          }
          nextResource = contextStackCursor.current;
          if (popHydrationState(workInProgress2))
            prepareToHydrateHostInstance(workInProgress2);
          else {
            var ownerDocument = getOwnerDocumentFromRootContainer(
              rootInstanceStackCursor.current
            );
            switch (nextResource) {
              case 1:
                nextResource = ownerDocument.createElementNS(
                  "http://www.w3.org/2000/svg",
                  type
                );
                break;
              case 2:
                nextResource = ownerDocument.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  type
                );
                break;
              default:
                switch (type) {
                  case "svg":
                    nextResource = ownerDocument.createElementNS(
                      "http://www.w3.org/2000/svg",
                      type
                    );
                    break;
                  case "math":
                    nextResource = ownerDocument.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      type
                    );
                    break;
                  case "script":
                    nextResource = ownerDocument.createElement("div");
                    nextResource.innerHTML = "<script><\/script>";
                    nextResource = nextResource.removeChild(
                      nextResource.firstChild
                    );
                    break;
                  case "select":
                    nextResource = "string" === typeof newProps.is ? ownerDocument.createElement("select", {
                      is: newProps.is
                    }) : ownerDocument.createElement("select");
                    newProps.multiple ? nextResource.multiple = true : newProps.size && (nextResource.size = newProps.size);
                    break;
                  default:
                    nextResource = "string" === typeof newProps.is ? ownerDocument.createElement(type, { is: newProps.is }) : ownerDocument.createElement(type);
                }
            }
            nextResource[internalInstanceKey] = workInProgress2;
            nextResource[internalPropsKey] = newProps;
            a: for (ownerDocument = workInProgress2.child; null !== ownerDocument; ) {
              if (5 === ownerDocument.tag || 6 === ownerDocument.tag)
                nextResource.appendChild(ownerDocument.stateNode);
              else if (4 !== ownerDocument.tag && 27 !== ownerDocument.tag && null !== ownerDocument.child) {
                ownerDocument.child.return = ownerDocument;
                ownerDocument = ownerDocument.child;
                continue;
              }
              if (ownerDocument === workInProgress2) break a;
              for (; null === ownerDocument.sibling; ) {
                if (null === ownerDocument.return || ownerDocument.return === workInProgress2)
                  break a;
                ownerDocument = ownerDocument.return;
              }
              ownerDocument.sibling.return = ownerDocument.return;
              ownerDocument = ownerDocument.sibling;
            }
            workInProgress2.stateNode = nextResource;
            a: switch (setInitialProperties(nextResource, type, newProps), type) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                newProps = !!newProps.autoFocus;
                break a;
              case "img":
                newProps = true;
                break a;
              default:
                newProps = false;
            }
            newProps && markUpdate(workInProgress2);
          }
        }
        bubbleProperties(workInProgress2);
        workInProgress2.subtreeFlags &= -33554433;
        preloadInstanceAndSuspendIfNeeded(
          workInProgress2,
          workInProgress2.type,
          null === current ? null : current.memoizedProps,
          workInProgress2.pendingProps,
          renderLanes2
        );
        return null;
      case 6:
        if (current && null != workInProgress2.stateNode)
          current.memoizedProps !== newProps && markUpdate(workInProgress2);
        else {
          if ("string" !== typeof newProps && null === workInProgress2.stateNode)
            throw Error(formatProdErrorMessage(166));
          current = rootInstanceStackCursor.current;
          if (popHydrationState(workInProgress2)) {
            current = workInProgress2.stateNode;
            renderLanes2 = workInProgress2.memoizedProps;
            newProps = null;
            type = hydrationParentFiber;
            if (null !== type)
              switch (type.tag) {
                case 27:
                case 5:
                  newProps = type.memoizedProps;
              }
            current[internalInstanceKey] = workInProgress2;
            current = current.nodeValue === renderLanes2 || null !== newProps && true === newProps.suppressHydrationWarning || checkForUnmatchedText(current.nodeValue, renderLanes2) ? true : false;
            current || throwOnHydrationMismatch(workInProgress2, true);
          } else
            current = getOwnerDocumentFromRootContainer(current).createTextNode(
              newProps
            ), current[internalInstanceKey] = workInProgress2, workInProgress2.stateNode = current;
        }
        bubbleProperties(workInProgress2);
        return null;
      case 31:
        renderLanes2 = workInProgress2.memoizedState;
        if (null === current || null !== current.memoizedState) {
          newProps = popHydrationState(workInProgress2);
          if (null !== renderLanes2) {
            if (null === current) {
              if (!newProps) throw Error(formatProdErrorMessage(318));
              current = workInProgress2.memoizedState;
              current = null !== current ? current.dehydrated : null;
              if (!current) throw Error(formatProdErrorMessage(557));
              current[internalInstanceKey] = workInProgress2;
            } else
              resetHydrationState(), 0 === (workInProgress2.flags & 128) && (workInProgress2.memoizedState = null), workInProgress2.flags |= 4;
            bubbleProperties(workInProgress2);
            current = false;
          } else
            renderLanes2 = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = renderLanes2), current = true;
          if (!current) {
            if (workInProgress2.flags & 256)
              return popSuspenseHandler(workInProgress2), workInProgress2;
            popSuspenseHandler(workInProgress2);
            return null;
          }
          if (0 !== (workInProgress2.flags & 128))
            throw Error(formatProdErrorMessage(558));
        }
        bubbleProperties(workInProgress2);
        return null;
      case 13:
        newProps = workInProgress2.memoizedState;
        if (null === current || null !== current.memoizedState && null !== current.memoizedState.dehydrated) {
          type = popHydrationState(workInProgress2);
          if (null !== newProps && null !== newProps.dehydrated) {
            if (null === current) {
              if (!type) throw Error(formatProdErrorMessage(318));
              type = workInProgress2.memoizedState;
              type = null !== type ? type.dehydrated : null;
              if (!type) throw Error(formatProdErrorMessage(317));
              type[internalInstanceKey] = workInProgress2;
            } else
              resetHydrationState(), 0 === (workInProgress2.flags & 128) && (workInProgress2.memoizedState = null), workInProgress2.flags |= 4;
            bubbleProperties(workInProgress2);
            type = false;
          } else
            type = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = type), type = true;
          if (!type) {
            if (workInProgress2.flags & 256)
              return popSuspenseHandler(workInProgress2), workInProgress2;
            popSuspenseHandler(workInProgress2);
            return null;
          }
        }
        popSuspenseHandler(workInProgress2);
        if (0 !== (workInProgress2.flags & 128))
          return workInProgress2.lanes = renderLanes2, workInProgress2;
        renderLanes2 = null !== newProps;
        current = null !== current && null !== current.memoizedState;
        renderLanes2 && (newProps = workInProgress2.child, type = null, null !== newProps.alternate && null !== newProps.alternate.memoizedState && null !== newProps.alternate.memoizedState.cachePool && (type = newProps.alternate.memoizedState.cachePool.pool), nextResource = null, null !== newProps.memoizedState && null !== newProps.memoizedState.cachePool && (nextResource = newProps.memoizedState.cachePool.pool), nextResource !== type && (newProps.flags |= 2048));
        renderLanes2 !== current && renderLanes2 && (workInProgress2.child.flags |= 8192);
        scheduleRetryEffect(workInProgress2, workInProgress2.updateQueue);
        bubbleProperties(workInProgress2);
        return null;
      case 4:
        return popHostContainer(), null === current && listenToAllSupportedEvents(workInProgress2.stateNode.containerInfo), workInProgress2.flags |= 67108864, bubbleProperties(workInProgress2), null;
      case 10:
        return popProvider(workInProgress2.type), bubbleProperties(workInProgress2), null;
      case 19:
        popSuspenseListContext(workInProgress2);
        newProps = workInProgress2.memoizedState;
        if (null === newProps) return bubbleProperties(workInProgress2), null;
        type = 0 !== (workInProgress2.flags & 128);
        nextResource = newProps.rendering;
        if (null === nextResource)
          if (type) cutOffTailIfNeeded(newProps, false);
          else {
            if (0 !== workInProgressRootExitStatus || null !== current && 0 !== (current.flags & 128))
              for (current = workInProgress2.child; null !== current; ) {
                nextResource = findFirstSuspended(current);
                if (null !== nextResource) {
                  workInProgress2.flags |= 128;
                  cutOffTailIfNeeded(newProps, false);
                  current = nextResource.updateQueue;
                  workInProgress2.updateQueue = current;
                  scheduleRetryEffect(workInProgress2, current);
                  workInProgress2.subtreeFlags = 0;
                  current = renderLanes2;
                  for (renderLanes2 = workInProgress2.child; null !== renderLanes2; )
                    resetWorkInProgress(renderLanes2, current), renderLanes2 = renderLanes2.sibling;
                  pushSuspenseListContext(
                    workInProgress2,
                    suspenseStackCursor.current & 1 | 2
                  );
                  isHydrating && pushTreeFork(workInProgress2, newProps.treeForkCount);
                  return workInProgress2.child;
                }
                current = current.sibling;
              }
            null !== newProps.tail && now() > workInProgressRootRenderTargetTime && (workInProgress2.flags |= 128, type = true, cutOffTailIfNeeded(newProps, false), workInProgress2.lanes = 4194304);
          }
        else {
          if (!type)
            if (current = findFirstSuspended(nextResource), null !== current) {
              if (workInProgress2.flags |= 128, type = true, current = current.updateQueue, workInProgress2.updateQueue = current, scheduleRetryEffect(workInProgress2, current), cutOffTailIfNeeded(newProps, true), null === newProps.tail && "collapsed" !== newProps.tailMode && "visible" !== newProps.tailMode && !nextResource.alternate && !isHydrating)
                return bubbleProperties(workInProgress2), null;
            } else
              2 * now() - newProps.renderingStartTime > workInProgressRootRenderTargetTime && 536870912 !== renderLanes2 && (workInProgress2.flags |= 128, type = true, cutOffTailIfNeeded(newProps, false), workInProgress2.lanes = 4194304);
          newProps.isBackwards ? (nextResource.sibling = workInProgress2.child, workInProgress2.child = nextResource) : (current = newProps.last, null !== current ? current.sibling = nextResource : workInProgress2.child = nextResource, newProps.last = nextResource);
        }
        if (null !== newProps.tail) {
          current = newProps.tail;
          a: {
            for (renderLanes2 = current; null !== renderLanes2; ) {
              if (null !== renderLanes2.alternate) {
                renderLanes2 = false;
                break a;
              }
              renderLanes2 = renderLanes2.sibling;
            }
            renderLanes2 = true;
          }
          newProps.rendering = current;
          newProps.tail = current.sibling;
          newProps.renderingStartTime = now();
          current.sibling = null;
          nextResource = suspenseStackCursor.current;
          nextResource = type ? nextResource & 1 | 2 : nextResource & 1;
          "visible" === newProps.tailMode || "collapsed" === newProps.tailMode || !renderLanes2 || isHydrating ? pushSuspenseListContext(workInProgress2, nextResource) : (renderLanes2 = nextResource, push(suspenseHandlerStackCursor, workInProgress2), push(suspenseStackCursor, renderLanes2), null === shellBoundary && (shellBoundary = workInProgress2));
          isHydrating && pushTreeFork(workInProgress2, newProps.treeForkCount);
          return current;
        }
        bubbleProperties(workInProgress2);
        return null;
      case 22:
      case 23:
        return popSuspenseHandler(workInProgress2), popHiddenContext(), newProps = null !== workInProgress2.memoizedState, null !== current ? null !== current.memoizedState !== newProps && (workInProgress2.flags |= 8192) : newProps && (workInProgress2.flags |= 8192), newProps ? 0 !== (renderLanes2 & 536870912) && 0 === (workInProgress2.flags & 128) && (bubbleProperties(workInProgress2), workInProgress2.subtreeFlags & 6 && (workInProgress2.flags |= 8192)) : bubbleProperties(workInProgress2), renderLanes2 = workInProgress2.updateQueue, null !== renderLanes2 && scheduleRetryEffect(workInProgress2, renderLanes2.retryQueue), renderLanes2 = null, null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (renderLanes2 = current.memoizedState.cachePool.pool), newProps = null, null !== workInProgress2.memoizedState && null !== workInProgress2.memoizedState.cachePool && (newProps = workInProgress2.memoizedState.cachePool.pool), newProps !== renderLanes2 && (workInProgress2.flags |= 2048), null !== current && pop(resumedCache), null;
      case 24:
        return renderLanes2 = null, null !== current && (renderLanes2 = current.memoizedState.cache), workInProgress2.memoizedState.cache !== renderLanes2 && (workInProgress2.flags |= 2048), popProvider(CacheContext), bubbleProperties(workInProgress2), null;
      case 25:
        return null;
      case 30:
        return workInProgress2.flags |= 33554432, bubbleProperties(workInProgress2), null;
    }
    throw Error(formatProdErrorMessage(156, workInProgress2.tag));
  }
  function unwindWork(current, workInProgress2) {
    popTreeContext(workInProgress2);
    switch (workInProgress2.tag) {
      case 1:
        return current = workInProgress2.flags, current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
      case 3:
        return popProvider(CacheContext), popHostContainer(), current = workInProgress2.flags, 0 !== (current & 65536) && 0 === (current & 128) ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
      case 26:
      case 27:
      case 5:
        return popHostContext(workInProgress2), null;
      case 31:
        if (null !== workInProgress2.memoizedState) {
          popSuspenseHandler(workInProgress2);
          if (null === workInProgress2.alternate)
            throw Error(formatProdErrorMessage(340));
          resetHydrationState();
        }
        current = workInProgress2.flags;
        return current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
      case 13:
        popSuspenseHandler(workInProgress2);
        current = workInProgress2.memoizedState;
        if (null !== current && null !== current.dehydrated) {
          if (null === workInProgress2.alternate)
            throw Error(formatProdErrorMessage(340));
          resetHydrationState();
        }
        current = workInProgress2.flags;
        return current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
      case 19:
        return popSuspenseListContext(workInProgress2), current = workInProgress2.flags, current & 65536 ? (workInProgress2.flags = current & -65537 | 128, current = workInProgress2.memoizedState, null !== current && (current.rendering = null, current.tail = null), workInProgress2.flags |= 4, workInProgress2) : null;
      case 4:
        return popHostContainer(), null;
      case 10:
        return popProvider(workInProgress2.type), null;
      case 22:
      case 23:
        return popSuspenseHandler(workInProgress2), popHiddenContext(), null !== current && pop(resumedCache), current = workInProgress2.flags, current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
      case 24:
        return popProvider(CacheContext), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function unwindInterruptedWork(current, interruptedWork) {
    popTreeContext(interruptedWork);
    switch (interruptedWork.tag) {
      case 3:
        popProvider(CacheContext);
        popHostContainer();
        break;
      case 26:
      case 27:
      case 5:
        popHostContext(interruptedWork);
        break;
      case 4:
        popHostContainer();
        break;
      case 31:
        null !== interruptedWork.memoizedState && popSuspenseHandler(interruptedWork);
        break;
      case 13:
        popSuspenseHandler(interruptedWork);
        break;
      case 19:
        popSuspenseListContext(interruptedWork);
        break;
      case 10:
        popProvider(interruptedWork.type);
        break;
      case 22:
      case 23:
        popSuspenseHandler(interruptedWork);
        popHiddenContext();
        null !== current && pop(resumedCache);
        break;
      case 24:
        popProvider(CacheContext);
    }
  }
  function commitHookEffectListMount(flags, finishedWork) {
    try {
      var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
      if (null !== lastEffect) {
        var firstEffect = lastEffect.next;
        updateQueue = firstEffect;
        do {
          if ((updateQueue.tag & flags) === flags) {
            lastEffect = void 0;
            var create = updateQueue.create, inst = updateQueue.inst;
            lastEffect = create();
            inst.destroy = lastEffect;
          }
          updateQueue = updateQueue.next;
        } while (updateQueue !== firstEffect);
      }
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
  function commitHookEffectListUnmount(flags, finishedWork, nearestMountedAncestor$jscomp$0) {
    try {
      var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
      if (null !== lastEffect) {
        var firstEffect = lastEffect.next;
        updateQueue = firstEffect;
        do {
          if ((updateQueue.tag & flags) === flags) {
            var inst = updateQueue.inst, destroy = inst.destroy;
            if (void 0 !== destroy) {
              inst.destroy = void 0;
              lastEffect = finishedWork;
              var nearestMountedAncestor = nearestMountedAncestor$jscomp$0, destroy_ = destroy;
              try {
                destroy_();
              } catch (error) {
                captureCommitPhaseError(
                  lastEffect,
                  nearestMountedAncestor,
                  error
                );
              }
            }
          }
          updateQueue = updateQueue.next;
        } while (updateQueue !== firstEffect);
      }
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
  function commitClassCallbacks(finishedWork) {
    var updateQueue = finishedWork.updateQueue;
    if (null !== updateQueue) {
      var instance = finishedWork.stateNode;
      try {
        commitCallbacks(updateQueue, instance);
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
    }
  }
  function safelyCallComponentWillUnmount(current, nearestMountedAncestor, instance) {
    instance.props = resolveClassComponentProps(
      current.type,
      current.memoizedProps
    );
    instance.state = current.memoizedState;
    try {
      instance.componentWillUnmount();
    } catch (error) {
      captureCommitPhaseError(current, nearestMountedAncestor, error);
    }
  }
  function safelyAttachRef(current, nearestMountedAncestor) {
    try {
      var ref = current.ref;
      if (null !== ref) {
        switch (current.tag) {
          case 26:
          case 27:
          case 5:
            var instanceToUse = current.stateNode;
            break;
          case 30:
            var instance = current.stateNode, name = getViewTransitionName(current.memoizedProps, instance);
            if (null === instance.ref || instance.ref.name !== name)
              instance.ref = createViewTransitionInstance(name);
            instanceToUse = instance.ref;
            break;
          case 7:
            if (null === current.stateNode) {
              var fragmentInstance = new FragmentInstance(current);
              traverseVisibleInstancesAndTextInstances(
                current.child,
                false,
                addFragmentHandleToFiber,
                fragmentInstance,
                void 0,
                void 0
              );
              current.stateNode = fragmentInstance;
            }
            instanceToUse = current.stateNode;
            break;
          default:
            instanceToUse = current.stateNode;
        }
        "function" === typeof ref ? current.refCleanup = ref(instanceToUse) : ref.current = instanceToUse;
      }
    } catch (error) {
      captureCommitPhaseError(current, nearestMountedAncestor, error);
    }
  }
  function safelyDetachRef(current, nearestMountedAncestor) {
    var ref = current.ref, refCleanup = current.refCleanup;
    if (null !== ref)
      if ("function" === typeof refCleanup)
        try {
          refCleanup();
        } catch (error) {
          captureCommitPhaseError(current, nearestMountedAncestor, error);
        } finally {
          current.refCleanup = null, current = current.alternate, null != current && (current.refCleanup = null);
        }
      else if ("function" === typeof ref)
        try {
          ref(null);
        } catch (error$148) {
          captureCommitPhaseError(current, nearestMountedAncestor, error$148);
        }
      else ref.current = null;
  }
  function commitNewChildToFragmentInstances(fiber, parentFragmentInstances) {
    if ((5 === fiber.tag || 27 === fiber.tag || 6 === fiber.tag) && null === fiber.alternate && null !== parentFragmentInstances)
      for (var i = 0; i < parentFragmentInstances.length; i++)
        commitNewChildToFragmentInstance(
          fiber.stateNode,
          parentFragmentInstances[i]
        );
  }
  function commitFragmentInstanceInsertionEffects(fiber) {
    for (var parent = fiber.return; null !== parent; ) {
      isFragmentInstanceParent(parent) && commitNewChildToFragmentInstance(fiber.stateNode, parent.stateNode);
      if (isFragmentInstanceHostBoundary(parent)) break;
      parent = parent.return;
    }
  }
  function commitFragmentInstanceDeletionEffects(fiber) {
    for (var parent = fiber.return; null !== parent; ) {
      isFragmentInstanceParent(parent) && deleteChildFromFragmentInstance(fiber.stateNode, parent.stateNode);
      if (isFragmentInstanceHostBoundary(parent)) break;
      parent = parent.return;
    }
  }
  function isFragmentInstanceHostBoundary(fiber) {
    return 5 === fiber.tag || 3 === fiber.tag || 27 === fiber.tag;
  }
  function isFragmentInstanceParent(fiber) {
    return fiber && 7 === fiber.tag && null !== fiber.stateNode;
  }
  function commitHostMount(finishedWork) {
    var type = finishedWork.type, props = finishedWork.memoizedProps, instance = finishedWork.stateNode;
    try {
      a: switch (type) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          props.autoFocus && instance.focus();
          break a;
        case "img":
          props.src ? instance.src = props.src : props.srcSet && (instance.srcset = props.srcSet);
      }
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
  function commitHostUpdate(finishedWork, newProps, oldProps) {
    try {
      var domElement = finishedWork.stateNode;
      updateProperties(domElement, finishedWork.type, oldProps, newProps);
      domElement[internalPropsKey] = newProps;
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
  function isHostParent(fiber) {
    return 5 === fiber.tag || 3 === fiber.tag || 26 === fiber.tag || 27 === fiber.tag && isSingletonScope(fiber.type) || 4 === fiber.tag;
  }
  function getHostSibling(fiber) {
    a: for (; ; ) {
      for (; null === fiber.sibling; ) {
        if (null === fiber.return || isHostParent(fiber.return)) return null;
        fiber = fiber.return;
      }
      fiber.sibling.return = fiber.return;
      for (fiber = fiber.sibling; 5 !== fiber.tag && 6 !== fiber.tag && 18 !== fiber.tag; ) {
        if (27 === fiber.tag && isSingletonScope(fiber.type)) continue a;
        if (fiber.flags & 2) continue a;
        if (null === fiber.child || 4 === fiber.tag) continue a;
        else fiber.child.return = fiber, fiber = fiber.child;
      }
      if (!(fiber.flags & 2)) return fiber.stateNode;
    }
  }
  function insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances) {
    var tag = node.tag;
    if (5 === tag || 6 === tag)
      tag = node.stateNode, before ? (9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent).insertBefore(tag, before) : (before = 9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent, before.appendChild(tag), parent = parent._reactRootContainer, null !== parent && void 0 !== parent || null !== before.onclick || (before.onclick = noop$1)), commitNewChildToFragmentInstances(node, parentFragmentInstances), viewTransitionMutationContext = true;
    else if (4 !== tag && (27 === tag && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode, before = null)), node = node.child, null !== node))
      for (insertOrAppendPlacementNodeIntoContainer(
        node,
        before,
        parent,
        parentFragmentInstances
      ), node = node.sibling; null !== node; )
        insertOrAppendPlacementNodeIntoContainer(
          node,
          before,
          parent,
          parentFragmentInstances
        ), node = node.sibling;
  }
  function insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances) {
    var tag = node.tag;
    if (5 === tag || 6 === tag)
      tag = node.stateNode, before ? parent.insertBefore(tag, before) : parent.appendChild(tag), commitNewChildToFragmentInstances(node, parentFragmentInstances), viewTransitionMutationContext = true;
    else if (4 !== tag && (27 === tag && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode)), node = node.child, null !== node))
      for (insertOrAppendPlacementNode(
        node,
        before,
        parent,
        parentFragmentInstances
      ), node = node.sibling; null !== node; )
        insertOrAppendPlacementNode(
          node,
          before,
          parent,
          parentFragmentInstances
        ), node = node.sibling;
  }
  function commitHostSingletonAcquisition(finishedWork) {
    var singleton = finishedWork.stateNode, props = finishedWork.memoizedProps;
    try {
      for (var type = finishedWork.type, attributes = singleton.attributes; attributes.length; )
        singleton.removeAttributeNode(attributes[0]);
      setInitialProperties(singleton, type, props);
      singleton[internalInstanceKey] = finishedWork;
      singleton[internalPropsKey] = props;
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
  var shouldStartViewTransition = false, appearingViewTransitions = null;
  function trackEnterViewTransitions(placement) {
    if (30 === placement.tag || 0 !== (placement.subtreeFlags & 33554432))
      shouldStartViewTransition = true;
  }
  var viewTransitionCancelableChildren = null;
  function pushViewTransitionCancelableScope() {
    var prevChildren = viewTransitionCancelableChildren;
    viewTransitionCancelableChildren = null;
    return prevChildren;
  }
  var viewTransitionHostInstanceIdx = 0;
  function applyViewTransitionToHostInstances(fiber, name, className, collectMeasurements, stopAtNestedViewTransitions) {
    viewTransitionHostInstanceIdx = 0;
    return applyViewTransitionToHostInstancesRecursive(
      fiber.child,
      name,
      className,
      collectMeasurements,
      stopAtNestedViewTransitions
    );
  }
  function applyViewTransitionToHostInstancesRecursive(child, name, className, collectMeasurements, stopAtNestedViewTransitions) {
    for (var inViewport = false; null !== child; ) {
      if (5 === child.tag) {
        var instance = child.stateNode;
        if (null !== collectMeasurements) {
          var measurement = measureInstance(instance);
          collectMeasurements.push(measurement);
          measurement.view && (inViewport = true);
        } else
          inViewport || measureInstance(instance).view && (inViewport = true);
        shouldStartViewTransition = true;
        applyViewTransitionName(
          instance,
          0 === viewTransitionHostInstanceIdx ? name : name + "_" + viewTransitionHostInstanceIdx,
          className
        );
        viewTransitionHostInstanceIdx++;
      } else if (22 !== child.tag || null === child.memoizedState)
        30 === child.tag && stopAtNestedViewTransitions || applyViewTransitionToHostInstancesRecursive(
          child.child,
          name,
          className,
          collectMeasurements,
          stopAtNestedViewTransitions
        ) && (inViewport = true);
      child = child.sibling;
    }
    return inViewport;
  }
  function restoreViewTransitionOnHostInstances(child, stopAtNestedViewTransitions) {
    for (; null !== child; ) {
      if (5 === child.tag)
        restoreViewTransitionName(child.stateNode, child.memoizedProps);
      else if (22 !== child.tag || null === child.memoizedState)
        30 === child.tag && stopAtNestedViewTransitions || restoreViewTransitionOnHostInstances(
          child.child,
          stopAtNestedViewTransitions
        );
      child = child.sibling;
    }
  }
  function commitAppearingPairViewTransitions(placement) {
    if (0 !== (placement.subtreeFlags & 18874368))
      for (placement = placement.child; null !== placement; ) {
        if (22 !== placement.tag || null === placement.memoizedState) {
          if (commitAppearingPairViewTransitions(placement), 30 === placement.tag && 0 !== (placement.flags & 18874368) && placement.stateNode.paired) {
            var props = placement.memoizedProps;
            if (null == props.name || "auto" === props.name)
              throw Error(formatProdErrorMessage(544));
            var name = props.name;
            props = getViewTransitionClassName(props.default, props.share);
            "none" !== props && (applyViewTransitionToHostInstances(
              placement,
              name,
              props,
              null,
              false
            ) || restoreViewTransitionOnHostInstances(placement.child, false));
          }
        }
        placement = placement.sibling;
      }
  }
  function commitEnterViewTransitions(placement, gesture) {
    if (30 === placement.tag) {
      var state = placement.stateNode, props = placement.memoizedProps, name = getViewTransitionName(props, state), className = getViewTransitionClassName(
        props.default,
        state.paired ? props.share : props.enter
      );
      "none" !== className ? applyViewTransitionToHostInstances(placement, name, className, null, false) ? (commitAppearingPairViewTransitions(placement), state.paired || gesture || scheduleViewTransitionEvent(placement, props.onEnter)) : restoreViewTransitionOnHostInstances(placement.child, false) : commitAppearingPairViewTransitions(placement);
    } else if (0 !== (placement.subtreeFlags & 33554432))
      for (placement = placement.child; null !== placement; )
        commitEnterViewTransitions(placement, gesture), placement = placement.sibling;
    else commitAppearingPairViewTransitions(placement);
  }
  function commitDeletedPairViewTransitions(deletion) {
    if (null !== appearingViewTransitions && 0 !== appearingViewTransitions.size) {
      var pairs = appearingViewTransitions;
      if (0 !== (deletion.subtreeFlags & 18874368))
        for (deletion = deletion.child; null !== deletion; ) {
          if (22 !== deletion.tag || null === deletion.memoizedState) {
            if (30 === deletion.tag && 0 !== (deletion.flags & 18874368)) {
              var props = deletion.memoizedProps, name = props.name;
              if (null != name && "auto" !== name) {
                var pair = pairs.get(name);
                if (void 0 !== pair) {
                  var className = getViewTransitionClassName(
                    props.default,
                    props.share
                  );
                  "none" !== className && (applyViewTransitionToHostInstances(
                    deletion,
                    name,
                    className,
                    null,
                    false
                  ) ? (className = deletion.stateNode, pair.paired = className, className.paired = pair, scheduleViewTransitionEvent(deletion, props.onShare)) : restoreViewTransitionOnHostInstances(deletion.child, false));
                  pairs.delete(name);
                  if (0 === pairs.size) break;
                }
              }
            }
            commitDeletedPairViewTransitions(deletion);
          }
          deletion = deletion.sibling;
        }
    }
  }
  function commitExitViewTransitions(deletion) {
    if (30 === deletion.tag) {
      var props = deletion.memoizedProps, name = getViewTransitionName(props, deletion.stateNode), pair = null !== appearingViewTransitions ? appearingViewTransitions.get(name) : void 0, className = getViewTransitionClassName(
        props.default,
        void 0 !== pair ? props.share : props.exit
      );
      "none" !== className && (applyViewTransitionToHostInstances(deletion, name, className, null, false) ? void 0 !== pair ? (className = deletion.stateNode, pair.paired = className, className.paired = pair, appearingViewTransitions.delete(name), scheduleViewTransitionEvent(deletion, props.onShare)) : scheduleViewTransitionEvent(deletion, props.onExit) : restoreViewTransitionOnHostInstances(deletion.child, false));
      null !== appearingViewTransitions && commitDeletedPairViewTransitions(deletion);
    } else if (0 !== (deletion.subtreeFlags & 33554432))
      for (deletion = deletion.child; null !== deletion; )
        commitExitViewTransitions(deletion), deletion = deletion.sibling;
    else
      null !== appearingViewTransitions && commitDeletedPairViewTransitions(deletion);
  }
  function commitNestedViewTransitions(changedParent) {
    for (changedParent = changedParent.child; null !== changedParent; ) {
      if (30 === changedParent.tag) {
        var props = changedParent.memoizedProps, name = getViewTransitionName(props, changedParent.stateNode);
        props = getViewTransitionClassName(props.default, props.update);
        changedParent.flags &= -5;
        "none" !== props && applyViewTransitionToHostInstances(
          changedParent,
          name,
          props,
          changedParent.memoizedState = [],
          false
        );
      } else
        0 !== (changedParent.subtreeFlags & 33554432) && commitNestedViewTransitions(changedParent);
      changedParent = changedParent.sibling;
    }
  }
  function restorePairedViewTransitions(parent) {
    if (0 !== (parent.subtreeFlags & 18874368))
      for (parent = parent.child; null !== parent; ) {
        if (22 !== parent.tag || null === parent.memoizedState) {
          if (30 === parent.tag && 0 !== (parent.flags & 18874368)) {
            var instance = parent.stateNode;
            null !== instance.paired && (instance.paired = null, restoreViewTransitionOnHostInstances(parent.child, false));
          }
          restorePairedViewTransitions(parent);
        }
        parent = parent.sibling;
      }
  }
  function restoreEnterOrExitViewTransitions(fiber) {
    if (30 === fiber.tag)
      fiber.stateNode.paired = null, restoreViewTransitionOnHostInstances(fiber.child, false), restorePairedViewTransitions(fiber);
    else if (0 !== (fiber.subtreeFlags & 33554432))
      for (fiber = fiber.child; null !== fiber; )
        restoreEnterOrExitViewTransitions(fiber), fiber = fiber.sibling;
    else restorePairedViewTransitions(fiber);
  }
  function restoreNestedViewTransitions(changedParent) {
    for (changedParent = changedParent.child; null !== changedParent; )
      30 === changedParent.tag ? restoreViewTransitionOnHostInstances(changedParent.child, false) : 0 !== (changedParent.subtreeFlags & 33554432) && restoreNestedViewTransitions(changedParent), changedParent = changedParent.sibling;
  }
  function measureViewTransitionHostInstancesRecursive(parentViewTransition, child, newName, oldName, className, previousMeasurements, stopAtNestedViewTransitions) {
    for (var inViewport = false; null !== child; ) {
      if (5 === child.tag) {
        var instance = child.stateNode;
        if (null !== previousMeasurements && viewTransitionHostInstanceIdx < previousMeasurements.length) {
          var previousMeasurement = previousMeasurements[viewTransitionHostInstanceIdx], nextMeasurement = measureInstance(instance);
          if (previousMeasurement.view || nextMeasurement.view) inViewport = true;
          var JSCompiler_temp;
          if (JSCompiler_temp = 0 === (parentViewTransition.flags & 4))
            if (nextMeasurement.clip) JSCompiler_temp = true;
            else {
              JSCompiler_temp = previousMeasurement.rect;
              var newRect = nextMeasurement.rect;
              JSCompiler_temp = JSCompiler_temp.y !== newRect.y || JSCompiler_temp.x !== newRect.x || JSCompiler_temp.height !== newRect.height || JSCompiler_temp.width !== newRect.width;
            }
          JSCompiler_temp && (parentViewTransition.flags |= 4);
          nextMeasurement.abs ? nextMeasurement = !previousMeasurement.abs : (previousMeasurement = previousMeasurement.rect, nextMeasurement = nextMeasurement.rect, nextMeasurement = previousMeasurement.height !== nextMeasurement.height || previousMeasurement.width !== nextMeasurement.width);
          nextMeasurement && (parentViewTransition.flags |= 32);
        } else parentViewTransition.flags |= 32;
        0 !== (parentViewTransition.flags & 4) && applyViewTransitionName(
          instance,
          0 === viewTransitionHostInstanceIdx ? newName : newName + "_" + viewTransitionHostInstanceIdx,
          className
        );
        inViewport && 0 !== (parentViewTransition.flags & 4) || (null === viewTransitionCancelableChildren && (viewTransitionCancelableChildren = []), viewTransitionCancelableChildren.push(
          instance,
          0 === viewTransitionHostInstanceIdx ? oldName : oldName + "_" + viewTransitionHostInstanceIdx,
          child.memoizedProps
        ));
        viewTransitionHostInstanceIdx++;
      } else if (22 !== child.tag || null === child.memoizedState)
        30 === child.tag && stopAtNestedViewTransitions ? parentViewTransition.flags |= child.flags & 32 : measureViewTransitionHostInstancesRecursive(
          parentViewTransition,
          child.child,
          newName,
          oldName,
          className,
          previousMeasurements,
          stopAtNestedViewTransitions
        ) && (inViewport = true);
      child = child.sibling;
    }
    return inViewport;
  }
  function measureNestedViewTransitions(changedParent, gesture) {
    for (changedParent = changedParent.child; null !== changedParent; ) {
      if (30 === changedParent.tag) {
        var props = changedParent.memoizedProps, state = changedParent.stateNode, name = getViewTransitionName(props, state), className = getViewTransitionClassName(props.default, props.update);
        var previousMeasurements;
        previousMeasurements = changedParent.memoizedState, changedParent.memoizedState = null;
        state = changedParent;
        var child = changedParent.child;
        viewTransitionHostInstanceIdx = 0;
        name = measureViewTransitionHostInstancesRecursive(
          state,
          child,
          name,
          name,
          className,
          previousMeasurements,
          false
        );
        0 !== (changedParent.flags & 4) && name && scheduleViewTransitionEvent(changedParent, props.onUpdate);
      } else
        0 !== (changedParent.subtreeFlags & 33554432) && measureNestedViewTransitions(changedParent);
      changedParent = changedParent.sibling;
    }
  }
  var offscreenSubtreeIsHidden = false, offscreenSubtreeWasHidden = false, offscreenDirectParentIsHidden = false, needsFormReset = false, PossiblyWeakSet = "function" === typeof WeakSet ? WeakSet : Set, nextEffect = null, viewTransitionContextChanged = false, inUpdateViewTransition = false, rootViewTransitionAffected = false, rootViewTransitionNameCanceled = false;
  function commitBeforeMutationEffects(root2, firstChild, committedLanes) {
    root2 = root2.containerInfo;
    eventsEnabled = _enabled;
    root2 = getActiveElementDeep(root2);
    if (hasSelectionCapabilities(root2)) {
      if ("selectionStart" in root2)
        var JSCompiler_temp = {
          start: root2.selectionStart,
          end: root2.selectionEnd
        };
      else
        a: {
          JSCompiler_temp = (JSCompiler_temp = root2.ownerDocument) && JSCompiler_temp.defaultView || window;
          var selection = JSCompiler_temp.getSelection && JSCompiler_temp.getSelection();
          if (selection && 0 !== selection.rangeCount) {
            JSCompiler_temp = selection.anchorNode;
            var anchorOffset = selection.anchorOffset, focusNode = selection.focusNode;
            selection = selection.focusOffset;
            try {
              JSCompiler_temp.nodeType, focusNode.nodeType;
            } catch (e$21) {
              JSCompiler_temp = null;
              break a;
            }
            var length = 0, start = -1, end = -1, indexWithinAnchor = 0, indexWithinFocus = 0, node = root2, parentNode = null;
            b: for (; ; ) {
              for (var next; ; ) {
                node !== JSCompiler_temp || 0 !== anchorOffset && 3 !== node.nodeType || (start = length + anchorOffset);
                node !== focusNode || 0 !== selection && 3 !== node.nodeType || (end = length + selection);
                3 === node.nodeType && (length += node.nodeValue.length);
                if (null === (next = node.firstChild)) break;
                parentNode = node;
                node = next;
              }
              for (; ; ) {
                if (node === root2) break b;
                parentNode === JSCompiler_temp && ++indexWithinAnchor === anchorOffset && (start = length);
                parentNode === focusNode && ++indexWithinFocus === selection && (end = length);
                if (null !== (next = node.nextSibling)) break;
                node = parentNode;
                parentNode = node.parentNode;
              }
              node = next;
            }
            JSCompiler_temp = -1 === start || -1 === end ? null : { start, end };
          } else JSCompiler_temp = null;
        }
      JSCompiler_temp = JSCompiler_temp || { start: 0, end: 0 };
    } else JSCompiler_temp = null;
    selectionInformation = { focusedElem: root2, selectionRange: JSCompiler_temp };
    _enabled = false;
    committedLanes = (committedLanes & 335544064) === committedLanes;
    nextEffect = firstChild;
    for (firstChild = committedLanes ? 9270 : 1024; null !== nextEffect; ) {
      root2 = nextEffect;
      if (committedLanes && (JSCompiler_temp = root2.deletions, null !== JSCompiler_temp))
        for (anchorOffset = 0; anchorOffset < JSCompiler_temp.length; anchorOffset++)
          committedLanes && commitExitViewTransitions(JSCompiler_temp[anchorOffset]);
      if (null === root2.alternate && 0 !== (root2.flags & 2))
        committedLanes && trackEnterViewTransitions(root2), commitBeforeMutationEffects_complete(committedLanes);
      else {
        if (22 === root2.tag) {
          if (JSCompiler_temp = root2.alternate, null !== root2.memoizedState) {
            null !== JSCompiler_temp && null === JSCompiler_temp.memoizedState && committedLanes && commitExitViewTransitions(JSCompiler_temp);
            commitBeforeMutationEffects_complete(committedLanes);
            continue;
          } else if (null !== JSCompiler_temp && null !== JSCompiler_temp.memoizedState) {
            committedLanes && trackEnterViewTransitions(root2);
            commitBeforeMutationEffects_complete(committedLanes);
            continue;
          }
        }
        JSCompiler_temp = root2.child;
        0 !== (root2.subtreeFlags & firstChild) && null !== JSCompiler_temp ? (JSCompiler_temp.return = root2, nextEffect = JSCompiler_temp) : (committedLanes && commitNestedViewTransitions(root2), commitBeforeMutationEffects_complete(committedLanes));
      }
    }
    appearingViewTransitions = null;
  }
  function commitBeforeMutationEffects_complete(isViewTransitionEligible$jscomp$0) {
    for (; null !== nextEffect; ) {
      var fiber = nextEffect, isViewTransitionEligible = isViewTransitionEligible$jscomp$0, current = fiber.alternate, flags = fiber.flags;
      switch (fiber.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (0 !== (flags & 1024) && null !== current) {
            isViewTransitionEligible = void 0;
            flags = current.memoizedProps;
            current = current.memoizedState;
            var instance = fiber.stateNode;
            try {
              var resolvedPrevProps = resolveClassComponentProps(
                fiber.type,
                flags
              );
              isViewTransitionEligible = instance.getSnapshotBeforeUpdate(
                resolvedPrevProps,
                current
              );
              instance.__reactInternalSnapshotBeforeUpdate = isViewTransitionEligible;
            } catch (error) {
              captureCommitPhaseError(fiber, fiber.return, error);
            }
          }
          break;
        case 3:
          if (0 !== (flags & 1024)) {
            if (current = fiber.stateNode.containerInfo, isViewTransitionEligible = current.nodeType, 9 === isViewTransitionEligible)
              clearContainerSparingly(current);
            else if (1 === isViewTransitionEligible)
              switch (current.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  clearContainerSparingly(current);
                  break;
                default:
                  current.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          isViewTransitionEligible && null !== current && (isViewTransitionEligible = getViewTransitionName(
            current.memoizedProps,
            current.stateNode
          ), flags = fiber.memoizedProps, flags = getViewTransitionClassName(flags.default, flags.update), "none" !== flags && applyViewTransitionToHostInstances(
            current,
            isViewTransitionEligible,
            flags,
            current.memoizedState = [],
            true
          ));
          break;
        default:
          if (0 !== (flags & 1024)) throw Error(formatProdErrorMessage(163));
      }
      current = fiber.sibling;
      if (null !== current) {
        current.return = fiber.return;
        nextEffect = current;
        break;
      }
      nextEffect = fiber.return;
    }
  }
  function commitLayoutEffectOnFiber(finishedRoot, current, finishedWork) {
    var flags = finishedWork.flags;
    switch (finishedWork.tag) {
      case 0:
      case 11:
      case 15:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        flags & 4 && commitHookEffectListMount(5, finishedWork);
        break;
      case 1:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        if (flags & 4)
          if (finishedRoot = finishedWork.stateNode, null === current)
            try {
              finishedRoot.componentDidMount();
            } catch (error) {
              captureCommitPhaseError(finishedWork, finishedWork.return, error);
            }
          else {
            var prevProps = resolveClassComponentProps(
              finishedWork.type,
              current.memoizedProps
            );
            current = current.memoizedState;
            try {
              finishedRoot.componentDidUpdate(
                prevProps,
                current,
                finishedRoot.__reactInternalSnapshotBeforeUpdate
              );
            } catch (error$146) {
              captureCommitPhaseError(
                finishedWork,
                finishedWork.return,
                error$146
              );
            }
          }
        flags & 64 && commitClassCallbacks(finishedWork);
        flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
        break;
      case 3:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        if (flags & 64 && (finishedRoot = finishedWork.updateQueue, null !== finishedRoot)) {
          current = null;
          if (null !== finishedWork.child)
            switch (finishedWork.child.tag) {
              case 27:
              case 5:
                current = finishedWork.child.stateNode;
                break;
              case 1:
                current = finishedWork.child.stateNode;
            }
          try {
            commitCallbacks(finishedRoot, current);
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        }
        break;
      case 27:
        null === current && flags & 4 && commitHostSingletonAcquisition(finishedWork);
      case 26:
      case 5:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        null === current && flags & 4 && commitHostMount(finishedWork);
        flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
        break;
      case 12:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        break;
      case 31:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
        break;
      case 13:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
        flags & 64 && (finishedRoot = finishedWork.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot && (finishedWork = retryDehydratedSuspenseBoundary.bind(
          null,
          finishedWork
        ), registerSuspenseInstanceRetry(finishedRoot, finishedWork))));
        break;
      case 22:
        flags = null !== finishedWork.memoizedState || offscreenSubtreeIsHidden;
        if (!flags) {
          var newOffscreenSubtreeWasHidden = null !== current && null !== current.memoizedState || offscreenSubtreeWasHidden;
          current = offscreenSubtreeIsHidden;
          prevProps = offscreenSubtreeWasHidden;
          offscreenSubtreeIsHidden = flags;
          (offscreenSubtreeWasHidden = newOffscreenSubtreeWasHidden) && !prevProps ? (flags = 2, 0 !== (finishedWork.subtreeFlags & 8772) && (flags |= 1), recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            flags
          )) : recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
          offscreenSubtreeIsHidden = current;
          offscreenSubtreeWasHidden = prevProps;
        }
        break;
      case 30:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
        break;
      case 7:
        flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
      default:
        recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
    }
  }
  function hideOrUnhideAllChildren(parentFiber, isHidden) {
    for (parentFiber = parentFiber.child; null !== parentFiber; )
      hideOrUnhideAllChildrenOnFiber(parentFiber, isHidden), parentFiber = parentFiber.sibling;
  }
  function hideOrUnhideAllChildrenOnFiber(fiber, isHidden) {
    switch (fiber.tag) {
      case 5:
      case 26:
        try {
          var instance = fiber.stateNode;
          if (isHidden) {
            var style2 = instance.style;
            "function" === typeof style2.setProperty ? style2.setProperty("display", "none", "important") : style2.display = "none";
          } else {
            var instance$jscomp$0 = fiber.stateNode, styleProp = fiber.memoizedProps.style, display = void 0 !== styleProp && null !== styleProp && styleProp.hasOwnProperty("display") ? styleProp.display : null;
            instance$jscomp$0.style.display = null == display || "boolean" === typeof display ? "" : ("" + display).trim();
          }
        } catch (error) {
          captureCommitPhaseError(fiber, fiber.return, error);
        }
        hideOrUnhideNearestPortals(fiber, isHidden);
        break;
      case 6:
        try {
          fiber.stateNode.nodeValue = isHidden ? "" : fiber.memoizedProps, viewTransitionMutationContext = true;
        } catch (error) {
          captureCommitPhaseError(fiber, fiber.return, error);
        }
        break;
      case 18:
        try {
          var instance$jscomp$1 = fiber.stateNode;
          isHidden ? hideOrUnhideDehydratedBoundary(instance$jscomp$1, true) : hideOrUnhideDehydratedBoundary(fiber.stateNode, false);
        } catch (error) {
          captureCommitPhaseError(fiber, fiber.return, error);
        }
        break;
      case 22:
      case 23:
        null === fiber.memoizedState && hideOrUnhideAllChildren(fiber, isHidden);
        break;
      default:
        hideOrUnhideAllChildren(fiber, isHidden);
    }
  }
  function hideOrUnhideNearestPortals(parentFiber, isHidden$jscomp$0) {
    if (parentFiber.subtreeFlags & 67108864)
      for (parentFiber = parentFiber.child; null !== parentFiber; ) {
        a: {
          var fiber = parentFiber, isHidden = isHidden$jscomp$0;
          switch (fiber.tag) {
            case 4:
              hideOrUnhideAllChildrenOnFiber(fiber, isHidden);
              break a;
            case 22:
              null === fiber.memoizedState && hideOrUnhideNearestPortals(fiber, isHidden);
              break a;
            default:
              hideOrUnhideNearestPortals(fiber, isHidden);
          }
        }
        parentFiber = parentFiber.sibling;
      }
  }
  function detachFiberAfterEffects(fiber) {
    var alternate = fiber.alternate;
    null !== alternate && (fiber.alternate = null, detachFiberAfterEffects(alternate));
    fiber.child = null;
    fiber.deletions = null;
    fiber.sibling = null;
    5 === fiber.tag && (alternate = fiber.stateNode, null !== alternate && detachDeletedInstance(alternate));
    fiber.stateNode = null;
    fiber.return = null;
    fiber.dependencies = null;
    fiber.memoizedProps = null;
    fiber.memoizedState = null;
    fiber.pendingProps = null;
    fiber.stateNode = null;
    fiber.updateQueue = null;
  }
  var hostParent = null, hostParentIsContainer = false;
  function recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, parent) {
    for (parent = parent.child; null !== parent; )
      commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, parent), parent = parent.sibling;
  }
  function commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, deletedFiber) {
    if (injectedHook && "function" === typeof injectedHook.onCommitFiberUnmount)
      try {
        injectedHook.onCommitFiberUnmount(rendererID, deletedFiber);
      } catch (err) {
      }
    switch (deletedFiber.tag) {
      case 26:
        offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        deletedFiber.memoizedState ? deletedFiber.memoizedState.count-- : deletedFiber.stateNode && !offscreenSubtreeWasHidden && (deletedFiber = deletedFiber.stateNode, deletedFiber.parentNode.removeChild(deletedFiber));
        break;
      case 27:
        offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
        commitFragmentInstanceDeletionEffects(deletedFiber);
        var prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer;
        isSingletonScope(deletedFiber.type) && (hostParent = deletedFiber.stateNode, hostParentIsContainer = false);
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        releaseSingletonInstance(
          deletedFiber.stateNode,
          deletedFiber.type,
          deletedFiber.memoizedProps
        );
        hostParent = prevHostParent;
        hostParentIsContainer = prevHostParentIsContainer;
        break;
      case 5:
        offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor), commitFragmentInstanceDeletionEffects(deletedFiber);
      case 6:
        6 === deletedFiber.tag && commitFragmentInstanceDeletionEffects(deletedFiber);
        prevHostParent = hostParent;
        prevHostParentIsContainer = hostParentIsContainer;
        hostParent = null;
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        hostParent = prevHostParent;
        hostParentIsContainer = prevHostParentIsContainer;
        if (null !== hostParent)
          if (hostParentIsContainer)
            try {
              (9 === hostParent.nodeType ? hostParent.body : "HTML" === hostParent.nodeName ? hostParent.ownerDocument.body : hostParent).removeChild(deletedFiber.stateNode), viewTransitionMutationContext = true;
            } catch (error) {
              captureCommitPhaseError(
                deletedFiber,
                nearestMountedAncestor,
                error
              );
            }
          else
            try {
              hostParent.removeChild(deletedFiber.stateNode), viewTransitionMutationContext = true;
            } catch (error) {
              captureCommitPhaseError(
                deletedFiber,
                nearestMountedAncestor,
                error
              );
            }
        break;
      case 18:
        null !== hostParent && (hostParentIsContainer ? (finishedRoot = hostParent, clearHydrationBoundary(
          9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot,
          deletedFiber.stateNode
        ), retryIfBlockedOn(finishedRoot)) : clearHydrationBoundary(hostParent, deletedFiber.stateNode));
        break;
      case 4:
        prevHostParent = hostParent;
        prevHostParentIsContainer = hostParentIsContainer;
        hostParent = deletedFiber.stateNode.containerInfo;
        hostParentIsContainer = true;
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        hostParent = prevHostParent;
        hostParentIsContainer = prevHostParentIsContainer;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        commitHookEffectListUnmount(2, deletedFiber, nearestMountedAncestor);
        offscreenSubtreeWasHidden || commitHookEffectListUnmount(4, deletedFiber, nearestMountedAncestor);
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        break;
      case 1:
        offscreenSubtreeWasHidden || (safelyDetachRef(deletedFiber, nearestMountedAncestor), prevHostParent = deletedFiber.stateNode, "function" === typeof prevHostParent.componentWillUnmount && safelyCallComponentWillUnmount(
          deletedFiber,
          nearestMountedAncestor,
          prevHostParent
        ));
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        break;
      case 21:
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        break;
      case 22:
        offscreenSubtreeWasHidden = (prevHostParent = offscreenSubtreeWasHidden) || null !== deletedFiber.memoizedState;
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        offscreenSubtreeWasHidden = prevHostParent;
        break;
      case 30:
        safelyDetachRef(deletedFiber, nearestMountedAncestor);
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        break;
      case 7:
        offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        break;
      default:
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
    }
  }
  function commitActivityHydrationCallbacks(finishedRoot, finishedWork) {
    if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot))) {
      finishedRoot = finishedRoot.dehydrated;
      try {
        retryIfBlockedOn(finishedRoot);
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
    }
  }
  function commitSuspenseHydrationCallbacks(finishedRoot, finishedWork) {
    if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot))))
      try {
        retryIfBlockedOn(finishedRoot);
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
  }
  function getRetryCache(finishedWork) {
    switch (finishedWork.tag) {
      case 31:
      case 13:
      case 19:
        var retryCache = finishedWork.stateNode;
        null === retryCache && (retryCache = finishedWork.stateNode = new PossiblyWeakSet());
        return retryCache;
      case 22:
        return finishedWork = finishedWork.stateNode, retryCache = finishedWork._retryCache, null === retryCache && (retryCache = finishedWork._retryCache = new PossiblyWeakSet()), retryCache;
      default:
        throw Error(formatProdErrorMessage(435, finishedWork.tag));
    }
  }
  function attachSuspenseRetryListeners(finishedWork, wakeables) {
    var retryCache = getRetryCache(finishedWork);
    wakeables.forEach(function(wakeable) {
      if (!retryCache.has(wakeable)) {
        retryCache.add(wakeable);
        var retry = resolveRetryWakeable.bind(null, finishedWork, wakeable);
        wakeable.then(retry, retry);
      }
    });
  }
  function recursivelyTraverseMutationEffects(root$jscomp$0, parentFiber, lanes) {
    var deletions = parentFiber.deletions;
    if (null !== deletions)
      for (var i = 0; i < deletions.length; i++) {
        var childToDelete = deletions[i], root2 = root$jscomp$0, returnFiber = parentFiber, parent = returnFiber;
        a: for (; null !== parent; ) {
          switch (parent.tag) {
            case 27:
              if (isSingletonScope(parent.type)) {
                hostParent = parent.stateNode;
                hostParentIsContainer = false;
                break a;
              }
              break;
            case 5:
              hostParent = parent.stateNode;
              hostParentIsContainer = false;
              break a;
            case 3:
            case 4:
              hostParent = parent.stateNode.containerInfo;
              hostParentIsContainer = true;
              break a;
          }
          parent = parent.return;
        }
        if (null === hostParent) throw Error(formatProdErrorMessage(160));
        commitDeletionEffectsOnFiber(root2, returnFiber, childToDelete);
        hostParent = null;
        hostParentIsContainer = false;
        root2 = childToDelete.alternate;
        null !== root2 && (root2.return = null);
        childToDelete.return = null;
      }
    if (parentFiber.subtreeFlags & 13886)
      for (parentFiber = parentFiber.child; null !== parentFiber; )
        commitMutationEffectsOnFiber(parentFiber, root$jscomp$0, lanes), parentFiber = parentFiber.sibling;
  }
  var currentHoistableRoot = null;
  function commitMutationEffectsOnFiber(finishedWork, root2, lanes) {
    var current = finishedWork.alternate, flags = finishedWork.flags;
    switch (finishedWork.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (flags & 4 && (current = finishedWork.updateQueue, current = null !== current ? current.events : null, null !== current))
          for (var ii = 0; ii < current.length; ii++) {
            var _eventPayloads$ii2 = current[ii];
            _eventPayloads$ii2.ref.impl = _eventPayloads$ii2.nextImpl;
          }
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        commitReconciliationEffects(finishedWork);
        flags & 4 && (commitHookEffectListUnmount(3, finishedWork, finishedWork.return), commitHookEffectListMount(3, finishedWork), commitHookEffectListUnmount(5, finishedWork, finishedWork.return));
        break;
      case 1:
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        commitReconciliationEffects(finishedWork);
        flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
        flags & 64 && offscreenSubtreeIsHidden && (finishedWork = finishedWork.updateQueue, null !== finishedWork && (root2 = finishedWork.callbacks, null !== root2 && (lanes = finishedWork.shared.hiddenCallbacks, finishedWork.shared.hiddenCallbacks = null === lanes ? root2 : lanes.concat(root2))));
        break;
      case 26:
        ii = currentHoistableRoot;
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        commitReconciliationEffects(finishedWork);
        flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
        if (flags & 4)
          if (flags = null !== current ? current.memoizedState : null, lanes = finishedWork.memoizedState, null === current)
            if (null === lanes)
              if (null === finishedWork.stateNode)
                if (offscreenSubtreeIsHidden)
                  finishedWork.stateNode = createHoistableInstance(
                    finishedWork.type,
                    finishedWork.memoizedProps,
                    root2.containerInfo,
                    finishedWork
                  );
                else {
                  a: {
                    root2 = finishedWork.type;
                    lanes = finishedWork.memoizedProps;
                    flags = ii.ownerDocument || ii;
                    b: switch (root2) {
                      case "title":
                        current = flags.getElementsByTagName("title")[0];
                        if (!current || current[internalHoistableMarker] || current[internalInstanceKey] || "http://www.w3.org/2000/svg" === current.namespaceURI || current.hasAttribute("itemprop"))
                          current = flags.createElement(root2), flags.head.insertBefore(
                            current,
                            flags.querySelector("head > title")
                          );
                        setInitialProperties(current, root2, lanes);
                        current[internalInstanceKey] = finishedWork;
                        markNodeAsHoistable(current);
                        root2 = current;
                        break a;
                      case "link":
                        if (ii = getHydratableHoistableCache(
                          "link",
                          "href",
                          flags
                        ).get(root2 + (lanes.href || ""))) {
                          for (_eventPayloads$ii2 = 0; _eventPayloads$ii2 < ii.length; _eventPayloads$ii2++)
                            if (current = ii[_eventPayloads$ii2], current.getAttribute("href") === (null == lanes.href || "" === lanes.href ? null : lanes.href) && current.getAttribute("rel") === (null == lanes.rel ? null : lanes.rel) && current.getAttribute("title") === (null == lanes.title ? null : lanes.title) && current.getAttribute("crossorigin") === (null == lanes.crossOrigin ? null : lanes.crossOrigin)) {
                              ii.splice(_eventPayloads$ii2, 1);
                              break b;
                            }
                        }
                        current = flags.createElement(root2);
                        setInitialProperties(current, root2, lanes);
                        flags.head.appendChild(current);
                        break;
                      case "meta":
                        if (ii = getHydratableHoistableCache(
                          "meta",
                          "content",
                          flags
                        ).get(root2 + (lanes.content || ""))) {
                          for (_eventPayloads$ii2 = 0; _eventPayloads$ii2 < ii.length; _eventPayloads$ii2++)
                            if (current = ii[_eventPayloads$ii2], current.getAttribute("content") === (null == lanes.content ? null : "" + lanes.content) && current.getAttribute("name") === (null == lanes.name ? null : lanes.name) && current.getAttribute("property") === (null == lanes.property ? null : lanes.property) && current.getAttribute("http-equiv") === (null == lanes.httpEquiv ? null : lanes.httpEquiv) && current.getAttribute("charset") === (null == lanes.charSet ? null : lanes.charSet)) {
                              ii.splice(_eventPayloads$ii2, 1);
                              break b;
                            }
                        }
                        current = flags.createElement(root2);
                        setInitialProperties(current, root2, lanes);
                        flags.head.appendChild(current);
                        break;
                      default:
                        throw Error(formatProdErrorMessage(468, root2));
                    }
                    current[internalInstanceKey] = finishedWork;
                    markNodeAsHoistable(current);
                    root2 = current;
                  }
                  finishedWork.stateNode = root2;
                }
              else
                offscreenSubtreeIsHidden || mountHoistable(ii, finishedWork.type, finishedWork.stateNode);
            else
              finishedWork.stateNode = acquireResource(
                ii,
                lanes,
                finishedWork.memoizedProps
              );
          else
            flags !== lanes ? (null === flags ? (root2 = current.stateNode, null === root2 || offscreenSubtreeWasHidden || root2.parentNode.removeChild(root2)) : flags.count--, null === lanes ? offscreenSubtreeIsHidden || mountHoistable(ii, finishedWork.type, finishedWork.stateNode) : acquireResource(ii, lanes, finishedWork.memoizedProps)) : null === lanes && null !== finishedWork.stateNode && commitHostUpdate(
              finishedWork,
              finishedWork.memoizedProps,
              current.memoizedProps
            );
        break;
      case 27:
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        commitReconciliationEffects(finishedWork);
        flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
        null !== current && flags & 4 && commitHostUpdate(
          finishedWork,
          finishedWork.memoizedProps,
          current.memoizedProps
        );
        break;
      case 5:
        ii = offscreenDirectParentIsHidden;
        offscreenDirectParentIsHidden = false;
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        offscreenDirectParentIsHidden = ii;
        commitReconciliationEffects(finishedWork);
        flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
        if (finishedWork.flags & 32) {
          root2 = finishedWork.stateNode;
          try {
            setTextContent(root2, ""), viewTransitionMutationContext = true;
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        }
        flags & 4 && null != finishedWork.stateNode && (root2 = finishedWork.memoizedProps, commitHostUpdate(
          finishedWork,
          root2,
          null !== current ? current.memoizedProps : root2
        ));
        flags & 1024 && (needsFormReset = true);
        break;
      case 6:
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        commitReconciliationEffects(finishedWork);
        if (flags & 4) {
          if (null === finishedWork.stateNode)
            throw Error(formatProdErrorMessage(162));
          root2 = finishedWork.memoizedProps;
          lanes = finishedWork.stateNode;
          try {
            lanes.nodeValue = root2, viewTransitionMutationContext = true;
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        }
        break;
      case 3:
        viewTransitionMutationContext = false;
        tagCaches = null;
        ii = currentHoistableRoot;
        currentHoistableRoot = getHoistableRoot(root2.containerInfo);
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        currentHoistableRoot = ii;
        commitReconciliationEffects(finishedWork);
        if (flags & 4 && null !== current && current.memoizedState.isDehydrated)
          try {
            retryIfBlockedOn(root2.containerInfo);
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        needsFormReset && (needsFormReset = false, recursivelyResetForms(finishedWork));
        viewTransitionMutationContext = false;
        break;
      case 4:
        flags = offscreenDirectParentIsHidden;
        offscreenDirectParentIsHidden = offscreenSubtreeIsHidden;
        current = pushMutationContext();
        ii = currentHoistableRoot;
        currentHoistableRoot = getHoistableRoot(
          finishedWork.stateNode.containerInfo
        );
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        commitReconciliationEffects(finishedWork);
        currentHoistableRoot = ii;
        viewTransitionMutationContext && inUpdateViewTransition && (rootViewTransitionAffected = true);
        viewTransitionMutationContext = current;
        offscreenDirectParentIsHidden = flags;
        break;
      case 12:
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        commitReconciliationEffects(finishedWork);
        break;
      case 31:
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        commitReconciliationEffects(finishedWork);
        flags & 4 && (root2 = finishedWork.updateQueue, null !== root2 && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root2)));
        break;
      case 13:
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        commitReconciliationEffects(finishedWork);
        finishedWork.child.flags & 8192 && null !== finishedWork.memoizedState !== (null !== current && null !== current.memoizedState) && (globalMostRecentFallbackTime = now());
        flags & 4 && (root2 = finishedWork.updateQueue, null !== root2 && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root2)));
        break;
      case 22:
        ii = null !== finishedWork.memoizedState;
        _eventPayloads$ii2 = null !== current && null !== current.memoizedState;
        var prevOffscreenSubtreeIsHidden = offscreenSubtreeIsHidden, prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden, prevOffscreenDirectParentIsHidden$166 = offscreenDirectParentIsHidden;
        offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden || ii;
        offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden$166 || ii;
        offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden || _eventPayloads$ii2;
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
        offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden$166;
        offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden;
        commitReconciliationEffects(finishedWork);
        flags & 8192 && (root2 = finishedWork.stateNode, root2._visibility = ii ? root2._visibility & -2 : root2._visibility | 1, !ii || null === current || _eventPayloads$ii2 || offscreenSubtreeIsHidden || offscreenSubtreeWasHidden || (root2 = _eventPayloads$ii2 || offscreenSubtreeWasHidden, lanes = offscreenSubtreeIsHidden, current = offscreenSubtreeWasHidden, offscreenSubtreeIsHidden = ii || offscreenSubtreeIsHidden, offscreenSubtreeWasHidden = root2, recursivelyTraverseDisappearLayoutEffects(finishedWork, 2), offscreenSubtreeIsHidden = lanes, offscreenSubtreeWasHidden = current), !ii && offscreenDirectParentIsHidden || hideOrUnhideAllChildren(finishedWork, ii));
        flags & 4 && (root2 = finishedWork.updateQueue, null !== root2 && (lanes = root2.retryQueue, null !== lanes && (root2.retryQueue = null, attachSuspenseRetryListeners(finishedWork, lanes))));
        break;
      case 19:
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        commitReconciliationEffects(finishedWork);
        flags & 4 && (root2 = finishedWork.updateQueue, null !== root2 && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root2)));
        break;
      case 30:
        flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
        flags = pushMutationContext();
        ii = inUpdateViewTransition;
        _eventPayloads$ii2 = (lanes & 335544064) === lanes;
        prevOffscreenSubtreeIsHidden = finishedWork.memoizedProps;
        inUpdateViewTransition = _eventPayloads$ii2 && "none" !== getViewTransitionClassName(
          prevOffscreenSubtreeIsHidden.default,
          prevOffscreenSubtreeIsHidden.update
        );
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
        commitReconciliationEffects(finishedWork);
        _eventPayloads$ii2 && null !== current && viewTransitionMutationContext && (finishedWork.flags |= 4);
        inUpdateViewTransition = ii;
        viewTransitionMutationContext = flags;
        break;
      case 21:
        break;
      case 7:
        flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return)), current && null !== current.stateNode && (current.stateNode._fragmentFiber = finishedWork);
      default:
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork);
    }
  }
  function commitReconciliationEffects(finishedWork) {
    var flags = finishedWork.flags;
    if (flags & 2) {
      try {
        for (var hostParentFiber, parentFiber = finishedWork.return; null !== parentFiber; ) {
          if (isHostParent(parentFiber)) {
            hostParentFiber = parentFiber;
            break;
          }
          parentFiber = parentFiber.return;
        }
        parentFiber = null;
        for (var parent = finishedWork.return; null !== parent; ) {
          if (isFragmentInstanceParent(parent)) {
            var fragmentInstance = parent.stateNode;
            null === parentFiber ? parentFiber = [fragmentInstance] : parentFiber.push(fragmentInstance);
          }
          if (isFragmentInstanceHostBoundary(parent)) break;
          parent = parent.return;
        }
        var JSCompiler_inline_result = parentFiber;
        if (null == hostParentFiber) throw Error(formatProdErrorMessage(160));
        switch (hostParentFiber.tag) {
          case 27:
            var parent$jscomp$0 = hostParentFiber.stateNode, before = getHostSibling(finishedWork);
            insertOrAppendPlacementNode(
              finishedWork,
              before,
              parent$jscomp$0,
              JSCompiler_inline_result
            );
            break;
          case 5:
            var parent$149 = hostParentFiber.stateNode;
            hostParentFiber.flags & 32 && (setTextContent(parent$149, ""), hostParentFiber.flags &= -33);
            var before$150 = getHostSibling(finishedWork);
            insertOrAppendPlacementNode(
              finishedWork,
              before$150,
              parent$149,
              JSCompiler_inline_result
            );
            break;
          case 3:
          case 4:
            var parent$151 = hostParentFiber.stateNode.containerInfo, before$152 = getHostSibling(finishedWork);
            insertOrAppendPlacementNodeIntoContainer(
              finishedWork,
              before$152,
              parent$151,
              JSCompiler_inline_result
            );
            break;
          default:
            throw Error(formatProdErrorMessage(161));
        }
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
      finishedWork.flags &= -3;
    }
    flags & 4096 && (finishedWork.flags &= -4097);
  }
  function recursivelyResetForms(parentFiber) {
    if (parentFiber.subtreeFlags & 1024)
      for (parentFiber = parentFiber.child; null !== parentFiber; ) {
        var fiber = parentFiber;
        recursivelyResetForms(fiber);
        5 === fiber.tag && fiber.flags & 1024 && (fiber = fiber.stateNode, _enabled = true, fiber.reset(), _enabled = false);
        parentFiber = parentFiber.sibling;
      }
  }
  function recursivelyTraverseAfterMutationEffects(root2, parentFiber) {
    if (parentFiber.subtreeFlags & 9270)
      for (parentFiber = parentFiber.child; null !== parentFiber; )
        commitAfterMutationEffectsOnFiber(parentFiber, root2), parentFiber = parentFiber.sibling;
    else measureNestedViewTransitions(parentFiber);
  }
  function commitAfterMutationEffectsOnFiber(finishedWork, root2) {
    var current = finishedWork.alternate;
    if (null === current) commitEnterViewTransitions(finishedWork, false);
    else
      switch (finishedWork.tag) {
        case 3:
          rootViewTransitionNameCanceled = viewTransitionContextChanged = false;
          pushViewTransitionCancelableScope();
          recursivelyTraverseAfterMutationEffects(root2, finishedWork);
          if (!viewTransitionContextChanged && !rootViewTransitionAffected) {
            finishedWork = viewTransitionCancelableChildren;
            if (null !== finishedWork)
              for (var i = 0; i < finishedWork.length; i += 3) {
                current = finishedWork[i];
                var oldName = finishedWork[i + 1];
                restoreViewTransitionName(current, finishedWork[i + 2]);
                current = current.ownerDocument.documentElement;
                null !== current && current.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + oldName + ")"
                  }
                );
              }
            finishedWork = root2.containerInfo;
            finishedWork = 9 === finishedWork.nodeType ? finishedWork.documentElement : finishedWork.ownerDocument.documentElement;
            null !== finishedWork && "" === finishedWork.style.viewTransitionName && (finishedWork.style.viewTransitionName = "none", finishedWork.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), finishedWork.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            ));
            rootViewTransitionNameCanceled = true;
          }
          viewTransitionCancelableChildren = null;
          break;
        case 5:
          recursivelyTraverseAfterMutationEffects(root2, finishedWork);
          break;
        case 4:
          i = viewTransitionContextChanged;
          viewTransitionContextChanged = false;
          recursivelyTraverseAfterMutationEffects(root2, finishedWork);
          viewTransitionContextChanged && (rootViewTransitionAffected = true);
          viewTransitionContextChanged = i;
          break;
        case 22:
          null === finishedWork.memoizedState && (null !== current.memoizedState ? commitEnterViewTransitions(finishedWork, false) : recursivelyTraverseAfterMutationEffects(root2, finishedWork));
          break;
        case 30:
          i = viewTransitionContextChanged;
          oldName = pushViewTransitionCancelableScope();
          viewTransitionContextChanged = false;
          recursivelyTraverseAfterMutationEffects(root2, finishedWork);
          viewTransitionContextChanged && (finishedWork.flags |= 4);
          var props = finishedWork.memoizedProps, state = finishedWork.stateNode;
          root2 = getViewTransitionName(props, state);
          state = getViewTransitionName(current.memoizedProps, state);
          var className = getViewTransitionClassName(props.default, props.update);
          "none" === className ? root2 = false : (props = current.memoizedState, current.memoizedState = null, current = finishedWork.child, viewTransitionHostInstanceIdx = 0, root2 = measureViewTransitionHostInstancesRecursive(
            finishedWork,
            current,
            root2,
            state,
            className,
            props,
            true
          ), viewTransitionHostInstanceIdx !== (null === props ? 0 : props.length) && (finishedWork.flags |= 32));
          0 !== (finishedWork.flags & 4) && root2 ? (scheduleViewTransitionEvent(
            finishedWork,
            finishedWork.memoizedProps.onUpdate
          ), viewTransitionCancelableChildren = oldName) : null !== oldName && (oldName.push.apply(oldName, viewTransitionCancelableChildren), viewTransitionCancelableChildren = oldName);
          viewTransitionContextChanged = 0 !== (finishedWork.flags & 32) ? true : i;
          break;
        default:
          recursivelyTraverseAfterMutationEffects(root2, finishedWork);
      }
  }
  function recursivelyTraverseLayoutEffects(root2, parentFiber) {
    if (parentFiber.subtreeFlags & 8772)
      for (parentFiber = parentFiber.child; null !== parentFiber; )
        commitLayoutEffectOnFiber(root2, parentFiber.alternate, parentFiber), parentFiber = parentFiber.sibling;
  }
  function recursivelyTraverseDisappearLayoutEffects(parentFiber, layoutEffectTraversalFlags$jscomp$0) {
    for (parentFiber = parentFiber.child; null !== parentFiber; ) {
      var finishedWork = parentFiber, layoutEffectTraversalFlags = layoutEffectTraversalFlags$jscomp$0;
      switch (finishedWork.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          commitHookEffectListUnmount(4, finishedWork, finishedWork.return);
          recursivelyTraverseDisappearLayoutEffects(
            finishedWork,
            layoutEffectTraversalFlags
          );
          break;
        case 1:
          safelyDetachRef(finishedWork, finishedWork.return);
          var instance = finishedWork.stateNode;
          "function" === typeof instance.componentWillUnmount && safelyCallComponentWillUnmount(
            finishedWork,
            finishedWork.return,
            instance
          );
          recursivelyTraverseDisappearLayoutEffects(
            finishedWork,
            layoutEffectTraversalFlags
          );
          break;
        case 27:
          0 !== (layoutEffectTraversalFlags & 2) && releaseSingletonInstance(
            finishedWork.stateNode,
            finishedWork.type,
            finishedWork.memoizedProps
          );
        case 5:
          safelyDetachRef(finishedWork, finishedWork.return);
          5 !== finishedWork.tag && 27 !== finishedWork.tag || commitFragmentInstanceDeletionEffects(finishedWork);
          recursivelyTraverseDisappearLayoutEffects(
            finishedWork,
            layoutEffectTraversalFlags
          );
          break;
        case 6:
          commitFragmentInstanceDeletionEffects(finishedWork);
          break;
        case 26:
          safelyDetachRef(finishedWork, finishedWork.return);
          instance = finishedWork.stateNode;
          null !== finishedWork.memoizedState || null === instance || offscreenSubtreeWasHidden || instance.parentNode.removeChild(instance);
          recursivelyTraverseDisappearLayoutEffects(
            finishedWork,
            layoutEffectTraversalFlags
          );
          break;
        case 22:
          null === finishedWork.memoizedState && recursivelyTraverseDisappearLayoutEffects(
            finishedWork,
            layoutEffectTraversalFlags
          );
          break;
        case 30:
          safelyDetachRef(finishedWork, finishedWork.return);
          recursivelyTraverseDisappearLayoutEffects(
            finishedWork,
            layoutEffectTraversalFlags
          );
          break;
        case 7:
          safelyDetachRef(finishedWork, finishedWork.return);
        default:
          recursivelyTraverseDisappearLayoutEffects(
            finishedWork,
            layoutEffectTraversalFlags
          );
      }
      parentFiber = parentFiber.sibling;
    }
  }
  function recursivelyTraverseReappearLayoutEffects(finishedRoot$jscomp$0, parentFiber, layoutEffectTraversalFlags) {
    layoutEffectTraversalFlags = 0 !== (parentFiber.subtreeFlags & 8772) ? layoutEffectTraversalFlags : layoutEffectTraversalFlags & -2;
    for (parentFiber = parentFiber.child; null !== parentFiber; ) {
      var current = parentFiber.alternate, finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags, includeWorkInProgressEffects = 0 !== (layoutEffectTraversalFlags & 1);
      switch (finishedWork.tag) {
        case 0:
        case 11:
        case 15:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            layoutEffectTraversalFlags
          );
          commitHookEffectListMount(4, finishedWork);
          break;
        case 1:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            layoutEffectTraversalFlags
          );
          current = finishedWork;
          finishedRoot = current.stateNode;
          if ("function" === typeof finishedRoot.componentDidMount)
            try {
              finishedRoot.componentDidMount();
            } catch (error) {
              captureCommitPhaseError(current, current.return, error);
            }
          current = finishedWork;
          finishedRoot = current.updateQueue;
          if (null !== finishedRoot) {
            var instance = current.stateNode;
            try {
              var hiddenCallbacks = finishedRoot.shared.hiddenCallbacks;
              if (null !== hiddenCallbacks)
                for (finishedRoot.shared.hiddenCallbacks = null, finishedRoot = 0; finishedRoot < hiddenCallbacks.length; finishedRoot++)
                  callCallback(hiddenCallbacks[finishedRoot], instance);
            } catch (error) {
              captureCommitPhaseError(current, current.return, error);
            }
          }
          includeWorkInProgressEffects && flags & 64 && commitClassCallbacks(finishedWork);
          safelyAttachRef(finishedWork, finishedWork.return);
          break;
        case 27:
          0 !== (layoutEffectTraversalFlags & 2) && commitHostSingletonAcquisition(finishedWork);
        case 5:
          5 !== finishedWork.tag && 27 !== finishedWork.tag || commitFragmentInstanceInsertionEffects(finishedWork);
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            layoutEffectTraversalFlags
          );
          includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
          safelyAttachRef(finishedWork, finishedWork.return);
          break;
        case 6:
          commitFragmentInstanceInsertionEffects(finishedWork);
          break;
        case 26:
          instance = finishedWork.stateNode;
          null !== finishedWork.memoizedState || null === instance || offscreenSubtreeIsHidden || mountHoistable(
            getHoistableRoot(instance.ownerDocument),
            finishedWork.type,
            instance
          );
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            layoutEffectTraversalFlags
          );
          includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
          safelyAttachRef(finishedWork, finishedWork.return);
          break;
        case 12:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            layoutEffectTraversalFlags
          );
          break;
        case 31:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            layoutEffectTraversalFlags
          );
          includeWorkInProgressEffects && flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
          break;
        case 13:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            layoutEffectTraversalFlags
          );
          includeWorkInProgressEffects && flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
          break;
        case 22:
          null === finishedWork.memoizedState && recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            layoutEffectTraversalFlags
          );
          safelyAttachRef(finishedWork, finishedWork.return);
          break;
        case 30:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            layoutEffectTraversalFlags
          );
          safelyAttachRef(finishedWork, finishedWork.return);
          break;
        case 7:
          safelyAttachRef(finishedWork, finishedWork.return);
        default:
          recursivelyTraverseReappearLayoutEffects(
            finishedRoot,
            finishedWork,
            layoutEffectTraversalFlags
          );
      }
      parentFiber = parentFiber.sibling;
    }
  }
  function commitOffscreenPassiveMountEffects(current, finishedWork) {
    var previousCache = null;
    null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (previousCache = current.memoizedState.cachePool.pool);
    current = null;
    null !== finishedWork.memoizedState && null !== finishedWork.memoizedState.cachePool && (current = finishedWork.memoizedState.cachePool.pool);
    current !== previousCache && (null != current && current.refCount++, null != previousCache && releaseCache(previousCache));
  }
  function commitCachePassiveMountEffect(current, finishedWork) {
    current = null;
    null !== finishedWork.alternate && (current = finishedWork.alternate.memoizedState.cache);
    finishedWork = finishedWork.memoizedState.cache;
    finishedWork !== current && (finishedWork.refCount++, null != current && releaseCache(current));
  }
  function recursivelyTraversePassiveMountEffects(root2, parentFiber, committedLanes, committedTransitions) {
    var isViewTransitionEligible = (committedLanes & 335544064) === committedLanes;
    if (parentFiber.subtreeFlags & (isViewTransitionEligible ? 10262 : 10256))
      for (parentFiber = parentFiber.child; null !== parentFiber; )
        commitPassiveMountOnFiber(
          root2,
          parentFiber,
          committedLanes,
          committedTransitions
        ), parentFiber = parentFiber.sibling;
    else isViewTransitionEligible && restoreNestedViewTransitions(parentFiber);
  }
  function commitPassiveMountOnFiber(finishedRoot, finishedWork, committedLanes, committedTransitions) {
    var isViewTransitionEligible = (committedLanes & 335544064) === committedLanes;
    isViewTransitionEligible && null === finishedWork.alternate && null !== finishedWork.return && null !== finishedWork.return.alternate && restoreEnterOrExitViewTransitions(finishedWork);
    var flags = finishedWork.flags;
    switch (finishedWork.tag) {
      case 0:
      case 11:
      case 15:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
        flags & 2048 && commitHookEffectListMount(9, finishedWork);
        break;
      case 1:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
        break;
      case 3:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
        isViewTransitionEligible && rootViewTransitionNameCanceled && (finishedRoot = finishedRoot.containerInfo, finishedRoot = 9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot, "root" === finishedRoot.style.viewTransitionName && (finishedRoot.style.viewTransitionName = ""), finishedRoot = finishedRoot.ownerDocument.documentElement, null !== finishedRoot && "none" === finishedRoot.style.viewTransitionName && (finishedRoot.style.viewTransitionName = ""));
        flags & 2048 && (flags = null, null !== finishedWork.alternate && (flags = finishedWork.alternate.memoizedState.cache), finishedWork = finishedWork.memoizedState.cache, finishedWork !== flags && (finishedWork.refCount++, null != flags && releaseCache(flags)));
        break;
      case 12:
        if (flags & 2048) {
          recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          );
          flags = finishedWork.stateNode;
          try {
            var _finishedWork$memoize2 = finishedWork.memoizedProps, id = _finishedWork$memoize2.id, onPostCommit = _finishedWork$memoize2.onPostCommit;
            "function" === typeof onPostCommit && onPostCommit(
              id,
              null === finishedWork.alternate ? "mount" : "update",
              flags.passiveEffectDuration,
              -0
            );
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        } else
          recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          );
        break;
      case 31:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
        break;
      case 13:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
        break;
      case 23:
        break;
      case 22:
        _finishedWork$memoize2 = finishedWork.stateNode;
        id = finishedWork.alternate;
        null !== finishedWork.memoizedState ? (isViewTransitionEligible && null !== id && null === id.memoizedState && restoreEnterOrExitViewTransitions(id), _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        ) : recursivelyTraverseAtomicPassiveEffects(
          finishedRoot,
          finishedWork
        )) : (isViewTransitionEligible && null !== id && null !== id.memoizedState && restoreEnterOrExitViewTransitions(finishedWork), _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        ) : (_finishedWork$memoize2._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions,
          0 !== (finishedWork.subtreeFlags & 10256) || false
        )));
        flags & 2048 && commitOffscreenPassiveMountEffects(id, finishedWork);
        break;
      case 24:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
        flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
        break;
      case 30:
        isViewTransitionEligible && (flags = finishedWork.alternate, null !== flags && (restoreViewTransitionOnHostInstances(flags.child, true), restoreViewTransitionOnHostInstances(finishedWork.child, true)));
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
        break;
      default:
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions
        );
    }
  }
  function recursivelyTraverseReconnectPassiveEffects(finishedRoot$jscomp$0, parentFiber, committedLanes$jscomp$0, committedTransitions$jscomp$0, includeWorkInProgressEffects) {
    includeWorkInProgressEffects = includeWorkInProgressEffects && (0 !== (parentFiber.subtreeFlags & 10256) || false);
    for (parentFiber = parentFiber.child; null !== parentFiber; ) {
      var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, committedLanes = committedLanes$jscomp$0, committedTransitions = committedTransitions$jscomp$0, flags = finishedWork.flags;
      switch (finishedWork.tag) {
        case 0:
        case 11:
        case 15:
          recursivelyTraverseReconnectPassiveEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions,
            includeWorkInProgressEffects
          );
          commitHookEffectListMount(8, finishedWork);
          break;
        case 23:
          break;
        case 22:
          var instance = finishedWork.stateNode;
          null !== finishedWork.memoizedState ? instance._visibility & 2 ? recursivelyTraverseReconnectPassiveEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions,
            includeWorkInProgressEffects
          ) : recursivelyTraverseAtomicPassiveEffects(
            finishedRoot,
            finishedWork
          ) : (instance._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions,
            includeWorkInProgressEffects
          ));
          includeWorkInProgressEffects && flags & 2048 && commitOffscreenPassiveMountEffects(
            finishedWork.alternate,
            finishedWork
          );
          break;
        case 24:
          recursivelyTraverseReconnectPassiveEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions,
            includeWorkInProgressEffects
          );
          includeWorkInProgressEffects && flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
          break;
        default:
          recursivelyTraverseReconnectPassiveEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions,
            includeWorkInProgressEffects
          );
      }
      parentFiber = parentFiber.sibling;
    }
  }
  function recursivelyTraverseAtomicPassiveEffects(finishedRoot$jscomp$0, parentFiber) {
    if (parentFiber.subtreeFlags & 10256)
      for (parentFiber = parentFiber.child; null !== parentFiber; ) {
        var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags;
        switch (finishedWork.tag) {
          case 22:
            recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
            flags & 2048 && commitOffscreenPassiveMountEffects(
              finishedWork.alternate,
              finishedWork
            );
            break;
          case 24:
            recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
            flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
            break;
          default:
            recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
        }
        parentFiber = parentFiber.sibling;
      }
  }
  var suspenseyCommitFlag = 8192;
  function recursivelyAccumulateSuspenseyCommit(parentFiber, committedLanes, suspendedState) {
    if (parentFiber.subtreeFlags & suspenseyCommitFlag)
      for (parentFiber = parentFiber.child; null !== parentFiber; )
        accumulateSuspenseyCommitOnFiber(
          parentFiber,
          committedLanes,
          suspendedState
        ), parentFiber = parentFiber.sibling;
  }
  function accumulateSuspenseyCommitOnFiber(fiber, committedLanes, suspendedState) {
    switch (fiber.tag) {
      case 26:
        recursivelyAccumulateSuspenseyCommit(
          fiber,
          committedLanes,
          suspendedState
        );
        fiber.flags & suspenseyCommitFlag && (null !== fiber.memoizedState ? suspendResource(
          suspendedState,
          currentHoistableRoot,
          fiber.memoizedState,
          fiber.memoizedProps
        ) : (fiber = fiber.stateNode, (committedLanes & 335544128) === committedLanes && suspendInstance(suspendedState, fiber)));
        break;
      case 5:
        recursivelyAccumulateSuspenseyCommit(
          fiber,
          committedLanes,
          suspendedState
        );
        fiber.flags & suspenseyCommitFlag && (fiber = fiber.stateNode, (committedLanes & 335544128) === committedLanes && suspendInstance(suspendedState, fiber));
        break;
      case 3:
      case 4:
        var previousHoistableRoot = currentHoistableRoot;
        currentHoistableRoot = getHoistableRoot(fiber.stateNode.containerInfo);
        recursivelyAccumulateSuspenseyCommit(
          fiber,
          committedLanes,
          suspendedState
        );
        currentHoistableRoot = previousHoistableRoot;
        break;
      case 22:
        null === fiber.memoizedState && (previousHoistableRoot = fiber.alternate, null !== previousHoistableRoot && null !== previousHoistableRoot.memoizedState ? (previousHoistableRoot = suspenseyCommitFlag, suspenseyCommitFlag = 16777216, recursivelyAccumulateSuspenseyCommit(
          fiber,
          committedLanes,
          suspendedState
        ), suspenseyCommitFlag = previousHoistableRoot) : recursivelyAccumulateSuspenseyCommit(
          fiber,
          committedLanes,
          suspendedState
        ));
        break;
      case 30:
        if (0 !== (fiber.flags & suspenseyCommitFlag) && (previousHoistableRoot = fiber.memoizedProps.name, null != previousHoistableRoot && "auto" !== previousHoistableRoot)) {
          var state = fiber.stateNode;
          state.paired = null;
          null === appearingViewTransitions && (appearingViewTransitions = /* @__PURE__ */ new Map());
          appearingViewTransitions.set(previousHoistableRoot, state);
        }
        recursivelyAccumulateSuspenseyCommit(
          fiber,
          committedLanes,
          suspendedState
        );
        break;
      default:
        recursivelyAccumulateSuspenseyCommit(
          fiber,
          committedLanes,
          suspendedState
        );
    }
  }
  function detachAlternateSiblings(parentFiber) {
    var previousFiber = parentFiber.alternate;
    if (null !== previousFiber && (parentFiber = previousFiber.child, null !== parentFiber)) {
      previousFiber.child = null;
      do
        previousFiber = parentFiber.sibling, parentFiber.sibling = null, parentFiber = previousFiber;
      while (null !== parentFiber);
    }
  }
  function recursivelyTraversePassiveUnmountEffects(parentFiber) {
    var deletions = parentFiber.deletions;
    if (0 !== (parentFiber.flags & 16)) {
      if (null !== deletions)
        for (var i = 0; i < deletions.length; i++) {
          var childToDelete = deletions[i];
          nextEffect = childToDelete;
          commitPassiveUnmountEffectsInsideOfDeletedTree_begin(
            childToDelete,
            parentFiber
          );
        }
      detachAlternateSiblings(parentFiber);
    }
    if (parentFiber.subtreeFlags & 10256)
      for (parentFiber = parentFiber.child; null !== parentFiber; )
        commitPassiveUnmountOnFiber(parentFiber), parentFiber = parentFiber.sibling;
  }
  function commitPassiveUnmountOnFiber(finishedWork) {
    switch (finishedWork.tag) {
      case 0:
      case 11:
      case 15:
        recursivelyTraversePassiveUnmountEffects(finishedWork);
        finishedWork.flags & 2048 && commitHookEffectListUnmount(9, finishedWork, finishedWork.return);
        break;
      case 3:
        recursivelyTraversePassiveUnmountEffects(finishedWork);
        break;
      case 12:
        recursivelyTraversePassiveUnmountEffects(finishedWork);
        break;
      case 22:
        var instance = finishedWork.stateNode;
        null !== finishedWork.memoizedState && instance._visibility & 2 && (null === finishedWork.return || 13 !== finishedWork.return.tag) ? (instance._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(finishedWork)) : recursivelyTraversePassiveUnmountEffects(finishedWork);
        break;
      default:
        recursivelyTraversePassiveUnmountEffects(finishedWork);
    }
  }
  function recursivelyTraverseDisconnectPassiveEffects(parentFiber) {
    var deletions = parentFiber.deletions;
    if (0 !== (parentFiber.flags & 16)) {
      if (null !== deletions)
        for (var i = 0; i < deletions.length; i++) {
          var childToDelete = deletions[i];
          nextEffect = childToDelete;
          commitPassiveUnmountEffectsInsideOfDeletedTree_begin(
            childToDelete,
            parentFiber
          );
        }
      detachAlternateSiblings(parentFiber);
    }
    for (parentFiber = parentFiber.child; null !== parentFiber; ) {
      deletions = parentFiber;
      switch (deletions.tag) {
        case 0:
        case 11:
        case 15:
          commitHookEffectListUnmount(8, deletions, deletions.return);
          recursivelyTraverseDisconnectPassiveEffects(deletions);
          break;
        case 22:
          i = deletions.stateNode;
          i._visibility & 2 && (i._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(deletions));
          break;
        default:
          recursivelyTraverseDisconnectPassiveEffects(deletions);
      }
      parentFiber = parentFiber.sibling;
    }
  }
  function commitPassiveUnmountEffectsInsideOfDeletedTree_begin(deletedSubtreeRoot, nearestMountedAncestor) {
    for (; null !== nextEffect; ) {
      var fiber = nextEffect;
      switch (fiber.tag) {
        case 0:
        case 11:
        case 15:
          commitHookEffectListUnmount(8, fiber, nearestMountedAncestor);
          break;
        case 23:
        case 22:
          if (null !== fiber.memoizedState && null !== fiber.memoizedState.cachePool) {
            var cache = fiber.memoizedState.cachePool.pool;
            null != cache && cache.refCount++;
          }
          break;
        case 24:
          releaseCache(fiber.memoizedState.cache);
      }
      cache = fiber.child;
      if (null !== cache) cache.return = fiber, nextEffect = cache;
      else
        a: for (fiber = deletedSubtreeRoot; null !== nextEffect; ) {
          cache = nextEffect;
          var sibling = cache.sibling, returnFiber = cache.return;
          detachFiberAfterEffects(cache);
          if (cache === fiber) {
            nextEffect = null;
            break a;
          }
          if (null !== sibling) {
            sibling.return = returnFiber;
            nextEffect = sibling;
            break a;
          }
          nextEffect = returnFiber;
        }
    }
  }
  var DefaultAsyncDispatcher = {
    getCacheForType: function(resourceType) {
      var cache = readContext(CacheContext), cacheForType = cache.data.get(resourceType);
      void 0 === cacheForType && (cacheForType = resourceType(), cache.data.set(resourceType, cacheForType));
      return cacheForType;
    },
    cacheSignal: function() {
      return readContext(CacheContext).controller.signal;
    }
  }, PossiblyWeakMap = "function" === typeof WeakMap ? WeakMap : Map, executionContext = 0, workInProgressRoot = null, workInProgress = null, workInProgressRootRenderLanes = 0, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, workInProgressRootDidSkipSuspendedSiblings = false, workInProgressRootIsPrerendering = false, workInProgressRootDidAttachPingListener = false, entangledRenderLanes = 0, workInProgressRootExitStatus = 0, workInProgressRootSkippedLanes = 0, workInProgressRootInterleavedUpdatedLanes = 0, workInProgressRootPingedLanes = 0, workInProgressDeferredLane = 0, workInProgressSuspendedRetryLanes = 0, workInProgressRootConcurrentErrors = null, workInProgressRootRecoverableErrors = null, workInProgressRootDidIncludeRecursiveRenderUpdate = false, globalMostRecentFallbackTime = 0, globalMostRecentTransitionTime = 0, workInProgressRootRenderTargetTime = Infinity, workInProgressTransitions = null, legacyErrorBoundariesThatAlreadyFailed = null, pendingEffectsStatus = 0, pendingEffectsRoot = null, pendingFinishedWork = null, pendingEffectsLanes = 0, pendingEffectsRemainingLanes = 0, pendingPassiveTransitions = null, pendingRecoverableErrors = null, pendingViewTransition = null, pendingViewTransitionEvents = null, pendingTransitionTypes = null, nestedUpdateCount = 0, rootWithNestedUpdates = null;
  function requestUpdateLane() {
    return 0 !== (executionContext & 2) && 0 !== workInProgressRootRenderLanes ? workInProgressRootRenderLanes & -workInProgressRootRenderLanes : null !== ReactSharedInternals.T ? requestTransitionLane() : resolveUpdatePriority();
  }
  function requestDeferredLane() {
    if (0 === workInProgressDeferredLane)
      if (0 === (workInProgressRootRenderLanes & 536870912) || isHydrating) {
        var lane = nextTransitionDeferredLane;
        nextTransitionDeferredLane <<= 1;
        0 === (nextTransitionDeferredLane & 3932160) && (nextTransitionDeferredLane = 262144);
        workInProgressDeferredLane = lane;
      } else workInProgressDeferredLane = 536870912;
    lane = suspenseHandlerStackCursor.current;
    null !== lane && (lane.flags |= 32);
    return workInProgressDeferredLane;
  }
  function scheduleViewTransitionEvent(fiber, callback) {
    if (null != callback) {
      var state = fiber.stateNode, instance = state.ref;
      null === instance && (instance = state.ref = createViewTransitionInstance(
        getViewTransitionName(fiber.memoizedProps, state)
      ));
      null === pendingViewTransitionEvents && (pendingViewTransitionEvents = []);
      pendingViewTransitionEvents.push(callback.bind(null, instance));
    }
  }
  function scheduleUpdateOnFiber(root2, fiber, lane) {
    if (root2 === workInProgressRoot && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root2.cancelPendingCommit)
      prepareFreshStack(root2, 0), markRootSuspended(
        root2,
        workInProgressRootRenderLanes,
        workInProgressDeferredLane,
        false
      );
    markRootUpdated$1(root2, lane);
    if (0 === (executionContext & 2) || root2 !== workInProgressRoot)
      root2 === workInProgressRoot && (0 === (executionContext & 2) && (workInProgressRootInterleavedUpdatedLanes |= lane), 4 === workInProgressRootExitStatus && markRootSuspended(
        root2,
        workInProgressRootRenderLanes,
        workInProgressDeferredLane,
        false
      )), ensureRootIsScheduled(root2);
  }
  function performWorkOnRoot(root$jscomp$0, lanes, forceSync) {
    if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
    var shouldTimeSlice = !forceSync && 0 === (lanes & 127) && 0 === (lanes & root$jscomp$0.expiredLanes) || checkIfRootIsPrerendering(root$jscomp$0, lanes), exitStatus = shouldTimeSlice ? renderRootConcurrent(root$jscomp$0, lanes) : renderRootSync(root$jscomp$0, lanes, true), renderWasConcurrent = shouldTimeSlice;
    do {
      if (0 === exitStatus) {
        workInProgressRootIsPrerendering && !shouldTimeSlice && markRootSuspended(root$jscomp$0, lanes, 0, false);
        break;
      } else {
        forceSync = root$jscomp$0.current.alternate;
        if (renderWasConcurrent && !isRenderConsistentWithExternalStores(forceSync)) {
          exitStatus = renderRootSync(root$jscomp$0, lanes, false);
          renderWasConcurrent = false;
          continue;
        }
        if (2 === exitStatus) {
          renderWasConcurrent = lanes;
          if (root$jscomp$0.errorRecoveryDisabledLanes & renderWasConcurrent)
            var JSCompiler_inline_result = 0;
          else
            JSCompiler_inline_result = root$jscomp$0.pendingLanes & -536870913, JSCompiler_inline_result = 0 !== JSCompiler_inline_result ? JSCompiler_inline_result : JSCompiler_inline_result & 536870912 ? 536870912 : 0;
          if (0 !== JSCompiler_inline_result) {
            lanes = JSCompiler_inline_result;
            a: {
              var root2 = root$jscomp$0;
              exitStatus = workInProgressRootConcurrentErrors;
              var wasRootDehydrated = root2.current.memoizedState.isDehydrated;
              wasRootDehydrated && (prepareFreshStack(root2, JSCompiler_inline_result).flags |= 256);
              JSCompiler_inline_result = renderRootSync(
                root2,
                JSCompiler_inline_result,
                false
              );
              if (2 !== JSCompiler_inline_result && 6 !== JSCompiler_inline_result) {
                if (workInProgressRootDidAttachPingListener && !wasRootDehydrated) {
                  root2.errorRecoveryDisabledLanes |= renderWasConcurrent;
                  workInProgressRootInterleavedUpdatedLanes |= renderWasConcurrent;
                  exitStatus = 4;
                  break a;
                }
                renderWasConcurrent = workInProgressRootRecoverableErrors;
                workInProgressRootRecoverableErrors = exitStatus;
                null !== renderWasConcurrent && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = renderWasConcurrent : workInProgressRootRecoverableErrors.push.apply(
                  workInProgressRootRecoverableErrors,
                  renderWasConcurrent
                ));
              }
              exitStatus = JSCompiler_inline_result;
            }
            renderWasConcurrent = false;
            if (2 !== exitStatus) continue;
          }
        }
        if (1 === exitStatus) {
          prepareFreshStack(root$jscomp$0, 0);
          markRootSuspended(root$jscomp$0, lanes, 0, true);
          break;
        }
        a: {
          shouldTimeSlice = root$jscomp$0;
          renderWasConcurrent = exitStatus;
          switch (renderWasConcurrent) {
            case 0:
            case 1:
              throw Error(formatProdErrorMessage(345));
            case 4:
              if ((lanes & 4194048) !== lanes && (lanes & 62914560) !== lanes)
                break;
            case 6:
              markRootSuspended(
                shouldTimeSlice,
                lanes,
                workInProgressDeferredLane,
                !workInProgressRootDidSkipSuspendedSiblings
              );
              break a;
            case 2:
              workInProgressRootRecoverableErrors = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(formatProdErrorMessage(329));
          }
          if ((lanes & 62914560) === lanes && (exitStatus = globalMostRecentFallbackTime + 300 - now(), 10 < exitStatus)) {
            markRootSuspended(
              shouldTimeSlice,
              lanes,
              workInProgressDeferredLane,
              !workInProgressRootDidSkipSuspendedSiblings
            );
            if (0 !== getNextLanes(shouldTimeSlice, 0, true)) break a;
            pendingEffectsLanes = lanes;
            shouldTimeSlice.timeoutHandle = scheduleTimeout(
              completeRootWhenReady.bind(
                null,
                shouldTimeSlice,
                forceSync,
                workInProgressRootRecoverableErrors,
                workInProgressTransitions,
                workInProgressRootDidIncludeRecursiveRenderUpdate,
                lanes,
                workInProgressDeferredLane,
                workInProgressRootInterleavedUpdatedLanes,
                workInProgressSuspendedRetryLanes,
                workInProgressRootDidSkipSuspendedSiblings,
                renderWasConcurrent,
                "Throttled",
                -0,
                0
              ),
              exitStatus
            );
            break a;
          }
          completeRootWhenReady(
            shouldTimeSlice,
            forceSync,
            workInProgressRootRecoverableErrors,
            workInProgressTransitions,
            workInProgressRootDidIncludeRecursiveRenderUpdate,
            lanes,
            workInProgressDeferredLane,
            workInProgressRootInterleavedUpdatedLanes,
            workInProgressSuspendedRetryLanes,
            workInProgressRootDidSkipSuspendedSiblings,
            renderWasConcurrent,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (1);
    ensureRootIsScheduled(root$jscomp$0);
  }
  function completeRootWhenReady(root2, finishedWork, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, completedRenderStartTime, completedRenderEndTime) {
    root2.timeoutHandle = -1;
    var subtreeFlags = finishedWork.subtreeFlags, isViewTransitionEligible = (lanes & 335544064) === lanes;
    suspendedCommitReason = null;
    if (isViewTransitionEligible || subtreeFlags & 8192 || 16785408 === (subtreeFlags & 16785408)) {
      if (suspendedCommitReason = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: true,
        waitingForViewTransition: false,
        unsuspend: noop$1
      }, appearingViewTransitions = null, accumulateSuspenseyCommitOnFiber(
        finishedWork,
        lanes,
        suspendedCommitReason
      ), isViewTransitionEligible && (subtreeFlags = suspendedCommitReason, isViewTransitionEligible = root2.containerInfo, isViewTransitionEligible = (9 === isViewTransitionEligible.nodeType ? isViewTransitionEligible : isViewTransitionEligible.ownerDocument).__reactViewTransition, null != isViewTransitionEligible && (subtreeFlags.count++, subtreeFlags.waitingForViewTransition = true, subtreeFlags = onUnsuspend.bind(subtreeFlags), isViewTransitionEligible.finished.then(subtreeFlags, subtreeFlags))), subtreeFlags = (lanes & 62914560) === lanes ? globalMostRecentFallbackTime - now() : (lanes & 4194048) === lanes ? globalMostRecentTransitionTime - now() : 0, subtreeFlags = waitForCommitToBeReady(
        suspendedCommitReason,
        subtreeFlags
      ), null !== subtreeFlags) {
        pendingEffectsLanes = lanes;
        root2.cancelPendingCommit = subtreeFlags(
          completeRoot.bind(
            null,
            root2,
            finishedWork,
            lanes,
            recoverableErrors,
            transitions,
            didIncludeRenderPhaseUpdate,
            spawnedLane,
            updatedLanes,
            suspendedRetryLanes,
            didSkipSuspendedSiblings,
            exitStatus,
            suspendedCommitReason,
            null,
            completedRenderStartTime,
            completedRenderEndTime
          )
        );
        markRootSuspended(root2, lanes, spawnedLane, !didSkipSuspendedSiblings);
        return;
      }
    }
    completeRoot(
      root2,
      finishedWork,
      lanes,
      recoverableErrors,
      transitions,
      didIncludeRenderPhaseUpdate,
      spawnedLane,
      updatedLanes,
      suspendedRetryLanes,
      didSkipSuspendedSiblings,
      exitStatus,
      suspendedCommitReason
    );
  }
  function isRenderConsistentWithExternalStores(finishedWork) {
    for (var node = finishedWork; ; ) {
      var tag = node.tag;
      if ((0 === tag || 11 === tag || 15 === tag) && node.flags & 16384 && (tag = node.updateQueue, null !== tag && (tag = tag.stores, null !== tag)))
        for (var i = 0; i < tag.length; i++) {
          var check = tag[i], getSnapshot = check.getSnapshot;
          check = check.value;
          try {
            if (!objectIs(getSnapshot(), check)) return false;
          } catch (error) {
            return false;
          }
        }
      tag = node.child;
      if (node.subtreeFlags & 16384 && null !== tag)
        tag.return = node, node = tag;
      else {
        if (node === finishedWork) break;
        for (; null === node.sibling; ) {
          if (null === node.return || node.return === finishedWork) return true;
          node = node.return;
        }
        node.sibling.return = node.return;
        node = node.sibling;
      }
    }
    return true;
  }
  function markRootSuspended(root2, suspendedLanes, spawnedLane, didAttemptEntireTree) {
    suspendedLanes = getEntangledLanes(root2, suspendedLanes);
    suspendedLanes &= ~workInProgressRootPingedLanes;
    suspendedLanes &= ~workInProgressRootInterleavedUpdatedLanes;
    root2.suspendedLanes |= suspendedLanes;
    root2.pingedLanes &= ~suspendedLanes;
    didAttemptEntireTree && (root2.warmLanes |= suspendedLanes);
    didAttemptEntireTree = root2.expirationTimes;
    for (var lanes = suspendedLanes; 0 < lanes; ) {
      var index$6 = 31 - clz32(lanes), lane = 1 << index$6;
      didAttemptEntireTree[index$6] = -1;
      lanes &= ~lane;
    }
    0 !== spawnedLane && markSpawnedDeferredLane(root2, spawnedLane, suspendedLanes);
  }
  function flushSyncWork$1() {
    return 0 === (executionContext & 6) ? (flushSyncWorkAcrossRoots_impl(0), false) : true;
  }
  function resetWorkInProgressStack() {
    if (null !== workInProgress) {
      if (0 === workInProgressSuspendedReason)
        var interruptedWork = workInProgress.return;
      else
        interruptedWork = workInProgress, lastContextDependency = currentlyRenderingFiber$1 = null, resetHooksOnUnwind(interruptedWork), thenableState$1 = null, thenableIndexCounter$1 = 0, interruptedWork = workInProgress;
      for (; null !== interruptedWork; )
        unwindInterruptedWork(interruptedWork.alternate, interruptedWork), interruptedWork = interruptedWork.return;
      workInProgress = null;
    }
  }
  function prepareFreshStack(root2, lanes) {
    var timeoutHandle = root2.timeoutHandle;
    -1 !== timeoutHandle && (root2.timeoutHandle = -1, cancelTimeout(timeoutHandle));
    timeoutHandle = root2.cancelPendingCommit;
    null !== timeoutHandle && (root2.cancelPendingCommit = null, timeoutHandle());
    pendingEffectsLanes = 0;
    resetWorkInProgressStack();
    workInProgressRoot = root2;
    workInProgress = timeoutHandle = createWorkInProgress(root2.current, null);
    workInProgressRootRenderLanes = lanes;
    workInProgressSuspendedReason = 0;
    workInProgressThrownValue = null;
    workInProgressRootDidSkipSuspendedSiblings = false;
    workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root2, lanes);
    workInProgressRootDidAttachPingListener = false;
    workInProgressSuspendedRetryLanes = workInProgressDeferredLane = workInProgressRootPingedLanes = workInProgressRootInterleavedUpdatedLanes = workInProgressRootSkippedLanes = workInProgressRootExitStatus = 0;
    workInProgressRootRecoverableErrors = workInProgressRootConcurrentErrors = null;
    workInProgressRootDidIncludeRecursiveRenderUpdate = false;
    entangledRenderLanes = getEntangledLanes(root2, lanes);
    finishQueueingConcurrentUpdates();
    return timeoutHandle;
  }
  function handleThrow(root2, thrownValue) {
    currentlyRenderingFiber = null;
    ReactSharedInternals.H = ContextOnlyDispatcher;
    thrownValue === SuspenseException || thrownValue === SuspenseActionException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 3) : thrownValue === SuspenseyCommitException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 4) : workInProgressSuspendedReason = thrownValue === SelectiveHydrationException ? 8 : null !== thrownValue && "object" === typeof thrownValue && "function" === typeof thrownValue.then ? 6 : 1;
    workInProgressThrownValue = thrownValue;
    null === workInProgress && (workInProgressRootExitStatus = 1, logUncaughtError(
      root2,
      createCapturedValueAtFiber(thrownValue, root2.current)
    ));
  }
  function shouldRemainOnPreviousScreen() {
    var handler = suspenseHandlerStackCursor.current;
    return null === handler ? true : (workInProgressRootRenderLanes & 4194048) === workInProgressRootRenderLanes ? null === shellBoundary ? true : false : (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes || 0 !== (workInProgressRootRenderLanes & 536870912) ? handler === shellBoundary : false;
  }
  function pushDispatcher() {
    var prevDispatcher = ReactSharedInternals.H;
    ReactSharedInternals.H = ContextOnlyDispatcher;
    return null === prevDispatcher ? ContextOnlyDispatcher : prevDispatcher;
  }
  function pushAsyncDispatcher() {
    var prevAsyncDispatcher = ReactSharedInternals.A;
    ReactSharedInternals.A = DefaultAsyncDispatcher;
    return prevAsyncDispatcher;
  }
  function renderDidSuspendDelayIfPossible() {
    workInProgressRootExitStatus = 4;
    workInProgressRootDidSkipSuspendedSiblings || (workInProgressRootRenderLanes & 4194048) !== workInProgressRootRenderLanes && null !== suspenseHandlerStackCursor.current || (workInProgressRootIsPrerendering = true);
    0 === (workInProgressRootSkippedLanes & 134217727) && 0 === (workInProgressRootInterleavedUpdatedLanes & 134217727) || null === workInProgressRoot || markRootSuspended(
      workInProgressRoot,
      workInProgressRootRenderLanes,
      workInProgressDeferredLane,
      false
    );
  }
  function renderRootSync(root2, lanes, shouldYieldForPrerendering) {
    var prevExecutionContext = executionContext;
    executionContext |= 2;
    var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
    if (workInProgressRoot !== root2 || workInProgressRootRenderLanes !== lanes)
      workInProgressTransitions = null, prepareFreshStack(root2, lanes);
    lanes = false;
    var exitStatus = workInProgressRootExitStatus;
    a: do
      try {
        if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
          var unitOfWork = workInProgress, thrownValue = workInProgressThrownValue;
          switch (workInProgressSuspendedReason) {
            case 8:
              resetWorkInProgressStack();
              exitStatus = 6;
              break a;
            case 3:
            case 2:
            case 9:
            case 6:
              null === suspenseHandlerStackCursor.current && (lanes = true);
              var reason = workInProgressSuspendedReason;
              workInProgressSuspendedReason = 0;
              workInProgressThrownValue = null;
              throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, reason);
              if (shouldYieldForPrerendering && workInProgressRootIsPrerendering) {
                exitStatus = 0;
                break a;
              }
              break;
            default:
              reason = workInProgressSuspendedReason, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, reason);
          }
        }
        workLoopSync();
        exitStatus = workInProgressRootExitStatus;
        break;
      } catch (thrownValue$184) {
        handleThrow(root2, thrownValue$184);
      }
    while (1);
    lanes && root2.shellSuspendCounter++;
    lastContextDependency = currentlyRenderingFiber$1 = null;
    executionContext = prevExecutionContext;
    ReactSharedInternals.H = prevDispatcher;
    ReactSharedInternals.A = prevAsyncDispatcher;
    null === workInProgress && (workInProgressRoot = null, workInProgressRootRenderLanes = 0, finishQueueingConcurrentUpdates());
    return exitStatus;
  }
  function workLoopSync() {
    for (; null !== workInProgress; ) performUnitOfWork(workInProgress);
  }
  function renderRootConcurrent(root2, lanes) {
    var prevExecutionContext = executionContext;
    executionContext |= 2;
    var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
    workInProgressRoot !== root2 || workInProgressRootRenderLanes !== lanes ? (workInProgressTransitions = null, workInProgressRootRenderTargetTime = now() + 500, prepareFreshStack(root2, lanes)) : workInProgressRootIsPrerendering = checkIfRootIsPrerendering(
      root2,
      lanes
    );
    a: do
      try {
        if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
          lanes = workInProgress;
          var thrownValue = workInProgressThrownValue;
          b: switch (workInProgressSuspendedReason) {
            case 1:
              workInProgressSuspendedReason = 0;
              workInProgressThrownValue = null;
              throwAndUnwindWorkLoop(root2, lanes, thrownValue, 1);
              break;
            case 2:
            case 9:
              if (isThenableResolved(thrownValue)) {
                workInProgressSuspendedReason = 0;
                workInProgressThrownValue = null;
                replaySuspendedUnitOfWork(lanes);
                break;
              }
              lanes = function() {
                2 !== workInProgressSuspendedReason && 9 !== workInProgressSuspendedReason || workInProgressRoot !== root2 || (workInProgressSuspendedReason = 7);
                ensureRootIsScheduled(root2);
              };
              thrownValue.then(lanes, lanes);
              break a;
            case 3:
              workInProgressSuspendedReason = 7;
              break a;
            case 4:
              workInProgressSuspendedReason = 5;
              break a;
            case 7:
              isThenableResolved(thrownValue) ? (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, replaySuspendedUnitOfWork(lanes)) : (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, lanes, thrownValue, 7));
              break;
            case 5:
              var resource = null;
              switch (workInProgress.tag) {
                case 26:
                  resource = workInProgress.memoizedState;
                case 5:
                case 27:
                  var hostFiber = workInProgress;
                  if (resource ? preloadResource(resource) : hostFiber.stateNode.complete) {
                    workInProgressSuspendedReason = 0;
                    workInProgressThrownValue = null;
                    var sibling = hostFiber.sibling;
                    if (null !== sibling) workInProgress = sibling;
                    else {
                      var returnFiber = hostFiber.return;
                      null !== returnFiber ? (workInProgress = returnFiber, completeUnitOfWork(returnFiber)) : workInProgress = null;
                    }
                    break b;
                  }
              }
              workInProgressSuspendedReason = 0;
              workInProgressThrownValue = null;
              throwAndUnwindWorkLoop(root2, lanes, thrownValue, 5);
              break;
            case 6:
              workInProgressSuspendedReason = 0;
              workInProgressThrownValue = null;
              throwAndUnwindWorkLoop(root2, lanes, thrownValue, 6);
              break;
            case 8:
              resetWorkInProgressStack();
              workInProgressRootExitStatus = 6;
              break a;
            default:
              throw Error(formatProdErrorMessage(462));
          }
        }
        workLoopConcurrentByScheduler();
        break;
      } catch (thrownValue$186) {
        handleThrow(root2, thrownValue$186);
      }
    while (1);
    lastContextDependency = currentlyRenderingFiber$1 = null;
    ReactSharedInternals.H = prevDispatcher;
    ReactSharedInternals.A = prevAsyncDispatcher;
    executionContext = prevExecutionContext;
    if (null !== workInProgress) return 0;
    workInProgressRoot = null;
    workInProgressRootRenderLanes = 0;
    finishQueueingConcurrentUpdates();
    return workInProgressRootExitStatus;
  }
  function workLoopConcurrentByScheduler() {
    for (; null !== workInProgress && !shouldYield(); )
      performUnitOfWork(workInProgress);
  }
  function performUnitOfWork(unitOfWork) {
    var next = beginWork(unitOfWork.alternate, unitOfWork, entangledRenderLanes);
    unitOfWork.memoizedProps = unitOfWork.pendingProps;
    null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
  }
  function replaySuspendedUnitOfWork(unitOfWork) {
    var next = unitOfWork;
    var current = next.alternate;
    switch (next.tag) {
      case 15:
      case 0:
        next = replayFunctionComponent(
          current,
          next,
          next.pendingProps,
          next.type,
          void 0,
          workInProgressRootRenderLanes
        );
        break;
      case 11:
        next = replayFunctionComponent(
          current,
          next,
          next.pendingProps,
          next.type.render,
          next.ref,
          workInProgressRootRenderLanes
        );
        break;
      case 5:
        resetHooksOnUnwind(next);
        var fiber = next;
        fiber === hydrationParentFiber && (isHydrating ? (popToNextHostParent(fiber), 5 === fiber.tag && null != fiber.stateNode && (nextHydratableInstance = fiber.stateNode)) : (popToNextHostParent(fiber), isHydrating = true));
      default:
        unwindInterruptedWork(current, next), next = workInProgress = resetWorkInProgress(next, entangledRenderLanes), next = beginWork(current, next, entangledRenderLanes);
    }
    unitOfWork.memoizedProps = unitOfWork.pendingProps;
    null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
  }
  function throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, suspendedReason) {
    lastContextDependency = currentlyRenderingFiber$1 = null;
    resetHooksOnUnwind(unitOfWork);
    thenableState$1 = null;
    thenableIndexCounter$1 = 0;
    var returnFiber = unitOfWork.return;
    try {
      if (throwException(
        root2,
        returnFiber,
        unitOfWork,
        thrownValue,
        workInProgressRootRenderLanes
      )) {
        workInProgressRootExitStatus = 1;
        logUncaughtError(
          root2,
          createCapturedValueAtFiber(thrownValue, root2.current)
        );
        workInProgress = null;
        return;
      }
    } catch (error) {
      if (null !== returnFiber) throw workInProgress = returnFiber, error;
      workInProgressRootExitStatus = 1;
      logUncaughtError(
        root2,
        createCapturedValueAtFiber(thrownValue, root2.current)
      );
      workInProgress = null;
      return;
    }
    if (unitOfWork.flags & 32768) {
      if (isHydrating || 1 === suspendedReason) root2 = true;
      else if (workInProgressRootIsPrerendering || 0 !== (workInProgressRootRenderLanes & 536870912))
        root2 = false;
      else if (workInProgressRootDidSkipSuspendedSiblings = root2 = true, 2 === suspendedReason || 9 === suspendedReason || 3 === suspendedReason || 6 === suspendedReason)
        suspendedReason = suspenseHandlerStackCursor.current, null !== suspendedReason && 13 === suspendedReason.tag && (suspendedReason.flags |= 16384);
      unwindUnitOfWork(unitOfWork, root2);
    } else completeUnitOfWork(unitOfWork);
  }
  function completeUnitOfWork(unitOfWork) {
    var completedWork = unitOfWork;
    do {
      if (0 !== (completedWork.flags & 32768)) {
        unwindUnitOfWork(
          completedWork,
          workInProgressRootDidSkipSuspendedSiblings
        );
        return;
      }
      unitOfWork = completedWork.return;
      var next = completeWork(
        completedWork.alternate,
        completedWork,
        entangledRenderLanes
      );
      if (null !== next) {
        workInProgress = next;
        return;
      }
      completedWork = completedWork.sibling;
      if (null !== completedWork) {
        workInProgress = completedWork;
        return;
      }
      workInProgress = completedWork = unitOfWork;
    } while (null !== completedWork);
    0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 5);
  }
  function unwindUnitOfWork(unitOfWork, skipSiblings) {
    do {
      var next = unwindWork(unitOfWork.alternate, unitOfWork);
      if (null !== next) {
        next.flags &= 32767;
        workInProgress = next;
        return;
      }
      next = unitOfWork.return;
      null !== next && (next.flags |= 32768, next.subtreeFlags = 0, next.deletions = null);
      if (!skipSiblings && (unitOfWork = unitOfWork.sibling, null !== unitOfWork)) {
        workInProgress = unitOfWork;
        return;
      }
      workInProgress = unitOfWork = next;
    } while (null !== unitOfWork);
    workInProgressRootExitStatus = 6;
    workInProgress = null;
  }
  function completeRoot(root2, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedState) {
    root2.cancelPendingCommit = null;
    do
      flushPendingEffects();
    while (0 !== pendingEffectsStatus);
    if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
    if (null !== finishedWork) {
      if (finishedWork === root2.current) throw Error(formatProdErrorMessage(177));
      root2 === workInProgressRoot && (workInProgress = workInProgressRoot = null, workInProgressRootRenderLanes = 0);
      pendingFinishedWork = finishedWork;
      pendingEffectsRoot = root2;
      pendingEffectsLanes = lanes;
      pendingPassiveTransitions = transitions;
      pendingRecoverableErrors = recoverableErrors;
      commitRoot(
        root2,
        finishedWork,
        lanes,
        spawnedLane,
        updatedLanes,
        suspendedRetryLanes,
        suspendedState
      );
    }
  }
  function commitRoot(root2, finishedWork, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, suspendedState) {
    var remainingLanes = finishedWork.lanes | finishedWork.childLanes;
    pendingEffectsRemainingLanes = remainingLanes;
    remainingLanes |= concurrentlyUpdatedLanes;
    markRootFinished(
      root2,
      lanes,
      remainingLanes,
      spawnedLane,
      updatedLanes,
      suspendedRetryLanes
    );
    pendingViewTransitionEvents = null;
    (lanes & 335544064) === lanes ? (pendingTransitionTypes = claimQueuedTransitionTypes(root2), spawnedLane = 10262) : (pendingTransitionTypes = null, spawnedLane = 10256);
    0 !== (finishedWork.subtreeFlags & spawnedLane) || 0 !== (finishedWork.flags & spawnedLane) ? (root2.callbackNode = null, root2.callbackPriority = 0, scheduleCallback$1(NormalPriority$1, function() {
      flushPassiveEffects();
      return null;
    })) : (root2.callbackNode = null, root2.callbackPriority = 0);
    shouldStartViewTransition = false;
    spawnedLane = 0 !== (finishedWork.flags & 13878);
    if (0 !== (finishedWork.subtreeFlags & 13878) || spawnedLane) {
      spawnedLane = ReactSharedInternals.T;
      ReactSharedInternals.T = null;
      updatedLanes = ReactDOMSharedInternals.p;
      ReactDOMSharedInternals.p = 2;
      suspendedRetryLanes = executionContext;
      executionContext |= 4;
      try {
        commitBeforeMutationEffects(root2, finishedWork, lanes);
      } finally {
        executionContext = suspendedRetryLanes, ReactDOMSharedInternals.p = updatedLanes, ReactSharedInternals.T = spawnedLane;
      }
    }
    pendingEffectsStatus = 1;
    shouldStartViewTransition ? pendingViewTransition = startViewTransition(
      suspendedState,
      root2.containerInfo,
      pendingTransitionTypes,
      flushMutationEffects,
      flushLayoutEffects,
      flushAfterMutationEffects,
      flushSpawnedWork,
      flushPassiveEffects,
      reportViewTransitionError
    ) : (flushMutationEffects(), flushLayoutEffects(), flushSpawnedWork());
  }
  function reportViewTransitionError(error) {
    if (0 !== pendingEffectsStatus) {
      var onRecoverableError = pendingEffectsRoot.onRecoverableError;
      onRecoverableError(error, { componentStack: null });
    }
  }
  function flushAfterMutationEffects() {
    3 === pendingEffectsStatus && (pendingEffectsStatus = 0, commitAfterMutationEffectsOnFiber(pendingFinishedWork, pendingEffectsRoot), pendingEffectsStatus = 4);
  }
  function flushMutationEffects() {
    if (1 === pendingEffectsStatus) {
      pendingEffectsStatus = 0;
      var root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, rootMutationHasEffect = 0 !== (finishedWork.flags & 13878);
      if (0 !== (finishedWork.subtreeFlags & 13878) || rootMutationHasEffect) {
        rootMutationHasEffect = ReactSharedInternals.T;
        ReactSharedInternals.T = null;
        var previousPriority = ReactDOMSharedInternals.p;
        ReactDOMSharedInternals.p = 2;
        var prevExecutionContext = executionContext;
        executionContext |= 4;
        try {
          inUpdateViewTransition = rootViewTransitionAffected = false;
          commitMutationEffectsOnFiber(finishedWork, root2, lanes);
          lanes = selectionInformation;
          var curFocusedElem = getActiveElementDeep(root2.containerInfo), priorFocusedElem = lanes.focusedElem, priorSelectionRange = lanes.selectionRange;
          if (curFocusedElem !== priorFocusedElem && priorFocusedElem && priorFocusedElem.ownerDocument && containsNode(
            priorFocusedElem.ownerDocument.documentElement,
            priorFocusedElem
          )) {
            if (null !== priorSelectionRange && hasSelectionCapabilities(priorFocusedElem)) {
              var start = priorSelectionRange.start, end = priorSelectionRange.end;
              void 0 === end && (end = start);
              if ("selectionStart" in priorFocusedElem)
                priorFocusedElem.selectionStart = start, priorFocusedElem.selectionEnd = Math.min(
                  end,
                  priorFocusedElem.value.length
                );
              else {
                var doc = priorFocusedElem.ownerDocument || document, win = doc && doc.defaultView || window;
                if (win.getSelection) {
                  var selection = win.getSelection(), length = priorFocusedElem.textContent.length, start$jscomp$0 = Math.min(priorSelectionRange.start, length), end$jscomp$0 = void 0 === priorSelectionRange.end ? start$jscomp$0 : Math.min(priorSelectionRange.end, length);
                  !selection.extend && start$jscomp$0 > end$jscomp$0 && (curFocusedElem = end$jscomp$0, end$jscomp$0 = start$jscomp$0, start$jscomp$0 = curFocusedElem);
                  var startMarker = getNodeForCharacterOffset(
                    priorFocusedElem,
                    start$jscomp$0
                  ), endMarker = getNodeForCharacterOffset(
                    priorFocusedElem,
                    end$jscomp$0
                  );
                  if (startMarker && endMarker && (1 !== selection.rangeCount || selection.anchorNode !== startMarker.node || selection.anchorOffset !== startMarker.offset || selection.focusNode !== endMarker.node || selection.focusOffset !== endMarker.offset)) {
                    var range = doc.createRange();
                    range.setStart(startMarker.node, startMarker.offset);
                    selection.removeAllRanges();
                    start$jscomp$0 > end$jscomp$0 ? (selection.addRange(range), selection.extend(endMarker.node, endMarker.offset)) : (range.setEnd(endMarker.node, endMarker.offset), selection.addRange(range));
                  }
                }
              }
            }
            doc = [];
            for (selection = priorFocusedElem; selection = selection.parentNode; )
              1 === selection.nodeType && doc.push({
                element: selection,
                left: selection.scrollLeft,
                top: selection.scrollTop
              });
            "function" === typeof priorFocusedElem.focus && priorFocusedElem.focus();
            for (priorFocusedElem = 0; priorFocusedElem < doc.length; priorFocusedElem++) {
              var info = doc[priorFocusedElem];
              info.element.scrollLeft = info.left;
              info.element.scrollTop = info.top;
            }
          }
          _enabled = !!eventsEnabled;
          selectionInformation = eventsEnabled = null;
        } finally {
          executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootMutationHasEffect;
        }
      }
      root2.current = finishedWork;
      pendingEffectsStatus = 2;
    }
  }
  function flushLayoutEffects() {
    if (2 === pendingEffectsStatus) {
      pendingEffectsStatus = 0;
      var root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, rootHasLayoutEffect = 0 !== (finishedWork.flags & 8772);
      if (0 !== (finishedWork.subtreeFlags & 8772) || rootHasLayoutEffect) {
        rootHasLayoutEffect = ReactSharedInternals.T;
        ReactSharedInternals.T = null;
        var previousPriority = ReactDOMSharedInternals.p;
        ReactDOMSharedInternals.p = 2;
        var prevExecutionContext = executionContext;
        executionContext |= 4;
        try {
          commitLayoutEffectOnFiber(root2, finishedWork.alternate, finishedWork);
        } finally {
          executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootHasLayoutEffect;
        }
      }
      pendingEffectsStatus = 3;
    }
  }
  function flushSpawnedWork() {
    if (4 === pendingEffectsStatus || 3 === pendingEffectsStatus) {
      pendingEffectsStatus = 0;
      var committedViewTransition = pendingViewTransition;
      pendingViewTransition = null;
      requestPaint();
      var root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, recoverableErrors = pendingRecoverableErrors, passiveSubtreeMask = (lanes & 335544064) === lanes ? 10262 : 10256;
      0 !== (finishedWork.subtreeFlags & passiveSubtreeMask) || 0 !== (finishedWork.flags & passiveSubtreeMask) ? pendingEffectsStatus = 5 : (pendingEffectsStatus = 0, pendingFinishedWork = pendingEffectsRoot = null, releaseRootPooledCache(root2, root2.pendingLanes));
      passiveSubtreeMask = root2.pendingLanes;
      0 === passiveSubtreeMask && (legacyErrorBoundariesThatAlreadyFailed = null);
      lanesToEventPriority(lanes);
      finishedWork = finishedWork.stateNode;
      if (injectedHook && "function" === typeof injectedHook.onCommitFiberRoot)
        try {
          injectedHook.onCommitFiberRoot(
            rendererID,
            finishedWork,
            void 0,
            128 === (finishedWork.current.flags & 128)
          );
        } catch (err) {
        }
      if (null !== recoverableErrors) {
        finishedWork = ReactSharedInternals.T;
        passiveSubtreeMask = ReactDOMSharedInternals.p;
        ReactDOMSharedInternals.p = 2;
        ReactSharedInternals.T = null;
        try {
          for (var onRecoverableError = root2.onRecoverableError, i = 0; i < recoverableErrors.length; i++) {
            var recoverableError = recoverableErrors[i];
            onRecoverableError(recoverableError.value, {
              componentStack: recoverableError.stack
            });
          }
        } finally {
          ReactSharedInternals.T = finishedWork, ReactDOMSharedInternals.p = passiveSubtreeMask;
        }
      }
      recoverableErrors = pendingViewTransitionEvents;
      onRecoverableError = pendingTransitionTypes;
      pendingTransitionTypes = null;
      if (null !== recoverableErrors && (pendingViewTransitionEvents = null, null === onRecoverableError && (onRecoverableError = []), null !== committedViewTransition))
        for (recoverableError = 0; recoverableError < recoverableErrors.length; recoverableError++)
          finishedWork = (0, recoverableErrors[recoverableError])(
            onRecoverableError
          ), void 0 !== finishedWork && committedViewTransition.finished.finally(finishedWork);
      0 !== (pendingEffectsLanes & 3) && flushPendingEffects();
      ensureRootIsScheduled(root2);
      passiveSubtreeMask = root2.pendingLanes;
      0 !== (lanes & 261930) && 0 !== (passiveSubtreeMask & 42) ? root2 === rootWithNestedUpdates ? nestedUpdateCount++ : (nestedUpdateCount = 0, rootWithNestedUpdates = root2) : (nestedUpdateCount = 0, rootWithNestedUpdates = null);
      flushSyncWorkAcrossRoots_impl(0);
    }
  }
  function releaseRootPooledCache(root2, remainingLanes) {
    0 === (root2.pooledCacheLanes &= remainingLanes) && (remainingLanes = root2.pooledCache, null != remainingLanes && (root2.pooledCache = null, releaseCache(remainingLanes)));
  }
  function flushPendingEffects() {
    null !== pendingViewTransition && (pendingViewTransition.skipTransition(), pendingViewTransition = null);
    flushMutationEffects();
    flushLayoutEffects();
    flushSpawnedWork();
    return flushPassiveEffects();
  }
  function flushPassiveEffects() {
    if (5 !== pendingEffectsStatus) return false;
    var root2 = pendingEffectsRoot, remainingLanes = pendingEffectsRemainingLanes;
    pendingEffectsRemainingLanes = 0;
    var renderPriority = lanesToEventPriority(pendingEffectsLanes), prevTransition = ReactSharedInternals.T, previousPriority = ReactDOMSharedInternals.p;
    try {
      ReactDOMSharedInternals.p = 32 > renderPriority ? 32 : renderPriority;
      ReactSharedInternals.T = null;
      renderPriority = pendingPassiveTransitions;
      pendingPassiveTransitions = null;
      var root$jscomp$0 = pendingEffectsRoot, lanes = pendingEffectsLanes;
      pendingEffectsStatus = 0;
      pendingFinishedWork = pendingEffectsRoot = null;
      pendingEffectsLanes = 0;
      if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(331));
      var prevExecutionContext = executionContext;
      executionContext |= 4;
      commitPassiveUnmountOnFiber(root$jscomp$0.current);
      commitPassiveMountOnFiber(
        root$jscomp$0,
        root$jscomp$0.current,
        lanes,
        renderPriority
      );
      executionContext = prevExecutionContext;
      flushSyncWorkAcrossRoots_impl(0, false);
      if (injectedHook && "function" === typeof injectedHook.onPostCommitFiberRoot)
        try {
          injectedHook.onPostCommitFiberRoot(rendererID, root$jscomp$0);
        } catch (err) {
        }
      return true;
    } finally {
      ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition, releaseRootPooledCache(root2, remainingLanes);
    }
  }
  function captureCommitPhaseErrorOnRoot(rootFiber, sourceFiber, error) {
    sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
    sourceFiber = createRootErrorUpdate(rootFiber.stateNode, sourceFiber, 2);
    rootFiber = enqueueUpdate(rootFiber, sourceFiber, 2);
    null !== rootFiber && (markRootUpdated$1(rootFiber, 2), ensureRootIsScheduled(rootFiber));
  }
  function captureCommitPhaseError(sourceFiber, nearestMountedAncestor, error) {
    if (3 === sourceFiber.tag)
      captureCommitPhaseErrorOnRoot(sourceFiber, sourceFiber, error);
    else
      for (; null !== nearestMountedAncestor; ) {
        if (3 === nearestMountedAncestor.tag) {
          captureCommitPhaseErrorOnRoot(
            nearestMountedAncestor,
            sourceFiber,
            error
          );
          break;
        } else if (1 === nearestMountedAncestor.tag) {
          var instance = nearestMountedAncestor.stateNode;
          if ("function" === typeof nearestMountedAncestor.type.getDerivedStateFromError || "function" === typeof instance.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(instance))) {
            sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
            error = createClassErrorUpdate(2);
            instance = enqueueUpdate(nearestMountedAncestor, error, 2);
            null !== instance && (initializeClassErrorUpdate(
              error,
              instance,
              nearestMountedAncestor,
              sourceFiber
            ), markRootUpdated$1(instance, 2), ensureRootIsScheduled(instance));
            break;
          }
        }
        nearestMountedAncestor = nearestMountedAncestor.return;
      }
  }
  function attachPingListener(root2, wakeable, lanes) {
    var pingCache = root2.pingCache;
    if (null === pingCache) {
      pingCache = root2.pingCache = new PossiblyWeakMap();
      var threadIDs = /* @__PURE__ */ new Set();
      pingCache.set(wakeable, threadIDs);
    } else
      threadIDs = pingCache.get(wakeable), void 0 === threadIDs && (threadIDs = /* @__PURE__ */ new Set(), pingCache.set(wakeable, threadIDs));
    threadIDs.has(lanes) || (workInProgressRootDidAttachPingListener = true, threadIDs.add(lanes), root2 = pingSuspendedRoot.bind(null, root2, wakeable, lanes), wakeable.then(root2, root2));
  }
  function pingSuspendedRoot(root2, wakeable, pingedLanes) {
    var pingCache = root2.pingCache;
    null !== pingCache && pingCache.delete(wakeable);
    root2.pingedLanes |= root2.suspendedLanes & pingedLanes;
    root2.warmLanes &= ~pingedLanes;
    workInProgressRoot === root2 && (workInProgressRootRenderLanes & pingedLanes) === pingedLanes && (4 === workInProgressRootExitStatus || 3 === workInProgressRootExitStatus && (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes && 300 > now() - globalMostRecentFallbackTime ? 0 === (executionContext & 2) ? prepareFreshStack(root2, 0) : workInProgressRootPingedLanes |= pingedLanes : workInProgressRootPingedLanes |= pingedLanes, workInProgressSuspendedRetryLanes === workInProgressRootRenderLanes && (workInProgressSuspendedRetryLanes = 0));
    ensureRootIsScheduled(root2);
  }
  function retryTimedOutBoundary(boundaryFiber, retryLane) {
    0 === retryLane && (retryLane = claimNextRetryLane());
    boundaryFiber = enqueueConcurrentRenderForLane(boundaryFiber, retryLane);
    null !== boundaryFiber && (markRootUpdated$1(boundaryFiber, retryLane), ensureRootIsScheduled(boundaryFiber));
  }
  function retryDehydratedSuspenseBoundary(boundaryFiber) {
    var suspenseState = boundaryFiber.memoizedState, retryLane = 0;
    null !== suspenseState && (retryLane = suspenseState.retryLane);
    retryTimedOutBoundary(boundaryFiber, retryLane);
  }
  function resolveRetryWakeable(boundaryFiber, wakeable) {
    var retryLane = 0;
    switch (boundaryFiber.tag) {
      case 31:
      case 13:
        var retryCache = boundaryFiber.stateNode;
        var suspenseState = boundaryFiber.memoizedState;
        null !== suspenseState && (retryLane = suspenseState.retryLane);
        break;
      case 19:
        retryCache = boundaryFiber.stateNode;
        break;
      case 22:
        retryCache = boundaryFiber.stateNode._retryCache;
        break;
      default:
        throw Error(formatProdErrorMessage(314));
    }
    null !== retryCache && retryCache.delete(wakeable);
    retryTimedOutBoundary(boundaryFiber, retryLane);
  }
  function scheduleCallback$1(priorityLevel, callback) {
    return scheduleCallback$3(priorityLevel, callback);
  }
  var firstScheduledRoot = null, lastScheduledRoot = null, didScheduleMicrotask = false, mightHavePendingSyncWork = false, isFlushingWork = false, currentEventTransitionLane = 0;
  function ensureRootIsScheduled(root2) {
    root2 !== lastScheduledRoot && null === root2.next && (null === lastScheduledRoot ? firstScheduledRoot = lastScheduledRoot = root2 : lastScheduledRoot = lastScheduledRoot.next = root2);
    mightHavePendingSyncWork = true;
    didScheduleMicrotask || (didScheduleMicrotask = true, scheduleImmediateRootScheduleTask());
  }
  function flushSyncWorkAcrossRoots_impl(syncTransitionLanes, onlyLegacy) {
    if (!isFlushingWork && mightHavePendingSyncWork) {
      isFlushingWork = true;
      do {
        var didPerformSomeWork = false;
        for (var root$190 = firstScheduledRoot; null !== root$190; ) {
          if (0 !== syncTransitionLanes) {
            var pendingLanes = root$190.pendingLanes;
            if (0 === pendingLanes) var JSCompiler_inline_result = 0;
            else {
              var suspendedLanes = root$190.suspendedLanes, pingedLanes = root$190.pingedLanes;
              JSCompiler_inline_result = (1 << 31 - clz32(42 | syncTransitionLanes) + 1) - 1;
              JSCompiler_inline_result &= pendingLanes & ~(suspendedLanes & ~pingedLanes);
              JSCompiler_inline_result = JSCompiler_inline_result & 201326741 ? JSCompiler_inline_result & 201326741 | 1 : JSCompiler_inline_result ? JSCompiler_inline_result | 2 : 0;
            }
            0 !== JSCompiler_inline_result && (didPerformSomeWork = true, performSyncWorkOnRoot(root$190, JSCompiler_inline_result));
          } else
            JSCompiler_inline_result = workInProgressRootRenderLanes, JSCompiler_inline_result = getNextLanes(
              root$190,
              root$190 === workInProgressRoot ? JSCompiler_inline_result : 0,
              null !== root$190.cancelPendingCommit || -1 !== root$190.timeoutHandle
            ), 0 === (JSCompiler_inline_result & 3) || checkIfRootIsPrerendering(root$190, JSCompiler_inline_result) || (didPerformSomeWork = true, performSyncWorkOnRoot(root$190, JSCompiler_inline_result));
          root$190 = root$190.next;
        }
      } while (didPerformSomeWork);
      isFlushingWork = false;
    }
  }
  function processRootScheduleInImmediateTask() {
    processRootScheduleInMicrotask();
  }
  function processRootScheduleInMicrotask() {
    mightHavePendingSyncWork = didScheduleMicrotask = false;
    var syncTransitionLanes = 0;
    0 !== currentEventTransitionLane && shouldAttemptEagerTransition() && (syncTransitionLanes = currentEventTransitionLane);
    for (var currentTime = now(), prev = null, root2 = firstScheduledRoot; null !== root2; ) {
      var next = root2.next, nextLanes = scheduleTaskForRootDuringMicrotask(root2, currentTime);
      if (0 === nextLanes)
        root2.next = null, null === prev ? firstScheduledRoot = next : prev.next = next, null === next && (lastScheduledRoot = prev);
      else if (prev = root2, 0 !== syncTransitionLanes || 0 !== (nextLanes & 3))
        mightHavePendingSyncWork = true;
      root2 = next;
    }
    0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus || flushSyncWorkAcrossRoots_impl(syncTransitionLanes);
    0 !== currentEventTransitionLane && (currentEventTransitionLane = 0);
  }
  function scheduleTaskForRootDuringMicrotask(root2, currentTime) {
    for (var suspendedLanes = root2.suspendedLanes, pingedLanes = root2.pingedLanes, expirationTimes = root2.expirationTimes, lanes = root2.pendingLanes & -62914561; 0 < lanes; ) {
      var index$5 = 31 - clz32(lanes), lane = 1 << index$5, expirationTime = expirationTimes[index$5];
      if (-1 === expirationTime) {
        if (0 === (lane & suspendedLanes) || 0 !== (lane & pingedLanes))
          expirationTimes[index$5] = computeExpirationTime(lane, currentTime);
      } else expirationTime <= currentTime && (root2.expiredLanes |= lane);
      lanes &= ~lane;
    }
    currentTime = workInProgressRoot;
    suspendedLanes = workInProgressRootRenderLanes;
    suspendedLanes = getNextLanes(
      root2,
      root2 === currentTime ? suspendedLanes : 0,
      null !== root2.cancelPendingCommit || -1 !== root2.timeoutHandle
    );
    pingedLanes = root2.callbackNode;
    if (0 === suspendedLanes || root2 === currentTime && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root2.cancelPendingCommit)
      return null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes), root2.callbackNode = null, root2.callbackPriority = 0;
    if (0 === (suspendedLanes & 3) || checkIfRootIsPrerendering(root2, suspendedLanes)) {
      currentTime = suspendedLanes & -suspendedLanes;
      if (currentTime === root2.callbackPriority) return currentTime;
      null !== pingedLanes && cancelCallback$1(pingedLanes);
      switch (lanesToEventPriority(suspendedLanes)) {
        case 2:
        case 8:
          suspendedLanes = UserBlockingPriority;
          break;
        case 32:
          suspendedLanes = NormalPriority$1;
          break;
        case 268435456:
          suspendedLanes = IdlePriority;
          break;
        default:
          suspendedLanes = NormalPriority$1;
      }
      pingedLanes = performWorkOnRootViaSchedulerTask.bind(null, root2);
      suspendedLanes = scheduleCallback$3(suspendedLanes, pingedLanes);
      root2.callbackPriority = currentTime;
      root2.callbackNode = suspendedLanes;
      return currentTime;
    }
    null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes);
    root2.callbackPriority = 2;
    root2.callbackNode = null;
    return 2;
  }
  function performWorkOnRootViaSchedulerTask(root2, didTimeout) {
    if (0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus)
      return root2.callbackNode = null, root2.callbackPriority = 0, null;
    var originalCallbackNode = root2.callbackNode;
    if (flushPendingEffects() && root2.callbackNode !== originalCallbackNode)
      return null;
    var workInProgressRootRenderLanes$jscomp$0 = workInProgressRootRenderLanes;
    workInProgressRootRenderLanes$jscomp$0 = getNextLanes(
      root2,
      root2 === workInProgressRoot ? workInProgressRootRenderLanes$jscomp$0 : 0,
      null !== root2.cancelPendingCommit || -1 !== root2.timeoutHandle
    );
    if (0 === workInProgressRootRenderLanes$jscomp$0) return null;
    performWorkOnRoot(root2, workInProgressRootRenderLanes$jscomp$0, didTimeout);
    scheduleTaskForRootDuringMicrotask(root2, now());
    return null != root2.callbackNode && root2.callbackNode === originalCallbackNode ? performWorkOnRootViaSchedulerTask.bind(null, root2) : null;
  }
  function performSyncWorkOnRoot(root2, lanes) {
    if (flushPendingEffects()) return null;
    performWorkOnRoot(root2, lanes, true);
  }
  function scheduleImmediateRootScheduleTask() {
    scheduleMicrotask(function() {
      0 !== (executionContext & 6) ? scheduleCallback$3(
        ImmediatePriority,
        processRootScheduleInImmediateTask
      ) : processRootScheduleInMicrotask();
    });
  }
  function requestTransitionLane() {
    if (0 === currentEventTransitionLane) {
      var actionScopeLane = currentEntangledLane;
      0 === actionScopeLane && (actionScopeLane = nextTransitionUpdateLane, nextTransitionUpdateLane <<= 1, 0 === (nextTransitionUpdateLane & 261888) && (nextTransitionUpdateLane = 256));
      currentEventTransitionLane = actionScopeLane;
    }
    return currentEventTransitionLane;
  }
  function coerceFormActionProp(actionProp) {
    return null == actionProp || "symbol" === typeof actionProp || "boolean" === typeof actionProp ? null : "function" === typeof actionProp ? actionProp : sanitizeURL(actionProp);
  }
  function extractEvents$1(dispatchQueue, domEventName, maybeTargetInst, nativeEvent, nativeEventTarget) {
    if ("submit" === domEventName && maybeTargetInst && maybeTargetInst.stateNode === nativeEventTarget) {
      var action = coerceFormActionProp(
        (nativeEventTarget[internalPropsKey] || null).action
      ), submitter = nativeEvent.submitter;
      submitter && (domEventName = (domEventName = submitter[internalPropsKey] || null) ? coerceFormActionProp(domEventName.formAction) : submitter.getAttribute("formAction"), null !== domEventName && (action = domEventName, submitter = null));
      var event = new SyntheticEvent(
        "action",
        "action",
        null,
        nativeEvent,
        nativeEventTarget
      );
      dispatchQueue.push({
        event,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (nativeEvent.defaultPrevented) {
                if (0 !== currentEventTransitionLane) {
                  var formData = new FormData(nativeEventTarget, submitter);
                  startHostTransition(
                    maybeTargetInst,
                    {
                      pending: true,
                      data: formData,
                      method: nativeEventTarget.method,
                      action
                    },
                    null,
                    formData
                  );
                }
              } else
                "function" === typeof action && (event.preventDefault(), formData = new FormData(nativeEventTarget, submitter), startHostTransition(
                  maybeTargetInst,
                  {
                    pending: true,
                    data: formData,
                    method: nativeEventTarget.method,
                    action
                  },
                  action,
                  formData
                ));
            },
            currentTarget: nativeEventTarget
          }
        ]
      });
    }
  }
  for (var i$jscomp$inline_1667 = 0; i$jscomp$inline_1667 < simpleEventPluginEvents.length; i$jscomp$inline_1667++) {
    var eventName$jscomp$inline_1668 = simpleEventPluginEvents[i$jscomp$inline_1667], domEventName$jscomp$inline_1669 = eventName$jscomp$inline_1668.toLowerCase(), capitalizedEvent$jscomp$inline_1670 = eventName$jscomp$inline_1668[0].toUpperCase() + eventName$jscomp$inline_1668.slice(1);
    registerSimpleEvent(
      domEventName$jscomp$inline_1669,
      "on" + capitalizedEvent$jscomp$inline_1670
    );
  }
  registerSimpleEvent(ANIMATION_END, "onAnimationEnd");
  registerSimpleEvent(ANIMATION_ITERATION, "onAnimationIteration");
  registerSimpleEvent(ANIMATION_START, "onAnimationStart");
  registerSimpleEvent("dblclick", "onDoubleClick");
  registerSimpleEvent("focusin", "onFocus");
  registerSimpleEvent("focusout", "onBlur");
  registerSimpleEvent(TRANSITION_RUN, "onTransitionRun");
  registerSimpleEvent(TRANSITION_START, "onTransitionStart");
  registerSimpleEvent(TRANSITION_CANCEL, "onTransitionCancel");
  registerSimpleEvent(TRANSITION_END, "onTransitionEnd");
  registerDirectEvent("onMouseEnter", ["mouseout", "mouseover"]);
  registerDirectEvent("onMouseLeave", ["mouseout", "mouseover"]);
  registerDirectEvent("onPointerEnter", ["pointerout", "pointerover"]);
  registerDirectEvent("onPointerLeave", ["pointerout", "pointerover"]);
  registerTwoPhaseEvent(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  );
  registerTwoPhaseEvent(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  );
  registerTwoPhaseEvent("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]);
  registerTwoPhaseEvent(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  );
  registerTwoPhaseEvent(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  );
  registerTwoPhaseEvent(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var mediaEventTypes = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), nonDelegatedEvents = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mediaEventTypes)
  );
  function processDispatchQueue(dispatchQueue, eventSystemFlags) {
    eventSystemFlags = 0 !== (eventSystemFlags & 4);
    for (var i = 0; i < dispatchQueue.length; i++) {
      var _dispatchQueue$i = dispatchQueue[i], event = _dispatchQueue$i.event;
      _dispatchQueue$i = _dispatchQueue$i.listeners;
      a: {
        var previousInstance = void 0;
        if (eventSystemFlags)
          for (var i$jscomp$0 = _dispatchQueue$i.length - 1; 0 <= i$jscomp$0; i$jscomp$0--) {
            var _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0], instance = _dispatchListeners$i.instance, currentTarget = _dispatchListeners$i.currentTarget;
            _dispatchListeners$i = _dispatchListeners$i.listener;
            if (instance !== previousInstance && event.isPropagationStopped())
              break a;
            previousInstance = _dispatchListeners$i;
            event.currentTarget = currentTarget;
            try {
              previousInstance(event);
            } catch (error) {
              reportGlobalError(error);
            }
            event.currentTarget = null;
            previousInstance = instance;
          }
        else
          for (i$jscomp$0 = 0; i$jscomp$0 < _dispatchQueue$i.length; i$jscomp$0++) {
            _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0];
            instance = _dispatchListeners$i.instance;
            currentTarget = _dispatchListeners$i.currentTarget;
            _dispatchListeners$i = _dispatchListeners$i.listener;
            if (instance !== previousInstance && event.isPropagationStopped())
              break a;
            previousInstance = _dispatchListeners$i;
            event.currentTarget = currentTarget;
            try {
              previousInstance(event);
            } catch (error) {
              reportGlobalError(error);
            }
            event.currentTarget = null;
            previousInstance = instance;
          }
      }
    }
  }
  function listenToNonDelegatedEvent(domEventName, targetElement) {
    var JSCompiler_inline_result = targetElement[internalEventHandlersKey];
    void 0 === JSCompiler_inline_result && (JSCompiler_inline_result = targetElement[internalEventHandlersKey] = /* @__PURE__ */ new Set());
    var listenerSetKey = domEventName + "__bubble";
    JSCompiler_inline_result.has(listenerSetKey) || (addTrappedEventListener(targetElement, domEventName, 2, false), JSCompiler_inline_result.add(listenerSetKey));
  }
  function listenToNativeEvent(domEventName, isCapturePhaseListener, target) {
    var eventSystemFlags = 0;
    isCapturePhaseListener && (eventSystemFlags |= 4);
    addTrappedEventListener(
      target,
      domEventName,
      eventSystemFlags,
      isCapturePhaseListener
    );
  }
  var listeningMarker = "_reactListening" + Math.random().toString(36).slice(2);
  function listenToAllSupportedEvents(rootContainerElement) {
    if (!rootContainerElement[listeningMarker]) {
      rootContainerElement[listeningMarker] = true;
      allNativeEvents.forEach(function(domEventName) {
        "selectionchange" !== domEventName && (nonDelegatedEvents.has(domEventName) || listenToNativeEvent(domEventName, false, rootContainerElement), listenToNativeEvent(domEventName, true, rootContainerElement));
      });
      var ownerDocument = 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
      null === ownerDocument || ownerDocument[listeningMarker] || (ownerDocument[listeningMarker] = true, listenToNativeEvent("selectionchange", false, ownerDocument));
    }
  }
  function addTrappedEventListener(targetContainer, domEventName, eventSystemFlags, isCapturePhaseListener) {
    switch (getEventPriority(domEventName)) {
      case 2:
        var listenerWrapper = dispatchDiscreteEvent;
        break;
      case 8:
        listenerWrapper = dispatchContinuousEvent;
        break;
      default:
        listenerWrapper = dispatchEvent;
    }
    eventSystemFlags = listenerWrapper.bind(
      null,
      domEventName,
      eventSystemFlags,
      targetContainer
    );
    listenerWrapper = void 0;
    !passiveBrowserEventsSupported || "touchstart" !== domEventName && "touchmove" !== domEventName && "wheel" !== domEventName || (listenerWrapper = true);
    isCapturePhaseListener ? void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
      capture: true,
      passive: listenerWrapper
    }) : targetContainer.addEventListener(domEventName, eventSystemFlags, true) : void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
      passive: listenerWrapper
    }) : targetContainer.addEventListener(domEventName, eventSystemFlags, false);
  }
  function dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, targetInst$jscomp$0, targetContainer) {
    var ancestorInst = targetInst$jscomp$0;
    if (0 === (eventSystemFlags & 1) && 0 === (eventSystemFlags & 2) && null !== targetInst$jscomp$0)
      a: for (; ; ) {
        if (null === targetInst$jscomp$0) return;
        var nodeTag = targetInst$jscomp$0.tag;
        if (3 === nodeTag || 4 === nodeTag) {
          var container = targetInst$jscomp$0.stateNode.containerInfo;
          if (container === targetContainer) break;
          if (4 === nodeTag)
            for (nodeTag = targetInst$jscomp$0.return; null !== nodeTag; ) {
              var grandTag = nodeTag.tag;
              if ((3 === grandTag || 4 === grandTag) && nodeTag.stateNode.containerInfo === targetContainer)
                return;
              nodeTag = nodeTag.return;
            }
          for (; null !== container; ) {
            nodeTag = getClosestInstanceFromNode(container);
            if (null === nodeTag) return;
            grandTag = nodeTag.tag;
            if (5 === grandTag || 6 === grandTag || 26 === grandTag || 27 === grandTag) {
              targetInst$jscomp$0 = ancestorInst = nodeTag;
              continue a;
            }
            container = container.parentNode;
          }
        }
        targetInst$jscomp$0 = targetInst$jscomp$0.return;
      }
    batchedUpdates$1(function() {
      var targetInst = ancestorInst, nativeEventTarget = getEventTarget(nativeEvent), dispatchQueue = [];
      a: {
        var reactName = topLevelEventsToReactNames.get(domEventName);
        if (void 0 !== reactName) {
          var SyntheticEventCtor = SyntheticEvent, reactEventType = domEventName;
          switch (domEventName) {
            case "keypress":
              if (0 === getEventCharCode(nativeEvent)) break a;
            case "keydown":
            case "keyup":
              SyntheticEventCtor = SyntheticKeyboardEvent;
              break;
            case "focusin":
              reactEventType = "focus";
              SyntheticEventCtor = SyntheticFocusEvent;
              break;
            case "focusout":
              reactEventType = "blur";
              SyntheticEventCtor = SyntheticFocusEvent;
              break;
            case "beforeblur":
            case "afterblur":
              SyntheticEventCtor = SyntheticFocusEvent;
              break;
            case "click":
              if (2 === nativeEvent.button) break a;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              SyntheticEventCtor = SyntheticMouseEvent;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              SyntheticEventCtor = SyntheticDragEvent;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              SyntheticEventCtor = SyntheticTouchEvent;
              break;
            case ANIMATION_END:
            case ANIMATION_ITERATION:
            case ANIMATION_START:
              SyntheticEventCtor = SyntheticAnimationEvent;
              break;
            case TRANSITION_END:
              SyntheticEventCtor = SyntheticTransitionEvent;
              break;
            case "scroll":
            case "scrollend":
              SyntheticEventCtor = SyntheticUIEvent;
              break;
            case "wheel":
              SyntheticEventCtor = SyntheticWheelEvent;
              break;
            case "copy":
            case "cut":
            case "paste":
              SyntheticEventCtor = SyntheticClipboardEvent;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              SyntheticEventCtor = SyntheticPointerEvent;
              break;
            case "submit":
              SyntheticEventCtor = SyntheticSubmitEvent;
              break;
            case "toggle":
            case "beforetoggle":
              SyntheticEventCtor = SyntheticToggleEvent;
          }
          var inCapturePhase = 0 !== (eventSystemFlags & 4), accumulateTargetOnly = !inCapturePhase && ("scroll" === domEventName || "scrollend" === domEventName), reactEventName = inCapturePhase ? null !== reactName ? reactName + "Capture" : null : reactName;
          inCapturePhase = [];
          for (var instance = targetInst, lastHostComponent; null !== instance; ) {
            var _instance = instance;
            lastHostComponent = _instance.stateNode;
            _instance = _instance.tag;
            5 !== _instance && 26 !== _instance && 27 !== _instance || null === lastHostComponent || null === reactEventName || (_instance = getListener(instance, reactEventName), null != _instance && inCapturePhase.push(
              createDispatchListener(instance, _instance, lastHostComponent)
            ));
            if (accumulateTargetOnly) break;
            instance = instance.return;
          }
          0 < inCapturePhase.length && (reactName = new SyntheticEventCtor(
            reactName,
            reactEventType,
            null,
            nativeEvent,
            nativeEventTarget
          ), dispatchQueue.push({ event: reactName, listeners: inCapturePhase }));
        }
      }
      if (0 === (eventSystemFlags & 7)) {
        a: {
          SyntheticEventCtor = "mouseover" === domEventName || "pointerover" === domEventName;
          reactName = "mouseout" === domEventName || "pointerout" === domEventName;
          if (SyntheticEventCtor && nativeEvent !== currentReplayingEvent && (reactEventType = nativeEvent.relatedTarget || nativeEvent.fromElement) && (getClosestInstanceFromNode(reactEventType) || reactEventType[internalContainerInstanceKey]))
            break a;
          if (reactName || SyntheticEventCtor) {
            reactEventType = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget : (SyntheticEventCtor = nativeEventTarget.ownerDocument) ? SyntheticEventCtor.defaultView || SyntheticEventCtor.parentWindow : window;
            if (reactName) {
              if (SyntheticEventCtor = nativeEvent.relatedTarget || nativeEvent.toElement, reactName = targetInst, SyntheticEventCtor = SyntheticEventCtor ? getClosestInstanceFromNode(SyntheticEventCtor) : null, null !== SyntheticEventCtor && (accumulateTargetOnly = getNearestMountedFiber(SyntheticEventCtor), inCapturePhase = SyntheticEventCtor.tag, SyntheticEventCtor !== accumulateTargetOnly || 5 !== inCapturePhase && 27 !== inCapturePhase && 6 !== inCapturePhase))
                SyntheticEventCtor = null;
            } else reactName = null, SyntheticEventCtor = targetInst;
            if (reactName !== SyntheticEventCtor) {
              inCapturePhase = SyntheticMouseEvent;
              _instance = "onMouseLeave";
              reactEventName = "onMouseEnter";
              instance = "mouse";
              if ("pointerout" === domEventName || "pointerover" === domEventName)
                inCapturePhase = SyntheticPointerEvent, _instance = "onPointerLeave", reactEventName = "onPointerEnter", instance = "pointer";
              accumulateTargetOnly = null == reactName ? reactEventType : getNodeFromInstance(reactName);
              lastHostComponent = null == SyntheticEventCtor ? reactEventType : getNodeFromInstance(SyntheticEventCtor);
              reactEventType = new inCapturePhase(
                _instance,
                instance + "leave",
                reactName,
                nativeEvent,
                nativeEventTarget
              );
              reactEventType.target = accumulateTargetOnly;
              reactEventType.relatedTarget = lastHostComponent;
              _instance = null;
              getClosestInstanceFromNode(nativeEventTarget) === targetInst && (inCapturePhase = new inCapturePhase(
                reactEventName,
                instance + "enter",
                SyntheticEventCtor,
                nativeEvent,
                nativeEventTarget
              ), inCapturePhase.target = lastHostComponent, inCapturePhase.relatedTarget = accumulateTargetOnly, _instance = inCapturePhase);
              accumulateTargetOnly = _instance;
              inCapturePhase = reactName && SyntheticEventCtor ? getLowestCommonAncestor(
                reactName,
                SyntheticEventCtor,
                getParent
              ) : null;
              null !== reactName && accumulateEnterLeaveListenersForEvent(
                dispatchQueue,
                reactEventType,
                reactName,
                inCapturePhase,
                false
              );
              null !== SyntheticEventCtor && null !== accumulateTargetOnly && accumulateEnterLeaveListenersForEvent(
                dispatchQueue,
                accumulateTargetOnly,
                SyntheticEventCtor,
                inCapturePhase,
                true
              );
            }
          }
        }
        a: {
          reactName = targetInst ? getNodeFromInstance(targetInst) : window;
          SyntheticEventCtor = reactName.nodeName && reactName.nodeName.toLowerCase();
          if ("select" === SyntheticEventCtor || "input" === SyntheticEventCtor && "file" === reactName.type)
            var getTargetInstFunc = getTargetInstForChangeEvent;
          else if (isTextInputElement(reactName))
            if (isInputEventSupported)
              getTargetInstFunc = getTargetInstForInputOrChangeEvent;
            else {
              getTargetInstFunc = getTargetInstForInputEventPolyfill;
              var handleEventFunc = handleEventsForInputEventPolyfill;
            }
          else
            SyntheticEventCtor = reactName.nodeName, !SyntheticEventCtor || "input" !== SyntheticEventCtor.toLowerCase() || "checkbox" !== reactName.type && "radio" !== reactName.type ? targetInst && isCustomElement(targetInst.elementType) && (getTargetInstFunc = getTargetInstForChangeEvent) : getTargetInstFunc = getTargetInstForClickEvent;
          if (getTargetInstFunc && (getTargetInstFunc = getTargetInstFunc(domEventName, targetInst))) {
            createAndAccumulateChangeEvent(
              dispatchQueue,
              getTargetInstFunc,
              nativeEvent,
              nativeEventTarget
            );
            break a;
          }
          handleEventFunc && handleEventFunc(domEventName, reactName, targetInst);
        }
        handleEventFunc = targetInst ? getNodeFromInstance(targetInst) : window;
        switch (domEventName) {
          case "focusin":
            if (isTextInputElement(handleEventFunc) || "true" === handleEventFunc.contentEditable)
              activeElement = handleEventFunc, activeElementInst = targetInst, lastSelection = null;
            break;
          case "focusout":
            lastSelection = activeElementInst = activeElement = null;
            break;
          case "mousedown":
            mouseDown = true;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            mouseDown = false;
            constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
            break;
          case "selectionchange":
            if (skipSelectionChangeEvent) break;
          case "keydown":
          case "keyup":
            constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
        }
        var fallbackData;
        if (canUseCompositionEvent)
          b: {
            switch (domEventName) {
              case "compositionstart":
                var eventType = "onCompositionStart";
                break b;
              case "compositionend":
                eventType = "onCompositionEnd";
                break b;
              case "compositionupdate":
                eventType = "onCompositionUpdate";
                break b;
            }
            eventType = void 0;
          }
        else
          isComposing ? isFallbackCompositionEnd(domEventName, nativeEvent) && (eventType = "onCompositionEnd") : "keydown" === domEventName && 229 === nativeEvent.keyCode && (eventType = "onCompositionStart");
        eventType && (useFallbackCompositionData && "ko" !== nativeEvent.locale && (isComposing || "onCompositionStart" !== eventType ? "onCompositionEnd" === eventType && isComposing && (fallbackData = getData()) : (root = nativeEventTarget, startText = "value" in root ? root.value : root.textContent, isComposing = true)), handleEventFunc = accumulateTwoPhaseListeners(targetInst, eventType), 0 < handleEventFunc.length && (eventType = new SyntheticCompositionEvent(
          eventType,
          domEventName,
          null,
          nativeEvent,
          nativeEventTarget
        ), dispatchQueue.push({ event: eventType, listeners: handleEventFunc }), fallbackData ? eventType.data = fallbackData : (fallbackData = getDataFromCustomEvent(nativeEvent), null !== fallbackData && (eventType.data = fallbackData))));
        if (fallbackData = canUseTextInputEvent ? getNativeBeforeInputChars(domEventName, nativeEvent) : getFallbackBeforeInputChars(domEventName, nativeEvent))
          eventType = accumulateTwoPhaseListeners(targetInst, "onBeforeInput"), 0 < eventType.length && (handleEventFunc = new SyntheticCompositionEvent(
            "onBeforeInput",
            "beforeinput",
            null,
            nativeEvent,
            nativeEventTarget
          ), dispatchQueue.push({
            event: handleEventFunc,
            listeners: eventType
          }), handleEventFunc.data = fallbackData);
        extractEvents$1(
          dispatchQueue,
          domEventName,
          targetInst,
          nativeEvent,
          nativeEventTarget
        );
      }
      processDispatchQueue(dispatchQueue, eventSystemFlags);
    });
  }
  function createDispatchListener(instance, listener, currentTarget) {
    return {
      instance,
      listener,
      currentTarget
    };
  }
  function accumulateTwoPhaseListeners(targetFiber, reactName) {
    for (var captureName = reactName + "Capture", listeners = []; null !== targetFiber; ) {
      var _instance2 = targetFiber, stateNode = _instance2.stateNode;
      _instance2 = _instance2.tag;
      5 !== _instance2 && 26 !== _instance2 && 27 !== _instance2 || null === stateNode || (_instance2 = getListener(targetFiber, captureName), null != _instance2 && listeners.unshift(
        createDispatchListener(targetFiber, _instance2, stateNode)
      ), _instance2 = getListener(targetFiber, reactName), null != _instance2 && listeners.push(
        createDispatchListener(targetFiber, _instance2, stateNode)
      ));
      if (3 === targetFiber.tag) return listeners;
      targetFiber = targetFiber.return;
    }
    return [];
  }
  function getParent(inst) {
    if (null === inst) return null;
    do
      inst = inst.return;
    while (inst && 5 !== inst.tag && 27 !== inst.tag);
    return inst ? inst : null;
  }
  function accumulateEnterLeaveListenersForEvent(dispatchQueue, event, target, common, inCapturePhase) {
    for (var registrationName = event._reactName, listeners = []; null !== target && target !== common; ) {
      var _instance3 = target, alternate = _instance3.alternate, stateNode = _instance3.stateNode;
      _instance3 = _instance3.tag;
      if (null !== alternate && alternate === common) break;
      5 !== _instance3 && 26 !== _instance3 && 27 !== _instance3 || null === stateNode || (alternate = stateNode, inCapturePhase ? (stateNode = getListener(target, registrationName), null != stateNode && listeners.unshift(
        createDispatchListener(target, stateNode, alternate)
      )) : inCapturePhase || (stateNode = getListener(target, registrationName), null != stateNode && listeners.push(
        createDispatchListener(target, stateNode, alternate)
      )));
      target = target.return;
    }
    0 !== listeners.length && dispatchQueue.push({ event, listeners });
  }
  var NORMALIZE_NEWLINES_REGEX = /\r\n?/g, NORMALIZE_NULL_AND_REPLACEMENT_REGEX = /\u0000|\uFFFD/g;
  function normalizeMarkupForTextOrAttribute(markup) {
    return ("string" === typeof markup ? markup : "" + markup).replace(NORMALIZE_NEWLINES_REGEX, "\n").replace(NORMALIZE_NULL_AND_REPLACEMENT_REGEX, "");
  }
  function checkForUnmatchedText(serverText, clientText) {
    clientText = normalizeMarkupForTextOrAttribute(clientText);
    return normalizeMarkupForTextOrAttribute(serverText) === clientText ? true : false;
  }
  function setProp(domElement, tag, key, value, props, prevValue) {
    switch (key) {
      case "children":
        if ("string" === typeof value)
          "body" === tag || "textarea" === tag && "" === value || setTextContent(domElement, value);
        else if ("number" === typeof value || "bigint" === typeof value)
          "body" !== tag && setTextContent(domElement, "" + value);
        else return;
        break;
      case "className":
        setValueForKnownAttribute(domElement, "class", value);
        break;
      case "tabIndex":
        setValueForKnownAttribute(domElement, "tabindex", value);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        setValueForKnownAttribute(domElement, key, value);
        break;
      case "style":
        setValueForStyles(domElement, value, prevValue);
        return;
      case "data":
        if ("object" !== tag) {
          setValueForKnownAttribute(domElement, "data", value);
          break;
        }
      case "src":
      case "href":
        if ("" === value && ("a" !== tag || "href" !== key)) {
          domElement.removeAttribute(key);
          break;
        }
        if (null == value || "function" === typeof value || "symbol" === typeof value || "boolean" === typeof value) {
          domElement.removeAttribute(key);
          break;
        }
        value = sanitizeURL(value);
        domElement.setAttribute(key, value);
        break;
      case "action":
      case "formAction":
        if ("function" === typeof value) {
          domElement.setAttribute(
            key,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          "function" === typeof prevValue && ("formAction" === key ? ("input" !== tag && setProp(domElement, tag, "name", props.name, props, null), setProp(
            domElement,
            tag,
            "formEncType",
            props.formEncType,
            props,
            null
          ), setProp(
            domElement,
            tag,
            "formMethod",
            props.formMethod,
            props,
            null
          ), setProp(
            domElement,
            tag,
            "formTarget",
            props.formTarget,
            props,
            null
          )) : (setProp(domElement, tag, "encType", props.encType, props, null), setProp(domElement, tag, "method", props.method, props, null), setProp(domElement, tag, "target", props.target, props, null)));
        if (null == value || "symbol" === typeof value || "boolean" === typeof value) {
          domElement.removeAttribute(key);
          break;
        }
        value = sanitizeURL(value);
        domElement.setAttribute(key, value);
        break;
      case "onClick":
        null != value && (domElement.onclick = noop$1);
        return;
      case "onScroll":
        null != value && listenToNonDelegatedEvent("scroll", domElement);
        return;
      case "onScrollEnd":
        null != value && listenToNonDelegatedEvent("scrollend", domElement);
        return;
      case "dangerouslySetInnerHTML":
        if (null != value) {
          if ("object" !== typeof value || !("__html" in value))
            throw Error(formatProdErrorMessage(61));
          key = value.__html;
          if (null != key) {
            if (null != props.children) throw Error(formatProdErrorMessage(60));
            (null != prevValue ? prevValue.__html : void 0) !== key && (domElement.innerHTML = key);
          }
        }
        break;
      case "multiple":
        domElement.multiple = value && "function" !== typeof value && "symbol" !== typeof value;
        break;
      case "muted":
        domElement.muted = value && "function" !== typeof value && "symbol" !== typeof value;
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (null == value || "function" === typeof value || "boolean" === typeof value || "symbol" === typeof value) {
          domElement.removeAttribute("xlink:href");
          break;
        }
        key = sanitizeURL(value);
        domElement.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          key
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, "") : domElement.removeAttribute(key);
        break;
      case "capture":
      case "download":
        true === value ? domElement.setAttribute(key, "") : false !== value && null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        null != value && "function" !== typeof value && "symbol" !== typeof value && !isNaN(value) && 1 <= value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
        break;
      case "rowSpan":
      case "start":
        null == value || "function" === typeof value || "symbol" === typeof value || isNaN(value) ? domElement.removeAttribute(key) : domElement.setAttribute(key, value);
        break;
      case "popover":
        listenToNonDelegatedEvent("beforetoggle", domElement);
        listenToNonDelegatedEvent("toggle", domElement);
        setValueForAttribute(domElement, "popover", value);
        break;
      case "xlinkActuate":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          value
        );
        break;
      case "xlinkArcrole":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          value
        );
        break;
      case "xlinkRole":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          value
        );
        break;
      case "xlinkShow":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          value
        );
        break;
      case "xlinkTitle":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          value
        );
        break;
      case "xlinkType":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          value
        );
        break;
      case "xmlBase":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          value
        );
        break;
      case "xmlLang":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          value
        );
        break;
      case "xmlSpace":
        setValueForNamespacedAttribute(
          domElement,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          value
        );
        break;
      case "is":
        setValueForAttribute(domElement, "is", value);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < key.length) || "o" !== key[0] && "O" !== key[0] || "n" !== key[1] && "N" !== key[1])
          key = aliases.get(key) || key, setValueForAttribute(domElement, key, value);
        else return;
    }
    viewTransitionMutationContext = true;
  }
  function setPropOnCustomElement(domElement, tag, key, value, props, prevValue) {
    switch (key) {
      case "style":
        setValueForStyles(domElement, value, prevValue);
        return;
      case "dangerouslySetInnerHTML":
        if (null != value) {
          if ("object" !== typeof value || !("__html" in value))
            throw Error(formatProdErrorMessage(61));
          key = value.__html;
          if (null != key) {
            if (null != props.children) throw Error(formatProdErrorMessage(60));
            (null != prevValue ? prevValue.__html : void 0) !== key && (domElement.innerHTML = key);
          }
        }
        break;
      case "children":
        if ("string" === typeof value) setTextContent(domElement, value);
        else if ("number" === typeof value || "bigint" === typeof value)
          setTextContent(domElement, "" + value);
        else return;
        break;
      case "onScroll":
        null != value && listenToNonDelegatedEvent("scroll", domElement);
        return;
      case "onScrollEnd":
        null != value && listenToNonDelegatedEvent("scrollend", domElement);
        return;
      case "onClick":
        null != value && (domElement.onclick = noop$1);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!registrationNameDependencies.hasOwnProperty(key))
          a: {
            if ("o" === key[0] && "n" === key[1] && (props = key.endsWith("Capture"), prevValue = key.slice(2, props ? key.length - 7 : void 0), tag = domElement[internalPropsKey] || null, tag = null != tag ? tag[key] : null, "function" === typeof tag && domElement.removeEventListener(prevValue, tag, props), "function" === typeof value)) {
              "function" !== typeof tag && null !== tag && (key in domElement ? domElement[key] = null : domElement.hasAttribute(key) && domElement.removeAttribute(key));
              domElement.addEventListener(prevValue, value, props);
              break a;
            }
            viewTransitionMutationContext = true;
            key in domElement ? domElement[key] = value : true === value ? domElement.setAttribute(key, "") : setValueForAttribute(domElement, key, value);
          }
        return;
    }
    viewTransitionMutationContext = true;
  }
  function setInitialProperties(domElement, tag, props) {
    switch (tag) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        listenToNonDelegatedEvent("error", domElement);
        listenToNonDelegatedEvent("load", domElement);
        var hasSrc = false, hasSrcSet = false, propKey;
        for (propKey in props)
          if (props.hasOwnProperty(propKey)) {
            var propValue = props[propKey];
            if (null != propValue)
              switch (propKey) {
                case "src":
                  hasSrc = true;
                  break;
                case "srcSet":
                  hasSrcSet = true;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(formatProdErrorMessage(137, tag));
                default:
                  setProp(domElement, tag, propKey, propValue, props, null);
              }
          }
        hasSrcSet && setProp(domElement, tag, "srcSet", props.srcSet, props, null);
        hasSrc && setProp(domElement, tag, "src", props.src, props, null);
        return;
      case "input":
        listenToNonDelegatedEvent("invalid", domElement);
        var defaultValue = propKey = propValue = hasSrcSet = null, checked = null, defaultChecked = null;
        for (hasSrc in props)
          if (props.hasOwnProperty(hasSrc)) {
            var propValue$204 = props[hasSrc];
            if (null != propValue$204)
              switch (hasSrc) {
                case "name":
                  hasSrcSet = propValue$204;
                  break;
                case "type":
                  propValue = propValue$204;
                  break;
                case "checked":
                  checked = propValue$204;
                  break;
                case "defaultChecked":
                  defaultChecked = propValue$204;
                  break;
                case "value":
                  propKey = propValue$204;
                  break;
                case "defaultValue":
                  defaultValue = propValue$204;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (null != propValue$204)
                    throw Error(formatProdErrorMessage(137, tag));
                  break;
                default:
                  setProp(domElement, tag, hasSrc, propValue$204, props, null);
              }
          }
        initInput(
          domElement,
          propKey,
          defaultValue,
          checked,
          defaultChecked,
          propValue,
          hasSrcSet,
          false
        );
        return;
      case "select":
        listenToNonDelegatedEvent("invalid", domElement);
        hasSrc = propValue = propKey = null;
        for (hasSrcSet in props)
          if (props.hasOwnProperty(hasSrcSet) && (defaultValue = props[hasSrcSet], null != defaultValue))
            switch (hasSrcSet) {
              case "value":
                propKey = defaultValue;
                break;
              case "defaultValue":
                propValue = defaultValue;
                break;
              case "multiple":
                hasSrc = defaultValue;
              default:
                setProp(domElement, tag, hasSrcSet, defaultValue, props, null);
            }
        tag = propKey;
        props = propValue;
        domElement.multiple = !!hasSrc;
        null != tag ? updateOptions(domElement, !!hasSrc, tag, false) : null != props && updateOptions(domElement, !!hasSrc, props, true);
        return;
      case "textarea":
        listenToNonDelegatedEvent("invalid", domElement);
        propKey = hasSrcSet = hasSrc = null;
        for (propValue in props)
          if (props.hasOwnProperty(propValue) && (defaultValue = props[propValue], null != defaultValue))
            switch (propValue) {
              case "value":
                hasSrc = defaultValue;
                break;
              case "defaultValue":
                hasSrcSet = defaultValue;
                break;
              case "children":
                propKey = defaultValue;
                break;
              case "dangerouslySetInnerHTML":
                if (null != defaultValue) throw Error(formatProdErrorMessage(91));
                break;
              default:
                setProp(domElement, tag, propValue, defaultValue, props, null);
            }
        initTextarea(domElement, hasSrc, hasSrcSet, propKey);
        return;
      case "option":
        for (checked in props)
          if (props.hasOwnProperty(checked) && (hasSrc = props[checked], null != hasSrc))
            switch (checked) {
              case "selected":
                domElement.selected = hasSrc && "function" !== typeof hasSrc && "symbol" !== typeof hasSrc;
                break;
              default:
                setProp(domElement, tag, checked, hasSrc, props, null);
            }
        return;
      case "dialog":
        listenToNonDelegatedEvent("beforetoggle", domElement);
        listenToNonDelegatedEvent("toggle", domElement);
        listenToNonDelegatedEvent("cancel", domElement);
        listenToNonDelegatedEvent("close", domElement);
        break;
      case "iframe":
      case "object":
        listenToNonDelegatedEvent("load", domElement);
        break;
      case "video":
      case "audio":
        for (hasSrc = 0; hasSrc < mediaEventTypes.length; hasSrc++)
          listenToNonDelegatedEvent(mediaEventTypes[hasSrc], domElement);
        break;
      case "image":
        listenToNonDelegatedEvent("error", domElement);
        listenToNonDelegatedEvent("load", domElement);
        break;
      case "details":
        listenToNonDelegatedEvent("toggle", domElement);
        break;
      case "embed":
      case "source":
      case "link":
        listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (defaultChecked in props)
          if (props.hasOwnProperty(defaultChecked) && (hasSrc = props[defaultChecked], null != hasSrc))
            switch (defaultChecked) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(formatProdErrorMessage(137, tag));
              default:
                setProp(domElement, tag, defaultChecked, hasSrc, props, null);
            }
        return;
      default:
        if (isCustomElement(tag)) {
          for (propValue$204 in props)
            props.hasOwnProperty(propValue$204) && (hasSrc = props[propValue$204], void 0 !== hasSrc && setPropOnCustomElement(
              domElement,
              tag,
              propValue$204,
              hasSrc,
              props,
              void 0
            ));
          return;
        }
    }
    for (defaultValue in props)
      props.hasOwnProperty(defaultValue) && (hasSrc = props[defaultValue], null != hasSrc && setProp(domElement, tag, defaultValue, hasSrc, props, null));
  }
  var emptyProps = {};
  function updateProperties(domElement, tag, lastProps, nextProps) {
    switch (tag) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var name = null, type = null, value = null, defaultValue = null, lastDefaultValue = null, checked = null, defaultChecked = null;
        for (propKey in lastProps) {
          var lastProp = lastProps[propKey];
          if (lastProps.hasOwnProperty(propKey) && null != lastProp)
            switch (propKey) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                lastDefaultValue = lastProp;
              default:
                nextProps.hasOwnProperty(propKey) || setProp(domElement, tag, propKey, null, nextProps, lastProp);
            }
        }
        for (var propKey$221 in nextProps) {
          var propKey = nextProps[propKey$221];
          lastProp = lastProps[propKey$221];
          if (nextProps.hasOwnProperty(propKey$221) && (null != propKey || null != lastProp))
            switch (propKey$221) {
              case "type":
                propKey !== lastProp && (viewTransitionMutationContext = true);
                type = propKey;
                break;
              case "name":
                propKey !== lastProp && (viewTransitionMutationContext = true);
                name = propKey;
                break;
              case "checked":
                propKey !== lastProp && (viewTransitionMutationContext = true);
                checked = propKey;
                break;
              case "defaultChecked":
                propKey !== lastProp && (viewTransitionMutationContext = true);
                defaultChecked = propKey;
                break;
              case "value":
                propKey !== lastProp && (viewTransitionMutationContext = true);
                value = propKey;
                break;
              case "defaultValue":
                propKey !== lastProp && (viewTransitionMutationContext = true);
                defaultValue = propKey;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (null != propKey)
                  throw Error(formatProdErrorMessage(137, tag));
                break;
              default:
                propKey !== lastProp && setProp(
                  domElement,
                  tag,
                  propKey$221,
                  propKey,
                  nextProps,
                  lastProp
                );
            }
        }
        updateInput(
          domElement,
          value,
          defaultValue,
          lastDefaultValue,
          checked,
          defaultChecked,
          type,
          name
        );
        return;
      case "select":
        propKey = value = defaultValue = propKey$221 = null;
        for (type in lastProps)
          if (lastDefaultValue = lastProps[type], lastProps.hasOwnProperty(type) && null != lastDefaultValue)
            switch (type) {
              case "value":
                break;
              case "multiple":
                propKey = lastDefaultValue;
              default:
                nextProps.hasOwnProperty(type) || setProp(
                  domElement,
                  tag,
                  type,
                  null,
                  nextProps,
                  lastDefaultValue
                );
            }
        for (name in nextProps)
          if (type = nextProps[name], lastDefaultValue = lastProps[name], nextProps.hasOwnProperty(name) && (null != type || null != lastDefaultValue))
            switch (name) {
              case "value":
                type !== lastDefaultValue && (viewTransitionMutationContext = true);
                propKey$221 = type;
                break;
              case "defaultValue":
                type !== lastDefaultValue && (viewTransitionMutationContext = true);
                defaultValue = type;
                break;
              case "multiple":
                type !== lastDefaultValue && (viewTransitionMutationContext = true), value = type;
              default:
                type !== lastDefaultValue && setProp(
                  domElement,
                  tag,
                  name,
                  type,
                  nextProps,
                  lastDefaultValue
                );
            }
        tag = defaultValue;
        lastProps = value;
        nextProps = propKey;
        null != propKey$221 ? updateOptions(domElement, !!lastProps, propKey$221, false) : !!nextProps !== !!lastProps && (null != tag ? updateOptions(domElement, !!lastProps, tag, true) : updateOptions(domElement, !!lastProps, lastProps ? [] : "", false));
        return;
      case "textarea":
        propKey = propKey$221 = null;
        for (defaultValue in lastProps)
          if (name = lastProps[defaultValue], lastProps.hasOwnProperty(defaultValue) && null != name && !nextProps.hasOwnProperty(defaultValue))
            switch (defaultValue) {
              case "value":
                break;
              case "children":
                break;
              default:
                setProp(domElement, tag, defaultValue, null, nextProps, name);
            }
        for (value in nextProps)
          if (name = nextProps[value], type = lastProps[value], nextProps.hasOwnProperty(value) && (null != name || null != type))
            switch (value) {
              case "value":
                name !== type && (viewTransitionMutationContext = true);
                propKey$221 = name;
                break;
              case "defaultValue":
                name !== type && (viewTransitionMutationContext = true);
                propKey = name;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (null != name) throw Error(formatProdErrorMessage(91));
                break;
              default:
                name !== type && setProp(domElement, tag, value, name, nextProps, type);
            }
        updateTextarea(domElement, propKey$221, propKey);
        return;
      case "option":
        for (var propKey$237 in lastProps)
          if (propKey$221 = lastProps[propKey$237], lastProps.hasOwnProperty(propKey$237) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$237))
            switch (propKey$237) {
              case "selected":
                domElement.selected = false;
                break;
              default:
                setProp(
                  domElement,
                  tag,
                  propKey$237,
                  null,
                  nextProps,
                  propKey$221
                );
            }
        for (lastDefaultValue in nextProps)
          if (propKey$221 = nextProps[lastDefaultValue], propKey = lastProps[lastDefaultValue], nextProps.hasOwnProperty(lastDefaultValue) && propKey$221 !== propKey && (null != propKey$221 || null != propKey))
            switch (lastDefaultValue) {
              case "selected":
                propKey$221 !== propKey && (viewTransitionMutationContext = true);
                domElement.selected = propKey$221 && "function" !== typeof propKey$221 && "symbol" !== typeof propKey$221;
                break;
              default:
                setProp(
                  domElement,
                  tag,
                  lastDefaultValue,
                  propKey$221,
                  nextProps,
                  propKey
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var propKey$242 in lastProps)
          propKey$221 = lastProps[propKey$242], lastProps.hasOwnProperty(propKey$242) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$242) && setProp(domElement, tag, propKey$242, null, nextProps, propKey$221);
        for (checked in nextProps)
          if (propKey$221 = nextProps[checked], propKey = lastProps[checked], nextProps.hasOwnProperty(checked) && propKey$221 !== propKey && (null != propKey$221 || null != propKey))
            switch (checked) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (null != propKey$221)
                  throw Error(formatProdErrorMessage(137, tag));
                break;
              default:
                setProp(
                  domElement,
                  tag,
                  checked,
                  propKey$221,
                  nextProps,
                  propKey
                );
            }
        return;
      default:
        if (isCustomElement(tag)) {
          for (var propKey$247 in lastProps)
            propKey$221 = lastProps[propKey$247], lastProps.hasOwnProperty(propKey$247) && void 0 !== propKey$221 && !nextProps.hasOwnProperty(propKey$247) && setPropOnCustomElement(
              domElement,
              tag,
              propKey$247,
              void 0,
              nextProps,
              propKey$221
            );
          for (defaultChecked in nextProps)
            propKey$221 = nextProps[defaultChecked], propKey = lastProps[defaultChecked], !nextProps.hasOwnProperty(defaultChecked) || propKey$221 === propKey || void 0 === propKey$221 && void 0 === propKey || setPropOnCustomElement(
              domElement,
              tag,
              defaultChecked,
              propKey$221,
              nextProps,
              propKey
            );
          return;
        }
    }
    for (var propKey$252 in lastProps)
      propKey$221 = lastProps[propKey$252], lastProps.hasOwnProperty(propKey$252) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$252) && setProp(domElement, tag, propKey$252, null, nextProps, propKey$221);
    for (lastProp in nextProps)
      propKey$221 = nextProps[lastProp], propKey = lastProps[lastProp], !nextProps.hasOwnProperty(lastProp) || propKey$221 === propKey || null == propKey$221 && null == propKey || setProp(domElement, tag, lastProp, propKey$221, nextProps, propKey);
  }
  function isLikelyStaticResource(initiatorType) {
    switch (initiatorType) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return true;
      default:
        return false;
    }
  }
  function estimateBandwidth() {
    if ("function" === typeof performance.getEntriesByType) {
      for (var count = 0, bits = 0, resourceEntries = performance.getEntriesByType("resource"), i = 0; i < resourceEntries.length; i++) {
        var entry = resourceEntries[i], transferSize = entry.transferSize, initiatorType = entry.initiatorType, duration = entry.duration;
        if (transferSize && duration && isLikelyStaticResource(initiatorType)) {
          initiatorType = 0;
          duration = entry.responseEnd;
          for (i += 1; i < resourceEntries.length; i++) {
            var overlapEntry = resourceEntries[i], overlapStartTime = overlapEntry.startTime;
            if (overlapStartTime > duration) break;
            var overlapTransferSize = overlapEntry.transferSize, overlapInitiatorType = overlapEntry.initiatorType;
            overlapTransferSize && isLikelyStaticResource(overlapInitiatorType) && (overlapEntry = overlapEntry.responseEnd, initiatorType += overlapTransferSize * (overlapEntry < duration ? 1 : (duration - overlapStartTime) / (overlapEntry - overlapStartTime)));
          }
          --i;
          bits += 8 * (transferSize + initiatorType) / (entry.duration / 1e3);
          count++;
          if (10 < count) break;
        }
      }
      if (0 < count) return bits / count / 1e6;
    }
    return navigator.connection && (count = navigator.connection.downlink, "number" === typeof count) ? count : 5;
  }
  var eventsEnabled = null, selectionInformation = null;
  function getOwnerDocumentFromRootContainer(rootContainerElement) {
    return 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
  }
  function getOwnHostContext(namespaceURI) {
    switch (namespaceURI) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function getChildHostContextProd(parentNamespace, type) {
    if (0 === parentNamespace)
      switch (type) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return 1 === parentNamespace && "foreignObject" === type ? 0 : parentNamespace;
  }
  function createHoistableInstance(type, props, rootContainerInstance, internalInstanceHandle) {
    rootContainerInstance = getOwnerDocumentFromRootContainer(
      rootContainerInstance
    ).createElement(type);
    rootContainerInstance[internalInstanceKey] = internalInstanceHandle;
    rootContainerInstance[internalPropsKey] = props;
    setInitialProperties(rootContainerInstance, type, props);
    markNodeAsHoistable(rootContainerInstance);
    return rootContainerInstance;
  }
  function shouldSetTextContent(type, props) {
    return "textarea" === type || "noscript" === type || "string" === typeof props.children || "number" === typeof props.children || "bigint" === typeof props.children || "object" === typeof props.dangerouslySetInnerHTML && null !== props.dangerouslySetInnerHTML && null != props.dangerouslySetInnerHTML.__html;
  }
  var currentPopstateTransitionEvent = null;
  function shouldAttemptEagerTransition() {
    var event = window.event;
    if (event && "popstate" === event.type) {
      if (event === currentPopstateTransitionEvent) return false;
      currentPopstateTransitionEvent = event;
      return true;
    }
    currentPopstateTransitionEvent = null;
    return false;
  }
  var scheduleTimeout = "function" === typeof setTimeout ? setTimeout : void 0, cancelTimeout = "function" === typeof clearTimeout ? clearTimeout : void 0, localPromise = "function" === typeof Promise ? Promise : void 0, localRequestAnimationFrame = "function" === typeof requestAnimationFrame ? requestAnimationFrame : scheduleTimeout, scheduleMicrotask = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof localPromise ? function(callback) {
    return localPromise.resolve(null).then(callback).catch(handleErrorInNextTick);
  } : scheduleTimeout;
  function handleErrorInNextTick(error) {
    setTimeout(function() {
      throw error;
    });
  }
  function isSingletonScope(type) {
    return "head" === type;
  }
  function clearHydrationBoundary(parentInstance, hydrationInstance) {
    var node = hydrationInstance, depth = 0;
    do {
      var nextNode = node.nextSibling;
      parentInstance.removeChild(node);
      if (nextNode && 8 === nextNode.nodeType)
        if (node = nextNode.data, "/$" === node || "/&" === node) {
          if (0 === depth) {
            parentInstance.removeChild(nextNode);
            retryIfBlockedOn(hydrationInstance);
            return;
          }
          depth--;
        } else if ("$" === node || "$?" === node || "$~" === node || "$!" === node || "&" === node)
          depth++;
        else if ("html" === node)
          clearSingletonPreambleContribution(
            parentInstance.ownerDocument.documentElement
          );
        else if ("head" === node) {
          node = parentInstance.ownerDocument.head;
          clearSingletonPreambleContribution(node);
          for (var node$jscomp$0 = node.firstChild; node$jscomp$0; ) {
            var nextNode$jscomp$0 = node$jscomp$0.nextSibling, nodeName = node$jscomp$0.nodeName;
            node$jscomp$0[internalHoistableMarker] || "SCRIPT" === nodeName || "STYLE" === nodeName || "LINK" === nodeName && "stylesheet" === node$jscomp$0.rel.toLowerCase() || node.removeChild(node$jscomp$0);
            node$jscomp$0 = nextNode$jscomp$0;
          }
        } else
          "body" === node && clearSingletonPreambleContribution(parentInstance.ownerDocument.body);
      node = nextNode;
    } while (node);
    retryIfBlockedOn(hydrationInstance);
  }
  function hideOrUnhideDehydratedBoundary(suspenseInstance, isHidden) {
    var node = suspenseInstance;
    suspenseInstance = 0;
    do {
      var nextNode = node.nextSibling;
      1 === node.nodeType ? isHidden ? (node._stashedDisplay = node.style.display, node.style.display = "none") : (node.style.display = node._stashedDisplay || "", "" === node.getAttribute("style") && node.removeAttribute("style")) : 3 === node.nodeType && (isHidden ? (node._stashedText = node.nodeValue, node.nodeValue = "") : node.nodeValue = node._stashedText || "");
      if (nextNode && 8 === nextNode.nodeType)
        if (node = nextNode.data, "/$" === node)
          if (0 === suspenseInstance) break;
          else suspenseInstance--;
        else
          "$" !== node && "$?" !== node && "$~" !== node && "$!" !== node || suspenseInstance++;
      node = nextNode;
    } while (node);
  }
  function applyViewTransitionName(instance, name, className) {
    name = CSS.escape(name) !== name ? "r-" + btoa(name).replace(/=/g, "") : name;
    instance.style.viewTransitionName = name;
    null != className && (instance.style.viewTransitionClass = className);
    className = getComputedStyle(instance);
    if ("inline" === className.display) {
      name = instance.getClientRects();
      if (1 === name.length) var JSCompiler_inline_result = 1;
      else
        for (var i = JSCompiler_inline_result = 0; i < name.length; i++) {
          var rect = name[i];
          0 < rect.width && 0 < rect.height && JSCompiler_inline_result++;
        }
      1 === JSCompiler_inline_result && (instance = instance.style, instance.display = 1 === name.length ? "inline-block" : "block", instance.marginTop = "-" + className.paddingTop, instance.marginBottom = "-" + className.paddingBottom);
    }
  }
  function restoreViewTransitionName(instance, props) {
    instance = instance.style;
    props = props.style;
    var viewTransitionName = null != props ? props.hasOwnProperty("viewTransitionName") ? props.viewTransitionName : props.hasOwnProperty("view-transition-name") ? props["view-transition-name"] : null : null;
    instance.viewTransitionName = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : ("" + viewTransitionName).trim();
    viewTransitionName = null != props ? props.hasOwnProperty("viewTransitionClass") ? props.viewTransitionClass : props.hasOwnProperty("view-transition-class") ? props["view-transition-class"] : null : null;
    instance.viewTransitionClass = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : ("" + viewTransitionName).trim();
    "inline-block" === instance.display && (null == props ? instance.display = instance.margin = "" : (viewTransitionName = props.display, instance.display = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : viewTransitionName, viewTransitionName = props.margin, null != viewTransitionName ? instance.margin = viewTransitionName : (viewTransitionName = props.hasOwnProperty("marginTop") ? props.marginTop : props["margin-top"], instance.marginTop = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : viewTransitionName, props = props.hasOwnProperty("marginBottom") ? props.marginBottom : props["margin-bottom"], instance.marginBottom = null == props || "boolean" === typeof props ? "" : props)));
  }
  function createMeasurement(rect, computedStyle, element) {
    element = element.ownerDocument.defaultView;
    return {
      rect,
      abs: "absolute" === computedStyle.position || "fixed" === computedStyle.position,
      clip: "none" !== computedStyle.clipPath || "visible" !== computedStyle.overflow || "none" !== computedStyle.filter || "none" !== computedStyle.mask || "none" !== computedStyle.mask || "0px" !== computedStyle.borderRadius,
      view: 0 <= rect.bottom && 0 <= rect.right && rect.top <= element.innerHeight && rect.left <= element.innerWidth
    };
  }
  function measureInstance(instance) {
    var rect = instance.getBoundingClientRect(), computedStyle = getComputedStyle(instance);
    return createMeasurement(rect, computedStyle, instance);
  }
  function forceLayout(ownerDocument) {
    return ownerDocument.documentElement.clientHeight;
  }
  function waitForImageToLoad(resolve) {
    this.addEventListener("load", resolve);
    this.addEventListener("error", resolve);
  }
  function startViewTransition(suspendedState, rootContainer, transitionTypes, mutationCallback, layoutCallback, afterMutationCallback, spawnedWorkCallback, passiveCallback, errorCallback) {
    var ownerDocument = 9 === rootContainer.nodeType ? rootContainer : rootContainer.ownerDocument;
    try {
      var transition = ownerDocument.startViewTransition({
        update: function() {
          var ownerWindow = ownerDocument.defaultView, pendingNavigation = ownerWindow.navigation && ownerWindow.navigation.transition, previousFontLoadingStatus = ownerDocument.fonts.status;
          mutationCallback();
          var blockingPromises = [];
          "loaded" === previousFontLoadingStatus && (forceLayout(ownerDocument), "loading" === ownerDocument.fonts.status && blockingPromises.push(ownerDocument.fonts.ready));
          previousFontLoadingStatus = blockingPromises.length;
          if (null !== suspendedState)
            for (var suspenseyImages = suspendedState.suspenseyImages, imgBytes = 0, i = 0; i < suspenseyImages.length; i++) {
              var suspenseyImage = suspenseyImages[i];
              if (!suspenseyImage.complete) {
                var rect = suspenseyImage.getBoundingClientRect();
                if (0 < rect.bottom && 0 < rect.right && rect.top < ownerWindow.innerHeight && rect.left < ownerWindow.innerWidth) {
                  imgBytes += estimateImageBytes(suspenseyImage);
                  if (imgBytes > estimatedBytesWithinLimit) {
                    blockingPromises.length = previousFontLoadingStatus;
                    break;
                  }
                  suspenseyImage = new Promise(
                    waitForImageToLoad.bind(suspenseyImage)
                  );
                  blockingPromises.push(suspenseyImage);
                }
              }
            }
          if (0 < blockingPromises.length)
            return ownerWindow = Promise.race([
              Promise.all(blockingPromises),
              new Promise(function(resolve) {
                return setTimeout(resolve, 500);
              })
            ]).then(layoutCallback, layoutCallback), (pendingNavigation ? Promise.allSettled([pendingNavigation.finished, ownerWindow]) : ownerWindow).then(afterMutationCallback, afterMutationCallback);
          layoutCallback();
          if (pendingNavigation)
            return pendingNavigation.finished.then(
              afterMutationCallback,
              afterMutationCallback
            );
          afterMutationCallback();
        },
        types: transitionTypes
      });
      ownerDocument.__reactViewTransition = transition;
      var viewTransitionAnimations = [];
      transition.ready.then(
        function() {
          for (var animations = ownerDocument.documentElement.getAnimations({
            subtree: true
          }), i = 0; i < animations.length; i++) {
            var animation = animations[i], effect = animation.effect, pseudoElement = effect.pseudoElement;
            if (null != pseudoElement && pseudoElement.startsWith("::view-transition")) {
              viewTransitionAnimations.push(animation);
              animation = effect.getKeyframes();
              for (var height = pseudoElement = void 0, unchangedDimensions = true, j = 0; j < animation.length; j++) {
                var keyframe = animation[j], w = keyframe.width;
                if (void 0 === pseudoElement) pseudoElement = w;
                else if (pseudoElement !== w) {
                  unchangedDimensions = false;
                  break;
                }
                w = keyframe.height;
                if (void 0 === height) height = w;
                else if (height !== w) {
                  unchangedDimensions = false;
                  break;
                }
                delete keyframe.width;
                delete keyframe.height;
                "none" === keyframe.transform && delete keyframe.transform;
              }
              unchangedDimensions && void 0 !== pseudoElement && void 0 !== height && (effect.setKeyframes(animation), unchangedDimensions = getComputedStyle(
                effect.target,
                effect.pseudoElement
              ), unchangedDimensions.width !== pseudoElement || unchangedDimensions.height !== height) && (unchangedDimensions = animation[0], unchangedDimensions.width = pseudoElement, unchangedDimensions.height = height, unchangedDimensions = animation[animation.length - 1], unchangedDimensions.width = pseudoElement, unchangedDimensions.height = height, effect.setKeyframes(animation));
            }
          }
          spawnedWorkCallback();
        },
        function(error) {
          ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
          try {
            if ("object" === typeof error && null !== error)
              switch (error.name) {
                case "InvalidStateError":
                  if ("View transition was skipped because document visibility state is hidden." === error.message || "Skipping view transition because document visibility state has become hidden." === error.message || "Skipping view transition because viewport size changed." === error.message || "Transition was aborted because of invalid state" === error.message)
                    error = null;
              }
            null !== error && errorCallback(error);
          } finally {
            mutationCallback(), layoutCallback(), spawnedWorkCallback();
          }
        }
      );
      transition.finished.finally(function() {
        for (var i = 0; i < viewTransitionAnimations.length; i++)
          viewTransitionAnimations[i].cancel();
        ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
        passiveCallback();
      });
      return transition;
    } catch (x) {
      return mutationCallback(), layoutCallback(), spawnedWorkCallback(), null;
    }
  }
  function ViewTransitionPseudoElement(pseudo, name) {
    this._scope = document.documentElement;
    this._selector = "::view-transition-" + pseudo + "(" + name + ")";
  }
  ViewTransitionPseudoElement.prototype.animate = function(keyframes, options2) {
    options2 = "number" === typeof options2 ? { duration: options2 } : assign({}, options2);
    options2.pseudoElement = this._selector;
    return this._scope.animate(keyframes, options2);
  };
  ViewTransitionPseudoElement.prototype.getAnimations = function() {
    for (var scope = this._scope, selector = this._selector, animations = scope.getAnimations({ subtree: true }), result = [], i = 0; i < animations.length; i++) {
      var effect = animations[i].effect;
      null !== effect && effect.target === scope && effect.pseudoElement === selector && result.push(animations[i]);
    }
    return result;
  };
  ViewTransitionPseudoElement.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function createViewTransitionInstance(name) {
    return {
      name,
      group: new ViewTransitionPseudoElement("group", name),
      imagePair: new ViewTransitionPseudoElement("image-pair", name),
      old: new ViewTransitionPseudoElement("old", name),
      new: new ViewTransitionPseudoElement("new", name)
    };
  }
  function FragmentInstance(fragmentFiber) {
    this._fragmentFiber = fragmentFiber;
    this._observers = this._eventListeners = null;
  }
  FragmentInstance.prototype.addEventListener = function(type, listener, optionsOrUseCapture) {
    var signal = null, cleanup = null;
    if (null != optionsOrUseCapture && "boolean" !== typeof optionsOrUseCapture && (signal = optionsOrUseCapture.signal || null, null !== signal && signal.aborted))
      return;
    null === this._eventListeners && (this._eventListeners = []);
    var listeners = this._eventListeners;
    if (-1 === indexOfEventListener(listeners, type, listener, optionsOrUseCapture)) {
      var fragmentInstance = this, attachedListener = listener;
      null != optionsOrUseCapture && "boolean" !== typeof optionsOrUseCapture && true === optionsOrUseCapture.once && (attachedListener = function(event) {
        fragmentInstance.removeEventListener(
          type,
          listener,
          optionsOrUseCapture
        );
        "function" === typeof listener ? listener.call(this, event) : listener.handleEvent(event);
      });
      null !== signal && (cleanup = fragmentInstance.removeEventListener.bind(
        fragmentInstance,
        type,
        listener,
        optionsOrUseCapture
      ), signal.addEventListener("abort", cleanup, { once: true }), cleanup = signal.removeEventListener.bind(signal, "abort", cleanup));
      signal = getAttachOptions(optionsOrUseCapture);
      listeners.push({
        type,
        listener,
        optionsOrUseCapture,
        attachedListener,
        cleanup
      });
      traverseVisibleInstancesAndTextInstances(
        this._fragmentFiber.child,
        false,
        addEventListenerToChild,
        type,
        attachedListener,
        signal
      );
    }
    this._eventListeners = listeners;
  };
  function addEventListenerToChild(child, type, listener, optionsOrUseCapture) {
    getInstanceFromHostFiber(child).addEventListener(
      type,
      listener,
      optionsOrUseCapture
    );
    return false;
  }
  FragmentInstance.prototype.removeEventListener = function(type, listener, optionsOrUseCapture) {
    var listeners = this._eventListeners;
    if (null !== listeners && (listener = indexOfEventListener(
      listeners,
      type,
      listener,
      optionsOrUseCapture
    ), -1 !== listener)) {
      var _listeners$index = listeners[listener];
      optionsOrUseCapture = _listeners$index.attachedListener;
      var cleanup = _listeners$index.cleanup;
      _listeners$index = getAttachOptions(_listeners$index.optionsOrUseCapture);
      traverseVisibleInstancesAndTextInstances(
        this._fragmentFiber.child,
        false,
        removeEventListenerFromChild,
        type,
        optionsOrUseCapture,
        _listeners$index
      );
      listeners.splice(listener, 1);
      null !== cleanup && cleanup();
    }
  };
  function removeEventListenerFromChild(child, type, listener, optionsOrUseCapture) {
    getInstanceFromHostFiber(child).removeEventListener(
      type,
      listener,
      optionsOrUseCapture
    );
    return false;
  }
  function getAttachOptions(opts) {
    return null != opts && "boolean" !== typeof opts && (true === opts.once || opts.signal instanceof AbortSignal) ? { capture: opts.capture, passive: opts.passive } : opts;
  }
  function normalizeListenerOptions(opts) {
    return null == opts ? "c=0" : "boolean" === typeof opts ? "c=" + (opts ? "1" : "0") : "c=" + (opts.capture ? "1" : "0");
  }
  function indexOfEventListener(eventListeners, type, listener, optionsOrUseCapture) {
    if (0 === eventListeners.length) return -1;
    optionsOrUseCapture = normalizeListenerOptions(optionsOrUseCapture);
    for (var i = 0; i < eventListeners.length; i++) {
      var item = eventListeners[i];
      if (item.type === type && item.listener === listener && normalizeListenerOptions(item.optionsOrUseCapture) === optionsOrUseCapture)
        return i;
    }
    return -1;
  }
  FragmentInstance.prototype.dispatchEvent = function(event) {
    var parentHostFiber = getFragmentParentInstanceOrContainerFiber(
      this._fragmentFiber
    );
    if (null === parentHostFiber) return true;
    parentHostFiber = getInstanceFromHostFiber(parentHostFiber);
    var eventListeners = this._eventListeners;
    if (null !== eventListeners && 0 < eventListeners.length || !event.bubbles) {
      var temp = 9 === parentHostFiber.nodeType ? parentHostFiber.createComment("") : document.createTextNode("");
      if (eventListeners)
        for (var i = 0; i < eventListeners.length; i++) {
          var _eventListeners$i = eventListeners[i];
          temp.addEventListener(
            _eventListeners$i.type,
            _eventListeners$i.attachedListener,
            getAttachOptions(_eventListeners$i.optionsOrUseCapture)
          );
        }
      parentHostFiber.appendChild(temp);
      event = temp.dispatchEvent(event);
      if (eventListeners)
        for (i = 0; i < eventListeners.length; i++)
          _eventListeners$i = eventListeners[i], temp.removeEventListener(
            _eventListeners$i.type,
            _eventListeners$i.attachedListener,
            getAttachOptions(_eventListeners$i.optionsOrUseCapture)
          );
      parentHostFiber.removeChild(temp);
      return event;
    }
    return parentHostFiber.dispatchEvent(event);
  };
  FragmentInstance.prototype.focus = function(focusOptions) {
    traverseVisibleInstancesAndTextInstances(
      this._fragmentFiber.child,
      true,
      setFocusOnFiberIfFocusable,
      focusOptions,
      void 0,
      void 0
    );
  };
  function setFocusOnFiberIfFocusable(fiber, focusOptions) {
    if (6 === fiber.tag) return false;
    fiber = getInstanceFromHostFiber(fiber);
    return setFocusIfFocusable(fiber, focusOptions);
  }
  FragmentInstance.prototype.focusLast = function(focusOptions) {
    var children = [];
    traverseVisibleInstancesAndTextInstances(
      this._fragmentFiber.child,
      true,
      collectChildren,
      children,
      void 0,
      void 0
    );
    for (var i = children.length - 1; 0 <= i && !setFocusOnFiberIfFocusable(children[i], focusOptions); i--) ;
  };
  function collectChildren(child, collection) {
    collection.push(child);
    return false;
  }
  FragmentInstance.prototype.blur = function() {
    var parentHostFiber = getFragmentParentInstanceOrContainerFiber(
      this._fragmentFiber
    );
    null !== parentHostFiber && (parentHostFiber = getInstanceFromHostFiber(parentHostFiber), parentHostFiber = getOwnerDocumentFromRootContainer(parentHostFiber).activeElement, null !== parentHostFiber && traverseVisibleInstancesAndTextInstances(
      this._fragmentFiber.child,
      false,
      blurActiveElementWithinFragment,
      parentHostFiber,
      void 0,
      void 0
    ));
  };
  function blurActiveElementWithinFragment(child, activeElement2) {
    if (6 === child.tag) return false;
    child = getInstanceFromHostFiber(child);
    return child === activeElement2 || child.contains(activeElement2) ? (activeElement2.blur(), true) : false;
  }
  FragmentInstance.prototype.observeUsing = function(observer) {
    null === this._observers && (this._observers = /* @__PURE__ */ new Set());
    this._observers.add(observer);
    traverseVisibleInstancesAndTextInstances(
      this._fragmentFiber.child,
      false,
      observeChild,
      observer,
      void 0,
      void 0
    );
  };
  function observeChild(child, observer) {
    if (6 === child.tag) return false;
    child = getInstanceFromHostFiber(child);
    observer.observe(child);
    return false;
  }
  FragmentInstance.prototype.unobserveUsing = function(observer) {
    var observers = this._observers;
    if (null !== observers && observers.has(observer)) {
      observers.delete(observer);
      traverseVisibleInstancesAndTextInstances(
        this._fragmentFiber.child,
        false,
        unobserveChild,
        observer,
        void 0,
        void 0
      );
      for (var i = observers = 0; i < pendingIntersectionUnobserves.length; i++) {
        var pending = pendingIntersectionUnobserves[i];
        pending.fragmentInstance === this && pending.observer === observer ? observer.unobserve(pending.instance) : pendingIntersectionUnobserves[observers++] = pending;
      }
      pendingIntersectionUnobserves.length = observers;
    }
  };
  function unobserveChild(child, observer) {
    if (6 === child.tag) return false;
    child = getInstanceFromHostFiber(child);
    observer.unobserve(child);
    return false;
  }
  var pendingIntersectionUnobserves = [], intersectionUnobserveScheduled = false;
  function schedulePendingIntersectionUnobserve(fragmentInstance, observer, instance) {
    pendingIntersectionUnobserves.push({
      fragmentInstance,
      observer,
      instance
    });
    intersectionUnobserveScheduled || (intersectionUnobserveScheduled = true, requestPostPaintCallback(function() {
      intersectionUnobserveScheduled = false;
      var pending = pendingIntersectionUnobserves;
      pendingIntersectionUnobserves = [];
      for (var i = 0; i < pending.length; i++) {
        var item = pending[i];
        item.observer.unobserve(item.instance);
      }
    }));
  }
  FragmentInstance.prototype.getClientRects = function() {
    var rects = [];
    traverseVisibleInstancesAndTextInstances(
      this._fragmentFiber.child,
      false,
      collectClientRects,
      rects,
      void 0,
      void 0
    );
    return rects;
  };
  function collectClientRects(child, rects) {
    if (6 === child.tag) {
      child = child.stateNode;
      var range = child.ownerDocument.createRange();
      range.selectNodeContents(child);
      rects.push.apply(rects, range.getClientRects());
    } else
      child = getInstanceFromHostFiber(child), rects.push.apply(rects, child.getClientRects());
    return false;
  }
  FragmentInstance.prototype.getRootNode = function(getRootNodeOptions) {
    var parentHostFiber = getFragmentParentInstanceOrContainerFiber(
      this._fragmentFiber
    );
    return null === parentHostFiber ? this : getInstanceFromHostFiber(parentHostFiber).getRootNode(getRootNodeOptions);
  };
  FragmentInstance.prototype.compareDocumentPosition = function(otherNode) {
    var parentHostFiber = getFragmentParentInstanceOrContainerFiber(
      this._fragmentFiber
    );
    if (null === parentHostFiber) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var children = [];
    traverseVisibleInstancesAndTextInstances(
      this._fragmentFiber.child,
      false,
      collectChildren,
      children,
      void 0,
      void 0
    );
    var parentHostInstance = getInstanceFromHostFiber(parentHostFiber);
    if (0 === children.length) {
      children = parentHostInstance;
      if (fiberIsPortaledIntoHost(this._fragmentFiber)) {
        a: {
          for (parentHostFiber = this._fragmentFiber.return; null !== parentHostFiber; ) {
            if (4 === parentHostFiber.tag) {
              parentHostFiber = parentHostFiber.stateNode.containerInfo;
              break a;
            }
            if (3 === parentHostFiber.tag || 5 === parentHostFiber.tag || 27 === parentHostFiber.tag)
              break;
            parentHostFiber = parentHostFiber.return;
          }
          parentHostFiber = null;
        }
        null != parentHostFiber && (children = parentHostFiber);
      }
      parentHostFiber = this._fragmentFiber;
      var result = parentHostInstance = children.compareDocumentPosition(otherNode);
      children === otherNode ? result = Node.DOCUMENT_POSITION_CONTAINS : parentHostInstance & Node.DOCUMENT_POSITION_CONTAINED_BY && (children = getFragmentInstanceOrTextInstanceSiblings(parentHostFiber)[1], null === children ? result = Node.DOCUMENT_POSITION_PRECEDING : (otherNode = getInstanceFromHostFiber(children).compareDocumentPosition(
        otherNode
      ), result = 0 === otherNode || otherNode & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING));
      return result |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    parentHostFiber = getInstanceFromHostFiber(children[0]);
    result = getInstanceFromHostFiber(children[children.length - 1]);
    var parentHostInstanceFromDOM = fiberIsPortaledIntoHost(this._fragmentFiber) ? parentHostFiber.parentElement : parentHostInstance;
    if (null == parentHostInstanceFromDOM)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    parentHostInstance = parentHostInstanceFromDOM.compareDocumentPosition(parentHostFiber) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    parentHostInstanceFromDOM = parentHostInstanceFromDOM.compareDocumentPosition(result) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var firstResult = parentHostFiber.compareDocumentPosition(otherNode), lastResult = result.compareDocumentPosition(otherNode), otherNodeIsWithinFirstOrLastChild = firstResult & Node.DOCUMENT_POSITION_CONTAINED_BY || lastResult & Node.DOCUMENT_POSITION_CONTAINED_BY;
    lastResult = parentHostInstance && parentHostInstanceFromDOM && firstResult & Node.DOCUMENT_POSITION_FOLLOWING && lastResult & Node.DOCUMENT_POSITION_PRECEDING;
    parentHostFiber = parentHostInstance && parentHostFiber === otherNode || parentHostInstanceFromDOM && result === otherNode || otherNodeIsWithinFirstOrLastChild || lastResult ? Node.DOCUMENT_POSITION_CONTAINED_BY : !parentHostInstance && parentHostFiber === otherNode || !parentHostInstanceFromDOM && result === otherNode ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : firstResult;
    return parentHostFiber & Node.DOCUMENT_POSITION_DISCONNECTED || parentHostFiber & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || validateDocumentPositionWithFiberTree(
      parentHostFiber,
      this._fragmentFiber,
      children[0],
      children[children.length - 1],
      otherNode
    ) ? parentHostFiber : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function validateDocumentPositionWithFiberTree(documentPosition, fragmentFiber, precedingBoundaryFiber, followingBoundaryFiber, otherNode) {
    var otherFiber = getClosestInstanceFromNode(otherNode);
    if (documentPosition & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (precedingBoundaryFiber = !!otherFiber)
        a: {
          for (; null !== otherFiber; ) {
            if (7 === otherFiber.tag && (otherFiber === fragmentFiber || otherFiber.alternate === fragmentFiber)) {
              precedingBoundaryFiber = true;
              break a;
            }
            otherFiber = otherFiber.return;
          }
          precedingBoundaryFiber = false;
        }
      return precedingBoundaryFiber;
    }
    if (documentPosition & Node.DOCUMENT_POSITION_CONTAINS) {
      if (null === otherFiber)
        return otherFiber = otherNode.ownerDocument, otherNode === otherFiber || otherNode === otherFiber.documentElement || otherNode === otherFiber.body;
      a: {
        otherFiber = fragmentFiber;
        for (fragmentFiber = getFragmentParentInstanceOrContainerFiber(fragmentFiber); null !== otherFiber; ) {
          if (!(5 !== otherFiber.tag && 3 !== otherFiber.tag && 27 !== otherFiber.tag || otherFiber !== fragmentFiber && otherFiber.alternate !== fragmentFiber)) {
            otherFiber = true;
            break a;
          }
          otherFiber = otherFiber.return;
        }
        otherFiber = false;
      }
      return otherFiber;
    }
    return documentPosition & Node.DOCUMENT_POSITION_PRECEDING ? ((fragmentFiber = !!otherFiber) && !(fragmentFiber = otherFiber === precedingBoundaryFiber) && (fragmentFiber = getLowestCommonAncestor(
      precedingBoundaryFiber,
      otherFiber,
      getParentForFragmentAncestors
    ), null === fragmentFiber ? fragmentFiber = false : (traverseVisibleInstancesAndTextInstances(
      fragmentFiber,
      true,
      isFiberPrecedingCheck,
      otherFiber,
      precedingBoundaryFiber
    ), otherFiber = searchTarget, searchTarget = null, fragmentFiber = null !== otherFiber)), fragmentFiber) : documentPosition & Node.DOCUMENT_POSITION_FOLLOWING ? ((fragmentFiber = !!otherFiber) && !(fragmentFiber = otherFiber === followingBoundaryFiber) && (fragmentFiber = getLowestCommonAncestor(
      followingBoundaryFiber,
      otherFiber,
      getParentForFragmentAncestors
    ), null === fragmentFiber ? fragmentFiber = false : (traverseVisibleInstancesAndTextInstances(
      fragmentFiber,
      true,
      isFiberFollowingCheck,
      otherFiber,
      followingBoundaryFiber
    ), otherFiber = searchTarget, searchBoundary = searchTarget = null, fragmentFiber = null !== otherFiber)), fragmentFiber) : false;
  }
  function scrollTextNodeIntoView(textNode, resolvedAlignToTop) {
    var range = textNode.ownerDocument.createRange();
    range.selectNodeContents(textNode);
    textNode = range.getBoundingClientRect();
    window.scrollTo(
      window.scrollX + textNode.left,
      resolvedAlignToTop ? window.scrollY + textNode.top : window.scrollY + textNode.bottom - window.innerHeight
    );
  }
  FragmentInstance.prototype.scrollIntoView = function(alignToTop) {
    if ("object" === typeof alignToTop) throw Error(formatProdErrorMessage(566));
    var children = [];
    traverseVisibleInstancesAndTextInstances(
      this._fragmentFiber.child,
      false,
      collectChildren,
      children,
      void 0,
      void 0
    );
    var resolvedAlignToTop = false !== alignToTop;
    if (0 === children.length) {
      var hostSiblings = getFragmentInstanceOrTextInstanceSiblings(
        this._fragmentFiber
      );
      hostSiblings = resolvedAlignToTop ? hostSiblings[1] || hostSiblings[0] || getFragmentParentInstanceOrContainerFiber(this._fragmentFiber) : hostSiblings[0] || hostSiblings[1];
      if (null === hostSiblings) return;
      if (6 === hostSiblings.tag) {
        alignToTop = getInstanceFromHostFiber(hostSiblings);
        scrollTextNodeIntoView(alignToTop, resolvedAlignToTop);
        return;
      }
      hostSiblings = getInstanceFromHostFiber(hostSiblings);
      if (9 !== hostSiblings.nodeType) {
        if (11 === hostSiblings.nodeType) {
          resolvedAlignToTop = "host" in hostSiblings ? hostSiblings.host : null;
          null !== resolvedAlignToTop && resolvedAlignToTop.scrollIntoView(alignToTop);
          return;
        }
        hostSiblings.scrollIntoView(alignToTop);
      }
    }
    for (hostSiblings = resolvedAlignToTop ? children.length - 1 : 0; hostSiblings !== (resolvedAlignToTop ? -1 : children.length); ) {
      var child = children[hostSiblings];
      6 === child.tag ? (child = getInstanceFromHostFiber(child), scrollTextNodeIntoView(child, resolvedAlignToTop)) : getInstanceFromHostFiber(child).scrollIntoView(alignToTop);
      hostSiblings += resolvedAlignToTop ? -1 : 1;
    }
  };
  function addFragmentHandleToFiber(child, fragmentInstance) {
    child = getInstanceFromHostFiber(child);
    addFragmentHandleToInstance(child, fragmentInstance);
    return false;
  }
  function addFragmentHandleToInstance(instance, fragmentInstance) {
    null == instance.reactFragments && (instance.reactFragments = /* @__PURE__ */ new Set());
    instance.reactFragments.add(fragmentInstance);
  }
  function commitNewChildToFragmentInstance(childInstance, fragmentInstance) {
    var eventListeners = fragmentInstance._eventListeners;
    if (null !== eventListeners)
      for (var i$jscomp$0 = 0; i$jscomp$0 < eventListeners.length; i$jscomp$0++) {
        var _eventListeners$i3 = eventListeners[i$jscomp$0];
        childInstance.addEventListener(
          _eventListeners$i3.type,
          _eventListeners$i3.attachedListener,
          getAttachOptions(_eventListeners$i3.optionsOrUseCapture)
        );
      }
    3 !== childInstance.nodeType && (eventListeners = fragmentInstance._observers, null !== eventListeners && eventListeners.forEach(function(observer) {
      for (var writeIdx = 0, i = 0; i < pendingIntersectionUnobserves.length; i++) {
        var pending = pendingIntersectionUnobserves[i];
        if (pending.fragmentInstance !== fragmentInstance || pending.observer !== observer || pending.instance !== childInstance)
          pendingIntersectionUnobserves[writeIdx++] = pending;
      }
      pendingIntersectionUnobserves.length = writeIdx;
      observer.observe(childInstance);
    }), addFragmentHandleToInstance(childInstance, fragmentInstance));
  }
  function deleteChildFromFragmentInstance(childInstance, fragmentInstance) {
    var eventListeners = fragmentInstance._eventListeners;
    if (null !== eventListeners)
      for (var i = 0; i < eventListeners.length; i++) {
        var _eventListeners$i4 = eventListeners[i];
        childInstance.removeEventListener(
          _eventListeners$i4.type,
          _eventListeners$i4.attachedListener,
          getAttachOptions(_eventListeners$i4.optionsOrUseCapture)
        );
      }
    3 !== childInstance.nodeType && (eventListeners = fragmentInstance._observers, null !== eventListeners && eventListeners.forEach(function(observer) {
      "string" === typeof observer.rootMargin ? schedulePendingIntersectionUnobserve(
        fragmentInstance,
        observer,
        childInstance
      ) : observer.unobserve(childInstance);
    }), null != childInstance.reactFragments && childInstance.reactFragments.delete(fragmentInstance));
  }
  function clearContainerSparingly(container) {
    var nextNode = container.firstChild;
    nextNode && 10 === nextNode.nodeType && (nextNode = nextNode.nextSibling);
    for (; nextNode; ) {
      var node = nextNode;
      nextNode = nextNode.nextSibling;
      switch (node.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          clearContainerSparingly(node);
          detachDeletedInstance(node);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if ("stylesheet" === node.rel.toLowerCase()) continue;
      }
      container.removeChild(node);
    }
  }
  function canHydrateInstance(instance, type, props, inRootOrSingleton) {
    for (; 1 === instance.nodeType; ) {
      var anyProps = props;
      if (instance.nodeName.toLowerCase() !== type.toLowerCase()) {
        if (!inRootOrSingleton && ("INPUT" !== instance.nodeName || "hidden" !== instance.type))
          break;
      } else if (!inRootOrSingleton)
        if ("input" === type && "hidden" === instance.type) {
          var name = null == anyProps.name ? null : "" + anyProps.name;
          if ("hidden" === anyProps.type && instance.getAttribute("name") === name)
            return instance;
        } else return instance;
      else if (!instance[internalHoistableMarker])
        switch (type) {
          case "meta":
            if (!instance.hasAttribute("itemprop")) break;
            return instance;
          case "link":
            name = instance.getAttribute("rel");
            if ("stylesheet" === name && instance.hasAttribute("data-precedence"))
              break;
            else if (name !== anyProps.rel || instance.getAttribute("href") !== (null == anyProps.href || "" === anyProps.href ? null : anyProps.href) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin) || instance.getAttribute("title") !== (null == anyProps.title ? null : anyProps.title))
              break;
            return instance;
          case "style":
            if (instance.hasAttribute("data-precedence")) break;
            return instance;
          case "script":
            name = instance.getAttribute("src");
            if ((name !== (null == anyProps.src ? null : anyProps.src) || instance.getAttribute("type") !== (null == anyProps.type ? null : anyProps.type) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin)) && name && instance.hasAttribute("async") && !instance.hasAttribute("itemprop"))
              break;
            return instance;
          default:
            return instance;
        }
      instance = getNextHydratable(instance.nextSibling);
      if (null === instance) break;
    }
    return null;
  }
  function canHydrateTextInstance(instance, text, inRootOrSingleton) {
    if ("" === text) return null;
    for (; 3 !== instance.nodeType; ) {
      if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton)
        return null;
      instance = getNextHydratable(instance.nextSibling);
      if (null === instance) return null;
    }
    return instance;
  }
  function canHydrateHydrationBoundary(instance, inRootOrSingleton) {
    for (; 8 !== instance.nodeType; ) {
      if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton)
        return null;
      instance = getNextHydratable(instance.nextSibling);
      if (null === instance) return null;
    }
    return instance;
  }
  function isSuspenseInstancePending(instance) {
    return "$?" === instance.data || "$~" === instance.data;
  }
  function isSuspenseInstanceFallback(instance) {
    return "$!" === instance.data || "$?" === instance.data && "loading" !== instance.ownerDocument.readyState;
  }
  function registerSuspenseInstanceRetry(instance, callback) {
    var ownerDocument = instance.ownerDocument;
    if ("$~" === instance.data) instance._reactRetry = callback;
    else if ("$?" !== instance.data || "loading" !== ownerDocument.readyState)
      callback();
    else {
      var listener = function() {
        callback();
        ownerDocument.removeEventListener("DOMContentLoaded", listener);
      };
      ownerDocument.addEventListener("DOMContentLoaded", listener);
      instance._reactRetry = listener;
    }
  }
  function getNextHydratable(node) {
    for (; null != node; node = node.nextSibling) {
      var nodeType = node.nodeType;
      if (1 === nodeType || 3 === nodeType) break;
      if (8 === nodeType) {
        nodeType = node.data;
        if ("$" === nodeType || "$!" === nodeType || "$?" === nodeType || "$~" === nodeType || "&" === nodeType || "F!" === nodeType || "F" === nodeType)
          break;
        if ("/$" === nodeType || "/&" === nodeType) return null;
      }
    }
    return node;
  }
  var previousHydratableOnEnteringScopedSingleton = null;
  function getNextHydratableInstanceAfterHydrationBoundary(hydrationInstance) {
    hydrationInstance = hydrationInstance.nextSibling;
    for (var depth = 0; hydrationInstance; ) {
      if (8 === hydrationInstance.nodeType) {
        var data = hydrationInstance.data;
        if ("/$" === data || "/&" === data) {
          if (0 === depth)
            return getNextHydratable(hydrationInstance.nextSibling);
          depth--;
        } else
          "$" !== data && "$!" !== data && "$?" !== data && "$~" !== data && "&" !== data || depth++;
      }
      hydrationInstance = hydrationInstance.nextSibling;
    }
    return null;
  }
  function getParentHydrationBoundary(targetInstance) {
    targetInstance = targetInstance.previousSibling;
    for (var depth = 0; targetInstance; ) {
      if (8 === targetInstance.nodeType) {
        var data = targetInstance.data;
        if ("$" === data || "$!" === data || "$?" === data || "$~" === data || "&" === data) {
          if (0 === depth) return targetInstance;
          depth--;
        } else "/$" !== data && "/&" !== data || depth++;
      }
      targetInstance = targetInstance.previousSibling;
    }
    return null;
  }
  function setFocusIfFocusable(node, focusOptions) {
    function handleFocus() {
      didFocus = true;
    }
    if (node.ownerDocument.activeElement === node) return true;
    var didFocus = false;
    try {
      node.ownerDocument.addEventListener("focus", handleFocus, true), (node.focus || HTMLElement.prototype.focus).call(node, focusOptions);
    } finally {
      node.ownerDocument.removeEventListener("focus", handleFocus, true);
    }
    return didFocus;
  }
  function requestPostPaintCallback(callback) {
    localRequestAnimationFrame(function() {
      localRequestAnimationFrame(function(time) {
        return callback(time);
      });
    });
  }
  function resolveSingletonInstance(type, props, rootContainerInstance) {
    props = getOwnerDocumentFromRootContainer(rootContainerInstance);
    switch (type) {
      case "html":
        type = props.documentElement;
        if (!type) throw Error(formatProdErrorMessage(452));
        return type;
      case "head":
        type = props.head;
        if (!type) throw Error(formatProdErrorMessage(453));
        return type;
      case "body":
        type = props.body;
        if (!type) throw Error(formatProdErrorMessage(454));
        return type;
      default:
        throw Error(formatProdErrorMessage(451));
    }
  }
  function releaseSingletonInstance(instance, type, props) {
    for (var propKey in props) {
      var propValue = props[propKey];
      props.hasOwnProperty(propKey) && null != propValue && setProp(instance, type, propKey, null, emptyProps, propValue);
    }
    null != props.dangerouslySetInnerHTML && (instance.textContent = "");
    instance.onclick === noop$1 && (instance.onclick = null);
    detachDeletedInstance(instance);
  }
  function clearSingletonPreambleContribution(instance) {
    for (var attributes = instance.attributes; attributes.length; )
      instance.removeAttributeNode(attributes[0]);
    detachDeletedInstance(instance);
  }
  var preloadPropsMap = /* @__PURE__ */ new Map(), preconnectsSet = /* @__PURE__ */ new Set();
  function getHoistableRoot(container) {
    if ("function" === typeof container.getRootNode) {
      var rootNode = container.getRootNode();
      if (9 === rootNode.nodeType || 11 === rootNode.nodeType) return rootNode;
    }
    return 9 === container.nodeType ? container : container.ownerDocument;
  }
  var previousDispatcher = ReactDOMSharedInternals.d;
  ReactDOMSharedInternals.d = {
    f: flushSyncWork,
    r: requestFormReset,
    D: prefetchDNS,
    C: preconnect,
    L: preload,
    m: preloadModule,
    X: preinitScript,
    S: preinitStyle,
    M: preinitModuleScript
  };
  function flushSyncWork() {
    var previousWasRendering = previousDispatcher.f(), wasRendering = flushSyncWork$1();
    return previousWasRendering || wasRendering;
  }
  function requestFormReset(form) {
    var formInst = getInstanceFromNode(form);
    null !== formInst && 5 === formInst.tag && "form" === formInst.type ? requestFormReset$1(formInst) : previousDispatcher.r(form);
  }
  var globalDocument = "undefined" === typeof document ? null : document;
  function preconnectAs(rel, href, crossOrigin) {
    var ownerDocument = globalDocument;
    if (ownerDocument && "string" === typeof href && href) {
      var limitedEscapedHref = escapeSelectorAttributeValueInsideDoubleQuotes(href);
      limitedEscapedHref = 'link[rel="' + rel + '"][href="' + limitedEscapedHref + '"]';
      "string" === typeof crossOrigin && (limitedEscapedHref += '[crossorigin="' + crossOrigin + '"]');
      preconnectsSet.has(limitedEscapedHref) || (preconnectsSet.add(limitedEscapedHref), rel = { rel, crossOrigin, href }, null === ownerDocument.querySelector(limitedEscapedHref) && (href = ownerDocument.createElement("link"), setInitialProperties(href, "link", rel), markNodeAsHoistable(href), ownerDocument.head.appendChild(href)));
    }
  }
  function prefetchDNS(href) {
    previousDispatcher.D(href);
    preconnectAs("dns-prefetch", href, null);
  }
  function preconnect(href, crossOrigin) {
    previousDispatcher.C(href, crossOrigin);
    preconnectAs("preconnect", href, crossOrigin);
  }
  function preload(href, as, options2) {
    previousDispatcher.L(href, as, options2);
    var ownerDocument = globalDocument;
    if (ownerDocument && href && as) {
      var preloadSelector = 'link[rel="preload"][as="' + escapeSelectorAttributeValueInsideDoubleQuotes(as) + '"]';
      "image" === as ? options2 && options2.imageSrcSet ? (preloadSelector += '[imagesrcset="' + escapeSelectorAttributeValueInsideDoubleQuotes(
        options2.imageSrcSet
      ) + '"]', "string" === typeof options2.imageSizes && (preloadSelector += '[imagesizes="' + escapeSelectorAttributeValueInsideDoubleQuotes(
        options2.imageSizes
      ) + '"]')) : preloadSelector += '[href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]' : preloadSelector += '[href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]';
      var key = preloadSelector;
      switch (as) {
        case "style":
          key = getStyleKey(href);
          break;
        case "script":
          key = getScriptKey(href);
      }
      if (!(preloadPropsMap.has(key) || (href = assign(
        {
          rel: "preload",
          href: "image" === as && options2 && options2.imageSrcSet ? void 0 : href,
          as
        },
        options2
      ), preloadPropsMap.set(key, href), null !== ownerDocument.querySelector(preloadSelector) || "style" === as && ownerDocument.querySelector(getStylesheetSelectorFromKey(key)) || "script" === as && ownerDocument.querySelector(getScriptSelectorFromKey(key))))) {
        var instance = ownerDocument.createElement("link");
        setInitialProperties(instance, "link", href);
        "style" === as && (instance[internalLoadPendingKey] = true, instance.onload = instance.onerror = function() {
          clearPendingLoadOnNode(instance);
        });
        markNodeAsHoistable(instance);
        ownerDocument.head.appendChild(instance);
      }
    }
  }
  function preloadModule(href, options2) {
    previousDispatcher.m(href, options2);
    var ownerDocument = globalDocument;
    if (ownerDocument && href) {
      var as = options2 && "string" === typeof options2.as ? options2.as : "script", preloadSelector = 'link[rel="modulepreload"][as="' + escapeSelectorAttributeValueInsideDoubleQuotes(as) + '"][href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]', key = preloadSelector;
      switch (as) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          key = getScriptKey(href);
      }
      if (!preloadPropsMap.has(key) && (href = assign({ rel: "modulepreload", href }, options2), preloadPropsMap.set(key, href), null === ownerDocument.querySelector(preloadSelector))) {
        switch (as) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (ownerDocument.querySelector(getScriptSelectorFromKey(key)))
              return;
        }
        as = ownerDocument.createElement("link");
        setInitialProperties(as, "link", href);
        markNodeAsHoistable(as);
        ownerDocument.head.appendChild(as);
      }
    }
  }
  function preinitStyle(href, precedence, options2) {
    previousDispatcher.S(href, precedence, options2);
    var ownerDocument = globalDocument;
    if (ownerDocument && href) {
      var styles = getResourcesFromRoot(ownerDocument).hoistableStyles, key = getStyleKey(href);
      precedence = precedence || "default";
      var resource = styles.get(key);
      if (!resource) {
        var state = { loading: 0, preload: null };
        if (resource = ownerDocument.querySelector(
          getStylesheetSelectorFromKey(key)
        ))
          state.loading = 5;
        else {
          href = assign(
            { rel: "stylesheet", href, "data-precedence": precedence },
            options2
          );
          (options2 = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(href, options2);
          var link = resource = ownerDocument.createElement("link");
          markNodeAsHoistable(link);
          setInitialProperties(link, "link", href);
          link._p = new Promise(function(resolve, reject) {
            link.onload = resolve;
            link.onerror = reject;
          });
          link.addEventListener("load", function() {
            state.loading |= 1;
          });
          link.addEventListener("error", function() {
            state.loading |= 2;
          });
          state.loading |= 4;
          insertStylesheet(resource, precedence, ownerDocument);
        }
        resource = {
          type: "stylesheet",
          instance: resource,
          count: 1,
          state
        };
        styles.set(key, resource);
      }
    }
  }
  function preinitScript(src, options2) {
    previousDispatcher.X(src, options2);
    var ownerDocument = globalDocument;
    if (ownerDocument && src) {
      var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
      resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({ src, async: true }, options2), (options2 = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options2), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
        type: "script",
        instance: resource,
        count: 1,
        state: null
      }, scripts.set(key, resource));
    }
  }
  function preinitModuleScript(src, options2) {
    previousDispatcher.M(src, options2);
    var ownerDocument = globalDocument;
    if (ownerDocument && src) {
      var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
      resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({ src, async: true, type: "module" }, options2), (options2 = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options2), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
        type: "script",
        instance: resource,
        count: 1,
        state: null
      }, scripts.set(key, resource));
    }
  }
  function getResource(type, currentProps, pendingProps, currentResource) {
    var JSCompiler_inline_result = (JSCompiler_inline_result = rootInstanceStackCursor.current) ? getHoistableRoot(JSCompiler_inline_result) : null;
    if (!JSCompiler_inline_result) throw Error(formatProdErrorMessage(446));
    switch (type) {
      case "meta":
      case "title":
        return null;
      case "style":
        return "string" === typeof pendingProps.precedence && "string" === typeof pendingProps.href ? (pendingProps = getStyleKey(pendingProps.href), currentProps = getResourcesFromRoot(
          JSCompiler_inline_result
        ).hoistableStyles, currentResource = currentProps.get(pendingProps), currentResource || (currentResource = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, currentProps.set(pendingProps, currentResource)), currentResource) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if ("stylesheet" === pendingProps.rel && "string" === typeof pendingProps.href && "string" === typeof pendingProps.precedence) {
          type = getStyleKey(pendingProps.href);
          var styles$268 = getResourcesFromRoot(
            JSCompiler_inline_result
          ).hoistableStyles, resource$269 = styles$268.get(type);
          resource$269 || (JSCompiler_inline_result = JSCompiler_inline_result.ownerDocument || JSCompiler_inline_result, resource$269 = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, styles$268.set(type, resource$269), (styles$268 = JSCompiler_inline_result.querySelector(
            getStylesheetSelectorFromKey(type)
          )) ? styles$268._p || (resource$269.instance = styles$268, resource$269.state.loading = 5) : (styles$268 = preloadPropsMap.get(type), styles$268 || (styles$268 = {
            rel: "preload",
            as: "style",
            href: pendingProps.href,
            crossOrigin: pendingProps.crossOrigin,
            integrity: pendingProps.integrity,
            media: pendingProps.media,
            hrefLang: pendingProps.hrefLang,
            referrerPolicy: pendingProps.referrerPolicy
          }, preloadPropsMap.set(type, styles$268)), preloadStylesheet(
            JSCompiler_inline_result,
            type,
            styles$268,
            resource$269.state
          )));
          if (currentProps && null === currentResource)
            throw Error(formatProdErrorMessage(528, ""));
          return resource$269;
        }
        if (currentProps && null !== currentResource)
          throw Error(formatProdErrorMessage(529, ""));
        return null;
      case "script":
        return currentProps = pendingProps.async, pendingProps = pendingProps.src, "string" === typeof pendingProps && currentProps && "function" !== typeof currentProps && "symbol" !== typeof currentProps ? (pendingProps = getScriptKey(pendingProps), currentProps = getResourcesFromRoot(
          JSCompiler_inline_result
        ).hoistableScripts, currentResource = currentProps.get(pendingProps), currentResource || (currentResource = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, currentProps.set(pendingProps, currentResource)), currentResource) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(formatProdErrorMessage(444, type));
    }
  }
  function getStyleKey(href) {
    return 'href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"';
  }
  function getStylesheetSelectorFromKey(key) {
    return 'link[rel="stylesheet"][' + key + "]";
  }
  function stylesheetPropsFromRawProps(rawProps) {
    return assign({}, rawProps, {
      "data-precedence": rawProps.precedence,
      precedence: null
    });
  }
  function preloadStylesheet(ownerDocument, key, preloadProps, state) {
    if (key = ownerDocument.querySelector(
      'link[rel="preload"][as="style"][' + key + "]"
    )) {
      if (true !== key[internalLoadPendingKey]) {
        state.loading = 1;
        return;
      }
    } else
      key = ownerDocument.createElement("link"), key[internalLoadPendingKey] = true, key.onload = key.onerror = clearPendingLoadOnNode.bind(null, key), setInitialProperties(key, "link", preloadProps), markNodeAsHoistable(key), ownerDocument.head.appendChild(key);
    state.preload = key;
    key.addEventListener("load", function() {
      return state.loading |= 1;
    });
    key.addEventListener("error", function() {
      return state.loading |= 2;
    });
  }
  function getScriptKey(src) {
    return '[src="' + escapeSelectorAttributeValueInsideDoubleQuotes(src) + '"]';
  }
  function getScriptSelectorFromKey(key) {
    return "script[async]" + key;
  }
  function acquireResource(hoistableRoot, resource, props) {
    resource.count++;
    if (null === resource.instance)
      switch (resource.type) {
        case "style":
          var instance = hoistableRoot.querySelector(
            'style[data-href~="' + escapeSelectorAttributeValueInsideDoubleQuotes(props.href) + '"]'
          );
          if (instance)
            return resource.instance = instance, markNodeAsHoistable(instance), instance;
          var styleProps = assign({}, props, {
            "data-href": props.href,
            "data-precedence": props.precedence,
            href: null,
            precedence: null
          });
          instance = (hoistableRoot.ownerDocument || hoistableRoot).createElement(
            "style"
          );
          markNodeAsHoistable(instance);
          setInitialProperties(instance, "style", styleProps);
          insertStylesheet(instance, props.precedence, hoistableRoot);
          return resource.instance = instance;
        case "stylesheet":
          styleProps = getStyleKey(props.href);
          var instance$274 = hoistableRoot.querySelector(
            getStylesheetSelectorFromKey(styleProps)
          );
          if (instance$274)
            return resource.state.loading |= 4, resource.instance = instance$274, markNodeAsHoistable(instance$274), instance$274;
          instance = stylesheetPropsFromRawProps(props);
          (styleProps = preloadPropsMap.get(styleProps)) && adoptPreloadPropsForStylesheet(instance, styleProps);
          instance$274 = (hoistableRoot.ownerDocument || hoistableRoot).createElement("link");
          markNodeAsHoistable(instance$274);
          var linkInstance = instance$274;
          linkInstance._p = new Promise(function(resolve, reject) {
            linkInstance.onload = resolve;
            linkInstance.onerror = reject;
          });
          setInitialProperties(instance$274, "link", instance);
          resource.state.loading |= 4;
          insertStylesheet(instance$274, props.precedence, hoistableRoot);
          return resource.instance = instance$274;
        case "script":
          instance$274 = getScriptKey(props.src);
          if (styleProps = hoistableRoot.querySelector(
            getScriptSelectorFromKey(instance$274)
          ))
            return resource.instance = styleProps, markNodeAsHoistable(styleProps), styleProps;
          instance = props;
          if (styleProps = preloadPropsMap.get(instance$274))
            instance = assign({}, props), adoptPreloadPropsForScript(instance, styleProps);
          hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
          styleProps = hoistableRoot.createElement("script");
          markNodeAsHoistable(styleProps);
          setInitialProperties(styleProps, "link", instance);
          hoistableRoot.head.appendChild(styleProps);
          return resource.instance = styleProps;
        case "void":
          return null;
        default:
          throw Error(formatProdErrorMessage(443, resource.type));
      }
    else
      "stylesheet" === resource.type && 0 === (resource.state.loading & 4) && (instance = resource.instance, resource.state.loading |= 4, insertStylesheet(instance, props.precedence, hoistableRoot));
    return resource.instance;
  }
  function insertStylesheet(instance, precedence, root2) {
    for (var nodes = root2.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), last = nodes.length ? nodes[nodes.length - 1] : null, prior = last, i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (node.dataset.precedence === precedence) prior = node;
      else if (prior !== last) break;
    }
    prior ? prior.parentNode.insertBefore(instance, prior.nextSibling) : (precedence = 9 === root2.nodeType ? root2.head : root2, precedence.insertBefore(instance, precedence.firstChild));
  }
  function adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps) {
    null == stylesheetProps.crossOrigin && (stylesheetProps.crossOrigin = preloadProps.crossOrigin);
    null == stylesheetProps.referrerPolicy && (stylesheetProps.referrerPolicy = preloadProps.referrerPolicy);
    null == stylesheetProps.title && (stylesheetProps.title = preloadProps.title);
  }
  function adoptPreloadPropsForScript(scriptProps, preloadProps) {
    null == scriptProps.crossOrigin && (scriptProps.crossOrigin = preloadProps.crossOrigin);
    null == scriptProps.referrerPolicy && (scriptProps.referrerPolicy = preloadProps.referrerPolicy);
    null == scriptProps.integrity && (scriptProps.integrity = preloadProps.integrity);
  }
  var tagCaches = null;
  function getHydratableHoistableCache(type, keyAttribute, ownerDocument) {
    if (null === tagCaches) {
      var cache = /* @__PURE__ */ new Map();
      var caches = tagCaches = /* @__PURE__ */ new Map();
      caches.set(ownerDocument, cache);
    } else
      caches = tagCaches, cache = caches.get(ownerDocument), cache || (cache = /* @__PURE__ */ new Map(), caches.set(ownerDocument, cache));
    if (cache.has(type)) return cache;
    cache.set(type, null);
    ownerDocument = ownerDocument.getElementsByTagName(type);
    for (caches = 0; caches < ownerDocument.length; caches++) {
      var node = ownerDocument[caches];
      if (!(node[internalHoistableMarker] || node[internalInstanceKey] || "link" === type && "stylesheet" === node.getAttribute("rel")) && "http://www.w3.org/2000/svg" !== node.namespaceURI) {
        var nodeKey = node.getAttribute(keyAttribute) || "";
        nodeKey = type + nodeKey;
        var existing = cache.get(nodeKey);
        existing ? existing.push(node) : cache.set(nodeKey, [node]);
      }
    }
    return cache;
  }
  function mountHoistable(hoistableRoot, type, instance) {
    hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
    hoistableRoot.head.insertBefore(
      instance,
      "title" === type ? hoistableRoot.querySelector("head > title") : null
    );
  }
  function isHostHoistableType(type, props, hostContext) {
    if (1 === hostContext || null != props.itemProp) return false;
    switch (type) {
      case "meta":
      case "title":
        return true;
      case "style":
        if ("string" !== typeof props.precedence || "string" !== typeof props.href || "" === props.href)
          break;
        return true;
      case "link":
        if ("string" !== typeof props.rel || "string" !== typeof props.href || "" === props.href || props.onLoad || props.onError)
          break;
        switch (props.rel) {
          case "stylesheet":
            return type = props.disabled, "string" === typeof props.precedence && null == type;
          default:
            return true;
        }
      case "script":
        if (props.async && "function" !== typeof props.async && "symbol" !== typeof props.async && !props.onLoad && !props.onError && props.src && "string" === typeof props.src)
          return true;
    }
    return false;
  }
  function maySuspendCommit(type, props) {
    return "img" === type && null != props.src && "" !== props.src && null == props.onLoad && "lazy" !== props.loading;
  }
  function preloadResource(resource) {
    return "stylesheet" === resource.type && 0 === (resource.state.loading & 3) ? false : true;
  }
  function estimateImageBytes(instance) {
    return (instance.width || 100) * (instance.height || 100) * ("number" === typeof devicePixelRatio ? devicePixelRatio : 1) * 0.25;
  }
  function suspendInstance(state, instance) {
    "function" === typeof instance.decode && (state.imgCount++, instance.complete || (state.imgBytes += estimateImageBytes(instance), state.suspenseyImages.push(instance)), state = onUnsuspendImg.bind(state), instance.decode().then(state, state));
  }
  function suspendResource(state, hoistableRoot, resource, props) {
    if ("stylesheet" === resource.type && ("string" !== typeof props.media || false !== matchMedia(props.media).matches) && 0 === (resource.state.loading & 4)) {
      if (null === resource.instance) {
        var key = getStyleKey(props.href), instance = hoistableRoot.querySelector(
          getStylesheetSelectorFromKey(key)
        );
        if (instance) {
          hoistableRoot = instance._p;
          null !== hoistableRoot && "object" === typeof hoistableRoot && "function" === typeof hoistableRoot.then && (state.count++, state = onUnsuspend.bind(state), hoistableRoot.then(state, state));
          resource.state.loading |= 4;
          resource.instance = instance;
          markNodeAsHoistable(instance);
          return;
        }
        instance = hoistableRoot.ownerDocument || hoistableRoot;
        props = stylesheetPropsFromRawProps(props);
        (key = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(props, key);
        instance = instance.createElement("link");
        markNodeAsHoistable(instance);
        var linkInstance = instance;
        linkInstance._p = new Promise(function(resolve, reject) {
          linkInstance.onload = resolve;
          linkInstance.onerror = reject;
        });
        setInitialProperties(instance, "link", props);
        resource.instance = instance;
      }
      null === state.stylesheets && (state.stylesheets = /* @__PURE__ */ new Map());
      state.stylesheets.set(resource, hoistableRoot);
      (hoistableRoot = resource.state.preload) && 0 === (resource.state.loading & 3) && (state.count++, resource = onUnsuspend.bind(state), hoistableRoot.addEventListener("load", resource), hoistableRoot.addEventListener("error", resource));
    }
  }
  var estimatedBytesWithinLimit = 0;
  function waitForCommitToBeReady(state, timeoutOffset) {
    state.stylesheets && 0 === state.count && insertSuspendedStylesheets(state, state.stylesheets);
    return 0 < state.count || 0 < state.imgCount ? function(commit) {
      var stylesheetTimer = setTimeout(function() {
        state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets);
        if (state.unsuspend) {
          var unsuspend = state.unsuspend;
          state.unsuspend = null;
          unsuspend();
        }
      }, 6e4 + timeoutOffset);
      0 < state.imgBytes && 0 === estimatedBytesWithinLimit && (estimatedBytesWithinLimit = 62500 * estimateBandwidth());
      var imgTimer = setTimeout(
        function() {
          state.waitingForImages = false;
          if (0 === state.count && (state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets), state.unsuspend)) {
            var unsuspend = state.unsuspend;
            state.unsuspend = null;
            unsuspend();
          }
        },
        (state.imgBytes > estimatedBytesWithinLimit ? 50 : 800) + timeoutOffset
      );
      state.unsuspend = commit;
      return function() {
        state.unsuspend = null;
        clearTimeout(stylesheetTimer);
        clearTimeout(imgTimer);
      };
    } : null;
  }
  function checkIfFullyUnsuspended(state) {
    if (0 === state.count && (0 === state.imgCount || !state.waitingForImages)) {
      if (state.stylesheets) insertSuspendedStylesheets(state, state.stylesheets);
      else if (state.unsuspend) {
        var unsuspend = state.unsuspend;
        state.unsuspend = null;
        unsuspend();
      }
    }
  }
  function onUnsuspend() {
    this.count--;
    checkIfFullyUnsuspended(this);
  }
  function onUnsuspendImg() {
    this.imgCount--;
    checkIfFullyUnsuspended(this);
  }
  var precedencesByRoot = null;
  function insertSuspendedStylesheets(state, resources) {
    state.stylesheets = null;
    null !== state.unsuspend && (state.count++, precedencesByRoot = /* @__PURE__ */ new Map(), resources.forEach(insertStylesheetIntoRoot, state), precedencesByRoot = null, onUnsuspend.call(state));
  }
  function insertStylesheetIntoRoot(root2, resource) {
    if (!(resource.state.loading & 4)) {
      var precedences = precedencesByRoot.get(root2);
      if (precedences) var last = precedences.get(null);
      else {
        precedences = /* @__PURE__ */ new Map();
        precedencesByRoot.set(root2, precedences);
        for (var nodes = root2.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < nodes.length; i++) {
          var node = nodes[i];
          if ("LINK" === node.nodeName || "not all" !== node.getAttribute("media"))
            precedences.set(node.dataset.precedence, node), last = node;
        }
        last && precedences.set(null, last);
      }
      nodes = resource.instance;
      node = nodes.getAttribute("data-precedence");
      i = precedences.get(node) || last;
      i === last && precedences.set(null, nodes);
      precedences.set(node, nodes);
      this.count++;
      last = onUnsuspend.bind(this);
      nodes.addEventListener("load", last);
      nodes.addEventListener("error", last);
      i ? i.parentNode.insertBefore(nodes, i.nextSibling) : (root2 = 9 === root2.nodeType ? root2.head : root2, root2.insertBefore(nodes, root2.firstChild));
      resource.state.loading |= 4;
    }
  }
  var HostTransitionContext = {
    $$typeof: REACT_CONTEXT_TYPE,
    Provider: null,
    Consumer: null,
    _currentValue: sharedNotPendingObject,
    _currentValue2: sharedNotPendingObject,
    _threadCount: 0
  };
  function FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState) {
    this.tag = 1;
    this.containerInfo = containerInfo;
    this.pingCache = this.current = this.pendingChildren = null;
    this.timeoutHandle = -1;
    this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null;
    this.callbackPriority = 0;
    this.expirationTimes = createLaneMap(-1);
    this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
    this.entanglements = createLaneMap(0);
    this.hiddenUpdates = createLaneMap(null);
    this.identifierPrefix = identifierPrefix;
    this.onUncaughtError = onUncaughtError;
    this.onCaughtError = onCaughtError;
    this.onRecoverableError = onRecoverableError;
    this.pooledCache = null;
    this.pooledCacheLanes = 0;
    this.formState = formState;
    this.transitionTypes = null;
    this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function createFiberRoot(containerInfo, tag, hydrate, initialChildren, hydrationCallbacks, isStrictMode, identifierPrefix, formState, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator) {
    containerInfo = new FiberRootNode(
      containerInfo,
      tag,
      hydrate,
      identifierPrefix,
      onUncaughtError,
      onCaughtError,
      onRecoverableError,
      onDefaultTransitionIndicator,
      formState
    );
    tag = 1;
    true === isStrictMode && (tag |= 24);
    isStrictMode = createFiberImplClass(3, null, null, tag);
    containerInfo.current = isStrictMode;
    isStrictMode.stateNode = containerInfo;
    tag = createCache();
    tag.refCount++;
    containerInfo.pooledCache = tag;
    tag.refCount++;
    isStrictMode.memoizedState = {
      element: initialChildren,
      isDehydrated: hydrate,
      cache: tag
    };
    initializeUpdateQueue(isStrictMode);
    return containerInfo;
  }
  function getContextForSubtree(parentComponent) {
    if (!parentComponent) return emptyContextObject;
    parentComponent = emptyContextObject;
    return parentComponent;
  }
  function updateContainerImpl(rootFiber, lane, element, container, parentComponent, callback) {
    parentComponent = getContextForSubtree(parentComponent);
    null === container.context ? container.context = parentComponent : container.pendingContext = parentComponent;
    container = createUpdate(lane);
    container.payload = { element };
    callback = void 0 === callback ? null : callback;
    null !== callback && (container.callback = callback);
    element = enqueueUpdate(rootFiber, container, lane);
    null !== element && (scheduleUpdateOnFiber(element, rootFiber, lane), entangleTransitions(element, rootFiber, lane));
  }
  function markRetryLaneImpl(fiber, retryLane) {
    fiber = fiber.memoizedState;
    if (null !== fiber && null !== fiber.dehydrated) {
      var a = fiber.retryLane;
      fiber.retryLane = 0 !== a && a < retryLane ? a : retryLane;
    }
  }
  function markRetryLaneIfNotHydrated(fiber, retryLane) {
    markRetryLaneImpl(fiber, retryLane);
    (fiber = fiber.alternate) && markRetryLaneImpl(fiber, retryLane);
  }
  function attemptContinuousHydration(fiber) {
    if (13 === fiber.tag || 31 === fiber.tag) {
      var root2 = enqueueConcurrentRenderForLane(fiber, 67108864);
      null !== root2 && scheduleUpdateOnFiber(root2, fiber, 67108864);
      markRetryLaneIfNotHydrated(fiber, 67108864);
    }
  }
  function attemptHydrationAtCurrentPriority(fiber) {
    if (13 === fiber.tag || 31 === fiber.tag) {
      var lane = requestUpdateLane();
      lane = getBumpedLaneForHydrationByLane(lane);
      var root2 = enqueueConcurrentRenderForLane(fiber, lane);
      null !== root2 && scheduleUpdateOnFiber(root2, fiber, lane);
      markRetryLaneIfNotHydrated(fiber, lane);
    }
  }
  var _enabled = true;
  function dispatchDiscreteEvent(domEventName, eventSystemFlags, container, nativeEvent) {
    var prevTransition = ReactSharedInternals.T;
    ReactSharedInternals.T = null;
    var previousPriority = ReactDOMSharedInternals.p;
    try {
      ReactDOMSharedInternals.p = 2, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
    } finally {
      ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
    }
  }
  function dispatchContinuousEvent(domEventName, eventSystemFlags, container, nativeEvent) {
    var prevTransition = ReactSharedInternals.T;
    ReactSharedInternals.T = null;
    var previousPriority = ReactDOMSharedInternals.p;
    try {
      ReactDOMSharedInternals.p = 8, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
    } finally {
      ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
    }
  }
  function dispatchEvent(domEventName, eventSystemFlags, targetContainer, nativeEvent) {
    if (_enabled) {
      var blockedOn = findInstanceBlockingEvent(nativeEvent);
      if (null === blockedOn)
        dispatchEventForPluginEventSystem(
          domEventName,
          eventSystemFlags,
          nativeEvent,
          return_targetInst,
          targetContainer
        ), clearIfContinuousEvent(domEventName, nativeEvent);
      else if (queueIfContinuousEvent(
        blockedOn,
        domEventName,
        eventSystemFlags,
        targetContainer,
        nativeEvent
      ))
        nativeEvent.stopPropagation();
      else if (clearIfContinuousEvent(domEventName, nativeEvent), eventSystemFlags & 4 && -1 < discreteReplayableEvents.indexOf(domEventName)) {
        for (; null !== blockedOn; ) {
          var fiber = getInstanceFromNode(blockedOn);
          if (null !== fiber)
            switch (fiber.tag) {
              case 3:
                fiber = fiber.stateNode;
                if (fiber.current.memoizedState.isDehydrated) {
                  var lanes = getHighestPriorityLanes(fiber.pendingLanes);
                  if (0 !== lanes) {
                    var root2 = fiber;
                    root2.pendingLanes |= 2;
                    for (root2.entangledLanes |= 2; lanes; ) {
                      var lane = 1 << 31 - clz32(lanes);
                      root2.entanglements[1] |= lane;
                      lanes &= ~lane;
                    }
                    ensureRootIsScheduled(fiber);
                    0 === (executionContext & 6) && (workInProgressRootRenderTargetTime = now() + 500, flushSyncWorkAcrossRoots_impl(0));
                  }
                }
                break;
              case 31:
              case 13:
                root2 = enqueueConcurrentRenderForLane(fiber, 2), null !== root2 && scheduleUpdateOnFiber(root2, fiber, 2), flushSyncWork$1(), markRetryLaneIfNotHydrated(fiber, 2);
            }
          fiber = findInstanceBlockingEvent(nativeEvent);
          null === fiber && dispatchEventForPluginEventSystem(
            domEventName,
            eventSystemFlags,
            nativeEvent,
            return_targetInst,
            targetContainer
          );
          if (fiber === blockedOn) break;
          blockedOn = fiber;
        }
        null !== blockedOn && nativeEvent.stopPropagation();
      } else
        dispatchEventForPluginEventSystem(
          domEventName,
          eventSystemFlags,
          nativeEvent,
          null,
          targetContainer
        );
    }
  }
  function findInstanceBlockingEvent(nativeEvent) {
    nativeEvent = getEventTarget(nativeEvent);
    return findInstanceBlockingTarget(nativeEvent);
  }
  var return_targetInst = null;
  function findInstanceBlockingTarget(targetNode) {
    return_targetInst = null;
    targetNode = getClosestInstanceFromNode(targetNode);
    if (null !== targetNode) {
      var nearestMounted = getNearestMountedFiber(targetNode);
      if (null === nearestMounted) targetNode = null;
      else {
        var tag = nearestMounted.tag;
        if (13 === tag) {
          targetNode = getSuspenseInstanceFromFiber(nearestMounted);
          if (null !== targetNode) return targetNode;
          targetNode = null;
        } else if (31 === tag) {
          targetNode = getActivityInstanceFromFiber(nearestMounted);
          if (null !== targetNode) return targetNode;
          targetNode = null;
        } else if (3 === tag) {
          if (nearestMounted.stateNode.current.memoizedState.isDehydrated)
            return 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
          targetNode = null;
        } else nearestMounted !== targetNode && (targetNode = null);
      }
    }
    return_targetInst = targetNode;
    return null;
  }
  function getEventPriority(domEventName) {
    switch (domEventName) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (getCurrentPriorityLevel()) {
          case ImmediatePriority:
            return 2;
          case UserBlockingPriority:
            return 8;
          case NormalPriority$1:
          case LowPriority:
            return 32;
          case IdlePriority:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var hasScheduledReplayAttempt = false, queuedFocus = null, queuedDrag = null, queuedMouse = null, queuedPointers = /* @__PURE__ */ new Map(), queuedPointerCaptures = /* @__PURE__ */ new Map(), queuedExplicitHydrationTargets = [], discreteReplayableEvents = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function clearIfContinuousEvent(domEventName, nativeEvent) {
    switch (domEventName) {
      case "focusin":
      case "focusout":
        queuedFocus = null;
        break;
      case "dragenter":
      case "dragleave":
        queuedDrag = null;
        break;
      case "mouseover":
      case "mouseout":
        queuedMouse = null;
        break;
      case "pointerover":
      case "pointerout":
        queuedPointers.delete(nativeEvent.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        queuedPointerCaptures.delete(nativeEvent.pointerId);
    }
  }
  function accumulateOrCreateContinuousQueuedReplayableEvent(existingQueuedEvent, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
    if (null === existingQueuedEvent || existingQueuedEvent.nativeEvent !== nativeEvent)
      return existingQueuedEvent = {
        blockedOn,
        domEventName,
        eventSystemFlags,
        nativeEvent,
        targetContainers: [targetContainer]
      }, null !== blockedOn && (blockedOn = getInstanceFromNode(blockedOn), null !== blockedOn && attemptContinuousHydration(blockedOn)), existingQueuedEvent;
    existingQueuedEvent.eventSystemFlags |= eventSystemFlags;
    blockedOn = existingQueuedEvent.targetContainers;
    null !== targetContainer && -1 === blockedOn.indexOf(targetContainer) && blockedOn.push(targetContainer);
    return existingQueuedEvent;
  }
  function queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
    switch (domEventName) {
      case "focusin":
        return queuedFocus = accumulateOrCreateContinuousQueuedReplayableEvent(
          queuedFocus,
          blockedOn,
          domEventName,
          eventSystemFlags,
          targetContainer,
          nativeEvent
        ), true;
      case "dragenter":
        return queuedDrag = accumulateOrCreateContinuousQueuedReplayableEvent(
          queuedDrag,
          blockedOn,
          domEventName,
          eventSystemFlags,
          targetContainer,
          nativeEvent
        ), true;
      case "mouseover":
        return queuedMouse = accumulateOrCreateContinuousQueuedReplayableEvent(
          queuedMouse,
          blockedOn,
          domEventName,
          eventSystemFlags,
          targetContainer,
          nativeEvent
        ), true;
      case "pointerover":
        var pointerId = nativeEvent.pointerId;
        queuedPointers.set(
          pointerId,
          accumulateOrCreateContinuousQueuedReplayableEvent(
            queuedPointers.get(pointerId) || null,
            blockedOn,
            domEventName,
            eventSystemFlags,
            targetContainer,
            nativeEvent
          )
        );
        return true;
      case "gotpointercapture":
        return pointerId = nativeEvent.pointerId, queuedPointerCaptures.set(
          pointerId,
          accumulateOrCreateContinuousQueuedReplayableEvent(
            queuedPointerCaptures.get(pointerId) || null,
            blockedOn,
            domEventName,
            eventSystemFlags,
            targetContainer,
            nativeEvent
          )
        ), true;
    }
    return false;
  }
  function attemptExplicitHydrationTarget(queuedTarget) {
    var targetInst = getClosestInstanceFromNode(queuedTarget.target);
    if (null !== targetInst) {
      var nearestMounted = getNearestMountedFiber(targetInst);
      if (null !== nearestMounted) {
        if (targetInst = nearestMounted.tag, 13 === targetInst) {
          if (targetInst = getSuspenseInstanceFromFiber(nearestMounted), null !== targetInst) {
            queuedTarget.blockedOn = targetInst;
            runWithPriority(queuedTarget.priority, function() {
              attemptHydrationAtCurrentPriority(nearestMounted);
            });
            return;
          }
        } else if (31 === targetInst) {
          if (targetInst = getActivityInstanceFromFiber(nearestMounted), null !== targetInst) {
            queuedTarget.blockedOn = targetInst;
            runWithPriority(queuedTarget.priority, function() {
              attemptHydrationAtCurrentPriority(nearestMounted);
            });
            return;
          }
        } else if (3 === targetInst && nearestMounted.stateNode.current.memoizedState.isDehydrated) {
          queuedTarget.blockedOn = 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
          return;
        }
      }
    }
    queuedTarget.blockedOn = null;
  }
  function attemptReplayContinuousQueuedEvent(queuedEvent) {
    if (null !== queuedEvent.blockedOn) return false;
    for (var targetContainers = queuedEvent.targetContainers; 0 < targetContainers.length; ) {
      var nextBlockedOn = findInstanceBlockingEvent(queuedEvent.nativeEvent);
      if (null === nextBlockedOn) {
        nextBlockedOn = queuedEvent.nativeEvent;
        var nativeEventClone = new nextBlockedOn.constructor(
          nextBlockedOn.type,
          nextBlockedOn
        );
        currentReplayingEvent = nativeEventClone;
        nextBlockedOn.target.dispatchEvent(nativeEventClone);
        currentReplayingEvent = null;
      } else
        return targetContainers = getInstanceFromNode(nextBlockedOn), null !== targetContainers && attemptContinuousHydration(targetContainers), queuedEvent.blockedOn = nextBlockedOn, false;
      targetContainers.shift();
    }
    return true;
  }
  function attemptReplayContinuousQueuedEventInMap(queuedEvent, key, map) {
    attemptReplayContinuousQueuedEvent(queuedEvent) && map.delete(key);
  }
  function replayUnblockedEvents() {
    hasScheduledReplayAttempt = false;
    null !== queuedFocus && attemptReplayContinuousQueuedEvent(queuedFocus) && (queuedFocus = null);
    null !== queuedDrag && attemptReplayContinuousQueuedEvent(queuedDrag) && (queuedDrag = null);
    null !== queuedMouse && attemptReplayContinuousQueuedEvent(queuedMouse) && (queuedMouse = null);
    queuedPointers.forEach(attemptReplayContinuousQueuedEventInMap);
    queuedPointerCaptures.forEach(attemptReplayContinuousQueuedEventInMap);
  }
  function scheduleCallbackIfUnblocked(queuedEvent, unblocked) {
    queuedEvent.blockedOn === unblocked && (queuedEvent.blockedOn = null, hasScheduledReplayAttempt || (hasScheduledReplayAttempt = true, Scheduler.unstable_scheduleCallback(
      Scheduler.unstable_NormalPriority,
      replayUnblockedEvents
    )));
  }
  var lastScheduledReplayQueue = null;
  function scheduleReplayQueueIfNeeded(formReplayingQueue) {
    lastScheduledReplayQueue !== formReplayingQueue && (lastScheduledReplayQueue = formReplayingQueue, Scheduler.unstable_scheduleCallback(
      Scheduler.unstable_NormalPriority,
      function() {
        lastScheduledReplayQueue === formReplayingQueue && (lastScheduledReplayQueue = null);
        for (var i = 0; i < formReplayingQueue.length; i += 3) {
          var form = formReplayingQueue[i], submitterOrAction = formReplayingQueue[i + 1], formData = formReplayingQueue[i + 2];
          if ("function" !== typeof submitterOrAction)
            if (null === findInstanceBlockingTarget(submitterOrAction || form))
              continue;
            else break;
          var formInst = getInstanceFromNode(form);
          null !== formInst && (formReplayingQueue.splice(i, 3), i -= 3, startHostTransition(
            formInst,
            {
              pending: true,
              data: formData,
              method: form.method,
              action: submitterOrAction
            },
            submitterOrAction,
            formData
          ));
        }
      }
    ));
  }
  function retryIfBlockedOn(unblocked) {
    function unblock(queuedEvent) {
      return scheduleCallbackIfUnblocked(queuedEvent, unblocked);
    }
    null !== queuedFocus && scheduleCallbackIfUnblocked(queuedFocus, unblocked);
    null !== queuedDrag && scheduleCallbackIfUnblocked(queuedDrag, unblocked);
    null !== queuedMouse && scheduleCallbackIfUnblocked(queuedMouse, unblocked);
    queuedPointers.forEach(unblock);
    queuedPointerCaptures.forEach(unblock);
    for (var i = 0; i < queuedExplicitHydrationTargets.length; i++) {
      var queuedTarget = queuedExplicitHydrationTargets[i];
      queuedTarget.blockedOn === unblocked && (queuedTarget.blockedOn = null);
    }
    for (; 0 < queuedExplicitHydrationTargets.length && (i = queuedExplicitHydrationTargets[0], null === i.blockedOn); )
      attemptExplicitHydrationTarget(i), null === i.blockedOn && queuedExplicitHydrationTargets.shift();
    i = (unblocked.ownerDocument || unblocked).$$reactFormReplay;
    if (null != i)
      for (queuedTarget = 0; queuedTarget < i.length; queuedTarget += 3) {
        var form = i[queuedTarget], submitterOrAction = i[queuedTarget + 1], formProps = form[internalPropsKey] || null;
        if ("function" === typeof submitterOrAction)
          formProps || scheduleReplayQueueIfNeeded(i);
        else if (formProps) {
          var action = null;
          if (submitterOrAction && submitterOrAction.hasAttribute("formAction"))
            if (form = submitterOrAction, formProps = submitterOrAction[internalPropsKey] || null)
              action = formProps.formAction;
            else {
              if (null !== findInstanceBlockingTarget(form)) continue;
            }
          else action = formProps.action;
          "function" === typeof action ? i[queuedTarget + 1] = action : (i.splice(queuedTarget, 3), queuedTarget -= 3);
          scheduleReplayQueueIfNeeded(i);
        }
      }
  }
  function defaultOnDefaultTransitionIndicator() {
    function handleNavigate(event) {
      event.canIntercept && "react-transition" === event.info && event.intercept({
        handler: function() {
          return new Promise(function(resolve) {
            return pendingResolve = resolve;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function handleNavigateComplete() {
      null !== pendingResolve && (pendingResolve(), pendingResolve = null);
      isCancelled || setTimeout(startFakeNavigation, 20);
    }
    function startFakeNavigation() {
      if (!isCancelled && !navigation.transition) {
        var currentEntry = navigation.currentEntry;
        currentEntry && null != currentEntry.url && navigation.navigate(currentEntry.url, {
          state: currentEntry.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if ("object" === typeof navigation) {
      var isCancelled = false, pendingResolve = null;
      navigation.addEventListener("navigate", handleNavigate);
      navigation.addEventListener("navigatesuccess", handleNavigateComplete);
      navigation.addEventListener("navigateerror", handleNavigateComplete);
      setTimeout(startFakeNavigation, 100);
      return function() {
        isCancelled = true;
        navigation.removeEventListener("navigate", handleNavigate);
        navigation.removeEventListener("navigatesuccess", handleNavigateComplete);
        navigation.removeEventListener("navigateerror", handleNavigateComplete);
        null !== pendingResolve && (pendingResolve(), pendingResolve = null);
      };
    }
  }
  function ReactDOMRoot(internalRoot) {
    this._internalRoot = internalRoot;
  }
  ReactDOMHydrationRoot.prototype.render = ReactDOMRoot.prototype.render = function(children) {
    var root2 = this._internalRoot;
    if (null === root2) throw Error(formatProdErrorMessage(409));
    var current = root2.current, lane = requestUpdateLane();
    updateContainerImpl(current, lane, children, root2, null, null);
  };
  ReactDOMHydrationRoot.prototype.unmount = ReactDOMRoot.prototype.unmount = function() {
    var root2 = this._internalRoot;
    if (null !== root2) {
      this._internalRoot = null;
      var container = root2.containerInfo;
      updateContainerImpl(root2.current, 2, null, root2, null, null);
      flushSyncWork$1();
      container[internalContainerInstanceKey] = null;
    }
  };
  function ReactDOMHydrationRoot(internalRoot) {
    this._internalRoot = internalRoot;
  }
  ReactDOMHydrationRoot.prototype.unstable_scheduleHydration = function(target) {
    if (target) {
      var updatePriority = resolveUpdatePriority();
      target = { blockedOn: null, target, priority: updatePriority };
      for (var i = 0; i < queuedExplicitHydrationTargets.length && 0 !== updatePriority && updatePriority < queuedExplicitHydrationTargets[i].priority; i++) ;
      queuedExplicitHydrationTargets.splice(i, 0, target);
      0 === i && attemptExplicitHydrationTarget(target);
    }
  };
  var isomorphicReactPackageVersion$jscomp$inline_2043 = React.version;
  if ("19.3.1" !== isomorphicReactPackageVersion$jscomp$inline_2043)
    throw Error(
      formatProdErrorMessage(
        527,
        isomorphicReactPackageVersion$jscomp$inline_2043,
        "19.3.1"
      )
    );
  ReactDOMSharedInternals.findDOMNode = function(componentOrElement) {
    var fiber = componentOrElement._reactInternals;
    if (void 0 === fiber) {
      if ("function" === typeof componentOrElement.render)
        throw Error(formatProdErrorMessage(188));
      componentOrElement = Object.keys(componentOrElement).join(",");
      throw Error(formatProdErrorMessage(268, componentOrElement));
    }
    componentOrElement = findCurrentFiberUsingSlowPath(fiber);
    componentOrElement = null !== componentOrElement ? findCurrentHostFiberImpl(componentOrElement) : null;
    componentOrElement = null === componentOrElement ? null : componentOrElement.stateNode;
    return componentOrElement;
  };
  var internals$jscomp$inline_2586 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ReactSharedInternals,
    reconcilerVersion: "19.3.1"
  };
  if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
    var hook$jscomp$inline_2587 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!hook$jscomp$inline_2587.isDisabled && hook$jscomp$inline_2587.supportsFiber)
      try {
        rendererID = hook$jscomp$inline_2587.inject(
          internals$jscomp$inline_2586
        ), injectedHook = hook$jscomp$inline_2587;
      } catch (err) {
      }
  }
  reactDomClient_production.createRoot = function(container, options2) {
    if (!isValidContainer(container)) throw Error(formatProdErrorMessage(299));
    var isStrictMode = false, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError;
    null !== options2 && void 0 !== options2 && (true === options2.unstable_strictMode && (isStrictMode = true), void 0 !== options2.identifierPrefix && (identifierPrefix = options2.identifierPrefix), void 0 !== options2.onUncaughtError && (onUncaughtError = options2.onUncaughtError), void 0 !== options2.onCaughtError && (onCaughtError = options2.onCaughtError), void 0 !== options2.onRecoverableError && (onRecoverableError = options2.onRecoverableError));
    options2 = createFiberRoot(
      container,
      1,
      false,
      null,
      null,
      isStrictMode,
      identifierPrefix,
      null,
      onUncaughtError,
      onCaughtError,
      onRecoverableError,
      defaultOnDefaultTransitionIndicator
    );
    container[internalContainerInstanceKey] = options2.current;
    listenToAllSupportedEvents(container);
    return new ReactDOMRoot(options2);
  };
  reactDomClient_production.hydrateRoot = function(container, initialChildren, options2) {
    if (!isValidContainer(container)) throw Error(formatProdErrorMessage(299));
    var isStrictMode = false, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError, formState = null;
    null !== options2 && void 0 !== options2 && (true === options2.unstable_strictMode && (isStrictMode = true), void 0 !== options2.identifierPrefix && (identifierPrefix = options2.identifierPrefix), void 0 !== options2.onUncaughtError && (onUncaughtError = options2.onUncaughtError), void 0 !== options2.onCaughtError && (onCaughtError = options2.onCaughtError), void 0 !== options2.onRecoverableError && (onRecoverableError = options2.onRecoverableError), void 0 !== options2.formState && (formState = options2.formState));
    initialChildren = createFiberRoot(
      container,
      1,
      true,
      initialChildren,
      null != options2 ? options2 : null,
      isStrictMode,
      identifierPrefix,
      formState,
      onUncaughtError,
      onCaughtError,
      onRecoverableError,
      defaultOnDefaultTransitionIndicator
    );
    initialChildren.context = getContextForSubtree(null);
    options2 = initialChildren.current;
    isStrictMode = requestUpdateLane();
    isStrictMode = getBumpedLaneForHydrationByLane(isStrictMode);
    identifierPrefix = createUpdate(isStrictMode);
    identifierPrefix.callback = null;
    enqueueUpdate(options2, identifierPrefix, isStrictMode);
    options2 = isStrictMode;
    initialChildren.current.lanes = options2;
    markRootUpdated$1(initialChildren, options2);
    ensureRootIsScheduled(initialChildren);
    container[internalContainerInstanceKey] = initialChildren.current;
    listenToAllSupportedEvents(container);
    return new ReactDOMHydrationRoot(initialChildren);
  };
  reactDomClient_production.version = "19.3.1";
  return reactDomClient_production;
}
var hasRequiredClient;
function requireClient() {
  if (hasRequiredClient) return client.exports;
  hasRequiredClient = 1;
  function checkDCE() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
      return;
    }
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
    } catch (err) {
      console.error(err);
    }
  }
  {
    checkDCE();
    client.exports = requireReactDomClient_production();
  }
  return client.exports;
}
var clientExports = requireClient();
function IconSprite() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      width: "0",
      height: "0",
      style: { position: "absolute" },
      "aria-hidden": "true",
      focusable: "false",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-star", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M12 2.4l2.95 6.02 6.65.96-4.8 4.68 1.13 6.62L12 17.55l-5.93 3.13 1.13-6.62-4.8-4.68 6.65-.96z",
            fill: "currentColor",
            stroke: "none"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-heart", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M12 20.5S3.5 15 3.5 9.2A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.5 2.8C20.5 15 12 20.5 12 20.5z",
            fill: "currentColor",
            stroke: "none"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-bolt", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M13.5 2.5L5 13.5h5.5L9.5 21.5 19 10.5h-5.5z",
            fill: "currentColor",
            stroke: "none"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-check", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4.5 12.5l5 5 10-11" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-cross", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 6l12 12M18 6L6 18" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-volume", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 9.5h3.5L12 5.5v13L7.5 14.5H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-mute", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 9.5h3.5L12 5.5v13L7.5 14.5H4zM16.5 9.5l5 5M21.5 9.5l-5 5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-bulb", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 18h6M9.5 21h5M8 14.5a6.5 6.5 0 1 1 8 0c-.7.6-1 1.4-1 2.5H9c0-1.1-.3-1.9-1-2.5z" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("symbol", { id: "i-clock", viewBox: "0 0 24 24", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "8.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 7v5.3l3.4 2" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-trophy", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7 3.5h10v5a5 5 0 0 1-10 0zM7 5H4v2a3.5 3.5 0 0 0 3.5 3.5M17 5h3v2a3.5 3.5 0 0 1-3.5 3.5M12 13.5V17M8.5 20.5h7M9.5 17h5v3.5h-5z" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-flag", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5.5 21V3.5M5.5 4.5h12l-2.5 4 2.5 4h-12" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-arrow", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 12h15M13 6l6 6-6 6" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-pencil", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 20l4.5-1 10-10-3.5-3.5-10 10zM14 6.5l3.5 3.5M16.5 4l3.5 3.5" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-shuffle", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3.5 6.5h3c4 0 5 11 9 11h4M16.5 14.5l3 3-3 3M3.5 17.5h3c1.6 0 2.7-1.7 3.6-3.7M15 8.2c.7-1.1 1.5-1.7 2.5-1.7h4M16.5 3.5l3 3-3 3" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("symbol", { id: "i-eye", viewBox: "0 0 24 24", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "2.6" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-book", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3.5 4.5h6a2.5 2.5 0 0 1 2.5 2.5V20a2.5 2.5 0 0 0-2.5-2.5h-6zM20.5 4.5h-6A2.5 2.5 0 0 0 12 7v13a2.5 2.5 0 0 1 2.5-2.5h6z" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("symbol", { id: "i-cards", viewBox: "0 0 24 24", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "5.5", width: "12", height: "14.5", rx: "2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 5.5V3.5h10.5A2.5 2.5 0 0 1 21 6v12.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6.8 11h4.4M9 8.6v4.8" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("symbol", { id: "i-search", viewBox: "0 0 24 24", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "10.5", cy: "10.5", r: "6.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15.5 15.5L21 21" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("symbol", { id: "i-grid", viewBox: "0 0 24 24", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3.5", y: "3.5", width: "7", height: "7", rx: "1.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "13.5", y: "3.5", width: "7", height: "7", rx: "1.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3.5", y: "13.5", width: "7", height: "7", rx: "1.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "13.5", y: "13.5", width: "7", height: "7", rx: "1.5" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-list", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("symbol", { id: "i-link", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 15l6-6M10.5 6.5l1.5-1.5a4 4 0 0 1 5.7 5.7L16 12M13.5 17.5L12 19a4 4 0 0 1-5.7-5.7L8 12" }) })
      ] })
    }
  );
}
function Icon({ id, size, solid, className = "", style }) {
  const cls = ["icon", solid ? "icon--solid" : "", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: cls, style: { ...size ? { width: size, height: size } : {}, ...style }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("use", { href: `#${id}` }) });
}
function TopBar({ best, muted, onToggleMute }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "topbar", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "brand", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "brand-mark", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-star", solid: true, size: 22 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        "星仔答题大冒险",
        /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "KNOWLEDGE QUEST CLUB" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "topbar-right", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "chip-best", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-trophy", style: { color: "var(--coral)" } }),
        "最高分 ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { id: "bestTop", children: best.toLocaleString("en-US") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          className: "icon-btn",
          id: "muteBtn",
          "aria-label": muted ? "开启音效" : "关闭音效",
          title: "开关音效",
          onClick: onToggleMute,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: muted ? "i-mute" : "i-volume" })
        }
      )
    ] })
  ] });
}
const U = "http://www.w3.org/2000/svg";
function Body() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "g",
    {
      stroke: "#3A2A22",
      strokeWidth: "4.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M176 176c30-2 46-24 40-46-4-15-18-22-30-16 8 4 12 12 9 20-4 11-17 18-30 20z",
            fill: "#FFC53D"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M62 78L54 26l40 30z", fill: "#F05436" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M178 78l8-52-40 30z", fill: "#F05436" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M68 66l-3-24 19 15z", fill: "#FFDBD0", strokeWidth: "3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M172 66l3-24-19 15z", fill: "#FFDBD0", strokeWidth: "3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "120", cy: "128", rx: "80", ry: "74", fill: "#F05436" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M52 128c0-40 30-68 68-68s68 28 68 68c0 34-30 60-68 60s-68-26-68-60z",
            fill: "#FFFCF5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "path",
          {
            d: "M120 150l7.5 15 16.5 2.4-12 11.6 2.9 16.5L120 187.7l-14.9 7.8 2.9-16.5-12-11.6 16.5-2.4z",
            fill: "#FFC53D",
            strokeWidth: "3.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "76", cy: "140", rx: "12", ry: "7", fill: "#FFB3A0", stroke: "none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "164", cy: "140", rx: "12", ry: "7", fill: "#FFB3A0", stroke: "none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M48 158c-12 2-18 12-16 22", fill: "none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M192 158c12 2 18 12 16 22", fill: "none" })
      ]
    }
  );
}
const K = "#3A2A22";
function Face({ mood }) {
  const show = `face face-${mood}`;
  if (mood === "idle") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: show, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: "eye-blink", fill: K, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "95", cy: "118", rx: "6.5", ry: "8.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "145", cy: "118", rx: "6.5", ry: "8.5" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          d: "M111 139q9 9 18 0",
          fill: "none",
          stroke: K,
          strokeWidth: "4.5",
          strokeLinecap: "round"
        }
      )
    ] });
  }
  if (mood === "think") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: show, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { fill: K, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "95", cy: "118", rx: "6.5", ry: "8.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "145", cy: "118", rx: "6.5", ry: "8.5" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          d: "M109 141h20",
          fill: "none",
          stroke: K,
          strokeWidth: "4.5",
          strokeLinecap: "round"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "176", cy: "66", r: "7", fill: "#FFFCF5", stroke: K, strokeWidth: "3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "192", cy: "50", r: "4", fill: "#FFFCF5", stroke: K, strokeWidth: "2.5" })
    ] });
  }
  if (mood === "happy") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: show, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          d: "M86 120q9-12 18 0M136 120q9-12 18 0",
          fill: "none",
          stroke: K,
          strokeWidth: "5",
          strokeLinecap: "round"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          d: "M106 136q14 18 28 0z",
          fill: "#F05436",
          stroke: K,
          strokeWidth: "4",
          strokeLinejoin: "round"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M74 92l-8-8M166 92l8-8", stroke: K, strokeWidth: "4", strokeLinecap: "round" })
    ] });
  }
  if (mood === "sad") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: show, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          d: "M87 126q8 8 17 0M136 126q8 8 17 0",
          fill: "none",
          stroke: K,
          strokeWidth: "5",
          strokeLinecap: "round"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          d: "M110 148q10-10 20 0",
          fill: "none",
          stroke: K,
          strokeWidth: "4.5",
          strokeLinecap: "round"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          d: "M150 130q6 10 0 14",
          fill: "none",
          stroke: "#2E96C4",
          strokeWidth: "4",
          strokeLinecap: "round"
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { className: show, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        d: "M86 120q9-12 18 0M136 120q9-12 18 0",
        fill: "none",
        stroke: K,
        strokeWidth: "5",
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "path",
      {
        d: "M104 134q16 22 32 0z",
        fill: "#F05436",
        stroke: K,
        strokeWidth: "4",
        strokeLinejoin: "round"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M62 96l-12-10M178 96l12-10", stroke: "#FFC53D", strokeWidth: "5", strokeLinecap: "round" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M74 92l-8-8M166 92l8-8", stroke: K, strokeWidth: "4", strokeLinecap: "round" })
  ] });
}
function Mascot({ mood, onClick, className = "", label }) {
  const cls = ["mascot", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cls,
      "data-mood": mood,
      role: "img",
      "aria-label": label ?? "吉祥物星仔",
      onClick,
      style: onClick ? { cursor: "pointer" } : void 0,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 240 240", xmlns: U, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Body, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Face, { mood })
      ] })
    }
  );
}
const BANK = [
  /* 语文题已迁至 quiz-data/ 分类题库，英语语法题在 quiz-data/english.json；
     这里只保留数学 / 科学 / 历史国学 / 地理常识等学科题。 */
  // 数学
  { s: "数学", q: "1 + 2 + 3 + … + 10 的结果是多少？", o: ["45", "50", "55", "60"], a: 2, tip: "首尾配对：(1+10)+(2+9)+(3+8)+(4+7)+(5+6) = 11 × 5 = 55。" },
  { s: "数学", q: "一个正方形边长 5 厘米，它的周长是多少？", o: ["10 厘米", "20 厘米", "25 厘米", "25 平方厘米"], a: 1, tip: "周长 = 边长 × 4 = 20 厘米。25 平方厘米是它的面积，注意别把周长和面积弄混啦。" },
  { s: "数学", q: "下列哪个数是质数？", o: ["15", "17", "21", "27"], a: 1, tip: "质数只有 1 和它本身两个因数。15=3×5、21=3×7、27=3×9，只有 17 拆不开。" },
  { s: "数学", q: "一件 100 元的商品打八折，要付多少钱？", o: ["20 元", "80 元", "88 元", "120 元"], a: 1, tip: "打八折就是按原价的 80% 出售：100 × 0.8 = 80 元。" },
  { s: "数学", q: "三角形的三个内角加起来是多少度？", o: ["90°", "180°", "270°", "360°"], a: 1, tip: "任意三角形的内角和都是 180°，四边形才是 360°。" },
  { s: "数学", q: "0.5 小时等于多少分钟？", o: ["15 分钟", "30 分钟", "50 分钟", "60 分钟"], a: 1, tip: "1 小时 = 60 分钟，0.5 × 60 = 30 分钟。" },
  { s: "数学", q: "分数 3/4 化成小数是多少？", o: ["0.34", "0.5", "0.75", "1.33"], a: 2, tip: "3 ÷ 4 = 0.75，也就是 75%。" },
  // 科学
  { s: "科学", q: "人体面积最大的器官是哪一个？", o: ["心脏", "皮肤", "肝脏", "大脑"], a: 1, tip: "皮肤覆盖全身，成人展开约 1.5～2 平方米，是人体最大的器官，还能帮我们抵御病菌、调节体温。" },
  { s: "科学", q: "植物进行光合作用，主要吸收哪种气体？", o: ["氧气", "氮气", "二氧化碳", "水蒸气"], a: 2, tip: "叶片里的叶绿体利用光能，把二氧化碳和水合成养分，并释放出氧气。" },
  { s: "科学", q: "声音在下面哪种环境里传播得最快？", o: ["真空", "空气", "水", "钢铁"], a: 3, tip: "声音必须靠介质传播，真空里听不到声音；一般是固体 > 液体 > 气体，所以钢铁中最快。" },
  { s: "科学", q: "在标准大气压下，水的沸点是多少？", o: ["0 ℃", "50 ℃", "100 ℃", "200 ℃"], a: 2, tip: "标准大气压下水 100 ℃ 沸腾、0 ℃ 结冰。到了高原气压低，沸点也会跟着降低。" },
  { s: "科学", q: "地球自转一周大约需要多长时间？", o: ["12 小时", "24 小时", "一个月", "一年"], a: 1, tip: "自转约 24 小时一圈，带来昼夜交替；绕太阳公转一圈才是一年。" },
  { s: "科学", q: "下面哪种动物是哺乳动物？", o: ["鲨鱼", "鲸鱼", "企鹅", "鳄鱼"], a: 1, tip: "鲸虽然住在水里，却用肺呼吸、胎生并哺育幼崽，是哺乳动物；企鹅是鸟，鳄鱼是爬行动物。" },
  { s: "科学", q: "彩虹的形成主要和什么有关？", o: ["阳光被空中的小水滴折射和反射", "云层互相摩擦", "地球磁场变化", "空气突然变冷"], a: 0, tip: "阳光穿过雨后悬浮的小水滴时发生折射与反射，白色的光被分成七种颜色，就成了彩虹。" },
  // 历史国学
  { s: "历史国学", q: "中国历史上第一个统一的中央集权王朝是？", o: ["夏朝", "商朝", "秦朝", "汉朝"], a: 2, tip: "公元前 221 年，秦王嬴政统一六国建立秦朝，自称「始皇帝」，还统一了文字、货币和度量衡。" },
  { s: "历史国学", q: "四大发明中，能帮助航海辨别方向的是？", o: ["造纸术", "印刷术", "指南针", "火药"], a: 2, tip: "指南针利用磁针指示南北，后来成为远洋航海不可缺少的工具。" },
  { s: "历史国学", q: "《西游记》里会七十二变的是谁？", o: ["唐僧", "孙悟空", "猪八戒", "沙僧"], a: 1, tip: "孙悟空拜菩提祖师学得七十二般变化，还有筋斗云和火眼金睛。" },
  { s: "历史国学", q: "把早期长城大规模连接修筑起来的皇帝是？", o: ["秦始皇", "汉武帝", "唐太宗", "康熙"], a: 0, tip: "秦统一后，秦始皇派蒙恬连接并增修战国时秦、赵、燕的旧长城，用来抵御北方游牧民族。我们今天看到的长城大多是明代砖石长城。" },
  { s: "历史国学", q: "端午节吃粽子、赛龙舟，相传是为了纪念谁？", o: ["屈原", "李白", "诸葛亮", "岳飞"], a: 0, tip: "相传战国时楚国诗人屈原投汨罗江，百姓划船寻找、投粽子入水，后来演变成端午习俗。" },
  { s: "历史国学", q: "古代「丝绸之路」的东方起点是哪座城市？", o: ["长安", "洛阳", "北京", "杭州"], a: 0, tip: "西汉张骞出使西域后，商路以长安（今陕西西安）为起点，经河西走廊通往中亚和欧洲。" },
  // 地理常识
  { s: "地理常识", q: "世界上面积最大的海洋是哪一个？", o: ["大西洋", "印度洋", "北冰洋", "太平洋"], a: 3, tip: "太平洋面积约 1.65 亿平方公里，比地球上所有陆地加起来还大。", kb: ["geo-hydrology"], topic: "world", src: "世界地理 · 海洋" },
  { s: "地理常识", q: "长江最终注入哪个海？", o: ["渤海", "黄海", "东海", "南海"], a: 2, tip: "长江全长约 6300 公里，自西向东在上海附近注入东海，是我国第一长河。", kb: ["geo-hydrology", "geo-yangtze"], topic: "china", src: "中国地理 · 河流" },
  { s: "地理常识", q: "一年里白天最短、黑夜最长的是哪个节气？", o: ["春分", "夏至", "秋分", "冬至"], a: 3, tip: "冬至这天太阳直射南回归线，北半球白昼最短；过了冬至，白天就一天天变长啦。", topic: "china", kb: ["geo-climate"], src: "中国地理 · 节气" },
  { s: "地理常识", q: "被称为「春城」的是我国哪座城市？", o: ["哈尔滨", "昆明", "广州", "成都"], a: 1, tip: "云南昆明海拔较高、纬度偏低，冬无严寒夏无酷暑，四季如春，所以叫「春城」。", kb: ["geo-climate", "geo-china"], topic: "china", src: "中国地理 · 气候" },
  { s: "地理常识", q: "在一般地图上，海洋通常用哪种颜色表示？", o: ["绿色", "黄色", "蓝色", "棕色"], a: 2, tip: "地图上常用蓝色表示水域，颜色越深往往代表越深；绿色多为平原，棕黄色多为高原山地。", kb: ["geo-cartography"], topic: "overview", src: "地理总览 · 地图" },
  { s: "科学", q: "遇到火灾需要逃生时，下面哪种做法是正确的？", o: ["乘电梯快速下楼", "用湿毛巾捂住口鼻、弯腰低姿撤离", "躲进衣柜里等待", "把门窗全部打开"], a: 1, tip: "烟雾向上聚集且有毒，弯腰低姿、用湿毛巾捂口鼻能减少吸入；火灾时千万不要乘电梯。" },
  { s: "数学", q: "一个圆的半径是 3 厘米，它的直径是多少？", o: ["3 厘米", "6 厘米", "9 厘米", "12 厘米"], a: 1, tip: "直径 = 半径 × 2 = 6 厘米。半径是从圆心到边，直径要穿过圆心连起两边。" },
  { s: "数学", q: "把 0.25 化成最简分数是多少？", o: ["1/2", "1/4", "2/5", "1/25"], a: 1, tip: "0.25 = 25/100，分子分母同除以 25 得 1/4。" },
  { s: "数学", q: "下面哪个图形恰好只有一条对称轴？", o: ["正方形", "圆", "等腰三角形", "长方形"], a: 2, tip: "等腰三角形只有 1 条（顶角到底边中点）；长方形 2 条、正方形 4 条、圆有无数条。" },
  { s: "数学", q: "5³（5 的 3 次方）等于多少？", o: ["15", "25", "125", "53"], a: 2, tip: "5³ = 5 × 5 × 5 = 125，不是 5 × 3。" },
  { s: "科学", q: "下面哪种现象属于物理变化？", o: ["铁钉生锈", "木头燃烧", "冰块融化成水", "食物变质"], a: 2, tip: "冰融化只是状态从固态变成液态，没有生成新物质；其余三项都产生了新物质，属于化学变化。" },
  { s: "科学", q: "人的正常体温大约是多少？", o: ["25 ℃", "30 ℃", "37 ℃", "42 ℃"], a: 2, tip: "健康人腋下体温一般约 36～37 ℃，超过 37.3 ℃ 通常算发热。" },
  { s: "科学", q: "月亮自己会发光吗？", o: ["会，它是一颗恒星", "不会，它反射太阳的光", "只有月圆时才发光", "会，靠地球反光"], a: 1, tip: "月球本身不发光，我们看到的月光是它反射的太阳光，所以月相才会随位置变化。" },
  { s: "科学", q: "下列哪种能源属于可再生能源？", o: ["煤", "石油", "太阳能", "天然气"], a: 2, tip: "太阳能、风能、水能可以不断得到补充；煤、石油、天然气用一点少一点，是不可再生能源。" },
  { s: "历史国学", q: "「文房四宝」指的是哪四样？", o: ["琴棋书画", "笔墨纸砚", "梅兰竹菊", "诗书礼乐"], a: 1, tip: "旧时书房里必备的四种文具：笔、墨、纸、砚。湖笔、徽墨、宣纸、端砚都很有名。" },
  { s: "历史国学", q: "《史记》的作者是谁？", o: ["司马光", "司马迁", "班固", "罗贯中"], a: 1, tip: "西汉司马迁历时多年写成《史记》，是我国第一部纪传体通史；司马光编的是《资治通鉴》。" },
  { s: "历史国学", q: "古代科举殿试的第一名叫什么？", o: ["秀才", "举人", "进士", "状元"], a: 3, tip: "殿试由皇帝主持，录取者统称进士，其中一甲第一名就是「状元」。" },
  { s: "历史国学", q: "「己所不欲，勿施于人」是谁说的？", o: ["孔子", "老子", "墨子", "韩非子"], a: 0, tip: "出自《论语》，是孔子对「恕」的解释：自己不愿意承受的事，也不要强加给别人。" },
  { s: "历史国学", q: "唐朝的都城是哪里？", o: ["长安", "洛阳", "开封", "北京"], a: 0, tip: "唐都城为长安（今陕西西安），是当时世界上规模最大、最繁华的都城之一。" },
  { s: "地理常识", q: "世界上最高的山峰是哪一座？", o: ["乔戈里峰", "珠穆朗玛峰", "富士山", "乞力马扎罗山"], a: 1, tip: "珠穆朗玛峰位于喜马拉雅山脉、中国与尼泊尔边界，最新测定雪面高程约 8848.86 米。", kb: ["geo-geomorph"], topic: "world", src: "世界地理 · 山脉" },
  { s: "科学", q: "太阳系中体积最大的行星是？", o: ["地球", "土星", "木星", "火星"], a: 2, tip: "木星是太阳系八大行星里个头最大的，体积约是地球的 1300 多倍，表面还有著名的大红斑。" },
  { s: "地理常识", q: "我国最长的河流是哪一条？", o: ["黄河", "长江", "珠江", "黑龙江"], a: 1, tip: "长江全长约 6300 公里，是我国第一长河、世界第三长河；黄河约 5464 公里，是第二长河。", kb: ["geo-hydrology", "geo-yangtze"], topic: "china", src: "中国地理 · 河流" },
  { s: "科学", q: "晴朗的夜晚在野外迷路，可以靠什么辨认北方？", o: ["北极星", "月亮", "流星", "金星"], a: 0, tip: "北极星几乎正对地轴北端，位置基本不动；先找到北斗七星，沿斗口两星连线延长约 5 倍就能找到它。" },
  // >>> 地理题库 BEGIN（由 build-geo-bank.mjs 生成，请勿手改）
  { s: "地理常识", q: "地理学研究的核心对象是地球的哪一部分？", o: ["地核与地幔", "地球表层（地理环境）", "整个宇宙", "大气层外层空间"], a: 1, tip: "地理学以地球表层为研究对象，既研究自然要素，也研究人文要素，还研究二者的相互关系。地核、地幔属于地质学的研究范围。", src: "地理学知识地图", kb: ["geo-index"], topic: "overview" },
  { s: "地理常识", q: "下列哪一组都属于地理学的分支学科？", o: ["地貌学、人口地理学、地图学", "物理学、有机化学、遗传学", "天文学、数学分析、逻辑学", "解剖学、药理学、病理学"], a: 0, tip: "地貌学属自然地理，人口地理学属人文地理，地图学属地理信息技术，三者都是地理学分支。", src: "地理学知识地图", kb: ["geo-index"], topic: "overview" },
  { s: "地理常识", q: "地理学常说的「空间分异」指的是什么？", o: ["同一事物在不同空间位置上表现出差异", "一年四季的时间变化", "空间中的物体运动速度不同", "地图上不同颜色的使用"], a: 0, tip: "空间分异是地理学最常用的概念：同样的东西在不同地方长得不一样，比如纬度不同导致气候不同。", src: "地理学知识地图", kb: ["geo-index"], topic: "overview" },
  { s: "地理常识", q: "地理学看家的两条研究主线是什么？", o: ["统计与模拟", "综合与区域", "计算与实验", "观察与背诵"], a: 1, tip: "一条叫「综合」——把自然和人文放在一起看；一条叫「区域」——把问题放到具体地方去看。", src: "地理学知识地图", kb: ["geo-index"], topic: "overview" },
  { s: "地理常识", q: "「格局—过程—机制」中，「格局」指的是什么？", o: ["空间上的分布状态", "形成的历史过程", "背后的驱动原因", "最终的治理对策"], a: 0, tip: "格局看清「在哪、什么样」，过程还原「怎么变成这样」，机制解释「为什么」。三者依次递进。", src: "地理学知识地图", kb: ["geo-index"], topic: "overview" },
  { s: "地理常识", q: "自然地理学研究的关键词是下列哪一个？", o: ["空间分异", "成本核算", "语法结构", "化学配平"], a: 0, tip: "自然地理学研究地球表层自然环境的组成、结构和空间分异规律。", src: "自然地理学", kb: ["geo-natural"], topic: "overview" },
  { s: "地理常识", q: "下列哪一项不属于自然地理学的研究要素？", o: ["土壤与植被", "金融市场的资金流动", "地形与大气", "河流与地下水"], a: 1, tip: "自然地理的要素是地貌、气候、水文、土壤、植被、动物，资金流动属于人文地理的经济范畴。", src: "自然地理学", kb: ["geo-natural"], topic: "overview" },
  { s: "地理常识", q: "秦岭—淮河一线被称为中国重要的南北分界，主要体现了自然要素中哪一项的作用？", o: ["植被对水分的吸收", "动物对地形的改变", "地貌对气候的阻挡", "水文对土壤的改造"], a: 2, tip: "秦岭东西横亘，挡住南下的冷空气，使南北两侧水热条件明显不同，是地貌影响气候的典型例子。", src: "自然地理学", kb: ["geo-natural", "geo-china"], topic: "china" },
  { s: "地理常识", q: "湿润区淋溶作用强，土壤往往偏酸且较贫瘠；干旱区蒸发旺盛，土壤容易积盐。这说明自然要素之间是什么关系？", o: ["相互联系、相互制约", "彼此独立、互不影响", "只有人类才能改变", "完全随机、无法解释"], a: 0, tip: "自然地理六大要素互相咬合，动一个就牵动一片，这正是「整体性」的表现。", src: "自然地理学", kb: ["geo-natural"], topic: "overview" },
  { s: "地理常识", q: "自然地理学的六个分支中，研究河流与地下水分布循环的是哪一支？", o: ["水文地理学", "地貌学", "气候学", "土壤地理学"], a: 0, tip: "水文地理学研究地表水与地下水的分布、循环及特征。", src: "自然地理学", kb: ["geo-natural"], topic: "overview" },
  { s: "地理常识", q: "海拔高、顶面相对平坦、边缘陡峻的地形类型是？", o: ["丘陵", "山地", "高原", "平原"], a: 2, tip: "山地和高原都海拔高，区别在于高原顶面相对平坦、起伏小，山地起伏大、坡度陡。", src: "地貌学 · 五种基本地形", kb: ["geo-geomorph"], topic: "overview" },
  { s: "地理常识", q: "喜马拉雅山脉的形成主要来自哪种作用？", o: ["流水长期冲刷", "风力吹蚀搬运", "板块碰撞挤压隆起", "海浪侵蚀海岸"], a: 2, tip: "印度板块向北撞上亚欧板块，挤压使地表隆起，这属于内力作用，至今仍在长高。", src: "地貌学 · 内力作用", kb: ["geo-geomorph"], topic: "world" },
  { s: "地理常识", q: "黄土高原千沟万壑的地表形态，主要是哪种外力作用造成的？", o: ["冰川刨蚀", "海浪侵蚀", "流水侵蚀", "风力堆积"], a: 2, tip: "黄土疏松、垂直节理发育，加上暴雨集中，流水冲刷切出千沟万壑。", src: "地貌学 · 外力作用", kb: ["geo-geomorph", "geo-loess"], topic: "china" },
  { s: "地理常识", q: "黄河三角洲属于哪种地貌类型？", o: ["风力侵蚀地貌", "冰川地貌", "海蚀地貌", "流水堆积地貌"], a: 3, tip: "三角洲是河流携带的泥沙在入海口附近堆积形成的，属于流水堆积地貌。", src: "地貌学 · 外力地貌", kb: ["geo-geomorph", "geo-yellow-river"], topic: "china" },
  { s: "地理常识", q: "关于地表形态的形成，下列说法正确的是？", o: ["内力作用造骨架，外力作用雕细节", "只由外力作用决定", "只由内力作用决定", "与地球内部活动无关"], a: 0, tip: "地表形态 = 内力作用「造」出来的骨架 + 外力作用「雕」出来的细节，两者共同作用。", src: "地貌学", kb: ["geo-geomorph"], topic: "overview" },
  { s: "地理常识", q: "「今天下午有雷阵雨」和「昆明四季如春」，分别描述的是？", o: ["都是气候", "气候和天气", "都是天气", "天气和气候"], a: 3, tip: "天气是某一时刻或短时间的大气状态，气候是一个地方多年的天气平均状况。", src: "气候与气象学", kb: ["geo-climate"], topic: "china" },
  { s: "地理常识", q: "影响气候的四大因素中，决定太阳高度和热量多少的是？", o: ["洋流", "海陆位置", "地形", "纬度位置"], a: 3, tip: "纬度决定太阳高度，赤道终年炎热、两极终年寒冷，这是最基本的规律。", src: "气候与气象学 · 四大因素", kb: ["geo-climate"], topic: "overview" },
  { s: "地理常识", q: "同纬度的西欧温和湿润、中亚干旱，主要差别来自哪个因素？", o: ["纬度位置", "地球自转", "海拔高度", "海陆位置"], a: 3, tip: "西欧临海、受海洋影响大，中亚深居内陆、距海遥远，水汽难以到达。", src: "气候与气象学 · 四大因素", kb: ["geo-climate"], topic: "world" },
  { s: "地理常识", q: "我国东部夏季多雨、冬季干冷，主要因为哪种现象？", o: ["台风", "沙尘暴", "季风", "寒潮"], a: 2, tip: "季风因海陆热力差异形成，夏季吹来自海洋的偏南风带来降水，冬季吹内陆偏北风。", src: "气候与气象学 · 季风", kb: ["geo-climate"], topic: "china" },
  { s: "地理常识", q: "寒流对沿岸气候的影响通常是？", o: ["降温减湿", "只影响风速", "毫无影响", "增温增湿"], a: 0, tip: "暖流增温增湿，寒流降温减湿。南美西海岸的荒漠就与沿岸寒流有关。", src: "气候与气象学 · 四大因素", kb: ["geo-climate"], topic: "overview" },
  { s: "地理常识", q: "台风属于下列哪种天气系统？", o: ["极地高压", "热带气旋", "温带反气旋", "锋面气旋"], a: 1, tip: "台风是在热带洋面生成的热带气旋，中心气压低、四周风狂雨暴。", src: "气候与气象学 · 天气系统", kb: ["geo-climate"], topic: "world" },
  { s: "地理常识", q: "三种水循环中，能让陆地淡水资源不断更新、最重要的一种是？", o: ["陆地内循环", "海陆间循环", "海上内循环", "人工循环"], a: 1, tip: "海陆间循环把海洋水送到陆地又流回海洋，是陆地淡水不断更新的主要机制。", src: "水文地理学 · 水循环", kb: ["geo-hydrology"], topic: "overview" },
  { s: "地理常识", q: "河流集水的整个区域，其边界叫什么？", o: ["流域", "水系", "分水岭", "河漫滩"], a: 2, tip: "集水的整个区域是流域，流域的边界是分水岭；一条干流加所有支流叫水系。", src: "水文地理学 · 河流", kb: ["geo-hydrology"], topic: "overview" },
  { s: "地理常识", q: "塔里木河的水量主要依靠什么补给？", o: ["大气降水", "海水倒灌", "地下水唯一补给", "高山冰雪融水"], a: 3, tip: "塔里木河是我国最长的内流河，靠高山冰雪融水补给，所以夏季水量最大、冬季常断流。", src: "水文地理学 · 内流河", kb: ["geo-hydrology", "geo-tarim-river"], topic: "china" },
  { s: "地理常识", q: "过量开采地下水最不可能造成下列哪种后果？", o: ["地下水位上升", "地面沉降", "海水入侵沿海地区", "地下水位持续下降"], a: 0, tip: "过量开采会使地下水位下降而不是上升，并可能引起地面沉降和海水入侵。", src: "水文地理学 · 地下水", kb: ["geo-hydrology"], topic: "overview" },
  { s: "地理常识", q: "黄河含沙量极高、下游形成「地上河」，泥沙主要来自哪里？", o: ["黄土高原的水土流失", "长江上游的冲刷", "东海的泥沙倒灌", "内蒙古草原的风沙"], a: 0, tip: "黄土高原土质疏松、植被破坏后水土流失严重，大量泥沙进入黄河后在下游淤积。", src: "水文地理学 · 河流", kb: ["geo-hydrology", "geo-loess", "geo-yellow-river"], topic: "china" },
  { s: "地理常识", q: "土壤区别于岩石的关键在于哪一成土因素？", o: ["时间", "生物", "地形", "母质"], a: 1, tip: "生物提供有机质，是土壤形成的核心，没有生物就没有真正的土壤。", src: "土壤地理学 · 成土因素", kb: ["geo-soil"], topic: "overview" },
  { s: "地理常识", q: "成土因素中，决定土壤最初矿物成分和颗粒粗细的是？", o: ["气候", "生物", "时间", "母质"], a: 3, tip: "母质是岩石风化物，为土壤提供最初的矿物骨架。", src: "土壤地理学 · 成土因素", kb: ["geo-soil"], topic: "overview" },
  { s: "地理常识", q: "土壤剖面中最肥沃、颜色最深、有机质最丰富的是哪一层？", o: ["淋溶层", "淀积层", "母质层", "腐殖质层"], a: 3, tip: "腐殖质层位于表层，有机质含量最高，所以颜色深、最肥沃。", src: "土壤地理学 · 剖面", kb: ["geo-soil"], topic: "overview" },
  { s: "地理常识", q: "被称为「耕地中的大熊猫」、有机质含量高的黑土主要分布在我国哪里？", o: ["四川盆地", "东北平原", "长江中下游", "珠江三角洲"], a: 1, tip: "东北平原的黑土有机质含量高、土质疏松，是极为珍贵的耕地资源。", src: "土壤地理学 · 土壤类型", kb: ["geo-soil", "geo-northeast-plain"], topic: "china" },
  { s: "地理常识", q: "长江以南丘陵地区的红壤呈酸性、较黏重，主要原因是什么？", o: ["气候寒冷蒸发弱", "降水量太少", "高温多雨导致淋溶强烈", "母质全是石灰岩"], a: 2, tip: "南方高温多雨，淋溶作用强，碱性物质被大量带走，土壤偏酸且黏重，需要改良。", src: "土壤地理学 · 土壤类型", kb: ["geo-soil"], topic: "china" },
  { s: "地理常识", q: "土壤形成 1 厘米厚的土层往往需要多长时间？", o: ["成百上千年", "几天", "几个月", "三五年"], a: 0, tip: "土壤形成极慢、流失极快，所以水土流失是重大生态问题。", src: "土壤地理学", kb: ["geo-soil"], topic: "overview" },
  { s: "地理常识", q: "从赤道向两极依次出现的植被带变化，体现的是哪种规律？", o: ["经度地带性", "垂直地带性", "纬度地带性", "非地带性"], a: 2, tip: "热量随纬度变化，植被带也随纬度更替：雨林—阔叶林—针叶林—苔原。", src: "生物地理学 · 水平地带性", kb: ["geo-biogeo"], topic: "overview" },
  { s: "地理常识", q: "海拔每升高 100 米，气温大约下降多少？", o: ["1℃", "3℃", "0.6℃", "6℃"], a: 2, tip: "约每 100 米降 0.6℃，所以一座高山从山脚到山顶会出现类似从低纬到高纬的植被更替。", src: "生物地理学 · 垂直地带性", kb: ["geo-biogeo"], topic: "overview" },
  { s: "地理常识", q: "澳大利亚有许多其他大陆没有的有袋类动物，主要原因是什么？", o: ["长期与大陆隔离，生物独立演化", "当地气候特别寒冷", "当地土壤特别肥沃", "面积最大资源最多"], a: 0, tip: "岛屿或孤立大陆长期隔离，生物独立演化，容易形成独特物种。", src: "生物地理学 · 生物多样性", kb: ["geo-biogeo"], topic: "world" },
  { s: "地理常识", q: "被称为「地球之肾」，具有净化水质、调蓄洪水作用的是哪种生态系统？", o: ["湿地", "荒漠", "草原", "农田"], a: 0, tip: "湿地净化水质、蓄洪防旱、维护生物多样性，被称为「地球之肾」。", src: "生物地理学 · 生态系统服务", kb: ["geo-biogeo"], topic: "overview" },
  { s: "地理常识", q: "砍掉山区森林后，最可能出现哪种连锁后果？", o: ["降水完全停止", "土壤更加肥沃", "河流含沙量下降", "水土流失加剧、河流含沙量上升"], a: 3, tip: "森林涵养水源、保持水土，破坏后径流增大、冲刷加剧，下游洪涝风险上升。", src: "生物地理学 · 生态系统服务", kb: ["geo-biogeo"], topic: "overview" },
  { s: "地理常识", q: "综合自然地理学最强调的是哪种视角？", o: ["只研究经济布局", "只研究单一要素", "只研究人类活动", "把各要素作为整体来研究"], a: 3, tip: "它不单独盯某一要素，而是把地貌、气候、水文、土壤、生物放在一起看作有结构的整体。", src: "综合自然地理学", kb: ["geo-synthesis"], topic: "overview" },
  { s: "地理常识", q: "从赤道到两极的雨林—阔叶林—针叶林—苔原带，属于哪种分异规律？", o: ["非地带性", "纬度地带性", "经度地带性", "垂直地带性"], a: 1, tip: "由热量随纬度变化引起，叫纬度地带性，是最大尺度的分异规律。", src: "综合自然地理学 · 地域分异", kb: ["geo-synthesis"], topic: "overview" },
  { s: "地理常识", q: "我国北方从东向西依次出现森林—草原—荒漠，主要因为什么变化？", o: ["水分随距海远近变化", "热量随纬度变化", "海拔高度变化", "洋流方向变化"], a: 0, tip: "这是经度地带性：距离海洋越远，水汽越少，植被由森林过渡到草原再到荒漠。", src: "综合自然地理学 · 地域分异", kb: ["geo-synthesis"], topic: "china" },
  { s: "地理常识", q: "下列哪一项属于非地带性现象？", o: ["赤道的热带雨林", "南美西海岸的荒漠", "北半球的针叶林带", "两极的苔原带"], a: 1, tip: "非地带性由地形、洋流、海陆分布等局部因素造成，是「局部打破规律」的例外。", src: "综合自然地理学 · 地域分异", kb: ["geo-synthesis"], topic: "world" },
  { s: "地理常识", q: "自然区划的三条原则不包括下列哪一项？", o: ["经济效益最大化", "发生统一性", "相对一致性", "区域共轭性"], a: 0, tip: "自然区划看的是自然条件的相似性与共同发育历史，经济效益最大化属于经济区划的目标。", src: "综合自然地理学 · 自然区划", kb: ["geo-synthesis"], topic: "overview" },
  { s: "地理常识", q: "自然地理学与人文地理学研究重点的区别是？", o: ["自然地理研究「地」，人文地理研究「人与地」", "自然地理只研究人口", "两者研究对象完全相同", "人文地理只研究气候"], a: 0, tip: "人文地理研究人类活动与地理环境的关系，以及社会、经济、文化现象的空间分布。", src: "人文地理学", kb: ["geo-human"], topic: "overview" },
  { s: "地理常识", q: "黑河—腾冲线（胡焕庸线）揭示的是我国哪一方面的基本格局？", o: ["人口分布东密西疏", "降水的季节变化", "矿产资源的种类", "方言的地理分布"], a: 0, tip: "线以东约占国土面积 43%，却居住着绝大部分人口，揭示了人口分布「东密西疏」的格局。", src: "人文地理学 · 胡焕庸线", kb: ["geo-human"], topic: "china" },
  { s: "地理常识", q: "人文地理中的「距离衰减」指的是什么？", o: ["距离越远地价越高", "距离与人口成正比", "距离不影响任何联系", "两地越远，相互之间的流动越少"], a: 3, tip: "货物、人口、信息的流动随距离增加而减少，这是空间相互作用的基本规律。", src: "人文地理学 · 空间相互作用", kb: ["geo-human"], topic: "overview" },
  { s: "地理常识", q: "「核心—边缘」关系描述的是？", o: ["河流上中下游的关系", "发达核心区与落后边缘区之间的支配与依赖", "城市中心的建筑高度", "国家边界的划分方式"], a: 1, tip: "核心区占优势、边缘区相对依赖，这是区域发展不平衡的常见格局。", src: "人文地理学 · 空间结构", kb: ["geo-human"], topic: "overview" },
  { s: "地理常识", q: "啤酒厂通常选择靠近市场布局，最主要的原因是？", o: ["原料在市场上出产", "产品体积重量大、易腐，长途运输不划算", "不需要任何劳动力", "与气候条件有关"], a: 1, tip: "体积重量大、易腐的产品运输成本高，因此趋向市场布局；制糖这类原料损耗大的产业则趋向原料地。", src: "经济地理学 · 区位选择", kb: ["geo-economic"], topic: "overview" },
  { s: "地理常识", q: "制糖厂更倾向于靠近甘蔗、甜菜产地，主要因为？", o: ["靠近产地可以免税", "糖的市场在全国中心", "不需要运输", "原料损耗大、产品重量轻"], a: 3, tip: "原料加工后重量大幅减轻的产业趋向原料地，可以省下大量运输成本。", src: "经济地理学 · 区位选择", kb: ["geo-economic"], topic: "overview" },
  { s: "地理常识", q: "芯片设计等高新技术产业最看重哪种区位条件？", o: ["靠近大型港口", "煤铁资源丰富", "人才与信息密集", "土地价格极低"], a: 2, tip: "技术密集型产业的核心投入是人才与信息，因此趋向高校、科研院所和产业集聚区。", src: "经济地理学 · 区位选择", kb: ["geo-economic"], topic: "overview" },
  { s: "地理常识", q: "同类产业聚集在同一地区能共享基础设施、供应商与信息，这种效益叫？", o: ["规模递减", "距离衰减", "集聚效益", "边缘效应"], a: 2, tip: "集聚能降低成本、提高效率，但过度集聚也会带来地价上涨、拥堵和污染。", src: "经济地理学 · 产业集聚", kb: ["geo-economic"], topic: "overview" },
  { s: "地理常识", q: "下列哪种运输方式运量大、成本低，最适合长距离运输大宗货物？", o: ["管道", "航空", "水运", "公路"], a: 2, tip: "水运量大、最便宜但速度慢；航空最快但最贵；管道专门运油气。", src: "经济地理学 · 交通运输", kb: ["geo-economic"], topic: "overview" },
  { s: "地理常识", q: "大城市周边出现蔬菜、花卉、水产等城郊农业，主要追求的是？", o: ["劳动力最便宜", "距离近、周转快", "土地面积最大", "产量最高"], a: 1, tip: "城郊农业靠近消费市场，鲜活产品运输距离短、上市快，价值更高。", src: "经济地理学 · 农业区位", kb: ["geo-economic"], topic: "overview" },
  { s: "地理常识", q: "人口密度是指？", o: ["城市人口除以总人口", "人口数除以面积", "面积除以人口数", "出生率减去死亡率"], a: 1, tip: "人口密度 = 人口数 ÷ 面积，单位是人/平方千米，是最直观的分布指标。", src: "人口地理学", kb: ["geo-population"], topic: "overview" },
  { s: "地理常识", q: "人口自然增长率等于？", o: ["迁入减迁出", "出生率减死亡率", "总人口除以面积", "出生率加死亡率"], a: 1, tip: "自然增长率 = 出生率 − 死亡率；迁入减迁出算的是机械增长。", src: "人口地理学 · 人口增长", kb: ["geo-population"], topic: "overview" },
  { s: "地理常识", q: "按「推拉理论」，乡村人口大量迁往城市，对乡村而言主要属于？", o: ["拉力", "推力", "中间障碍", "既非推力也非拉力"], a: 1, tip: "乡村劳动力过剩、收入低是推力；城市就业机会多、公共服务好是拉力。", src: "人口地理学 · 人口迁移", kb: ["geo-population"], topic: "overview" },
  { s: "地理常识", q: "「人口红利」指的是什么时期？", o: ["老年人口占比最高", "出生率最高", "人口总量最少", "劳动年龄人口占比高、抚养负担轻"], a: 3, tip: "劳动年龄人口多、负担轻的时期有利于经济增长，红利期过后需靠提高生产率接续。", src: "人口地理学 · 人口结构", kb: ["geo-population"], topic: "overview" },
  { s: "地理常识", q: "我国人口分布的基本特征可以概括为？", o: ["东密西疏", "西密东疏", "南北均匀", "完全随机"], a: 0, tip: "以黑河—腾冲线为界，东密西疏，与地形、气候、经济格局高度吻合。", src: "人口地理学", kb: ["geo-population"], topic: "china" },
  { s: "地理常识", q: "城市内部地价最高、高楼密集、昼夜人口差大的功能区通常是？", o: ["工业区", "文教区", "郊区住宅区", "商业区"], a: 3, tip: "商业区付租能力最强，占据市中心与交通干道交汇处，所以地价最高、楼最高。", src: "聚落地理学 · 城市功能区", kb: ["geo-settlement"], topic: "overview" },
  { s: "地理常识", q: "城市功能分区形成的核心机制是什么？", o: ["降水的多少", "人口年龄结构", "语言的分布", "地租（付租能力差异）"], a: 3, tip: "越靠近市中心、交通越便利，地租越高，只有付租能力最强的活动能占据核心。", src: "聚落地理学 · 城市功能区", kb: ["geo-settlement"], topic: "overview" },
  { s: "地理常识", q: "乡村与城市最主要的职能差别是？", o: ["乡村以农业为主，城市以工业和服务业为主", "乡村人口更多", "城市面积更大", "乡村没有道路"], a: 0, tip: "聚落分乡村与城市两种基本形态，主要职能、人口密度、用地类型都不同。", src: "聚落地理学", kb: ["geo-settlement"], topic: "overview" },
  { s: "地理常识", q: "交通拥堵、住房紧张、环境污染、热岛效应这一类问题被统称为？", o: ["乡村病", "人口红利", "城市病", "集聚效益"], a: 2, tip: "这些是城市化过快带来的典型问题，可通过卫星城、公共交通、生态绿地等缓解。", src: "聚落地理学 · 城市化", kb: ["geo-settlement"], topic: "overview" },
  { s: "地理常识", q: "下列哪项措施最有助于缓解中心城区过度拥挤？", o: ["建设卫星城与新城", "把绿地全部改成建设用地", "取消公共交通", "提高市中心建筑密度上限"], a: 0, tip: "建设卫星城与新城可以疏解中心城区功能与人口，是治理城市病的常见思路。", src: "聚落地理学 · 城市化", kb: ["geo-settlement"], topic: "overview" },
  { s: "地理常识", q: "文化区划分最常依据的一组特征是？", o: ["人口、面积、GDP", "语言、宗教、民俗、建筑", "海拔、坡度、坡向", "气温、降水、蒸发"], a: 1, tip: "文化区是文化特征相对一致的地理区域，语言、宗教、饮食、建筑都是划分依据。", src: "文化地理学 · 文化区", kb: ["geo-cultural"], topic: "overview" },
  { s: "地理常识", q: "移民把家乡的语言和饮食带到外地，这属于哪种文化扩散？", o: ["迁移扩散", "扩展扩散", "接触扩散", "等级扩散"], a: 0, tip: "迁移扩散是随人群整体迁移传到新地方；扩展扩散是从源地一圈圈向外传播。", src: "文化地理学 · 文化扩散", kb: ["geo-cultural"], topic: "overview" },
  { s: "地理常识", q: "黄土高原的窑洞利用了黄土的什么特性？", o: ["透水性强", "产量高、易耕种", "直立性好、保温性能强", "硬度接近花岗岩"], a: 2, tip: "民居形式反映人对自然条件的适应：窑洞保暖避风，南方干栏式建筑架空通风防潮。", src: "文化地理学 · 民俗景观", kb: ["geo-cultural", "geo-loess"], topic: "china" },
  { s: "地理常识", q: "「十里不同音」、山区方言差异大，主要与哪种因素有关？", o: ["气温高低", "土壤类型", "洋流方向", "地形阻隔"], a: 3, tip: "山地阻隔人群交往，语言容易各自演变；平原地区交流多，语言较统一。", src: "文化地理学 · 语言地理", kb: ["geo-cultural"], topic: "china" },
  { s: "地理常识", q: "人对某个地方的情感依附，在地理学中通常称为？", o: ["人口密度", "空间容量", "地方感", "地域分异"], a: 2, tip: "「家乡」就是最典型的地方认同，它与社区参与和文化遗产保护密切相关。", src: "文化地理学 · 地方认同", kb: ["geo-cultural"], topic: "overview" },
  { s: "地理常识", q: "社会地理学与文化地理学最核心的区别是？", o: ["两者完全一样", "社会地理看「谁在哪、是否公平」，文化地理看「文化在哪」", "社会地理只研究经济", "文化地理只研究政治"], a: 1, tip: "社会地理关注不同人群的空间分布差异与公平问题，文化地理关注文化现象的空间分布。", src: "社会地理学", kb: ["geo-social"], topic: "overview" },
  { s: "地理常识", q: "居民到学校、医院、公园的方便程度，用时间或距离衡量，称为？", o: ["分异性", "集聚性", "可达性", "扩散性"], a: 2, tip: "可达性是公共服务空间公平的关键指标，优质设施集中在中心城区会让郊区居民处于可达性劣势。", src: "社会地理学 · 空间公平", kb: ["geo-social"], topic: "overview" },
  { s: "地理常识", q: "不同收入、职业的人群在居住空间上相对集中、彼此分隔，这一现象叫？", o: ["文化扩散", "居住分异", "产业集聚", "人口红利"], a: 1, tip: "居住分异过度会削弱社会交往、加剧机会不平等，因此「混合居住」成为政策方向。", src: "社会地理学 · 居住分异", kb: ["geo-social"], topic: "overview" },
  { s: "地理常识", q: "社区无障碍设施（坡道、盲道、电梯）直接关系到哪类人群的空间权利？", o: ["企业管理人员", "科研人员", "青少年运动员", "老年人、残障人士"], a: 3, tip: "无障碍设施的有无直接影响行动不便者的出行自由，是空间公平的具体体现。", src: "社会地理学 · 空间公平", kb: ["geo-social"], topic: "overview" },
  { s: "地理常识", q: "老城更新中采用「保留原住民、微改造」而非全部拆旧建新，主要用意是？", o: ["保护原有社会网络", "增加容积率", "降低造价", "减少绿地"], a: 0, tip: "全部拆旧建新容易破坏原有社区关系与社会网络，微改造能保留社区凝聚力。", src: "社会地理学 · 社区", kb: ["geo-social"], topic: "overview" },
  { s: "地理常识", q: "一般认为国家构成的四个基本要素是？", o: ["人口、城市、道路、GDP", "边界、语言、宗教、军队", "领土、河流、气候、矿产", "领土、人口、政权、主权"], a: 3, tip: "领土与主权是政治地理最关心的部分，国家在其领土内行使主权。", src: "政治地理学", kb: ["geo-political"], topic: "overview" },
  { s: "地理常识", q: "以河流为界时，通常以什么作为国界线？", o: ["主航道中心线或河流中心线", "河岸的某一侧", "两国共同的沙滩", "河流的源头"], a: 0, tip: "自然边界以山脉、河流、湖泊为界，以河为界时通常以主航道中心线或河流中心线为界。", src: "政治地理学 · 边界", kb: ["geo-political"], topic: "overview" },
  { s: "地理常识", q: "马六甲海峡、苏伊士运河这类通道因何具有特殊战略价值？", o: ["盛产珍稀矿物", "人口最密集", "控制全球物流与能源运输的咽喉", "气候最宜人"], a: 2, tip: "这类咽喉要道控制了大量货物与能源的海上运输，因此成为地缘政治的焦点。", src: "政治地理学 · 地缘政治", kb: ["geo-political"], topic: "world" },
  { s: "地理常识", q: "关于我国领土主权，下列表述正确的是？", o: ["中国对南海诸岛及其附近海域没有主权", "台湾不是一个独立的国家，而是中国的一部分", "钓鱼岛及其附属岛屿是中国固有领土", "领海不属于国家领土"], a: 2, tip: "我国对南海诸岛及其附近海域拥有无可争辩的主权；钓鱼岛及其附属岛屿是中国固有领土；台湾是中国的一部分。", src: "政治地理学 · 疆域", kb: ["geo-political"], topic: "china" },
  { s: "地理常识", q: "我国现行行政区划的基本层级由高到低是？", o: ["省—市—县—乡", "乡—县—市—省", "县—省—乡—市", "市—省—县—乡"], a: 0, tip: "基本层级为省（自治区、直辖市）—市（地区、自治州）—县（区、旗）—乡（镇、街道），并设有特别行政区。", src: "政治地理学 · 行政区划", kb: ["geo-political"], topic: "china" },
  { s: "地理常识", q: "桂林山水、黄山云海属于哪类旅游资源？", o: ["自然旅游资源", "民俗旅游资源", "人文旅游资源", "现代工程资源"], a: 0, tip: "自然旅游资源包括山水、气候、生物和特殊地貌；人文旅游资源包括古迹、民俗、宗教与城市景观。", src: "旅游地理学 · 旅游资源", kb: ["geo-tourism"], topic: "china" },
  { s: "地理常识", q: "一个景区旺季被挤爆、淡季很空荡，主要反映客流规律的什么特征？", o: ["人口红利", "距离衰减", "季节性（峰谷差）", "集聚效益"], a: 2, tip: "海滨、山地、冰雪旅游有明显旺季与淡季，节假日集中出行造成峰谷差。", src: "旅游地理学 · 客流规律", kb: ["geo-tourism"], topic: "overview" },
  { s: "地理常识", q: "景区超过环境容量会带来什么后果？", o: ["游客满意度提高", "资源自然恢复更快", "开发成本下降", "景观破坏、体验下降"], a: 3, tip: "超过容量会导致景观破坏与体验下降，因此需要预约限流与错峰引导。", src: "旅游地理学 · 客流规律", kb: ["geo-tourism"], topic: "overview" },
  { s: "地理常识", q: "旅游可能带来的负面影响不包括下列哪一项？", o: ["房价物价上涨挤压本地居民", "旺季拥挤与垃圾增加", "耕地面积自动增加", "民俗表演化、失真"], a: 2, tip: "旅游开发有正负两面效应，过度商业化会让民俗失真，但不会让耕地自动增加。", src: "旅游地理学 · 开发效应", kb: ["geo-tourism"], topic: "overview" },
  { s: "地理常识", q: "「可持续旅游」的核心是在哪三者之间找平衡？", o: ["产量、成本、利润", "保护、开发、受益", "人口、面积、GDP", "降水、气温、蒸发"], a: 1, tip: "可持续旅游强调环境容量控制与社区参与，让当地居民也能从旅游中受益。", src: "旅游地理学", kb: ["geo-tourism"], topic: "overview" },
  { s: "地理常识", q: "旅游规划的第一步通常是？", o: ["资源调查", "监测调整", "线路设计", "配套建设"], a: 0, tip: "先摸清有哪些资源、什么等级、分布如何，再依次做市场分析、容量测算、线路设计与配套建设。", src: "旅游地理学 · 旅游规划", kb: ["geo-tourism"], topic: "overview" },
  { s: "地理常识", q: "区域地理学的两个核心动作是？", o: ["背诵与默写", "开采与加工", "综合考察与区域比较", "统计与建模"], a: 2, tip: "综合考察找出自然与人文要素的因果链，区域比较找出共性与差异、看清独特性。", src: "区域地理学", kb: ["geo-region"], topic: "overview" },
  { s: "地理常识", q: "区域的「层次性」指的是？", o: ["区域之间完全一样", "区域永远不变化", "区域必须按经纬线划分", "区域可大可小、层层嵌套"], a: 3, tip: "区域有层次性、整体性、差异性和开放性四个基本属性。", src: "区域地理学 · 区域属性", kb: ["geo-region"], topic: "overview" },
  { s: "地理常识", q: "按产业联系与经济联系划分出来的区域属于哪类区域？", o: ["经济区域", "自然区域", "行政区域", "文化区域"], a: 0, tip: "长江三角洲、粤港澳大湾区是经济区域；长江流域属自然区域；省、市、县属行政区域。", src: "区域地理学 · 区域类型", kb: ["geo-region"], topic: "overview" },
  { s: "地理常识", q: "我国地势三级阶梯中，海拔最高的一级是？", o: ["青藏高原", "内蒙古高原—黄土高原一带", "东部平原丘陵", "东南丘陵"], a: 0, tip: "第一级为青藏高原，第二级为内蒙古高原—黄土高原—云贵高原及四川盆地，第三级为东部平原丘陵。", src: "区域地理学 · 中国格局", kb: ["geo-region", "geo-china-relief", "geo-qinghai-tibet"], topic: "china" },
  { s: "地理常识", q: "我国四大地理区域不包括下列哪一个？", o: ["青藏地区", "北方地区", "东北地区", "南方地区"], a: 2, tip: "四大地理区域是北方地区、南方地区、西北地区、青藏地区。", src: "区域地理学 · 中国格局", kb: ["geo-region", "geo-china"], topic: "china" },
  { s: "地理常识", q: "长江三角洲的城镇体系主要呈现什么特点？", o: ["只有一座孤立的城市", "没有港口城市", "以上海为中心的多中心体系", "城市数量极少"], a: 2, tip: "上海为中心，南京、杭州、苏州、宁波等构成多中心体系，城镇化率高、城市密集。", src: "区域地理 · 长三角", kb: ["geo-regional"], topic: "china" },
  { s: "地理常识", q: "塔里木盆地的人口和农业主要分布在哪里？", o: ["盆地中心的沙漠", "高海拔的山顶", "盆地边缘的绿洲", "沿海的滩涂"], a: 2, tip: "极端干旱使人口沿绿洲分布，绿洲农业以棉花、瓜果为主，水源来自山地冰雪融水。", src: "区域地理 · 塔里木盆地", kb: ["geo-regional", "geo-tarim-basin"], topic: "china" },
  { s: "地理常识", q: "长江三角洲与塔里木盆地对比，最主要的限制因素分别是？", o: ["土地与生态环境压力；水资源极度短缺", "降水过多；土地不足", "气温过低；人口过多", "矿产匮乏；交通不便"], a: 0, tip: "比较的意义在于看清各自约束条件不同，发展路径就不能相同：长三角走一体化、高质量，塔里木走节水与生态保护。", src: "区域地理 · 区域比较", kb: ["geo-regional", "geo-tarim-basin", "geo-yangtze-plain"], topic: "china" },
  { s: "地理常识", q: "区域分析的常用框架中，第一步「定位」主要确定什么？", o: ["主导产业的产值", "经纬度、海陆位置与周边邻接", "方言的分布", "土壤的酸碱度"], a: 1, tip: "读区域五步法：定位 → 拆要素 → 找联系 → 看格局 → 提问题与对策。", src: "区域地理 · 分析方法", kb: ["geo-regional"], topic: "overview" },
  { s: "地理常识", q: "地理信息技术（3S）主要解决哪一类问题？", o: ["文学作品的鉴赏", "空间数据的获取、存储、分析与可视化", "化学反应的配平", "语言语法的分析"], a: 1, tip: "它运用现代技术获取、存储、分析、管理并可视化空间数据，是地理学的「方法手段」。", src: "地理信息科学与技术", kb: ["geo-gisci"], topic: "overview" },
  { s: "地理常识", q: "矢量数据与栅格数据相比，最主要的优势是？", o: ["边界清晰、精度高、体积小", "只能存影像", "不需要坐标", "不能表示点线面"], a: 0, tip: "矢量用点线面表示地物，适合边界清晰的对象；栅格把地表切成方格，适合连续现象与影像。", src: "地理信息科学与技术 · 数据类型", kb: ["geo-gisci"], topic: "overview" },
  { s: "地理常识", q: "下列哪一项属于栅格数据？", o: ["行政区的边界线", "道路的中心线", "城市的点位表", "卫星影像"], a: 3, tip: "高程、温度、植被指数、卫星影像都是栅格，把地表切成整齐小方格、每格存一个值。", src: "地理信息科学与技术 · 数据类型", kb: ["geo-gisci"], topic: "overview" },
  { s: "地理常识", q: "地理数据与普通表格数据最大的区别是什么？", o: ["多了文字这一维", "没有任何区别", "多了时间这一维", "多了「位置」这一维"], a: 3, tip: "同样的数据加上位置就能变成分布图，就能算出服务半径和空间公平。", src: "地理信息科学与技术 · 空间数据", kb: ["geo-gisci"], topic: "overview" },
  { s: "地理常识", q: "关于公开使用地图，下列说法正确的是？", o: ["必须保持国界完整准确，不得错绘漏绘南海诸岛等", "不必标注任何界线", "只要好看就行", "可以随意简化国界线"], a: 0, tip: "公开使用的地图必须正确表示南海诸岛、中国台湾、钓鱼岛及其附属岛屿等，应使用标准地图底图并按规定送审。", src: "地理信息科学与技术 · 地图合规", kb: ["geo-gisci", "geo-cartography"], topic: "china" },
  { s: "地理常识", q: "比例尺 1:100000 表示图上 1 厘米代表实地多远？", o: ["100 公里", "100 米", "10 公里", "1 公里"], a: 3, tip: "1:100000 意味着图上 1 厘米等于实地 100000 厘米，即 1 公里。", src: "地图学 · 比例尺", kb: ["geo-cartography"], topic: "overview" },
  { s: "地理常识", q: "图幅大小相同时，比例尺越大，表示的范围和内容分别是？", o: ["范围越大、内容越概略", "范围越小、内容越概略", "范围越小、内容越详细", "范围越大、内容越详细"], a: 2, tip: "口诀：比例尺大 → 范围小 → 更详细；分母越大，比例尺反而越小。", src: "地图学 · 比例尺", kb: ["geo-cartography"], topic: "overview" },
  { s: "地理常识", q: "把球面摊平到平面时，必然会产生什么？", o: ["变形", "失真消失", "比例尺自动准确", "面积完全不变"], a: 0, tip: "投影必然带来长度、面积或角度变形，只能按用途取舍，不能全部消除。", src: "地图学 · 地图投影", kb: ["geo-cartography"], topic: "overview" },
  { s: "地理常识", q: "等角投影（如墨卡托投影）的特点是？", o: ["面积绝对准确，形状失真", "所有变形都为零", "只能表示南极", "保角度、形状正确，但面积严重夸大"], a: 3, tip: "等角投影保住角度与形状，但高纬地区面积被大幅夸大；等积投影则保住面积而形状失真。", src: "地图学 · 地图投影", kb: ["geo-cartography"], topic: "world" },
  { s: "地理常识", q: "等高线地形图上，等高线密集表示什么？", o: ["坡缓", "地势平坦", "坡陡", "是一片水域"], a: 2, tip: "等高线密集坡度陡，稀疏坡度缓；凸低为脊、凸高为谷。", src: "地图学 · 等高线", kb: ["geo-cartography"], topic: "overview" },
  { s: "地理常识", q: "等高线向海拔高处凸出的部位是？", o: ["山脊", "山峰", "山谷", "鞍部"], a: 2, tip: "口诀「凸低为脊，凸高为谷」：向高处凸是山谷（集水线，可能发育河流），向低处凸是山脊。", src: "地图学 · 等高线", kb: ["geo-cartography"], topic: "overview" },
  { s: "地理常识", q: "等高线闭合、数值由外向内增大，表示的地形是？", o: ["盆地", "陡崖", "鞍部", "山峰"], a: 3, tip: "由外向内增大是山峰；由外向内减小是盆地；多条等高线重叠是陡崖。", src: "地图学 · 等高线", kb: ["geo-cartography"], topic: "overview" },
  { s: "地理常识", q: "GIS 与普通表格软件最本质的区别在于它能做什么？", o: ["只能做加减乘除", "只能画折线图", "只能存文字", "计算距离、面积、邻接与可达范围"], a: 3, tip: "GIS 的本质是「让地图会计算」，多了「位置」这一维后才会出现距离、叠加、可达性等问题。", src: "地理信息系统（GIS）", kb: ["geo-gis"], topic: "overview" },
  { s: "地理常识", q: "以某学校为圆心、以 800 米为半径画范围，找出范围内的居民点，这种分析叫？", o: ["缓冲区分析", "叠加分析", "空间插值", "网络分析"], a: 0, tip: "围绕要素画一定距离的范围就是缓冲区分析，常用于服务设施覆盖范围评估。", src: "地理信息系统 · 空间分析", kb: ["geo-gis"], topic: "overview" },
  { s: "地理常识", q: "在道路网上求最短救援路径、划定消防服务区，使用的是哪种分析？", o: ["空间插值", "网络分析", "缓冲区分析", "地形分析"], a: 1, tip: "网络分析基于拓扑连通的线网，处理最短路径、服务区、车辆调度等问题。", src: "地理信息系统 · 空间分析", kb: ["geo-gis"], topic: "overview" },
  { s: "地理常识", q: "由分散的气象站点数据推算全市连续的温度分布，属于哪种分析？", o: ["缓冲区分析", "空间插值", "叠加分析", "可视域分析"], a: 1, tip: "空间插值由离散点推算连续面，常用于气温、降水、污染浓度等要素的分布制图。", src: "地理信息系统 · 空间分析", kb: ["geo-gis"], topic: "overview" },
  { s: "地理常识", q: "GIS 中把行政区划层、道路层、水系层分别存放，这种组织形式叫？", o: ["拓扑", "投影", "图层", "栅格"], a: 2, tip: "把同一类地物放一层，多图层叠加就像一叠透明胶片，这是 GIS 组织数据的基本方式。", src: "地理信息系统 · 数据组织", kb: ["geo-gis"], topic: "overview" },
  { s: "地理常识", q: "GIS 记录的「谁与谁相邻、谁包含谁、谁与谁相连」这类关系，称为？", o: ["投影关系", "拓扑关系", "比例关系", "时间关系"], a: 1, tip: "拓扑关系是网络分析与邻接查询的基础，它记录的是空间关系而不是坐标本身。", src: "地理信息系统 · 数据组织", kb: ["geo-gis"], topic: "overview" },
  { s: "地理常识", q: "遥感（RS）的基本原理是？", o: ["探测目标反射或辐射的电磁波", "直接触摸测量", "依靠人工逐点记录", "读取目标的文字标签"], a: 0, tip: "遥感不接触目标，通过探测电磁波获取信息；不同地物反射光谱不同，这就是识别的依据。", src: "遥感（RS）", kb: ["geo-rs"], topic: "overview" },
  { s: "地理常识", q: "传感器搭载在卫星上获取影像，这种遥感平台属于？", o: ["水下遥感", "近地遥感", "航天遥感", "地面遥感"], a: 2, tip: "按平台高度分为航天（卫星）、航空（飞机）、近地（无人机、地面传感）遥感。", src: "遥感（RS）· 分类", kb: ["geo-rs"], topic: "overview" },
  { s: "地理常识", q: "雷达遥感能在夜间、云中雨中工作的原因是？", o: ["它依赖太阳光", "它只能白天使用", "它是主动遥感，自己发射并接收信号", "它不需要任何能量"], a: 2, tip: "主动遥感自己发射电磁波再接收回波，不依赖太阳，所以白天夜晚、云中雨中都能用，汛期监测洪涝很有优势。", src: "遥感（RS）· 分类", kb: ["geo-rs"], topic: "overview" },
  { s: "地理常识", q: "某卫星影像的空间分辨率是 1 米，含义是？", o: ["覆盖范围是 1 米", "每个像素对应地面 1 米 × 1 米", "每天重访 1 次", "能看到 1 米以外的物体"], a: 1, tip: "空间分辨率指一个像素对应的地面尺寸，数值越小越精细，与覆盖范围和重访周期是三个不同概念。", src: "遥感（RS）· 分辨率", kb: ["geo-rs"], topic: "overview" },
  { s: "地理常识", q: "归一化植被指数（NDVI）主要用于反映什么？", o: ["道路宽度", "地表的矿产种类", "人口密度", "植被覆盖度与长势"], a: 3, tip: "健康植被在近红外反射强，NDVI 据此反映植被覆盖与长势，可用于旱情监测与估产。", src: "遥感（RS）· 应用", kb: ["geo-rs"], topic: "overview" },
  { s: "地理常识", q: "遥感分类结果为什么必须做地面验证？", o: ["影像一定全对", "为了增加数据量", "为了美观", "需要实测样点检验精度"], a: 3, tip: "分类存在误差，必须用地面真值样点核查，否则精度无法评估，结论就不可靠。", src: "遥感（RS）· 局限", kb: ["geo-rs"], topic: "overview" },
  { s: "地理常识", q: "用同一地区两期影像对比，找出新增建设用地、森林减少，这种方法叫？", o: ["空间插值", "缓冲区分析", "地形分析", "变化检测"], a: 3, tip: "变化检测利用多时相影像比对，是监测土地利用变化与违法行为的重要手段。", src: "遥感（RS）· 应用", kb: ["geo-rs"], topic: "overview" },
  { s: "地理常识", q: "GNSS、GPS、北斗之间的关系是？", o: ["GNSS 是总称，GPS 与北斗是其中的具体系统", "北斗是 GPS 的一个模块", "三者完全同义", "GPS 包含 GNSS"], a: 0, tip: "GNSS 是所有卫星导航定位系统的统称，GPS、北斗、GLONASS、Galileo 都是其中的一员。", src: "全球导航卫星系统（GNSS）", kb: ["geo-gnss"], topic: "world" },
  { s: "地理常识", q: "卫星定位的基本原理是？", o: ["测距交会，三颗卫星定出空间一点", "靠地磁感应", "靠气压变化", "靠人工报坐标"], a: 0, tip: "一颗卫星定一个球面，两颗定一条圆弧，三颗定出空间一点。", src: "全球导航卫星系统（GNSS）· 原理", kb: ["geo-gnss"], topic: "overview" },
  { s: "地理常识", q: "实际定位中常需要锁定至少 4 颗卫星，主要原因是？", o: ["卫星信号会消失", "必须有备份卫星", "为了计算海拔以外的数据", "需要第 4 颗校正接收机时钟误差"], a: 3, tip: "接收机时钟不准，差一点时间就会造成大的距离误差，所以用第 4 颗卫星「补时间」。", src: "全球导航卫星系统（GNSS）· 原理", kb: ["geo-gnss"], topic: "overview" },
  { s: "地理常识", q: "我国自主建设、独立运行、具备短报文通信能力的卫星导航系统是？", o: ["GPS", "GLONASS", "北斗卫星导航系统", "Galileo"], a: 2, tip: "北斗已建成并向全球提供服务，短报文通信能力使它在无地面信号的地区仍能发出消息。", src: "全球导航卫星系统（GNSS）", kb: ["geo-gnss"], topic: "china" },
  { s: "地理常识", q: "RTK（实时动态差分）技术能达到的典型精度是？", o: ["米级以上但不到亚米级", "百米级", "公里级", "厘米级"], a: 3, tip: "RTK 用于测绘、施工放样与精准农业；手机单点定位通常只有米级到十几米。", src: "全球导航卫星系统（GNSS）· 精度", kb: ["geo-gnss"], topic: "overview" },
  { s: "地理常识", q: "使用 GNSS 数据时必须声明坐标系统，否则可能出现什么问题？", o: ["电量消耗过快", "卫星信号中断", "点位错位几十米到上百米", "无法记录时间"], a: 2, tip: "同一个点在不同坐标系统下经纬度数值不同，我国常用 2000 国家大地坐标系（CGCS2000）等，必须声明。", src: "全球导航卫星系统（GNSS）· 坐标系", kb: ["geo-gnss"], topic: "overview" },
  { s: "地理常识", q: "3S 集成中，「获取数据」这一环由哪项技术承担？", o: ["GNSS", "遥感（RS）", "GIS", "地图学"], a: 1, tip: "RS 获取、GNSS 定位、GIS 分析表达，三者形成「看得到、定得准、算得出」的闭环。", src: "3S 集成", kb: ["geo-3s"], topic: "overview" },
  { s: "地理常识", q: "在城市违法建设监测流程中，实地核查可疑斑块、记录精确位置依靠的是？", o: ["遥感", "GIS", "GNSS", "统计软件"], a: 2, tip: "RS 提供两期影像，GIS 做变化检测与叠加分析，GNSS 负责实地核查时的精确定位。", src: "3S 集成 · 工作流", kb: ["geo-3s"], topic: "china" },
  { s: "地理常识", q: "汛期监测洪涝范围，为什么常选用雷达遥感影像？", o: ["雷达影像更便宜", "雷达分辨率最高", "光学影像无法看出水", "雷达能穿透云雨，雨天也能成像"], a: 3, tip: "汛期多云多雨，光学遥感可用影像少，雷达属主动遥感，穿云能力强。", src: "3S 集成 · 工作流", kb: ["geo-3s"], topic: "china" },
  { s: "地理常识", q: "关于「3S」的说法，下列哪一项是错误的？", o: ["3S 能定性判断升级为定量测算", "3S 是三种技术的组合", "3S 能实现时空一体化分析", "3S 是某款软件的名称"], a: 3, tip: "3S 是 RS、GNSS、GIS 三种技术的组合，不是某款产品；它能把「看起来变了」变成「变了多少亩」。", src: "3S 集成 · 常见误区", kb: ["geo-3s"], topic: "overview" },
  { s: "地理常识", q: "环境地理学、历史地理学、古地理学的时间尺度由近到远排列是？", o: ["古地理→历史→环境", "历史→环境→古地理", "三者完全相同", "环境→历史→古地理"], a: 3, tip: "环境看现在、历史看有人的过去、古地理看没有人的远古。", src: "交叉与新兴分支", kb: ["geo-cross"], topic: "overview" },
  { s: "地理常识", q: "历史地理学与古地理学的主要区别在于？", o: ["前者不研究空间", "前者研究有文字记载以来，后者研究地质历史时期", "前者只研究气候，后者只研究人口", "两者研究时间相同"], a: 1, tip: "历史地理学时间尺度为几千年，古地理学为几十万到几亿年。", src: "交叉与新兴分支", kb: ["geo-cross"], topic: "overview" },
  { s: "地理常识", q: "环境问题成因往往是复合的，雾霾既涉及气象条件也涉及产业与交通结构。这说明地理学为什么必须交叉？", o: ["单一学科说不清复合成因", "交叉只是为了好听", "交叉可以省去调查", "交叉能替代实验"], a: 0, tip: "环境问题的成因是复合的，今天的格局是历史积累的，地球的形状是地质过程塑造的，都需要交叉视角。", src: "交叉与新兴分支", kb: ["geo-cross"], topic: "china" },
  { s: "地理常识", q: "可持续发展的定义是？", o: ["尽可能多地开采资源", "既满足当代人的需要，又不危害后代人满足其需要的能力", "只考虑经济发展", "只考虑环境保护"], a: 1, tip: "可持续发展有经济发展、社会公平、环境保护三个支柱，缺一不可。", src: "环境地理学 · 可持续发展", kb: ["geo-environmental"], topic: "overview" },
  { s: "地理常识", q: "酸雨、沙尘、水污染会跨行政区传播，这说明环境问题具有什么属性？", o: ["完全局部性", "与空间无关", "跨区域传递性", "只影响一地"], a: 2, tip: "因此需要区域联防联控，上游排污、下游受害是典型的外部性问题。", src: "环境地理学 · 空间属性", kb: ["geo-environmental"], topic: "china" },
  { s: "地理常识", q: "我国为把保护目标落到空间图斑上，划定的「三条控制线」不包括下列哪一项？", o: ["城镇开发边界", "生态保护红线", "永久基本农田", "城市天际线"], a: 3, tip: "三条控制线是生态保护红线、永久基本农田、城镇开发边界，把抽象的环保目标变成可以核算执法的边界线。", src: "环境地理学 · 空间管控", kb: ["geo-environmental"], topic: "china" },
  { s: "地理常识", q: "生态脆弱区（干旱区、高寒区、喀斯特区）最突出的特点是？", o: ["承载力低、破坏后极难恢复", "资源无限、恢复极快", "人口一定最多", "不受人类活动影响"], a: 0, tip: "生态脆弱区承载能力低，一旦被破坏恢复周期很长，是保护优先的区域。", src: "环境地理学 · 空间属性", kb: ["geo-environmental"], topic: "overview" },
  { s: "地理常识", q: "下列哪项属于环境治理中的「源头减量」措施？", o: ["把污水排到下游", "把垃圾运到郊外", "调整能源与产业结构、推行清洁生产", "把污染企业迁到农村"], a: 2, tip: "源头减量是从产生环节减少污染，比末端治理更根本；把污染转移出去只是空间转嫁，没有真正解决。", src: "环境地理学 · 应对路径", kb: ["geo-environmental"], topic: "overview" },
  { s: "地理常识", q: "历史地理学研究的对象是？", o: ["历史上发生过的事件经过", "过去的地理面貌及其变迁", "古人的文学作品风格", "古代的制度条文"], a: 1, tip: "历史地理学研究「过去的地理」，研究对象是空间，材料来自历史文献与考古。", src: "历史地理学", kb: ["geo-historical"], topic: "overview" },
  { s: "地理常识", q: "含「埠」「渡」「桥」的地名，通常暗示当地曾经有什么条件？", o: ["铁矿资源丰富", "火山活动频繁", "水运与过河条件", "高原地形"], a: 2, tip: "地名是「历史的地理化石」，可以反推古代的水运、军事与聚落状况。", src: "历史地理学 · 地名学", kb: ["geo-historical"], topic: "china" },
  { s: "地理常识", q: "研究黄河下游历史改道，最主要依赖哪类材料？", o: ["史书决口记录、河工档案与现代地形数据", "卫星实时直播", "天气预报", "城市人口普查"], a: 0, tip: "历史自然地理研究需要文献与现代数据结合，黄河改道是经典课题。", src: "历史地理学 · 案例", kb: ["geo-historical", "geo-yellow-river"], topic: "china" },
  { s: "地理常识", q: "系统整理中国历代疆域与政区、被称为历史地理学奠基性成果的《中国历史地图集》，由谁主编？", o: ["徐霞客", "谭其骧", "张骞", "郦道元"], a: 1, tip: "谭其骧主编《中国历史地图集》；郦道元著《水经注》，徐霞客著游记，张骞出使西域。", src: "历史地理学", kb: ["geo-historical"], topic: "china" },
  { s: "地理常识", q: "阅读古代地理文献时，为什么必须先做「古今地名对照」？", o: ["古文没有标点", "古人不用地名", "古地图比例尺不同", "古人用的地名和水系名称与今天不同"], a: 3, tip: "不核对古今地名，很容易把古代的河流、湖泊、城址与今天张冠李戴。", src: "历史地理学 · 方法", kb: ["geo-historical"], topic: "china" },
  { s: "地理常识", q: "古地理学研究的是哪个时间段的地理面貌？", o: ["地质历史时期", "最近十年", "未来一百年", "有文字记载以来的几千年"], a: 0, tip: "古地理学研究几十万到几亿年前的地理面貌，那时还没有人类。", src: "古地理学", kb: ["geo-paleo"], topic: "overview" },
  { s: "地理常识", q: "喜马拉雅山脉形成于哪两个板块的碰撞？", o: ["印度板块与亚欧板块", "太平洋板块与美洲板块", "非洲板块与南美板块", "南极板块与澳洲板块"], a: 0, tip: "印度板块向北撞上亚欧板块，挤压隆起形成喜马拉雅山，至今仍在长高。", src: "古地理学 · 板块构造", kb: ["geo-paleo"], topic: "world" },
  { s: "地理常识", q: "两亿多年前，今天的大陆曾连成一个巨大陆块，它被称为？", o: ["特提斯海", "冈瓦纳海", "太平洋古陆", "泛大陆（联合古陆）"], a: 3, tip: "泛大陆后来破裂、漂移，逐渐形成今天七大洲四大洋的格局。", src: "古地理学 · 板块构造", kb: ["geo-paleo"], topic: "world" },
  { s: "地理常识", q: "青藏高原上能找到海洋生物化石，这说明什么？", o: ["该地区曾是古海洋", "化石是人工搬运上去的", "化石来自陨石", "高原上曾有大型湖泊养鱼"], a: 0, tip: "青藏高原所在区域曾是古特提斯海，这是沧海桑田的地质证据。", src: "古地理学 · 证据", kb: ["geo-paleo", "geo-qinghai-tibet"], topic: "china" },
  { s: "地理常识", q: "下列哪种方法可以推断岩石形成时所在的纬度与板块位置？", o: ["看岩石颜色", "古地磁分析", "测量岩石温度", "称量岩石重量"], a: 1, tip: "岩石记录了形成时的古磁场方向，可用于推断当时所处的纬度与板块位置。", src: "古地理学 · 方法", kb: ["geo-paleo"], topic: "overview" },
  { s: "地理常识", q: "煤层和石油的分布与古地理关系密切，下列说法正确的是？", o: ["它们与古环境无关", "煤和石油都在沙漠中生成", "它们都由火山喷发形成", "煤层多形成于古代湿热沼泽，石油多赋存于古代沉积盆地"], a: 3, tip: "重建古地理是找矿找油的重要依据，岩相与化石可以反推当时的沉积环境。", src: "古地理学 · 现实意义", kb: ["geo-paleo"], topic: "overview" },
  { s: "地理常识", q: "地理学与历史学交叉形成的分支是？", o: ["历史地理学", "水文学", "古生物学", "气象学"], a: 0, tip: "历史地理学研究有文字记载以来地理面貌的变迁；古生物学、气象学各有自己的传统领域。", src: "交叉与新兴分支", kb: ["geo-cross"], topic: "overview" },
  { s: "地理常识", q: "古地理学主要与哪门学科交叉？", o: ["语言学", "地质学", "经济学", "法学"], a: 1, tip: "古地理学与地质学、古生物学交叉，研究地质历史时期的地理面貌。", src: "交叉与新兴分支", kb: ["geo-cross"], topic: "overview" },
  { s: "地理常识", q: "人文地理中的「区位」主要指研究什么？", o: ["一个地方的海拔高度", "事物为什么选择在这个位置", "一年中的降水总量", "居民的年龄构成"], a: 1, tip: "区位选择受市场、原料、交通、政策等影响，是人文地理最基础的概念之一。", src: "人文地理学 · 空间结构", kb: ["geo-human"], topic: "overview" },
  { s: "地理常识", q: "「3S」中的三个字母分别指哪三项技术？", o: ["RS、GPS、CAD", "GIS、CAD、ERP", "RS、GNSS、GIS", "GNSS、BIM、CAD"], a: 2, tip: "3S = Remote Sensing（遥感）+ Global Navigation Satellite System（全球导航卫星系统）+ Geographic Information System（地理信息系统）。", src: "3S 集成", kb: ["geo-3s"], topic: "overview" },
  { s: "地理常识", q: "读一个区域的五步法中，在「定位」之后紧接的第二步是？", o: ["提问题与对策", "看格局", "拆要素：地形→气候→水文→土壤植被", "监测调整"], a: 2, tip: "五步法顺序：定位 → 拆要素 → 找联系 → 看格局 → 提问题与对策。", src: "区域地理 · 分析方法", kb: ["geo-regional"], topic: "overview" },
  { s: "地理常识", q: "我国省级行政单位共有多少个？", o: ["34 个", "56 个", "23 个", "31 个"], a: 0, tip: "我国共有 34 个省级行政单位：23 个省、5 个自治区、4 个直辖市、2 个特别行政区。", src: "中国地理 · 行政区划", kb: ["geo-region", "geo-china-admin"], topic: "china" },
  { s: "地理常识", q: "我国面积最大的省级行政区是？", o: ["青海省", "内蒙古自治区", "西藏自治区", "新疆维吾尔自治区"], a: 3, tip: "新疆面积约 166 万平方公里，居全国第一；西藏、内蒙古分列第二、第三。", src: "中国地理 · 行政区划", kb: ["geo-region", "geo-china-autonomous-regions"], topic: "china" },
  { s: "地理常识", q: "我国跨经度最广的省级行政区是？", o: ["新疆维吾尔自治区", "内蒙古自治区", "西藏自治区", "黑龙江省"], a: 1, tip: "内蒙古东西狭长，东起大兴安岭、西至阿拉善，跨经度最广。", src: "中国地理 · 行政区划", kb: ["geo-region", "geo-inner-mongolia", "geo-china-autonomous-regions"], topic: "china" },
  { s: "地理常识", q: "我国最大的岛屿是？", o: ["海南岛", "舟山岛", "崇明岛", "台湾岛"], a: 3, tip: "台湾岛面积约 3.6 万平方公里，是我国第一大岛；海南岛第二。", src: "中国地理 · 岛屿", kb: ["geo-region", "geo-china-provinces"], topic: "china" },
  { s: "地理常识", q: "我国地势第一级阶梯的主体是？", o: ["内蒙古高原", "黄土高原", "青藏高原", "东北平原"], a: 2, tip: "青藏高原平均海拔 4000 米以上，构成第一级阶梯；第二级为三大高原与四川盆地等，第三级为东部平原丘陵。", src: "中国地理 · 地势阶梯", kb: ["geo-region", "geo-qinghai-tibet"], topic: "china" },
  { s: "地理常识", q: "我国地势总体特点是？", o: ["东高西低，呈阶梯状", "西高东低，呈三级阶梯状分布", "四周高、中间低", "南高北低，逐级下降"], a: 1, tip: "西高东低、呈阶梯状下降，使大江大河多自西向东流，也利于海洋水汽深入内陆。", src: "中国地理 · 地势阶梯", kb: ["geo-region", "geo-china-relief"], topic: "china" },
  { s: "地理常识", q: "我国面积最大的盆地是？", o: ["准噶尔盆地", "柴达木盆地", "四川盆地", "塔里木盆地"], a: 3, tip: "塔里木盆地位于新疆南部，面积约 53 万平方公里，是我国最大的内陆盆地，中心是塔克拉玛干沙漠。", src: "中国地理 · 四大盆地", kb: ["geo-geomorph", "geo-tarim-basin", "geo-china-basins"], topic: "china" },
  { s: "地理常识", q: "被称为「聚宝盆」、以盐湖和矿产著称的盆地是？", o: ["塔里木盆地", "准噶尔盆地", "柴达木盆地", "四川盆地"], a: 2, tip: "柴达木盆地位于青海，盐湖与钾盐、石油等矿产丰富，被称为「聚宝盆」。", src: "中国地理 · 四大盆地", kb: ["geo-geomorph", "geo-qaidam-basin", "geo-china-basins"], topic: "china" },
  { s: "地理常识", q: "我国四大高原中，被称为「世界屋脊」的是？", o: ["青藏高原", "内蒙古高原", "黄土高原", "云贵高原"], a: 0, tip: "青藏高原平均海拔 4000 米以上，是世界上海拔最高的大高原，故称「世界屋脊」。", src: "中国地理 · 四大高原", kb: ["geo-geomorph", "geo-qinghai-tibet", "geo-china-plateaus"], topic: "china" },
  { s: "地理常识", q: "地表崎岖、多喀斯特地貌（石林、溶洞）的高原是？", o: ["内蒙古高原", "黄土高原", "云贵高原", "青藏高原"], a: 2, tip: "云贵高原石灰岩广布，流水溶蚀形成峰林、溶洞、石林等喀斯特地貌，地表崎岖不平。", src: "中国地理 · 四大高原", kb: ["geo-geomorph", "geo-yunnan-guizhou", "geo-china-plateaus"], topic: "china" },
  { s: "地理常识", q: "我国最大的平原是？", o: ["长江中下游平原", "珠江三角洲", "华北平原", "东北平原"], a: 3, tip: "东北平原面积约 35 万平方公里，是我国最大的平原，黑土肥沃，是重要商品粮基地。", src: "中国地理 · 三大平原", kb: ["geo-geomorph", "geo-northeast-plain", "geo-china-plains"], topic: "china" },
  { s: "地理常识", q: "我国第二长河、被称为「母亲河」的是？", o: ["长江", "黄河", "黑龙江", "珠江"], a: 1, tip: "黄河全长约 5464 公里，是我国第二长河，也是中华文明的重要发源地，被称为「母亲河」。", src: "中国地理 · 河流", kb: ["geo-hydrology", "geo-yellow-river"], topic: "china" },
  { s: "地理常识", q: "黄河「地上河」现象主要出现在哪一段？", o: ["中游", "源头", "上游", "下游"], a: 3, tip: "下游流经平原、流速减慢，泥沙大量淤积抬高河床，人们不断加高堤坝，形成「地上河」。", src: "中国地理 · 河流", kb: ["geo-hydrology", "geo-yellow-river", "geo-north-plain"], topic: "china" },
  { s: "地理常识", q: "我国最大的淡水湖是？", o: ["洞庭湖", "太湖", "青海湖", "鄱阳湖"], a: 3, tip: "鄱阳湖位于江西，是我国最大的淡水湖；青海湖是我国最大的湖泊，但属咸水湖。", src: "中国地理 · 湖泊", kb: ["geo-hydrology", "geo-poyang-lake", "geo-china-lakes"], topic: "china" },
  { s: "地理常识", q: "我国最大的湖泊是？", o: ["青海湖", "纳木错", "鄱阳湖", "洞庭湖"], a: 0, tip: "青海湖位于青海，面积约 4500 平方公里，是我国最大的湖泊，也是最大的咸水湖。", src: "中国地理 · 湖泊", kb: ["geo-hydrology", "geo-qinghai-lake", "geo-china-lakes"], topic: "china" },
  { s: "地理常识", q: "我国面积最大的沙漠是？", o: ["塔克拉玛干沙漠", "古尔班通古特沙漠", "腾格里沙漠", "巴丹吉林沙漠"], a: 0, tip: "塔克拉玛干沙漠位于塔里木盆地中心，是我国最大的沙漠，被称为「死亡之海」。", src: "中国地理 · 沙漠", kb: ["geo-climate", "geo-tarim-basin"], topic: "china" },
  { s: "地理常识", q: "我国冬季气温最低的地区大致在？", o: ["云南昆明", "海南三亚", "广东广州", "黑龙江漠河一带"], a: 3, tip: "漠河纬度高、靠近冬季风源地，是我国冬季最冷的地区之一。", src: "中国地理 · 气温分布", kb: ["geo-climate"], topic: "china" },
  { s: "地理常识", q: "我国降水空间分布的总趋势是？", o: ["从东南沿海向西北内陆递减", "从北向南递减", "从西北向东南递减", "从南向北递增"], a: 0, tip: "受海陆位置和夏季风影响，降水自东南沿海向西北内陆递减，故有「东湿西干」格局。", src: "中国地理 · 降水分布", kb: ["geo-climate", "geo-china-rivers"], topic: "china" },
  { s: "地理常识", q: "我国「雨极」火烧寮和「旱极」托克逊分别位于？", o: ["广东、甘肃", "海南、内蒙古", "福建、青海", "台湾、新疆"], a: 3, tip: "台湾火烧寮年降水量极大，是我国降水最多的地方；新疆托克逊降水极少，是我国最干旱的地方。", src: "中国地理 · 降水分布", kb: ["geo-climate"], topic: "china" },
  { s: "地理常识", q: "我国东部季风区夏季盛行什么风向？", o: ["偏东风", "偏西风", "偏南风", "偏北风"], a: 2, tip: "夏季风从海洋吹向陆地，以东南季风和西南季风为主，带来丰沛降水；冬季则相反。", src: "中国地理 · 季风", kb: ["geo-climate"], topic: "china" },
  { s: "地理常识", q: "我国四大地理区域中，以干旱为主要特征的是？", o: ["南方地区", "青藏地区", "北方地区", "西北地区"], a: 3, tip: "西北地区深居内陆、距海遥远，降水稀少，干旱是其最主要的自然特征。", src: "中国地理 · 四大地理区域", kb: ["geo-region", "geo-china-rivers"], topic: "china" },
  { s: "地理常识", q: "青藏地区最主要的自然特征是？", o: ["干旱", "温和湿润", "湿热", "高寒"], a: 3, tip: "青藏地区海拔高、气温低，「高寒」是其最主要的自然特征，农业以河谷农业和高寒牧业为主。", src: "中国地理 · 四大地理区域", kb: ["geo-region", "geo-china"], topic: "china" },
  { s: "地理常识", q: "东北平原发展农业最突出的优势是？", o: ["黑土肥沃、耕地集中连片", "地形崎岖多样", "热量充足可一年三熟", "降水最多"], a: 0, tip: "东北平原黑土有机质含量高、地势平坦、耕地连片，适合大规模机械化耕作，是重要商品粮基地。", src: "中国地理 · 区域特征", kb: ["geo-regional", "geo-northeast-plain"], topic: "china" },
  { s: "地理常识", q: "长江三角洲地区最严重的气象灾害之一是？", o: ["沙尘暴", "寒潮冻害", "台风", "旱灾"], a: 2, tip: "长三角濒临东海，夏秋季节常受台风影响；沙尘暴主要影响北方，寒潮冻害多在北方与高海拔地区。", src: "中国地理 · 区域特征", kb: ["geo-regional"], topic: "china" },
  { s: "地理常识", q: "我国南水北调工程主要解决什么问题？", o: ["东部土地盐碱化", "南方洪涝", "北方水资源短缺", "西部土地荒漠化"], a: 2, tip: "南水北调把长江流域的水调到缺水的华北、西北地区，缓解北方水资源短缺。", src: "中国地理 · 重大工程", kb: ["geo-economic"], topic: "china" },
  { s: "地理常识", q: "我国西气东输工程输送的起点主要在？", o: ["黑龙江大庆", "山东胜利", "新疆塔里木盆地", "四川盆地"], a: 2, tip: "西气东输一线以塔里木盆地的天然气为气源，向东输往长三角等地。", src: "中国地理 · 重大工程", kb: ["geo-economic", "geo-tarim-basin"], topic: "china" },
  { s: "地理常识", q: "我国最大的综合性工业基地是？", o: ["辽中南", "长江三角洲", "珠江三角洲", "京津唐"], a: 1, tip: "长江三角洲是我国最大的综合性工业基地，工业门类齐全、技术水平高。", src: "中国地理 · 工业基地", kb: ["geo-economic"], topic: "china" },
  { s: "地理常识", q: "我国人口最多的省级行政区是？", o: ["山东省", "河南省", "四川省", "广东省"], a: 3, tip: "广东常住人口长期居全国首位，是我国人口最多的省级行政区。", src: "中国地理 · 人口分布", kb: ["geo-population", "geo-china-provinces"], topic: "china" },
  { s: "地理常识", q: "我国人口地理分界线「黑河—腾冲线」中，黑河位于哪个省？", o: ["吉林省", "云南省", "内蒙古自治区", "黑龙江省"], a: 3, tip: "黑河在黑龙江省，腾冲在云南省，两点连线即胡焕庸线，线东南人口稠密、西北稀疏。", src: "中国地理 · 人口分布", kb: ["geo-population", "geo-china-provinces"], topic: "china" },
  { s: "地理常识", q: "我国四大直辖市是？", o: ["北京、天津、上海、重庆", "北京、天津、上海、深圳", "北京、南京、上海、重庆", "北京、上海、广州、重庆"], a: 0, tip: "四个直辖市为北京、天津、上海、重庆；广州、深圳是广东省的城市，不是直辖市。", src: "中国地理 · 行政区划", kb: ["geo-settlement", "geo-china-municipalities"], topic: "china" },
  { s: "地理常识", q: "我国的两个特别行政区是？", o: ["香港、澳门", "香港、深圳", "澳门、台湾", "香港、台湾"], a: 0, tip: "香港特别行政区和澳门特别行政区，实行「一国两制」。台湾是中国的一部分。", src: "中国地理 · 行政区划", kb: ["geo-political", "geo-china-sar"], topic: "china" },
  { s: "地理常识", q: "我国土地荒漠化最严重的地区之一是？", o: ["东南沿海", "四川盆地", "长江中下游平原", "西北干旱半干旱区"], a: 3, tip: "西北地区降水少、植被稀疏，加上过度放牧与开垦，土地荒漠化问题突出。", src: "中国地理 · 生态问题", kb: ["geo-environmental"], topic: "china" },
  { s: "地理常识", q: "黄土高原水土流失最有效的治理措施是？", o: ["植树种草、修筑梯田、打坝淤地", "增加放牧数量", "大量开垦坡地", "把沟壑全部填平"], a: 0, tip: "生物措施（植树种草）与工程措施（梯田、淤地坝）结合，才能有效减少水土流失。", src: "中国地理 · 生态治理", kb: ["geo-environmental", "geo-loess"], topic: "china" },
  { s: "地理常识", q: "我国古代规模最大、用于抵御北方游牧民族的防御工程是？", o: ["都江堰", "故宫", "京杭大运河", "长城"], a: 3, tip: "长城是我国古代规模最大的防御工程，秦始皇曾连接增修旧长城，今天所见多为明代砖石长城。", src: "中国地理 · 人文景观", kb: ["geo-tourism"], topic: "china" },
  { s: "地理常识", q: "我国纬度最高的盆地是哪一个？", o: ["四川盆地", "塔里木盆地", "准噶尔盆地", "柴达木盆地"], a: 2, tip: "准噶尔盆地位于新疆北部，是我国纬度最高的盆地，也是第二大盆地；塔里木盆地在天山以南，面积最大但纬度较低。", src: "中国地理 · 盆地", kb: ["geo-junggar-basin"], topic: "china" },
  { s: "地理常识", q: "我国唯一注入北冰洋的河流额尔齐斯河，主要流经哪个盆地？", o: ["四川盆地", "塔里木盆地", "准噶尔盆地", "柴达木盆地"], a: 2, tip: "额尔齐斯河发源于阿尔泰山，流经准噶尔盆地北部，是我国唯一注入北冰洋的河流。", src: "中国地理 · 盆地", kb: ["geo-junggar-basin"], topic: "china" },
  { s: "地理常识", q: "被称为「紫色盆地」、有「天府之国」美誉的是？", o: ["四川盆地", "准噶尔盆地", "柴达木盆地", "塔里木盆地"], a: 0, tip: "四川盆地的紫红色砂页岩风化后形成肥沃的紫色土，西部成都平原农业发达，自古称天府之国。", src: "中国地理 · 盆地", kb: ["geo-sichuan-basin"], topic: "china" },
  { s: "地理常识", q: "四川盆地年日照时数在全国偏少，主要与什么有关？", o: ["盆地地形使水汽不易散失，多云雾", "海拔过低", "距海太远", "纬度太高"], a: 0, tip: "四川盆地四周山地环绕，水汽进入后不易扩散，空气湿度大、云雾多，年日照时数在全国属于最少之列。", src: "中国地理 · 盆地", kb: ["geo-sichuan-basin"], topic: "china" },
  { s: "地理常识", q: "我国南方最大的水系、水量仅次于长江的是？", o: ["珠江", "松花江", "淮河", "黄河"], a: 0, tip: "珠江由西江、北江、东江组成，流域位于华南湿润区，降水丰富、雨季长，水量在我国各大河中仅次于长江。", src: "中国地理 · 河流", kb: ["geo-pearl-river"], topic: "china" },
  { s: "地理常识", q: "香港和澳门位于哪条河流的入海口附近？", o: ["长江", "淮河", "珠江", "黄河"], a: 2, tip: "香港在珠江口东侧，澳门在珠江口西侧，两地与珠三角共同构成粤港澳大湾区。", src: "中国地理 · 河流", kb: ["geo-pearl-river"], topic: "china" },
  { s: "地理常识", q: "地球表面海洋与陆地的面积比例大约是？", o: ["各占一半", "三分海洋、七分陆地", "七分海洋、三分陆地", "九分海洋、一分陆地"], a: 2, tip: "海洋约占地球表面积的 71%，陆地约占 29%，所以常说「七分海洋、三分陆地」。", src: "世界地理 · 海陆分布", kb: ["geo-index"], topic: "world" },
  { s: "地理常识", q: "世界上面积最大的大洲是？", o: ["北美洲", "非洲", "南极洲", "亚洲"], a: 3, tip: "亚洲面积约 4400 万平方公里，是七大洲中面积最大的。", src: "世界地理 · 大洲", kb: ["geo-index"], topic: "world" },
  { s: "地理常识", q: "世界上面积最小的大洲是？", o: ["大洋洲", "南美洲", "欧洲", "南极洲"], a: 0, tip: "大洋洲面积约 900 万平方公里，是七大洲中面积最小的。", src: "世界地理 · 大洲", kb: ["geo-index"], topic: "world" },
  { s: "地理常识", q: "世界上面积最小的大洋是？", o: ["印度洋", "大西洋", "北冰洋", "南冰洋"], a: 2, tip: "北冰洋面积约 1300 万平方公里，是四大洋中面积最小、也是最冷的。", src: "世界地理 · 大洋", kb: ["geo-index"], topic: "world" },
  { s: "地理常识", q: "世界最深的海沟是？", o: ["汤加海沟", "波多黎各海沟", "日本海沟", "马里亚纳海沟"], a: 3, tip: "马里亚纳海沟最深处约 11000 米，是地球海洋的最深点。", src: "世界地理 · 海洋", kb: ["geo-hydrology"], topic: "world" },
  { s: "地理常识", q: "亚洲与欧洲的分界线主要是？", o: ["苏伊士运河", "乌拉尔山脉—乌拉尔河—大高加索山脉—土耳其海峡", "巴拿马运河", "白令海峡"], a: 1, tip: "亚欧分界为乌拉尔山脉、乌拉尔河、里海、大高加索山脉、黑海和土耳其海峡一线。", src: "世界地理 · 大洲界线", kb: ["geo-index"], topic: "world" },
  { s: "地理常识", q: "亚洲与非洲的分界线是？", o: ["巴拿马运河", "乌拉尔山脉", "白令海峡", "苏伊士运河"], a: 3, tip: "苏伊士运河沟通地中海与红海，是亚非两洲的分界线。", src: "世界地理 · 大洲界线", kb: ["geo-index"], topic: "world" },
  { s: "地理常识", q: "北美洲与南美洲的分界线是？", o: ["白令海峡", "苏伊士运河", "德雷克海峡", "巴拿马运河"], a: 3, tip: "巴拿马运河沟通大西洋与太平洋，是南北美洲的分界线。", src: "世界地理 · 大洲界线", kb: ["geo-index"], topic: "world" },
  { s: "地理常识", q: "亚洲与北美洲之间的海峡是？", o: ["白令海峡", "英吉利海峡", "马六甲海峡", "直布罗陀海峡"], a: 0, tip: "白令海峡位于亚洲东北端与北美洲西北端之间，兼分亚洲与北美洲，也跨日界线。", src: "世界地理 · 海峡", kb: ["geo-index"], topic: "world" },
  { s: "地理常识", q: "被称为「海上生命线」、连接太平洋与印度洋的海峡是？", o: ["马六甲海峡", "直布罗陀海峡", "英吉利海峡", "麦哲伦海峡"], a: 0, tip: "马六甲海峡位于马来半岛与苏门答腊岛之间，是东亚通往印度洋、中东的最短航线。", src: "世界地理 · 海峡", kb: ["geo-political"], topic: "world" },
  { s: "地理常识", q: "沟通地中海与大西洋的海峡是？", o: ["直布罗陀海峡", "土耳其海峡", "马六甲海峡", "白令海峡"], a: 0, tip: "直布罗陀海峡位于西班牙与摩洛哥之间，是地中海通往大西洋的唯一出口。", src: "世界地理 · 海峡", kb: ["geo-political"], topic: "world" },
  { s: "地理常识", q: "世界上流域面积最大、流量最大的河流是？", o: ["密西西比河", "亚马孙河", "长江", "尼罗河"], a: 1, tip: "亚马孙河位于南美洲，流域面积与径流量都居世界第一。", src: "世界地理 · 河流", kb: ["geo-hydrology"], topic: "world" },
  { s: "地理常识", q: "世界上最长的河流通常认为是？", o: ["长江", "尼罗河", "亚马孙河", "密西西比河"], a: 1, tip: "尼罗河全长约 6650 公里，是世界上最长的河流之一；亚马孙河水量最大。二者长度接近，长期有争议。", src: "世界地理 · 河流", kb: ["geo-hydrology"], topic: "world" },
  { s: "地理常识", q: "世界上最大的淡水湖是？", o: ["苏必利尔湖", "维多利亚湖", "里海", "贝加尔湖"], a: 0, tip: "苏必利尔湖是北美五大湖中最大的一个，也是世界最大的淡水湖；贝加尔湖是最深的。", src: "世界地理 · 湖泊", kb: ["geo-hydrology"], topic: "world" },
  { s: "地理常识", q: "世界上最深的湖泊是？", o: ["苏必利尔湖", "贝加尔湖", "坦噶尼喀湖", "里海"], a: 1, tip: "贝加尔湖最深处约 1600 多米，是世界上最深的湖泊，也是蓄水量最大的淡水湖。", src: "世界地理 · 湖泊", kb: ["geo-hydrology"], topic: "world" },
  { s: "地理常识", q: "世界上面积最大的湖泊是？", o: ["苏必利尔湖", "里海", "贝加尔湖", "维多利亚湖"], a: 1, tip: "里海面积约 37 万平方公里，是世界上面积最大的湖泊，因水域辽阔且水咸，常被视为海。", src: "世界地理 · 湖泊", kb: ["geo-hydrology"], topic: "world" },
  { s: "地理常识", q: "世界上最低的陆地（陆上最低点）是？", o: ["吐鲁番盆地", "里海沿岸", "贝加尔湖", "死海"], a: 3, tip: "死海岸面低于海平面约 430 米，是世界陆地上最低的地方，盐度极高。", src: "世界地理 · 地形之最", kb: ["geo-hydrology"], topic: "world" },
  { s: "地理常识", q: "世界上最大的沙漠是？", o: ["阿塔卡马沙漠", "戈比沙漠", "塔克拉玛干沙漠", "撒哈拉沙漠"], a: 3, tip: "撒哈拉沙漠位于非洲北部，面积约 900 万平方公里，是世界最大的热带沙漠。", src: "世界地理 · 沙漠", kb: ["geo-geomorph"], topic: "world" },
  { s: "地理常识", q: "世界上最干旱的沙漠之一是？", o: ["撒哈拉沙漠", "戈比沙漠", "卡拉哈里沙漠", "阿塔卡马沙漠"], a: 3, tip: "南美洲的阿塔卡马沙漠被称为「世界干极」，有些地区多年无有效降水。", src: "世界地理 · 沙漠", kb: ["geo-climate"], topic: "world" },
  { s: "地理常识", q: "世界上最冷的地方（有人居住地区）大致在？", o: ["冰岛", "北极点", "南极半岛", "俄罗斯西伯利亚的奥伊米亚康"], a: 3, tip: "奥伊米亚康位于西伯利亚，是北半球有人长期居住的最冷地区之一。", src: "世界地理 · 气温之最", kb: ["geo-climate"], topic: "world" },
  { s: "地理常识", q: "世界「雨极」乞拉朋齐位于哪个国家？", o: ["尼泊尔", "孟加拉国", "印度", "巴西"], a: 2, tip: "乞拉朋齐位于印度东北部，地处喜马拉雅山南麓迎风坡，年降水量极大。", src: "世界地理 · 降水之最", kb: ["geo-climate"], topic: "world" },
  { s: "地理常识", q: "地中海气候的典型特征是？", o: ["夏季炎热干燥、冬季温和多雨", "全年温和湿润", "冬冷夏热、全年少雨", "全年高温多雨"], a: 0, tip: "地中海气候受副热带高压与西风带交替控制，夏干冬雨，主要分布在地中海沿岸等地。", src: "世界地理 · 气候类型", kb: ["geo-climate"], topic: "world" },
  { s: "地理常识", q: "温带海洋性气候的典型特征是？", o: ["冬季严寒漫长", "全年高温多雨", "全年温和湿润、降水均匀", "夏季炎热干燥"], a: 2, tip: "西欧是典型分布区，受西风和北大西洋暖流影响，全年温和、降水季节分配均匀。", src: "世界地理 · 气候类型", kb: ["geo-climate"], topic: "world" },
  { s: "地理常识", q: "热带雨林气候主要分布在？", o: ["赤道附近", "中纬度大陆内部", "极圈以内", "南北回归线附近"], a: 0, tip: "赤道附近终年受赤道低气压带控制，高温多雨，形成热带雨林气候，如亚马孙平原。", src: "世界地理 · 气候类型", kb: ["geo-climate"], topic: "world" },
  { s: "地理常识", q: "温带大陆性气候的主要特征是？", o: ["全年高温多雨", "全年温和湿润", "冬冷夏热、降水较少且集中夏季", "夏干冬雨"], a: 2, tip: "深居内陆、距海远，年温差大、降水少，如中亚与我国西北内陆。", src: "世界地理 · 气候类型", kb: ["geo-climate"], topic: "world" },
  { s: "地理常识", q: "苔原气候主要分布在？", o: ["赤道地区", "亚马孙平原", "北冰洋沿岸", "地中海沿岸"], a: 2, tip: "苔原气候分布在北冰洋沿岸，终年寒冷、生长季极短，以苔藓地衣为主。", src: "世界地理 · 气候类型", kb: ["geo-climate"], topic: "world" },
  { s: "地理常识", q: "影响西欧冬季温和多雨的重要因素是？", o: ["北大西洋暖流增温增湿", "本格拉寒流", "秘鲁寒流", "加利福尼亚寒流"], a: 0, tip: "北大西洋暖流把低纬的暖水带到西欧沿岸，使西欧冬季比同纬度其他地区温暖得多。", src: "世界地理 · 洋流", kb: ["geo-climate"], topic: "world" },
  { s: "地理常识", q: "南美洲西海岸出现热带荒漠，与哪支洋流有关？", o: ["巴西暖流", "黑潮", "秘鲁寒流", "墨西哥湾暖流"], a: 2, tip: "秘鲁寒流降温减湿，加上离岸风和地形背风，使沿岸形成狭长的荒漠景观。", src: "世界地理 · 洋流", kb: ["geo-hydrology"], topic: "world" },
  { s: "地理常识", q: "世界上盐度最高的海是？", o: ["地中海", "波罗的海", "红海", "死海"], a: 3, tip: "死海地处干旱区、蒸发旺盛且无出水口，盐度极高，人可漂浮其上。", src: "世界地理 · 海洋", kb: ["geo-hydrology"], topic: "world" },
  { s: "地理常识", q: "世界上最大的热带雨林分布在？", o: ["亚马孙平原", "刚果盆地", "印度尼西亚", "马来群岛"], a: 0, tip: "亚马孙平原的热带雨林面积最大，被称为「地球之肺」。", src: "世界地理 · 自然区域", kb: ["geo-economic"], topic: "world" },
  { s: "地理常识", q: "被称为「世界石油宝库」、石油储量最丰富的地区是？", o: ["波斯湾沿岸", "北海", "西伯利亚", "墨西哥湾"], a: 0, tip: "波斯湾沿岸石油储量与产量居世界前列，主要产油国有沙特阿拉伯、伊朗、伊拉克等。", src: "世界地理 · 资源分布", kb: ["geo-economic"], topic: "world" },
  { s: "地理常识", q: "世界上人口最多的大洲是？", o: ["南美洲", "非洲", "欧洲", "亚洲"], a: 3, tip: "亚洲人口约占世界总人口的六成左右，是人口最多的大洲。", src: "世界地理 · 人口分布", kb: ["geo-economic"], topic: "world" },
  { s: "地理常识", q: "世界人口最多的两个国家都位于哪个大洲？", o: ["欧洲", "非洲", "亚洲", "北美洲"], a: 2, tip: "中国和印度是世界上最主要的人口大国，两国都位于亚洲；亚洲人口约占世界总人口的六成左右。", src: "世界地理 · 人口", kb: ["geo-population"], topic: "world" },
  { s: "地理常识", q: "世界上人口自然增长率最高的大洲是？", o: ["欧洲", "非洲", "北美洲", "大洋洲"], a: 1, tip: "非洲多数国家处于人口转变的较早阶段，出生率高，自然增长率最高。", src: "世界地理 · 人口", kb: ["geo-population"], topic: "world" },
  { s: "地理常识", q: "世界上面积最大的国家是？", o: ["俄罗斯", "美国", "加拿大", "中国"], a: 0, tip: "俄罗斯面积约 1700 万平方公里，地跨亚欧两大洲，是世界上面积最大的国家。", src: "世界地理 · 国家", kb: ["geo-political"], topic: "world" },
  { s: "地理常识", q: "世界上面积最小、也是人口最少的国家是？", o: ["圣马力诺", "梵蒂冈", "摩纳哥", "列支敦士登"], a: 1, tip: "梵蒂冈面积约 0.44 平方公里，是世界上面积最小、人口最少的国家。", src: "世界地理 · 国家", kb: ["geo-political"], topic: "world" },
  { s: "地理常识", q: "地跨亚欧两大洲、扼守土耳其海峡的国家是？", o: ["希腊", "俄罗斯", "土耳其", "埃及"], a: 2, tip: "土耳其地跨亚欧，土耳其海峡是黑海通往地中海的唯一通道，战略位置重要。", src: "世界地理 · 国家", kb: ["geo-political"], topic: "world" },
  { s: "地理常识", q: "地跨亚非两洲、苏伊士运河所在的国家是？", o: ["苏丹", "埃及", "土耳其", "利比亚"], a: 1, tip: "埃及领土主体在非洲，西奈半岛在亚洲，苏伊士运河是亚非分界。", src: "世界地理 · 国家", kb: ["geo-political"], topic: "world" },
  { s: "地理常识", q: "联合国安理会五个常任理事国是？", o: ["中国、俄罗斯、印度、美国、法国", "中国、法国、俄罗斯、英国、美国", "中国、印度、日本、德国、巴西", "美国、日本、德国、法国、英国"], a: 1, tip: "安理会五个常任理事国为中国、法国、俄罗斯、英国、美国，均拥有否决权。", src: "世界地理 · 国际组织", kb: ["geo-political"], topic: "world" },
  { s: "地理常识", q: "世界贸易组织（WTO）的主要职能是？", o: ["管理国际货币体系", "负责世界卫生事务", "促进国际贸易自由化、解决贸易争端", "组织国际军事合作"], a: 2, tip: "WTO 推动贸易自由化并处理成员间贸易争端；卫生事务属世界卫生组织，货币体系属国际货币基金组织。", src: "世界地理 · 国际组织", kb: ["geo-political"], topic: "world" },
  { s: "地理常识", q: "世界上人口最多的城市群之一、日本的首都是？", o: ["东京", "横滨", "大阪", "京都"], a: 0, tip: "东京是日本首都，所在的东京都市圈是世界上人口规模最大的都市圈之一。", src: "世界地理 · 城市", kb: ["geo-settlement"], topic: "world" },
  { s: "地理常识", q: "美国人口最多、也是世界重要金融中心的城市是？", o: ["纽约", "洛杉矶", "华盛顿", "芝加哥"], a: 0, tip: "纽约是美国人口最多的城市，也是全球重要金融中心；华盛顿是首都，但不是最大城市。", src: "世界地理 · 城市", kb: ["geo-settlement"], topic: "world" },
  { s: "地理常识", q: "澳大利亚人口和城市主要集中于？", o: ["中部内陆", "东南沿海", "北部热带雨林", "西部沙漠"], a: 1, tip: "澳大利亚中部干旱、内陆人口稀少，人口与城市集中在气候温和湿润的东南沿海。", src: "世界地理 · 城市", kb: ["geo-settlement"], topic: "world" },
  { s: "地理常识", q: "俄罗斯的人口高度集中在哪一地区？", o: ["欧洲部分", "西伯利亚", "远东地区", "北极沿岸"], a: 0, tip: "俄罗斯人口约七成集中在气候较温和的欧洲部分，西伯利亚与远东人口稀疏。", src: "世界地理 · 人口分布", kb: ["geo-settlement"], topic: "world" },
  { s: "地理常识", q: "基督教、伊斯兰教、佛教中，发源于西亚的是？", o: ["佛教", "印度教", "伊斯兰教和基督教", "道教"], a: 2, tip: "基督教发源于西亚的巴勒斯坦地区，伊斯兰教发源于阿拉伯半岛；佛教发源于古印度。", src: "世界地理 · 宗教", kb: ["geo-cultural"], topic: "world" },
  { s: "地理常识", q: "世界上使用人数最多的语言是？", o: ["汉语", "英语", "印地语", "西班牙语"], a: 0, tip: "汉语以母语使用人数计居世界第一；若计第二语言使用者，英语的全球使用范围最广。", src: "世界地理 · 语言", kb: ["geo-cultural"], topic: "world" },
  { s: "地理常识", q: "英语使用最广泛、世界上使用国家最多的语言，其发源地在？", o: ["英国", "澳大利亚", "加拿大", "美国"], a: 0, tip: "英语起源于英国（不列颠群岛），随殖民与全球化扩散到世界各地。", src: "世界地理 · 语言", kb: ["geo-cultural"], topic: "world" },
  { s: "地理常识", q: "「拉丁美洲」主要指？", o: ["南美洲北部", "美国以南的美洲地区", "中美洲群岛", "整个美洲"], a: 1, tip: "拉丁美洲指美国以南的美洲地区，因主要通行西班牙语、葡萄牙语（属拉丁语族）而得名。", src: "世界地理 · 区域划分", kb: ["geo-region"], topic: "world" },
  { s: "地理常识", q: "「中东」地区通常指？", o: ["西亚与北非部分地区", "欧洲南部", "东亚", "南亚"], a: 0, tip: "中东一般指西亚和北非的部分地区，是连接亚、非、欧三大洲的枢纽，石油资源丰富。", src: "世界地理 · 区域划分", kb: ["geo-region"], topic: "world" },
  { s: "地理常识", q: "「东南亚」由哪两部分组成？", o: ["印度半岛与斯里兰卡", "朝鲜半岛与日本群岛", "中南半岛与马来群岛", "阿拉伯半岛与小亚细亚"], a: 2, tip: "东南亚包括中南半岛和马来群岛两部分，马六甲海峡位于其间，位置十分重要。", src: "世界地理 · 区域划分", kb: ["geo-region"], topic: "world" },
  { s: "地理常识", q: "日本多火山地震的主要原因是？", o: ["降水多", "位于板块交界处", "位于板块内部", "纬度低"], a: 1, tip: "日本地处亚欧板块与太平洋板块交界，地壳活跃，多火山、地震与温泉。", src: "世界地理 · 国家", kb: ["geo-regional"], topic: "world" },
  { s: "地理常识", q: "日本工业主要集中分布在？", o: ["四国山区", "北海道内陆", "太平洋沿岸", "日本海沿岸"], a: 2, tip: "日本工业带集中在太平洋沿岸，便于进口原料、出口产品，形成「临海型」工业布局。", src: "世界地理 · 国家", kb: ["geo-regional"], topic: "world" },
  { s: "地理常识", q: "巴西最突出的自然资源是？", o: ["热带雨林与铁矿", "煤炭与石油", "金刚石", "寒带森林"], a: 0, tip: "巴西拥有面积广大的亚马孙雨林，铁矿资源也十分丰富。", src: "世界地理 · 国家", kb: ["geo-regional"], topic: "world" },
  { s: "地理常识", q: "撒哈拉以南非洲面临的主要生态问题是？", o: ["荒漠化与粮食短缺", "海水倒灌", "森林快速扩张", "冰川消退"], a: 0, tip: "过度放牧、开垦与降水变率大导致荒漠化加剧，进而威胁粮食安全。", src: "世界地理 · 区域问题", kb: ["geo-regional"], topic: "world" },
  { s: "地理常识", q: "全球气候变暖导致的最直接后果之一是？", o: ["太阳辐射减弱", "地轴倾斜改变", "地球自转变快", "海平面上升"], a: 3, tip: "冰川融化与海水热膨胀使海平面上升，威胁沿海低地与岛屿国家。", src: "世界地理 · 全球问题", kb: ["geo-environmental"], topic: "world" },
  { s: "地理常识", q: "「臭氧层空洞」主要出现在哪一地区上空？", o: ["北极上空", "南极上空", "赤道上空", "中纬度上空"], a: 1, tip: "南极上空因极低温、极地涡旋与人类排放的氟氯烃共同作用，臭氧损耗最严重。", src: "世界地理 · 全球问题", kb: ["geo-environmental"], topic: "world" },
  { s: "地理常识", q: "亚马孙雨林被大量砍伐后，对全球环境的主要影响是？", o: ["固碳能力下降、生物多样性减少", "海平面立即下降", "火山活动加剧", "全球降水普遍增加"], a: 0, tip: "雨林是重要的碳汇与生物多样性宝库，破坏会加剧温室效应与物种灭绝。", src: "世界地理 · 全球问题", kb: ["geo-environmental"], topic: "world" },
  { s: "地理常识", q: "南美洲东岸与非洲西岸海岸线可以大致拼合，支持了哪一学说？", o: ["地心说", "潮汐学说", "大陆漂移与板块构造", "日心说"], a: 2, tip: "魏格纳提出大陆漂移说，后来发展为板块构造理论，两洲海岸线拼合是重要证据之一。", src: "世界地理 · 板块构造", kb: ["geo-paleo"], topic: "world" },
  { s: "地理常识", q: "墨卡托投影（等角投影）用于世界地图时，最大缺陷是？", o: ["高纬地区面积被严重夸大", "无法表示海洋", "方向全部错误", "低纬地区面积被夸大"], a: 0, tip: "墨卡托投影保角度、便于航海，但格陵兰、南极等高分纬地区面积被大幅放大，容易造成误读。", src: "世界地理 · 地图投影", kb: ["geo-cartography"], topic: "world" },
  { s: "地理常识", q: "跨时区飞行时「倒时差」的根源是？", o: ["地球自转导致不同经度地方时不同", "地球公转", "月相变化", "洋流运动"], a: 0, tip: "地球自转使不同经度的地方时不同，跨越时区后人体生物钟需要重新适应。", src: "世界地理 · 时间与时区", kb: ["geo-gnss"], topic: "world" },
  { s: "地理常识", q: "全球共划分为多少个时区？", o: ["12 个", "48 个", "24 个", "36 个"], a: 2, tip: "全球按经度每 15° 划分为一个时区，共 24 个，相邻时区相差 1 小时。", src: "世界地理 · 时间与时区", kb: ["geo-gnss"], topic: "world" },
  { s: "地理常识", q: "「国际日期变更线」大致沿哪条经线？", o: ["东经 90°", "0° 经线", "西经 90°", "180° 经线"], a: 3, tip: "国际日期变更线大致沿 180° 经线，跨越时要相应增减一天。", src: "世界地理 · 时间与时区", kb: ["geo-gnss"], topic: "world" },
  { s: "地理常识", q: "世界上最大的岛是？", o: ["格陵兰岛", "加里曼丹岛", "马达加斯加岛", "新几内亚岛"], a: 0, tip: "格陵兰岛面积约 216 万平方公里，是世界上最大的岛屿；澳大利亚面积更大，但被列为大陆而不是岛屿。", src: "世界地理 · 岛屿", kb: ["geo-natural"], topic: "world" },
  { s: "地理常识", q: "世界上最长的山脉是？", o: ["阿尔卑斯山脉", "落基山脉", "安第斯山脉", "喜马拉雅山脉"], a: 2, tip: "南美洲的安第斯山脉全长约 9000 公里，是世界上最长的山脉。", src: "世界地理 · 山脉", kb: ["geo-natural"], topic: "world" },
  { s: "地理常识", q: "世界上海拔最高的高原是？", o: ["东非高原", "巴西高原", "伊朗高原", "青藏高原"], a: 3, tip: "青藏高原平均海拔 4000 米以上，是世界上海拔最高的大高原。", src: "世界地理 · 高原", kb: ["geo-natural"], topic: "world" },
  { s: "地理常识", q: "世界上最大的高原是？", o: ["巴西高原", "东非高原", "青藏高原", "蒙古高原"], a: 0, tip: "巴西高原面积约 500 万平方公里，是世界上面积最大的高原；青藏高原海拔最高。", src: "世界地理 · 高原", kb: ["geo-geomorph"], topic: "world" },
  { s: "地理常识", q: "监测全球台风活动最有效的手段之一是？", o: ["动物行为观察", "人工逐点测量", "气象卫星遥感", "古籍记载比对"], a: 2, tip: "气象卫星可对大范围洋面持续观测，及时发现台风生成、追踪路径，是防台减灾的关键手段。", src: "世界地理 · 技术应用", kb: ["geo-rs"], topic: "world" },
  { s: "地理常识", q: "古代「丝绸之路」连接了哪两大区域？", o: ["中国与地中海沿岸", "印度与澳洲", "中国与美洲", "欧洲与非洲"], a: 0, tip: "丝绸之路以长安为东方起点，经中亚通往地中海沿岸，是东西方贸易与文化交流的通道。", src: "世界地理 · 历史联系", kb: ["geo-historical"], topic: "world" },
  { s: "地理常识", q: "研究全球气候变化为什么需要国际合作？", o: ["国际合作能降低研究成本", "各国气候完全相同", "单一国家无法观测", "气候系统是全球性的，排放影响跨越国界"], a: 3, tip: "温室气体在大气中混合、影响全球，任何一国都无法单独解决，因此需要如《巴黎协定》等国际协作。", src: "世界地理 · 全球治理", kb: ["geo-cross"], topic: "world" }
  // <<< 地理题库 END
];
const SUBJECTS = [
  { id: "all", label: "全部混合", color: "var(--coral)" },
  { id: "语文", label: "语文", color: "var(--coral)" },
  { id: "英语", label: "英语", color: "var(--grape)" },
  { id: "数学", label: "数学", color: "var(--sky)" },
  { id: "科学", label: "科学", color: "var(--mint)" },
  { id: "历史国学", label: "历史国学", color: "var(--grape)" },
  { id: "地理常识", label: "地理常识", color: "var(--sun)" }
];
const BANK_TOPICS = {
  地理常识: [
    { id: "overview", label: "地理总览" },
    { id: "china", label: "中国地理" },
    { id: "world", label: "世界地理" }
  ]
};
function hasTopics(subject) {
  return (BANK_TOPICS[subject]?.length ?? 0) > 0;
}
function topicsOf(subject) {
  return BANK_TOPICS[subject] ?? [];
}
function filterBankByTopic(questions, subject, topic) {
  const scoped = questions.filter((q) => q.s === subject);
  if (topic === "all" || !hasTopics(subject)) return scoped;
  return scoped.filter((q) => q.topic === topic);
}
function bankTopicTabs(questions, subject) {
  const topics = topicsOf(subject);
  if (!topics.length) return [];
  const scoped = questions.filter((q) => q.s === subject);
  const count = (id) => id === "all" ? scoped.length : scoped.filter((q) => q.topic === id).length;
  return [
    { id: "all", label: "全部专题", count: scoped.length },
    ...topics.map((t) => ({ id: t.id, label: t.label, count: count(t.id) }))
  ];
}
const DAILY_GOAL = 10;
function HomeView({
  state,
  speech,
  subjects,
  stages,
  categories,
  pickLabel,
  progress,
  totals,
  onSwitchMode,
  onPickStage,
  onPickCategory,
  onPickSubject,
  onStart,
  onPokeMascot,
  onOpenKb,
  onPickDay
}) {
  const showStages = state.mode === "words" && state.wordsReady;
  const showCategories = state.mode === "quiz" && (state.subject === "语文" || state.subject === "英语" || bankTopicTabs(BANK, state.subject).length > 0) && (state.subject === "语文" || state.subject === "英语" ? state.quizReady : true);
  const goalDone = Math.min(progress.todayAnswered, DAILY_GOAL);
  const goalPct = Math.round(goalDone / DAILY_GOAL * 100);
  const weekMax = Math.max(1, ...progress.week.map((d) => d.answered));
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "view view-home", "aria-labelledby": "homeTitle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap desk", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "desk-hello", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hello-art", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Mascot,
          {
            mood: state.mood,
            onClick: onPokeMascot,
            className: "hello-mascot",
            label: "吉祥物星仔，一只圆滚滚的小狐狸，点一下听它说话"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hello-speech", dangerouslySetInnerHTML: { __html: speech } })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hello-copy", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-star", solid: true, style: { color: "var(--coral)" } }),
          " 知识探险队 · 第 1 季"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "hello-title", id: "homeTitle", children: [
          "今天想",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: "闯哪一关" }),
          "？"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hello-sub", children: progress.todayAnswered > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          "今天已经答了 ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: progress.todayAnswered }),
          " 题",
          progress.todayAnswered >= DAILY_GOAL ? /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "，目标完成啦，真棒！" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            "，再答 ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: DAILY_GOAL - progress.todayAnswered }),
            " 题就达成今日目标"
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "今天的第一个挑战还在等你，答对就能收星星，还能把错题的小知识带回家～" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "goal", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "goal-bar", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": DAILY_GOAL, "aria-valuenow": goalDone, "aria-label": "今日答题目标进度", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: goalPct + "%" } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "goal-num", children: [
            goalDone,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("i", { children: [
              "/",
              DAILY_GOAL
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "deck-label", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "选个玩法" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "deck-label-hint", children: modeHintFor(state.mode) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mode-cards", role: "tablist", "aria-label": "选择玩法", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          className: "mode-card mode-card--quiz",
          type: "button",
          role: "tab",
          "aria-selected": state.mode === "quiz",
          onClick: () => onSwitchMode("quiz"),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-icon", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-book", size: 26 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-title", children: "知识闯关" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-sub", children: "语文 · 英语 · 数学等 6 科" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mc-foot", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: totals.quiz }),
              " 道题"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-check", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-check", size: 16 }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          className: "mode-card mode-card--words",
          type: "button",
          role: "tab",
          "aria-selected": state.mode === "words",
          disabled: !state.wordsReady,
          title: state.wordsReady ? "" : "词库加载中…",
          onClick: () => onSwitchMode("words"),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-icon", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-cards", size: 26 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-title", children: "英语词卡" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-sub", children: "按册背单词，能听发音" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mc-foot", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: totals.words.toLocaleString("en-US") }),
              " 个单词"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-check", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-check", size: 16 }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          className: "mode-card mode-card--sentences",
          type: "button",
          role: "tab",
          "aria-selected": state.mode === "sentences",
          onClick: () => onSwitchMode("sentences"),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-icon", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-volume", size: 26 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-title", children: "句子跟读" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-sub", children: "英语整句朗读，慢速跟着说" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mc-foot", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: totals.sentences }),
              " 个句子"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-check", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-check", size: 16 }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "mode-card mode-card--kb", type: "button", onClick: onOpenKb, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-icon", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-bulb", size: 26 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-title", children: "知识卡册" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-sub", children: "查成语、诗词、语法" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mc-foot", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: totals.kb }),
          " 个知识点"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mc-check", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-arrow", size: 16 }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "deck-panel", "data-mode": state.mode, children: [
      showStages ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "opt-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opt-label", children: "学级" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stage-switch", id: "stageSwitch", role: "tablist", "aria-label": "选择学级", children: stages.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            className: "stage-tab",
            type: "button",
            role: "tab",
            "aria-selected": state.stage === s.id,
            disabled: s.count === 0 && s.id !== "all",
            title: s.count === 0 && s.id !== "all" ? "还没收录这个学级" : `${s.count} 个单词`,
            onClick: () => onPickStage(s.id),
            children: s.label
          },
          s.id
        )) })
      ] }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pick-cols", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pick-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opt-label", children: state.mode === "words" ? "主题" : "科目" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "subjects",
              id: "subjects",
              role: "group",
              "aria-label": "选择题目的科目",
              "data-mode": state.mode,
              children: subjects.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  className: "subject",
                  type: "button",
                  "data-id": s.id,
                  "aria-pressed": state.subject === s.id,
                  onClick: () => onPickSubject(s.id),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dot", style: { background: s.color } }),
                    s.label
                  ]
                },
                s.id
              ))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pick-col pick-col--topic", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opt-label", children: "专题" }),
          showCategories ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "stage-switch",
              id: "categorySwitch",
              role: "tablist",
              "aria-label": `选择${state.subject}专题`,
              children: categories.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  className: "stage-tab",
                  type: "button",
                  role: "tab",
                  "aria-selected": state.category === c.id,
                  disabled: c.count === 0 && c.id !== "all",
                  title: c.count === 0 && c.id !== "all" ? "这个专题还没有题目" : `${c.count} 道题`,
                  onClick: () => onPickCategory(c.id),
                  children: [
                    c.label,
                    /* @__PURE__ */ jsxRuntimeExports.jsx("i", { className: "tab-count", children: c.count })
                  ]
                },
                c.id
              ))
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "topic-empty", children: state.mode === "words" ? "词卡模式不分专题，选好主题直接出发" : "这个科目不分专题，直接出发就好" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "opt-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "pick-label", id: "pickLabel", children: pickLabel }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn btn--sun start-btn", id: "startBtn", onClick: onStart, children: [
          "出发！开始闯关 ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-arrow", size: 22 })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stats-strip", "aria-label": "今日学习数据", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stat-label", children: "今日已答" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stat-num", children: [
          progress.todayAnswered,
          /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "题" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stat-label", children: "今日正确率" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stat-num", children: [
          progress.todayAnswered > 0 ? progress.todayAccuracy : "—",
          progress.todayAnswered > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "%" }) : null
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stat-label", children: "连续打卡" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stat-num", children: [
          progress.streak,
          /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "天" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stat-label", children: "最高连击" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stat-num", children: progress.maxCombo })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "week-wrap", "aria-label": "最近 7 天答题量，点柱子看当天记录", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stat-label", children: "最近 7 天" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "week-chart", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "week-bars", children: progress.week.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "week-bar" + (d.isToday ? " is-today" : "") + (d.answered ? "" : " is-empty"),
              title: `${d.key}：${d.answered} 题（点击查看当天记录）`,
              "aria-label": `${d.key}，答题 ${d.answered} 题，点击查看当天记录`,
              onClick: () => onPickDay(d.key),
              style: { height: Math.max(12, Math.round(d.answered / weekMax * 34)) + "px" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("i", { className: "sr-only", children: [
                d.answered,
                " 题"
              ] })
            },
            d.key
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "week-days", "aria-hidden": "true", children: progress.week.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: d.isToday ? "is-today" : "", children: ["日", "一", "二", "三", "四", "五", "六"][(/* @__PURE__ */ new Date(d.key + "T00:00:00")).getDay()] }, d.key)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "home-foot", children: [
      "小提示：答题时按 ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "4" }),
      " 或 ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "A" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "B" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "C" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "D" }),
      " 选答案，",
      /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "Enter" }),
      " 进下一题。英语词卡按 ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "R" }),
      " 听发音。"
    ] })
  ] }) });
}
function modeHintFor(mode) {
  if (mode === "words") return "按学级或主题挑一组词";
  if (mode === "sentences") return "先听整句，再慢速跟读";
  return "五大板块任你挑";
}
function ProgressNodes({ total, states, current }) {
  const nodes = [];
  for (let i = 0; i < total; i++) {
    if (i > 0) nodes.push(/* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "node-line" }, `line-${i}`));
    const st = states[i];
    const isNow = i === current && !st;
    const cls = ["node"];
    if (st === "ok") cls.push("done");
    if (st === "no") cls.push("wrong");
    if (isNow) cls.push("now");
    nodes.push(
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cls.join(" "), children: st === "ok" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-check", size: 12 }) : st === "no" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-cross", size: 12 }) : String(i + 1) }, `node-${i}`)
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hud-progress", id: "progress", "aria-label": "关卡进度", children: nodes });
}
function rand(max, rng = Math.random) {
  return Math.floor(rng() * max);
}
function pick(arr, rng = Math.random) {
  if (arr.length === 0) return void 0;
  return arr[rand(arr.length, rng)];
}
function shuffle(arr, rng = Math.random) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = rand(i + 1, rng);
    const a = out[i];
    const b = out[j];
    out[i] = b;
    out[j] = a;
  }
  return out;
}
const ESC_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};
function esc(input) {
  const s = input == null ? "" : String(input);
  return s.replace(/[&<>"']/g, (c) => ESC_MAP[c]);
}
function str(obj, key, fallback = "") {
  const v = obj[key];
  return typeof v === "string" ? v.trim() : fallback;
}
function num(obj, key) {
  const v = Number(obj[key]);
  return Number.isFinite(v) ? v : 0;
}
function elapsedMs(ms) {
  return Number.isFinite(ms) ? Math.max(0, Math.round(ms)) : 0;
}
function formatElapsed(ms) {
  const total = elapsedMs(ms);
  return `${Math.floor(total / 1e3)}.${String(total % 1e3).padStart(3, "0")}s`;
}
function spokenElapsed(ms) {
  const total = elapsedMs(ms);
  return `${Math.floor(total / 1e3)} 秒 ${total % 1e3} 毫秒`;
}
function isPlainObject(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function toStringArray(v) {
  if (!Array.isArray(v)) return [];
  return v.filter((x) => typeof x === "string" && x.trim() !== "").map((x) => x.trim());
}
function toDifficulty(v) {
  const s = typeof v === "string" ? v.trim().toLowerCase() : typeof v === "number" ? String(v) : "";
  if (s === "hard" || s === "难" || s === "3") return "hard";
  if (s === "mid" || s === "medium" || s === "中" || s === "2") return "mid";
  return "easy";
}
const MIN_WORDS = 4;
const TOPIC_PALETTE = ["#F05436", "#FFC53D", "#2E96C4", "#279A64", "#7B5BC4", "#FFDBD0"];
function dedupeKey(w) {
  return (w.stage === "theme" ? "T:" : "B:") + w.word.toLowerCase();
}
function normalizeWord(raw) {
  if (!isPlainObject(raw)) return null;
  const word = typeof raw["word"] === "string" ? raw["word"].trim() : "";
  const meaning = typeof raw["meaning"] === "string" ? raw["meaning"].trim() : "";
  if (!word || !meaning) return null;
  return {
    id: str(raw, "id") || word.toLowerCase().replace(/\s+/g, "_"),
    word,
    meaning,
    phonetic: str(raw, "phonetic"),
    pos: str(raw, "pos"),
    gloss: str(raw, "gloss") || meaning,
    example: str(raw, "example"),
    exampleCn: str(raw, "exampleCn"),
    topic: str(raw, "topic"),
    level: num(raw, "level") || 1,
    // 词条也能手填难度（词库 JSON 的 level 是「册内序号」，不是难度，别混用）
    difficulty: toDifficulty(raw["difficulty"]),
    isPhrase: raw["isPhrase"] === true,
    book: str(raw, "book"),
    stage: str(raw, "stage") || "all",
    grade: num(raw, "grade"),
    term: num(raw, "term"),
    edition: str(raw, "edition"),
    unit: str(raw, "unit"),
    unitTitle: str(raw, "unitTitle"),
    source: str(raw, "source"),
    alsoIn: toStringArray(raw["alsoIn"])
  };
}
function normalizeTopic(raw) {
  if (!isPlainObject(raw)) return null;
  const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
  const label = typeof raw["label"] === "string" ? raw["label"].trim() : "";
  if (!id || !label) return null;
  return {
    id,
    label,
    color: str(raw, "color") || "#2E96C4",
    fullLabel: str(raw, "fullLabel") || label,
    stage: str(raw, "stage") || "all",
    kind: str(raw, "kind") || "theme",
    grade: num(raw, "grade"),
    term: num(raw, "term"),
    order: num(raw, "order"),
    wordCount: num(raw, "wordCount")
  };
}
function normalizeStage(raw) {
  if (!isPlainObject(raw)) return null;
  const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
  const label = typeof raw["label"] === "string" ? raw["label"].trim() : "";
  if (!id || !label) return null;
  return { id, label, color: str(raw, "color") || "#2E96C4", order: num(raw, "order") };
}
function normalizeBook(raw) {
  if (!isPlainObject(raw)) return null;
  const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
  if (!id) return null;
  return {
    id,
    title: str(raw, "title") || id,
    shortLabel: str(raw, "shortLabel"),
    stage: str(raw, "stage"),
    grade: num(raw, "grade"),
    term: num(raw, "term"),
    edition: str(raw, "edition")
  };
}
function topicsFromWords(words) {
  const ids = [];
  for (const w of words) {
    if (w.topic && !ids.includes(w.topic)) ids.push(w.topic);
  }
  return ids.map((id, i) => ({
    id,
    label: id,
    color: TOPIC_PALETTE[i % TOPIC_PALETTE.length],
    fullLabel: id,
    stage: "all",
    kind: "theme",
    grade: 0,
    term: 0,
    order: i,
    wordCount: 0
  }));
}
function normalizeWords(raw) {
  if (!isPlainObject(raw) || !Array.isArray(raw["words"])) {
    throw new Error("缺少 words 数组");
  }
  const seen = /* @__PURE__ */ new Set();
  const words = [];
  for (const item of raw["words"]) {
    const w = normalizeWord(item);
    if (!w) continue;
    const key = dedupeKey(w);
    if (seen.has(key)) continue;
    seen.add(key);
    words.push(w);
  }
  if (words.length < MIN_WORDS) {
    throw new Error(`有效单词不足 ${MIN_WORDS} 个，无法组成四选一`);
  }
  let topics = [];
  if (Array.isArray(raw["topics"])) {
    topics = raw["topics"].map(normalizeTopic).filter((t) => t !== null);
  }
  if (topics.length === 0) topics = topicsFromWords(words);
  let stages = [];
  if (Array.isArray(raw["stages"])) {
    stages = raw["stages"].map(normalizeStage).filter((s) => s !== null).sort((a, b) => a.order - b.order);
  }
  if (stages.length === 0) stages = [{ id: "all", label: "全部", color: "#2E96C4", order: 0 }];
  const books = Array.isArray(raw["books"]) ? raw["books"].map(normalizeBook).filter((b) => b !== null) : [];
  return { topics, words, stages, books };
}
const MIN_QUESTIONS = 4;
const OPTION_COUNT = 4;
function normalizeCategory(raw) {
  if (!isPlainObject(raw)) return null;
  const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
  const label = typeof raw["label"] === "string" ? raw["label"].trim() : "";
  if (!id || !label) return null;
  return {
    id,
    label,
    color: str(raw, "color") || "#2E96C4",
    desc: str(raw, "desc"),
    order: num(raw, "order")
  };
}
function normalizeQuestion(raw) {
  if (!isPlainObject(raw)) return null;
  const q = typeof raw["q"] === "string" ? raw["q"].trim() : "";
  if (!q) return null;
  const rawOptions = raw["o"];
  if (!Array.isArray(rawOptions) || rawOptions.length !== OPTION_COUNT) return null;
  const options = [];
  for (const opt of rawOptions) {
    if (typeof opt !== "string" || !opt.trim()) return null;
    options.push(opt.trim());
  }
  const unique = new Set(options.map((o) => o.toLowerCase()));
  if (unique.size !== OPTION_COUNT) return null;
  const a = Number(raw["a"]);
  if (!Number.isInteger(a) || a < 0 || a >= OPTION_COUNT) return null;
  return {
    id: str(raw, "id"),
    category: str(raw, "category") || "poetry",
    q,
    o: options,
    a,
    tip: str(raw, "tip"),
    src: str(raw, "src"),
    kb: toStringArray(raw["kb"]),
    // 数据源里手填的 level；没填就是 "easy"
    difficulty: toDifficulty(raw["level"])
  };
}
function normalizeQuiz(raw) {
  if (!isPlainObject(raw) || !Array.isArray(raw["questions"])) {
    throw new Error("缺少 questions 数组");
  }
  const categories = Array.isArray(raw["categories"]) ? raw["categories"].map(normalizeCategory).filter((c) => c !== null).sort((a, b) => a.order - b.order) : [];
  const seen = /* @__PURE__ */ new Set();
  const questions = [];
  for (const item of raw["questions"]) {
    const missingId = !(isPlainObject(item) && str(item, "id"));
    const parsed = normalizeQuestion(item);
    if (!parsed) continue;
    let id = parsed.id;
    if (!id) {
      let n = seen.size;
      while (seen.has(`q${n}`)) n++;
      id = `q${n}`;
    }
    if (seen.has(id)) continue;
    seen.add(id);
    if (missingId) {
      throw new Error(`题库存在缺 id 的题目：「${parsed.q.slice(0, 24)}」`);
    }
    questions.push({ ...parsed, id });
  }
  if (questions.length < MIN_QUESTIONS) {
    throw new Error(`有效语文题不足 ${MIN_QUESTIONS} 道，无法组成四选一`);
  }
  return { version: num(raw, "version") || 1, categories, questions };
}
function normalizeLinks(v) {
  if (!Array.isArray(v)) return [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const item of v) {
    if (!isPlainObject(item)) continue;
    const url = typeof item["url"] === "string" ? item["url"].trim() : "";
    if (!/^https?:\/\//i.test(url)) continue;
    if (seen.has(url)) continue;
    seen.add(url);
    const label = typeof item["label"] === "string" ? item["label"].trim() : "";
    out.push({ label: label || url, url });
  }
  return out;
}
function normalizeLinkLabels(v) {
  const out = {};
  if (!isPlainObject(v)) return out;
  for (const [k, val] of Object.entries(v)) {
    if (typeof val === "string" && val.trim()) out[k] = val.trim();
  }
  return out;
}
function normalizeUsedBy(v) {
  if (!isPlainObject(v)) return { questions: [], words: [] };
  return {
    questions: toStringArray(v["questions"]),
    words: toStringArray(v["words"])
  };
}
function normalizeNode(raw) {
  if (!isPlainObject(raw)) return null;
  const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
  const title = typeof raw["title"] === "string" ? raw["title"].trim() : "";
  if (!id || !title) return null;
  return {
    id,
    title,
    subject: String(raw["subject"] ?? ""),
    type: String(raw["type"] ?? ""),
    tags: toStringArray(raw["tags"]),
    aliases: toStringArray(raw["aliases"]),
    links: normalizeLinks(raw["links"]),
    body: String(raw["body"] ?? ""),
    outlinks: toStringArray(raw["outlinks"]),
    backlinks: toStringArray(raw["backlinks"]),
    linkLabels: normalizeLinkLabels(raw["linkLabels"]),
    usedBy: normalizeUsedBy(raw["usedBy"])
  };
}
function normalizeKb(raw) {
  if (!isPlainObject(raw) || !Array.isArray(raw["nodes"])) {
    throw new Error("缺少 nodes 数组");
  }
  const nodes = [];
  const indexById = {};
  for (const item of raw["nodes"]) {
    const node = normalizeNode(item);
    if (!node) continue;
    if (indexById[node.id] !== void 0) {
      const prev = indexById[node.id];
      nodes[prev] = node;
      continue;
    }
    indexById[node.id] = nodes.length;
    nodes.push(node);
  }
  return { version: num(raw, "version") || 1, nodes, indexById };
}
function findKbNode(data, id) {
  if (!data) return void 0;
  const idx = data.indexById[id];
  if (idx === void 0) return void 0;
  return data.nodes[idx];
}
function makeQuestion(src, avoidSlot = -1, rng = Math.random) {
  const tagged = src.o.map((text, orig) => ({ text, orig }));
  const correctOrig = src.a;
  let order = [];
  let slot = -1;
  for (let tries = 0; tries < 8; tries++) {
    order = shuffle(tagged, rng);
    slot = order.findIndex((x) => x.orig === correctOrig);
    if (slot === -1) {
      throw new Error(`makeQuestion: 源题 a=${correctOrig} 越界，题目「${src.q}」`);
    }
    if (slot !== avoidSlot) break;
  }
  return {
    q: src.q,
    s: src.s,
    tip: src.tip,
    key: src.key || src.q,
    type: src.type ?? "text",
    word: src.word ?? null,
    qmode: src.qmode ?? "",
    kb: Array.isArray(src.kb) ? src.kb.slice() : [],
    options: order.map((x) => x.text),
    answer: slot,
    // 上游没给难度就按「易」——漏标不该让题目凭空变难
    difficulty: src.difficulty ?? "easy"
  };
}
const TOTAL_QUESTIONS = 10;
const WORD_POOL_CAP = 60;
function filterQuizPool(data, category) {
  if (category === "all") return data.questions.slice();
  const filtered = data.questions.filter((q) => q.category === category);
  return filtered.length ? filtered : data.questions.slice();
}
function isEnglishCategory(id) {
  return id === "english" || id === "en" || id.startsWith("en-");
}
function sliceQuizBySubject(data, subject) {
  if (!data) return null;
  const wantEnglish = subject === "英语";
  const categories = (data.categories ?? []).filter((c) => isEnglishCategory(c.id) === wantEnglish);
  const ids = new Set(categories.map((c) => c.id));
  return {
    version: data.version,
    categories,
    questions: data.questions.filter((q) => ids.has(q.category))
  };
}
function quizSources(data, category = "all") {
  if (!data) return [];
  const labelOf = (id) => data.categories.find((c) => c.id === id)?.label ?? "语文";
  const subjectOf = (id) => id.startsWith("en-") ? "英语" : "语文";
  return filterQuizPool(data, category).map((q) => {
    const label = labelOf(q.category);
    return {
      key: "quiz:" + q.id,
      s: subjectOf(q.category) + "·" + label,
      q: q.q,
      o: q.o.slice(),
      a: q.a,
      kb: Array.isArray(q.kb) ? q.kb.slice() : [],
      // tip 是可信 HTML 片段：src 与 tip 文本都必须先转义
      tip: "<b>" + esc(q.src || label) + "</b><br>" + esc(q.tip),
      // 难度由数据源作者手填，归一化时已兜底成 easy
      difficulty: q.difficulty
    };
  });
}
function stageWords(data, stage) {
  return stage === "all" ? data.words.slice() : data.words.filter((w) => w.stage === stage);
}
function wordSources(data, options = {}) {
  if (!data) return [];
  const { stage = "all", topic = "all", qmode = "en2cn", total = TOTAL_QUESTIONS, rng = Math.random } = options;
  const all = data.words;
  const scoped = stageWords(data, stage);
  let pool = topic === "all" ? scoped.slice() : scoped.filter((w) => w.topic === topic);
  if (pool.length < 4) pool = scoped.slice();
  const taken = new Set(pool.map((w) => w.id));
  for (const source of [scoped, all]) {
    if (pool.length >= total) break;
    for (const w of shuffle(source, rng)) {
      if (pool.length >= total) break;
      if (taken.has(w.id)) continue;
      taken.add(w.id);
      pool.push(w);
    }
  }
  pool = shuffle(pool, rng).slice(0, WORD_POOL_CAP);
  const ids = new Set(pool.map((x) => x.id));
  const nearby = shuffle(scoped.filter((x) => !ids.has(x.id)), rng);
  nearby.forEach((x) => ids.add(x.id));
  const far = shuffle(all.filter((x) => !ids.has(x.id)), rng);
  const candidates = [...shuffle(pool, rng), ...nearby, ...far];
  const labelOf = (id) => data.topics.find((t) => t.id === id)?.label ?? "英语词卡";
  const bookOf = (w) => data.books.find((b) => b.id === w.book);
  const out = [];
  for (const w of pool) {
    const mode = qmode === "mix" ? rand(2, rng) === 0 ? "en2cn" : "cn2en" : qmode;
    const field = mode === "en2cn" ? "meaning" : "word";
    const correct = w[field];
    const seen = /* @__PURE__ */ new Set([correct.toLowerCase()]);
    const wrong = [];
    const start = candidates.length ? rand(candidates.length, rng) : 0;
    for (let j = 0; j < candidates.length && wrong.length < 3; j++) {
      const cand = candidates[(start + j) % candidates.length];
      const text = cand[field];
      const k = text.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      wrong.push(text);
    }
    if (wrong.length < 3) continue;
    const book = bookOf(w);
    const src = book ? book.title + (w.unitTitle ? " · " + w.unitTitle : "") : "趣味主题 · " + labelOf(w.topic);
    const tip = "<b>" + esc(w.word) + "</b> " + esc(w.phonetic) + " " + esc(w.pos) + " " + esc(w.meaning) + (w.example ? "<br>例句：" + esc(w.example) + (w.exampleCn ? "（" + esc(w.exampleCn) + "）" : "") : "") + '<br><span class="tip-src">出处：' + esc(src) + "</span>";
    out.push({
      key: "word:" + w.id,
      q: mode === "en2cn" ? "这个单词是什么意思？" : "下面哪个单词是它？",
      s: "词卡·" + labelOf(w.topic),
      o: [correct, ...wrong],
      a: 0,
      tip,
      type: "word",
      word: w,
      qmode: mode
    });
  }
  return out;
}
function bankSources(bank) {
  const topicLabel2 = /* @__PURE__ */ new Map();
  for (const topics of Object.values(BANK_TOPICS)) {
    for (const t of topics) topicLabel2.set(t.id, t.label);
  }
  return bank.map((q) => {
    const t = q.topic ? topicLabel2.get(q.topic) : "";
    return {
      key: q.q,
      s: t ? `${q.s} · ${t}` : q.s,
      q: q.q,
      o: q.o.slice(),
      a: q.a,
      tip: q.src ? "<b>" + esc(q.src) + "</b><br>" + esc(q.tip) : q.tip,
      kb: Array.isArray(q.kb) ? q.kb.slice() : [],
      // 内建学科题的 level 直接写在 bank.ts 里，没写就是 easy
      difficulty: toDifficulty(q.level)
    };
  });
}
function makeDeck(buildPool, options = {}) {
  const { total = TOTAL_QUESTIONS, rng = Math.random } = options;
  let pool = shuffle(buildPool(), rng);
  if (!pool.length) return [];
  const deck = [];
  let prevSlot = -1;
  while (deck.length < total) {
    if (!pool.length) pool = shuffle(buildPool(), rng);
    const src = pool.shift();
    const item = makeQuestion(src, prevSlot, rng);
    prevSlot = item.answer;
    deck.push(item);
  }
  return deck;
}
function pickReplacement(pool, usedKeys, currentKey, rng = Math.random) {
  const fresh = pool.filter((q) => !usedKeys.has(q.key || q.q));
  if (fresh.length) return pick(fresh, rng) ?? null;
  const others = pool.filter((q) => (q.key || q.q) !== currentKey);
  if (others.length) return pick(others, rng) ?? null;
  return null;
}
const BASE_SCORE = 100;
const COMBO_BONUS_MAX = 100;
const COMBO_BONUS_STEP = 20;
const FAST_BONUS = 30;
const FAST_WINDOW_SEC = 8;
const INITIAL_LIVES = 3;
const INITIAL_HINTS = 2;
const INITIAL_SKIPS = 1;
const COMBO_DISPLAY_MIN = 2;
function isFast(seconds) {
  return seconds <= FAST_WINDOW_SEC;
}
function scoreForAnswer(comboAfterThis, fast) {
  const comboBonus = Math.min((Math.max(comboAfterThis, 1) - 1) * COMBO_BONUS_STEP, COMBO_BONUS_MAX);
  return BASE_SCORE + comboBonus + (fast ? FAST_BONUS : 0);
}
function accuracy(stats) {
  return stats.answered ? Math.round(stats.correct / stats.answered * 100) : 0;
}
function starsFor(stats) {
  const rate = accuracy(stats);
  let stars = rate >= 90 ? 3 : rate >= 70 ? 2 : 1;
  if (stats.lives <= 0) stars = Math.min(stars, 2);
  return stars;
}
function badgesFor(stats, total) {
  const out = [];
  if (stats.correct === stats.answered && stats.answered >= total) out.push({ icon: "i-trophy", label: "满分学霸" });
  if (stats.maxCombo >= 5) out.push({ icon: "i-bolt", label: "连击达人" });
  if (stats.fastCount >= 4) out.push({ icon: "i-clock", label: "闪电快手" });
  if (stats.lives === INITIAL_LIVES) out.push({ icon: "i-heart", label: "毫发无伤" });
  out.push({ icon: "i-flag", label: "勇敢探险家" });
  return out;
}
const DB_NAME = "star-quiz-db";
const DB_VERSION = 1;
const STORE = "answers";
const USER_KEY = "star-quiz-user-id";
const TS_MIN = 0;
const TS_MAX = Number.MAX_SAFE_INTEGER;
function uuid() {
  const c = typeof globalThis !== "undefined" ? globalThis.crypto : void 0;
  if (c && typeof c.randomUUID === "function") return c.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ch) => {
    const r = Math.random() * 16 | 0;
    const v = ch === "x" ? r : r & 3 | 8;
    return v.toString(16);
  });
}
let memoryUserId = null;
function getUserId() {
  try {
    if (typeof localStorage !== "undefined") {
      const existing = localStorage.getItem(USER_KEY);
      if (existing) return existing;
      const id = uuid();
      localStorage.setItem(USER_KEY, id);
      return id;
    }
  } catch {
  }
  if (!memoryUserId) memoryUserId = uuid();
  return memoryUserId;
}
let dbPromise = null;
function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    try {
      if (typeof indexedDB === "undefined") {
        resolve(null);
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) {
          const store = db.createObjectStore(STORE, { keyPath: "answerId" });
          store.createIndex("by_user_time", ["userId", "timestamp"], { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}
async function saveAnswer(input) {
  const db = await openDb();
  if (!db) return;
  const record = {
    answerId: uuid(),
    userId: getUserId(),
    subject: input.subject,
    topic: input.topic,
    result: input.result,
    durationMs: Math.max(0, Math.round(input.durationMs)),
    score: Math.max(0, Math.round(input.score)),
    timestamp: input.timestamp ?? Date.now(),
    roundId: input.roundId
  };
  try {
    await new Promise((resolve) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    });
  } catch {
  }
}
async function getAnswers(userId = getUserId()) {
  const db = await openDb();
  if (!db) return [];
  try {
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE, "readonly");
      const store = tx.objectStore(STORE);
      const req = store.index("by_user_time").getAll(IDBKeyRange.bound([userId, TS_MIN], [userId, TS_MAX]));
      req.onsuccess = () => {
        const rows = req.result ?? [];
        resolve(rows.sort((a, b) => a.timestamp - b.timestamp));
      };
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}
const KEY = "star-quiz-daily";
const EMPTY = { days: {}, maxCombo: 0 };
function dayKey(d = /* @__PURE__ */ new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function readLog() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...EMPTY, days: {} };
    const parsed = JSON.parse(raw);
    const days = {};
    for (const [k, v] of Object.entries(parsed.days ?? {})) {
      const answered = Number(v?.answered);
      const correct = Number(v?.correct);
      if (Number.isFinite(answered) && Number.isFinite(correct) && answered >= 0) {
        days[k] = { answered: Math.max(0, Math.round(answered)), correct: Math.max(0, Math.round(correct)) };
      }
    }
    const maxCombo = Number(parsed.maxCombo);
    return { days, maxCombo: Number.isFinite(maxCombo) && maxCombo > 0 ? Math.round(maxCombo) : 0 };
  } catch {
    return { ...EMPTY, days: {} };
  }
}
function writeLog(log) {
  try {
    localStorage.setItem(KEY, JSON.stringify(log));
  } catch {
  }
}
function recordRound(correct, answered, maxCombo) {
  if (!answered) return;
  const log = readLog();
  const key = dayKey();
  const today = log.days[key] ?? { answered: 0, correct: 0 };
  log.days[key] = {
    answered: today.answered + Math.max(0, answered),
    correct: today.correct + Math.max(0, Math.min(correct, answered))
  };
  log.maxCombo = Math.max(log.maxCombo, Math.max(0, Math.round(maxCombo)));
  writeLog(log);
}
function shiftDay$1(base, delta) {
  const d = new Date(base);
  d.setDate(d.getDate() + delta);
  return d;
}
function summarize(log = readLog()) {
  const today = /* @__PURE__ */ new Date();
  const todayStat = log.days[dayKey(today)] ?? { answered: 0, correct: 0 };
  const acc = todayStat.answered > 0 ? Math.round(todayStat.correct / todayStat.answered * 100) : 0;
  let streak = 0;
  let cursor = log.days[dayKey(today)]?.answered ? today : shiftDay$1(today, -1);
  while (log.days[dayKey(cursor)]?.answered) {
    streak++;
    cursor = shiftDay$1(cursor, -1);
    if (streak > 3650) break;
  }
  const week = [];
  for (let i = 6; i >= 0; i--) {
    const d = shiftDay$1(today, -i);
    const k = dayKey(d);
    week.push({ key: k, answered: log.days[k]?.answered ?? 0, isToday: i === 0 });
  }
  return {
    todayAnswered: todayStat.answered,
    todayCorrect: todayStat.correct,
    todayAccuracy: acc,
    streak,
    maxCombo: log.maxCombo,
    week,
    activeDays: Object.values(log.days).filter((d) => d.answered > 0).length
  };
}
function shiftDay(base, delta) {
  const d = new Date(base);
  d.setDate(d.getDate() + delta);
  return d;
}
function percent(correct, answered) {
  return answered > 0 ? Math.round(correct / answered * 100) : 0;
}
function isCorrect(r) {
  return r.result === "correct";
}
function summarizeAnswers(records, now = /* @__PURE__ */ new Date()) {
  const todayK = dayKey(now);
  const byDay = /* @__PURE__ */ new Map();
  let totalAnswered = 0;
  let totalCorrect = 0;
  for (const r of records) {
    if (!Number.isFinite(r.timestamp) || r.timestamp <= 0) continue;
    const k = dayKey(new Date(r.timestamp));
    const bucket = byDay.get(k) ?? { answered: 0, correct: 0 };
    bucket.answered += 1;
    if (isCorrect(r)) bucket.correct += 1;
    byDay.set(k, bucket);
    totalAnswered += 1;
    if (isCorrect(r)) totalCorrect += 1;
  }
  const today = byDay.get(todayK) ?? { answered: 0, correct: 0 };
  let streak = 0;
  let cursor = today.answered ? now : shiftDay(now, -1);
  while (byDay.get(dayKey(cursor))?.answered) {
    streak += 1;
    cursor = shiftDay(cursor, -1);
    if (streak > 3650) break;
  }
  const week = [];
  for (let i = 6; i >= 0; i--) {
    const k = dayKey(shiftDay(now, -i));
    const b = byDay.get(k) ?? { answered: 0, correct: 0 };
    week.push({ key: k, answered: b.answered, correct: b.correct, isToday: i === 0 });
  }
  return {
    todayAnswered: today.answered,
    todayCorrect: today.correct,
    todayAccuracy: percent(today.correct, today.answered),
    week,
    totalAnswered,
    totalCorrect,
    totalAccuracy: percent(totalCorrect, totalAnswered),
    streak
  };
}
function emptyAnswerStats(now = /* @__PURE__ */ new Date()) {
  return summarizeAnswers([], now);
}
function groupRounds(records) {
  const valid = records.filter((r) => Number.isFinite(r.timestamp) && r.timestamp > 0).slice().sort((a, b) => a.timestamp - b.timestamp);
  const byId = /* @__PURE__ */ new Map();
  const legacy = [];
  let currentLegacy = null;
  for (const r of valid) {
    const explicit = typeof r.roundId === "string" && r.roundId.length > 0 ? r.roundId : null;
    if (explicit) {
      const bucket = byId.get(explicit) ?? [];
      bucket.push(r);
      byId.set(explicit, bucket);
      currentLegacy = null;
      continue;
    }
    const last = currentLegacy?.rows[currentLegacy.rows.length - 1];
    const close = last !== void 0 && last.subject === r.subject && last.topic === r.topic && r.timestamp - last.timestamp <= 30 * 60 * 1e3;
    if (close && currentLegacy) {
      currentLegacy.rows.push(r);
    } else {
      currentLegacy = { key: `legacy:${r.timestamp}`, rows: [r] };
      legacy.push(currentLegacy);
    }
  }
  const all = [
    ...[...byId].map(([id, rows]) => ({ id, rows })),
    ...legacy.map((g) => ({ id: g.key, rows: g.rows }))
  ];
  return all.map((g) => {
    const first = g.rows[0];
    const last = g.rows[g.rows.length - 1];
    return {
      roundId: g.id,
      subject: first.subject,
      topic: first.topic,
      correct: g.rows.filter(isCorrect).length,
      total: g.rows.length,
      durationMs: g.rows.reduce((sum, r) => sum + Math.max(0, Number(r.durationMs) || 0), 0),
      completedAt: last.timestamp
    };
  }).sort((a, b) => b.completedAt - a.completedAt);
}
function roundsForDay(records, day) {
  return groupRounds(records).filter((r) => dayKey(new Date(r.completedAt)) === day);
}
function Lives({ lives, hit }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: ["lives", hit ? "hit" : ""].filter(Boolean).join(" "), id: "lives", "aria-label": "剩余爱心", children: Array.from({ length: INITIAL_LIVES }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "life" + (i >= lives ? " lost" : ""), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-heart", solid: true, size: 23 }) }, i)) });
}
function Combo({ combo, min }) {
  const on = combo >= min;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "combo" + (on ? " on" : ""), id: "combo", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-bolt", solid: true, style: { color: "var(--sun)" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { id: "comboVal", children: [
      "x",
      combo
    ] })
  ] });
}
const LETTERS = ["A", "B", "C", "D"];
function OptionButton({ index, text, state, reveal, onClick }) {
  const cls = ["opt"];
  if (reveal) cls.push("is-locked");
  if (state === "correct") cls.push("is-correct");
  if (state === "wrong") cls.push("is-wrong");
  if (state === "dim") cls.push("is-dim");
  if (state === "eliminated") cls.push("eliminated");
  let mark = "";
  let markColor;
  if (reveal && state === "correct") {
    mark = "✓";
    markColor = "var(--mint)";
  } else if (reveal && state === "wrong") {
    mark = "✗";
    markColor = "var(--coral)";
  } else if (state === "eliminated") {
    mark = "✕";
  }
  const disabled = reveal || state === "eliminated";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      className: cls.join(" "),
      type: "button",
      disabled,
      onClick,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opt-key", children: LETTERS[index] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opt-text", children: text }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opt-mark", "aria-hidden": "true", style: markColor ? { color: markColor } : void 0, children: mark })
      ]
    }
  );
}
function WordCard({
  word,
  qmode,
  revealed,
  onSpeak,
  speaking,
  detail,
  en2cn
}) {
  if (!word) return null;
  const main = en2cn ? word.word : word.meaning;
  const mainCls = [
    "word-main",
    !en2cn ? "is-cn" : "",
    en2cn && (word.isPhrase || word.word.length > 12) ? "is-long" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "word-card" + (revealed ? " revealed" : ""),
      id: "wordCard",
      "data-qmode": qmode,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "word-top", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: mainCls, id: "wordMain", children: main }),
          en2cn && word.phonetic ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "word-phonetic", id: "wordPhonetic", children: word.phonetic }) : null,
          word.pos ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "word-pos", id: "wordPos", children: word.pos }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              className: "word-speak" + (speaking ? " speaking" : ""),
              id: "wordSpeak",
              type: "button",
              onClick: onSpeak,
              "aria-label": en2cn ? `朗读单词 ${word.word}` : `听一听 ${word.word} 的发音`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-volume", size: 16 }),
                "听发音"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "word-reveal", id: "wordReveal", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "word-meaning", id: "wordMeaning", children: [word.word, word.phonetic, word.pos, word.meaning].filter(Boolean).join("  ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "word-example", id: "wordExample", children: detail })
        ] })
      ]
    }
  );
}
function FeedbackLayer({
  ok,
  title,
  wordText,
  showWord,
  tipHtml,
  kbNodes,
  onOpenKb,
  onNext,
  isLast,
  minHeight
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "feedback " + (ok ? "ok" : "no"),
      id: "feedback",
      "aria-live": "polite",
      style: { minHeight: minHeight ? `${minHeight}px` : void 0 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fb-icon", id: "fbIcon", children: ok ? "✓" : "✗" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fb-body", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "fb-title", id: "fbTitle", children: title }),
          showWord ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "fb-word", id: "fbWord", style: { whiteSpace: "pre-line" }, children: wordText }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "fb-tip", id: "fbTip", dangerouslySetInnerHTML: { __html: tipHtml } }),
          kbNodes.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "fb-kb", id: "fbKb", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "fb-kb-label", children: "延伸阅读：" }),
            kbNodes.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "kb-chip", onClick: () => onOpenKb(n.id), children: n.title }, n.id))
          ] }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn btn--sm btn--mint fb-next", id: "nextBtn", onClick: onNext, children: [
          isLast ? "看看成绩 " : "下一题 ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-arrow", size: 18 })
        ] })
      ]
    }
  );
}
const META = {
  easy: { label: "易", a11y: "难度：简单" },
  mid: { label: "中", a11y: "难度：中等" },
  hard: { label: "难", a11y: "难度：困难" }
};
const FALLBACK = "easy";
function DifficultyBadge({
  difficulty,
  size = "md",
  variant = "outline",
  announce = true
}) {
  const key = difficulty && difficulty in META ? difficulty : FALLBACK;
  const meta = META[key];
  const cls = [
    "diff",
    `diff--${key}`,
    size === "sm" ? "diff--sm" : "",
    variant === "solid" ? "diff--solid" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cls,
      "data-difficulty": key,
      title: meta.a11y,
      "aria-label": announce ? meta.a11y : void 0,
      "aria-hidden": announce ? void 0 : true,
      children: meta.label
    }
  );
}
const WORD_QMODE = "en2cn";
const TOTAL = 10;
function initialState() {
  return {
    view: "home",
    mode: "quiz",
    subject: "all",
    stage: "primary",
    category: "all",
    deck: [],
    index: 0,
    score: 0,
    combo: 0,
    maxCombo: 0,
    lives: INITIAL_LIVES,
    correct: 0,
    answered: 0,
    fastCount: 0,
    hints: INITIAL_HINTS,
    skips: INITIAL_SKIPS,
    locked: false,
    eliminated: [],
    qStart: 0,
    lastDurationMs: 0,
    roundId: "",
    gameStart: 0,
    nodeStates: [],
    lastChosen: -1,
    lastGain: 0,
    lastFast: false,
    muted: false,
    mood: "idle",
    wordsReady: false,
    wordData: null,
    quizReady: false,
    quizData: null,
    kbReady: false,
    kbData: null
  };
}
function PlayView({
  state,
  bubbleHtml,
  onChoose,
  onNext,
  onHint,
  onSkip,
  onSpeak,
  onOpenKb,
  onPokeMascot,
  speaking,
  wordDetail,
  feedbackTitle,
  feedbackTipHtml,
  kbNodes,
  fastWindowOver,
  scorePulseKey,
  livesHit
}) {
  const q = state.deck[state.index];
  const optionsRef = reactExports.useRef(null);
  const stageRef = reactExports.useRef(null);
  const fbRef = reactExports.useRef(null);
  const [optionHeight, setOptionHeight] = reactExports.useState(0);
  const [stageMin, setStageMin] = reactExports.useState(0);
  const revealed = state.locked;
  const isWord = q?.type === "word" && !!q.word;
  const en2cn = q?.qmode !== "cn2en";
  const isLast = state.index >= TOTAL - 1 || state.lives <= 0;
  reactExports.useLayoutEffect(() => {
    if (!revealed) {
      setOptionHeight(0);
      setStageMin(0);
      return;
    }
    const h = optionsRef.current?.offsetHeight ?? 0;
    setOptionHeight(h);
    requestAnimationFrame(() => {
      const fb = fbRef.current?.querySelector(".feedback");
      setStageMin(fb?.getBoundingClientRect().height ?? 0);
    });
  }, [revealed, state.index]);
  const optionState = (i) => {
    if (!q) return "idle";
    if (state.eliminated.includes(i) && !revealed) return "eliminated";
    if (!revealed) return "idle";
    if (i === q.answer) return "correct";
    if (i === state.lastChosen) return "wrong";
    return "dim";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "view view-play", "aria-labelledby": "qText", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "play-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hud", "aria-label": "游戏状态", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressNodes, { total: TOTAL, states: state.nodeStates, current: state.index }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stamp" + (scorePulseKey ? " pop" : ""), id: "stamp", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "SCORE" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { id: "scoreVal", children: state.score.toLocaleString("en-US") })
      ] }, scorePulseKey),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Combo, { combo: state.combo, min: COMBO_DISPLAY_MIN }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lives, { lives: state.lives, hit: livesHit })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "play-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "side", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Mascot, { mood: state.mood, onClick: onPokeMascot, label: "吉祥物星仔" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bubble", id: "bubble", dangerouslySetInnerHTML: { __html: bubbleHtml } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tools", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "tools-title", children: "探险道具" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              className: "tool",
              id: "hintBtn",
              onClick: onHint,
              disabled: state.hints <= 0 || state.locked,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-eye", size: 16, style: { verticalAlign: "-3px", marginRight: 5 } }),
                  "去掉一个错误答案"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("em", { id: "hintLeft", children: [
                  "×",
                  state.hints
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              className: "tool",
              id: "skipBtn",
              onClick: onSkip,
              disabled: state.skips <= 0 || state.locked,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-shuffle", size: 16, style: { verticalAlign: "-3px", marginRight: 5 } }),
                  "换一道题"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("em", { id: "skipLeft", children: [
                  "×",
                  state.skips
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "keys", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "1" }),
          "~",
          /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "4" }),
          " 选答案 · ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "H" }),
          " 提示",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "S" }),
          " 换题 · ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "Enter" }),
          " 下一题"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "quiz-card" + (isWord ? " is-word" : ""),
          id: "quizCard",
          tabIndex: -1,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tape", "aria-hidden": "true" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "q-meta", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tag tag--subject", id: "qSubject", children: q?.s ?? "" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tag tag--num", id: "qNum", children: [
                "第 ",
                state.index + 1,
                " / ",
                TOTAL,
                " 关"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DifficultyBadge, { difficulty: q?.difficulty }),
              fastWindowOver && !revealed ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tag tag--fast chill", id: "qFast", children: "慢慢想，稳一点更重要～" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tag tag--fast", id: "qFast", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-bolt", solid: true, size: 13 }),
                "8 秒内作答 +30"
              ] })
            ] }),
            isWord && q?.word ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              WordCard,
              {
                word: q.word,
                qmode: q.qmode,
                revealed,
                onSpeak,
                speaking,
                detail: wordDetail,
                en2cn
              }
            ) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "q-text", id: "qText", children: q?.q ?? "题目加载中…" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "answer-stage", ref: stageRef, style: { minHeight: stageMin || void 0 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "options", id: "options", role: "group", "aria-label": "答案选项", ref: optionsRef, children: q?.options.map((text, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                OptionButton,
                {
                  index: i,
                  text,
                  state: optionState(i),
                  reveal: revealed,
                  onClick: () => onChoose(i)
                },
                `${state.index}-${i}-${text}`
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: fbRef, children: revealed ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                FeedbackLayer,
                {
                  ok: state.lastGain > 0,
                  title: feedbackTitle,
                  wordText: q?.type === "word" && q.word ? wordFeedback(q, wordDetail) : "",
                  showWord: q?.type === "word",
                  tipHtml: feedbackTipHtml,
                  kbNodes,
                  onOpenKb,
                  onNext,
                  isLast,
                  minHeight: optionHeight ? optionHeight + 16 : 0
                }
              ) : null })
            ] })
          ]
        },
        state.index
      )
    ] })
  ] }) });
}
function wordFeedback(q, detail) {
  const w = q.word;
  if (!w) return "";
  return [w.word, w.phonetic, w.pos].filter(Boolean).join("  ") + "\n" + w.meaning + "\n" + detail;
}
function ResultView({ state, elapsedMs: elapsedMs2, best, isRecord, stats, onAgain, onHome }) {
  const stars = starsFor(state);
  const rate = accuracy(state);
  const badges = badgesFor(state, TOTAL);
  const weekMax = Math.max(1, ...stats.week.map((d) => d.answered));
  const title = stars === 3 ? "完美通关！" : stars === 2 ? "闯关成功！" : "闯关完成！";
  const sub = stars === 3 ? "星仔惊呆了，这成绩太漂亮啦～" : stars === 2 ? "很棒！再练一练就能拿三星啦～" : "每一次尝试都在变强，星仔给你盖章！";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "view view-result", "aria-labelledby": "resultTitle", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "result-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cert", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "seal", "aria-hidden": "true", children: [
      "探险",
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      "认证",
      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
      "★ ★ ★"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cert-inner", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cert-kicker", children: "KNOWLEDGE QUEST · 探险证书" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "resultTitle", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "cert-sub", id: "resultSub", children: sub }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stars", id: "stars", "aria-label": "星级评价", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "s" + (i < stars ? "" : " off"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-star", solid: true }) }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "big-score", id: "finalScore", children: state.score.toLocaleString("en-US") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "big-score-label", children: "本局总分 · TOTAL SCORE" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stats", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { id: "statCorrect", children: [
            state.correct,
            "/",
            state.answered
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "答对题数" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { id: "statCombo", children: [
            "x",
            state.maxCombo
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "最高连击" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { id: "statTime", "aria-label": spokenElapsed(elapsedMs2), title: spokenElapsed(elapsedMs2), children: formatElapsed(elapsedMs2) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "闯关用时" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "stat", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("b", { id: "statRate", children: [
            rate,
            "%"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "正确率" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "badges", id: "badges", "aria-label": "获得的徽章", children: badges.map((b, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "badge", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: b.icon, size: 17 }) }),
        b.label
      ] }, `${b.label}-${i}`)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "best-line", children: [
        "历史最高分 ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { id: "bestFinal", children: best.toLocaleString("en-US") }),
        " 分",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { id: "recordTag", children: isRecord ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "new-record", children: "新纪录！" }) : null })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "result-actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn btn--sun", id: "againBtn", onClick: onAgain, children: [
          "再玩一次 ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-arrow", size: 21 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn", id: "homeBtn", onClick: onHome, children: "换个科目" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "answer-stats", "aria-label": "本机学习统计", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "answer-stats-head", children: [
          "我的学习档案 ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "本机保存 · 按用户累计" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "answer-stats-grid", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "answer-stat", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stat-label", children: "今日已答" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stat-num", children: [
              stats.todayAnswered,
              /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "题" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "answer-stat", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stat-label", children: "今日正确率" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stat-num", children: [
              stats.todayAnswered > 0 ? stats.todayAccuracy : "—",
              stats.todayAnswered > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "%" }) : null
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "answer-stat", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stat-label", children: "累计已答" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "stat-num", children: [
              stats.totalAnswered,
              /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: "题" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "answer-stat answer-stat--week", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "stat-label", children: "最近 7 天" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "week-chart", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "week-bars", children: stats.week.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "week-bar" + (d.isToday ? " is-today" : "") + (d.answered ? "" : " is-empty"),
                  title: `${d.key}：${d.answered} 题`,
                  style: { height: Math.max(12, Math.round(d.answered / weekMax * 34)) + "px" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("i", { className: "sr-only", children: [
                    d.answered,
                    " 题"
                  ] })
                },
                d.key
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "week-days", "aria-hidden": "true", children: stats.week.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: d.isToday ? "is-today" : "", children: ["日", "一", "二", "三", "四", "五", "六"][(/* @__PURE__ */ new Date(d.key + "T00:00:00")).getDay()] }, d.key)) })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] }) }) });
}
function inline(escaped) {
  return escaped.replace(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g, (_m, id, label) => {
    const tid = id.trim();
    const text = label && label.trim() ? label.trim() : tid;
    return `<button class="kb-link" data-kb="${tid}">${text}</button>`;
  }).replace(/\*\*([^*]+?)\*\*/g, "<b>$1</b>");
}
function cells(line) {
  const links = [];
  const guarded = line.replace(/\[\[[^\]]*?\]\]/g, (m) => {
    links.push(m);
    return `\0${links.length - 1}\0`;
  });
  return guarded.replace(/^\s*\|/, "").replace(/\|\s*$/, "").split("|").map((c) => c.trim().replace(/\u0000(\d+)\u0000/g, (_m, i) => links[Number(i)] ?? ""));
}
function isDivider(line) {
  return /^\s*\|?[\s:|-]+\|?\s*$/.test(line) && line.includes("-") && line.includes("|");
}
function renderTable(rows) {
  const body = rows.filter((r) => !isDivider(r)).map(cells);
  if (!body.length) return "";
  const [head, ...rest] = body;
  const th = (head ?? []).map((c) => `<th>${inline(c)}</th>`).join("");
  const trs = rest.map((r) => "<tr>" + r.map((c) => `<td>${inline(c)}</td>`).join("") + "</tr>").join("");
  return `<table class="kb-table"><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table>`;
}
function renderKbBody(bodyEscaped) {
  const out = [];
  const lines = bodyEscaped.replace(/\r\n?/g, "\n").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const t = (lines[i] ?? "").trim();
    if (!t) continue;
    if (t.startsWith("|")) {
      const rows = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith("|")) {
        rows.push((lines[i] ?? "").trim());
        i++;
      }
      i--;
      out.push(renderTable(rows));
      continue;
    }
    if (t.startsWith("## ")) out.push(`<h4 class="kb-h4">${inline(t.slice(3))}</h4>`);
    else if (t.startsWith("### ")) out.push(`<h4 class="kb-h4 kb-h5">${inline(t.slice(4))}</h4>`);
    else if (t.startsWith("- ")) out.push(`<div class="kb-li">${inline(t.slice(2))}</div>`);
    else if (t.startsWith("> ")) out.push(`<div class="kb-quote">${inline(t.slice(2))}</div>`);
    else if (t === ">") continue;
    else out.push(`<p class="kb-p">${inline(t)}</p>`);
  }
  return out.join("");
}
const KB_TYPE_LABEL$1 = {
  person: "人物",
  work: "作品",
  book: "典籍",
  idiom: "成语",
  concept: "概念",
  event: "事件",
  place: "地点",
  word: "词语"
};
function KbModal({ node, data, onClose, onNavigate }) {
  const closeRef = reactExports.useRef(null);
  const bodyRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    closeRef.current?.focus();
  }, [node.id]);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    const el2 = bodyRef.current;
    const onClick = (e) => {
      const target = e.target.closest(".kb-link");
      if (target?.dataset.kb) {
        e.preventDefault();
        onNavigate(target.dataset.kb);
      }
    };
    document.addEventListener("keydown", onKey);
    el2?.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      el2?.removeEventListener("click", onClick);
    };
  }, [onClose, onNavigate]);
  const find = (id) => {
    const i = data.indexById[id];
    return typeof i === "number" ? data.nodes[i] ?? null : null;
  };
  const chips = (ids) => (ids ?? []).map((id) => {
    const n = find(id);
    if (!n) return null;
    return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "kb-chip", onClick: () => onNavigate(n.id), children: n.title }, n.id);
  });
  const outChips = chips(node.outlinks);
  const backChips = chips(node.backlinks);
  const countBy = (sources) => {
    const tally = /* @__PURE__ */ new Map();
    for (const s of sources) tally.set(s, (tally.get(s) ?? 0) + 1);
    return [...tally].map(([label, n]) => n > 1 ? `${label} ${n} 题` : label);
  };
  const usedQuestions = countBy(node.usedBy.questions);
  const links = node.links ?? [];
  const usedWords = countBy(node.usedBy.words);
  const meta = [...node.tags];
  for (const a of node.aliases) if (!meta.includes(a)) meta.push(a);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "kb-modal",
      id: "kbModal",
      onClick: (e) => {
        if (e.target === e.currentTarget) onClose();
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kb-panel", role: "dialog", "aria-modal": "true", "aria-labelledby": "kbTitle", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: closeRef, className: "kb-close", id: "kbClose", "aria-label": "关闭知识点卡片", onClick: onClose, children: "×" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kb-head", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kb-kind", id: "kbKind", children: KB_TYPE_LABEL$1[node.type] ?? node.type }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "kb-title", id: "kbTitle", children: node.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "kb-meta", id: "kbMeta", children: meta.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kb-tag", children: t }, t)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kb-scroll", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "kb-body",
              id: "kbBody",
              ref: bodyRef,
              dangerouslySetInnerHTML: { __html: renderKbBody(node.body) }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "kbLinks", children: [
            outChips.some(Boolean) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kb-rel", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kb-rel-label", children: "相关知识点：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "kb-rel-row", children: outChips })
            ] }) : null,
            backChips.some(Boolean) ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kb-rel", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kb-rel-label", children: "反过来指向它的：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "kb-rel-row", children: backChips })
            ] }) : null,
            usedQuestions.length || usedWords.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kb-rel", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kb-rel-label", children: "出现在这些题库：" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "kb-rel-row", children: [...usedQuestions, ...usedWords].map((u, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kb-tag", children: u }, `${u}-${i}`)) })
            ] }) : null,
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kb-rel kb-links", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kb-rel-label", children: "知识链接：" }),
              links.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "kb-link-list", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  className: "kb-ext",
                  href: l.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  title: l.url,
                  children: [
                    l.label,
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kb-ext-arrow", "aria-hidden": "true", children: "↗" })
                  ]
                }
              ) }, l.url)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "kb-none", children: "暂无知识链接" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "kb-foot", id: "kbFoot", children: [
            "知识点 ID：",
            node.id,
            "　·　点蓝色文字或标签，可以继续逛下去"
          ] })
        ] })
      ] })
    }
  );
}
const GRADE_NAMES = {
  1: "一年级",
  2: "二年级",
  3: "三年级",
  4: "四年级",
  5: "五年级",
  6: "六年级"
};
function gradeLabel(grade) {
  return GRADE_NAMES[grade] ?? `${grade}年级`;
}
function gradeOptions(sentences) {
  return [...new Set(sentences.map((s) => s.grade).filter((g) => g !== null))].sort(
    (a, b) => a - b
  );
}
function termCounts(sentences, grade) {
  const counts = { 上: 0, 下: 0 };
  for (const s of sentences) {
    if (grade !== "all" && s.grade !== grade) continue;
    if (s.term === "上" || s.term === "下") counts[s.term]++;
  }
  return counts;
}
function filterSentences(sentences, grade, term) {
  return sentences.filter(
    (s) => (grade === "all" || s.grade === grade) && (term === "all" || s.term === term)
  );
}
function hasSentences(sentences, grade, term) {
  return sentences.some(
    (s) => (grade === "all" || s.grade === grade) && (term === "all" || s.term === term)
  );
}
const SPEAK_TIP = {
  muted: "音效已静音，先打开右上角的小喇叭～",
  "no-voice": "没找到英语语音，换 Chrome 试试～",
  unsupported: "这个浏览器不支持朗读～"
};
const TERMS = ["all", "上", "下"];
function SentenceView({ sentences, speak, onStop, speaking, onBack }) {
  const [grade, setGrade] = reactExports.useState("all");
  const [term, setTerm] = reactExports.useState("all");
  const [index, setIndex] = reactExports.useState(0);
  const [showCn, setShowCn] = reactExports.useState(false);
  const [slow, setSlow] = reactExports.useState(false);
  const [status, setStatus] = reactExports.useState("");
  const grades = reactExports.useMemo(() => gradeOptions(sentences), [sentences]);
  const counts = reactExports.useMemo(() => termCounts(sentences, grade), [sentences, grade]);
  const visible = reactExports.useMemo(() => filterSentences(sentences, grade, term), [sentences, grade, term]);
  const current = visible[index];
  const hasPrev = index > 0;
  const hasNext = index < visible.length - 1;
  const filterName = grade === "all" ? "全部年级" : gradeLabel(grade);
  const termName = term === "all" ? "全册" : term + "册";
  const reset = reactExports.useCallback(() => {
    onStop();
    setIndex(0);
    setShowCn(false);
    setStatus("");
  }, [onStop]);
  const pickGrade = reactExports.useCallback(
    (g) => {
      const nextTerm = g !== "all" && term !== "all" && !hasSentences(sentences, g, term) ? "all" : term;
      setGrade(g);
      setTerm(nextTerm);
      reset();
    },
    [reset, sentences, term]
  );
  const pickTerm = reactExports.useCallback(
    (t) => {
      if (!hasSentences(sentences, grade, t)) return;
      setTerm(t);
      reset();
    },
    [grade, reset, sentences]
  );
  const doSpeak = reactExports.useCallback(
    (asSlow) => {
      if (!current) return;
      setSlow(asSlow);
      const result = speak(current.en, asSlow);
      setStatus(result === "ok" ? asSlow ? "慢速朗读中，跟着读一遍～" : "认真听，注意句尾的语调～" : SPEAK_TIP[result]);
    },
    [current, speak]
  );
  const goTo = reactExports.useCallback(
    (next) => {
      if (next < 0 || next >= visible.length || next === index) return;
      onStop();
      setIndex(next);
      setShowCn(false);
      setStatus("");
    },
    [index, onStop, visible.length]
  );
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "r") {
        e.preventDefault();
        doSpeak(slow);
      } else if (e.key === "ArrowLeft" && hasPrev) {
        e.preventDefault();
        goTo(index - 1);
      } else if (e.key === "ArrowRight" && hasNext) {
        e.preventDefault();
        goTo(index + 1);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [doSpeak, goTo, hasNext, hasPrev, index, slow]);
  reactExports.useEffect(() => () => onStop(), [onStop]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "view view-home sent-view", "aria-labelledby": "sentTitle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sent-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "eyebrow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-volume", solid: true, style: { color: "var(--sky)" } }),
          " 英语 · 句子跟读"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "sent-title", id: "sentTitle", children: "听一句，跟读一句" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "先听完整句子，再点「慢速跟读」一句一句跟着说。" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "sent-back", type: "button", onClick: onBack, children: "返回玩法" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sent-filter", role: "group", "aria-label": "按年级和册别筛选句子", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sent-filter-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sent-filter-label", children: "年级" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sent-filter-pills", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "sent-pill",
              "aria-pressed": grade === "all",
              onClick: () => pickGrade("all"),
              children: "全部"
            }
          ),
          grades.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "sent-pill",
              "aria-pressed": grade === g,
              onClick: () => pickGrade(g),
              children: gradeLabel(g)
            },
            g
          ))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sent-filter-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sent-filter-label", children: "册别" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sent-filter-pills", children: TERMS.map((t) => {
          const count = t === "all" ? void 0 : counts[t];
          const disabled = !hasSentences(sentences, grade, t);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "sent-pill",
              "aria-pressed": term === t,
              disabled,
              onClick: () => pickTerm(t),
              children: [
                t === "all" ? "全册" : t + "册",
                count !== void 0 && count > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: count }) : null
              ]
            },
            t
          );
        }) })
      ] })
    ] }),
    !current ? /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "sent-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "sent-empty", children: "这个组合还没有句子，换个年级或册别试试～" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sent-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tape", "aria-hidden": "true" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "q-meta", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tag tag--subject", children: "英语 · 句子跟读" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tag tag--num", children: [
          index + 1,
          " / ",
          visible.length
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tag tag--fast", children: [
          filterName,
          " · ",
          termName
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "sent-en", id: "sentEn", children: current.en }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sent-actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            className: "sent-speak" + (speaking && !slow ? " speaking" : ""),
            type: "button",
            onClick: () => doSpeak(false),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-volume", size: 17 }),
              "听句子"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            className: "sent-speak sent-speak--slow" + (speaking && slow ? " speaking" : ""),
            type: "button",
            onClick: () => doSpeak(true),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-bolt", solid: true, size: 15 }),
              "慢速跟读"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "sent-toggle", type: "button", onClick: () => setShowCn((v) => !v), children: showCn ? "隐藏中文" : "看中文" })
      ] }),
      showCn ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "sent-cn", id: "sentCn", children: current.cn }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "sent-note", children: [
        "小提示：",
        current.note
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "sent-status", role: "status", "aria-live": "polite", children: status }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sent-nav", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => goTo(index - 1), disabled: !hasPrev, children: "← 上一句" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => goTo(index + 1), disabled: !hasNext, children: "下一句 →" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "sent-keys", children: [
        "按 ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "R" }),
        " 重听 · ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "←" }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { children: "→" }),
        " 换句"
      ] })
    ] })
  ] }) });
}
const PAGE_SIZE = 10;
function topicLabel(topic) {
  return !topic || topic === "all" ? "-" : topic;
}
function timeLabel(ts) {
  const d = new Date(ts);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}
function DayRecordsModal({ day, rounds, onClose }) {
  const closeRef = reactExports.useRef(null);
  const [page, setPage] = reactExports.useState(0);
  const totalPages = Math.max(1, Math.ceil(rounds.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const slice = reactExports.useMemo(
    () => rounds.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE),
    [rounds, safePage]
  );
  reactExports.useEffect(() => {
    closeRef.current?.focus();
  }, []);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const [y, m, d] = day.split("-");
  const dayLabel = y && m && d ? `${Number(m)} 月 ${Number(d)} 日` : day;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "day-modal",
      onClick: (e) => {
        if (e.target === e.currentTarget) onClose();
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "day-panel", role: "dialog", "aria-modal": "true", "aria-labelledby": "dayModalTitle", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: closeRef, className: "day-close", "aria-label": "关闭当天记录", onClick: onClose, children: "×" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "day-head", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "day-kicker", children: "做题记录" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { id: "dayModalTitle", children: dayLabel }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "day-sub", children: [
            "共 ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: rounds.length }),
            " 局 · 每页 ",
            PAGE_SIZE,
            " 条"
          ] })
        ] }),
        rounds.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "day-empty", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "这一天还没有答题记录" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "答完一局后，记录会自动出现在这里" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "day-list", role: "list", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "day-row day-row--head", "aria-hidden": "true", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "学科" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "专题" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "正确/总题数" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "耗时" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "完成时间" })
            ] }),
            slice.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "day-row", role: "listitem", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "day-subject", children: r.subject }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "day-topic", children: topicLabel(r.topic) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "day-count", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: r.correct }),
                "/",
                r.total
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "day-time", children: formatElapsed(r.durationMs) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "day-finished", children: timeLabel(r.completedAt) })
            ] }, r.roundId))
          ] }),
          totalPages > 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "day-pager", "aria-label": "记录分页", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "day-page-btn",
                disabled: safePage === 0,
                onClick: () => setPage(safePage - 1),
                "aria-label": "上一页",
                children: "上一页"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "day-page-num", "aria-live": "polite", children: [
              safePage + 1,
              " / ",
              totalPages
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "day-page-btn",
                disabled: safePage >= totalPages - 1,
                onClick: () => setPage(safePage + 1),
                "aria-label": "下一页",
                children: "下一页"
              }
            )
          ] }) : null
        ] })
      ] })
    }
  );
}
const ATLAS_SUBJECTS = [
  { id: "chinese", label: "语文", color: "var(--coral)", soft: "var(--coral-soft)", glyph: "文", desc: "成语 · 人物 · 作品 · 典籍" },
  { id: "geography", label: "地理", color: "var(--sun-dot, #e0a018)", soft: "var(--sun-soft)", glyph: "地", desc: "中国地理 · 自然 · 人文 · 技术" },
  { id: "english", label: "英语", color: "var(--grape)", soft: "#e7defb", glyph: "A", desc: "时态 · 疑问句 · 情态动词" }
];
const ATLAS_TOPICS = {
  chinese: ["成语", "人物", "作品", "典籍"],
  geography: ["中国地理", "自然地理", "人文地理", "地理技术", "地理总论"],
  english: ["时态", "疑问句", "情态动词", "语法总览"]
};
const KB_TYPE_LABEL = {
  person: "人物",
  work: "作品",
  book: "典籍",
  idiom: "成语",
  concept: "概念",
  event: "事件",
  place: "地点",
  word: "词语"
};
const KB_TYPE_STYLE = {
  person: { bg: "var(--sky-soft)", fg: "#165e7d" },
  work: { bg: "var(--sun-soft)", fg: "#8a5c07" },
  idiom: { bg: "var(--coral-soft)", fg: "#a32e18" },
  book: { bg: "#e7defb", fg: "#5b3d9b" },
  concept: { bg: "var(--mint-soft)", fg: "#1b6b46" }
};
function topicOf(node) {
  if (node.subject === "chinese") {
    const label = KB_TYPE_LABEL[node.type];
    return label && ATLAS_TOPICS.chinese?.includes(label) ? label : "作品";
  }
  if (node.subject === "geography") {
    const tags = node.tags;
    const title = node.title;
    if (tags.includes("中国地理") || /中国|省|市|高原|平原|盆地|山脉|黄河|长江|珠江|青藏|黄土|云贵|内蒙古|塔里木|四川|台湾|海南/.test(title))
      return "中国地理";
    if (tags.includes("人文地理学") || tags.includes("人口") || tags.includes("城市地理")) return "人文地理";
    if (tags.includes("地理信息技术") || tags.includes("3S") || tags.includes("GIS") || tags.includes("地图学") || tags.includes("遥感"))
      return "地理技术";
    if (tags.includes("自然地理学") || tags.includes("地貌学") || tags.includes("气候") || tags.includes("河流") || tags.includes("湖泊") || tags.includes("水文") || tags.includes("地形"))
      return "自然地理";
    return "地理总论";
  }
  if (node.subject === "english") {
    const tags = node.tags;
    if (tags.includes("情态动词") || tags.includes("can")) return "情态动词";
    if (tags.includes("时态") || tags.includes("将来时") || tags.includes("一般现在时") || tags.includes("be动词"))
      return "时态";
    if (tags.includes("疑问句") || tags.includes("疑问词") || tags.includes("what") || tags.includes("where"))
      return "疑问句";
    return "语法总览";
  }
  return "其他";
}
const NOISE_TAGS = /* @__PURE__ */ new Set(["英语", "地理", "语文", "语法", "索引", "四年级", "七年级", "八年级", "九年级"]);
function briefOf(body) {
  const plain = body.replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, "$2").replace(/^\s*#{1,6}[^\n]*/gm, "").replace(/^\s*[-*>]\s?/gm, "").replace(/\n+/g, " ").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  const first = plain.match(/^.{0,52}?[。！？]/);
  return (first ? first[0] : plain.slice(0, 52)).slice(0, 60);
}
function buildAtlasCards(data) {
  return data.nodes.map((node) => ({
    id: node.id,
    title: node.title,
    subject: node.subject,
    type: node.type,
    topic: topicOf(node),
    tags: node.tags.filter((t) => !NOISE_TAGS.has(t)).slice(0, 5),
    brief: briefOf(node.body),
    links: node.outlinks.length + node.backlinks.length,
    used: node.usedBy.questions.length + node.usedBy.words.length,
    node
  }));
}
function cardNo(index) {
  return "No." + String(index + 1).padStart(3, "0");
}
const STORE_KEY = "kb-collected";
const PAGE = 12;
function readCollected() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : []);
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
function writeCollected(ids) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify([...ids]));
  } catch {
  }
}
function AtlasView({ data, onBack, onNavigate }) {
  const cards = reactExports.useMemo(() => buildAtlasCards(data), [data]);
  const [subject, setSubject] = reactExports.useState("chinese");
  const [topic, setTopic] = reactExports.useState("all");
  const [filter, setFilter] = reactExports.useState("all");
  const [sort, setSort] = reactExports.useState("default");
  const [query, setQuery] = reactExports.useState("");
  const [viewMode, setViewMode] = reactExports.useState("grid");
  const [limit, setLimit] = reactExports.useState(PAGE);
  const [collected, setCollected] = reactExports.useState(readCollected);
  const [selected, setSelected] = reactExports.useState(null);
  const searchRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    writeCollected(collected);
  }, [collected]);
  const openerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (selected) openerRef.current = document.activeElement;
  }, [selected]);
  const subjectMeta = ATLAS_SUBJECTS.find((s) => s.id === subject) ?? ATLAS_SUBJECTS[0];
  const subjectCards = reactExports.useMemo(() => cards.filter((c) => c.subject === subject), [cards, subject]);
  const topicTabs = reactExports.useMemo(() => {
    const topics = ATLAS_TOPICS[subject] ?? [];
    return [
      { id: "all", label: "全部专题", count: subjectCards.length },
      ...topics.map((t) => ({
        id: t,
        label: t,
        count: subjectCards.filter((c) => c.topic === t).length
      }))
    ];
  }, [subject, subjectCards]);
  const visible = reactExports.useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = subjectCards.filter((c) => {
      if (topic !== "all" && c.topic !== topic) return false;
      if (filter === "got" && !collected.has(c.id)) return false;
      if (filter === "new" && collected.has(c.id)) return false;
      if (q) {
        const hay = (c.title + " " + c.tags.join(" ") + " " + c.brief).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (sort === "name") list = [...list].sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
    else if (sort === "link") list = [...list].sort((a, b) => b.links - a.links);
    else if (sort === "used") list = [...list].sort((a, b) => b.used - a.used);
    return list;
  }, [subjectCards, topic, filter, query, sort, collected]);
  const shown = visible.slice(0, limit);
  const gotoSubject = (id) => {
    setSubject(id);
    setTopic("all");
    setLimit(PAGE);
  };
  const gotoTopic = (id) => {
    setTopic(id);
    setLimit(PAGE);
  };
  const toggleCollect = (id) => {
    setCollected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const open = (card, trigger) => {
    openerRef.current = trigger;
    setSelected(card.node);
  };
  const close = () => {
    setSelected(null);
    openerRef.current?.focus();
  };
  reactExports.useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selected]);
  const onPickFilter = (m) => {
    setFilter(m);
    setLimit(PAGE);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "view view-atlas", "aria-labelledby": "atlasTitle", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "atlas-wrap", style: { "--atlas-color": subjectMeta.color, "--atlas-soft": subjectMeta.soft }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "atlas-head", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "atlas-head-art", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "atlas-craft", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: "0 0 100 100", role: "img", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 30L8 10l22 12a42 42 0 0 1 40 0L92 10l-8 20a40 40 0 0 1 6 22c0 22-18 34-44 34S2 74 2 52a40 40 0 0 1 14-22z", fill: "#f05436", stroke: "#3a2a22", strokeWidth: "4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M22 34l-6-14 16 9zM78 34l6-14-16 9z", fill: "#ffc53d", stroke: "#3a2a22", strokeWidth: "3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M50 88c14 0 24-8 28-18-8 6-18 9-28 9s-20-3-28-9c4 10 14 18 28 18z", fill: "#fffcf5", stroke: "#3a2a22", strokeWidth: "3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "35", cy: "54", r: "5", fill: "#3a2a22" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "65", cy: "54", r: "5", fill: "#3a2a22" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M43 66q7 7 14 0", fill: "none", stroke: "#3a2a22", strokeWidth: "3.5", strokeLinecap: "round" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "50", cy: "64", r: "3.5", fill: "#3a2a22" })
        ] }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "atlas-head-copy", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "atlas-eyebrow", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-cards", size: 13 }),
            " 我的收藏册"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "atlas-title", id: "atlasTitle", children: [
            "知识",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: "卡册" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "atlas-desc", children: "见过的知识，一张张收进自己的册子。挑一本科目，翻开属于它的专题。" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "atlas-progress",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": cards.length,
              "aria-valuenow": collected.size,
              "aria-label": "知识收集进度",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "atlas-bar", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: `${cards.length ? collected.size / cards.length * 100 : 0}%` } }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "atlas-pnum", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: collected.size }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("i", { children: [
                    " / ",
                    cards.length,
                    " 已收"
                  ] })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "atlas-back btn btn--sm", type: "button", onClick: onBack, children: "← 回工作台" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "atlas-label", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "选一本册子" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "点书脊切换学科" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "atlas-shelf", role: "group", "aria-label": "选择学科", children: ATLAS_SUBJECTS.map((s) => {
        const all = cards.filter((c) => c.subject === s.id);
        const got = all.filter((c) => collected.has(c.id)).length;
        const on = subject === s.id;
        const colorVar = s.color.startsWith("var(") ? s.color : s.color;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "binder",
            style: { "--spine": colorVar, "--spine-soft": s.soft },
            "aria-pressed": on,
            onClick: () => gotoSubject(s.id),
            children: [
              on ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "b-tick", "aria-hidden": "true", children: "✓" }) : null,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "b-ico", "aria-hidden": "true", children: s.glyph }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "b-txt", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "b-name", children: s.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "b-meta", children: [
                  "已收 ",
                  got,
                  " / ",
                  all.length
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "b-count", children: all.length })
            ]
          },
          s.id
        );
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "atlas-topic-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "atlas-lbl", children: "专题" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "atlas-pills", role: "group", "aria-label": `选择${subjectMeta.label}专题`, children: topicTabs.map((t) => {
          const empty = t.count === 0 && t.id !== "all";
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "atlas-pill",
              "aria-pressed": topic === t.id,
              disabled: empty,
              title: empty ? "这个专题还没有卡片" : void 0,
              onClick: () => gotoTopic(t.id),
              children: [
                t.label,
                /* @__PURE__ */ jsxRuntimeExports.jsx("i", { children: t.count })
              ]
            },
            t.id
          );
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "atlas-tools", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "atlas-search", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-search" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: searchRef,
              type: "search",
              value: query,
              onChange: (e) => {
                setQuery(e.target.value);
                setLimit(PAGE);
              },
              placeholder: "搜卡片标题、标签…",
              "aria-label": "搜索知识卡"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "atlas-seg", role: "group", "aria-label": "按收集状态筛选", children: [["all", "全部"], ["got", "已收集"], ["new", "未收集"]].map(([m, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-pressed": filter === m, onClick: () => onPickFilter(m), children: label }, m)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "select",
          {
            className: "atlas-sel",
            value: sort,
            onChange: (e) => setSort(e.target.value),
            "aria-label": "排序方式",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "default", children: "默认顺序" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "name", children: "按名称" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "link", children: "关联最多" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "used", children: "练习最多" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "atlas-view-switch", role: "group", "aria-label": "切换视图", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-pressed": viewMode === "grid", "aria-label": "网格视图", onClick: () => setViewMode("grid"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-grid", size: 16 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-pressed": viewMode === "list", "aria-label": "列表视图", onClick: () => setViewMode("list"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-list", size: 16 }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "atlas-result-line", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "atlas-crumb", children: [
          "现在翻到 ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: subjectMeta.label }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: topic === "all" ? "全部专题" : topic })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "共 ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: visible.length }),
          " 张卡"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `atlas-wall${viewMode === "list" ? " is-list" : ""}`, children: shown.length ? shown.map((c) => {
        const st = KB_TYPE_STYLE[c.type] ?? KB_TYPE_STYLE.concept;
        const isGot = collected.has(c.id);
        const idx = cards.indexOf(c);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "kcard", children: [
          isGot ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kc-stamp", "aria-hidden": "true", children: "已收" }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "kc-main",
              onClick: (e) => open(c, e.currentTarget),
              "aria-label": `查看 ${c.title} 的详情`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "kc-top", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "kbadge", style: { "--bg": st.bg, "--fg": st.fg }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("i", { "aria-hidden": "true" }),
                    KB_TYPE_LABEL[c.type] ?? c.type
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kc-no", children: cardNo(idx) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kc-title", children: c.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kc-brief", children: c.brief }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "kc-tags", children: c.tags.slice(0, 3).map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: t }, t)) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "kc-foot", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "kc-links", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { id: "i-link", size: 13 }),
              " ",
              c.links,
              " 关联 · ",
              c.used,
              " 题"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: `kc-star${isGot ? " is-on" : ""}`,
                "aria-pressed": isGot,
                "aria-label": `${isGot ? "取消收藏" : "收藏"} ${c.title}`,
                onClick: () => toggleCollect(c.id),
                children: "★"
              }
            )
          ] })
        ] }, c.id);
      }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "atlas-empty", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "这个角落还没有卡片" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "换个专题，或把筛选切回「全部」试试" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "atlas-more-wrap", children: visible.length > shown.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "btn btn--sun", type: "button", onClick: () => setLimit((n) => n + PAGE), children: [
        "再看几张 · 还剩 ",
        visible.length - shown.length,
        " ↓"
      ] }) : null }),
      onNavigate ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "atlas-foot-hint", children: [
        "想换点别的？",
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onNavigate("home"), children: "回工作台" }),
        " 挑个玩法继续。"
      ] }) : null
    ] }),
    selected && data ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      KbModal,
      {
        node: selected,
        data,
        onClose: close,
        onNavigate: (id) => {
          const n = findKbNode(data, id);
          if (n) setSelected(n);
        }
      }
    ) : null
  ] });
}
const MOOD_OK = "happy";
const MOOD_NO = "sad";
function reducer(state, action) {
  switch (action.type) {
    case "DATA_WORDS":
      return { ...state, wordData: action.data, wordsReady: !!action.data };
    case "DATA_QUIZ": {
      const categories = action.data?.categories.filter((c) => c.id !== "all") ?? [];
      const stillValid = state.category === "all" || categories.some((c) => c.id === state.category);
      return {
        ...state,
        quizData: action.data,
        quizReady: !!action.data,
        category: stillValid ? state.category : "all"
      };
    }
    case "DATA_KB":
      return { ...state, kbData: action.data, kbReady: !!action.data };
    case "SET_MODE":
      if (action.mode === state.mode) return state;
      if (action.mode === "words" && !state.wordsReady) return state;
      return { ...state, mode: action.mode, subject: "all" };
    case "SET_SUBJECT":
      return { ...state, subject: action.subject, category: "all" };
    case "SET_STAGE":
      return { ...state, stage: action.stage, subject: "all" };
    case "SET_CATEGORY":
      return { ...state, category: action.category };
    case "SET_MUTED":
      return { ...state, muted: action.muted };
    case "SET_MOOD":
      return { ...state, mood: action.mood };
    case "START":
      return {
        ...state,
        view: "play",
        deck: action.deck,
        index: 0,
        score: 0,
        combo: 0,
        maxCombo: 0,
        lives: INITIAL_LIVES,
        correct: 0,
        answered: 0,
        fastCount: 0,
        hints: INITIAL_HINTS,
        skips: INITIAL_SKIPS,
        locked: false,
        eliminated: [],
        nodeStates: [],
        lastChosen: -1,
        lastGain: 0,
        lastFast: false,
        qStart: action.now,
        lastDurationMs: 0,
        roundId: action.roundId,
        gameStart: action.now,
        mood: "think"
      };
    case "CHOOSE": {
      const q = state.deck[state.index];
      if (!q || state.locked) return state;
      if (state.eliminated.includes(action.choice)) return state;
      const ok = action.choice === q.answer;
      const durationMs = Math.max(0, Math.round(action.now - state.qStart));
      const seconds = durationMs / 1e3;
      const fast = ok && isFast(seconds);
      const combo = ok ? state.combo + 1 : 0;
      const gain = ok ? scoreForAnswer(combo, fast) : 0;
      const nodeStates = state.nodeStates.slice();
      nodeStates[state.index] = ok ? "ok" : "no";
      return {
        ...state,
        locked: true,
        lastChosen: action.choice,
        combo,
        maxCombo: Math.max(state.maxCombo, combo),
        correct: state.correct + (ok ? 1 : 0),
        answered: state.answered + 1,
        fastCount: state.fastCount + (fast ? 1 : 0),
        score: state.score + gain,
        lives: state.lives - (ok ? 0 : 1),
        lastGain: gain,
        lastFast: fast,
        lastDurationMs: durationMs,
        nodeStates,
        mood: ok ? MOOD_OK : MOOD_NO
      };
    }
    case "NEXT": {
      if (!state.locked) return state;
      const over = state.lives <= 0 || state.index >= TOTAL - 1;
      if (over) return { ...state, view: "result" };
      return {
        ...state,
        index: state.index + 1,
        locked: false,
        lastChosen: -1,
        eliminated: [],
        lastGain: 0,
        lastFast: false,
        qStart: action.now,
        mood: "think"
      };
    }
    case "REPLACE_CURRENT": {
      if (state.skips <= 0 || state.locked) return state;
      const deck = state.deck.slice();
      deck[state.index] = action.question;
      return {
        ...state,
        deck,
        skips: state.skips - 1,
        locked: false,
        lastChosen: -1,
        eliminated: [],
        qStart: action.now,
        mood: "think"
      };
    }
    case "USE_HINT": {
      if (state.hints <= 0 || state.locked) return state;
      if (state.eliminated.includes(action.slot)) return state;
      return {
        ...state,
        hints: state.hints - 1,
        eliminated: [...state.eliminated, action.slot]
      };
    }
    case "CONSUME_SKIP":
      if (state.skips <= 0 || state.locked) return state;
      return { ...state, skips: state.skips - 1 };
    case "GO_HOME":
      return { ...state, view: "home", mood: "idle" };
    case "OPEN_ATLAS":
      if (!state.kbReady) return state;
      return { ...state, view: "atlas", mood: "idle" };
    case "FINISH":
      return { ...state, view: "result" };
    default:
      return state;
  }
}
const SENTENCES = [
  // >>> 句子库 BEGIN（由 sentences-to-ts.mjs 生成，请勿手改）
  { id: "en-s001", en: "What would you like to eat?", cn: "你想吃什么？", note: "点餐时常用的问句，句尾上扬", grade: null, term: null },
  { id: "en-s002", en: "I'd like a sandwich, please.", cn: "我想要一个三明治，谢谢。", note: "礼貌回答，逗号处稍作停顿", grade: null, term: null },
  { id: "en-s003", en: "Hello! I'm Miss White.", cn: "你好！我是怀特小姐。", note: "三上 Unit 1 Hello：见面自我介绍，语调轻快", grade: 3, term: "上" },
  { id: "en-s004", en: "Hello, I'm Wu Binbin.", cn: "你好，我是吴彬彬。", note: "三上 Unit 1 Hello：自我介绍，名字重读", grade: 3, term: "上" },
  { id: "en-s005", en: "What's your name?", cn: "你叫什么名字？", note: "三上 Unit 1 Hello：询问姓名，句尾升调", grade: 3, term: "上" },
  { id: "en-s006", en: "My name's John.", cn: "我叫约翰。", note: "三上 Unit 1 Hello：回答姓名", grade: 3, term: "上" },
  { id: "en-s007", en: "Goodbye!", cn: "再见！", note: "三上 Unit 1 Hello：告别", grade: 3, term: "上" },
  { id: "en-s008", en: "I have a ruler.", cn: "我有一把尺子。", note: "三上 Unit 1 Hello：文具表达", grade: 3, term: "上" },
  { id: "en-s009", en: "I have an eraser.", cn: "我有一块橡皮。", note: "三上 Unit 1 Hello：注意 an 与 eraser 的连读", grade: 3, term: "上" },
  { id: "en-s010", en: "Good morning, Miss Green.", cn: "早上好，格林小姐。", note: "三上 Unit 2 Colours：上午问候", grade: 3, term: "上" },
  { id: "en-s011", en: "Good afternoon, Mr Jones.", cn: "下午好，琼斯先生。", note: "三上 Unit 2 Colours：下午问候", grade: 3, term: "上" },
  { id: "en-s012", en: "This is Miss Green.", cn: "这是格林小姐。", note: "三上 Unit 2 Colours：介绍他人", grade: 3, term: "上" },
  { id: "en-s013", en: "I see red.", cn: "我看见红色。", note: "三上 Unit 2 Colours：颜色表达，red 重读", grade: 3, term: "上" },
  { id: "en-s014", en: "Show me your pencil.", cn: "给我看看你的铅笔。", note: "三上 Unit 2 Colours：课堂指令", grade: 3, term: "上" },
  { id: "en-s015", en: "Nice to meet you.", cn: "很高兴认识你。", note: "三上 Unit 2 Colours：初次见面问候", grade: 3, term: "上" },
  { id: "en-s016", en: "Look at me!", cn: "看我！", note: "三上 Unit 3 Look at me：引起注意", grade: 3, term: "上" },
  { id: "en-s017", en: "Look at my face.", cn: "看我的脸。", note: "三上 Unit 3 Look at me：身体部位", grade: 3, term: "上" },
  { id: "en-s018", en: "Touch your nose.", cn: "摸摸你的鼻子。", note: "三上 Unit 3 Look at me：课堂指令", grade: 3, term: "上" },
  { id: "en-s019", en: "How are you?", cn: "你好吗？", note: "三上 Unit 3 Look at me：日常问候", grade: 3, term: "上" },
  { id: "en-s020", en: "I'm fine, thank you.", cn: "我很好，谢谢。", note: "三上 Unit 3 Look at me：回应问候，逗号处稍停顿", grade: 3, term: "上" },
  { id: "en-s021", en: "Let's make a puppet!", cn: "我们来做个木偶吧！", note: "三上 Unit 3 Look at me：提议，句尾上扬", grade: 3, term: "上" },
  { id: "en-s022", en: "What's this?", cn: "这是什么？", note: "三上 Unit 4 We love animals：询问动物，句尾升调", grade: 3, term: "上" },
  { id: "en-s023", en: "It's a duck.", cn: "它是一只鸭子。", note: "三上 Unit 4 We love animals：回答", grade: 3, term: "上" },
  { id: "en-s024", en: "Look! I have a rabbit.", cn: "看！我有一只兔子。", note: "三上 Unit 4 We love animals：展示，Look 后稍停顿", grade: 3, term: "上" },
  { id: "en-s025", en: "Act like a monkey.", cn: "学猴子做动作。", note: "三上 Unit 4 We love animals：课堂指令", grade: 3, term: "上" },
  { id: "en-s026", en: "It's a panda.", cn: "它是一只熊猫。", note: "三上 Unit 4 We love animals：回答", grade: 3, term: "上" },
  { id: "en-s027", en: "Wow! It's big!", cn: "哇！它好大！", note: "三上 Unit 4 We love animals：感叹，语气夸张", grade: 3, term: "上" },
  { id: "en-s028", en: "I'd like some juice, please.", cn: "我想要一些果汁，谢谢。", note: "三上 Unit 5 Let's eat：礼貌点餐，逗号处稍停顿", grade: 3, term: "上" },
  { id: "en-s029", en: "Have some bread.", cn: "吃点面包吧。", note: "三上 Unit 5 Let's eat：请对方吃东西", grade: 3, term: "上" },
  { id: "en-s030", en: "I'm hungry!", cn: "我饿了！", note: "三上 Unit 5 Let's eat：表达感受", grade: 3, term: "上" },
  { id: "en-s031", en: "Can I have some water, please?", cn: "我可以喝点水吗？", note: "三上 Unit 5 Let's eat：礼貌请求，句尾升调", grade: 3, term: "上" },
  { id: "en-s032", en: "Here you are.", cn: "给你。", note: "三上 Unit 5 Let's eat：递东西", grade: 3, term: "上" },
  { id: "en-s033", en: "You're welcome.", cn: "不客气。", note: "三上 Unit 5 Let's eat：回应致谢", grade: 3, term: "上" },
  { id: "en-s034", en: "Happy birthday!", cn: "生日快乐！", note: "三上 Unit 6 Happy birthday：生日祝福", grade: 3, term: "上" },
  { id: "en-s035", en: "How old are you?", cn: "你几岁了？", note: "三上 Unit 6 Happy birthday：询问年龄", grade: 3, term: "上" },
  { id: "en-s036", en: "I'm nine years old.", cn: "我九岁了。", note: "三上 Unit 6 Happy birthday：回答年龄", grade: 3, term: "上" },
  { id: "en-s037", en: "How many plates?", cn: "多少个盘子？", note: "三上 Unit 6 Happy birthday：询问数量", grade: 3, term: "上" },
  { id: "en-s038", en: "This one, please.", cn: "请给我这个。", note: "三上 Unit 6 Happy birthday：挑选物品", grade: 3, term: "上" },
  { id: "en-s039", en: "Welcome back to school!", cn: "欢迎回学校！", note: "三下 Unit 1 Welcome back to school：开学问候", grade: 3, term: "下" },
  { id: "en-s040", en: "Where are you from?", cn: "你来自哪里？", note: "三下 Unit 1：询问国籍，句尾降调", grade: 3, term: "下" },
  { id: "en-s041", en: "I'm from the UK.", cn: "我来自英国。", note: "三下 Unit 1：回答国籍", grade: 3, term: "下" },
  { id: "en-s042", en: "We have a new friend today.", cn: "今天我们有一位新朋友。", note: "三下 Unit 1：介绍新同学", grade: 3, term: "下" },
  { id: "en-s043", en: "This is Amy. She's a student.", cn: "这是艾米。她是学生。", note: "三下 Unit 1：介绍他人，两句间稍停顿", grade: 3, term: "下" },
  { id: "en-s044", en: "I'm from Canada.", cn: "我来自加拿大。", note: "三下 Unit 1：回答国籍", grade: 3, term: "下" },
  { id: "en-s045", en: "Who's that man?", cn: "那位男士是谁？", note: "三下 Unit 2 My family：询问人物，句尾降调", grade: 3, term: "下" },
  { id: "en-s046", en: "He's my father.", cn: "他是我爸爸。", note: "三下 Unit 2：回答", grade: 3, term: "下" },
  { id: "en-s047", en: "Who's that woman?", cn: "那位女士是谁？", note: "三下 Unit 2：询问人物", grade: 3, term: "下" },
  { id: "en-s048", en: "She's my mother.", cn: "她是我妈妈。", note: "三下 Unit 2：回答", grade: 3, term: "下" },
  { id: "en-s049", en: "Is she your mother?", cn: "她是你妈妈吗？", note: "三下 Unit 2：一般疑问句，句尾升调", grade: 3, term: "下" },
  { id: "en-s050", en: "Yes, she is.", cn: "是的，她是。", note: "三下 Unit 2：肯定回答", grade: 3, term: "下" },
  { id: "en-s051", en: "No, she isn't.", cn: "不，她不是。", note: "三下 Unit 2：否定回答", grade: 3, term: "下" },
  { id: "en-s052", en: "Look at that monkey.", cn: "看那只猴子。", note: "三下 Unit 3 At the zoo：引起注意", grade: 3, term: "下" },
  { id: "en-s053", en: "It's fat!", cn: "它好胖！", note: "三下 Unit 3：描述动物特征", grade: 3, term: "下" },
  { id: "en-s054", en: "It has a long nose.", cn: "它有一个长鼻子。", note: "三下 Unit 3：描述特征，has 重读", grade: 3, term: "下" },
  { id: "en-s055", en: "It's tall and thin.", cn: "它又高又瘦。", note: "三下 Unit 3：描述特征", grade: 3, term: "下" },
  { id: "en-s056", en: "It has a short tail.", cn: "它有一条短尾巴。", note: "三下 Unit 3：描述特征", grade: 3, term: "下" },
  { id: "en-s057", en: "It's so big!", cn: "它真大！", note: "三下 Unit 3：感叹，so 重读", grade: 3, term: "下" },
  { id: "en-s058", en: "Where is my pencil box?", cn: "我的铅笔盒在哪里？", note: "三下 Unit 4 Where is my car：询问位置", grade: 3, term: "下" },
  { id: "en-s059", en: "It's in your desk.", cn: "它在你的书桌里。", note: "三下 Unit 4：回答位置", grade: 3, term: "下" },
  { id: "en-s060", en: "Is it in your bag?", cn: "它在你的书包里吗？", note: "三下 Unit 4：确认位置，句尾升调", grade: 3, term: "下" },
  { id: "en-s061", en: "Yes, it is.", cn: "是的，它在。", note: "三下 Unit 4：肯定回答", grade: 3, term: "下" },
  { id: "en-s062", en: "No, it isn't.", cn: "不，它不在。", note: "三下 Unit 4：否定回答", grade: 3, term: "下" },
  { id: "en-s063", en: "It's under the chair.", cn: "它在椅子下面。", note: "三下 Unit 4：方位介词 under", grade: 3, term: "下" },
  { id: "en-s064", en: "Have a good time!", cn: "玩得开心！", note: "三下 Unit 4：祝福", grade: 3, term: "下" },
  { id: "en-s065", en: "Do you like oranges?", cn: "你喜欢橙子吗？", note: "三下 Unit 5 Do you like pears：询问喜好，句尾升调", grade: 3, term: "下" },
  { id: "en-s066", en: "Yes, I do.", cn: "是的，我喜欢。", note: "三下 Unit 5：肯定回答", grade: 3, term: "下" },
  { id: "en-s067", en: "No, I don't.", cn: "不，我不喜欢。", note: "三下 Unit 5：否定回答", grade: 3, term: "下" },
  { id: "en-s068", en: "I don't like grapes.", cn: "我不喜欢葡萄。", note: "三下 Unit 5：表达不喜欢", grade: 3, term: "下" },
  { id: "en-s069", en: "What about pears?", cn: "梨呢？", note: "三下 Unit 5：追问，句尾升调", grade: 3, term: "下" },
  { id: "en-s070", en: "I like apples very much.", cn: "我非常喜欢苹果。", note: "三下 Unit 5：表达喜好", grade: 3, term: "下" },
  { id: "en-s071", en: "How many kites can you see?", cn: "你能看见多少只风筝？", note: "三下 Unit 6 How many：询问数量", grade: 3, term: "下" },
  { id: "en-s072", en: "I can see twelve.", cn: "我能看见十二只。", note: "三下 Unit 6：回答数量", grade: 3, term: "下" },
  { id: "en-s073", en: "How many books do you have?", cn: "你有多少本书？", note: "三下 Unit 6：询问数量", grade: 3, term: "下" },
  { id: "en-s074", en: "I have sixteen.", cn: "我有十六本。", note: "三下 Unit 6：回答数量", grade: 3, term: "下" },
  { id: "en-s075", en: "What's in the classroom?", cn: "教室里有什么？", note: "四上 Unit 1 My classroom：询问物品", grade: 4, term: "上" },
  { id: "en-s076", en: "One blackboard, one TV, many desks and chairs.", cn: "一块黑板、一台电视、许多桌椅。", note: "四上 Unit 1：列举物品，逗号处停顿", grade: 4, term: "上" },
  { id: "en-s077", en: "We have a new classroom.", cn: "我们有一间新教室。", note: "四上 Unit 1：介绍", grade: 4, term: "上" },
  { id: "en-s078", en: "Where is it?", cn: "它在哪里？", note: "四上 Unit 1：询问位置", grade: 4, term: "上" },
  { id: "en-s079", en: "It's near the window.", cn: "它在窗户附近。", note: "四上 Unit 1：回答位置", grade: 4, term: "上" },
  { id: "en-s080", en: "What's in your schoolbag?", cn: "你的书包里有什么？", note: "四上 Unit 2 My schoolbag：询问物品", grade: 4, term: "上" },
  { id: "en-s081", en: "An English book, a maths book and three storybooks.", cn: "一本英语书、一本数学书和三本故事书。", note: "四上 Unit 2：列举，and 前稍停顿", grade: 4, term: "上" },
  { id: "en-s082", en: "I have a new schoolbag.", cn: "我有一个新书包。", note: "四上 Unit 2：介绍", grade: 4, term: "上" },
  { id: "en-s083", en: "What colour is it?", cn: "它是什么颜色的？", note: "四上 Unit 2：询问颜色", grade: 4, term: "上" },
  { id: "en-s084", en: "It's black and white.", cn: "它是黑白相间的。", note: "四上 Unit 2：回答颜色", grade: 4, term: "上" },
  { id: "en-s085", en: "I have three storybooks.", cn: "我有三本故事书。", note: "四上 Unit 2：回答数量", grade: 4, term: "上" },
  { id: "en-s086", en: "My friend has short hair.", cn: "我的朋友留着短发。", note: "四上 Unit 3 My friends：描述外貌", grade: 4, term: "上" },
  { id: "en-s087", en: "He's tall and strong.", cn: "他又高又壮。", note: "四上 Unit 3：描述外貌", grade: 4, term: "上" },
  { id: "en-s088", en: "What's his name?", cn: "他叫什么名字？", note: "四上 Unit 3：询问姓名", grade: 4, term: "上" },
  { id: "en-s089", en: "His name is Zhang Peng.", cn: "他叫张鹏。", note: "四上 Unit 3：回答姓名", grade: 4, term: "上" },
  { id: "en-s090", en: "She has long hair and big eyes.", cn: "她有长头发和大眼睛。", note: "四上 Unit 3：描述外貌", grade: 4, term: "上" },
  { id: "en-s091", en: "He likes music.", cn: "他喜欢音乐。", note: "四上 Unit 3：描述爱好，likes 重读", grade: 4, term: "上" },
  { id: "en-s092", en: "Is she in the study?", cn: "她在书房里吗？", note: "四上 Unit 4 My home：确认位置，句尾升调", grade: 4, term: "上" },
  { id: "en-s093", en: "She's in the kitchen.", cn: "她在厨房里。", note: "四上 Unit 4：回答位置", grade: 4, term: "上" },
  { id: "en-s094", en: "Where are the keys?", cn: "钥匙在哪里？", note: "四上 Unit 4：询问位置", grade: 4, term: "上" },
  { id: "en-s095", en: "They're on the table.", cn: "它们在桌子上。", note: "四上 Unit 4：回答位置", grade: 4, term: "上" },
  { id: "en-s096", en: "Are they on the fridge?", cn: "它们在冰箱上吗？", note: "四上 Unit 4：确认位置，句尾升调", grade: 4, term: "上" },
  { id: "en-s097", en: "No, they aren't.", cn: "不，它们不在。", note: "四上 Unit 4：否定回答", grade: 4, term: "上" },
  { id: "en-s098", en: "What would you like?", cn: "你想要吃什么？", note: "四上 Unit 5 Dinner's ready：询问意愿", grade: 4, term: "上" },
  { id: "en-s099", en: "I'd like some soup and bread.", cn: "我想要一些汤和面包。", note: "四上 Unit 5：回答意愿", grade: 4, term: "上" },
  { id: "en-s100", en: "Would you like a knife and fork?", cn: "你想要刀叉吗？", note: "四上 Unit 5：礼貌询问，句尾升调", grade: 4, term: "上" },
  { id: "en-s101", en: "Yes, please.", cn: "好的，谢谢。", note: "四上 Unit 5：接受", grade: 4, term: "上" },
  { id: "en-s102", en: "No, thanks.", cn: "不用了，谢谢。", note: "四上 Unit 5：婉拒", grade: 4, term: "上" },
  { id: "en-s103", en: "Help yourself.", cn: "请自便。", note: "四上 Unit 5：待客用语", grade: 4, term: "上" },
  { id: "en-s104", en: "My family has six people.", cn: "我家有六口人。", note: "四上 Unit 6 Meet my family：介绍家庭", grade: 4, term: "上" },
  { id: "en-s105", en: "Is this your uncle?", cn: "这是你叔叔吗？", note: "四上 Unit 6：确认人物，句尾升调", grade: 4, term: "上" },
  { id: "en-s106", en: "What's your father's job?", cn: "你爸爸是做什么工作的？", note: "四上 Unit 6：询问职业", grade: 4, term: "上" },
  { id: "en-s107", en: "He's a doctor.", cn: "他是一名医生。", note: "四上 Unit 6：回答职业", grade: 4, term: "上" }
  // <<< 句子库 END
];
const isFileProtocol = () => location.protocol === "file:";
async function fetchJson(name) {
  const res = await fetch("./" + name, { cache: "no-store" });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}
async function loadWords() {
  let data = null;
  let source = "";
  try {
    if (window.WORD_BUNDLE) data = normalizeWords(window.WORD_BUNDLE);
  } catch (e) {
    console.warn("[词库] 内嵌副本无效：", e.message);
  }
  if (data) source = "words.bundle.js";
  if (!isFileProtocol()) {
    try {
      data = normalizeWords(await fetchJson("words.json"));
      source = "words.json";
    } catch (e) {
      console.warn("[词库] words.json 加载失败，改用内嵌副本：", e.message);
    }
  }
  if (!data) console.warn("[词库] 没有可用词库，英语词卡入口已停用");
  else console.info(`[词库] 来源 ${source}，${data.words.length} 个单词`);
  return { data, source };
}
async function loadQuiz() {
  let data = null;
  let source = "";
  try {
    if (window.QUIZ_BUNDLE) data = normalizeQuiz(window.QUIZ_BUNDLE);
  } catch (e) {
    console.warn("[语文题库] 内嵌副本无效：", e.message);
  }
  if (data) source = "quiz.bundle.js";
  if (!isFileProtocol()) {
    try {
      data = normalizeQuiz(await fetchJson("quiz.json"));
      source = "quiz.json";
    } catch (e) {
      console.warn("[语文题库] quiz.json 加载失败，改用内嵌副本：", e.message);
    }
  }
  if (!data) console.warn("[语文题库] 没有可用题库，语文专题入口已停用");
  else console.info(`[语文题库] 来源 ${source}，${data.questions.length} 道题`);
  return { data, source };
}
async function loadKnowledge() {
  let data = null;
  let source = "";
  try {
    if (window.KB_BUNDLE) data = normalizeKb(window.KB_BUNDLE);
  } catch (e) {
    console.warn("[知识库] 内嵌副本无效：", e.message);
  }
  if (data) source = "knowledge.bundle.js";
  if (!isFileProtocol()) {
    try {
      data = normalizeKb(await fetchJson("knowledge.json"));
      source = "knowledge.json";
    } catch (e) {
      console.warn("[知识库] knowledge.json 加载失败，改用内嵌副本：", e.message);
    }
  }
  if (!data) console.warn("[知识库] 没有可用知识库，延伸阅读入口已停用");
  else console.info(`[知识库] 来源 ${source}，${data.nodes.length} 个知识点`);
  return { data, source };
}
function useSfx(muted) {
  const ctxRef = reactExports.useRef(null);
  const ac = reactExports.useCallback(() => {
    if (!ctxRef.current) {
      try {
        const AC = window.AudioContext ?? window.webkitAudioContext;
        if (!AC) return null;
        ctxRef.current = new AC();
      } catch {
        return null;
      }
    }
    if (ctxRef.current.state === "suspended") void ctxRef.current.resume();
    return ctxRef.current;
  }, []);
  const tone = reactExports.useCallback(
    (freq, dur, type = "sine", vol = 0.07, delay = 0) => {
      if (muted) return;
      const c = ac();
      if (!c) return;
      const t = c.currentTime + delay;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(1e-4, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + dur + 0.03);
    },
    [ac, muted]
  );
  const sfx = reactExports.useCallback(
    (kind, combo = 0) => {
      if (kind === "click") tone(520, 0.07, "square", 0.045);
      else if (kind === "correct") {
        tone(659, 0.12, "triangle", 0.08, 0);
        tone(880, 0.14, "triangle", 0.075, 0.085);
        tone(1175, 0.2, "triangle", 0.065, 0.17);
        if (combo >= 3) tone(1568, 0.14, "square", 0.035, 0.27);
      } else if (kind === "wrong") {
        tone(250, 0.18, "sine", 0.075, 0);
        tone(185, 0.26, "sine", 0.06, 0.11);
      } else if (kind === "tool") {
        tone(700, 0.08, "sine", 0.05);
        tone(940, 0.09, "sine", 0.04, 0.06);
      } else if (kind === "finish") {
        [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.28, "triangle", 0.07, i * 0.13));
      }
    },
    [tone]
  );
  const unlock = reactExports.useCallback(() => {
    ac();
  }, [ac]);
  return { sfx, unlock };
}
const NOVELTY = /compact|eloquence|novelty|bad news|good news|bahh|albert|zarvox|trinoids|whisper|cellos|deranged|bubbles/;
const NATURAL = /natural|premium|enhanced|neural|siri|google|microsoft|samantha|alex|daniel|karen|aria|zira|allison|ava|susan/;
function enVoiceScore(v) {
  const name = (v.name || "").toLowerCase();
  const lang = (v.lang || "").toLowerCase().replace("_", "-");
  if (!/^en(-|$)/.test(lang)) return -1;
  let s = 25;
  if (lang === "en-us") s += 45;
  else if (lang === "en-gb") s += 20;
  if (v.localService) s += 15;
  if (NATURAL.test(name)) s += 40;
  if (NOVELTY.test(name)) s -= 80;
  return s;
}
function spokenText(raw) {
  let s = String(raw || "").trim();
  s = s.replace(/\bsb\./gi, "somebody").replace(/\bsth\./gi, "something");
  s = s.replace(/\.{2,}|…/g, " ");
  s = s.replace(/[“”"~*#|\/\\_]/g, " ");
  s = s.replace(/\s+/g, " ").replace(/\s+([,.!?;:])/g, "$1").trim();
  return s || String(raw || "").trim();
}
function useSpeech() {
  const [voice, setVoice] = reactExports.useState(null);
  const [speaking, setSpeaking] = reactExports.useState(false);
  const warnedRef = reactExports.useRef(false);
  const seqRef = reactExports.useRef(0);
  const refresh = reactExports.useCallback(() => {
    if (!("speechSynthesis" in window)) return;
    let list = [];
    try {
      list = (speechSynthesis.getVoices() || []).filter((v) => enVoiceScore(v) >= 0);
    } catch {
    }
    if (!list.length) {
      setVoice(null);
      return;
    }
    const best = list.reduce((a, b) => enVoiceScore(b) > enVoiceScore(a) ? b : a, list[0]);
    setVoice(best);
  }, []);
  reactExports.useEffect(() => {
    refresh();
    try {
      if (typeof speechSynthesis.addEventListener === "function") {
        speechSynthesis.addEventListener("voiceschanged", refresh);
        return () => speechSynthesis.removeEventListener("voiceschanged", refresh);
      }
      speechSynthesis.onvoiceschanged = refresh;
      return () => {
        speechSynthesis.onvoiceschanged = null;
      };
    } catch {
      return;
    }
  }, [refresh]);
  const stop = reactExports.useCallback(() => {
    seqRef.current++;
    try {
      if ("speechSynthesis" in window) speechSynthesis.cancel();
    } catch {
    }
    setSpeaking(false);
  }, []);
  const speak = reactExports.useCallback(
    (raw, muted, rate = 0.9) => {
      if (!raw) return "unsupported";
      if (muted) return "muted";
      if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
        return "unsupported";
      }
      if (!voice && !warnedRef.current) {
        warnedRef.current = true;
        return "no-voice";
      }
      try {
        speechSynthesis.cancel();
        if (speechSynthesis.paused) speechSynthesis.resume();
        const u = new SpeechSynthesisUtterance(spokenText(raw));
        if (voice) {
          u.voice = voice;
          u.lang = voice.lang || "en-US";
        } else {
          u.lang = "en-US";
        }
        u.rate = Math.min(1.2, Math.max(0.4, rate));
        u.pitch = 1;
        u.volume = 1;
        const seq = ++seqRef.current;
        u.onstart = () => {
          if (seq === seqRef.current) setSpeaking(true);
        };
        u.onend = u.onerror = () => {
          if (seq === seqRef.current) setSpeaking(false);
        };
        setTimeout(() => {
          if (seq !== seqRef.current) return;
          try {
            speechSynthesis.speak(u);
          } catch {
            setSpeaking(false);
          }
        }, 60);
      } catch {
        return "unsupported";
      }
      return "ok";
    },
    [voice]
  );
  return { speak, stop, speaking, voice };
}
const COLORS = ["#F05436", "#FFC53D", "#2E96C4", "#279A64", "#7B5BC4"];
const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function useFx() {
  const [items, setItems] = reactExports.useState([]);
  const idRef = reactExports.useRef(0);
  const next = () => ++idRef.current;
  const remove = reactExports.useCallback((id) => {
    setItems((list) => list.filter((i) => i.id !== id));
  }, []);
  const burst = reactExports.useCallback((x, y, n = 18) => {
    if (reduceMotion()) return;
    const list = [];
    for (let i = 0; i < n; i++) {
      const ang = Math.PI * 2 * i / n + Math.random() * 0.5;
      const dist = 70 + Math.random() * 130;
      list.push({
        id: next(),
        kind: "particle",
        x,
        y,
        dx: Math.cos(ang) * dist,
        dy: Math.sin(ang) * dist,
        rot: Math.random() * 720 - 360,
        dur: 700 + Math.random() * 500,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape: i % 3 === 0 ? "dot" : i % 3 === 1 ? "bar" : "square"
      });
    }
    setItems((prev) => [...prev, ...list]);
  }, []);
  const floatScore = reactExports.useCallback((text, x, y) => {
    const id = next();
    setItems((prev) => [...prev, { id, kind: "score", x, y, text }]);
  }, []);
  const confettiRain = reactExports.useCallback(() => {
    if (reduceMotion()) return;
    const list = [];
    for (let i = 0; i < 70; i++) {
      list.push({
        id: next(),
        kind: "confetti",
        left: Math.random() * 100,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        dur: 2.4 + Math.random() * 2.2,
        delay: Math.random() * 0.9,
        round: i % 2 === 0
      });
    }
    setItems((prev) => [...prev, ...list]);
  }, []);
  const clear = reactExports.useCallback(() => setItems([]), []);
  return { items, burst, floatScore, confettiRain, clear, remove };
}
const BEST_KEY = "star-quiz-best";
const MUTE_KEY = "star-quiz-muted";
function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}
function writeBest(v) {
  try {
    localStorage.setItem(BEST_KEY, String(v));
  } catch {
  }
}
function readMute() {
  try {
    return localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
}
function writeMute(v) {
  try {
    localStorage.setItem(MUTE_KEY, v ? "1" : "0");
  } catch {
  }
}
const PRAISE_OK = ["太棒啦，答对了！", "漂亮，这题拿下！", "稳稳得分！", "厉害，完全是学霸！", "没错，就是它！"];
const PRAISE_NO = ["差一点点～", "没关系，记住它！", "这题有点小陷阱", "别灰心，继续冲！", "学会啦，下一题更稳！"];
const BUBBLE_OK = ["哇！<b>答对啦～</b>", "<b>好厉害！</b>继续冲！", "星仔给你鼓掌！", "这题<b>稳稳拿下</b>！"];
const BUBBLE_NO = ["<b>别灰心～</b>学会就好！", "星仔陪你<b>再试一次</b>！", "记住它，下回就会啦！"];
const ENCOURAGE = [
  "偷偷告诉你：先读完四个选项再选，更稳哦～",
  "遇到不会的题，用「去掉一个错误答案」道具呀！",
  "连击越高，加分越多，稳住别急～",
  "答错也没关系，星仔会讲给你听的！",
  "8 秒内答完还有闪电加分，但想清楚更重要～",
  "你已经比昨天的自己更厉害啦！"
];
const MODE_HINT = {
  quiz: "五大板块混着来，答对收星星～",
  words: "按学级 / 教材分册背单词，答完翻开释义与出处～",
  sentences: "点小喇叭听整句，再切慢速跟着读～"
};
const MODE_SPEECH = {
  quiz: "嗨！我是星仔，<br>一起出发吧～",
  words: "一起背单词吧！<br><b>点小喇叭能听发音～</b>",
  sentences: "一起读句子吧！<br><b>慢速一点更好跟哦～</b>"
};
function App() {
  const [state, dispatch] = reactExports.useReducer(reducer, void 0, () => {
    const s = initialState();
    s.muted = readMute();
    return s;
  });
  const [best, setBest] = reactExports.useState(readBest);
  const [isRecord, setIsRecord] = reactExports.useState(false);
  const [elapsedMs2, setElapsedMs] = reactExports.useState(0);
  const [progress, setProgress] = reactExports.useState(() => summarize());
  const [answerStats, setAnswerStats] = reactExports.useState(emptyAnswerStats);
  const [answerRecords, setAnswerRecords] = reactExports.useState([]);
  const [pickedDay, setPickedDay] = reactExports.useState(null);
  const [speechText, setSpeechText] = reactExports.useState(MODE_SPEECH.quiz);
  const [bubble, setBubble] = reactExports.useState("星仔在给你加油！<br><b>仔细读题哦～</b>");
  const [feedbackTitle, setFeedbackTitle] = reactExports.useState("");
  const [fastOver, setFastOver] = reactExports.useState(false);
  const [kbNode, setKbNode] = reactExports.useState(null);
  const [scorePulse, setScorePulse] = reactExports.useState(0);
  const [livesHit, setLivesHit] = reactExports.useState(false);
  const { sfx, unlock } = useSfx(state.muted);
  const { speak, stop, speaking } = useSpeech();
  const { items, burst, floatScore, confettiRain, remove } = useFx();
  const fastTimer = reactExports.useRef(null);
  const prevLocked = reactExports.useRef(false);
  const lastAnsweredForDb = reactExports.useRef(0);
  const refreshStats = reactExports.useCallback(async () => {
    const rows = await getAnswers();
    setAnswerRecords(rows);
    setAnswerStats(summarizeAnswers(rows));
  }, []);
  reactExports.useEffect(() => {
    void refreshStats();
  }, [refreshStats]);
  reactExports.useEffect(() => {
    let alive = true;
    void (async () => {
      const [q, w, k] = await Promise.all([loadQuiz(), loadWords(), loadKnowledge()]);
      if (!alive) return;
      dispatch({ type: "DATA_QUIZ", data: q.data });
      dispatch({ type: "DATA_WORDS", data: w.data });
      dispatch({ type: "DATA_KB", data: k.data });
    })();
    return () => {
      alive = false;
    };
  }, []);
  reactExports.useEffect(() => {
    if (fastTimer.current) window.clearTimeout(fastTimer.current);
    setFastOver(false);
    if (state.view !== "play" || state.locked) return;
    fastTimer.current = window.setTimeout(() => setFastOver(true), 8e3);
    return () => {
      if (fastTimer.current) window.clearTimeout(fastTimer.current);
    };
  }, [state.view, state.index, state.locked]);
  const buildPool = reactExports.useMemo(() => {
    return () => {
      if (state.mode === "words") {
        return wordSources(state.wordData, {
          stage: state.stage,
          topic: state.subject,
          qmode: WORD_QMODE,
          total: TOTAL
        });
      }
      const bank = bankSources(BANK);
      const quiz = state.quizReady ? quizSources(state.quizData, state.category) : [];
      if (state.subject === "语文") return quizSources(sliceQuizBySubject(state.quizData, "语文"), state.category);
      if (state.subject === "英语") return quizSources(sliceQuizBySubject(state.quizData, "英语"), state.category);
      if (state.subject === "all") return bank.concat(quiz);
      return bankSources(filterBankByTopic(BANK, state.subject, state.category));
    };
  }, [state.mode, state.stage, state.subject, state.category, state.wordData, state.quizData, state.quizReady]);
  const currentQ = state.deck[state.index];
  const stageTabs = reactExports.useMemo(() => {
    const d = state.wordData;
    if (!d) return [];
    const count = (id) => id === "all" ? d.words.length : d.words.filter((w) => w.stage === id).length;
    return [{ id: "all", label: "全部学级", count: d.words.length }].concat(
      (d.stages ?? []).map((s) => ({ id: s.id, label: s.label, count: count(s.id) }))
    );
  }, [state.wordData]);
  const categoryTabs = reactExports.useMemo(() => {
    const builtin = bankTopicTabs(BANK, state.subject);
    if (builtin.length) return builtin;
    const d = sliceQuizBySubject(state.quizData, state.subject === "英语" ? "英语" : "语文");
    if (!d || !d.questions.length) return [];
    const count = (id) => id === "all" ? d.questions.length : d.questions.filter((q) => q.category === id).length;
    return [{ id: "all", label: "全部专题", count: d.questions.length }].concat(
      (d.categories ?? []).map((c) => ({ id: c.id, label: c.label, count: count(c.id) }))
    );
  }, [state.quizData, state.subject]);
  const subjects = reactExports.useMemo(() => {
    if (state.mode !== "words") return SUBJECTS;
    const d = state.wordData;
    if (!d) return [];
    const list = [
      {
        id: "all",
        label: state.stage === "all" ? "全部单词" : "本学级全部",
        color: "#F05436"
      }
    ];
    const topics = (d.topics ?? []).filter((t) => state.stage === "all" || t.stage === state.stage).slice().sort((a, b) => (a.order || 0) - (b.order || 0) || String(a.label).localeCompare(String(b.label), "zh"));
    for (const t of topics) list.push({ id: t.id, label: t.label, color: t.color });
    return list;
  }, [state.mode, state.stage, state.wordData]);
  const pickLabel = reactExports.useMemo(() => {
    if (state.mode === "words") {
      if (state.stage === "all") return "想背哪一册 / 哪一组单词？";
      if (state.stage === "theme") return "选一组主题词，开始背单词：";
      return "选一册（或全部）开始背单词：";
    }
    if ((state.subject === "语文" || state.subject === "英语") && state.quizReady) {
      return `想挑战${state.subject}的哪个专题？`;
    }
    return "今天想挑战哪一科？";
  }, [state.mode, state.stage, state.subject, state.quizReady]);
  const wordDetail = reactExports.useMemo(() => {
    const w = currentQ?.word;
    if (!w || !state.wordData) return "";
    const book = (state.wordData.books ?? []).find((b) => b.id === w.book);
    const topic = (state.wordData.topics ?? []).find((t) => t.id === w.topic);
    const src = book ? book.title + (w.unitTitle ? " · " + w.unitTitle : "") : "趣味主题 · " + (topic?.label ?? "词卡");
    const gloss = (w.gloss || "").trim();
    const detail = [];
    if (w.example) detail.push(w.example + (w.exampleCn ? "  —— " + w.exampleCn : ""));
    if (gloss && gloss !== w.meaning) detail.push("完整释义：" + (gloss.length > 56 ? gloss.slice(0, 56) + "…" : gloss));
    detail.push("出处：" + src + (w.alsoIn && w.alsoIn.length ? "（另见于 " + w.alsoIn.length + " 册）" : ""));
    return detail.join("\n");
  }, [currentQ, state.wordData]);
  const feedbackTipHtml = reactExports.useMemo(() => {
    const q = currentQ;
    if (!q || !state.locked) return "";
    const reward = (state.lastFast ? " ⚡<b>闪电奖励 +30</b>" : "") + (state.combo >= 2 ? "　🔥<b>连击 x" + state.combo + "</b>" : "");
    if (q.type === "word") {
      return state.lastGain > 0 ? reward : "<b>正确答案：</b>" + "ABCD".charAt(q.answer) + reward;
    }
    return state.lastGain > 0 ? "<b>原来如此：</b>" + q.tip + reward : "<b>正确答案：</b>" + "ABCD".charAt(q.answer) + "．" + esc(q.options[q.answer]) + "<br><b>原来如此：</b>" + q.tip;
  }, [currentQ, state.locked, state.lastFast, state.combo, state.lastGain]);
  const kbNodes = reactExports.useMemo(() => {
    const q = currentQ;
    if (!q || !state.kbReady || !q.kb?.length) return [];
    return q.kb.map((id) => findKbNode(state.kbData, id)).filter((n) => !!n);
  }, [currentQ, state.kbReady, state.kbData]);
  reactExports.useEffect(() => {
    if (state.locked && !prevLocked.current) {
      const ok = state.lastGain > 0;
      if (ok) {
        sfx("correct", state.combo);
        burst(window.innerWidth * 0.62, window.innerHeight * 0.22, 18);
        floatScore("+" + state.lastGain, window.innerWidth * 0.58, window.innerHeight * 0.2);
        setBubble(pick(BUBBLE_OK) ?? BUBBLE_OK[0]);
      } else {
        sfx("wrong");
        setLivesHit(true);
        window.setTimeout(() => setLivesHit(false), 420);
        setBubble(pick(BUBBLE_NO) ?? BUBBLE_NO[0]);
      }
      setFeedbackTitle(pick(ok ? PRAISE_OK : PRAISE_NO) ?? "");
      setScorePulse((n) => n + 1);
    }
    prevLocked.current = state.locked;
  }, [state.locked, state.lastGain, state.combo, sfx, burst, floatScore]);
  reactExports.useEffect(() => {
    const answered = state.answered;
    if (answered === 0) {
      lastAnsweredForDb.current = 0;
      return;
    }
    if (answered <= lastAnsweredForDb.current) return;
    lastAnsweredForDb.current = answered;
    const ok = state.nodeStates[state.index] === "ok";
    void saveAnswer({
      subject: state.subject,
      topic: state.category,
      result: ok ? "correct" : "wrong",
      durationMs: state.lastDurationMs,
      score: state.lastGain,
      roundId: state.roundId
    }).then(refreshStats);
  }, [
    state.answered,
    state.index,
    state.nodeStates,
    state.subject,
    state.category,
    state.lastDurationMs,
    state.lastGain,
    refreshStats
  ]);
  reactExports.useEffect(() => {
    if (state.view !== "result") return;
    stop();
    setElapsedMs(Math.max(1, Math.round(performance.now() - state.gameStart)));
    const prev = readBest();
    const record = state.score > prev;
    setIsRecord(record);
    if (record) writeBest(state.score);
    setBest(Math.max(prev, state.score));
    recordRound(state.correct, state.answered, state.maxCombo);
    setProgress(summarize());
    sfx("finish");
    window.setTimeout(confettiRain, 180);
  }, [state.view]);
  const startGame = () => {
    if (state.mode === "words" && !state.wordsReady) return;
    const deck = makeDeck(buildPool, { total: TOTAL });
    if (!deck.length) return;
    unlock();
    sfx("click");
    setElapsedMs(0);
    setIsRecord(false);
    prevLocked.current = false;
    dispatch({ type: "START", deck, now: performance.now(), roundId: uuid() });
    setBubble("星仔在给你加油！<br><b>仔细读题哦～</b>");
  };
  const choose = (i) => {
    sfx("click");
    dispatch({ type: "CHOOSE", choice: i, now: performance.now() });
  };
  const nextQuestion = () => {
    sfx("click");
    dispatch({ type: "NEXT", now: performance.now() });
  };
  const useHintAction = () => {
    const q = currentQ;
    if (!q || state.hints <= 0 || state.locked) return;
    const wrong = [0, 1, 2, 3].filter((i) => i !== q.answer && !state.eliminated.includes(i));
    const slot = pick(wrong);
    if (slot == null) return;
    sfx("tool");
    dispatch({ type: "USE_HINT", slot });
    setBubble("用掉一个提示～<br><b>剩下三个里选！</b>");
  };
  const useSkipAction = () => {
    if (state.skips <= 0 || state.locked || !currentQ) return;
    const used = new Set(state.deck.map((d) => d.key || d.q));
    const all = buildPool();
    const src = pickReplacement(all, used, currentQ.key || currentQ.q);
    if (!src) return;
    sfx("tool");
    const prevSlot = state.index > 0 ? state.deck[state.index - 1]?.answer ?? -1 : -1;
    const q = makeQuestion(src, prevSlot);
    dispatch({ type: "REPLACE_CURRENT", question: q, now: performance.now() });
  };
  const goHome = () => {
    sfx("click");
    stop();
    dispatch({ type: "GO_HOME" });
    setSpeechText(MODE_SPEECH[state.mode]);
    setProgress(summarize());
  };
  const toggleMute = () => {
    const m = !state.muted;
    dispatch({ type: "SET_MUTED", muted: m });
    writeMute(m);
    if (!m) sfx("click");
  };
  const speakCurrent = () => {
    const w = currentQ?.word;
    if (!w) return;
    const r = speak(w.word, state.muted);
    if (r !== "ok") {
      setBubble(
        r === "muted" ? "音效已静音，<b>先打开右上角的小喇叭</b>～" : r === "no-voice" ? "没找到英语语音，<b>换 Chrome</b> 试试～" : "这个浏览器不支持朗读～"
      );
    }
  };
  const speakSentence = (text, slow) => speak(text, state.muted, slow ? 0.68 : 0.92);
  const pokeMascot = () => {
    setSpeechText(pick(ENCOURAGE) ?? ENCOURAGE[0]);
    sfx("click");
  };
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "escape" && kbNode) {
        e.preventDefault();
        setKbNode(null);
        return;
      }
      if (state.view === "home") {
        if (state.mode === "sentences") return;
        if (k === "enter" && !(document.activeElement instanceof HTMLButtonElement)) {
          e.preventDefault();
          startGame();
        }
        return;
      }
      if (state.view === "play") {
        const wc = document.getElementById("wordCard");
        const wcMode = wc?.dataset.qmode;
        if (k === "r" && wc && (wcMode !== "cn2en" || wc.classList.contains("revealed"))) {
          e.preventDefault();
          speakCurrent();
          return;
        }
        if (!state.locked && ["1", "2", "3", "4"].includes(k)) {
          e.preventDefault();
          choose(Number(k) - 1);
          return;
        }
        if (!state.locked && ["a", "b", "c", "d"].includes(k)) {
          e.preventDefault();
          choose("abcd".indexOf(k));
          return;
        }
        if (!state.locked && k === "h") {
          e.preventDefault();
          useHintAction();
          return;
        }
        if (!state.locked && k === "s") {
          e.preventDefault();
          useSkipAction();
          return;
        }
        if (state.locked && (k === "enter" || k === " ")) {
          e.preventDefault();
          nextQuestion();
          return;
        }
      }
      if (state.view === "result" && k === "enter" && !(document.activeElement instanceof HTMLButtonElement)) {
        e.preventDefault();
        startGame();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [state.view, state.locked, state.deck, state.index, kbNode, state.muted, currentQ]);
  reactExports.useEffect(() => {
    document.body.dataset.view = state.view;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [state.view]);
  const homeProgress = reactExports.useMemo(
    () => ({
      todayAnswered: answerStats.todayAnswered,
      todayCorrect: answerStats.todayCorrect,
      todayAccuracy: answerStats.todayAccuracy,
      streak: answerStats.streak,
      maxCombo: progress.maxCombo,
      week: answerStats.week,
      activeDays: answerStats.totalAnswered > 0 ? answerStats.week.filter((d) => d.answered > 0).length : 0
    }),
    [answerStats, progress.maxCombo]
  );
  const modeHint = state.mode === "words" && !state.wordsReady ? "词库没找到：请检查 words.json，或运行 node build-words.mjs 生成副本。" : MODE_HINT[state.mode];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(IconSprite, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TopBar, { best, muted: state.muted, onToggleMute: toggleMute }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { children: [
      state.view === "atlas" && state.kbData ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        AtlasView,
        {
          data: state.kbData,
          onBack: () => {
            sfx("click");
            dispatch({ type: "GO_HOME" });
            setSpeechText(MODE_SPEECH[state.mode]);
            setProgress(summarize());
          }
        }
      ) : state.mode === "sentences" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        SentenceView,
        {
          sentences: SENTENCES,
          speak: speakSentence,
          onStop: stop,
          speaking,
          onBack: () => {
            sfx("click");
            stop();
            dispatch({ type: "SET_MODE", mode: "quiz" });
            setSpeechText(MODE_SPEECH.quiz);
          }
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        HomeView,
        {
          state,
          speech: speechText,
          subjects,
          stages: stageTabs,
          categories: categoryTabs,
          pickLabel,
          modeHint,
          progress: homeProgress,
          totals: {
            quiz: state.quizData?.questions.length ?? 0,
            words: state.wordData?.words.length ?? 0,
            sentences: SENTENCES.length,
            kb: state.kbData?.nodes.length ?? 0
          },
          onSwitchMode: (m) => {
            dispatch({ type: "SET_MODE", mode: m });
            setSpeechText(MODE_SPEECH[m]);
            sfx("click");
          },
          onPickStage: (id) => {
            dispatch({ type: "SET_STAGE", stage: id });
            sfx("click");
          },
          onPickCategory: (id) => {
            dispatch({ type: "SET_CATEGORY", category: id });
            sfx("click");
          },
          onPickSubject: (id) => {
            dispatch({ type: "SET_SUBJECT", subject: id });
            sfx("click");
          },
          onStart: startGame,
          onPokeMascot: pokeMascot,
          onOpenKb: () => {
            sfx("click");
            if (!state.kbReady) {
              setSpeechText("知识卡册还在<strong>加载</strong>，<br>稍等一下下～");
              return;
            }
            dispatch({ type: "OPEN_ATLAS" });
          },
          onPickDay: (day) => {
            sfx("click");
            setPickedDay(day);
          }
        }
      ),
      state.deck.length ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        PlayView,
        {
          state,
          bubbleHtml: bubble,
          onChoose: choose,
          onNext: nextQuestion,
          onHint: useHintAction,
          onSkip: useSkipAction,
          onSpeak: speakCurrent,
          onOpenKb: (id) => {
            const n = findKbNode(state.kbData, id);
            if (n) setKbNode(n);
          },
          onPokeMascot: () => {
            setBubble(pick(ENCOURAGE) ?? ENCOURAGE[0]);
            sfx("click");
          },
          speaking,
          wordDetail,
          feedbackTitle,
          feedbackTipHtml,
          kbNodes,
          fastWindowOver: fastOver,
          scorePulseKey: scorePulse,
          livesHit
        }
      ) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ResultView,
        {
          state,
          elapsedMs: elapsedMs2,
          best,
          isRecord,
          stats: answerStats,
          onAgain: startGame,
          onHome: goHome
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "fx-layer", "aria-hidden": "true", children: items.map((it) => {
      if (it.kind === "particle") {
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "i",
          {
            className: "particle",
            style: {
              left: it.x,
              top: it.y,
              background: it.color,
              borderRadius: it.shape === "dot" ? "50%" : it.shape === "bar" ? "2px" : "0",
              width: it.shape === "bar" ? 8 : 12,
              height: it.shape === "bar" ? 16 : 12,
              ["--dx"]: `${it.dx}px`,
              ["--dy"]: `${it.dy}px`,
              ["--rot"]: `${it.rot}deg`,
              ["--pd"]: `${it.dur}ms`
            },
            onAnimationEnd: () => remove(it.id)
          },
          it.id
        );
      }
      if (it.kind === "score") {
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "floaty-score",
            style: { left: it.x, top: it.y },
            onAnimationEnd: () => remove(it.id),
            children: it.text
          },
          it.id
        );
      }
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        "i",
        {
          className: "confetti",
          style: {
            left: `${it.left}vw`,
            background: it.color,
            borderRadius: it.round ? "50%" : "0",
            ["--cd"]: `${it.dur}s`,
            animationDelay: `${it.delay}s`
          },
          onAnimationEnd: () => remove(it.id)
        },
        it.id
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "live", className: "sr-only", "aria-live": "polite" }),
    kbNode && state.kbData ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      KbModal,
      {
        node: kbNode,
        data: state.kbData,
        onClose: () => setKbNode(null),
        onNavigate: (id) => {
          const n = findKbNode(state.kbData, id);
          if (n) setKbNode(n);
        }
      }
    ) : null,
    pickedDay ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      DayRecordsModal,
      {
        day: pickedDay,
        rounds: roundsForDay(answerRecords, pickedDay),
        onClose: () => setPickedDay(null)
      }
    ) : null
  ] });
}
const el = document.getElementById("root");
if (!el) throw new Error("找不到 #root 挂载点");
clientExports.createRoot(el).render(
  /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) })
);
//# sourceMappingURL=app.js.map
