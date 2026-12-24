const heading = document.querySelector("#heading");

const paragraph = document.querySelector(".description");

heading.textContent = "Hi, Argha";

paragraph.innerHTML = "I am learning <strong>DOM manipulation</strong>";

const buttons = document.querySelectorAll(".action");

buttons.forEach(function(button){
    console.log(button.textContent);
});

const message = document.querySelector("#message");
message.classList.add("highlight");
const toggleButton = document.getElementById("toggle");

toggleButton.addEventListener("click", function(){
    message.classList.toggle("highlight");
});

const textChangeButton = document.getElementById("change_text");

textChangeButton.addEventListener("click", function(){
    message.textContent = "You are becoming a JavaScript developer";
})