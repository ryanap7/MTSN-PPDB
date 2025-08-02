<?php

namespace Database\Seeders;

use App\Models\AcademicYear;
use App\Models\MinimumScore;
use Illuminate\Database\Seeder;

class MinimumScoreSeeder extends Seeder
{
    public function run(): void
    {
        $subjects = ['B. Indonesia', 'Matematika', 'IPA', 'B. Inggris', 'Agama', 'IPS'];
        $classes = ['7', '8', '9'];
        $semesters = ['I', 'II'];
        $defaultScore = 70;

        $academicYear = AcademicYear::firstOrCreate(
            ['year' => '2025/2026'],
            ['is_active' => true]
        );

        foreach ($classes as $class) {
            foreach ($subjects as $subject) {
                foreach ($semesters as $semester) {
                    if ($class === '9' && $semester === 'II') {
                        continue; 
                    }

                    MinimumScore::updateOrCreate([
                        'academic_year_id' => $academicYear->id,
                        'class' => $class,
                        'semester' => $semester,
                        'subject' => $subject,
                    ], [
                        'minimum_score' => $defaultScore,
                    ]);
                }
            }
        }
    }
}
