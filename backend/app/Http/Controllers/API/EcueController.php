<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use App\Models\Ecue;
use App\Models\Descriptif;
use App\Models\Objectif;
use App\Models\Prerequis;
use App\Models\Commentaire;


class EcueController extends Controller
{
    public function getEcuesByResponsable(Request $request)
    {
        // Récupérer l'utilisateur connecté (enseignant responsable)
        $user = $request->user();

        // Récupérer les ECUEs gérés par cet utilisateur
        $ecues = Ecue::with('ue', 'ue.planEtude.filiere') // Pour accéder à la filière via ue -> planEtude -> filiere
            ->where('gere_par', $user->id)
            ->get()
            ->map(function ($ecue) {
                return [
                    'id' => $ecue->id,
                    'titre' => $ecue->titre,
                    'statut' => $ecue->statut,
                    'code_filiere' => optional($ecue->ue?->planEtude?->filiere)->code,
                    'validateurs' => $ecue->validateurs->pluck('name'),
                    'derniere_mise_a_jour' => $ecue->updated_at ? $ecue->updated_at->format('Y-m-d H:i:s') : null,
                ];
            });

        return response()->json($ecues);
    }

    public function getEcueDetails($id)
{
    $ecue = Ecue::with([
        'ue.planEtude.filiere',
        'ue.semestre',
        'descriptif',
        'objectif',
        'prerequis',
        'commentaires.user',
    ])->find($id);

    if (!$ecue) {
        return response()->json(['message' => 'ECUE non trouvée'], 404);
    }

    return response()->json([
        'id' => $ecue->id,
        'titre' => $ecue->titre,
        'departement' => $ecue->departement,
        'ue' => $ecue->ue->titre ?? null,
        'filiere' => $ecue->ue->planEtude->filiere->nom ?? null,
        'semestre' => $ecue->ue->semestre->nom ?? null,
        'niveau' => $ecue->niveau,
        'hc' => $ecue->hc,
        'htd' => $ecue->htd,
        'htp' => $ecue->htp,
        'coef_ecu' => $ecue->coef_ecu,
        'coef_ue' => $ecue->coef_ue,
        'credit_ecu' => $ecue->credit_ecu,
        'credit_ue' => $ecue->credit_ue,
        'regime' => $ecue->regime,
        'moyenne_formula' => $ecue->moyenne_formula,
        'methode_eval' => $ecue->methode_eval,
        'type_enseignements' => $ecue->type_enseignements,
        'descriptifs' => $ecue->descriptif->map(function ($d) {
            return ['id' => $d->id, 'contenu' => $d->contenu];
        }),
        'objectifs' => $ecue->objectif->map(function ($o) {
            return ['id' => $o->id, 'contenu' => $o->contenu];
        }),
        'prerequis' => $ecue->prerequis->map(function ($p) {
            return ['id' => $p->id, 'contenu' => $p->contenu];
        }),
        'commentaires' => $ecue->commentaires->map(function ($c) {
            return [
                'id' => $c->id, 
                'contenu' => $c->contenu,
                'auteur' => $c->user->name ?? 'Anonyme',
                'date' => $c->created_at->format('Y-m-d H:i:s')
            ];
        })
    ]);
}

public function updateEcueDetails(Request $request, $id)
{
    $user = $request->user();
    $ecue = Ecue::find($id);

    if (!$ecue) {
        return response()->json(['message' => 'ECUE non trouvée'], 404);
    }

    if ($ecue->gere_par !== $user->id) {
        return response()->json(['message' => 'Accès non autorisé'], 403);
    }

    // Validation des champs principaux
    $validatedData = $request->validate([
        'titre' => 'sometimes|string|max:255',
        'departement' => 'nullable|string|max:255',
        'hc' => 'nullable|numeric',
        'htd' => 'nullable|numeric',
        'htp' => 'nullable|numeric',
        'coef_ecu' => 'nullable|numeric',
        'coef_ue' => 'nullable|numeric',
        'credit_ecu' => 'nullable|numeric',
        'credit_ue' => 'nullable|numeric',
        'regime' => 'nullable|string|max:255',
        'moyenne_formula' => 'nullable|string',
        'methode_eval' => 'nullable|string',
        'niveau' => 'nullable|string',
        'semestre' => 'nullable|string',
        'statut' => 'nullable|in:en attente,validé,à revoir',

        'type_enseignements' => 'nullable|array', 
        'type_enseignements.*' => 'in:cours,td,tp',

        'descriptifs' => 'nullable|array',
        'descriptifs.*' => 'required|string',

        'objectifs' => 'nullable|array',
        'objectifs.*' => 'required|string',

        'prerequis' => 'nullable|array',
        'prerequis.*' => 'required|string',

        'commentaires' => 'nullable|array',
        'commentaires.*' => 'required|string',
    ]);

    // Mettre à jour les données principales
    $ecue->update(collect($validatedData)->except([
    'descriptifs',
    'objectifs',
    'prerequis',
    'commentaires'
])->toArray());


    // Mise à jour des descriptifs
    if ($request->has('descriptifs')) {
        $ecue->descriptif()->delete();
        foreach ($request->descriptifs as $contenu) {
            Descriptif::create(['ecue_id' => $ecue->id, 'contenu' => $contenu]);
        }
    }

    // Mise à jour des objectifs
    if ($request->has('objectifs')) {
        $ecue->objectif()->delete();
        foreach ($request->objectifs as $contenu) {
            Objectif::create(['ecue_id' => $ecue->id, 'contenu' => $contenu]);
        }
    }

    // Mise à jour des prérequis
    if ($request->has('prerequis')) {
        $ecue->prerequis()->delete();
        foreach ($request->prerequis as $contenu) {
            Prerequis::create(['ecue_id' => $ecue->id, 'contenu' => $contenu]);
        }
    }

    // Ajout des nouveaux commentaires (ajout uniquement)
    if ($request->has('commentaires')) {
        foreach ($request->commentaires as $contenu) {
            Commentaire::create([
                'ecue_id' => $ecue->id,
                'user_id' => $user->id,
                'contenu' => $contenu
            ]);
        }
    }

    if (isset($validatedData['type_enseignements'])) {
    $validatedData['type_enseignements'] = json_encode($validatedData['type_enseignements']);
}


    return response()->json([
        'message' => 'ECUE mise à jour avec succès',
        'ecue' => $ecue->load('descriptif', 'objectif', 'prerequis', 'commentaires')
    ]);
}

public function getEcuesByValidateur(Request $request)
{
    // Récupérer l'utilisateur connecté (enseignant validateur)
    $user = $request->user();

    // Récupérer les ECUEs validées par cet utilisateur
    $ecues = Ecue::with(['ue.planEtude.filiere', 'manage']) // 'manage' pour avoir le responsable
        ->where('valide_par', $user->id)
        ->get()
        ->map(function ($ecue) {
            return [
                'id' => $ecue->id,
                'titre' => $ecue->titre,
                'statut' => $ecue->statut,
                'code_filiere' => optional($ecue->ue?->planEtude?->filiere)->code,
                'responsable_id' => $ecue->gere_par,
                'responsable_nom' => optional($ecue->manage)->name,
                'derniere_mise_a_jour' => $ecue->updated_at ? $ecue->updated_at->format('Y-m-d H:i:s') : null,
            ];
        });

    return response()->json($ecues);
}

public function validerEcue(Request $request, $id)
{
    $user = $request->user();

    // Récupération de l’ECUE
    $ecue = Ecue::find($id);

    if (!$ecue) {
        return response()->json(['message' => 'ECUE non trouvée'], 404);
    }

    // Vérifier si l’utilisateur est bien le validateur désigné
    if ($ecue->valide_par !== $user->id) {
        return response()->json(['message' => 'Vous n\'êtes pas autorisé à valider cette ECUE'], 403);
    }

    // Mise à jour du statut
    $ecue->statut = 'validé';
    $ecue->save();

    return response()->json([
        'message' => 'Statut de l’ECUE mis à jour avec succès',
        'ecue' => [
            'id' => $ecue->id,
            'titre' => $ecue->titre,
            'statut' => $ecue->statut,
            'updated_at' => $ecue->updated_at->format('Y-m-d H:i:s')
        ]
    ]);
}

public function ajouterCommentaire(Request $request, $id)
{
    // Validation de l’entrée
    $request->validate([
        'contenu' => 'required|string|max:1000',
    ]);

    // Récupérer l'ECUE
    $ecue = Ecue::findOrFail($id);

    // Récupérer l'utilisateur connecté
    $user = Auth::user();

    // Créer le commentaire
    $commentaire = new Commentaire();
    $commentaire->ecue_id = $ecue->id;
    $commentaire->user_id = Auth::id(); // utilisateur connecté
    $commentaire->contenu = $request->contenu;
    $commentaire->save();

    // Si l'utilisateur est un validateur et le statut est encore "en attente", alors on met "à revoir"
    if ($ecue->statut === 'en attente' && $user->role && $user->role->name === 'validateur') {
        $ecue->statut = 'à revoir';
        $ecue->save();
    }


    return response()->json([
        'message' => 'Commentaire ajouté avec succès',
        'commentaire' => $commentaire,
        'nouveau_statut' => $ecue->statut
    ], 201);
}

}
