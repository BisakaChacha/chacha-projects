<?php
// Run only on a disposable Playground after the publishing catalog is installed.
require '/wordpress/wp-load.php';
wp_set_current_user(get_user_by('login','admin')->ID);

$checks = [];
function chacha_verify($condition,$name) {
    global $checks;
    if (!$condition) throw new RuntimeException('Failed: '.$name);
    $checks[]=$name;
}

$initial=get_posts(['post_type'=>['page','chacha_concern','chacha_resource','chacha_episode'],'post_status'=>'publish',
    'numberposts'=>-1,'fields'=>'ids','meta_key'=>'chacha_stable']);
$repeat=chacha_import_catalog(true);
chacha_verify(!is_wp_error($repeat) && !$repeat['created'] && !$repeat['media'] && $repeat['preserved']===count($initial),
    'Repeat import preserved the published catalog without duplicates.');

$concern=get_page_by_path('father-listen',OBJECT,'chacha_concern');
$home=get_post(get_option('page_on_front'));
$original=chacha_meta($concern,'start');
$home_original=chacha_meta($home,'featured');
$sample='Learning to Listen Without Defending Yourself';
$id=chacha_import_result(wp_insert_post(['post_title'=>$sample,'post_type'=>'chacha_resource','post_status'=>'draft','post_content'=>'A test resource.'],true));
foreach (['chacha_topic'=>['father-listen','distance'],'chacha_perspective'=>['father','mother'],'chacha_format'=>['practical']] as $tax=>$terms) {
    chacha_import_result(wp_set_object_terms($id,$terms,$tax));
}
chacha_verify(get_post_status($id)==='draft' && !chacha_visible([$id]),'The test resource begins as a draft and stays out of public recommendations.');
$contributor=get_user_by('login','chacha-check-contributor');
$contributor=$contributor?$contributor->ID:chacha_import_result(wp_insert_user([
    'user_login'=>'chacha-check-contributor','user_pass'=>wp_generate_password(),'role'=>'contributor',
]));
chacha_verify(!user_can($contributor,'publish_posts') && !user_can($contributor,'edit_post',$id),
    'A Contributor cannot publish posts or edit another author’s resource.');
chacha_import_result(wp_update_post(['ID'=>$id,'post_status'=>'publish'],true));
foreach (['chacha_topic'=>'father-listen','chacha_perspective'=>'father','chacha_format'=>'practical'] as $tax=>$term) {
    chacha_verify(in_array($id,wp_list_pluck(chacha_collection('chacha_resource',$tax,$term),'ID'),true),'Published resource appears in '.$tax.' collection.');
}

$_POST=['chacha_editor_nonce'=>wp_create_nonce('chacha_editor'),'chacha'=>[
    'start'=>[$id],'featured'=>[$id],'related'=>[$id],'episodes'=>[],'downloads'=>[],
]];
chacha_import_result(wp_update_post(['ID'=>$concern->ID,'post_excerpt'=>'A new opening for a test concern.'],true));
chacha_verify((int)chacha_meta($concern,'start')[0]===$id && get_post_field('post_excerpt',$concern->ID)==='A new opening for a test concern.',
    'Concern save accepts a new opening, featured recommendation, and related resource.');
chacha_import_result(wp_update_post(['ID'=>$home->ID],true));
chacha_verify((int)chacha_meta($home,'featured')[0]===$id,'Homepage curation saves the selected record.');
$_POST=[];
$search=new WP_Query(['s'=>$sample,'post_type'=>'chacha_resource','post_status'=>'publish']);
chacha_verify(in_array($id,wp_list_pluck($search->posts,'ID'),true),'WordPress search returns the new resource.');
chacha_import_result(wp_update_post(['ID'=>$id,'post_title'=>$sample.' · revised'],true));
chacha_verify(str_contains(get_the_title(chacha_visible(chacha_meta($home,'featured'))[0]),'revised')
    && str_contains(get_the_title(chacha_visible(chacha_meta($concern,'start'))[0]),'revised'),'One edit changes the homepage and concern recommendations.');
