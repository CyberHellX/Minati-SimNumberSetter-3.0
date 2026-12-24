#!/system/bin/sh
# Minati SIMNumberSetter - Root Backend Helper (Android 12 - 16)
# Works on ReSukiSU, KernelSU, APatch, and Magisk (with sqlite3)
# Developer: https://t.me/ProfessorMinat
# Channel:   https://t.me/CyberHellMinati

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
MODDIR="$(CDPATH= cd -- "$SCRIPT_DIR/.." && pwd)"
CONFIG="$MODDIR/config.conf"
BACKUP_DIR="$MODDIR/backups"
MAX_BACKUPS=10
US="$(printf '\037')"
mkdir -p "$BACKUP_DIR"

find_sqlite() {
  ABI="$(getprop ro.product.cpu.abi)"
  case "$ABI" in
    arm64-v8a*)
      [ -x "$MODDIR/bin/arm64-v8a/sqlite3" ] && { printf '%s' "$MODDIR/bin/arm64-v8a/sqlite3"; return 0; }
      ;;
    armeabi-v7a*|armeabi*)
      [ -x "$MODDIR/bin/armeabi-v7a/sqlite3" ] && { printf '%s' "$MODDIR/bin/armeabi-v7a/sqlite3"; return 0; }
      ;;
  esac
  for bin in \
    "$MODDIR/bin/arm64-v8a/sqlite3" \
    "$MODDIR/bin/armeabi-v7a/sqlite3" \
    "$(command -v sqlite3 2>/dev/null)" \
    "/data/adb/ksu/bin/sqlite3" \
    "/data/adb/ap/bin/sqlite3" \
    "/data/adb/magisk/sqlite3" \
    "/data/adb/modules/sqlite3/system/bin/sqlite3" \
    "/data/adb/modules/sqlite3/system/xbin/sqlite3" \
    "/system/bin/sqlite3" \
    "/system/xbin/sqlite3" \
    "/data/data/com.termux/files/usr/bin/sqlite3"; do
    if [ -n "$bin" ] && [ -x "$bin" ]; then
      printf '%s' "$bin"
      return 0
    fi
  done
  return 1
}

find_db() {
  for p in \
    "/data/user_de/0/com.android.providers.telephony/databases/telephony.db" \
    "/data/data/com.android.providers.telephony/databases/telephony.db"; do
    if [ -f "$p" ]; then
      printf '%s' "$p"
      return 0
    fi
  done
  return 1
}

detect_manager() {
  if [ "$RESUKISU" = "true" ] || [ -f /data/adb/ksu/.resukisu ]; then
    printf 'ReSukiSU'
  elif [ "$KSU" = "true" ] || [ -d /data/adb/ksu ]; then
    printf 'ReSukiSU / KernelSU'
  elif [ "$APATCH" = "true" ] || [ -d /data/adb/ap ]; then
    printf 'APatch'
  elif [ -d /data/adb/magisk ]; then
    printf 'Magisk'
  else
    printf 'Root Shell'
  fi
}

json_escape() {
  printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g; s/	/\\t/g' | tr '\r\n' '  '
}

sanitize_number() {
  printf '%s' "$1" | tr -cd '0-9+' | cut -c1-20
}

sanitize_id() {
  printf '%s' "$1" | tr -cd '0-9'
}

sanitize_name() {
  printf '%s' "$1" | tr -d "';\`\$\\\r\n|" | cut -c1-32
}

has_column() {
  SQLITE="$1"
  DB="$2"
  COL="$3"
  "$SQLITE" -noheader "$DB" "PRAGMA table_info(siminfo);" 2>/dev/null | cut -d'|' -f2 | grep -qx "$COL"
}

