let gameoverThat = this;
class gameOver extends gameoverManager {

    constructor(){
        // scene settings
        super({key: 'gameOver',active: false,physics:{default:'arcade'}});
        
        this.newGame;
        //tileset map
        this.processMap;
        this.myMap;
        //enemy that beat player
        this.enemy;
        //game over display "cursed"
        this.gameOverSign;
        //try agian button 
        this.tryAgain;
        this.tryAgainX = 1200/2;
        this.tryAgainY = 645;

        this.sceneTextBoxX = 1200/2-15;
        this.sceneTextBoxY = 575;
        this.textboxScale = 0.51;

        //450,400
        this.gameoverSignX = 450;
        this.gameoverSignY = 425;
        this.gameoverSignScale = 1/6;

        this.tryAgainSpriteInActive = "tryAgianInActive";
        this.tryAgainSpriteActive = "tryAgianActive";

        //270,685
        this.mobileWX = 340;
        this.mobileWY = 645;

        //this.gameover
        this.replaceW = false;
        
        //function to acess other functions. should factor this out.
        this.allFunctions;
        //sets up camera object
        this.mycamera;
        //backround image
        this.backround;
        //default placement of enemy that defeated player in the scene.
        this.warpToX = 450;
        this.warpToY = 600;
        //array to hold player data.
        this.inventoryDataArray;
        //contains the player sex value
        this.playerSex;
        //contains default player location
        this.playerLocation = "";
        this.playerBestiaryData;
        this.playerSkillsData;
        this.playerSaveSlotData;
        //this.flagValues = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
        //enemy that defeated player string
        this.enemyThatDefeatedPlayer ="";

        this.choke = false;

        //value to store string of location the player was defeated
        this.gameoverLocation;
        //variable used to tell if dialogue should be interupted.
        this.dialogueInterupt = false;

        this.continue = false;


        //this.showTryAgain = true;
        
        }

        //loads sprites for game over.
        preload(){


            //call built in function to obtain gameover data. is the earliest location in which the data can be loaded.
            this.loadGameoverFile();

            //function to create a map of functions to preload the correct map needed based in the location string.
            this.preloadMapOfTileMaps();

            //console.log("this.mapOfTileMapsJSON[this.gameoverLocation](): ",this.mapOfTileMapsJSON);
            this.mapOfTileMapsJSON[this.gameoverLocation]();

            
            this.load.spritesheet("gameOverSignCursed" , "assets/gameover/gameover cursed.png" , {frameWidth: 720 , frameHeight: 300 });
            this.load.spritesheet("gameOverSignEaten" , "assets/gameover/gameover eaten.png" , {frameWidth: 720 , frameHeight: 300 });
            this.load.spritesheet("gameOverSignWolfFat" , "assets/gameover/gameover wolf fat.png" , {frameWidth: 720 , frameHeight: 300 });
            this.load.spritesheet("tryAgianSign" , "assets/gameover/try agian.png" , {frameWidth: 200 , frameHeight: 70 });

            this.load.tilemapTiledJSON("earie_cave_map" , "assets/tiledMap/LockWood/Cave_Tileset/Earie_Cave.json");
            this.load.image("cave_source_map" , "assets/tiledMap/LockWood/Cave_Tileset/Cave_Tileset.png");
      
            this.load.audioSprite('gameoverSFX','audio/used-audio/gameover-sounds/gameover-sounds.json',[
                "audio/used-audio/gameover-sounds/ponycillo-defeat.mp3"
              ]);

            this.load.audioSprite('blueSlimeSFX','audio/used-audio/blue-slime-sounds/blue-slime-sounds.json',[
                "audio/used-audio/blue-slime-sounds/blue-slime-sounds.mp3"
              ]);

            this.load.audioSprite('plapSFX','audio/used-audio/plap-sounds/plap-sounds.json',[
                "audio/used-audio/plap-sounds/plap.mp3"
              ]);

            /*this.load.scenePlugin({
                key: 'AnimatedTiles',
                url: 'lib/vendors/AnimatedTiles.js',
                sceneKey: 'AnimatedTiles'
            });*/

        }

