<?php

namespace App\Http\Controllers\Admin;

use App\Models\RegistrationPath;
use App\Models\RegistrationWave;
use App\Models\WavePathDetail;
use App\Models\WavePathGroup;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpFoundation\Response;

class RegistrationWaveController extends Controller
{
    public function index(Request $request)
    {
        $waves = RegistrationWave::with('academicYear')
            ->select('registration_waves.*')
            ->join('academic_years', 'registration_waves.academic_year_id', '=', 'academic_years.id')
            ->orderByDesc('academic_years.is_active') 
            ->orderByDesc('registration_waves.is_active')
            ->orderByDesc('registration_waves.created_at')
            ->get();

        return response()->json([
            'message' => 'Daftar gelombang berhasil diambil.',
            'data' => $waves->map(fn ($wave) => $this->transform($wave)),
        ], Response::HTTP_OK);
    }

    public function store(Request $request)
{
    $validated = $request->validate([
        'name'              => 'required|string|max:100',
        'start_date'        => 'required|date',
        'end_date'          => 'required|date|after_or_equal:start_date',
        'total_quota'       => 'required|integer|min:1',
        'academic_year_id'  => 'required|exists:academic_years,id',
    ]);

    DB::beginTransaction();

    try {
        $wave = RegistrationWave::create([
            'name'              => $validated['name'],
            'start_date'        => $validated['start_date'],
            'end_date'          => $validated['end_date'],
            'total_quota'       => $validated['total_quota'],
            'academic_year_id'  => $validated['academic_year_id'],
            'is_active'         => false,
        ]);

        $paths = RegistrationPath::where('is_active', true)->get();

        $grouped = $paths->groupBy('group');

        foreach ($grouped as $groupName => $pathsInGroup) {
            $group = WavePathGroup::create([
                'registration_wave_id' => $wave->id,
                'group_name' => $groupName,
                'quota' => 0,
            ]);

            foreach ($pathsInGroup as $path) {
                WavePathDetail::create([
                    'wave_path_group_id'   => $group->id,
                    'registration_path_id' => $path->id,
                    'percentage'           => 0,
                    'calculated_quota'     => 0,
                ]);
            }
        }

        DB::commit();

        return response()->json([
            'message' => 'Gelombang dan pembagian jalur berhasil dibuat.',
            'data'    => $this->transform($wave->load('academicYear')),
        ], Response::HTTP_CREATED);

    } catch (\Exception $e) {
        DB::rollBack();
        return response()->json([
            'message' => 'Terjadi kesalahan saat membuat gelombang.',
            'error'   => $e->getMessage(),
        ], Response::HTTP_INTERNAL_SERVER_ERROR);
    }
}

    public function update(Request $request, $id)
    {
        $wave = RegistrationWave::findOrFail($id);

        $validated = $request->validate([
            'name'              => 'required|string|max:100',
            'start_date'        => 'required|date',
            'end_date'          => 'required|date|after_or_equal:start_date',
            'total_quota'       => 'required|integer|min:1',
            'academic_year_id'  => 'required|exists:academic_years,id',
        ]);

        $wave->update([
            'name'              => $validated['name'],
            'start_date'        => $validated['start_date'],
            'end_date'          => $validated['end_date'],
            'total_quota'       => $validated['total_quota'],
            'academic_year_id'  => $validated['academic_year_id'],
        ]);

        return response()->json([
            'message' => 'Gelombang berhasil diperbarui.',
            'data'    => $this->transform($wave->load('academicYear')),
        ], Response::HTTP_OK);
    }

    public function destroy($id)
    {
        DB::beginTransaction();

        try {
            $wave = RegistrationWave::findOrFail($id);

            foreach ($wave->wavePathGroups as $group) {
                $group->wavePathDetails()->delete();
            }

            $wave->wavePathGroups()->delete();

            $wave->delete();

            DB::commit();

            return response()->json([
                'message' => 'Gelombang dan seluruh relasi berhasil dihapus.',
            ], Response::HTTP_OK);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Terjadi kesalahan saat menghapus gelombang.',
                'error'   => $e->getMessage(),
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    public function toggle($id)
    {
        $wave = RegistrationWave::findOrFail($id);

        if (!$wave->is_active) {
            RegistrationWave::where('is_active', true)->update(['is_active' => false]);
        }

        $wave->update(['is_active' => !$wave->is_active]);

        return response()->json([
            'message' => 'Status gelombang berhasil diperbarui.',
            'data'    => $this->transform($wave),
        ], Response::HTTP_OK);
    }

    public function getQuota($id)
    {
        $wave = RegistrationWave::with([
            'wavePathGroups.wavePathDetails.registrationPath'
        ])->findOrFail($id);

        $result = $wave->wavePathGroups->map(function ($group) {
            return [
                'group_id' => $group->id,
                'group_name' => $group->group_name,
                'quota' => $group->quota,
                'details' => $group->wavePathDetails->map(function ($detail) {
                    return [
                        'id' => $detail->id,
                        'path_name' => $detail->registrationPath->name,
                        'calculated_quota' => $detail->calculated_quota,
                    ];
                }),
            ];
        });

        return response()->json([
            'message'   => 'Data kuota berhasil diambil.',
            'data'      => $result,
        ]);
    }

    public function saveQuota(Request $request, $id)
    {
        $wave = RegistrationWave::with('wavePathGroups.wavePathDetails')->findOrFail($id);

        $validatedData = $request->validate([
            '*.group_id' => 'required|integer|exists:wave_path_groups,id',
            '*.quota'    => 'required|integer|min:0',
            '*.details'  => 'required|array',
            '*.details.*.id' => 'required|integer|exists:wave_path_details,id',
            '*.details.*.calculated_quota' => 'required|integer|min:0',
        ]);

        DB::beginTransaction();

        try {
            foreach ($validatedData as $groupData) {
                $group = $wave->wavePathGroups->firstWhere('id', $groupData['group_id']);
                if (!$group) {
                    throw new \Exception("Group ID {$groupData['group_id']} tidak valid.");
                }

                $group->update(['quota' => $groupData['quota']]);

                foreach ($groupData['details'] as $detailData) {
                    $detail = $group->wavePathDetails->firstWhere('id', $detailData['id']);
                    if (!$detail) {
                        throw new \Exception("Detail ID {$detailData['id']} tidak valid.");
                    }

                    $percentage = $groupData['quota'] > 0
                        ? round(($detailData['calculated_quota'] / $groupData['quota']) * 100, 2)
                        : 0;

                    $detail->update([
                        'calculated_quota' => $detailData['calculated_quota'],
                        'percentage'       => $percentage,
                    ]);
                }
            }

            DB::commit();

            return response()->json([
                'message' => 'Kuota jalur berhasil disimpan.',
                'data' => [],
            ], Response::HTTP_OK);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Terjadi kesalahan saat menyimpan kuota.',
                'error'   => $e->getMessage(),
            ], Response::HTTP_INTERNAL_SERVER_ERROR);
        }
    }

    private function transform(RegistrationWave $wave): array
    {
        return [
            'id'                => $wave->id,
            'name'              => $wave->name,
            'start_date'        => $wave->start_date,
            'end_date'          => $wave->end_date,
            'total_quota'       => $wave->total_quota,
            'is_active'         => $wave->is_active,
            'academic_year'     => [
                'id'   => $wave->academicYear->id ?? null,
                'name' => $wave->academicYear->year ?? null,
            ],
        ];
    }
}
