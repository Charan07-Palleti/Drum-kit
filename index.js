//detecting mouse press
var numberofDrumButtons = document.querySelectorAll(".drum").length;

for(var i =0; i<numberofDrumButtons; i++){
    document.querySelectorAll(".drum")[i].addEventListener("click", function (){
        var buttonHTML = this.innerHTML
        makesound(buttonHTML);
        animation(buttonHTML);
    });
}
//detecting keyboard press
document.addEventListener("keydown",  (event) =>{
    
    makesound(event.key);

    animation(event.key);
    
});



//var audio = new Audio('sounds/tom-1.mp3')
//audio.play();

function makesound(key){
    switch (key) {
       
        case "w":
        var tom1 = new Audio("sounds/tom-1.mp3");
        tom1.play();
            break;
        case "a":
        var tom2 = new Audio("sounds/tom-2.mp3");
        tom2.play();
            break;
        case "s":
        var tom3 = new Audio("sounds/tom-3.mp3");
        tom3.play();
            break;
        case "d":
        var tom4 = new Audio("sounds/tom-4.mp3");
        tom4.play();
            break;
        case "j":
        var snare = new Audio("sounds/snare.mp3");
        snare.play();
            break;
        case "k":
        var crash = new Audio("sounds/crash.mp3");
        crash.play();
            break;
        case "l":
        var kick = new Audio("sounds/kick-bass.mp3");
        kick.play();
            break;
        
    
    
        default:console.log(buttonHTML)
            break;
    }}

function animation(currentkey) {
  var activationButton = document.querySelector("." + currentkey);

  if (activationButton) { // check if the button exists
    activationButton.classList.add("pressed");

    setTimeout(function () {
      activationButton.classList.remove("pressed");
    }, 50);
  }
}
