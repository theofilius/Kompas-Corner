<script setup lang="ts">
import { useForm, Link } from '@inertiajs/vue3';
import AppHeaderLayout from '@/layouts/app/AppHeaderLayout.vue';
import articlesRoute from '@/routes/articles';
import { login } from '@/routes';
import { ref } from 'vue';


const props = defineProps({
  article: Object, // includes author + comments (approved)
  auth: Object // jika Breeze melempar user login di shared props
});

const form = useForm({ body: '' });
const delForm = useForm({});
const editForm = useForm({ body: '' });
const editingId = ref<number|null>(null);

const submit = () => {
  form.post(articlesRoute.comments.store.url(props.article.id), {
    preserveScroll: true,
    onSuccess: () => form.reset('body')
  });
};

const removeComment = (id) => {
  if (confirm('Hapus komentar ini?')) {
    delForm.delete(`/comments/${id}`, { preserveScroll: true });
  }
};

const startEdit = (c) => {
  editingId.value = c.id;
  editForm.body = c.body;
};

const cancelEdit = () => {
  editingId.value = null;
  editForm.reset('body');
};

const submitEdit = (id) => {
  editForm.put(`/comments/${id}`, {
    preserveScroll: true,
    onSuccess: () => cancelEdit(),
  });
};
</script>

<template>
  <AppHeaderLayout>
  <article class="max-w-3xl mx-auto px-4 py-10">
    <div class="mb-4">
      <Link :href="articlesRoute.index.url()" class="text-sm underline">← Kembali ke daftar</Link>
    </div>
    <header class="mb-6">
      <h1 class="text-3xl font-bold leading-tight">{{ article.title }}</h1>
      <p class="text-gray-500 mt-2">
        {{ article.author?.name }} · Kategori: {{ article.category?.name ?? '-' }} ·
        {{ article.published_at ? new Date(article.published_at).toLocaleString() : '—' }}
      </p>
    </header>

    <img v-if="article.cover_image" :src="article.cover_image" alt="" class="rounded mb-6 w-full">

    <div class="prose max-w-none" v-html="article.body"></div>

    <section class="mt-10">
      <h2 class="text-xl font-semibold mb-4">Komentar</h2>

      <div v-if="auth?.user" class="mb-6">
        <form @submit.prevent="submit" class="space-y-3">
          <textarea v-model="form.body" rows="3"
                    class="w-full border rounded p-3"
                    placeholder="Tulis komentar…"></textarea>
          <div class="flex items-center gap-3">
            <button type="submit"
                    class="px-4 py-2 rounded bg-black text-white"
                    :disabled="form.processing">
              Kirim
            </button>
            <span v-if="form.errors.body" class="text-red-600 text-sm">{{ form.errors.body }}</span>
          </div>
          <p v-if="form.recentlySuccessful" class="text-green-700 text-sm">Komentar dikirim.</p>
        </form>
      </div>
      <p v-else class="text-sm text-gray-600">
        <Link :href="login.url()" class="underline">Login</Link> untuk menulis komentar.
      </p>

      <ul class="space-y-4">
        <li v-for="c in article.comments" :key="c.id" :id="'comment-' + c.id" class="border rounded p-3">
          <div class="flex items-start justify-between gap-4">
            <p class="text-sm text-gray-500 mb-2">{{ c.user?.name }} · {{ new Date(c.created_at).toLocaleString() }}</p>
            <div class="space-x-3" v-if="auth?.isAdmin || auth?.user?.id === c.user_id">
              <button class="text-xs underline" @click="startEdit(c)">Edit</button>
              <button class="text-xs underline" @click="removeComment(c.id)">Hapus</button>
            </div>
          </div>

          <div v-if="editingId === c.id" class="space-y-2">
            <textarea v-model="editForm.body" rows="3" class="w-full border rounded p-2"></textarea>
            <div class="flex gap-2">
              <button class="px-3 py-1 rounded bg-black text-white" :disabled="editForm.processing" @click="submitEdit(c.id)">Simpan</button>
              <button class="px-3 py-1 rounded border" @click="cancelEdit">Batal</button>
            </div>
            <p v-if="editForm.errors.body" class="text-sm text-red-600">{{ editForm.errors.body }}</p>
          </div>
          <div v-else class="text-gray-800 whitespace-pre-line">{{ c.body }}</div>
        </li>
      </ul>
    </section>
  </article>
  </AppHeaderLayout>
</template>
