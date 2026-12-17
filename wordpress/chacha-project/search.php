<?php
get_header();
chacha_breadcrumb('Search');
chacha_intro('Search results for “'.get_search_query(false).'”');
get_search_form();
if (have_posts()) {
    chacha_cards($wp_query->posts,'Matching pages');
    the_posts_pagination();
} else echo '<p class="results-title">No matching pages. Try a wider search or start with a question.</p>';
get_footer();
