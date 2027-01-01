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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
const localeMaster = __importStar(require("@locale-master"));
const Locale = __importStar(require("./locale"));
const UI = __importStar(require("./ui"));
// import * as Command from "./command";
const Event = __importStar(require("./event"));
const config_json_1 = __importDefault(require("@resource/config.json"));
console.log("🚀 Thoth Tally build script");
const app = {
    localeMaster,
    Locale,
    UI,
    // Command,
    Event,
    config: config_json_1.default,
};
window.app = {};
for (const key of Object.keys(app)) {
    window.app[key] = app[key];
}
UI.initialize();
// Command.initialize();
Event.initialize();
Locale.setLocale("Auto", (_a = new URLSearchParams(window.location.search).get("lang")) !== null && _a !== void 0 ? _a : undefined);
Locale.update();
//# sourceMappingURL=index.js.map