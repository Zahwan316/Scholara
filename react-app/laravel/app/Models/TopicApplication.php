<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TopicApplication extends Model
{
    use HasFactory;

    protected $fillable = [
        'topic_id',
        'student_id',
        'proposal_summary',
        'status',
        'lecturer_note',
    ];

    public function topic(): BelongsTo
    {
        return $this->belongsTo(ThesisTopic::class, 'topic_id');
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }
}
