<?php
defined('ABSPATH') || exit;

add_action('after_setup_theme',static function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5',['search-form','caption','gallery','style','script']);
    add_theme_support('editor-styles');
    add_editor_style('phase-two.css');
    register_nav_menus(['primary'=>'Main navigation']);
});

add_action('wp_enqueue_scripts',static function () {
    wp_enqueue_style('chacha-editorial',get_theme_file_uri('phase-two.css'),[],wp_get_theme()->get('Version'));
    wp_enqueue_style('chacha-theme',get_stylesheet_uri(),['chacha-editorial'],wp_get_theme()->get('Version'));
    wp_enqueue_script('chacha-visitor',get_theme_file_uri('visitor.js'),[],wp_get_theme()->get('Version'),true);
});

add_action('pre_get_posts',static function ($query) {
    if (!$query->is_main_query() || is_admin()) return;
    if ($query->is_search()) {
        $query->set('post_type',['page','chacha_concern','chacha_resource','chacha_episode']);
        $query->set('has_password',false);
    }
    if ($query->is_tax()) {
        $query->set('post_type',['chacha_concern','chacha_resource','chacha_episode']);
        $query->set('has_password',false);
    }
});

function chacha_page_url($slug) {
    $page = get_page_by_path($slug);
    return $page && $page->post_status==='publish' ? get_permalink($page) : home_url('/');
}

function chacha_intro($title,$summary='',$label='') {
    echo '<div class="page-intro">';
    if ($label) printf('<span class="eyebrow">%s</span>',esc_html($label));
    printf('<h1 id="entry-title" tabindex="-1">%s</h1>',esc_html($title));
    if ($summary) printf('<p>%s</p>',esc_html($summary));
    echo '</div>';
}

function chacha_breadcrumb($label,$slug = '') {
    echo '<nav class="crumb" aria-label="Breadcrumb"><a href="'.esc_url(home_url('/')).'">Home</a><span aria-hidden="true">/</span>';
    if ($slug) printf('<a href="%s">%s</a>',esc_url(chacha_page_url($slug)),esc_html($label));
    else echo esc_html($label);
    echo '</nav>';
}

function chacha_label($record) {
    if (get_post_type($record)==='chacha_concern') $taxonomy='chacha_theme';
    elseif (get_post_type($record)==='chacha_resource') $taxonomy='chacha_format';
    else return get_post_type($record)==='chacha_episode'?'Family Therapy Podcast':'';
    $terms=get_the_terms($record,$taxonomy);
    return $terms && !is_wp_error($terms)?$terms[0]->name:'';
}

function chacha_cards($posts,$title = '',$anchor = '') {
    if (!$posts) return;
    if ($title) printf('<section class="area"%s><h2>%s</h2>',$anchor?' id="'.esc_attr($anchor).'" tabindex="-1"':'',esc_html($title));
    echo '<div class="card-list">';
    foreach ($posts as $record) {
        $link=get_permalink($record);
        echo '<article class="editorial-card">';
        if ($label=chacha_label($record)) printf('<span class="eyebrow">%s</span>',esc_html($label));
        printf('<h3><a href="%s#entry-title">%s</a></h3>',esc_url($link),esc_html(get_the_title($record)));
        if (has_excerpt($record)) printf('<p>%s</p>',esc_html(get_the_excerpt($record)));
        echo '</article>';
    }
    echo '</div>';
    if ($title) echo '</section>';
}

function chacha_questions($posts) {
    if (!$posts) return;
    echo '<ul class="topic-tiles">';
    foreach ($posts as $record) {
        printf('<li><a href="%s#entry-title"><span class="eyebrow">%s</span>%s</a></li>',
            esc_url(get_permalink($record)),esc_html(chacha_label($record)),esc_html(get_the_title($record)));
    }
    echo '</ul>';
}

