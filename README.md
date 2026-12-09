# uni-login-kit

可复用的小程序登录前端组件，同时支持 **uni-app Vue3（`.vue` / JS）** 与 **uni-app x（`.uvue` / UTS）**。

核心思路：登录骨干流程固定，项目差异全部通过 `config` 注入，实现"一次封装、多项目复用"。

## 目录结构

```
uni-login-kit/
├── src/
│   ├── config.js             # 配置契约（唯一必改文件）
│   ├── login.js              # 登录内核 · JS 版
│   ├── login.uts             # 登录内核 · UTS 版
│   ├── request.js / .uts     # 请求封装
│   ├── store.js / .uts       # 轻量状态管理
│   └── components/
│       ├── LoginPage.vue     # 页面模板 · Vue3
│       └── login-page.uvue   # 页面模板 · uni-app x
├── adapters/
│   ├── pinia.adapter.js      # Pinia 适配（jiebo 等）
│   └── globaldata.adapter.js # globalData 适配（老模板项目）
└── static/icons/login/       # 品牌资源占位（宿主自行放入）
```

## 快速接入

### 1. 作为 git submodule 引入

```bash
git submodule add https://github.com/timsonzhu/uni-login-kit.git uni_modules/uni-login-kit
git commit -m "chore: add uni-login-kit"
```

克隆已有项目时：

```bash
git clone --recurse-submodules <项目地址>
# 或已克隆后
git submodule update --init --recursive
```

### 2. 注入配置

在 `main.js` / `main.ts`（或 App 启动处）：

```js
import { setLoginConfig } from '@/uni_modules/uni-login-kit/src/config.js'

setLoginConfig({
  baseUrl: 'https://your-api.example.com',
  loginPath: '/api/user/login',
  phoneLoginPath: '/api/user/login/phone',
  storageKeys: { token: 'token', userInfo: 'userInfo' },
  homeTabUrl: '/pages/index/index',
  assets: { bg: '/static/login/bg.png', logo: '/static/login/logo.png' }
})
```

### 3. 注册登录页

把 `src/components/LoginPage.vue`（或 `.uvue`）复制到项目 `pages/login/index.vue`（`.uvue`），并在 `pages.json` 注册：

```json
{ "path": "pages/login/index", "style": { "navigationBarTitleText": "登录" } }
```

> 说明：组件含 `@click` / `@getphonenumber` 等页面级事件，uni-app 规定页面必须在 `pages.json` 注册，因此以"复制模板 + submodule 引内核"方式接入，而非直接作为子组件挂载。

### 4. （可选）适配状态管理

- Pinia 项目：`adapters/pinia.adapter.js`
- 老模板项目：`adapters/globaldata.adapter.js`

## 支持的登录范式

| 范式 | 对应方法 | 来源项目 |
|---|---|---|
| 手机号一键登录 | `loginWithPhone(e.detail)` | jiebo、guangxicaibo、tjsy 等 |
| 静默登录换 token | `silentLogin()` | guangxicaibo |
| 先静默再绑手机 | `silentLogin()` + `bindMobile()` | guangxicaibo |
| 账号密码登录 | 直接用 `post(cfg.loginPath, {username,password})` | busygo_miniapp_seller |
| 分销归因 | 在 config 扩展 `fields.referralToken` | zhenkunhang_frontend |

## 版本

- v1.0.0：首次提交，含 JS / UTS 双内核、双页面模板、两个适配层。

## 注意事项

- uni-app x 不支持 scss/less，`.uvue` 组件已用纯 CSS 编写。
- uni-app x 无 `getCurrentPages()[...].$vm`，回跳通过 `login_return_url` 缓存 + `onShow` 自刷新实现。
- 手机号授权：微信基础库 2.21.2+ 用 `code`，旧版需 `encryptedData+iv`，组件两者都传以兼容后端。
