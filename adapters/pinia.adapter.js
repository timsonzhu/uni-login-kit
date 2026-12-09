/**
 * Pinia 适配层（jiebo 等 Vue3 项目）
 * 用法：在 store 的 setToken / logout 里同步调用，或直接把内核 setToken 挂到 store action。
 */
import { setToken as kitSetToken, setUserInfo as kitSetUserInfo, logout as kitLogout } from '../src/store.js'

export function createPiniaLoginAdapter(store) {
  return {
    hydrate() {
      if (store.token && !kitGetTokenSafe()) kitSetToken(store.token)
    },
    setToken(token) {
      kitSetToken(token)
      if (store && typeof store.setToken === 'function') store.setToken(token)
      else if (store) store.token = token
    },
    setUserInfo(info) {
      kitSetUserInfo(info)
      if (store && typeof store.setUserInfo === 'function') store.setUserInfo(info)
      else if (store) store.userInfo = info
    },
    logout() {
      kitLogout()
      if (store && typeof store.logout === 'function') store.logout()
    }
  }
}

function kitGetTokenSafe() {
  try {
    return require('../src/store.js').getToken()
  } catch (e) {
    return ''
  }
}
