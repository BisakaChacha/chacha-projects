<?php
/**
 * Plugin Name: Chacha Projects Core
 * Description: Editorial content model for the Chacha Projects WordPress prototype.
 * Version: 0.1.0
 */
defined('ABSPATH') || exit;
function chacha_register_content() {
    foreach (['chacha_resource'=>['Resources','Resource'],'chacha_concern'=>['Concern hubs','Concern hub'],'chacha_episode'=>['Conversations','Conversation']] as $key=>$labels) {
        register_post_type($key, ['labels'=>['name'=>$labels[0],'singular_name'=>$labels[1]],'public'=>true,'show_in_rest'=>true,'has_archive'=>true,'supports'=>['title','editor','excerpt','thumbnail','author','revisions'],'rewrite'=>['slug'=>str_replace('chacha_','',$key)]]);
    }
    foreach (['chacha_theme'=>'Editorial themes','chacha_topic'=>'Concerns','chacha_perspective'=>'Audience perspectives','chacha_format'=>'Resource formats','chacha_series'=>'Editorial series'] as $key=>$label) {
        register_taxonomy($key,['chacha_resource','chacha_episode','chacha_concern'],['label'=>$label,'public'=>true,'show_in_rest'=>true,'hierarchical'=>true,'rewrite'=>['slug'=>str_replace('chacha_','',$key)]]);
    }
    register_post_meta('chacha_episode','chacha_video_id',['type'=>'string','single'=>true,'show_in_rest'=>true,'sanitize_callback'=>'sanitize_text_field','auth_callback'=>function($allowed,$key,$id){return current_user_can('edit_post',$id);}]);
}
add_action('init','chacha_register_content');
register_activation_hook(__FILE__,function(){chacha_register_content();flush_rewrite_rules();});
register_deactivation_hook(__FILE__,'flush_rewrite_rules');
add_action('add_meta_boxes',function(){add_meta_box('chacha_video','YouTube video ID',function($post){wp_nonce_field('chacha_video_save','chacha_video_nonce');echo '<label for="chacha_video_id">Video ID (11 characters)</label><br><input id="chacha_video_id" name="chacha_video_id" maxlength="11" value="'.esc_attr(get_post_meta($post->ID,'chacha_video_id',true)).'">';},'chacha_episode');});
add_action('save_post_chacha_episode',function($id){if(!isset($_POST['chacha_video_nonce'])||!wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['chacha_video_nonce'])),'chacha_video_save')||!current_user_can('edit_post',$id)||wp_is_post_revision($id))return;$v=sanitize_text_field(wp_unslash($_POST['chacha_video_id']??''));if($v==='')delete_post_meta($id,'chacha_video_id');elseif(preg_match('/^[A-Za-z0-9_-]{11}$/D',$v))update_post_meta($id,'chacha_video_id',$v);});
