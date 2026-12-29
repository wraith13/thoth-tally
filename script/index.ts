// import * as Locale from "./locale";
// import * as UI from "./ui";
// import * as Command from "./command";
// import * as Event from "./event";
import config from "@resource/config.json";
console.log("🚀 Thoth Tally build script");
const global =
{
    // Locale,
    // UI,
    // Command,
    // Event,
    config,
};
for (const key of Object.keys(global) as (keyof typeof global)[])
{
    (window as any)[key] = global[key];
}
// UI.initialize();
// Command.initialize();
// Event.initialize();
