<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PageBlock extends Model
{
    protected $fillable = [
        'page_slug', 'section_key', 'title_en', 'title_hi',
        'body_en', 'body_hi', 'image_url', 'cta_label', 'cta_url',
    ];
}
