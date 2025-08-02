<?php

namespace App\Http\Controllers\Admin;

use App\Models\AgeLimit;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Symfony\Component\HttpFoundation\Response;

class AgeLimitController extends Controller
{
    public function index()
    {
        $ageLimits = AgeLimit::with('academicYear')->latest()->get();

        return response()->json([
            'message' => 'Daftar batas umur berhasil diambil.',
            'data' => $ageLimits,
        ], Response::HTTP_OK);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'academic_year_id' => 'required|exists:academic_years,id',
            'min_age' => 'required|integer|min:1|max:100',
            'max_age' => 'required|integer|min:1|max:100|gte:min_age',
            'reference_date' => 'required|date',
        ]);

        $ageLimit = AgeLimit::updateOrCreate(
            ['academic_year_id' => $validated['academic_year_id']],
            $validated
        );

        return response()->json([
            'message' => 'Batas umur berhasil disimpan.',
            'data' => $ageLimit,
        ], Response::HTTP_CREATED);
    }

    public function update(Request $request, $id)
    {
        $ageLimit = AgeLimit::findOrFail($id);

        $validated = $request->validate([
            'academic_year_id' => 'required|exists:academic_years,id',
            'min_age' => 'required|integer|min:1|max:100',
            'max_age' => 'required|integer|min:1|max:100|gte:min_age',
            'reference_date' => 'required|date',
        ]);

        $ageLimit->update($validated);

        return response()->json([
            'message' => 'Batas umur berhasil diperbarui.',
            'data' => $ageLimit,
        ], Response::HTTP_OK);
    }

    public function destroy($id)
    {
        $ageLimit = AgeLimit::findOrFail($id);
        $ageLimit->delete();

        return response()->json([
            'message' => 'Batas umur berhasil dihapus.',
        ], Response::HTTP_OK);
    }
}
