<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Publication extends Model
{
    use HasFactory;

    protected $fillable = [
        'lecturer_id',
        'title',
        'year',
        'venue',
        'citations',
        'source',
        'link',
        'sinta_tier',
        'is_scopus',
        'is_featured',
        'external_id',
    ];

    protected function casts(): array
    {
        return [
            'year' => 'integer',
            'citations' => 'integer',
            'sinta_tier' => 'integer',
            'is_scopus' => 'boolean',
            'is_featured' => 'boolean',
        ];
    }

    public function lecturer(): BelongsTo
    {
        return $this->belongsTo(Lecturer::class);
    }
}
