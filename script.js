// super simple chat app (3 files only)
// save messages in localStorage

const chat = document.getElementById('chat');
const form = document.getElementById('form');
const text = document.getElementById('text');
const clearBtn = document.getElementById('clear');

let msgs = [];

function timeNow() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function save() {
  localStorage.setItem('msgs', JSON.stringify(msgs));
}

function load() {
  try {
    const raw = localStorage.getItem('msgs');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function drawOne(m) {
  const box = document.createElement('div');
  box.className = 'msg ' + m.who;

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = m.text;

  const t = document.createElement('div');
  t.className = 'time';
  t.textContent = m.time;

  box.appendChild(bubble);
  box.appendChild(t);
  chat.appendChild(box);

  chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
}

function addMsg(who, message) {
  const m = { who: who, text: message, time: timeNow() };
  msgs.push(m);
  save();
  drawOne(m);
}

function botReply(userText) {
  const t = userText.toLowerCase();
  let reply = "ok";

  if (t.includes('hello') || t.includes('hi')) reply = "hi! i'm a simple bot";
  else if (t.includes('bye')) reply = "bye 👋";
  else if (t.includes('time')) reply = "time is " + timeNow();
  else {
    const random = ["cool", "nice", "lol", "tell me more", "hmm ok"];
    reply = random[Math.floor(Math.random() * random.length)];
  }

  setTimeout(() => {
    addMsg('bot', reply);
  }, 700);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = text.value.trim();
  if (!v) return;
  addMsg('me', v);
  text.value = '';
  text.focus();
  botReply(v);
});

clearBtn.addEventListener('click', () => {
  if (!confirm('Clear chat?')) return;
  msgs = [];
  save();
  chat.innerHTML = '';
});

// load old chat on start
msgs = load();
if (msgs.length === 0) {
  addMsg('bot', "hello 👋 say hi");
} else {
  for (let i = 0; i < msgs.length; i++) {
    drawOne(msgs[i]);
  }
}

// Shout out to internee.pk
