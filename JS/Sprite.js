const gravity = 0.7;

//Creation d'une CLASS pour personnage ayant deux parametres
class sprite{
    constructor(positionX, positionY, imgSRC, scale = 1, frame = 1, offsetX = 0, offsetY = 0){
        this.positionX = positionX;
        this.positionY = positionY;
        this.height = 150;
        this.width = 50;   
        this.image = new Image();
        this.image.src = imgSRC;
        this.scale = scale
        this.frameMax = frame;
        this.frameCurrent = 0
        this.frameEllapsed = 0;
        this.frameHold = 9;
        this.offsetX = offsetX;
        this.offsetY = offsetY;
    }

    draw(){
        C.drawImage(
            this.image,
            this.frameCurrent * (this.image.width / this.frameMax),
            0,
            this.image.width / this.frameMax,
            this.image.height,
            this.positionX - this.offsetX, 
            this.positionY - this.offsetY, 
            (this.image.width / this.frameMax) * this.scale, 
            this.image.height * this.scale
        )
    }

    mouvementAnimate()
    {
        this.frameEllapsed++;
        if(this.frameEllapsed % this.frameHold === 0)
        {
            if(this.frameCurrent < this.frameMax -1 ){
                this.frameCurrent++;
            }else{
                this.frameCurrent = 0;
            }
        }
    }

    // Mise a jour de la positionY de chaque personnage 
    update(){
        this.draw();
        this.mouvementAnimate();
    }
}