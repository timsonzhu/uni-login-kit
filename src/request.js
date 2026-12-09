/**
 * 统一请求封装（JS 版，用于 uni-app Vue3 项目）
 * 只依赖 uni API，不含任何业务字段。
 */
import { getLoginConfig } from './config.js';
import { getToken } from './store.js';

export function request(options) {
  const cfg = getLoginConfig();
  return new Promise((resolve, reject) => {
    const header = {
      'Content-Type': 'application/json',
      ...(options.header || {})
    };
    const token = getToken();
    if (token) {
      header['Authorization'] = `Bearer ${token}`;
    }

    uni.request({
      url: (options.baseUrl || cfg.baseUrl) + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header,
      timeout: options.timeout || 15000,
      success: (res) => {
        const body = res.data || {};
        const ok = res.statusCode >= 200 && res.statusCode < 300 &&
          (body.code === 0 || body.code === 200 || body.code === 1 || body.success === true);
        if (ok) {
          resolve(body.data !== undefined ? body.data : body);
        } else {
          reject(new Error(body.msg || body.message || `请求失败(${res.statusCode})`));
        }
      },
      fail: (err) => reject(err)
    });
  });
}

export function post(url, data, extra = {}) {
  return request({ url, method: 'POST', data, ...extra });
}

export function get(url, data, extra = {}) {
  return request({ url, method: 'GET', data, ...extra });
}
