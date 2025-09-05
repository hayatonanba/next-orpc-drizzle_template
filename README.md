# Next.js oRPC, drizzleを用いてDBスキーマを全体で型共有した簡単なブログ型のテンプレートです。

ライブラリ、フレームワークのインストールだけしたい方は下記のコマンドにまとめてあります。

npx create-next-app@latest

npm i @orpc/server @orpc/client zod

npm i drizzle-orm postgres //ここはお使いのRDBの形式に合わせて変更してください。詳しくは公式ドキュメントをご覧ください。
npm i -D drizzle-kit

npm i drizzle-zod

db: generate

db: push