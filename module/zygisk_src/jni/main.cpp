#include <cstdlib>
#include <cstring>
#include <cstdint>
#include <cstdio>
#include <cerrno>
#include <string>
#include <thread>
#include <chrono>
#include <sstream>
#include <fstream>
#include <unistd.h>
#include <sys/socket.h>
#include <sys/stat.h>
#include <android/log.h>
#include <jni.h>

#include "zygisk.hpp"

#define LOG_TAG "MinatiSIMZygisk"
#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, LOG_TAG, __VA_ARGS__)
#define LOGE(...) __android_log_print(ANDROID_LOG_ERROR, LOG_TAG, __VA_ARGS__)

static constexpr const char *MOD_DIR = "/data/adb/modules/minati_simnumbersetter";
static constexpr const char *CONFIG_PATH = "/data/adb/modules/minati_simnumbersetter/config.conf";
static constexpr const char *TRIGGER_PATH = "/data/adb/modules/minati_simnumbersetter/apply.trigger";
static constexpr const char *STATE_PATH = "/data/adb/modules/minati_simnumbersetter/zygisk_state.json";
static constexpr const char *LOG_PATH = "/data/adb/modules/minati_simnumbersetter/zygisk.log";

static void append_log(const std::string &line) {
    mkdir(MOD_DIR, 0755);
    std::ofstream ofs(LOG_PATH, std::ios::app);
    if (!ofs.is_open()) return;
    ofs << line << "\n";
    ofs.close();
    chmod(LOG_PATH, 0644);
}

static bool write_all(int fd, const void *buf, size_t len) {
    const uint8_t *p = static_cast<const uint8_t *>(buf);
    while (len > 0) {
        ssize_t n = send(fd, p, len, MSG_NOSIGNAL);
        if (n < 0) {
            if (errno == EINTR) continue;
            return false;
        }
        if (n == 0) return false;
        p += n;
        len -= static_cast<size_t>(n);
    }
    return true;
}

static bool read_all(int fd, void *buf, size_t len) {
    uint8_t *p = static_cast<uint8_t *>(buf);
    while (len > 0) {
        ssize_t n = recv(fd, p, len, 0);
        if (n < 0) {
            if (errno == EINTR) continue;
            return false;
        }
        if (n == 0) return false;
        p += n;
        len -= static_cast<size_t>(n);
    }
    return true;
}

static bool send_msg(int fd, const std::string &s) {
    uint32_t len = static_cast<uint32_t>(s.size());
    if (!write_all(fd, &len, sizeof(len))) return false;
    if (len == 0) return true;
    return write_all(fd, s.data(), len);
}

static bool recv_msg(int fd, std::string &out) {
    uint32_t len = 0;
    if (!read_all(fd, &len, sizeof(len))) return false;
    if (len > 65536) return false;
    out.resize(len);
    if (len == 0) return true;
    return read_all(fd, out.data(), len);
}

static std::string read_file_str(const char *path) {
    std::ifstream ifs(path);
    if (!ifs.is_open()) return "";
    std::ostringstream oss;
    oss << ifs.rdbuf();
    return oss.str();
}

static bool write_file_str(const char *path, const std::string &content) {
    mkdir(MOD_DIR, 0755);
    std::string tmp = std::string(path) + ".tmp";
    std::ofstream ofs(tmp, std::ios::trunc);
    if (!ofs.is_open()) return false;
    ofs << content;
    ofs.close();
    chmod(tmp.c_str(), 0644);
    return rename(tmp.c_str(), path) == 0;
}

static std::string sanitize_num(const std::string &in) {
    std::string out;
    out.reserve(20);
    for (char c : in) {
        if ((c >= '0' && c <= '9') || c == '+') {
            out.push_back(c);
            if (out.size() >= 20) break;
        }
    }
    return out;
}

static std::string json_escape(const std::string &in) {
    std::string out;
    out.reserve(in.size() + 8);
    for (char c : in) {
        switch (c) {
            case '"': out += "\\\""; break;
            case '\\': out += "\\\\"; break;
            case '\n': out += "\\n"; break;
            case '\r': out += "\\r"; break;
            case '\t': out += "\\t"; break;
            default:
                if (static_cast<unsigned char>(c) >= 0x20) out.push_back(c);
                break;
        }
    }
    return out;
}

