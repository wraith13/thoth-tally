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
exports.restoreByXor = exports.distributeByXor = exports.xorBinary = exports.format2Toformat1 = exports.decompress = exports.format1Toformat2 = exports.compress = exports.parseFormat1 = exports.fileToFormat1 = exports.textToFormat1 = exports.makeSourceDataID = exports.makePadding = exports.getRandomBinary = exports.base64ToBinary = exports.binaryToBase64 = void 0;
const config_json_1 = __importDefault(require("@resource/config.json"));
// - 分散する数の最大は10
// - 閾値選択は1〜10
// - 閾値 < 分散する数 であればアルゴリズムは秘密分散を使う
// - 閾値 == 分散する数 であればアルゴリズムは秘密分割(XOR)を使う
// - 入力データ: プレーンテキスト or ファイル
// - 中間データ1: T:(パディングデータ):(プレーンテキスト) or F:(パディングデータ):(ファイル名):(ファイル内容)
// - 中間データ2: (中間データを圧縮したもの)
// - ファイル分散データ/中間データ3(秘密分散): TTT:(ソースデータID):n/m:(分散コアデータ):END
// - ファイル分散データ/中間データ3(秘密分割): TTT:(ソースデータID):n|m:(分散コアデータ):END
// - 中間データ4: (中間データ3をBASE64に変換したもの)
// - テキスト分散データ: (中間データ4に一定間隔で改行コードを挿入したもの)
// - n:分散データインデックス(0-based)
// - m:閾値
// - パディングデータ: プレーンテキストおよびファイル内容が32バイト未満の場合に32バイトに足りないバイト数分、乱数列をBASE64した文字列
// - ソースデータID: 中間データ2にタイムスタンプを加えたバイナリをハッシュ化したデータをBASE64した先頭4文字
// - 復元時、分散データに含まれる改行コードおよびその他のホワイトスペースはトリムする
// - テキストを分散した場合は UI 上テキスト分散データをテキストとして表示する。
// - ファイルを分散した場合は UI 上ファイル分散データをダウンロードさせる形にする。
config_json_1.default;
const binaryToBase64 = (binary) => {
    // Uint8Array の toBser64() は古い環境で使えない可能性が高いので自前で処理する。 // EN: Since Uint8Array's toBase64() may not be available in older environments, we handle it manually.
    let binaryString = '';
    for (let i = 0; i < binary.length; i++) {
        binaryString += String.fromCharCode(binary[i]);
    }
    return btoa(binaryString);
};
exports.binaryToBase64 = binaryToBase64;
const base64ToBinary = (base64) => {
    // Uint8Array の fromBase64() は古い環境で使えない可能性が高いので自前で処理する。 // EN: Since Uint8Array's fromBase64() may not be available in older environments, we handle it manually.
    const binaryString = atob(base64);
    const binary = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; ++i) {
        binary[i] = binaryString.charCodeAt(i);
    }
    return binary;
};
exports.base64ToBinary = base64ToBinary;
const getRandomBinary = (length) => {
    const binary = new Uint8Array(length);
    crypto.getRandomValues(binary);
    return binary;
};
exports.getRandomBinary = getRandomBinary;
const makePadding = (length) => {
    if (0 <= length) {
        return (0, exports.binaryToBase64)((0, exports.getRandomBinary)(length));
    }
    else {
        console.error("🦋 FIXME: Padding length is negative");
        return "";
    }
};
exports.makePadding = makePadding;
const makeSourceDataID = (binary) => __awaiter(void 0, void 0, void 0, function* () {
    // 中間データ2にタイムスタンプを加えたバイナリをハッシュ化したデータをBASE64した先頭4文字を生成する。 / EN: Generate the first 4 characters of the BASE64-encoded hash of the binary data with a timestamp added to intermediate data 2.
    const timestamp = new Date().toISOString();
    const timestampBytes = new TextEncoder().encode(timestamp);
    const combined = new Uint8Array(binary.length + timestampBytes.length);
    combined.set(binary, 0);
    combined.set(timestampBytes, binary.length);
    const hashBuffer = yield crypto.subtle.digest('SHA-256', combined);
    const hashArray = new Uint8Array(hashBuffer);
    const base64 = (0, exports.binaryToBase64)(hashArray);
    return base64.slice(0, 4);
});
exports.makeSourceDataID = makeSourceDataID;
const textToFormat1 = (text) => new TextEncoder().encode(`T:${(0, exports.makePadding)(Math.max(0, config_json_1.default.paddingLength - text.length))}:${text}`);
exports.textToFormat1 = textToFormat1;
const fileToFormat1 = (filename, file) => {
    const header = new TextEncoder().encode(`F:${(0, exports.makePadding)(Math.max(0, config_json_1.default.paddingLength - file.length))}:${filename}:`);
    const result = new Uint8Array(header.length + file.length);
    result.set(header, 0);
    result.set(file, header.length);
    return result;
};
exports.fileToFormat1 = fileToFormat1;
;
;
const parseFormat1 = (format1) => {
    const text = new TextDecoder().decode(format1);
    const parts = text.split(':');
    switch (parts[0]) {
        case 'T':
            return {
                content: parts.slice(2).join(':')
            };
        case 'F':
            return {
                filename: parts[2],
                content: new TextEncoder().encode(parts.slice(3).join(':'))
            };
        default:
            throw new Error('Invalid format1 data');
    }
};
exports.parseFormat1 = parseFormat1;
const compress = (data, format) => __awaiter(void 0, void 0, void 0, function* () {
    const cs = new CompressionStream(format);
    const writer = cs.writable.getWriter();
    yield writer.write(new Uint8Array(data));
    yield writer.close();
    const response = new Response(cs.readable);
    const arrayBuffer = yield response.arrayBuffer();
    return new Uint8Array(arrayBuffer);
});
exports.compress = compress;
const format1Toformat2 = (format1) => __awaiter(void 0, void 0, void 0, function* () { return yield (0, exports.compress)(format1, config_json_1.default.compressionFormat); });
exports.format1Toformat2 = format1Toformat2;
const decompress = (data, format) => __awaiter(void 0, void 0, void 0, function* () {
    const ds = new DecompressionStream(format);
    const writer = ds.writable.getWriter();
    yield writer.write(new Uint8Array(data));
    yield writer.close();
    const response = new Response(ds.readable);
    const arrayBuffer = yield response.arrayBuffer();
    return new Uint8Array(arrayBuffer);
});
exports.decompress = decompress;
const format2Toformat1 = (format2) => __awaiter(void 0, void 0, void 0, function* () { return yield (0, exports.decompress)(format2, config_json_1.default.compressionFormat); });
exports.format2Toformat1 = format2Toformat1;
const xorBinary = (a, b) => {
    if (a.length !== b.length) {
        throw new Error('Arrays must have the same length');
    }
    else {
        const result = new Uint8Array(a.length);
        for (let i = 0; i < a.length; ++i) {
            result[i] = a[i] ^ b[i];
        }
        return result;
    }
};
exports.xorBinary = xorBinary;
const distributeByXor = (secret, shares) => {
    if (shares < 2) {
        throw new Error('At least two shares are required');
    }
    else {
        const result = Array.from({ length: shares - 1 }, () => (0, exports.getRandomBinary)(secret.length));
        result.push(result.reduce((acc, curr) => (0, exports.xorBinary)(acc, curr), secret));
        return result;
    }
};
exports.distributeByXor = distributeByXor;
const restoreByXor = (shares) => {
    if (shares.length < 2) {
        throw new Error('At least two shares are required');
    }
    else {
        return shares.reduce((acc, curr) => (0, exports.xorBinary)(acc, curr));
    }
};
exports.restoreByXor = restoreByXor;
//# sourceMappingURL=secretshare.js.map