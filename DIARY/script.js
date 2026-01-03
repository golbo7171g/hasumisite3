// DOM要素の取得
const saveBtn = document.getElementById('save-btn');
const diaryInput = document.getElementById('diary-input');
const diaryList = document.getElementById('diary-list');

// ローカルストレージキー
const STORAGE_KEY = 'green_diary_data';

// ページ読み込み時にデータを表示
document.addEventListener('DOMContentLoaded', loadDiaries);

// 保存ボタンのクリックイベント
saveBtn.addEventListener('click', () => {
    const text = diaryInput.value.trim();
    if (!text) return alert('日記の内容を入力してください。');

    const now = new Date();
    // 日付フォーマット (例: 2026/1/1 12:00)
    const dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

    const entry = {
        id: Date.now(), // 一意のID
        date: dateStr,
        content: text
    };

    saveDiary(entry);
    diaryInput.value = ''; // 入力欄をクリア
    renderDiaries(); // リストを再描画
});

// データの保存処理
function saveDiary(entry) {
    const diaries = getDiaries();
    diaries.unshift(entry); // 新しいものを先頭に
    localStorage.setItem(STORAGE_KEY, JSON.stringify(diaries));
}

// データの取得処理
function getDiaries() {
    const diaries = localStorage.getItem(STORAGE_KEY);
    return diaries ? JSON.parse(diaries) : [];
}

// 日記の削除処理（HTMLから呼び出せるようにwindowオブジェクトに登録）
window.deleteDiary = function(id) {
    if(!confirm('この日記を削除しますか？')) return;
    let diaries = getDiaries();
    diaries = diaries.filter(d => d.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(diaries));
    renderDiaries();
}

// 画面読み込み時の処理
function loadDiaries() {
    renderDiaries();
}

// 画面描画処理（アコーディオン生成）
function renderDiaries() {
    diaryList.innerHTML = '';
    const diaries = getDiaries();

    diaries.forEach(entry => {
        // 親コンテナ
        const entryDiv = document.createElement('div');
        entryDiv.className = 'diary-entry';

        // ヘッダー（日付）
        const headerDiv = document.createElement('div');
        headerDiv.className = 'accordion-header';
        headerDiv.innerHTML = `
            <span>${entry.date}</span>
            <span class="accordion-icon">▼</span>
        `;

        // 本文コンテナ
        const contentDiv = document.createElement('div');
        contentDiv.className = 'accordion-content';
        
        // 本文の中身 + 削除ボタン
        contentDiv.innerHTML = `
            <div class="content-inner">
                ${entry.content}
                <div class="delete-btn" onclick="deleteDiary(${entry.id})">削除</div>
            </div>
        `;

        // クリックイベント（アコーディオン開閉）
        headerDiv.addEventListener('click', function() {
            // クラスの切り替え
            this.classList.toggle('active');

            // アニメーションのための高さ制御
            if (contentDiv.style.maxHeight) {
                contentDiv.style.maxHeight = null;
            } else {
                contentDiv.style.maxHeight = contentDiv.scrollHeight + "px";
            }
        });

        entryDiv.appendChild(headerDiv);
        entryDiv.appendChild(contentDiv);
        diaryList.appendChild(entryDiv);
    });
}