<?php
get_header();
while (have_posts()) : the_post();
    $record=get_post();
    chacha_breadcrumb(get_the_title());
    chacha_intro(get_the_title());
    if (post_password_required() || !function_exists('chacha_meta')) {
        the_content();
        continue;
    }
    if (has_post_thumbnail()) the_post_thumbnail('large',['class'=>'entry-image']);
    the_content();
    $type=chacha_meta($record,'page_key','');
    if ($type==='perspectives') {
        chacha_audiences();
    } elseif ($type==='questions') {
        echo '<div class="collection-search"><label for="question-filter">Filter questions</label><input type="search" id="question-filter" data-question-filter placeholder="Try trust or family"><p role="status"></p></div>';
        chacha_questions(get_posts(['post_type'=>'chacha_concern','numberposts'=>-1,'has_password'=>false,'orderby'=>'title','order'=>'ASC']));
    } elseif ($type==='journal') {
        $featured=chacha_visible(chacha_meta($record,'featured'),'chacha_resource');
        chacha_cards($featured,'Featured essays');
        $shown=wp_list_pluck($featured,'ID');
        $essays=array_filter(chacha_collection('chacha_resource','chacha_format','journal'),static fn($post)=>!in_array($post->ID,$shown,true));
        chacha_cards($essays,'More from the Journal');
    } elseif ($type==='conversations') {
        chacha_cards(get_posts(['post_type'=>'chacha_episode','numberposts'=>-1,'has_password'=>false]),'Podcast library');
    } elseif (in_array($type,['series','resources'],true)) {
        $taxonomy=$type==='series'?'chacha_series':'chacha_format';
        $terms=get_terms(['taxonomy'=>$taxonomy,'hide_empty'=>true]);
        if ($type==='resources') {
            echo '<div class="collection-search">';get_search_form();echo '</div>';
        }
        if (!is_wp_error($terms) && $terms) {
            echo '<ul class="filter-links" aria-label="Browse collections">';
            foreach ($terms as $term) printf('<li><a class="button secondary" href="%s">%s</a></li>',esc_url(get_term_link($term)),esc_html($term->name));
            echo '</ul>';
        }
        if ($type==='resources') {
            chacha_cards(chacha_collection('chacha_resource','chacha_format','workbook',12),'Printable workbooks');
            printf('<p><a href="%s">Explore editorial series</a></p>',esc_url(chacha_page_url('series')));
        }
    }
endwhile;
get_footer();
