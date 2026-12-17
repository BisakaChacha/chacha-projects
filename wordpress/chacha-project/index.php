<?php
get_header();
chacha_intro('The Chacha Project');
if (have_posts()) {
    chacha_cards($wp_query->posts);
    the_posts_pagination();
}
get_footer();
