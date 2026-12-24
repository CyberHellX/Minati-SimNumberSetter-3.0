#!/system/bin/sh
# Minati SIMNumberSetter - Uninstall cleanup
MODDIR="${0%/*}"
rm -f "$MODDIR/boot.log" 2>/dev/null || true
