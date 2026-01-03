/* DOMの読み込みを待ってから実行 */
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. ハンバーガーメニューの制御 ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    // ハンバーガーボタンをクリックした時
    hamburger.addEventListener('click', () => {
        // メニューの出し入れ
        navLinks.classList.toggle('nav-active');
        // ボタンの形を変える（三本線 ⇔ ×）
        hamburger.classList.toggle('toggle');
    });

    // メニュー内のリンクをクリックした時（メニューを閉じる）
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            hamburger.classList.remove('toggle');
        });
    });


    // --- 2. カード内の「始める」ボタンの制御 ---
    const buttons = document.querySelectorAll('.action-btn');

    buttons.forEach(button => {
        button.addEventListener('click', (event) => {
            // 親要素のカードタイトルを取得してコンソールに表示（確認用）
            const cardTitle = button.closest('.card').querySelector('.card-title').textContent;
            console.log(`${cardTitle} のボタンがクリックされました。`);
        });
    });

});