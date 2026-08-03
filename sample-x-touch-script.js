/**
 * Script configuration – edit the following options to match your preferences
 */
var CONFIGURATION = {
  /**
   * If you have an extender unit, change this option to either `["extender", "main"]` (if your
   * extender is placed on the left side of the main unit) or `["main", "extender"]` (if the
   * extender is on the right side).
   *
   * You can also specify an arbitrary combination of "main" and "extender" devices here, including
   * multiple main and multiple extender devices. The order of the list below should match the order
   * of the devices on your desk from left to right. The port setup in the "Add MIDI Controller
   * Surface" dialog reflects this order for input and output ports, i.e., the first input and the
   * first output port belong to the leftmost device while the last input and the last output port
   * belong to the rightmost device.
   */
  devices: ["main"],

  /**
   * Whether touching a channel's fader will select the channel ("Auto Select"). Replace `true` with
   * `false` below to disable auto selection.
   */
  enableAutoSelect: true,

  /**
   * By default, the main fader is mapped to the first output channel's volume. If you use the
   * Control Room, you can map the main fader to the control room level instead by replacing `false`
   * with `true` below.
   */
  mapMainFaderToControlRoom: false,

  /**
   * In old Cubase versions, pushing an encoder in the PAN encoder assignment used to reset the
   * panner to "center" instead of toggling "Monitor Active". By default, this script restores this
   * behavior, i.e. pressing push encoders resets channel panners.
   *
   * Set this config option to `false` to make encoder pushes in PAN mode toggle a channel's monitor
   * mode. In that case, you can still shift-press encoders to reset panners.
   */
  resetPanOnEncoderPush: true,

  /**
   * The flags below control which channel types will be visible (i.e. mapped) on your device(s).
   * For each channel type,
   *
   *  * `true` means the corresponding channel type will be visible on your device(s).
   *  * `false` means the corresponding channel type will be hidden on your device(s).
   *
   * By default, all channels except input and output channels are visible, like in the
   * Cubase-builtin Mackie Control mapping. Feel free to change the flags below to your liking.
   */
  channelVisibility: {
    audio: true,
    instrument: true,
    sampler: true,
    midi: true,
    fx: true,
    group: true,
    vca: true,
    input: false,
    output: false,
  },

  /**
   * The way scribble strip display colors are determined. Set this to
   *
   *  * `"encoders"` to make scribble strip displays pick up colors from encoders, i.e., each
   *    display uses the track color of the channel its encoder value belongs to. When an encoder is
   *    unassigned, its scribble strip falls back to the corresponding mixer channel's color.
   *
   *  * `"channels"` to makes scribble strips ignore encoder colors and always use their channels'
   *    track colors instead. When a channel is unassigned but its encoder is assigned, the display
   *    will be lit white anyway.
   *
   *  * `"none"` to disable display color management. In that case, scribble strip displays will
   *    always be white unless a display's channel and encoder is unassigned, in which case the
   *    display will revert to black.
   */
displayColorMode: "channels",
  /**
   * You can flip the scribble strip rows back and forth via "Shift + Display Name/Value". If you
   * would like to change the default order (the one the script is initialized with), set this
   * option to `true`.
   */
  flipDisplayRowsByDefault: false,

  /**
   * Set this option to `true` if you want the jog wheel to move the cursor in zoom mode too
   * (instead of zooming in and out).
   */
  disableJogWheelZoom: false,

  /**
   * If you set this option to `true`, the channel left/right buttons will be mapped to navigate
   * encoder parameter pages by default, and only move the mixer channels while Shift is held – just
   * like Cubase's default Mackie Control integration does.
   */
  mapChannelButtonsToParameterPageNavigation: false,
};
"use strict";
function _arrayLikeToArray(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _arrayWithHoles(arr) {
    if (Array.isArray(arr)) return arr;
}
function _arrayWithoutHoles(arr) {
    if (Array.isArray(arr)) return _arrayLikeToArray(arr);
}
function _assertThisInitialized(self1) {
    if (self1 === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self1;
}
function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
    }
}
function _defineProperties(target, props) {
    for(var i = 0; i < props.length; i++){
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor) descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
    }
}
function _createClass(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
}
function _defineProperty(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _getPrototypeOf(o) {
    _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) {
        return o.__proto__ || Object.getPrototypeOf(o);
    };
    return _getPrototypeOf(o);
}
function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, {
        constructor: {
            value: subClass,
            writable: true,
            configurable: true
        }
    });
    if (superClass) _setPrototypeOf(subClass, superClass);
}
function _instanceof(left, right) {
    if (right != null && typeof Symbol !== "undefined" && right[Symbol.hasInstance]) {
        return !!right[Symbol.hasInstance](left);
    } else {
        return left instanceof right;
    }
}
function _iterableToArray(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
function _iterableToArrayLimit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _objectSpread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _defineProperty(target, key, source[key]);
        });
    }
    return target;
}
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _objectSpreadProps(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}
function _possibleConstructorReturn(self1, call) {
    if (call && (_typeof(call) === "object" || typeof call === "function")) {
        return call;
    }
    return _assertThisInitialized(self1);
}
function _setPrototypeOf(o, p) {
    _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) {
        o.__proto__ = p;
        return o;
    };
    return _setPrototypeOf(o, p);
}
function _slicedToArray(arr, i) {
    return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
}
function _toConsumableArray(arr) {
    return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread();
}
var _typeof = function(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
};
function _unsupportedIterableToArray(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _arrayLikeToArray(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
}
function _isNativeReflectConstruct() {
    if (typeof Reflect === "undefined" || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if (typeof Proxy === "function") return true;
    try {
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
        return true;
    } catch (e) {
        return false;
    }
}
function _createSuper(Derived) {
    var hasNativeReflectConstruct = _isNativeReflectConstruct();
    return function _createSuperInternal() {
        var Super = _getPrototypeOf(Derived), result;
        if (hasNativeReflectConstruct) {
            var NewTarget = _getPrototypeOf(this).constructor;
            result = Reflect.construct(Super, arguments, NewTarget);
        } else {
            result = Super.apply(this, arguments);
        }
        return _possibleConstructorReturn(this, result);
    };
}
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = function(cb, mod) {
    return function __require() {
        return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = {
            exports: {}
        }).exports, mod), mod.exports;
    };
};
var __copyProps = function(to, from, except, desc) {
    if (from && typeof from === "object" || typeof from === "function") {
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            var _loop = function() {
                var key = _step.value;
                if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
                    get: function() {
                        return from[key];
                    },
                    enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
                });
            };
            for(var _iterator = __getOwnPropNames(from)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true)_loop();
        } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
        } finally{
            try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                }
            } finally{
                if (_didIteratorError) {
                    throw _iteratorError;
                }
            }
        }
    }
    return to;
};
var __toESM = function(mod, isNodeMode, target) {
    return target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(// If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
        value: mod,
        enumerable: true
    }) : target, mod);
};
// node_modules/core-js/internals/fails.js
var require_fails = __commonJS({
    "node_modules/core-js/internals/fails.js": function(exports, module2) {
        "use strict";
        module2.exports = function(exec) {
            try {
                return !!exec();
            } catch (error) {
                return true;
            }
        };
    }
});
// node_modules/core-js/internals/function-bind-native.js
var require_function_bind_native = __commonJS({
    "node_modules/core-js/internals/function-bind-native.js": function(exports, module2) {
        "use strict";
        var fails = require_fails();
        module2.exports = !fails(function() {
            var test = (function() {}).bind();
            return typeof test != "function" || test.hasOwnProperty("prototype");
        });
    }
});
// node_modules/core-js/internals/function-uncurry-this.js
var require_function_uncurry_this = __commonJS({
    "node_modules/core-js/internals/function-uncurry-this.js": function(exports, module2) {
        "use strict";
        var NATIVE_BIND = require_function_bind_native();
        var FunctionPrototype = Function.prototype;
        var call = FunctionPrototype.call;
        var uncurryThisWithBind = NATIVE_BIND && FunctionPrototype.bind.bind(call, call);
        module2.exports = NATIVE_BIND ? uncurryThisWithBind : function(fn) {
            return function() {
                return call.apply(fn, arguments);
            };
        };
    }
});
// node_modules/core-js/internals/classof-raw.js
var require_classof_raw = __commonJS({
    "node_modules/core-js/internals/classof-raw.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var toString = uncurryThis({}.toString);
        var stringSlice = uncurryThis("".slice);
        module2.exports = function(it) {
            return stringSlice(toString(it), 8, -1);
        };
    }
});
// node_modules/core-js/internals/indexed-object.js
var require_indexed_object = __commonJS({
    "node_modules/core-js/internals/indexed-object.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var fails = require_fails();
        var classof = require_classof_raw();
        var $Object = Object;
        var split = uncurryThis("".split);
        module2.exports = fails(function() {
            return !$Object("z").propertyIsEnumerable(0);
        }) ? function(it) {
            return classof(it) === "String" ? split(it, "") : $Object(it);
        } : $Object;
    }
});
// node_modules/core-js/internals/is-null-or-undefined.js
var require_is_null_or_undefined = __commonJS({
    "node_modules/core-js/internals/is-null-or-undefined.js": function(exports, module2) {
        "use strict";
        module2.exports = function(it) {
            return it === null || it === void 0;
        };
    }
});
// node_modules/core-js/internals/require-object-coercible.js
var require_require_object_coercible = __commonJS({
    "node_modules/core-js/internals/require-object-coercible.js": function(exports, module2) {
        "use strict";
        var isNullOrUndefined = require_is_null_or_undefined();
        var $TypeError = TypeError;
        module2.exports = function(it) {
            if (isNullOrUndefined(it)) throw new $TypeError("Can't call method on " + it);
            return it;
        };
    }
});
// node_modules/core-js/internals/to-indexed-object.js
var require_to_indexed_object = __commonJS({
    "node_modules/core-js/internals/to-indexed-object.js": function(exports, module2) {
        "use strict";
        var IndexedObject = require_indexed_object();
        var requireObjectCoercible = require_require_object_coercible();
        module2.exports = function(it) {
            return IndexedObject(requireObjectCoercible(it));
        };
    }
});
// node_modules/core-js/internals/global.js
var require_global = __commonJS({
    "node_modules/core-js/internals/global.js": function(exports, module2) {
        "use strict";
        var check = function check(it) {
            return it && it.Math === Math && it;
        };
        module2.exports = check(typeof globalThis == "object" && globalThis) || check(typeof window == "object" && window) || // eslint-disable-next-line no-restricted-globals -- safe
        check(typeof self == "object" && self) || check(typeof global == "object" && global) || check(typeof exports == "object" && exports) || // eslint-disable-next-line no-new-func -- fallback
        function() {
            return this;
        }() || Function("return this")();
    }
});
// node_modules/core-js/internals/is-pure.js
var require_is_pure = __commonJS({
    "node_modules/core-js/internals/is-pure.js": function(exports, module2) {
        "use strict";
        module2.exports = false;
    }
});
// node_modules/core-js/internals/define-global-property.js
var require_define_global_property = __commonJS({
    "node_modules/core-js/internals/define-global-property.js": function(exports, module2) {
        "use strict";
        var global2 = require_global();
        var defineProperty = Object.defineProperty;
        module2.exports = function(key, value) {
            try {
                defineProperty(global2, key, {
                    value: value,
                    configurable: true,
                    writable: true
                });
            } catch (error) {
                global2[key] = value;
            }
            return value;
        };
    }
});
// node_modules/core-js/internals/shared-store.js
var require_shared_store = __commonJS({
    "node_modules/core-js/internals/shared-store.js": function(exports, module2) {
        "use strict";
        var IS_PURE = require_is_pure();
        var globalThis2 = require_global();
        var defineGlobalProperty = require_define_global_property();
        var SHARED = "__core-js_shared__";
        var store = module2.exports = globalThis2[SHARED] || defineGlobalProperty(SHARED, {});
        (store.versions || (store.versions = [])).push({
            version: "3.37.0",
            mode: IS_PURE ? "pure" : "global",
            copyright: "\xa9 2014-2024 Denis Pushkarev (zloirock.ru)",
            license: "https://github.com/zloirock/core-js/blob/v3.37.0/LICENSE",
            source: "https://github.com/zloirock/core-js"
        });
    }
});
// node_modules/core-js/internals/shared.js
var require_shared = __commonJS({
    "node_modules/core-js/internals/shared.js": function(exports, module2) {
        "use strict";
        var store = require_shared_store();
        module2.exports = function(key, value) {
            return store[key] || (store[key] = value || {});
        };
    }
});
// node_modules/core-js/internals/to-object.js
var require_to_object = __commonJS({
    "node_modules/core-js/internals/to-object.js": function(exports, module2) {
        "use strict";
        var requireObjectCoercible = require_require_object_coercible();
        var $Object = Object;
        module2.exports = function(argument) {
            return $Object(requireObjectCoercible(argument));
        };
    }
});
// node_modules/core-js/internals/has-own-property.js
var require_has_own_property = __commonJS({
    "node_modules/core-js/internals/has-own-property.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var toObject = require_to_object();
        var hasOwnProperty = uncurryThis({}.hasOwnProperty);
        module2.exports = Object.hasOwn || function hasOwn(it, key) {
            return hasOwnProperty(toObject(it), key);
        };
    }
});
// node_modules/core-js/internals/uid.js
var require_uid = __commonJS({
    "node_modules/core-js/internals/uid.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var id = 0;
        var postfix = Math.random();
        var toString = uncurryThis(1..toString);
        module2.exports = function(key) {
            return "Symbol(" + (key === void 0 ? "" : key) + ")_" + toString(++id + postfix, 36);
        };
    }
});
// node_modules/core-js/internals/engine-user-agent.js
var require_engine_user_agent = __commonJS({
    "node_modules/core-js/internals/engine-user-agent.js": function(exports, module2) {
        "use strict";
        module2.exports = typeof navigator != "undefined" && String(navigator.userAgent) || "";
    }
});
// node_modules/core-js/internals/engine-v8-version.js
var require_engine_v8_version = __commonJS({
    "node_modules/core-js/internals/engine-v8-version.js": function(exports, module2) {
        "use strict";
        var global2 = require_global();
        var userAgent = require_engine_user_agent();
        var process = global2.process;
        var Deno = global2.Deno;
        var versions = process && process.versions || Deno && Deno.version;
        var v8 = versions && versions.v8;
        var match;
        var version;
        if (v8) {
            match = v8.split(".");
            version = match[0] > 0 && match[0] < 4 ? 1 : +(match[0] + match[1]);
        }
        if (!version && userAgent) {
            match = userAgent.match(/Edge\/(\d+)/);
            if (!match || match[1] >= 74) {
                match = userAgent.match(/Chrome\/(\d+)/);
                if (match) version = +match[1];
            }
        }
        module2.exports = version;
    }
});
// node_modules/core-js/internals/symbol-constructor-detection.js
var require_symbol_constructor_detection = __commonJS({
    "node_modules/core-js/internals/symbol-constructor-detection.js": function(exports, module2) {
        "use strict";
        var V8_VERSION = require_engine_v8_version();
        var fails = require_fails();
        var global2 = require_global();
        var $String = global2.String;
        module2.exports = !!Object.getOwnPropertySymbols && !fails(function() {
            var symbol = Symbol("symbol detection");
            return !$String(symbol) || !_instanceof(Object(symbol), Symbol) || // Chrome 38-40 symbols are not inherited from DOM collections prototypes to instances
            !Symbol.sham && V8_VERSION && V8_VERSION < 41;
        });
    }
});
// node_modules/core-js/internals/use-symbol-as-uid.js
var require_use_symbol_as_uid = __commonJS({
    "node_modules/core-js/internals/use-symbol-as-uid.js": function(exports, module2) {
        "use strict";
        var NATIVE_SYMBOL = require_symbol_constructor_detection();
        module2.exports = NATIVE_SYMBOL && !Symbol.sham && _typeof(Symbol.iterator) == "symbol";
    }
});
// node_modules/core-js/internals/well-known-symbol.js
var require_well_known_symbol = __commonJS({
    "node_modules/core-js/internals/well-known-symbol.js": function(exports, module2) {
        "use strict";
        var global2 = require_global();
        var shared = require_shared();
        var hasOwn = require_has_own_property();
        var uid = require_uid();
        var NATIVE_SYMBOL = require_symbol_constructor_detection();
        var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
        var Symbol2 = global2.Symbol;
        var WellKnownSymbolsStore = shared("wks");
        var createWellKnownSymbol = USE_SYMBOL_AS_UID ? Symbol2["for"] || Symbol2 : Symbol2 && Symbol2.withoutSetter || uid;
        module2.exports = function(name) {
            if (!hasOwn(WellKnownSymbolsStore, name)) {
                WellKnownSymbolsStore[name] = NATIVE_SYMBOL && hasOwn(Symbol2, name) ? Symbol2[name] : createWellKnownSymbol("Symbol." + name);
            }
            return WellKnownSymbolsStore[name];
        };
    }
});
// node_modules/core-js/internals/is-callable.js
var require_is_callable = __commonJS({
    "node_modules/core-js/internals/is-callable.js": function(exports, module2) {
        "use strict";
        var documentAll = typeof document == "object" && document.all;
        module2.exports = typeof documentAll == "undefined" && documentAll !== void 0 ? function(argument) {
            return typeof argument == "function" || argument === documentAll;
        } : function(argument) {
            return typeof argument == "function";
        };
    }
});
// node_modules/core-js/internals/is-object.js
var require_is_object = __commonJS({
    "node_modules/core-js/internals/is-object.js": function(exports, module2) {
        "use strict";
        var isCallable = require_is_callable();
        module2.exports = function(it) {
            return typeof it == "object" ? it !== null : isCallable(it);
        };
    }
});
// node_modules/core-js/internals/an-object.js
var require_an_object = __commonJS({
    "node_modules/core-js/internals/an-object.js": function(exports, module2) {
        "use strict";
        var isObject = require_is_object();
        var $String = String;
        var $TypeError = TypeError;
        module2.exports = function(argument) {
            if (isObject(argument)) return argument;
            throw new $TypeError($String(argument) + " is not an object");
        };
    }
});
// node_modules/core-js/internals/descriptors.js
var require_descriptors = __commonJS({
    "node_modules/core-js/internals/descriptors.js": function(exports, module2) {
        "use strict";
        var fails = require_fails();
        module2.exports = !fails(function() {
            return Object.defineProperty({}, 1, {
                get: function get() {
                    return 7;
                }
            })[1] !== 7;
        });
    }
});
// node_modules/core-js/internals/v8-prototype-define-bug.js
var require_v8_prototype_define_bug = __commonJS({
    "node_modules/core-js/internals/v8-prototype-define-bug.js": function(exports, module2) {
        "use strict";
        var DESCRIPTORS = require_descriptors();
        var fails = require_fails();
        module2.exports = DESCRIPTORS && fails(function() {
            return Object.defineProperty(function() {}, "prototype", {
                value: 42,
                writable: false
            }).prototype !== 42;
        });
    }
});
// node_modules/core-js/internals/document-create-element.js
var require_document_create_element = __commonJS({
    "node_modules/core-js/internals/document-create-element.js": function(exports, module2) {
        "use strict";
        var global2 = require_global();
        var isObject = require_is_object();
        var document2 = global2.document;
        var EXISTS = isObject(document2) && isObject(document2.createElement);
        module2.exports = function(it) {
            return EXISTS ? document2.createElement(it) : {};
        };
    }
});
// node_modules/core-js/internals/ie8-dom-define.js
var require_ie8_dom_define = __commonJS({
    "node_modules/core-js/internals/ie8-dom-define.js": function(exports, module2) {
        "use strict";
        var DESCRIPTORS = require_descriptors();
        var fails = require_fails();
        var createElement = require_document_create_element();
        module2.exports = !DESCRIPTORS && !fails(function() {
            return Object.defineProperty(createElement("div"), "a", {
                get: function get() {
                    return 7;
                }
            }).a !== 7;
        });
    }
});
// node_modules/core-js/internals/function-call.js
var require_function_call = __commonJS({
    "node_modules/core-js/internals/function-call.js": function(exports, module2) {
        "use strict";
        var NATIVE_BIND = require_function_bind_native();
        var call = Function.prototype.call;
        module2.exports = NATIVE_BIND ? call.bind(call) : function() {
            return call.apply(call, arguments);
        };
    }
});
// node_modules/core-js/internals/get-built-in.js
var require_get_built_in = __commonJS({
    "node_modules/core-js/internals/get-built-in.js": function(exports, module2) {
        "use strict";
        var global2 = require_global();
        var isCallable = require_is_callable();
        var aFunction = function aFunction(argument) {
            return isCallable(argument) ? argument : void 0;
        };
        module2.exports = function(namespace, method) {
            return arguments.length < 2 ? aFunction(global2[namespace]) : global2[namespace] && global2[namespace][method];
        };
    }
});
// node_modules/core-js/internals/object-is-prototype-of.js
var require_object_is_prototype_of = __commonJS({
    "node_modules/core-js/internals/object-is-prototype-of.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        module2.exports = uncurryThis({}.isPrototypeOf);
    }
});
// node_modules/core-js/internals/is-symbol.js
var require_is_symbol = __commonJS({
    "node_modules/core-js/internals/is-symbol.js": function(exports, module2) {
        "use strict";
        var getBuiltIn = require_get_built_in();
        var isCallable = require_is_callable();
        var isPrototypeOf = require_object_is_prototype_of();
        var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
        var $Object = Object;
        module2.exports = USE_SYMBOL_AS_UID ? function(it) {
            return (typeof it === "undefined" ? "undefined" : _typeof(it)) == "symbol";
        } : function(it) {
            var $Symbol = getBuiltIn("Symbol");
            return isCallable($Symbol) && isPrototypeOf($Symbol.prototype, $Object(it));
        };
    }
});
// node_modules/core-js/internals/try-to-string.js
var require_try_to_string = __commonJS({
    "node_modules/core-js/internals/try-to-string.js": function(exports, module2) {
        "use strict";
        var $String = String;
        module2.exports = function(argument) {
            try {
                return $String(argument);
            } catch (error) {
                return "Object";
            }
        };
    }
});
// node_modules/core-js/internals/a-callable.js
var require_a_callable = __commonJS({
    "node_modules/core-js/internals/a-callable.js": function(exports, module2) {
        "use strict";
        var isCallable = require_is_callable();
        var tryToString = require_try_to_string();
        var $TypeError = TypeError;
        module2.exports = function(argument) {
            if (isCallable(argument)) return argument;
            throw new $TypeError(tryToString(argument) + " is not a function");
        };
    }
});
// node_modules/core-js/internals/get-method.js
var require_get_method = __commonJS({
    "node_modules/core-js/internals/get-method.js": function(exports, module2) {
        "use strict";
        var aCallable = require_a_callable();
        var isNullOrUndefined = require_is_null_or_undefined();
        module2.exports = function(V, P) {
            var func = V[P];
            return isNullOrUndefined(func) ? void 0 : aCallable(func);
        };
    }
});
// node_modules/core-js/internals/ordinary-to-primitive.js
var require_ordinary_to_primitive = __commonJS({
    "node_modules/core-js/internals/ordinary-to-primitive.js": function(exports, module2) {
        "use strict";
        var call = require_function_call();
        var isCallable = require_is_callable();
        var isObject = require_is_object();
        var $TypeError = TypeError;
        module2.exports = function(input, pref) {
            var fn, val;
            if (pref === "string" && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
            if (isCallable(fn = input.valueOf) && !isObject(val = call(fn, input))) return val;
            if (pref !== "string" && isCallable(fn = input.toString) && !isObject(val = call(fn, input))) return val;
            throw new $TypeError("Can't convert object to primitive value");
        };
    }
});
// node_modules/core-js/internals/to-primitive.js
var require_to_primitive = __commonJS({
    "node_modules/core-js/internals/to-primitive.js": function(exports, module2) {
        "use strict";
        var call = require_function_call();
        var isObject = require_is_object();
        var isSymbol = require_is_symbol();
        var getMethod = require_get_method();
        var ordinaryToPrimitive = require_ordinary_to_primitive();
        var wellKnownSymbol = require_well_known_symbol();
        var $TypeError = TypeError;
        var TO_PRIMITIVE = wellKnownSymbol("toPrimitive");
        module2.exports = function(input, pref) {
            if (!isObject(input) || isSymbol(input)) return input;
            var exoticToPrim = getMethod(input, TO_PRIMITIVE);
            var result;
            if (exoticToPrim) {
                if (pref === void 0) pref = "default";
                result = call(exoticToPrim, input, pref);
                if (!isObject(result) || isSymbol(result)) return result;
                throw new $TypeError("Can't convert object to primitive value");
            }
            if (pref === void 0) pref = "number";
            return ordinaryToPrimitive(input, pref);
        };
    }
});
// node_modules/core-js/internals/to-property-key.js
var require_to_property_key = __commonJS({
    "node_modules/core-js/internals/to-property-key.js": function(exports, module2) {
        "use strict";
        var toPrimitive = require_to_primitive();
        var isSymbol = require_is_symbol();
        module2.exports = function(argument) {
            var key = toPrimitive(argument, "string");
            return isSymbol(key) ? key : key + "";
        };
    }
});
// node_modules/core-js/internals/object-define-property.js
var require_object_define_property = __commonJS({
    "node_modules/core-js/internals/object-define-property.js": function(exports) {
        "use strict";
        var DESCRIPTORS = require_descriptors();
        var IE8_DOM_DEFINE = require_ie8_dom_define();
        var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
        var anObject = require_an_object();
        var toPropertyKey = require_to_property_key();
        var $TypeError = TypeError;
        var $defineProperty = Object.defineProperty;
        var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
        var ENUMERABLE = "enumerable";
        var CONFIGURABLE = "configurable";
        var WRITABLE = "writable";
        exports.f = DESCRIPTORS ? V8_PROTOTYPE_DEFINE_BUG ? function defineProperty(O, P, Attributes) {
            anObject(O);
            P = toPropertyKey(P);
            anObject(Attributes);
            if (typeof O === "function" && P === "prototype" && "value" in Attributes && WRITABLE in Attributes && !Attributes[WRITABLE]) {
                var current = $getOwnPropertyDescriptor(O, P);
                if (current && current[WRITABLE]) {
                    O[P] = Attributes.value;
                    Attributes = {
                        configurable: CONFIGURABLE in Attributes ? Attributes[CONFIGURABLE] : current[CONFIGURABLE],
                        enumerable: ENUMERABLE in Attributes ? Attributes[ENUMERABLE] : current[ENUMERABLE],
                        writable: false
                    };
                }
            }
            return $defineProperty(O, P, Attributes);
        } : $defineProperty : function defineProperty(O, P, Attributes) {
            anObject(O);
            P = toPropertyKey(P);
            anObject(Attributes);
            if (IE8_DOM_DEFINE) try {
                return $defineProperty(O, P, Attributes);
            } catch (error) {}
            if ("get" in Attributes || "set" in Attributes) throw new $TypeError("Accessors not supported");
            if ("value" in Attributes) O[P] = Attributes.value;
            return O;
        };
    }
});
// node_modules/core-js/internals/math-trunc.js
var require_math_trunc = __commonJS({
    "node_modules/core-js/internals/math-trunc.js": function(exports, module2) {
        "use strict";
        var ceil = Math.ceil;
        var floor = Math.floor;
        module2.exports = Math.trunc || function trunc(x) {
            var n = +x;
            return (n > 0 ? floor : ceil)(n);
        };
    }
});
// node_modules/core-js/internals/to-integer-or-infinity.js
var require_to_integer_or_infinity = __commonJS({
    "node_modules/core-js/internals/to-integer-or-infinity.js": function(exports, module2) {
        "use strict";
        var trunc = require_math_trunc();
        module2.exports = function(argument) {
            var number = +argument;
            return number !== number || number === 0 ? 0 : trunc(number);
        };
    }
});
// node_modules/core-js/internals/to-absolute-index.js
var require_to_absolute_index = __commonJS({
    "node_modules/core-js/internals/to-absolute-index.js": function(exports, module2) {
        "use strict";
        var toIntegerOrInfinity = require_to_integer_or_infinity();
        var max = Math.max;
        var min = Math.min;
        module2.exports = function(index, length) {
            var integer = toIntegerOrInfinity(index);
            return integer < 0 ? max(integer + length, 0) : min(integer, length);
        };
    }
});
// node_modules/core-js/internals/to-length.js
var require_to_length = __commonJS({
    "node_modules/core-js/internals/to-length.js": function(exports, module2) {
        "use strict";
        var toIntegerOrInfinity = require_to_integer_or_infinity();
        var min = Math.min;
        module2.exports = function(argument) {
            var len = toIntegerOrInfinity(argument);
            return len > 0 ? min(len, 9007199254740991) : 0;
        };
    }
});
// node_modules/core-js/internals/length-of-array-like.js
var require_length_of_array_like = __commonJS({
    "node_modules/core-js/internals/length-of-array-like.js": function(exports, module2) {
        "use strict";
        var toLength = require_to_length();
        module2.exports = function(obj) {
            return toLength(obj.length);
        };
    }
});
// node_modules/core-js/internals/array-includes.js
var require_array_includes = __commonJS({
    "node_modules/core-js/internals/array-includes.js": function(exports, module2) {
        "use strict";
        var toIndexedObject = require_to_indexed_object();
        var toAbsoluteIndex = require_to_absolute_index();
        var lengthOfArrayLike = require_length_of_array_like();
        var createMethod = function createMethod(IS_INCLUDES) {
            return function($this, el, fromIndex) {
                var O = toIndexedObject($this);
                var length = lengthOfArrayLike(O);
                if (length === 0) return !IS_INCLUDES && -1;
                var index = toAbsoluteIndex(fromIndex, length);
                var value;
                if (IS_INCLUDES && el !== el) while(length > index){
                    value = O[index++];
                    if (value !== value) return true;
                }
                else for(; length > index; index++){
                    if ((IS_INCLUDES || index in O) && O[index] === el) return IS_INCLUDES || index || 0;
                }
                return !IS_INCLUDES && -1;
            };
        };
        module2.exports = {
            // `Array.prototype.includes` method
            // https://tc39.es/ecma262/#sec-array.prototype.includes
            includes: createMethod(true),
            // `Array.prototype.indexOf` method
            // https://tc39.es/ecma262/#sec-array.prototype.indexof
            indexOf: createMethod(false)
        };
    }
});
// node_modules/core-js/internals/hidden-keys.js
var require_hidden_keys = __commonJS({
    "node_modules/core-js/internals/hidden-keys.js": function(exports, module2) {
        "use strict";
        module2.exports = {};
    }
});
// node_modules/core-js/internals/object-keys-internal.js
var require_object_keys_internal = __commonJS({
    "node_modules/core-js/internals/object-keys-internal.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var hasOwn = require_has_own_property();
        var toIndexedObject = require_to_indexed_object();
        var indexOf = require_array_includes().indexOf;
        var hiddenKeys = require_hidden_keys();
        var push = uncurryThis([].push);
        module2.exports = function(object, names) {
            var O = toIndexedObject(object);
            var i = 0;
            var result = [];
            var key;
            for(key in O)!hasOwn(hiddenKeys, key) && hasOwn(O, key) && push(result, key);
            while(names.length > i)if (hasOwn(O, key = names[i++])) {
                ~indexOf(result, key) || push(result, key);
            }
            return result;
        };
    }
});
// node_modules/core-js/internals/enum-bug-keys.js
var require_enum_bug_keys = __commonJS({
    "node_modules/core-js/internals/enum-bug-keys.js": function(exports, module2) {
        "use strict";
        module2.exports = [
            "constructor",
            "hasOwnProperty",
            "isPrototypeOf",
            "propertyIsEnumerable",
            "toLocaleString",
            "toString",
            "valueOf"
        ];
    }
});
// node_modules/core-js/internals/object-keys.js
var require_object_keys = __commonJS({
    "node_modules/core-js/internals/object-keys.js": function(exports, module2) {
        "use strict";
        var internalObjectKeys = require_object_keys_internal();
        var enumBugKeys = require_enum_bug_keys();
        module2.exports = Object.keys || function keys(O) {
            return internalObjectKeys(O, enumBugKeys);
        };
    }
});
// node_modules/core-js/internals/object-define-properties.js
var require_object_define_properties = __commonJS({
    "node_modules/core-js/internals/object-define-properties.js": function(exports) {
        "use strict";
        var DESCRIPTORS = require_descriptors();
        var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
        var definePropertyModule = require_object_define_property();
        var anObject = require_an_object();
        var toIndexedObject = require_to_indexed_object();
        var objectKeys = require_object_keys();
        exports.f = DESCRIPTORS && !V8_PROTOTYPE_DEFINE_BUG ? Object.defineProperties : function defineProperties(O, Properties) {
            anObject(O);
            var props = toIndexedObject(Properties);
            var keys = objectKeys(Properties);
            var length = keys.length;
            var index = 0;
            var key;
            while(length > index)definePropertyModule.f(O, key = keys[index++], props[key]);
            return O;
        };
    }
});
// node_modules/core-js/internals/html.js
var require_html = __commonJS({
    "node_modules/core-js/internals/html.js": function(exports, module2) {
        "use strict";
        var getBuiltIn = require_get_built_in();
        module2.exports = getBuiltIn("document", "documentElement");
    }
});
// node_modules/core-js/internals/shared-key.js
var require_shared_key = __commonJS({
    "node_modules/core-js/internals/shared-key.js": function(exports, module2) {
        "use strict";
        var shared = require_shared();
        var uid = require_uid();
        var keys = shared("keys");
        module2.exports = function(key) {
            return keys[key] || (keys[key] = uid(key));
        };
    }
});
// node_modules/core-js/internals/object-create.js
var require_object_create = __commonJS({
    "node_modules/core-js/internals/object-create.js": function(exports, module2) {
        "use strict";
        var anObject = require_an_object();
        var definePropertiesModule = require_object_define_properties();
        var enumBugKeys = require_enum_bug_keys();
        var hiddenKeys = require_hidden_keys();
        var html = require_html();
        var documentCreateElement = require_document_create_element();
        var sharedKey = require_shared_key();
        var GT = ">";
        var LT = "<";
        var PROTOTYPE = "prototype";
        var SCRIPT = "script";
        var IE_PROTO = sharedKey("IE_PROTO");
        var EmptyConstructor = function EmptyConstructor() {};
        var scriptTag = function scriptTag(content) {
            return LT + SCRIPT + GT + content + LT + "/" + SCRIPT + GT;
        };
        var NullProtoObjectViaActiveX = function NullProtoObjectViaActiveX(activeXDocument2) {
            activeXDocument2.write(scriptTag(""));
            activeXDocument2.close();
            var temp = activeXDocument2.parentWindow.Object;
            activeXDocument2 = null;
            return temp;
        };
        var NullProtoObjectViaIFrame = function NullProtoObjectViaIFrame() {
            var iframe = documentCreateElement("iframe");
            var JS = "java" + SCRIPT + ":";
            var iframeDocument;
            iframe.style.display = "none";
            html.appendChild(iframe);
            iframe.src = String(JS);
            iframeDocument = iframe.contentWindow.document;
            iframeDocument.open();
            iframeDocument.write(scriptTag("document.F=Object"));
            iframeDocument.close();
            return iframeDocument.F;
        };
        var activeXDocument;
        var NullProtoObject = function NullProtoObject1() {
            try {
                activeXDocument = new ActiveXObject("htmlfile");
            } catch (error) {}
            NullProtoObject = typeof document != "undefined" ? document.domain && activeXDocument ? NullProtoObjectViaActiveX(activeXDocument) : NullProtoObjectViaIFrame() : NullProtoObjectViaActiveX(activeXDocument);
            var length = enumBugKeys.length;
            while(length--)delete NullProtoObject[PROTOTYPE][enumBugKeys[length]];
            return NullProtoObject();
        };
        hiddenKeys[IE_PROTO] = true;
        module2.exports = Object.create || function create(O, Properties) {
            var result;
            if (O !== null) {
                EmptyConstructor[PROTOTYPE] = anObject(O);
                result = new EmptyConstructor();
                EmptyConstructor[PROTOTYPE] = null;
                result[IE_PROTO] = O;
            } else result = NullProtoObject();
            return Properties === void 0 ? result : definePropertiesModule.f(result, Properties);
        };
    }
});
// node_modules/core-js/internals/add-to-unscopables.js
var require_add_to_unscopables = __commonJS({
    "node_modules/core-js/internals/add-to-unscopables.js": function(exports, module2) {
        "use strict";
        var wellKnownSymbol = require_well_known_symbol();
        var create = require_object_create();
        var defineProperty = require_object_define_property().f;
        var UNSCOPABLES = wellKnownSymbol("unscopables");
        var ArrayPrototype = Array.prototype;
        if (ArrayPrototype[UNSCOPABLES] === void 0) {
            defineProperty(ArrayPrototype, UNSCOPABLES, {
                configurable: true,
                value: create(null)
            });
        }
        module2.exports = function(key) {
            ArrayPrototype[UNSCOPABLES][key] = true;
        };
    }
});
// node_modules/core-js/internals/iterators.js
var require_iterators = __commonJS({
    "node_modules/core-js/internals/iterators.js": function(exports, module2) {
        "use strict";
        module2.exports = {};
    }
});
// node_modules/core-js/internals/weak-map-basic-detection.js
var require_weak_map_basic_detection = __commonJS({
    "node_modules/core-js/internals/weak-map-basic-detection.js": function(exports, module2) {
        "use strict";
        var global2 = require_global();
        var isCallable = require_is_callable();
        var WeakMap = global2.WeakMap;
        module2.exports = isCallable(WeakMap) && /native code/.test(String(WeakMap));
    }
});
// node_modules/core-js/internals/create-property-descriptor.js
var require_create_property_descriptor = __commonJS({
    "node_modules/core-js/internals/create-property-descriptor.js": function(exports, module2) {
        "use strict";
        module2.exports = function(bitmap, value) {
            return {
                enumerable: !(bitmap & 1),
                configurable: !(bitmap & 2),
                writable: !(bitmap & 4),
                value: value
            };
        };
    }
});
// node_modules/core-js/internals/create-non-enumerable-property.js
var require_create_non_enumerable_property = __commonJS({
    "node_modules/core-js/internals/create-non-enumerable-property.js": function(exports, module2) {
        "use strict";
        var DESCRIPTORS = require_descriptors();
        var definePropertyModule = require_object_define_property();
        var createPropertyDescriptor = require_create_property_descriptor();
        module2.exports = DESCRIPTORS ? function(object, key, value) {
            return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
        } : function(object, key, value) {
            object[key] = value;
            return object;
        };
    }
});
// node_modules/core-js/internals/internal-state.js
var require_internal_state = __commonJS({
    "node_modules/core-js/internals/internal-state.js": function(exports, module2) {
        "use strict";
        var NATIVE_WEAK_MAP = require_weak_map_basic_detection();
        var global2 = require_global();
        var isObject = require_is_object();
        var createNonEnumerableProperty = require_create_non_enumerable_property();
        var hasOwn = require_has_own_property();
        var shared = require_shared_store();
        var sharedKey = require_shared_key();
        var hiddenKeys = require_hidden_keys();
        var OBJECT_ALREADY_INITIALIZED = "Object already initialized";
        var TypeError2 = global2.TypeError;
        var WeakMap = global2.WeakMap;
        var set;
        var get;
        var has;
        var enforce = function enforce(it) {
            return has(it) ? get(it) : set(it, {});
        };
        var getterFor = function getterFor(TYPE) {
            return function(it) {
                var state;
                if (!isObject(it) || (state = get(it)).type !== TYPE) {
                    throw new TypeError2("Incompatible receiver, " + TYPE + " required");
                }
                return state;
            };
        };
        if (NATIVE_WEAK_MAP || shared.state) {
            store = shared.state || (shared.state = new WeakMap());
            store.get = store.get;
            store.has = store.has;
            store.set = store.set;
            set = function set(it, metadata) {
                if (store.has(it)) throw new TypeError2(OBJECT_ALREADY_INITIALIZED);
                metadata.facade = it;
                store.set(it, metadata);
                return metadata;
            };
            get = function get(it) {
                return store.get(it) || {};
            };
            has = function has(it) {
                return store.has(it);
            };
        } else {
            STATE = sharedKey("state");
            hiddenKeys[STATE] = true;
            set = function set(it, metadata) {
                if (hasOwn(it, STATE)) throw new TypeError2(OBJECT_ALREADY_INITIALIZED);
                metadata.facade = it;
                createNonEnumerableProperty(it, STATE, metadata);
                return metadata;
            };
            get = function get(it) {
                return hasOwn(it, STATE) ? it[STATE] : {};
            };
            has = function has(it) {
                return hasOwn(it, STATE);
            };
        }
        var store;
        var STATE;
        module2.exports = {
            set: set,
            get: get,
            has: has,
            enforce: enforce,
            getterFor: getterFor
        };
    }
});
// node_modules/core-js/internals/object-property-is-enumerable.js
var require_object_property_is_enumerable = __commonJS({
    "node_modules/core-js/internals/object-property-is-enumerable.js": function(exports) {
        "use strict";
        var $propertyIsEnumerable = {}.propertyIsEnumerable;
        var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
        var NASHORN_BUG = getOwnPropertyDescriptor && !$propertyIsEnumerable.call({
            1: 2
        }, 1);
        exports.f = NASHORN_BUG ? function propertyIsEnumerable(V) {
            var descriptor = getOwnPropertyDescriptor(this, V);
            return !!descriptor && descriptor.enumerable;
        } : $propertyIsEnumerable;
    }
});
// node_modules/core-js/internals/object-get-own-property-descriptor.js
var require_object_get_own_property_descriptor = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-descriptor.js": function(exports) {
        "use strict";
        var DESCRIPTORS = require_descriptors();
        var call = require_function_call();
        var propertyIsEnumerableModule = require_object_property_is_enumerable();
        var createPropertyDescriptor = require_create_property_descriptor();
        var toIndexedObject = require_to_indexed_object();
        var toPropertyKey = require_to_property_key();
        var hasOwn = require_has_own_property();
        var IE8_DOM_DEFINE = require_ie8_dom_define();
        var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
        exports.f = DESCRIPTORS ? $getOwnPropertyDescriptor : function getOwnPropertyDescriptor(O, P) {
            O = toIndexedObject(O);
            P = toPropertyKey(P);
            if (IE8_DOM_DEFINE) try {
                return $getOwnPropertyDescriptor(O, P);
            } catch (error) {}
            if (hasOwn(O, P)) return createPropertyDescriptor(!call(propertyIsEnumerableModule.f, O, P), O[P]);
        };
    }
});
// node_modules/core-js/internals/function-name.js
var require_function_name = __commonJS({
    "node_modules/core-js/internals/function-name.js": function(exports, module2) {
        "use strict";
        var DESCRIPTORS = require_descriptors();
        var hasOwn = require_has_own_property();
        var FunctionPrototype = Function.prototype;
        var getDescriptor = DESCRIPTORS && Object.getOwnPropertyDescriptor;
        var EXISTS = hasOwn(FunctionPrototype, "name");
        var PROPER = EXISTS && (function something() {}).name === "something";
        var CONFIGURABLE = EXISTS && (!DESCRIPTORS || DESCRIPTORS && getDescriptor(FunctionPrototype, "name").configurable);
        module2.exports = {
            EXISTS: EXISTS,
            PROPER: PROPER,
            CONFIGURABLE: CONFIGURABLE
        };
    }
});
// node_modules/core-js/internals/inspect-source.js
var require_inspect_source = __commonJS({
    "node_modules/core-js/internals/inspect-source.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var isCallable = require_is_callable();
        var store = require_shared_store();
        var functionToString = uncurryThis(Function.toString);
        if (!isCallable(store.inspectSource)) {
            store.inspectSource = function(it) {
                return functionToString(it);
            };
        }
        module2.exports = store.inspectSource;
    }
});
// node_modules/core-js/internals/make-built-in.js
var require_make_built_in = __commonJS({
    "node_modules/core-js/internals/make-built-in.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var fails = require_fails();
        var isCallable = require_is_callable();
        var hasOwn = require_has_own_property();
        var DESCRIPTORS = require_descriptors();
        var CONFIGURABLE_FUNCTION_NAME = require_function_name().CONFIGURABLE;
        var inspectSource = require_inspect_source();
        var InternalStateModule = require_internal_state();
        var enforceInternalState = InternalStateModule.enforce;
        var getInternalState = InternalStateModule.get;
        var $String = String;
        var defineProperty = Object.defineProperty;
        var stringSlice = uncurryThis("".slice);
        var replace = uncurryThis("".replace);
        var join = uncurryThis([].join);
        var CONFIGURABLE_LENGTH = DESCRIPTORS && !fails(function() {
            return defineProperty(function() {}, "length", {
                value: 8
            }).length !== 8;
        });
        var TEMPLATE = String(String).split("String");
        var makeBuiltIn = module2.exports = function makeBuiltIn(value, name, options) {
            if (stringSlice($String(name), 0, 7) === "Symbol(") {
                name = "[" + replace($String(name), /^Symbol\(([^)]*)\).*$/, "$1") + "]";
            }
            if (options && options.getter) name = "get " + name;
            if (options && options.setter) name = "set " + name;
            if (!hasOwn(value, "name") || CONFIGURABLE_FUNCTION_NAME && value.name !== name) {
                if (DESCRIPTORS) defineProperty(value, "name", {
                    value: name,
                    configurable: true
                });
                else value.name = name;
            }
            if (CONFIGURABLE_LENGTH && options && hasOwn(options, "arity") && value.length !== options.arity) {
                defineProperty(value, "length", {
                    value: options.arity
                });
            }
            try {
                if (options && hasOwn(options, "constructor") && options.constructor) {
                    if (DESCRIPTORS) defineProperty(value, "prototype", {
                        writable: false
                    });
                } else if (value.prototype) value.prototype = void 0;
            } catch (error) {}
            var state = enforceInternalState(value);
            if (!hasOwn(state, "source")) {
                state.source = join(TEMPLATE, typeof name == "string" ? name : "");
            }
            return value;
        };
        Function.prototype.toString = makeBuiltIn(function toString() {
            return isCallable(this) && getInternalState(this).source || inspectSource(this);
        }, "toString");
    }
});
// node_modules/core-js/internals/define-built-in.js
var require_define_built_in = __commonJS({
    "node_modules/core-js/internals/define-built-in.js": function(exports, module2) {
        "use strict";
        var isCallable = require_is_callable();
        var definePropertyModule = require_object_define_property();
        var makeBuiltIn = require_make_built_in();
        var defineGlobalProperty = require_define_global_property();
        module2.exports = function(O, key, value, options) {
            if (!options) options = {};
            var simple = options.enumerable;
            var name = options.name !== void 0 ? options.name : key;
            if (isCallable(value)) makeBuiltIn(value, name, options);
            if (options.global) {
                if (simple) O[key] = value;
                else defineGlobalProperty(key, value);
            } else {
                try {
                    if (!options.unsafe) delete O[key];
                    else if (O[key]) simple = true;
                } catch (error) {}
                if (simple) O[key] = value;
                else definePropertyModule.f(O, key, {
                    value: value,
                    enumerable: false,
                    configurable: !options.nonConfigurable,
                    writable: !options.nonWritable
                });
            }
            return O;
        };
    }
});
// node_modules/core-js/internals/object-get-own-property-names.js
var require_object_get_own_property_names = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-names.js": function(exports) {
        "use strict";
        var internalObjectKeys = require_object_keys_internal();
        var enumBugKeys = require_enum_bug_keys();
        var hiddenKeys = enumBugKeys.concat("length", "prototype");
        exports.f = Object.getOwnPropertyNames || function getOwnPropertyNames(O) {
            return internalObjectKeys(O, hiddenKeys);
        };
    }
});
// node_modules/core-js/internals/object-get-own-property-symbols.js
var require_object_get_own_property_symbols = __commonJS({
    "node_modules/core-js/internals/object-get-own-property-symbols.js": function(exports) {
        "use strict";
        exports.f = Object.getOwnPropertySymbols;
    }
});
// node_modules/core-js/internals/own-keys.js
var require_own_keys = __commonJS({
    "node_modules/core-js/internals/own-keys.js": function(exports, module2) {
        "use strict";
        var getBuiltIn = require_get_built_in();
        var uncurryThis = require_function_uncurry_this();
        var getOwnPropertyNamesModule = require_object_get_own_property_names();
        var getOwnPropertySymbolsModule = require_object_get_own_property_symbols();
        var anObject = require_an_object();
        var concat = uncurryThis([].concat);
        module2.exports = getBuiltIn("Reflect", "ownKeys") || function ownKeys(it) {
            var keys = getOwnPropertyNamesModule.f(anObject(it));
            var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
            return getOwnPropertySymbols ? concat(keys, getOwnPropertySymbols(it)) : keys;
        };
    }
});
// node_modules/core-js/internals/copy-constructor-properties.js
var require_copy_constructor_properties = __commonJS({
    "node_modules/core-js/internals/copy-constructor-properties.js": function(exports, module2) {
        "use strict";
        var hasOwn = require_has_own_property();
        var ownKeys = require_own_keys();
        var getOwnPropertyDescriptorModule = require_object_get_own_property_descriptor();
        var definePropertyModule = require_object_define_property();
        module2.exports = function(target, source, exceptions) {
            var keys = ownKeys(source);
            var defineProperty = definePropertyModule.f;
            var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
            for(var i = 0; i < keys.length; i++){
                var key = keys[i];
                if (!hasOwn(target, key) && !(exceptions && hasOwn(exceptions, key))) {
                    defineProperty(target, key, getOwnPropertyDescriptor(source, key));
                }
            }
        };
    }
});
// node_modules/core-js/internals/is-forced.js
var require_is_forced = __commonJS({
    "node_modules/core-js/internals/is-forced.js": function(exports, module2) {
        "use strict";
        var fails = require_fails();
        var isCallable = require_is_callable();
        var replacement = /#|\.prototype\./;
        var isForced = function isForced(feature, detection) {
            var value = data[normalize2(feature)];
            return value === POLYFILL ? true : value === NATIVE ? false : isCallable(detection) ? fails(detection) : !!detection;
        };
        var normalize2 = isForced.normalize = function normalize2(string) {
            return String(string).replace(replacement, ".").toLowerCase();
        };
        var data = isForced.data = {};
        var NATIVE = isForced.NATIVE = "N";
        var POLYFILL = isForced.POLYFILL = "P";
        module2.exports = isForced;
    }
});
// node_modules/core-js/internals/export.js
var require_export = __commonJS({
    "node_modules/core-js/internals/export.js": function(exports, module2) {
        "use strict";
        var global2 = require_global();
        var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
        var createNonEnumerableProperty = require_create_non_enumerable_property();
        var defineBuiltIn = require_define_built_in();
        var defineGlobalProperty = require_define_global_property();
        var copyConstructorProperties = require_copy_constructor_properties();
        var isForced = require_is_forced();
        module2.exports = function(options, source) {
            var TARGET = options.target;
            var GLOBAL = options.global;
            var STATIC = options.stat;
            var FORCED, target, key, targetProperty, sourceProperty, descriptor;
            if (GLOBAL) {
                target = global2;
            } else if (STATIC) {
                target = global2[TARGET] || defineGlobalProperty(TARGET, {});
            } else {
                target = global2[TARGET] && global2[TARGET].prototype;
            }
            if (target) for(key in source){
                sourceProperty = source[key];
                if (options.dontCallGetSet) {
                    descriptor = getOwnPropertyDescriptor(target, key);
                    targetProperty = descriptor && descriptor.value;
                } else targetProperty = target[key];
                FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? "." : "#") + key, options.forced);
                if (!FORCED && targetProperty !== void 0) {
                    if ((typeof sourceProperty === "undefined" ? "undefined" : _typeof(sourceProperty)) == (typeof targetProperty === "undefined" ? "undefined" : _typeof(targetProperty))) continue;
                    copyConstructorProperties(sourceProperty, targetProperty);
                }
                if (options.sham || targetProperty && targetProperty.sham) {
                    createNonEnumerableProperty(sourceProperty, "sham", true);
                }
                defineBuiltIn(target, key, sourceProperty, options);
            }
        };
    }
});
// node_modules/core-js/internals/correct-prototype-getter.js
var require_correct_prototype_getter = __commonJS({
    "node_modules/core-js/internals/correct-prototype-getter.js": function(exports, module2) {
        "use strict";
        var fails = require_fails();
        module2.exports = !fails(function() {
            var F = function F() {};
            F.prototype.constructor = null;
            return Object.getPrototypeOf(new F()) !== F.prototype;
        });
    }
});
// node_modules/core-js/internals/object-get-prototype-of.js
var require_object_get_prototype_of = __commonJS({
    "node_modules/core-js/internals/object-get-prototype-of.js": function(exports, module2) {
        "use strict";
        var hasOwn = require_has_own_property();
        var isCallable = require_is_callable();
        var toObject = require_to_object();
        var sharedKey = require_shared_key();
        var CORRECT_PROTOTYPE_GETTER = require_correct_prototype_getter();
        var IE_PROTO = sharedKey("IE_PROTO");
        var $Object = Object;
        var ObjectPrototype = $Object.prototype;
        module2.exports = CORRECT_PROTOTYPE_GETTER ? $Object.getPrototypeOf : function(O) {
            var object = toObject(O);
            if (hasOwn(object, IE_PROTO)) return object[IE_PROTO];
            var constructor = object.constructor;
            if (isCallable(constructor) && _instanceof(object, constructor)) {
                return constructor.prototype;
            }
            return _instanceof(object, $Object) ? ObjectPrototype : null;
        };
    }
});
// node_modules/core-js/internals/iterators-core.js
var require_iterators_core = __commonJS({
    "node_modules/core-js/internals/iterators-core.js": function(exports, module2) {
        "use strict";
        var fails = require_fails();
        var isCallable = require_is_callable();
        var isObject = require_is_object();
        var create = require_object_create();
        var getPrototypeOf = require_object_get_prototype_of();
        var defineBuiltIn = require_define_built_in();
        var wellKnownSymbol = require_well_known_symbol();
        var IS_PURE = require_is_pure();
        var ITERATOR = wellKnownSymbol("iterator");
        var BUGGY_SAFARI_ITERATORS = false;
        var IteratorPrototype;
        var PrototypeOfArrayIteratorPrototype;
        var arrayIterator;
        if ([].keys) {
            arrayIterator = [].keys();
            if (!("next" in arrayIterator)) BUGGY_SAFARI_ITERATORS = true;
            else {
                PrototypeOfArrayIteratorPrototype = getPrototypeOf(getPrototypeOf(arrayIterator));
                if (PrototypeOfArrayIteratorPrototype !== Object.prototype) IteratorPrototype = PrototypeOfArrayIteratorPrototype;
            }
        }
        var NEW_ITERATOR_PROTOTYPE = !isObject(IteratorPrototype) || fails(function() {
            var test = {};
            return IteratorPrototype[ITERATOR].call(test) !== test;
        });
        if (NEW_ITERATOR_PROTOTYPE) IteratorPrototype = {};
        else if (IS_PURE) IteratorPrototype = create(IteratorPrototype);
        if (!isCallable(IteratorPrototype[ITERATOR])) {
            defineBuiltIn(IteratorPrototype, ITERATOR, function() {
                return this;
            });
        }
        module2.exports = {
            IteratorPrototype: IteratorPrototype,
            BUGGY_SAFARI_ITERATORS: BUGGY_SAFARI_ITERATORS
        };
    }
});
// node_modules/core-js/internals/set-to-string-tag.js
var require_set_to_string_tag = __commonJS({
    "node_modules/core-js/internals/set-to-string-tag.js": function(exports, module2) {
        "use strict";
        var defineProperty = require_object_define_property().f;
        var hasOwn = require_has_own_property();
        var wellKnownSymbol = require_well_known_symbol();
        var TO_STRING_TAG = wellKnownSymbol("toStringTag");
        module2.exports = function(target, TAG, STATIC) {
            if (target && !STATIC) target = target.prototype;
            if (target && !hasOwn(target, TO_STRING_TAG)) {
                defineProperty(target, TO_STRING_TAG, {
                    configurable: true,
                    value: TAG
                });
            }
        };
    }
});
// node_modules/core-js/internals/iterator-create-constructor.js
var require_iterator_create_constructor = __commonJS({
    "node_modules/core-js/internals/iterator-create-constructor.js": function(exports, module2) {
        "use strict";
        var IteratorPrototype = require_iterators_core().IteratorPrototype;
        var create = require_object_create();
        var createPropertyDescriptor = require_create_property_descriptor();
        var setToStringTag = require_set_to_string_tag();
        var Iterators = require_iterators();
        var returnThis = function returnThis() {
            return this;
        };
        module2.exports = function(IteratorConstructor, NAME, next, ENUMERABLE_NEXT) {
            var TO_STRING_TAG = NAME + " Iterator";
            IteratorConstructor.prototype = create(IteratorPrototype, {
                next: createPropertyDescriptor(+!ENUMERABLE_NEXT, next)
            });
            setToStringTag(IteratorConstructor, TO_STRING_TAG, false, true);
            Iterators[TO_STRING_TAG] = returnThis;
            return IteratorConstructor;
        };
    }
});
// node_modules/core-js/internals/function-uncurry-this-accessor.js
var require_function_uncurry_this_accessor = __commonJS({
    "node_modules/core-js/internals/function-uncurry-this-accessor.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var aCallable = require_a_callable();
        module2.exports = function(object, key, method) {
            try {
                return uncurryThis(aCallable(Object.getOwnPropertyDescriptor(object, key)[method]));
            } catch (error) {}
        };
    }
});
// node_modules/core-js/internals/is-possible-prototype.js
var require_is_possible_prototype = __commonJS({
    "node_modules/core-js/internals/is-possible-prototype.js": function(exports, module2) {
        "use strict";
        var isObject = require_is_object();
        module2.exports = function(argument) {
            return isObject(argument) || argument === null;
        };
    }
});
// node_modules/core-js/internals/a-possible-prototype.js
var require_a_possible_prototype = __commonJS({
    "node_modules/core-js/internals/a-possible-prototype.js": function(exports, module2) {
        "use strict";
        var isPossiblePrototype = require_is_possible_prototype();
        var $String = String;
        var $TypeError = TypeError;
        module2.exports = function(argument) {
            if (isPossiblePrototype(argument)) return argument;
            throw new $TypeError("Can't set " + $String(argument) + " as a prototype");
        };
    }
});
// node_modules/core-js/internals/object-set-prototype-of.js
var require_object_set_prototype_of = __commonJS({
    "node_modules/core-js/internals/object-set-prototype-of.js": function(exports, module2) {
        "use strict";
        var uncurryThisAccessor = require_function_uncurry_this_accessor();
        var isObject = require_is_object();
        var requireObjectCoercible = require_require_object_coercible();
        var aPossiblePrototype = require_a_possible_prototype();
        module2.exports = Object.setPrototypeOf || ("__proto__" in {} ? function() {
            var CORRECT_SETTER = false;
            var test = {};
            var setter;
            try {
                setter = uncurryThisAccessor(Object.prototype, "__proto__", "set");
                setter(test, []);
                CORRECT_SETTER = _instanceof(test, Array);
            } catch (error) {}
            return function setPrototypeOf(O, proto) {
                requireObjectCoercible(O);
                aPossiblePrototype(proto);
                if (!isObject(O)) return O;
                if (CORRECT_SETTER) setter(O, proto);
                else O.__proto__ = proto;
                return O;
            };
        }() : void 0);
    }
});
// node_modules/core-js/internals/iterator-define.js
var require_iterator_define = __commonJS({
    "node_modules/core-js/internals/iterator-define.js": function(exports, module2) {
        "use strict";
        var $ = require_export();
        var call = require_function_call();
        var IS_PURE = require_is_pure();
        var FunctionName = require_function_name();
        var isCallable = require_is_callable();
        var createIteratorConstructor = require_iterator_create_constructor();
        var getPrototypeOf = require_object_get_prototype_of();
        var setPrototypeOf = require_object_set_prototype_of();
        var setToStringTag = require_set_to_string_tag();
        var createNonEnumerableProperty = require_create_non_enumerable_property();
        var defineBuiltIn = require_define_built_in();
        var wellKnownSymbol = require_well_known_symbol();
        var Iterators = require_iterators();
        var IteratorsCore = require_iterators_core();
        var PROPER_FUNCTION_NAME = FunctionName.PROPER;
        var CONFIGURABLE_FUNCTION_NAME = FunctionName.CONFIGURABLE;
        var IteratorPrototype = IteratorsCore.IteratorPrototype;
        var BUGGY_SAFARI_ITERATORS = IteratorsCore.BUGGY_SAFARI_ITERATORS;
        var ITERATOR = wellKnownSymbol("iterator");
        var KEYS = "keys";
        var VALUES = "values";
        var ENTRIES = "entries";
        var returnThis = function returnThis() {
            return this;
        };
        module2.exports = function(Iterable, NAME, IteratorConstructor, next, DEFAULT, IS_SET, FORCED) {
            createIteratorConstructor(IteratorConstructor, NAME, next);
            var getIterationMethod = function getIterationMethod(KIND) {
                if (KIND === DEFAULT && defaultIterator) return defaultIterator;
                if (!BUGGY_SAFARI_ITERATORS && KIND && KIND in IterablePrototype) return IterablePrototype[KIND];
                switch(KIND){
                    case KEYS:
                        return function keys() {
                            return new IteratorConstructor(this, KIND);
                        };
                    case VALUES:
                        return function values() {
                            return new IteratorConstructor(this, KIND);
                        };
                    case ENTRIES:
                        return function entries() {
                            return new IteratorConstructor(this, KIND);
                        };
                }
                return function() {
                    return new IteratorConstructor(this);
                };
            };
            var TO_STRING_TAG = NAME + " Iterator";
            var INCORRECT_VALUES_NAME = false;
            var IterablePrototype = Iterable.prototype;
            var nativeIterator = IterablePrototype[ITERATOR] || IterablePrototype["@@iterator"] || DEFAULT && IterablePrototype[DEFAULT];
            var defaultIterator = !BUGGY_SAFARI_ITERATORS && nativeIterator || getIterationMethod(DEFAULT);
            var anyNativeIterator = NAME === "Array" ? IterablePrototype.entries || nativeIterator : nativeIterator;
            var CurrentIteratorPrototype, methods, KEY;
            if (anyNativeIterator) {
                CurrentIteratorPrototype = getPrototypeOf(anyNativeIterator.call(new Iterable()));
                if (CurrentIteratorPrototype !== Object.prototype && CurrentIteratorPrototype.next) {
                    if (!IS_PURE && getPrototypeOf(CurrentIteratorPrototype) !== IteratorPrototype) {
                        if (setPrototypeOf) {
                            setPrototypeOf(CurrentIteratorPrototype, IteratorPrototype);
                        } else if (!isCallable(CurrentIteratorPrototype[ITERATOR])) {
                            defineBuiltIn(CurrentIteratorPrototype, ITERATOR, returnThis);
                        }
                    }
                    setToStringTag(CurrentIteratorPrototype, TO_STRING_TAG, true, true);
                    if (IS_PURE) Iterators[TO_STRING_TAG] = returnThis;
                }
            }
            if (PROPER_FUNCTION_NAME && DEFAULT === VALUES && nativeIterator && nativeIterator.name !== VALUES) {
                if (!IS_PURE && CONFIGURABLE_FUNCTION_NAME) {
                    createNonEnumerableProperty(IterablePrototype, "name", VALUES);
                } else {
                    INCORRECT_VALUES_NAME = true;
                    defaultIterator = function values() {
                        return call(nativeIterator, this);
                    };
                }
            }
            if (DEFAULT) {
                methods = {
                    values: getIterationMethod(VALUES),
                    keys: IS_SET ? defaultIterator : getIterationMethod(KEYS),
                    entries: getIterationMethod(ENTRIES)
                };
                if (FORCED) for(KEY in methods){
                    if (BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME || !(KEY in IterablePrototype)) {
                        defineBuiltIn(IterablePrototype, KEY, methods[KEY]);
                    }
                }
                else $({
                    target: NAME,
                    proto: true,
                    forced: BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME
                }, methods);
            }
            if ((!IS_PURE || FORCED) && IterablePrototype[ITERATOR] !== defaultIterator) {
                defineBuiltIn(IterablePrototype, ITERATOR, defaultIterator, {
                    name: DEFAULT
                });
            }
            Iterators[NAME] = defaultIterator;
            return methods;
        };
    }
});
// node_modules/core-js/internals/create-iter-result-object.js
var require_create_iter_result_object = __commonJS({
    "node_modules/core-js/internals/create-iter-result-object.js": function(exports, module2) {
        "use strict";
        module2.exports = function(value, done) {
            return {
                value: value,
                done: done
            };
        };
    }
});
// node_modules/core-js/modules/es.array.iterator.js
var require_es_array_iterator = __commonJS({
    "node_modules/core-js/modules/es.array.iterator.js": function(exports, module2) {
        "use strict";
        var toIndexedObject = require_to_indexed_object();
        var addToUnscopables = require_add_to_unscopables();
        var Iterators = require_iterators();
        var InternalStateModule = require_internal_state();
        var defineProperty = require_object_define_property().f;
        var defineIterator = require_iterator_define();
        var createIterResultObject = require_create_iter_result_object();
        var IS_PURE = require_is_pure();
        var DESCRIPTORS = require_descriptors();
        var ARRAY_ITERATOR = "Array Iterator";
        var setInternalState = InternalStateModule.set;
        var getInternalState = InternalStateModule.getterFor(ARRAY_ITERATOR);
        module2.exports = defineIterator(Array, "Array", function(iterated, kind) {
            setInternalState(this, {
                type: ARRAY_ITERATOR,
                target: toIndexedObject(iterated),
                // target
                index: 0,
                // next index
                kind: kind
            });
        }, function() {
            var state = getInternalState(this);
            var target = state.target;
            var index = state.index++;
            if (!target || index >= target.length) {
                state.target = void 0;
                return createIterResultObject(void 0, true);
            }
            switch(state.kind){
                case "keys":
                    return createIterResultObject(index, false);
                case "values":
                    return createIterResultObject(target[index], false);
            }
            return createIterResultObject([
                index,
                target[index]
            ], false);
        }, "values");
        var values = Iterators.Arguments = Iterators.Array;
        addToUnscopables("keys");
        addToUnscopables("values");
        addToUnscopables("entries");
        if (!IS_PURE && DESCRIPTORS && values.name !== "values") try {
            defineProperty(values, "name", {
                value: "values"
            });
        } catch (error) {}
    }
});
// node_modules/core-js/internals/to-string-tag-support.js
var require_to_string_tag_support = __commonJS({
    "node_modules/core-js/internals/to-string-tag-support.js": function(exports, module2) {
        "use strict";
        var wellKnownSymbol = require_well_known_symbol();
        var TO_STRING_TAG = wellKnownSymbol("toStringTag");
        var test = {};
        test[TO_STRING_TAG] = "z";
        module2.exports = String(test) === "[object z]";
    }
});
// node_modules/core-js/internals/classof.js
var require_classof = __commonJS({
    "node_modules/core-js/internals/classof.js": function(exports, module2) {
        "use strict";
        var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
        var isCallable = require_is_callable();
        var classofRaw = require_classof_raw();
        var wellKnownSymbol = require_well_known_symbol();
        var TO_STRING_TAG = wellKnownSymbol("toStringTag");
        var $Object = Object;
        var CORRECT_ARGUMENTS = classofRaw(function() {
            return arguments;
        }()) === "Arguments";
        var tryGet = function tryGet(it, key) {
            try {
                return it[key];
            } catch (error) {}
        };
        module2.exports = TO_STRING_TAG_SUPPORT ? classofRaw : function(it) {
            var O, tag, result;
            return it === void 0 ? "Undefined" : it === null ? "Null" : typeof (tag = tryGet(O = $Object(it), TO_STRING_TAG)) == "string" ? tag : CORRECT_ARGUMENTS ? classofRaw(O) : (result = classofRaw(O)) === "Object" && isCallable(O.callee) ? "Arguments" : result;
        };
    }
});
// node_modules/core-js/internals/object-to-string.js
var require_object_to_string = __commonJS({
    "node_modules/core-js/internals/object-to-string.js": function(exports, module2) {
        "use strict";
        var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
        var classof = require_classof();
        module2.exports = TO_STRING_TAG_SUPPORT ? ({}).toString : function toString() {
            return "[object " + classof(this) + "]";
        };
    }
});
// node_modules/core-js/modules/es.object.to-string.js
var require_es_object_to_string = __commonJS({
    "node_modules/core-js/modules/es.object.to-string.js": function() {
        "use strict";
        var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
        var defineBuiltIn = require_define_built_in();
        var toString = require_object_to_string();
        if (!TO_STRING_TAG_SUPPORT) {
            defineBuiltIn(Object.prototype, "toString", toString, {
                unsafe: true
            });
        }
    }
});
// node_modules/core-js/internals/entry-unbind.js
var require_entry_unbind = __commonJS({
    "node_modules/core-js/internals/entry-unbind.js": function(exports, module2) {
        "use strict";
        var global2 = require_global();
        var uncurryThis = require_function_uncurry_this();
        module2.exports = function(CONSTRUCTOR, METHOD) {
            return uncurryThis(global2[CONSTRUCTOR].prototype[METHOD]);
        };
    }
});
// node_modules/core-js/es/array/iterator.js
var require_iterator = __commonJS({
    "node_modules/core-js/es/array/iterator.js": function(exports, module2) {
        "use strict";
        require_es_array_iterator();
        require_es_object_to_string();
        var entryUnbind = require_entry_unbind();
        module2.exports = entryUnbind("Array", "values");
    }
});
// node_modules/core-js/stable/array/iterator.js
var require_iterator2 = __commonJS({
    "node_modules/core-js/stable/array/iterator.js": function(exports, module2) {
        "use strict";
        var parent = require_iterator();
        module2.exports = parent;
    }
});
// node_modules/core-js/actual/array/iterator.js
var require_iterator3 = __commonJS({
    "node_modules/core-js/actual/array/iterator.js": function(exports, module2) {
        "use strict";
        var parent = require_iterator2();
        module2.exports = parent;
    }
});
// node_modules/core-js/modules/es.array.at.js
var require_es_array_at = __commonJS({
    "node_modules/core-js/modules/es.array.at.js": function() {
        "use strict";
        var $ = require_export();
        var toObject = require_to_object();
        var lengthOfArrayLike = require_length_of_array_like();
        var toIntegerOrInfinity = require_to_integer_or_infinity();
        var addToUnscopables = require_add_to_unscopables();
        $({
            target: "Array",
            proto: true
        }, {
            at: function at(index) {
                var O = toObject(this);
                var len = lengthOfArrayLike(O);
                var relativeIndex = toIntegerOrInfinity(index);
                var k = relativeIndex >= 0 ? relativeIndex : len + relativeIndex;
                return k < 0 || k >= len ? void 0 : O[k];
            }
        });
        addToUnscopables("at");
    }
});
// node_modules/core-js/es/array/at.js
var require_at = __commonJS({
    "node_modules/core-js/es/array/at.js": function(exports, module2) {
        "use strict";
        require_es_array_at();
        var entryUnbind = require_entry_unbind();
        module2.exports = entryUnbind("Array", "at");
    }
});
// node_modules/core-js/stable/array/at.js
var require_at2 = __commonJS({
    "node_modules/core-js/stable/array/at.js": function(exports, module2) {
        "use strict";
        var parent = require_at();
        module2.exports = parent;
    }
});
// node_modules/core-js/actual/array/at.js
var require_at3 = __commonJS({
    "node_modules/core-js/actual/array/at.js": function(exports, module2) {
        "use strict";
        var parent = require_at2();
        module2.exports = parent;
    }
});
// node_modules/core-js/internals/to-string.js
var require_to_string = __commonJS({
    "node_modules/core-js/internals/to-string.js": function(exports, module2) {
        "use strict";
        var classof = require_classof();
        var $String = String;
        module2.exports = function(argument) {
            if (classof(argument) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
            return $String(argument);
        };
    }
});
// node_modules/core-js/internals/string-multibyte.js
var require_string_multibyte = __commonJS({
    "node_modules/core-js/internals/string-multibyte.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var toIntegerOrInfinity = require_to_integer_or_infinity();
        var toString = require_to_string();
        var requireObjectCoercible = require_require_object_coercible();
        var charAt = uncurryThis("".charAt);
        var charCodeAt = uncurryThis("".charCodeAt);
        var stringSlice = uncurryThis("".slice);
        var createMethod = function createMethod(CONVERT_TO_STRING) {
            return function($this, pos) {
                var S = toString(requireObjectCoercible($this));
                var position = toIntegerOrInfinity(pos);
                var size = S.length;
                var first, second;
                if (position < 0 || position >= size) return CONVERT_TO_STRING ? "" : void 0;
                first = charCodeAt(S, position);
                return first < 55296 || first > 56319 || position + 1 === size || (second = charCodeAt(S, position + 1)) < 56320 || second > 57343 ? CONVERT_TO_STRING ? charAt(S, position) : first : CONVERT_TO_STRING ? stringSlice(S, position, position + 2) : (first - 55296 << 10) + (second - 56320) + 65536;
            };
        };
        module2.exports = {
            // `String.prototype.codePointAt` method
            // https://tc39.es/ecma262/#sec-string.prototype.codepointat
            codeAt: createMethod(false),
            // `String.prototype.at` method
            // https://github.com/mathiasbynens/String.prototype.at
            charAt: createMethod(true)
        };
    }
});
// node_modules/core-js/modules/es.string.iterator.js
var require_es_string_iterator = __commonJS({
    "node_modules/core-js/modules/es.string.iterator.js": function() {
        "use strict";
        var charAt = require_string_multibyte().charAt;
        var toString = require_to_string();
        var InternalStateModule = require_internal_state();
        var defineIterator = require_iterator_define();
        var createIterResultObject = require_create_iter_result_object();
        var STRING_ITERATOR = "String Iterator";
        var setInternalState = InternalStateModule.set;
        var getInternalState = InternalStateModule.getterFor(STRING_ITERATOR);
        defineIterator(String, "String", function(iterated) {
            setInternalState(this, {
                type: STRING_ITERATOR,
                string: toString(iterated),
                index: 0
            });
        }, function next() {
            var state = getInternalState(this);
            var string = state.string;
            var index = state.index;
            var point;
            if (index >= string.length) return createIterResultObject(void 0, true);
            point = charAt(string, index);
            state.index += point.length;
            return createIterResultObject(point, false);
        });
    }
});
// node_modules/core-js/internals/function-uncurry-this-clause.js
var require_function_uncurry_this_clause = __commonJS({
    "node_modules/core-js/internals/function-uncurry-this-clause.js": function(exports, module2) {
        "use strict";
        var classofRaw = require_classof_raw();
        var uncurryThis = require_function_uncurry_this();
        module2.exports = function(fn) {
            if (classofRaw(fn) === "Function") return uncurryThis(fn);
        };
    }
});
// node_modules/core-js/internals/function-bind-context.js
var require_function_bind_context = __commonJS({
    "node_modules/core-js/internals/function-bind-context.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this_clause();
        var aCallable = require_a_callable();
        var NATIVE_BIND = require_function_bind_native();
        var bind = uncurryThis(uncurryThis.bind);
        module2.exports = function(fn, that) {
            aCallable(fn);
            return that === void 0 ? fn : NATIVE_BIND ? bind(fn, that) : function() {
                return fn.apply(that, arguments);
            };
        };
    }
});
// node_modules/core-js/internals/iterator-close.js
var require_iterator_close = __commonJS({
    "node_modules/core-js/internals/iterator-close.js": function(exports, module2) {
        "use strict";
        var call = require_function_call();
        var anObject = require_an_object();
        var getMethod = require_get_method();
        module2.exports = function(iterator, kind, value) {
            var innerResult, innerError;
            anObject(iterator);
            try {
                innerResult = getMethod(iterator, "return");
                if (!innerResult) {
                    if (kind === "throw") throw value;
                    return value;
                }
                innerResult = call(innerResult, iterator);
            } catch (error) {
                innerError = true;
                innerResult = error;
            }
            if (kind === "throw") throw value;
            if (innerError) throw innerResult;
            anObject(innerResult);
            return value;
        };
    }
});
// node_modules/core-js/internals/call-with-safe-iteration-closing.js
var require_call_with_safe_iteration_closing = __commonJS({
    "node_modules/core-js/internals/call-with-safe-iteration-closing.js": function(exports, module2) {
        "use strict";
        var anObject = require_an_object();
        var iteratorClose = require_iterator_close();
        module2.exports = function(iterator, fn, value, ENTRIES) {
            try {
                return ENTRIES ? fn(anObject(value)[0], value[1]) : fn(value);
            } catch (error) {
                iteratorClose(iterator, "throw", error);
            }
        };
    }
});
// node_modules/core-js/internals/is-array-iterator-method.js
var require_is_array_iterator_method = __commonJS({
    "node_modules/core-js/internals/is-array-iterator-method.js": function(exports, module2) {
        "use strict";
        var wellKnownSymbol = require_well_known_symbol();
        var Iterators = require_iterators();
        var ITERATOR = wellKnownSymbol("iterator");
        var ArrayPrototype = Array.prototype;
        module2.exports = function(it) {
            return it !== void 0 && (Iterators.Array === it || ArrayPrototype[ITERATOR] === it);
        };
    }
});
// node_modules/core-js/internals/is-constructor.js
var require_is_constructor = __commonJS({
    "node_modules/core-js/internals/is-constructor.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var fails = require_fails();
        var isCallable = require_is_callable();
        var classof = require_classof();
        var getBuiltIn = require_get_built_in();
        var inspectSource = require_inspect_source();
        var noop = function noop() {};
        var construct = getBuiltIn("Reflect", "construct");
        var constructorRegExp = /^\s*(?:class|function)\b/;
        var exec = uncurryThis(constructorRegExp.exec);
        var INCORRECT_TO_STRING = !constructorRegExp.test(noop);
        var isConstructorModern = function isConstructor(argument) {
            if (!isCallable(argument)) return false;
            try {
                construct(noop, [], argument);
                return true;
            } catch (error) {
                return false;
            }
        };
        var isConstructorLegacy = function isConstructor(argument) {
            if (!isCallable(argument)) return false;
            switch(classof(argument)){
                case "AsyncFunction":
                case "GeneratorFunction":
                case "AsyncGeneratorFunction":
                    return false;
            }
            try {
                return INCORRECT_TO_STRING || !!exec(constructorRegExp, inspectSource(argument));
            } catch (error) {
                return true;
            }
        };
        isConstructorLegacy.sham = true;
        module2.exports = !construct || fails(function() {
            var called;
            return isConstructorModern(isConstructorModern.call) || !isConstructorModern(Object) || !isConstructorModern(function() {
                called = true;
            }) || called;
        }) ? isConstructorLegacy : isConstructorModern;
    }
});
// node_modules/core-js/internals/create-property.js
var require_create_property = __commonJS({
    "node_modules/core-js/internals/create-property.js": function(exports, module2) {
        "use strict";
        var DESCRIPTORS = require_descriptors();
        var definePropertyModule = require_object_define_property();
        var createPropertyDescriptor = require_create_property_descriptor();
        module2.exports = function(object, key, value) {
            if (DESCRIPTORS) definePropertyModule.f(object, key, createPropertyDescriptor(0, value));
            else object[key] = value;
        };
    }
});
// node_modules/core-js/internals/get-iterator-method.js
var require_get_iterator_method = __commonJS({
    "node_modules/core-js/internals/get-iterator-method.js": function(exports, module2) {
        "use strict";
        var classof = require_classof();
        var getMethod = require_get_method();
        var isNullOrUndefined = require_is_null_or_undefined();
        var Iterators = require_iterators();
        var wellKnownSymbol = require_well_known_symbol();
        var ITERATOR = wellKnownSymbol("iterator");
        module2.exports = function(it) {
            if (!isNullOrUndefined(it)) return getMethod(it, ITERATOR) || getMethod(it, "@@iterator") || Iterators[classof(it)];
        };
    }
});
// node_modules/core-js/internals/get-iterator.js
var require_get_iterator = __commonJS({
    "node_modules/core-js/internals/get-iterator.js": function(exports, module2) {
        "use strict";
        var call = require_function_call();
        var aCallable = require_a_callable();
        var anObject = require_an_object();
        var tryToString = require_try_to_string();
        var getIteratorMethod = require_get_iterator_method();
        var $TypeError = TypeError;
        module2.exports = function(argument, usingIterator) {
            var iteratorMethod = arguments.length < 2 ? getIteratorMethod(argument) : usingIterator;
            if (aCallable(iteratorMethod)) return anObject(call(iteratorMethod, argument));
            throw new $TypeError(tryToString(argument) + " is not iterable");
        };
    }
});
// node_modules/core-js/internals/array-from.js
var require_array_from = __commonJS({
    "node_modules/core-js/internals/array-from.js": function(exports, module2) {
        "use strict";
        var bind = require_function_bind_context();
        var call = require_function_call();
        var toObject = require_to_object();
        var callWithSafeIterationClosing = require_call_with_safe_iteration_closing();
        var isArrayIteratorMethod = require_is_array_iterator_method();
        var isConstructor = require_is_constructor();
        var lengthOfArrayLike = require_length_of_array_like();
        var createProperty = require_create_property();
        var getIterator = require_get_iterator();
        var getIteratorMethod = require_get_iterator_method();
        var $Array = Array;
        module2.exports = function from(arrayLike) {
            var O = toObject(arrayLike);
            var IS_CONSTRUCTOR = isConstructor(this);
            var argumentsLength = arguments.length;
            var mapfn = argumentsLength > 1 ? arguments[1] : void 0;
            var mapping = mapfn !== void 0;
            if (mapping) mapfn = bind(mapfn, argumentsLength > 2 ? arguments[2] : void 0);
            var iteratorMethod = getIteratorMethod(O);
            var index = 0;
            var length, result, step, iterator, next, value;
            if (iteratorMethod && !(this === $Array && isArrayIteratorMethod(iteratorMethod))) {
                result = IS_CONSTRUCTOR ? new this() : [];
                iterator = getIterator(O, iteratorMethod);
                next = iterator.next;
                for(; !(step = call(next, iterator)).done; index++){
                    value = mapping ? callWithSafeIterationClosing(iterator, mapfn, [
                        step.value,
                        index
                    ], true) : step.value;
                    createProperty(result, index, value);
                }
            } else {
                length = lengthOfArrayLike(O);
                result = IS_CONSTRUCTOR ? new this(length) : $Array(length);
                for(; length > index; index++){
                    value = mapping ? mapfn(O[index], index) : O[index];
                    createProperty(result, index, value);
                }
            }
            result.length = index;
            return result;
        };
    }
});
// node_modules/core-js/internals/check-correctness-of-iteration.js
var require_check_correctness_of_iteration = __commonJS({
    "node_modules/core-js/internals/check-correctness-of-iteration.js": function(exports, module2) {
        "use strict";
        var wellKnownSymbol = require_well_known_symbol();
        var ITERATOR = wellKnownSymbol("iterator");
        var SAFE_CLOSING = false;
        try {
            called = 0;
            iteratorWithReturn = {
                next: function next() {
                    return {
                        done: !!called++
                    };
                },
                "return": function() {
                    SAFE_CLOSING = true;
                }
            };
            iteratorWithReturn[ITERATOR] = function() {
                return this;
            };
            Array.from(iteratorWithReturn, function() {
                throw 2;
            });
        } catch (error) {}
        var called;
        var iteratorWithReturn;
        module2.exports = function(exec, SKIP_CLOSING) {
            try {
                if (!SKIP_CLOSING && !SAFE_CLOSING) return false;
            } catch (error) {
                return false;
            }
            var ITERATION_SUPPORT = false;
            try {
                var object = {};
                object[ITERATOR] = function() {
                    return {
                        next: function next() {
                            return {
                                done: ITERATION_SUPPORT = true
                            };
                        }
                    };
                };
                exec(object);
            } catch (error) {}
            return ITERATION_SUPPORT;
        };
    }
});
// node_modules/core-js/modules/es.array.from.js
var require_es_array_from = __commonJS({
    "node_modules/core-js/modules/es.array.from.js": function() {
        "use strict";
        var $ = require_export();
        var from = require_array_from();
        var checkCorrectnessOfIteration = require_check_correctness_of_iteration();
        var INCORRECT_ITERATION = !checkCorrectnessOfIteration(function(iterable) {
            Array.from(iterable);
        });
        $({
            target: "Array",
            stat: true,
            forced: INCORRECT_ITERATION
        }, {
            from: from
        });
    }
});
// node_modules/core-js/internals/path.js
var require_path = __commonJS({
    "node_modules/core-js/internals/path.js": function(exports, module2) {
        "use strict";
        var global2 = require_global();
        module2.exports = global2;
    }
});
// node_modules/core-js/es/array/from.js
var require_from = __commonJS({
    "node_modules/core-js/es/array/from.js": function(exports, module2) {
        "use strict";
        require_es_string_iterator();
        require_es_array_from();
        var path = require_path();
        module2.exports = path.Array.from;
    }
});
// node_modules/core-js/stable/array/from.js
var require_from2 = __commonJS({
    "node_modules/core-js/stable/array/from.js": function(exports, module2) {
        "use strict";
        var parent = require_from();
        module2.exports = parent;
    }
});
// node_modules/core-js/actual/array/from.js
var require_from3 = __commonJS({
    "node_modules/core-js/actual/array/from.js": function(exports, module2) {
        "use strict";
        var parent = require_from2();
        module2.exports = parent;
    }
});
// node_modules/core-js/modules/es.array.includes.js
var require_es_array_includes = __commonJS({
    "node_modules/core-js/modules/es.array.includes.js": function() {
        "use strict";
        var $ = require_export();
        var $includes = require_array_includes().includes;
        var fails = require_fails();
        var addToUnscopables = require_add_to_unscopables();
        var BROKEN_ON_SPARSE = fails(function() {
            return !Array(1).includes();
        });
        $({
            target: "Array",
            proto: true,
            forced: BROKEN_ON_SPARSE
        }, {
            includes: function includes(el) {
                return $includes(this, el, arguments.length > 1 ? arguments[1] : void 0);
            }
        });
        addToUnscopables("includes");
    }
});
// node_modules/core-js/es/array/includes.js
var require_includes = __commonJS({
    "node_modules/core-js/es/array/includes.js": function(exports, module2) {
        "use strict";
        require_es_array_includes();
        var entryUnbind = require_entry_unbind();
        module2.exports = entryUnbind("Array", "includes");
    }
});
// node_modules/core-js/stable/array/includes.js
var require_includes2 = __commonJS({
    "node_modules/core-js/stable/array/includes.js": function(exports, module2) {
        "use strict";
        var parent = require_includes();
        module2.exports = parent;
    }
});
// node_modules/core-js/actual/array/includes.js
var require_includes3 = __commonJS({
    "node_modules/core-js/actual/array/includes.js": function(exports, module2) {
        "use strict";
        var parent = require_includes2();
        module2.exports = parent;
    }
});
// node_modules/core-js/internals/is-array.js
var require_is_array = __commonJS({
    "node_modules/core-js/internals/is-array.js": function(exports, module2) {
        "use strict";
        var classof = require_classof_raw();
        module2.exports = Array.isArray || function isArray(argument) {
            return classof(argument) === "Array";
        };
    }
});
// node_modules/core-js/modules/es.array.reverse.js
var require_es_array_reverse = __commonJS({
    "node_modules/core-js/modules/es.array.reverse.js": function() {
        "use strict";
        var $ = require_export();
        var uncurryThis = require_function_uncurry_this();
        var isArray = require_is_array();
        var nativeReverse = uncurryThis([].reverse);
        var test = [
            1,
            2
        ];
        $({
            target: "Array",
            proto: true,
            forced: String(test) === String(test.reverse())
        }, {
            reverse: function reverse() {
                if (isArray(this)) this.length = this.length;
                return nativeReverse(this);
            }
        });
    }
});
// node_modules/core-js/es/array/reverse.js
var require_reverse = __commonJS({
    "node_modules/core-js/es/array/reverse.js": function(exports, module2) {
        "use strict";
        require_es_array_reverse();
        var entryUnbind = require_entry_unbind();
        module2.exports = entryUnbind("Array", "reverse");
    }
});
// node_modules/core-js/stable/array/reverse.js
var require_reverse2 = __commonJS({
    "node_modules/core-js/stable/array/reverse.js": function(exports, module2) {
        "use strict";
        var parent = require_reverse();
        module2.exports = parent;
    }
});
// node_modules/core-js/actual/array/reverse.js
var require_reverse3 = __commonJS({
    "node_modules/core-js/actual/array/reverse.js": function(exports, module2) {
        "use strict";
        var parent = require_reverse2();
        module2.exports = parent;
    }
});
// node_modules/core-js/internals/does-not-exceed-safe-integer.js
var require_does_not_exceed_safe_integer = __commonJS({
    "node_modules/core-js/internals/does-not-exceed-safe-integer.js": function(exports, module2) {
        "use strict";
        var $TypeError = TypeError;
        var MAX_SAFE_INTEGER = 9007199254740991;
        module2.exports = function(it) {
            if (it > MAX_SAFE_INTEGER) throw $TypeError("Maximum allowed index exceeded");
            return it;
        };
    }
});
// node_modules/core-js/internals/flatten-into-array.js
var require_flatten_into_array = __commonJS({
    "node_modules/core-js/internals/flatten-into-array.js": function(exports, module2) {
        "use strict";
        var isArray = require_is_array();
        var lengthOfArrayLike = require_length_of_array_like();
        var doesNotExceedSafeInteger = require_does_not_exceed_safe_integer();
        var bind = require_function_bind_context();
        var flattenIntoArray = function flattenIntoArray1(target, original, source, sourceLen, start, depth, mapper, thisArg) {
            var targetIndex = start;
            var sourceIndex = 0;
            var mapFn = mapper ? bind(mapper, thisArg) : false;
            var element, elementLen;
            while(sourceIndex < sourceLen){
                if (sourceIndex in source) {
                    element = mapFn ? mapFn(source[sourceIndex], sourceIndex, original) : source[sourceIndex];
                    if (depth > 0 && isArray(element)) {
                        elementLen = lengthOfArrayLike(element);
                        targetIndex = flattenIntoArray(target, original, element, elementLen, targetIndex, depth - 1) - 1;
                    } else {
                        doesNotExceedSafeInteger(targetIndex + 1);
                        target[targetIndex] = element;
                    }
                    targetIndex++;
                }
                sourceIndex++;
            }
            return targetIndex;
        };
        module2.exports = flattenIntoArray;
    }
});
// node_modules/core-js/internals/array-species-constructor.js
var require_array_species_constructor = __commonJS({
    "node_modules/core-js/internals/array-species-constructor.js": function(exports, module2) {
        "use strict";
        var isArray = require_is_array();
        var isConstructor = require_is_constructor();
        var isObject = require_is_object();
        var wellKnownSymbol = require_well_known_symbol();
        var SPECIES = wellKnownSymbol("species");
        var $Array = Array;
        module2.exports = function(originalArray) {
            var C;
            if (isArray(originalArray)) {
                C = originalArray.constructor;
                if (isConstructor(C) && (C === $Array || isArray(C.prototype))) C = void 0;
                else if (isObject(C)) {
                    C = C[SPECIES];
                    if (C === null) C = void 0;
                }
            }
            return C === void 0 ? $Array : C;
        };
    }
});
// node_modules/core-js/internals/array-species-create.js
var require_array_species_create = __commonJS({
    "node_modules/core-js/internals/array-species-create.js": function(exports, module2) {
        "use strict";
        var arraySpeciesConstructor = require_array_species_constructor();
        module2.exports = function(originalArray, length) {
            return new (arraySpeciesConstructor(originalArray))(length === 0 ? 0 : length);
        };
    }
});
// node_modules/core-js/modules/es.array.flat-map.js
var require_es_array_flat_map = __commonJS({
    "node_modules/core-js/modules/es.array.flat-map.js": function() {
        "use strict";
        var $ = require_export();
        var flattenIntoArray = require_flatten_into_array();
        var aCallable = require_a_callable();
        var toObject = require_to_object();
        var lengthOfArrayLike = require_length_of_array_like();
        var arraySpeciesCreate = require_array_species_create();
        $({
            target: "Array",
            proto: true
        }, {
            flatMap: function flatMap(callbackfn) {
                var O = toObject(this);
                var sourceLen = lengthOfArrayLike(O);
                var A;
                aCallable(callbackfn);
                A = arraySpeciesCreate(O, 0);
                A.length = flattenIntoArray(A, O, O, sourceLen, 0, 1, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
                return A;
            }
        });
    }
});
// node_modules/core-js/modules/es.array.unscopables.flat-map.js
var require_es_array_unscopables_flat_map = __commonJS({
    "node_modules/core-js/modules/es.array.unscopables.flat-map.js": function() {
        "use strict";
        var addToUnscopables = require_add_to_unscopables();
        addToUnscopables("flatMap");
    }
});
// node_modules/core-js/es/array/flat-map.js
var require_flat_map = __commonJS({
    "node_modules/core-js/es/array/flat-map.js": function(exports, module2) {
        "use strict";
        require_es_array_flat_map();
        require_es_array_unscopables_flat_map();
        var entryUnbind = require_entry_unbind();
        module2.exports = entryUnbind("Array", "flatMap");
    }
});
// node_modules/core-js/stable/array/flat-map.js
var require_flat_map2 = __commonJS({
    "node_modules/core-js/stable/array/flat-map.js": function(exports, module2) {
        "use strict";
        var parent = require_flat_map();
        module2.exports = parent;
    }
});
// node_modules/core-js/actual/array/flat-map.js
var require_flat_map3 = __commonJS({
    "node_modules/core-js/actual/array/flat-map.js": function(exports, module2) {
        "use strict";
        var parent = require_flat_map2();
        module2.exports = parent;
    }
});
// node_modules/core-js/internals/string-repeat.js
var require_string_repeat = __commonJS({
    "node_modules/core-js/internals/string-repeat.js": function(exports, module2) {
        "use strict";
        var toIntegerOrInfinity = require_to_integer_or_infinity();
        var toString = require_to_string();
        var requireObjectCoercible = require_require_object_coercible();
        var $RangeError = RangeError;
        module2.exports = function repeat(count) {
            var str = toString(requireObjectCoercible(this));
            var result = "";
            var n = toIntegerOrInfinity(count);
            if (n < 0 || n === Infinity) throw new $RangeError("Wrong number of repetitions");
            for(; n > 0; (n >>>= 1) && (str += str))if (n & 1) result += str;
            return result;
        };
    }
});
// node_modules/core-js/internals/string-pad.js
var require_string_pad = __commonJS({
    "node_modules/core-js/internals/string-pad.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var toLength = require_to_length();
        var toString = require_to_string();
        var $repeat = require_string_repeat();
        var requireObjectCoercible = require_require_object_coercible();
        var repeat = uncurryThis($repeat);
        var stringSlice = uncurryThis("".slice);
        var ceil = Math.ceil;
        var createMethod = function createMethod(IS_END) {
            return function($this, maxLength, fillString) {
                var S = toString(requireObjectCoercible($this));
                var intMaxLength = toLength(maxLength);
                var stringLength = S.length;
                var fillStr = fillString === void 0 ? " " : toString(fillString);
                var fillLen, stringFiller;
                if (intMaxLength <= stringLength || fillStr === "") return S;
                fillLen = intMaxLength - stringLength;
                stringFiller = repeat(fillStr, ceil(fillLen / fillStr.length));
                if (stringFiller.length > fillLen) stringFiller = stringSlice(stringFiller, 0, fillLen);
                return IS_END ? S + stringFiller : stringFiller + S;
            };
        };
        module2.exports = {
            // `String.prototype.padStart` method
            // https://tc39.es/ecma262/#sec-string.prototype.padstart
            start: createMethod(false),
            // `String.prototype.padEnd` method
            // https://tc39.es/ecma262/#sec-string.prototype.padend
            end: createMethod(true)
        };
    }
});
// node_modules/core-js/internals/string-pad-webkit-bug.js
var require_string_pad_webkit_bug = __commonJS({
    "node_modules/core-js/internals/string-pad-webkit-bug.js": function(exports, module2) {
        "use strict";
        var userAgent = require_engine_user_agent();
        module2.exports = /Version\/10(?:\.\d+){1,2}(?: [\w./]+)?(?: Mobile\/\w+)? Safari\//.test(userAgent);
    }
});
// node_modules/core-js/modules/es.string.pad-start.js
var require_es_string_pad_start = __commonJS({
    "node_modules/core-js/modules/es.string.pad-start.js": function() {
        "use strict";
        var $ = require_export();
        var $padStart = require_string_pad().start;
        var WEBKIT_BUG = require_string_pad_webkit_bug();
        $({
            target: "String",
            proto: true,
            forced: WEBKIT_BUG
        }, {
            padStart: function padStart(maxLength) {
                return $padStart(this, maxLength, arguments.length > 1 ? arguments[1] : void 0);
            }
        });
    }
});
// node_modules/core-js/es/string/pad-start.js
var require_pad_start = __commonJS({
    "node_modules/core-js/es/string/pad-start.js": function(exports, module2) {
        "use strict";
        require_es_string_pad_start();
        var entryUnbind = require_entry_unbind();
        module2.exports = entryUnbind("String", "padStart");
    }
});
// node_modules/core-js/stable/string/pad-start.js
var require_pad_start2 = __commonJS({
    "node_modules/core-js/stable/string/pad-start.js": function(exports, module2) {
        "use strict";
        var parent = require_pad_start();
        module2.exports = parent;
    }
});
// node_modules/core-js/actual/string/pad-start.js
var require_pad_start3 = __commonJS({
    "node_modules/core-js/actual/string/pad-start.js": function(exports, module2) {
        "use strict";
        var parent = require_pad_start2();
        module2.exports = parent;
    }
});
// node_modules/core-js/internals/regexp-flags.js
var require_regexp_flags = __commonJS({
    "node_modules/core-js/internals/regexp-flags.js": function(exports, module2) {
        "use strict";
        var anObject = require_an_object();
        module2.exports = function() {
            var that = anObject(this);
            var result = "";
            if (that.hasIndices) result += "d";
            if (that.global) result += "g";
            if (that.ignoreCase) result += "i";
            if (that.multiline) result += "m";
            if (that.dotAll) result += "s";
            if (that.unicode) result += "u";
            if (that.unicodeSets) result += "v";
            if (that.sticky) result += "y";
            return result;
        };
    }
});
// node_modules/core-js/internals/regexp-sticky-helpers.js
var require_regexp_sticky_helpers = __commonJS({
    "node_modules/core-js/internals/regexp-sticky-helpers.js": function(exports, module2) {
        "use strict";
        var fails = require_fails();
        var global2 = require_global();
        var $RegExp = global2.RegExp;
        var UNSUPPORTED_Y = fails(function() {
            var re = $RegExp("a", "y");
            re.lastIndex = 2;
            return re.exec("abcd") !== null;
        });
        var MISSED_STICKY = UNSUPPORTED_Y || fails(function() {
            return !$RegExp("a", "y").sticky;
        });
        var BROKEN_CARET = UNSUPPORTED_Y || fails(function() {
            var re = $RegExp("^r", "gy");
            re.lastIndex = 2;
            return re.exec("str") !== null;
        });
        module2.exports = {
            BROKEN_CARET: BROKEN_CARET,
            MISSED_STICKY: MISSED_STICKY,
            UNSUPPORTED_Y: UNSUPPORTED_Y
        };
    }
});
// node_modules/core-js/internals/regexp-unsupported-dot-all.js
var require_regexp_unsupported_dot_all = __commonJS({
    "node_modules/core-js/internals/regexp-unsupported-dot-all.js": function(exports, module2) {
        "use strict";
        var fails = require_fails();
        var global2 = require_global();
        var $RegExp = global2.RegExp;
        module2.exports = fails(function() {
            var re = $RegExp(".", "s");
            return !(re.dotAll && re.test("\n") && re.flags === "s");
        });
    }
});
// node_modules/core-js/internals/regexp-unsupported-ncg.js
var require_regexp_unsupported_ncg = __commonJS({
    "node_modules/core-js/internals/regexp-unsupported-ncg.js": function(exports, module2) {
        "use strict";
        var fails = require_fails();
        var global2 = require_global();
        var $RegExp = global2.RegExp;
        module2.exports = fails(function() {
            var re = $RegExp("(?<a>b)", "g");
            return re.exec("b").groups.a !== "b" || "b".replace(re, "$<a>c") !== "bc";
        });
    }
});
// node_modules/core-js/internals/regexp-exec.js
var require_regexp_exec = __commonJS({
    "node_modules/core-js/internals/regexp-exec.js": function(exports, module2) {
        "use strict";
        var call = require_function_call();
        var uncurryThis = require_function_uncurry_this();
        var toString = require_to_string();
        var regexpFlags = require_regexp_flags();
        var stickyHelpers = require_regexp_sticky_helpers();
        var shared = require_shared();
        var create = require_object_create();
        var getInternalState = require_internal_state().get;
        var UNSUPPORTED_DOT_ALL = require_regexp_unsupported_dot_all();
        var UNSUPPORTED_NCG = require_regexp_unsupported_ncg();
        var nativeReplace = shared("native-string-replace", String.prototype.replace);
        var nativeExec = RegExp.prototype.exec;
        var patchedExec = nativeExec;
        var charAt = uncurryThis("".charAt);
        var indexOf = uncurryThis("".indexOf);
        var replace = uncurryThis("".replace);
        var stringSlice = uncurryThis("".slice);
        var UPDATES_LAST_INDEX_WRONG = function() {
            var re1 = /a/;
            var re2 = /b*/g;
            call(nativeExec, re1, "a");
            call(nativeExec, re2, "a");
            return re1.lastIndex !== 0 || re2.lastIndex !== 0;
        }();
        var UNSUPPORTED_Y = stickyHelpers.BROKEN_CARET;
        var NPCG_INCLUDED = /()??/.exec("")[1] !== void 0;
        var PATCH = UPDATES_LAST_INDEX_WRONG || NPCG_INCLUDED || UNSUPPORTED_Y || UNSUPPORTED_DOT_ALL || UNSUPPORTED_NCG;
        if (PATCH) {
            patchedExec = function exec(string) {
                var re = this;
                var state = getInternalState(re);
                var str = toString(string);
                var raw = state.raw;
                var result, reCopy, lastIndex, match, i, object, group;
                if (raw) {
                    raw.lastIndex = re.lastIndex;
                    result = call(patchedExec, raw, str);
                    re.lastIndex = raw.lastIndex;
                    return result;
                }
                var groups = state.groups;
                var sticky = UNSUPPORTED_Y && re.sticky;
                var flags = call(regexpFlags, re);
                var source = re.source;
                var charsAdded = 0;
                var strCopy = str;
                if (sticky) {
                    flags = replace(flags, "y", "");
                    if (indexOf(flags, "g") === -1) {
                        flags += "g";
                    }
                    strCopy = stringSlice(str, re.lastIndex);
                    if (re.lastIndex > 0 && (!re.multiline || re.multiline && charAt(str, re.lastIndex - 1) !== "\n")) {
                        source = "(?: " + source + ")";
                        strCopy = " " + strCopy;
                        charsAdded++;
                    }
                    reCopy = new RegExp("^(?:" + source + ")", flags);
                }
                if (NPCG_INCLUDED) {
                    reCopy = new RegExp("^" + source + "$(?!\\s)", flags);
                }
                if (UPDATES_LAST_INDEX_WRONG) lastIndex = re.lastIndex;
                match = call(nativeExec, sticky ? reCopy : re, strCopy);
                if (sticky) {
                    if (match) {
                        match.input = stringSlice(match.input, charsAdded);
                        match[0] = stringSlice(match[0], charsAdded);
                        match.index = re.lastIndex;
                        re.lastIndex += match[0].length;
                    } else re.lastIndex = 0;
                } else if (UPDATES_LAST_INDEX_WRONG && match) {
                    re.lastIndex = re.global ? match.index + match[0].length : lastIndex;
                }
                if (NPCG_INCLUDED && match && match.length > 1) {
                    call(nativeReplace, match[0], reCopy, function() {
                        for(i = 1; i < arguments.length - 2; i++){
                            if (arguments[i] === void 0) match[i] = void 0;
                        }
                    });
                }
                if (match && groups) {
                    match.groups = object = create(null);
                    for(i = 0; i < groups.length; i++){
                        group = groups[i];
                        object[group[0]] = match[group[1]];
                    }
                }
                return match;
            };
        }
        module2.exports = patchedExec;
    }
});
// node_modules/core-js/modules/es.regexp.exec.js
var require_es_regexp_exec = __commonJS({
    "node_modules/core-js/modules/es.regexp.exec.js": function() {
        "use strict";
        var $ = require_export();
        var exec = require_regexp_exec();
        $({
            target: "RegExp",
            proto: true,
            forced: /./.exec !== exec
        }, {
            exec: exec
        });
    }
});
// node_modules/core-js/internals/function-apply.js
var require_function_apply = __commonJS({
    "node_modules/core-js/internals/function-apply.js": function(exports, module2) {
        "use strict";
        var NATIVE_BIND = require_function_bind_native();
        var FunctionPrototype = Function.prototype;
        var apply = FunctionPrototype.apply;
        var call = FunctionPrototype.call;
        module2.exports = typeof Reflect == "object" && Reflect.apply || (NATIVE_BIND ? call.bind(apply) : function() {
            return call.apply(apply, arguments);
        });
    }
});
// node_modules/core-js/internals/fix-regexp-well-known-symbol-logic.js
var require_fix_regexp_well_known_symbol_logic = __commonJS({
    "node_modules/core-js/internals/fix-regexp-well-known-symbol-logic.js": function(exports, module2) {
        "use strict";
        require_es_regexp_exec();
        var call = require_function_call();
        var defineBuiltIn = require_define_built_in();
        var regexpExec = require_regexp_exec();
        var fails = require_fails();
        var wellKnownSymbol = require_well_known_symbol();
        var createNonEnumerableProperty = require_create_non_enumerable_property();
        var SPECIES = wellKnownSymbol("species");
        var RegExpPrototype = RegExp.prototype;
        module2.exports = function(KEY, exec, FORCED, SHAM) {
            var SYMBOL = wellKnownSymbol(KEY);
            var DELEGATES_TO_SYMBOL = !fails(function() {
                var O = {};
                O[SYMBOL] = function() {
                    return 7;
                };
                return ""[KEY](O) !== 7;
            });
            var DELEGATES_TO_EXEC = DELEGATES_TO_SYMBOL && !fails(function() {
                var execCalled = false;
                var re = /a/;
                if (KEY === "split") {
                    re = {};
                    re.constructor = {};
                    re.constructor[SPECIES] = function() {
                        return re;
                    };
                    re.flags = "";
                    re[SYMBOL] = /./[SYMBOL];
                }
                re.exec = function() {
                    execCalled = true;
                    return null;
                };
                re[SYMBOL]("");
                return !execCalled;
            });
            if (!DELEGATES_TO_SYMBOL || !DELEGATES_TO_EXEC || FORCED) {
                var nativeRegExpMethod = /./[SYMBOL];
                var methods = exec(SYMBOL, ""[KEY], function(nativeMethod, regexp, str, arg2, forceStringMethod) {
                    var $exec = regexp.exec;
                    if ($exec === regexpExec || $exec === RegExpPrototype.exec) {
                        if (DELEGATES_TO_SYMBOL && !forceStringMethod) {
                            return {
                                done: true,
                                value: call(nativeRegExpMethod, regexp, str, arg2)
                            };
                        }
                        return {
                            done: true,
                            value: call(nativeMethod, str, regexp, arg2)
                        };
                    }
                    return {
                        done: false
                    };
                });
                defineBuiltIn(String.prototype, KEY, methods[0]);
                defineBuiltIn(RegExpPrototype, SYMBOL, methods[1]);
            }
            if (SHAM) createNonEnumerableProperty(RegExpPrototype[SYMBOL], "sham", true);
        };
    }
});
// node_modules/core-js/internals/advance-string-index.js
var require_advance_string_index = __commonJS({
    "node_modules/core-js/internals/advance-string-index.js": function(exports, module2) {
        "use strict";
        var charAt = require_string_multibyte().charAt;
        module2.exports = function(S, index, unicode) {
            return index + (unicode ? charAt(S, index).length : 1);
        };
    }
});
// node_modules/core-js/internals/get-substitution.js
var require_get_substitution = __commonJS({
    "node_modules/core-js/internals/get-substitution.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var toObject = require_to_object();
        var floor = Math.floor;
        var charAt = uncurryThis("".charAt);
        var replace = uncurryThis("".replace);
        var stringSlice = uncurryThis("".slice);
        var SUBSTITUTION_SYMBOLS = /\$([$&'`]|\d{1,2}|<[^>]*>)/g;
        var SUBSTITUTION_SYMBOLS_NO_NAMED = /\$([$&'`]|\d{1,2})/g;
        module2.exports = function(matched, str, position, captures, namedCaptures, replacement) {
            var tailPos = position + matched.length;
            var m = captures.length;
            var symbols = SUBSTITUTION_SYMBOLS_NO_NAMED;
            if (namedCaptures !== void 0) {
                namedCaptures = toObject(namedCaptures);
                symbols = SUBSTITUTION_SYMBOLS;
            }
            return replace(replacement, symbols, function(match, ch) {
                var capture;
                switch(charAt(ch, 0)){
                    case "$":
                        return "$";
                    case "&":
                        return matched;
                    case "`":
                        return stringSlice(str, 0, position);
                    case "'":
                        return stringSlice(str, tailPos);
                    case "<":
                        capture = namedCaptures[stringSlice(ch, 1, -1)];
                        break;
                    default:
                        var n = +ch;
                        if (n === 0) return match;
                        if (n > m) {
                            var f = floor(n / 10);
                            if (f === 0) return match;
                            if (f <= m) return captures[f - 1] === void 0 ? charAt(ch, 1) : captures[f - 1] + charAt(ch, 1);
                            return match;
                        }
                        capture = captures[n - 1];
                }
                return capture === void 0 ? "" : capture;
            });
        };
    }
});
// node_modules/core-js/internals/regexp-exec-abstract.js
var require_regexp_exec_abstract = __commonJS({
    "node_modules/core-js/internals/regexp-exec-abstract.js": function(exports, module2) {
        "use strict";
        var call = require_function_call();
        var anObject = require_an_object();
        var isCallable = require_is_callable();
        var classof = require_classof_raw();
        var regexpExec = require_regexp_exec();
        var $TypeError = TypeError;
        module2.exports = function(R, S) {
            var exec = R.exec;
            if (isCallable(exec)) {
                var result = call(exec, R, S);
                if (result !== null) anObject(result);
                return result;
            }
            if (classof(R) === "RegExp") return call(regexpExec, R, S);
            throw new $TypeError("RegExp#exec called on incompatible receiver");
        };
    }
});
// node_modules/core-js/modules/es.string.replace.js
var require_es_string_replace = __commonJS({
    "node_modules/core-js/modules/es.string.replace.js": function() {
        "use strict";
        var apply = require_function_apply();
        var call = require_function_call();
        var uncurryThis = require_function_uncurry_this();
        var fixRegExpWellKnownSymbolLogic = require_fix_regexp_well_known_symbol_logic();
        var fails = require_fails();
        var anObject = require_an_object();
        var isCallable = require_is_callable();
        var isNullOrUndefined = require_is_null_or_undefined();
        var toIntegerOrInfinity = require_to_integer_or_infinity();
        var toLength = require_to_length();
        var toString = require_to_string();
        var requireObjectCoercible = require_require_object_coercible();
        var advanceStringIndex = require_advance_string_index();
        var getMethod = require_get_method();
        var getSubstitution = require_get_substitution();
        var regExpExec = require_regexp_exec_abstract();
        var wellKnownSymbol = require_well_known_symbol();
        var REPLACE = wellKnownSymbol("replace");
        var max = Math.max;
        var min = Math.min;
        var concat = uncurryThis([].concat);
        var push = uncurryThis([].push);
        var stringIndexOf = uncurryThis("".indexOf);
        var stringSlice = uncurryThis("".slice);
        var maybeToString = function maybeToString(it) {
            return it === void 0 ? it : String(it);
        };
        var REPLACE_KEEPS_$0 = function() {
            return "a".replace(/./, "$0") === "$0";
        }();
        var REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE = function() {
            if (/./[REPLACE]) {
                return /./[REPLACE]("a", "$0") === "";
            }
            return false;
        }();
        var REPLACE_SUPPORTS_NAMED_GROUPS = !fails(function() {
            var re = /./;
            re.exec = function() {
                var result = [];
                result.groups = {
                    a: "7"
                };
                return result;
            };
            return "".replace(re, "$<a>") !== "7";
        });
        fixRegExpWellKnownSymbolLogic("replace", function(_, nativeReplace, maybeCallNative) {
            var UNSAFE_SUBSTITUTE = REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE ? "$" : "$0";
            return [
                // `String.prototype.replace` method
                // https://tc39.es/ecma262/#sec-string.prototype.replace
                function replace(searchValue, replaceValue) {
                    var O = requireObjectCoercible(this);
                    var replacer = isNullOrUndefined(searchValue) ? void 0 : getMethod(searchValue, REPLACE);
                    return replacer ? call(replacer, searchValue, O, replaceValue) : call(nativeReplace, toString(O), searchValue, replaceValue);
                },
                // `RegExp.prototype[@@replace]` method
                // https://tc39.es/ecma262/#sec-regexp.prototype-@@replace
                function(string, replaceValue) {
                    var rx = anObject(this);
                    var S = toString(string);
                    if (typeof replaceValue == "string" && stringIndexOf(replaceValue, UNSAFE_SUBSTITUTE) === -1 && stringIndexOf(replaceValue, "$<") === -1) {
                        var res = maybeCallNative(nativeReplace, rx, S, replaceValue);
                        if (res.done) return res.value;
                    }
                    var functionalReplace = isCallable(replaceValue);
                    if (!functionalReplace) replaceValue = toString(replaceValue);
                    var global2 = rx.global;
                    var fullUnicode;
                    if (global2) {
                        fullUnicode = rx.unicode;
                        rx.lastIndex = 0;
                    }
                    var results = [];
                    var result;
                    while(true){
                        result = regExpExec(rx, S);
                        if (result === null) break;
                        push(results, result);
                        if (!global2) break;
                        var matchStr = toString(result[0]);
                        if (matchStr === "") rx.lastIndex = advanceStringIndex(S, toLength(rx.lastIndex), fullUnicode);
                    }
                    var accumulatedResult = "";
                    var nextSourcePosition = 0;
                    for(var i = 0; i < results.length; i++){
                        result = results[i];
                        var matched = toString(result[0]);
                        var position = max(min(toIntegerOrInfinity(result.index), S.length), 0);
                        var captures = [];
                        var replacement;
                        for(var j = 1; j < result.length; j++)push(captures, maybeToString(result[j]));
                        var namedCaptures = result.groups;
                        if (functionalReplace) {
                            var replacerArgs = concat([
                                matched
                            ], captures, position, S);
                            if (namedCaptures !== void 0) push(replacerArgs, namedCaptures);
                            replacement = toString(apply(replaceValue, void 0, replacerArgs));
                        } else {
                            replacement = getSubstitution(matched, S, position, captures, namedCaptures, replaceValue);
                        }
                        if (position >= nextSourcePosition) {
                            accumulatedResult += stringSlice(S, nextSourcePosition, position) + replacement;
                            nextSourcePosition = position + matched.length;
                        }
                    }
                    return accumulatedResult + stringSlice(S, nextSourcePosition);
                }
            ];
        }, !REPLACE_SUPPORTS_NAMED_GROUPS || !REPLACE_KEEPS_$0 || REGEXP_REPLACE_SUBSTITUTES_UNDEFINED_CAPTURE);
    }
});
// node_modules/core-js/internals/is-regexp.js
var require_is_regexp = __commonJS({
    "node_modules/core-js/internals/is-regexp.js": function(exports, module2) {
        "use strict";
        var isObject = require_is_object();
        var classof = require_classof_raw();
        var wellKnownSymbol = require_well_known_symbol();
        var MATCH = wellKnownSymbol("match");
        module2.exports = function(it) {
            var isRegExp;
            return isObject(it) && ((isRegExp = it[MATCH]) !== void 0 ? !!isRegExp : classof(it) === "RegExp");
        };
    }
});
// node_modules/core-js/internals/regexp-get-flags.js
var require_regexp_get_flags = __commonJS({
    "node_modules/core-js/internals/regexp-get-flags.js": function(exports, module2) {
        "use strict";
        var call = require_function_call();
        var hasOwn = require_has_own_property();
        var isPrototypeOf = require_object_is_prototype_of();
        var regExpFlags = require_regexp_flags();
        var RegExpPrototype = RegExp.prototype;
        module2.exports = function(R) {
            var flags = R.flags;
            return flags === void 0 && !("flags" in RegExpPrototype) && !hasOwn(R, "flags") && isPrototypeOf(RegExpPrototype, R) ? call(regExpFlags, R) : flags;
        };
    }
});
// node_modules/core-js/modules/es.string.replace-all.js
var require_es_string_replace_all = __commonJS({
    "node_modules/core-js/modules/es.string.replace-all.js": function() {
        "use strict";
        var $ = require_export();
        var call = require_function_call();
        var uncurryThis = require_function_uncurry_this();
        var requireObjectCoercible = require_require_object_coercible();
        var isCallable = require_is_callable();
        var isNullOrUndefined = require_is_null_or_undefined();
        var isRegExp = require_is_regexp();
        var toString = require_to_string();
        var getMethod = require_get_method();
        var getRegExpFlags = require_regexp_get_flags();
        var getSubstitution = require_get_substitution();
        var wellKnownSymbol = require_well_known_symbol();
        var IS_PURE = require_is_pure();
        var REPLACE = wellKnownSymbol("replace");
        var $TypeError = TypeError;
        var indexOf = uncurryThis("".indexOf);
        var replace = uncurryThis("".replace);
        var stringSlice = uncurryThis("".slice);
        var max = Math.max;
        $({
            target: "String",
            proto: true
        }, {
            replaceAll: function replaceAll(searchValue, replaceValue) {
                var O = requireObjectCoercible(this);
                var IS_REG_EXP, flags, replacer, string, searchString, functionalReplace, searchLength, advanceBy, replacement;
                var position = 0;
                var endOfLastMatch = 0;
                var result = "";
                if (!isNullOrUndefined(searchValue)) {
                    IS_REG_EXP = isRegExp(searchValue);
                    if (IS_REG_EXP) {
                        flags = toString(requireObjectCoercible(getRegExpFlags(searchValue)));
                        if (!~indexOf(flags, "g")) throw new $TypeError("`.replaceAll` does not allow non-global regexes");
                    }
                    replacer = getMethod(searchValue, REPLACE);
                    if (replacer) {
                        return call(replacer, searchValue, O, replaceValue);
                    } else if (IS_PURE && IS_REG_EXP) {
                        return replace(toString(O), searchValue, replaceValue);
                    }
                }
                string = toString(O);
                searchString = toString(searchValue);
                functionalReplace = isCallable(replaceValue);
                if (!functionalReplace) replaceValue = toString(replaceValue);
                searchLength = searchString.length;
                advanceBy = max(1, searchLength);
                position = indexOf(string, searchString);
                while(position !== -1){
                    replacement = functionalReplace ? toString(replaceValue(searchString, position, string)) : getSubstitution(searchString, string, position, [], void 0, replaceValue);
                    result += stringSlice(string, endOfLastMatch, position) + replacement;
                    endOfLastMatch = position + searchLength;
                    position = position + advanceBy > string.length ? -1 : indexOf(string, searchString, position + advanceBy);
                }
                if (endOfLastMatch < string.length) {
                    result += stringSlice(string, endOfLastMatch);
                }
                return result;
            }
        });
    }
});
// node_modules/core-js/es/string/replace-all.js
var require_replace_all = __commonJS({
    "node_modules/core-js/es/string/replace-all.js": function(exports, module2) {
        "use strict";
        require_es_regexp_exec();
        require_es_string_replace();
        require_es_string_replace_all();
        var entryUnbind = require_entry_unbind();
        module2.exports = entryUnbind("String", "replaceAll");
    }
});
// node_modules/core-js/stable/string/replace-all.js
var require_replace_all2 = __commonJS({
    "node_modules/core-js/stable/string/replace-all.js": function(exports, module2) {
        "use strict";
        var parent = require_replace_all();
        module2.exports = parent;
    }
});
// node_modules/core-js/actual/string/replace-all.js
var require_replace_all3 = __commonJS({
    "node_modules/core-js/actual/string/replace-all.js": function(exports, module2) {
        "use strict";
        var parent = require_replace_all2();
        module2.exports = parent;
    }
});
// node_modules/core-js/internals/object-to-array.js
var require_object_to_array = __commonJS({
    "node_modules/core-js/internals/object-to-array.js": function(exports, module2) {
        "use strict";
        var DESCRIPTORS = require_descriptors();
        var fails = require_fails();
        var uncurryThis = require_function_uncurry_this();
        var objectGetPrototypeOf = require_object_get_prototype_of();
        var objectKeys = require_object_keys();
        var toIndexedObject = require_to_indexed_object();
        var $propertyIsEnumerable = require_object_property_is_enumerable().f;
        var propertyIsEnumerable = uncurryThis($propertyIsEnumerable);
        var push = uncurryThis([].push);
        var IE_BUG = DESCRIPTORS && fails(function() {
            var O = /* @__PURE__ */ Object.create(null);
            O[2] = 2;
            return !propertyIsEnumerable(O, 2);
        });
        var createMethod = function createMethod(TO_ENTRIES) {
            return function(it) {
                var O = toIndexedObject(it);
                var keys = objectKeys(O);
                var IE_WORKAROUND = IE_BUG && objectGetPrototypeOf(O) === null;
                var length = keys.length;
                var i = 0;
                var result = [];
                var key;
                while(length > i){
                    key = keys[i++];
                    if (!DESCRIPTORS || (IE_WORKAROUND ? key in O : propertyIsEnumerable(O, key))) {
                        push(result, TO_ENTRIES ? [
                            key,
                            O[key]
                        ] : O[key]);
                    }
                }
                return result;
            };
        };
        module2.exports = {
            // `Object.entries` method
            // https://tc39.es/ecma262/#sec-object.entries
            entries: createMethod(true),
            // `Object.values` method
            // https://tc39.es/ecma262/#sec-object.values
            values: createMethod(false)
        };
    }
});
// node_modules/core-js/modules/es.object.entries.js
var require_es_object_entries = __commonJS({
    "node_modules/core-js/modules/es.object.entries.js": function() {
        "use strict";
        var $ = require_export();
        var $entries = require_object_to_array().entries;
        $({
            target: "Object",
            stat: true
        }, {
            entries: function entries(O) {
                return $entries(O);
            }
        });
    }
});
// node_modules/core-js/es/object/entries.js
var require_entries = __commonJS({
    "node_modules/core-js/es/object/entries.js": function(exports, module2) {
        "use strict";
        require_es_object_entries();
        var path = require_path();
        module2.exports = path.Object.entries;
    }
});
// node_modules/core-js/stable/object/entries.js
var require_entries2 = __commonJS({
    "node_modules/core-js/stable/object/entries.js": function(exports, module2) {
        "use strict";
        var parent = require_entries();
        module2.exports = parent;
    }
});
// node_modules/core-js/actual/object/entries.js
var require_entries3 = __commonJS({
    "node_modules/core-js/actual/object/entries.js": function(exports, module2) {
        "use strict";
        var parent = require_entries2();
        module2.exports = parent;
    }
});
// node_modules/core-js/internals/array-slice.js
var require_array_slice = __commonJS({
    "node_modules/core-js/internals/array-slice.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        module2.exports = uncurryThis([].slice);
    }
});
// node_modules/core-js/internals/function-bind.js
var require_function_bind = __commonJS({
    "node_modules/core-js/internals/function-bind.js": function(exports, module2) {
        "use strict";
        var uncurryThis = require_function_uncurry_this();
        var aCallable = require_a_callable();
        var isObject = require_is_object();
        var hasOwn = require_has_own_property();
        var arraySlice = require_array_slice();
        var NATIVE_BIND = require_function_bind_native();
        var $Function = Function;
        var concat = uncurryThis([].concat);
        var join = uncurryThis([].join);
        var factories = {};
        var construct = function construct(C, argsLength, args) {
            if (!hasOwn(factories, argsLength)) {
                var list = [];
                var i = 0;
                for(; i < argsLength; i++)list[i] = "a[" + i + "]";
                factories[argsLength] = $Function("C,a", "return new C(" + join(list, ",") + ")");
            }
            return factories[argsLength](C, args);
        };
        module2.exports = NATIVE_BIND ? $Function.bind : function bind(that) {
            var F = aCallable(this);
            var Prototype = F.prototype;
            var partArgs = arraySlice(arguments, 1);
            var boundFunction = function bound() {
                var args = concat(partArgs, arraySlice(arguments));
                return _instanceof(this, boundFunction) ? construct(F, args.length, args) : F.apply(that, args);
            };
            if (isObject(Prototype)) boundFunction.prototype = Prototype;
            return boundFunction;
        };
    }
});
// node_modules/core-js/internals/a-constructor.js
var require_a_constructor = __commonJS({
    "node_modules/core-js/internals/a-constructor.js": function(exports, module2) {
        "use strict";
        var isConstructor = require_is_constructor();
        var tryToString = require_try_to_string();
        var $TypeError = TypeError;
        module2.exports = function(argument) {
            if (isConstructor(argument)) return argument;
            throw new $TypeError(tryToString(argument) + " is not a constructor");
        };
    }
});
// node_modules/core-js/modules/es.reflect.construct.js
var require_es_reflect_construct = __commonJS({
    "node_modules/core-js/modules/es.reflect.construct.js": function() {
        "use strict";
        var $ = require_export();
        var getBuiltIn = require_get_built_in();
        var apply = require_function_apply();
        var bind = require_function_bind();
        var aConstructor = require_a_constructor();
        var anObject = require_an_object();
        var isObject = require_is_object();
        var create = require_object_create();
        var fails = require_fails();
        var nativeConstruct = getBuiltIn("Reflect", "construct");
        var ObjectPrototype = Object.prototype;
        var push = [].push;
        var NEW_TARGET_BUG = fails(function() {
            var F = function F() {};
            return !_instanceof(nativeConstruct(function() {}, [], F), F);
        });
        var ARGS_BUG = !fails(function() {
            nativeConstruct(function() {});
        });
        var FORCED = NEW_TARGET_BUG || ARGS_BUG;
        $({
            target: "Reflect",
            stat: true,
            forced: FORCED,
            sham: FORCED
        }, {
            construct: function construct(Target, args) {
                aConstructor(Target);
                anObject(args);
                var newTarget = arguments.length < 3 ? Target : aConstructor(arguments[2]);
                if (ARGS_BUG && !NEW_TARGET_BUG) return nativeConstruct(Target, args, newTarget);
                if (Target === newTarget) {
                    switch(args.length){
                        case 0:
                            return new Target();
                        case 1:
                            return new Target(args[0]);
                        case 2:
                            return new Target(args[0], args[1]);
                        case 3:
                            return new Target(args[0], args[1], args[2]);
                        case 4:
                            return new Target(args[0], args[1], args[2], args[3]);
                    }
                    var $args = [
                        null
                    ];
                    apply(push, $args, args);
                    return new (apply(bind, Target, $args))();
                }
                var proto = newTarget.prototype;
                var instance = create(isObject(proto) ? proto : ObjectPrototype);
                var result = apply(Target, instance, args);
                return isObject(result) ? result : instance;
            }
        });
    }
});
// node_modules/core-js/es/reflect/construct.js
var require_construct = __commonJS({
    "node_modules/core-js/es/reflect/construct.js": function(exports, module2) {
        "use strict";
        require_es_reflect_construct();
        var path = require_path();
        module2.exports = path.Reflect.construct;
    }
});
// node_modules/core-js/stable/reflect/construct.js
var require_construct2 = __commonJS({
    "node_modules/core-js/stable/reflect/construct.js": function(exports, module2) {
        "use strict";
        var parent = require_construct();
        module2.exports = parent;
    }
});
// node_modules/core-js/actual/reflect/construct.js
var require_construct3 = __commonJS({
    "node_modules/core-js/actual/reflect/construct.js": function(exports, module2) {
        "use strict";
        var parent = require_construct2();
        module2.exports = parent;
    }
});
// node_modules/abbreviate/lib/index.js
var require_lib = __commonJS({
    "node_modules/abbreviate/lib/index.js": function(exports, module2) {
        "use strict";
        (function() {
            var diblends, digraphs, regexes, triblends, trigraphs;
            regexes = [
                /[\s\-_,]/,
                /[\W]/,
                /[aieouäöü]/,
                /[a-z]/,
                /[AIEOUÄÖÜ]/,
                /[A-Z0-9]/
            ];
            digraphs = [
                "ch",
                "gh",
                "gn",
                "kn",
                "ph",
                "qu",
                "sh",
                "th",
                "wh",
                "wr"
            ];
            diblends = [
                "bl",
                "br",
                "cl",
                "cr",
                "fl",
                "fr",
                "gl",
                "gr",
                "pl",
                "pr",
                "sc",
                "sl",
                "sm",
                "sn",
                "sp",
                "st"
            ];
            trigraphs = [
                "chr",
                "sch"
            ];
            triblends = [
                "shr",
                "spl",
                "spr",
                "squ",
                "str",
                "thr"
            ];
            module2.exports = function(str, arg) {
                var chars, di, found, i, j, k, keepSeparators, l, len, len1, length, newWord, order, orderedCount, pos, ref, ref1, sep, should, strict, tri, unfinished, word, words;
                length = arg.length, keepSeparators = arg.keepSeparators, strict = arg.strict;
                if (length == null) {
                    length = 3;
                }
                if (keepSeparators == null) {
                    keepSeparators = false;
                }
                if (strict == null) {
                    strict = true;
                }
                if (length <= 0 && strict) {
                    return "";
                }
                if (length >= str.length) {
                    return str;
                }
                str = str.replace(/^[\s\-_,]+/, "").replace(/[\s\-_,]+$/, "");
                if (length >= str.length) {
                    return str;
                }
                chars = str.split("");
                pos = 1;
                order = [
                    pos
                ];
                orderedCount = 1;
                word = 1;
                words = [
                    1
                ];
                sep = 0;
                newWord = false;
                found;
                i = 1;
                while(i < chars.length){
                    order.push(0);
                    if (chars[i].search(regexes[0]) > -1) {
                        words.push(0);
                        newWord = true;
                        sep++;
                    } else {
                        if (newWord) {
                            newWord = false;
                            word++;
                            pos++;
                            order[i] = pos;
                            orderedCount++;
                            if (i < chars.length - 2) {
                                ref = trigraphs.concat(triblends);
                                for(k = 0, len = ref.length; k < len; k++){
                                    tri = ref[k];
                                    if (tri[0] === chars[i].toLowerCase() && tri[1] === chars[i + 1].toLowerCase() && tri[2] === chars[i + 2].toLowerCase()) {
                                        found = true;
                                        break;
                                    }
                                }
                            }
                            if (found) {
                                found = false;
                                pos++;
                                order.push(pos);
                                orderedCount++;
                                pos++;
                                order.push(pos);
                                orderedCount++;
                                words.push(word);
                                words.push(word);
                                i++;
                                i++;
                            } else if (i < chars.length - 1) {
                                ref1 = digraphs.concat(diblends);
                                for(l = 0, len1 = ref1.length; l < len1; l++){
                                    di = ref1[l];
                                    if (di[0] === chars[i].toLowerCase() && di[1] === chars[i + 1].toLowerCase()) {
                                        found = true;
                                        break;
                                    }
                                }
                                if (found) {
                                    found = false;
                                    pos++;
                                    order.push(pos);
                                    orderedCount++;
                                    words.push(word);
                                    i++;
                                }
                            }
                        }
                        words.push(word);
                    }
                    i++;
                }
                if (!strict) {
                    should = word;
                    if (keepSeparators) {
                        should += sep;
                    }
                    if (length < should) {
                        length = should;
                    }
                }
                if (keepSeparators) {
                    i = 0;
                    while(i < chars.length){
                        if (words[i] === 0) {
                            order[i] = pos;
                            orderedCount++;
                            pos++;
                        }
                        i++;
                    }
                    pos = chars.length;
                } else {
                    pos = chars.length;
                    i = chars.length;
                    while(i > 0){
                        i--;
                        if (words[i] === 0) {
                            order[i] = pos;
                            orderedCount++;
                            pos--;
                        }
                    }
                }
                j = 1;
                unfinished = true;
                while(j < regexes.length && unfinished){
                    i = chars.length;
                    while(i > 0){
                        i--;
                        if (!(order[i] > 0)) {
                            if (chars[i].search(regexes[j]) > -1) {
                                order[i] = pos;
                                orderedCount++;
                                pos--;
                                if (orderedCount === chars.length) {
                                    unfinished = false;
                                    break;
                                }
                            }
                        }
                    }
                    j++;
                }
                chars = chars.map(function(val, i2) {
                    if (order[i2] <= length) {
                        return val;
                    } else {
                        return "";
                    }
                });
                return chars.join("");
            };
        }).call(exports);
    }
});
// src/index.ts
var import_iterator = __toESM(require_iterator3());
var import_at = __toESM(require_at3());
var import_from = __toESM(require_from3());
var import_includes = __toESM(require_includes3());
var import_reverse = __toESM(require_reverse3());
var import_flat_map = __toESM(require_flat_map3());
var import_pad_start = __toESM(require_pad_start3());
var import_replace_all = __toESM(require_replace_all3());
var import_entries = __toESM(require_entries3());
var import_construct = __toESM(require_construct3());
var import_midiremote_api_v12 = __toESM(require("midiremote_api_v1"));
// src/midi/RelativeSignedBitCCHandler.ts
var _RelativeSignedBitCCHandler = /*#__PURE__*/ function() {
    function _RelativeSignedBitCCHandler(surface2) {
        var _this = this;
        _classCallCheck(this, _RelativeSignedBitCCHandler);
        this.surface = surface2;
        this.variable = this.surface.makeCustomValueVariable("RelativeSignedBitCCHandler" + _RelativeSignedBitCCHandler.nextVariableId++);
        this.previousValue = this.surface.makeCustomValueVariable("RelativeSignedBitCCHandler" + _RelativeSignedBitCCHandler.nextVariableId++);
        this.handleProcessValueChange = function(context, value) {
            var previousValue = _this.previousValue.getProcessValue(context);
            var difference = value - previousValue;
            if (previousValue === 0) {
                if (value === 0) {
                    difference = value = -1 / 127;
                }
                _this.previousValue.setProcessValue(context, 0.5);
                _this.variable.setProcessValue(context, 0.5);
            } else {
                var jumpOffset = 32 / 128;
                if (value < 0.5 - jumpOffset) {
                    _this.previousValue.setProcessValue(context, value + jumpOffset);
                    _this.variable.setProcessValue(context, value + jumpOffset);
                } else if (value > 0.5 + jumpOffset) {
                    _this.previousValue.setProcessValue(context, value - jumpOffset);
                    _this.variable.setProcessValue(context, value - jumpOffset);
                } else {
                    _this.previousValue.setProcessValue(context, value);
                }
            }
            var integerDifference = Math.round(difference * 127);
            if (integerDifference !== 0 && _this.onDifferenceReceived) {
                _this.onDifferenceReceived(context, difference, integerDifference);
            }
        };
        this.variable.mOnProcessValueChange = this.handleProcessValueChange;
    }
    _createClass(_RelativeSignedBitCCHandler, [
        {
            key: "bindToCC",
            value: function bindToCC(inputPort, controllerNumber) {
                this.variable.mMidiBinding.setInputPort(inputPort).bindToControlChange(0, controllerNumber).setTypeRelativeSignedBit();
            }
        }
    ]);
    return _RelativeSignedBitCCHandler;
}();
_RelativeSignedBitCCHandler.nextVariableId = 0;
var RelativeSignedBitCCHandler = _RelativeSignedBitCCHandler;
// src/decorators/surface-elements/JogWheel.ts
var JogWheelDecorator = function JogWheelDecorator(surface2, knob) {
    var _this = this;
    _classCallCheck(this, JogWheelDecorator);
    this.surface = surface2;
    this.knob = knob;
    this.differenceReceiver = new RelativeSignedBitCCHandler(this.surface);
    this.mKnobModeEnabledValue = this.surface.makeCustomValueVariable("jogWheelKnobModeEnabled");
    this.mJogRightValue = this.surface.makeCustomValueVariable("jogWheelJogRight");
    this.mJogLeftValue = this.surface.makeCustomValueVariable("jogWheelJogLeft");
    this.bindToControlChange = function(input, controlChangeNumber) {
        _this.differenceReceiver.bindToCC(input, controlChangeNumber);
        _this.differenceReceiver.onDifferenceReceived = function(context, difference, integerDifference) {
            if (_this.mKnobModeEnabledValue.getProcessValue(context)) {
                _this.knob.mSurfaceValue.setProcessValue(context, Math.max(0, Math.min(1, _this.knob.mSurfaceValue.getProcessValue(context) + difference)));
            } else {
                if (integerDifference !== 0) {
                    if (integerDifference < 0) {
                        _this.mJogLeftValue.setProcessValue(context, 1);
                    } else {
                        _this.mJogRightValue.setProcessValue(context, 1);
                    }
                }
            }
        };
    };
};
var JogWheel = /*#__PURE__*/ function(JogWheelDecorator) {
    _inherits(JogWheel, JogWheelDecorator);
    var _super = _createSuper(JogWheel);
    function JogWheel(surface2, x, y, w, h) {
        _classCallCheck(this, JogWheel);
        var _this;
        var knob = surface2.makeKnob(x, y, w, h);
        _this = _super.call(this, surface2, knob);
        return _possibleConstructorReturn(_this, Object.assign(knob, _assertThisInitialized(_this)));
    }
    return JogWheel;
}(JogWheelDecorator);
// src/decorators/surface-elements/Lamp.ts
var LampDecorator = function LampDecorator(lamp) {
    var _this = this;
    _classCallCheck(this, LampDecorator);
    this.lamp = lamp;
    this.bindToNote = function(output, note) {
        _this.lamp.mSurfaceValue.mOnProcessValueChange = function(context, value) {
            output.sendNoteOn(context, note, value);
        };
    };
};
var Lamp = /*#__PURE__*/ function(LampDecorator) {
    _inherits(Lamp, LampDecorator);
    var _super = _createSuper(Lamp);
    function Lamp(surface2) {
        var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        var _surface2;
        _classCallCheck(this, Lamp);
        var _this;
        var lamp = options.position ? (_surface2 = surface2).makeLamp.apply(_surface2, _toConsumableArray(options.position)) : {
            mSurfaceValue: surface2.makeCustomValueVariable("HiddenLamp"),
            setShapeCircle: function() {
                return lamp;
            },
            setShapeRectangle: function() {
                return lamp;
            }
        };
        _this = _super.call(this, lamp);
        return _possibleConstructorReturn(_this, Object.assign(lamp, _assertThisInitialized(_this)));
    }
    return Lamp;
}(LampDecorator);
// src/util/ContextVariable.ts
var ContextVariable = /*#__PURE__*/ function() {
    function ContextVariable(initialValue) {
        _classCallCheck(this, ContextVariable);
        this.initialValue = initialValue;
        this.value = this.initialValue;
    }
    _createClass(ContextVariable, [
        {
            key: "hasContextChanged",
            value: function hasContextChanged(context) {
                if (this.lastContext === context) {
                    return false;
                }
                this.lastContext = context;
                return true;
            }
        },
        {
            key: "set",
            value: function set(context, value) {
                this.hasContextChanged(context);
                this.value = value;
            }
        },
        {
            key: "get",
            value: function get(context) {
                if (this.hasContextChanged(context)) {
                    this.value = this.initialValue;
                }
                return this.value;
            }
        }
    ]);
    return ContextVariable;
}();
// src/util/ObservableContextVariable.ts
var ObservableContextVariable = /*#__PURE__*/ function() {
    function ObservableContextVariable(initialValue) {
        _classCallCheck(this, ObservableContextVariable);
        this.onChangeCallbacks = [];
        this.areCallbacksSorted = true;
        this.variable = new ContextVariable(initialValue);
        this.get = this.variable.get.bind(this.variable);
    }
    _createClass(ObservableContextVariable, [
        {
            key: "addOnChangeCallback",
            value: function addOnChangeCallback(callback) {
                var priority = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
                this.onChangeCallbacks.push({
                    callback: callback,
                    priority: priority
                });
                if (priority !== 1) {
                    this.areCallbacksSorted = false;
                }
            }
        },
        {
            key: "set",
            value: function set(context, value) {
                for(var _len = arguments.length, parameters = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++){
                    parameters[_key - 2] = arguments[_key];
                }
                this.variable.set(context, value);
                if (!this.areCallbacksSorted) {
                    this.onChangeCallbacks.sort(function(a, b) {
                        return a.priority - b.priority;
                    });
                    this.areCallbacksSorted = true;
                }
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = this.onChangeCallbacks[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var callback = _step.value.callback;
                        callback.apply(void 0, [
                            context,
                            value
                        ].concat(_toConsumableArray(parameters)));
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator.return != null) {
                            _iterator.return();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
            }
        }
    ]);
    return ObservableContextVariable;
}();
// src/util/BooleanContextVariable.ts
var BooleanContextVariable = /*#__PURE__*/ function(ObservableContextVariable) {
    _inherits(BooleanContextVariable, ObservableContextVariable);
    var _super = _createSuper(BooleanContextVariable);
    function BooleanContextVariable() {
        var initialValue = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
        _classCallCheck(this, BooleanContextVariable);
        return _super.call(this, initialValue);
    }
    _createClass(BooleanContextVariable, [
        {
            key: "toggle",
            value: function toggle(context) {
                for(var _len = arguments.length, parameters = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
                    parameters[_key - 1] = arguments[_key];
                }
                this.set.apply(this, [
                    context,
                    !this.get(context)
                ].concat(_toConsumableArray(parameters)));
            }
        }
    ]);
    return BooleanContextVariable;
}(ObservableContextVariable);
// src/util/CallbackCollection.ts
var CallbackCollection = function CallbackCollection(object, callbackName) {
    var _this = this;
    _classCallCheck(this, CallbackCollection);
    this.callbacks = [];
    this.addCallback = function(callback) {
        _this.callbacks.push(callback);
    };
    object[callbackName] = function() {
        for(var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++){
            args[_key] = arguments[_key];
        }
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = _this.callbacks[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var callback = _step.value;
                callback.apply(void 0, _toConsumableArray(args));
            }
        } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
        } finally{
            try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                }
            } finally{
                if (_didIteratorError) {
                    throw _iteratorError;
                }
            }
        }
    };
};
// src/util/LifecycleCallbacks.ts
var LifecycleCallbacks = function LifecycleCallbacks(driver2) {
    _classCallCheck(this, LifecycleCallbacks);
    this.driver = driver2;
    this.addActivationCallback = new CallbackCollection(this.driver, "mOnActivate").addCallback;
    this.addDeactivationCallback = new CallbackCollection(this.driver, "mOnDeactivate").addCallback;
};
// src/util/defaults-factory.ts
function applyDefaultsFactory(targetObject, defaultsFactory) {
    if (typeof defaultsFactory === "function") {
        return typeof targetObject === "undefined" ? defaultsFactory() : targetObject;
    }
    if (typeof targetObject === "undefined") {
        targetObject = {};
    }
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = Object.keys(defaultsFactory)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var key = _step.value;
            targetObject[key] = applyDefaultsFactory(targetObject[key], defaultsFactory[key]);
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    return targetObject;
}
// src/util/elements.ts
function createElements(count, factoryFunction) {
    var elements = [];
    for(var index = 0; index < count; index++){
        elements.push(factoryFunction(index));
    }
    return elements;
}
// src/util/timer.ts
var setupLegacyTimer = function(page2, surface2, onTick) {
    var isLegacyTimerTicking = false;
    var timerPage = page2.makeSubPageArea("Timer").makeSubPage("Timer Page");
    timerPage.mOnActivate = onTick;
    var triggerVariable = surface2.makeCustomValueVariable("timerTrigger");
    page2.makeActionBinding(triggerVariable, timerPage.mAction.mActivate).makeRepeating(1, 1);
    return {
        startLegacyTimer: function(context) {
            isLegacyTimerTicking = true;
            triggerVariable.setProcessValue(context, 1);
        },
        stopLegacyTimer: function(context) {
            isLegacyTimerTicking = false;
            triggerVariable.setProcessValue(context, 0);
        },
        isLegacyTimerTicking: function() {
            return isLegacyTimerTicking;
        }
    };
};
function makeTimerUtils(driver2, page2, surface2) {
    var timeouts = {};
    var isIdleCallbackSupported = false;
    driver2.mOnIdle = function(context) {
        if (!isIdleCallbackSupported) {
            isIdleCallbackSupported = true;
            stopLegacyTimer(context);
        }
        tick(context);
    };
    var tick = function(context) {
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = Object.entries(timeouts)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var _step_value = _slicedToArray(_step.value, 2), timeoutId = _step_value[0], _step_value_ = _step_value[1], scheduledExecutionTime = _step_value_.scheduledExecutionTime, callback = _step_value_.callback;
                if (performance.now() >= scheduledExecutionTime) {
                    callback(context);
                    delete timeouts[timeoutId];
                }
            }
        } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
        } finally{
            try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                }
            } finally{
                if (_didIteratorError) {
                    throw _iteratorError;
                }
            }
        }
        if (isLegacyTimerTicking() && Object.keys(timeouts).length === 0) {
            stopLegacyTimer(context);
        }
    };
    var _setupLegacyTimer = setupLegacyTimer(page2, surface2, tick), isLegacyTimerTicking = _setupLegacyTimer.isLegacyTimerTicking, startLegacyTimer = _setupLegacyTimer.startLegacyTimer, stopLegacyTimer = _setupLegacyTimer.stopLegacyTimer;
    var setTimeout = function(context, timeoutId, callback, timeout) {
        if (!isIdleCallbackSupported && !isLegacyTimerTicking()) {
            startLegacyTimer(context);
        }
        timeouts[timeoutId] = {
            scheduledExecutionTime: performance.now() + timeout * 1e3,
            callback: callback
        };
    };
    var clearTimeout = function(timeoutId) {
        delete timeouts[timeoutId];
    };
    return {
        setTimeout: setTimeout,
        clearTimeout: clearTimeout
    };
}
// src/decorators/surface-elements/LedButton.ts
var LedButtonDecorator = function LedButtonDecorator(surface2, button, options) {
    var _this = this;
    _classCallCheck(this, LedButtonDecorator);
    this.surface = surface2;
    this.button = button;
    this.options = options;
    /**
     * Binding the button's `mSurfaceValue` to a host function may alter it to not change when the
     * button is pressed. In order to reliably detect when the button is pressed, we create a
     * `shadowValue` variable that is bound to the same note.
     */ this.shadowValue = this.surface.makeCustomValueVariable("LedButtonProxy");
    this.ledValue = new ContextVariable(0);
    this.onSurfaceValueChange = new CallbackCollection(this.button.mSurfaceValue, "mOnProcessValueChange");
    this.sendNoteOn = function(context, velocity) {
        if (_this.ports && typeof _this.channelNumber !== "undefined" && typeof _this.note !== "undefined") {
            _this.ports.output.sendNoteOn(context, _this.note, velocity, _this.channelNumber);
        }
    };
    this.setLedValue = function(context, value) {
        _this.ledValue.set(context, value);
        _this.sendNoteOn(context, value);
    };
    this.bindToNote = function(ports, note) {
        var channelNumber = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0;
        _this.ports = ports;
        _this.channelNumber = channelNumber;
        _this.note = note;
        _this.button.mSurfaceValue.mMidiBinding.setInputPort(ports.input).bindToNote(channelNumber, note);
        _this.onSurfaceValueChange.addCallback(function(context, newValue) {
            _this.sendNoteOn(context, newValue || _this.ledValue.get(context));
        });
        _this.shadowValue.mMidiBinding.setInputPort(ports.input).bindToNote(channelNumber, note);
        _this.shadowValue.mOnProcessValueChange = function(context, newValue) {
            _this.sendNoteOn(context, newValue || _this.button.mSurfaceValue.getProcessValue(context) || _this.ledValue.get(context));
        };
        if (_this.options.isChannelButton) {
            _this.button.mSurfaceValue.mOnTitleChange = function(context, title) {
                if (title === "") {
                    _this.sendNoteOn(context, 0);
                }
            };
        }
    };
    /**
     * Returns whether `bindToNote()` has already been called on this button.
     */ this.isBoundToNote = function() {
        return Boolean(_this.ports);
    };
};
var LedButton = /*#__PURE__*/ function(LedButtonDecorator) {
    _inherits(LedButton, LedButtonDecorator);
    var _super = _createSuper(LedButton);
    function LedButton(surface2) {
        var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        var _surface2;
        _classCallCheck(this, LedButton);
        var _this;
        var button = options.position ? (_surface2 = surface2).makeButton.apply(_surface2, _toConsumableArray(options.position)) : {
            mSurfaceValue: surface2.makeCustomValueVariable("HiddenLedButton"),
            setControlLayer: function() {
                return button;
            },
            setShapeCircle: function() {
                return button;
            },
            setShapeRectangle: function() {
                return button;
            },
            setTypePush: function() {
                return button;
            },
            setTypeToggle: function() {
                return button;
            }
        };
        _this = _super.call(this, surface2, button, options);
        return _possibleConstructorReturn(_this, Object.assign(button, _assertThisInitialized(_this)));
    }
    return LedButton;
}(LedButtonDecorator);
// src/decorators/surface-elements/LedPushEncoder.ts
var LedPushEncoderDecorator = function LedPushEncoderDecorator(surface2, encoder) {
    var _this = this;
    _classCallCheck(this, LedPushEncoderDecorator);
    this.surface = surface2;
    this.encoder = encoder;
    this.displayMode = new ObservableContextVariable(0 /* SingleDot */ );
    this.mOnEncoderValueTitleChange = new CallbackCollection(this.encoder.mEncoderValue, "mOnTitleChange");
    this.bindToMidi = function(ports, channelIndex) {
        _this.encoder.mEncoderValue.mMidiBinding.setInputPort(ports.input).bindToControlChange(0, 16 + channelIndex).setTypeRelativeSignedBit();
        _this.encoder.mPushValue.mMidiBinding.setInputPort(ports.input).bindToNote(0, 32 + channelIndex);
        _this.encoder.mEncoderValue.mOnProcessValueChange = function(context, value) {
            var displayMode = _this.displayMode.get(context);
            var isCenterLedOn = value === (displayMode === 3 /* Spread */  ? 0 : 0.5);
            var position = 1 + Math.round(value * (displayMode === 3 /* Spread */  ? 5 : 10));
            ports.output.sendMidi(context, [
                176,
                48 + channelIndex,
                (+isCenterLedOn << 6) + (displayMode << 4) + position
            ]);
        };
        _this.mOnEncoderValueTitleChange.addCallback(function(context, title) {
            if (title === "") {
                ports.output.sendMidi(context, [
                    176,
                    48 + channelIndex,
                    0
                ]);
            }
        });
    };
};
var LedPushEncoder = /*#__PURE__*/ function(LedPushEncoderDecorator) {
    _inherits(LedPushEncoder, LedPushEncoderDecorator);
    var _super = _createSuper(LedPushEncoder);
    function LedPushEncoder(surface2, x, y, w, h) {
        _classCallCheck(this, LedPushEncoder);
        var _this;
        var encoder = surface2.makePushEncoder(x, y, w, h);
        _this = _super.call(this, surface2, encoder);
        return _possibleConstructorReturn(_this, Object.assign(encoder, _assertThisInitialized(_this)));
    }
    return LedPushEncoder;
}(LedPushEncoderDecorator);
// src/decorators/surface-elements/TouchSensitiveFader.ts
var TouchSensitiveMotorFaderDecorator = function TouchSensitiveMotorFaderDecorator(surface2, fader) {
    var _this = this;
    _classCallCheck(this, TouchSensitiveMotorFaderDecorator);
    this.surface = surface2;
    this.fader = fader;
    // Workaround because `filterByValue` in the encoder bindings hides zero values from
    // `mOnProcessValueChange`
    this.mTouchedShadowValue = this.surface.makeCustomValueVariable("faderTouchedShadow");
    this.onTouchedValueChangeCallbacks = new CallbackCollection(this.mTouchedShadowValue, "mOnProcessValueChange");
    this.onTitleChangeCallbacks = new CallbackCollection(this.fader.mSurfaceValue, "mOnTitleChange");
    this.mTouchedValue = this.surface.makeCustomValueVariable("faderTouched");
    this.bindToMidi = function(ports, channelIndex, param) {
        var areMotorsActive = param.areMotorsActive;
        var surfaceValue = _this.fader.mSurfaceValue;
        surfaceValue.mMidiBinding.setInputPort(ports.input).bindToPitchBend(channelIndex);
        _this.mTouchedValue.mMidiBinding.setInputPort(ports.input).bindToNote(0, 104 + channelIndex);
        _this.mTouchedShadowValue.mMidiBinding.setInputPort(ports.input).bindToNote(0, 104 + channelIndex);
        var sendValue = function(context, value) {
            value *= 16383;
            ports.output.sendMidi(context, [
                224 + channelIndex,
                value & 127,
                value >> 7
            ]);
        };
        _this.onTouchedValueChangeCallbacks.addCallback(function(context, isFaderTouched) {
            if (!isFaderTouched) {
                sendValue(context, surfaceValue.getProcessValue(context));
            }
        });
        areMotorsActive.addOnChangeCallback(function(context, areMotorsActive2) {
            if (areMotorsActive2) {
                sendValue(context, surfaceValue.getProcessValue(context));
            }
        });
        var previousSurfaceValue = new ContextVariable(0);
        var onSurfaceValueChange = function(context, value) {
            var difference = value - previousSurfaceValue.get(context);
            if (areMotorsActive.get(context) && !_this.mTouchedShadowValue.getProcessValue(context) && difference !== 0) {
                sendValue(context, value);
            }
            previousSurfaceValue.set(context, value);
        };
        surfaceValue.mOnProcessValueChange = onSurfaceValueChange;
        _this.onTitleChangeCallbacks.addCallback(function(context, _title1, title2) {
            if (title2 === "") {
                surfaceValue.setProcessValue(context, 0);
                onSurfaceValueChange(context, 0);
            }
        });
    };
    if (fader.mSurfaceValue.mTouchState) {
        fader.mSurfaceValue.mTouchState.bindTo(this.mTouchedShadowValue);
    }
};
var TouchSensitiveMotorFader = /*#__PURE__*/ function(TouchSensitiveMotorFaderDecorator) {
    _inherits(TouchSensitiveMotorFader, TouchSensitiveMotorFaderDecorator);
    var _super = _createSuper(TouchSensitiveMotorFader);
    function TouchSensitiveMotorFader(surface2, x, y, w, h) {
        _classCallCheck(this, TouchSensitiveMotorFader);
        var _this;
        var fader = surface2.makeFader(x, y, w, h);
        _this = _super.call(this, surface2, fader);
        return _possibleConstructorReturn(_this, Object.assign(fader, _assertThisInitialized(_this)));
    }
    return TouchSensitiveMotorFader;
}(TouchSensitiveMotorFaderDecorator);
// node_modules/color-diff/lib/convert.js
function rgbaToLab(c, bc) {
    bc = normalize(bc || {
        R: 255,
        G: 255,
        B: 255
    });
    c = normalize(c);
    var newC = c;
    if (c.A !== void 0) {
        newC = {
            R: bc.R + (c.R - bc.R) * c.A,
            G: bc.G + (c.G - bc.G) * c.A,
            B: bc.B + (c.B - bc.B) * c.A
        };
    }
    return xyzToLab(rgbToXyz(newC));
}
function rgbToXyz(c) {
    var R = c.R / 255;
    var G = c.G / 255;
    var B = c.B / 255;
    if (R > 0.04045) R = Math.pow((R + 0.055) / 1.055, 2.4);
    else R = R / 12.92;
    if (G > 0.04045) G = Math.pow((G + 0.055) / 1.055, 2.4);
    else G = G / 12.92;
    if (B > 0.04045) B = Math.pow((B + 0.055) / 1.055, 2.4);
    else B = B / 12.92;
    R *= 100;
    G *= 100;
    B *= 100;
    var X = R * 0.4124 + G * 0.3576 + B * 0.1805;
    var Y = R * 0.2126 + G * 0.7152 + B * 0.0722;
    var Z = R * 0.0193 + G * 0.1192 + B * 0.9505;
    return {
        X: X,
        Y: Y,
        Z: Z
    };
}
function xyzToLab(c) {
    var refY = 100;
    var refZ = 108.883;
    var refX = 95.047;
    var Y = c.Y / refY;
    var Z = c.Z / refZ;
    var X = c.X / refX;
    if (X > 8856e-6) X = Math.pow(X, 1 / 3);
    else X = 7.787 * X + 16 / 116;
    if (Y > 8856e-6) Y = Math.pow(Y, 1 / 3);
    else Y = 7.787 * Y + 16 / 116;
    if (Z > 8856e-6) Z = Math.pow(Z, 1 / 3);
    else Z = 7.787 * Z + 16 / 116;
    var L = 116 * Y - 16;
    var a = 500 * (X - Y);
    var b = 200 * (Y - Z);
    return {
        L: L,
        a: a,
        b: b
    };
}
function normalize(c) {
    var r, g, b, a;
    if ("R" in c) {
        r = c.R;
        g = c.G;
        b = c.B;
        a = c.A;
    } else {
        r = c.r;
        g = c.g;
        b = c.b;
        a = c.a;
    }
    var normalizedC = {
        R: r,
        G: g,
        B: b
    };
    if (a !== void 0) normalizedC.A = a;
    return normalizedC;
}
// node_modules/color-diff/lib/diff.js
function ciede2000(c1, c2, bc) {
    if ("R" in c1 || "r" in c1) {
        c1 = rgbaToLab(c1, bc);
    }
    if ("R" in c2 || "r" in c2) {
        c2 = rgbaToLab(c2, bc);
    }
    var L1 = c1.L;
    var a1 = c1.a;
    var b1 = c1.b;
    var L2 = c2.L;
    var a2 = c2.a;
    var b2 = c2.b;
    var kL = 1;
    var kC = 1;
    var kH = 1;
    var C1 = Math.sqrt(Math.pow(a1, 2) + Math.pow(b1, 2));
    var C2 = Math.sqrt(Math.pow(a2, 2) + Math.pow(b2, 2));
    var aC1C2 = (C1 + C2) / 2;
    var G = 0.5 * (1 - Math.sqrt(Math.pow(aC1C2, 7) / (Math.pow(aC1C2, 7) + Math.pow(25, 7))));
    var a1p = (1 + G) * a1;
    var a2p = (1 + G) * a2;
    var C1p = Math.sqrt(Math.pow(a1p, 2) + Math.pow(b1, 2));
    var C2p = Math.sqrt(Math.pow(a2p, 2) + Math.pow(b2, 2));
    var h1p = hpF(b1, a1p);
    var h2p = hpF(b2, a2p);
    var dLp = L2 - L1;
    var dCp = C2p - C1p;
    var dhp = dhpF(C1, C2, h1p, h2p);
    var dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(radians(dhp) / 2);
    var aL = (L1 + L2) / 2;
    var aCp = (C1p + C2p) / 2;
    var aHp = aHpF(C1, C2, h1p, h2p);
    var T = 1 - 0.17 * Math.cos(radians(aHp - 30)) + 0.24 * Math.cos(radians(2 * aHp)) + 0.32 * Math.cos(radians(3 * aHp + 6)) - 0.2 * Math.cos(radians(4 * aHp - 63));
    var dRo = 30 * Math.exp(-Math.pow((aHp - 275) / 25, 2));
    var RC = Math.sqrt(Math.pow(aCp, 7) / (Math.pow(aCp, 7) + Math.pow(25, 7)));
    var SL = 1 + 0.015 * Math.pow(aL - 50, 2) / Math.sqrt(20 + Math.pow(aL - 50, 2));
    var SC = 1 + 0.045 * aCp;
    var SH = 1 + 0.015 * aCp * T;
    var RT = -2 * RC * Math.sin(radians(2 * dRo));
    var dE = Math.sqrt(Math.pow(dLp / (SL * kL), 2) + Math.pow(dCp / (SC * kC), 2) + Math.pow(dHp / (SH * kH), 2) + RT * (dCp / (SC * kC)) * (dHp / (SH * kH)));
    return dE;
}
function degrees(n) {
    return n * (180 / Math.PI);
}
function radians(n) {
    return n * (Math.PI / 180);
}
function hpF(x, y) {
    if (x === 0 && y === 0) return 0;
    else {
        var tmphp = degrees(Math.atan2(x, y));
        if (tmphp >= 0) return tmphp;
        else return tmphp + 360;
    }
}
function dhpF(C1, C2, h1p, h2p) {
    if (C1 * C2 === 0) return 0;
    else if (Math.abs(h2p - h1p) <= 180) return h2p - h1p;
    else if (h2p - h1p > 180) return h2p - h1p - 360;
    else if (h2p - h1p < -180) return h2p - h1p + 360;
    else throw new Error();
}
function aHpF(C1, C2, h1p, h2p) {
    if (C1 * C2 === 0) return h1p + h2p;
    else if (Math.abs(h1p - h2p) <= 180) return (h1p + h2p) / 2;
    else if (Math.abs(h1p - h2p) > 180 && h1p + h2p < 360) return (h1p + h2p + 360) / 2;
    else if (Math.abs(h1p - h2p) > 180 && h1p + h2p >= 360) return (h1p + h2p - 360) / 2;
    else throw new Error();
}
// node_modules/color-diff/lib/palette.js
function paletteMapKey(c) {
    c = normalize(c);
    if (c.A !== 1) {
        return "rgba(".concat(c.R, ", ").concat(c.G, ", ").concat(c.B, ", ").concat(c.A, ")");
    }
    return "rgb(".concat(c.R, ", ").concat(c.G, ", ").concat(c.B, ")");
}
function mapPalette(a, b, type, bc) {
    var c = {};
    bc = bc || {
        R: 255,
        G: 255,
        B: 255
    };
    type = type || "closest";
    for(var idx1 = 0; idx1 < a.length; idx1 += 1){
        var color1 = a[idx1];
        var bestColor = void 0;
        var bestColorDiff = void 0;
        for(var idx2 = 0; idx2 < b.length; idx2 += 1){
            var color2 = b[idx2];
            var currentColorDiff = ciede2000(color1, color2, bc);
            if (!bestColor) {
                bestColor = color2;
                bestColorDiff = currentColorDiff;
                continue;
            }
            if (bestColorDiff !== void 0 && type === "closest" && currentColorDiff < bestColorDiff) {
                bestColor = color2;
                bestColorDiff = currentColorDiff;
                continue;
            }
            if (bestColorDiff !== void 0 && type === "furthest" && currentColorDiff > bestColorDiff) {
                bestColor = color2;
                bestColorDiff = currentColorDiff;
                continue;
            }
        }
        if (bestColor) c[paletteMapKey(color1)] = bestColor;
    }
    return c;
}
// node_modules/color-diff/index.js
function closest(target, relative, bc) {
    var key = paletteMapKey(target);
    bc = bc || {
        R: 255,
        G: 255,
        B: 255
    };
    var result = mapPalette([
        target
    ], relative, "closest", bc);
    return result[key];
}
// src/midi/managers/colors/BehringerColorManager.ts
var scribbleStripColorsRGB = [
    {
        code: 0 /* black */ ,
        R: 0,
        G: 0,
        B: 0
    },
    {
        code: 1 /* red */ ,
        R: 204,
        G: 0,
        B: 0
    },
    {
        code: 2 /* green */ ,
        R: 0,
        G: 187,
        B: 34
    },
    {
        code: 3 /* yellow */ ,
        R: 255,
        G: 204,
        B: 0
    },
    {
        code: 4 /* blue */ ,
        R: 0,
        G: 0,
        B: 255
    },
    {
        code: 5 /* fuchsia */ ,
        R: 255,
        G: 51,
        B: 204
    },
    {
        code: 6 /* aqua */ ,
        R: 51,
        G: 204,
        B: 221
    },
    {
        code: 7 /* white */ ,
        R: 204,
        G: 204,
        B: 204
    }
];
var BehringerColorManager = /*#__PURE__*/ function() {
    function _BehringerColorManager(device) {
        _classCallCheck(this, _BehringerColorManager);
        this.device = device;
        this.colors = createElements(8, function() {
            return new ContextVariable(0 /* black */ );
        });
    }
    _createClass(_BehringerColorManager, [
        {
            key: "sendColors",
            value: function sendColors(context) {
                this.device.ports.output.sendSysex(context, [
                    114
                ].concat(_toConsumableArray(this.colors.map(function(color) {
                    return color.get(context);
                })), [
                    247
                ]));
            }
        },
        {
            key: "setChannelColor",
            value: function setChannelColor(context, channelIndex, color) {
                var colorVariable = this.colors[channelIndex];
                if (colorVariable.get(context) !== color) {
                    colorVariable.set(context, color);
                    this.sendColors(context);
                }
            }
        },
        {
            key: "setChannelColorRgb",
            value: function setChannelColorRgb(context, channelIndex, color) {
                this.setChannelColor(context, channelIndex, _BehringerColorManager.rgbToScribbleStripColor(color));
            }
        },
        {
            key: "resetColors",
            value: function resetColors(context) {
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = this.colors[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var color = _step.value;
                        color.set(context, 7 /* white */ );
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator.return != null) {
                            _iterator.return();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
                this.sendColors(context);
            }
        }
    ], [
        {
            key: "rgbToScribbleStripColor",
            value: function rgbToScribbleStripColor(param) {
                var r = param.r, g = param.g, b = param.b;
                return closest({
                    R: r * 255,
                    G: g * 255,
                    B: b * 255
                }, scribbleStripColorsRGB).code;
            }
        }
    ]);
    return _BehringerColorManager;
}();
// src/device-configs/behringer_xtouch.ts
var channelWidth = 5;
var channelElementsWidth = 8 * channelWidth;
var surfaceHeight = 45;
function makeSquareButton(surface2, x, y) {
    var isChannelButton = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
    return new LedButton(surface2, {
        position: [
            x + 0.25,
            y,
            1.5,
            1.5
        ],
        isChannelButton: isChannelButton
    });
}
function makeChannelElements(surface2, x) {
    return createElements(8, function(index) {
        var currentChannelXPosition = x + index * channelWidth;
        var encoder = new LedPushEncoder(surface2, currentChannelXPosition + 1, 3, 4, 4);
        var selectButton = new LedButton(surface2, {
            position: [
                2 + currentChannelXPosition + 0.8,
                18,
                2,
                1.5
            ],
            isChannelButton: true
        });
        surface2.makeBlindPanel(currentChannelXPosition + 1.2, 11.5, 0.65, 8);
        surface2.makeBlindPanel(currentChannelXPosition + 1.2, 7.25, 3.6, 2.75);
        surface2.makeLabelField(currentChannelXPosition + 1.4, 7.45, 3.2, 1.175).relateTo(encoder);
        surface2.makeLabelField(currentChannelXPosition + 1.4, 7.45 + 1.175, 3.2, 1.175).relateTo(selectButton);
        return {
            index: index,
            encoder: encoder,
            scribbleStrip: {
                trackTitle: surface2.makeCustomValueVariable("scribbleStripTrackTitle")
            },
            vuMeter: surface2.makeCustomValueVariable("vuMeter"),
            buttons: {
                record: new LedButton(surface2, {
                    position: [
                        currentChannelXPosition + 2.25 + 0.8,
                        11.5,
                        1.5,
                        1.25
                    ],
                    isChannelButton: true
                }),
                solo: makeSquareButton(surface2, 2 + currentChannelXPosition + 0.8, 13.5, true),
                mute: makeSquareButton(surface2, 2 + currentChannelXPosition + 0.8, 15.75, true),
                select: selectButton
            },
            fader: new TouchSensitiveMotorFader(surface2, 2 + currentChannelXPosition, 24.1, 2, 17.15)
        };
    });
}
var extenderPortPairConfigurator = function(detectionPortPair, extenderNumber) {
    var name = "X-Touch-Ext";
    if (extenderNumber > 1) {
        name += extenderNumber;
    }
    detectionPortPair.expectInputNameEquals(name).expectOutputNameEquals(name);
};
var deviceConfig = {
    colorManager: BehringerColorManager,
    hasIndividualScribbleStrips: true,
    detectionUnits: [
        {
            main: function(detectionPortPair) {
                return detectionPortPair.expectInputNameEquals("X-Touch").expectOutputNameEquals("X-Touch");
            },
            extender: extenderPortPairConfigurator
        },
        {
            main: function(detectionPortPair) {
                return detectionPortPair.expectInputNameEquals("X-Touch INT").expectOutputNameEquals("X-Touch INT");
            },
            extender: extenderPortPairConfigurator
        }
    ],
    createExtenderSurface: function createExtenderSurface(surface2, x) {
        var surfaceWidth = channelElementsWidth + 1;
        surface2.makeBlindPanel(x, 0, surfaceWidth, surfaceHeight);
        return {
            width: surfaceWidth,
            channelElements: makeChannelElements(surface2, x)
        };
    },
    createMainSurface: function createMainSurface(surface2, x) {
        var surfaceWidth = channelElementsWidth + 26.75;
        surface2.makeBlindPanel(x, 0, surfaceWidth, surfaceHeight);
        var channelElements = makeChannelElements(surface2, x);
        x += channelElementsWidth;
        var encoderAssignButtons = createElements(6, function(index) {
            return makeSquareButton(surface2, x + 2 + index * 2.55, 3.5);
        });
        surface2.makeBlindPanel(x + 1, 6.4, 25.1, 4.5);
        var miscControlButtons = createElements(21, function(index) {
            return makeSquareButton(surface2, x + 6 + index % 7 * 2.975, 19.25 + Math.floor(index / 7) * 2.5 + (index < 14 ? 0 : 1.25));
        });
        var transportButtons = createElements(5, function(index) {
            return new LedButton(surface2, {
                position: [
                    x + 6.25 + index * 4.0625,
                    28.5,
                    3.1,
                    2.1
                ]
            });
        });
        return {
            width: surfaceWidth,
            channelElements: channelElements,
            controlSectionElements: {
                mainFader: new TouchSensitiveMotorFader(surface2, x + 2, 24.1, 2, 17.15),
                jogWheel: new JogWheel(surface2, x + 14.9, 34.2, 9, 9),
                buttons: {
                    display: makeSquareButton(surface2, x + 2, 7.9),
                    timeMode: makeSquareButton(surface2, x + 23.85, 7.9),
                    edit: new LedButton(surface2, {
                        position: [
                            x + 2,
                            11.75,
                            2,
                            1.5
                        ]
                    }),
                    flip: new LedButton(surface2, {
                        position: [
                            x + 2,
                            18,
                            2,
                            1.5
                        ]
                    }),
                    scrub: makeSquareButton(surface2, x + 23.85, 31.75),
                    encoderAssign: {
                        track: encoderAssignButtons[0],
                        pan: encoderAssignButtons[1],
                        eq: encoderAssignButtons[2],
                        send: encoderAssignButtons[3],
                        plugin: encoderAssignButtons[4],
                        instrument: encoderAssignButtons[5]
                    },
                    number: createElements(8, function(index) {
                        return makeSquareButton(surface2, x + 6 + index * 2.55, 11.75);
                    }),
                    function: createElements(8, function(index) {
                        return makeSquareButton(surface2, x + 6 + index * 2.55, 15.75);
                    }),
                    modify: {
                        undo: miscControlButtons[0],
                        redo: miscControlButtons[1],
                        save: miscControlButtons[7],
                        revert: miscControlButtons[8]
                    },
                    automation: {
                        read: miscControlButtons[2],
                        write: miscControlButtons[3],
                        sends: miscControlButtons[4],
                        project: miscControlButtons[9],
                        mixer: miscControlButtons[10],
                        motor: miscControlButtons[11]
                    },
                    utility: {
                        instrument: miscControlButtons[5],
                        main: miscControlButtons[6],
                        soloDefeat: miscControlButtons[12],
                        shift: miscControlButtons[13]
                    },
                    transport: {
                        left: miscControlButtons[14],
                        right: miscControlButtons[15],
                        cycle: miscControlButtons[16],
                        punch: miscControlButtons[17],
                        markers: {
                            previous: miscControlButtons[18],
                            add: miscControlButtons[19],
                            next: miscControlButtons[20]
                        },
                        rewind: transportButtons[0],
                        forward: transportButtons[1],
                        stop: transportButtons[2],
                        play: transportButtons[3],
                        record: transportButtons[4]
                    },
                    navigation: {
                        bank: {
                            left: makeSquareButton(surface2, x + 7, 31.8),
                            right: makeSquareButton(surface2, x + 9.8, 31.8)
                        },
                        channel: {
                            left: makeSquareButton(surface2, x + 7, 34.4),
                            right: makeSquareButton(surface2, x + 9.8, 34.4)
                        },
                        directions: {
                            left: makeSquareButton(surface2, x + 6.2, 39.6),
                            right: makeSquareButton(surface2, x + 10.6, 39.6),
                            up: makeSquareButton(surface2, x + 8.4, 37.3),
                            center: makeSquareButton(surface2, x + 8.4, 39.6),
                            down: makeSquareButton(surface2, x + 8.4, 41.8)
                        }
                    }
                },
                displayLeds: {
                    smpte: new Lamp(surface2, {
                        position: [
                            x + 23.25,
                            6.9,
                            0.75,
                            0.5
                        ]
                    }),
                    beats: new Lamp(surface2, {
                        position: [
                            x + 23.25,
                            9.9,
                            0.75,
                            0.5
                        ]
                    }),
                    solo: new Lamp(surface2, {
                        position: [
                            x + 8,
                            8.4,
                            0.75,
                            0.5
                        ]
                    })
                },
                expressionPedal: surface2.makeKnob(x + 20.1, 3.5, 1.5, 1.9),
                footSwitch1: surface2.makeButton(x + 22.1, 3.5, 1.5, 1.5).setShapeCircle(),
                footSwitch2: surface2.makeButton(x + 22.1 + 2, 3.5, 1.5, 1.5).setShapeCircle()
            }
        };
    }
};
// src/config.ts
var deviceConfig2 = deviceConfig;
var config = _objectSpread({
    // Set defaults for config options that do not apply to all devices
    devices: [
        "main"
    ],
    displayColorMode: "encoders"
}, CONFIGURATION);
var CONFIGURATION = {
    /**
   * If you have an extender unit, change this option to either `["extender", "main"]` (if your
   * extender is placed on the left side of the main unit) or `["main", "extender"]` (if the
   * extender is on the right side).
   *
   * You can also specify an arbitrary combination of "main" and "extender" devices here, including
   * multiple main and multiple extender devices. The order of the list below should match the order
   * of the devices on your desk from left to right. The port setup in the "Add MIDI Controller
   * Surface" dialog reflects this order for input and output ports, i.e., the first input and the
   * first output port belong to the leftmost device while the last input and the last output port
   * belong to the rightmost device.
   *
   * @devices !X-Touch One, !UF1
   */ devices: [
        "main"
    ],
    /**
   * Whether touching a channel's fader will select the channel ("Auto Select"). Replace `true` with
   * `false` below to disable auto selection.
   */ enableAutoSelect: true,
    /**
   * By default, the main fader is mapped to the first output channel's volume. If you use the
   * Control Room, you can map the main fader to the control room level instead by replacing `false`
   * with `true` below.
   */ mapMainFaderToControlRoom: false,
    /**
   * In old Cubase versions, pushing an encoder in the PAN encoder assignment used to reset the
   * panner to "center" instead of toggling "Monitor Active". By default, this script restores this
   * behavior, i.e. pressing push encoders resets channel panners.
   *
   * Set this config option to `false` to make encoder pushes in PAN mode toggle a channel's monitor
   * mode. In that case, you can still shift-press encoders to reset panners.
   */ resetPanOnEncoderPush: true,
    /**
   * The flags below control which channel types will be visible (i.e. mapped) on your device(s).
   * For each channel type,
   *
   *  * `true` means the corresponding channel type will be visible on your device(s).
   *  * `false` means the corresponding channel type will be hidden on your device(s).
   *
   * By default, all channels except input and output channels are visible, like in the
   * Cubase-builtin Mackie Control mapping. Feel free to change the flags below to your liking.
   */ channelVisibility: {
        audio: true,
        instrument: true,
        sampler: true,
        midi: true,
        fx: true,
        group: true,
        vca: true,
        input: false,
        output: false
    },
    /**
   * The way scribble strip display colors are determined. Set this to
   *
   *  * `"encoders"` to make scribble strip displays pick up colors from encoders, i.e., each
   *    display uses the track color of the channel its encoder value belongs to. When an encoder is
   *    unassigned, its scribble strip falls back to the corresponding mixer channel's color.
   *
   *  * `"channels"` to makes scribble strips ignore encoder colors and always use their channels'
   *    track colors instead. When a channel is unassigned but its encoder is assigned, the display
   *    will be lit white anyway.
   *
   *  * `"none"` to disable display color management. In that case, scribble strip displays will
   *    always be white unless a display's channel and encoder is unassigned, in which case the
   *    display will revert to black.
   *
   * @devices X-Touch, X-Touch One, V1-M
   */ displayColorMode: "encoders",
    /**
   * If you are frequently using display metering on your MCU, you can set this option to `true` to
   * make the SMPTE/Beats button toggle metering modes by default and switch between time formats
   * only when the Shift button is held.
   *
   * @devices MCU Pro
   */ toggleMeteringModeWithoutShift: false,
    /**
   * You can flip the scribble strip rows back and forth via "Shift + Display Name/Value". If you
   * would like to change the default order (the one the script is initialized with), set this
   * option to `true`.
   */ flipDisplayRowsByDefault: false,
    /**
   * Set this option to `true` if you want the jog wheel to move the cursor in zoom mode too
   * (instead of zooming in and out).
   */ disableJogWheelZoom: false,
    /**
   * If you set this option to `true`, the channel left/right buttons will be mapped to navigate
   * encoder parameter pages by default, and only move the mixer channels while Shift is held – just
   * like Cubase's default Mackie Control integration does.
   */ mapChannelButtonsToParameterPageNavigation: false
};
// src/decorators/MidiOutputPort.ts
var MidiOutputDecorator = function MidiOutputDecorator(port, isExtender) {
    var _this = this;
    _classCallCheck(this, MidiOutputDecorator);
    this.port = port;
    this.isExtender = isExtender;
    this.sendSysex = function(context, messageBody) {
        _this.port.sendMidi(context, [
            240,
            0,
            0,
            102,
            20 + +_this.isExtender
        ].concat(_toConsumableArray(messageBody), [
            247
        ]));
    };
    this.sendNoteOn = function(context, pitch, velocity) {
        var channelNumber = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
        _this.port.sendMidi(context, [
            144 + channelNumber,
            pitch,
            +Boolean(velocity) * 127
        ]);
    };
};
var MidiOutputPort = /*#__PURE__*/ function(MidiOutputDecorator) {
    _inherits(MidiOutputPort, MidiOutputDecorator);
    var _super = _createSuper(MidiOutputPort);
    function MidiOutputPort(driver2, name, isExtender) {
        _classCallCheck(this, MidiOutputPort);
        var _this;
        var port = driver2.mPorts.makeMidiOutput(name);
        _this = _super.call(this, port, isExtender);
        return _possibleConstructorReturn(_this, Object.assign(port, _assertThisInitialized(_this)));
    }
    return MidiOutputPort;
}(MidiOutputDecorator);
// src/midi/MidiPortPair.ts
var _MidiPortPair = function _MidiPortPair(driver2, isExtender) {
    _classCallCheck(this, _MidiPortPair);
    this.portPairIndex = _MidiPortPair.nextPortPairIndex++;
    var name = isExtender ? "Extender" : "Main";
    this.input = driver2.mPorts.makeMidiInput("Input ".concat(this.portPairIndex, " - ").concat(name));
    this.output = new MidiOutputPort(driver2, "Output ".concat(this.portPairIndex, " - ").concat(name), isExtender);
};
_MidiPortPair.nextPortPairIndex = 1;
var MidiPortPair = _MidiPortPair;
// src/midi/managers/lcd/ChannelTextManager.ts
var import_abbreviate = __toESM(require_lib());
var _ChannelTextManager = /*#__PURE__*/ function() {
    function _ChannelTextManager(globalState2, timerUtils2, sendText) {
        var _this = this;
        _classCallCheck(this, _ChannelTextManager);
        this.globalState = globalState2;
        this.timerUtils = timerUtils2;
        this.sendText = sendText;
        /** A unique number for each `ChannelTextManager` so it can set uniquely identified timeouts */ this.uniqueManagerId = _ChannelTextManager.nextManagerId++;
        /** An ID string to uniquely identify the timeouts set by this `ChannelTextManager` */ this.timeoutId = "updateDisplay".concat(this.uniqueManagerId);
        this.parameterName = new ContextVariable("");
        this.parameterNameBuilder = _ChannelTextManager.defaultParameterNameBuilder;
        this.parameterValue = new ContextVariable("");
        this.lastParameterValueChangeTime = 0;
        /** The time at which the parameter (not its value) controlled by the encoder last changed */ this.lastParameterChangeTime = 0;
        this.pushParameterValue = new ContextVariable("");
        this.pushParameterValueRaw = new ContextVariable("");
        this.pushParameterValuePrefix = "";
        this.localValueDisplayMode = new ContextVariable(0 /* Disabled */ );
        this.channelName = new ContextVariable("");
        this.meterPeakLevel = new ContextVariable("");
        this.faderParameterValue = new ContextVariable("");
        this.faderParameterName = new ContextVariable("");
        this.isFaderTouched = new ContextVariable(false);
        this.isFaderParameterDisplayed = new ContextVariable(false);
        /** Whether the parameter controlled by the channel's encoder belongs to that channel */ this.isParameterChannelRelated = true;
        globalState2.isValueDisplayModeActive.addOnChangeCallback(this.updateNameValueDisplay.bind(this));
        globalState2.areDisplayRowsFlipped.addOnChangeCallback(this.updateNameValueDisplay.bind(this));
        globalState2.areDisplayRowsFlipped.addOnChangeCallback(this.updateTrackTitleDisplay.bind(this));
        globalState2.selectedTrackName.addOnChangeCallback(this.onSelectedTrackChange.bind(this));
        if (deviceConfig2.hasSecondaryScribbleStrips) {
            globalState2.isShiftModeActive.addOnChangeCallback(this.updateIsFaderParameterDisplayed.bind(this));
        }
        if (false) {
            globalState2.isGlobalLcdMeterModeVertical.addOnChangeCallback(function(context, isMeterModeVertical) {
                if (!isMeterModeVertical) {
                    (globalState2.areDisplayRowsFlipped.get(context) ? _this.updateTrackTitleDisplay.bind(_this) : _this.updateNameValueDisplay.bind(_this))(context);
                }
            });
            globalState2.areChannelMetersEnabled.addOnChangeCallback(function(context, areMetersEnabled) {
                if (!areMetersEnabled) {
                    (globalState2.areDisplayRowsFlipped.get(context) ? _this.updateNameValueDisplay.bind(_this) : _this.updateTrackTitleDisplay.bind(_this))(context);
                }
            });
        }
    }
    _createClass(_ChannelTextManager, [
        {
            key: "enableLocalValueDisplayMode",
            value: function enableLocalValueDisplayMode(context, mode) {
                this.localValueDisplayMode.set(context, mode);
                this.updateNameValueDisplay(context);
                this.timerUtils.setTimeout(context, this.timeoutId, this.disableLocalValueDisplayMode.bind(this), 1);
            }
        },
        {
            key: "disableLocalValueDisplayMode",
            value: function disableLocalValueDisplayMode(context) {
                if (this.localValueDisplayMode.get(context) !== 0 /* Disabled */ ) {
                    this.localValueDisplayMode.set(context, 0 /* Disabled */ );
                    this.timerUtils.clearTimeout(this.timeoutId);
                    this.updateNameValueDisplay(context);
                }
            }
        },
        {
            key: "updateNameValueDisplay",
            value: function updateNameValueDisplay(context) {
                var row = +this.globalState.areDisplayRowsFlipped.get(context);
                if (false) {
                    return;
                }
                var localValueDisplayMode = this.localValueDisplayMode.get(context);
                this.sendText(context, row, localValueDisplayMode === 2 /* PushValue */  ? this.pushParameterValue.get(context) : localValueDisplayMode === 1 /* EncoderValue */  || this.globalState.isValueDisplayModeActive.get(context) ? this.parameterValue.get(context) : this.parameterName.get(context));
            }
        },
        {
            key: "updateTrackTitleDisplay",
            value: function updateTrackTitleDisplay(context) {
                var row = 1 - +this.globalState.areDisplayRowsFlipped.get(context);
                if (false) {
                    return;
                }
                this.sendText(context, row, this.channelName.get(context));
                this.updateSecondaryTrackTitleDisplay(context);
            }
        },
        {
            /**
   * Updates the track title displayed on the first row of the channel's secondary display, if the
   * device has secondary displays.
   */ key: "updateSecondaryTrackTitleDisplay",
            value: function updateSecondaryTrackTitleDisplay(context) {
                if (deviceConfig2.hasSecondaryScribbleStrips) {
                    this.sendText(context, 2, _ChannelTextManager.centerString(this.isFaderParameterDisplayed.get(context) ? this.faderParameterName.get(context) : this.channelName.get(context)));
                }
            }
        },
        {
            key: "updateIsFaderParameterDisplayed",
            value: function updateIsFaderParameterDisplayed(context) {
                var previousValue = this.isFaderParameterDisplayed.get(context);
                var newValue = this.isFaderTouched.get(context) && !this.globalState.isShiftModeActive.get(context);
                if (newValue !== previousValue) {
                    this.isFaderParameterDisplayed.set(context, newValue);
                    this.updateSecondaryTrackTitleDisplay(context);
                    this.updateSupplementaryInfo(context);
                }
            }
        },
        {
            /**
   * Updates the string displayed on the second row of the channel's secondary display, if the
   * device has secondary displays.
   */ key: "updateSupplementaryInfo",
            value: function updateSupplementaryInfo(context) {
                if (deviceConfig2.hasSecondaryScribbleStrips) {
                    this.sendText(context, 3, _ChannelTextManager.centerString(_ChannelTextManager.abbreviateString(this.isFaderParameterDisplayed.get(context) ? this.faderParameterValue.get(context) : this.meterPeakLevel.get(context))));
                }
            }
        },
        {
            key: "setParameterNameBuilder",
            value: function setParameterNameBuilder(builder) {
                this.parameterNameBuilder = builder !== null && builder !== void 0 ? builder : _ChannelTextManager.defaultParameterNameBuilder;
            }
        },
        {
            key: "setPushParameterValuePrefix",
            value: function setPushParameterValuePrefix() {
                var prefix = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
                this.pushParameterValuePrefix = prefix;
            }
        },
        {
            key: "onParameterTitleChange",
            value: function onParameterTitleChange(context, title1, title2) {
                this.localValueDisplayMode.set(context, 0 /* Disabled */ );
                this.parameterName.set(context, _ChannelTextManager.centerString(_ChannelTextManager.abbreviateString(_ChannelTextManager.stripNonAsciiCharacters(this.parameterNameBuilder(title1, _ChannelTextManager.translateParameterName(title2))))));
                this.updateNameValueDisplay(context);
            }
        },
        {
            key: "onParameterDisplayValueChange",
            value: function onParameterDisplayValueChange(context, value) {
                var now = performance.now();
                this.lastParameterValueChangeTime = now;
                this.parameterValue.set(context, _ChannelTextManager.centerString(_ChannelTextManager.abbreviateString(_ChannelTextManager.stripNonAsciiCharacters(_ChannelTextManager.translateParameterValue(value)))));
                if (this.globalState.isValueDisplayModeActive.get(context)) {
                    this.updateNameValueDisplay(context);
                } else if (now > this.lastParameterChangeTime + 100) {
                    this.enableLocalValueDisplayMode(context, 1 /* EncoderValue */ );
                }
            }
        },
        {
            key: "onPushParameterDisplayValueChange",
            value: function onPushParameterDisplayValueChange(context, value) {
                var lastValue = this.pushParameterValueRaw.get(context);
                this.pushParameterValueRaw.set(context, value);
                var now = performance.now();
                if (value !== "" && lastValue !== "" && now > this.lastParameterValueChangeTime + 100 && now > this.lastParameterChangeTime + 100) {
                    this.pushParameterValue.set(context, _ChannelTextManager.centerString(_ChannelTextManager.abbreviateString(this.pushParameterValuePrefix + _ChannelTextManager.stripNonAsciiCharacters(_ChannelTextManager.translateParameterValue(value)))));
                    this.enableLocalValueDisplayMode(context, 2 /* PushValue */ );
                }
            }
        },
        {
            key: "onChannelNameChange",
            value: function onChannelNameChange(context, name) {
                if (this.isParameterChannelRelated) {
                    this.onParameterChange(context);
                }
                this.channelName.set(context, _ChannelTextManager.abbreviateString(_ChannelTextManager.stripNonAsciiCharacters(name)));
                this.updateTrackTitleDisplay(context);
            }
        },
        {
            key: "onSelectedTrackChange",
            value: function onSelectedTrackChange(context) {
                if (!this.isParameterChannelRelated) {
                    this.onParameterChange(context);
                }
            }
        },
        {
            /** This callback is not called externally, but only from within this class */ key: "onParameterChange",
            value: function onParameterChange(context) {
                this.lastParameterChangeTime = performance.now();
                this.disableLocalValueDisplayMode(context);
            }
        },
        {
            key: "onMeterPeakLevelChange",
            value: function onMeterPeakLevelChange(context, level) {
                this.meterPeakLevel.set(context, level);
                if (!this.isFaderParameterDisplayed.get(context)) {
                    this.updateSupplementaryInfo(context);
                }
            }
        },
        {
            key: "onFaderParameterValueChange",
            value: function onFaderParameterValueChange(context, value) {
                this.faderParameterValue.set(context, _ChannelTextManager.stripNonAsciiCharacters(value));
                if (this.isFaderParameterDisplayed.get(context)) {
                    this.updateSupplementaryInfo(context);
                }
            }
        },
        {
            key: "onFaderParameterNameChange",
            value: function onFaderParameterNameChange(context, name) {
                this.faderParameterName.set(context, _ChannelTextManager.abbreviateString(_ChannelTextManager.stripNonAsciiCharacters(_ChannelTextManager.translateParameterName(name))));
                if (this.isFaderParameterDisplayed.get(context)) {
                    this.updateSecondaryTrackTitleDisplay(context);
                }
            }
        },
        {
            key: "onFaderTouchedChange",
            value: function onFaderTouchedChange(context, isFaderTouched) {
                this.isFaderTouched.set(context, isFaderTouched);
                this.updateIsFaderParameterDisplayed(context);
            }
        }
    ], [
        {
            key: "stripNonAsciiCharacters",
            value: /**
   * Strips any non-ASCII character from the provided string, since devices only support ASCII.
   **/ function stripNonAsciiCharacters(input) {
                return input.replace(/[^\x00-\x7F]/g, "");
            }
        },
        {
            key: "centerString",
            value: /**
   * Given a <= `ChannelTextManager.channelWidth` characters long string, returns a left-padded
   * version of it that appears centered on an `ChannelTextManager.channelWidth`-character display.
   */ function centerString(input) {
                var width = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : _ChannelTextManager.channelWidth;
                if (input.length >= width) {
                    return input;
                }
                return LcdManager.makeSpaces(Math.floor((width - input.length) / 2)) + input;
            }
        },
        {
            key: "abbreviateString",
            value: /**
   * Given a string, returns an abbreviated version of it consisting of at most
   * `LcdManager.channelWidth` characters.
   */ function abbreviateString(input) {
                if (input.length < _ChannelTextManager.channelWidth) {
                    return input;
                }
                return (0, import_abbreviate.default)(input, {
                    length: _ChannelTextManager.channelWidth
                });
            }
        },
        {
            key: "translateParameterName",
            value: function translateParameterName(parameterName) {
                var _parameterName;
                return (_parameterName = ({
                    // English
                    "Pan Left-Right": "Pan",
                    // German
                    "Pan links/rechts": "Pan",
                    // Spanish
                    "Pan izquierda-derecha": "Pan",
                    // French
                    "Pan gauche-droit": "Pan",
                    "Pr\xe9/Post": "PrePost",
                    // Italian
                    "Pan sinistra-destra": "Pan",
                    Monitoraggio: "Monitor",
                    // Japanese
                    左右パン: "Pan",
                    モニタリング: "Monitor",
                    レベル: "Level",
                    // Portuguese
                    "Pan Esquerda-Direita": "Pan",
                    Nível: "Nivel",
                    "Pr\xe9/P\xf3s": "PrePost",
                    // Russian
                    "Панорама Лево-Право": "Pan",
                    Монитор: "Monitor",
                    Уровень: "Level",
                    "Пре/Пост": "PrePost",
                    // Chinese
                    "声像 左-右": "Pan",
                    监听: "Monitor",
                    电平: "Level",
                    "前置/后置": "PrePost"
                })[parameterName]) !== null && _parameterName !== void 0 ? _parameterName : parameterName;
            }
        },
        {
            key: "translateParameterValue",
            value: function translateParameterValue(parameterValue) {
                var _parameterValue;
                return (_parameterValue = ({
                    // French
                    Éteint: "Eteint",
                    // Japanese
                    オン: "On",
                    オフ: "Off",
                    // Russian
                    "Вкл.": "On",
                    "Выкл.": "Off",
                    // Chinese
                    开: "On",
                    关: "Off"
                })[parameterValue]) !== null && _parameterValue !== void 0 ? _parameterValue : parameterValue;
            }
        }
    ]);
    return _ChannelTextManager;
}();
_ChannelTextManager.channelWidth = deviceConfig2.hasIndividualScribbleStrips ? 7 : 6;
_ChannelTextManager.defaultParameterNameBuilder = function(title1, title2) {
    return title2;
};
_ChannelTextManager.nextManagerId = 0;
var ChannelTextManager = _ChannelTextManager;
// src/midi/managers/lcd/LcdManager.ts
var LcdManager = /*#__PURE__*/ function() {
    function _LcdManager(device, globalState2, timerUtils2) {
        var _this = this;
        _classCallCheck(this, _LcdManager);
        this.device = device;
        this.channelTextManagers = createElements(8, function(channelIndex) {
            return new ChannelTextManager(globalState2, timerUtils2, _this.sendChannelText.bind(_this, channelIndex));
        });
    }
    _createClass(_LcdManager, [
        {
            key: "sendText",
            value: function sendText(context, startIndex, text) {
                var targetSecondaryDisplay = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
                var chars = _LcdManager.asciiStringToCharArray(text.slice(0, 112));
                if (targetSecondaryDisplay) {
                    this.device.ports.output.sendMidi(context, [
                        240,
                        0,
                        2,
                        78,
                        21,
                        19,
                        startIndex
                    ].concat(_toConsumableArray(chars), [
                        247
                    ]));
                } else {
                    this.device.ports.output.sendSysex(context, [
                        18,
                        startIndex
                    ].concat(_toConsumableArray(chars)));
                }
            }
        },
        {
            key: "sendChannelText",
            value: function sendChannelText(channelIndex, context, row, text) {
                while(text.length < 7){
                    text += " ";
                }
                var isSecondaryDisplayRow = false;
                if (row > 1) {
                    isSecondaryDisplayRow = true;
                    row -= 2;
                }
                this.sendText(context, row * 56 + channelIndex % 8 * 7, text, isSecondaryDisplayRow);
            }
        },
        {
            key: "clearDisplays",
            value: function clearDisplays(context) {
                var spaces = _LcdManager.makeSpaces(112);
                this.sendText(context, 0, spaces);
                if (deviceConfig2.hasSecondaryScribbleStrips) {
                    this.sendText(context, 0, spaces, true);
                }
            }
        }
    ], [
        {
            key: "asciiStringToCharArray",
            value: function asciiStringToCharArray(input) {
                var chars = [];
                for(var i = 0; i < input.length; i++){
                    chars.push(input.charCodeAt(i));
                }
                return chars;
            }
        },
        {
            key: "makeSpaces",
            value: function makeSpaces(length) {
                return Array(length + 1).join(" ");
            }
        }
    ]);
    return _LcdManager;
}();
// src/devices/Device.ts
var Device = function Device(driver2, firstChannelIndex, deviceSurface, globalState2, timerUtils2, isExtender) {
    _classCallCheck(this, Device);
    this.firstChannelIndex = firstChannelIndex;
    this.surfaceWidth = deviceSurface.width;
    this.channelElements = deviceSurface.channelElements;
    this.ports = new MidiPortPair(driver2, isExtender);
    this.lcdManager = new LcdManager(this, globalState2, timerUtils2);
    if (deviceConfig2.colorManager) {
        this.colorManager = new deviceConfig2.colorManager(this);
    }
};
// src/devices/ExtenderDevice.ts
var ExtenderDevice = /*#__PURE__*/ function(Device) {
    _inherits(ExtenderDevice, Device);
    var _super = _createSuper(ExtenderDevice);
    function ExtenderDevice(driver2, surface2, globalState2, timerUtils2, firstChannelIndex, surfaceXPosition) {
        _classCallCheck(this, ExtenderDevice);
        var deviceSurface = deviceConfig2.createExtenderSurface(surface2, surfaceXPosition);
        return _super.call(this, driver2, firstChannelIndex, deviceSurface, globalState2, timerUtils2, true);
    }
    return ExtenderDevice;
}(Device);
// src/devices/MainDevice.ts
var MainDevice = /*#__PURE__*/ function(Device) {
    _inherits(MainDevice, Device);
    var _super = _createSuper(MainDevice);
    function MainDevice(driver2, surface2, globalState2, timerUtils2, firstChannelIndex, surfaceXPosition) {
        _classCallCheck(this, MainDevice);
        var _this;
        var deviceSurface = deviceConfig2.createMainSurface(surface2, surfaceXPosition);
        _this = _super.call(this, driver2, firstChannelIndex, deviceSurface, globalState2, timerUtils2, false);
        _this.controlSectionElements = _this.applyControlSectionElementDefaults(surface2, deviceSurface.controlSectionElements);
        var _deviceSurface_customElements;
        _this.customElements = (_deviceSurface_customElements = deviceSurface.customElements) !== null && _deviceSurface_customElements !== void 0 ? _deviceSurface_customElements : {};
        return _this;
    }
    _createClass(MainDevice, [
        {
            /**
   * Adds hidden surface elements for all optional control section elements that have been left
   * undefined
   */ key: "applyControlSectionElementDefaults",
            value: function applyControlSectionElementDefaults(surface2, elements) {
                var makeButton = function() {
                    return new LedButton(surface2);
                };
                var defaultsFactory = {
                    buttons: {
                        display: makeButton,
                        timeMode: makeButton,
                        edit: makeButton,
                        flip: makeButton,
                        scrub: makeButton,
                        encoderAssign: {
                            track: makeButton,
                            pan: makeButton,
                            eq: makeButton,
                            send: makeButton,
                            plugin: makeButton,
                            instrument: makeButton
                        },
                        number: function() {
                            return createElements(8, function() {
                                return new LedButton(surface2);
                            });
                        },
                        function: function() {
                            return createElements(8, function() {
                                return new LedButton(surface2);
                            });
                        },
                        modify: {
                            undo: makeButton,
                            redo: makeButton,
                            save: makeButton,
                            revert: makeButton
                        },
                        automation: {
                            read: makeButton,
                            write: makeButton,
                            sends: makeButton,
                            project: makeButton,
                            mixer: makeButton,
                            motor: makeButton
                        },
                        utility: {
                            instrument: makeButton,
                            main: makeButton,
                            soloDefeat: makeButton,
                            shift: makeButton
                        },
                        transport: {
                            left: makeButton,
                            right: makeButton,
                            cycle: makeButton,
                            punch: makeButton,
                            markers: {
                                previous: makeButton,
                                add: makeButton,
                                next: makeButton
                            },
                            rewind: makeButton,
                            forward: makeButton,
                            stop: makeButton,
                            play: makeButton,
                            record: makeButton
                        },
                        navigation: {
                            bank: {
                                left: makeButton,
                                right: makeButton
                            },
                            channel: {
                                left: makeButton,
                                right: makeButton
                            },
                            directions: {
                                left: makeButton,
                                right: makeButton,
                                up: makeButton,
                                center: makeButton,
                                down: makeButton
                            }
                        }
                    },
                    displayLeds: {
                        smpte: function() {
                            return new Lamp(surface2);
                        },
                        beats: function() {
                            return new Lamp(surface2);
                        },
                        solo: function() {
                            return new Lamp(surface2);
                        }
                    },
                    expressionPedal: function() {
                        return {
                            mSurfaceValue: surface2.makeCustomValueVariable("ExpressionPedal")
                        };
                    },
                    footSwitch1: function() {
                        return {
                            mSurfaceValue: surface2.makeCustomValueVariable("FootSwitch1")
                        };
                    },
                    footSwitch2: function() {
                        return {
                            mSurfaceValue: surface2.makeCustomValueVariable("FootSwitch2")
                        };
                    }
                };
                return applyDefaultsFactory(elements, defaultsFactory);
            }
        }
    ]);
    return MainDevice;
}(Device);
// src/devices/index.ts
function createDevices(driver2, surface2, globalState2, timerUtils2) {
    var nextDeviceXPosition = 0;
    var devices2 = config.devices.map(function(deviceType, deviceIndex) {
        var device = new (deviceType === "main" ? MainDevice : ExtenderDevice)(driver2, surface2, globalState2, timerUtils2, deviceIndex * 8, nextDeviceXPosition);
        nextDeviceXPosition += device.surfaceWidth;
        return device;
    });
    if (devices2.filter(function(device) {
        return _instanceof(device, MainDevice);
    }).length === 1) {
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = deviceConfig2.detectionUnits[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var detectionUnitConfig = _step.value;
                var detectionUnit = driver2.makeDetectionUnit();
                var nextExtenderId = 1;
                var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
                try {
                    for(var _iterator1 = devices2[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
                        var device = _step1.value;
                        var portPair = detectionUnit.detectPortPair(device.ports.input, device.ports.output);
                        if (_instanceof(device, MainDevice)) {
                            detectionUnitConfig["main"](portPair);
                        } else {
                            detectionUnitConfig["extender"](portPair, nextExtenderId++);
                        }
                    }
                } catch (err) {
                    _didIteratorError1 = true;
                    _iteratorError1 = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                            _iterator1.return();
                        }
                    } finally{
                        if (_didIteratorError1) {
                            throw _iteratorError1;
                        }
                    }
                }
            }
        } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
        } finally{
            try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                }
            } finally{
                if (_didIteratorError) {
                    throw _iteratorError;
                }
            }
        }
    }
    return devices2;
}
// src/mapping/control.ts
function setShiftableButtonsLedValues(controlSectionElements, context, value) {
    var buttons = controlSectionElements.buttons;
    for(var _i = 0, _iter = [
        buttons.edit,
        buttons.modify.undo,
        buttons.modify.save,
        buttons.utility.soloDefeat,
        buttons.transport.left,
        buttons.transport.right,
        buttons.transport.rewind,
        buttons.transport.forward,
        buttons.navigation.bank.left,
        buttons.display
    ]; _i < _iter.length; _i++){
        var button = _iter[_i];
        button.setLedValue(context, value);
    }
}
function bindMouseValueControl(page2, device) {
    var button = deviceConfig2.getMouseValueModeButton ? deviceConfig2.getMouseValueModeButton(device) : device.controlSectionElements.buttons.automation.sends;
    var subPageArea = page2.makeSubPageArea("Cursor Value Control");
    var inactiveSubpage = subPageArea.makeSubPage("Cursor Value Control Inactive");
    var activeSubpage = subPageArea.makeSubPage("Cursor Value Control Active");
    var jogWheel = device.controlSectionElements.jogWheel;
    activeSubpage.mOnActivate = function(context) {
        button.setLedValue(context, 1);
        jogWheel.mKnobModeEnabledValue.setProcessValue(context, 1);
    };
    inactiveSubpage.mOnActivate = function(context) {
        button.setLedValue(context, 0);
        jogWheel.mKnobModeEnabledValue.setProcessValue(context, 0);
    };
    page2.makeActionBinding(button.mSurfaceValue, activeSubpage.mAction.mActivate).setSubPage(inactiveSubpage);
    page2.makeActionBinding(button.mSurfaceValue, inactiveSubpage.mAction.mActivate).setSubPage(activeSubpage);
    var encoders = deviceConfig2.shallMouseValueModeMapAllEncoders ? device.channelElements.map(function(channelElements) {
        return channelElements.encoder;
    }) : [
        device.channelElements[7].encoder
    ];
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = encoders[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var encoder = _step.value;
            page2.makeValueBinding(encoder.mEncoderValue, page2.mHostAccess.mMouseCursor.mValueUnderMouse).setSubPage(activeSubpage);
            page2.makeValueBinding(encoder.mPushValue, page2.mCustom.makeHostValueVariable("Undefined")).setSubPage(activeSubpage);
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    var dummyHostVariable = page2.mCustom.makeHostValueVariable("dummy");
    page2.makeValueBinding(jogWheel.mSurfaceValue, dummyHostVariable).setSubPage(inactiveSubpage);
    page2.makeValueBinding(jogWheel.mSurfaceValue, page2.mHostAccess.mMouseCursor.mValueUnderMouse).setSubPage(activeSubpage);
}
function bindControlSection(page2, device, mixerBankZone, globalState2) {
    var host = page2.mHostAccess;
    var controlSectionElements = device.controlSectionElements;
    var buttons = controlSectionElements.buttons;
    var buttonsSubPageArea = page2.makeSubPageArea("Control Buttons");
    var regularSubPage = buttonsSubPageArea.makeSubPage("Regular");
    var shiftSubPage = buttonsSubPageArea.makeSubPage("Shift");
    globalState2.isShiftModeActive.addOnChangeCallback(function(context, value, mapping) {
        (value ? shiftSubPage : regularSubPage).mAction.mActivate.trigger(mapping);
        setShiftableButtonsLedValues(controlSectionElements, context, +value);
    });
    globalState2.isFlipModeActive.addOnChangeCallback(function(context, value) {
        buttons.flip.setLedValue(context, +value);
    });
    page2.makeValueBinding(buttons.display.mSurfaceValue, page2.mCustom.makeHostValueVariable("Display Name/Value")).setSubPage(regularSubPage).mOnValueChange = function(context, mapping, value) {
        if (value) {
            globalState2.isValueDisplayModeActive.toggle(context);
        }
    };
    page2.makeValueBinding(buttons.display.mSurfaceValue, page2.mCustom.makeHostValueVariable("Flip Display Rows")).setSubPage(shiftSubPage).mOnValueChange = function(context, mapping, value) {
        if (value) {
            globalState2.areDisplayRowsFlipped.toggle(context);
        }
    };
    page2.makeCommandBinding(controlSectionElements.buttons.timeMode.mSurfaceValue, "Transport", "Exchange Time Formats").setSubPage(config.toggleMeteringModeWithoutShift ? shiftSubPage : regularSubPage);
    if (false) {
        page2.makeValueBinding(controlSectionElements.buttons.timeMode.mSurfaceValue, page2.mCustom.makeHostValueVariable("Metering Mode")).setSubPage(config.toggleMeteringModeWithoutShift ? regularSubPage : shiftSubPage).mOnValueChange = function(context, mapping, value) {
            if (value === 1) {
                var areMetersEnabled = globalState2.areChannelMetersEnabled;
                var isMeterModeVertical = globalState2.isGlobalLcdMeterModeVertical;
                if (!areMetersEnabled.get(context)) {
                    areMetersEnabled.set(context, true);
                    isMeterModeVertical.set(context, true);
                } else {
                    if (isMeterModeVertical.get(context)) {
                        isMeterModeVertical.set(context, false);
                    } else {
                        areMetersEnabled.set(context, false);
                        isMeterModeVertical.set(context, true);
                    }
                }
            }
        };
    }
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = buttons.number.entries()[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var _step_value = _slicedToArray(_step.value, 2), buttonIndex = _step_value[0], button = _step_value[1];
            page2.makeCommandBinding(button.mSurfaceValue, "Channel & Track Visibility", "Channel and Rack Configuration ".concat(buttonIndex + 1));
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    page2.makeCommandBinding(buttons.edit.mSurfaceValue, "Edit", "Edit Channel Settings").setSubPage(regularSubPage);
    page2.makeCommandBinding(buttons.edit.mSurfaceValue, "Windows", "Close All Plug-in Windows").setSubPage(shiftSubPage);
    page2.makeCommandBinding(buttons.modify.undo.mSurfaceValue, "Edit", "Undo").setSubPage(regularSubPage);
    page2.makeCommandBinding(buttons.modify.undo.mSurfaceValue, "Edit", "History").setSubPage(shiftSubPage);
    page2.makeCommandBinding(buttons.modify.redo.mSurfaceValue, "Edit", "Redo");
    page2.makeCommandBinding(buttons.modify.save.mSurfaceValue, "File", "Save").setSubPage(regularSubPage);
    page2.makeCommandBinding(buttons.modify.save.mSurfaceValue, "File", "Save New Version").setSubPage(shiftSubPage);
    page2.makeCommandBinding(buttons.modify.revert.mSurfaceValue, "File", "Revert");
    page2.makeValueBinding(buttons.automation.read.mSurfaceValue, host.mTrackSelection.mMixerChannel.mValue.mAutomationRead).setTypeToggle();
    page2.makeValueBinding(buttons.automation.write.mSurfaceValue, host.mTrackSelection.mMixerChannel.mValue.mAutomationWrite).setTypeToggle();
    page2.makeCommandBinding(buttons.automation.project.mSurfaceValue, "Project", "Bring To Front");
    page2.makeCommandBinding(buttons.automation.mixer.mSurfaceValue, "Devices", "Mixer");
    page2.makeValueBinding(buttons.automation.motor.mSurfaceValue, page2.mCustom.makeHostValueVariable("Disable/Enable Fader Motors")).mOnValueChange = function(context, _mapping, value) {
        if (value) {
            globalState2.areMotorsActive.toggle(context);
        }
    };
    globalState2.areMotorsActive.addOnChangeCallback(function(context, value) {
        buttons.automation.motor.setLedValue(context, +value);
    });
    page2.makeCommandBinding(buttons.utility.instrument.mSurfaceValue, "MixConsole History", "Undo MixConsole Step");
    page2.makeCommandBinding(buttons.utility.main.mSurfaceValue, "MixConsole History", "Redo MixConsole Step");
    page2.makeCommandBinding(buttons.utility.soloDefeat.mSurfaceValue, "Edit", "Deactivate All Solo").setSubPage(regularSubPage);
    page2.makeCommandBinding(buttons.utility.soloDefeat.mSurfaceValue, "Edit", "Unmute All").setSubPage(shiftSubPage);
    var mTransport = host.mTransport;
    page2.makeCommandBinding(buttons.transport.left.mSurfaceValue, "Transport", "To Left Locator").setSubPage(regularSubPage);
    page2.makeCommandBinding(buttons.transport.left.mSurfaceValue, "Transport", "Set Left Locator").setSubPage(shiftSubPage);
    page2.makeCommandBinding(buttons.transport.right.mSurfaceValue, "Transport", "To Right Locator").setSubPage(regularSubPage);
    page2.makeCommandBinding(buttons.transport.right.mSurfaceValue, "Transport", "Set Right Locator").setSubPage(shiftSubPage);
    page2.makeValueBinding(buttons.transport.cycle.mSurfaceValue, mTransport.mValue.mCycleActive).setTypeToggle();
    page2.makeCommandBinding(buttons.transport.punch.mSurfaceValue, "Transport", "Auto Punch In");
    page2.makeCommandBinding(buttons.transport.markers.previous.mSurfaceValue, "Transport", "Locate Previous Marker");
    page2.makeCommandBinding(buttons.transport.markers.add.mSurfaceValue, "Transport", "Insert Marker");
    page2.makeCommandBinding(buttons.transport.markers.next.mSurfaceValue, "Transport", "Locate Next Marker");
    page2.makeValueBinding(buttons.transport.rewind.mSurfaceValue, mTransport.mValue.mRewind).setSubPage(regularSubPage);
    page2.makeCommandBinding(buttons.transport.rewind.mSurfaceValue, "Transport", "Return to Zero").setSubPage(shiftSubPage);
    page2.makeValueBinding(buttons.transport.forward.mSurfaceValue, mTransport.mValue.mForward).setSubPage(regularSubPage);
    page2.makeCommandBinding(buttons.transport.forward.mSurfaceValue, "Transport", "Goto End").setSubPage(shiftSubPage);
    page2.makeValueBinding(buttons.transport.stop.mSurfaceValue, mTransport.mValue.mStop).setTypeToggle();
    page2.makeValueBinding(buttons.transport.play.mSurfaceValue, mTransport.mValue.mStart).setTypeToggle();
    page2.makeValueBinding(buttons.transport.record.mSurfaceValue, mTransport.mValue.mRecord).setTypeToggle();
    var _buttons_navigation = buttons.navigation, bank = _buttons_navigation.bank, channel = _buttons_navigation.channel;
    page2.makeActionBinding(bank.left.mSurfaceValue, mixerBankZone.mAction.mPrevBank).setSubPage(regularSubPage);
    page2.makeActionBinding(bank.left.mSurfaceValue, mixerBankZone.mAction.mResetBank).setSubPage(shiftSubPage);
    page2.makeActionBinding(bank.right.mSurfaceValue, mixerBankZone.mAction.mNextBank);
    page2.makeActionBinding(channel.left.mSurfaceValue, mixerBankZone.mAction.mShiftLeft);
    page2.makeActionBinding(channel.right.mSurfaceValue, mixerBankZone.mAction.mShiftRight);
    var jogWheelSubPageArea = page2.makeSubPageArea("Jog Wheel");
    var scrubSubPage = jogWheelSubPageArea.makeSubPage("Scrub");
    var jogSubPage = jogWheelSubPageArea.makeSubPage("Jog");
    var scrubButton = controlSectionElements.buttons.scrub;
    page2.makeActionBinding(scrubButton.mSurfaceValue, jogWheelSubPageArea.mAction.mNext);
    jogSubPage.mOnActivate = function(context) {
        scrubButton.setLedValue(context, 1);
    };
    scrubSubPage.mOnActivate = function(context) {
        scrubButton.setLedValue(context, 0);
    };
    var _controlSectionElements_jogWheel = controlSectionElements.jogWheel, jogLeft = _controlSectionElements_jogWheel.mJogLeftValue, jogRight = _controlSectionElements_jogWheel.mJogRightValue;
    page2.makeCommandBinding(jogLeft, "Transport", "Jog Left").setSubPage(jogSubPage);
    page2.makeCommandBinding(jogRight, "Transport", "Jog Right").setSubPage(jogSubPage);
    page2.makeCommandBinding(jogLeft, "Transport", "Nudge Cursor Left").setSubPage(scrubSubPage);
    page2.makeCommandBinding(jogRight, "Transport", "Nudge Cursor Right").setSubPage(scrubSubPage);
    var subPageArea = page2.makeSubPageArea("Direction Buttons");
    var navigateSubPage = subPageArea.makeSubPage("Navigate");
    var zoomSubPage = subPageArea.makeSubPage("Zoom");
    zoomSubPage.mOnActivate = function(context) {
        buttons.navigation.directions.center.setLedValue(context, 1);
    };
    navigateSubPage.mOnActivate = function(context) {
        buttons.navigation.directions.center.setLedValue(context, 0);
    };
    var directions = buttons.navigation.directions;
    page2.makeCommandBinding(directions.up.mSurfaceValue, "Navigate", "Up").setSubPage(navigateSubPage);
    page2.makeCommandBinding(directions.up.mSurfaceValue, "Zoom", "Zoom Out Vertically").setSubPage(zoomSubPage);
    page2.makeCommandBinding(directions.down.mSurfaceValue, "Navigate", "Down").setSubPage(navigateSubPage);
    page2.makeCommandBinding(directions.down.mSurfaceValue, "Zoom", "Zoom In Vertically").setSubPage(zoomSubPage);
    page2.makeCommandBinding(directions.left.mSurfaceValue, "Navigate", "Left").setSubPage(navigateSubPage);
    page2.makeCommandBinding(directions.left.mSurfaceValue, "Zoom", "Zoom Out").setSubPage(zoomSubPage);
    page2.makeCommandBinding(directions.right.mSurfaceValue, "Navigate", "Right").setSubPage(navigateSubPage);
    page2.makeCommandBinding(directions.right.mSurfaceValue, "Zoom", "Zoom In").setSubPage(zoomSubPage);
    if (!config.disableJogWheelZoom) {
        page2.makeCommandBinding(jogLeft, "Zoom", "Zoom Out").setSubPage(zoomSubPage);
        page2.makeCommandBinding(jogRight, "Zoom", "Zoom In").setSubPage(zoomSubPage);
    }
    page2.makeActionBinding(directions.center.mSurfaceValue, subPageArea.mAction.mNext);
    var shiftButtons = [
        buttons.utility.shift
    ];
    if (deviceConfig2.getSupplementaryShiftButtons) {
        var _shiftButtons;
        (_shiftButtons = shiftButtons).push.apply(_shiftButtons, _toConsumableArray(deviceConfig2.getSupplementaryShiftButtons(device)));
    }
    var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
    try {
        for(var _iterator1 = shiftButtons[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
            var button1 = _step1.value;
            page2.makeActionBinding(button1.mSurfaceValue, shiftSubPage.mAction.mActivate).mOnValueChange = function(context, mapping, value) {
                globalState2.isShiftModeActive.set(context, Boolean(value), mapping);
            };
        }
    } catch (err) {
        _didIteratorError1 = true;
        _iteratorError1 = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                _iterator1.return();
            }
        } finally{
            if (_didIteratorError1) {
                throw _iteratorError1;
            }
        }
    }
}
// src/mapping/encoders/EncoderPage.ts
var EncoderPage = /*#__PURE__*/ function() {
    function EncoderPage(config2, index, encoderPageGroup, dependencies) {
        _classCallCheck(this, EncoderPage);
        this.config = config2;
        this.index = index;
        this.encoderPageGroup = encoderPageGroup;
        this.dependencies = dependencies;
        this.lastSubPageActivationTime = 0;
        this.isActive = new ContextVariable(false);
        this.assignments = this.processAssignments(config2.assignments);
        this.subPages = this.createSubPages();
        this.bindSubPages();
    }
    _createClass(EncoderPage, [
        {
            key: "processAssignments",
            value: function processAssignments(assignmentConfigs) {
                var assignments = typeof assignmentConfigs === "function" ? this.dependencies.mixerBankChannels.map(function(channel, channelIndex) {
                    return assignmentConfigs(channel, channelIndex);
                }) : assignmentConfigs;
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = assignments[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var assignment = _step.value;
                        if (assignment.onPush) {
                            assignment.pushToggleParameter = void 0;
                        }
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator.return != null) {
                            _iterator.return();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
                return assignments;
            }
        },
        {
            key: "createSubPages",
            value: function createSubPages() {
                var subPageArea = this.dependencies.encoderSubPageArea;
                var subPageName = "".concat(this.config.name, " ").concat(this.index + 1);
                var subPages = {
                    default: subPageArea.makeSubPage(subPageName),
                    defaultShift: subPageArea.makeSubPage("".concat(subPageName, " Shift")),
                    flip: subPageArea.makeSubPage("".concat(subPageName, " Flip")),
                    flipShift: subPageArea.makeSubPage("".concat(subPageName, " Flip Shift"))
                };
                subPages.default.mOnActivate = this.onSubPageActivated.bind(this, false, false);
                subPages.defaultShift.mOnActivate = this.onSubPageActivated.bind(this, false, true);
                subPages.flip.mOnActivate = this.onSubPageActivated.bind(this, true, false);
                subPages.flipShift.mOnActivate = this.onSubPageActivated.bind(this, true, true);
                return subPages;
            }
        },
        {
            key: "makeMultiSubPageValueBinding",
            value: function makeMultiSubPageValueBinding(surfaceValue, hostValue, subPages, enhancer) {
                var _this = this;
                var bindings = subPages.map(function(subPage) {
                    return _this.dependencies.page.makeValueBinding(surfaceValue, hostValue).setSubPage(subPage);
                });
                if (enhancer) {
                    bindings.map(enhancer);
                }
                return bindings;
            }
        },
        {
            key: "bindSubPages",
            value: function bindSubPages() {
                var _this = this;
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = this.dependencies.deviceButtons[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var _step_value = _step.value, flipButton = _step_value.flip;
                        this.dependencies.page.makeActionBinding(flipButton.mSurfaceValue, this.subPages.flip.mAction.mActivate).setSubPage(this.subPages.default);
                        this.dependencies.page.makeActionBinding(flipButton.mSurfaceValue, this.subPages.default.mAction.mActivate).setSubPage(this.subPages.flip);
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator.return != null) {
                            _iterator.return();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
                this.dependencies.globalState.isShiftModeActive.addOnChangeCallback(function(context, isShiftModeActive, mapping) {
                    if (_this.isActive.get(context)) {
                        var isFlipModeActive = _this.dependencies.globalState.isFlipModeActive.get(context);
                        var nextSubPage = [
                            // Flip mode inactive
                            [
                                _this.subPages.default,
                                // Shift mode inactive
                                _this.subPages.defaultShift
                            ],
                            // Flip mode active
                            [
                                _this.subPages.flip,
                                // Shift mode inactive
                                _this.subPages.flipShift
                            ]
                        ][+isFlipModeActive][+isShiftModeActive];
                        nextSubPage.mAction.mActivate.trigger(mapping);
                    }
                });
                var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
                try {
                    var _this1 = this, _loop = function() {
                        var _step_value = _slicedToArray(_step1.value, 2), channelIndex = _step_value[0], _step_value_ = _step_value[1], encoder = _step_value_.encoder, fader = _step_value_.fader;
                        var mSelected = _this1.dependencies.mixerBankChannels[channelIndex].mValue.mSelected;
                        var _this_assignments_channelIndex;
                        var _ref = (_this_assignments_channelIndex = _this1.assignments[channelIndex]) !== null && _this_assignments_channelIndex !== void 0 ? _this_assignments_channelIndex : {}, tmp = _ref.encoderParameter, encoderValue = tmp === void 0 ? _this1.dependencies.page.mCustom.makeHostValueVariable("unassignedEncoderValue") : tmp, tmp1 = _ref.pushToggleParameter, pushToggleValue = tmp1 === void 0 ? _this1.dependencies.page.mCustom.makeHostValueVariable("unassignedEncoderPushValue") : tmp1, pushAction = _ref.onPush, encoderValueDefault = _ref.encoderParameterDefault, shiftPushAction = _ref.onShiftPush;
                        _this1.makeMultiSubPageValueBinding(encoder.mEncoderValue, encoderValue, [
                            _this1.subPages.default,
                            _this1.subPages.defaultShift
                        ]);
                        if (config.enableAutoSelect) {
                            _this1.makeMultiSubPageValueBinding(fader.mTouchedValue, mSelected, [
                                _this1.subPages.default,
                                _this1.subPages.defaultShift
                            ], function(binding) {
                                return binding.filterByValue(1);
                            });
                        }
                        _this1.makeMultiSubPageValueBinding(encoder.mPushValue, pushToggleValue, [
                            _this1.subPages.default,
                            _this1.subPages.flip
                        ], function(binding) {
                            if (pushAction) {
                                binding.mOnValueChange = function(context, _mapping, value) {
                                    if (_this.lastSubPageActivationTime < performance.now() - 250 && value) {
                                        pushAction(context, encoder);
                                    }
                                };
                            } else {
                                binding.setTypeToggle();
                            }
                        });
                        _this1.makeMultiSubPageValueBinding(fader.mSurfaceValue, encoderValue, [
                            _this1.subPages.flip,
                            _this1.subPages.flipShift
                        ]);
                        if (config.enableAutoSelect) {
                            _this1.makeMultiSubPageValueBinding(fader.mTouchedValue, mSelected, [
                                _this1.subPages.flip,
                                _this1.subPages.flipShift
                            ], function(binding) {
                                binding.filterByValue(+_this.config.areAssignmentsChannelRelated);
                            });
                        }
                        _this1.makeMultiSubPageValueBinding(encoder.mPushValue, _this1.dependencies.page.mCustom.makeHostValueVariable("defaultShiftEncoderPushValue"), [
                            _this1.subPages.defaultShift,
                            _this1.subPages.flipShift
                        ], function(binding) {
                            if (shiftPushAction || typeof encoderValueDefault !== "undefined") {
                                binding.mOnValueChange = function(context, _mapping, value) {
                                    if (value) {
                                        if (typeof encoderValueDefault !== "undefined") {
                                            encoder.mEncoderValue.setProcessValue(context, encoderValueDefault);
                                        }
                                        if (shiftPushAction) {
                                            shiftPushAction(context, encoder);
                                        }
                                    }
                                };
                            }
                        });
                    };
                    for(var _iterator1 = this.dependencies.channelElements.entries()[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true)_loop();
                } catch (err) {
                    _didIteratorError1 = true;
                    _iteratorError1 = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                            _iterator1.return();
                        }
                    } finally{
                        if (_didIteratorError1) {
                            throw _iteratorError1;
                        }
                    }
                }
            }
        },
        {
            key: "enhanceMappingIfApplicable",
            value: function enhanceMappingIfApplicable() {
                if (this.config.enhanceMapping) {
                    this.config.enhanceMapping(this, this.encoderPageGroup, this.dependencies);
                }
            }
        },
        {
            key: "onActivated",
            value: function onActivated(context) {
                this.isActive.set(context, true);
                var numberOfPages = this.encoderPageGroup.numberOfPages;
                var assignment = numberOfPages === 1 ? "  " : numberOfPages < 10 ? "".concat(this.index + 1, ".").concat(numberOfPages) : (this.index + 1).toString().padStart(2, " ");
                this.dependencies.segmentDisplayManager.setAssignment(context, assignment);
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = this.dependencies.channelElements.entries()[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var _step_value = _slicedToArray(_step.value, 2), encoderIndex = _step_value[0], encoder = _step_value[1].encoder;
                        var assignment2 = this.assignments[encoderIndex];
                        var _assignment2_displayMode;
                        encoder.displayMode.set(context, (_assignment2_displayMode = assignment2 === null || assignment2 === void 0 ? void 0 : assignment2.displayMode) !== null && _assignment2_displayMode !== void 0 ? _assignment2_displayMode : 0 /* SingleDot */ );
                        var channelTextManager = this.dependencies.channelTextManagers[encoderIndex];
                        channelTextManager.setParameterNameBuilder(assignment2 === null || assignment2 === void 0 ? void 0 : assignment2.encoderParameterNameBuilder);
                        channelTextManager.setPushParameterValuePrefix(assignment2 === null || assignment2 === void 0 ? void 0 : assignment2.pushToggleParameterPrefix);
                        channelTextManager.isParameterChannelRelated = this.config.areAssignmentsChannelRelated;
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator.return != null) {
                            _iterator.return();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
                this.dependencies.globalState.isValueDisplayModeActive.set(context, false);
            }
        },
        {
            key: "onDeactivated",
            value: function onDeactivated(context) {
                this.isActive.set(context, false);
            }
        },
        {
            key: "onSubPageActivated",
            value: function onSubPageActivated(flip, shift, context) {
                this.lastSubPageActivationTime = performance.now();
                this.encoderPageGroup.onEncoderPageSubPageActivated(context, this);
                if (this.dependencies.globalState.isFlipModeActive.get(context) !== flip) {
                    this.dependencies.globalState.isFlipModeActive.set(context, flip);
                }
                if (shift) {
                    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                    try {
                        for(var _iterator = this.dependencies.channelElements[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                            var encoder = _step.value.encoder;
                            encoder.mPushValue.setProcessValue(context, 0);
                        }
                    } catch (err) {
                        _didIteratorError = true;
                        _iteratorError = err;
                    } finally{
                        try {
                            if (!_iteratorNormalCompletion && _iterator.return != null) {
                                _iterator.return();
                            }
                        } finally{
                            if (_didIteratorError) {
                                throw _iteratorError;
                            }
                        }
                    }
                } else {
                    var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
                    try {
                        for(var _iterator1 = this.dependencies.channelElements.entries()[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
                            var _step_value = _slicedToArray(_step1.value, 2), channelIndex = _step_value[0], encoder1 = _step_value[1].encoder;
                            if (channelIndex < this.assignments.length && !this.assignments[channelIndex].pushToggleParameter) {
                                encoder1.mPushValue.setProcessValue(context, 0);
                            }
                        }
                    } catch (err) {
                        _didIteratorError1 = true;
                        _iteratorError1 = err;
                    } finally{
                        try {
                            if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                                _iterator1.return();
                            }
                        } finally{
                            if (_didIteratorError1) {
                                throw _iteratorError1;
                            }
                        }
                    }
                }
            }
        }
    ]);
    return EncoderPage;
}();
// src/mapping/encoders/EncoderPageGroup.ts
var _EncoderPageGroup = /*#__PURE__*/ function() {
    function _EncoderPageGroup(dependencies, config2) {
        _classCallCheck(this, _EncoderPageGroup);
        this.dependencies = dependencies;
        this.activeEncoderPage = new ContextVariable(void 0);
        this.activatorButtons = dependencies.mainDevices.map(config2.activatorButtonSelector);
        var encoderPages = this.createEncoderPages(this.splitEncoderPageConfigs(config2.pages));
        this.numberOfPages = encoderPages.length;
        this.bindEncoderPagesToActivatorButtons(encoderPages);
        this.bindEncoderPagesToChannelButtons(encoderPages);
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = encoderPages[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var page2 = _step.value;
                page2.enhanceMappingIfApplicable();
            }
        } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
        } finally{
            try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                }
            } finally{
                if (_didIteratorError) {
                    throw _iteratorError;
                }
            }
        }
    }
    _createClass(_EncoderPageGroup, [
        {
            /**
   * Takes an array of `EncoderPageConfig`s, splits all pages with more encoder assignments than
   * physical encoders into multiple pages and returns the resulting page config array.
   */ key: "splitEncoderPageConfigs",
            value: function splitEncoderPageConfigs(pages) {
                var encoderPageSize = this.dependencies.channelElements.length;
                return pages.flatMap(function(page2) {
                    var assignments = page2.assignments;
                    if (Array.isArray(assignments) && assignments.length > encoderPageSize) {
                        var chunks = [];
                        for(var i = 0; i < assignments.length / encoderPageSize; i++){
                            chunks.push(assignments.slice(i * encoderPageSize, (i + 1) * encoderPageSize));
                        }
                        return chunks.map(function(chunk) {
                            return _objectSpreadProps(_objectSpread({}, page2), {
                                assignments: chunk
                            });
                        });
                    }
                    return page2;
                });
            }
        },
        {
            /**
   * Given a list of `EncoderPageConfig`s, this method creates `EncoderPage`s for them and returns
   * them in an array.
   */ key: "createEncoderPages",
            value: function createEncoderPages(pageConfigs) {
                var _this = this;
                return pageConfigs.map(function(pageConfig, pageIndex) {
                    return new EncoderPage(pageConfig, pageIndex, _this, _this.dependencies);
                });
            }
        },
        {
            /**
   * Maps the activator buttons to cycle through encoder pages in a round-robin fashion
   */ key: "bindEncoderPagesToActivatorButtons",
            value: function bindEncoderPagesToActivatorButtons(encoderPages) {
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = this.activatorButtons[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var activatorButton = _step.value;
                        var activatorButtonValue = activatorButton.mSurfaceValue;
                        this.dependencies.page.makeActionBinding(activatorButtonValue, encoderPages[0].subPages.default.mAction.mActivate);
                        var previousSubPages = encoderPages[0].subPages;
                        var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
                        try {
                            for(var _iterator1 = encoderPages[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
                                var _step_value = _step1.value, currentSubPages = _step_value.subPages;
                                this.dependencies.page.makeActionBinding(activatorButtonValue, currentSubPages.default.mAction.mActivate).setSubPage(previousSubPages.default);
                                this.dependencies.page.makeActionBinding(activatorButtonValue, currentSubPages.default.mAction.mActivate).setSubPage(previousSubPages.flip);
                                previousSubPages = currentSubPages;
                            }
                        } catch (err) {
                            _didIteratorError1 = true;
                            _iteratorError1 = err;
                        } finally{
                            try {
                                if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                                    _iterator1.return();
                                }
                            } finally{
                                if (_didIteratorError1) {
                                    throw _iteratorError1;
                                }
                            }
                        }
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator.return != null) {
                            _iterator.return();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
            }
        },
        {
            /**
   * Maps the main devices' channel navigation buttons to navigate through encoder pages (if the
   * group has multiple pages) when Shift is held.
   */ key: "bindEncoderPagesToChannelButtons",
            value: function bindEncoderPagesToChannelButtons(encoderPages) {
                var _this = this;
                if (encoderPages.length > 1) {
                    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                    try {
                        var _this1 = this, _loop = function() {
                            var _step_value = _slicedToArray(_step.value, 2), index = _step_value[0], encoderPage = _step_value[1];
                            var _encoderPages_at;
                            var nextEncoderPage = (_encoderPages_at = encoderPages.at(index + 1)) !== null && _encoderPages_at !== void 0 ? _encoderPages_at : encoderPages[0];
                            var previousEncoderPage = encoderPages.at(index - 1);
                            var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                            try {
                                var _this2 = _this1, _loop = function() {
                                    var device = _step1.value;
                                    var buttons = device.controlSectionElements.buttons.navigation.channel;
                                    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                                    try {
                                        for(var _iterator = (config.mapChannelButtonsToParameterPageNavigation ? [
                                            encoderPage.subPages.default,
                                            encoderPage.subPages.flip
                                        ] : [
                                            encoderPage.subPages.defaultShift,
                                            encoderPage.subPages.flipShift
                                        ])[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                                            var subpage = _step.value;
                                            _this2.dependencies.page.makeActionBinding(buttons.left.mSurfaceValue, (config.mapChannelButtonsToParameterPageNavigation ? previousEncoderPage.subPages.default : previousEncoderPage.subPages.defaultShift).mAction.mActivate).setSubPage(subpage);
                                            _this2.dependencies.page.makeActionBinding(buttons.right.mSurfaceValue, (config.mapChannelButtonsToParameterPageNavigation ? nextEncoderPage.subPages.default : nextEncoderPage.subPages.defaultShift).mAction.mActivate).setSubPage(subpage);
                                        }
                                    } catch (err) {
                                        _didIteratorError = true;
                                        _iteratorError = err;
                                    } finally{
                                        try {
                                            if (!_iteratorNormalCompletion && _iterator.return != null) {
                                                _iterator.return();
                                            }
                                        } finally{
                                            if (_didIteratorError) {
                                                throw _iteratorError;
                                            }
                                        }
                                    }
                                    _this2.dependencies.globalState.isShiftModeActive.addOnChangeCallback(function(context, isShiftModeActive) {
                                        if (_EncoderPageGroup.activeInstance.get(context) === _this) {
                                            buttons.left.setLedValue(context, +isShiftModeActive);
                                            buttons.right.setLedValue(context, +isShiftModeActive);
                                        }
                                    });
                                };
                                for(var _iterator = _this1.dependencies.mainDevices[Symbol.iterator](), _step1; !(_iteratorNormalCompletion = (_step1 = _iterator.next()).done); _iteratorNormalCompletion = true)_loop();
                            } catch (err) {
                                _didIteratorError = true;
                                _iteratorError = err;
                            } finally{
                                try {
                                    if (!_iteratorNormalCompletion && _iterator.return != null) {
                                        _iterator.return();
                                    }
                                } finally{
                                    if (_didIteratorError) {
                                        throw _iteratorError;
                                    }
                                }
                            }
                        };
                        for(var _iterator = encoderPages.entries()[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true)_loop();
                    } catch (err) {
                        _didIteratorError = true;
                        _iteratorError = err;
                    } finally{
                        try {
                            if (!_iteratorNormalCompletion && _iterator.return != null) {
                                _iterator.return();
                            }
                        } finally{
                            if (_didIteratorError) {
                                throw _iteratorError;
                            }
                        }
                    }
                }
            }
        },
        {
            key: "setActivatorButtonLeds",
            value: function setActivatorButtonLeds(context, value) {
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = this.activatorButtons[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var button = _step.value;
                        button.setLedValue(context, value);
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator.return != null) {
                            _iterator.return();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
            }
        },
        {
            /**
   * This is invoked by an {@link EncoderPage} when one of its subpages gets activated. It keeps
   * track of the currently active `EncoderPage` and `EncoderPageGroup` and runs their
   * (de)activation callbacks.
   */ key: "onEncoderPageSubPageActivated",
            value: function onEncoderPageSubPageActivated(context, encoderPage) {
                var lastActiveEncoderPageGroup = _EncoderPageGroup.activeInstance.get(context);
                if (lastActiveEncoderPageGroup !== this) {
                    lastActiveEncoderPageGroup === null || lastActiveEncoderPageGroup === void 0 ? void 0 : lastActiveEncoderPageGroup.onDeactivated(context);
                    _EncoderPageGroup.activeInstance.set(context, this);
                    this.onActivated(context);
                }
                var lastActiveEncoderPage = this.activeEncoderPage.get(context);
                if (lastActiveEncoderPage !== encoderPage) {
                    lastActiveEncoderPage === null || lastActiveEncoderPage === void 0 ? void 0 : lastActiveEncoderPage.onDeactivated(context);
                    this.activeEncoderPage.set(context, encoderPage);
                    encoderPage.onActivated(context);
                }
            }
        },
        {
            key: "onActivated",
            value: function onActivated(context) {
                this.setActivatorButtonLeds(context, 1);
            }
        },
        {
            /**
   * This is invoked when another `EncoderPageGroup` is activated.
   */ key: "onDeactivated",
            value: function onDeactivated(context) {
                var _this_activeEncoderPage_get;
                (_this_activeEncoderPage_get = this.activeEncoderPage.get(context)) === null || _this_activeEncoderPage_get === void 0 ? void 0 : _this_activeEncoderPage_get.onDeactivated(context);
                this.activeEncoderPage.set(context, void 0);
                this.setActivatorButtonLeds(context, 0);
            }
        }
    ]);
    return _EncoderPageGroup;
}();
_EncoderPageGroup.activeInstance = new ContextVariable(void 0);
var EncoderPageGroup = _EncoderPageGroup;
// src/mapping/encoders/EncoderMapper.ts
var EncoderMapper = /*#__PURE__*/ function() {
    function EncoderMapper(page2, devices2, mixerBankChannels, segmentDisplayManager2, globalState2) {
        _classCallCheck(this, EncoderMapper);
        var mainDevices = devices2.filter(function(device) {
            return _instanceof(device, MainDevice);
        });
        this.dependencies = {
            page: page2,
            encoderSubPageArea: page2.makeSubPageArea("Encoders"),
            mainDevices: mainDevices,
            deviceButtons: mainDevices.map(function(device) {
                return device.controlSectionElements.buttons;
            }),
            channelElements: devices2.flatMap(function(device) {
                return device.channelElements;
            }),
            mixerBankChannels: mixerBankChannels,
            channelTextManagers: devices2.flatMap(function(device) {
                return device.lcdManager.channelTextManagers;
            }),
            segmentDisplayManager: segmentDisplayManager2,
            globalState: globalState2
        };
    }
    _createClass(EncoderMapper, [
        {
            key: "applyEncoderMappingConfigs",
            value: function applyEncoderMappingConfigs(configs) {
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = configs[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var config2 = _step.value;
                        new EncoderPageGroup(this.dependencies, config2);
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator.return != null) {
                            _iterator.return();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
            }
        }
    ]);
    return EncoderMapper;
}();
// src/mapping/encoders/page-configs.ts
var import_midiremote_api_v1 = require("midiremote_api_v1");
var sendSlotsCount = import_midiremote_api_v1.mDefaults.getNumberOfSendSlots();
var invertEncoderValueIfOneOrZero = function(context, encoder) {
    var encoderValue = encoder.mEncoderValue.getProcessValue(context);
    if (encoderValue === 0 || encoderValue === 1) {
        encoder.mEncoderValue.setProcessValue(context, 1 - encoderValue);
    }
};
var pan = {
    name: "Pan",
    assignments: function(mixerBankChannel) {
        return {
            displayMode: 1 /* BoostOrCut */ ,
            encoderParameter: mixerBankChannel.mValue.mPan,
            encoderParameterDefault: 0.5,
            pushToggleParameter: mixerBankChannel.mValue.mMonitorEnable,
            pushToggleParameterPrefix: "Mon ",
            onPush: config.resetPanOnEncoderPush ? function(context, encoder) {
                encoder.mEncoderValue.setProcessValue(context, 0.5);
            } : void 0
        };
    },
    areAssignmentsChannelRelated: true
};
var monitor = {
    name: "Monitor",
    assignments: function(mixerBankChannel) {
        return {
            displayMode: 2 /* Wrap */ ,
            encoderParameter: mixerBankChannel.mValue.mMonitorEnable,
            encoderParameterDefault: 0,
            pushToggleParameter: mixerBankChannel.mValue.mMonitorEnable
        };
    },
    areAssignmentsChannelRelated: true
};
var inputGain = {
    name: "Input Gain",
    assignments: function(mixerBankChannel) {
        return {
            displayMode: 1 /* BoostOrCut */ ,
            encoderParameter: mixerBankChannel.mPreFilter.mGain,
            encoderParameterDefault: 0.5
        };
    },
    areAssignmentsChannelRelated: true
};
var inputPhase = {
    name: "Input Phase",
    assignments: function(mixerBankChannel) {
        return {
            displayMode: 2 /* Wrap */ ,
            encoderParameter: mixerBankChannel.mPreFilter.mPhaseSwitch,
            encoderParameterDefault: 0,
            pushToggleParameter: mixerBankChannel.mPreFilter.mPhaseSwitch
        };
    },
    areAssignmentsChannelRelated: true
};
var lowCut = {
    name: "Low Cut",
    assignments: function(mixerBankChannel) {
        return {
            displayMode: 2 /* Wrap */ ,
            encoderParameter: mixerBankChannel.mPreFilter.mLowCutFreq,
            encoderParameterDefault: 0,
            pushToggleParameter: mixerBankChannel.mPreFilter.mLowCutOn,
            pushToggleParameterPrefix: "LC "
        };
    },
    areAssignmentsChannelRelated: true
};
var highCut = {
    name: "High Cut",
    assignments: function(mixerBankChannel) {
        return {
            displayMode: 2 /* Wrap */ ,
            encoderParameter: mixerBankChannel.mPreFilter.mHighCutFreq,
            encoderParameterDefault: 1,
            pushToggleParameter: mixerBankChannel.mPreFilter.mHighCutOn,
            pushToggleParameterPrefix: "HC "
        };
    },
    areAssignmentsChannelRelated: true
};
var trackQuickControls = function(hostAccess) {
    return {
        name: "Track Quick Controls",
        assignments: function(mixerBankChannel, channelIndex) {
            return {
                encoderParameter: hostAccess.mTrackSelection.mMixerChannel.mQuickControls.getByIndex(channelIndex),
                displayMode: 0 /* SingleDot */ ,
                onPush: invertEncoderValueIfOneOrZero
            };
        },
        areAssignmentsChannelRelated: false
    };
};
var eq = function(hostAccess) {
    var mChannelEQ = hostAccess.mTrackSelection.mMixerChannel.mChannelEQ;
    return {
        name: "EQ",
        assignments: [
            mChannelEQ.mBand1,
            mChannelEQ.mBand2,
            mChannelEQ.mBand3,
            mChannelEQ.mBand4
        ].flatMap(function(band, bandIndex) {
            return [
                {
                    displayMode: 0 /* SingleDot */ ,
                    encoderParameter: band.mFreq,
                    encoderParameterDefault: [
                        0.2810622751712799,
                        0.47443774342536926,
                        0.5877489447593689,
                        0.889056384563446
                    ][bandIndex],
                    pushToggleParameter: band.mOn,
                    pushToggleParameterPrefix: "Bnd "
                },
                {
                    displayMode: 1 /* BoostOrCut */ ,
                    encoderParameter: band.mGain,
                    onPush: function(context, encoder) {
                        encoder.mEncoderValue.setProcessValue(context, 1 - encoder.mEncoderValue.getProcessValue(context));
                    },
                    encoderParameterDefault: 0.5
                },
                {
                    displayMode: 0 /* SingleDot */ ,
                    encoderParameter: band.mQ,
                    encoderParameterDefault: 0.0833333358168602,
                    pushToggleParameter: band.mOn,
                    pushToggleParameterPrefix: "Bnd "
                },
                {
                    displayMode: 0 /* SingleDot */ ,
                    encoderParameter: band.mFilterType,
                    encoderParameterDefault: [
                        0.7142857313156128,
                        1,
                        1,
                        0.7142857313156128
                    ][bandIndex],
                    pushToggleParameter: band.mOn,
                    pushToggleParameterPrefix: "Bnd "
                }
            ];
        }),
        areAssignmentsChannelRelated: false
    };
};
var sends = function(hostAccess) {
    var mSends = hostAccess.mTrackSelection.mMixerChannel.mSends;
    return {
        name: "Sends",
        assignments: _toConsumableArray(createElements(sendSlotsCount, function(slotIndex) {
            var sendSlot = mSends.getByIndex(slotIndex);
            return {
                encoderParameter: sendSlot.mLevel,
                encoderParameterNameBuilder: function(title1, title2) {
                    return /^\d$/.test(title1) ? "Send ".concat(title1) : title1;
                },
                displayMode: 2 /* Wrap */ ,
                encoderParameterDefault: 0.7890865802764893,
                pushToggleParameter: sendSlot.mOn
            };
        })).concat(_toConsumableArray(createElements(sendSlotsCount, function(slotIndex) {
            var sendSlot = mSends.getByIndex(slotIndex);
            return {
                encoderParameter: sendSlot.mPrePost,
                encoderParameterNameBuilder: function() {
                    return "PreFadr";
                },
                displayMode: 2 /* Wrap */ ,
                encoderParameterDefault: 0,
                pushToggleParameter: sendSlot.mPrePost
            };
        }))),
        areAssignmentsChannelRelated: false
    };
};
var vstQuickControls = function(hostAccess) {
    return {
        name: "VST Quick Controls",
        assignments: function() {
            return {
                encoderParameter: hostAccess.mTrackSelection.mMixerChannel.mInstrumentPluginSlot.mParameterBankZone.makeParameterValue(),
                displayMode: 0 /* SingleDot */ ,
                onPush: invertEncoderValueIfOneOrZero
            };
        },
        areAssignmentsChannelRelated: false
    };
};
var stripEffectAssignments;
var getStripEffectAssignments = function(hostAccess) {
    var stripEffects2 = hostAccess.mTrackSelection.mMixerChannel.mInsertAndStripEffects.mStripEffects;
    var createAssignments = function(stripEffectType) {
        var stripEffect = stripEffects2[stripEffectType];
        var assignments = createElements(8, function() {
            var parameterValue = stripEffects2[stripEffectType].mParameterBankZone.makeParameterValue();
            return {
                encoderParameter: parameterValue,
                displayMode: 0 /* SingleDot */ ,
                onPush: invertEncoderValueIfOneOrZero
            };
        });
        var lastAssignment = assignments[7];
        lastAssignment.onPush = void 0;
        lastAssignment.pushToggleParameter = stripEffect.mBypass;
        return assignments;
    };
    if (!stripEffectAssignments) {
        stripEffectAssignments = {
            gate: createAssignments("mGate" /* Gate */ ),
            compressor: createAssignments("mCompressor" /* Compressor */ ),
            tools: createAssignments("mTools" /* Tools */ ),
            saturator: createAssignments("mSaturator" /* Saturator */ ),
            limiter: createAssignments("mLimiter" /* Limiter */ )
        };
    }
    return stripEffectAssignments;
};
var stripEffects = function(hostAccess) {
    var stripEffectAssignments2 = getStripEffectAssignments(hostAccess);
    return {
        name: "Channel Strip",
        assignments: _toConsumableArray(stripEffectAssignments2.gate).concat(_toConsumableArray(stripEffectAssignments2.compressor), _toConsumableArray(stripEffectAssignments2.tools), _toConsumableArray(stripEffectAssignments2.saturator), _toConsumableArray(stripEffectAssignments2.limiter)),
        areAssignmentsChannelRelated: false
    };
};
var focusedInsertEffect = function(hostAccess, enhanceMapping) {
    var insertEffectsViewer = hostAccess.mTrackSelection.mMixerChannel.mInsertAndStripEffects.makeInsertEffectViewer("Inserts").followPluginWindowInFocus();
    var parameterBankZone = insertEffectsViewer.mParameterBankZone;
    return {
        name: "Plugin",
        assignments: function() {
            var parameterValue = parameterBankZone.makeParameterValue();
            return {
                encoderParameter: parameterValue,
                displayMode: 0 /* SingleDot */ ,
                onPush: invertEncoderValueIfOneOrZero
            };
        },
        areAssignmentsChannelRelated: false,
        enhanceMapping: function enhanceMapping1(encoderPage, pageGroup, mappingDependencies) {
            var page2 = mappingDependencies.page, mainDevices = mappingDependencies.mainDevices, globalState2 = mappingDependencies.globalState;
            var subPages = encoderPage.subPages;
            var actions = parameterBankZone.mAction;
            var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
            try {
                for(var _iterator = pageGroup.activatorButtons[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                    var button = _step.value;
                    for(var _i = 0, _iter = [
                        subPages.default,
                        subPages.flip
                    ]; _i < _iter.length; _i++){
                        var subPage = _iter[_i];
                        page2.makeActionBinding(button.mSurfaceValue, actions.mNextBank).setSubPage(subPage);
                    }
                }
            } catch (err) {
                _didIteratorError = true;
                _iteratorError = err;
            } finally{
                try {
                    if (!_iteratorNormalCompletion && _iterator.return != null) {
                        _iterator.return();
                    }
                } finally{
                    if (_didIteratorError) {
                        throw _iteratorError;
                    }
                }
            }
            var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
            try {
                var _loop = function() {
                    var device = _step1.value;
                    var channelButtons = device.controlSectionElements.buttons.navigation.channel;
                    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                    try {
                        for(var _iterator = (config.mapChannelButtonsToParameterPageNavigation ? [
                            subPages.default,
                            subPages.flip
                        ] : [
                            subPages.defaultShift,
                            subPages.flipShift
                        ])[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                            var subPage = _step.value;
                            page2.makeActionBinding(channelButtons.left.mSurfaceValue, actions.mPrevBank).setSubPage(subPage);
                            page2.makeActionBinding(channelButtons.right.mSurfaceValue, actions.mNextBank).setSubPage(subPage);
                        }
                    } catch (err) {
                        _didIteratorError = true;
                        _iteratorError = err;
                    } finally{
                        try {
                            if (!_iteratorNormalCompletion && _iterator.return != null) {
                                _iterator.return();
                            }
                        } finally{
                            if (_didIteratorError) {
                                throw _iteratorError;
                            }
                        }
                    }
                    globalState2.isShiftModeActive.addOnChangeCallback(function(context, isShiftModeActive) {
                        if (encoderPage.isActive.get(context)) {
                            channelButtons.left.setLedValue(context, +isShiftModeActive);
                            channelButtons.right.setLedValue(context, +isShiftModeActive);
                        }
                    });
                };
                for(var _iterator1 = mainDevices[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true)_loop();
            } catch (err) {
                _didIteratorError1 = true;
                _iteratorError1 = err;
            } finally{
                try {
                    if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                        _iterator1.return();
                    }
                } finally{
                    if (_didIteratorError1) {
                        throw _iteratorError1;
                    }
                }
            }
            if (enhanceMapping) {
                enhanceMapping(insertEffectsViewer, encoderPage, mappingDependencies);
            }
        }
    };
};
var cue = function(slotId) {
    return {
        name: "Cue",
        assignments: function(channel) {
            var cueSlot = channel.mCueSends.getByIndex(slotId);
            return {
                encoderParameter: cueSlot.mLevel,
                encoderParameterNameBuilder: function(title1) {
                    return title1;
                },
                displayMode: 2 /* Wrap */ ,
                encoderParameterDefault: 0.7890865802764893,
                pushToggleParameter: cueSlot.mOn
            };
        },
        areAssignmentsChannelRelated: true
    };
};
var allAvailableCuePages = createElements(import_midiremote_api_v1.mDefaults.getMaxControlRoomCueChannels(), cue);
// src/mapping/encoders/index.ts
function bindEncoders(page2, devices2, mixerBankChannels, segmentDisplayManager2, globalState2) {
    var encoderMapper = new EncoderMapper(page2, devices2, mixerBankChannels, segmentDisplayManager2, globalState2);
    var selectAssignButtons = function(device) {
        return device.controlSectionElements.buttons.encoderAssign;
    };
    var hostAccess = page2.mHostAccess;
    var encoderMappingConfigs = [
        // Pan (Defining Pan first so it is activated by default)
        {
            activatorButtonSelector: function(device) {
                return selectAssignButtons(device).pan;
            },
            pages: [
                pan
            ]
        },
        // Track
        {
            activatorButtonSelector: function(device) {
                return selectAssignButtons(device).track;
            },
            pages: [
                monitor,
                inputGain,
                inputPhase,
                lowCut,
                highCut,
                trackQuickControls(hostAccess)
            ]
        },
        // EQ
        {
            activatorButtonSelector: function(device) {
                return selectAssignButtons(device).eq;
            },
            pages: [
                eq(hostAccess)
            ]
        },
        // Send
        {
            activatorButtonSelector: function(device) {
                return selectAssignButtons(device).send;
            },
            pages: [
                sends(hostAccess)
            ].concat(_toConsumableArray(allAvailableCuePages))
        },
        // Plug-In
        {
            activatorButtonSelector: function(device) {
                return selectAssignButtons(device).plugin;
            },
            pages: [
                focusedInsertEffect(hostAccess)
            ]
        },
        // Instrument
        {
            activatorButtonSelector: function(device) {
                return selectAssignButtons(device).instrument;
            },
            pages: [
                vstQuickControls(hostAccess),
                stripEffects(hostAccess)
            ]
        }
    ];
    if (deviceConfig2.configureEncoderMappings) {
        encoderMappingConfigs = deviceConfig2.configureEncoderMappings(encoderMappingConfigs, page2);
    }
    encoderMapper.applyEncoderMappingConfigs(encoderMappingConfigs);
}
// src/mapping/index.ts
function makeHostMapping(page2, devices2, segmentDisplayManager2, globalState2, lifecycleCallbacks2) {
    var mixerBankZone = page2.mHostAccess.mMixConsole.makeMixerBankZone();
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = Object.entries({
            audio: "Audio",
            instrument: "Instrument",
            sampler: "Sampler",
            midi: "MIDI",
            fx: "FX",
            group: "Group",
            vca: "VCA",
            input: "Input",
            output: "Output"
        })[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var _step_value = _slicedToArray(_step.value, 2), configName = _step_value[0], methodNamePart = _step_value[1];
            if (!config.channelVisibility[configName]) {
                mixerBankZone["exclude".concat(methodNamePart, "Channels")]();
            }
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    mixerBankZone.setFollowVisibility(true);
    var mixerBankChannels = devices2.flatMap(function(device) {
        return device.channelElements;
    }).map(function(channelElements) {
        var channel = mixerBankZone.makeMixerBankChannel();
        page2.makeValueBinding(channelElements.scribbleStrip.trackTitle, channel.mValue.mVolume);
        page2.makeValueBinding(channelElements.vuMeter, channel.mValue.mVUMeter);
        for(var i = 0; i < 2; i++){
            var buttons = channelElements.buttons;
            page2.makeValueBinding(buttons.record.mSurfaceValue, channel.mValue.mRecordEnable).setTypeToggle();
            page2.makeValueBinding(buttons.solo.mSurfaceValue, channel.mValue.mSolo).setTypeToggle();
            page2.makeValueBinding(buttons.mute.mSurfaceValue, channel.mValue.mMute).setTypeToggle();
            page2.makeValueBinding(buttons.select.mSurfaceValue, channel.mValue.mSelected).setTypeToggle();
            page2.makeValueBinding(channelElements.fader.mSurfaceValue, channel.mValue.mVolume);
            if (channelElements.scribbleStrip.meterPeakLevel) {
                page2.makeValueBinding(channelElements.scribbleStrip.meterPeakLevel, channel.mValue.mVUMeterPeak);
            }
        }
        return channel;
    });
    var mainChannel = page2.mHostAccess.mMixConsole.makeMixerBankZone().includeOutputChannels().makeMixerBankChannel();
    var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
    try {
        for(var _iterator1 = devices2[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
            var device = _step1.value;
            if (_instanceof(device, MainDevice)) {
                var controlSectionElements = device.controlSectionElements;
                page2.makeValueBinding(controlSectionElements.mainFader.mSurfaceValue, config.mapMainFaderToControlRoom ? page2.mHostAccess.mControlRoom.mMainChannel.mLevelValue : mainChannel.mValue.mVolume);
                var mainVuMeters = device.controlSectionElements.mainVuMeters;
                if (mainVuMeters) {
                    page2.makeValueBinding(mainVuMeters.left, mainChannel.mValue.mVUMeter);
                    page2.makeValueBinding(mainVuMeters.right, mainChannel.mValue.mVUMeter);
                }
                bindControlSection(page2, device, mixerBankZone, globalState2);
            }
        }
    } catch (err) {
        _didIteratorError1 = true;
        _iteratorError1 = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                _iterator1.return();
            }
        } finally{
            if (_didIteratorError1) {
                throw _iteratorError1;
            }
        }
    }
    bindEncoders(page2, devices2, mixerBankChannels, segmentDisplayManager2, globalState2);
    var _iteratorNormalCompletion2 = true, _didIteratorError2 = false, _iteratorError2 = undefined;
    try {
        for(var _iterator2 = devices2[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true){
            var device1 = _step2.value;
            if (_instanceof(device1, MainDevice)) {
                bindMouseValueControl(page2, device1);
            }
        }
    } catch (err) {
        _didIteratorError2 = true;
        _iteratorError2 = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
                _iterator2.return();
            }
        } finally{
            if (_didIteratorError2) {
                throw _iteratorError2;
            }
        }
    }
    lifecycleCallbacks2.addActivationCallback(function(context) {
        globalState2.areMotorsActive.set(context, true);
    });
    var isDriverActivated = new ContextVariable(false);
    var initialTransportLocatorPosition = new ContextVariable({
        time: "",
        timeFormat: ""
    });
    lifecycleCallbacks2.addActivationCallback(function(context) {
        isDriverActivated.set(context, true);
        var _initialTransportLocatorPosition_get = initialTransportLocatorPosition.get(context), time = _initialTransportLocatorPosition_get.time, timeFormat = _initialTransportLocatorPosition_get.timeFormat;
        segmentDisplayManager2.updateTime(context, time, timeFormat);
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = devices2[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var device = _step.value;
                if (_instanceof(device, MainDevice)) {
                    var output = device.ports.output;
                    output.sendNoteOn(context, 113, +/^(?:[\d]+\:){3}[\d]+$/.test(time));
                    output.sendNoteOn(context, 114, +/^(?:[ \d]+\.){2} \d\.[\d ]+$/.test(time));
                }
            }
        } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
        } finally{
            try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                }
            } finally{
                if (_didIteratorError) {
                    throw _iteratorError;
                }
            }
        }
    });
    page2.mHostAccess.mTransport.mTimeDisplay.mPrimary.mTransportLocator.mOnChange = function(context, mapping, time, timeFormat) {
        if (!isDriverActivated.get(context)) {
            initialTransportLocatorPosition.set(context, {
                time: time,
                timeFormat: timeFormat
            });
        } else {
            segmentDisplayManager2.updateTime(context, time, timeFormat);
        }
    };
    page2.mHostAccess.mTrackSelection.mMixerChannel.mOnTitleChange = function(context, _mapping, trackName) {
        if (trackName !== globalState2.selectedTrackName.get(context)) {
            globalState2.selectedTrackName.set(context, trackName);
        }
    };
}
// src/midi/managers/SegmentDisplayManager.ts
var SegmentDisplayManager = /*#__PURE__*/ function() {
    function SegmentDisplayManager(devices2) {
        _classCallCheck(this, SegmentDisplayManager);
        this.segmentValues = createElements(12, function() {
            return new ContextVariable(0);
        });
        this.lastTimeFormat = new ContextVariable("");
        this.devices = devices2.filter(function(device) {
            return _instanceof(device, MainDevice);
        });
    }
    _createClass(SegmentDisplayManager, [
        {
            key: "updateSegment",
            value: function updateSegment(context, segmentId, digit) {
                var hasDot = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
                var value = 48 + (digit !== null && digit !== void 0 ? digit : -16);
                if (hasDot) {
                    value += 64;
                }
                if (value !== this.segmentValues[segmentId].get(context)) {
                    this.segmentValues[segmentId].set(context, value);
                    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                    try {
                        for(var _iterator = this.devices[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                            var device = _step.value;
                            device.ports.output.sendMidi(context, [
                                176,
                                64 + segmentId,
                                value
                            ]);
                        }
                    } catch (err) {
                        _didIteratorError = true;
                        _iteratorError = err;
                    } finally{
                        try {
                            if (!_iteratorNormalCompletion && _iterator.return != null) {
                                _iterator.return();
                            }
                        } finally{
                            if (_didIteratorError) {
                                throw _iteratorError;
                            }
                        }
                    }
                }
            }
        },
        {
            key: "updateSegmentsByString",
            value: function updateSegmentsByString(context, lastSegmentId, string) {
                var currentSegmentId = lastSegmentId;
                var hasCurrentSegmentDot = false;
                var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                try {
                    for(var _iterator = Array.from(string).reverse()[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                        var char = _step.value;
                        if (char === "." || char === ":") {
                            hasCurrentSegmentDot = true;
                        } else {
                            this.updateSegment(context, currentSegmentId, char === " " ? null : parseInt(char, 10), hasCurrentSegmentDot);
                            currentSegmentId++;
                            hasCurrentSegmentDot = false;
                        }
                    }
                } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                } finally{
                    try {
                        if (!_iteratorNormalCompletion && _iterator.return != null) {
                            _iterator.return();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                }
            }
        },
        {
            /**
   * Update the 7-segment displays to show the provided `time` string – a string consisting of
   * numbers, spaces, dots, and colons.
   */ key: "updateTime",
            value: function updateTime(context, time, timeFormat) {
                if (timeFormat !== this.lastTimeFormat.get(context)) {
                    this.lastTimeFormat.set(context, timeFormat);
                    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                    try {
                        for(var _iterator = this.devices[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                            var device = _step.value;
                            var _device_controlSectionElements_displayLeds = device.controlSectionElements.displayLeds, smpteLed = _device_controlSectionElements_displayLeds.smpte, beatsLed = _device_controlSectionElements_displayLeds.beats;
                            smpteLed.mSurfaceValue.setProcessValue(context, +/^(?:[\d]+\:){3}[\d]+$/.test(time));
                            beatsLed.mSurfaceValue.setProcessValue(context, +/^(?:[ \d]+\.){2} \d\.[\d ]+$/.test(time));
                        }
                    } catch (err) {
                        _didIteratorError = true;
                        _iteratorError = err;
                    } finally{
                        try {
                            if (!_iteratorNormalCompletion && _iterator.return != null) {
                                _iterator.return();
                            }
                        } finally{
                            if (_didIteratorError) {
                                throw _iteratorError;
                            }
                        }
                    }
                }
                var match = /^([\d ]+[\.\:])([\d ]+)([\.\:])([\d ]+)([\.\:])([\d ]+)$/.exec(time);
                if (match) {
                    time = match[1] + match[2].padStart(2, " ") + match[3] + match[4].padStart(2, " ") + match[5] + match[6].padStart(3, " ");
                }
                this.updateSegmentsByString(context, 0, time.padStart(10 + time.replaceAll(/[^\.\:]/g, "").length, " "));
            }
        },
        {
            key: "setAssignment",
            value: function setAssignment(context, assignment) {
                this.updateSegmentsByString(context, 10, assignment);
            }
        },
        {
            key: "clearAssignment",
            value: function clearAssignment(context) {
                for(var i = this.segmentValues.length - 2; i < this.segmentValues.length; i++){
                    this.updateSegment(context, i, null);
                }
            }
        },
        {
            key: "clearTime",
            value: function clearTime(context) {
                for(var i = 0; i < this.segmentValues.length - 2; i++){
                    this.updateSegment(context, i, null);
                }
            }
        }
    ]);
    return SegmentDisplayManager;
}();
// src/midi/util.ts
function sendChannelMeterMode(context, outputPort, channelId, enableLcdLevelMeter) {
    outputPort.sendSysex(context, [
        32,
        channelId,
        2 * +enableLcdLevelMeter + 1
    ]);
}
function sendGlobalMeterModeOrientation(context, outputPort, isVertical) {
    outputPort.sendSysex(context, [
        33,
        +isVertical
    ]);
}
function sendMeterLevel(context, outputPort, channelIndex, meterLevel) {
    var midiChannel = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0;
    outputPort.sendMidi(context, [
        208 + midiChannel,
        (channelIndex << 4) + meterLevel
    ]);
}
// src/midi/index.ts
function bindDevicesToMidi(devices2, globalState2, lifecycleCallbacks2) {
    var segmentDisplayManager2 = new SegmentDisplayManager(devices2);
    lifecycleCallbacks2.addDeactivationCallback(function(context) {
        segmentDisplayManager2.clearAssignment(context);
        segmentDisplayManager2.clearTime(context);
    });
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = devices2[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var device = _step.value;
            bindLifecycleEvents(device, lifecycleCallbacks2);
            bindChannelElements(device, globalState2);
            if (_instanceof(device, MainDevice)) {
                bindControlSectionElements(device, globalState2);
            }
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    return {
        segmentDisplayManager: segmentDisplayManager2
    };
}
function bindLifecycleEvents(device, lifecycleCallbacks2) {
    var output = device.ports.output;
    var resetLeds = function(context) {
        for(var note = 0; note < 118; note++){
            output.sendNoteOn(context, note, 0);
        }
    };
    lifecycleCallbacks2.addActivationCallback(function(context) {
        var _device_colorManager;
        resetLeds(context);
        (_device_colorManager = device.colorManager) === null || _device_colorManager === void 0 ? void 0 : _device_colorManager.sendColors(context);
    });
    lifecycleCallbacks2.addDeactivationCallback(function(context) {
        var _device_colorManager;
        (_device_colorManager = device.colorManager) === null || _device_colorManager === void 0 ? void 0 : _device_colorManager.resetColors(context);
        device.lcdManager.clearDisplays(context);
        for(var faderIndex = 0; faderIndex < 9; faderIndex++){
            output.sendMidi(context, [
                224 + faderIndex,
                0,
                0
            ]);
        }
        resetLeds(context);
        for(var encoderIndex = 0; encoderIndex < 8; encoderIndex++){
            output.sendMidi(context, [
                176,
                48 + encoderIndex,
                0
            ]);
        }
    });
}
function bindVuMeter(vuMeter, outputPort, meterId) {
    var midiChannel = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
    var sendLevel = function(context, level) {
        sendMeterLevel(context, outputPort, meterId, level, midiChannel);
    };
    var isMeterUnassigned = false;
    vuMeter.mOnProcessValueChange = function(context, newValue) {
        if (!isMeterUnassigned || newValue === 0) {
            var _deviceConfig2_maximumMeterValue;
            var meterLevel = Math.ceil((1 + Math.log10(0.1 + 0.9 * (1 + Math.log10(0.1 + 0.9 * newValue)))) * ((_deviceConfig2_maximumMeterValue = deviceConfig2.maximumMeterValue) !== null && _deviceConfig2_maximumMeterValue !== void 0 ? _deviceConfig2_maximumMeterValue : 14) - 0.25);
            sendLevel(context, meterLevel);
        }
    };
    var setIsMeterUnassigned = function(context, isUnassigned) {
        isMeterUnassigned = isUnassigned;
        if (isUnassigned) {
            sendLevel(context, 0);
        }
    };
    return {
        setIsMeterUnassigned: setIsMeterUnassigned
    };
}
function bindChannelElements(device, globalState2) {
    var ports = device.ports;
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        var _loop = function() {
            var _step_value = _slicedToArray(_step.value, 2), channelIndex = _step_value[0], channel = _step_value[1];
            channel.encoder.bindToMidi(ports, channelIndex);
            if (deviceConfig2.colorManager) {
                var encoderColor = new ContextVariable({
                    isAssigned: false,
                    r: 0,
                    g: 0,
                    b: 0
                });
                channel.encoder.mEncoderValue.mOnColorChange = function(context, r, g, b, _a, isAssigned) {
                    encoderColor.set(context, {
                        isAssigned: isAssigned,
                        r: r,
                        g: g,
                        b: b
                    });
                    updateColor(context);
                };
                var channelColor = new ContextVariable({
                    isAssigned: false,
                    r: 0,
                    g: 0,
                    b: 0
                });
                channel.scribbleStrip.trackTitle.mOnColorChange = function(context, r, g, b, _a, isAssigned) {
                    channelColor.set(context, {
                        isAssigned: isAssigned,
                        r: r,
                        g: g,
                        b: b
                    });
                    updateColor(context);
                };
                var updateColor = function(context) {
                    var _device_colorManager;
                    var color;
                    var currentEncoderColor = encoderColor.get(context);
                    var currentChannelColor = channelColor.get(context);
                    if (config.displayColorMode === "encoders") {
                        color = currentEncoderColor.isAssigned ? currentEncoderColor : currentChannelColor;
                    } else if (config.displayColorMode === "channels") {
                        color = currentChannelColor;
                        if (!currentChannelColor.isAssigned && currentEncoderColor.isAssigned) {
                            color = {
                                r: 1,
                                g: 1,
                                b: 1
                            };
                        }
                    } else {
                        color = currentChannelColor.isAssigned || currentEncoderColor.isAssigned ? {
                            r: 1,
                            g: 1,
                            b: 1
                        } : {
                            r: 0,
                            g: 0,
                            b: 0
                        };
                    }
                    (_device_colorManager = device.colorManager) === null || _device_colorManager === void 0 ? void 0 : _device_colorManager.setChannelColorRgb(context, channelIndex, color);
                };
            }
            var channelTextManager = device.lcdManager.channelTextManagers[channelIndex];
            channel.encoder.mOnEncoderValueTitleChange.addCallback(function(context, title1, title2) {
                channelTextManager.onParameterTitleChange(context, title1, title2);
            });
            channel.encoder.mEncoderValue.mOnDisplayValueChange = function(context, value) {
                channelTextManager.onParameterDisplayValueChange(context, value);
            };
            channel.encoder.mPushValue.mOnDisplayValueChange = function(context, value) {
                channelTextManager.onPushParameterDisplayValueChange(context, value);
            };
            channel.scribbleStrip.trackTitle.mOnTitleChange = function(context, title, title2) {
                channelTextManager.onChannelNameChange(context, title);
                if (false) {
                    clearOverload(context);
                }
                setIsMeterUnassigned(context, title2 === "");
            };
            if (deviceConfig2.hasSecondaryScribbleStrips && channel.scribbleStrip.meterPeakLevel) {
                channel.scribbleStrip.meterPeakLevel.mOnDisplayValueChange = function(context, value) {
                    channelTextManager.onMeterPeakLevelChange(context, value);
                };
                channel.fader.mSurfaceValue.mOnDisplayValueChange = function(context, value) {
                    channelTextManager.onFaderParameterValueChange(context, value);
                };
                channel.fader.onTitleChangeCallbacks.addCallback(function(context, _title, parameterName) {
                    channelTextManager.onFaderParameterNameChange(context, parameterName);
                });
                channel.fader.onTouchedValueChangeCallbacks.addCallback(function(context, isFaderTouched) {
                    channelTextManager.onFaderTouchedChange(context, Boolean(isFaderTouched));
                });
            }
            var clearOverload = function(context) {
                sendMeterLevel(context, ports.output, channelIndex, 15);
            };
            var setIsMeterUnassigned = bindVuMeter(channel.vuMeter, ports.output, channelIndex).setIsMeterUnassigned;
            globalState2.areChannelMetersEnabled.addOnChangeCallback(function(context, areMetersEnabled) {
                sendChannelMeterMode(context, ports.output, channelIndex, areMetersEnabled);
            }, 0);
            globalState2.shouldMeterOverloadsBeCleared.addOnChangeCallback(function(context, shouldOverloadsBeCleared) {
                if (shouldOverloadsBeCleared) {
                    clearOverload(context);
                }
            });
            var buttons = channel.buttons;
            var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
            try {
                for(var _iterator = [
                    buttons.record,
                    buttons.solo,
                    buttons.mute,
                    buttons.select
                ].entries()[Symbol.iterator](), _step1; !(_iteratorNormalCompletion = (_step1 = _iterator.next()).done); _iteratorNormalCompletion = true){
                    var _step_value1 = _slicedToArray(_step1.value, 2), row = _step_value1[0], button = _step_value1[1];
                    button.bindToNote(ports, row * 8 + channelIndex);
                }
            } catch (err) {
                _didIteratorError = true;
                _iteratorError = err;
            } finally{
                try {
                    if (!_iteratorNormalCompletion && _iterator.return != null) {
                        _iterator.return();
                    }
                } finally{
                    if (_didIteratorError) {
                        throw _iteratorError;
                    }
                }
            }
            channel.fader.bindToMidi(ports, channelIndex, globalState2);
        };
        for(var _iterator = device.channelElements.entries()[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true)_loop();
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    globalState2.isGlobalLcdMeterModeVertical.addOnChangeCallback(function(context, isMeterModeVertical) {
        sendGlobalMeterModeOrientation(context, ports.output, isMeterModeVertical);
    });
}
function bindControlSectionElements(device, globalState2) {
    var ports = device.ports;
    var elements = device.controlSectionElements;
    var buttons = elements.buttons;
    elements.mainFader.bindToMidi(ports, 8, globalState2);
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = [
            buttons.encoderAssign.track,
            buttons.encoderAssign.send,
            buttons.encoderAssign.pan,
            buttons.encoderAssign.plugin,
            buttons.encoderAssign.eq,
            buttons.encoderAssign.instrument,
            buttons.navigation.bank.left,
            buttons.navigation.bank.right,
            buttons.navigation.channel.left,
            buttons.navigation.channel.right,
            buttons.flip,
            buttons.edit,
            buttons.display,
            buttons.timeMode
        ].concat(_toConsumableArray(buttons.function), _toConsumableArray(buttons.number), [
            buttons.modify.undo,
            buttons.modify.redo,
            buttons.modify.save,
            buttons.modify.revert,
            buttons.automation.read,
            buttons.automation.write,
            buttons.automation.sends,
            buttons.automation.project,
            buttons.automation.mixer,
            buttons.automation.motor,
            buttons.utility.instrument,
            buttons.utility.main,
            buttons.utility.soloDefeat,
            buttons.utility.shift,
            buttons.transport.left,
            buttons.transport.right,
            buttons.transport.cycle,
            buttons.transport.punch,
            buttons.transport.markers.previous,
            buttons.transport.markers.add,
            buttons.transport.markers.next,
            buttons.transport.rewind,
            buttons.transport.forward,
            buttons.transport.stop,
            buttons.transport.play,
            buttons.transport.record,
            buttons.navigation.directions.up,
            buttons.navigation.directions.down,
            buttons.navigation.directions.left,
            buttons.navigation.directions.right,
            buttons.navigation.directions.center,
            buttons.scrub
        ]).entries()[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var _step_value = _slicedToArray(_step.value, 2), index = _step_value[0], button = _step_value[1];
            button.bindToNote(ports, 40 + index);
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    var _elements_displayLeds = elements.displayLeds, smpte = _elements_displayLeds.smpte, beats = _elements_displayLeds.beats, solo = _elements_displayLeds.solo;
    [
        smpte,
        beats,
        solo
    ].forEach(function(lamp, index) {
        lamp.bindToNote(ports.output, 113 + index);
    });
    elements.jogWheel.bindToControlChange(ports.input, 60);
    elements.footSwitch1.mSurfaceValue.mMidiBinding.setInputPort(ports.input).bindToNote(0, 102);
    elements.footSwitch2.mSurfaceValue.mMidiBinding.setInputPort(ports.input).bindToNote(0, 103);
    elements.expressionPedal.mSurfaceValue.mMidiBinding.setInputPort(ports.input).bindToControlChange(0, 46).setTypeAbsolute();
    if (elements.mainVuMeters) {
        bindVuMeter(elements.mainVuMeters.left, ports.output, 0, 1);
        bindVuMeter(elements.mainVuMeters.right, ports.output, 1, 1);
    }
}
// src/state.ts
var createGlobalState = function() {
    return {
        areMotorsActive: new BooleanContextVariable(),
        isValueDisplayModeActive: new BooleanContextVariable(),
        areDisplayRowsFlipped: new BooleanContextVariable(config.flipDisplayRowsByDefault),
        isFlipModeActive: new BooleanContextVariable(),
        isShiftModeActive: new BooleanContextVariable(),
        areChannelMetersEnabled: new BooleanContextVariable(),
        isGlobalLcdMeterModeVertical: new BooleanContextVariable(),
        shouldMeterOverloadsBeCleared: new BooleanContextVariable(true),
        selectedTrackName: new ObservableContextVariable("")
    };
};
// src/index.ts
Reflect.get = void 0;
var driver = import_midiremote_api_v12.default.makeDeviceDriver("Behringer", "X-Touch", "github.com/bjoluc");
var surface = driver.mSurface;
var globalState = createGlobalState();
var page = driver.mMapping.makePage("Mixer");
var timerUtils = makeTimerUtils(driver, page, surface);
var devices = createDevices(driver, surface, globalState, timerUtils);
var lifecycleCallbacks = new LifecycleCallbacks(driver);
lifecycleCallbacks.addActivationCallback(function(context) {
    console.log("Activating cubase-mcu-midiremote v1.11.0");
    console.log("A newer version may be available at https://github.com/bjoluc/cubase-mcu-midiremote/releases");
});
var segmentDisplayManager = bindDevicesToMidi(devices, globalState, lifecycleCallbacks).segmentDisplayManager;
makeHostMapping(page, devices, segmentDisplayManager, globalState, lifecycleCallbacks);
if (deviceConfig2.enhanceMapping) {
    deviceConfig2.enhanceMapping({
        driver: driver,
        page: page,
        devices: devices,
        segmentDisplayManager: segmentDisplayManager,
        globalState: globalState,
        lifecycleCallbacks: lifecycleCallbacks
    });
} /*! Bundled license information:

color-diff/lib/convert.js:
  (**
   * @author Markus Ekholm
   * @copyright 2012-2023 (c) Markus Ekholm <markus at botten dot org >
   * @license Copyright (c) 2012-2023, Markus Ekholm
   * All rights reserved.
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *    * Redistributions of source code must retain the above copyright
   *      notice, this list of conditions and the following disclaimer.
   *    * Redistributions in binary form must reproduce the above copyright
   *      notice, this list of conditions and the following disclaimer in the
   *      documentation and/or other materials provided with the distribution.
   *    * Neither the name of the author nor the
   *      names of its contributors may be used to endorse or promote products
   *      derived from this software without specific prior written permission.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
   * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
   * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
   * DISCLAIMED. IN NO EVENT SHALL MARKUS EKHOLM BE LIABLE FOR ANY
   * DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
   * (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
   * LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND
   * ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
   * (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
   * SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
   *)

color-diff/lib/diff.js:
  (**
   * @author Markus Ekholm
   * @copyright 2012-2023 (c) Markus Ekholm <markus at botten dot org >
   * @license Copyright (c) 2012-2023, Markus Ekholm
   * All rights reserved.
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *    * Redistributions of source code must retain the above copyright
   *      notice, this list of conditions and the following disclaimer.
   *    * Redistributions in binary form must reproduce the above copyright
   *      notice, this list of conditions and the following disclaimer in the
   *      documentation and/or other materials provided with the distribution.
   *    * Neither the name of the author nor the
   *      names of its contributors may be used to endorse or promote products
   *      derived from this software without specific prior written permission.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
   * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
   * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
   * DISCLAIMED. IN NO EVENT SHALL MARKUS EKHOLM BE LIABLE FOR ANY
   * DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
   * (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
   * LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND
   * ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
   * (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
   * SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
   *)

color-diff/lib/palette.js:
  (**
   * @author Markus Ekholm
   * @copyright 2012-2023 (c) Markus Ekholm <markus at botten dot org >
   * @license Copyright (c) 2012-2023, Markus Ekholm
   * All rights reserved.
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *    * Redistributions of source code must retain the above copyright
   *      notice, this list of conditions and the following disclaimer.
   *    * Redistributions in binary form must reproduce the above copyright
   *      notice, this list of conditions and the following disclaimer in the
   *      documentation and/or other materials provided with the distribution.
   *    * Neither the name of the author nor the
   *      names of its contributors may be used to endorse or promote products
   *      derived from this software without specific prior written permission.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
   * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
   * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
   * DISCLAIMED. IN NO EVENT SHALL MARKUS EKHOLM BE LIABLE FOR ANY
   * DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
   * (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
   * LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND
   * ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
   * (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
   * SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
   *)
*/ 