        create(){

            this.showTryAgain = true;
            
            console.log("+++++++++++++++++++++++++++++++++++++");
            console.log("this.showTryAgain", this.showTryAgain);
            console.log("+++++++++++++++++++++++++++++++++++++");

            this.setUpPlayerControls();

            console.log("this.playersex: "+ this.playerSex);
            console.log("now in gameover scene");

            //creates map of function for preloads of different scenes
            this.preloadMapOfLocationPreloads();
            // if its a generic defeat then, 
           

            //small function to set up the tilemap level using the data provided.
            this.myMap = this.make.tilemap({ key:this.gameoverLocation});

            //creates a new level object which is used to display map. sends scene and mapdata
            this.processMap = new level(this,this.myMap); 

            //activates preload of correct type based on gameover location
            this.mapOfLocationPreloads[this.gameoverLocation]();

            console.log("loading gameover tileset: ", this.gameoverLocation);
            console.log("this.processMap: ",this.processMap);

            //this.KeyDisplay = new keyPrompts(this, 450, 500,'keyPrompts');
            //this.KeyDisplay.visible = false;
            
            //handles scene transition and fade out for scene transition
            this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {

                //console.log(`should be undefine ->emitter: forcedScheduling: ${controlKeyEmitter[controlKeyEvent.forcedScheduling]}`);

                //create a emmitter that listesns to forced scheduling
                //define a emitter so that the gameplay scene can check if the key is being used
                controlKeyEmitter.on(controlKeyEvent.forcedScheduling,(emitterCheck) =>{

                    //start next gameplay scene,
                    console.log("now Loading main scene:", this.playerLocation);
                    this.scene.start(this.playerLocation);

                    //tester to see if it activated or not
                    emitterCheck.activated = true;

                    //destroy this emmitter
                    console.log("emmitter should now be removed: ")
                    controlKeyEmitter.removeAllListeners(controlKeyEvent.forcedScheduling);
                    console.log(`emitter: forcedScheduling: ${controlKeyEmitter[controlKeyEvent.forcedScheduling]}`);

                });
                //launch the gameplay scenes.
                console.log("now stoping this scene",);
                console.log("now loading game ui",);

                //launch gamehud
                this.scene.launch('gameHud');

            })

            this.sceneTextBox.activateTitleScreenTextbox(
                this,//scene
                true,// is the text box visible?
                [],// sets profile array
                ""//text sent to the text box.
                );
            //sets up map of enemy preloads
            this.tryAgainSpriteInActive = "tryAgianInActive";
            this.tryAgainSpriteActive = "tryAgianActive";
            this.preloadMapOfEnemys();

