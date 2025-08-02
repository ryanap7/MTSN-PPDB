<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    
    public function run(): void
    {
        // Admin Users
        User::create([
            'name' => 'Admin',
            'email' => 'admin@ppdb.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        User::create([
            'name' => 'Fajar Nugroho',
            'email' => 'fajar@admin.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        User::create([
            'name' => 'Maya Sari',
            'email' => 'maya@admin.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // Student Users
        User::create([
            'name' => 'Ryan',
            'nisn' => '12345',
            'password' => Hash::make('password'),
            'role' => 'student',
            'academic_year' => '2025/2026',
        ]);

        User::create([
            'name' => 'Siti Aminah',
            'nisn' => '1234567890',
            'password' => Hash::make('password'),
            'role' => 'student',
            'academic_year' => '2025/2026',
        ]);

        User::create([
            'name' => 'Dimas Pratama',
            'nisn' => '0987654321',
            'password' => Hash::make('password'),
            'role' => 'student',
            'academic_year' => '2025/2026',
        ]);

        User::create([
            'name' => 'Nurul Hikmah',
            'nisn' => '8899001122',
            'password' => Hash::make('password'),
            'role' => 'student',
            'academic_year' => '2025/2026',
        ]);

        User::create([
            'name' => 'Bagus Prakoso',
            'nisn' => '6677889900',
            'password' => Hash::make('password'),
            'role' => 'student',
            'academic_year' => '2025/2026',
        ]);
    }
}
