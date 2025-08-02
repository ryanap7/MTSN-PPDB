<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SystemSetting extends Model
{
    protected $fillable = [
        'school_name',
        'address',
        'contact',
        'email',
        'accreditation',
        'instagram',
        'facebook',
        'youtube',
        'whatsapp',
        'whatsapp_active',
        'logo_path',
        'login_background_path',
        'brochure_path',
        'guide_path',
    ];

    protected $casts = [
        'whatsapp_active' => 'boolean',
    ];    
}
