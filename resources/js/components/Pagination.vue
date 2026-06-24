<script setup lang="ts">
const props = defineProps<{
  links?: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
}>();
</script>

<template>
  <nav v-if="links && links.length" class="mt-6 flex flex-wrap gap-2">
    <a v-for="(link, i) in links" :key="i"
       :href="link.url || '#'"
       v-html="link.label"
       class="px-3 py-1 rounded border text-sm"
       :class="[
         link.active ? 'bg-black text-white border-black' : 'bg-white text-gray-700 hover:bg-gray-100',
         !link.url && 'opacity-50 cursor-not-allowed'
       ]"
       @click.prevent="!link.url ? null : (window.location = link.url)">
    </a>
  </nav>
</template>