<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class PlanEtude extends Model
{
    use HasFactory;

    protected $table = 'plans_etude';

    protected $fillable = [
        'filiere_id', 
    ];

    public function filiere()
    {
        return $this->belongsTo(Filiere::class);
    }

}
