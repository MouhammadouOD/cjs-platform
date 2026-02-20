<template>
  <div class="overflow-x-auto rounded-xl border border-gray-200">
    <table class="min-w-full divide-y divide-gray-200">
      <thead class="bg-gray-50">
        <tr>
          <th
            v-for="col in columns"
            :key="col.key"
            class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider select-none"
            :class="col.sortable ? 'cursor-pointer hover:bg-gray-100' : ''"
            @click="col.sortable ? emit('sort', col.key) : undefined"
          >
            <div class="flex items-center gap-1">
              {{ col.label }}
              <span v-if="col.sortable" class="text-gray-400">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </span>
            </div>
          </th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-100">
        <!-- Loading skeletons -->
        <template v-if="loading">
          <tr v-for="i in 5" :key="i" data-testid="skeleton-row">
            <td v-for="col in columns" :key="col.key" class="px-6 py-4">
              <div class="skeleton h-4 w-full" />
            </td>
          </tr>
        </template>

        <!-- Empty state -->
        <tr v-else-if="!rows.length">
          <td :colspan="columns.length" class="px-6 py-12 text-center text-gray-400">
            <slot name="empty">Aucun résultat.</slot>
          </td>
        </tr>

        <!-- Rows -->
        <template v-else>
          <tr
            v-for="(row, idx) in rows"
            :key="row.id ?? idx"
            class="hover:bg-gray-50 transition-colors"
          >
            <td v-for="col in columns" :key="col.key" class="px-6 py-4 text-sm text-gray-900">
              <slot :name="col.key" :row="row" :value="(row as Record<string, unknown>)[col.key]">
                {{ (row as Record<string, unknown>)[col.key] }}
              </slot>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
export interface TableColumn {
  key: string
  label: string
  sortable?: boolean
}

const props = withDefaults(defineProps<{
  columns: TableColumn[]
  rows: Record<string, unknown>[]
  loading?: boolean
}>(), {
  loading: false,
})

const emit = defineEmits<{ sort: [key: string] }>()
</script>
