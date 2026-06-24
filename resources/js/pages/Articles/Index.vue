<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import articlesRoute from '@/routes/articles';
import AppHeaderLayout from '@/layouts/app/AppHeaderLayout.vue';

defineProps<{
  articles: any; // pagination object
  search?: string;
}>();
</script>

<template>
    <AppHeaderLayout>
  <section class="max-w-4xl mx-auto px-4 py-10">
    <h1 class="text-3xl font-semibold mb-6">Berita Terbaru</h1>

    <form method="get" :action="articlesRoute.index.url()" class="mb-6 flex gap-2">
      <input
        type="text"
        name="q"
        :value="props.search || ''"
        placeholder="Cari judul atau ringkasan..."
        class="w-full border rounded px-3 py-2"
      />
      <button type="submit" class="px-4 py-2 rounded bg-black text-white">Cari</button>
    </form>

    <div v-if="articles.data.length" class="space-y-6">
      <article v-for="a in articles.data" :key="a.id" class="border rounded-lg p-4 hover:bg-gray-50">
        <h2 class="text-xl font-bold">
          <Link :href="articlesRoute.show.url(a.slug)">{{ a.title }}</Link>
        </h2>
        <p class="text-sm text-gray-500 mt-1">
          Dipublikasikan: {{ new Date(a.published_at).toLocaleString() }} · Penulis: {{ a.author?.name }} · Kategori: {{ a.category?.name ?? '-' }}
        </p>
        <p v-if="a.excerpt" class="mt-3 text-gray-700">{{ a.excerpt }}</p>
      </article>
    </div>

    <p v-else class="text-gray-600">Tidak ada artikel{{ props.search ? ' untuk pencarian "' + props.search + '"' : '' }}.</p>

    <Pagination :links="articles.links" />
  </section>
  </AppHeaderLayout>
</template>

<script lang="ts">
import Pagination from '@/components/Pagination.vue';
export default { components: { Pagination } }
</script>
