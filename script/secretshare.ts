import config from "@resource/config.json";
// - 分散する数の最大は10
// - 閾値選択は1〜10
// - 閾値 < 分散する数 であればアルゴリズムは秘密分散を使う
// - 閾値 == 分散する数 であればアルゴリズムは秘密分割(XOR)を使う
// - 入力データ: プレーンテキスト or ファイル
// - 中間データ1: T:(チェックサム1):(パディングデータ):(プレーンテキスト) or F:(チェックサム):(パディングデータ):(ファイル名):(ファイル内容)
// - 中間データ2: (中間データを圧縮したもの)
// - ファイル分散データ/中間データ3(秘密分散): TTT:(チェックサム2):(ソースデータID):n/m:(分散コアデータ):END
// - ファイル分散データ/中間データ3(秘密分割): TTT:(チェックサム2):(ソースデータID):n|m:(分散コアデータ):END
// - 中間データ4: (中間データ3をBASE64に変換したもの)
// - テキスト分散データ: (中間データ4に一定間隔で改行コードを挿入したもの)
// - n:分散データインデックス(0-based)
// - m:閾値
// - パディングデータ: プレーンテキストおよびファイル内容が32バイト未満の場合に32バイトに足りないバイト数分、乱数列をBASE64した文字列
// - チェックサム1: プレーンテキストあるいはファイル内容のハッシュをBASE64した先頭6文字
// - チェックサム2: 分散コアデータのハッシュをBASE64した先頭8文字
// - ソースデータID: 中間データ2にタイムスタンプを加えたバイナリをハッシュ化したデータをBASE64した先頭4文字
// - 復元時、分散データに含まれる改行コードおよびその他のホワイトスペースはトリムする
// - テキストを分散した場合は UI 上テキスト分散データをテキストとして表示する。
// - ファイルを分散した場合は UI 上ファイル分散データをダウンロードさせる形にする。
export const binaryToBase64 = (binary: Uint8Array): string =>
{
    // Uint8Array.toBser64() は比較的新しい関数で、ちょっと古い環境だと使えないので自前で処理する。
    // EN: Uint8Array.toBase64() is a relatively new function, so we handle it manually for slightly older environments.
    let binaryString = '';
    for (let i = 0; i < binary.length; i++) {
        binaryString += String.fromCharCode(binary[i]);
    }
    return btoa(binaryString);
}
export const base64ToBinary = (base64: string): Uint8Array =>
{
    // Uint8Array.fromBase64() は比較的新しい関数で、ちょっと古い環境だと使えないので自前で処理する。
    // EN: Since Uint8Array's fromBase64() is a relatively new function, we handle it manually for slightly older environments.
    const binaryString = atob(base64);
    const binary = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; ++i)
    {
        binary[i] = binaryString.charCodeAt(i);
    }
    return binary;
}
export const getRandomBinary = (length: number): Uint8Array =>
{
    const binary = new Uint8Array(length);
    crypto.getRandomValues(binary);
    return binary;
};
export const makePadding = (length: number): string =>
{
    if (0 <= length)
    {
        return binaryToBase64(getRandomBinary(length));
    }
    else
    {
        console.error("🦋 FIXME: Padding length is negative");
        return "";
    }
};
export const makeHash = async (binary: Uint8Array): Promise<string> =>
{
    const hashBuffer = await crypto.subtle.digest(config.hashAlgorithm, new Uint8Array(binary));
    const hashArray = new Uint8Array(hashBuffer);
    return binaryToBase64(hashArray);
};
export const makeChecksum = async (binary: Uint8Array): Promise<string> =>
    makeHash(binary).then(hash => hash.slice(0, config.checksumLength));
export const makeSourceDataID = async (format2: Uint8Array): Promise<string> =>
{
    // 中間データ2にタイムスタンプを加えたバイナリをハッシュ化したデータをBASE64した先頭4文字を生成する。 / EN: Generate the first 4 characters of the BASE64-encoded hash of the binary data with a timestamp added to intermediate data 2.
    const timestamp = new Date().toISOString();
    const timestampBytes = new TextEncoder().encode(timestamp);
    const combined = new Uint8Array(format2.length + timestampBytes.length);
    combined.set(format2, 0);
    combined.set(timestampBytes, format2.length);
    return makeHash(combined).then(hash => hash.slice(0, config.sourceDataIdLength));
}
export const textToFormat1 = async (text: string): Promise<Uint8Array> =>
    new TextEncoder().encode(`T:${await makeChecksum(new TextEncoder().encode(text))}:${makePadding(Math.max(0, config.paddingLength - text.length))}:${text}`);