restore_db_ownership() {
  DB="$1"
  ORIG_OWNER="$2"
  ORIG_CTX="$3"
  # Ensure com.android.providers.telephony / radio can always read & write the DB
  if [ -n "$ORIG_OWNER" ]; then
    chown "$ORIG_OWNER" "$DB" 2>/dev/null || chown radio:radio "$DB" 2>/dev/null || true
  else
    chown radio:radio "$DB" 2>/dev/null || true
  fi
  chmod 0660 "$DB" 2>/dev/null || true
  if [ -n "$ORIG_CTX" ]; then
    chcon "$ORIG_CTX" "$DB" 2>/dev/null || chcon u:object_r:radio_data_file:s0 "$DB" 2>/dev/null || true
  else
    chcon u:object_r:radio_data_file:s0 "$DB" 2>/dev/null || true
  fi
}

get_db_owner() {
  stat -c '%u:%g' "$1" 2>/dev/null || printf ''
}

get_db_ctx() {
  ls -Z "$1" 2>/dev/null | awk '{print $1}' | grep -E '^u:' || printf ''
}

prune_backups() {
  COUNT=0
  for f in $(ls -1t "$BACKUP_DIR"/telephony_*.db 2>/dev/null); do
    COUNT=$((COUNT + 1))
    if [ "$COUNT" -gt "$MAX_BACKUPS" ]; then
      rm -f "$f" 2>/dev/null || true
    fi
  done
}

backup_db() {
  DB="$(find_db)" || return 1
  SQLITE="$(find_sqlite 2>/dev/null || true)"
  TS="$(date '+%Y%m%d_%H%M%S')"
  DEST="$BACKUP_DIR/telephony_${TS}.db"
  [ -e "$DEST" ] && DEST="$BACKUP_DIR/telephony_${TS}_$$.db"

  if [ -n "$SQLITE" ]; then
    # Flush WAL pages into the main DB so the snapshot is consistent
    "$SQLITE" "$DB" "PRAGMA wal_checkpoint(TRUNCATE);" >/dev/null 2>&1 || true
    if "$SQLITE" "$DB" ".backup '$DEST'" >/dev/null 2>&1 && [ -s "$DEST" ]; then
      chmod 0600 "$DEST" 2>/dev/null || true
      prune_backups
      printf '%s' "$DEST"
      return 0
    fi
  fi

  cp -f "$DB" "$DEST" || return 1
  chmod 0600 "$DEST" 2>/dev/null || true
  prune_backups
  printf '%s' "$DEST"
}

