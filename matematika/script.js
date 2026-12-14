
// SAHIFALAR
const pages = document.querySelectorAll(".page");

function showPage(pageName) {
  pages.forEach(page => page.classList.remove("active"));
  const selected = document.getElementById(pageName);
  if (selected) selected.classList.add("active");
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

// TUNGI REJIM
const themeBtn = document.getElementById("themeBtn");
const darkToggle = document.getElementById("darkToggle");

function setTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  darkToggle.checked = isDark;
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("mathTheme", isDark ? "dark" : "light");
}

setTheme(localStorage.getItem("mathTheme") === "dark");

themeBtn.addEventListener("click", () => {
  setTheme(!document.body.classList.contains("dark"));
});

darkToggle.addEventListener("change", () => setTheme(darkToggle.checked));

// FOYDALANUVCHILAR
let users = JSON.parse(localStorage.getItem("mathUsers") || "[]");
let currentUser = JSON.parse(localStorage.getItem("mathCurrentUser") || "null");

function saveUsers() {
  localStorage.setItem("mathUsers", JSON.stringify(users));
}

function updateAccount() {
  const loggedIn = Boolean(currentUser);
  document.getElementById("loginBtn").classList.toggle("hidden", loggedIn);
  document.getElementById("logoutBtn").classList.toggle("hidden", !loggedIn);

  document.getElementById("accountName").textContent =
    currentUser ? currentUser.name : "Mehmon";

  document.getElementById("accountEmail").textContent =
    currentUser ? currentUser.email : "Saytdan foydalanish uchun tizimga kiring.";

  document.getElementById("accountBest").textContent =
    "Eng yaxshi test natijasi: " + (currentUser?.bestScore || 0) + "/10";
}

updateAccount();

// KIRISH VA RO‘YXATDAN O‘TISH
const authModal = document.getElementById("authModal");
const authTitle = document.getElementById("authTitle");
const authName = document.getElementById("authName");
const authEmail = document.getElementById("authEmail");
const authPassword = document.getElementById("authPassword");
const authSubmit = document.getElementById("authSubmit");
const authMessage = document.getElementById("authMessage");
const switchAuth = document.getElementById("switchAuth");
const switchAuthLink = document.getElementById("switchAuthLink");

let registerMode = false;

function openAuth() {
  authModal.classList.remove("hidden");
  authMessage.textContent = "";
}

function closeAuth() {
  authModal.classList.add("hidden");
}

document.getElementById("loginBtn").addEventListener("click", openAuth);
document.getElementById("closeModal").addEventListener("click", closeAuth);

switchAuthLink.addEventListener("click", event => {
  event.preventDefault();
  registerMode = !registerMode;

  authTitle.textContent = registerMode ? "Ro‘yxatdan o‘tish" : "Tizimga kirish";
  authSubmit.textContent = registerMode ? "Ro‘yxatdan o‘tish" : "Kirish";
  authName.classList.toggle("hidden", !registerMode);
  switchAuth.innerHTML = registerMode
    ? 'Hisobingiz bormi? <a href="#" id="switchAuthLink">Kirish</a>'
    : 'Hisobingiz yo‘qmi? <a href="#" id="switchAuthLink">Ro‘yxatdan o‘tish</a>';

  document.getElementById("switchAuthLink").addEventListener("click", event => {
    event.preventDefault();
    switchAuthLink.click();
  });

  authMessage.textContent = "";
});

authSubmit.addEventListener("click", () => {
  const name = authName.value.trim();
  const email = authEmail.value.trim().toLowerCase();
  const password = authPassword.value;

  if (!email || !password || (registerMode && !name)) {
    authMessage.textContent = "Barcha maydonlarni to‘ldiring!";
    return;
  }

  if (password.length < 6) {
    authMessage.textContent = "Parol kamida 6 ta belgidan iborat bo‘lsin.";
    return;
  }

  if (registerMode) {
    if (users.some(user => user.email === email)) {
      authMessage.textContent = "Bu email oldin ro‘yxatdan o‘tgan.";
      return;
    }

    const newUser = { name, email, password, bestScore: 0 };
    users.push(newUser);
    saveUsers();
    currentUser = newUser;
  } else {
    const foundUser = users.find(
      user => user.email === email && user.password === password
    );

    if (!foundUser) {
      authMessage.textContent = "Email yoki parol noto‘g‘ri!";
      return;
    }

    currentUser = foundUser;
  }

  localStorage.setItem("mathCurrentUser", JSON.stringify(currentUser));
  updateAccount();
  closeAuth();
  authName.value = "";
  authEmail.value = "";
  authPassword.value = "";
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  currentUser = null;
  localStorage.removeItem("mathCurrentUser");
  updateAccount();
  showPage("home");
});

