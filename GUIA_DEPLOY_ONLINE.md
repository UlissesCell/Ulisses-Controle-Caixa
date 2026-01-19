# 🌐 Guia Completo: Deploy Online - Controle de Caixa

## ✅ Pré-requisitos
- Conta GitHub (gratuita)
- Conta Railway (gratuita)
- Seu código no GitHub

---

## **PASSO 1: Preparar o Código**

### 1.1 Criar .env.example (✅ Já feito)
```bash
DB_HOST=seu_host
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=caixa_db
PORT=3000
NODE_ENV=production
```

### 1.2 Atualizar config/database.js para usar variáveis de ambiente:

```javascript
const mysql = require("mysql2");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "caixa_db",
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool.promise();
```

### 1.3 Atualizar server.js para permitir qualquer origem:

```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? '*' 
    : '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true
}));
```

---

## **PASSO 2: Subir para GitHub**

```bash
git init
git add .
git commit -m "Deploy para Railway"
git remote add origin https://github.com/seu-usuario/controle-caixa.git
git branch -M main
git push -u origin main
```

---

## **PASSO 3: Deploy no Railway**

### Opção A: Dashboard (Mais Fácil)
1. Acesse https://railway.app
2. Clique em **"Start a New Project"**
3. Selecione **"Deploy from GitHub repo"**
4. Conecte sua conta GitHub
5. Selecione seu repositório **controle-caixa**
6. Railway detectará automaticamente como Node.js
7. Clique em **"Deploy"**

### Opção B: Railway CLI (Mais rápido)
```bash
# 1. Instalar CLI
npm install -g @railway/cli

# 2. Fazer login
railway login

# 3. Criar projeto
railway init

# 4. Adicionar MySQL
railway add

# 5. Deploy
railway up
```

---

## **PASSO 4: Configurar Banco de Dados**

### No Dashboard do Railway:
1. Vá para seu projeto
2. Clique em **"+ Create"** → MySQL
3. Aguarde a criação (2-3 minutos)
4. Copie as credenciais:
   - `MYSQLUSER`
   - `MYSQLPASSWORD`
   - `MYSQLHOST`
   - `MYSQLDATABASE`

### Adicionar variáveis de ambiente:
1. No project settings, adicione:
```
DB_HOST=[MYSQLHOST]
DB_USER=[MYSQLUSER]
DB_PASSWORD=[MYSQLPASSWORD]
DB_NAME=[MYSQLDATABASE]
DB_PORT=3306
NODE_ENV=production
PORT=3000
```

---

## **PASSO 5: Criar Tabelas Remotas**

Execute o script para criar as tabelas no banco remoto:

```bash
# Localmente, usando credenciais remotas:
mysql -h [MYSQLHOST] -u [MYSQLUSER] -p[MYSQLPASSWORD] [MYSQLDATABASE] < scripts/init-database.js
```

Ou manualmente via phpMyAdmin/Adminer.

---

## **PASSO 6: Acessar Sua App Online**

Após deploy bem-sucedido, você terá um URL como:
```
https://seu-projeto-production.up.railway.app
```

Compartilhe este link! Funciona de qualquer navegador, qualquer computador.

---

## **Troubleshooting**

### ❌ "Cannot find module"
```bash
npm install
git push
```

### ❌ "Database connection refused"
- Verifique as credenciais de ambiente
- MySQL está ativo no Railway?
- Tabelas foram criadas?

### ❌ "CORS error"
- Verifique o `app.use(cors())` no server.js
- Adicione `origin: '*'`

---

## **Alternativas Mais Rápidas**

### 🔹 Usar Ngrok (Para teste rápido, não produção)
```bash
# 1. Baixar ngrok em https://ngrok.com
# 2. Criar conta e copiar token
# 3. Rodar localmente:
npm start

# 4. Em outro terminal:
ngrok http 3000

# URL pública temporária: https://xxxxx.ngrok.io
```

### 🔹 Usar Replit (Código + Deploy + MySQL)
https://replit.com
- Upload seu projeto
- Clique "Run" (Replit instala dependências automaticamente)
- Compartilhe o link público

---

## **Custos Estimados**

| Serviço | Plano Gratuito | Pago |
|---------|---|---|
| Railway | $5/mês créditos | Conforme uso |
| Render | Limitado | $7-12/mês |
| Heroku | ❌ Descontinuado | $7-50/mês |
| VPS (DigitalOcean) | ❌ Não | $4-6/mês |

---

## **Recomendação Final**
Para sua aplicação, use **Railway** porque:
- ✅ MySQL incluso e configurado automaticamente
- ✅ Deploy é ultra-simples (GitHub + Railway = automático)
- ✅ Performance excelente
- ✅ SSL/HTTPS grátis
- ✅ Suporta Node.js 100%
- ✅ Plano grátis generoso ($5/mês)

Após deploy, seu link será: `https://seu-projeto-production.up.railway.app`
