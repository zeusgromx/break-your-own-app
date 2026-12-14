[![Break Your Own App](assets/cover.jpg)](https://zeusgromx.github.io/break-your-own-app/?lang=ja)

# クイックスタート

サーバーがエラーを返したのに「保存しました」と表示される。誤った成功表示、重複リクエスト、モバイル画面のはみ出しを公開前に見つけます。

**[体験ラボを開く ↗](https://zeusgromx.github.io/break-your-own-app/?lang=ja)** · [English](../README.md)

Node.js 22.15 以降と Chrome、Chromium、Edge のいずれかが必要です。追加パッケージは不要です。

```sh
git clone https://github.com/zeusgromx/break-your-own-app.git
cd break-your-own-app
node src/cli.js --demo --lang ja
```

最初の例は意図的に3件の不具合を検出し、終了コード1を返します。修正版では8件すべてのチェックに合格するはずです。

```sh
node src/cli.js --demo --fixed --lang ja
```

## 自分のアプリをテストする

最初のコマンドは5項目を確認します。[example.json](../example.json) の CSS セレクターとリクエストパスを変更すると、サーバーエラー、通信切断、ダブルクリックも検証できます。

```sh
node src/cli.js http://localhost:3000 --lang ja
node src/cli.js http://localhost:3000 --flow example.json --lang ja
```

ローカルのテスト環境で架空のデータを使用してください。HTML、JSON、スクリーンショットは `byoa-reports` に保存されます。画像は非公開にしてください。

[CLI](../README.md#how-it-works) · [MIT](../LICENSE)
