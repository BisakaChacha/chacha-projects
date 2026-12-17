<?php
/**
 * Plugin Name: Chacha Projects Core
 * Description: Editorial content model for the Chacha Projects WordPress prototype.
 * Version: 0.2.0
 */
defined('ABSPATH') || exit;
function chacha_register_content() {
    foreach (['chacha_resource'=>['Resources','Resource','resource','media-document'],'chacha_concern'=>['Concern hubs','Concern hub','question','lightbulb'],'chacha_episode'=>['Conversations','Conversation','conversation','video-alt3']] as $key=>$labels) {
        register_post_type($key, [
            'labels'=>['name'=>$labels[0],'singular_name'=>$labels[1]], 'public'=>true, 'show_in_rest'=>true,
            'has_archive'=>false, 'menu_icon'=>'dashicons-'.$labels[3], 'rewrite'=>['slug'=>$labels[2],'with_front'=>false],
            'supports'=>['title','editor','excerpt','thumbnail','author','revisions','custom-fields'],
        ]);
    }
    foreach (['chacha_theme'=>'Editorial themes','chacha_topic'=>'Concerns','chacha_perspective'=>'Audience perspectives','chacha_format'=>'Resource formats','chacha_series'=>'Editorial series'] as $key=>$label) {
        register_taxonomy($key,['chacha_resource','chacha_episode','chacha_concern'],['label'=>$label,'public'=>true,'show_in_rest'=>true,'show_admin_column'=>true,'hierarchical'=>true,'rewrite'=>['slug'=>$key==='chacha_perspective'?'perspective':str_replace('chacha_','',$key),'with_front'=>false]]);
    }
    register_post_meta('chacha_episode','chacha_video_id',['type'=>'string','single'=>true,'show_in_rest'=>true,'sanitize_callback'=>'sanitize_text_field','auth_callback'=>function($allowed,$key,$id){return current_user_can('edit_post',$id);}]);
}
add_action('init','chacha_register_content');
register_activation_hook(__FILE__,function(){chacha_register_content();flush_rewrite_rules();});
register_deactivation_hook(__FILE__,'flush_rewrite_rules');
require_once __DIR__.'/editor.php';
require_once __DIR__.'/import.php';

function chacha_meta($record, $key, $default = []) {
    $id = get_post_field('ID', $record);
    return $id && metadata_exists('post', $id, 'chacha_'.$key) ? get_post_meta($id, 'chacha_'.$key, true) : $default;
}

function chacha_visible($ids, $type = null) {
    $posts = [];
    foreach (array_unique(array_map('absint', (array) $ids)) as $id) {
        $post = $id ? get_post($id) : null;
        if ($post && $post->post_status === 'publish' && !$post->post_password && (!$type || $post->post_type === $type)) {
            $posts[$id] = $post;
        }
    }
    return array_values($posts);
}

function chacha_collection($type, $taxonomy, $terms, $count = 50) {
    return get_posts([
        'post_type'=>$type, 'post_status'=>'publish', 'has_password'=>false, 'numberposts'=>$count,
        'tax_query'=>[['taxonomy'=>$taxonomy,'terms'=>(array) $terms,'field'=>'slug']],
    ]);
}
