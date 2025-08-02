<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class WavePathGroup extends Model
{
    use HasFactory;

    protected $fillable = [
        'registration_wave_id',
        'group_name',
        'quota',
    ];

    public function registrationWave()
    {
        return $this->belongsTo(RegistrationWave::class);
    }

    public function wavePathDetails()
    {
        return $this->hasMany(WavePathDetail::class);
    }
}
