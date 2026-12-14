[![Break Your Own App](assets/cover.jpg)](https://zeusgromx.github.io/break-your-own-app/?lang=pt)

# Início rápido

O formulário confirma que salvou, mas o servidor retornou um erro. Encontre confirmações falsas, solicitações duplicadas e conteúdo que ultrapassa a tela do celular.

**[Abrir o laboratório ↗](https://zeusgromx.github.io/break-your-own-app/?lang=pt)** · [English](../README.md)

Use Node.js 22.15 ou superior e Chrome, Chromium ou Edge. Não é preciso instalar pacotes adicionais.

```sh
git clone https://github.com/zeusgromx/break-your-own-app.git
cd break-your-own-app
node src/cli.js --demo --lang pt
```

O primeiro exemplo apresenta três falhas intencionais e termina com código 1. A versão corrigida deve passar nos oito testes.

```sh
node src/cli.js --demo --fixed --lang pt
```

## Teste seu aplicativo

O primeiro comando executa cinco verificações. Ajuste os seletores CSS e a rota em [example.json](../example.json) para simular erro do servidor, perda de conexão e clique duplo.

```sh
node src/cli.js http://localhost:3000 --lang pt
node src/cli.js http://localhost:3000 --flow example.json --lang pt
```

Use um ambiente local e dados fictícios. Os relatórios HTML e JSON e as capturas ficam em `byoa-reports`. Mantenha essas imagens privadas.

[CLI](../README.md#how-it-works) · [MIT](../LICENSE)
