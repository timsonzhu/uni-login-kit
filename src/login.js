/**
 * 登录内核（JS 版，用于 uni-app Vue3 项目）
 * 骨干流程固定，差异全部由 config 注入。
 */
import { getLoginConfig } from './config.js';
import { post } from './request.js';
import { setToken, setUserInfo, saveReturnUrl, consumeReturnUrl } from './store.js';

/** 微信静默登录：取 code */
export function wxLogin(provider = 'weixin') {
  return new Promise((resolve, reject) => {
    uni.login({
      provider,
      success: (res) => res.code
        ? resolve(res.code)
        : reject(new Error('wx.login 未返回 code')),
      fail: reject
    });
  });
}

/**
 * 静默登录：只换 token，不绑手机号
 * 对应 guangxicaibo 的 silentLogin 模式
 */
export async function silentLogin() {
  const cfg = getLoginConfig();
  const code = await wxLogin();
  const data = await post(cfg.loginPath, { [cfg.fields.code]: code });
  applyAuth(data, cfg);
  return data;
}

/**
 * 手机号一键登录（主流程）
 * @param {object} phoneDetail getPhoneNumber 回调的 e.detail
 */
export async function loginWithPhone(phoneDetail) {
  const cfg = getLoginConfig();
  if (!phoneDetail || phoneDetail.errMsg !== 'getPhoneNumber:ok') {
    throw new Error('用户取消授权');
  }

  const code = await wxLogin();
  const f = cfg.fields;
  const data = await post(cfg.phoneLoginPath, {
    [f.code]: code,
    [f.phoneCode]: phoneDetail.code || '',
    [f.encryptedData]: phoneDetail.encryptedData || '',
    [f.iv]: phoneDetail.iv || ''
  });
  applyAuth(data, cfg);
  return data;
}

/** 绑定手机号（用于「先静默登录再绑手机」两步模式） */
export async function bindMobile(phoneCode) {
  const cfg = getLoginConfig();
  return post(cfg.smsBindPath || '/api/user/bind/phone', {
    [cfg.fields.phoneCode]: phoneCode
  });
}

/** 发送短信验证码 */
export function sendSmsCode(phone) {
  const cfg = getLoginConfig();
  return post(cfg.smsSendPath, { phone });
}

/** 统一落库 token / userInfo */
function applyAuth(data, cfg) {
  const r = cfg.response;
  const token = data?.[r.token] || data?.authorization || data?.access_token;
  const info = data?.[r.userInfo] || data?.userinfo || null;
  if (token) setToken(token);
  if (info) setUserInfo(info);
}

/** 登录成功后回跳：优先缓存的 login_return_url，否则首页 */
export function redirectAfterLogin() {
  const cfg = getLoginConfig();
  const target = consumeReturnUrl();
  if (target) {
    uni.reLaunch({ url: target });
  } else {
    uni.switchTab({ url: cfg.homeTabUrl });
  }
}

export { saveReturnUrl, getToken, getUserInfo, isLogin, logout } from './store.js';
