<?php

namespace App\Http\Controllers\Admin;

use App\Models\SystemSetting;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\Response;

class SystemSettingController extends Controller
{
    public function index()
    {
        $setting = SystemSetting::first();

        return response()->json([
            'message' => 'Data pengaturan berhasil diambil.',
            'data'    => $this->transformSetting($setting),
        ], Response::HTTP_OK);
    }

    public function update(Request $request)
    {
        $setting = SystemSetting::firstOrCreate([]);

        $validator = Validator::make($request->all(), [
            'school_name'       => 'nullable|string|max:255',
            'address'           => 'nullable|string',
            'contact'           => 'nullable|string|max:100',
            'email'             => 'nullable|email|max:255',
            'accreditation'     => 'nullable|string|in:A,B,C,Belum Terakreditasi',
            'instagram'         => 'nullable|url|max:255',
            'facebook'          => 'nullable|url|max:255',
            'youtube'           => 'nullable|url|max:255',
            'whatsapp'          => 'nullable|string|max:20',
            'whatsapp_active'   => 'nullable|boolean',
            'logo'              => 'nullable|image|mimes:jpg,jpeg,png|max:5120',
            'login_background'  => 'nullable|image|mimes:jpg,jpeg,png|max:5120',
            'brochure'          => 'nullable|mimes:pdf|max:5120',
            'guide'             => 'nullable|mimes:pdf|max:5120',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validasi gagal.',
                'errors'  => $validator->errors(),
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $setting->fill($request->only([
            'school_name', 'address', 'contact', 'email', 'accreditation',
            'instagram', 'facebook', 'youtube', 'whatsapp', 'whatsapp_active'
        ]));

        foreach ([
            'logo' => ['column' => 'logo_path', 'folder' => 'uploads/system/logo'],
            'login_background' => ['column' => 'login_background_path', 'folder' => 'uploads/system/background'],
            'brochure' => ['column' => 'brochure_path', 'folder' => 'uploads/system/brochure'],
            'guide' => ['column' => 'guide_path', 'folder' => 'uploads/system/guide'],
        ] as $inputName => $config) {
            $columnName = $config['column'];
            $folder = $config['folder'];
        
            if ($request->hasFile($inputName)) {
                if ($setting->$columnName) {
                    Storage::disk('public')->delete(
                        str_replace(asset('storage') . '/', '', $setting->$columnName)
                    );
                }
        
                // Simpan file ke folder khusus
                $path = $request->file($inputName)->store($folder, 'public');
                $setting->$columnName = asset('storage/' . $path);
            }
        }
        
        
        $setting->save();

        return response()->json([
            'message' => 'Pengaturan berhasil diperbarui.',
            'data'    => $this->transformSetting($setting),
        ], Response::HTTP_OK);
    }

    private function transformSetting(?SystemSetting $setting): ?array
    {
        if (!$setting) return null;

        return [
            'school_name'      => $setting->school_name,
            'address'          => $setting->address,
            'contact'          => $setting->contact,
            'email'            => $setting->email,
            'accreditation'    => $setting->accreditation,
            'instagram'        => $setting->instagram,
            'facebook'         => $setting->facebook,
            'youtube'          => $setting->youtube,
            'whatsapp'         => $setting->whatsapp,
            'whatsapp_active'  => (bool) $setting->whatsapp_active,
            'logo'             => $setting->logo_path,
            'login_background' => $setting->login_background_path,
            'brochure'         => $setting->brochure_path,
            'guide'            => $setting->guide_path,

        ];
    }
}
