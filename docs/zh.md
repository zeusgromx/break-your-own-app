[![Break Your Own App](assets/cover.jpg)](https://zeusgromx.github.io/break-your-own-app/?lang=zh)

# 快速入门

服务器返回错误，表单却提示保存成功。发布前就能发现错误的成功提示、重复请求和移动端布局溢出。

**[打开交互实验室 ↗](https://zeusgromx.github.io/break-your-own-app/?lang=zh)** · [English](../README.md)

需要 Node.js 22.15 或更高版本，以及 Chrome、Chromium 或 Edge。无需安装其他依赖。

```sh
git clone https://github.com/zeusgromx/break-your-own-app.git
cd break-your-own-app
node src/cli.js --demo --lang zh
```

第一个示例会故意触发三个问题，退出码为 1。修复后的版本应通过全部八项检查。

```sh
node src/cli.js --demo --fixed --lang zh
```

## 测试自己的应用

第一条命令执行五项页面检查。修改 [example.json](../example.json) 中的 CSS 选择器和请求路径，即可增加服务器错误、网络中断和双击测试。

```sh
node src/cli.js http://localhost:3000 --lang zh
node src/cli.js http://localhost:3000 --flow example.json --lang zh
```

请使用本地测试环境和虚构数据。HTML、JSON 和截图保存在 `byoa-reports` 目录下。请勿公开包含个人信息的截图。

[CLI](../README.md#how-it-works) · [MIT](../LICENSE)
