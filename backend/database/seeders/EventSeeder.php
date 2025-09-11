<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Event;
use Carbon\Carbon;

class EventSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $events = [
            [
                'title' => 'Workshop Laravel untuk Pemula',
                'description' => 'Belajar dasar-dasar Laravel framework untuk pengembangan web modern. Cocok untuk pemula yang ingin memulai karir sebagai web developer.',
                'start_at' => Carbon::now()->addDays(7)->setTime(9, 0),
                'end_at' => Carbon::now()->addDays(7)->setTime(17, 0),
                'location' => 'Ruang Seminar A, Gedung IT Center',
                'max_participants' => 50,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Seminar Teknologi AI dan Machine Learning',
                'description' => 'Membahas perkembangan terkini dalam bidang Artificial Intelligence dan Machine Learning serta implementasinya dalam industri.',
                'start_at' => Carbon::now()->addDays(14)->setTime(13, 0),
                'end_at' => Carbon::now()->addDays(14)->setTime(16, 0),
                'location' => 'Auditorium Utama',
                'max_participants' => 200,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Bootcamp React.js Intensive',
                'description' => 'Program intensif 3 hari untuk menguasai React.js dari dasar hingga advanced. Termasuk project-based learning.',
                'start_at' => Carbon::now()->addDays(21)->setTime(8, 0),
                'end_at' => Carbon::now()->addDays(23)->setTime(18, 0),
                'location' => 'Lab Komputer 1-3',
                'max_participants' => 30,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Webinar Cybersecurity Awareness',
                'description' => 'Meningkatkan kesadaran tentang keamanan siber dan cara melindungi data pribadi di era digital.',
                'start_at' => Carbon::now()->addDays(3)->setTime(19, 0),
                'end_at' => Carbon::now()->addDays(3)->setTime(21, 0),
                'location' => 'Online via Zoom',
                'max_participants' => 500,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Hackathon 2025: Smart City Solutions',
                'description' => 'Kompetisi 48 jam untuk mengembangkan solusi teknologi smart city. Berhadiah total 50 juta rupiah.',
                'start_at' => Carbon::now()->addDays(30)->setTime(9, 0),
                'end_at' => Carbon::now()->addDays(32)->setTime(17, 0),
                'location' => 'Innovation Hub',
                'max_participants' => 100,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        foreach ($events as $event) {
            Event::create($event);
        }
    }
}
