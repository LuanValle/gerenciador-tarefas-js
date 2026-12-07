# Gerenciador de Tarefas em JavaScript
Este projeto é um gerenciador de tarefas desenvolvido em JavaScript puro, 
com foco em manipulação de estado, DOM e boas práticas de frontend.

O objetivo principal foi consolidar conceitos fundamentais de JavaScript 
sem o uso de frameworks, simulando o funcionamento de aplicações modernas.

## Funcionalidades

- Adicionar tarefas com validações
- Marcar e desmarcar tarefas como concluídas
- Editar tarefas com duplo clique
- Remover a primeira e a última tarefa
- Remover todas as tarefas concluídas
- Contadores automáticos:
  - Total de tarefas
  - Tarefas pendentes
  - Tarefas concluídas
- Persistência de dados com localStorage
- Suporte a teclado (Enter para adicionar tarefas)

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- localStorage

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- localStorage

## Conceitos aplicados

- Gerenciamento de estado com array de objetos
- Separação entre lógica de estado e renderização
- Manipulação do DOM baseada em estado
- Programação funcional com map, filter e some
- Persistência de dados no navegador
- Tratamento de eventos e validações de entrada

## Como executar o projeto

1. Clone o repositório
2. Abra o arquivo `index.html` em qualquer navegador moderno

## Como verificar esta versão

No checkout desta versão, a suíte está em `tests/task-edit.test.cjs`.

### Testes automatizados

Pré-requisito: Node.js instalado. Os comandos abaixo foram verificados com
Node.js 24.22.3. Execute na raiz do repositório:

```sh
node --version
node --test tests/task-edit.test.cjs
node --check script.js
```

Não é necessário rodar `npm install`: a suíte usa apenas módulos nativos do Node.
O comando `node --test` executa o script real com DOM e armazenamento simulados.
A suíte cobre criação/edição, normalização, duplicatas, limites de tamanho,
cancelamento e coerência de conclusão entre classes, contadores e dados salvos.
`node --check` confere sintaxe, não o comportamento da interface.

**Limite:** testes passando não comprovam o gesto nativo de duplo clique,
a aparência no navegador ou persistência real após recarregar. Não há etapa
de build ou lint configurada nesta branch. As suítes de outros PRs não estão
integradas a esta versão.

### Resultado observado em Chromium (07/12/2026)

O roteiro abaixo passou em 6 de 6 etapas no Chromium 158.0.8127.0,
com Playwright enviando cliques nativos e respondendo aos diálogos do
navegador. O teste abriu `index.html` por `file://` em dois contextos
isolados, com larguras de 1280 e 375 px, sem dados reais. A recarga
preservou os títulos, a ordem, a conclusão e os contadores. Não houve
erros JavaScript na página.

Referência: commit [4dffc2e](https://github.com/LuanValle/gerenciador-tarefas-js/commit/4dffc2e86ac5ea8b243edabcaaac614324b8a5a1),
cuja árvore de arquivos é idêntica à do merge [454d80c](https://github.com/LuanValle/gerenciador-tarefas-js/commit/454d80c9af36a5ea8cc0429b7fce92220e06c2e2).
O teste foi automatizado; não abrange toque, aparelho físico, outros
navegadores nem inspeção visual manual.

### Roteiro para reproduzir no navegador

Use um perfil de teste separado e somente tarefas fictícias, sem limpar o
armazenamento do perfil em que você mantém tarefas reais. Abra `index.html`
e comece com uma lista vazia no perfil de teste. Mantenha o mesmo navegador
e endereço durante a verificação: o comportamento de `localStorage` em
arquivos locais pode variar entre navegadores.

- [ ] Adicione `estudar` pelo botão e `treinar` com Enter. Espere total 2,
  pendentes 2 e concluídas 0.
- [ ] Clique uma vez em `estudar`. Confira a indicação de conclusão,
  pendentes 1 e concluídas 1. Clique novamente e confira a reversão.
- [ ] Dê um duplo clique nativo em `treinar` e informe ` Ler Livro `.
  Confira o título `ler livro`, a ordem dos itens e conclusão inalterada.
- [ ] Repita o duplo clique e cancele. Depois tente `ab` e ` ESTUDAR `.
  Cancelar deve preservar o título; os dois valores inválidos devem ser
  rejeitados, sem alterar a outra tarefa ou os contadores.
- [ ] Marque `ler livro` como concluída e recarregue. Confira os dois
  títulos, a ordem e concluídas 1. Se falhar, registre navegador, endereço
  e resultado observado; não conclua que persistência foi validada.
- [ ] Remova a primeira tarefa e confira o item restante; remova a última
  e confira total 0. Adicione uma tarefa fictícia novamente.

Registre resultado, navegador/versão e data para cada etapa. Este checklist
é um procedimento de validação, não evidência de que já foi executado.

## Observação

Este projeto foi desenvolvido com foco em aprendizado e consolidação de 
fundamentos de JavaScript, servindo como base para projetos mais complexos 
e aplicações full stack no futuro.

## Preview

![Tela do aplicativo](assets/imagem1.png)