<script setup lang="ts">
import { watch } from 'vue'
import { usePage } from '@inertiajs/vue3'
import { toast, Toaster } from 'vue-sonner'
import type { Data } from '@generated/data'
import AppSidebar from '~/components/AppSidebar.vue'

const page = usePage<Data.SharedProps>()

watch(
  () => page.url,
  () => toast.dismiss()
)

watch(
  () => page.props.flash.error,
  (error) => {
    if (error) toast.error(error)
  },
  { immediate: true }
)
</script>

<template>
  <div class="app-shell">
    <AppSidebar />
    <main class="app-main">
      <slot />
    </main>
  </div>
  <Toaster position="top-right" rich-colors />
</template>
