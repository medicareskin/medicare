<?php
/**
 * Plugin Name: Medicare Skin brand layer (interim)
 * Description: Loads the brand fonts and brand-layer.css after the theme's own styles, until the new medicareskin.com pages replace the theme. Delete this file to switch it off.
 * Version: 1.0
 *
 * Install:
 *   1. Upload this file to  wp-content/mu-plugins/medicare-brand.php
 *      (create the mu-plugins folder if it does not exist; files there load automatically).
 *   2. Upload brand-layer.css and the fonts/ folder to  wp-content/uploads/medicare-brand/
 *   3. Clear any page cache (and Cloudflare cache, if used).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function medicare_brand_base() {
	$uploads = wp_get_upload_dir();
	return array(
		'url'  => trailingslashit( $uploads['baseurl'] ) . 'medicare-brand/',
		'path' => trailingslashit( $uploads['basedir'] ) . 'medicare-brand/',
	);
}

/* Preload the two main fonts and colour the phone's browser bar ivory. */
add_action( 'wp_head', function () {
	$base = medicare_brand_base();
	foreach ( array( 'cormorant-garamond-latin-wght-normal.woff2', 'jost-latin-wght-normal.woff2' ) as $font ) {
		printf(
			'<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n",
			esc_url( $base['url'] . 'fonts/' . $font )
		);
	}
	echo '<meta name="theme-color" content="#FAF6F1">' . "\n";
}, 1 );

/* Load brand-layer.css last, so it wins over the theme's styles. */
add_action( 'wp_enqueue_scripts', function () {
	$base    = medicare_brand_base();
	$file    = $base['path'] . 'brand-layer.css';
	$version = file_exists( $file ) ? (string) filemtime( $file ) : '1';
	wp_enqueue_style( 'medicare-brand-layer', $base['url'] . 'brand-layer.css', array(), $version );
}, 999 );