export const fileToFormat1 = async (filename: string, file: Uint8Array): Promise<Uint8Array> =>
{
    const header = new TextEncoder().encode(`F:${await makeChecksum(file)}:${makePadding(Math.max(0, config.paddingLength - file.length))}:${filename}:`);
    const result = new Uint8Array(header.length + file.length);
    result.set(header, 0);
    result.set(file, header.length);
    return result;
}
interface TextFormat1
{
    checksum: string;
    content: string;
};
interface FileFormat1
{
    checksum: string;
    filename: string;
    content: Uint8Array;
};
type Format1 = TextFormat1 | FileFormat1;
export const isTextFormat1 = (format1: Format1): format1 is TextFormat1 =>
    'content' in format1 && !('filename' in format1);
export const isFileFormat1 = (format1: Format1): format1 is FileFormat1 =>
    'filename' in format1;
export const parseFormat1 = async (format1: Uint8Array): Promise<Format1> =>
{
    const text = new TextDecoder().decode(format1);
    const parts = text.split(':');
    switch (parts[0])
    {
    case 'T':
        return {
            checksum: await makeChecksum(new TextEncoder().encode(parts[1])),
            content: parts.slice(3).join(':')
        };
    case 'F':
        return {
            checksum: await makeChecksum(new TextEncoder().encode(parts[1])),
            filename: parts[3],
            content: new TextEncoder().encode(parts.slice(4).join(':'))
        };
    default:
        throw new Error('Invalid format1 data');
    }
};
export const isValidFormat1 = async (format1: Format1): Promise<boolean> =>
{
    switch(true)
    {
    case isTextFormat1(format1):
        return format1.checksum === await makeChecksum(new TextEncoder().encode(format1.content));
    case isFileFormat1(format1):
        return format1.checksum === await makeChecksum(format1.content);
    default:
        console.error('🦋 FIXME: Unknown format1 type');
        return false;
    }
};
export const compress = async (data: Uint8Array, format: CompressionFormat): Promise<Uint8Array> =>
{
    const cs = new CompressionStream(format);
    const writer = cs.writable.getWriter();
    await writer.write(new Uint8Array(data));
    await writer.close();
    const response = new Response(cs.readable);
    const arrayBuffer = await response.arrayBuffer();
    return new Uint8Array(arrayBuffer);
};
export const format1ToFormat2 = async (format1: Uint8Array): Promise<Uint8Array> =>
    await compress(format1, config.compressionFormat as CompressionFormat);
export const decompress = async (data: Uint8Array, format: CompressionFormat): Promise<Uint8Array> =>
{
    const ds = new DecompressionStream(format);
    const writer = ds.writable.getWriter();
    await writer.write(new Uint8Array(data));
    await writer.close();
    const response = new Response(ds.readable);
    const arrayBuffer = await response.arrayBuffer();
    return new Uint8Array(arrayBuffer);
};
export const format2ToFormat1 = async (format2: Uint8Array): Promise<Uint8Array> =>
    await decompress(format2, config.compressionFormat as CompressionFormat);
