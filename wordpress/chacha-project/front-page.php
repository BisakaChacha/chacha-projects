<?php
get_header();
if (!function_exists('chacha_meta')) {
    chacha_intro('The Chacha Project','Activate Chacha Projects Core to use the editorial site.');
    get_footer();
    return;
}
the_post();
?>
<div class="hero">
    <div>
        <?php chacha_intro(get_the_title(),'','Family · Understanding · Connection'); the_content(); ?>
        <p class="hero-actions"><a class="button" href="<?php echo esc_url(chacha_page_url('questions')); ?>">Find your question</a>
        <a class="button secondary" href="<?php echo esc_url(chacha_page_url('perspectives')); ?>">Choose a perspective</a></p>
    </div>
    <?php the_post_thumbnail('large',['alt'=>'Illustrative portrait of a father and son']); ?>
</div>
<section class="area" id="questions" tabindex="-1">
    <h2>What are you navigating?</h2>
    <?php
    $questions=chacha_visible(chacha_meta(get_post(),'featured'),'chacha_concern');
    chacha_questions($questions?:get_posts(['post_type'=>'chacha_concern','numberposts'=>6,'has_password'=>false]));
    ?>
    <p><a href="<?php echo esc_url(chacha_page_url('questions')); ?>">Explore all questions</a></p>
</section>
<section class="area"><h2>Choose a perspective</h2><?php chacha_audiences(); ?></section>
<?php
$promoted=chacha_visible(chacha_meta(get_post(),'featured'));
$promoted=array_values(array_filter($promoted,static fn($record)=>$record->post_type!=='chacha_concern'));
chacha_cards($promoted,'Recommended reading and listening');
$journal=get_page_by_path('journal');
chacha_cards(chacha_visible(chacha_meta($journal,'featured'),'chacha_resource')?:chacha_collection('chacha_resource','chacha_format','journal',3),'From the Journal');
?>
<section class="area"><h2>Find a resource</h2>
    <p><a href="<?php echo esc_url(chacha_page_url('resources')); ?>">Find a guide or workbook</a> · <a href="<?php echo esc_url(chacha_page_url('conversations')); ?>">Watch the conversations</a> · <a href="<?php echo esc_url(chacha_page_url('series')); ?>">Browse editorial series</a></p>
    <?php get_search_form(); ?>
</section>
<?php get_footer(); ?>
