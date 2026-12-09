FROM docker:29-cli AS docker-cli

FROM node:24-bookworm-slim
COPY --from=docker-cli /usr/local/bin/docker /usr/local/bin/docker
ENTRYPOINT ["npm", "exec", "--yes", "--package=supabase@3.5.0", "--", "supabase"]
