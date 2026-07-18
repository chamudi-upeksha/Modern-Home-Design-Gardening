<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => bcrypt('password'),
            'role' => 'admin',
        ]);

        // Seed Sample Categories
        $cat1 = \App\Models\Category::create(['name' => 'Architecture', 'slug' => 'architecture']);
        $cat2 = \App\Models\Category::create(['name' => 'Interior Design', 'slug' => 'interior-design']);

        // Seed Sample Images
        \App\Models\Image::create([
            'category_id' => $cat1->id,
            'title' => 'Modern Villa',
            'description' => 'A beautiful modern villa with glass facades.',
            'image_url' => 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop',
            'is_featured' => true,
        ]);
        
        \App\Models\Image::create([
            'category_id' => $cat2->id,
            'title' => 'Luxury Living Room',
            'description' => 'Cozy yet modern living room design.',
            'image_url' => 'https://images.unsplash.com/photo-1600607687931-cebf005b630e?w=800&auto=format&fit=crop',
            'is_featured' => true,
        ]);

        // Seed Page Content
        \App\Models\PageContent::create([
            'section_key' => 'home_hero',
            'title' => 'MODERN HOME DESIGN',
            'body' => 'Welcome to your dream home.'
        ]);
    }
}