export const xorBinary = (a: Uint8Array, b: Uint8Array): Uint8Array =>
{
    if (a.length !== b.length)
    {
        throw new Error('Arrays must have the same length');
    }
    else
    {
        const result = new Uint8Array(a.length);
        for (let i = 0; i < a.length; ++i)
        {
            result[i] = a[i] ^ b[i];
        }
        return result;
    }
};
export const distributeByXor = (secret: Uint8Array, shares: number): Uint8Array[] =>
{
    if (shares < 2)
    {
        throw new Error('At least two shares are required');
    }
    else
    {
        const result: Uint8Array[] = Array.from({ length: shares -1 }, () => getRandomBinary(secret.length));
        result.push(result.reduce((acc, curr) => xorBinary(acc, curr), secret));
        return result;
    }
};
export const restoreByXor = (shares: Uint8Array[]): Uint8Array =>
{
    if (shares.length < 2)
    {
        throw new Error('At least two shares are required');
    }
    else
    {
        return shares.reduce((acc, curr) => xorBinary(acc, curr));
    }
};
const gfMul = (a: number, b: number): number =>
{
    let p = 0;
    for (let i = 0; i < 8; i++)
    {
        if (0 !== (b & 1))
        {
            p ^= a;
        }
        const hi = a & 0x80;
        a = (a << 1) & 0xff;
        if (0 !== hi)
        {
            a ^= 0x1b;
        }
        b >>= 1;
    }
    return p;
};
const evaluate = (coeffs: number[], x: number): number =>
{
    let result = 0;
    let xPow = 1;
    for (const coeff of coeffs)
    {
        result ^= gfMul(coeff, xPow);
        xPow = gfMul(xPow, x);
    }
    return result;
};
export const distributeByShamir = (secret: Uint8Array, shares: number, threshold: number): Uint8Array[] =>
{
    if (shares < 2)
    {
        throw new Error('At least two shares are required');
    }
    else
    {
        if (threshold < 2 || shares < threshold)
        {
            throw new Error('Invalid threshold');
        }
        else
        {
            const result: Uint8Array[] = Array.from({ length: shares }, (_, i) => new Uint8Array(secret.length + 1).fill(i + 1, 0, 1));
            for (let byteIndex = 0; byteIndex < secret.length; byteIndex++)
            {
                const coeffs = new Uint8Array(threshold);
                coeffs[0] = secret[byteIndex];
                crypto.getRandomValues(coeffs.subarray(1));
                for (let s = 0; s < shares; ++s)
                {
                    result[s][byteIndex +1] = evaluate(Array.from(coeffs), s +1);
                }
            }
            return result;
        }
    }
};
const gfPow = (a: number, exp: number): number =>
{
    let result = 1;
    while(0 < exp)
    {
        if (exp & 1)
        {
            result = gfMul(result, a);
        }
        a = gfMul(a, a);
        exp >>= 1;
    }
    return result;
};
const gfInv = (a: number): number =>
{
    if (a === 0)
    {
        throw new Error('Cannot invert 0');
    }
    else
    {
        return gfPow(a, 254);
    }
};
const gfDiv = (a: number, b: number): number => gfMul(a, gfInv(b));
const interpolateAtZero = (points: { x: number; y: number }[]): number =>
{
    let result = 0;
    for (let i = 0; i < points.length; ++i)
    {
        let basis = 1;
        const { x: xi, y: yi } = points[i];
        for (let j = 0; j < points.length; ++j)
        {
            if (i === j)
            {
                continue;
            }
            else
            {
                const xj = points[j].x;
                const numerator = xj;
                const denominator = xi ^ xj;
                basis = gfMul(basis, gfDiv(numerator, denominator));
            }
        }
        result ^= gfMul(yi, basis);
    }
    return result;
};
export const restoreByShamir = (shares: Uint8Array[]): Uint8Array =>
{
    if (shares.length < 2)
    {
        throw new Error('At least two shares are required');
    }
    const shareLength = shares[0].length;
    if (shareLength < 2)
    {
        throw new Error('Invalid share format');
    }
    for (const share of shares)
    {
        if (share.length !== shareLength)
        {
            throw new Error('All shares must have the same length');
        }
    }
    const secretLength = shareLength - 1;
    const secret = new Uint8Array(secretLength);
    for (let byteIndex = 0; byteIndex < secretLength; ++byteIndex)
    {
        const points = shares.map(share => ({ x: share[0], y: share[byteIndex +1], }));
        secret[byteIndex] = interpolateAtZero(points);
    }
    return secret;
};
export const isSameBinary = (a: Uint8Array, b: Uint8Array): boolean =>
{
    if (a.length !== b.length)
    {
        return false;
    }
    else
    {
        for (let i = 0; i < a.length; i++)
        {
            if (a[i] !== b[i])
            {
                return false;
            }
        }
        return true;
    }
};
export const makeFormat3 = (sourceDataId: string, alogorithmSymbol: "|" | "/", shareIndex: number, threshold: number, coreData: Uint8Array): Uint8Array =>
{
    const result = new TextEncoder().encode(`TTT:${makeChecksum(coreData)}:${sourceDataId}:${shareIndex}${alogorithmSymbol}${threshold}:`);
    result.set(coreData, result.length - coreData.length);
    const end = new TextEncoder().encode(':END');
    result.set(end, result.length - end.length);
    return result;
};
interface Format3
{
    checksum: string;
    sourceDataId: string;
    alogorithmSymbol: "|" | "/"
    shareIndex: number;
    threshold: number;
    coreData: Uint8Array;
};
export const parseFormat3 = (data: Uint8Array): Format3 =>
{
    const text = new TextDecoder().decode(data);
    const match = text.match(/^TTT:([0-9a-fA-F]+):([^:]+):(\d+)([|\/])(\d+):/);
    if (!match)
    {
        throw new Error('Invalid format');
    }
    const [, checksum, sourceDataId, shareIndex, alogorithmSymbol, threshold] = match;
    const coreDataStart = match[0].length;
    const coreDataEnd = text.indexOf(':END', coreDataStart);
    if (coreDataEnd === -1)
    {
        throw new Error('Invalid format: missing :END');
    }
    const coreData = data.slice(coreDataStart, coreDataEnd);
    return {
        checksum,
        sourceDataId,
        alogorithmSymbol: alogorithmSymbol as "|" | "/",
        shareIndex: parseInt(shareIndex, 10),
        threshold: parseInt(threshold, 10),
        coreData,
    };
};
export const isValidFormat3 = async (format3: Format3): Promise<boolean> =>
{
    try
    {
        if (await makeChecksum(format3.coreData) !== format3.checksum)
        {
            console.error('Invalid checksum');
            return false;
        }
        if (config.sourceDataIdLength !== format3.sourceDataId.length)
        {
            console.error('Invalid sourceDataId length');
            return false;
        }
        if (format3.shareIndex < 0)
        {
            console.error('Invalid share index');
            return false;
        }
        if (format3.threshold < 2 || 10 < format3.threshold)
        {
            console.error('Invalid threshold');
            return false;
        }
        if (["|", "/"].indexOf(format3.alogorithmSymbol) < 0)
        {
            console.error('Invalid algorithm symbol');
            return false;
        }
        return true;
    }
    catch
    {
        return false;
    }
};
export const format3ToFormat4 = (format3: Uint8Array): string =>
    binaryToBase64(format3);
