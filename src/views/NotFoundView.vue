<template>
  <div class="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
    <h1 class="text-4xl font-bold text-slate-800">404</h1>
    <p class="mt-2 text-slate-600">This page doesn't exist.</p>
    <router-link
      to="/"
      class="mt-6 inline-flex items-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
    >
      Go home
    </router-link>
  </div>
</template>

<script setup lang="ts">
// Not found page
</script>
