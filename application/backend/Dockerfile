from node:22-alpine 

ENV NODE_ENV=production
ENV PORT=5500

workdir /app

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

copy package*.json ./

run npm ci --omit=dev

copy --chown=appuser:appgroup . .

USER appuser

expose 5500

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:5500/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["npm", "start"]