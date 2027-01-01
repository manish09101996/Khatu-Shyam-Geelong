<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Program extends Model
{
    protected $fillable = [
        'title_en', 'title_hi', 'slug', 'category',
        'schedule_label', 'audience',
        'summary_en', 'summary_hi', 'description_en',
        'image_url', 'status', 'sort_order', 'is_active',
    ];

    protected function casts(): array
    {
        return ['is_active' => 'boolean'];
    }
}
