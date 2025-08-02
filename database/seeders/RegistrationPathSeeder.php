<?php

namespace Database\Seeders;

use App\Models\RegistrationPath;
use Illuminate\Database\Seeder;

class RegistrationPathSeeder extends Seeder
{
    public function run(): void
    {
        $paths = [
            ['name' => 'Reguler', 'group' => 'Reguler'],
            ['name' => 'Afirmasi', 'group' => 'Non-Reguler'],
            ['name' => 'Tahfiz', 'group' => 'Non-Reguler'],
            ['name' => 'Prestasi', 'group' => 'Non-Reguler'],
            ['name' => 'Undangan', 'group' => 'Non-Reguler'],
        ];

        foreach ($paths as $path) {
            RegistrationPath::firstOrCreate(
                ['name' => $path['name']],
                [
                    'group' => $path['group'],
                    'is_active' => true,
                ]
            );
        }
    }
}
