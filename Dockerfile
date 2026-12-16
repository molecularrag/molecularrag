FROM python:3.13-alpine
ARG VERSION=0.1.1
LABEL org.opencontainers.image.source="https://github.com/molecularrag/molecularrag" \
      org.opencontainers.image.description="molrag, the command line of MolecularRAG: read, search and cite your PDF and EPUB books" \
      org.opencontainers.image.url="https://molecularrag.com" \
      org.opencontainers.image.licenses="MIT"
RUN pip install --no-cache-dir "molecularrag-cli==${VERSION}" && adduser -D molrag
USER molrag
WORKDIR /work
ENTRYPOINT ["molrag"]
CMD ["--help"]
