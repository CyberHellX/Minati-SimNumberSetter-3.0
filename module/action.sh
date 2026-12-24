#!/system/bin/sh
# Minati SIMNumberSetter - Manager Action Button
# Developer: https://t.me/ProfessorMinat
# Channel:   https://t.me/CyberHellMinati

MODDIR="${0%/*}"
SCRIPT="$MODDIR/bin/minati_sim.sh"
CHANNEL_URL="https://t.me/CyberHellMinati"
DEV_URL="https://t.me/ProfessorMinat"

echo "=========================================="
echo "     Minati SIMNumberSetter v2.0"
echo "=========================================="
echo "Developer : $DEV_URL"
echo "Channel   : $CHANNEL_URL"
echo "------------------------------------------"

if [ -x "$SCRIPT" ]; then
  echo "Current Device & SIM Status:"
  sh "$SCRIPT" status-text
else
  echo "Helper script missing: $SCRIPT"
fi

echo "------------------------------------------"
echo "Opening Telegram channel..."
am start --user 0 -a android.intent.action.VIEW -d "$CHANNEL_URL" >/dev/null 2>&1 || \
  am start -a android.intent.action.VIEW -d "$CHANNEL_URL" >/dev/null 2>&1 || true
echo "Open WebUI in ReSukiSU to edit SIM numbers."
