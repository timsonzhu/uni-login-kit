/**
 * globalData 适配层（uni-app Vue2 / 老模板项目）
 * 用法：在 App.vue onLaunch 里调用 installGlobalDataAdapter()
 */
import { getToken, getUserInfo, setToken, setUserInfo, logout } from '../src/store.js'

export function installGlobalDataAdapter() {
  const app = getApp()
  if (!app) return
  app.globalData = app.globalData || {}
  app.globalData.token = getToken()
  app.globalData.userInfo = getUserInfo()

  app.globalData.setToken = (token) => {
    setToken(token)
    app.globalData.token = token
  }
  app.globalData.setUserInfo = (info) => {
    setUserInfo(info)
    app.globalData.userInfo = info
  }
  app.globalData.logout = () => {
    logout()
    app.globalData.token = ''
    app.globalData.userInfo = null
  }
}
