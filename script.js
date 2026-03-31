function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (username === "sakhaall333@gmail.com" && password === "12345") {
    message.style.color = "green";
    message.innerText = "Login berhasil!";

  } else {
    message.style.color = "red";
    message.innerText = "Username atau password salah!";
  }
}