<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import AppLayout from '@/layouts/AppLayout.vue';
import author from '@/routes/author';
import AppHeaderLayout from '@/layouts/app/AppHeaderLayout.vue';

defineProps<{ articles: any }>();
</script>

<template>

<AppHeaderLayout>
  <section class="max-w-5xl mx-auto px-4 py-10">
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-semibold">Artikel Saya</h1>
      <Link :href="author.articles.create.url()" class="px-4 py-2 rounded bg-black text-white">+ Artikel</Link>
    </div>

    <div class="overflow-x-auto border rounded">
      <table class="min-w-full text-sm">
        <thead class="bg-gray-50 text-left">
          <tr>
            <th class="p-3">Judul</th>
            <th class="p-3">Status</th>
            <th class="p-3">Dipublikasikan</th>
            <th class="p-3 w-32">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="a in articles.data" :key="a.id" class="border-t">
            <td class="p-3">{{ a.title }}</td>
            <td class="p-3 uppercase">{{ a.status }}</td>
            <td class="p-3">{{ a.published_at ? new Date(a.published_at).toLocaleString() : '-' }}</td>
            <td class="p-3">
              <Link :href="author.articles.edit.url(a.id)" class="underline">Edit</Link>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Pagination :links="articles.links" />
  </section>
</AppHeaderLayout>
</template>

<script lang="ts">
import Pagination from '@/components/Pagination.vue';
export default { components: { Pagination } }
</script>