static std::string get_kv(const std::string &cfg, const std::string &key) {
    std::istringstream iss(cfg);
    std::string line;
    std::string prefix = key + "=";
    while (std::getline(iss, line)) {
        if (!line.empty() && line.back() == '\r') line.pop_back();
        if (line.rfind(prefix, 0) == 0) {
            return line.substr(prefix.size());
        }
    }
    return "";
}

// Companion runs as root (UID 0), avoiding SELinux denial when com.android.phone needs /data/adb files
static void companion_handler(int fd) {
    append_log("companion connected");
    char cmd = 0;
    while (true) {
        ssize_t r = recv(fd, &cmd, 1, 0);
        if (r < 0 && errno == EINTR) continue;
        if (r == 0) {
            append_log("companion closed (eof)");
            break;
        }
        if (r < 0) {
            append_log("companion closed (errno=" + std::to_string(errno) + ")");
            break;
        }
        if (cmd == 'H') {
            std::string hb;
            if (!recv_msg(fd, hb)) {
                append_log("companion closed during H");
                break;
            }
            append_log("heartbeat: " + hb);
            bool ok = write_file_str(STATE_PATH, hb);
            char ack = ok ? '1' : '0';
            if (!write_all(fd, &ack, 1)) break;
        } else if (cmd == 'R') {
            // Send config.conf contents
            send_msg(fd, read_file_str(CONFIG_PATH));
        } else if (cmd == 'P') {
            // Poll & consume pending apply trigger file
            std::string trig = read_file_str(TRIGGER_PATH);
            if (!trig.empty()) {
                unlink(TRIGGER_PATH);
                append_log("trigger consumed: " + trig);
            }
            send_msg(fd, trig);
        } else if (cmd == 'W') {
            // Persist zygisk_state.json
            std::string state;
            if (!recv_msg(fd, state)) {
                append_log("companion closed during W");
                break;
            }
            bool ok = write_file_str(STATE_PATH, state);
            char ack = ok ? '1' : '0';
            if (!write_all(fd, &ack, 1)) break;
        } else if (cmd == 'L') {
            std::string line;
            if (!recv_msg(fd, line)) {
                append_log("companion closed during L");
                break;
            }
            append_log(line);
        } else if (cmd == 'Q') {
            append_log("companion closed (quit)");
            break;
        } else {
            append_log("companion closed (unknown cmd=" + std::to_string(static_cast<int>(cmd)) + ")");
            break;
        }
    }
    close(fd);
}

static bool clear_exc(JNIEnv *env, const char *where) {
    if (env->ExceptionCheck()) {
        LOGE("JNI exception at %s", where);
        env->ExceptionClear();
        return true;
    }
    return false;
}

static std::string jstring_to_std(JNIEnv *env, jstring jstr) {
    if (!jstr) return "";
    const char *chars = env->GetStringUTFChars(jstr, nullptr);
    if (!chars) return "";
    std::string out(chars);
    env->ReleaseStringUTFChars(jstr, chars);
    return out;
}

static jobject get_phone_obj(JNIEnv *env, int slot, jclass phoneFactoryCls) {
    jmethodID getPhoneMid = env->GetStaticMethodID(
        phoneFactoryCls, "getPhone", "(I)Lcom/android/internal/telephony/Phone;");
    if (clear_exc(env, "GetStaticMethodID(getPhone)") || !getPhoneMid) {
        if (slot != 0) return nullptr;
        jmethodID defMid = env->GetStaticMethodID(
            phoneFactoryCls, "getDefaultPhone", "()Lcom/android/internal/telephony/Phone;");
        if (clear_exc(env, "GetStaticMethodID(getDefaultPhone)") || !defMid) return nullptr;
        jobject obj = env->CallStaticObjectMethod(phoneFactoryCls, defMid);
        if (clear_exc(env, "getDefaultPhone()")) return nullptr;
        return obj;
    }
    jobject obj = env->CallStaticObjectMethod(phoneFactoryCls, getPhoneMid, static_cast<jint>(slot));
    if (clear_exc(env, "getPhone(slot)")) return nullptr;
    return obj;
}

