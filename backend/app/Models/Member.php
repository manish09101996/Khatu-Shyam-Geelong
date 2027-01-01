<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Member extends Model
{
    protected $fillable = [
        'full_name', 'email', 'phone', 'suburb',
        'membership_type', 'family_count', 'notes', 'status',
    ];
}
