const canvas = document.querySelector('canvas');
const C = canvas.getContext('2d');
canvas.width = 1200;
canvas.height = 540;

var VieEnemy = document.getElementById("health-enemi");//Recuperation de la vie ENEMY
var TailleVieEnemy = parseInt(window.getComputedStyle(VieEnemy).getPropertyValue("width")) + 2;

var ViePlayer = document.getElementById("health-player");//Recuperation de la vie PLAYER
var TailleViePlayer = parseInt(window.getComputedStyle(ViePlayer).getPropertyValue("width")) + 2;
// console.log(TailleVieEnemy)
C.fillRect(0,0, canvas.width, canvas.height);

//Configuration du TIMER
let Chrono = 99 + 1;

//Fond Ecran
var src = '../tn_temple.jpeg';
const background = new sprite(0,0, src,1,1);

//Shop
const Shop = new sprite(600,75, '../Image/shop_anim.png', 2.8, 6)

// Creation du jouer
var img_player = '../Warrior/Idle.png';
var player = new Fighter({
    positionX :0,
    positionY :215,
    VelocityX: 0,
    VelocityY :0,
    color :'#dc2545',
    health :TailleViePlayer,
    blocHealth :ViePlayer,
    imgSRC :img_player,
    scale :1.8,
    frame :6,
    offsetX :70,
    offsetY :-78,
    sprites : {
        Idle :{
            ImgSRC : '../Warrior/Idle.png',
            FrameMax :6
        },
        Run :{
            ImgSRC : '../Warrior/Run.png',
            FrameMax : 8
        },
        TakeHit :{
            ImgSRC : '../Warrior/Hit.png',
            FrameMax : 3
        },
        Jump :{
            ImgSRC : '../Warrior/Jump.png',
            FrameMax : 2
        },
        Fall :{
            ImgSRC : '../Warrior/Fall.png',
            FrameMax : 2
        },
        Death :{
            ImgSRC : '../Warrior/Death.png',
            FrameMax : 9
        },
        Attack1 :{
            ImgSRC : '../Warrior/Attack1.png',
            FrameMax : 4
        },
        Attack2 :{
            ImgSRC : '../Warrior/Attack2.png',
            FrameMax : 4
        }
    },
    attackBox: {
        offsetX :60,
        offsetY :100,
        width : 90,
        height :50
    }
});
player.draw();

//Creation de l'enemi
var img_enemy = '../Enemy/Idle.png';
var enemi = new Fighter({
    positionX :1020,
    positionY :225,
    VelocityX :0,
    VelocityY :0, 
    color: '#007bff', 
    health :TailleVieEnemy,
    blocHealth :VieEnemy,
    imgSRC :img_enemy,
    scale :2.8,
    frame :4,
    offsetX :180,
    offsetY :56,
    sprites : {
        Idle :{
            ImgSRC : '../Enemy/Idle.png',
            FrameMax :4
        },
        Run :{
            ImgSRC : '../Enemy/Run_reverse.png',
            FrameMax : 8
        },
        TakeHit :{
            ImgSRC : '../Enemy/TakeHit.png',
            FrameMax : 3
        },
        Jump :{
            ImgSRC : '../Enemy/Jump_reverse.png',
            FrameMax : 2
        },
        Fall :{
            ImgSRC : '../Enemy/Fall.png',
            FrameMax : 2
        },
        Death :{
            ImgSRC : '../Enemy/Death.png',
            FrameMax : 7
        },
        Attack1 :{
            ImgSRC : '../Enemy/Attack1_reverse.png',
            FrameMax : 4
        },
        Attack2 :{
            ImgSRC : '../Enemy/Attack2_reverse.png',
            FrameMax : 4
        }
    },
    attackBox: {
        offsetX :0,
        offsetY :100,
        width : 90,
        height :50
    }
    
});
enemi.draw();

function VerifieVictoire(player, enemi, timerID){
    clearTimeout(timerID);
    document.getElementById("Resultat").style=`display:flex`;
    if(player.health === enemi.health){
        document.getElementById("Resultat").innerHTML = "Match nul";
    }
    else if(player.health > enemi.health){
        document.getElementById("Resultat").innerHTML = "Joueur 1 a gagné cette partie";
    }
    else{
        document.getElementById("Resultat").innerHTML = "Joueur 2 a gagné cette partie";
    }
}

let timerID;
function decompte(){
    if(Chrono > 0){
        timerID = setTimeout(decompte, 1000);
        Chrono--;
        document.getElementById("Chrono").innerHTML = Chrono;
    }

    //Verifier si il y a match nul quand le chrono sera 0
    if(Chrono === 0){
        VerifieVictoire(player, enemi, timerID);
    }
}
decompte();

const keys = {
    a: {
        pressed:false
    },
    d: {
        pressed:false
    },
    w: {
        pressed:false
    },
    g: {
        pressed:false
    },
    h: {
        pressed:false
    },
    ArrowLeft: {
        pressed : false
    },
    ArrowRight: {
        pressed : false
    },
    ArrowUp: {
        pressed : false
    }
}

function rectangleColission({rectangle1, rectangle2}){
    return(
        rectangle1.attackBox.AttPositionX + rectangle1.attackBox.width  >= rectangle2.positionX && rectangle1.attackBox.AttPositionX + rectangle1.attackBox.width <= rectangle2.positionX + rectangle2.width && rectangle1.attackBox.AttPositionY + rectangle1.attackBox.height >= rectangle2.positionY && rectangle1.attackBox.AttPositionY + rectangle1.attackBox.height <= rectangle2.positionY + rectangle2.height
    )
}

