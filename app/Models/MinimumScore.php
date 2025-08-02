<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class MinimumScore extends Model
{
    use HasFactory;

    protected $fillable = [
        'academic_year_id',
        'class',
        'semester',
        'subject',
        'minimum_score',
    ];

    public function academicYear()
    {
        return $this->belongsTo(AcademicYear::class);
    }
}
