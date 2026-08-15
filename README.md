# YouTube Miniplayer Auto Closer

YouTubeで動画視聴ページから戻る操作（ブラウザバックやホーム・検索一覧への移動）をした際に、画面右下に出現するフローティングミニプレーヤーの「閉じる（✕）」ボタンを自動クリックし、再生を即座に完全停止させるTampermonkeyユーザースクリプトです。

自動生成されるミックスリスト（YouTube Mix）等による「画面を移動したのに裏で勝手に再生され続ける」挙動を防止します。

---

## 主な機能

* **ミニプレーヤーの自動破棄**: `/watch` 以外の画面でミニプレーヤーが出現した瞬間、閉じるボタン（`button.ytp-miniplayer-close-button`）を自動押下します。
* **通常再生への無干渉**: 動画視聴ページ（`/watch`）にいる間はスクリプトが発動しないため、通常の動画視聴やミックスリストの連続再生自体は邪魔しません。
* **自動更新対応**: Tampermonkey上でスクリプトの自動アップデートを受け取ることができます。

---

## インストール方法

1. ブラウザに [Tampermonkey](https://www.tampermonkey.net/) 拡張機能をインストールします。
2. 以下のリンクをクリックすると、Tampermonkeyのインストール画面が開くので「インストール」を押します。

👉 **[スクリプトをインストールする (Raw)](https://raw.githubusercontent.com/K-Tamashiro/YouTube-Miniplayer-Close/main/youtube-miniplayer-close.user.js)**

---

## 動作確認環境

* Google Chrome / Brave / Edge + Tampermonkey
* PCブラウザ版 YouTube (`https://www.youtube.com/*`)

---

## 免責事項・仕様変更への対応

YouTube側のUIアップデートやクラス名の変更によりスクリプトが動作しなくなった場合は、本リポジトリにて随時修正・バージョンアップを行います。Tampermonkeyの自動更新機能を有効にしてご利用ください。

不具合報告やご要望は [Issues](https://github.com/K-Tamashiro/YouTube-Miniplayer-Close/issues) までお願いします。

---

## License

[MIT License](LICENSE)
