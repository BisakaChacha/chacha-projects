<?php
defined('ABSPATH') || exit;

function chacha_editor_fields() {
    return [
        'start'=>['Recommended first step',['chacha_resource'],1],
        'featured'=>['Featured cards in display order',['chacha_concern','chacha_resource','chacha_episode'],12],
        'related'=>['Related reading and questions',['chacha_concern','chacha_resource','chacha_episode'],8],
        'episodes'=>['Associated conversations',['chacha_episode'],4],
        'downloads'=>['Download files from the Media Library',['attachment'],4],
    ];
}

function chacha_section_formats() {
    return ['reflection'=>'Reflective guides','practical'=>'Practical guides','starter'=>'Conversation starters',
        'perspective'=>'Perspectives','research'=>'Research and understanding','foundational'=>'Foundational articles',
        'personal'=>'Personal stories','journal'=>'Journal essays','letters'=>'Letters','worksheet'=>'Worksheets',
        'workbook'=>'Workbooks','episode'=>'Conversations'];
}

function chacha_select_row($name, $label, $selected, $choices) {
    printf('<label>%s <select name="%s"><option value="">%s</option>',esc_html($label),esc_attr($name),esc_html('None'));
    foreach ($choices as $value=>$title) {
        printf('<option value="%s"%s>%s</option>',esc_attr($value),selected($selected,$value,false),esc_html($title));
    }
    echo '</select></label> ';
}

function chacha_editor_box($post) {
    wp_nonce_field('chacha_editor','chacha_editor_nonce');
    echo '<p>Choose items by title. The order here is the order visitors see. Only published items appear on the site.</p>';
    if ($stable = chacha_meta($post,'stable','')) {
        printf('<p>Migration reference <code>%s</code> · %s</p>',esc_html($stable),esc_html(chacha_meta($post,'origin','')));
    }
    foreach (chacha_editor_fields() as $key=>[$label,$types,$capacity]) {
        if ($key==='start' && !in_array($post->post_type,['chacha_concern','page'],true)) continue;
        $media = $types===['attachment'];
        $options = [];
        $records = get_posts(['post_type'=>$types,'post_status'=>$media?['inherit']:['publish','draft','pending','future','private'],
            'numberposts'=>-1,'orderby'=>'title','order'=>'ASC','exclude'=>[$post->ID]]);
        foreach ($records as $record) {
            if (!current_user_can('edit_post',$record->ID) && !is_post_publicly_viewable($record)) continue;
            if ($media && !in_array($record->post_mime_type,['application/pdf','text/plain','text/markdown'],true)) continue;
            $options[$record->ID] = $record->post_title.($record->post_status==='publish'||$media?'':' ('.$record->post_status.')');
        }
        $values = array_values((array)chacha_meta($post,$key));
        printf('<fieldset style="margin:12px 0"><legend><strong>%s</strong></legend>',esc_html($label));
        for ($slot=0; $slot<$capacity; $slot++) {
            chacha_select_row("chacha[{$key}][]", (string)($slot+1), $values[$slot]??'', $options);
        }
        echo '</fieldset>';
    }
    if ($post->post_type==='chacha_concern') {
        echo '<h3>Sections on this concern page</h3><p>Choose their order and optional headings. An empty list uses automatic sections. Choose “Hide automatic sections” to display only the content and featured cards.</p>';
        $sections = array_values((array)chacha_meta($post,'sections'));
        foreach (range(0,10) as $index) {
            $section = $sections[$index]??[];
            echo '<p>';
            chacha_select_row("chacha[sections][{$index}][format]",'Section '.($index+1),$section['format']??'',chacha_section_formats());
            printf('<label>Heading <input name="chacha[sections][%d][title]" value="%s"></label></p>',$index,esc_attr($section['title']??''));
        }
        printf('<p><label><input type="checkbox" name="chacha[hide_sections]" value="1"%s> Hide automatic sections</label></p>',checked((bool)chacha_meta($post,'hide_sections',false),true,false));
    }
    if ($post->post_type==='chacha_episode') chacha_episode_fields($post);
    if (in_array($post->post_type,['chacha_resource','chacha_concern'],true)) {
        $activity = chacha_meta($post,'activity');
        $prompts = implode("\n",$activity['prompts']??[]);
        $scenarios = implode("\n",array_map(static fn($row)=>implode(' | ',$row),$activity['scenarios']??[]));
        printf('<p><label>Private reflection prompts (one per line)<br><textarea name="chacha[prompts]" rows="4" class="large-text">%s</textarea></label></p>',esc_textarea($prompts));
        printf('<p><label>Conversation examples (one per line: situation | wording to avoid | wording to try)<br><textarea name="chacha[scenarios]" rows="4" class="large-text">%s</textarea></label></p>',esc_textarea($scenarios));
    }
    $sources = array_map(static fn($row)=>implode(' | ',$row),(array)chacha_meta($post,'sources'));
    printf('<p><label>Sources and limitations (one per line: name | URL | note)<br><textarea name="chacha[sources]" rows="4" class="large-text">%s</textarea></label></p>',esc_textarea(implode("\n",$sources)));
}

