<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Filiere extends Model
{
    use HasFactory;

    protected $fillable = ['code', 'nom', 'niveau', 'created_by'];

    public function createur()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function plansEtude()
    {
        return $this->hasMany(PlanEtude::class);
    }
}