static std::string read_hw_number(JNIEnv *env, jobject phoneObj, jclass phoneCls) {
    jmethodID mid = env->GetMethodID(phoneCls, "getLine1Number", "()Ljava/lang/String;");
    if (clear_exc(env, "getMethodID(getLine1Number)") || !mid) return "";
    auto jnum = static_cast<jstring>(env->CallObjectMethod(phoneObj, mid));
    if (clear_exc(env, "getLine1Number()")) return "";
    std::string res = jstring_to_std(env, jnum);
    if (jnum) env->DeleteLocalRef(jnum);
    return res;
}

static std::string read_alpha_tag(JNIEnv *env, jobject phoneObj, jclass phoneCls) {
    jmethodID mid = env->GetMethodID(phoneCls, "getLine1AlphaTag", "()Ljava/lang/String;");
    if (clear_exc(env, "getMethodID(getLine1AlphaTag)") || !mid) return "Voice Line 1";
    auto jtag = static_cast<jstring>(env->CallObjectMethod(phoneObj, mid));
    if (clear_exc(env, "getLine1AlphaTag()")) return "Voice Line 1";
    std::string res = jstring_to_std(env, jtag);
    if (jtag) env->DeleteLocalRef(jtag);
    return res.empty() ? "Voice Line 1" : res;
}

static bool write_hw_number(JNIEnv *env, jobject phoneObj, jclass phoneCls, const std::string &number) {
    std::string tag = read_alpha_tag(env, phoneObj, phoneCls);
    jmethodID mid = env->GetMethodID(
        phoneCls, "setLine1Number", "(Ljava/lang/String;Ljava/lang/String;Landroid/os/Message;)Z");
    if (clear_exc(env, "getMethodID(setLine1Number)") || !mid) return false;

    jstring jtag = env->NewStringUTF(tag.c_str());
    jstring jnum = env->NewStringUTF(number.c_str());
    jboolean ok = env->CallBooleanMethod(phoneObj, mid, jtag, jnum, nullptr);
    bool exc = clear_exc(env, "setLine1Number()");
    env->DeleteLocalRef(jtag);
    env->DeleteLocalRef(jnum);
    return !exc && (ok == JNI_TRUE);
}

static bool companion_read_cfg(int cfd, std::string &cfg) {
    char cmd = 'R';
    return write_all(cfd, &cmd, 1) && recv_msg(cfd, cfg);
}

static bool companion_poll_trigger(int cfd, std::string &trig) {
    char cmd = 'P';
    return write_all(cfd, &cmd, 1) && recv_msg(cfd, trig);
}

static bool companion_write_state(int cfd, const std::string &json) {
    char cmd = 'W';
    char ack = 0;
    return write_all(cfd, &cmd, 1) && send_msg(cfd, json) && read_all(cfd, &ack, 1) && ack == '1';
}

static bool companion_log(int cfd, const std::string &line) {
    char cmd = 'L';
    return write_all(cfd, &cmd, 1) && send_msg(cfd, line);
}

static bool companion_heartbeat(int cfd, const std::string &json) {
    char cmd = 'H';
    char ack = 0;
    return write_all(cfd, &cmd, 1) && send_msg(cfd, json) && read_all(cfd, &ack, 1) && ack == '1';
}

