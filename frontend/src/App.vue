<template>
  <div class="flex flex-col min-h-screen">
    <!-- Navbar (only for non-auth/non-fullscreen pages) -->
    <AppNavbar v-if="!route.meta.hideLayout" />

    <!-- Main Content with router view and transitions -->
    <main class="flex-grow">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <!-- Footer (only for non-auth/non-fullscreen pages) -->
    <AppFooter v-if="!route.meta.hideLayout" />

    <!-- Global notification toasts -->
    <NotificationToast />
  </div>
</template>

<script setup lang="ts">
import { useRoute, RouterView } from 'vue-router'
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import NotificationToast from '@/components/common/NotificationToast.vue'

const route = useRoute()
</script>

<style>
/* Page transitions */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Base transitions */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease-out;
}
.slide-down-enter-from,
.slide-down-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}
</style>