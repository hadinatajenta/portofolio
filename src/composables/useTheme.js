import { ref } from 'vue'

// mirrors --background in src/style.css (light, dark)
const THEME_COLOR = { light: '#ffffff', dark: '#0a0a0a' }

const isDark = ref(false)
let mediaListenerAttached = false

export function useTheme() {
  const init = () => {
    // Check localStorage first, otherwise default to system preference
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('theme') : null
    if (saved) {
      isDark.value = saved === 'dark'
    } else if (typeof window !== 'undefined' && window.matchMedia) {
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
    } else {
      isDark.value = false
    }
    applyTheme()

    // Listen for system theme changes if no explicit user preference is stored
    if (!mediaListenerAttached && typeof window !== 'undefined' && window.matchMedia) {
      mediaListenerAttached = true
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      const handleSystemThemeChange = (e) => {
        if (!localStorage.getItem('theme')) {
          isDark.value = e.matches
          applyTheme()
        }
      }
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleSystemThemeChange)
      } else if (mediaQuery.addListener) {
        mediaQuery.addListener(handleSystemThemeChange)
      }
    }
  }

  const applyTheme = () => {
    if (typeof document === 'undefined') return
    document.documentElement.classList.toggle('dark', isDark.value)
    
    // keep the mobile browser bar in step with --background
    const metaThemeColor = document.querySelector('meta[name="theme-color"]')
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', isDark.value ? THEME_COLOR.dark : THEME_COLOR.light)
    }
  }

  const toggleTheme = (event) => {
    const next = !isDark.value
    localStorage.setItem('theme', next ? 'dark' : 'light')

    const commit = () => {
      isDark.value = next
      applyTheme()
    }

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduceMotion) {
      commit()
      return
    }

    // circular reveal from the click point; keyboard activation starts from the centre
    const x = event?.clientX || window.innerWidth / 2
    const y = event?.clientY || window.innerHeight / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const root = document.documentElement
    root.style.setProperty('--ripple-x', `${x}px`)
    root.style.setProperty('--ripple-y', `${y}px`)
    root.style.setProperty('--ripple-radius', `${radius}px`)
    document.startViewTransition(commit)
  }

  return { isDark, toggleTheme, init }
}
