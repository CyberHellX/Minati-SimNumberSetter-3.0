# Minati SIMNumberSetter v3.0 (Zygisk + WebUI)

Dual-engine SIM subscriber number (MSISDN) & display name manager for **Android 12–16 (API 31–36)**.

Works on **ReSukiSU**, **KernelSU**, **KernelSU Next**, **APatch**, and **Magisk** (with **ReZygisk / ZygiskNext / NeoZygisk / Magisk Zygisk**).

- **Developer:** [@ProfessorMinat](https://t.me/ProfessorMinat)
- **Join Telegram Channel:** [@CyberHellMinati](https://t.me/CyberHellMinati)

## Features

1. **Native Zygisk API v4 Engine (`com.android.phone` only)**
   - Uses `PhoneFactory.getPhone(slot)` for **Dual-SIM (Slot 1 & Slot 2)** hardware **`EF_MSISDN`** read/write via `setLine1Number()`.
   - Communicates via a private **root companion daemon** (`REGISTER_ZYGISK_COMPANION`) to avoid SELinux denials.
   - Immediately calls `DLCLOSE_MODULE_LIBRARY` on every other process (zero overhead on apps).
2. **Bundled SQLite3 (`telephony.db` Engine)**
   - GitHub Actions compiles official SQLite amalgamation (`sqlite3` CLI) for `arm64-v8a` & `armeabi-v7a` right into the zip — zero extra `sqlite3` module required.
   - Updates `number`, `phone_number_source_carrier`, `phone_number_source_uicc`, and `display_name` with automatic WAL checkpoint, `radio:radio` ownership, SELinux `radio_data_file` preservation, backup, and 1-tap restore.
3. **Full WebUI (`webroot/index.html`)**
   - **Save Both (SIM + DB)**, **Write Hardware SIM**, **DB Only**, **Save Name**, **Clear**.
   - **Auto-Apply DB on Boot** (`service.sh`) and **Auto-Apply SIM EF_MSISDN (Zygisk)** toggles.
   - Dark/Light mode, `config.conf` export, telephony reload, live Zygisk hook status, and top/bottom clickable Telegram links.
4. **Auto Telegram Redirect on Flash**
   - `customize.sh` opens `https://t.me/CyberHellMinati` via `am start --user 0` during installation (non-fatal fallback).

## Build with GitHub Actions

1. Push this repository (including `.github/workflows/build.yml` and `module/`) to GitHub.
2. Go to the **Actions** tab → **Build Minati SIMNumberSetter (Zygisk + WebUI)**.
3. Download the compiled **`Minati_SIMNumberSetter_v3.0_Zygisk.zip`** artifact (or push a tag like `v3.0` to auto-publish a GitHub Release).
4. Flash in **ReSukiSU / KernelSU / KernelSU Next / APatch / Magisk** (enable **ReZygisk** or **ZygiskNext** for hardware EF_MSISDN mode), reboot, and open the WebUI.

*On Magisk, open the WebUI via KsuWebUIStandalone or MMRL.*

## Credits & License

Inspired by [KieronQuinn/SIMNumberSetter](https://github.com/KieronQuinn/SIMNumberSetter). Licensed under GPLv3.