chacha_import_result(wp_update_post(['ID'=>$id,'post_status'=>'draft'],true));
chacha_verify(!chacha_visible(chacha_meta($concern,'start')) && !chacha_visible(chacha_meta($home,'featured')),
    'Unpublishing removes the resource from curated recommendations.');
chacha_verify(!in_array($id,wp_list_pluck(chacha_collection('chacha_resource','chacha_topic','father-listen'),'ID'),true),
    'Unpublishing removes the resource from the concern collection.');
update_post_meta($concern->ID,'chacha_start',$original);
update_post_meta($home->ID,'chacha_featured',$home_original);

$episode=chacha_import_result(wp_insert_post(['post_title'=>'Test conversation','post_type'=>'chacha_episode','post_status'=>'draft'],true));
$_POST=['chacha_editor_nonce'=>wp_create_nonce('chacha_editor'),'chacha'=>[
    'episode_data'=>['video'=>'https://youtu.be/WJKjfy626wM','duration'=>'42:15','guests'=>'Test guest'],
    'related'=>[$id],
]];
chacha_import_result(wp_update_post(['ID'=>$episode,'post_status'=>'publish'],true));
$_POST=[];
ob_start();
chacha_player(get_post($episode));
$iframe=ob_get_clean();
chacha_verify(str_contains($iframe,'https://www.youtube-nocookie.com/embed/WJKjfy626wM') && chacha_meta($episode,'episode_data')['duration']==='42:15',
    'A new episode saves a YouTube URL and metadata, and renders the correct embed.');

$essay=chacha_import_result(wp_insert_post(['post_title'=>'Test Journal essay','post_type'=>'chacha_resource','post_status'=>'publish'],true));
chacha_import_result(wp_set_object_terms($essay,['journal'],'chacha_format'));
chacha_verify(in_array($essay,wp_list_pluck(chacha_collection('chacha_resource','chacha_format','journal'),'ID'),true),'Publishing a Journal essay places it in the Journal collection.');

$seed=WP_PLUGIN_DIR.'/chacha-core/seed/media/workbook-distance.pdf';
$upload=wp_upload_bits('test-workbook.pdf',null,file_get_contents($seed));
chacha_verify(empty($upload['error']) && file_get_contents($upload['file'],false,null,0,5)==='%PDF-','A PDF uploaded through the native media API keeps its PDF contents.');
$attachment=chacha_import_result(wp_insert_attachment(['post_title'=>'Test workbook','post_status'=>'inherit','post_mime_type'=>'application/pdf'],$upload['file'],0,true));
$_POST=['chacha_editor_nonce'=>wp_create_nonce('chacha_editor'),'chacha'=>['downloads'=>[$attachment]]];
chacha_import_result(wp_update_post(['ID'=>$essay],true));
$_POST=[];
chacha_verify((int)chacha_meta($essay,'downloads')[0]===$attachment,'A media attachment can be selected on a resource.');

$menu=wp_get_nav_menu_object('Chacha main navigation');
$entry=wp_get_nav_menu_items($menu->term_id)[0];
chacha_import_result(wp_update_nav_menu_item($menu->term_id,$entry->ID,['menu-item-object-id'=>$entry->object_id,'menu-item-object'=>'page',
    'menu-item-type'=>'post_type','menu-item-title'=>'Explore perspectives','menu-item-status'=>'publish','menu-item-position'=>$entry->menu_order]));
$menu_items=wp_list_pluck(wp_get_nav_menu_items($menu->term_id),'title','ID');
chacha_verify($menu_items[$entry->ID]==='Explore perspectives','The primary menu can be edited through native WordPress navigation.');

file_put_contents('/wordpress/wp-content/uploads/chacha-verification.json',wp_json_encode($checks,JSON_PRETTY_PRINT));
echo implode("\n",$checks);
