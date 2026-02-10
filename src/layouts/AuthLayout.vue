<template>
  <div class="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-br from-slate-50 via-primary-50/30 to-slate-100">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-2xl font-bold text-slate-800 tracking-tight">Login Portal</h1>
        <p class="mt-1 text-slate-500 text-sm">Sign in or create an account</p>
      </div>
      <main class="bg-white/90 backdrop-blur rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200/60 p-8">
        <router-view />
      </main>
      <p class="mt-6 text-center text-sm text-slate-500">
        <router-link
          v-if="$route.name === 'Login'"
          :to="{ name: 'Register' }"
          class="text-primary-600 hover:text-primary-700 font-medium"
        >
          Create an account
        </router-link>
        <router-link
          v-else
          :to="{ name: 'Login' }"
          class="text-primary-600 hover:text-primary-700 font-medium"
        >
          Back to login
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
// Auth layout for login and registration pages
</script>
