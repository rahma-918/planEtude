<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Filiere;
use App\Models\PlanEtude;
use App\Models\Semestre;
use App\Models\Ue;
use App\Models\Ecue;
use App\Models\Descriptif;
use App\Models\Objectif;
use App\Models\Prerequis;
use App\Models\Commentaire;

class EcueTestSeeder extends Seeder
{
    public function run(): void
    {

        $filiere = Filiere::firstOrCreate([
            'code' => 'ING A1',
        ], [
            'nom' => 'Ingénieurie Informatique',
            'niveau' => 'cycle ingénieur',
            'created_by' => 4,
       ]);


        $semestre = Semestre::create([
            'nom' => 'S1',
        ]);

        $plan = PlanEtude::create([
            'filiere_id' => $filiere->id,
        ]);

        $ue = Ue::create([
            'titre' => 'Bases de la programmation',
            'type' => 'Fondamentale',
            'plan_etude_id' => $plan->id,
            'semestre_id' => $semestre->id,
        ]);

        $ecue = Ecue::create([
            'code' => 'PRG101',
            'titre' => 'Programmation orientée objets',
            'ue_id' => $ue->id,
            'valide_par' => 3,
            'gere_par' => 2,
            'departement' => 'Informatique',
            'hc' => 20,
            'htd' => 10,
            'htp' => 5,
            'credit_ecu' => 3,
            'coef_ecu' => 1,
            'credit_ue' => 6,
            'coef_ue' => 2,
            'regime' => 'CC',
            'moyenne_formula' => '(TP + Exam)/2',
            'methode_eval' => 'Écrit + TP',
        ]);

        $descriptif = Descriptif::create([
            'ecue_id' => $ecue->id,
            'contenu' => 'Ce cours présente les bases de la programmation orientée objets.',
        ]);

        Objectif::create([
            'ecue_id' => $ecue->id,
            'contenu' => 'Apprendre à écrire des programmes simples.',
        ]);

        Prerequis::create([
            'ecue_id' => $ecue->id,
            'contenu' => 'Connaissances de base en logique et algorithmiques.',
        ]);

        Commentaire::create([
            'ecue_id' => $ecue->id,
            'user_id' => 3,
            'contenu' => 'Ajouter un paragraphe sur la compilation.',
        ]);

        echo "ECUE de test inséré avec succès (id = {$ecue->id})\n";
    }
}