// TEST SAVOLLARI
const questionBank = {
  easy: [
    { q: "5 + 7 = ?", a: ["10", "12", "13", "14"], c: 1 },
    { q: "9 × 3 = ?", a: ["18", "21", "27", "30"], c: 2 },
    { q: "20 − 8 = ?", a: ["10", "11", "12", "13"], c: 2 },
    { q: "100 ÷ 10 = ?", a: ["5", "10", "20", "100"], c: 1 },
    { q: "6² = ?", a: ["12", "18", "30", "36"], c: 3 },
    { q: "15 + 25 = ?", a: ["35", "40", "45", "50"], c: 1 },
    { q: "50 − 17 = ?", a: ["23", "32", "33", "37"], c: 2 },
    { q: "8 × 8 = ?", a: ["56", "64", "72", "80"], c: 1 },
    { q: "81 ÷ 9 = ?", a: ["7", "8", "9", "10"], c: 2 },
    { q: "1 metr necha santimetr?", a: ["10", "50", "100", "1000"], c: 2 }
  ],

  medium: [
    { q: "12 × 12 = ?", a: ["124", "144", "154", "164"], c: 1 },
    { q: "√169 = ?", a: ["11", "12", "13", "14"], c: 2 },
    { q: "200 ning 25 foizi nechaga teng?", a: ["25", "40", "50", "75"], c: 2 },
    { q: "3x = 21. x ni toping.", a: ["6", "7", "8", "9"], c: 1 },
    { q: "2³ + 4 = ?", a: ["10", "12", "14", "16"], c: 1 },
    { q: "15² = ?", a: ["125", "200", "225", "250"], c: 2 },
    { q: "1/2 + 1/4 = ?", a: ["1/4", "2/4", "3/4", "1"], c: 2 },
    { q: "Uchburchak burchaklari yig‘indisi?", a: ["90°", "180°", "270°", "360°"], c: 1 },
    { q: "5x − 10 = 15. x = ?", a: ["3", "4", "5", "6"], c: 2 },
    { q: "√225 = ?", a: ["12", "13", "14", "15"], c: 3 }
  ],

  hard: [
    { q: "x² = 49 bo‘lsa, musbat x nechaga teng?", a: ["5", "6", "7", "8"], c: 2 },
    { q: "(a + b)² formulasi qaysi?", a: ["a²+b²", "a²+2ab+b²", "a²−b²", "2a+2b"], c: 1 },
    { q: "2x + 7 = 19. x = ?", a: ["5", "6", "7", "8"], c: 1 },
    { q: "144 ning kvadrat ildizi?", a: ["10", "11", "12", "13"], c: 2 },
    { q: "3⁴ = ?", a: ["27", "54", "81", "108"], c: 2 },
    { q: "Agar y = 2x + 1 va x = 4 bo‘lsa, y = ?", a: ["7", "8", "9", "10"], c: 2 },
    { q: "2, 4, 8, 16, ... keyingi son?", a: ["20", "24", "30", "32"], c: 3 },
    { q: "360° ning 1/4 qismi?", a: ["45°", "60°", "90°", "120°"], c: 2 },
    { q: "5! (5 faktorial) nechaga teng?", a: ["25", "60", "100", "120"], c: 3 },
    { q: "x/4 = 9 bo‘lsa, x = ?", a: ["13", "27", "36", "45"], c: 2 }
  ]
};

let activeQuestions = [];
let questionIndex = 0;
let score = 0;
let answered = false;

const levelBox = document.getElementById("levelBox");
const quizBox = document.getElementById("quizBox");
const finishBox = document.getElementById("finishBox");
const answersBox = document.getElementById("answers");

document.querySelectorAll(".level-btn").forEach(button => {
  button.addEventListener("click", () => startTest(button.dataset.level));
});

function startTest(level) {
  activeQuestions = [...questionBank[level]];
  questionIndex = 0;
  score = 0;

  levelBox.classList.add("hidden");
  finishBox.classList.add("hidden");
  quizBox.classList.remove("hidden");

  showQuestion();
}

