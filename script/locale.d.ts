export declare const master: {
    en: {
        "lang-label": string;
        "lang-direction": string;
        "lang-colon-suffix": string;
        description: string;
        Auto: string;
        language: string;
        "noscript-message": string;
        "about-this": string;
        "primary-input-placeholder": string;
        "Select File": string;
        "Number required for restoration": string;
        "Dispersed numbers": string;
        Distribute: string;
        Reset: string;
    };
    ja: {
        "lang-label": string;
        "lang-direction": string;
        "lang-colon-suffix": string;
        description: string;
        Auto: string;
        language: string;
        "noscript-message": string;
        "about-this": string;
        "primary-input-placeholder": string;
        "Select File": string;
        "Number required for restoration": string;
        "Dispersed numbers": string;
        Distribute: string;
        Reset: string;
    };
};
export type LanguageTable = string | ({
    [key in Language]?: string;
} & {
    en: string;
});
export type Label = (keyof (typeof master[keyof typeof master])) | "";
export type Language = string & keyof typeof master;
export declare const lookupValue: <T>(list: T[], value: T) => T | undefined;
export declare const getLocale: () => Language;
export declare const setLocale: (locale?: Language | "Auto", urlLocale?: string) => void;
export declare const getDirection: (l?: Language) => "ltr" | "rtl";
export declare const isRtl: (l?: Language) => boolean;
export declare const isLtr: (l?: Language) => boolean;
export declare const toRtl: (text: string, f?: boolean) => string;
export declare const getColonSuffix: (l?: Language) => string;
export declare const map: (key: Label, l?: Language) => string;
export declare const resolve: <T>(table: Extract<T, null | undefined> | string | Exclude<LanguageTable, string>, l?: Language) => Extract<T, null | undefined> | string;
export declare const getLocaleList: () => (Language | "Auto")[];
export declare const label: (key: Label, modifier?: (text: string) => string) => { [key in Language]?: string; } & {
    en: string;
};
export declare const update: () => void;
