<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Activity extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'description',
        'date',
        'start_time',
        'end_time',
        'duration',
        'category',
        'status',
    ];

    protected $casts = [
        'date' => 'date',
    ];

    // Relationship: Activity belongs to a user
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}