"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const sourceDirectory = "./resource/lang";
const outputDirectory = "./locale/generated";
const description = {
    template: `<meta name="description" lang="__LANG__" content="__DESCRIPTION__">`,
    separetor: "\n",
    output: `${outputDirectory}/description.html`,
};
const twitterDescription = {
    template: `<meta name="twitter:description" lang="__LANG__" content="__DESCRIPTION__">`,
    separetor: "\n",
    output: `${outputDirectory}/twitter-description.html`,
};
const noscriptMessage = {
    template: `<div lang="__LANG__" dir="__LANG_DIRECTION__">__NOSCRIPT_MESSAGE__</div>`,
    separetor: "\n",
    output: `${outputDirectory}/noscript-message.html`,
};
const makeMasterFromSource = () => __awaiter(void 0, void 0, void 0, function* () {
    const temporaryMaster = {};
    yield Promise.all(fs_1.default.readdirSync(sourceDirectory)
        .filter((file) => file.endsWith(".json"))
        .sort()
        .map((file) => __awaiter(void 0, void 0, void 0, function* () {
        const lang = file.replace(/\.json$/, "");
        const json = JSON.parse(yield fs_1.default.promises.readFile(`${sourceDirectory}/${file}`, "utf8"));
        temporaryMaster[lang] = json;
    })));
    const master = {};
    Object.keys(temporaryMaster)
        .sort()
        .forEach(key => master[key] = temporaryMaster[key]);
    return master;
});
const checkMaster = (master) => {
    const allUniqueKeys = Object.values(master)
        .reduce((previous, current) => previous.concat(Object.keys(current)), [])
        .filter((i, ix, list) => list.indexOf(i) === ix);
    const commonUniqueKeys = Object.values(master)
        .reduce((previous, current) => previous.filter(key => key in current), allUniqueKeys);
    Object.keys(master).forEach(lang => {
        const langKeys = Object.keys(master[lang]);
        const missingKeys = allUniqueKeys.filter(key => !langKeys.includes(key));
        const extraKeys = langKeys.filter(key => !commonUniqueKeys.includes(key));
        if (0 < missingKeys.length) {
            if (0 < extraKeys.length) {
                console.error(`🚫 ${sourceDirectory}/${lang}.json: Missing keys: ${missingKeys.join(", ")}, Extra keys: ${extraKeys.join(", ")}`);
            }
            else {
                console.error(`🚫 ${sourceDirectory}/${lang}.json: Missing keys: ${missingKeys.join(", ")}`);
            }
        }
        else if (0 < extraKeys.length) {
            console.error(`🚫 ${sourceDirectory}/${lang}.json: Extra keys: ${extraKeys.join(", ")}`);
        }
    });
};
const writeHtmlPart = (master, data) => fs_1.default.writeFileSync(data.output, Object.keys(master).map((lang) => data.template
    .replace(/__LANG__/g, lang)
    .replace(/__LANG_DIRECTION__/g, master[lang]["lang-direction"])
    .replace(/__DESCRIPTION__/g, master[lang]["description"])
    .replace(/__NOSCRIPT_MESSAGE__/g, master[lang]["noscript-message"])
    .replace(/__NOSCRIPT_INTRODUCTION_TITLE__/g, master[lang]["noscript-introduction-title"])
    .replace(/__NOSCRIPT_INTRODUCTION_DESCRIPTION__/g, master[lang]["noscript-introduction-description"]))
    .join(data.separetor), "utf8");
const main = () => __awaiter(void 0, void 0, void 0, function* () {
    const master = yield makeMasterFromSource();
    checkMaster(master);
    fs_1.default.writeFileSync(`./README.md`, fs_1.default.readFileSync("./README.template.md", "utf8")
        .replace(/__LANG_LABEL_LIST__/g, Object.keys(master).map(key => `${master[key]["lang-label"]}(${key})`).join(", ")), "utf8");
    fs_1.default.writeFileSync(`${outputDirectory}/master.ts`, `export const localeMaster = ${JSON.stringify(master, null, 4)};`, "utf8");
    fs_1.default.writeFileSync(`${outputDirectory}/manifest.langs.json`, JSON.stringify(Object.keys(master).map(lang => ({ "__LOCALE__": lang })), null, 4), "utf8");
    fs_1.default.writeFileSync(`${outputDirectory}/web-manifest-assets.json`, JSON.stringify(Object.keys(master).map(lang => `./web.manifest/generated/${lang}.json`), null, 4), "utf8");
    writeHtmlPart(master, description);
    writeHtmlPart(master, twitterDescription);
    writeHtmlPart(master, noscriptMessage);
});
main();
//# sourceMappingURL=index.js.map