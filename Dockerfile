# ------------------------------------------------------------------
# ETAPA 1: Construção (Build Stage)
# ------------------------------------------------------------------
# Usa a imagem oficial do Node para construir o projeto.
FROM node:20-alpine AS builder

# Define o diretório de trabalho dentro do contêiner.
WORKDIR /app

# Copia package.json, pnpm-lock.yaml (ou package-lock.json) e instala as dependências.
# O pnpm-lock.yaml indica que você pode estar usando pnpm. Se for o caso, instale pnpm aqui.
RUN npm install -g pnpm 
# ...
COPY package.json pnpm-lock.yaml ./
RUN pnpm install 
# ...

# Copia o restante dos arquivos do projeto.
COPY . .

# Roda o comando de build do Next.js.
# Isso gera o código otimizado na pasta .next.
RUN pnpm run build

# ------------------------------------------------------------------
# ETAPA 2: Produção (Production Stage)
# ------------------------------------------------------------------
# Usa uma imagem Node minimalista (node:20-alpine) para manter o contêiner leve.
FROM node:20-alpine AS runner

WORKDIR /app

# Define o usuário 'nextjs' para evitar rodar como root (melhor segurança).
RUN addgroup -g 1001 nodejs
RUN adduser -S -u 1001 -G nodejs nextjs
USER nextjs

# Copia APENAS o essencial da etapa de build para a etapa de produção.
# Isso torna o contêiner de produção pequeno e seguro.
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# As variáveis de ambiente do Next.js devem ser passadas durante o runtime,
# mas para a porta padrão, vamos expor a 3000.
EXPOSE 3000

# O comando para iniciar o servidor de produção do Next.js.
CMD ["npm", "start"]