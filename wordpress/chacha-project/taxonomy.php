<?php
get_header();
$term=get_queried_object();
$audience=$term instanceof WP_Term && $term->taxonomy==='chacha_perspective';
chacha_breadcrumb($audience?'Start here':'Resources',$audience?'perspectives':'resources');
chacha_intro(single_term_title('',false),wp_strip_all_tags(term_description()));
if ($audience) {
    $first=chacha_visible(get_term_meta($term->term_id,'chacha_start',true),'chacha_resource');
    if ($first) chacha_featured_first($first[0]);
    $groups=get_term_meta($term->term_id,'chacha_groups',true);
    $seen=[];
    foreach ((array)$groups as $title=>$ids) {
        if (!is_array($ids)) continue;
        $list=chacha_visible($ids,'chacha_concern');
        $seen=array_merge($seen,wp_list_pluck($list,'ID'));
        if (!$list) continue;
        printf('<section class="area"><h2>%s</h2>',esc_html($title));
        chacha_questions($list);
        echo '</section>';
    }
    $more=array_filter(chacha_collection('chacha_concern','chacha_perspective',$term->slug),static fn($post)=>!in_array($post->ID,$seen,true));
    if ($more) {
        echo '<section class="area"><h2>More questions for this perspective</h2>';
        chacha_questions($more);
        echo '</section>';
    }
    $featured=chacha_collection('chacha_resource','chacha_perspective',$term->slug,30);
    $workbooks=array_filter($featured,static fn($post)=>has_term('workbook','chacha_format',$post));
    chacha_cards($workbooks,'Workbooks for this perspective');
} else {
    chacha_cards($wp_query->posts);
    the_posts_pagination();
}
get_footer();
