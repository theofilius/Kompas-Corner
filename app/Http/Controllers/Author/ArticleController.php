<?php

namespace App\Http\Controllers\Author;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Auth;
use App\Models\Category;
use Illuminate\Support\Str;

class ArticleController extends Controller
{
    // GET /author/articles
    public function index()
    {
        $articles = Article::where('user_id', Auth::id())
            ->latest('updated_at')
            ->paginate(15);

        return inertia('Author/Articles/Index', ['articles' => $articles]);
    }

    // GET /author/articles/create
    public function create()
    {
        $categories = Category::orderBy('name')->get(['id','name']);
        return inertia('Author/Articles/Create', [
            'categories' => $categories,
        ]);
    }

    // POST /author/articles
    public function store(Request $request)
    {
        $data = $request->validate([
            'title'       => 'required|string|max:180',
            'excerpt'     => 'nullable|string|max:300',
            'body'        => 'required|string',
            'cover_image' => 'nullable|image|mimes:jpg,jpeg,png,webp,gif|max:2048',
            'status'      => 'required|in:draft,published',
            'category_id' => 'required|exists:categories,id',
        ]);

        $data['user_id'] = Auth::id();
        $data['slug']    = Str::slug($data['title']);
        
        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('covers', 'public');
            $data['cover_image'] = $path; // stored relative path
        }
        if ($data['status'] === 'published' && empty($data['published_at'])) {
            $data['published_at'] = now();
        }

        $article = Article::create($data);

        return redirect()->route('author.articles.edit', $article)->with('success', 'Artikel dibuat.');
    }

    // GET /author/articles/{article}/edit
    public function edit(Article $article)
    {
        $this->authorizeOwnership($article);
        $categories = Category::orderBy('name')->get(['id','name']);
        return inertia('Author/Articles/Edit', [
            'article' => $article,
            'categories' => $categories,
        ]);
    }

    // PUT/PATCH /author/articles/{article}
    public function update(Request $request, Article $article)
    {
        $this->authorizeOwnership($article);

        $data = $request->validate([
            'title'       => 'required|string|max:180',
            'excerpt'     => 'nullable|string|max:300',
            'body'        => 'required|string',
            'cover_image' => 'nullable|image|mimes:jpg,jpeg,png,webp,gif|max:2048',
            'status'      => 'required|in:draft,published',
            'category_id' => 'required|exists:categories,id',
        ]);

        if ($article->title !== $data['title']) {
            $data['slug'] = Str::slug($data['title']);
        }

        if ($data['status'] === 'published' && !$article->published_at) {
            $data['published_at'] = now();
        }
        if ($data['status'] === 'draft') {
            $data['published_at'] = null;
        }

        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('covers', 'public');
            $data['cover_image'] = $path;
        } else {
            unset($data['cover_image']);
        }

        $article->update($data);

        return back()->with('success', 'Artikel diperbarui.');
    }

    // DELETE /author/articles/{article}
    public function destroy(Article $article)
    {
        $this->authorizeOwnership($article);
        $article->delete();
        return redirect()->route('author.articles.index')->with('success', 'Artikel dihapus.');
    }

    private function authorizeOwnership(Article $article): void
    {
        abort_unless($article->user_id === auth()->id(), 403);
    }
}
