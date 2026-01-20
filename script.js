const idInstanceInput = document.getElementById('idInstance');
const apiTokenInput = document.getElementById('apiTokenInstance');
const responseField = document.getElementById('response');

const getSettingsBtn = document.getElementById('getSettingsBtn');
const getStateBtn = document.getElementById('getStateBtn');
const sendMessageBtn = document.getElementById('sendMessageBtn');
const sendFileBtn = document.getElementById('sendFileBtn');

function getBaseUrl(method) {
  const idInstance = idInstanceInput.value.trim();
  const apiToken = apiTokenInput.value.trim();

  if (!idInstance || !apiToken) {
    throw new Error('Введите idInstance и ApiTokenInstance');
  }

  return `https://api.green-api.com/waInstance${idInstance}/${method}/${apiToken}`;
}

function showResponse(data) {
  responseField.value = JSON.stringify(data, null, 2);
}

async function getSettings() {
  try {
    const url = getBaseUrl('getSettings');
    const res = await fetch(url);
    const data = await res.json();
    showResponse(data);
  } catch (err) {
    showResponse({ error: err.message });
  }
}

async function getStateInstance() {
  try {
    const url = getBaseUrl('getStateInstance');
    const res = await fetch(url);
    const data = await res.json();
    showResponse(data);
  } catch (err) {
    showResponse({ error: err.message });
  }
}

async function sendMessage() {
  try {
    const phone = document.getElementById('phoneMessage').value.trim();
    const text = document.getElementById('messageText').value.trim();

    const url = getBaseUrl('sendMessage');
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chatId: `${phone}@c.us`,
        message: text
      })
    });

    const data = await res.json();
    showResponse(data);
  } catch (err) {
    showResponse({ error: err.message });
  }
}

async function sendFileByUrl() {
  try {
    const phone = document.getElementById('phoneFile').value.trim();
    const fileUrl = document.getElementById('fileUrl').value.trim();

    const url = getBaseUrl('sendFileByUrl');
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chatId: `${phone}@c.us`,
        urlFile: fileUrl,
        fileName: 'file'
      })
    });

    const data = await res.json();
    showResponse(data);
  } catch (err) {
    showResponse({ error: err.message });
  }
}

getSettingsBtn.addEventListener('click', getSettings);
getStateBtn.addEventListener('click', getStateInstance);
sendMessageBtn.addEventListener('click', sendMessage);
sendFileBtn.addEventListener('click', sendFileByUrl);
