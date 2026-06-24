<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Public\ArticleController as PublicArticleController;
use App\Http\Controllers\Author\ArticleController as AuthorArticleController;
use App\Http\Controllers\Admin\AuthorController as AdminAuthorController;
use App\Http\Controllers\Admin\ArticleController as AdminArticleController;
use App\Http\Controllers\CommentController;

// Redirect homepage to public articles listing
Route::redirect('/', '/articles')->name('home');

// Dashboard is not used; removed

// ===================== PUBLIC (User) =====================
// List & detail berita (tanpa login)
Route::get('/articles', [PublicArticleController::class, 'index'])->name('articles.index');
Route::get('/articles/{article:slug}', [PublicArticleController::class, 'show'])->name('articles.show');

// Komentar: butuh login (role: user/author/admin yang terotentikasi)
Route::post('/articles/{article}/comments', [CommentController::class, 'store'])
    ->middleware(['auth'])
    ->name('articles.comments.store');

// User dapat mengedit/menghapus komennya sendiri (atau admin)
Route::middleware(['auth'])->group(function () {
    Route::put('/comments/{comment}', [CommentController::class, 'update'])->name('comments.update');
    Route::delete('/comments/{comment}', [CommentController::class, 'destroy'])->name('comments.destroy');
});

// ===================== AUTHOR =====================
// Catatan: middleware 'role:author' mengasumsikan penggunaan Spatie Laravel Permission
Route::middleware(['auth', 'role:author'])->prefix('author')->name('author.')->group(function () {
    // CRUD berita milik author
    Route::resource('articles', AuthorArticleController::class);
});

// ===================== ADMIN =====================
// Admin mengelola author & semua berita
Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    // Kelola author (buat, ubah status, hapus)
    Route::resource('authors', AdminAuthorController::class)->only(['index', 'store', 'update', 'destroy']);

    // Kelola semua berita (review/update/hapus)
    Route::resource('articles', AdminArticleController::class)->only(['index', 'update', 'destroy']);

    // Hapus komentar (admin - path khusus admin juga tersedia)
    Route::delete('comments/{comment}', [CommentController::class, 'destroy'])->name('admin.comments.destroy');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
