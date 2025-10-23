const modal = document.getElementById("modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const consentForm = document.getElementById("consent-form");
const modalText = document.getElementById("modal-text");
const declineBtn = document.getElementById("decline-btn");
const modalChoiceBtn = document.getElementById("modal-choice-btns")

setTimeout(function () {
  modal.style.display = "inline";
}, 1500);

declineBtn.addEventListener("mouseenter", function(){
  modalChoiceBtn.classList.toggle("reverse") 
})

modalCloseBtn.addEventListener("click", function () {
  modal.style.display = "none";
});

consentForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const consentFormData = new FormData(consentForm);
  const fullName = consentFormData.get("fullName");

  modalText.innerHTML = `<div class="modal-inner-loading">
   <img src="images/loading.svg" class="loading">
   <p id="upload-text">
   uploading your data to the dark web...
   </p>
</div>`;

  setTimeout(function () {
    document.getElementById("upload-text").textContent = "Making a sale...";
  }, 1500);

  setTimeout(function () {
    document.getElementById("modal-inner").innerHTML = `
 <h2>Thanks <span class="modal-display-name">${fullName}</span>, you sucker!</h2>
    <p>
    We just sold the rights to your eternal soul.
    </p>
    <div class="idiot-gif">
    <img src="/pirate.gif" alt="pirate laughing">
    </div>`;
    modalCloseBtn.disabled = false;
  }, 3000);
});

// scope:

// global scope
// let name = "arun";
// let users = ["arun", "john"];

// let sports = "cricket";

// the code which is inside the function comes under function scope or block scope
// function print() {
//   console.log(name);
//   let game = "fifa";
// }

// print();

// if (name === "arun") {
//   console.log("yes");
//   console.log(name);
//   console.log(game);
// }

// console.log(game);
