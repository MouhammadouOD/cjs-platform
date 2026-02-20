<template>
  <header class="sticky top-0 z-40 bg-white shadow-sm">
    <!-- Tricolor bar (flag colors: green | yellow | red) -->
    <div class="flex h-1.5">
      <div class="flex-1 bg-cjs-vert" />
      <div class="flex-1 bg-cjs-jaune" />
      <div class="flex-1 bg-cjs-rouge" />
    </div>

    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2">
          <div class="w-9 h-9 bg-cjs-vert rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-sm">CJS</span>
          </div>
          <span class="font-bold text-gray-900 hidden sm:block">
            Consortium Jeunesse Sénégal
          </span>
        </RouterLink>

        <!-- Desktop nav -->
        <div class="hidden md:flex items-center gap-6">
          <template v-if="!authStore.isAuthenticated">
            <a href="#features" class="text-sm text-gray-600 hover:text-cjs-vert transition-colors">
              Fonctionnalités
            </a>
            <a href="#about" class="text-sm text-gray-600 hover:text-cjs-vert transition-colors">
              À propos
            </a>
            <RouterLink to="/login" class="btn btn-sm btn-ghost">Connexion</RouterLink>
            <RouterLink to="/register" class="btn btn-sm btn-primary">Inscription</RouterLink>
          </template>
          <template v-else>
            <RouterLink to="/dashboard" class="text-sm text-gray-600 hover:text-cjs-vert transition-colors">
              Dashboard
            </RouterLink>
            <RouterLink to="/membres" class="text-sm text-gray-600 hover:text-cjs-vert transition-colors">
              Membres
            </RouterLink>
            <div class="flex items-center gap-3">
              <div class="text-sm">
                <p class="font-medium text-gray-900">{{ authStore.user?.prenom }}</p>
                <p class="text-xs text-gray-500 capitalize">{{ authStore.user?.role }}</p>
              </div>
              <button class="btn btn-sm btn-ghost text-cjs-rouge" @click="handleLogout">
                Déconnexion
              </button>
            </div>
          </template>
        </div>

        <!-- Mobile hamburger -->
        <button
          class="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          @click="menuOpen = !menuOpen"
          :aria-expanded="menuOpen"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              :d="menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'"
            />
          </svg>
        </button>
      </div>

      <!-- Mobile menu -->
      <Transition name="slide-down">
        <div v-if="menuOpen" class="md:hidden pb-4 border-t border-gray-100 pt-3 flex flex-col gap-3">
          <template v-if="!authStore.isAuthenticated">
            <a href="#features" class="text-sm text-gray-600 py-1" @click="menuOpen = false">Fonctionnalités</a>
            <a href="#about" class="text-sm text-gray-600 py-1" @click="menuOpen = false">À propos</a>
            <RouterLink to="/login" class="btn btn-sm btn-ghost w-full" @click="menuOpen = false">Connexion</RouterLink>
            <RouterLink to="/register" class="btn btn-sm btn-primary w-full" @click="menuOpen = false">Inscription</RouterLink>
          </template>
          <template v-else>
            <RouterLink to="/dashboard" class="text-sm text-gray-600 py-1" @click="menuOpen = false">Dashboard</RouterLink>
            <RouterLink to="/membres" class="text-sm text-gray-600 py-1" @click="menuOpen = false">Membres</RouterLink>
            <button class="btn btn-sm btn-ghost text-cjs-rouge w-full" @click="handleLogout">Déconnexion</button>
          </template>
        </div>
      </Transition>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const authStore = useAuthStore()
const router    = useRouter()
const menuOpen  = ref(false)

async function handleLogout() {
  menuOpen.value = false
  await authStore.logout()
  router.push('/')
}
</script>
