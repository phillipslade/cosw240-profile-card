<?php
/**
 * Plugin Name: Profile Card Block
 * Description: A simple WordPress block for displaying a person's profile.
 * Version: 1.0.0
 * Author: Phillip Slade
 * Requires at least: 6.3
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Register the Profile Card block.
 */
function cosw240_profile_card_register() {
    register_block_type( __DIR__ );
}
add_action( 'init', 'cosw240_profile_card_register' );