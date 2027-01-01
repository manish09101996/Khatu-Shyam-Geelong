<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    protected $fillable = ['key', 'value', 'group'];

    public static function getMap(): array
    {
        return static::query()
            ->get()
            ->mapWithKeys(function ($item) {
                $val = $item->value;
                if ($val === 'true') $val = true;
                elseif ($val === 'false') $val = false;
                return [$item->key => $val];
            })
            ->toArray();
    }

    public static function setValue(string $key, mixed $value, string $group = 'general'): void
    {
        $stored = is_bool($value) ? ($value ? 'true' : 'false') : (string) ($value ?? '');
        static::query()->updateOrCreate(
            ['key' => $key],
            ['value' => $stored, 'group' => $group]
        );
    }
}
