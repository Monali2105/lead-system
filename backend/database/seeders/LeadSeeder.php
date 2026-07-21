<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Lead;
use App\Models\Followup;
use App\Models\LeadNote;
use App\Models\LeadActivityLog;
use App\Models\User;

class LeadSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::all();
        if ($users->isEmpty()) return;

        $sources = ['Website', 'Referral', 'Cold Call', 'LinkedIn', 'Email Campaign', 'Trade Show', 'Social Media'];
        $industries = ['Technology', 'Healthcare', 'Finance', 'Retail', 'Manufacturing', 'Education', 'Real Estate'];
        $statuses = ['new', 'contacted', 'qualified', 'proposal', 'negotiation', 'won', 'lost'];
        $priorities = ['low', 'medium', 'high'];
        $companies = ['Acme Corp', 'Tech Solutions', 'Global Finance', 'Innovate Ltd', 'DataSys', 'BuildRight', 'MedCare', 'EduLearn', 'RetailMax', 'CloudBase'];
        $products = ['CRM Pro', 'Analytics Suite', 'Marketing Tool', 'Support Desk', 'Finance Module'];

        for ($i = 1; $i <= 50; $i++) {
            $user = $users->random();
            $status = $statuses[array_rand($statuses)];
            $createdAt = now()->subDays(rand(0, 180));

            $lead = Lead::create([
                'name' => 'Lead Contact ' . $i,
                'company' => $companies[array_rand($companies)],
                'email' => 'lead' . $i . '@example.com',
                'phone' => '+1-555-' . str_pad($i, 4, '0', STR_PAD_LEFT),
                'address' => $i . ' Business Ave, City, State',
                'industry' => $industries[array_rand($industries)],
                'lead_source' => $sources[array_rand($sources)],
                'campaign' => 'Campaign ' . rand(1, 5),
                'interested_product' => $products[array_rand($products)],
                'budget' => rand(1000, 100000),
                'priority' => $priorities[array_rand($priorities)],
                'status' => $status,
                'assigned_user_id' => $user->id,
                'created_by' => $user->id,
                'follow_up_date' => $createdAt->addDays(rand(1, 30)),
                'tags' => ['prospect', 'q' . rand(1, 4)],
                'created_at' => $createdAt,
                'updated_at' => $createdAt,
            ]);

            LeadNote::create([
                'lead_id' => $lead->id,
                'user_id' => $user->id,
                'note' => 'Initial contact made. Lead shows interest in ' . $lead->interested_product . '.',
                'created_at' => $createdAt,
                'updated_at' => $createdAt,
            ]);

            LeadActivityLog::create([
                'lead_id' => $lead->id,
                'user_id' => $user->id,
                'action' => 'created',
                'description' => 'Lead was created and assigned.',
                'created_at' => $createdAt,
                'updated_at' => $createdAt,
            ]);

            if (rand(0, 1)) {
                Followup::create([
                    'lead_id' => $lead->id,
                    'user_id' => $user->id,
                    'type' => ['call', 'email', 'meeting'][rand(0, 2)],
                    'scheduled_at' => $createdAt->addDays(rand(1, 14)),
                    'status' => rand(0, 1) ? 'pending' : 'completed',
                    'notes' => 'Scheduled follow-up for lead ' . $lead->name,
                    'created_at' => $createdAt,
                    'updated_at' => $createdAt,
                ]);
            }
        }
    }
}
