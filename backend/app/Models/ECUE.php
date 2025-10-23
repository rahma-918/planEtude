<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Ecue extends Model
{
    use HasFactory;

    protected $fillable = [
        'code', 'titre', 'statut', 'ue_id', 'valide_par', 'gere_par', 'departement', 'hc', 'htd', 'htp',
        'credit_ecu', 'coef_ecu', 'credit_ue', 'coef_ue',
        'regime', 'moyenne_formula', 'methode_eval','type_enseignements','niveau'
    ];

// Ecue.php
public function validateurs()
{
    return $this->belongsToMany(User::class, 'ecue_validateurs', 'ecue_id', 'user_id');
}


        public function manage()
    {
        return $this->belongsTo(User::class, 'gere_par');
    }



    public function ue()
    {
        return $this->belongsTo(Ue::class);
    }

    public function descriptif()
    {
        return $this->hasMany(Descriptif::class);
    }

        public function objectif()
    {
        return $this->hasMany(Objectif::class);
    }

        public function prerequis()
    {
        return $this->hasMany(Prerequis::class);
    }

    public function commentaires()
    {
        return $this->hasMany(Commentaire::class);
    }

    protected $casts = [
    'type_enseignements' => 'array',
    ];
}
