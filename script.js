const input = document.getElementById('wordInput');
const button = document.getElementById('searchBtn');
const status = document.getElementById('status');
const result = document.getElementById('result');
const wordTitle = document.getElementById('wordTitle');
const wordSpeech = document.getElementById('wordSpeech');
const wordDefinition = document.getElementById('wordDefinition');

async function fetchDefinition(word) {
  const apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`;
  status.textContent = 'Looking up your word...';
  status.classList.remove('error');
  result.classList.add('hidden');

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error('Word not found.');
    }

    const data = await response.json();
    const meaning = data[0]?.meanings?.[0];
    const definition = meaning?.definitions?.[0]?.definition;

    if (!meaning || !definition) {
      throw new Error('No definition available.');
    }

    wordTitle.textContent = word;
    wordSpeech.textContent = meaning.partOfSpeech || 'Unknown';
    wordDefinition.textContent = definition;

    status.textContent = 'Here is the definition:';
    result.classList.remove('hidden');
  } catch (error) {
    status.textContent = error.message;
    status.classList.add('error');
  }
}

button.addEventListener('click', () => {
  const word = input.value.trim();
  if (word) {
    fetchDefinition(word);
  }
});

input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    button.click();
  }
});
