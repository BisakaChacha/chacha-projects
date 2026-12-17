<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo('charset'); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#app">Skip to content</a>
<header>
    <nav class="site-nav" aria-label="Main navigation">
        <a class="brand" href="<?php echo esc_url(home_url('/')); ?>">The Chacha Project<small>Bridging generations</small></a>
        <?php wp_nav_menu(['theme_location'=>'primary','container'=>false,'menu_class'=>'wp-nav-menu','depth'=>1,'fallback_cb'=>false]); ?>
        <?php if (is_user_logged_in() && current_user_can('edit_posts')) : ?>
            <a href="<?php echo esc_url(admin_url()); ?>">Dashboard</a>
        <?php endif; ?>
    </nav>
</header>
<main id="app" tabindex="-1">
