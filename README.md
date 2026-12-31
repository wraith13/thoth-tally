# Thoth Tally

This web app is a tool for securely sharing sensitive information such as passwords and keys. It performs transformations and distributions that cannot be reverted to the original information individually, and then recovers them. By sending the distributed information through separate channels, the risk of information leakage is greatly reduced.

## ▶️ Live Site

<p align="center" style="padding:1rem;">
<a href="https://wraith13.github.io/smart-rule/">
<img src="./play-now-button.svg" alt="Open live site" width="240" height="48"/><br/>
https://wraith13.github.io/smart-rule/
</a>
</p>

> [!WARNING]
> UNDERCONSTRUCTION

## 🎯 Feature

- ✅ Full offline support for all features except weather display (weather requires an Internet connection)
- ✅ For practical browser compatibility, everything that doesn't need to be split into a separate file is embedded in index.html. This reduces requests and enables very fast loading, so the single index.html file provides nearly all functionality with minimal issues.
- ✅ Multi-language support: English(en), 日本語(ja)

## 🛠️ How to build

### Prerequisites

- Git
- Node.js (version 16 or higher recommended)
- npm (Node Package Manager)

### Steps

1. Install dependencies:
   ```sh
   git submodule update --recursive --merge --init
   npm install
   ```
2. Build the project:
   ```sh
   npm run-script "build all"
   ```

More information: see [`./BUILD.md`](./BUILD.md#build-commands)

## 📁 Files

Detailed file reference: [FILES.md](./FILES.md)

- [Template files](./FILES.md#template-files)
- [Source files](./FILES.md#source-files)
- [Generated files (do not edit)](./FILES.md#generated-files-do-not-edit)
- [Runtime files](./FILES.md#runtime-files)
- [Other](./FILES.md#other)

## 🗣️ How to add a supported language

Create a JSON file for the language you want by copying one of the existing language JSON files in the [`./resouce/lang/`](./resouce/lang/) directory, then run the build. The Web Manifest, README.md, and other necessary files will be generated automatically and the language will be added.

## 🌐 How to publish

1. Fork [this repository](https://github.com/wraith13/web-media-player/) on GitHub.
2. Go `Settings`(→`Options`)→`GitHub Pages` or `Pages`, select `master` branch and `/(root)` folder from drop down list, and click `Save`.

## 💪 Powered by

- [build.js](https://github.com/wraith13/build.js)
- [evil-commonjs](https://github.com/wraith13/evil-commonjs)

## ⚖️ License

[Boost Software License](./LICENSE_1_0.txt)
