# よりより荘 ポートフォリオ

昭和のアパート「よりより荘」を舞台にしたポートフォリオサイトです。ドアを開けると、作品ごとに内装の違う部屋に入れます。

**公開ページ：https://yoriyori11.github.io/yoriyori_HP/**

- 素の HTML / CSS / JavaScript と Vite で作っています（フレームワークなし）
- GitHub Pages で公開する設定が入っています

## 手元で動かす

```bash
npm install
npm run dev       # http://localhost:5173 で確認しながら編集
npm run build     # dist/ に公開用ファイルを作る
npm run preview   # できあがった dist/ を確認
```

## 作品を入れる・変える

作品の中身はすべて [src/data/rooms.json](src/data/rooms.json) に書きます。

| 項目 | 意味 |
|---|---|
| `owner.name` / `owner.tagline` | 名前と、外観の左上に出る一文（`tagline` は書かなければ出ません） |
| `rooms[].no` | 部屋番号。`201` `202` `203` `101` `102` `103` のどれか（ドアの位置が決まっています） |
| `rooms[].theme` | 部屋の内装。`lab`（パソコン）、`studio`（イーゼル）、`gallery`（写真）、`profile`（管理人室）、`vacant`（空室） |
| `rooms[].label` | ドアの表札と回覧板に出る名前 |
| `rooms[].image` | 部屋の中にはめ込む画像。`public/works/` に置き、`"works/ファイル名.png"` のように書く |
| `rooms[].card` | 部屋の下の便箋に出す説明。`kicker`（小見出し）、`title`、`body`、`meta`（項目と値の組）、`links`（ラベルと URL） |
| `contact.googleForm` | お問い合わせの送信先（下を参照） |
| `contact.links` | 郵便受けの便箋に出す SNS などのリンク |

空室にしたい部屋は `{ "no": "203", "theme": "vacant" }` だけで大丈夫です。

## お問い合わせフォーム

GitHub Pages にはメールを送る機能がないので、郵便受けの便箋に書かれた内容は Google フォームに送ります。届いた内容は、フォームの「回答」タブで見られます。

`contact.googleForm` に、次の2つを書きます。

- `action`：フォームのリンクの末尾 `viewform` を `formResponse` に変えたもの
- `fields`：便箋の欄（`name` `email` `message`）と、フォームの各質問の番号（`entry.数字`）の組

質問の番号は、フォームの「事前入力したURLを取得」で作ったリンクの中で確かめられます。フォームはログインなしで回答できる設定にしておきます。Google フォームは送れたかどうかをサイトに知らせないので、投函すると結果にかかわらず「受け取りました」と表示されます。

Google フォームの代わりに [Formspree](https://formspree.io/) を使う場合は、`googleForm` を消して、`contact.formEndpoint` に Formspree の URL（`https://formspree.io/f/xxxxxxx`）を書きます。

## GitHub Pages で公開する

1. GitHub に新しいリポジトリを作り、このフォルダを push する
   - リポジトリ名を `<ユーザー名>.github.io` にすると `https://<ユーザー名>.github.io/` で公開されます
   - それ以外の名前なら `https://<ユーザー名>.github.io/<リポジトリ名>/` になります（どちらでも動きます）
2. リポジトリの Settings → Pages → Build and deployment の Source を **GitHub Actions** にする
3. 以降は `main` に push するたびに、[.github/workflows/deploy.yml](.github/workflows/deploy.yml) が自動でビルドして公開します

## ファイルの構成

```
index.html               ページの土台（外観・部屋・回覧板の入れ物）
src/main.js              画面の切り替え、ドアの開閉、回覧板、説明の札、視差
src/style.css            見た目とアニメーション
src/data/rooms.json      作品のデータ
src/scene/street.js      外観の絵（SVG）
src/scene/room.js        部屋の中の絵（SVG）と、画像をはめ込む位置
src/scene/art.js         草・星・雲・街並みなどの細かい形を作る処理
public/works/            作品の画像を置く場所
```

部屋の URL は `#/room/201` のようになっているので、特定の部屋へのリンクを直接共有できます。
