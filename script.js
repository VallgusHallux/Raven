const fileInput = document.getElementById('fileInput');
const textBoard = document.getElementById('textBoard');
const progressText = document.getElementById('progressText');
const selectionText = document.getElementById('selectionText');

/** @type {{ id: number, text: string, key: string|null, removed: boolean }[]} */
let tokens = [];
/** @type {Map<string, number[]>} */
let pendingByWord = new Map();

fileInput.addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  const text = await file.text();
  loadText(text);
});

function loadText(text) {
  const rawTokens = text.match(/\w+|[^\w]+/g) ?? [];

  tokens = rawTokens.map((piece, index) => {
    const isWord = /\w+/.test(piece);

    return {
      id: index,
      text: piece,
      key: isWord ? piece.toLocaleLowerCase() : null,
      removed: false,
    };
  });

  pendingByWord = new Map();
  renderBoard();
  updateStatus();
}

function renderBoard() {
  textBoard.textContent = '';

  for (const token of tokens) {
    if (!token.key) {
      textBoard.append(document.createTextNode(token.text));
      continue;
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'word';
    btn.textContent = token.text;

    if (token.removed) {
      btn.classList.add('removed');
      btn.disabled = true;
    }

    const pendingList = pendingByWord.get(token.key) ?? [];
    if (pendingList.includes(token.id)) {
      btn.classList.add('pending');
    }

    btn.addEventListener('click', () => onWordClick(token.id));
    textBoard.append(btn);
  }
}

function onWordClick(tokenId) {
  const token = tokens[tokenId];
  if (!token || !token.key || token.removed) {
    return;
  }

  const list = pendingByWord.get(token.key) ?? [];
  if (list.includes(tokenId)) {
    return;
  }

  list.push(tokenId);
  pendingByWord.set(token.key, list);

  if (list.length === 3) {
    for (const id of list) {
      tokens[id].removed = true;
    }
    pendingByWord.delete(token.key);
  }

  renderBoard();
  updateStatus(token.key);
}

function updateStatus(lastKey = null) {
  const totalWords = tokens.filter((token) => token.key).length;
  const removedWords = tokens.filter((token) => token.key && token.removed).length;
  const remainingWords = totalWords - removedWords;

  progressText.textContent = `Kvar: ${remainingWords} ord av ${totalWords}.`;
  progressText.classList.toggle('win', remainingWords === 0 && totalWords > 0);

  if (remainingWords === 0 && totalWords > 0) {
    selectionText.textContent = 'Snyggt! Du har rensat hela texten.';
    return;
  }

  if (!lastKey) {
    selectionText.textContent = 'Välj ett ord för att börja.';
    return;
  }

  const pending = pendingByWord.get(lastKey)?.length ?? 0;
  if (pending === 0) {
    selectionText.textContent = `Tre "${lastKey}" hittade och borttagna.`;
  } else {
    selectionText.textContent = `"${lastKey}": ${pending}/3 markerade.`;
  }
}
