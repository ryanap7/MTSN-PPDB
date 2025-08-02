<?php

namespace App\Http\Controllers\Admin;

use App\Models\RegistrationPath;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Symfony\Component\HttpFoundation\Response;

class RegistrationPathController extends Controller
{
    public function index(Request $request)
    {
        $query = RegistrationPath::query();

        $paths = $query->latest()->get();

        return response()->json([
            'message' => 'Daftar jalur pendaftaran berhasil diambil.',
            'data' => $paths->map(fn ($path) => $this->transform($path)),
        ], Response::HTTP_OK);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:registration_paths,name',
            'group' => 'nullable|string|max:255',
        ]);

        $path = RegistrationPath::create([
            'name' => $validated['name'],
            'group' => $validated['group'] ?? null,
            'is_active' => true,
        ]);

        return response()->json([
            'message' => 'Jalur pendaftaran berhasil ditambahkan.',
            'data' => $this->transform($path),
        ], Response::HTTP_CREATED);
    }

    public function destroy($id)
    {
        $registrationPath = RegistrationPath::findOrFail($id);

        $registrationPath->delete();

        return response()->json([
            'message' => 'Jalur pendaftaran berhasil dihapus.',
        ], Response::HTTP_OK);
    }

    public function toggle($id)
    {
        $path = RegistrationPath::findOrFail($id);
        $path->update(['is_active' => !$path->is_active]);

        return response()->json([
            'message' => 'Status jalur pendaftaran berhasil diperbarui.',
            'data' => $this->transform($path),
        ], Response::HTTP_OK);
    }

    private function transform(RegistrationPath $path): array
    {
        return [
            'id' => $path->id,
            'name' => $path->name,
            'group' => $path->group,
            'is_active' => $path->is_active,
        ];
    }
}

