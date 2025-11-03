let nameText=document.querySelector("#text");
let nameButton=document.querySelector("#nameButton");
let changeButton=document.querySelector("#changeButton");

nameButton.addEventListener("click", changeName);

function changeName(){
    nameText.innerHTML="Elizabeth";
}

changeButton.addEventListener("click", changeBack);
function changeBack(){
    nameText.innerHTML="Eli";
}