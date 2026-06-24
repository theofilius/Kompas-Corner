<script setup lang="ts">
import { useForm, Link } from '@inertiajs/vue3';
import author from '@/routes/author';
import AppHeaderLayout from '@/layouts/app/AppHeaderLayout.vue';

const props = defineProps<{ categories: any[] }>();

const form = useForm({
  title: '',
  excerpt: '',
  body: '',
  cover_image: null,
  status: 'draft',
  category_id: '',
});

const fileChanged = (e) => {
  const file = e.target.files?.[0] ?? null;
  form.cover_image = file;
};

const submit = () => {
  form.post(author.articles.store.url());
};
</script>

<template>
  <AppHeaderLayout>
  <section class="max-w-3xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-semibold mb-6">Tulis Artikel</h1>

    <form @submit.prevent="submit" class="space-y-5">
      <div>
        <label class="block text-sm mb-1">Kategori</label>
        <select v-model="form.category_id" required class="border rounded p-2">
          <option disabled value="">Pilih kategori</option>
          <option v-for="c in props.categories" :key="c.id" :value="c.id">{{ c.name }}</option>
        </select>
        <p v-if="form.errors.category_id" class="text-sm text-red-600">{{ form.errors.category_id }}</p>
      </div>
      <div>
        <label class="block text-sm mb-1">Judul</label>
        <input v-model="form.title" type="text" class="w-full border rounded p-2">
        <p v-if="form.errors.title" class="text-sm text-red-600">{{ form.errors.title }}</p>
      </div>

      <div>
        <label class="block text-sm mb-1">Excerpt (opsional)</label>
        <input v-model="form.excerpt" type="text" class="w-full border rounded p-2">
      </div>

      <div>
        <label class="block text-sm mb-1">Cover Image (opsional)</label>
        <input @change="fileChanged" type="file" accept="image/*" class="w-full border rounded p-2">
      </div>

      <div>
        <label class="block text-sm mb-1">Isi</label>
        <textarea v-model="form.body" rows="10" class="w-full border rounded p-2"></textarea>
        <p v-if="form.errors.body" class="text-sm text-red-600">{{ form.errors.body }}</p>
      </div>

      <div>
        <label class="block text-sm mb-1">Status</label>
        <select v-model="form.status" class="border rounded p-2">
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>

      <div class="flex gap-3">
        <button type="submit" class="px-4 py-2 rounded bg-black text-white" :disabled="form.processing">Simpan</button>
        <Link :href="author.articles.index.url()" class="px-4 py-2 rounded border">Batal</Link>
      </div>
    </form>
  </section>
  </AppHeaderLayout>
</template>
