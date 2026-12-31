import * as localeMaster from "@locale-master";
import * as Locale from "./locale";
// import * as UI from "./ui";
// import * as Command from "./command";
// import * as Event from "./event";
import config from "@resource/config.json";
console.log("🚀 Thoth Tally build script");
const app =
{
    localeMaster,
    Locale,
    // UI,
    // Command,
    // Event,
    config,
};
(window as any).app = { };
for (const key of Object.keys(app) as (keyof typeof app)[])
{
    (window as any).app[key] = app[key];
}
// UI.initialize();
// Command.initialize();
// Event.initialize();
Locale.setLocale("Auto", new URLSearchParams(window.location.search).get("lang") ?? undefined);
Locale.update();