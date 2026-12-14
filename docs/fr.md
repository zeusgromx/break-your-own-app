[![Break Your Own App](assets/cover.jpg)](https://zeusgromx.github.io/break-your-own-app/?lang=fr)

# Démarrage rapide

Le formulaire confirme la sauvegarde alors que le serveur renvoie une erreur. Repérez les fausses confirmations, les requêtes en double et les débordements sur mobile.

**[Ouvrir le laboratoire ↗](https://zeusgromx.github.io/break-your-own-app/?lang=fr)** · [English](../README.md)

Utilisez Node.js 22.15 ou une version ultérieure avec Chrome, Chromium ou Edge. Aucun paquet supplémentaire à installer.

```sh
git clone https://github.com/zeusgromx/break-your-own-app.git
cd break-your-own-app
node src/cli.js --demo --lang fr
```

Le premier exemple signale volontairement trois erreurs et se termine avec le code 1. La version corrigée doit réussir les huit tests.

```sh
node src/cli.js --demo --fixed --lang fr
```

## Tester votre application

La première commande lance cinq contrôles. Adaptez les sélecteurs CSS et le chemin de la requête dans [example.json](../example.json) pour simuler une erreur serveur, une déconnexion et un double clic.

```sh
node src/cli.js http://localhost:3000 --lang fr
node src/cli.js http://localhost:3000 --flow example.json --lang fr
```

Utilisez un environnement local avec des données fictives. Les rapports HTML et JSON et les captures se trouvent dans `byoa-reports`. Gardez ces images confidentielles.

[CLI](../README.md#how-it-works) · [MIT](../LICENSE)
