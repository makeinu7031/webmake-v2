# webmake-v2

自己紹介用の静的サイト（GitHub Pages 想定）。

## ページ

| ファイル | 内容 |
|----------|------|
| `index.html` | このサイトについて・Spotify プレイリスト |
| `aboutme.html` | プロフィール・外部リンク・保有資格 |
| `something.html` | おまけ（猫 GIF・ナビには未掲載） |

## 主なアセット

- `assets/images/content/title.png` — ヘッダーロゴ
- `assets/images/content/computer_2_cool-3.png` — 背景パターン
- `assets/images/content/profile.jpg` — プロフィール写真（差し替え可）
- `assets/images/icons/links/` — リンク用アイコン

## ローカルプレビュー

```bash
cd webmake-v2
python -m http.server 8080
```

→ http://localhost:8080/

## GitHub Pages

Settings → Pages → Source: `main` / root

例: https://makeinu7031.github.io/webmake-v2/