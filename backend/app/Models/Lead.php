<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Lead extends Model
{
    use HasFactory, SoftDeletes;

    // Transient attributes used by LeadObserver for Google Sheet synchronization
    public $old_email_for_sync;
    public $old_phone_for_sync;

    protected $appends = ['lead_score'];

    protected $fillable = [
        'name', 'company', 'email', 'phone', 'address', 'industry',
        'lead_source', 'campaign', 'interested_product', 'budget',
        'priority', 'status', 'assigned_user_id', 'created_by',
        'follow_up_date', 'tags', 'business_card_path',
    ];

    protected $casts = [
        'tags' => 'array',
        'follow_up_date' => 'datetime',
        'budget' => 'decimal:2',
    ];

    public function assignedUser()
    {
        return $this->belongsTo(User::class, 'assigned_user_id');
    }

    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function followups()
    {
        return $this->hasMany(Followup::class);
    }

    public function notes()
    {
        return $this->hasMany(LeadNote::class);
    }

    public function documents()
    {
        return $this->hasMany(LeadDocument::class);
    }

    public function activityLogs()
    {
        return $this->hasMany(LeadActivityLog::class)->latest();
    }

    public function getLeadScoreAttribute(): int
    {
        $score = 0;
        
        // 1. Budget weight (max 30 points)
        if ($this->budget) {
            $b = (float) $this->budget;
            if ($b >= 20000) $score += 30;
            elseif ($b >= 10000) $score += 20;
            elseif ($b >= 5000) $score += 10;
            else $score += 5;
        }
        
        // 2. Priority weight (max 20 points)
        if ($this->priority) {
            $p = strtolower($this->priority);
            if ($p === 'high') $score += 20;
            elseif ($p === 'medium') $score += 10;
            elseif ($p === 'low') $score += 5;
        }
        
        // 3. Completeness of contact info (max 20 points)
        if (!empty($this->email)) $score += 5;
        if (!empty($this->phone)) $score += 5;
        if (!empty($this->company)) $score += 5;
        if (!empty($this->industry)) $score += 5;
        
        // 4. Engagement activity weight (max 30 points)
        $engagementCount = $this->notes()->count() + $this->documents()->count() + $this->followups()->count();
        if ($engagementCount >= 5) $score += 30;
        elseif ($engagementCount >= 3) $score += 20;
        elseif ($engagementCount >= 1) $score += 10;
        
        return min($score, 100);
    }
}
