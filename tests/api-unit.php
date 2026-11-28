<?php
declare(strict_types=1);

require_once __DIR__ . '/../api/http.php';

$clean = clean_text('<b>Árbol</b>   <script>bad()</script>', 20);
if ($clean !== 'Árbol bad()') {
    fwrite(STDERR, "clean_text should strip markup and normalize whitespace\n");
    exit(1);
}
if (clean_text(str_repeat('a', 30), 12) !== str_repeat('a', 12)) {
    fwrite(STDERR, "clean_text should enforce the field limit\n");
    exit(1);
}
echo "PHP API helper checks passed.\n";
