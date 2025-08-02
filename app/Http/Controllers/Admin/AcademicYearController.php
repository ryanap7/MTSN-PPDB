<?php

namespace App\Http\Controllers\Admin;

use App\Models\AcademicYear;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\Validator;

class AcademicYearController extends Controller
{
    public function index()
    {
        $years = AcademicYear::orderByDesc('year')->get();

        return response()->json([
            'message' => 'Daftar tahun ajaran berhasil diambil.',
            'data' => $years->map(fn($year) => $this->transform($year)),
        ], Response::HTTP_OK);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'year' => 'required|string|unique:academic_years,year',
            'is_active' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validasi gagal.',
                'errors' => $validator->errors(),
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        if ($request->boolean('is_active')) {
            AcademicYear::where('is_active', true)->update(['is_active' => false]);
        }

        $year = AcademicYear::create([
            'year' => $request->year,
            'is_active' => $request->boolean('is_active', false),
        ]);

        return response()->json([
            'message' => 'Tahun ajaran berhasil ditambahkan.',
            'data' => $this->transform($year),
        ], Response::HTTP_CREATED);
    }

    public function destroy(AcademicYear $academicYear)
    {
        if ($academicYear->is_active) {
            return response()->json([
                'message' => 'Tahun ajaran aktif tidak dapat dihapus.',
            ], Response::HTTP_FORBIDDEN);
        }

        $academicYear->delete();

        return response()->json([
            'message' => 'Tahun ajaran berhasil dihapus.',
        ], Response::HTTP_OK);
    }

    public function activate($id)
    {
        $year = AcademicYear::findOrFail($id);

        if ($year->is_active) {
            $year->update(['is_active' => false]);
        } else {
            AcademicYear::where('is_active', true)->update(['is_active' => false]);
            $year->update(['is_active' => true]);
        }

        $years = AcademicYear::orderByDesc('year')->get();

        return response()->json([
            'message' => $year->is_active
                ? 'Tahun ajaran berhasil diaktifkan.'
                : 'Tahun ajaran dinonaktifkan.',
            'data' => $years->map(fn($y) => $this->transform($y)),
        ], Response::HTTP_OK);
    }

    public function active()
    {
        $year = AcademicYear::where('is_active', true)->first();

        if (!$year) {
            return response()->json([
                'message' => 'Tidak ada tahun ajaran aktif saat ini.',
                'data' => null,
            ], Response::HTTP_OK);
        }

        return response()->json([
            'message' => 'Tahun ajaran aktif berhasil diambil.',
            'data' => $this->transform($year),
        ], Response::HTTP_OK);
    }

    private function transform(AcademicYear $year): array
    {
        return [
            'id' => $year->id,
            'year' => $year->year,
            'is_active' => $year->is_active,
        ];
    }
}
