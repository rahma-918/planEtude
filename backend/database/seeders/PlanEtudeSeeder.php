<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Filiere;
use App\Models\PlanEtude;
use App\Models\Ue;
use App\Models\Ecue;
use App\Models\Semestre;

class PlanEtudeSeeder extends Seeder
{
    public function run(): void
    {
        $filiere = Filiere::create([
            'code' => 'LSI',
            'nom' => 'Informatique',
            'niveau' => 'L3',
            'created_by' => 1,
        ]);

        $plan = PlanEtude::create([
            'filiere_id' => $filiere->id,
        ]);

        $semestre = Semestre::create([
            'nom' => 'Semestre 1',
        ]);

        $ue = Ue::create([
            'titre' => 'Programmation',
            'type' => 'Fondamentale',
            'plan_etude_id' => $plan->id,
            'semestre_id' => 1,
        ]);

        Ecue::create([
            'code' => 'INF301',
            'titre' => 'Programmation Avancée',
            'statut' => 'en attente',
            'ue_id' => $ue->id,
            'gere_par' => 2,
            'valide_par' => 3
        ]);
    }
}

