(()=>{function _assert_this_initialized(self) {
    if (self === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
}
function _call_super(_this, derived, args) {
    derived = _get_prototype_of(derived);
    return _possible_constructor_return(_this, _is_native_reflect_construct() ? Reflect.construct(derived, args || [], _get_prototype_of(_this).constructor) : derived.apply(_this, args));
}
function _class_call_check(instance, Constructor) {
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
function _create_class(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
}
function _define_property(obj, key, value) {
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
function _get_prototype_of(o) {
    _get_prototype_of = Object.setPrototypeOf ? Object.getPrototypeOf : function getPrototypeOf(o) {
        return o.__proto__ || Object.getPrototypeOf(o);
    };
    return _get_prototype_of(o);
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
    if (superClass) _set_prototype_of(subClass, superClass);
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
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
function _object_spread_props(target, source) {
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
function _possible_constructor_return(self, call) {
    if (call && (_type_of(call) === "object" || typeof call === "function")) {
        return call;
    }
    return _assert_this_initialized(self);
}
function _set_prototype_of(o, p) {
    _set_prototype_of = Object.setPrototypeOf || function setPrototypeOf(o, p) {
        o.__proto__ = p;
        return o;
    };
    return _set_prototype_of(o, p);
}
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
function _is_native_reflect_construct() {
    try {
        var result = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}));
    } catch (_) {}
    return (_is_native_reflect_construct = function() {
        return !!result;
    })();
}
var orbChanger = (()=>{
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __defNormalProp = (obj, key, value)=>key in obj ? __defProp(obj, key, {
            enumerable: true,
            configurable: true,
            writable: true,
            value
        }) : obj[key] = value;
    var __export = (target, all)=>{
        for(var name in all)__defProp(target, name, {
            get: all[name],
            enumerable: true
        });
    };
    var __copyProps = (to, from, except, desc)=>{
        if (from && typeof from === "object" || typeof from === "function") {
            var _loop = function(key) {
                if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
                    get: ()=>from[key],
                    enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
                });
            };
            for (var key of __getOwnPropNames(from))_loop(key);
        }
        return to;
    };
    var __toCommonJS = (mod)=>__copyProps(__defProp({}, "__esModule", {
            value: true
        }), mod);
    var __publicField = (obj, key, value)=>__defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
    // src/index.tsx
    var index_exports = {};
    __export(index_exports, {
        default: ()=>index_default
    });
    var bunny = window.bunny;
    var { React, ReactNative } = bunny.metro.common;
    var RN = ReactNative;
    var parts = bunny.metro.common.components;
    var unwrap = function(c) {
        var depth = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
        if (!c || depth > 4) return null;
        if (typeof c === "string") return c;
        var tag = c.$$typeof;
        if (!tag) return typeof c.call === "function" && typeof c.apply === "function" ? c : null;
        var _tag_description;
        var name = String((_tag_description = tag === null || tag === void 0 ? void 0 : tag.description) !== null && _tag_description !== void 0 ? _tag_description : tag);
        if (name.includes("forward_ref")) return typeof c.render === "function" ? React.forwardRef(c.render) : null;
        if (name.includes("memo")) {
            var inner = unwrap(c.type, depth + 1);
            return inner ? React.memo(inner, c.compare) : null;
        }
        return null;
    };
    var resolved = {};
    function part(name, fallback) {
        if (name in resolved) return resolved[name];
        var real2 = null;
        try {
            real2 = unwrap(parts === null || parts === void 0 ? void 0 : parts[name]);
        } catch (e) {
            var _vendetta_logger_warn, _vendetta_logger;
            (_vendetta_logger_warn = (_vendetta_logger = vendetta.logger).warn) === null || _vendetta_logger_warn === void 0 ? void 0 : _vendetta_logger_warn.call(_vendetta_logger, "CustomRPC: ".concat(name, " unavailable"), e);
        }
        return resolved[name] = real2 !== null && real2 !== void 0 ? real2 : fallback;
    }
    var fbText = (p)=>{
        var _p_variant_startsWith, _p_variant, _p_variant_includes, _p_variant1, _p_variant_includes1, _p_variant2;
        return /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#dbdee1",
                fontSize: ((_p_variant = p.variant) === null || _p_variant === void 0 ? void 0 : (_p_variant_startsWith = _p_variant.startsWith) === null || _p_variant_startsWith === void 0 ? void 0 : _p_variant_startsWith.call(_p_variant, "heading")) ? 20 : 14,
                fontWeight: ((_p_variant1 = p.variant) === null || _p_variant1 === void 0 ? void 0 : (_p_variant_includes = _p_variant1.includes) === null || _p_variant_includes === void 0 ? void 0 : _p_variant_includes.call(_p_variant1, "bold")) || ((_p_variant2 = p.variant) === null || _p_variant2 === void 0 ? void 0 : (_p_variant_includes1 = _p_variant2.includes) === null || _p_variant_includes1 === void 0 ? void 0 : _p_variant_includes1.call(_p_variant2, "semibold")) ? "600" : "400"
            },
            selectable: p.selectable
        }, p.children);
    };
    var fbStack = (p)=>{
        var _p_spacing;
        return /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                gap: (_p_spacing = p.spacing) !== null && _p_spacing !== void 0 ? _p_spacing : 8
            }
        }, p.children);
    };
    var fbGroup = (p)=>/* @__PURE__ */ React.createElement(RN.View, {
            style: {
                marginVertical: 8
            }
        }, p.title ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12,
                marginBottom: 4,
                marginHorizontal: 16
            }
        }, p.title) : null, p.children);
    var fbRow = (p)=>/* @__PURE__ */ React.createElement(RN.Pressable, {
            onPress: p.onPress,
            style: {
                padding: 14
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#f2f3f5",
                fontSize: 16
            }
        }, p.label), p.subLabel ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12
            }
        }, p.subLabel) : null);
    var fbSwitch = (p)=>/* @__PURE__ */ React.createElement(RN.View, {
            style: {
                padding: 14,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between"
            }
        }, /* @__PURE__ */ React.createElement(RN.View, {
            style: {
                flex: 1,
                paddingRight: 8
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#f2f3f5",
                fontSize: 16
            }
        }, p.label), p.subLabel ? /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#949ba4",
                fontSize: 12
            }
        }, p.subLabel) : null), /* @__PURE__ */ React.createElement(RN.Switch, {
            value: !!p.value,
            onValueChange: p.onValueChange
        }));
    var fbInput = (p)=>/* @__PURE__ */ React.createElement(RN.TextInput, {
            value: p.value,
            onChangeText: p.onChange,
            style: {
                color: "#f2f3f5",
                backgroundColor: "#1e1f22",
                borderRadius: 8,
                padding: 10
            },
            placeholderTextColor: "#949ba4",
            autoCapitalize: "none",
            autoCorrect: false
        });
    function wrap(name, fallback) {
        var Wrapped = (props)=>{
            var C = part(name, fallback);
            return /* @__PURE__ */ React.createElement(C, _object_spread({}, props));
        };
        Wrapped.displayName = "CustomRpc".concat(name);
        return Wrapped;
    }
    var Text = wrap("Text", fbText);
    var Stack = wrap("Stack", fbStack);
    var TableRowGroup = wrap("TableRowGroup", fbGroup);
    var TableRow = wrap("TableRow", fbRow);
    var TableSwitchRow = wrap("TableSwitchRow", fbSwitch);
    var TextInput = wrap("TextInput", fbInput);
    function Choice(param) {
        var { title, value, options, onPick } = param;
        var _options_find;
        var [open, setOpen] = React.useState(false);
        var chosen = (_options_find = options.find((param)=>{
            var [v] = param;
            return v === value;
        })) === null || _options_find === void 0 ? void 0 : _options_find[1];
        return /* @__PURE__ */ React.createElement(TableRowGroup, {
            title
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: chosen !== null && chosen !== void 0 ? chosen : title,
            subLabel: open ? "Tap to close" : "Tap to change",
            onPress: ()=>setOpen(!open)
        }), open && options.map((param)=>{
            var [v, label] = param;
            return /* @__PURE__ */ React.createElement(TableRow, {
                key: v,
                label,
                onPress: ()=>{
                    onPick(v);
                    setOpen(false);
                }
            });
        }));
    }
    var store = vendetta.plugin.storage;
    var MAX_DIGITS = 15;
    var digits = (value)=>String(value !== null && value !== void 0 ? value : "").replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, MAX_DIGITS);
    var shownAmount = ()=>Number(digits(store.amount) || "0");
    var nice = (n)=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    var { after } = bunny.api.patcher;
    var findStore = ()=>{
        try {
            return bunny.metro.findByStoreName("VirtualCurrencyStore");
        } catch (e) {
            return void 0;
        }
    };
    var real = false;
    var undo = [];
    var patched = [];
    var notes = [];
    function swap(original) {
        if (real || !store.on) return original;
        var amount = shownAmount();
        if (original == null || typeof original === "number" || typeof original === "string") return amount;
        if (typeof original === "object") {
            var copy = Array.isArray(original) ? [
                ...original
            ] : _object_spread({}, original);
            var changed = false;
            for (var key of [
                "balance",
                "amount",
                "orbs",
                "current_balance",
                "currentBalance",
                "value"
            ]){
                if (typeof copy[key] === "number") {
                    copy[key] = amount;
                    changed = true;
                } else if (copy[key] && typeof copy[key] === "object") {
                    copy[key] = swap(copy[key]);
                    changed = true;
                }
            }
            return changed ? copy : original;
        }
        return original;
    }
    function install() {
        uninstall();
        notes = [];
        var target = findStore();
        if (!target) {
            notes.push("Discord's orbs store wasn't found, so nothing can be changed here.");
            return;
        }
        var names = /* @__PURE__ */ new Set();
        for(var o = target; o && o !== Object.prototype; o = Object.getPrototypeOf(o)){
            for (var name of Object.getOwnPropertyNames(o)){
                if (/balance/i.test(name) && !/^(handle|reset|_|set|fetch|update|on)/i.test(name)) {
                    var d = Object.getOwnPropertyDescriptor(o, name);
                    if (typeof (d === null || d === void 0 ? void 0 : d.value) === "function") names.add(name);
                }
            }
        }
        for (var name1 of names){
            try {
                undo.push(after(name1, target, (_args, result)=>swap(result)));
                patched.push(name1);
            } catch (e) {
                var _e_message;
                notes.push("".concat(name1, " couldn't be changed: ").concat(String((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e)));
            }
        }
        try {
            var name2 = "balance";
            var found, ownProp;
            for(var o1 = target; o1 && o1 !== Object.prototype && !found; o1 = Object.getPrototypeOf(o1))found = Object.getOwnPropertyDescriptor(o1, name2);
            ownProp = Object.getOwnPropertyDescriptor(target, name2);
            if (found && !(ownProp && ownProp.configurable === false)) {
                var held = found.value;
                var read = ()=>found.get ? found.get.call(target) : held;
                var _found_enumerable;
                Object.defineProperty(target, name2, {
                    configurable: true,
                    enumerable: (_found_enumerable = found.enumerable) !== null && _found_enumerable !== void 0 ? _found_enumerable : true,
                    get: ()=>swap(read()),
                    set: (v)=>{
                        if (found.set) found.set.call(target, v);
                        else held = v;
                    }
                });
                undo.push(()=>{
                    try {
                        if (ownProp) Object.defineProperty(target, name2, ownProp.get || ownProp.set ? ownProp : _object_spread_props(_object_spread({}, ownProp), {
                            value: held
                        }));
                        else delete target[name2];
                    } catch (e) {}
                });
                patched.push(name2);
            }
        } catch (e) {
            var _e_message1;
            notes.push("balance couldn't be changed: ".concat(String((_e_message1 = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message1 !== void 0 ? _e_message1 : e)));
        }
        try {
            var rest = bunny.metro.findByProps("getAPIBaseURL", "get");
            if (rest) {
                undo.push(after("get", rest, (args, promise)=>{
                    var _args_;
                    var _args__url;
                    var url = String(typeof (args === null || args === void 0 ? void 0 : args[0]) === "string" ? args[0] : (_args__url = args === null || args === void 0 ? void 0 : (_args_ = args[0]) === null || _args_ === void 0 ? void 0 : _args_.url) !== null && _args__url !== void 0 ? _args__url : "");
                    if (!/virtual-currency\/balance/.test(url) || !(promise === null || promise === void 0 ? void 0 : promise.then)) return promise;
                    return promise.then((response)=>{
                        try {
                            if ((response === null || response === void 0 ? void 0 : response.body) && !real && store.on) response.body = swap(response.body);
                        } catch (e) {}
                        return response;
                    });
                }));
                patched.push("the balance request");
            }
        } catch (e) {
            var _e_message2;
            notes.push("The balance request couldn't be changed: ".concat(String((_e_message2 = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message2 !== void 0 ? _e_message2 : e)));
        }
        if (!patched.length) notes.push("The store has no balance to change. Discord may have renamed it.");
        redraw();
    }
    function uninstall() {
        while(undo.length){
            try {
                undo.pop()();
            } catch (e) {}
        }
        patched.length = 0;
        redraw();
    }
    function redraw() {
        try {
            var _findStore_emitChange, _findStore;
            (_findStore = findStore()) === null || _findStore === void 0 ? void 0 : (_findStore_emitChange = _findStore.emitChange) === null || _findStore_emitChange === void 0 ? void 0 : _findStore_emitChange.call(_findStore);
        } catch (e) {}
    }
    function realBalance() {
        var target = findStore();
        if (!target) return "not found";
        real = true;
        try {
            for (var name of [
                "getCurrentBalance",
                "getBalance",
                "balance"
            ]){
                var v = typeof target[name] === "function" ? target[name]() : target[name];
                if (v == null) continue;
                if (typeof v === "number") return nice(v);
                var _v_balance, _ref;
                var inner = (_ref = (_v_balance = v.balance) !== null && _v_balance !== void 0 ? _v_balance : v.amount) !== null && _ref !== void 0 ? _ref : v.orbs;
                if (typeof inner === "number") return nice(inner);
            }
            return "not loaded yet (open your profile once)";
        } catch (e) {
            var _e_message;
            return "couldn't be read: ".concat(String((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : e));
        } finally{
            real = false;
        }
    }
    var AMOUNTS = [
        [
            "0",
            "0"
        ],
        [
            "100",
            "100"
        ],
        [
            "1000",
            "1,000"
        ],
        [
            "10000",
            "10,000"
        ],
        [
            "100000",
            "100,000"
        ],
        [
            "1000000",
            "1,000,000"
        ],
        [
            "999999999",
            "999,999,999"
        ]
    ];
    function AmountField(param) {
        var { value, onChange } = param;
        var [text, setText] = React.useState(value);
        var mine = React.useRef(value);
        React.useEffect(()=>{
            if (value !== mine.current) {
                mine.current = value;
                setText(value);
            }
        }, [
            value
        ]);
        return /* @__PURE__ */ React.createElement(Stack, {
            spacing: 4
        }, /* @__PURE__ */ React.createElement(Text, {
            variant: "text-sm/semibold"
        }, "Orbs to show (digits only, up to ", MAX_DIGITS, ")"), /* @__PURE__ */ React.createElement(TextInput, {
            value: text,
            onChange: (v)=>{
                var next = digits(v);
                mine.current = next;
                setText(next);
                onChange(next);
            }
        }), /* @__PURE__ */ React.createElement(RN.Pressable, {
            accessibilityRole: "button",
            accessibilityLabel: "Clear the amount",
            disabled: !text,
            hitSlop: 8,
            onPress: ()=>{
                mine.current = "";
                setText("");
                onChange("");
            },
            style: {
                alignSelf: "flex-start",
                paddingVertical: 4,
                paddingHorizontal: 12,
                borderRadius: 6,
                backgroundColor: "#4e5058",
                opacity: text ? 1 : 0.4
            }
        }, /* @__PURE__ */ React.createElement(RN.Text, {
            style: {
                color: "#f2f3f5",
                fontSize: 13,
                fontWeight: "600"
            }
        }, "Clear")));
    }
    function Settings() {
        vendetta.storage.useProxy(store);
        var [, again] = React.useState(0);
        var refresh = ()=>{
            redraw();
            again((n)=>n + 1);
        };
        var amount = digits(store.amount);
        return /* @__PURE__ */ React.createElement(RN.ScrollView, {
            contentContainerStyle: {
                padding: 16
            }
        }, /* @__PURE__ */ React.createElement(Stack, {
            spacing: 16
        }, /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "Orb Changer \xB7 build 2026-12-17 a"
        }, /* @__PURE__ */ React.createElement(TableSwitchRow, {
            label: "Show a custom orb amount",
            subLabel: "Only you see it. Your real balance doesn't change, and the shop still checks your real orbs.",
            value: !!store.on,
            onValueChange: (v)=>{
                store.on = v;
                refresh();
            }
        })), /* @__PURE__ */ React.createElement(AmountField, {
            value: amount,
            onChange: (v)=>{
                store.amount = v;
                refresh();
            }
        }), /* @__PURE__ */ React.createElement(Choice, {
            title: "Quick amounts",
            value: amount,
            options: AMOUNTS,
            onPick: (v)=>{
                store.amount = v;
                refresh();
            }
        }), /* @__PURE__ */ React.createElement(TableRowGroup, {
            title: "What Discord shows now"
        }, /* @__PURE__ */ React.createElement(TableRow, {
            label: "Custom amount: ".concat(store.on ? nice(shownAmount()) : "off")
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Real balance: ".concat(realBalance())
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: patched.length ? "Changing: ".concat(patched.join(", ")) : "Nothing is being changed yet",
            subLabel: notes.join(" ") || void 0
        }), /* @__PURE__ */ React.createElement(TableRow, {
            label: "Check again",
            subLabel: "Looks for Discord's orbs store again and redraws the balance",
            onPress: ()=>{
                install();
                refresh();
            }
        }))));
    }
    var ReactComponent = React.Component;
    var Guard = /*#__PURE__*/ function(ReactComponent) {
        "use strict";
        _inherits(Guard, ReactComponent);
        function Guard() {
            _class_call_check(this, Guard);
            var _this;
            _this = _call_super(this, Guard, arguments);
            __publicField(_this, "state", {
                error: null
            });
            return _this;
        }
        _create_class(Guard, [
            {
                key: "render",
                value: function render() {
                    var { error } = this.state;
                    if (!error) return this.props.children;
                    var _error_name, _error_message, _error_stack;
                    var text = "".concat((_error_name = error === null || error === void 0 ? void 0 : error.name) !== null && _error_name !== void 0 ? _error_name : "Error", ": ").concat((_error_message = error === null || error === void 0 ? void 0 : error.message) !== null && _error_message !== void 0 ? _error_message : error, "\n\n").concat(String((_error_stack = error === null || error === void 0 ? void 0 : error.stack) !== null && _error_stack !== void 0 ? _error_stack : "").split("\n").slice(0, 12).join("\n"));
                    return /* @__PURE__ */ React.createElement(RN.ScrollView, {
                        contentContainerStyle: {
                            padding: 16
                        }
                    }, /* @__PURE__ */ React.createElement(Stack, {
                        spacing: 12
                    }, /* @__PURE__ */ React.createElement(Text, {
                        variant: "heading-lg/bold"
                    }, "Orb Changer's settings hit a problem"), /* @__PURE__ */ React.createElement(Text, {
                        variant: "text-sm/medium",
                        selectable: true
                    }, text), /* @__PURE__ */ React.createElement(TableRowGroup, {
                        title: "Try this"
                    }, /* @__PURE__ */ React.createElement(TableRow, {
                        label: "Open the settings again",
                        onPress: ()=>this.setState({
                                error: null
                            })
                    }))));
                }
            }
        ], [
            {
                key: "getDerivedStateFromError",
                value: function getDerivedStateFromError(error) {
                    return {
                        error
                    };
                }
            }
        ]);
        return Guard;
    }(ReactComponent);
    var index_default = {
        onLoad () {
            if (store.on === void 0) store.on = true;
            if (store.amount === void 0) store.amount = "1000";
            try {
                install();
            } catch (e) {
                vendetta.logger.error("Orb Changer couldn't start", e);
            }
        },
        onUnload () {
            try {
                uninstall();
            } catch (e) {
                vendetta.logger.error("Orb Changer couldn't stop", e);
            }
        },
        settings: ()=>{
            var View = Guard;
            return /* @__PURE__ */ React.createElement(View, null, /* @__PURE__ */ React.createElement(Settings, null));
        }
    };
    return __toCommonJS(index_exports);
})();

return orbChanger;})()