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
exports.initialize = exports.reset = exports.resetShares = exports.getShares = exports.resetThreshold = exports.getThreshold = exports.updateFirstInput = exports.isDirty = void 0;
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
const getThreshold = () => {
    const checkedElement = document.querySelector("input[name='threshold']:checked");
    if (checkedElement instanceof HTMLInputElement) {
        const value = checkedElement.value;
        if (undefined !== value) {
            const numberValue = Number(value);
            if (!isNaN(numberValue)) {
                return numberValue;
            }
            else {
                console.error("🦋 FIXME: Threshold input value is not a number");
            }
        }
        else {
            console.error("🦋 FIXME: Threshold input value is undefined");
        }
    }
    return undefined;
};
exports.getThreshold = getThreshold;
const resetThreshold = () => {
    const checkedElement = document.querySelector("input[name='threshold']:checked");
    if (checkedElement instanceof HTMLInputElement) {
        checkedElement.checked = false;
    }
};
exports.resetThreshold = resetThreshold;
const getShares = () => {
    const checkedElement = document.querySelector("input[name='shares']:checked");
    if (checkedElement instanceof HTMLInputElement) {
        const value = checkedElement.value;
        if (undefined !== value) {
            const numberValue = Number(value);
            if (!isNaN(numberValue)) {
                return numberValue;
            }
            else {
                console.error("🦋 FIXME: Shares input value is not a number");
            }
        }
        else {
            console.error("🦋 FIXME: Shares input value is undefined");
        }
    }
    return undefined;
};
exports.getShares = getShares;
const resetShares = () => {
    const checkedElement = document.querySelector("input[name='shares']:checked");
    if (checkedElement instanceof HTMLInputElement) {
        checkedElement.checked = false;
    }
};
exports.resetShares = resetShares;
const reset = () => {
    UI.firstText.value = "";
    UI.firstFileInput.value = "";
    (0, exports.resetThreshold)();
    (0, exports.resetShares)();
    (0, exports.updateFirstInput)();
};
exports.reset = reset;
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
    UI.resetButton.addEventListener("click", exports.reset);
};
exports.initialize = initialize;
//# sourceMappingURL=event.js.map