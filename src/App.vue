<script setup>
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import PublicLayout from '@/layouts/PublicLayout.vue'
import AppLayout from '@/layouts/AppLayout.vue'

const route = useRoute()
const layoutComponent = computed(() => (route.meta?.layout === 'app' ? AppLayout : PublicLayout))
</script>

<template>
  <component :is="layoutComponent">
    <RouterView />
  </component>
</template>
