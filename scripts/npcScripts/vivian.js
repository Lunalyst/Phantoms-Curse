//basic npc class of vivian.
class vivian extends npc{
    // every class needs constructor
    constructor(scene, xPos, yPos,npcType){
      //super() calls the constructor() from the parent class we are extending
      super(scene, xPos, yPos, 'vivian');

      this.anims.create({key: 'vivianrummaging',frames: this.anims.generateFrameNames('vivian', { start: 0, end: 3 }),frameRate: 7,repeat: -1});
      this.anims.create({key: 'vivianrummagingShock',frames: this.anims.generateFrameNames('vivian', { start: 4, end: 6 }),frameRate: 7,repeat: 0});
      this.anims.create({key: 'vivianrummagingAngry',frames: this.anims.generateFrameNames('vivian', { start: 7, end: 10 }),frameRate: 7,repeat: -1});
      this.anims.create({key: 'vivianrummagingLook',frames: this.anims.generateFrameNames('vivian', { start: 11, end: 14 }),frameRate: 7,repeat: -1});
      this.anims.create({key: 'vivianrummagingGiveItem',frames: this.anims.generateFrameNames('vivian', { start: 15, end: 19 }),frameRate: 5,repeat: 0});
      this.anims.create({key: 'vivianHide',frames: this.anims.generateFrameNames('vivian', { start: 20, end: 20 }),frameRate: 7,repeat: -1});
      this.anims.create({key: 'vivianPopUp',frames: this.anims.generateFrameNames('vivian', { start: 21, end: 23 }),frameRate: 7,repeat: 0});
      this.anims.create({key: 'vivianShopIdle',frames: this.anims.generateFrameNames('vivian', { start: 24, end: 27 }),frameRate: 7,repeat: -1});
      this.anims.create({key: 'vivianShopIdleRight',frames: this.anims.generateFrameNames('vivian', { start: 28, end: 31 }),frameRate: 7,repeat: -1});
      this.anims.create({key: 'vivianShopIdleLeft',frames: this.anims.generateFrameNames('vivian', { start: 32, end: 35 }),frameRate: 7,repeat: -1});
      this.anims.create({key: 'vivianGamePeak',frames: this.anims.generateFrameNames('vivian', { start: 36, end: 42 }),frameRate: 7,repeat: 0});
      this.anims.create({key: 'vivianGameRightTilt',frames: this.anims.generateFrameNames('vivian', { start: 42, end: 46 }),frameRate: 7,repeat: 0});
      this.anims.create({key: 'vivianGameLeftTilt',frames: this.anims.generateFrameNames('vivian', { start: 46, end: 50 }),frameRate: 7,repeat: 0});
      this.anims.create({key: 'vivianGameVoreBellyRub',frames: this.anims.generateFrameNames('vivian', { start: 68, end: 71 }),frameRate: 7,repeat: -1});
      this.anims.create({key: 'vivianGameVoreBellyStruggle1',frames: this.anims.generateFrameNames('vivian', { start: 73, end: 84 }),frameRate: 7,repeat: -1});
      this.anims.create({key: 'vivianGameVoreBellyRumble',frames: this.anims.generateFrameNames('vivian', { start: 85, end: 93 }),frameRate: 7,repeat: 0});
      this.anims.create({key: 'vivianGameVoreBellyIdle1',frames: this.anims.generateFrameNames('vivian', { start: 109, end: 112 }),frameRate: 5,repeat: 0});
      this.anims.create({key: 'vivianGameVoreBellyIdle2',frames: this.anims.generateFrameNames('vivian', { start: 114, end: 117 }),frameRate: 4,repeat: 0});
      this.anims.create({key: 'vivianGameVoreBellyCloths',frames: this.anims.generateFrameNames('vivian', { start: 118, end: 124 }),frameRate: 5,repeat: 0});
      this.anims.create({key: 'vivianGameVoreBellyIdle3',frames: this.anims.generateFrameNames('vivian', { start: 125, end: 128 }),frameRate: 6,repeat: -1});

      if(scene.playerSex === 0){
        this.anims.create({key: 'vivianGameVorePopup',frames: this.anims.generateFrameNames('vivian', { start: 51, end: 53 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianGameVoreGrabbed',frames: this.anims.generateFrameNames('vivian', { start: 54, end: 57 }),frameRate: 7,repeat: -1});
        this.anims.create({key: 'vivianGameVoreSwallow',frames: this.anims.generateFrameNames('vivian', { start: 58, end: 67 }),frameRate: 5,repeat: 0});

        this.anims.create({key: 'vivianGameVoreBellySquish',frames: this.anims.generateFrameNames('vivian', { start: 94, end: 97 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianGameVoreBellyStruggle2',frames: this.anims.generateFrameNames('vivian', { start: 98, end: 103 }),frameRate: 7,repeat: -1});
        this.anims.create({key: 'vivianGameVoreBellyDigestion',frames: this.anims.generateFrameNames('vivian', { start: 103, end: 108 }),frameRate: 5,repeat: 0});
        this.anims.create({key: 'vivianVoreGameover',frames: this.anims.generateFrameNames('vivianEndings', { start: 0, end: 3 }),frameRate: 5,repeat: -1});
        
        //tf animations for female player
        this.anims.create({key: 'vivianTFPopup',frames: this.anims.generateFrameNames('vivianTFM', { start: 0, end: 2 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianTFGrabbed',frames: this.anims.generateFrameNames('vivianTFM', { start: 3, end: 6 }),frameRate: 7,repeat: -1});
        this.anims.create({key: 'vivianTFMove',frames: this.anims.generateFrameNames('vivianTFM', { start: 7, end: 14 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianTFInChestIdle',frames: this.anims.generateFrameNames('vivianTFM', { start: 15, end: 18 }),frameRate: 7,repeat: -1});
        this.anims.create({key: 'vivianTFGrabBottle',frames: this.anims.generateFrameNames('vivianTFM', { start: 19, end: 22 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianTFBottleIdle',frames: this.anims.generateFrameNames('vivianTFM', { start: 23, end: 26 }),frameRate: 7,repeat: -1});
        this.anims.create({key: 'vivianTFBottleToDrink',frames: this.anims.generateFrameNames('vivianTFM', { start: 27, end: 30 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianTFBottleToHitGround',frames: this.anims.generateFrameNames('vivianTFM', { start: 31, end: 35 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianTFBottleToHitGroundFinish',frames: this.anims.generateFrameNames('vivianTFM', { start: 36, end: 41 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianTFBottleDrankIdle',frames: this.anims.generateFrameNames('vivianTFM', { start: 42, end: 45 }),frameRate: 5,repeat:-1});
        this.anims.create({key: 'vivianTFTransform',frames: this.anims.generateFrameNames('vivianTFM', { start: 46, end: 53 }),frameRate: 5,repeat: 0});
        this.anims.create({key: 'vivianTFTransformedIdle',frames: this.anims.generateFrameNames('vivianTFM', { start: 54, end: 57 }),frameRate: 5,repeat:-1});
        this.anims.create({key: 'vivianTFMoveToHug',frames: this.anims.generateFrameNames('vivianTFM', { start: 58, end: 60 }),frameRate: 5,repeat: 0});
        this.anims.create({key: 'vivianTFHugIdle',frames: this.anims.generateFrameNames('vivianTFM', { start: 61, end: 64 }),frameRate: 5,repeat: -1});
        this.anims.create({key: 'vivianTFGameover',frames: this.anims.generateFrameNames('vivianTFM', { start: 65, end: 68 }),frameRate: 7,repeat: -1});
        
        //vore 2 animation
        this.anims.create({key: 'vivianVore2InToChest',frames: this.anims.generateFrameNames('vivianVore2', { start: 0, end: 3 }),frameRate: 7,repeat: 0});
         
      }else{

        this.anims.create({key: 'vivianGameVorePopup',frames: this.anims.generateFrameNames('vivianExtension', { start: 0, end: 3 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianGameVoreGrabbed',frames: this.anims.generateFrameNames('vivianExtension', { start: 3, end: 6 }),frameRate: 7,repeat: -1});
        this.anims.create({key: 'vivianGameVoreSwallow',frames: this.anims.generateFrameNames('vivianExtension', { start: 7, end: 16 }),frameRate: 5,repeat: 0});

        this.anims.create({key: 'vivianGameVoreBellySquish',frames: this.anims.generateFrameNames('vivianExtension', { start: 17, end: 20 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianGameVoreBellyStruggle2',frames: this.anims.generateFrameNames('vivianExtension', { start: 21, end: 26 }),frameRate: 7,repeat: -1});
        this.anims.create({key: 'vivianGameVoreBellyDigestion',frames: this.anims.generateFrameNames('vivianExtension', { start: 26, end: 31 }),frameRate: 5,repeat: 0});
        this.anims.create({key: 'vivianVoreGameover',frames: this.anims.generateFrameNames('vivianEndings', { start: 4, end: 7 }),frameRate: 5,repeat: -1});
        
        //tf animations for female player
        this.anims.create({key: 'vivianTFPopup',frames: this.anims.generateFrameNames('vivianTFF', { start: 0, end: 2 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianTFGrabbed',frames: this.anims.generateFrameNames('vivianTFF', { start: 3, end: 6 }),frameRate: 7,repeat: -1});
        this.anims.create({key: 'vivianTFMove',frames: this.anims.generateFrameNames('vivianTFF', { start: 7, end: 14 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianTFInChestIdle',frames: this.anims.generateFrameNames('vivianTFF', { start: 15, end: 18 }),frameRate: 7,repeat: -1});
        this.anims.create({key: 'vivianTFGrabBottle',frames: this.anims.generateFrameNames('vivianTFF', { start: 19, end: 22 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianTFBottleIdle',frames: this.anims.generateFrameNames('vivianTFF', { start: 23, end: 26 }),frameRate: 7,repeat: -1});
        this.anims.create({key: 'vivianTFBottleToDrink',frames: this.anims.generateFrameNames('vivianTFF', { start: 27, end: 30 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianTFBottleToHitGround',frames: this.anims.generateFrameNames('vivianTFF', { start: 31, end: 35 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianTFBottleToHitGroundFinish',frames: this.anims.generateFrameNames('vivianTFF', { start: 36, end: 41 }),frameRate: 7,repeat: 0});
        this.anims.create({key: 'vivianTFBottleDrankIdle',frames: this.anims.generateFrameNames('vivianTFF', { start: 42, end: 45 }),frameRate: 5,repeat:-1});
        this.anims.create({key: 'vivianTFTransform',frames: this.anims.generateFrameNames('vivianTFF', { start: 46, end: 53 }),frameRate: 5,repeat: 0});
        this.anims.create({key: 'vivianTFTransformedIdle',frames: this.anims.generateFrameNames('vivianTFF', { start: 54, end: 57 }),frameRate: 5,repeat:-1});
        this.anims.create({key: 'vivianTFMoveToHug',frames: this.anims.generateFrameNames('vivianTFF', { start: 58, end: 60 }),frameRate: 5,repeat: 0});
        this.anims.create({key: 'vivianTFHugIdle',frames: this.anims.generateFrameNames('vivianTFF', { start: 61, end: 64 }),frameRate: 5,repeat: -1});
        this.anims.create({key: 'vivianTFGameover',frames: this.anims.generateFrameNames('vivianTFF', { start: 65, end: 68 }),frameRate: 7,repeat: -1});

        //vore 2 female
        this.anims.create({key: 'vivianVore2InToChest',frames: this.anims.generateFrameNames('vivianVore2', { start: 6, end: 9 }),frameRate: 7,repeat: 0});
        
        
      }

      this.anims.create({key: 'vivianLosePopUp',frames: this.anims.generateFrameNames('vivianExtension', { start: 32, end: 34 }),frameRate: 7,repeat: 0});
      this.anims.create({key: 'vivianLoseIdle',frames: this.anims.generateFrameNames('vivianExtension', { start: 35, end: 38 }),frameRate: 7,repeat: -1});
      this.anims.create({key: 'vivianLoseGiveItem',frames: this.anims.generateFrameNames('vivianExtension', { start: 39, end: 42 }),frameRate: 5,repeat: 0});

      this.anims.create({key: 'vivianVore2InToChestLegs',frames: this.anims.generateFrameNames('vivianVore2', { start: 4, end: 5 }),frameRate: 7,repeat: 0});
      this.anims.create({key: 'vivianVore2ChestStruggle',frames: this.anims.generateFrameNames('vivianVore2', { start: 11, end: 16 }),frameRate: 7,repeat: 0});
      this.anims.create({key: 'vivianHideExtend',frames: this.anims.generateFrameNames('vivian', { start: 20, end: 20 }),frameRate: 7,repeat: 16});
      this.anims.create({key: 'vivianHideExtendLong',frames: this.anims.generateFrameNames('vivian', { start: 20, end: 20 }),frameRate: 7,repeat: 20});
      this.anims.create({key: 'vivianVore2PopOut',frames: this.anims.generateFrameNames('vivianVore2', { start: 17, end: 18 }),frameRate: 7,repeat: 0});
      this.anims.create({key: 'vivianVore2BellyHug',frames: this.anims.generateFrameNames('vivianVore2', { start: 19, end: 22 }),frameRate: 7,repeat: -1});
      this.anims.create({key: 'vivianVore2BellySmacks',frames: this.anims.generateFrameNames('vivianVore2', { start: 23, end: 26 }),frameRate: 5,repeat: -1});
      this.anims.create({key: 'vivianVore2Gameover',frames: this.anims.generateFrameNames('vivianVore2', { start: 27, end: 32 }),frameRate: 5,repeat: -1});

       //makes a key promptsa object to be displayed to the user
       this.npcKeyPrompts = new keyPrompts(scene, xPos, yPos + 50,'keyPrompts');
       this.npcKeyPrompts.visible = false;
       this.promptCooldown = false;
 
       //more variables which help the sign object tell when to display prompts and textbox
       this.playerOverlapingNpc = false;
       this.safeToSpeak = false;
       this.npcId = 0;
       this.activated = false;
       this.npcType = npcType;

       this.flag = "";
       this.dialogueCompleted = false;
       this.completedText = false;

       this.animationPlayed = false;
       this.scene = scene;

       this.trading = false;
       this.activatedTradeUI = false;
       this.inDialogue = false;

       this.safeToSpeak = false;

       this.formattingText = false;

       this.startMinigame = false;
       
       this.stopTell = false;
       this.minigameTell = false;

       this.vivianThatDefeatedPlayer = false;
       this.knockedCorrect = false;

       if(this.npcType === 'rummaging'){
        this.anims.play('vivianrummaging',true);
        //set up triggler range 
        this.npcTriggerRange = true;
        this.npcTriggerRangeX = 80;
        this.npcTriggerRangeY = 300;

        //sets popout to true so that we we dont have to play popout animation.
        this.popOut = false;

       }else if(this.npcType === 'minigameShop'){
        this.anims.play('vivianHide',true);
        this.popOut = true;
       }else if(this.npcType === 'voreSequence' || this.npcType === 'tfSequence' ||this.npcType === 'playerWinsLantern' ||this.npcType === 'playerWinsShell' || this.npcType === 'overworldShopKnock' || this.npcType === 'overworldShopKnockAnimationView' ){
        this.advancedIdleAnimation = true;
        this.anims.play('vivianHide',true);
        this.popOut = false;
       }

       this.selectiveFlagAdded = false;

       this.doOnce = false;

      this.startGameover = false;

      this.overWorldSwitch = false;

  }

  //overwrites base npc classes function with flagging logic specific to vivian.
  flagLogic(){
    
    //logic to decide what the npcs activated function is.
    if(this.npcType === 'rummaging'){
      this.rummaging();
    }else if(this.npcType === 'minigameShop'){
      this.minigameShop();
    }else if(this.npcType === 'overworldShop'){
      this.overworldShop();
    }else if(this.npcType === 'overworldShopKnock'){
      if(this.npcState === 0){
        this.overworldShopKnock();
      }else{
        this.overworldShop();
      }
    }else if(this.npcType === 'overworldShopKnockAnimationView'){
      this.overworldShopKnockAnimationView();
    }else if(this.npcType === 'voreSequence'){
      this.voreSequence();
    }else if(this.npcType === 'tfSequence'){
      this.tfSequence();
    }else if(this.npcType === 'playerWinsLantern'){
      this.playerWinsLantern();
    }else if(this.npcType === 'playerWinsShell'){
      this.playerWinsShell();
    }else{
      this.default();
    }
  }

  //special idle pose so the npc can dynamically look at the player

  //for this npc we need to overwrite the activatino function to account for the under water animation.
  activateNpc(){
    
    //if the player meets activation requiements for the sign display the text box
    if(this.safeToSpeak === true && this.scene.checkWPressed() && this.scene.activatedNpcId === this.npcId && this.scene.player1.mainHitbox.body.blocked.down && this.activated === false && this.scene.inventoryOpen === false ){
      //overworld knocking loggic true

      if(this.npcType === "overworldShopKnock" || this.npcType ==='overworldShopKnockAnimationView'){
        //if the correct knock is not set yet than progress dialogue

        //logic to start dialogue
        this.dialogueLogicStart();

        //calls function overwritten children class to handle npc logic.
        this.flagLogic();
            
        //ending dialoguce logic.
        this.dialogueLogicEnd();

      //otherwise normal logic
      }else{

        if(this.popOut === false){
          //console.log("popout is false");
          //logic to start dialogue
          this.dialogueLogicStart();

          //calls function overwritten children class to handle npc logic.
          this.flagLogic();
            
          //ending dialoguce logic.
          this.dialogueLogicEnd();
        }else{
          //console.log("popout is true");
          this.activated = true;
          this.scene.initSoundEffect('creakSFX','wood',0.05);
          //this.scene.initSoundEffect('splashSFX','istaraGetUp',0.05);
          this.anims.play('vivianPopUp').once('animationcomplete', () => {
            this.anims.play('vivianShopIdle',true);
            this.popOut = false;
            this.activated = false;
            this.advancedIdleAnimation = true;
          });
        }
      }
      
          
      //otherwise we want to display the key prompts 
    }else if(this.safeToSpeak === true && this.scene.activatedNpcId === this.npcId && this.promptCooldown === false ){

      this.npcKeyPrompts.visible = true;
      this.npcKeyPrompts.playWKey();
      this.npcKeyPrompts.y = this.y+60;
      this.promptCooldown = true;        
  
    }


    //function to manage vivian looking at the player depending on the player position
    if(this.advancedIdleAnimation === true){
      if(this.npcType === "minigameShop" || (this.npcType === "overworldShopKnock"  && this.npcState === 1)){
        if(this.scene.player1.x < this.x - 40){
          this.anims.play('vivianShopIdleLeft',true);

        }else if(this.scene.player1.x > this.x + 40){
          this.anims.play('vivianShopIdleRight',true);
        }else{
          if(this.currentDictNode === null){
            this.anims.play('vivianShopIdle',true);
          }
        }
      //minigame tells. plays animation after a period of time 
      }else if(this.npcType === "tfSequence" || this.npcType === "voreSequence"){


        //if the tell is false
        if(this.minigameTell === false && this.stopTell === false){
          //set to true
          this.minigameTell = true;
          //set time out function
          let temp = this;
          //console.log("delaying minigame tell animation");
           let randomTime = Math.random() * (20000 - 8000) + 8000;
          setTimeout(function () {
            //play animation and reset.
            if(temp.stopTell === false){
              if(temp.npcType === "tfSequence"){
                temp.scene.initSoundEffect('woodBarrierSFX','woodHit',0.1);
                temp.anims.play('vivianGameRightTilt').once('animationcomplete', () => {
                temp.minigameTell = false;
              });
              }else{
                temp.scene.initSoundEffect('creakSFX','wood',0.05);
                temp.anims.play('vivianGamePeak').once('animationcomplete', () => {
                  temp.minigameTell = false;
                });
              }
              
            }
          }, randomTime);  
        }
        console.log("checking skip button: ",this.vivianThatDefeatedPlayer);
        /* remeber to change this to the tf sequence so hitting tab gives the correct gameover screen and flag lol */
        if(this.vivianThatDefeatedPlayer === true){

          //remeber this has to be nested inside  if statement. if we have multiple vivian npcs calling this isdown function,
          //then the first one will return true, and the rest will return false. since tfsequence was made first, then it takes that true
          //and the rest become false. only by ensuring that the vivian who has defeated the player is calling this function 
          //then only that vivian is able to call this function and ensure the player arrives at the correct gameover scene.
          if(this.scene.checkSkipIndicatorIsDown()){
            this.startGameoverActivated = true;
            if(this.npcType === "voreSequence"){
              this.scene.gameoverLocation = "vivianGameover";
              this.scene.enemyThatDefeatedPlayer = bestiaryKey.vivianVore1;
            }else{
              this.scene.gameoverLocation = "vivianGameover";
              this.scene.enemyThatDefeatedPlayer = bestiaryKey.vivianTF;
            }

            this.scene.changeToGameover();
            this.scene.sceneTextBox.textInterupt = true;
            this.scene.sceneTextBox.textCoolDown = true;
          } 
          
        }
      }else if(this.npcType === "playerWinsLantern"){
        //if the tell is false
        if(this.minigameTell === false && this.stopTell === false){
          //set to true
          this.minigameTell = true;
          //set time out function
          let temp = this;
          //console.log("delaying minigame tell animation");
          let randomTime = Math.random() * (20000 - 8000) + 8000;
          setTimeout(function () {
            //play animation and reset.
            if(temp.stopTell === false){
            temp.scene.initSoundEffect('woodBarrierSFX','woodHit',0.1);
            temp.anims.play('vivianGameLeftTilt').once('animationcomplete', () => {
              temp.minigameTell = false;
              
              });
            }
          }, randomTime);
          
        }
      }else if(this.npcType === "playerWinsShell"){
        //if the tell is false
        if(this.minigameTell === false && this.stopTell === false){
          //set to true
          this.minigameTell = true;
          //set time out function
          let temp = this;
          //console.log("delaying minigame tell animation");
          let random = Math.floor((Math.random() * 2));
          //console.log(random);
          if(random === 0){
            let randomTime = Math.random() * (20000 - 8000) + 8000;
            setTimeout(function () {
              //play animation and reset.
              if(temp.stopTell === false){
                temp.scene.initSoundEffect('woodBarrierSFX','woodHit',0.1);
                temp.anims.play('vivianGameRightTilt').once('animationcomplete', () => {
                  temp.minigameTell = false;
                
                });
              }
            }, randomTime);
          }else{
            let randomTime = Math.random() * (20000 - 8000) + 8000;
            setTimeout(function () {
              //play animation and reset.
              if(temp.stopTell === false){
                temp.scene.initSoundEffect('woodBarrierSFX','woodHit',0.1);
                temp.anims.play('vivianGameLeftTilt').once('animationcomplete', () => {
                  temp.minigameTell = false;
                
                });
              }
            }, randomTime
          );
          }
          
          
        }
      }
        
    }

    
        
    // resets variables.
    if(this.safeToSpeak === false){
      this.npcKeyPrompts.visible = false;
      this.promptCooldown = false;

    }
  }

  rummaging(){

    //orient the player so it looks like they are facing vivian.
    this.scene.player1.x = 490;
    this.scene.player1.y = 696;
    this.scene.player1.mainHitbox.x = 490;
    this.scene.player1.mainHitbox.y = 696;
    this.scene.player1.mainHitbox.setVelocityX(0);
    this.scene.player1.mainHitbox.setVelocityY(0);

    //check to see if flag already exists
    let vivianDialogue1 = {
      flagToFind: "vivianRummaging",
      foundFlag: false,
    };

    inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, vivianDialogue1);
    
    if(vivianDialogue1.foundFlag === false){

      this.nodeHandler("vivian","Behavior1","rummaging");
      
      if(this.currentDictNode !== null){
        //console.log("this.currentDictNode.nodeName: ", this.currentDictNode.nodeName );
        if(this.currentDictNode.nodeName === "node1"){
          this.anims.play('vivianrummaging',true);
          this.scene.sceneTextBox.storeFlag(vivianDialogue1);
        }else if(this.currentDictNode.nodeName === "node5"){
          
          if(this.doOnce === false){
            this.doOnce = true;
            if(!this.animationPlayed){

              this.animationPlayed = true;

              this.anims.play('vivianrummagingShock');
              this.scene.initSoundEffect('foxSFX','1',0.05);

              let temp = this;
              setTimeout(function () {
                temp.animationPlayed = false;
            }, 500);
          }
          

          } 
        }else if(this.currentDictNode.nodeName === "node6"){
          this.doOnce = false;
          this.anims.play('vivianrummagingAngry',true);
  
        }else if(this.currentDictNode.nodeName === "node7"){
          
          this.animationPlayed = false;
        
          this.anims.play('vivianrummagingLook',true);
  
        }else if(this.currentDictNode.nodeName === "node9"){
          
          this.animationPlayed = false;
        
          this.anims.play('vivianrummagingLook',true);
  
        }else if(this.currentDictNode.nodeName === "nodeA" && this.inDialogue === false){
          
          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300,'charBubble',"sounds like a fair price.",true);
          this.scene.npcChoice1.textWob();
          this.scene.npcChoice1.setScrollFactor(0);
          this.scene.npcChoice1.addHitbox();
          this.scene.npcChoice1.setScale(.8);

          //display currency the player has on screen
          inventoryKeyEmitter.emit(inventoryKey.displayCurrency);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice1.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice1.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice1.on('pointerout',function(pointer){
              this.scene.npcChoice1.clearTextTint();
          },this);

          this.scene.npcChoice1.on('pointerdown', function (pointer) {
          
            this.scene.initSoundEffect('buttonSFX','2',0.05);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            // fetches the player currency amount from the ui
            let shell = {
              currency: null
            };
            inventoryKeyEmitter.emit(inventoryKey.getCurrency,shell);

            //console.log("shell.currency: ",shell.currency);
            //check player currency, if player has enough then pro
            if(shell.currency >= 999){
              //progress to node branch with state name node5
              this.progressNode("node8",true);

              //set flag that player is rich as they could buy the lantern
              if(this.selectiveFlagAdded === false){
                inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"cleaningRich");
              }

              //plays animation of vivian shocked and sfx agian.
              if(!this.animationPlayed){

                this.animationPlayed = true;

                this.anims.play('vivianrummagingShock');
                this.scene.initSoundEffect('foxSFX','1',0.05);

                let temp = this;
                setTimeout(function () {
                  temp.animationPlayed = false;
              }, 500);

            } 
              

            }else{

               this.progressNode("node14",true);

               //hide currency
               inventoryKeyEmitter.emit(inventoryKey.displayCurrency);

            }

            
            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;
            
            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();

             this.inDialogue = false;

             

          },this);

          //dialogue option for no.
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-260,'charBubble',"That sounds like a scam.",true);
          this.scene.npcChoice2.textWob();
          this.scene.npcChoice2.setScrollFactor(0);
          this.scene.npcChoice2.addHitbox();
          this.scene.npcChoice2.setScale(.8);


          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice2.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice2.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice2.on('pointerout',function(pointer){
              this.scene.npcChoice2.clearTextTint();
          },this);

          this.scene.npcChoice2.on('pointerdown', function (pointer) {
          
            this.scene.initSoundEffect('buttonSFX','2',0.05);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //progress to node branch with state name node10
            this.progressNode("node20");

            //hide currency
            inventoryKeyEmitter.emit(inventoryKey.displayCurrency);

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();

            this.inDialogue = false;

          },this);
          
          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

        }else if(this.currentDictNode.nodeName === "node10"){

          if(this.doOnce === false){

            this.doOnce = true;

            if(!this.animationPlayed){

              this.animationPlayed = true;

              //subtract amount from players currency
              let currencyObject = {
                  changeType:'-',
                  changeAmount:999,
              };
                inventoryKeyEmitter.emit(inventoryKey.changeCurrency,currencyObject);

              //check flag for lantern
              //make a temp object
              let object = {
                  flagToFind: "obtained_lantern",
                  foundFlag: false,
              };

              //call the emitter to check if the value already was picked up.
              inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, object);

              //give player lantern
              if(object.foundFlag === false){

                //used to tell if the item was added
                let addedToInventory = {
                    added: false
                };
                let item = oneTimeItemArray.obtained_lantern;
                inventoryKeyEmitter.emit(inventoryKey.addItem,item, addedToInventory);

                //give lanturn flag
                //now to add the flag to the player data so the player cant open this container multiple times.
                inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,object.flagToFind);
              }

              //spawn fake lantern that disapears.
              this.scene.initFakeItemDropWithSpeed(this.x+30 , this.y-20 ,21,1000);
              
              //play animation of giving lantern // have the animation player after a period of time
              //or if dialogue is skipped through, then make sure to destroy fake drop on next node.
              this.anims.play('vivianrummagingGiveItem').once('animationcomplete', () => {
                    this.anims.play('vivianrummagingLook',true);
                    this.animationPlayed = false;
                });

            
              let temp = this;
              setTimeout(function () {
                temp.animationPlayed = false;
              }, 500);

            }

          }
      

        }else if(this.currentDictNode.nodeName === "node10"){
          this.doOnce = false;

        }else if(this.currentDictNode.nodeName === "node25" && this.inDialogue === false){

           this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300,'charBubble',"fine, I will play your game.",true);
          this.scene.npcChoice1.textWob();
          this.scene.npcChoice1.setScrollFactor(0);
          this.scene.npcChoice1.addHitbox();
          this.scene.npcChoice1.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice1.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice1.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice1.on('pointerout',function(pointer){
              this.scene.npcChoice1.clearTextTint();
          },this);

          this.scene.npcChoice1.on('pointerdown', function (pointer) {
          
            this.scene.initSoundEffect('buttonSFX','2',0.05);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //check player currency, if player has enough then pro
            this.progressNode("node26",true);

             //set flag for yes but poor
            if(this.selectiveFlagAdded === false){
              inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"cleaningNice");
            }
  
            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;
            
            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();

            this.inDialogue = false;

          },this);

          //dialogue option for no.
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-260,'charBubble',"Yah no thanks...",true);
          this.scene.npcChoice2.textWob();
          this.scene.npcChoice2.setScrollFactor(0);
          this.scene.npcChoice2.addHitbox();
          this.scene.npcChoice2.setScale(.8);


          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice2.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice2.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice2.on('pointerout',function(pointer){
              this.scene.npcChoice2.clearTextTint();
          },this);

          this.scene.npcChoice2.on('pointerdown', function (pointer) {
          
            this.scene.initSoundEffect('buttonSFX','2',0.05);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //progress to node branch with state name node10
            this.progressNode("node29");

             //set flag for yes but poor
            if(this.selectiveFlagAdded === false){
              inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"cleaningMean");
            }

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();

            this.inDialogue = false;

          },this);
          
          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;
        }
      }
    //otherwise if vivian has already been talked to in this scene, player her dialogue telling the player to leave
    }else{

      let selective = "cleaningNice";

      let vivianDialogue1 = {
      flagToFind: "cleaningRich",
      foundFlag: false,
      };
      inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, vivianDialogue1);
      if(vivianDialogue1.foundFlag === true){
        selective = "cleaningRich";
      }

      let vivianDialogue2 = {
      flagToFind: "cleaningMean",
      foundFlag: false,
      };
      inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, vivianDialogue2);
      if(vivianDialogue2.foundFlag === true){
        selective = "cleaningMean";
      }
      
      console.log("trying to progress vivian dialogue?")
      this.nodeHandler("vivian","Behavior1",selective);


    }

      

      
  }

  //minigameshop logic
  minigameShop(){


      let selective = "minigameIntro";

      let vivianDialogue1 = {
        flagToFind: "obtained_lantern",
        foundFlag: false,
      };
      inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, vivianDialogue1);
      if(vivianDialogue1.foundFlag === true){
        selective = "minigameRepeat";
      }

      let vivianDialogue2 = {
        flagToFind: "cleaningRich",
        foundFlag: false,
      };
      inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, vivianDialogue2);
      if(vivianDialogue2.foundFlag === true){
        selective = "minigameRepeatRich";
      }

      //have to do things a bit differently
      //if the first node has not been activated then activate it. 
      this.nodeHandler("vivian","Behavior2",selective,);

      //console.log("this.scene.sceneTextBox.textInterupt: ",this.scene.sceneTextBox.textInterupt);
      //console.log("this.currentDictNode: ",this.currentDictNode);
      if(this.currentDictNode !== null){

        //orient the player so it looks like they are facing vivian.
        if(this.scene.player1.x < this.x){
          this.scene.player1.x = this.x-30;
          this.scene.player1.mainHitbox.x = this.x-30;
          this.scene.player1.flipXcontainer(false);
          this.anims.play('vivianShopIdleLeft',true);
        }else{
          this.scene.player1.x = this.x+30;
          this.scene.player1.mainHitbox.x = this.x+30;
          this.scene.player1.flipXcontainer(true);
          this.anims.play('vivianShopIdleRight',true);
        }
        

        //state machine for dialogue 
        //console.log("this.currentDictNode:", this.currentDictNode);
        //console.log("this.inDialogue", this.inDialogue);
        //console.log(" this.activatedTradeUI: ", this.activatedTradeUI);
        if(this.currentDictNode.nodeName === "node4" && this.inDialogue ===false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"I want to play your game.",true);
          this.scene.npcChoice1.textWob();
          this.scene.npcChoice1.setScrollFactor(0);
          this.scene.npcChoice1.addHitbox();
          this.scene.npcChoice1.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice1.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice1.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice1.on('pointerout',function(pointer){
              this.scene.npcChoice1.clearTextTint();
          },this);

          this.scene.npcChoice1.on('pointerdown', function (pointer) {
            
            this.inDialogue = false;

            this.scene.initSoundEffect('buttonSFX','2',0.05);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //progress to node branch with state name node5
            this.progressNode("node5");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();
            this.scene.npcChoice5.destroy();

          },this);

          this.scene.npcChoice5 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"How do I play? ",true);
          this.scene.npcChoice5.textWob();
          this.scene.npcChoice5.setScrollFactor(0);
          this.scene.npcChoice5.addHitbox();
          this.scene.npcChoice5.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice5.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice5.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice5.on('pointerout',function(pointer){
              this.scene.npcChoice5.clearTextTint();
          },this);

          this.scene.npcChoice5.on('pointerdown', function (pointer) {
            
            this.inDialogue = false;

            this.scene.initSoundEffect('buttonSFX','2',0.05);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //progress to node branch with state name node5
            this.progressNode("node6");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();
            this.scene.npcChoice5.destroy();

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-200,'charBubble',"I want to buy something.",true);
          this.scene.npcChoice2.textWob();
          this.scene.npcChoice2.setScrollFactor(0);
          this.scene.npcChoice2.addHitbox();
          this.scene.npcChoice2.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice2.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice2.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice2.on('pointerout',function(pointer){
              this.scene.npcChoice2.clearTextTint();
          },this);

          this.scene.npcChoice2.on('pointerdown', function (pointer) {
            
            this.inDialogue = false;
            this.scene.initSoundEffect('buttonSFX','2',0.05);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //progress to node branch with state name node10 special function which ignores lock out of text
            this.progressNode("node8",true);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();
            this.scene.npcChoice5.destroy();

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice3 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-160,'charBubble',"Who are you?",true);
          this.scene.npcChoice3.textWob();
          this.scene.npcChoice3.setScrollFactor(0);
          this.scene.npcChoice3.addHitbox();
          this.scene.npcChoice3.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice3.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice3.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice3.on('pointerout',function(pointer){
              this.scene.npcChoice3.clearTextTint();
          },this);

          this.scene.npcChoice3.on('pointerdown', function (pointer) {
          
            this.inDialogue = false;
          this.scene.initSoundEffect('buttonSFX','2',0.05);

          this.scene.sceneTextBox.textInterupt = false;
          
          //progress to node branch with state name node5
          this.progressNode("node9");

          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();
          this.scene.npcChoice5.destroy();

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-120,'charBubble',"Just looking around... ",true);
          this.scene.npcChoice4.textWob();
          this.scene.npcChoice4.setScrollFactor(0);
          this.scene.npcChoice4.addHitbox();
          this.scene.npcChoice4.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice4.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice4.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice4.on('pointerout',function(pointer){
              this.scene.npcChoice4.clearTextTint();
          },this);

          this.scene.npcChoice4.on('pointerdown', function (pointer) {
          
            this.inDialogue = false;
          this.scene.initSoundEffect('buttonSFX','2',0.05);

          this.scene.sceneTextBox.textInterupt = false;
          
          //progress to node branch with state name node5
          this.progressNode("node15");

          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();
          this.scene.npcChoice5.destroy();

          },this);


          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

        }else if(this.currentDictNode.nodeName === "node7" && this.inDialogue ===false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"lets play your game.",true);
          this.scene.npcChoice1.textWob();
          this.scene.npcChoice1.setScrollFactor(0);
          this.scene.npcChoice1.addHitbox();
          this.scene.npcChoice1.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice1.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice1.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice1.on('pointerout',function(pointer){
              this.scene.npcChoice1.clearTextTint();
          },this);

          this.scene.npcChoice1.on('pointerdown', function (pointer) {
            
            this.inDialogue = false;

            this.scene.initSoundEffect('buttonSFX','2',0.05);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //progress to node branch with state name node5
            this.progressNode("node20");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();
            this.scene.npcChoice5.destroy();

          },this);

          this.scene.npcChoice5 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"No thanks.",true);
          this.scene.npcChoice5.textWob();
          this.scene.npcChoice5.setScrollFactor(0);
          this.scene.npcChoice5.addHitbox();
          this.scene.npcChoice5.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice5.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice5.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice5.on('pointerout',function(pointer){
              this.scene.npcChoice5.clearTextTint();
          },this);

          this.scene.npcChoice5.on('pointerdown', function (pointer) {
            
            this.inDialogue = false;

            this.scene.initSoundEffect('buttonSFX','2',0.05);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //progress to node branch with state name node5
            this.progressNode("node21");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();
            this.scene.npcChoice5.destroy();

          },this);
        }else if(this.currentDictNode.nodeName === "node8" && this.activatedTradeUI === false){

            this.activatedTradeUI = true;

            //makes sure dialogue does not progress and finish while we are in the shop ui.
            //if it does finish... then the text box closes while in ui causing softlock once closing shop ui.
            this.dialogueCatch = true;
            
            let object = {
              NPCRef: this,
            };
    
            this.buyBack = [];

            this.buyBack.push(
              {
                itemID: 21,
                itemName: 'LANTERN',
                itemDescription: 'PROVIDES LIGHT IF FUEL IS EQUIPT. TAKES UP RING SLOT.',
                itemStackable: 0,
                itemAmount: 1,
                itemType: "ring",
                sellValue: 999
              }
            );

            this.buyBack.push(
              {
                itemID: 16,
                itemName: 'FUEL ICHOR',
                itemDescription: 'FUEL FOR A LANTERN.',
                itemStackable: 1,
                itemAmount: 1,
                itemType: "ammo",
                sellValue: 5
              }
            );
    
            this.buyBack.push(
              {
                itemID: 28,
                itemName: 'JARRED CURSE INK',
                itemDescription: 'LIQUID CURSE ENERGY. CAUSES CURSE BUILD UP.',
                itemStackable: 1,
                itemAmount: 1,
                itemType: "consumable",
                sellValue: 10
              }
            );
    
            //make a special object to pass to the listener
            //last part of object is used for sell only once. should be an arrays of bools for each entry.
            let buyArray = {
              array: this.buyBack,
              sellMultiplier: 1,
              buyOnce: [true,false,false],
              buyOnceFlags: ["obtained_lantern","null","null",]
            };
    
            //send that object to the emiter so it can be set in the gamehud
            inventoryKeyEmitter.emit(inventoryKey.setUpBuyArray, buyArray);
    
            inventoryKeyEmitter.emit(inventoryKey.activateShop,this.scene,object);
    
            this.scene.sceneTextBox.textInterupt = true;
        //state, to warp player into the minigame
        }else if((this.currentDictNode.nodeName === "node5" || this.currentDictNode.nodeName === "node20") && this.startMinigame === false){
          //set dialogue catch to true
          this.startMinigame = true;
          this.startMinigameActivated = false;

        }else if((this.currentDictNode.nodeName === "node5" || this.currentDictNode.nodeName === "node20") && this.startMinigame === true && this.startMinigameActivated === false){
          this.startMinigameActivated = true;
          this.dialogueCatch = true;
          //warp player to new gameplay scene
          //creates a object to hold data for scene transition
            let playerDataObject = this.scene.makePlayerDataObject();

            //grabs the latests data values from the gamehud. also sets hp back to max hp.
            inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
        
            //then we set the correct location values to the scene transition data.
            playerDataObject.saveX = 576;
            playerDataObject.saveY = 698;
            playerDataObject.playerSex = this.scene.playerSex;
            playerDataObject.playerLocation = "minigameShed";

            // then we save the scene transition data.
            this.scene.saveGame(playerDataObject);

            //kills gameplay emitters so they dont pile up between scenes
            this.scene.clearGameplayEmmitters();

            //stops player momentum in update loop.
            this.scene.playerWarping = true;

            this.scene.portalId = 0;
            //for loop looks through all the looping music playing within a given scene and stops the music.
            for(let counter = 0; counter < this.scene.sound.sounds.length; counter++){
              this.scene.sound.get(this.scene.sound.sounds[counter].key).stop();
            }

            //warps player to the next scene
            this.scene.destination = "minigameShed";

            setTimeout(function () {
              controlKeyEmitter.emit(controlKeyEvent.toggleForStruggle, true);
              controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox, true);
            }, 500);
            
            this.scene.cameras.main.fadeOut(500, 0, 0, 0);

        }else if(this.currentDictNode.nodeName === "node16"){

          //if the player leaves vivians dialogue options, then this will cause her to show up in other places.
          let  vivianCheck = {
            flagToFind: "vivian_overworld_shop",
            foundFlag: false,
          };

          inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, vivianCheck);

          if(vivianCheck.foundFlag === false){
             inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"vivian_overworld_shop");
          }
        }
  
      }
  }

  overworldShopKnock(){

    let selective;
    if(this.scene.playerSex === 0){
      selective = "overworldShopKnockM";
    }else{
      selective = "overworldShopKnockF";
    }
    this.vivianThatDefeatedPlayer = true;

    //strange case. if the player presssed w before clicking a choice it would skip dialogue forward which would desync dialogue
    if(this.inDialogue === false){
      this.nodeHandler("vivian","Behavior2",selective);
    }
    

     if(this.currentDictNode !== null){
      if(this.currentDictNode.nodeName === "node1" && this.inDialogue ===false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"Knock once.",true);
          this.scene.npcChoice1.textWob();
          this.scene.npcChoice1.setScrollFactor(0);
          this.scene.npcChoice1.addHitbox();
          this.scene.npcChoice1.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice1.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice1.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice1.on('pointerout',function(pointer){
              this.scene.npcChoice1.clearTextTint();
          },this);

          this.scene.npcChoice1.on('pointerdown', function (pointer) {

            
            this.scene.initSoundEffect('buttonSFX','2',0.07);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //progress to node branch with state name node10
            this.scene.sceneTextBox.amountWIsPressed++;
            this.progressNode("nodeJUNKT");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();

            let temp = this;
            setTimeout(function () {
              temp.scene.initSoundEffect('weaponSFX','knock',0.07);
            },300);

            setTimeout(function () {
              temp.inDialogue = false;

              //set variable approperiately
              temp.scene.sceneTextBox.textInterupt = false;

              //progress to node branch with state name node5
              temp.scene.sceneTextBox.amountWIsPressed++;
              temp.progressNode("node2",true);

              //hide player 
              temp.scene.player1.visible = false;

              temp.scene.initSoundEffect('creakSFX','wood',0.05);

              //have the camera follow vivian.
              temp.scene.mycamera.startFollow(temp,true);

              if(temp.animationPlayed === false){
            
                temp.animationPlayed = true;
                temp.dialogueCatch = true;
                  
                temp.anims.play('vivianGameVorePopup').once('animationcomplete', () => {
                  temp.anims.play('vivianGameVoreGrabbed',true);
                  temp.animationPlayed = false;
                  temp.scene.player1.visible = false;
                  temp.dialogueCatch = false;
                });
    
              }
                
            }, 1300);

          },this);

           //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"Knock twice.",true);
          this.scene.npcChoice2.textWob();
          this.scene.npcChoice2.setScrollFactor(0);
          this.scene.npcChoice2.addHitbox();
          this.scene.npcChoice2.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice2.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice2.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice2.on('pointerout',function(pointer){
              this.scene.npcChoice2.clearTextTint();
          },this);

          this.scene.npcChoice2.on('pointerdown', function (pointer) {
            
            this.scene.initSoundEffect('buttonSFX','2',0.05);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();

            //un freeze textbox interupt
            this.scene.sceneTextBox.textInterupt = false;

            //progress to node branch with state name node10 special function which ignores lock out of text
            this.scene.sceneTextBox.amountWIsPressed++;
            this.progressNode("node6",true);

            //lock progressing node agian, until vivians animation is complete
            this.scene.sceneTextBox.textInterupt = true;


            let temp = this;

            //knock once
            setTimeout(function () {
              temp.scene.initSoundEffect('weaponSFX','knock',0.07);
            },300);

            //knock twice
            setTimeout(function () {
              temp.scene.initSoundEffect('weaponSFX','knock',0.07);
            },800);

            setTimeout(function () {

              temp.inDialogue = false;

              temp.scene.initSoundEffect('creakSFX','wood',0.05);

              if(temp.animationPlayed === false){
            
                temp.animationPlayed = true;
                temp.dialogueCatch = true;
                  
                temp.anims.play('vivianPopUp').once('animationcomplete', () => {
                  temp.anims.play('vivianShopIdle',true);
                  temp.scene.sceneTextBox.textInterupt = false;
                  temp.scene.sceneTextBox.amountWIsPressed++;
                  temp.progressNode("node7",true);
                  temp.animationPlayed = false;
                  //hide ui and dialogue box.
                  temp.scene.sceneTextBox.visible = true;
                  temp.dialogueCatch = false;
                  temp.advancedIdleAnimation = true;

                });
    
              }
                
            }, 2000);

            

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice3 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-200,'charBubble',"Knock thrice.",true);
          this.scene.npcChoice3.textWob();
          this.scene.npcChoice3.setScrollFactor(0);
          this.scene.npcChoice3.addHitbox();
          this.scene.npcChoice3.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice3.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice3.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice3.on('pointerout',function(pointer){
              this.scene.npcChoice3.clearTextTint();
          },this);

          this.scene.npcChoice3.on('pointerdown', function (pointer) {
          
            this.scene.initSoundEffect('buttonSFX','2',0.05);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //progress to node branch with state name node10
            this.scene.sceneTextBox.amountWIsPressed++;
            this.progressNode("nodeJUNKT");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();
          
            let temp = this;
            setTimeout(function () {
              temp.scene.initSoundEffect('weaponSFX','knock',0.07);
            },300);

            setTimeout(function () {
              temp.scene.initSoundEffect('weaponSFX','knock',0.07);
            },800);

            setTimeout(function () {
              temp.scene.initSoundEffect('weaponSFX','knock',0.07);
            },1200);

            setTimeout(function () {
              temp.inDialogue = false;

              //set variable approperiately
              temp.scene.sceneTextBox.textInterupt = false;

              //progress to node branch with state name node5
              temp.scene.sceneTextBox.amountWIsPressed++;
              temp.progressNode("node2");

              //hide player 
              temp.scene.player1.visible = false;

              temp.scene.initSoundEffect('creakSFX','wood',0.05);

              //have the camera follow vivian.
              temp.scene.mycamera.startFollow(temp,true);

              if(temp.animationPlayed === false){
            
                temp.animationPlayed = true;
                temp.dialogueCatch = true;
                  
                temp.anims.play('vivianGameVorePopup').once('animationcomplete', () => {
                  temp.anims.play('vivianGameVoreGrabbed',true);
                  temp.animationPlayed = false;
                  temp.scene.player1.visible = false;
                  temp.dialogueCatch = false;
                });
    
              }
                
            }, 2000);

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-160,'charBubble',"Do nothing...",true);
          this.scene.npcChoice4.textWob();
          this.scene.npcChoice4.setScrollFactor(0);
          this.scene.npcChoice4.addHitbox();
          this.scene.npcChoice4.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice4.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice4.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice4.on('pointerout',function(pointer){
              this.scene.npcChoice4.clearTextTint();
          },this);

          this.scene.npcChoice4.on('pointerdown', function (pointer) {
          
            this.inDialogue = false;
          this.scene.initSoundEffect('buttonSFX','2',0.05);

          this.scene.sceneTextBox.textInterupt = false;
          
          //progress to node branch with state name node5
          this.progressNode("node5");

          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          },this);

      }else if(this.currentDictNode.nodeName === "node2"){
        
      }else if(this.currentDictNode.nodeName === "node4"){
         //hide player 
          //hide player
          this.scene.player1.visible = false;
          if(this.animationPlayed === false){
            this.animationPlayed = true;
            this.dialogueCatch = true;

            //apply interuption to dialogue
            this.scene.sceneTextBox.textInterupt = true;

            //hide ui and dialogue box.
            this.scene.sceneTextBox.visible = false;

            //chest is closing
            this.scene.initSoundEffect('creakSFX','wood',0.05);
            this.anims.play('vivianVore2InToChest').once('animationcomplete', () => {

              this.anims.play('vivianVore2InToChestLegs').once('animationcomplete', () => {
              
                //console.log("this.scene.player1.lanturnFlicker: ",this.scene.player1.lanturnFlicker);

                if(this.scene.player1.lanturnFlicker !== null ){
                  this.scene.player1.lightSource.setRadius(0);
                  this.scene.player1.lanturnFlicker.stop();
                  this.scene.player1.lanturnFlicker = null;
                }

                //player is in the chest, and the large struggle is played.
                this.anims.play('vivianVore2ChestStruggle').once('animationcomplete', () => {
                  this.scene.initSoundEffect('woodBarrierSFX','woodHit',0.1);

                  //then have swallow sound effect
                  let temp = this;
                  setTimeout(function(){
                    temp.scene.initSoundEffect('swallowSFX','5',0.02);
                  },800); 

                  setTimeout(function(){
                    temp.scene.initSoundEffect('swallowSFX','5',0.02);
                  },1300); 

                  this.anims.play('vivianHideExtend').once('animationcomplete', () => {

                    //struggle right, and first digestion sound
                    this.scene.initSoundEffect('stomachSFX','3',0.1);
                    this.anims.play('vivianGameRightTilt').once('animationcomplete', () => {
                      this.scene.initSoundEffect('woodBarrierSFX','woodHit',0.1);

                      setTimeout(function(){
                        temp.scene.initSoundEffect('stomachSFX','4',0.1);
                      },800); 

                      setTimeout(function(){
                        temp.scene.initSoundEffect('stomachSFX','5',0.1);
                      },1500); 
                      
                      //chest still for an extended period of time
                      this.anims.play('vivianHideExtend').once('animationcomplete', () => {
                        this.scene.initSoundEffect('stomachSFX','14',0.1);
                        
                      //struggle right, and first digestion sound
                      this.anims.play('vivianGameLeftTilt').once('animationcomplete', () => {
                        this.scene.initSoundEffect('woodBarrierSFX','woodHit',0.1);

                        //big struggle
                        this.anims.play('vivianVore2ChestStruggle').once('animationcomplete', () => {
                          this.scene.initSoundEffect('woodBarrierSFX','woodHit',0.1);
                          //player is digested as chest stops moving.

                          setTimeout(function(){
                            temp.scene.initSoundEffect('stomachSFX','1',0.1);
                          },100); 

                          setTimeout(function(){
                              temp.scene.initSoundEffect('burpSFX','4',0.1);
                            },1600); 

                          //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                          let playerHealthObject = {
                            playerHealth: null
                          };

                          //gets the hp value using a emitter
                          healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);
                          //take the difference of the current max hp and the player current health, then subtract by one to get the damage that would drop the user hp to 1.
  
                          healthEmitter.emit(healthEvent.loseHealth,playerHealthObject.playerHealth);

                          healthEmitter.emit(healthEvent.setSpecialBarFace,'genericDigest',"doesntMatter","Vivian's Belly Buddy");


                          this.anims.play('vivianHideExtendLong').once('animationcomplete', () => {

                            
                            //have vivian pop out
                            this.anims.play('vivianVore2PopOut').once('animationcomplete', () => {

                              this.anims.play('vivianVore2BellySmacks',true);
                              //this.setLoopingSound('jumpySFX','3',0.04,700);
                              this.setLoopingSound('weaponSFX','smack',0.01,800);
                              this.scene.sceneTextBox.amountWIsPressed++;
                              this.scene.sceneTextBox.textInterupt = false;
                              this.animationPlayed = false;
                              //hide ui and dialogue box.
                              this.progressNode("",true);
                              this.scene.sceneTextBox.visible = true;
                              this.dialogueCatch = false;

                            });
                          });
                        });
                      });
                    });
                  });
                });
              });
            });
          });
        }

      }else if(this.currentDictNode.nodeName === "node7"){

        //if player has knocked correctly store the increment so that when we finish this dialogue we can move on to the 
        //next without getting stuck
        this.scene.sceneTextBox.storeNPCInc();
      }else if(this.currentDictNode.nodeName === "nodeD"){
        //if player has knocked correctly store the increment so that when we finish this dialogue we can move on to the 
        //next without getting stuck
        this.anims.play('vivianVore2BellyHug',true);
        this.killSoundLoop();
        
      }else if(this.currentDictNode.nodeName === "nodeE" && this.startGameover === false){
          //set dialogue catch to true
          this.startGameover = true;
          this.startGameoverActivated = false;

      }else if(this.currentDictNode.nodeName === "nodeE" && this.startGameover === true && this.startGameoverActivated === false){
          this.startGameoverActivated  = true;
          this.dialogueCatch = true;

          this.scene.gameoverLocation = "vivianGameover";
          this.scene.enemyThatDefeatedPlayer = bestiaryKey.vivianVore2;
          this.scene.changeToGameover();
          this.scene.sceneTextBox.textInterupt = true;
          this.scene.sceneTextBox.textCoolDown = true;
      }

     }
  }

  overworldShopKnockAnimationView(){

    let selective;
    if(this.scene.playerSex === 0){
      selective = "overworldShopKnockM";
    }else{
      selective = "overworldShopKnockF";
    }
    this.vivianThatDefeatedPlayer = true;

    if(this.inDialogue === false){
      this.nodeHandler("vivian","Behavior2",selective);
    }

     if(this.currentDictNode !== null){
      if(this.currentDictNode.nodeName === "node1" && this.inDialogue ===false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"Knock once.",true);
          this.scene.npcChoice1.textWob();
          this.scene.npcChoice1.setScrollFactor(0);
          this.scene.npcChoice1.addHitbox();
          this.scene.npcChoice1.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice1.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice1.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice1.on('pointerout',function(pointer){
              this.scene.npcChoice1.clearTextTint();
          },this);

          this.scene.npcChoice1.on('pointerdown', function (pointer) {

            this.scene.initSoundEffect('buttonSFX','2',0.07);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //progress to node branch with state name node10
            this.scene.sceneTextBox.amountWIsPressed++;
            this.progressNode("nodeJUNKT");

            this.scene.sound.get("minigameSFX").stop();

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice4.destroy();

            let temp = this;
            setTimeout(function () {
              temp.scene.initSoundEffect('weaponSFX','knock',0.07);
            },300);

            setTimeout(function () {
              temp.inDialogue = false;

              //set variable approperiately
              temp.scene.sceneTextBox.textInterupt = false;

              //progress to node branch with state name node5
              temp.scene.sceneTextBox.amountWIsPressed++;
              temp.progressNode("node2");


              temp.scene.initSoundEffect('creakSFX','wood',0.05);

              //have the camera follow vivian.
              temp.scene.mycamera.startFollow(temp,true);

              if(temp.animationPlayed === false){
            
                temp.animationPlayed = true;
                temp.dialogueCatch = true;
                  
                temp.anims.play('vivianGameVorePopup').once('animationcomplete', () => {
                  temp.anims.play('vivianGameVoreGrabbed',true);
                  temp.animationPlayed = false;
                  temp.scene.player1.visible = false;
                  temp.dialogueCatch = false;
                });
    
              }
                
            }, 1300);

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"Do nothing...",true);
          this.scene.npcChoice4.textWob();
          this.scene.npcChoice4.setScrollFactor(0);
          this.scene.npcChoice4.addHitbox();
          this.scene.npcChoice4.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice4.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice4.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice4.on('pointerout',function(pointer){
              this.scene.npcChoice4.clearTextTint();
          },this);

          this.scene.npcChoice4.on('pointerdown', function (pointer) {
          
            this.inDialogue = false;
          this.scene.initSoundEffect('buttonSFX','2',0.05);

          this.scene.sceneTextBox.textInterupt = false;
          
          //progress to node branch with state name node5
          this.progressNode("node5");

          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice4.destroy();

          },this);

      }else if(this.currentDictNode.nodeName === "node4"){
         //hide player 
          //hide player
          this.scene.player1.visible = false;
          if(this.animationPlayed === false){
            this.animationPlayed = true;
            this.dialogueCatch = true;

            //apply interuption to dialogue
            this.scene.sceneTextBox.textInterupt = true;

            //hide ui and dialogue box.
            this.scene.sceneTextBox.visible = false;

            //chest is closing
            this.scene.initSoundEffect('creakSFX','wood',0.05);
            this.anims.play('vivianVore2InToChest').once('animationcomplete', () => {

              this.anims.play('vivianVore2InToChestLegs').once('animationcomplete', () => {
                
                if(this.scene.player1.lanturnFlicker !== null ){
                  this.scene.player1.lightSource.setRadius(0);
                  this.scene.player1.lanturnFlicker.stop();
                  this.scene.player1.lanturnFlicker = null;
                }

                //player is in the chest, and the large struggle is played.
                this.anims.play('vivianVore2ChestStruggle').once('animationcomplete', () => {
                  this.scene.initSoundEffect('woodBarrierSFX','woodHit',0.1);

                  //then have swallow sound effect
                  let temp = this;
                  setTimeout(function(){
                    temp.scene.initSoundEffect('swallowSFX','5',0.02);
                  },800); 

                  setTimeout(function(){
                    temp.scene.initSoundEffect('swallowSFX','5',0.02);
                  },1300); 

                  this.anims.play('vivianHideExtend').once('animationcomplete', () => {

                    //struggle right, and first digestion sound
                    this.scene.initSoundEffect('stomachSFX','3',0.1);
                    this.anims.play('vivianGameRightTilt').once('animationcomplete', () => {
                      this.scene.initSoundEffect('woodBarrierSFX','woodHit',0.1);

                      setTimeout(function(){
                        temp.scene.initSoundEffect('stomachSFX','4',0.1);
                      },800); 

                      setTimeout(function(){
                        temp.scene.initSoundEffect('stomachSFX','5',0.1);
                      },1500); 
                      
                      //chest still for an extended period of time
                      this.anims.play('vivianHideExtend').once('animationcomplete', () => {
                        this.scene.initSoundEffect('stomachSFX','14',0.1);
                        
                      //struggle right, and first digestion sound
                      this.anims.play('vivianGameLeftTilt').once('animationcomplete', () => {
                        this.scene.initSoundEffect('woodBarrierSFX','woodHit',0.1);

                        //big struggle
                        this.anims.play('vivianVore2ChestStruggle').once('animationcomplete', () => {
                          this.scene.initSoundEffect('woodBarrierSFX','woodHit',0.1);
                          //player is digested as chest stops moving.

                          setTimeout(function(){
                            temp.scene.initSoundEffect('stomachSFX','1',0.1);
                          },100); 

                          setTimeout(function(){
                              temp.scene.initSoundEffect('burpSFX','4',0.1);
                            },1600); 

                            //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                          let playerHealthObject = {
                            playerHealth: null
                          };

                          //gets the hp value using a emitter
                          healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

                          //take the difference of the current max hp and the player current health, then subtract by one to get the damage that would drop the user hp to 1.
                          healthEmitter.emit(healthEvent.loseHealth,playerHealthObject.playerHealth);

                          healthEmitter.emit(healthEvent.setSpecialBarFace,'genericDigest',"doesntMatter","Vivian's Belly Buddy");

                          this.anims.play('vivianHideExtendLong').once('animationcomplete', () => {

                            
                            //have vivian pop out
                            this.anims.play('vivianVore2PopOut').once('animationcomplete', () => {

                              this.anims.play('vivianVore2BellySmacks',true);
                              //this.setLoopingSound('jumpySFX','3',0.04,700);
                              this.setLoopingSound('weaponSFX','smack',0.01,800);
                              this.scene.sceneTextBox.amountWIsPressed++;
                              this.scene.sceneTextBox.textInterupt = false;
                              this.animationPlayed = false;
                              //hide ui and dialogue box.
                              this.progressNode("",true);
                              this.scene.sceneTextBox.visible = true;
                              this.dialogueCatch = false;

                            });
                          });
                        });
                      });
                    });
                  });
                });
              });
            });
          });
        }

      }else if(this.currentDictNode.nodeName === "nodeD"){
        //if player has knocked correctly store the increment so that when we finish this dialogue we can move on to the 
        //next without getting stuck
        this.anims.play('vivianVore2BellyHug',true);
        this.killSoundLoop();
        
      }else if(this.currentDictNode.nodeName === "nodeE" && this.startGameover === false){
          //set dialogue catch to true
          this.startGameover = true;
          this.startGameoverActivated = false;

      }else if(this.currentDictNode.nodeName === "nodeE" && this.startGameover === true && this.startGameoverActivated === false){
          this.startGameoverActivated  = true;
          this.dialogueCatch = true;

          this.scene.gameoverLocation = "vivianGameover";
          this.scene.enemyThatDefeatedPlayer = bestiaryKey.vivianVore2;
          this.scene.changeToGameover();
          this.scene.sceneTextBox.textInterupt = true;
          this.scene.sceneTextBox.textCoolDown = true;
      }

     }
  }

  overworldShop(){

      this.nodeHandler("vivian","Behavior2","overworldShop");
      
      //console.log("this.scene.sceneTextBox.textInterupt: ",this.scene.sceneTextBox.textInterupt);
      //console.log("this.currentDictNode: ",this.currentDictNode);
      if(this.currentDictNode !== null){

        //orient the player so it looks like they are facing vivian.
        if(this.scene.player1.x < this.x){
          this.scene.player1.x = this.x-30;
          this.scene.player1.mainHitbox.x = this.x-30;
          this.scene.player1.flipXcontainer(false);
          this.anims.play('vivianShopIdleLeft',true);
        }else{
          this.scene.player1.x = this.x+30;
          this.scene.player1.mainHitbox.x = this.x+30;
          this.scene.player1.flipXcontainer(true);
          this.anims.play('vivianShopIdleRight',true);
        }

       if(this.currentDictNode.nodeName === "node1" && this.inDialogue ===false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"I want to buy something.",true);
          this.scene.npcChoice2.textWob();
          this.scene.npcChoice2.setScrollFactor(0);
          this.scene.npcChoice2.addHitbox();
          this.scene.npcChoice2.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice2.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice2.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice2.on('pointerout',function(pointer){
              this.scene.npcChoice2.clearTextTint();
          },this);

          this.scene.npcChoice2.on('pointerdown', function (pointer) {
            
            this.inDialogue = false;
            this.scene.initSoundEffect('buttonSFX','2',0.05);

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //progress to node branch with state name node10 special function which ignores lock out of text
            this.progressNode("node8",true);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice3 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"Who are you?",true);
          this.scene.npcChoice3.textWob();
          this.scene.npcChoice3.setScrollFactor(0);
          this.scene.npcChoice3.addHitbox();
          this.scene.npcChoice3.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice3.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice3.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice3.on('pointerout',function(pointer){
              this.scene.npcChoice3.clearTextTint();
          },this);

          this.scene.npcChoice3.on('pointerdown', function (pointer) {
          
            this.inDialogue = false;
          this.scene.initSoundEffect('buttonSFX','2',0.05);

          this.scene.sceneTextBox.textInterupt = false;
          
          //progress to node branch with state name node5
          this.progressNode("node9");

          //destroy itself and other deciosions
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-200,'charBubble',"Just looking around...",true);
          this.scene.npcChoice4.textWob();
          this.scene.npcChoice4.setScrollFactor(0);
          this.scene.npcChoice4.addHitbox();
          this.scene.npcChoice4.setScale(.8);

          //set up dialogue option functionality so they work like buttons
          this.scene.npcChoice4.on('pointerover',function(pointer){
            this.scene.initSoundEffect('buttonSFX','1',0.05);
            this.scene.npcChoice4.setTextTint(0xff7a7a);
          },this);

          this.scene.npcChoice4.on('pointerout',function(pointer){
              this.scene.npcChoice4.clearTextTint();
          },this);

          this.scene.npcChoice4.on('pointerdown', function (pointer) {
          
            this.inDialogue = false;
          this.scene.initSoundEffect('buttonSFX','2',0.05);

          this.scene.sceneTextBox.textInterupt = false;
          
          //progress to node branch with state name node5
          this.progressNode("node15");

          //destroy itself and other deciosions
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          },this);


          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

        }else if(this.currentDictNode.nodeName === "node8" && this.activatedTradeUI === false){

            this.activatedTradeUI = true;

            //makes sure dialogue does not progress and finish while we are in the shop ui.
            //if it does finish... then the text box closes while in ui causing softlock once closing shop ui.
            this.dialogueCatch = true;
            
            let object = {
              NPCRef: this,
            };
    
            this.buyBack = [];

            this.buyBack.push(
              {
                itemID: 16,
                itemName: 'FUEL ICHOR',
                itemDescription: 'FUEL FOR A LANTERN.',
                itemStackable: 1,
                itemAmount: 1,
                itemType: "ammo",
                sellValue: 5
              }
            );
    
            this.buyBack.push(
              {
                itemID: 21,
                itemName: 'LANTERN',
                itemDescription: 'PROVIDES LIGHT IF FUEL IS EQUIPT. TAKES UP RING SLOT.',
                itemStackable: 0,
                itemAmount: 1,
                itemType: "ring",
                sellValue: 999
              }
            );
    
            //make a special object to pass to the listener
            //last part of object is used for sell only once. should be an arrays of bools for each entry.
            let buyArray = {
              array: this.buyBack,
              sellMultiplier: 1,
              buyOnce: [false,true],
              buyOnceFlags: ["null","obtained_lantern"]
            };
    
            //send that object to the emiter so it can be set in the gamehud
            inventoryKeyEmitter.emit(inventoryKey.setUpBuyArray, buyArray);
    
            inventoryKeyEmitter.emit(inventoryKey.activateShop,this.scene,object);
    
            this.scene.sceneTextBox.textInterupt = true;

        }

      }
  }

  voreSequence(){

    let selective;
    if(this.scene.playerSex === 0){
      selective = "voreSequenceM";
    }else{
      selective = "voreSequenceF";
    }
    this.vivianThatDefeatedPlayer = true;

    this.nodeHandler("vivian","Behavior3",selective);

     if(this.currentDictNode !== null){

        //state machine for dialogue 
        if(this.currentDictNode.nodeName === "node1"){
         

          //calls emitter to show the tabtoskip graphic
          skipIndicatorEmitter.emit(skipIndicator.activateSkipIndicator,true);

          //stop the music
          this.scene.sound.get("minigameSFX").stop();

          //hide player 
          this.scene.player1.visible = false;

          this.scene.initSoundEffect('creakSFX','wood',0.05);

          // loop through vivian npc array to cancel all vivian chest tells.
          for(let counter = 0; counter < this.scene.vivianArray.length;counter++){
            //console.log(" this.scene.vivianArray[counter]: ", this.scene.vivianArray[counter]);
            this.scene.vivianArray[counter].stopTell = true;
          }

          //have the camera follow vivian.
          this.scene.mycamera.startFollow(this,true);

           if(this.animationPlayed === false){
        
              this.animationPlayed = true;
              this.dialogueCatch = true;
             
              this.anims.play('vivianGameVorePopup').once('animationcomplete', () => {
                this.scene.initSoundEffect('buttonSFX1','failure',0.05);
                this.anims.play('vivianGameVoreGrabbed',true);
                this.animationPlayed = false;
                this.scene.player1.visible = false;
                this.dialogueCatch = false;
              });
              
            }

        }else if(this.currentDictNode.nodeName === "node3"){
          //hide player 
          //hide player
          this.scene.player1.visible = false;
          if(this.animationPlayed === false){
            this.animationPlayed = true;
            this.dialogueCatch = true;

            //apply interuption to dialogue
            this.scene.sceneTextBox.textInterupt = true;

            //hide ui and dialogue box.
            this.scene.sceneTextBox.visible = false;

            //play animation and on complete allow w to be pressed.
            let temp = this;
            setTimeout(function(){
              temp.scene.initSoundEffect('swallowSFX','5',0.1);
            },800);

            this.anims.play('vivianGameVoreSwallow').once('animationcomplete', () => {
              this.anims.play('vivianGameVoreBellyRub',true);
              this.scene.sceneTextBox.amountWIsPressed++;
              this.scene.sceneTextBox.textInterupt = false;
              this.animationPlayed = false;
              //hide ui and dialogue box.
              this.progressNode("",true);
              this.scene.sceneTextBox.visible = true;
              this.dialogueCatch = false;

              //new function to apply a looping sound to npc
              this.setLoopingSound('stomachSFX','18',0.005,800);
            });
        }
        }else if(this.currentDictNode.nodeName === "node5"){
          this.interuptSoundLoop('stomachSFX','10',0.1,1000);
          this.anims.play('vivianGameVoreBellyStruggle1',true);
        }else if(this.currentDictNode.nodeName === "node6"){
 
          if(this.animationPlayed === false){
            this.animationPlayed = true;
            this.dialogueCatch = true;

            this.killSoundLoop();

            //apply interuption to dialogue
            this.scene.sceneTextBox.textInterupt = true;

            //hide ui and dialogue box.
            this.scene.sceneTextBox.visible = false;

            this.scene.initSoundEffect('stomachSFX','10',0.1);
            
            
            //play animation and on complete allow w to be pressed.
            this.anims.play('vivianGameVoreBellyRumble').once('animationcomplete', () => {
              this.scene.initSoundEffect('weaponSFX','smack',0.1);
              this.anims.play('vivianGameVoreBellySquish').once('animationcomplete', () => {
              
                this.anims.play('vivianGameVoreBellyStruggle2',true);
                this.scene.sceneTextBox.amountWIsPressed++;
                this.scene.sceneTextBox.textInterupt = false;
                this.animationPlayed = false;
                //hide ui and dialogue box.
                this.progressNode("",true);
                this.scene.sceneTextBox.visible = true;
                this.dialogueCatch = false;

              //new function to apply a looping sound to npc
              this.setLoopingSound('stomachSFX','14',0.1,1000);
               });
        
            });
        }

        }else if(this.currentDictNode.nodeName === "node8"){
          //hide player 
          //hide player
          this.scene.player1.visible = false;
          if(this.animationPlayed === false){
            this.animationPlayed = true;
            this.dialogueCatch = true;

            //apply interuption to dialogue
            this.scene.sceneTextBox.textInterupt = true;

            this.killSoundLoop();

            //hide ui and dialogue box.
            this.scene.sceneTextBox.visible = false;

           //play digestion sound.
           this.scene.initSoundEffect('stomachSFX','1',0.1);
           //and burp sound
            this.scene.initSoundEffect('burpSFX','1',0.1);
            //play animation and on complete allow w to be pressed.

            healthEmitter.emit(healthEvent.setSpecialBarFace,'genericDigest',"doesntMatter","Wolf Girl Pudge");

            this.anims.play('vivianGameVoreBellyDigestion').once('animationcomplete', () => {
              this.scene.initSoundEffect('stomachSFX','3',0.1);

                this.anims.play('vivianGameVoreBellyIdle1').once('animationcomplete', () => {
                  this.scene.initSoundEffect('stomachSFX','4',0.1);

                  this.anims.play('vivianGameVoreBellyIdle2').once('animationcomplete', () => {
                     //spit up sound effect.
                    this.scene.initSoundEffect('swallowSFX','4',0.02);

                    this.anims.play('vivianGameVoreBellyCloths').once('animationcomplete', () => {
                      this.anims.play('vivianGameVoreBellyIdle3',true);
                      this.setLoopingSound('jumpySFX','3',0.04,1000);
                      this.scene.sceneTextBox.amountWIsPressed++;
                      this.scene.sceneTextBox.textInterupt = false;
                      this.animationPlayed = false;
                      //hide ui and dialogue box.
                      this.progressNode("",true);
                      this.scene.sceneTextBox.visible = true;
                      this.dialogueCatch = false;
                    });
                  });
                });
            });
        }
        }else if(this.currentDictNode.nodeName === "node9"){
        
        
        }else if(this.currentDictNode.nodeName === "node10" && this.startGameover === false){
          //set dialogue catch to true
          this.startGameover = true;
          this.startGameoverActivated = false;

        }else if(this.currentDictNode.nodeName === "node10" && this.startGameover === true && this.startGameoverActivated === false){
          this.startGameoverActivated  = true;
          this.dialogueCatch = true;

          this.scene.gameoverLocation = "vivianGameover";
          this.scene.enemyThatDefeatedPlayer = bestiaryKey.vivianVore1;
          this.scene.changeToGameover();
          this.scene.sceneTextBox.textInterupt = true;
          this.scene.sceneTextBox.textCoolDown = true;
        }
      }
  }

  tfSequence(){
    //temp route to vore logic since tf isnt complete yet.
    this.nodeHandler("vivian","Behavior3","tfSequence");

     if(this.currentDictNode !== null){

        if(this.currentDictNode.nodeName === "node1"){

          // lets npc know it can skip scene.
          this.vivianThatDefeatedPlayer = true;

          //calls emitter to show the tabtoskip graphic
          skipIndicatorEmitter.emit(skipIndicator.activateSkipIndicator,true);

          //stop the music
          this.scene.sound.get("minigameSFX").stop();

          //hide player 
          this.scene.player1.visible = false;

          this.scene.initSoundEffect('creakSFX','wood',0.05);

          // loop through vivian npc array to cancel all vivian chest tells.
          for(let counter = 0; counter < this.scene.vivianArray.length;counter++){
            //console.log(" this.scene.vivianArray[counter]: ", this.scene.vivianArray[counter]);
            this.scene.vivianArray[counter].stopTell = true;
          }

          //have the camera follow vivian.
          this.scene.mycamera.startFollow(this,true);

           if(this.animationPlayed === false){
        
              this.animationPlayed = true;
              this.dialogueCatch = true;
             
              this.anims.play('vivianTFPopup').once('animationcomplete', () => {
                this.scene.initSoundEffect('buttonSFX1','failure',0.05);
                this.anims.play('vivianTFGrabbed',true);
                this.animationPlayed = false;
                this.scene.player1.visible = false;
                this.dialogueCatch = false;
              });
              
            }

        }else if(this.currentDictNode.nodeName === "node2"){

          this.scene.player1.visible = false;
          if(this.animationPlayed === false){
            this.animationPlayed = true;
            this.dialogueCatch = true;

            //apply interuption to dialogue
            this.scene.sceneTextBox.textInterupt = true;

            //hide ui and dialogue box.
            //this.scene.sceneTextBox.visible = false;
           
            this.anims.play('vivianTFMove').once('animationcomplete', () => {
              this.anims.play('vivianTFInChestIdle',true);
              //this.scene.sceneTextBox.amountWIsPressed++;
              this.scene.sceneTextBox.textInterupt = false;
              this.animationPlayed = false;
              //hide ui and dialogue box.
              //this.progressNode("",true);
              //this.scene.sceneTextBox.visible = true;
              this.dialogueCatch = false;
            });
          }
        }else if(this.currentDictNode.nodeName === "node3"){
        this.scene.player1.visible = false;
          if(this.animationPlayed === false){
            this.animationPlayed = true;
            this.dialogueCatch = true;

            //apply interuption to dialogue
            this.scene.sceneTextBox.textInterupt = true;

            //hide ui and dialogue box.
            //this.scene.sceneTextBox.visible = false;
           
            this.anims.play('vivianTFGrabBottle').once('animationcomplete', () => {
              this.anims.play('vivianTFBottleIdle',true);
              this.scene.sceneTextBox.textInterupt = false;
              this.animationPlayed = false;
              //this.scene.sceneTextBox.visible = true;
              this.dialogueCatch = false;
            });
          }
        
        }else if(this.currentDictNode.nodeName === "node5"){

          this.scene.player1.visible = false;
          if(this.animationPlayed === false){
            this.animationPlayed = true;
            this.dialogueCatch = true;

            //apply interuption to dialogue
            this.scene.sceneTextBox.textInterupt = true;

            //hide ui and dialogue box.
            //this.scene.sceneTextBox.visible = false;
           this.scene.initSoundEffect('swallowSFX','5',0.02);
            this.anims.play('vivianTFBottleToDrink').once('animationcomplete', () => {
              this.anims.play('vivianTFBottleToHitGround').once('animationcomplete', () => {
                this.scene.initSoundEffect('weaponSFX','bottleBounce',0.1);
                this.anims.play('vivianTFBottleToHitGroundFinish').once('animationcomplete', () => {
                  this.scene.initSoundEffect('weaponSFX','bottleClatter',0.1);
                  this.anims.play('vivianTFBottleDrankIdle',true);
                  //this.scene.sceneTextBox.amountWIsPressed++;
                  this.scene.sceneTextBox.textInterupt = false;
                  this.animationPlayed = false;
                  //hide ui and dialogue box.
                  //this.progressNode("",true);
                  //this.scene.sceneTextBox.visible = true;
                  this.dialogueCatch = false;
                });
              });
            });
          }
        }else if(this.currentDictNode.nodeName === "node6"){

          this.scene.player1.visible = false;
          if(this.animationPlayed === false){
            this.animationPlayed = true;
            this.dialogueCatch = true;

            //apply interuption to dialogue
            this.scene.sceneTextBox.textInterupt = true;

            //hide ui and dialogue box.
            //this.scene.sceneTextBox.visible = false;
            
            this.scene.initSoundEffect('curseSFX','curse',0.3);
            this.anims.play('vivianTFTransform').once('animationcomplete', () => {
              this.anims.play('vivianTFTransformedIdle',true);
              this.scene.sceneTextBox.amountWIsPressed++;
              this.scene.sceneTextBox.textInterupt = false;
              this.animationPlayed = false;
              //hide ui and dialogue box.
              this.progressNode("",true);
              //this.scene.sceneTextBox.visible = true;
              this.dialogueCatch = false;
              healthEmitter.emit(healthEvent.setSpecialBarFace,'genericTF',"playerVivianTF","Best Mate Forever");
            });
          }
        
        }else if(this.currentDictNode.nodeName === "node7"){
          
          this.scene.player1.visible = false;
          if(this.animationPlayed === false){
            this.animationPlayed = true;
            this.dialogueCatch = true;

            //apply interuption to dialogue
            this.scene.sceneTextBox.textInterupt = true;

            //hide ui and dialogue box.
            //this.scene.sceneTextBox.visible = false;
           
            this.anims.play('vivianTFMoveToHug').once('animationcomplete', () => {
              this.anims.play('vivianTFHugIdle',true);
              //this.scene.sceneTextBox.amountWIsPressed++;
              this.scene.sceneTextBox.textInterupt = false;
              this.animationPlayed = false;
              //hide ui and dialogue box.
              //this.progressNode("",true);
              //this.scene.sceneTextBox.visible = true;
              this.dialogueCatch = false;
            });
          }
        
        }else if(this.currentDictNode.nodeName === "node8" && this.startGameover === false){
          //set dialogue catch to true
          this.startGameover = true;
          this.startGameoverActivated = false;

        }else if(this.currentDictNode.nodeName === "node8" && this.startGameover === true && this.startGameoverActivated === false){
          this.startGameoverActivated  = true;
          this.dialogueCatch = true;

          this.scene.gameoverLocation = "vivianGameover";
          this.scene.enemyThatDefeatedPlayer = bestiaryKey.vivianTF;
          this.scene.changeToGameover();
          this.scene.sceneTextBox.textInterupt = true;
          this.scene.sceneTextBox.textCoolDown = true;


        }
      }
  }

  playerWinsLantern(){
    this.nodeHandler("vivian","Behavior3","playerWinsLantern");

     if(this.currentDictNode !== null){

      this.scene.player1.x = this.x-30;
      this.scene.player1.mainHitbox.x = this.x-30;
      this.scene.player1.flipXcontainer(false);

        //state machine for dialogue 
        if(this.currentDictNode.nodeName === "node1"){

          //this.scene.playerStuckGrab = true;

          this.scene.initSoundEffect('creakSFX','wood',0.05);

          //stop the music
          this.scene.sound.get("minigameSFX").stop();

          // loop through vivian npc array to cancel all vivian chest tells.
          for(let counter = 0; counter < this.scene.vivianArray.length;counter++){
            //console.log(" this.scene.vivianArray[counter]: ", this.scene.vivianArray[counter]);
            this.scene.vivianArray[counter].stopTell = true;
          }

           if(this.animationPlayed === false){
        
              this.animationPlayed = true;
              this.dialogueCatch = true;
             
              this.anims.play('vivianLosePopUp').once('animationcomplete', () => {
                this.anims.play('vivianLoseIdle',true);
                this.scene.initSoundEffect('buttonSFX1','correct',0.05);
                this.animationPlayed = false;
                this.dialogueCatch = false;

              });
              
            }


        }else if(this.currentDictNode.nodeName === "node3" && this.startGameover === false){
          //set dialogue catch to true
          this.startGameover = true;
          this.startGameoverActivated = false;

          if(this.doOnce === false){

            this.doOnce = true;

            if(!this.animationPlayed){

              this.animationPlayed = true;

              //check flag for lantern
              //make a temp object
              let object = {
                  flagToFind: "obtained_lantern",
                  foundFlag: false,
              };

              //call the emitter to check if the value already was picked up.
              inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, object);

              //give player lantern
              if(object.foundFlag === false){

                //used to tell if the item was added
                let addedToInventory = {
                    added: false
                };
                let item = oneTimeItemArray.obtained_lantern;
                inventoryKeyEmitter.emit(inventoryKey.addItem,item, addedToInventory);

                //give lanturn flag
                //now to add the flag to the player data so the player cant open this container multiple times.
                inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,object.flagToFind);
              }

              //spawn fake lantern that disapears.
              this.scene.initFakeItemDropWithSpeed(this.x+30 , this.y-30 ,21,1000);
              
              //play animation of giving lantern // have the animation player after a period of time
              //or if dialogue is skipped through, then make sure to destroy fake drop on next node.
              this.anims.play('vivianLoseGiveItem').once('animationcomplete', () => {
                    this.anims.play('vivianLoseIdle',true);
                    this.animationPlayed = false;
                });

            
              let temp = this;
              setTimeout(function () {
                temp.animationPlayed = false;
              }, 500);

            }

          }

        }else if(this.currentDictNode.nodeName === "node3" && this.startGameover === true && this.startGameoverActivated === false){
          this.startGameoverActivated  = true;
          this.dialogueCatch = true;

            let playerDataObject = this.scene.makePlayerDataObject();

            //grabs the latests data values from the gamehud. also sets hp back to max hp.
            inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
        
            //then we set the correct location values to the scene transition data.
            playerDataObject.saveX = 576;
            playerDataObject.saveY = 698;
            playerDataObject.playerSex = this.scene.playerSex;
            playerDataObject.playerLocation = "minigameShed";

            // then we save the scene transition data.
            this.scene.saveGame(playerDataObject);

            //kills gameplay emitters so they dont pile up between scenes
            this.scene.clearGameplayEmmitters();

            //stops player momentum in update loop.
            this.scene.playerWarping = true;

            this.scene.portalId = 0;
            //for loop looks through all the looping music playing within a given scene and stops the music.
            for(let counter = 0; counter < this.scene.sound.sounds.length; counter++){
              this.scene.sound.get(this.scene.sound.sounds[counter].key).stop();
            }

            //warps player to the next scene
            this.scene.destination = "messyShed";
            this.scene.cameras.main.fadeOut(500, 0, 0, 0);

            //turns mobile controls back on.
            setTimeout(function () {
              controlKeyEmitter.emit(controlKeyEvent.toggleForStruggle, true);
              controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox, true);
            }, 500);



        }
      }
  }

  playerWinsShell(){
    this.nodeHandler("vivian","Behavior3","playerWinsShell");

     if(this.currentDictNode !== null){

      this.scene.player1.x = this.x-30;
      this.scene.player1.mainHitbox.x = this.x-30;
      this.scene.player1.flipXcontainer(false);

        //state machine for dialogue 
        if(this.currentDictNode.nodeName === "node1"){

          //this.scene.playerStuckGrab = true;

          this.scene.initSoundEffect('creakSFX','wood',0.05);

          // loop through vivian npc array to cancel all vivian chest tells.
          for(let counter = 0; counter < this.scene.vivianArray.length;counter++){
            //console.log(" this.scene.vivianArray[counter]: ", this.scene.vivianArray[counter]);
            this.scene.vivianArray[counter].stopTell = true;
          }

           if(this.animationPlayed === false){
        
              this.animationPlayed = true;
              this.dialogueCatch = true;

               //stop the music
              this.scene.sound.get("minigameSFX").stop();
             
              this.anims.play('vivianLosePopUp').once('animationcomplete', () => {
                this.anims.play('vivianLoseIdle',true);
                this.scene.initSoundEffect('buttonSFX1','correct',0.05);
                this.animationPlayed = false;
                this.dialogueCatch = false;

                 //display currency the player has on screen
                  inventoryKeyEmitter.emit(inventoryKey.displayCurrency);
              });
              
            }

        }else if(this.currentDictNode.nodeName === "node3" && this.startGameover === false){

          //set dialogue catch to true
          this.startGameover = true;
          this.startGameoverActivated = false;

          if(this.doOnce === false){

            this.doOnce = true;

            if(!this.animationPlayed){

              this.animationPlayed = true;

              let shellReward;
              console.log("this.scene.player1.dropChance: ",this.scene.player1.dropChance);
              if(this.scene.player1.dropChance > 1 && this.scene.player1.dropAmount > 1){
                //generate shell reward amount baded on rng + mimic ring bonus + rapier bonus
                shellReward = Math.floor(((Math.random() * 50) + 50)) + Math.floor(((Math.random() * 20) + 10)) + Math.floor(((Math.random() * 20) + 10));
                console.log("player wearing mimic ring for shell bonus for both drop chance and amount",shellReward );
              }else if(this.scene.player1.dropChance > 1 || this.scene.player1.dropAmount > 1){
                //generate shell reward amount baded on rng + mimic ring bonus + rapier bonus
                shellReward = Math.floor(((Math.random() * 50) + 50)) + Math.floor(((Math.random() * 20) + 10));
                console.log("player wearing mimic ring for shell bonus",shellReward );
              }else{
                shellReward =  Math.floor(((Math.random() * 50) + 50));

                console.log("player getting default reward: ",shellReward );
              }

              //subtract amount from players currency
              let currencyObject = {
                  changeType:'+',
                  changeAmount:shellReward,
              };

              inventoryKeyEmitter.emit(inventoryKey.changeCurrency,currencyObject);

              //spawn fake lantern that disapears.
              this.scene.initFakeItemDropWithSpeed(this.x+30 , this.y-30 ,-1,800);
              
              //play animation of giving lantern // have the animation player after a period of time
              //or if dialogue is skipped through, then make sure to destroy fake drop on next node.
              this.anims.play('vivianLoseGiveItem').once('animationcomplete', () => {
                    this.anims.play('vivianLoseIdle',true);
                    this.animationPlayed = false;
                });

            
              let temp = this;
              setTimeout(function () {
                temp.animationPlayed = false;
              }, 500);

            }

          }

        }else if(this.currentDictNode.nodeName === "node3" && this.startGameover === true && this.startGameoverActivated === false){
          this.startGameoverActivated  = true;
          this.dialogueCatch = true;

            let playerDataObject = this.scene.makePlayerDataObject();

            //grabs the latests data values from the gamehud. also sets hp back to max hp.
            inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
        
            //then we set the correct location values to the scene transition data.
            playerDataObject.saveX = 576;
            playerDataObject.saveY = 698;
            playerDataObject.playerSex = this.scene.playerSex;
            playerDataObject.playerLocation = "minigameShed";

            // then we save the scene transition data.
            this.scene.saveGame(playerDataObject);

            //kills gameplay emitters so they dont pile up between scenes
            this.scene.clearGameplayEmmitters();

            //stops player momentum in update loop.
            this.scene.playerWarping = true;

            this.scene.portalId = 0;
            //for loop looks through all the looping music playing within a given scene and stops the music.
            for(let counter = 0; counter < this.scene.sound.sounds.length; counter++){
              this.scene.sound.get(this.scene.sound.sounds[counter].key).stop();
            }

            //warps player to the next scene
            this.scene.destination = "messyShed";
            this.scene.cameras.main.fadeOut(500, 0, 0, 0);

            //turns mobile controls back on. 
            setTimeout(function () {
              controlKeyEmitter.emit(controlKeyEvent.toggleForStruggle, true);
              controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox, true);
            }, 500);

        }
      }

  }

  //called by the shop ui.
  sellButton(){

    //defines a line of dialogue to be displayed while in the shop ui
    this.scene.sceneTextBox.soundType = "lightVoice";

    this.textToDisplay += 
    'Ok,                      '+
    'I will take that off     '+
    'your hands.              ';

    console.log("this.textToDisplay: ",this.textToDisplay);
    

    this.profileArray.push('vivianSquish');

    //update the dialogue in the next box.
    this.scene.sceneTextBox.setText(this.textToDisplay);
    //this.scene.sceneTextBox.formatText();
    this.scene.sceneTextBox.setProfileArray(this.profileArray);

    //progress the dialogue by one stage so the button moves dialogue forward.
    this.scene.sceneTextBox.progressDialogue();
           
  }

  //called by the shop ui.
  buyButton(){

    //defines a line of dialogue to be displayed while in the shop ui
    this.scene.sceneTextBox.soundType = "lightVoice";

    this.textToDisplay += 
    'Deal!                    '+
    'hope it is useful to     '+
    'you!                     ';

    //console.log("this.textToDisplay: ",this.textToDisplay);
    

    this.profileArray.push('vivianHappy');

    //update the dialogue in the next box.
    this.scene.sceneTextBox.setText(this.textToDisplay);

    //this.scene.sceneTextBox.formatText();
    this.scene.sceneTextBox.setProfileArray(this.profileArray);

    //progress the dialogue by one stage so the button moves dialogue forward.
    this.scene.sceneTextBox.progressDialogue();
           
  }

  buyOnceButton(){

    //defines a line of dialogue to be displayed while in the shop ui
    this.scene.sceneTextBox.soundType = "lightVoice";

    this.textToDisplay += 
    'Wait really?!?!?         '+
    'I mean...                '+
    'Deal!                     ';

    //console.log("this.textToDisplay: ",this.textToDisplay);
    

    this.profileArray.push('vivianShocked');

    //update the dialogue in the next box.
    this.scene.sceneTextBox.setText(this.textToDisplay);

    //this.scene.sceneTextBox.formatText();
    this.scene.sceneTextBox.setProfileArray(this.profileArray);

    //progress the dialogue by one stage so the button moves dialogue forward.
    this.scene.sceneTextBox.progressDialogue();
           
    //sneaky could put money bags flag set here, so its added with the obtained lantern flag.
    inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"cleaningRich");
    //other alternative is have a array of arrays that have flag string in them. that way multiple flags could be activaten in the buycontainer
  }

  //called by the shop ui.
  buyButtonFail(){

    //defines a line of dialogue to be displayed while in the shop ui
    this.scene.sceneTextBox.soundType = "lightVoice";

    this.textToDisplay += 
    'You dont have enough.    '+
    'Come on....              '+
    'Dont waste my time.      ';

    console.log("this.textToDisplay: ",this.textToDisplay);
    

    this.profileArray.push('vivianAngry');

    //update the dialogue in the next box.
    this.scene.sceneTextBox.setText(this.textToDisplay);
    //this.scene.sceneTextBox.formatText();
    this.scene.sceneTextBox.setProfileArray(this.profileArray);

    //progress the dialogue by one stage so the button moves dialogue forward.
    this.scene.sceneTextBox.progressDialogue();
           
  }

  //called by the shop ui.
  sellSwitch(){

    //defines a line of dialogue to be displayed while in the shop ui
    this.scene.sceneTextBox.soundType = "lightVoice";

    this.textToDisplay += 
    'Sell huh?                '+
    'Just dont sell me junk   '+
    'please...                ';

    console.log("this.textToDisplay: ",this.textToDisplay);
    

    this.profileArray.push('vivianSquish');

    //update the dialogue in the next box.
    this.scene.sceneTextBox.setText(this.textToDisplay);
    //this.scene.sceneTextBox.formatText();
    this.scene.sceneTextBox.setProfileArray(this.profileArray);

    //progress the dialogue by one stage so the button moves dialogue forward.
    this.scene.sceneTextBox.progressDialogue();
           
  }

  //called by the shop ui.
  buySwitch(){

    //defines a line of dialogue to be displayed while in the shop ui
    this.scene.sceneTextBox.soundType = "lightVoice";

    this.textToDisplay += 
    'What are ya buyin? Heh.  '+
    '                         '+
    '                         ';

    console.log("this.textToDisplay: ",this.textToDisplay);
    

    this.profileArray.push('vivianSmug');

    //update the dialogue in the next box.
    this.scene.sceneTextBox.setText(this.textToDisplay);
    //this.scene.sceneTextBox.formatText();
    this.scene.sceneTextBox.setProfileArray(this.profileArray);

    //progress the dialogue by one stage so the button moves dialogue forward.
    this.scene.sceneTextBox.progressDialogue();
           
  }

  gameOverVore(){
    this.anims.play('vivianVoreGameover',true);
  }
  gameOverVore2(){
    this.anims.play('vivianVore2Gameover',true);
  }
  gameOverTF(){
    this.anims.play('vivianTFGameover',true);
  }

  
}