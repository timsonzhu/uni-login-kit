<template>
  <view class="login-page">
    <image v-if="cfg.assets.bg" class="login-bg" :src="cfg.assets.bg" mode="aspectFill" />

    <view class="login-content">
      <image v-if="cfg.assets.logo" class="login-logo" :src="cfg.assets.logo" mode="aspectFit" />
      <view class="welcome">
        <text class="welcome-text">{{ cfg.ui.welcome }}</text>
      </view>

      <view class="button-area">
        <button
          class="login-btn"
          open-type="getPhoneNumber"
          :disabled="!agreed"
          @getphonenumber="onGetPhoneNumber"
        >{{ cfg.ui.loginButton }}</button>

        <view class="skip-btn" @click="onSkip">{{ cfg.ui.skipButton }}</view>
      </view>
    </view>

    <view class="agreement-bar">
      <view class="checkbox" :class="{ checked: agreed }" @click="agreed = !agreed">
        <text v-if="agreed" class="check-mark">✓</text>
      </view>
      <text class="agreement-text">{{ cfg.ui.agreementTip }}</text>
      <text class="agreement-link" @click.stop="onAgreement('service')">{{ cfg.ui.serviceName }}</text>
      <text class="agreement-text">与</text>
      <text class="agreement-link" @click.stop="onAgreement('privacy')">{{ cfg.ui.privacyName }}</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { getLoginConfig } from '../config.js'
import { loginWithPhone, redirectAfterLogin } from '../login.js'

const cfg = getLoginConfig()
const agreed = ref(false)

const emit = defineEmits(['success', 'fail', 'agreement'])

const onGetPhoneNumber = async (e) => {
  if (!agreed.value) {
    uni.showToast({ title: '请先阅读并同意协议', icon: 'none' })
    return
  }
  try {
    const result = await loginWithPhone(e.detail)
    emit('success', result)
    redirectAfterLogin()
  } catch (err) {
    emit('fail', err)
    uni.showToast({ title: err.message || '登录失败', icon: 'none' })
  }
}

const onSkip = () => {
  uni.switchTab({ url: cfg.homeTabUrl })
}

const onAgreement = (type) => {
  emit('agreement', type)
  uni.navigateTo({ url: `${cfg.agreementUrl}?type=${type}` })
}
</script>

<style scoped>
.login-page { min-height: 100vh; position: relative; background: #fff; }
.login-bg { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }
.login-content { position: relative; z-index: 1; padding: 120rpx 32rpx 0; }
.login-logo { width: 300rpx; height: 76rpx; }
.welcome { margin-top: 60rpx; }
.welcome-text { font-size: 44rpx; font-weight: 700; color: #1f2329; }
.button-area { margin-top: 100rpx; }
.login-btn { width: 100%; height: 96rpx; line-height: 96rpx; border-radius: 48rpx; background: #005dff; color: #fff; font-size: 32rpx; }
.login-btn[disabled] { opacity: 0.5; }
.skip-btn { height: 96rpx; line-height: 96rpx; text-align: center; color: #64748b; font-size: 30rpx; }
.agreement-bar { position: absolute; bottom: 48rpx; left: 32rpx; right: 32rpx; display: flex; align-items: center; flex-wrap: wrap; }
.checkbox { width: 36rpx; height: 36rpx; border: 2rpx solid #94a3b8; border-radius: 50%; margin-right: 12rpx; display: flex; align-items: center; justify-content: center; }
.checkbox.checked { background: #005dff; border-color: #005dff; }
.check-mark { color: #fff; font-size: 22rpx; }
.agreement-text { font-size: 24rpx; color: #64748b; }
.agreement-link { font-size: 24rpx; color: #005dff; }
</style>
