<?php
get_header();
chacha_intro('This page could not be found.','Try a family question or search the site.');
printf('<p><a href="%s">Explore by question</a></p>',esc_url(chacha_page_url('questions')));
get_search_form();
get_footer();
