<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class WavePathDetail extends Model
{
    use HasFactory;

    protected $fillable = [
        'wave_path_group_id',
        'registration_path_id',
        'percentage',
        'calculated_quota',
    ];

    public function wavePathGroup()
    {
        return $this->belongsTo(WavePathGroup::class);
    }

    public function registrationPath()
    {
        return $this->belongsTo(RegistrationPath::class);
    }
}
