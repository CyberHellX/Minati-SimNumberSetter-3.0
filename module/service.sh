#!/system/bin/sh
# Minati SIMNumberSetter - Boot Service
# Developer: https://t.me/ProfessorMinat
# Channel:   https://t.me/CyberHellMinati

MODDIR="${0%/*}"
SCRIPT="$MODDIR/bin/minati_sim.sh"
LOG="$MODDIR/boot.log"

# Wait for Android boot completion
while [ "$(getprop sys.boot_completed)" != "1" ]; do
  sleep 2
done

# Give telephony / SIM subsystem time to initialize
TRIES=0
while [ "$TRIES" -lt 20 ]; do
  SIM_STATE="$(getprop gsm.sim.state)"
  case "$SIM_STATE" in
    *READY*|*LOADED*)
      break
      ;;
  esac
  sleep 3
  TRIES=$((TRIES + 1))
done

# Small extra settle delay
sleep 3

if [ -x "$SCRIPT" ]; then
  {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] Checking auto-apply config..."
    sh "$SCRIPT" apply-config
  } >> "$LOG" 2>&1
  if [ -f "$LOG" ] && [ "$(wc -l < "$LOG" 2>/dev/null || echo 0)" -gt 200 ]; then
    tail -n 100 "$LOG" > "${LOG}.tmp" && mv -f "${LOG}.tmp" "$LOG"
  fi
fi
