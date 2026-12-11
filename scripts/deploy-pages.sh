#!/usr/bin/env bash
# 构建并发布：把 dist/ 推送到 gh-pages 分支，由 GitHub Pages 直接托管。
# 用法：npm run deploy
set -euo pipefail

cd "$(dirname "$0")/.."

REPO_URL="${REPO_URL:-$(git remote get-url origin)}"
TOKEN_FILE="${BBRSH_TOKEN_FILE:-$HOME/.config/git-tokens/bbrsh}"
BRANCH="${PAGES_BRANCH:-gh-pages}"

echo "==> building"
npm run build
npm run verify

echo "==> publishing dist/ to ${BRANCH}"
cd dist
rm -rf .git
git init -q
git add -A
git -c user.name="$(git -C .. config user.name || echo deploy)" \
    -c user.email="$(git -C .. config user.email || echo deploy@localhost)" \
    commit -q -m "deploy: $(date -u +%Y-%m-%dT%H:%M:%SZ)"

# 凭据：优先使用本机保存的 token 文件，其次交给全局 credential helper。
# 注意第一个空的 credential.helper 会重置列表，避免全局的旧 PAT 抢先生效。
CRED=()
if [ -f "$TOKEN_FILE" ]; then
  CRED=(
    -c credential.helper=
    -c 'credential.helper=!f() { test "$1" = get && echo username=hansyao && echo "password=$(cat '"$TOKEN_FILE"')"; }; f'
  )
else
  echo "!! token file not found: $TOKEN_FILE (falling back to global credential helper)"
fi

git ${CRED[@]+"${CRED[@]}"} push -f "$REPO_URL" "HEAD:${BRANCH}"

echo "==> done: ${REPO_URL%.git}/tree/${BRANCH}"
