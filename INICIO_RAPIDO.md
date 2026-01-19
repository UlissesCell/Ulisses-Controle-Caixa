# 🚀 INÍCIO RÁPIDO - Relatório Diário

## O que fazer para o Relatório Diário funcionar

### Passo 1: Abrir 2 Terminais

**Terminal 1 - Inicializar Banco:**
```bash
cd "c:\Users\profe\OneDrive\Documentos\Visual Studio Code\Controle de Caixa"
npm run init-db
```
Espere a mensagem: `✅ Banco de dados 'caixa_db' criado/verificado`

**Terminal 2 - Iniciar Servidor:**
```bash
cd "c:\Users\profe\OneDrive\Documentos\Visual Studio Code\Controle de Caixa"
npm start
```
Espere a mensagem: `🚀 Servidor rodando na porta 3000`

### Passo 2: Adicionar Dados de Teste

**Terminal 1 (enquanto servidor está rodando em Terminal 2):**
```bash
npm run test-data
```
Deve mostrar: `✅ 3 registros de teste inseridos com sucesso!`

### Passo 3: Testar no Navegador

Abra no navegador:
```
file:///c:/Users/profe/OneDrive/Documentos/Visual%20Studio%20Code/Controle%20de%20Caixa/Assistência/Relatorios/relatorio-diario.html
```

**Ou:**
1. Clique em `caixa.html`
2. Clique no menu "Relatório Diário"

### Passo 4: Verificar se Funcionou

Na tela do Relatório Diário, você deve ver:
- ✓ Uma data de hoje no campo de data
- ✓ Alguns registros na tabela (mínimo 2)
- ✓ Totais calculados no resumo

---

## ❌ Se Não Funcionar

### Teste 1: Verificar Servidor
Abra no navegador:
```
http://localhost:3000/api/health
```

Deve retornar:
```json
{"status": "ok", "database": "conectado"}
```

**Se não funcionar**: 
- Verifique se Terminal 2 está rodando `npm start`
- Verifique se porta 3000 está livre

### Teste 2: Verificar Dados
Abra no navegador:
```
file:///c:/Users/profe/OneDrive/Documentos/Visual%20Studio%20Code/Controle%20de%20Caixa/Assistência/Relatorios/teste-debug.html
```

Clique nos botões:
1. "Testar API" - deve retornar ✓
2. "Listar Lançamentos" - deve mostrar registros
3. "Testar Resumo" - deve calcular totais

**Se não funcionar**:
- Execute `npm run test-data` novamente
- Verifique credenciais do MySQL em `.env`

### Teste 3: DevTools
1. Abra `relatorio-diario.html`
2. Pressione F12
3. Vá na aba "Console"
4. Procure por erros em vermelho

**Erros comuns**:
- `Cannot read property 'innerHTML' of null` = Elemento HTML não encontrado
- `Erro ao carregar lançamentos` = Servidor não está respondendo
- `SyntaxError` = Erro no JavaScript

---

## 📞 Suporte Rápido

| Problema | Solução |
|----------|---------|
| Servidor não inicia | `npm install` depois `npm start` |
| Banco não conecta | Verifique MySQL rodando e `.env` |
| Sem dados na tabela | Execute `npm run test-data` |
| Mensagem de erro | Abra DevTools (F12) e veja Console |
| Página branca | Verifique se URL está correta |

---

## 💡 Dicas

- **Adicionar dados manualmente**: Abra `caixa.html`, preencha e salve
- **Ver dados em tempo real**: Abra `teste-debug.html` e clique "Listar Lançamentos"
- **Limpar dados antigos**: Delete do `phpMyAdmin` ou execute `DELETE FROM lancamentos` no MySQL
- **Resetar tudo**: Execute `npm run init-db` para recriar banco limpo

---

Pronto! Agora seu sistema deve estar funcionando! 🎉
