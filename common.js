// スコープを共有できないのでwindowにメソッドを保存する。
window.ModifyPwaTitleBarColor = {
  setColor: (color) => {
    // テーマカラーを設定する既存のmetaタグが存在する場合は削除する。
    const crntMeta = document.querySelector('meta[name="theme-color"]');
    if (crntMeta && crntMeta instanceof HTMLMetaElement) {
      crntMeta.remove();
    }
    // 新規metaタグを追加する。
    const newMeta = document.createElement('meta');
    newMeta.name = 'theme-color';
    newMeta.content = color;
    document.head.appendChild(newMeta);
  }
}
