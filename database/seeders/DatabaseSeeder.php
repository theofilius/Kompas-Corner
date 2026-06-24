<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Seed base roles, categories, and a default admin user
        $this->call([
            RolesSeeder::class,
            CategoriesSeeder::class,
            AdminUserSeeder::class,
        ]);
    }
}
