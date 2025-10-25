let personnage = document.getElementById("ninja");
let arme = document.getElementById("arme");
let enemi = document.getElementById("adversaire");
// let mouvement = document.querySelector('.bouger');

function sauter()
{
    if(personnage.classList != 'sauter')
    {
        personnage.classList.add('sauter');
    }
    setTimeout(function(){
       personnage.classList.remove('sauter');
    }, 700)
}
function tirer()
{
    if(arme.classList != 'tirer')
    {
        arme.classList.add('tirer');
    }
    setTimeout(function(){
        arme.classList.remove('tirer');
    }, 1720)
}

// Verifier l'obstacle touche le ninja 

 var verification = setInterval(function(){
    var persoTop = parseInt(window.getComputedStyle(personnage).getPropertyValue("top"));
    var adverLeft = parseInt(window.getComputedStyle(enemi).getPropertyValue("left"));
    // alert(adverLeft);
    if(adverLeft < 9 && adverLeft > -15 && persoTop >= 220)
    {
        enemi.style.animation = "none";
        alert("Vous avez perdu");
    }
 },1)

//Verifier l'obstacle touche le ninja 

//  var verification_Fire = setInterval(function(){
//     var armeFire = parseInt(window.getComputedStyle(arme).getPropertyValue("left"));
//     var adverLeft = parseInt(window.getComputedStyle(enemi).getPropertyValue("left"));
    
//     //Verifier l'ecart de position entre enemi et le tir

//     const diff = adverLeft - armeFire;
//     // alert(diff);
//     if(diff <= -12 && diff >= -35)
//     {
//         alert("Vous avez tuer le chevalier");
//         enemi.classList.add('destroy');
//         enemi.style.animation = "none";
//     }
//     enemi.style.animation = " bouger 2.5s infinite ease-in ";
//  },1)