<template>
  <div class="flex flex-col w-64 border-r border-gray-200 bg-white">
    <!-- Logo -->
    <div class="h-16 flex items-center px-6 border-b border-gray-100 flex-shrink-0">
      <RouterLink to="/" class="flex items-center gap-2">
        <div class="w-8 h-8 bg-cjs-vert rounded-lg flex items-center justify-center">
          <span class="text-white font-bold text-xs">CJS</span>
        </div>
        <span class="font-bold text-gray-900 truncate">
          Consortium Jeunesse
        </span>
      </RouterLink>
    </div>

    <!-- Main Navigation -->
    <nav class="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
      <RouterLink
        v-for="item in navItems"
        :key="item.name"
        :to="item.href"
        class="group flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200"
        :class="[
          route.path === item.href
            ? 'bg-cjs-vert text-white shadow-lg shadow-cjs-vert/20'
            : 'text-gray-600 hover:bg-gray-100'
        ]"
      >
        <component
          :is="item.icon"
          class="mr-3 h-5 w-5 shrink-0"
          :class="[route.path === item.href ? 'text-white' : 'text-gray-400 group-hover:text-gray-500']"
        />
        {{ item.label }}
      </RouterLink>
    </nav>

    <!-- User Profile & Settings -->
    <div class="p-4 border-t border-gray-100">
      <div class="flex items-center gap-3 px-2 py-3 rounded-xl hover:bg-gray-50 transition-colors group">
        <div class="w-10 h-10 rounded-full bg-cjs-vert/10 flex items-center justify-center text-cjs-vert font-bold">
          {{ userInitials }}
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-bold text-gray-900 truncate">{{ authStore.user?.prenom }} {{ authStore.user?.name }}</p>
          <p class="text-xs text-gray-500 truncate capitalize">{{ authStore.user?.role }}</p>
        </div>
      </div>
      
      <button
        @click="handleLogout"
        class="mt-2 w-full flex items-center px-3 py-2.5 text-sm font-medium text-cjs-rouge rounded-xl hover:bg-red-50 transition-all duration-200"
      >
        <svg class="mr-3 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4-4H3m6 16v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2h2a2 2 0 012 2v1z" /></svg>
        Déconnexion
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const route     = useRoute()
const router    = useRouter()
const authStore = useAuthStore()

const userInitials = computed(() => {
  const p = authStore.user?.prenom?.[0] || ''
  const n = authStore.user?.name?.[0] || ''
  return (p + n).toUpperCase()
})

const navItems = [
  {
    name: 'dashboard',
    label: 'Tableau de bord',
    href: '/dashboard',
    icon: {
      template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>`
    }
  },
  {
    name: 'membres',
    label: 'Gestion Membres',
    href: '/membres',
    icon: {
      template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`
    }
  }
]

async function handleLogout() {
  await authStore.logout()
  router.push('/login')
}
</script>
