// 要素の取得
const siteNameInput = document.getElementById('siteName');
const siteUrlInput = document.getElementById('siteUrl');
const addBtn = document.getElementById('addBtn');
const linkList = document.getElementById('linkList');

// ページ読み込み時に保存データを表示
document.addEventListener('DOMContentLoaded', loadLinks);

// ボタンクリック時のイベント
addBtn.addEventListener('click', addLink);

function addLink() {
    const name = siteNameInput.value.trim();
    const url = siteUrlInput.value.trim();

    // 入力チェック
    if (name === '' || url === '') {
        alert('サイト名とURLの両方を入力してください。');
        return;
    }

    // リンクオブジェクトの作成
    const linkData = { name, url, id: Date.now() };

    // 画面に表示
    createLinkElement(linkData);

    // ローカルストレージに保存
    saveToLocalStorage(linkData);

    // 入力欄をクリア
    siteNameInput.value = '';
    siteUrlInput.value = '';
}

// 画面にHTML要素を追加する関数
function createLinkElement(data) {
    const li = document.createElement('li');
    li.className = 'link-item';
    li.setAttribute('data-id', data.id);

    li.innerHTML = `
        <div class="link-content">
            <span class="site-name">${escapeHtml(data.name)}</span>
            <a href="${escapeHtml(data.url)}" target="_blank" class="site-url">${escapeHtml(data.url)}</a>
        </div>
        <button class="delete-btn" onclick="deleteLink(${data.id})">削除</button>
    `;

    // リストの先頭に追加
    linkList.prepend(li);
}

// ローカルストレージへの保存処理
function saveToLocalStorage(linkData) {
    let links = getLinksFromStorage();
    links.push(linkData);
    localStorage.setItem('myWebLinks', JSON.stringify(links));
}

// ローカルストレージからの読み込み処理
function loadLinks() {
    let links = getLinksFromStorage();
    // 新しい順（作成順）に並んでいるデータを逆順に回すか、prependを使っているためそのまま回せばOK
    links.forEach(link => createLinkElement(link));
}

// ストレージから全データを取得するヘルパー関数
function getLinksFromStorage() {
    let links;
    if (localStorage.getItem('myWebLinks') === null) {
        links = [];
    } else {
        links = JSON.parse(localStorage.getItem('myWebLinks'));
    }
    return links;
}

// 削除機能 (HTML内のonclickから呼び出せるようにwindowオブジェクトに登録)
window.deleteLink = function(id) {
    // 画面から削除
    const itemToDelete = document.querySelector(`.link-item[data-id="${id}"]`);
    if(itemToDelete) itemToDelete.remove();

    // ストレージから削除
    let links = getLinksFromStorage();
    links = links.filter(link => link.id !== id);
    localStorage.setItem('myWebLinks', JSON.stringify(links));
}

// XSS対策（念のためHTMLタグをエスケープ）
function escapeHtml(text) {
    if(!text) return text;
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}