export const format4ToFormat3 = (format4: string): Uint8Array =>
    base64ToBinary(format4);
export const format4ToDistributedData = (format4: string): string =>
{
    const unit = config.distributedDataMaxLineLength;
    let result = '';
    for (let i = 0; i < format4.length; i += unit)
    {
        result += format4.slice(i, i +unit) + config.distributedDataLineEnding;
    }
    return result;
};
export const distributedDataToFormat4 = (distributedData: string): string =>
    distributedData.replace(new RegExp(/\s+/g, 'g'), '');
export const isDistributedDataText = async (data: string): Promise<boolean> =>
{
    try
    {
        const format4 = distributedDataToFormat4(data);
        const format3 = format4ToFormat3(format4);
        return await isDistributedDataFile(format3);
    }
    catch
    {
        return false;
    }
};
export const isDistributedDataFile = async (data: Uint8Array): Promise<boolean> =>
{
    try
    {
        return await isValidFormat3(parseFormat3(data));
    }
    catch
    {
        return false;
    }
};
export const distributeText = async (secret: string, shares: number, threshold: number): Promise<string[]> =>
{
    if (shares < 2)
    {
        throw new Error('At least two shares are required');
    }
    else
    {
        if (threshold < 2 || shares < threshold)
        {
            throw new Error('Invalid threshold');
        }
        else
        {
            const format1 = await textToFormat1(secret);
            const format2 = await format1ToFormat2(format1);
            const sourceDataId = await makeSourceDataID(format2);
            const distributedCoreData = shares === threshold ?
                distributeByXor(format2, shares):
                distributeByShamir(format2, shares, threshold);
            const alogorithmSymbol = shares === threshold ? "|" : "/";
            const format3Shares = distributedCoreData.map((i, ix) => makeFormat3(sourceDataId, alogorithmSymbol, ix, threshold, i));
            const format4Shares = format3Shares.map(format3ToFormat4);
            const distributedDataShares = format4Shares.map(format4ToDistributedData);
            return distributedDataShares;
        }
    }
};
export const isValidDistributedTextShares = async (data: string[]): Promise<boolean> =>
{
    try
    {
        return await isValidDistributedFileShares(data.map(distributedDataToFormat4).map(format4ToFormat3));
    }
    catch
    {
        return false;
    }
};
export const distributeFile = async (filename: string, secret: Uint8Array, shares: number, threshold: number): Promise<Uint8Array[]> =>
{
    if (shares < 2)
    {
        throw new Error('At least two shares are required');
    }
    else
    {
        if (threshold < 2 || shares < threshold)
        {
            throw new Error('Invalid threshold');
        }
        else
        {
            const format1 = await fileToFormat1(filename, secret);
            const format2 = await format1ToFormat2(format1);
            const sourceDataId = await makeSourceDataID(format2);
            const distributedCoreData = shares === threshold ?
                distributeByXor(format2, shares):
                distributeByShamir(format2, shares, threshold);
            const alogorithmSymbol = shares === threshold ? "|" : "/";
            const format3Shares = distributedCoreData.map((i, ix) => makeFormat3(sourceDataId, alogorithmSymbol, ix, threshold, i));
            return format3Shares;
        }
    }
};
export const isValidDistributedFileShares = async (data: Uint8Array[]): Promise<boolean> =>
{
    try
    {
        const format3Shares = data.map(parseFormat3);
        for (const share of format3Shares)
        {
            if ( ! await isValidFormat3(share))
            {
                return false;
            }
            if (format3Shares[0].sourceDataId !== share.sourceDataId)
            {
                return false;
            }
            if (format3Shares[0].alogorithmSymbol !== share.alogorithmSymbol)
            {
                return false;
            }
            if (format3Shares[0].threshold !== share.threshold)
            {
                return false;
            }
            if (1 !== format3Shares.filter(s => s.shareIndex === share.shareIndex).length)
            {
                return false;
            }
        }
        return true;
    }
    catch
    {
        return false;
    }
};
