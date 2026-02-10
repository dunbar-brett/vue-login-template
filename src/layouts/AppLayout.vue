<template>
  <div class="min-h-screen bg-slate-50">
    <header class="bg-white border-b border-slate-200 shadow-sm">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-14">
          <router-link to="/app/dashboard" class="text-lg font-semibold text-slate-800">
            Login Portal
          </router-link>
          <div class="flex items-center gap-4">
            <span class="text-sm text-slate-600">{{ currentUser?.name ?? currentUser?.email }}</span>
            <button
              type="button"
              class="text-sm text-primary-600 hover:text-primary-700 font-medium"
              @click="handleLogout"
            >
              Log out
            </button>
          </div>
        </div>
      </div>
    </header>
    <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import type { RootState } from '@/store/types'

const store = useStore<RootState>()
const router = useRouter()

const currentUser = computed(() => store.getters['auth/currentUser'])

function handleLogout() {
  store.dispatch('auth/logout')
  router.push({ name: 'Login' })
}
</script>
