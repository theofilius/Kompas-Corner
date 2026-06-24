<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Comment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CommentController extends Controller
{
    // POST /articles/{article}/comments
    public function store(Request $request, Article $article)
    {
        $this->authorizeCommenting();

        $data = $request->validate([
            'body' => 'required|string|min:3',
        ]);

        Comment::create([
            'article_id' => $article->id,
            'user_id'    => auth()->id(),
            'body'       => $data['body'],
            'status'     => config('comments.auto_approve', false) ? 'approved' : 'pending',
        ]);

        return back()->with('success', 'Komentar terkirim dan menunggu moderasi.');
    }

    private function authorizeCommenting(): void
    {
        abort_unless(auth()->check(), 401);
    }

    // PUT /comments/{comment}
    public function update(Request $request, Comment $comment)
    {
        $user = Auth::user();
        abort_unless($user && ($user->hasRole('admin') || $comment->user_id === $user->id), 403);

        $data = $request->validate([
            'body' => 'required|string|min:3',
        ]);

        $comment->update(['body' => $data['body']]);

        return back()->with('success', 'Komentar diperbarui.');
    }

    // DELETE /comments/{comment} or /admin/comments/{comment}
    public function destroy(Comment $comment)
    {
        $user = Auth::user();
        abort_unless($user && ($user->hasRole('admin') || $comment->user_id === $user->id), 403);

        $comment->delete();

        return back()->with('success', 'Komentar dihapus.');
    }
}
