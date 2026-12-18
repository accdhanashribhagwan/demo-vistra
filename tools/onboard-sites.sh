#!/usr/bin/env bash
# Creates one aem.live site per row of sites.csv, all using the SAME code repo
# and a DA content source per site (repoless).
# Usage: ORG=acme REPO=sunrise-power AEM_TOKEN=... ./onboard-sites.sh
# The canonical site (site name == REPO) must already exist from the developer tutorial.
set -euo pipefail
: "${ORG:?set ORG}" "${REPO:?set REPO}" "${AEM_TOKEN:?set AEM_TOKEN}"
tail -n +2 "$(dirname "$0")/sites.csv" | while IFS=, read -r SITE BRAND DOMAIN; do
  if [ "$SITE" = "$REPO" ]; then echo "skip canonical site: $SITE"; continue; fi
  echo "creating $SITE (brand: $BRAND)"
  curl -sS -X PUT "https://admin.hlx.page/config/${ORG}/sites/${SITE}.json" \
    -H 'content-type: application/json' -H "x-auth-token: ${AEM_TOKEN}" \
    --data "{\"code\":{\"owner\":\"${ORG}\",\"repo\":\"${REPO}\"},\"content\":{\"source\":{\"url\":\"https://content.da.live/${ORG}/${SITE}/\",\"type\":\"markup\"}}}"
  echo
  echo "  preview: https://main--${SITE}--${ORG}.aem.page/"
done
