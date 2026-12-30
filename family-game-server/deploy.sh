#!/bin/sh
# Runs on every Vercel build. On production it sends the Family Game functions to Convex,
# using the CONVEX_DEPLOY_KEY environment variable. A problem here never blocks the website.
cd "$(dirname "$0")" || exit 0
if [ "$VERCEL_ENV" = "production" ] && [ -n "$CONVEX_DEPLOY_KEY" ]; then
  npm ci --no-audit --no-fund && npx convex deploy -y || echo "WARNING: Family Game was not sent to Convex"
else
  echo "Skipping Convex: not production, or CONVEX_DEPLOY_KEY is not set"
fi
# Keep the server code out of the public site.
cd .. && [ -n "$VERCEL" ] && rm -rf family-game-server
exit 0
