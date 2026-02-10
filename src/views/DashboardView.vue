<template>
  <div>
    <h1 class="text-2xl font-bold text-slate-800">Dashboard</h1>
    <p class="mt-1 text-slate-600">Welcome, {{ currentUser?.name ?? currentUser?.email }}.</p>
    <div class="mt-6 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
      <p class="text-sm text-slate-600">
        You're signed in. This is a placeholder dashboard — add your own routes and views under
        <code class="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">/app</code> and register them in
        <code class="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">src/router/index.ts</code>.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import type { RootState } from '@/store/types'

const store = useStore<RootState>()
const currentUser = computed(() => store.getters['auth/currentUser'])
</script>
