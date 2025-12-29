/*************************
 * USUARIOS / LOGIN
 *************************/

// Cargar usuarios registrados o crear uno por defecto
let usersLogin = JSON.parse(localStorage.getItem("users")) || [
  { user: "admin", pass: "1234" }
];

// REGISTRO
function register() {
  const u = document.getElementById("newUser").value;
  const p = document.getElementById("newPass").value;
  const msg = document.getElementById("msg");

  if (!u || !p) {
    msg.style.color = "red";
    msg.innerText = "Completa todos los campos";
    return;
  }

  const exists = usersLogin.find(x => x.user === u);
  if (exists) {
    msg.style.color = "red";
    msg.innerText = "El usuario ya existe";
    return;
  }

  usersLogin.push({ user: u, pass: p });
  localStorage.setItem("users", JSON.stringify(usersLogin));

  msg.style.color = "green";
  msg.innerText = "Registro exitoso ✔";

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
}

// LOGIN
function login() {
  const u = document.getElementById("user").value;
  const p = document.getElementById("pass").value;
  const error = document.getElementById("error");

  let usersLogin = JSON.parse(localStorage.getItem("users")) || [];

  const valid = usersLogin.find(
    x => x.user === u && x.pass === p
  );

  if (valid) {
    localStorage.setItem("user", u);
    window.location.href = "index.html";
  } else {
    error.innerText = "Usuario o contraseña incorrectos";
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

/*************************
 * APP DE CITAS
 *************************/

// Perfiles simulados
const usersDating = [
  {
    name: "Ana",
    age: 25,
    photo: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "María",
    age: 28,
    photo: "https://randomuser.me/api/portraits/women/65.jpg"
  },
  {
    name: "Laura",
    age: 23,
    photo: "https://randomuser.me/api/portraits/women/12.jpg"
  }
];

let indexDating = 0;

// Mostrar perfil
function showUser() {
  if (!document.getElementById("name")) return;

  document.getElementById("name").innerText =
    usersDating[indexDating].name;

  document.getElementById("age").innerText =
    usersDating[indexDating].age + " años";

  document.getElementById("photo").src =
    usersDating[indexDating].photo;
}

// LIKE
function like() {
  alert("❤️ Te gusta " + usersDating[indexDating].name);
  nextUser();
}

// DISLIKE
function dislike() {
  alert("❌ No te gusta " + usersDating[indexDating].name);
  nextUser();
}

// Pasar al siguiente perfil
function nextUser() {
  indexDating++;

  if (indexDating >= usersDating.length) {
    alert("No hay más perfiles");
    indexDating = 0;
  }

  showUser();
}

// Inicializar
showUser();
