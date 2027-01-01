import * as SecretShare from "./secretshare";
import * as localeMaster from "@locale-master";
import * as Locale from "./locale";
import * as UI from "./ui";
import * as Event from "./event";
import config from "@resource/config.json";
console.log("🚀 Thoth Tally build script");
const app =
{
    SecretShare,
    localeMaster,
    Locale,
    UI,
    Event,
    config,
};
(window as any).app = { };
for (const key of Object.keys(app) as (keyof typeof app)[])
{
    (window as any).app[key] = app[key];
}
Event.initialize();
Locale.setLocale("Auto", new URLSearchParams(window.location.search).get("lang") ?? undefined);
Locale.update();