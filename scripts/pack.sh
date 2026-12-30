#!/usr/bin/env bash
# Packs the built site in out/public as a release in out/release: the archive and its checksum.
# Runs in the workflow "Site", which sets the GITHUB_ variables. Usage: scripts/pack.sh v1.2.0
set -euo pipefail

tag=${1:?Give the tag of the release, such as v1.2.0.}
if [[ ! $tag =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "Not a release tag: $tag. A release tag looks like v1.2.0." >&2
  exit 1
fi
test -s out/public/index.html
test -s out/public/learn/index.html

repository="$GITHUB_SERVER_URL/$GITHUB_REPOSITORY"
jq -n --arg release "$tag" --arg commit "$GITHUB_SHA" --arg url "$repository/releases/tag/$tag" \
  --arg build "$repository/actions/runs/$GITHUB_RUN_ID/attempts/$GITHUB_RUN_ATTEMPT" \
  '{release: $release, url: $url, commit: $commit, build: $build}' > out/public/release.json

mkdir out/release
tar --sort=name --owner=0 --group=0 --numeric-owner --mode='u=rwX,go=rX' \
  -czf "out/release/website-$tag.tar.gz" -C out public
(cd out/release && sha256sum "website-$tag.tar.gz" | tee SHA256SUMS.txt)
