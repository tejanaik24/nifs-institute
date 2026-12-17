#!/usr/bin/env bash
# NIFS India deploy to the VPS (Coolify app `nifs-india`, since 2026-12-10).
# NEVER build on the VPS (a VPS build OOM-crashed it on 2026-12-07). Instead:
#   1. build here on the laptop (needs .env.local in the main repo folder),
#   2. copy the self-contained server into the `vps-release` branch worktree,
#   3. push; Coolify only copies files and starts Node (Dockerfile.release).
# Usage (Git Bash, from this repo):  bash scripts/release-vps.sh
# Then run:  python C:/Users/user/.claude/tools/vps.py deploy nifs-india
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REL="${NIFS_RELEASE_DIR:-C:/claude code/_nifs-vps-release}"
ENVFILE="${NIFS_ENV_FILE:-C:/claude code/nifs-india/.env.local}"
cd "$ROOT"
SHA="$(git rev-parse --short HEAD)"
[ -z "$(git status --porcelain -- src next.config.ts package.json package-lock.json)" ] || { echo "Commit your code first"; exit 1; }
cp "$ENVFILE" .env.production.local
trap 'rm -f "$ROOT/.env.production.local"' EXIT
npm run build
rm -f .next/standalone/.env*
find "$REL" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r .next/standalone/. "$REL/"
mkdir -p "$REL/.next/static" && cp -r .next/static/. "$REL/.next/static/"
cp -r public/. "$REL/public/"
cp Dockerfile.release "$REL/Dockerfile"
printf '.git\n' > "$REL/.dockerignore"
# 125 MB DB-IP file is over GitHub's limit; Dockerfile.release downloads it on the VPS.
rm -rf "$REL/data/geo"
grep -qx '/data/geo/' "$REL/.gitignore" 2>/dev/null || printf '/data/geo/\n' >> "$REL/.gitignore"
rm -rf "$REL"/node_modules/@img/*win32* "$REL"/node_modules/@img/*darwin*
if ls -a "$REL" | grep -q '^\.env'; then echo "SECRET FILE IN RELEASE - stopping"; exit 1; fi
cd "$REL"
git add -A
git add -f .next
git commit -q -m "release: nifs-india $SHA" && git push -q origin vps-release
echo "Pushed release of $SHA. Now: python C:/Users/user/.claude/tools/vps.py deploy nifs-india"
