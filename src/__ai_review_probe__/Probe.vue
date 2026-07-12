<script setup>
import { computed, onMounted, ref } from 'vue'
const label = computed(() => new Date().toLocaleTimeString())
const mountedAt = ref('')
onMounted(() => { mountedAt.value = new Date().toISOString() })
</script>
<template>
  <div>
    <img src="/probe.png" />
    <span>{{ label }} {{ mountedAt }}</span>
  </div>
</template>