function animate()
{
    window.requestAnimationFrame(animate);
    C.fillStyle = 'black';
    C.fillRect(0, 0, canvas.width, canvas.height);
    background.update();
    Shop.update();
    player.update();
    enemi.update();

    player.VelocityX = 0;
    enemi.VelocityX = 0;

    //Accorder la permission d'attaquer et de se deplacer tant que la vie et le chrono sont encours
    if(Chrono > 0 && enemi.health > 0 && player.health > 0){
        //Detection d'une colission pour PLAYER er quand ENEMY est touchee
        if(rectangleColission({
            rectangle1 : player,
            rectangle2 : enemi
        }) && player.IsAttacking && player.frameCurrent === 3){
            player.IsAttacking = false;
            enemi.TakeHit();
            enemi.blocHealth.style.width = enemi.health+'px';
        }

        //Player rater la cible
        if(player.IsAttacking && player.frameCurrent === 3){
            player.IsAttacking = false;
        }
        //Detection d'une colission pour ENEMI et quand PLAYER est touchee
        if(rectangleColission({
            rectangle1 : player,
            rectangle2 : enemi
        }) && enemi.IsAttacking && enemi.frameCurrent === 2)
        {
            enemi.IsAttacking = false;
            player.TakeHit();
            player.blocHealth.style.width = player.health+'px';
        } 
        //ENEMY rater la cible
        if(enemi.IsAttacking && enemi.frameCurrent === 2){
            enemi.IsAttacking = false;
        }

        //Mouvement jouer 1 DROIT VERS GAUCHE
        if(keys.a.pressed && player.lastkey === 'a'){
            player.VelocityX = -5;
            player.switchSprite('Run');
        }
        else if(keys.d.pressed && player.lastkey === 'd'){
            player.VelocityX = 5;
            player.switchSprite('Run');
        }
        else{
            //Position de depar PLAYER
            player.switchSprite('Idle');
        }
        
        //Jump Player
        if(keys.w.pressed && player.lastkey === 'w' && player.VelocityY < 0)
        {
            player.switchSprite('Jump');
        }
        else if(player.VelocityY > 0){
            player.switchSprite('Fall');
        }

        //Mouvement enemi DROIT VERS FAUCHE
        if(keys.ArrowLeft.pressed && enemi.lastkey === 'ArrowLeft'){
            enemi.VelocityX = -5;
            enemi.switchSprite('Run');
        }
        else if(keys.ArrowRight.pressed && enemi.lastkey === 'ArrowRight'){
            enemi.VelocityX = 5;
            enemi.switchSprite('Run');
        }else{
            enemi.switchSprite('Idle');
        }

        //Jump enemi
        if(keys.ArrowUp.pressed && enemi.lastkey === 'ArrowUp' && enemi.VelocityY < 0)
        {
            enemi.switchSprite('Jump');
        }
        else if(enemi.VelocityY > 0){
            enemi.switchSprite('Fall');
        }
    }
    
    if(player.health <= 0){
        VerifieVictoire(player, enemi, timerID);
        player.switchSprite('Death');
        enemi.IsAttacking = false;
        enemi.switchSprite('Idle')
    }

    
    if(enemi.health <= 0){
        VerifieVictoire(enemi, enemi, timerID);
        player.IsAttacking = false;
        enemi.switchSprite('Death');
        player.switchSprite('Idle')
    }

    //Verifie si un de personnage est mort
    if(enemi.health <= 0 || player.health <= 0)
    {
        VerifieVictoire(player, enemi, timerID);
    }
}
animate();

//Cette methode recuperer un symbole ou lettre du clavier sur lequel on a cliquer
//On peut aussi recuperer directement une propriete de cette methode ex: event.key
//Permet de recuperer uniquement la lettre ou le symbole saisi
//ceux deux methodes d'autoriser un long deplacement lors du maintient d'une touche du clavier

window.addEventListener('keydown', (event) =>{ 
    switch (event.key){
        //Players mouvement
        case 'd':
            keys.d.pressed = true;
            player.lastkey = 'd';
        break;
        case 'a':
            keys.a.pressed = true;
            player.lastkey = 'a';
        break;
        case 'w':
            keys.w.pressed = true;
            player.lastkey = 'w';
            player.VelocityY = -17;
        break;
        case 'g'://Attack1 player
            player.attack('Attack1');
        break
        case 'h'://Attack2 player
            player.attack('Attack2');
        break

        //Enemy mouvement
        case 'ArrowRight':
            keys.ArrowRight.pressed = true;
            enemi.lastkey = 'ArrowRight';
        break;
        case 'ArrowLeft':
            keys.ArrowLeft.pressed = true;
            enemi.lastkey = 'ArrowLeft';
        break;
        case 'ArrowUp':
            keys.ArrowUp.pressed = true;
            enemi.lastkey = 'ArrowUp';
            enemi.VelocityY = -17;
        break;
        case 'p'://Attack 1 Enemy
            enemi.attack('Attack1');
        break
        case 'l'://Attack 2 Enemy
            enemi.attack('Attack2');
        break
    }
})

window.addEventListener('keyup', (event) =>{ 
    switch (event.key){
        //Player mouvement
        case 'd':
            keys.d.pressed = false;
        break;
        case 'a':
            keys.a.pressed = false;
        break;
        case 'w':
            keys.w.pressed = false;
        break;

        //Enemy mouvement
        case 'ArrowRight':
            keys.ArrowRight.pressed = false;
        break;
        case 'ArrowLeft':
            keys.ArrowLeft.pressed = false;
        break;
        case 'ArrowUp':
            keys.ArrowUp.pressed = false;
        break;
    }
})

