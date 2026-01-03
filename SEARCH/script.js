document.getElementById('searchBtn').addEventListener('click', searchEpisode);

async function searchEpisode() {
    const showName = document.getElementById('showName').value.trim();
    const season = document.getElementById('season').value;
    const episode = document.getElementById('episode').value;
    
    const resultArea = document.getElementById('resultArea');
    const errorMsg = document.getElementById('errorMsg');
    
    // リセット
    resultArea.classList.add('hidden');
    errorMsg.classList.add('hidden');
    errorMsg.textContent = '';

    if (!showName || !season || !episode) {
        showError('全ての項目を入力してください。');
        return;
    }

    try {
        // 1. ドラマのIDを検索
        const searchRes = await fetch(`https://api.tvmaze.com/singlesearch/shows?q=${showName}`);
        
        if (!searchRes.ok) {
            throw new Error('ドラマが見つかりませんでした。');
        }
        
        const showData = await searchRes.json();
        const showId = showData.id;

        // 2. 指定したシーズンとエピソードの情報を取得
        const epRes = await fetch(`https://api.tvmaze.com/shows/${showId}/episodebynumber?season=${season}&number=${episode}`);
        
        if (!epRes.ok) {
            throw new Error('指定されたシーズンまたはエピソードが見つかりませんでした。');
        }

        const epData = await epRes.json();

        // 結果を表示
        displayResult(showData.name, epData);

    } catch (error) {
        showError(error.message);
    }
}

function displayResult(showTitle, epData) {
    const resultArea = document.getElementById('resultArea');
    
    // タイトル
    document.getElementById('resultTitle').textContent = `${showTitle}: ${epData.name}`;
    
    // シーズン・エピソード番号
    document.getElementById('resultSeasonEpisode').textContent = `Season ${epData.season} | Episode ${epData.number}`;
    
    // 放送日
    document.getElementById('resultDate').textContent = epData.airdate ? `Aired: ${epData.airdate}` : '';

    // 画像 (あれば表示)
    const img = document.getElementById('resultImage');
    if (epData.image && epData.image.medium) {
        img.src = epData.image.medium;
        img.classList.remove('hidden');
    } else {
        img.classList.add('hidden');
    }

    // 要約 (APIからはHTMLタグ付きで来るためinnerHTMLを使用)
    // ※実際の運用ではサニタイズ処理が推奨されますが、学習用として簡易実装しています
    document.getElementById('resultSummary').innerHTML = epData.summary || '要約情報がありません。';

    resultArea.classList.remove('hidden');
}

function showError(message) {
    const errorMsg = document.getElementById('errorMsg');
    errorMsg.textContent = message;
    errorMsg.classList.remove('hidden');
}