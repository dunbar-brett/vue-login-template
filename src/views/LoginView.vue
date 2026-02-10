<template>
  <div>
    <h2 class="text-xl font-semibold text-slate-800">Sign in</h2>
    <p class="mt-1 text-sm text-slate-500">Enter your credentials to continue</p>

    <form class="mt-6 space-y-5" @submit.prevent="onSubmit">
      <div v-if="error" class="p-3 rounded-lg bg-red-50 text-red-700 text-sm">
        {{ error }}
      </div>

      <div>
        <label for="login-email" class="block text-sm font-medium text-slate-700">Email</label>
        <input
          id="login-email"
          v-model="email"
          type="email"
          required
          autocomplete="email"
          class="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 text-slate-900"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label for="login-password" class="block text-sm font-medium text-slate-700">Password</label>
        <input
          id="login-password"
          v-model="password"
          type="password"
          required
          autocomplete="current-password"
          class="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 text-slate-900"
          placeholder="••••••••"
        />
      </div>

      <button
        type="submit"
        :disabled="loading"
        class="w-full flex justify-center py-2.5 px-4 rounded-lg border border-transparent bg-primary-600 text-white text-sm font-medium shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <span v-if="loading">Signing in…</span>
        <span v-else>Sign in</span>
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
import { useRouter, useRoute } from 'vue-router'
import type { RootState } from '@/store/types'

const store = useStore<RootState>()
const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')

const loading = computed(() => store.getters['auth/authLoading'])
const error = computed(() => store.getters['auth/authError'])

async function onSubmit() {
  const success = await store.dispatch('auth/login', {
    email: email.value,
    password: password.value,
  })
  if (success) {
    const redirect = (route.query.redirect as string) || '/app/dashboard'
    router.push(redirect)
  }
}
</script>