            if(this.enemyThatDefeatedPlayer === null || this.enemyThatDefeatedPlayer === undefined || this.enemyThatDefeatedPlayer === 'generic'){
                console.log("this.enemyThatDefeatedPlayer: ",this.enemyThatDefeatedPlayer);
                this.mapOfEnemyPreloads['generic']();
                this.enemyThatDefeatedPlayer = 'generic';
                console.log("this.enemyThatDefeatedPlayer: ",this.enemyThatDefeatedPlayer);

                this.sceneTextBox.soundType = "lightPiano";
                this.sceneTextBox.textTint = 0x9d00e0;

            }else{
                console.log("this.enemyThatDefeatedPlayer: ",this.enemyThatDefeatedPlayer);
                console.log("this.mapOfEnemyPreloads: ",this.mapOfEnemyPreloads)
                this.mapOfEnemyPreloads[this.enemyThatDefeatedPlayer]();

                //set up textbox sound type.
                if(this.enemyThatDefeatedPlayer === "wolf_vore_1"){
                    this.sceneTextBox.soundType = "digest";
                    this.sceneTextBox.textTint = 0xffffff;
                }else if(this.defeatedTitle === 'eaten'){
                    this.sceneTextBox.soundType = "digest";
                    this.sceneTextBox.textTint = 0x80ff1e;
                }else{
                    this.sceneTextBox.soundType = "lightPiano";
                    this.sceneTextBox.textTint = 0x9d00e0;
                }

                //adds collider for enemy to the tileset
                this.physics.add.collider(this.processMap.layer1, this.enemy);
                this.physics.add.collider(this.processMap.layer1, this.npcGameover);

                //game over sign.
                this.gameOverSign = this.add.sprite(this.gameoverSignX,this.gameoverSignY,"gameOverSign");
                this.gameOverSign.setScale(this.gameoverSignScale);
                this.gameOverSign.setDepth(7);
                

                if(this.enemyThatDefeatedPlayer === "wolf_vore_1"){
                    this.gameOverSign.anims.play("gameoverTitleAnimationWolfFat").once('animationcomplete', () => {
                        this.gameOverSign.anims.play("gameoverTitleAnimationLoopWolfFat");
                        
                    });
                }else if(this.defeatedTitle === 'eaten'){
                    this.gameOverSign.anims.play("gameoverTitleAnimationEaten").once('animationcomplete', () => {
                        this.gameOverSign.anims.play("gameoverTitleAnimationLoopEaten");
                        
                    });
                }else{
                    this.gameOverSign.anims.play("gameoverTitleAnimationCursed").once('animationcomplete', () => {
                        this.gameOverSign.anims.play("gameoverTitleAnimationLoopCursed");
                        
                    });
                }

                 console.log("this.enemy: ", this.enemy);



            }
           
            //gets dialogue from 
            console.log(npcDialogue["gameover"][this.defeatedTitle]);
            if(npcDialogue["gameover"][this.defeatedTitle][this.enemyThatDefeatedPlayer] === null || npcDialogue["gameover"][this.defeatedTitle][this.enemyThatDefeatedPlayer] === undefined){
                this.dialogueFlag = "default";
            }else{
                this.dialogueFlag = this.enemyThatDefeatedPlayer;
            }
            
            //actiaves dialogue node with above specifications
            this.npcGameover.nodeHandler("gameover",this.defeatedTitle,this.dialogueFlag);
            console.log("this.defeatedTitle: ", this.defeatedTitle);
            console.log("this.dialogueFlag: ", this.dialogueFlag);

            //sets up camera to follow player.
            this.mycamera = this.cameras.main;
            
            this.mycamera.setBounds( 0, 0, this.myMap.widthInPixels, this.myMap.HeightInPixels);
            this.cameras.main.zoom = 3;
            //this.cameras.main.followOffset.set(-450,-100);
          
            this.mycamera.setScroll(-135, 70);
            this.mycamera.setRoundPixels(true);
            console.log("this.mycamera: ",this.mycamera);
                
            this.initSoundEffect('gameoverSFX','gameover',0.05);

           
            if(this.enemy !== null && this.enemy !== undefined){
                this.enemy.soundCoolDown = false;
            }
            
            //sets up the update functions each enemy uses.
            this.updateMapOfEnemys();

        }

        update(){
            //console.log("this.dialogueInterupt: ",this.dialogueInterupt);
            //input to progress gameover dialogue during scene.
            if(this.dialogueInterupt === false){
                if(Phaser.Input.Keyboard.JustDown(this.keyW)){
                    this.npcGameover.nodeHandler("gameover",this.defeatedTitle,this.dialogueFlag);
                  }else{
              
                    if(this.mobileW.isJustDown === true){
    
                        this.mobileW.isJustDown = false;
                        this.mobileW.IsPressed = false;
    
                        this.npcGameover.nodeHandler("gameover",this.defeatedTitle,this.dialogueFlag);
          
                      }
              
                  } 
            }
            

              this.mapOfEnemyUpdates[this.enemyThatDefeatedPlayer]();
            
            
        }      
}