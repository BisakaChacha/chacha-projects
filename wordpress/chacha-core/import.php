<?php
defined('ABSPATH') || exit;

function chacha_import_catalog($publish = false) {
    $file = __DIR__.'/seed/catalog.json';
    if (!is_readable($file)) return new WP_Error('chacha_catalog','Install the packaged Core plugin, which includes the migration catalog.');
    $catalog = json_decode(file_get_contents($file),true);
    if (empty($catalog['records']) || empty($catalog['terms'])) return new WP_Error('chacha_catalog','The migration catalog is incomplete.');
    try {
        return chacha_install_catalog($catalog,$publish);
    } catch (RuntimeException $error) {
        return new WP_Error('chacha_import',$error->getMessage());
    }
}

function chacha_import_result($result) {
    if (is_wp_error($result)) throw new RuntimeException($result->get_error_message());
    return $result;
}

function chacha_install_catalog($catalog,$publish) {
    $stats = ['created'=>0,'preserved'=>0,'media'=>0];
    $records = [];
    $pending = [];
    $loaded = get_posts(['post_type'=>['page','chacha_concern','chacha_resource','chacha_episode'],
        'post_status'=>['publish','future','draft','pending','private','trash'],
        'numberposts'=>-1,'meta_key'=>'chacha_stable','update_post_term_cache'=>false]);
    foreach ($loaded as $post) $records[chacha_meta($post,'stable','')]=$post->ID;
    foreach ($catalog['terms'] as $taxonomy=>$items) {
        foreach ($items as $slug=>$term) {
            if (!term_exists($slug,$taxonomy)) {
                chacha_import_result(wp_insert_term($term['name'],$taxonomy,['slug'=>$slug,'description'=>$term['description']??'']));
            }
        }
    }
    foreach ($catalog['records'] as $record) {
        $key = $record['key'];
        if (isset($records[$key]) && !chacha_meta($records[$key],'seed_pending',false)) {
            $stats['preserved']++;
            continue;
        }
        if (!isset($records[$key])) {
            $records[$key] = chacha_import_result(wp_insert_post(wp_slash([
                'post_type'=>$record['type'],'post_name'=>$record['slug'],'post_status'=>'draft',
                'post_title'=>$record['title'],'post_content'=>$record['content']??'','post_excerpt'=>$record['summary']??'',
                'meta_input'=>['chacha_stable'=>$key,'chacha_origin'=>$record['origin']??'Imported editorial review copy',
                    'chacha_seed_pending'=>1],
            ]),true));
            $stats['created']++;
        }
        $pending[$key]=$record;
    }
    foreach ($pending as $key=>$record) {
        $id = $records[$key];
        foreach ($record['terms']??[] as $taxonomy=>$terms) {
            chacha_import_result(wp_set_object_terms($id,$terms,$taxonomy));
        }
        foreach ($record['meta']??[] as $field=>$value) update_post_meta($id,'chacha_'.$field,wp_slash($value));
        foreach ($record['links']??[] as $field=>$keys) {
            update_post_meta($id,'chacha_'.$field,chacha_catalog_ids($keys,$records));
        }
        $files = [];
        foreach ($record['downloads']??[] as $name) $files[]=chacha_catalog_media($name,$stats);
        if ($files) update_post_meta($id,'chacha_downloads',$files);
        if (!empty($record['image'])) set_post_thumbnail($id,chacha_catalog_media($record['image'],$stats));
        if ($publish) chacha_import_result(wp_update_post(['ID'=>$id,'post_status'=>$record['status']??'publish'],true));
        delete_post_meta($id,'chacha_seed_pending');
    }
    if ($publish && get_post_status($records['page:home'])==='publish' && !get_option('chacha_first_setup')) {
        update_option('blogname','The Chacha Project');
        update_option('blogdescription','Bridging generations');
        update_option('show_on_front','page');
        update_option('page_on_front',$records['page:home']);
        update_option('permalink_structure','/%postname%/');
        update_option('blog_public',0);
        $menu = wp_get_nav_menu_object('Chacha main navigation');
        $menu_id = $menu ? $menu->term_id : chacha_import_result(wp_create_nav_menu('Chacha main navigation'));
        if (!wp_get_nav_menu_items($menu_id)) {
            foreach ($catalog['navigation'] as $key) {
                if (!isset($records['page:'.$key])) continue;
                chacha_import_result(wp_update_nav_menu_item($menu_id,0,[
                    'menu-item-object-id'=>$records['page:'.$key],'menu-item-object'=>'page',
                    'menu-item-type'=>'post_type','menu-item-status'=>'publish',
                ]));
            }
        }
        $locations = get_theme_mod('nav_menu_locations',[]);
        $locations['primary']=$menu_id;
        set_theme_mod('nav_menu_locations',$locations);
        flush_rewrite_rules(false);
        update_option('chacha_first_setup',1);
    }
    foreach ($catalog['audiences']??[] as $slug=>$audience) {
        $term = get_term_by('slug',$slug,'chacha_perspective');
        if (!$term || metadata_exists('term',$term->term_id,'chacha_groups')) continue;
        $groups = [];
        foreach ($audience['groups'] as [$title,$keys]) $groups[$title]=chacha_catalog_ids($keys,$records);
        update_term_meta($term->term_id,'chacha_groups',$groups);
        update_term_meta($term->term_id,'chacha_start',chacha_catalog_ids($audience['start'],$records));
        if (!empty($audience['image'])) update_term_meta($term->term_id,'chacha_image',chacha_catalog_media($audience['image'],$stats));
    }
    return $stats;
}