static void phone_worker(JavaVM *vm, int cfd) {
    // Immediately announce that Zygisk successfully injected into com.android.phone
    bool hbOk = companion_heartbeat(
        cfd,
        "{\"active\":true,\"sim1Present\":false,\"sim2Present\":false,\"sim1Hw\":\"\",\"sim2Hw\":\"\",\"lastStatus\":\"Injected into com.android.phone — initializing PhoneFactory...\"}"
    );
    if (!hbOk) {
        LOGE("Initial companion_heartbeat failed (errno=%d)", errno);
        close(cfd);
        return;
    }

    // Allow com.android.phone / PhoneFactory to finish initializing
    std::this_thread::sleep_for(std::chrono::seconds(8));

    JNIEnv *env = nullptr;
    if (vm->AttachCurrentThread(&env, nullptr) != JNI_OK || !env) {
        LOGE("AttachCurrentThread failed");
        close(cfd);
        return;
    }

    jclass phoneFactoryCls = nullptr;
    jclass phoneCls = nullptr;

    for (int i = 0; i < 15; ++i) {
        jclass tmpF = env->FindClass("com/android/internal/telephony/PhoneFactory");
        if (!clear_exc(env, "FindClass(PhoneFactory)") && tmpF) {
            phoneFactoryCls = static_cast<jclass>(env->NewGlobalRef(tmpF));
            env->DeleteLocalRef(tmpF);
        }
        jclass tmpP = env->FindClass("com/android/internal/telephony/Phone");
        if (!clear_exc(env, "FindClass(Phone)") && tmpP) {
            phoneCls = static_cast<jclass>(env->NewGlobalRef(tmpP));
            env->DeleteLocalRef(tmpP);
        }
        if (phoneFactoryCls && phoneCls) {
            jobject p0 = get_phone_obj(env, 0, phoneFactoryCls);
            if (p0) {
                env->DeleteLocalRef(p0);
                break;
            }
        }
        std::this_thread::sleep_for(std::chrono::seconds(2));
    }

    if (!phoneFactoryCls || !phoneCls) {
        LOGE("Could not resolve PhoneFactory/Phone classes");
        companion_write_state(
            cfd, "{\"active\":false,\"error\":\"PhoneFactory unavailable\"}");
        vm->DetachCurrentThread();
        close(cfd);
        return;
    }

    auto publish_state = [&](const std::string &lastStatus) {
        std::string hw[2] = {"", ""};
        std::string tag[2] = {"", ""};
        bool present[2] = {false, false};
        for (int s = 0; s < 2; ++s) {
            jobject p = get_phone_obj(env, s, phoneFactoryCls);
            if (p) {
                present[s] = true;
                hw[s] = read_hw_number(env, p, phoneCls);
                tag[s] = read_alpha_tag(env, p, phoneCls);
                env->DeleteLocalRef(p);
            }
        }
        std::ostringstream oss;
        oss << "{"
            << "\"active\":true,"
            << "\"sim1Present\":" << (present[0] ? "true" : "false") << ","
            << "\"sim2Present\":" << (present[1] ? "true" : "false") << ","
            << "\"sim1Hw\":\"" << json_escape(hw[0]) << "\","
            << "\"sim2Hw\":\"" << json_escape(hw[1]) << "\","
            << "\"sim1Tag\":\"" << json_escape(tag[0]) << "\","
            << "\"sim2Tag\":\"" << json_escape(tag[1]) << "\","
            << "\"lastStatus\":\"" << json_escape(lastStatus) << "\""
            << "}";
        return companion_write_state(cfd, oss.str());
    };

    // Initial boot read + optional AUTO_APPLY
    std::string status = "Zygisk hook active in com.android.phone";
    std::string cfg;
    if (companion_read_cfg(cfd, cfg) && get_kv(cfg, "AUTO_APPLY") == "1") {
        std::string hwApply = get_kv(cfg, "HW_AUTO_APPLY");
        if (hwApply == "1") {
            for (int s = 0; s < 2; ++s) {
                std::string key = (s == 0) ? "SIM1_NUMBER" : "SIM2_NUMBER";
                std::string target = sanitize_num(get_kv(cfg, key));
                if (!target.empty()) {
                    jobject p = get_phone_obj(env, s, phoneFactoryCls);
                    if (p) {
                        std::string cur = read_hw_number(env, p, phoneCls);
                        if (cur != target) {
                            bool ok = write_hw_number(env, p, phoneCls, target);
                            status = ok ? ("Boot EF_MSISDN queued for SIM" + std::to_string(s + 1))
                                        : ("Boot EF_MSISDN rejected by SIM" + std::to_string(s + 1));
                            LOGI("%s", status.c_str());
                        }
                        env->DeleteLocalRef(p);
                    }
                }
            }
        }
    }

    publish_state(status);

    // Poll companion for live WebUI apply/refresh triggers without restarting phone
    int tick = 0;
    while (true) {
        std::this_thread::sleep_for(std::chrono::seconds(2));
        std::string trig;
        if (!companion_poll_trigger(cfd, trig)) {
            LOGI("Companion socket closed; stopping worker");
            break;
        }
        if (!trig.empty()) {
            // Trigger format: "SET <slot> <number>" or "REFRESH"
            std::istringstream iss(trig);
            std::string action;
            iss >> action;
            if (action == "SET") {
                int slot = 0;
                std::string num;
                iss >> slot >> num;
                num = sanitize_num(num);
                if (slot == 0 || slot == 1) {
                    jobject p = get_phone_obj(env, slot, phoneFactoryCls);
                    if (p) {
                        bool ok = write_hw_number(env, p, phoneCls, num);
                        env->DeleteLocalRef(p);
                        status = ok
                            ? ("EF_MSISDN write queued on SIM" + std::to_string(slot + 1) + ": " + (num.empty() ? "<cleared>" : num))
                            : ("SIM" + std::to_string(slot + 1) + " hardware rejected setLine1Number");
                        LOGI("%s", status.c_str());
                        // Wait briefly so modem reflects new value
                        std::this_thread::sleep_for(std::chrono::milliseconds(1500));
                    } else {
                        status = "SIM" + std::to_string(slot + 1) + " Phone object not present";
                    }
                }
            } else if (action == "REFRESH") {
                status = "Refreshed EF_MSISDN from modem";
            }
            if (!publish_state(status)) break;
        } else {
            tick++;
            if (tick >= 15) {
                tick = 0;
                if (!publish_state(status)) break;
            }
        }
    }

    env->DeleteGlobalRef(phoneFactoryCls);
    env->DeleteGlobalRef(phoneCls);
    vm->DetachCurrentThread();
    close(cfd);
}

