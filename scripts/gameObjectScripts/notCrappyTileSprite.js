//fake warp that doesnt do anything except look pretty.
class notCrappyTileSprite extends Phaser.GameObjects.Container{

    constructor(scene, xPos, yPos,tileW,spriteKey,numberOfTiles,depth,scrollFactor){

        //super() calls the constructor() from the parent class we are extending
        super(scene, xPos, yPos);

        //then we add new instance into the scene.
        scene.add.existing(this);
       
        //set current x whichi s the starting x of our container
        let currentX = 0;

        //container so we can acess each sprite that makes up the group.
        this.spriteArray = [];

        this.setDepth(depth);
        
        //for loop to create the sprites
        for(let counter = 0; counter < numberOfTiles;counter++){

            //make a sprite object in the scene current x for x y should be zero cause our sprites in the container. and the sprite key
            let tempSprite = scene.add.sprite(currentX, 0, spriteKey);

 

            //same with the scroll factor.
            if(scrollFactor !== undefined){
                tempSprite.setScrollFactor(scrollFactor);
            }

            //add the temp sprite to the container 
            this.add(tempSprite);

            //and the array so we can potentially animate it in the future.
            this.spriteArray.push(tempSprite);

            //increment the current x by adding the width of the sprite
            currentX = currentX + tileW;

            //if we are using dark lighting
            console.log("tempSprite: ",tempSprite);
            if(scene.lightingSystemActive === true){ 
                tempSprite.setPipeline('Light2D');
        
            }
        }    
        
    }

    createAnimation(){

    }


    
}