﻿﻿# ⚡ INSTRUÇÕES FINAIS - O QUE FAZER AGORA

## 🔴 IMPORTANTE: O Servidor Não Está Rodando!

Para funcionar, você **PRECISA** que o servidor Node.js esteja rodando. Sem isso, o relatório diário não funcionará.

---

## 📝 PASSO A PASSO

### **PASSO 1: Abra o Terminal PowerShell**
1. No VS Code, pressione: `Ctrl + '` (apóstrofo)
2. Ou vá em: Terminal → New Terminal

### **PASSO 2: Inicializar o Banco (fazer UMA VEZ)**
Digite no terminal:
```powershell
npm run init-db
```

Espere aparecer:
```
✅ Banco de dados 'caixa_db' criado/verificado
✅ Tabela "lancamentos" criada/verificada
```

### **PASSO 3: Iniciar o Servidor (deixe rodando)**
No MESMO terminal, digite:
```powershell
npm start
```

Espere aparecer:
```
🚀 Servidor rodando na porta 3000
📡 API disponível em http://localhost:3000/api
```

**⚠️ IMPORTANTE: Não feche este terminal! Deixe rodando enquanto usa o sistema.**

### **PASSO 4: Em OUTRO Terminal, Adicionar Dados de Teste**
1. Abra um NOVO terminal (Ctrl + Shift + ')
2. Digite:
```powershell
npm run test-data
```

Espere aparecer:
```
✅ 3 registros de teste inseridos com sucesso!
```

### **PASSO 5: Abrir no Navegador**
1. Abra qualquer navegador (Chrome, Edge, Firefox, etc)
2. Copie e cole esse link:
```
file:///c:/Users/profe/OneDrive/Documentos/Visual%20Studio%20Code/Controle%20de%20Caixa/Assistência/Relatorios/relatorio-diario.html
```

3. Você deve ver:
   - ✓ Data de hoje no campo de data
   - ✓ Uma tabela com 2+ registros
   - ✓ Totais calculados abaixo

---

## ✅ SE FUNCIONOU

Parabéns! O sistema está pronto. Agora você pode:

1. **Adicionar novos lançamentos** em `caixa.html`
2. **Ver relatórios diários** filtrando por data
3. **Ver resumos gerais** com totais

---

## ❌ SE NÃO FUNCIONOU

### Erro 1: "Erro ao carregar dados"
**Causa**: Servidor não está respondendo

**Solução**:
- Verifique se o terminal de `npm start` ainda está aberto
- Se não estiver, abra um novo e digite `npm start` novamente
- Se disser "porta 3000 já está em uso", execute: `netstat -ano | findstr :3000`

### Erro 2: "Nenhum lançamento para a data selecionada"
**Causa**: Não há dados no banco

**Solução**:
- Execute: `npm run test-data` (em um terminal diferente)
- Aguarde a mensagem de sucesso
- Recarregue a página do relatório (F5)

### Erro 3: Página branca ou em branco
**Causa**: URL ou caminho incorreto

**Solução**:
1. Verifique se a URL está correta:
   `file:///c:/Users/profe/OneDrive/Documentos/Visual%20Studio%20Code/Controle%20de%20Caixa/Assistência/Relatorios/relatorio-diario.html`
2. Se não funcionar, tente:
   - Abra `caixa.html` primeiro
   - Clique no menu "Relatório Diário"

### Erro 4: Mensagem vermelha no console
**Solução**:
1. Abra DevTools com F12
2. Vá na aba "Console"
3. Veja a mensagem de erro
4. Verifique em [DIAGNOSTICO.md](DIAGNOSTICO.md)

---

## 🧪 TESTE RÁPIDO (Se não tiver certeza se funciona)

1. Abra: `Assistência/Relatorios/teste-debug.html`
2. Clique em "Testar API"
3. Deve mostrar: ✓ API respondendo
4. Clique em "Listar Lançamentos"
5. Deve mostrar: ✓ Total de lançamentos: 3

Se isso funcionar, o relatório também funcionará!

---

## 📱 ESTRUTURA DO SISTEMA

```
Você adiciona dados em → caixa.html
                ↓
        (Dados salvos no MySQL)
                ↓
Você consulta em → relatorio-diario.html
                ↓
        (Busca dados da API)
                ↓
            Mostra tabela
```

---

## 🔑 RESUMO DAS CORREÇÕES

O que foi corrigido:

1. ✅ **Cálculos** - Agora usa "Mão de Obra" para saídas (não "Preço")
2. ✅ **Relatório Diário** - Agora carrega registros corretamente
3. ✅ **Resumo Geral** - Agora busca dados da API (não localStorage)
4. ✅ **Servidor** - API pronta para responder
5. ✅ **Banco de Dados** - Schema criado corretamente

---

## 💡 DICAS IMPORTANTES

- **Terminal 1**: Deixe rodando `npm start` enquanto usa o sistema
- **Terminal 2**: Use para comandos como `npm run test-data`
- **Navegador**: Abra quantas abas quiser - todas acessarão o mesmo servidor
- **Dados**: Cada vez que executa `npm run test-data`, adiciona mais 3 registros

---

## 🎯 CHECKLIST FINAL

Antes de considerar pronto, verifique:

- [ ] Terminal com `npm start` está rodando
- [ ] Página do relatório carrega sem erros
- [ ] Tabela mostra pelo menos 2 registros
- [ ] Totais aparecem abaixo da tabela
- [ ] Ao selecionar outra data, mostra diferentes registros

Pronto! Sistema funcionando! 🎉

---

**Qualquer dúvida, consulte:**
- [GUIA_USO.md](GUIA_USO.md) - Documentação completa
- [DIAGNOSTICO.md](DIAGNOSTICO.md) - Troubleshooting
- [teste-debug.html](Assistência/Relatorios/teste-debug.html) - Ferramenta de teste
