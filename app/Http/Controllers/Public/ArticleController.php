<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Article;

class ArticleController extends Controller
{
    // GET /articles
    public function index()
    {
        $search = request('q');

        $query = Article::published()
            ->latest('published_at')
            ->select(['id','title','slug','excerpt','cover_image','published_at','user_id'])
            ->with(['author:id,name', 'category:id,name']);

        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('excerpt', 'like', "%{$search}%");
            });
        }

        $articles = $query->paginate(10)->withQueryString();

        // Jika pakai Inertia:
        return inertia('Articles/Index', [
            'articles' => $articles,
            'search' => $search,
        ]);
    }

    // GET /articles/{article:slug}
    public function show(Article $article)
    {
        abort_unless($article->status === 'published', 404);

        $article->load(['author:id,name', 'category:id,name', 'comments' => function($q){
            $q->where('status','approved')->latest();
        }, 'comments.user:id,name']);

        return inertia('Articles/Show', [
            'article' => $article,
        ]);
    }
}
