# 海盗分金币多人博弈游戏

一个静态网页小游戏，用来演示 5 个理性海盗分 100 枚金币的经典博弈问题。

## 单机模式

直接打开 `index.html` 即可游玩。

## 多人在线模式

多人房间使用 Firebase Firestore 同步状态。启用前需要：

1. 在 Firebase Console 创建项目并添加 Web App。
2. 开启 Authentication 的 Anonymous 匿名登录。
3. 创建 Firestore Database。
4. 将 Web App 配置填入 `firebase-config.js`。
5. 将 `firestore.rules` 发布到 Firestore Rules。

配置完成后，房主可创建房间并分享链接，其他玩家打开链接即可加入投票。
