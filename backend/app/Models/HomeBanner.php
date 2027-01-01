<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HomeBanner extends Model
{
    protected $fillable = [
        'eyebrow_en', 'eyebrow_hi', 'heading_en', 'heading_hi',
        'subheading_en', 'subheading_hi', 'hindi_verse',
        'image_url', 'is_active', 'sort_order',
    ];

    protected function casts(): array
    {
        return ['is_active' => 'boolean'];
    }
}
