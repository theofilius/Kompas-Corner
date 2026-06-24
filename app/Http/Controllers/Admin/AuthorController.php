<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthorController extends Controller
{
    // GET /admin/authors
    public function index()
    {
        $authors = User::whereHas('roles', fn($q)=>$q->where('name','author'))
            ->select(['id','name','email'])
            ->paginate(20);

        return inertia('Admin/Authors/Index', ['authors' => $authors]);
    }

    // POST /admin/authors
    public function store(Request $request)
    {
        $data = $request->validate([
            'name'     => 'required|string|max:120',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
        ]);

        $user = User::create([
            'name' => $data['name'],
            'email'=> $data['email'],
            'password' => Hash::make($data['password']),
        ]);
        // jika pakai Spatie Permission:
        if (method_exists($user, 'assignRole')) {
            $user->assignRole('author');
        }

        return back()->with('success', 'Author dibuat.');
    }

    // PUT/PATCH /admin/authors/{user}
    public function update(Request $request, User $author)
    {
        $data = $request->validate([
            'name'  => 'sometimes|required|string|max:120',
            'email' => 'sometimes|required|email|unique:users,email,'.$author->id,
            'password' => 'nullable|string|min:8',
        ]);

        if (!empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

        $author->update($data);

        return back()->with('success', 'Author diperbarui.');
    }

    // DELETE /admin/authors/{user}
    public function destroy(User $author)
    {
        $author->delete();
        return back()->with('success', 'Author dihapus.');
    }
}