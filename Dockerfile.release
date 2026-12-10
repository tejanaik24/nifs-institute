# Used by Coolify on the `vps-release` branch: the app is already built
# (on the laptop), so the VPS only copies files and starts Node. No npm, no build.
# The DB-IP city file (125 MB, over GitHub's 100 MB limit) is downloaded here
# instead of being committed: this month's file, else last month's. If both
# fail the site still runs; lead city/state is just blank.
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --chown=node:node . .
RUN mkdir -p data/geo && cd data/geo && \
    y=$(date -u +%Y); mo=$(date -u +%m); mo=${mo#0}; \
    if [ "$mo" -eq 1 ]; then py=$((y-1)); pm=12; else py=$y; pm=$((mo-1)); fi; \
    for m in "$(printf '%d-%02d' "$y" "$mo")" "$(printf '%d-%02d' "$py" "$pm")"; do \
      wget -q -O - "https://download.db-ip.com/free/dbip-city-lite-$m.mmdb.gz" | gunzip > dbip-city-lite.mmdb && [ -s dbip-city-lite.mmdb ] && break; \
    done; ls -la; chown -R node:node /app/data
USER node
EXPOSE 3000
CMD ["node", "server.js"]
