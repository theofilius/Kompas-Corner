<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class RolesSeeder extends Seeder
{
    public function run(): void
    {
        // Ensure base roles exist
        Role::findOrCreate('admin');
        Role::findOrCreate('author');
    }
}

