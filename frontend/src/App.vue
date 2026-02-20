<script setup lang="ts">
import { RouterView } from 'vue-router'
import NotificationToast from '@/components/common/NotificationToast.vue'
</script>

<template>
  <!-- Page transition wrapper -->
  <RouterView v-slot="{ Component }">
    <Transition name="page" mode="out-in">
      <component :is="Component" />
    </Transition>
  </RouterView>

  <!-- Global notification toasts -->
  <NotificationToast />
</template>
