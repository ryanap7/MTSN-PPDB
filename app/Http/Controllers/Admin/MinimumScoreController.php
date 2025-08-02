<?php

namespace App\Http\Controllers\Admin;

use App\Models\MinimumScore;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Symfony\Component\HttpFoundation\Response;

class MinimumScoreController extends Controller
{
    public function index()
    {
        $configs = MinimumScore::with('academicYear')->latest()->get();

        return response()->json([
            'message' => 'Daftar konfigurasi nilai minimum berhasil diambil.',
            'data'    => $configs,
        ], Response::HTTP_OK);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'academic_year_id' => 'required|exists:academic_years,id',
            'class'            => 'required|string|max:10',
            'semester'         => 'required|in:Ganjil,Genap',
            'subject'          => 'required|string|max:100',
            'minimum_score'    => 'required|numeric|min:0|max:100',
        ]);

        $config = MinimumScore::create($validated);

        return response()->json([
            'message' => 'Konfigurasi nilai minimum berhasil ditambahkan.',
            'data'    => $config,
        ], Response::HTTP_CREATED);
    }

    public function update(Request $request, $id)
    {
        $config = MinimumScore::findOrFail($id);

        $validated = $request->validate([
            'academic_year_id' => 'required|exists:academic_years,id',
            'class'            => 'required|string|max:10',
            'semester'         => 'required|in:Ganjil,Genap',
            'subject'          => 'required|string|max:100',
            'minimum_score'    => 'required|numeric|min:0|max:100',
        ]);

        $config->update($validated);

        return response()->json([
            'message' => 'Konfigurasi nilai minimum berhasil diperbarui.',
            'data'    => $config,
        ], Response::HTTP_OK);
    }

    public function bulkStore(Request $request)
    {
        $request->validate([
            'academic_year_id'  => 'required|exists:academic_years,id',
            'items'             => 'required|array',
            'items.*.subject'   => 'required|string|max:100',
            'items.*.class'     => 'required|string|max:10',
            'items.*.semester'  => 'required|in:I,II',
            'items.*.minimum_score'     => 'required|numeric|min:0|max:100',
        ]);

        foreach ($request->items as $item) {
            MinimumScore::updateOrCreate(
                [
                    'academic_year_id'  => $request->academic_year_id,
                    'class'             => $item['class'],
                    'semester'          => $item['semester'],
                    'subject'           => $item['subject'],
                ],
                [
                    'minimum_score'     => $item['minimum_score'],
                ]
            );
        }

        return response()->json([
            'message' => 'Konfigurasi nilai minimum berhasil disimpan.',
        ]);
    }


    public function destroy($id)
    {
        $config = MinimumScore::findOrFail($id);
        $config->delete();

        return response()->json([
            'message' => 'Konfigurasi nilai minimum berhasil dihapus.',
        ], Response::HTTP_OK);
    }
}
