# agentic-artifact:
#   schema: agentic-artifact/v3
#   id: infra.image.environment-session-controller.dockerfile
#   version: 2
#   status: draft
#   created_on: "2026-11-28"
#   updated_on: "2026-11-28"
#   layer: 04.deploy
#   domain: deployment.environment-lifecycle
#   disciplines: [architecture, security, sre]
#   kind: dockerfile
#   purpose: Package fixed controller code with pinned Python and AWS CLI rather than executable session ZIPs.
#   portability: {class: reusable, targets: [entity-builder]}
#   used_by:
#   - id: github.workflow.publish-kanbien-core-platform-environment-session-controller
#     path: .github/workflows/publish-kanbien-core-platform-environment-session-controller.yml
FROM python:3.13-alpine3.24@sha256:d76f585fb0d5107dd47143da5e61554fd9cae656a30f3470f815cb8475769b6a AS awscli
RUN apk add --no-cache curl make cmake gcc g++ libc-dev libffi-dev openssl-dev
ADD --checksum=sha256:7bab93b285f73a1397fcbd9f2c1f19e93251891cad6f4b53e1e060039679b59f https://awscli.amazonaws.com/awscli-2.36.50.tar.gz /tmp/awscli.tar.gz
RUN tar -xzf /tmp/awscli.tar.gz -C /tmp && cd /tmp/awscli-2.36.50 && ./configure --prefix=/opt/aws-cli --with-install-type=system-sandbox --with-download-deps && make && make install
ADD --checksum=sha256:926ef8d3eab93fbf6e06011901273eec076b25594a4e1cdadd50c987f4f6d64e https://sqlite.org/2026/sqlite-autoconf-3540100.tar.gz /tmp/sqlite.tar.gz
RUN tar -xzf /tmp/sqlite.tar.gz -C /tmp && cd /tmp/sqlite-autoconf-3540100 && ./configure --prefix=/opt/sqlite --enable-shared --disable-static --disable-readline && make -j2 && make install
FROM python:3.13-alpine3.24@sha256:d76f585fb0d5107dd47143da5e61554fd9cae656a30f3470f815cb8475769b6a
RUN apk upgrade --no-cache \
    && apk add --no-network --virtual .controller-python-rundeps $(apk info --no-network --depends .python-rundeps | awk '/^so:/ && !/sqlite/') \
    && apk del --no-network .python-rundeps
COPY --from=awscli /opt/sqlite/lib/libsqlite3.so* /usr/local/lib/
COPY --from=awscli /opt/aws-cli /opt/aws-cli
RUN ln -s /opt/aws-cli/bin/aws /usr/local/bin/aws
RUN python3 -I -c 'import sqlite3; assert sqlite3.sqlite_version == "3.54.1"'
WORKDIR /opt/controller
COPY infra/04.deploy/03.product/image/environment-session-controller/requirements.txt /tmp/controller-requirements.txt
RUN python3 -m pip install --no-cache-dir --require-hashes -r /tmp/controller-requirements.txt
COPY scripts/ scripts/
COPY infra/04.deploy/ infra/04.deploy/
COPY .github/workflows/ .github/workflows/
COPY platform/ platform/
COPY packages/core/contracts/ packages/core/contracts/
COPY apps/platform-smoke/contracts/ apps/platform-smoke/contracts/
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONNOUSERSITE=1 AWS_PAGER="" AWS_MAX_ATTEMPTS=1 AWS_EC2_METADATA_DISABLED=true
ENV PATH=/usr/local/bin:/usr/local/sbin:/usr/sbin:/usr/bin:/sbin:/bin
USER 65532:65532
ENTRYPOINT ["/usr/local/bin/python3", "-I", "-B", "/opt/controller/scripts/04.deploy/lifecycle/60-run/capabilities/environment-sessions/script.py"]