cmd_info() {
  ANDROID_VER="$(getprop ro.build.version.release)"
  SDK="$(getprop ro.build.version.sdk)"
  MODEL="$(getprop ro.product.model)"
  BRAND="$(getprop ro.product.brand)"
  OPERATOR="$(getprop gsm.operator.alpha)"
  SIM_STATE="$(getprop gsm.sim.state)"
  MGR="$(detect_manager)"
  SQLITE="$(find_sqlite 2>/dev/null || true)"
  DB="$(find_db 2>/dev/null || true)"
  HW_AUTO_APPLY="0"
  if [ -f "$CONFIG" ]; then
    AUTO_APPLY="$(grep '^AUTO_APPLY=' "$CONFIG" | head -n1 | cut -d'=' -f2 | tr -cd '01')"
    [ -z "$AUTO_APPLY" ] && AUTO_APPLY="0"
    HW_AUTO_APPLY="$(grep '^HW_AUTO_APPLY=' "$CONFIG" | head -n1 | cut -d'=' -f2 | tr -cd '01')"
    [ -z "$HW_AUTO_APPLY" ] && HW_AUTO_APPLY="0"
  fi
  HAS_ZYGISK_SO="false"
  if [ -f "$MODDIR/zygisk/arm64-v8a.so" ] || [ -f "$MODDIR/zygisk/armeabi-v7a.so" ]; then
    HAS_ZYGISK_SO="true"
  fi
  HAS_CARRIER_COL="false"
  HAS_UICC_COL="false"
  HAS_IMS_COL="false"
  DB_CTX=""
  DB_OWNER=""
  if [ -n "$DB" ]; then
    DB_CTX="$(get_db_ctx "$DB")"
    DB_OWNER="$(get_db_owner "$DB")"
  fi
  if [ -n "$SQLITE" ] && [ -n "$DB" ]; then
    has_column "$SQLITE" "$DB" "phone_number_source_carrier" && HAS_CARRIER_COL="true"
    has_column "$SQLITE" "$DB" "phone_number_source_uicc" && HAS_UICC_COL="true"
    has_column "$SQLITE" "$DB" "phone_number_source_ims" && HAS_IMS_COL="true"
  fi
  printf '{"android":"%s","sdk":"%s","model":"%s","brand":"%s","manager":"%s","operator":"%s","simState":"%s","sqlite":"%s","dbPath":"%s","dbOwner":"%s","dbCtx":"%s","autoApply":%s,"hwAutoApply":%s,"hasZygisk":%s,"schema":{"carrier":%s,"uicc":%s,"ims":%s}}\n' \
    "$(json_escape "$ANDROID_VER")" \
    "$(json_escape "$SDK")" \
    "$(json_escape "$MODEL")" \
    "$(json_escape "$BRAND")" \
    "$(json_escape "$MGR")" \
    "$(json_escape "$OPERATOR")" \
    "$(json_escape "$SIM_STATE")" \
    "$(json_escape "$SQLITE")" \
    "$(json_escape "$DB")" \
    "$(json_escape "$DB_OWNER")" \
    "$(json_escape "$DB_CTX")" \
    "$AUTO_APPLY" \
    "$HW_AUTO_APPLY" \
    "$HAS_ZYGISK_SO" \
    "$HAS_CARRIER_COL" \
    "$HAS_UICC_COL" \
    "$HAS_IMS_COL"
}

cmd_list() {
  SQLITE="$(find_sqlite)" || {
    printf '{"error":"sqlite3 binary not found. Install a sqlite3 Magisk/KSU module or Termux sqlite, then refresh.","sims":[]}\n'
    return 1
  }
  DB="$(find_db)" || {
    printf '{"error":"telephony.db not found on this device.","sims":[]}\n'
    return 1
  }

  C_NUM="IFNULL(number,'')"
  C_CAR="''"
  C_UICC="''"
  C_IMS="''"
  has_column "$SQLITE" "$DB" "phone_number_source_carrier" && C_CAR="IFNULL(phone_number_source_carrier,'')"
  has_column "$SQLITE" "$DB" "phone_number_source_uicc" && C_UICC="IFNULL(phone_number_source_uicc,'')"
  has_column "$SQLITE" "$DB" "phone_number_source_ims" && C_IMS="IFNULL(phone_number_source_ims,'')"

  # Append a trailing sentinel column so mksh never drops trailing empty fields
  SQL="SELECT _id, IFNULL(sim_id,-1), IFNULL(display_name,''), IFNULL(carrier_name,''), $C_NUM, $C_CAR, $C_UICC, $C_IMS, 'END' FROM siminfo ORDER BY CASE WHEN sim_id >= 0 THEN sim_id ELSE 99 END, _id;"
  RAW="$("$SQLITE" -noheader -separator "$US" "$DB" "$SQL" 2>/dev/null)" || {
    printf '{"error":"Failed to query siminfo table (DB may be locked or corrupt).","sims":[]}\n'
    return 1
  }

  printf '{"sims":['
  FIRST=1
  if [ -n "$RAW" ]; then
    OLD_IFS="$IFS"
    IFS='
'
    for row in $RAW; do
      [ -z "$row" ] && continue
      ID="$(printf '%s' "$row" | cut -d"$US" -f1)"
      SLOT="$(printf '%s' "$row" | cut -d"$US" -f2)"
      DNAME="$(printf '%s' "$row" | cut -d"$US" -f3)"
      CNAME="$(printf '%s' "$row" | cut -d"$US" -f4)"
      NUM="$(printf '%s' "$row" | cut -d"$US" -f5)"
      CAR="$(printf '%s' "$row" | cut -d"$US" -f6)"
      UICC="$(printf '%s' "$row" | cut -d"$US" -f7)"
      IMS="$(printf '%s' "$row" | cut -d"$US" -f8)"
      CLEAN_ID="$(sanitize_id "$ID")"
      [ -z "$CLEAN_ID" ] && continue
      [ "$FIRST" -eq 0 ] && printf ','
      FIRST=0
      printf '{"id":%s,"slot":%s,"displayName":"%s","carrierName":"%s","number":"%s","carrierSource":"%s","uiccSource":"%s","imsSource":"%s"}' \
        "$CLEAN_ID" \
        "${SLOT:--1}" \
        "$(json_escape "$DNAME")" \
        "$(json_escape "$CNAME")" \
        "$(json_escape "$NUM")" \
        "$(json_escape "$CAR")" \
        "$(json_escape "$UICC")" \
        "$(json_escape "$IMS")"
    done
    IFS="$OLD_IFS"
  fi
  printf ']}\n'
}