function showQuestion() {
  answered = false;
  const item = activeQuestions[questionIndex];

  document.getElementById("questionNumber").textContent =
    `Savol ${questionIndex + 1}/${activeQuestions.length}`;

  document.getElementById("quizScore").textContent = `Ball: ${score}`;
  document.getElementById("question").textContent = item.q;
  document.getElementById("progressBar").style.width =
    `${(questionIndex / activeQuestions.length) * 100}%`;

  document.getElementById("answerResult").textContent = "";
  document.getElementById("nextBtn").disabled = true;
  document.getElementById("nextBtn").textContent =
    questionIndex === activeQuestions.length - 1 ? "Natijani ko‘rish" : "Keyingi savol";

  answersBox.innerHTML = "";

  item.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.textContent = answer;

    button.addEventListener("click", () => chooseAnswer(index, button));
    answersBox.appendChild(button);
  });
}

function chooseAnswer(selectedIndex, selectedButton) {
  if (answered) return;
  answered = true;

  const item = activeQuestions[questionIndex];
  const allButtons = answersBox.querySelectorAll("button");

  allButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.c) button.classList.add("correct");
  });

  if (selectedIndex === item.c) {
    score++;
    document.getElementById("answerResult").textContent = "To‘g‘ri javob! Ajoyib!";
    document.getElementById("answerResult").style.color = "green";
  } else {
    selectedButton.classList.add("wrong");
    document.getElementById("answerResult").textContent = "Noto‘g‘ri. To‘g‘ri javob yashil rangda.";
    document.getElementById("answerResult").style.color = "#d04444";
  }

  document.getElementById("quizScore").textContent = `Ball: ${score}`;
  document.getElementById("nextBtn").disabled = false;
}

document.getElementById("nextBtn").addEventListener("click", () => {
  questionIndex++;

  if (questionIndex < activeQuestions.length) {
    showQuestion();
  } else {
    finishTest();
  }
});

function finishTest() {
  quizBox.classList.add("hidden");
  finishBox.classList.remove("hidden");

  document.getElementById("progressBar").style.width = "100%";
  document.getElementById("finalScore").textContent =
    `Siz ${activeQuestions.length} ta savoldan ${score} tasiga to‘g‘ri javob berdingiz.`;

  let message = score >= 8
    ? "Ajoyib natija! Barakalla!"
    : score >= 5
      ? "Yaxshi! Yana mashq qiling."
      : "Harakat qilishda davom eting!";

  document.getElementById("finalMessage").textContent = message;

  if (currentUser && score > (currentUser.bestScore || 0)) {
    currentUser.bestScore = score;
    users = users.map(user =>
      user.email === currentUser.email ? currentUser : user
    );
    saveUsers();
    localStorage.setItem("mathCurrentUser", JSON.stringify(currentUser));
    updateAccount();
  }
}

document.getElementById("retryBtn").addEventListener("click", () => {
  finishBox.classList.add("hidden");
  levelBox.classList.remove("hidden");
});

// ADMIN PANEL
// Bu faqat o‘quv loyihasi uchun demo kirish.
const DEMO_ADMIN_EMAIL = "admin@mathpro.uz";
const DEMO_ADMIN_PASSWORD = "Admin123!";

document.getElementById("adminLoginBtn").addEventListener("click", () => {
  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;
  const message = document.getElementById("adminMessage");

  if (email === DEMO_ADMIN_EMAIL && password === DEMO_ADMIN_PASSWORD) {
    message.textContent = "";
    document.getElementById("adminLogin").classList.add("hidden");
    document.getElementById("adminPanel").classList.remove("hidden");
    renderUsers();
  } else {
    message.textContent = "Admin email yoki parol noto‘g‘ri!";
  }
});

function renderUsers() {
  const list = document.getElementById("userList");
  list.innerHTML = "";

  if (users.length === 0) {
    list.textContent = "Hozircha foydalanuvchilar yo‘q.";
    return;
  }

  users.forEach(user => {
    const row = document.createElement("div");
    row.className = "user-row";

    const info = document.createElement("span");
    info.textContent = `${user.name} — ${user.email}`;

    const removeButton = document.createElement("button");
    removeButton.className = "delete-btn";
    removeButton.textContent = "O‘chirish";

    removeButton.addEventListener("click", () => {
      users = users.filter(item => item.email !== user.email);
      saveUsers();

      if (currentUser?.email === user.email) {
        currentUser = null;
        localStorage.removeItem("mathCurrentUser");
        updateAccount();
      }

      renderUsers();
    });

    row.append(info, removeButton);
    list.appendChild(row);
  });
}

