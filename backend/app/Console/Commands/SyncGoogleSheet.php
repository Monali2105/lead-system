<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Services\GoogleSheetService;
use App\Models\Setting;
use Illuminate\Support\Facades\Log;

class SyncGoogleSheet extends Command
{
    /**
     * The name and signature of the artisan command.
     *
     * @var string
     */
    protected $signature = 'leads:sync-google-sheet';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Synchronize leads from Google Sheets into the CRM';

    /**
     * Execute the console command.
     *
     * @param GoogleSheetService $service
     * @return int
     */
    public function handle(GoogleSheetService $service)
    {
        $enabled = Setting::get('google_sync_enabled', '0');
        if ($enabled !== '1') {
            $this->info('Google Sheets synchronization is currently disabled in Settings.');
            return Command::SUCCESS;
        }

        $this->info('Starting Google Sheets lead synchronization...');
        Log::info('Artisan command leads:sync-google-sheet execution started.');

        try {
            $result = $service->sync();
            
            $this->info('Synchronization completed successfully!');
            $this->table(
                ['Category', 'Count'],
                [
                    ['Imported Leads', $result['imported']],
                    ['Skipped Duplicates', $result['duplicates']],
                    ['Failed Rows', $result['failed']],
                ]
            );

            Log::info(sprintf(
                'Google Sheets sync success. Imported: %d, Duplicates: %d, Failed: %d',
                $result['imported'],
                $result['duplicates'],
                $result['failed']
            ));

        } catch (\Exception $e) {
            $this->error('Synchronization failed: ' . $e->getMessage());
            Log::error('Google Sheets sync command failed: ' . $e->getMessage());
            return Command::FAILURE;
        }

        return Command::SUCCESS;
    }
}
