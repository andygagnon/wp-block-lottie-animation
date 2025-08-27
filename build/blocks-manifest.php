<?php
// This file is generated. Do not modify it manually.
return array(
	'lottie-animation' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/lottie-animation',
		'version' => '0.1.0',
		'title' => 'Lottie Animation',
		'category' => 'media',
		'icon' => 'image-filter',
		'description' => 'A block that embeds a Lottie animation from a JSON file with playback controls.',
		'attributes' => array(
			'lottieJsonUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'loop' => array(
				'type' => 'boolean',
				'default' => true
			),
			'playOnHover' => array(
				'type' => 'boolean',
				'default' => false
			)
		),
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'textdomain' => 'lottie-animation',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
