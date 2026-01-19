@echo off
chcp 65001 >nul
echo ========================================
echo   Iniciando Sistema de Controle de Caixa
echo ========================================
echo.

REM Verificar se o Node.js está instalado
node -v >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js não encontrado! Por favor, instale Node.js primeiro.
    pause
    exit /b 1
)

REM Verificar se está na pasta correta
if not exist "server.js" (
    echo ❌ Erro: arquivo server.js não encontrado!
    echo   Certifique-se de executar este arquivo na pasta raiz do projeto.
    pause
    exit /b 1
)

REM Instalar dependências se necessário
if not exist "node_modules" (
    echo 📦 Instalando dependências...
    call npm install
    echo.
)

echo ✅ Iniciando servidor na porta 3000...
echo.

REM Iniciar o servidor em background e aguardar
timeout /t 3 /nobreak

REM Aguardar o servidor estar pronto e abrir o navegador
start http://localhost:3000/caixa.html

REM Iniciar o servidor
call node server.js
