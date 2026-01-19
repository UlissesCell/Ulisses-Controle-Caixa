@echo off
chcp 65001 >nul
color 0A
title Deploy Online - Controle de Caixa

cls
echo ╔════════════════════════════════════════════════════════════════╗
echo ║          🌐 DEPLOY ONLINE - CONTROLE DE CAIXA 🌐              ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo Siga os passos abaixo para colocar sua aplicação online:
echo.
echo 📋 PASSO 1: Preparar o Código
echo   ✓ Criado: .env.example
echo   ✓ Atualizado: config/database.js (usa variáveis de ambiente)
echo   ✓ Atualizado: server.js (CORS configurado)
echo.
echo 📋 PASSO 2: Subir para GitHub
echo   1. Crie uma conta em https://github.com
echo   2. Crie um novo repositório chamado "controle-caixa"
echo   3. Execute no terminal:
echo      git init
echo      git add .
echo      git commit -m "Deploy para Railway"
echo      git remote add origin https://github.com/SEU-USUARIO/controle-caixa.git
echo      git branch -M main
echo      git push -u origin main
echo.
echo 📋 PASSO 3: Deploy no Railway
echo   1. Acesse https://railway.app
echo   2. Clique em "Start a New Project"
echo   3. Selecione "Deploy from GitHub repo"
echo   4. Selecione seu repositório "controle-caixa"
echo   5. Railway detectará como Node.js e fará deploy automático
echo.
echo 📋 PASSO 4: Configurar Banco de Dados
echo   1. No dashboard do Railway, clique em "+ Create"
echo   2. Adicione "MySQL"
echo   3. Copie as credenciais geradas
echo   4. Adicione como variáveis de ambiente:
echo      - DB_HOST
echo      - DB_USER
echo      - DB_PASSWORD
echo      - DB_NAME
echo.
echo 📋 PASSO 5: Seu Link Online
echo   Após deploy: https://seu-projeto-production.up.railway.app
echo   Compartilhe com qualquer pessoa!
echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║              ⏱️  Tempo Total: ~15 minutos                       ║
echo ║         💰 Custo: Grátis (Railway = $5/mês em crédito)        ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo 📚 Para mais detalhes, abra: GUIA_DEPLOY_ONLINE.md
echo.
pause
