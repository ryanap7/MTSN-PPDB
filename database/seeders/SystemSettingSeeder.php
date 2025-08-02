<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\SystemSetting;

class SystemSettingSeeder extends Seeder
{
    public function run(): void
    {
        SystemSetting::create([
            'school_name'   => 'MAN 1 Kota Tangerang Selatan',
            'address'       => 'Jl. Pendidikan No. 123',
            'contact'       => '08123456789',
            'email'         => 'info@sma-contoh.sch.id',
            'accreditation' => 'A',
            'instagram'     => 'https://instagram.com/sma_contoh',
            'facebook'      => 'https://facebook.com/sma_contoh',
            'youtube'       => 'https://youtube.com/sma_contoh',
            'whatsapp'      => '08123456789',
            'logo_path'     => 'http://localhost:8000/images/logo.png',
            'login_background_path'     => 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1600&q=80',
            'whatsapp_active' => true,
        ]);
    }
}
