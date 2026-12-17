<form role="search" method="get" class="search-form" action="<?php echo esc_url(home_url('/')); ?>">
    <label for="chacha-search">Search the site</label>
    <input type="search" id="chacha-search" placeholder="Try listening or apology" value="<?php echo esc_attr(get_search_query(false)); ?>" name="s">
    <button type="submit">Search</button>
</form>
