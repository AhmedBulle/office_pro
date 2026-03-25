<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Schedule extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'description',
        'type',
        'date',
        'start_time',
        'end_time',
        'location',
        'attendees',
        'color',
    ];

    protected $casts = [
        'date' => 'date',
        'attendees' => 'array', // Automatically cast JSON to array
    ];

    // Relationship: Schedule belongs to a user
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}