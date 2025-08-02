<?php

namespace App\Http\Controllers\Admin;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Routing\Controller;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\Response;

class UserController extends Controller
{
    public function index(Request $request)
    {
        $query = User::query();

        if ($request->has('role')) {
            $query->where('role', $request->role);
        }

        if ($request->role === 'student' && $request->has('academicYear')) {
            $query->where('academicYear', $request->academicYear);
        }

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search, $request) {
                $q->where('name', 'like', "%$search%");
                if ($request->role === 'student') {
                    $q->orWhere('nisn', 'like', "%$search%");
                } else {
                    $q->orWhere('email', 'like', "%$search%");
                }
            });
        }

        $users = $query->latest()->paginate(10);

        return response()->json([
            'message' => 'Daftar pengguna berhasil diambil.',
            'data' => $users->through(fn ($user) => $this->transformUser($user)),
        ], Response::HTTP_OK);
    }

    public function store(Request $request)
    {
        $rules = [
            'name' => 'required|string|max:255',
            'role' => 'required|in:admin,student',
            'password' => 'required|string|min:6',
        ];

        if ($request->role === 'admin') {
            $rules['email'] = 'required|email|unique:users,email';
        } else {
            $rules['nisn'] = 'required|unique:users,nisn';
            $rules['academicYear'] = 'required|string';
        }

        $validated = $request->validate($rules);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'] ?? null,
            'nisn' => $validated['nisn'] ?? null,
            'academic_year' => $validated['academicYear'] ?? null,
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
        ]);

        return response()->json([
            'message' => 'Pengguna berhasil ditambahkan.',
            'data' => $this->transformUser($user)
        ], Response::HTTP_CREATED);
    }

    public function update(Request $request, User $user)
    {
        $rules = [
            'name' => 'required|string|max:255',
            'role' => ['required', Rule::in(['admin', 'student'])],
        ];

        if ($request->role === 'admin') {
            $rules['email'] = [
                'required',
                'email',
                Rule::unique('users')->ignore($user->id),
            ];
        } else {
            $rules['nisn'] = [
                'required',
                Rule::unique('users')->ignore($user->id),
            ];
            $rules['academicYear'] = 'required|string';
        }

        if ($request->filled('password')) {
            $rules['password'] = 'nullable|string|min:6';
        }

        $validated = $request->validate($rules);

        $user->update([
            'name' => $validated['name'],
            'email' => $validated['email'] ?? null,
            'nisn' => $validated['nisn'] ?? null,
            'academic_year' => $validated['academicYear'] ?? null,
            'role' => $validated['role'],
            'password' => isset($validated['password'])
                ? Hash::make($validated['password'])
                : $user->password,
        ]);

        return response()->json([
            'message' => 'Pengguna berhasil diperbarui.',
            'data' => $this->transformUser($user)
        ], Response::HTTP_OK);
    }

    public function destroy(User $user)
    {
        $user->delete();

        return response()->json([
            'message' => 'Pengguna berhasil dihapus.',
        ], Response::HTTP_OK);
    }

    private function transformUser(User $user): array
    {
        return [
            'id'    => $user->id,
            'name'  => $user->name,
            'email' => $user->email,
            'nisn'  => $user->nisn,
            'role'  => $user->role,
            'academicYear' => $user->academic_year,
        ];
    }
}
