<template>
  <div class="min-h-screen bg-gray-50 flex overflow-hidden h-screen">
    <!-- Sidebar (Desktop) -->
    <AppSidebar class="hidden lg:flex flex-shrink-0" />

    <!-- Mobile sidebar (overlay) -->
    <Transition name="fade">
      <div v-if="sidebarOpen" class="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
        <div class="fixed inset-0 bg-gray-600 bg-opacity-75" aria-hidden="true" @click="sidebarOpen = false"></div>
        <Transition name="slide-right">
          <AppSidebar class="relative flex-1 flex flex-col max-w-xs w-full bg-white" @close="sidebarOpen = false" />
        </Transition>
      </div>
    </Transition>

    <div class="flex flex-col w-0 flex-1 overflow-hidden">
      <!-- Header -->
      <header class="relative z-10 flex-shrink-0 flex h-16 bg-white shadow-sm lg:hidden">
        <button
          type="button"
          class="px-4 border-r border-gray-200 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cjs-vert lg:hidden"
          @click="sidebarOpen = true"
        >
          <span class="sr-only">Open sidebar</span>
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <div class="flex-1 px-4 flex justify-between">
          <div class="flex-1 flex items-center">
             <span class="text-xl font-bold text-gray-900">CJS</span>
          </div>
        </div>
      </header>

      <!-- Main content -->
      <main class="flex-1 relative overflow-y-auto focus:outline-none py-6">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
           <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppSidebar from './AppSidebar.vue'

const sidebarOpen = ref(false)
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.slide-right-enter-active, .slide-right-leave-active { transition: transform 0.3s ease; }
.slide-right-enter-from, .slide-right-leave-to { transform: translateX(-100%); }
</style>
