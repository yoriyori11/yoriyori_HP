# あかり荘 ポートフォリオ

昭和のアパート「あかり荘」を舞台にしたポートフォリオサイトです。ドアを開けると、作品ごとに内装の違う部屋に入れます。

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
| `owner.name` / `owner.tagline` | 名前と、外観の左上に出る一文 |
| `rooms[].no` | 部屋番号。`201` `202` `203` `101` `102` `103` のどれか（ドアの位置が決まっています） |
| `rooms[].theme` | 部屋の内装。`lab`（パソコン）、`studio`（イーゼル）、`gallery`（写真）、`profile`（管理人室）、`vacant`（空室） |
| `rooms[].label` | ドアの表札と回覧板に出る名前 |
| `rooms[].image` | 部屋の中にはめ込む画像。`public/works/` に置き、`"works/ファイル名.png"` のように書く |
| `rooms[].card` | 部屋の下の便箋に出す説明。`kicker`（小見出し）、`title`、`body`、`meta`（項目と値の組）、`links`（ラベルと URL） |
| `contact.formEndpoint` | お問い合わせの送信先（下を参照） |
| `contact.links` | 郵便受けの便箋に出す SNS などのリンク |

空室にしたい部屋は `{ "no": "203", "theme": "vacant" }` だけで大丈夫です。

## お問い合わせフォーム

GitHub Pages にはメールを送る機能がないので、送信は外部サービスに任せます。

1. [Formspree](https://formspree.io/) でフォームを作る（無料プランあり）
2. 表示された URL（`https://formspree.io/f/xxxxxxx`）を `contact.formEndpoint` に書く

未設定のあいだは、投函すると「送信先がまだ設定されていません」と表示されます。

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
