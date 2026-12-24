# Pinned by digest so the toolchain can't change under us.
FROM node:26-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33
# Pre-create node_modules owned by the unprivileged user so the named volume inherits it.
RUN mkdir -p /app/node_modules && chown -R node:node /app
WORKDIR /app
USER node
