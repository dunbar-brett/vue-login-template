<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useStore } from 'vuex'
import type { RootState } from '@/store/types'

const store = useStore<RootState>()

onMounted(() => {
  store.dispatch('auth/checkAuth')
})
</script>