update_config_kv() {
  KEY="$1"
  VAL="$2"
  touch "$CONFIG"
  if grep -q "^${KEY}=" "$CONFIG"; then
    SAFE_VAL="$(printf '%s' "$VAL" | sed 's/[&|\\]/\\&/g')"
    sed -i "s|^${KEY}=.*|${KEY}=${SAFE_VAL}|" "$CONFIG"
  else
    printf '%s=%s\n' "$KEY" "$VAL" >> "$CONFIG"
  fi
}

cmd_set_number() {
  SUB_ID="$(sanitize_id "$1")"
  NUM="$(sanitize_number "$2")"
  SLOT_LABEL="$(sanitize_id "$3")"
  SKIP_BACKUP="$4"
  [ -z "$SUB_ID" ] && { printf '{"ok":false,"error":"Invalid subscription ID"}\n'; return 1; }

  SQLITE="$(find_sqlite)" || { printf '{"ok":false,"error":"sqlite3 binary not found"}\n'; return 1; }
  DB="$(find_db)" || { printf '{"ok":false,"error":"telephony.db not found"}\n'; return 1; }

  ORIG_OWNER="$(get_db_owner "$DB")"
  ORIG_CTX="$(get_db_ctx "$DB")"

  BKP_NAME=""
  if [ "$SKIP_BACKUP" != "nobackup" ]; then
    BKP="$(backup_db)" || { printf '{"ok":false,"error":"Failed to back up telephony.db"}\n'; return 1; }
    BKP_NAME="$(basename "$BKP")"
  fi

  SET_CLAUSE="number='$NUM'"
  if has_column "$SQLITE" "$DB" "phone_number_source_carrier"; then
    SET_CLAUSE="$SET_CLAUSE, phone_number_source_carrier='$NUM'"
  fi
  if has_column "$SQLITE" "$DB" "phone_number_source_uicc"; then
    SET_CLAUSE="$SET_CLAUSE, phone_number_source_uicc='$NUM'"
  fi

  "$SQLITE" "$DB" "PRAGMA busy_timeout=5000; UPDATE siminfo SET $SET_CLAUSE WHERE _id=$SUB_ID; PRAGMA wal_checkpoint(TRUNCATE);" >/dev/null 2>&1 || {
    printf '{"ok":false,"error":"SQLite update failed (telephony.db busy or read-only)"}\n'
    return 1
  }

  # Verify the write persisted
  CHECK_NUM="$("$SQLITE" -noheader "$DB" "SELECT IFNULL(number,'') FROM siminfo WHERE _id=$SUB_ID;" 2>/dev/null)"
  if [ "$CHECK_NUM" != "$NUM" ]; then
    printf '{"ok":false,"error":"Verification failed: row _id=%s did not update"}\n' "$SUB_ID"
    return 1
  fi

  restore_db_ownership "$DB" "$ORIG_OWNER" "$ORIG_CTX"

  if [ "$SLOT_LABEL" = "0" ]; then
    update_config_kv "SIM1_SUB_ID" "$SUB_ID"
    update_config_kv "SIM1_NUMBER" "$NUM"
  elif [ "$SLOT_LABEL" = "1" ]; then
    update_config_kv "SIM2_SUB_ID" "$SUB_ID"
    update_config_kv "SIM2_NUMBER" "$NUM"
  fi

  printf '{"ok":true,"id":%s,"number":"%s","backup":"%s"}\n' "$SUB_ID" "$(json_escape "$NUM")" "$(json_escape "$BKP_NAME")"
}

