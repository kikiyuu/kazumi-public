# 実装状況

チャットでの実装内容と差分を揃えるための記録。  
コンセプトは [README.md](./README.md) を正とする。

最終更新: 2026-11-21

---

## 命名（確定）

| 役割 | 表記 |
|---|---|
| ブランド | `KAZUMI & CO.`（方針A・英語） |
| 作り手 | `木暮和美` |
| プロフィール枠 | `ABOUT`（コンセプトシートの「母とは」に相当） |

---

## いま実装済み

### HOME（サンプル）

静的な見た目のみ。**リンク・遷移・購入機能は未実装。**

| セクション | 内容 | 状態 |
|---|---|---|
| Header | `KAZUMI & CO.` + 仮ナビ（WORKS / ABOUT / INSTAGRAM） | 見た目のみ |
| Hero | ブランド・キャッチ・短い導入・CTA文言 | 見た目のみ（CTAは非リンク） |
| WORKS | 洋服3点 + 絵画3点のダミーグリッド | ダミー画像 |
| ABOUT | 見出し ABOUT + 作り手「木暮和美」+ 導入 | 詳細ページなし |
| INSTAGRAM | 埋め込み予定のプレースホルダ | ダミー枠のみ |
| Footer | ブランド名 + 後続追加の注記 | リンクなし |

### デザイン方針（反映済み）

- アイボリー／淡ベージュ基調
- ギャラリー／アトリエ感（余白多め、売り込みバナーなし）
- フォント: Shippori Mincho（見出し）+ Zen Kaku Gothic New（本文）
- 軽いモーション: Hero画像のゆっくりズーム、セクションのフェードイン

### 技術

- Vite + React 19 + TypeScript
- ルーティングなし（HOMEのみ）
- 商品データ: `src/data/works.ts`（ダミー）
- 画像: `public/images/*.svg`（ダミー）
- 補足: 既存 `erasableSyntaxOnly` を tsconfig から削除（TypeScript 5.7 非対応で build が落ちていたため）

---

## ファイル対応

| パス | 役割 |
|---|---|
| `src/App.tsx` | HOMEページ本体 |
| `src/App.css` | HOMEレイアウト／セクションスタイル |
| `src/index.css` | カラー・フォント・ベーストークン |
| `src/data/works.ts` | 作品ダミーデータ |
| `public/images/` | Hero・作品のダミーSVG |
| `docs/pages/home.md` | HOMEページの仕様メモ |
| `docs/README.md` | コンセプトシート |

---

## 意図的に未実装

- 実リンク / ルーティング
- カート・決済・在庫
- ABOUT / WORKS 個別ページ
- 本番 Instagram 埋め込み
- GA4
- 実商品写真・コピー最終版

---

## 次にやりそうなこと（メモ）

1. 実写真差し替え
2. コピー・色の微調整
3. WORKS / ABOUT ページ追加
4. 必要になったらルーティング導入
