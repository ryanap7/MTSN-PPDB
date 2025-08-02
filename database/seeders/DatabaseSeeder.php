<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            SystemSettingSeeder::class,
            AcademicYearSeeder::class,
            RegistrationPathSeeder::class,
            MinimumScoreSeeder::class,
        ]);
    }
}