cmd_set_name() {
  SUB_ID="$(sanitize_id "$1")"
  DNAME="$(sanitize_name "$2")"
  SLOT_LABEL="$(sanitize_id "$3")"
  SKIP_BACKUP="$4"
  [ -z "$SUB_ID" ] && { printf '{"ok":false,"error":"Invalid subscription ID"}\n'; return 1; }
  [ -z "$DNAME" ] && { printf '{"ok":false,"error":"Display name cannot be empty"}\n'; return 1; }

  SQLITE="$(find_sqlite)" || { printf '{"ok":false,"error":"sqlite3 binary not found"}\n'; return 1; }
  DB="$(find_db)" || { printf '{"ok":false,"error":"telephony.db not found"}\n'; return 1; }

  ORIG_OWNER="$(get_db_owner "$DB")"
  ORIG_CTX="$(get_db_ctx "$DB")"

  if [ "$SKIP_BACKUP" != "nobackup" ]; then
    backup_db >/dev/null || true
  fi

  "$SQLITE" "$DB" "PRAGMA busy_timeout=5000; UPDATE siminfo SET display_name='$DNAME' WHERE _id=$SUB_ID; PRAGMA wal_checkpoint(TRUNCATE);" >/dev/null 2>&1 || {
    printf '{"ok":false,"error":"Failed to update display_name"}\n'
    return 1
  }

  restore_db_ownership "$DB" "$ORIG_OWNER" "$ORIG_CTX"

  if [ "$SLOT_LABEL" = "0" ]; then
    update_config_kv "SIM1_NAME" "$DNAME"
  elif [ "$SLOT_LABEL" = "1" ]; then
    update_config_kv "SIM2_NAME" "$DNAME"
  fi

  printf '{"ok":true,"id":%s,"displayName":"%s"}\n' "$SUB_ID" "$(json_escape "$DNAME")"
}

cmd_list_backups() {
  printf '{"backups":['
  FIRST=1
  for f in $(ls -1t "$BACKUP_DIR"/telephony_*.db 2>/dev/null); do
    [ -f "$f" ] || continue
    NAME="$(basename "$f")"
    SIZE="$(wc -c < "$f" 2>/dev/null | tr -d ' ')"
    [ "$FIRST" -eq 0 ] && printf ','
    FIRST=0
    printf '{"name":"%s","size":%s}' "$(json_escape "$NAME")" "${SIZE:-0}"
  done
  printf ']}\n'
}

cmd_backup_now() {
  BKP="$(backup_db)" || { printf '{"ok":false,"error":"Backup failed"}\n'; return 1; }
  printf '{"ok":true,"name":"%s"}\n' "$(json_escape "$(basename "$BKP")")"
}