class MinatiSimModule : public zygisk::ModuleBase {
public:
    void onLoad(zygisk::Api *api, JNIEnv *env) override {
        this->api_ = api;
        this->env_ = env;
    }

    void preAppSpecialize(zygisk::AppSpecializeArgs *args) override {
        if (!args || !args->nice_name) {
            api_->setOption(zygisk::Option::DLCLOSE_MODULE_LIBRARY);
            return;
        }
        const char *name = env_->GetStringUTFChars(args->nice_name, nullptr);
        bool isPhone = (name && strcmp(name, "com.android.phone") == 0);
        if (name) env_->ReleaseStringUTFChars(args->nice_name, name);

        if (!isPhone) {
            api_->setOption(zygisk::Option::DLCLOSE_MODULE_LIBRARY);
            return;
        }

        is_phone_ = true;
        companion_fd_ = api_->connectCompanion();
        if (companion_fd_ >= 0) {
            bool exempted = api_->exemptFd(companion_fd_);
            LOGI("Matched com.android.phone, companion_fd=%d, exemptFd=%d", companion_fd_, exempted ? 1 : 0);
            companion_log(
                companion_fd_,
                "preAppSpecialize matched com.android.phone (fd=" + std::to_string(companion_fd_) +
                ", exemptFd=" + (exempted ? "true" : "false") + ")"
            );
            if (!exempted) {
                LOGE("exemptFd returned false; Zygote will close companion fd during specialize");
                companion_log(companion_fd_, "ERROR: exemptFd returned false — Zygote will close fd");
                close(companion_fd_);
                companion_fd_ = -1;
            }
        } else {
            LOGE("connectCompanion failed in preAppSpecialize");
        }
    }

    void postAppSpecialize(const zygisk::AppSpecializeArgs *) override {
        if (!is_phone_) return;
        if (companion_fd_ < 0) {
            LOGE("postAppSpecialize: companion_fd unavailable");
            return;
        }
        companion_log(companion_fd_, "postAppSpecialize entered");
        JavaVM *vm = nullptr;
        if (env_->GetJavaVM(&vm) != JNI_OK || !vm) {
            LOGE("GetJavaVM failed in postAppSpecialize");
            companion_log(companion_fd_, "ERROR: GetJavaVM failed");
            close(companion_fd_);
            companion_fd_ = -1;
            return;
        }
        int fd = companion_fd_;
        companion_fd_ = -1;
        std::thread(phone_worker, vm, fd).detach();
    }

private:
    zygisk::Api *api_ = nullptr;
    JNIEnv *env_ = nullptr;
    bool is_phone_ = false;
    int companion_fd_ = -1;
};

REGISTER_ZYGISK_MODULE(MinatiSimModule)
REGISTER_ZYGISK_COMPANION(companion_handler)
