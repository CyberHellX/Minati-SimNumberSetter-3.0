#!/system/bin/sh
# Minati SIMNumberSetter v3.0 - Installer (Android 12 - 16)
# Supports: ReSukiSU, KernelSU, KernelSU Next, APatch, Magisk
# Zygisk:   ReZygisk, ZygiskNext, NeoZygisk, Magisk Zygisk
# Developer: https://t.me/ProfessorMinat
# Channel:   https://t.me/CyberHellMinati

MOD_ID="minati_simnumbersetter"
OLD_MODDIR="/data/adb/modules/$MOD_ID"
DEV_URL="https://t.me/ProfessorMinat"
CHANNEL_URL="https://t.me/CyberHellMinati"

ui_print "********************************************"
ui_print "      Minati SIMNumberSetter v3.0 Zygisk    "
ui_print "  Android 12-16 | ReSukiSU / KSU / KSU Next "
ui_print "--------------------------------------------"
ui_print " Developer : $DEV_URL"
ui_print " Channel   : $CHANNEL_URL"
ui_print "********************************************"

SDK="$(getprop ro.build.version.sdk)"
REL="$(getprop ro.build.version.release)"
ABI="$(getprop ro.product.cpu.abi)"
ui_print "- Android $REL (API $SDK) | ABI: $ABI"

if [ -n "$SDK" ] && [ "$SDK" -lt 31 ]; then
  abort "! Android 12 (API 31) or higher is required. Found API $SDK."
fi

if [ -n "$SDK" ] && [ "$SDK" -gt 36 ]; then
  ui_print "! Warning: API $SDK is newer than tested Android 16 (API 36). Proceeding."
fi

# Detect root manager
if [ "$KSU_NEXT" = "true" ] || [ -f /data/adb/ksu/.ksun ] || grep -qi "next" /data/adb/ksu/bin/ksud 2>/dev/null; then
  ui_print "- Root Manager: KernelSU Next"
elif [ "$RESUKISU" = "true" ] || [ -f /data/adb/ksu/.resukisu ]; then
  ui_print "- Root Manager: ReSukiSU"
elif [ "$KSU" = "true" ] || [ -d /data/adb/ksu ]; then
  ui_print "- Root Manager: ReSukiSU / KernelSU"
elif [ "$APATCH" = "true" ] || [ -d /data/adb/ap ]; then
  ui_print "- Root Manager: APatch"
elif [ -d /data/adb/magisk ]; then
  ui_print "- Root Manager: Magisk (use KsuWebUIStandalone / MMRL for WebUI)"
fi

# Check Zygisk provider
if [ -d /data/adb/modules/rezygisk ]; then
  ui_print "- Zygisk Provider: ReZygisk detected"
elif [ -d /data/adb/modules/zygisksu ]; then
  ui_print "- Zygisk Provider: ZygiskNext detected"
elif [ -d /data/adb/modules/neozygisk ]; then
  ui_print "- Zygisk Provider: NeoZygisk detected"
elif [ -d /data/adb/magisk ]; then
  ui_print "- Zygisk Provider: Ensure Zygisk is enabled in Magisk settings"
else
  ui_print "! Note: Install ReZygisk or ZygiskNext for Hardware EF_MSISDN mode."
  ui_print "  (Bundled sqlite3 telephony.db mode still works without Zygisk!)"
fi

# Preserve config and backups across upgrades
mkdir -p "$MODPATH/backups"
if [ -f "$OLD_MODDIR/config.conf" ]; then
  ui_print "- Preserving existing config.conf"
  cp -f "$OLD_MODDIR/config.conf" "$MODPATH/config.conf"
fi
if [ -d "$OLD_MODDIR/backups" ]; then
  ui_print "- Preserving existing telephony.db backups"
  cp -af "$OLD_MODDIR/backups/." "$MODPATH/backups/" 2>/dev/null || true
fi

if [ ! -f "$MODPATH/config.conf" ]; then
  cat > "$MODPATH/config.conf" <<'EOF'
# Minati SIMNumberSetter v3.0 Configuration
AUTO_APPLY=0
HW_AUTO_APPLY=0
SIM1_SUB_ID=
SIM1_NUMBER=
SIM1_NAME=
SIM2_SUB_ID=
SIM2_NUMBER=
SIM2_NAME=
EOF
fi

# Set permissions
ui_print "- Setting permissions"
set_perm_recursive "$MODPATH" 0 0 0755 0644
set_perm "$MODPATH/service.sh" 0 0 0755
set_perm "$MODPATH/action.sh" 0 0 0755
set_perm "$MODPATH/uninstall.sh" 0 0 0755
set_perm "$MODPATH/bin/minati_sim.sh" 0 0 0755
[ -f "$MODPATH/bin/arm64-v8a/sqlite3" ] && set_perm "$MODPATH/bin/arm64-v8a/sqlite3" 0 0 0755
[ -f "$MODPATH/bin/armeabi-v7a/sqlite3" ] && set_perm "$MODPATH/bin/armeabi-v7a/sqlite3" 0 0 0755
[ -d "$MODPATH/zygisk" ] && set_perm_recursive "$MODPATH/zygisk" 0 0 0755 0644
set_perm_recursive "$MODPATH/webroot" 0 0 0755 0644

# Check Zygisk binaries & bundled sqlite3
if [ -f "$MODPATH/zygisk/arm64-v8a.so" ] || [ -f "$MODPATH/zygisk/armeabi-v7a.so" ]; then
  ui_print "- Zygisk native libraries bundled (Dual-SIM EF_MSISDN enabled)"
fi
if [ -x "$MODPATH/bin/arm64-v8a/sqlite3" ] || [ -x "$MODPATH/bin/armeabi-v7a/sqlite3" ]; then
  ui_print "- Bundled sqlite3 binary ready (zero extra module needed)"
fi

# Automatically open Telegram channel during flash (non-fatal)
ui_print "- Opening Telegram channel: $CHANNEL_URL"
am start --user 0 -a android.intent.action.VIEW -d "$CHANNEL_URL" >/dev/null 2>&1 || \
  /system/bin/am start --user 0 -a android.intent.action.VIEW -d "$CHANNEL_URL" >/dev/null 2>&1 || \
  am start -a android.intent.action.VIEW -d "$CHANNEL_URL" >/dev/null 2>&1 || \
  ui_print "- Open manually: $CHANNEL_URL"

ui_print "********************************************"
ui_print " Installed! Reboot device, then open WebUI"
ui_print " in ReSukiSU / KernelSU / KSU Next."
ui_print "********************************************"