cmd_restore() {
  FILE="$(basename "$1")"
  case "$FILE" in
    telephony_*.db) ;;
    *) printf '{"ok":false,"error":"Invalid backup filename"}\n'; return 1 ;;
  esac
  SRC="$BACKUP_DIR/$FILE"
  [ -f "$SRC" ] || { printf '{"ok":false,"error":"Backup not found"}\n'; return 1; }
  DB="$(find_db)" || { printf '{"ok":false,"error":"telephony.db not found"}\n'; return 1; }

  ORIG_OWNER="$(get_db_owner "$DB")"
  ORIG_CTX="$(get_db_ctx "$DB")"

  # Stop phone process briefly & remove stale WAL/SHM files so SQLite cannot replay old data
  am force-stop com.android.phone >/dev/null 2>&1 || killall com.android.phone >/dev/null 2>&1 || true
  rm -f "${DB}-wal" "${DB}-shm" "${DB}-journal" 2>/dev/null || true

  cp -f "$SRC" "$DB" || { printf '{"ok":false,"error":"Restore copy failed"}\n'; return 1; }
  restore_db_ownership "$DB" "$ORIG_OWNER" "$ORIG_CTX"
  # Also fix WAL/SHM parent dir if needed (never touch unrelated files)
  killall com.android.phone >/dev/null 2>&1 || true

  printf '{"ok":true,"restored":"%s"}\n' "$(json_escape "$FILE")"
}

cmd_set_auto() {
  VAL="$(printf '%s' "$1" | tr -cd '01')"
  [ -z "$VAL" ] && VAL="0"
  update_config_kv "AUTO_APPLY" "$VAL"
  printf '{"ok":true,"autoApply":%s}\n' "$VAL"
}

cmd_get_config() {
  if [ -f "$CONFIG" ]; then
    cat "$CONFIG"
  else
    printf 'AUTO_APPLY=0\n'
  fi
}

cmd_apply_config() {
  [ -f "$CONFIG" ] || { echo "No config.conf found"; return 0; }
  AUTO="$(grep '^AUTO_APPLY=' "$CONFIG" | head -n1 | cut -d'=' -f2 | tr -cd '01')"
  if [ "$AUTO" != "1" ]; then
    echo "Auto-apply disabled (AUTO_APPLY=$AUTO)."
    return 0
  fi

  SQLITE="$(find_sqlite)" || { echo "sqlite3 binary missing; skipping auto-apply."; return 1; }
  DB="$(find_db)" || { echo "telephony.db missing; skipping auto-apply."; return 1; }
  CHANGED=0

  for idx in 1 2; do
    SUB_ID="$(sanitize_id "$(grep "^SIM${idx}_SUB_ID=" "$CONFIG" | head -n1 | cut -d'=' -f2-)")"
    NUM="$(sanitize_number "$(grep "^SIM${idx}_NUMBER=" "$CONFIG" | head -n1 | cut -d'=' -f2-)")"
    NAME="$(sanitize_name "$(grep "^SIM${idx}_NAME=" "$CONFIG" | head -n1 | cut -d'=' -f2-)")"
    if [ -n "$SUB_ID" ] && [ -n "$NUM" ]; then
      CUR="$("$SQLITE" -noheader "$DB" "SELECT IFNULL(number,'') FROM siminfo WHERE _id=$SUB_ID;" 2>/dev/null)"
      if [ "$CUR" != "$NUM" ]; then
        echo "Applying SIM${idx} (_id=$SUB_ID) number=$NUM (was '$CUR')"
        cmd_set_number "$SUB_ID" "$NUM" "$((idx - 1))" nobackup
        CHANGED=1
      else
        echo "SIM${idx} (_id=$SUB_ID) number already matches '$NUM' — skipping"
      fi
    fi
    if [ -n "$SUB_ID" ] && [ -n "$NAME" ]; then
      CUR_N="$("$SQLITE" -noheader "$DB" "SELECT IFNULL(display_name,'') FROM siminfo WHERE _id=$SUB_ID;" 2>/dev/null)"
      if [ "$CUR_N" != "$NAME" ]; then
        echo "Applying SIM${idx} (_id=$SUB_ID) name=$NAME (was '$CUR_N')"
        cmd_set_name "$SUB_ID" "$NAME" "$((idx - 1))" nobackup
        CHANGED=1
      fi
    fi
  done

  if [ "$CHANGED" -eq 1 ]; then
    echo "Reloading com.android.phone so changes take effect..."
    killall com.android.phone >/dev/null 2>&1 || pkill -f com.android.phone >/dev/null 2>&1 || true
  fi
}

