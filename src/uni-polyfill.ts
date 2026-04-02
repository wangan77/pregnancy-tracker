// Uni-app API Polyfill for Web

const uni = {
  navigateTo(options: { url: string }) {
    try {
      // 尝试使用 Vue Router 跳转
      const app = document.querySelector('#app').__vue_app__
      const router = app.config.globalProperties.$router
      if (router) {
        router.push(options.url)
      } else {
        // 如果没有 router，使用 window.location
        window.location.href = options.url
      }
    } catch (e) {
      // 回退方案
      window.location.href = options.url
    }
  },
  switchTab(options: { url: string }) {
    window.location.href = options.url
  }
}

if (typeof window !== 'undefined') {
  window.uni = uni
}
export default uni
