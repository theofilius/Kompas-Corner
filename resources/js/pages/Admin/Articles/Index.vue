<script setup lang="ts">
import { Link, useForm } from '@inertiajs/vue3';
import AppLayout from '@/layouts/AppLayout.vue';
import admin from '@/lib/adminRoutes';
import author from '@/routes/author';
import AppHeaderLayout from '@/layouts/app/AppHeaderLayout.vue';

defineProps<{
  articles: any; // pagination + with author
}>();

const delForm = useForm({});
const removeArticle = (id) => {
  if (confirm('Hapus artikel ini?')) {
    delForm.delete(admin.articles.destroy.url(id), { preserveScroll: true });
  }
};
</script>

<template>
  <AppHeaderLayout>
  <section class="max-w-6xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-semibold mb-6">Kelola Semua Artikel</h1>

    <div class="overflow-x-auto border rounded">
      <table class="min-w-full text-sm">
        <thead class="bg-gray-50 text-left">
          <tr>
            <th class="p-3">Judul</th>
            <th class="p-3">Author</th>
            <th class="p-3">Status</th>
            <th class="p-3">Updated</th>
            <th class="p-3 w-40">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="a in articles.data" :key="a.id" class="border-t">
            <td class="p-3">{{ a.title }}</td>
            <td class="p-3">{{ a.author?.name }}</td>
            <td class="p-3 uppercase">{{ a.status }}</td>
            <td class="p-3">{{ new Date(a.updated_at).toLocaleString() }}</td>
            <td class="p-3 space-x-3">
              <Link :href="author.articles.edit.url(a.id)" class="underline">Edit</Link>
              <button class="underline" @click="removeArticle(a.id)">Hapus</button>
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
