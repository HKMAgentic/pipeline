#!/bin/bash
# PostToolUse sur Edit|Write : lance ESLint sur le fichier que l'agent vient de modifier.
# jq n'étant pas installé sur ce poste, on lit le JSON reçu sur l'entrée standard avec Node.
fichier=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{process.stdout.write(JSON.parse(s).tool_input?.file_path??"")}catch{}})')
case "$fichier" in
  *.ts|*.tsx|*.mts|*.js|*.jsx|*.mjs) ;;
  *) exit 0 ;;
esac
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 1
if ! sortie=$(pnpm exec eslint "$fichier" 2>&1); then
  echo "Lint en échec sur $fichier :" >&2
  echo "$sortie" >&2
  exit 2
fi
exit 0
