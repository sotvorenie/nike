FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/.output ./.output

COPY --from=builder /app/prisma ./prisma

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm install prisma --no-save

COPY entrypoint.sh ./
RUN chmod +x entrypoint.sh

EXPOSE 3000
ENTRYPOINT ["./entrypoint.sh"]