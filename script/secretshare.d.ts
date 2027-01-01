export declare const binaryToBase64: (binary: Uint8Array) => string;
export declare const base64ToBinary: (base64: string) => Uint8Array;
export declare const getRandomBinary: (length: number) => Uint8Array;
export declare const makePadding: (length: number) => string;
export declare const makeSourceDataID: (binary: Uint8Array) => Promise<string>;
export declare const textToFormat1: (text: string) => Uint8Array;
export declare const fileToFormat1: (filename: string, file: Uint8Array) => Uint8Array;
interface TextFormat1 {
    content: string;
}
interface FileFormat1 {
    filename: string;
    content: Uint8Array;
}
type Format1 = TextFormat1 | FileFormat1;
export declare const parseFormat1: (format1: Uint8Array) => Format1;
export declare const compress: (data: Uint8Array, format: CompressionFormat) => Promise<Uint8Array>;
export declare const format1Toformat2: (format1: Uint8Array) => Promise<Uint8Array>;
export declare const decompress: (data: Uint8Array, format: CompressionFormat) => Promise<Uint8Array>;
export declare const format2Toformat1: (format2: Uint8Array) => Promise<Uint8Array>;
export declare const xorBinary: (a: Uint8Array, b: Uint8Array) => Uint8Array;
export declare const distributeByXor: (secret: Uint8Array, shares: number) => Uint8Array[];
export declare const restoreByXor: (shares: Uint8Array[]) => Uint8Array;
export {};
