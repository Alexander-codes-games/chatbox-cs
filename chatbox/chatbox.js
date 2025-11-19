import { initializeApp } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-app.js";
import { getDatabase, ref, push, onChildAdded } from "https://www.gstatic.com/firebasejs/10.1.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBZrro60t_DyVsI5LJHTFiTAZcWbkTooL8",
  authDomain: "chatbox-473e4.firebaseapp.com",
  databaseURL: "https://chatbox-473e4-default-rtdb.firebaseio.com",
  projectId: "chatbox-473e4",
  storageBucket: "chatbox-473e4.firebasestorage.app",
  messagingSenderId: "87216346572",
  appId: "1:87216346572:web:1269beec9a60d062e6f969",
  measurementId: "G-YK7VGF37PB"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const messagesRef = ref(db, 'messages');

const messagesDiv = document.getElementById('messages');
const usernameInput = document.getElementById('usernameInput');
const messageInput = document.getElementById('messageInput');

// Generate a random color per user
function getRandomColor() {
  return '#' + Math.floor(Math.random()*16777215).toString(16);
}

let username = sessionStorage.getItem('chatUsername') || "Anonymous";
let userColor = sessionStorage.getItem('chatColor');
if (!userColor) {
  userColor = getRandomColor();
  sessionStorage.setItem('chatColor', userColor);
}

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;
  push(messagesRef, { type: 'message', name: username, text, color: userColor });
  messageInput.value = "";
}

function changeUsername() {
  const newName = usernameInput.value.trim();
  if (!newName || newName === username) return;
  const oldName = username;
  username = newName;
  sessionStorage.setItem('chatUsername', username);
  push(messagesRef, { type: 'system', text: `"${oldName}" has changed their username to "${username}"` });
  usernameInput.value = "";
}

// Listen for new messages
onChildAdded(messagesRef, (snapshot) => {
  const data = snapshot.val();
  const msgDiv = document.createElement('div');
  msgDiv.className = 'msg';
  
  if (data.type === 'message') {
    const nameSpan = document.createElement('span');
    nameSpan.className = 'name';
    nameSpan.textContent = data.name + ': ';
    nameSpan.style.color = data.color || '#000';
    msgDiv.appendChild(nameSpan);
    msgDiv.appendChild(document.createTextNode(data.text));
  } else if (data.type === 'system') {
    msgDiv.style.fontStyle = 'italic';
    msgDiv.style.color = '#555';
    msgDiv.textContent = data.text;
  }
  
  messagesDiv.appendChild(msgDiv);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
});

window.sendMessage = sendMessage;
window.changeUsername = changeUsername;
