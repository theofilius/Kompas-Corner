<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategoriesSeeder extends Seeder
{
    public function run(): void
    {
        $defaults = ['Teknologi', 'Olahraga', 'Hiburan', 'Ekonomi', 'Pendidikan'];

        foreach ($defaults as $name) {
            Category::firstOrCreate(['name' => $name]);
        }
    }
}

