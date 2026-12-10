#!/bin/bash
set -euo pipefail
# Inspect WP post 44961 content for the same stale strings, then replace.
WP=/var/www/robertpelloni.com
# Try both known WP roots
for root in /srv/www/robertpelloni.com /var/www/unitedbeats; do
  if [ -f "$root/wp-load.php" ]; then WP="$root"; break; fi
done
echo "WP root: $WP"
if ! command -v wp >/dev/null 2>&1 && [ -x "$WP/wp-cli.phar" ]; then
  alias wp="php $WP/wp-cli.phar"
fi
# Prefer wp-cli
if command -v wp >/dev/null 2>&1; then
  wp --path="$WP" post get 44961 --field=post_content --allow-root > /tmp/wp44961-before.html
  echo "excerpt of before:"
  grep -o 'funded by Dec 10[^<]*' /tmp/wp44961-before.html | head
  grep -o 'pre-Christmas[^<]*' /tmp/wp44961-before.html | head
  grep -o '50k machine[^<]*' /tmp/wp44961-before.html | head
  grep -o 'pledge becomes[^<]*' /tmp/wp44961-before.html | head
else
  echo "wp-cli not found; dumping via mysql if needed"
  command -v wp || true
  php -r 'echo "php ok\n";'
fi
