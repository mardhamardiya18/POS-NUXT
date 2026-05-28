<template>
  <div class="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden px-4">
    <!-- Ambient Gradient Blobs for premium atmosphere -->
    <div class="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none"></div>
    <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none"></div>
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none"></div>

    <!-- Login Container -->
    <div class="relative w-full max-w-md animate-slide-in">
      <!-- Brand Logo -->
      <div class="flex flex-col items-center mb-8">
        <div class="p-3 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-2xl shadow-xl shadow-emerald-500/20 mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <h1 class="text-3xl font-extrabold text-white tracking-tight">Monolith<span class="text-emerald-400 font-medium">POS</span></h1>
        <p class="text-slate-400 text-sm mt-1">Premium Monolith Point of Sale System</p>
      </div>

      <!-- Glassmorphic Card -->
      <div class="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/40">
        <h2 class="text-xl font-bold text-white mb-6">Sign In to Dashboard</h2>

        <!-- Alert Notification -->
        <div v-if="alertMessage" :class="alertClass" class="mb-5 p-3.5 rounded-xl border text-sm flex items-start gap-2.5 transition-all animate-slide-in">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>{{ alertMessage }}</span>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleLogin" class="space-y-5">
          <!-- Username input -->
          <div>
            <label for="username" class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Username</label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </span>
              <input
                id="username"
                v-model="username"
                type="text"
                placeholder="Enter username"
                class="w-full bg-slate-900/60 border border-slate-700/50 rounded-xl py-3 pl-11 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all text-sm"
                required
              />
            </div>
          </div>

          <!-- Password input -->
          <div>
            <label for="password" class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Password</label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </span>
              <input
                id="password"
                v-model="password"
                type="password"
                placeholder="••••••••"
                class="w-full bg-slate-900/60 border border-slate-700/50 rounded-xl py-3 pl-11 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all text-sm"
                required
              />
            </div>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="auth.loading"
            class="w-full relative overflow-hidden group bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-500/20 active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            <span class="flex items-center justify-center gap-2">
              <svg v-if="auth.loading" class="animate-spin h-5 w-5 text-slate-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>{{ auth.loading ? 'Authenticating...' : 'Sign In' }}</span>
            </span>
          </button>
        </form>

        <!-- Quick Credentials demo boxes -->
        <div class="mt-8 border-t border-white/5 pt-6">
          <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center">Quick Cashier Accounts</p>
          <div class="grid grid-cols-2 gap-3">
            <button
              @click="prefillCredentials('admin', 'admin123')"
              class="flex flex-col items-center justify-center py-2 px-3 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-500/5 rounded-xl transition-all group text-left cursor-pointer"
            >
              <span class="text-xs font-semibold text-white group-hover:text-emerald-400">Super Admin</span>
              <span class="text-[10px] text-slate-400">admin / admin123</span>
            </button>
            <button
              @click="prefillCredentials('budi', 'cashier123')"
              class="flex flex-col items-center justify-center py-2 px-3 border border-white/10 hover:border-teal-500/50 hover:bg-teal-500/5 rounded-xl transition-all group text-left cursor-pointer"
            >
              <span class="text-xs font-semibold text-white group-hover:text-teal-400">Cashier Budi</span>
              <span class="text-[10px] text-slate-400">budi / cashier123</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'

// SEO optimizations
useHead({
  title: 'Sign In - Monolith POS',
  meta: [
    { name: 'description', content: 'Sign in to the premium Nuxt 4 Point of Sale monolith application.' }
  ]
})

const auth = useAuthStore()

const username = ref('')
const password = ref('')
const alertMessage = ref('')
const alertType = ref('error')

const alertClass = computed(() => {
  return alertType.value === 'success'
    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
    : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
})

// Prefill helper for learning / evaluation
function prefillCredentials(user, pwd) {
  username.value = user
  password.value = pwd
  alertMessage.value = ''
}

// Perform login request
async function handleLogin() {
  alertMessage.value = ''
  
  if (!username.value || !password.value) {
    alertType.value = 'error'
    alertMessage.value = 'Please fill in both fields.'
    return
  }

  const result = await auth.login(username.value, password.value)

  if (result.success) {
    alertType.value = 'success'
    alertMessage.value = 'Welcome back! Redirecting...'
    // Slight timeout for transition effect
    setTimeout(() => {
      navigateTo('/')
    }, 800)
  } else {
    alertType.value = 'error'
    alertMessage.value = result.message
  }
}
</script>
