LOCAL_PATH := $(call my-dir)

include $(CLEAR_VARS)
LOCAL_MODULE := minati_simnumbersetter
LOCAL_SRC_FILES := main.cpp
LOCAL_CPPFLAGS := -std=c++17 -Wall -Wextra -fno-exceptions -fno-rtti -Os -fvisibility=hidden
LOCAL_LDLIBS := -llog
include $(BUILD_SHARED_LIBRARY)
