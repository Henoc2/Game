//Creation d'une CLASS pour personnage ayant deux parametres
class Fighter extends sprite{
    constructor({positionX, positionY, VelocityX, VelocityY,color, health,blocHealth, imgSRC, scale = 1, frame = 1, offsetX = 0, offsetY = 0, sprites, 
        attackBox = {offsetX, offsetY, width: undefined, height: undefined}
    }){
        super(
            positionX, 
            positionY,
            imgSRC, 
            scale, 
            frame,
            offsetX,
            offsetY
        )
        this.VelocityX = VelocityX;
        this.VelocityY = VelocityY;
        this.height = 150;
        this.width = 50;
        this.color = color;
        this.lastKey;
        this.attackBox = {
            AttPositionX : this.positionX,
            AttPositionY : this.positionY,
            width : attackBox.width,
            height : attackBox.height,
            offsetX : attackBox.offsetX,
            offsetY : attackBox.offsetY
        }
        this.IsAttacking;
        this.health = health;
        this.blocHealth = blocHealth;

        //Propriete de la CLASS SPRITE
        this.scale = scale;
        this.frameMax = frame;
        this.frameCurrent = 0
        this.frameEllapsed = 0;
        this.frameHold = 5;
        this.sprites = sprites;
        this.dead = false;

        for (const sprite in this.sprites){
            sprites[sprite].image = new Image();
            sprites[sprite].image.src = sprites[sprite].ImgSRC
        }
    }
    
    //Activation des attaques
    attack(attack = 'Attack1'){
        this.switchSprite(attack);
        this.IsAttacking = true;
    }

    TakeHit(){
        this.health -= 20;
        if(this.health <= 0){
            this.switchSprite('Death')
        }else{
            this.switchSprite('TakeHit')
        }
    }

    // Mise a jour de la positionY de chaque personnage 
    update(){
        this.draw();
        if(!this.dead)  this.mouvementAnimate();//Mouvement continu du player

        //Attaque Boxes
        this.attackBox.AttPositionX = this.positionX + this.attackBox.offsetX;
        this.attackBox.AttPositionY = this.positionY + this.attackBox.offsetY;

        this.positionX += this.VelocityX;
        this.positionY += this.VelocityY;

        //Gravity function
        if(this.positionY + this.VelocityY + this.height >= canvas.height - 170){
            this.VelocityY = 0;
            this.positionY = 220;
        }else{
            this.VelocityY += gravity;
        }
    }

    switchSprite(sprites){
        //Animation lors d'un attaque
        if(this.image === this.sprites.Attack1.image && 
            this.frameCurrent < this.sprites.Attack1.FrameMax -1 ||
            this.image === this.sprites.Attack2.image && 
            this.frameCurrent < this.sprites.Attack2.FrameMax -1) return
        
        //Animation lors d'un coup recu
        if(this.image === this.sprites.TakeHit.image && 
            this.frameCurrent < this.sprites.TakeHit.FrameMax -1) return
        
        //Animation quand un personnage est mort
        if(this.image === this.sprites.Death.image) {
            if(this.frameCurrent === this.sprites.Death.FrameMax - 1)
            this.dead = true
            return}

        switch (sprites){
            case 'Idle':
                if(this.image !== this.sprites.Idle.image){
                    this.image = this.sprites.Idle.image
                    this.frameMax = this.sprites.Idle.FrameMax
                    this.frameCurrent = 0;
                }
            break;
            case 'Run':
                if(this.image !== this.sprites.Run.image){
                    this.image = this.sprites.Run.image
                    this.frameMax = this.sprites.Run.FrameMax
                    this.frameCurrent = 0;
                }
            break;
            case 'TakeHit':
                if(this.image !== this.sprites.TakeHit.image){
                    this.image = this.sprites.TakeHit.image
                    this.frameMax = this.sprites.TakeHit.FrameMax
                    this.frameCurrent = 0;
                }
            break;
            case 'Jump':
                if(this.image !== this.sprites.Jump.image){
                    this.image = this.sprites.Jump.image
                    this.frameMax = this.sprites.Jump.FrameMax
                    this.frameCurrent = 0;
                }
            break
            case 'Fall':
                if(this.image !== this.sprites.Fall.image){
                    this.image = this.sprites.Fall.image
                    this.frameMax = this.sprites.Fall.FrameMax
                    this.frameCurrent = 0;
                }
            break;
            case 'Death':
                if(this.image !== this.sprites.Death.image){
                    this.image = this.sprites.Death.image
                    this.frameMax = this.sprites.Death.FrameMax
                    this.frameCurrent = 0;
                }
            break;
            case 'Attack1':
                if(this.image !== this.sprites.Attack1.image){
                    this.image = this.sprites.Attack1.image
                    this.frameMax = this.sprites.Attack1.FrameMax
                    this.frameCurrent = 0;
                }
            break;
            case 'Attack2':
                if(this.image !== this.sprites.Attack2.image){
                    this.image = this.sprites.Attack2.image
                    this.frameMax = this.sprites.Attack2.FrameMax
                    this.frameCurrent = 0;
                }
            break;
        }
    }
}