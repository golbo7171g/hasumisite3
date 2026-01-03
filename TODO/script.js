// 要素を取得
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// タスクを追加する関数
function addTask() {
    const taskText = input.value.trim(); // 空白を削除

    if (taskText === '') {
        alert('タスクを入力してください');
        return;
    }

    // li要素を作成
    const li = document.createElement('li');

    // タスクのテキスト部分（spanで囲むことでクリック判定をしやすくする）
    const span = document.createElement('span');
    span.textContent = taskText;
    li.appendChild(span);

    // 削除ボタンを作成
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '削除';
    deleteBtn.className = 'delete-btn';
    li.appendChild(deleteBtn);

    // リストに追加
    todoList.appendChild(li);

    // 入力欄をクリア
    input.value = '';
}

// 追加ボタンクリック時のイベント
addBtn.addEventListener('click', addTask);

// Enterキーでも追加できるようにする
input.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// リスト内のクリックイベント（完了切り替え または 削除）
todoList.addEventListener('click', function(e) {
    const target = e.target;
    const li = target.closest('li');

    // 削除ボタンがクリックされた場合
    if (target.classList.contains('delete-btn')) {
        li.remove();
    } 
    // リスト自体（またはテキスト）がクリックされた場合 -> 完了/未完了の切り替え
    else if (li) {
        li.classList.toggle('completed');
    }
});