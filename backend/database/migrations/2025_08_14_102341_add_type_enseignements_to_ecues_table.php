<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('ecues', function (Blueprint $table) {
            // JSON pour stocker plusieurs valeurs
            $table->json('type_enseignements')->nullable()->after('statut');
        });
    }

    public function down()
    {
        Schema::table('ecues', function (Blueprint $table) {
            $table->dropColumn('type_enseignements');
        });
    }
};
