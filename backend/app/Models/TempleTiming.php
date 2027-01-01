<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TempleTiming extends Model
{
    protected $fillable = [
        'category', 'title_en', 'title_hi', 'day_label',
        'time_label', 'notes', 'is_placeholder', 'sort_order', 'is_active',
    ];

    protected function casts(): array
    {
        return [
            'is_placeholder' => 'boolean',
            'is_active' => 'boolean',
        ];
    }
}
