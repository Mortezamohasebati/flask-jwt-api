const registerButton = document.getElementById("register");
const loginButton = document.getElementById("login");
const container = document.getElementById("container");
const signupUsername = document.querySelector(".signup-username");
const signupEmail = document.querySelector(".signup-email");
const signupPassword = document.querySelector(".signup-password");
const signupBtn = document.querySelector(".signup-button");
const signinUsername = document.querySelector(".signin-username");
const signinPassword = document.querySelector(".signin-password");
const signinBtn = document.querySelector(".signin-button");
const baseUrl = "http://127.0.0.1:5000";

registerButton.addEventListener("click", () => {
  container.classList.add("right-panel-active");
  signupUsername.focus();
});

loginButton.addEventListener("click", () => {
  container.classList.remove("right-panel-active");
  signinUsername.focus();
});

const toastBoxHandler = (state, message) => {
  const toastElem = document.querySelector(".toast-box");
  const toastMessageElem = document.querySelector(".toast-box__message");
  const toastProgressBarElem = document.querySelector(
    ".toast-box__progress__bar",
  );

  toastMessageElem.textContent = message;
  if (state === "success") {
    toastElem.classList.remove("unsuccessful");
    toastElem.classList.add("successful");
  } else if (state === "unsuccess") {
    toastElem.classList.remove("successful");
    toastElem.classList.add("unsuccessful");
  }
  toastElem.classList.add("show");

  let step = 0;
  toastProgressBarElem.style.width = "0%";
  const intervalId = setInterval(() => {
    if (step >= 100) {
      clearInterval(intervalId);
      toastElem.classList.remove("show");
    }
    step++;
    toastProgressBarElem.style.width = `${step}%`;
  }, 40);
};

const clearInputs = () => {
  const inputs = document.querySelectorAll("input");
  inputs.forEach((input) => (input.value = ""));
};

signupBtn.addEventListener("click", async (event) => {
  event.preventDefault();
  const username = signupUsername.value.trim();
  const email = signupEmail.value.trim();
  const password = signupPassword.value.trim();
  if (username && email && password) {
    const newUserInfo = {
      username,
      email,
      password,
    };
    const response = await fetch(`${baseUrl}/users/new-user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUserInfo),
    });
    const { status } = await response.json();
    if (status === "successful") {
      toastBoxHandler("success", "You have successfully registered :)");
    } else if (status === "unsuccessful") {
      toastBoxHandler("unsuccess", "The inputs are invalid :(");
    }
  } else {
    toastBoxHandler("unsuccess", "Some inputs are empty!");
  }
  clearInputs();
});

signinBtn.addEventListener("click", async (event) => {
  event.preventDefault();
  const username = signinUsername.value.trim();
  const password = signinPassword.value.trim();
  if (username && password) {
    const response = await fetch(
      `${baseUrl}/users/auth?username=${username}&password=${password}`,
    );
    const { status } = await response.json();
    switch (status) {
      case "successful":
        toastBoxHandler("success", "You have successfully logged in :)");
        break;
      case "invalid_password":
        toastBoxHandler("unsuccess", "Your password is incorrect :(");
        break;
      case "invalid_username":
        toastBoxHandler("unsuccess", "Your username was not found!");
        break;
      case "empty_username":
        toastBoxHandler("unsuccess", "Some inputs are empty!");
    }
  } else {
    toastBoxHandler("unsuccess", "Some inputs are empty!");
  }
  clearInputs();
});