cmd_refresh_phone() {
  killall com.android.phone >/dev/null 2>&1 || pkill -f com.android.phone >/dev/null 2>&1 || true
  printf '{"ok":true,"message":"Requested com.android.phone reload"}\n'
}

cmd_open_url() {
  URL="$1"
  case "$URL" in
    https://t.me/*)
      am start --user 0 -a android.intent.action.VIEW -d "$URL" >/dev/null 2>&1 || \
        am start -a android.intent.action.VIEW -d "$URL" >/dev/null 2>&1 || true
      printf '{"ok":true}\n'
      ;;
    *)
      printf '{"ok":false,"error":"Blocked URL"}\n'
      return 1
      ;;
  esac
}

cmd_status_text() {
  echo "Android  : $(getprop ro.build.version.release) (API $(getprop ro.build.version.sdk))"
  echo "Device   : $(getprop ro.product.brand) $(getprop ro.product.model)"
  echo "Manager  : $(detect_manager)"
  echo "SIMs     : $(getprop gsm.operator.alpha) ($(getprop gsm.sim.state))"
  SQLITE="$(find_sqlite 2>/dev/null || echo 'MISSING (install sqlite3 binary/module)')"
  DB="$(find_db 2>/dev/null || echo 'NOT FOUND')"
  echo "sqlite3  : $SQLITE"
  echo "Database : $DB"
  if [ -f "$DB" ]; then
    echo "DB Owner : $(get_db_owner "$DB") | SELinux: $(get_db_ctx "$DB")"
  fi
}

cmd_zygisk_status() {
  STATE_FILE="$MODDIR/zygisk_state.json"
  if [ -f "$STATE_FILE" ]; then
    cat "$STATE_FILE"
    printf '\n'
    return 0
  fi

  PROVIDER=""
  [ -d /data/adb/modules/rezygisk ] && [ ! -f /data/adb/modules/rezygisk/disable ] && PROVIDER="ReZygisk"
  [ -z "$PROVIDER" ] && [ -d /data/adb/modules/zygisksu ] && [ ! -f /data/adb/modules/zygisksu/disable ] && PROVIDER="ZygiskNext"
  [ -z "$PROVIDER" ] && [ -d /data/adb/modules/neozygisk ] && [ ! -f /data/adb/modules/neozygisk/disable ] && PROVIDER="NeoZygisk"
  [ -z "$PROVIDER" ] && [ -d /data/adb/magisk ] && PROVIDER="Magisk Zygisk"

  HAS_SO=0
  if [ -f "$MODDIR/zygisk/arm64-v8a.so" ] || [ -f "$MODDIR/zygisk/armeabi-v7a.so" ]; then
    HAS_SO=1
  fi

  LAST_LOG=""
  [ -f "$MODDIR/zygisk.log" ] && LAST_LOG="$(tail -n 1 "$MODDIR/zygisk.log" 2>/dev/null)"

  if [ "$HAS_SO" -eq 0 ]; then
    MSG="zygisk/*.so missing in module folder."
  elif [ -z "$PROVIDER" ]; then
    MSG="No Zygisk provider detected. Install ReZygisk or ZygiskNext, then reboot."
  elif [ -n "$LAST_LOG" ]; then
    MSG="$PROVIDER detected, last log: $LAST_LOG"
  else
    MSG="$PROVIDER detected, waiting for com.android.phone hook (check ReZygisk is active & reboot or tap Reload Telephony)."
  fi

  printf '{"active":false,"provider":"%s","hasSo":%s,"lastStatus":"%s"}\n' \
    "$(json_escape "$PROVIDER")" \
    "$([ "$HAS_SO" -eq 1 ] && echo true || echo false)" \
    "$(json_escape "$MSG")"
}

