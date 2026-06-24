<?php

use App\Models\User;

test('home redirects to articles index', function () {
    $response = $this->get(route('home'));
    $response->assertRedirect(route('articles.index'));
});

test('articles index page is accessible', function () {
    $response = $this->get(route('articles.index'));
    $response->assertStatus(200);
});