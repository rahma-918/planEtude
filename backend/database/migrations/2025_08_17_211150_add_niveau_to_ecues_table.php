<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('ecues', function (Blueprint $table) {
            $table->string('niveau', 50)->nullable()->after('methode_eval');
        });
    }

    public function down()
    {
        Schema::table('ecues', function (Blueprint $table) {
            $table->dropColumn('niveau');
        });
    }
};
