const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");

const generateBtn = document.getElementById("generateBtn");
const saveBtn = document.getElementById("saveBtn");

const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const labelInput = document.getElementById("labelInput");
const savedPasswords = document.getElementById("savedPasswords");

const searchInput = document.getElementById("searchInput");

const message = document.getElementById("message");

const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+{}[]<>?/";



lengthSlider.addEventListener("input", () => {
  lengthValue.innerText = lengthSlider.value;
});

copyBtn.addEventListener("click", async () => {

  if (!passwordInput.value) {

    showMessage(
      "Generate a password first.",
      "#ef4444"
    );

    return;
  }

  await navigator.clipboard.writeText(
    passwordInput.value
  );

  showMessage(
    "Password copied successfully.",
    "#22c55e"
  );

});

function showMessage(text, color) {
  message.innerText = text;
  message.style.color = color;

  setTimeout(() => {
    message.innerText = "";
  }, 3000);
}

function generatePassword() {

  let characters = "";

  if (uppercase.checked) characters += upperChars;
  if (lowercase.checked) characters += lowerChars;
  if (numbers.checked) characters += numberChars;
  if (symbols.checked) characters += symbolChars;

  if (characters === "") {
    showMessage(
      "Please select at least one option.",
      "#ef4444"
    );
    return;
  }

  const passwordLength = Number(lengthSlider.value);

  if (passwordLength < 4 || passwordLength > 50) {
    showMessage(
      "Password length must be between 4 and 50.",
      "#ef4444"
    );
    return;
  }

  let generatedPassword = "";

  for (let i = 0; i < passwordLength; i++) {

    const randomIndex =
      Math.floor(Math.random() * characters.length);

    generatedPassword += characters[randomIndex];
  }

  passwordInput.value = generatedPassword;

  checkStrength(generatedPassword);
}

function checkStrength(password) {

  let score = 0;

  if (password.length >= 8) score++;

  if (/[A-Z]/.test(password)) score++;

  if (/[a-z]/.test(password)) score++;

  if (/[0-9]/.test(password)) score++;

  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) {

    strengthText.innerText = "Weak";

    strengthBar.style.width = "33%";
    strengthBar.style.background = "#ef4444";

  }

  else if (score <= 4) {

    strengthText.innerText = "Medium";

    strengthBar.style.width = "66%";
    strengthBar.style.background = "#facc15";

  }

  else {

    strengthText.innerText = "Strong";

    strengthBar.style.width = "100%";
    strengthBar.style.background = "#22c55e";

  }

}

copyBtn.addEventListener("click", async () => {

  if (!passwordInput.value) {
    showMessage(
      "Generate a password first.",
      "#ef4444"
    );
    return;
  }

  await navigator.clipboard.writeText(
    passwordInput.value
  );

  showMessage(
    "Password copied successfully.",
    "#22c55e"
  );

});

function getStoredPasswords() {

  return JSON.parse(
    localStorage.getItem("passwords")
  ) || [];

}

function savePassword() {

  const password = passwordInput.value.trim();

  const label =
    labelInput.value.trim() || "General";

  if (!password) {

    showMessage(
      "Generate password before saving.",
      "#ef4444"
    );

    return;
  }

  const passwords = getStoredPasswords();

  const duplicate = passwords.some(
    item => item.password === password
  );

  if (duplicate) {

    showMessage(
      "Password already exists.",
      "#ef4444"
    );

    return;
  }

  const passwordData = {

    id: Date.now(),

    password,

    label,

    strength: strengthText.innerText,

    createdAt: new Date().toLocaleString()

  };

  passwords.unshift(passwordData);

  localStorage.setItem(
    "passwords",
    JSON.stringify(passwords)
  );

  labelInput.value = "";

  displayPasswords();

  showMessage(
    "Password saved successfully.",
    "#22c55e"
  );

}

function deletePassword(id) {

  let passwords = getStoredPasswords();

  passwords = passwords.filter(
    item => item.id !== id
  );

  localStorage.setItem(
    "passwords",
    JSON.stringify(passwords)
  );

  displayPasswords();

}

function displayPasswords() {

  const passwords = getStoredPasswords();

  const searchValue =
    searchInput.value.toLowerCase();

  savedPasswords.innerHTML = "";

  const filteredPasswords = passwords.filter(
    item =>

      item.password
      .toLowerCase()
      .includes(searchValue)

      ||

      item.label
      .toLowerCase()
      .includes(searchValue)
  );

  if (filteredPasswords.length === 0) {

    savedPasswords.innerHTML = `
      <p>No passwords found.</p>
    `;

    return;
  }

  filteredPasswords.forEach(item => {

    savedPasswords.innerHTML += `

      <div class="saved-password">

        <div class="saved-password-top">

          <h3>${item.label}</h3>

          <span>${item.strength}</span>

        </div>

        <p>${item.password}</p>

        <small>
          ${item.createdAt}
        </small>

        <br>

        <button
          class="delete-btn"
          onclick="deletePassword(${item.id})"
        >
          Delete
        </button>

      </div>

    `;
  });

}

generateBtn.addEventListener(
  "click",
  generatePassword
);

saveBtn.addEventListener(
  "click",
  savePassword
);

searchInput.addEventListener(
  "input",
  displayPasswords
);

displayPasswords();