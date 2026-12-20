<?php
/**
 * Plugin Name: Profile Card Block
 * Description: A simple WordPress block for displaying a person's profile.
 * Version: 1.0.0
 * Author: Phillip Slade
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function cosw240_profile_card_assets() {
    wp_enqueue_style(
        'cosw240-profile-card',
        plugin_dir_url( __FILE__ ) . 'style.css',
        array(),
        '1.0.0'
    );

    wp_enqueue_script(
        'cosw240-profile-card',
        plugin_dir_url( __FILE__ ) . 'index.js',
        array( 'wp-blocks', 'wp-element' ),
        '1.0.0',
        true
    );

    register_block_type( __DIR__ );
}

add_action( 'init', 'cosw240_profile_card_assets' );