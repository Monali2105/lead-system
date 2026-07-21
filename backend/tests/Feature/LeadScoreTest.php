<?php

namespace Tests\Feature;

use App\Models\Lead;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LeadScoreTest extends TestCase
{
    use RefreshDatabase;

    public function test_lead_score_calculation_matches_rules(): void
    {
        // Create a basic lead with zero details
        $lead = Lead::create([
            'name' => 'John Doe',
            'priority' => 'low',
            'status' => 'new',
        ]);

        // Score should be priority low (+5) = 5
        $this->assertEquals(5, $lead->lead_score);

        // Update priority to high and add email
        $lead->update([
            'priority' => 'high',
            'email' => 'john@example.com',
            'company' => 'Acme Corp',
        ]);

        // Score should be priority high (+20) + email (+5) + company (+5) = 30
        $this->assertEquals(30, $lead->fresh()->lead_score);

        // Add budget >= 20000
        $lead->update([
            'budget' => 25000,
        ]);

        // Previous (30) + budget (+30) = 60
        $this->assertEquals(60, $lead->fresh()->lead_score);
    }
}
