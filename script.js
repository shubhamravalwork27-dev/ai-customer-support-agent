import './style.css';

const DIFY_API_KEY = import.meta.env.VITE_DIFY_API_KEY;
const DIFY_API_URL = import.meta.env.VITE_DIFY_API_URL || 'https://api.dify.ai/v1';

let conversationId = null;

const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');

function removeWelcomeMessage() {
  const welcomeMessage = chatMessages.querySelector('.welcome-message');
  if (welcomeMessage) {
    welcomeMessage.remove();
  }
}

function addMessage(content, type = 'user') {
  removeWelcomeMessage();

  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;

  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = type === 'user' ? '👤' : '🤖';

  const messageContent = document.createElement('div');
  messageContent.className = 'message-content';
  messageContent.textContent = content;

  messageDiv.appendChild(avatar);
  messageDiv.appendChild(messageContent);

  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  return messageDiv;
}

function showLoadingIndicator() {
  removeWelcomeMessage();

  const loadingDiv = document.createElement('div');
  loadingDiv.className = 'message ai';
  loadingDiv.id = 'loading-indicator';

  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = '🤖';

  const messageContent = document.createElement('div');
  messageContent.className = 'message-content';

  const loadingSpinner = document.createElement('div');
  loadingSpinner.className = 'message-loading';
  loadingSpinner.innerHTML = '<span></span><span></span><span></span>';

  messageContent.appendChild(loadingSpinner);
  loadingDiv.appendChild(avatar);
  loadingDiv.appendChild(messageContent);

  chatMessages.appendChild(loadingDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeLoadingIndicator() {
  const loadingIndicator = document.getElementById('loading-indicator');
  if (loadingIndicator) {
    loadingIndicator.remove();
  }
}

function showError(message) {
  removeLoadingIndicator();

  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;

  chatMessages.appendChild(errorDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessageToDify(message) {
  if (!DIFY_API_KEY) {
    throw new Error('Dify API key is not configured. Please add VITE_DIFY_API_KEY to your .env file.');
  }

  const requestBody = {
    inputs: {},
    query: message,
    response_mode: 'blocking',
    user: 'customer-support-user'
  };

  if (conversationId) {
    requestBody.conversation_id = conversationId;
  }

  const response = await fetch(`${DIFY_API_URL}/chat-messages`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${DIFY_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API request failed with status ${response.status}`);
  }

  const data = await response.json();

  if (data.conversation_id) {
    conversationId = data.conversation_id;
  }

  return data.answer || data.message || 'No response received';
}

async function handleSendMessage() {
  const message = messageInput.value.trim();

  if (!message) return;

  sendButton.disabled = true;
  messageInput.disabled = true;

  addMessage(message, 'user');
  messageInput.value = '';
  autoResize();

  showLoadingIndicator();

  try {
    const aiResponse = await sendMessageToDify(message);
    removeLoadingIndicator();
    addMessage(aiResponse, 'ai');
  } catch (error) {
    console.error('Error sending message:', error);
    showError(`Error: ${error.message}`);
  } finally {
    sendButton.disabled = false;
    messageInput.disabled = false;
    messageInput.focus();
  }
}

function autoResize() {
  messageInput.style.height = 'auto';
  messageInput.style.height = messageInput.scrollHeight + 'px';
}

sendButton.addEventListener('click', handleSendMessage);

messageInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleSendMessage();
  }
});

messageInput.addEventListener('input', autoResize);

messageInput.focus();
