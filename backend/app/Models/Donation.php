<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Donation extends Model
{
    protected $fillable = [
        'receipt_number', 'donor_name', 'donor_email', 'donor_phone',
        'amount_aud', 'frequency', 'purpose',
        'payment_provider', 'payment_status', 'transaction_ref',
        'message', 'is_anonymous', 'receipt_sent_at',
    ];

    protected function casts(): array
    {
        return [
            'amount_aud' => 'float',
            'is_anonymous' => 'boolean',
            'receipt_sent_at' => 'datetime',
        ];
    }
}
