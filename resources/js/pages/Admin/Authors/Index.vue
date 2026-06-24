<script setup>
import { useForm } from '@inertiajs/vue3';
import AppLayout from '@/layouts/AppLayout.vue';
import admin from '@/lib/adminRoutes';
import AppHeaderLayout from '@/layouts/app/AppHeaderLayout.vue';

const props = defineProps({
  authors: Object // pagination
});

const createForm = useForm({ name: '', email: '', password: '' });

const createAuthor = () => {
  createForm.post(admin.authors.store.url(), { preserveScroll: true });
};

const updateForm = useForm({ name: '', email: '', password: '' });
const startEdit = (a) => {
  updateForm.name = a.name;
  updateForm.email = a.email;
  updateForm.password = '';
  updateForm._id = a.id;
};
const updateAuthor = () => {
  updateForm.post(admin.authors.update.url(updateForm._id), {
    method: 'put', preserveScroll: true
  });
};

const delForm = useForm({});
const removeAuthor = (id) => {
  if (confirm('Hapus author ini?')) {
    delForm.delete(admin.authors.destroy.url(id), { preserveScroll: true });
  }
};
</script>

<template>
  <app-header-layout>
  <section class="max-w-5xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-semibold mb-6">Kelola Author</h1>

    <div class="grid md:grid-cols-2 gap-6">
      <form @submit.prevent="createAuthor" class="border rounded p-4 space-y-3">
        <h2 class="font-semibold">Buat Author</h2>
        <input v-model="createForm.name" type="text" placeholder="Nama" class="w-full border rounded p-2">
        <input v-model="createForm.email" type="email" placeholder="Email" class="w-full border rounded p-2">
        <input v-model="createForm.password" type="password" placeholder="Password" class="w-full border rounded p-2">
        <button class="px-4 py-2 rounded bg-black text-white" :disabled="createForm.processing">Simpan</button>
        <div class="text-red-600 text-sm" v-if="Object.keys(createForm.errors).length">
          {{ createForm.errors }}
        </div>
      </form>

      <form v-if="updateForm._id" @submit.prevent="updateAuthor" class="border rounded p-4 space-y-3">
        <h2 class="font-semibold">Edit Author</h2>
        <input v-model="updateForm.name" type="text" placeholder="Nama" class="w-full border rounded p-2">
        <input v-model="updateForm.email" type="email" placeholder="Email" class="w-full border rounded p-2">
        <input v-model="updateForm.password" type="password" placeholder="Password (opsional)" class="w-full border rounded p-2">
        <button class="px-4 py-2 rounded bg-black text-white" :disabled="updateForm.processing">Update</button>
      </form>
    </div>

    <div class="overflow-x-auto border rounded mt-8">
      <table class="min-w-full text-sm">
        <thead class="bg-gray-50 text-left">
          <tr>
            <th class="p-3">Nama</th>
            <th class="p-3">Email</th>
            <th class="p-3 w-40">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="a in authors.data" :key="a.id" class="border-t">
            <td class="p-3">{{ a.name }}</td>
            <td class="p-3">{{ a.email }}</td>
            <td class="p-3 space-x-3">
              <button class="underline" @click="startEdit(a)">Edit</button>
              <button class="underline" @click="removeAuthor(a.id)">Hapus</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
  </app-header-layout>
</template>
