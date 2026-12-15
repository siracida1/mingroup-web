#!/usr/bin/env bash
# Compila y sube dist/ a public_html del servidor (SSH con clave). No borra archivos que ya existan
# en el servidor (p. ej. terminos-y-condiciones/), solo agrega/reemplaza.
set -euo pipefail
cd "$(dirname "$0")/.."

SSH_KEY="${SSH_KEY:-$HOME/.ssh/mingroup_deploy}"
SSH_HOST="${SSH_HOST:-root@168.181.184.83}"
SSH_PORT="${SSH_PORT:-5176}"
DEPLOY_PATH="${DEPLOY_PATH:-}"   # ruta de public_html en el servidor (se define tras el primer acceso SSH)

if [ -z "$DEPLOY_PATH" ]; then
  echo "Falta DEPLOY_PATH (ruta de public_html en el servidor). Ej: DEPLOY_PATH=/home/c2190116/public_html npm run deploy" >&2
  exit 1
fi

npm run build
SSH="ssh -i $SSH_KEY -p $SSH_PORT -o BatchMode=yes"
STAMP=$(date +%Y%m%d%H%M%S)
$SSH "$SSH_HOST" "cd '$DEPLOY_PATH' && [ -f index.html ] && cp index.html index.BKP$STAMP.html || true"
tar -C dist -cf - . | $SSH "$SSH_HOST" "tar -C '$DEPLOY_PATH' -xf -"
echo "Publicado en $DEPLOY_PATH (respaldo: index.BKP$STAMP.html)"
