"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.update = exports.label = exports.getLocaleList = exports.resolve = exports.map = exports.getColonSuffix = exports.toRtl = exports.isLtr = exports.isRtl = exports.getDirection = exports.setLocale = exports.getLocale = exports.lookupValue = exports.master = void 0;
const localeMaster = __importStar(require("@locale-master"));
exports.master = localeMaster.localeMaster;
const supportedLangs = Object.keys(exports.master);
const getSegments = (text, separator, segments) => text.split(separator).slice(0, segments).join(separator);
const lookupValue = (list, value) => list.includes(value) ? value : undefined;
exports.lookupValue = lookupValue;
const getMatchLang = (lang, canonicalLangs = supportedLangs) => { var _a; return (_a = (0, exports.lookupValue)(canonicalLangs, getSegments(lang, "-", 2))) !== null && _a !== void 0 ? _a : (0, exports.lookupValue)(canonicalLangs, getSegments(lang, "-", 1)); };
const getDefaultLang = () => { var _a, _b; return (_b = (_a = getMatchLang(navigator.language.toLowerCase())) !== null && _a !== void 0 ? _a : navigator.languages.map(i => getMatchLang(i.toLowerCase())).filter(i => i !== undefined)[0]) !== null && _b !== void 0 ? _b : "en"; };
let lang = getDefaultLang();
const getLocale = () => lang;
exports.getLocale = getLocale;
const setLocale = (locale, urlLocale) => {
    var _a;
    switch (locale) {
        case undefined:
        case "Auto":
            if (urlLocale) {
                lang = (_a = getMatchLang(urlLocale)) !== null && _a !== void 0 ? _a : getDefaultLang();
            }
            else {
                lang = getDefaultLang();
            }
            break;
        default:
            lang = locale;
            break;
    }
};
exports.setLocale = setLocale;
const getDirection = (l) => exports.master[l !== null && l !== void 0 ? l : lang]["lang-direction"];
exports.getDirection = getDirection;
const isRtl = (l) => "rtl" === (0, exports.getDirection)(l);
exports.isRtl = isRtl;
const isLtr = (l) => "ltr" === (0, exports.getDirection)(l);
exports.isLtr = isLtr;
const toRtl = (text, f) => false === f ? text : `\u202B${text}\u202C`;
exports.toRtl = toRtl;
const getColonSuffix = (l) => { var _a; return ((_a = exports.master[l !== null && l !== void 0 ? l : lang]["lang-colon-suffix"]) !== null && _a !== void 0 ? _a : ":"); };
exports.getColonSuffix = getColonSuffix;
const map = (key, l) => "" === key ? "" : exports.master[l !== null && l !== void 0 ? l : lang][key];
exports.map = map;
const resolve = (table, l) => {
    var _a, _b;
    return "string" === typeof table || (!table) ?
        table : (_b = table[(_a = getMatchLang(l !== null && l !== void 0 ? l : lang, Object.keys(table))) !== null && _a !== void 0 ? _a : "en"]) !== null && _b !== void 0 ? _b : table["en"];
};
exports.resolve = resolve;
const getLocaleList = () => ["Auto", ...supportedLangs];
exports.getLocaleList = getLocaleList;
const label = (key, modifier) => {
    const result = { en: exports.master.en[key] };
    for (const lang of supportedLangs) {
        const language = exports.master[lang];
        const value = language[key];
        if (undefined !== value) {
            result[lang] = modifier ? modifier(value) : value;
        }
    }
    return result;
};
exports.label = label;
const update = () => {
    document.querySelectorAll("span[data-lang-key]").forEach((element) => {
        const key = element.getAttribute("data-lang-key");
        if (key) {
            element.textContent = (0, exports.map)(key);
        }
    });
    // document.querySelectorAll("*[data-aria-lang-key]").forEach((element) =>
    // {
    //     const key = element.getAttribute("data-aria-lang-key");
    //     if (key)
    //     {
    //         element.setAttribute("aria-label", map(key as Label));
    //     }
    // });
    document.querySelectorAll("input[data-placeholder-lang-key], textarea[data-placeholder-lang-key]").forEach((element) => {
        const key = element.getAttribute("data-placeholder-lang-key");
        if (key) {
            element.setAttribute("placeholder", (0, exports.map)(key));
        }
    });
};
exports.update = update;
//# sourceMappingURL=locale.js.map