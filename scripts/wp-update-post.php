<?php
// wp eval-file: update post 44961 content from /tmp/wp44961-after.html
$file = '/tmp/wp44961-after.html';
if (!file_exists($file)) {
    WP_CLI::error("missing $file");
}
$content = file_get_contents($file);
$r = wp_update_post([
    'ID' => 44961,
    'post_content' => $content,
], true);
if (is_wp_error($r)) {
    WP_CLI::error($r->get_error_message());
}
WP_CLI::success("updated post 44961 ({$r})");
$check = get_post_field('post_content', 44961);
foreach (['funded by Dec 10', 'pre-Christmas', '50k machine', 'pledge becomes', 'prostitute'] as $n) {
    if (strpos($check, $n) !== false) {
        WP_CLI::warning("STILL PRESENT: $n");
    }
}
WP_CLI::log('built-to-order present: ' . (strpos($check, 'built to order') !== false ? 'yes' : 'no'));
