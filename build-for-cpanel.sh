#!/usr/bin/env bash
# Usage: SUPABASE_URL=... SUPABASE_PUBLISHABLE_KEY=... ./build-for-cpanel.sh   (run inside the project folder)
set -euo pipefail
: "${SUPABASE_URL:?}"; : "${SUPABASE_PUBLISHABLE_KEY:?}"
export VITE_SUPABASE_URL="$SUPABASE_URL" VITE_SUPABASE_PUBLISHABLE_KEY="$SUPABASE_PUBLISHABLE_KEY" NITRO_PRESET=node-server
rm -f .env; npm install --legacy-peer-deps; npx vite build
rm -rf upload && mkdir upload && cp -r .output upload/ && cp app.js upload/
cd upload && zip -qr ../lomia-cpanel-upload.zip . && echo "Built lomia-cpanel-upload.zip"
