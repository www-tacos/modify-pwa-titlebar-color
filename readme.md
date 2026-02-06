# Modify PWA Titlebar Color

PWAのタイトルバーの色を任意の色に変更するChrome拡張機能

## 使い方

※以下、YouTubeのタイトルバーを赤にする例で説明。

`manifest.json` に設定を書く。

```json
{
  "matches": ["https://www.youtube.com/*"],
  "js": ["js/youtube.js"]
}
```

設定用スクリプトで色を設定するコードを記述する。

```js
window.ModifyPwaTitleBarColor.setColor('#ff0033');
```