function chacha_episode_fields($post) {
    $data = chacha_meta($post,'episode_data');
    $fields = ['video'=>'YouTube video URL or ID','date'=>'Original publication date','duration'=>'Duration','number'=>'Episode number',
        'guests'=>'Guests','audio'=>'Optional audio URL','chapters'=>'Verified chapters (one per line: seconds | label)','transcript'=>'Transcript cleared for publication'];
    echo '<h3>Podcast details</h3>';
    foreach ($fields as $key=>$label) {
        $value = $key==='video'?chacha_meta($post,'video_id',''):($data[$key]??'');
        printf('<p><label>%s<br>',esc_html($label));
        if (in_array($key,['chapters','transcript'],true)) {
            printf('<textarea class="large-text" rows="4" name="chacha[episode_data][%s]">%s</textarea>',esc_attr($key),esc_textarea($value));
        } else {
            printf('<input class="regular-text" name="chacha[episode_data][%s]" value="%s">',esc_attr($key),esc_attr($value));
        }
        echo '</label></p>';
    }
}

function chacha_youtube_id($input) {
    if (preg_match('/^[A-Za-z0-9_-]{11}$/D',$input)) return $input;
    $url = wp_parse_url($input);
    if (empty($url['host']) || !in_array($url['scheme']??'',['https','http'],true)) return '';
    $host = strtolower($url['host']);
    $path = explode('/',trim($url['path']??'','/'));
    parse_str($url['query']??'',$query);
    $id = $host==='youtu.be'?$path[0]:'';
    if (in_array($host,['www.youtube.com','youtube.com','m.youtube.com','www.youtube-nocookie.com'],true)) {
        $id = in_array($path[0],['embed','shorts','live'],true)?($path[1]??''):($query['v']??'');
    }
    return is_string($id)&&preg_match('/^[A-Za-z0-9_-]{11}$/D',$id)?$id:'';
}

add_action('add_meta_boxes',static function () {
    foreach (['chacha_resource','chacha_concern','chacha_episode','page'] as $type) {
        add_meta_box('chacha_editor','Editorial curation and materials','chacha_editor_box',$type,'normal','default');
    }
});

