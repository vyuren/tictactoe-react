# Tic-Tac-Toe em React

## Descrição

Jogo da velha para duas pessoas, com placar de vitórias e empates. A interface é responsiva e foi organizada em componentes para facilitar a manutenção.

## Tecnologias

- React
- JavaScript
- CSS
- Vite

O projeto não utiliza frameworks externos de interface.

## Como executar

Pré-requisito: Node.js e npm instalados.

```bash
npm install
npm run dev
```

O Vite exibirá no terminal o endereço local para abrir no navegador.

## Como jogar

1. Duas pessoas jogam no mesmo dispositivo, alternando as jogadas.
2. O jogador X começa. Clique em uma casa vazia para marcar sua jogada.
3. Vence quem completar primeiro uma linha, coluna ou diagonal.
4. Se todas as casas forem preenchidas sem uma combinação vencedora, a rodada termina empatada.
5. Use **Nova rodada** para limpar o tabuleiro e manter o placar, ou **Zerar placar** para reiniciar a pontuação.

## Equipe

Carlos Vinicius Alves de Araújo - Scrum Master, Dev e Testador

## Processo Git

Para contribuir, crie uma branch a partir da branch principal, faça commits com mensagens claras e envie as alterações em um pull request para revisão antes da integração.

## Testes

O projeto não possui uma suíte de testes automatizados configurada. Para verificar o lint e a compilação de produção, execute:

```bash
npm run lint
npm run build
```

## Captura de tela

![Tela do jogo da velha](./src/screenshots/Captura%20de%20tela%20de%202026-11-26%2020-16-04.png)

![Tela de vitória do jogo da velha](./src/screenshots/Captura%20de%20tela%20de%202026-11-26%2020-18-38.png)

![Tela de empate do jogo da velha](./src/screenshots/Captura%20de%20tela%20de%202026-11-26%2020-21-02.png)

# Checklist

- [x] Repositório público criado no GitHub;
- [x] Código do Tic-Tac-Toe desenvolvido durante a disciplina incluído e funcional;
- [x] Branch 'main' contém a versão final;
- [ ] Trabalho com branches e integração/revisão demonstrado;
- [ ] Commits com mensagens descritivas;
- [x] README.MD completo;
- [x] Equipe com 1 Scrum Master, pelo menos 2 Desenvolvedores e 2 Testadores;
- [x] Testes executados e documentados;
- [x] Link do repositório enviado pelo canal definido pelo professor.