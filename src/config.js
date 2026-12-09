/**
 * uni-login-kit 配置契约
 * 宿主项目只需覆盖本配置，内核逻辑不改。
 */
export const DEFAULT_CONFIG = {
  // 后端地址与接口
  baseUrl: '',
  loginPath: '/api/user/login',
  phoneLoginPath: '/api/user/login/phone',
  smsSendPath: '/api/user/sms/send',
  userInfoPath: '/api/user/info',

  // 请求参数字段名（各后端不一致，在此映射）
  fields: {
    code: 'code',
    phoneCode: 'phone_code',
    encryptedData: 'encrypted_data',
    iv: 'iv'
  },

  // 响应字段名
  response: {
    token: 'token',
    userInfo: 'userInfo'
  },

  // 本地缓存 key
  storageKeys: {
    token: 'token',
    userInfo: 'userInfo',
    returnUrl: 'login_return_url'
  },

  // 跳转配置
  homeTabUrl: '/pages/index/index',
  agreementUrl: '/pages/agreement/index',

  // UI 文案
  ui: {
    welcome: '欢迎使用',
    loginButton: '本机号码一键登录',
    skipButton: '暂不登录',
    agreementTip: '我已阅读并同意',
    serviceName: '《用户协议》',
    privacyName: '《隐私政策》'
  },

  // 静态资源（宿主传入完整 URL 或本地路径）
  assets: {
    bg: '',
    logo: ''
  }
};

let _config = { ...DEFAULT_CONFIG };

/** 宿主注入配置（深合并，未传字段保留默认） */
export function setLoginConfig(overrides = {}) {
  _config = deepMerge(DEFAULT_CONFIG, overrides);
  return _config;
}

export function getLoginConfig() {
  return _config;
}

function deepMerge(base, patch) {
  const out = { ...base };
  for (const key of Object.keys(patch || {})) {
    const val = patch[key];
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      out[key] = deepMerge(base[key] || {}, val);
    } else {
      out[key] = val;
    }
  }
  return out;
}