function chacha_audiences() {
    $audiences=get_terms(['taxonomy'=>'chacha_perspective','hide_empty'=>true]);
    if (is_wp_error($audiences) || !$audiences) return;
    echo '<div class="card-list">';
    foreach ($audiences as $audience) {
        $image=get_term_meta($audience->term_id,'chacha_image',true);
        printf('<article class="editorial-card">%s<h3><a href="%s">%s</a></h3><p>%s</p></article>',
            $image?wp_get_attachment_image($image,'medium',false,['alt'=>'']):'',
            esc_url(get_term_link($audience)),esc_html($audience->name),esc_html($audience->description));
    }
    echo '</div>';
}

function chacha_first_step($record) {
    $first=chacha_visible(chacha_meta($record,'start'),'chacha_resource');
    if ($first) chacha_featured_first($first[0]);
}

function chacha_featured_first($record) {
    printf('<section class="featured-first"><h2>Start here</h2><p><a href="%s#entry-title">%s</a></p><p>%s</p></section>',
        esc_url(get_permalink($record)),esc_html(get_the_title($record)),esc_html(get_the_excerpt($record)));
}

function chacha_sources($record) {
    $sources=chacha_meta($record,'sources');
    if (!$sources) return;
    echo '<details class="source-notes"><summary>Sources and limits</summary><ul>';
    foreach ($sources as $row) {
        [$label,$url,$note]=array_pad($row,3,'');
        printf('<li><a href="%s">%s</a>%s</li>',esc_url($url),esc_html($label),$note?'<p>'.esc_html($note).'</p>':'');
    }
    echo '</ul></details>';
}

function chacha_downloads($record) {
    $files=chacha_meta($record,'downloads');
    if (!$files) return;
    echo '<section id="downloads" tabindex="-1" class="area download-list"><h2>Download</h2><ul>';
    foreach ($files as $id) {
        $url=wp_get_attachment_url($id);
        if (!$url) continue;
        $pdf=get_post_mime_type($id)==='application/pdf';
        printf('<li><a download href="%s">%s</a></li>',esc_url($url),$pdf?'Download the printable PDF':'Download editable text');
    }
    echo '</ul></section>';
}

function chacha_player($episode,$start = 0) {
    $id=chacha_youtube_id(chacha_meta($episode,'video_id',''));
    if (!$id) return;
    $watch='https://www.youtube.com/watch?v='.$id.($start?'&t='.$start.'s':'');
    $embed='https://www.youtube-nocookie.com/embed/'.$id.($start?'?start='.$start:'');
    printf('<div class="video-wrap"><iframe loading="lazy" src="%s" title="%s" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><p><a href="%s">Watch on YouTube</a></p>',
        esc_url($embed),esc_attr(get_the_title($episode)),esc_url($watch));
}

function chacha_activity($record) {
    $data=chacha_meta($record,'activity');
    if (!empty($data['prompts'])) {
        echo '<section class="activity" data-reflection><h2>Reflect privately</h2><p>Your entries stay on this page unless you choose to copy them. Leaving the page clears them.</p>';
        foreach ($data['prompts'] as $index=>$prompt) {
            printf('<label for="prompt-%d">%s</label><textarea rows="3" id="prompt-%d" autocomplete="off"></textarea>',$index,esc_html($prompt),$index);
        }
        echo '<button type="button" data-copy>Copy my reflections</button><p role="status"></p></section>';
    }
    if (!empty($data['scenarios'])) {
        echo '<section class="activity" data-starter><h2>Words you could use</h2><label for="scenario">Choose a situation</label><select id="scenario">';
        foreach ($data['scenarios'] as $index=>[$label]) printf('<option value="%d">%s</option>',$index,esc_html($label));
        echo '</select><div aria-live="polite">';
        foreach ($data['scenarios'] as $index=>[$label,$avoid,$try]) {
            printf('<div data-scenario="%d"%s><p>Words that may create distance</p><p>“%s”</p><p>A different way to begin</p><blockquote data-suggestion>“%s”</blockquote></div>',
                $index,$index?' hidden':'',esc_html($avoid),esc_html($try));
        }
        echo '</div><button type="button" data-copy>Copy conversation starter</button><p role="status"></p></section>';
    }
}
