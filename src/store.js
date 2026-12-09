/**
 * 轻量状态管理（JS 版）
 * 不依赖 Pinia，纯 uni 缓存；宿主可挂 Pinia adapter 同步。
 */
import { getLoginConfig } from './config.js';

export function getToken() {
  const key = getLoginConfig().storageKeys.token;
  return uni.getStorageSync(key) || '';
}

export function setToken(token) {
  const key = getLoginConfig().storageKeys.token;
  uni.setStorageSync(key, token);
}

export function getUserInfo() {
  const key = getLoginConfig().storageKeys.userInfo;
  return uni.getStorageSync(key) || null;
}

export function setUserInfo(info) {
  const key = getLoginConfig().storageKeys.userInfo;
  uni.setStorageSync(key, info || null);
}

export function isLogin() {
  return !!getToken();
}

export function logout() {
  const keys = getLoginConfig().storageKeys;
  uni.removeStorageSync(keys.token);
  uni.removeStorageSync(keys.userInfo);
}

export function saveReturnUrl(url) {
  uni.setStorageSync(getLoginConfig().storageKeys.returnUrl, url || '');
}

export function consumeReturnUrl() {
  const key = getLoginConfig().storageKeys.returnUrl;
  const url = uni.getStorageSync(key) || '';
  if (url) uni.removeStorageSync(key);
  return url;
}
