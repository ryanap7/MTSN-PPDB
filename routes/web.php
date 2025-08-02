<?php

use Illuminate\Support\Facades\Route;

Route::get('/storage/{path}', function ($path) {
    abort(404);
})->where('path', '.*');

Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');
