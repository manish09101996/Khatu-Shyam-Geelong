<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Event extends Model
{
    protected $fillable = [
        'title_en', 'title_hi', 'slug', 'category',
        'event_date', 'start_time', 'end_time', 'timezone',
        'location', 'is_location_tbc',
        'short_description_en', 'short_description_hi',
        'description_en', 'description_hi',
        'image_url', 'poster_url',
        'registration_open', 'max_capacity',
        'is_featured', 'is_published',
    ];

    protected function casts(): array
    {
        return [
            'event_date' => 'date:Y-m-d',
            'is_location_tbc' => 'boolean',
            'registration_open' => 'boolean',
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
        ];
    }

    public function registrations(): HasMany
    {
        return $this->hasMany(EventRegistration::class);
    }
}
