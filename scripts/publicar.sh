#!/usr/bin/env bash
# Uso: npm run publicar -- "mensaje del cambio"
# Commit + push a GitHub y publicación en la web.
set -euo pipefail
cd "$(dirname "$0")/.."
git add -A
git diff --cached --quiet || git commit -m "${1:-Actualización del sitio}"
git push
bash scripts/deploy.sh
