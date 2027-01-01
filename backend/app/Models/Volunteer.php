<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Volunteer extends Model
{
    protected $fillable = [
        'full_name', 'email', 'phone', 'type',
        'area_of_interest', 'availability', 'sponsorship_event',
        'notes', 'status',
    ];
}