cmd_hw_set() {
  SLOT="$(sanitize_id "$1")"
  NUM="$(sanitize_number "$2")"
  [ "$SLOT" != "0" ] && [ "$SLOT" != "1" ] && { printf '{"ok":false,"error":"Slot must be 0 or 1"}\n'; return 1; }
  if [ ! -f "$MODDIR/zygisk_state.json" ] || ! grep -q '"active":true' "$MODDIR/zygisk_state.json" 2>/dev/null; then
    printf '{"ok":false,"error":"Zygisk hook not active yet. Enable ReZygisk/ZygiskNext and reboot."}\n'
    return 1
  fi
  TRIG="$MODDIR/apply.trigger"
  printf 'SET %s %s\n' "$SLOT" "$NUM" > "$TRIG"
  chmod 0644 "$TRIG" 2>/dev/null || true
  # Persist into config.conf for optional hardware boot auto-apply
  if [ "$SLOT" = "0" ]; then
    update_config_kv "SIM1_NUMBER" "$NUM"
  else
    update_config_kv "SIM2_NUMBER" "$NUM"
  fi
  # Wait up to 6s for com.android.phone companion to consume trigger
  WAIT=0
  while [ -f "$TRIG" ] && [ "$WAIT" -lt 6 ]; do
    sleep 1
    WAIT=$((WAIT + 1))
  done
  if [ -f "$TRIG" ]; then
    printf '{"ok":false,"error":"Trigger timed out waiting for com.android.phone companion"}\n'
    return 1
  fi
  sleep 2
  STATE="$(cat "$MODDIR/zygisk_state.json" 2>/dev/null || printf '{}')"
  printf '{"ok":true,"slot":%s,"number":"%s","state":%s}\n' "$SLOT" "$(json_escape "$NUM")" "$STATE"
}

cmd_hw_refresh() {
  TRIG="$MODDIR/apply.trigger"
  printf 'REFRESH\n' > "$TRIG"
  chmod 0644 "$TRIG" 2>/dev/null || true
  sleep 3
  cmd_zygisk_status
}

cmd_set_hw_auto() {
  VAL="$(printf '%s' "$1" | tr -cd '01')"
  [ -z "$VAL" ] && VAL="0"
  update_config_kv "HW_AUTO_APPLY" "$VAL"
  printf '{"ok":true,"hwAutoApply":%s}\n' "$VAL"
}

case "$1" in
  info) cmd_info ;;
  list) cmd_list ;;
  set-number) cmd_set_number "$2" "$3" "$4" "$5" ;;
  set-name) cmd_set_name "$2" "$3" "$4" "$5" ;;
  backups) cmd_list_backups ;;
  backup-now) cmd_backup_now ;;
  restore) cmd_restore "$2" ;;
  set-auto) cmd_set_auto "$2" ;;
  set-hw-auto) cmd_set_hw_auto "$2" ;;
  zygisk-status) cmd_zygisk_status ;;
  hw-set) cmd_hw_set "$2" "$3" ;;
  hw-refresh) cmd_hw_refresh ;;
  get-config) cmd_get_config ;;
  apply-config) cmd_apply_config ;;
  refresh-phone) cmd_refresh_phone ;;
  open-url) cmd_open_url "$2" ;;
  status-text) cmd_status_text ;;
  *)
    echo "Minati SIMNumberSetter v3.0 helper"
    echo "Usage: minati_sim.sh {info|list|set-number|set-name|zygisk-status|hw-set|hw-refresh|set-hw-auto|backups|backup-now|restore|set-auto|get-config|apply-config|refresh-phone|open-url|status-text}"
    exit 1
    ;;
esac
