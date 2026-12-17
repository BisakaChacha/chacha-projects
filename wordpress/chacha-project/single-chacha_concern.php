<?php
get_header();
while (have_posts()) : the_post();
    $record=get_post();
    chacha_breadcrumb('Explore by question','questions');
    chacha_intro(get_the_title(),get_the_excerpt(),chacha_label($record));
    if (post_password_required()) {
        echo get_the_password_form();
        continue;
    }
    $terms=wp_get_post_terms($record->ID,'chacha_topic',['fields'=>'slugs']);
    $terms=is_wp_error($terms)?[]:$terms;
    $sections=chacha_meta($record,'sections');
    $featured=chacha_visible(chacha_meta($record,'featured'));
    $first=chacha_visible(chacha_meta($record,'start'));
    $exclude=array_map(static fn($item)=>$item->ID,array_merge($featured,$first));
    $episodes=chacha_visible(chacha_meta($record,'episodes'),'chacha_episode');
    if (!$episodes && $terms) $episodes=chacha_collection('chacha_episode','chacha_topic',$terms,2);
    if (!$sections) {
        foreach (chacha_section_formats() as $format=>$label) $sections[]=['format'=>$format,'title'=>$label];
    }
    if (chacha_meta($record,'hide_sections',false)) $sections=[];
    $sections_visible=[];
    foreach ($sections as $section) {
        $format=$section['format'];
        if ($format==='episode') {
            if ($episodes) $sections_visible[$format]=[$section,$episodes];
            continue;
        }
        if (!$terms) continue;
        $matching=get_posts(['post_type'=>'chacha_resource','numberposts'=>8,'has_password'=>false,'exclude'=>$exclude,
            'tax_query'=>[
                ['taxonomy'=>'chacha_topic','field'=>'slug','terms'=>$terms],
                ['taxonomy'=>'chacha_format','field'=>'slug','terms'=>$format],
            ]]);
        if ($matching) $sections_visible[$format]=[$section,$matching];
    }
    if ($sections_visible) {
        echo '<nav class="page-jumps" aria-label="On this page"><ul><li><a href="#entry-title">Overview</a></li>';
        foreach ($sections_visible as $format=>[$section,$items]) {
            printf('<li><a href="#section-%s">%s</a></li>',esc_attr($format),esc_html($section['title']?:chacha_section_formats()[$format]));
        }
        echo '</ul></nav>';
    }
    echo '<article class="reading"><div class="reading-body">';
    the_content();
    chacha_sources($record);
    echo '</div></article>';
    chacha_first_step($record);
    chacha_cards($featured,'Guides and downloads to try');
    foreach ($sections_visible as $format=>[$section,$items]) {
        $title=$section['title']?:chacha_section_formats()[$format];
        if ($format==='episode') {
            printf('<section class="area" id="section-episode" tabindex="-1"><h2>%s</h2>',esc_html($title));
            foreach ($items as $episode) {
                printf('<h3><a href="%s">%s</a></h3><p>%s</p>',esc_url(get_permalink($episode)),esc_html(get_the_title($episode)),esc_html(get_the_excerpt($episode)));
                chacha_player($episode);
            }
            echo '</section>';
        } else chacha_cards($items,$title,'section-'.$format);
    }
    chacha_cards(chacha_visible(chacha_meta($record,'related')),'Related questions and resources');
endwhile;
get_footer();
