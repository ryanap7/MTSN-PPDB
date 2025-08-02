<?php

namespace App\Http\Controllers\Auth;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\Response;

class AuthController extends Controller
{
    public function loginStudent(Request $request)
    {
        $validated = $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        $user = User::where('nisn', $validated['username'])
            ->where('role', 'student')
            ->first();

        if (!$user) {
            return response()->json([
                'message' => 'Akun siswa tidak ditemukan.',
            ], Response::HTTP_NOT_FOUND);
        }

        if (!Hash::check($validated['password'], $user->password)) {
            throw ValidationException::withMessages([
                'username' => ['NISN atau password salah.'],
            ]);
        }

        $token = $user->createToken('student-token')->plainTextToken;

        return response()->json([
            'message' => 'Login berhasil',
            'user' => [
                'id'   => $user->id,
                'name' => $user->name,
                'nisn' => $user->nisn,
                'role' => $user->role,
                'academicYear' => $user->academic_year,
            ],
            'token' => $token,
        ], Response::HTTP_OK);
    }

    public function loginAdmin(Request $request)
    {
        $validated = $request->validate([
            'username' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $validated['username'])
            ->where('role', 'admin')
            ->first();

        if (!$user) {
            return response()->json([
                'message' => 'Akun admin tidak ditemukan.',
            ], Response::HTTP_NOT_FOUND);
        }

        if (!Hash::check($validated['password'], $user->password)) {
            throw ValidationException::withMessages([
                'username' => ['Email atau password salah.'],
            ]);
        }

        $token = $user->createToken('admin-token')->plainTextToken;

        return response()->json([
            'message' => 'Login berhasil',
            'user' => [
                'id'    => $user->id,
                'name'  => $user->name,
                'email' => $user->email,
                'role'  => $user->role,
            ],
            'token' => $token,
        ], Response::HTTP_OK);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logout berhasil',
        ], Response::HTTP_OK);
    }
}