function chacha_catalog_ids($keys,$records) {
    return array_values(array_filter(array_map(static fn($key)=>$records[$key]??0,$keys)));
}

function chacha_catalog_media($filename,&$stats) {
    if (!preg_match('/^[a-z0-9-]+\.(?:jpg|pdf|txt)$/D',$filename)) throw new RuntimeException('Invalid catalog media filename.');
    $existing = get_posts(['post_type'=>'attachment','post_status'=>'inherit','numberposts'=>1,'fields'=>'ids',
        'meta_key'=>'chacha_seed_file','meta_value'=>$filename]);
    if ($existing) return $existing[0];
    $file = __DIR__.'/seed/media/'.$filename;
    if (!is_readable($file)) throw new RuntimeException('Missing catalog media: '.$filename);
    $upload = wp_upload_bits($filename,null,file_get_contents($file));
    if (!empty($upload['error'])) throw new RuntimeException($upload['error']);
    $id = chacha_import_result(wp_insert_attachment([
        'post_title'=>ucwords(str_replace('-',' ',pathinfo($filename,PATHINFO_FILENAME))),
        'post_status'=>'inherit','post_mime_type'=>$upload['type'],
    ],$upload['file'],0,true));
    update_post_meta($id,'chacha_seed_file',$filename);
    if (str_ends_with($filename,'.jpg')) {
        require_once ABSPATH.'wp-admin/includes/image.php';
        wp_update_attachment_metadata($id,wp_generate_attachment_metadata($id,$upload['file']));
    }
    $stats['media']++;
    return $id;
}

add_action('admin_menu',static function () {
    add_management_page('Chacha content import','Chacha content import','manage_options','chacha-import','chacha_import_screen');
});

function chacha_import_screen() {
    if (!current_user_can('manage_options')) return;
    echo '<div class="wrap"><h1>Chacha content import</h1>';
    if (isset($_POST['chacha_import'])) {
        check_admin_referer('chacha_import');
        $result = chacha_import_catalog(!empty($_POST['chacha_publish']));
        if (is_wp_error($result)) {
            printf('<div class="notice notice-error"><p>%s</p></div>',esc_html($result->get_error_message()));
        } else {
            printf('<div class="notice notice-success"><p>%d new records, %d existing records preserved, %d media files installed.</p></div>',
                $result['created'],$result['preserved'],$result['media']);
        }
    }
    echo '<p>Import the review catalog and its media. Existing editorial records keep all changes. Use the publication option only in a new development site.</p><form method="post">';
    wp_nonce_field('chacha_import');
    echo '<p><label><input name="chacha_publish" type="checkbox" value="1"> Publish new review content and configure this development site</label></p>';
    submit_button('Run import','primary','chacha_import');
    echo '</form></div>';
}
