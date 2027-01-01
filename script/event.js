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
exports.initialize = exports.updateFirstInput = exports.isDirty = void 0;
const UI = __importStar(require("./ui"));
const isDirty = () => {
    var _a;
    return UI.firstText.value !== "" || 0 < ((_a = UI.firstFileInput.files) !== null && _a !== void 0 ? _a : []).length;
};
exports.isDirty = isDirty;
const updateFirstInput = () => {
    document.body.classList.toggle("dirty", (0, exports.isDirty)());
};
exports.updateFirstInput = updateFirstInput;
const initialize = () => {
    UI.firstText.addEventListener("input", exports.updateFirstInput);
    UI.firstText.addEventListener("change", exports.updateFirstInput);
    UI.firstText.addEventListener("blur", exports.updateFirstInput);
    UI.firstText.addEventListener("focus", exports.updateFirstInput);
    UI.firstText.addEventListener("keydown", exports.updateFirstInput);
    UI.firstFileButton.addEventListener("click", () => UI.firstFileInput.click());
    UI.firstFileInput.addEventListener("input", exports.updateFirstInput);
    UI.firstFileInput.addEventListener("change", exports.updateFirstInput);
    UI.firstFileInput.addEventListener("blur", exports.updateFirstInput);
    UI.firstFileInput.addEventListener("focus", exports.updateFirstInput);
    UI.firstFileInput.addEventListener("keydown", exports.updateFirstInput);
};
exports.initialize = initialize;
//# sourceMappingURL=event.js.map