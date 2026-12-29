# syntax=docker/dockerfile:1.7
# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: infra.04-deploy.03-product.image.core-server-persistence.dockerfile
#   version: 4
#   status: draft
#   created_on: "2026-10-23"
#   updated_on: "2026-11-27"
#   layer: 04.deploy
#   domain: deployment.core-server-persistence
#   disciplines: [architecture, security, sre]
#   kind: dockerfile
#   purpose: Build the reviewed private PostgreSQL-backed core-server candidate with its TLS trust bundle.
#   portability: { class: internal, targets: [] }
#   used_by:
#   - id: infra.04-deploy.03-product.image.core-server-persistence.contract
#     path: infra/04.deploy/03.product/image/core-server-persistence/image-contract.yml
ARG BUILD_NODE_IMAGE=node:22-bookworm-slim
ARG RUNTIME_NODE_IMAGE=gcr.io/distroless/nodejs22-debian13@sha256:985b7a195968208e02e7af9713e0941b395b71a0cc861f218991076a73a28533
FROM ${BUILD_NODE_IMAGE} AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY packages/core/ ./packages/core/
COPY platform/config/ ./platform/config/
COPY platform/contracts/ ./platform/contracts/
COPY platform/health/ ./platform/health/
COPY platform/observability/ ./platform/observability/
COPY platform/persistence/ ./platform/persistence/
COPY platform/runtime/ ./platform/runtime/
COPY platform/security/ ./platform/security/
COPY platform/server/ ./platform/server/
COPY platform/adapters/aws/observability/cloudwatch/ ./platform/adapters/aws/observability/cloudwatch/
COPY platform/adapters/aws/persistence/postgresql/ ./platform/adapters/aws/persistence/postgresql/
COPY infra/04.deploy/03.product/entrypoints/kanbien-platform-observability.ts ./infra/04.deploy/03.product/entrypoints/kanbien-platform-observability.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence.app.ts ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence.app.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-scheduling.app.ts ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-scheduling.app.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-composition.ts ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-composition.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-postgresql.ts ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-postgresql.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence.main.ts ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence.main.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-verifier.main.ts ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-verifier.main.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-migration.main.ts ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-migration.main.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-administration.main.ts ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-administration.main.ts
COPY infra/04.deploy/03.product/entrypoints/shared/persistence/configuration.ts ./infra/04.deploy/03.product/entrypoints/shared/persistence/configuration.ts
COPY infra/04.deploy/03.product/entrypoints/shared/persistence/configuration-implementation.ts ./infra/04.deploy/03.product/entrypoints/shared/persistence/configuration-implementation.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-diagnostics.ts ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-diagnostics.ts
COPY infra/04.deploy/03.product/entrypoints/shared/persistence/operation-diagnostics.ts ./infra/04.deploy/03.product/entrypoints/shared/persistence/operation-diagnostics.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-runtime-credential.ts ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-runtime-credential.ts
COPY infra/04.deploy/03.product/entrypoints/shared/persistence/role-credential.ts ./infra/04.deploy/03.product/entrypoints/shared/persistence/role-credential.ts
COPY infra/04.deploy/03.product/entrypoints/shared/persistence/scheduling-administration.ts ./infra/04.deploy/03.product/entrypoints/shared/persistence/scheduling-administration.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-iam-authentication.ts ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-iam-authentication.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-restore-verifier.main.ts ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence-restore-verifier.main.ts
COPY infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence.tsconfig.json ./infra/04.deploy/03.product/entrypoints/kanbien-core-server-persistence.tsconfig.json
COPY scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/prepare-runtime.mjs ./scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/prepare-runtime.mjs
COPY scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/verify-runtime.mjs ./scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/verify-runtime.mjs
COPY scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/runtime-contract.mjs ./scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/runtime-contract.mjs
COPY scripts/04.deploy/lifecycle/40-package/prepare-runtime-payload/assemble.mjs ./scripts/04.deploy/lifecycle/40-package/prepare-runtime-payload/assemble.mjs
COPY scripts/repo/workspace-build/runtime-packages.mjs ./scripts/repo/workspace-build/runtime-packages.mjs
COPY scripts/repo/workspace-build/declarations.mjs ./scripts/repo/workspace-build/declarations.mjs
COPY scripts/04.deploy/lifecycle/40-package/prepare-runtime-dependencies/prepare.mjs ./scripts/04.deploy/lifecycle/40-package/prepare-runtime-dependencies/prepare.mjs
COPY scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/prepare-dependencies.mjs ./scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/prepare-dependencies.mjs
COPY scripts/repo/workspace-build/compile.mjs ./scripts/repo/workspace-build/compile.mjs
COPY scripts/04.deploy/lifecycle/20-build/runnable-program-contract/build-inputs.mjs ./scripts/04.deploy/lifecycle/20-build/runnable-program-contract/build-inputs.mjs
COPY scripts/04.deploy/lifecycle/20-build/runnable-program-contract/compile.mjs ./scripts/04.deploy/lifecycle/20-build/runnable-program-contract/compile.mjs
COPY infra/04.deploy/03.product/entrypoints/runnable-program-index.yml ./infra/04.deploy/03.product/entrypoints/runnable-program-index.yml
RUN npm ci --ignore-scripts \
 && node scripts/04.deploy/lifecycle/20-build/runnable-program-contract/compile.mjs --program kanbien-core-server-persistence --outDir /payload/artifacts --incremental false \
 && node scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/prepare-runtime.mjs --compiled-root /payload/artifacts \
 && node scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/prepare-dependencies.mjs /app /payload/node_modules \
 && NODE_PATH=/payload/node_modules node scripts/04.deploy/lifecycle/40-package/build-core-server-persistence-image/verify-runtime.mjs --compiled-root /payload/artifacts \
 && touch /payload/disabled
FROM ${RUNTIME_NODE_IMAGE}
ARG SOURCE_COMMIT_SHA=unknown
LABEL org.opencontainers.image.title="kanbien-core-server-persistence"
WORKDIR /app
# CVE-2026-146838: Debian 13 has no fix yet for a bug in converting text to CP1255 and
# CP1258. Empty files here disable both formats. Remove once the base has fixed libc6.
COPY --from=build /payload/disabled /usr/lib/x86_64-linux-gnu/gconv/CP1255.so
COPY --from=build /payload/disabled /usr/lib/x86_64-linux-gnu/gconv/CP1258.so
COPY --chown=nonroot:nonroot --from=build /payload/artifacts/ ./artifacts/
COPY --chown=nonroot:nonroot --from=build /payload/node_modules/ ./artifacts/node_modules/
COPY --chown=nonroot:nonroot platform/adapters/aws/persistence/postgresql/assets/rds-eu-west-1-bundle.crt ./assets/rds-eu-west-1-bundle.crt
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000 PLATFORM_SOURCE_COMMIT_SHA=${SOURCE_COMMIT_SHA} PERSISTENCE_POSTGRES_CA_PATH=/app/assets/rds-eu-west-1-bundle.crt
EXPOSE 3000
USER nonroot
CMD ["artifacts/kanbien-core-server-persistence.main.js"]
