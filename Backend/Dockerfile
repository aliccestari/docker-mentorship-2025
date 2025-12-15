## ------------------------------- Builder Stage ------------------------------ ##
FROM python:3.13-alpine AS builder

ADD https://astral.sh/uv/install.sh /install.sh
RUN chmod -R 655 /install.sh && /install.sh && rm /install.sh

ENV PATH="/root/.local/bin:$PATH"

WORKDIR /app

COPY pyproject.toml ./
RUN uv pip install --system --no-cache .

## ------------------------------- Production Stage ------------------------------ ##
FROM python:3.13-alpine AS production

# RUN addgroup -g 1000 appuser && \
#     adduser -D -u 1000 -G appuser appuser

WORKDIR /app

COPY --from=builder /usr/local/lib/python3.13/site-packages/ \
                    /usr/local/lib/python3.13/site-packages/
COPY --from=builder /usr/local/bin/ /usr/local/bin/

COPY . ./

RUN chown -R appuser:appuser /app
USER appuser

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]