add_action('save_post',static function ($id,$post) {
    if (empty($_POST['chacha_editor_nonce']) || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['chacha_editor_nonce'])),'chacha_editor')
        || !current_user_can('edit_post',$id) || wp_is_post_revision($id) || wp_is_post_autosave($id)
        || !in_array($post->post_type,['chacha_resource','chacha_concern','chacha_episode','page'],true)) return;
    $input = wp_unslash($_POST['chacha']??[]);
    foreach (chacha_editor_fields() as $key=>[$label,$types,$capacity]) {
        if (!isset($input[$key])) continue;
        $values = [];
        foreach (array_slice((array)$input[$key],0,$capacity) as $raw_id) {
            $candidate = absint($raw_id);
            if (!$candidate || $candidate===$id || !in_array(get_post_type($candidate),$types,true)) continue;
            if (current_user_can('read_post',$candidate)) $values[]=$candidate;
        }
        update_post_meta($id,'chacha_'.$key,array_values(array_unique($values)));
    }
    if ($post->post_type==='chacha_concern') {
        $sections = [];
        foreach ((array)($input['sections']??[]) as $row) {
            $format = sanitize_key($row['format']??'');
            if (isset(chacha_section_formats()[$format])) $sections[]=['format'=>$format,'title'=>sanitize_text_field($row['title']??'')];
        }
        update_post_meta($id,'chacha_sections',$sections);
        update_post_meta($id,'chacha_hide_sections',!empty($input['hide_sections'])?'1':'');
    }
    if ($post->post_type==='chacha_episode' && isset($input['episode_data'])) {
        $data = $input['episode_data'];
        $video = chacha_youtube_id(trim($data['video']??''));
        if ($video || empty($data['video'])) update_post_meta($id,'chacha_video_id',$video);
        unset($data['video']);
        $data = array_map('sanitize_textarea_field',$data);
        $data['audio'] = esc_url_raw($data['audio']??'', ['https','http']);
        update_post_meta($id,'chacha_episode_data',$data);
    }
    if (isset($input['sources'])) {
        $sources = [];
        foreach (preg_split('/\R/', $input['sources']) as $line) {
            [$label,$url,$note] = array_pad(array_map('trim',explode('|',$line,3)),3,'');
            if ($label && ($url=esc_url_raw($url,['http','https']))) $sources[]=[sanitize_text_field($label),$url,sanitize_text_field($note)];
        }
        update_post_meta($id,'chacha_sources',$sources);
    }
    if (isset($input['prompts'],$input['scenarios'])) {
        $prompts = array_values(array_filter(array_map('sanitize_text_field',preg_split('/\R/',$input['prompts']))));
        $scenarios = [];
        foreach (preg_split('/\R/',$input['scenarios']) as $line) {
            $fields = array_map('sanitize_text_field',explode('|',$line,3));
            if (count($fields)===3 && !in_array('',$fields,true)) $scenarios[]=$fields;
        }
        update_post_meta($id,'chacha_activity',['prompts'=>$prompts,'scenarios'=>$scenarios]);
    }
},10,2);

add_action('chacha_perspective_edit_form_fields',static function ($term) {
    wp_nonce_field('chacha_audience','chacha_audience_nonce');
    $resources = get_posts(['post_type'=>'chacha_resource','post_status'=>'publish','numberposts'=>-1,'orderby'=>'title','order'=>'ASC']);
    $questions = get_posts(['post_type'=>'chacha_concern','post_status'=>'publish','numberposts'=>-1,'orderby'=>'title','order'=>'ASC']);
    $preferred = (array)get_term_meta($term->term_id,'chacha_start',true);
    $groups = (array)get_term_meta($term->term_id,'chacha_groups',true);
    $titles = array_keys(array_filter($groups,'is_array'));
    echo '<tr><th scope="row">Recommended first step</th><td>';
    chacha_select_row('chacha_audience_start','Resource',$preferred[0]??'',wp_list_pluck($resources,'post_title','ID'));
    echo '</td></tr><tr><th scope="row">Question groups</th><td><p class="description">Choose questions in display order. Leave a heading blank to remove that group.</p>';
    $options = wp_list_pluck($questions,'post_title','ID');
    for ($group=0; $group<4; $group++) {
        $title = $titles[$group]??'';
        $ids = $groups[$title]??[];
        printf('<fieldset style="margin:12px 0"><label>Group %d heading <input name="chacha_groups[%d][title]" value="%s"></label><p>',
            $group+1,$group,esc_attr($title));
        for ($position=0; $position<5; $position++) {
            chacha_select_row("chacha_groups[{$group}][ids][]",(string)($position+1),$ids[$position]??'',$options);
        }
        echo '</p></fieldset>';
    }
    echo '</td></tr>';
});

add_action('edited_chacha_perspective',static function ($id) {
    if (!current_user_can('edit_term',$id) || empty($_POST['chacha_audience_nonce'])
        || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['chacha_audience_nonce'])),'chacha_audience')) return;
    $start = absint($_POST['chacha_audience_start']??0);
    update_term_meta($id,'chacha_start',get_post_type($start)==='chacha_resource'?[$start]:[]);
    $groups = [];
    foreach (array_slice((array)wp_unslash($_POST['chacha_groups']??[]),0,4) as $group) {
        $title = sanitize_text_field($group['title']??'');
        $ids = array_unique(array_map('absint',array_slice((array)($group['ids']??[]),0,5)));
        if ($title) $groups[$title]=array_values(array_filter($ids,static fn($post_id)=>get_post_type($post_id)==='chacha_concern'));
    }
    update_term_meta($id,'chacha_groups',$groups);
});
