<?php
get_header();
while (have_posts()) : the_post();
    $record=get_post();
    $podcast=$record->post_type==='chacha_episode';
    $journal=has_term('journal','chacha_format',$record);
    if ($podcast) chacha_breadcrumb('Conversations','conversations');
    elseif ($journal) chacha_breadcrumb('Journal','journal');
    else chacha_breadcrumb('Resources','resources');
    echo '<article class="reading">';
    chacha_intro(get_the_title(),get_the_excerpt(),chacha_label($record));
    if (post_password_required()) {
        echo get_the_password_form().'</article>';
        continue;
    }
    if ($podcast) {
        chacha_player($record);
        $data=chacha_meta($record,'episode_data');
        foreach (['date'=>'Released','number'=>'Episode','duration'=>'Duration','guests'=>'Guests'] as $key=>$label) {
            if (!empty($data[$key])) printf('<p><strong>%s</strong> %s</p>',esc_html($label),esc_html($data[$key]));
        }
        if (!empty($data['audio'])) printf('<p><a href="%s">Listen to the episode</a></p>',esc_url($data['audio']));
        if (!empty($data['chapters']) && ($video=chacha_youtube_id(chacha_meta($record,'video_id','')))) {
            echo '<ul>';
            foreach (preg_split('/\R/',$data['chapters']) as $line) {
                [$seconds,$title]=array_pad(array_map('trim',explode('|',$line,2)),2,'');
                if ($title && ctype_digit($seconds)) printf('<li><a href="%s">%s · %s</a></li>',
                    esc_url('https://www.youtube.com/watch?v='.$video.'&t='.$seconds.'s'),esc_html(gmdate('i:s',(int)$seconds)),esc_html($title));
            }
            echo '</ul>';
        }
        if (!empty($data['transcript'])) printf('<details><summary>Transcript</summary>%s</details>',wpautop(esc_html($data['transcript'])));
    } elseif (has_post_thumbnail()) the_post_thumbnail('large',['alt'=>'Illustrative image','class'=>'entry-image']);
    chacha_downloads($record);
    echo '<div class="reading-body">';
    the_content();
    chacha_activity($record);
    chacha_sources($record);
    echo '</div>';
    chacha_cards(chacha_visible(chacha_meta($record,'related')),'Continue exploring');
    chacha_cards(chacha_visible(chacha_meta($record,'episodes'),'chacha_episode'),'A related conversation');
    echo '</article>';
endwhile;
get_footer();
