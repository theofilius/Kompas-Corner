<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    // GET /admin/articles
    public function index(Request $request)
    {
        $q = Article::query()->with('author:id,name');

        if ($status = $request->get('status')) {
            $q->where('status', $status);
        }

        $articles = $q->latest('updated_at')->paginate(20);

        return inertia('Admin/Articles/Index', ['articles' => $articles]);
    }

    // PATCH/PUT /admin/articles/{article}
    public function update(Request $request, Article $article)
    {
        $data = $request->validate([
            'title'       => 'sometimes|string|max:180',
            'excerpt'     => 'sometimes|nullable|string|max:300',
            'body'        => 'sometimes|string',
            'cover_image' => 'sometimes|nullable|string',
            'status'      => 'sometimes|in:draft,published',
            'published_at'=> 'sometimes|nullable|date',
        ]);

        $article->update($data);

        return back()->with('success', 'Artikel diperbarui (admin).');
    }

    // DELETE /admin/articles/{article}
    public function destroy(Article $article)
    {
        $article->delete();
        return back()->with('success', 'Artikel dihapus (admin).');
    }
}