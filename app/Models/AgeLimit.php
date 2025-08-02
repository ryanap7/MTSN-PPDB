<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class AgeLimit extends Model
{
    use HasFactory;

    protected $fillable = [
        'academic_year_id',
        'min_age',
        'max_age',
        'reference_date',
    ];

    public function academicYear()
    {
        return $this->belongsTo(AcademicYear::class);
    }
}
