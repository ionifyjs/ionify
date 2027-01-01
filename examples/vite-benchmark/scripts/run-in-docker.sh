#!/usr/bin/env bash
# Runs the whole benchmark in node:22 (Ionify needs Node 22 or 24).
# 1. Installs packages and generates the app (needs the network).
# 2. Copies the project onto the container's own disk and times the builds
#    with no network. Results land in results/bench.json.
set -euo pipefail
cd "$(dirname "$0")/.."
RUNS="${1:-3}"
docker run --rm -v "$PWD":/app -w /app node:22-bookworm bash -c \
  'npm install --no-audit --no-fund --loglevel=error && node scripts/generate.mjs'
docker run --rm --network none -v "$PWD":/src node:22-bookworm bash -c \
  "cp -a /src /work && cd /work && rm -rf dist-* .ionify && node scripts/bench.mjs $RUNS && cp results/bench.json /src/results/bench.json"
