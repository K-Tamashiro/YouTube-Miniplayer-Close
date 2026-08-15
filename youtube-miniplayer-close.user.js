// ==UserScript==
// @name         Auto Click YouTube Miniplayer Close Button
// @namespace    https://github.com/K-Tamashiro/YouTube-Miniplayer-Close
// @version      1.0.0
// @description  /watch以外の画面でミニプレイヤーの閉じるボタンが出現したら自動でクリックして完全停止します
// @author       K-Tamashiro
// @match        https://www.youtube.com/*
// @grant        none
// @run-at       document-start
// @updateURL    https://raw.githubusercontent.com/K-Tamashiro/YouTube-Miniplayer-Close/main/youtube-miniplayer-close.user.js
// @downloadURL  https://raw.githubusercontent.com/K-Tamashiro/YouTube-Miniplayer-Close/main/youtube-miniplayer-close.user.js
// @supportURL   https://github.com/K-Tamashiro/YouTube-Miniplayer-Close/issues
// @homepageURL  https://github.com/K-Tamashiro/YouTube-Miniplayer-Close
// ==/UserScript==

(function() {
    'use strict';

    function triggerClose() {
        // 通常の動画再生ページ(/watch)にいる時は実行しない
        if (location.pathname === '/watch') {
            return;
        }

        // ミニプレーヤーの閉じるボタンを取得
        const btn = document.querySelector('button.ytp-miniplayer-close-button');

        // ボタンが存在し、かつ画面上に表示されている場合にクリック
        if (btn && btn.offsetParent !== null) {
            btn.click();
        }
    }

    // 100msごとにボタンの出現を監視
    setInterval(triggerClose, 100);

    // DOM変更・SPA画面遷移時にも即座に検知
    const observer = new MutationObserver(triggerClose);
    observer.observe(document.documentElement, {
        childList: true,
        subtree: true
    });
})();
