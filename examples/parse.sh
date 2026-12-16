#!/usr/bin/env bash
# Parse one PDF or EPUB. Usage: MOLRAG_API_KEY=mr_live_... ./parse.sh paper.pdf
# A PDF is charged: the answer gives its maximum price.
set -euo pipefail
file="$1"
curl -sS -X POST \
  -H "Authorization: Bearer $MOLRAG_API_KEY" \
  -H "Idempotency-Key: \"parse-$(shasum -a 256 "$file" | cut -c1-32)\"" \
  -H "Prefer: wait=30" \
  -F "file=@$file" \
  -F "tier=standard" \
  https://molecularrag.com/v1/parse
