import { defineStore } from 'pinia'
import { ref } from 'vue'

export type NotificationType = 'success' | 'error' | 'warning' | 'info'

export interface Notification {
  id: string
  type: NotificationType
  message: string
  duration: number
}

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref<Notification[]>([])

  function add(notification: Omit<Notification, 'id'>): void {
    const id = crypto.randomUUID()
    notifications.value.push({ id, ...notification })

    if (notification.duration > 0) {
      setTimeout(() => remove(id), notification.duration)
    }
  }

  function remove(id: string): void {
    const index = notifications.value.findIndex((n) => n.id === id)
    if (index !== -1) notifications.value.splice(index, 1)
  }

  const success = (message: string, duration = 4000) =>
    add({ type: 'success', message, duration })

  const error = (message: string, duration = 6000) =>
    add({ type: 'error', message, duration })

  const warning = (message: string, duration = 5000) =>
    add({ type: 'warning', message, duration })

  const info = (message: string, duration = 4000) =>
    add({ type: 'info', message, duration })

  return {
    notifications,
    add,
    remove,
    success,
    error,
    warning,
    info,
  }
})
