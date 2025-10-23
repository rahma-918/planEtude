<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Semestre extends Model
{
    use HasFactory;

    protected $fillable = ['nom'];

    public function ue()
    {
        return $this->hasMany(Ue::class);
    }
}
