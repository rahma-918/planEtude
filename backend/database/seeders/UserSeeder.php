<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Responsable (id = 1)
        User::create([
            'id' => 2,
            'name' => 'Responsable',
            'email' => 'responsable@example.com',
            'password' => Hash::make('password'),
            'role_id' => 2,
        ]);

        // Validateur (id = 2)
        User::create([
            'id' => 3,
            'name' => 'Validateur',
            'email' => 'validateur@example.com',
            'password' => Hash::make('password'),
            'role_id' => 3,
        ]);
    }
}
