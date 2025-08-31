const savBtn = document.querySelector(".savbtn");
const msg = document.querySelector(".msg");

let action = () => {
  const fulName = document.querySelector("#nam").value;
  const email = document.querySelector("#em").value;
  const tel = document.querySelector("#tel").value;
  const country = document.querySelector("#con").value;
  const degree = document.querySelector("#degree").value;
  const semester = document.querySelector("#semester").value;
  const ID = document.querySelector("#std").value;
  const password = document.querySelector("#pass").value;

  //show message
  msg.style.opacity = "1";
  setTimeout(() => {
    msg.style.opacity = "0"; // hide after 5 sec
  }, 1000);

  //Show Output

  document.querySelector(".name-output").innerHTML = fulName;
  document.querySelector(".email-output").innerHTML = email;
  document.querySelector(".phone-output").innerHTML = tel;
  document.querySelector(".country-output").innerHTML = country;
  document.querySelector(".degree-output").innerHTML = degree;
  document.querySelector(".sem-output").innerHTML = semester;
  document.querySelector(".id-output").innerHTML = ID;
  document.querySelector(".pass-output").innerHTML = password;
};

savBtn.addEventListener("click", action);
