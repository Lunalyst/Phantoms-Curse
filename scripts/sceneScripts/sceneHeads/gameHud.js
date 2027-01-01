//this class is to factor out ui elements that we want to keep inbetween scenes by making a scene that is active and overlayed over the current scene
class gameHud extends A3SoundEffects {
  
    constructor(){
      // scene settings
      super({key: 'gameHud',active: false,physics:{default:'arcade'}});

      //gamehud variables
      this.healthDisplay;
      this.grabbed = false;
      this.KeyDisplay;
      this.skipIndicator;
      this.loadCoolDown = false;
      this.saveCoolDown = false;
      this.signCoolDown = false;
      this.playerInventory;
      this.playerStorage;
      this.inventoryTween;
      this.weaponDes;
      this.ringDes;
      this.isPaused = false;
      this.pausedInTextBox = false;
      // save data within the game hud.
      this.playerSex;
      this.playerLocation;
      this.inventoryDataArray;
      this.playerBestiaryData;
      this.playerSkillsData;
      this.playerSaveSlotData;
      this.flagValues;
      this.settings;
      this.skipIndicator; 
      this.saveGraphicDelay = false; 
      this.isStorageOpen = false;
      this.displayCurrencyIcon = null;

      this.debugToggle = true;

      this.travelMap = null;

      this.screenWidth = 1200;
      this.screenHeight = 900;

    }

    //loads gamehud sprites
    preload(){
           
      //hud specific 
      this.load.spritesheet('inventory', 'assets/hudElements/inventoryScreen.png',{frameWidth: 969 , frameHeight: 714 });
      this.load.spritesheet('inventoryBorder', 'assets/hudElements/inventoryBorder.png',{frameWidth: 618 , frameHeight: 618 });
      this.load.spritesheet('storage', 'assets/hudElements/storageInventory.png',{frameWidth: 621 , frameHeight: 621 });
     
      this.load.spritesheet('shop', 'assets/hudElements/shop-ui.png',{frameWidth: 630 , frameHeight: 750 });
      this.load.spritesheet('shopSlot', 'assets/hudElements/shop-slot-ui.png',{frameWidth: 390 , frameHeight: 114 });
      
      this.load.spritesheet('optionsMenu', 'assets/hudElements/optionsMenu.png',{frameWidth: 1260 , frameHeight: 2160 });

      this.load.spritesheet('inventorySlots', 'assets/hudElements/InventorySlots.png',{frameWidth: 96 , frameHeight: 96 });
      this.load.spritesheet('damageTypes', 'assets/hudElements/damage_types.png',{frameWidth: 96 , frameHeight: 96 });
      this.load.spritesheet('closingButton', 'assets/hudElements/closingButton.png',{frameWidth: 51, frameHeight: 51 });

      this.load.spritesheet('healthBar', 'assets/hudElements/hpBar.png',{frameWidth: 1179, frameHeight: 159 });
      this.load.spritesheet('hpBarCurseStage', 'assets/hudElements/hpBarCurseStage.png',{frameWidth: 96, frameHeight: 159 });
      //this.load.spritesheet('hpBarFace', 'assets/hudElements/hpBarFace.png',{frameWidth: 96, frameHeight: 159 });
      
      this.load.spritesheet('hpBarFaceMale', 'assets/hudElements/hpBarFaceMale.png',{frameWidth: 96, frameHeight: 159 });
      this.load.spritesheet('hpBarFaceFemale', 'assets/hudElements/hpBarFaceFemale.png',{frameWidth: 96, frameHeight: 159 });
      this.load.spritesheet('hpBarFaceMilo', 'assets/hudElements/hpBarFaceMilo.png',{frameWidth: 96, frameHeight: 159 });
      
      this.load.spritesheet('bossBar', 'assets/hudElements/bossBar.png',{frameWidth: 1083, frameHeight: 75});
      this.load.spritesheet('struggleBar', 'assets/hudElements/struggleBar.png',{frameWidth: 441, frameHeight: 45 });
      this.load.spritesheet('bestiary1', 'assets/hudElements/bestiary1.png',{frameWidth: 462, frameHeight: 630 });
      this.load.spritesheet('bestiary2', 'assets/hudElements/bestiary2.png',{frameWidth:  462, frameHeight: 630 });
      this.load.spritesheet('bestiary3', 'assets/hudElements/bestiary3.png',{frameWidth:  462, frameHeight: 630 });
      this.load.spritesheet('UIControls', 'assets/hudElements/UIControls.png',{frameWidth: 99, frameHeight: 99 });
      this.load.spritesheet('inventoryLabels', 'assets/hudElements/inventoryLabels.png',{frameWidth: 51, frameHeight: 23 });
      this.load.spritesheet('buttons', 'assets/hudElements/buttons.png',{frameWidth: 75, frameHeight: 75 });
      this.load.spritesheet('mobileButtons', 'assets/hudElements/mobileButtons.png',{frameWidth: 213, frameHeight: 213 });
      
      this.load.spritesheet('KukoNuiMap', 'assets/hudElements/KukoNuiMap.png',{frameWidth: 633, frameHeight: 633 });
      this.load.spritesheet("fastTravelDot" , "assets/hudElements/fastTravelDot.png" , {frameWidth: 99 , frameHeight: 105 });


      this.load.image('hitbox', 'assets/gameObjects/hitbox.png');


      //this.load.spritesheet('skill', 'assets/skillsBook.png',{frameWidth: 462, frameHeight: 630 });
      this.load.image('TABToSkip', 'assets/hudElements/tabToSkip.png');
      this.load.image('TABToGiveUp', 'assets/hudElements/tabToGiveUp.png');

      this.load.audioSprite('buttonSFX','audio/used-audio/button-sounds/button-sounds.json',[
        "audio/used-audio/button-sounds/button-sounds.mp3"
      ]);
      
      this.load.audioSprite('buttonSFX1','audio/used-audio/button-sounds/button-sounds.json',[
        "audio/used-audio/button-sounds/button-sounds.mp3"
      ]);

      //level containers for hud.
      //this.load.spritesheet('containerScreen', 'assets/containerScreen.png',{frameWidth: 525 , frameHeight: 519 });

      this.load.scenePlugin({
        key: 'rexuiplugin',
        url: 'lib/vendors/rexuiplugin.min.js',
        sceneKey: 'rexUI'
      });
    
    }

    //sets up gamehud elements and emitters.
    create(){
        
        console.log("create function in hud activated")
        startTimeTest("game hud setup");

        this.cameras.main.roundPixels = true;

        //creates fadeout when fadeout function is called in the camera object
        this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, (cam, effect) => {
          location.reload();
          console.log("reloading?");
        })
        
        // need this to keep track of pointer position
        this.pointer = this.input.activePointer;

        //when launched always ensures the scene is at the top layer.
        this.scene.bringToTop();

        //puts the hud to the top of the scene display order.
        hudDepthEmitter.on(hudDepth.toTop,() =>{
          this.scene.bringToTop();
        });

        //creates a health bar object, needs to be ahead of loading data so that the warped hp value can be set.
        this.healthDisplay = new hpBar(this,237,30);

        //creates a health bar object, needs to be ahead of loading data so that the warped hp value can be set.
        this.bossHealthDisplay = new bossBar(this,this.screenWidth/2,880);
        
        /*let that = this;
        setTimeout(function () {
          that.struggleEventBar = new sceneStruggleBar(this, 450, 450);
        }, 1000);*/

        this.struggleEventBar = new sceneStruggleBar(this,this.screenWidth/2-145, 590);
        
        //first we need the data from the json which was updated by the titlescreen or another screen
        this.loadGameHudData();

        this.healthDisplay.setFace();

        //set volume for groups before any sounds activate to ensure the values are loaded.
        this.setupSoundGroupVolumes(this.settings.musicVolume, this.settings.ambienceVolume);


        //health object emmitter listeners which allow classes outside this scope to interact with the hud and vice versa
        healthEmitter.on(healthEvent.loseHealth,(damage) =>{
            console.log('emitter activating damage to health: ', damage)

            this.healthDisplay.scene = this;
            console.log("this.healthDisplay.scene: ",this.healthDisplay.scene);
            this.healthDisplay.damageCoolDown = false;
            this.healthDisplay.calcDamage(damage)
            console.log('health is now:  ', this.healthDisplay.playerHealth)            
        });

        //health object emmitter listeners which allow classes outside this scope to interact with the hud and vice versa
        healthEmitter.on(healthEvent.reduceCurse,(damage) =>{
          console.log('emitter reducing curse by: ', damage)
          this.healthDisplay.calcCurseReduction(damage);
          console.log('curse is now:  ', this.healthDisplay.playerCurse);        
        });

        //health object emmitter listeners which allow classes outside this scope to interact with the hud and vice versa
        healthEmitter.on(healthEvent.reduceFull,(damage) =>{
          console.log('emitter reducing full by: ', damage)
          this.healthDisplay.calcFullReduction(damage);
          console.log('full is now:  ', this.healthDisplay.playerFull);        
        });
        
        healthEmitter.on(healthEvent.gainHealth,(healing) =>{
            console.log('emitter activating healing')
            this.healthDisplay.calcHealing(healing)
        });

        healthEmitter.on(healthEvent.curseBuildUp,(healing) =>{
          console.log('building up curse: ',healing)

          this.healthDisplay.calcCurseBuildUp(healing);
        });

        healthEmitter.on(healthEvent.fullBuildUp,(healing) =>{
          console.log('building up full: ',healing)

          this.healthDisplay.calcFullBuildUp(healing);
        });
        
        healthEmitter.on(healthEvent.maxHealth,() =>{
          console.log('emitter activating health to max')
          this.healthDisplay.maxHealth();
        });

        healthEmitter.on(healthEvent.maxCurse,() =>{
          console.log('emitter activating curse to max')
          this.healthDisplay.maxCurse();
        });

        healthEmitter.on(healthEvent.maxFull,() =>{
          console.log('emitter activating full to max')
          this.healthDisplay.maxFull();
        });

        healthEmitter.on(healthEvent.clearCurse,() =>{
          console.log('emitter activating curse cleared')
          this.healthDisplay.clearCurse();
        });

        healthEmitter.on(healthEvent.returnHealth,(healthObject) =>{
            //console.log('emitter returning health value')
            healthObject.playerHealth = this.healthDisplay.playerHealth;
            healthObject.playerMaxHealth = this.healthDisplay.playerHealthMax;
            healthObject.playerCurse = this.healthDisplay.playerCurse;
            healthObject.playerCurseMax = this.healthDisplay.playerCurseMax;
            healthObject.playerFull = this.healthDisplay.playerFull;
            healthObject.playerFullMax = this.healthDisplay.playerFullMax;
            

        });

        healthEmitter.on(healthEvent.upgradeHealth,() =>{

          //makes sure upgrades do not go above the limit.
          if(this.playerSaveSlotData.playerHealthUpgrades < 10){

            //increments the upgrade value in the save data
            this.playerSaveSlotData.playerHealthUpgrades += 1;

            //calls the function to upgrade the hp
            this.healthDisplay.setUpgradeSize(this.playerSaveSlotData.playerHealthUpgrades);

          }

          //heals player to full.
          this.healthDisplay.maxHealth();
        });

        //boss emitters
        healthEmitter.on(healthEvent.loseBossHealth,(damage) =>{
            console.log('emitter activating damage to bossHealthDisplay: ', damage)
            this.bossHealthDisplay.damageCoolDown = false;
            this.bossHealthDisplay.calcDamage(damage)
            console.log('health is now:  ', this.bossHealthDisplay.playerHealth)            
        });
        
        healthEmitter.on(healthEvent.gainBossHealth,(healing) =>{
            console.log('emitter activating Boss healing')
            this.bossHealthDisplay.calcHealing(healing)
        });
        
        healthEmitter.on(healthEvent.maxBossHealth,() =>{
          console.log('emitter activating Boss health to max')
          this.bossHealthDisplay.maxHealth();
        });

        healthEmitter.on(healthEvent.returnBossHealth,(healthObject) =>{
            //console.log('emitter returning health value')
            healthObject.bossHealth = this.bossHealthDisplay.bossHealth;
            healthObject.bossMaxHealth = this.healthDisplay.bossHealthMax;
          
        });

        healthEmitter.on(healthEvent.setBossHealth,(healthObject) =>{
            //console.log('emitter returning health value')
            this.bossHealthDisplay.setBossHp(healthObject.bossHealth,healthObject.bossMaxHealth);
            this.bossHealthDisplay.setBossName(healthObject.bossName);
          
        });

        healthEmitter.on(healthEvent.setBossHealthVisible,(visible) =>{
            this.bossHealthDisplay.visible = visible;
        });

        healthEmitter.on(healthEvent.healthVisibility,(visible) =>{
            this.healthDisplay.visible = visible;
        });

        healthEmitter.on(healthEvent.setMiloHealth,(active,masked) =>{
            this.healthDisplay.miloMode = active;
            this.healthDisplay.miloMask = masked;
            this.healthDisplay.miloTransition();
        });

        healthEmitter.on(healthEvent.setMiloUnmask,() =>{
            this.healthDisplay.miloMask = false;
            this.healthDisplay.updateDisplay();
        });

        //emitter for trigger special hpbarface animations. 
        healthEmitter.on(healthEvent.setSpecialBarFace,(triggerString, animationText,nameText) =>{
          console.log("activating face animation: ",this.healthDisplay.specialFaceMap);
          this.healthDisplay.specialFaceActive = true;
          this.healthDisplay.specialFaceMap[triggerString](animationText,nameText);
        });


        struggleEmitter.on(struggleEvent.activateStruggleBar,(visible) =>{
          //console.log("setting this.struggleEventBar.visible: ", visible);
          this.struggleEventBar.visible = visible;  

        });

        struggleEmitter.on(struggleEvent.setStruggleBarScreenLoc,(x,y) =>{
          this.struggleEventBar.x = x;
          this.struggleEventBar.y = y;

        });

        struggleEmitter.on(struggleEvent.setDefaultStruggleBarLoc,() =>{
          this.struggleEventBar.x = this.screenWidth/2-145;
          this.struggleEventBar.y = 590;

        });

        struggleEmitter.on(struggleEvent.updateStruggleBar,(struggleAmount) =>{
          
          //console.log("setting struggleAmount: ", struggleAmount);
          this.struggleEventBar.setStruggleAmount(struggleAmount);  

        });

        struggleEmitter.on(struggleEvent.updateStruggleBarCap,(struggleCap) =>{
          //console.log("setting struggleCap: ", struggleCap);
          this.struggleEventBar.setStruggleCap(struggleCap);  

        });

          //sets the upgrade size of the player hp bar
          //console.log("this.playerSaveSlotData.playerHealthUpgrades", this.playerSaveSlotData.playerHealthUpgrades)
          this.healthDisplay.setUpgradeSize(this.playerSaveSlotData.playerHealthUpgrades);

          //updates the health display so the values are shown correctly on the hp bar
          this.healthDisplay.updateDisplay();

          //adds the only direct input the hud needs which is the mouse inputs.
          this.input.mouse.capture = true;

          //variables for the positions of the mobile control buttons.
          let mobileX = 150;
          let mobileY = 750;

          //make a group which has all the mobile controls in it except the inventory key.
          this.mobileGroup = new Phaser.GameObjects.Group(this);

          let gamehudtemp = this;
          
          //define a key and make it interactive
          this.mobileW = new mobileButton(this,mobileX,mobileY-90).setInteractive(this.input.makePixelPerfect());
          this.mobileGroup.add(this.mobileW);
          this.mobileW.playWKey(0);

          //define a emitter so that the gameplay scene can check if the key is being used
          controlKeyEmitter.on(controlKeyEvent.activateWKey,(object) =>{
            object.isDown = this.mobileW.IsPressed;
          });

          //function mimics functionality of justdown, so our button can only be pressed once until it is freed
          controlKeyEmitter.on(controlKeyEvent.justDownWKey,(object) =>{

            if(this.mobileW.isJustDown === true){

              this.mobileW.isJustDown = false;
              this.mobileW.IsPressed = false;

              object.isDown = true;

            }else{
              object.isDown = false;
            }
            
          });

          //pointer events when button is pressed to activate set pressed to true in the key object
          this.mobileW.on('pointerdown', function (pointer) {
            this.mobileW.IsPressed = true;
            this.mobileW.isJustDown = true;
            this.mobileW.playWKey(1);
          },this);
          
          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileW.on('pointerup',function(pointer){
            this.mobileW.IsPressed = false;
            this.mobileW.isJustDown = false;
            this.mobileW.playWKey(0);
          },this);

          this.mobileW.on('pointerout',function(pointer){
            this.mobileW.IsPressed = false;
            this.mobileW.isJustDown = false;
            this.mobileW.playWKey(0);
          },this);

          this.mobileA = new mobileButton(this,mobileX-90,mobileY).setInteractive(this.input.makePixelPerfect());
          this.mobileGroup.add(this.mobileA);
          this.mobileA.playAKey();

          //define a emitter so that the gameplay scene can check if the key is being used
          controlKeyEmitter.on(controlKeyEvent.activateAKey,(object) =>{
            object.isDown = this.mobileA.IsPressed;
          });

          //function mimics functionality of justdown, so our button can only be pressed once until it is freed
          controlKeyEmitter.on(controlKeyEvent.justDownAKey,(object) =>{

            if(this.mobileA.isJustDown === true){
              
              this.mobileA.isJustDown = false;
              this.mobileA.IsPressed = false;

              object.isDown = true;

            }else{
              object.isDown = false;
            }
            
          });

          //pointer events when button is pressed to activate set pressed to true in the key object
          this.mobileA.on('pointerdown', function (pointer) {
            this.mobileA.IsPressed = true;
            this.mobileA.isJustDown = true;
            this.mobileA.playAKey(1);
          },this);
          
          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileA.on('pointerup',function(pointer){
            this.mobileA.IsPressed = false;
            this.mobileA.isJustDown = false;
            this.mobileA.playAKey(0);
          },this);

          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileA.on('pointerout',function(pointer){
            this.mobileA.IsPressed = false;
            this.mobileA.isJustDown = false;
            this.mobileA.playAKey(0);
          },this);

          this.mobileS = new mobileButton(this,mobileX,mobileY+90).setInteractive(this.input.makePixelPerfect());
          this.mobileGroup.add(this.mobileS);
          this.mobileS.playSKey();

          //define a emitter so that the gameplay scene can check if the key is being used
          controlKeyEmitter.on(controlKeyEvent.activateSKey,(object) =>{
            object.isDown = this.mobileS.IsPressed;
          });

          //function mimics functionality of justdown, so our button can only be pressed once until it is freed
          controlKeyEmitter.on(controlKeyEvent.justDownSKey,(object) =>{

            if(this.mobileS.isJustDown === true){
              
              this.mobileS.isJustDown = false;
              this.mobileS.IsPressed = false;

              object.isDown = true;

            }else{

              object.isDown = false;
            }
            
          });

          //pointer events when button is pressed to activate set pressed to true in the key object
          this.mobileS.on('pointerdown', function (pointer) {
            this.mobileS.IsPressed = true;
            this.mobileS.isJustDown = true;
            this.mobileS.playSKey(1);
          },this);
          
          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileS.on('pointerup',function(pointer){
            this.mobileS.IsPressed = false;
            this.mobileS.isJustDown = false;
            this.mobileS.playSKey(0);
          },this);

          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileS.on('pointerout',function(pointer){
            this.mobileS.IsPressed = false;
            this.mobileS.isJustDown = false;
            this.mobileS.playSKey(0);
          },this);

          this.mobileD = new mobileButton(this,mobileX+90,mobileY).setInteractive(this.input.makePixelPerfect());
          this.mobileGroup.add(this.mobileD);
          this.mobileD.playDKey();

          //define a emitter so that the gameplay scene can check if the key is being used
          controlKeyEmitter.on(controlKeyEvent.activateDKey,(object) =>{
            object.isDown = this.mobileD.IsPressed;
          });

          //function mimics functionality of justdown, so our button can only be pressed once until it is freed
          controlKeyEmitter.on(controlKeyEvent.justDownDKey,(object) =>{

            if(this.mobileD.isJustDown === true){
              
              this.mobileD.isJustDown = false;
              this.mobileD.IsPressed = false;
              this.mobileD.playDKey(0);

              object.isDown = true;

            }else{

              object.isDown = false;
            }
            
          });

          //pointer events when button is pressed to activate set pressed to true in the key object
          this.mobileD.on('pointerdown', function (pointer) {
            this.mobileD.IsPressed = true;
            this.mobileD.isJustDown = true;
            this.mobileD.playDKey(1);
          },this);
          
          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileD.on('pointerup',function(pointer){
            this.mobileD.IsPressed = false;
            this.mobileD.isJustDown =false;
            this.mobileD.playDKey(0);
          },this);

          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileD.on('pointerout',function(pointer){
            this.mobileD.IsPressed = false;
            this.mobileD.isJustDown =false;
            this.mobileD.playDKey(0);
          },this);

          this.mobileJMP = new mobileButton(this,this.screenWidth-190,mobileY+100).setInteractive(this.input.makePixelPerfect());
          this.mobileGroup.add(this.mobileJMP);
          this.mobileJMP.playJMPKey();

          //define a emitter so that the gameplay scene can check if the key is being used
          controlKeyEmitter.on(controlKeyEvent.activateJMPKey,(object) =>{
            object.isDown = this.mobileJMP.IsPressed;
          });

          //function mimics functionality of justdown, so our button can only be pressed once until it is freed
          controlKeyEmitter.on(controlKeyEvent.justDownSpaceKey,(object) =>{
        
            if(this.mobileJMP.isJustDown === true){

              this.mobileJMP.isJustDown = false;
              this.mobileJMP.IsPressed = false;
              this.mobileJMP.playJMPKey(0);

              object.isDown = true;

            }else{
              object.isDown = false;
            }
            
          });

          //pointer events when button is pressed to activate set pressed to true in the key object
          this.mobileJMP.on('pointerdown', function (pointer) {
            this.mobileJMP.IsPressed = true;
            this.mobileJMP.isJustDown = true;
            this.mobileJMP.playJMPKey(1);
          },this);
          
          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileJMP.on('pointerup',function(pointer){
            this.mobileJMP.IsPressed = false;
            this.mobileJMP.isJustDown = false;
            this.mobileJMP.playJMPKey(0);
          },this);

          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileJMP.on('pointerout',function(pointer){
            this.mobileJMP.IsPressed = false;
            this.mobileJMP.isJustDown = false;
            this.mobileJMP.playJMPKey(0);
          },this);

          this.mobileATK = new mobileButton(this,this.screenWidth-230,mobileY).setInteractive(this.input.makePixelPerfect());
          this.mobileGroup.add(this.mobileATK);
          this.mobileATK.playATKKey();

          //define a emitter so that the gameplay scene can check if the key is being used
          controlKeyEmitter.on(controlKeyEvent.activateATKKey,(object) =>{
            object.isDown = this.mobileATK.IsPressed;
          });

          //function mimics functionality of justdown, so our button can only be pressed once until it is freed
          controlKeyEmitter.on(controlKeyEvent.justDownATKKey,(object) =>{

            if(this.mobileATK.isJustDown === true){
              
              this.mobileATK.isJustDown = false;
              this.mobileATK.IsPressed = false;
              this.mobileATK.playATKKey(0);

              object.isDown = true;

            }else{
              object.isDown = false;
            }
            
          });
          //pointer events when button is pressed to activate set pressed to true in the key object
          this.mobileATK.on('pointerdown', function (pointer) {
            this.mobileATK.IsPressed = true;
            this.mobileATK.isJustDown =true;
            this.mobileATK.playATKKey(1);
          },this);
          
          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileATK.on('pointerup',function(pointer){
            this.mobileATK.IsPressed = false;
            this.mobileATK.isJustDown =false;
            this.mobileATK.playATKKey(0);
          },this);

          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileATK.on('pointerout',function(pointer){
            this.mobileATK.IsPressed = false;
            this.mobileATK.isJustDown =false;
            this.mobileATK.playATKKey(0);
          },this);

          //==========================================================================================
          this.mobileSpecial = new mobileButton(this,this.screenWidth-230,mobileY-100).setInteractive(this.input.makePixelPerfect());
          this.mobileGroup.add(this.mobileSpecial);
          this.mobileSpecial.playSpecialKey();

          //define a emitter so that the gameplay scene can check if the key is being used
          controlKeyEmitter.on(controlKeyEvent.activateSpecialKey,(object) =>{
            object.isDown = this.mobileSpecial.IsPressed;
          });

          //function mimics functionality of justdown, so our button can only be pressed once until it is freed
          controlKeyEmitter.on(controlKeyEvent.justDownSpecialkey,(object) =>{
        
            if(this.mobileSpecial.isJustDown === true){

              this.mobileSpecial.isJustDown = false;
              this.mobileSpecial.IsPressed = false;
              this.mobileSpecial.playSpecialKey(0);

              object.isDown = true;

            }else{
              object.isDown = false;
            }
            
          });

          //pointer events when button is pressed to activate set pressed to true in the key object
          this.mobileSpecial.on('pointerdown', function (pointer) {
            this.mobileSpecial.IsPressed = true;
            this.mobileSpecial.isJustDown = true;
            this.mobileSpecial.playSpecialKey(1);
          },this);
          
          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileSpecial.on('pointerup',function(pointer){
            this.mobileSpecial.IsPressed = false;
            this.mobileSpecial.isJustDown = false;
            this.mobileSpecial.playSpecialKey(0);
          },this);

          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileSpecial.on('pointerout',function(pointer){
            this.mobileSpecial.IsPressed = false;
            this.mobileSpecial.isJustDown = false;
            this.mobileSpecial.playSpecialKey(0);
          },this);
          //==========================================================================================

          this.mobileConsume = new mobileButton(this,this.screenWidth-80,mobileY).setInteractive(this.input.makePixelPerfect());
          this.mobileGroup.add(this.mobileConsume);
          this.mobileConsume.playConsumeKey();

          //define a emitter so that the gameplay scene can check if the key is being used
          controlKeyEmitter.on(controlKeyEvent.activateConsumeKey,(object) =>{
            object.isDown = this.mobileConsume.IsPressed;
          });

          //function mimics functionality of justdown, so our button can only be pressed once until it is freed
          controlKeyEmitter.on(controlKeyEvent.justDownConsumekey,(object) =>{
        
            if(this.mobileConsume.isJustDown === true){

              this.mobileConsume.isJustDown = false;
              this.mobileConsume.IsPressed = false;
              this.mobileConsume.playConsumeKey(0);

              object.isDown = true;

            }else{
              object.isDown = false;
            }
            
          });

          //pointer events when button is pressed to activate set pressed to true in the key object
          this.mobileConsume.on('pointerdown', function (pointer) {
            this.mobileConsume.IsPressed = true;
            this.mobileConsume.isJustDown = true;
            this.mobileConsume.playConsumeKey(1);
          },this);
          
          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileConsume.on('pointerup',function(pointer){
            this.mobileConsume.IsPressed = false;
            this.mobileConsume.isJustDown = false;
            this.mobileConsume.playConsumeKey(0);
          },this);

          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileConsume.on('pointerout',function(pointer){
            this.mobileConsume.IsPressed = false;
            this.mobileConsume.isJustDown = false;
            this.mobileConsume.playConsumeKey(0);
          },this);

          //==========================================================================================

          this.mobileBlock = new mobileButton(this,this.screenWidth-80,mobileY-100).setInteractive(this.input.makePixelPerfect());
          this.mobileGroup.add(this.mobileBlock);
          this.mobileBlock.playBlockKey();

          //define a emitter so that the gameplay scene can check if the key is being used
          controlKeyEmitter.on(controlKeyEvent.activateBlockKey,(object) =>{
            object.isDown = this.mobileBlock.IsPressed;
          });

          //function mimics functionality of justdown, so our button can only be pressed once until it is freed
          controlKeyEmitter.on(controlKeyEvent.justDownBlockkey,(object) =>{
        
            if(this.mobileBlock.isJustDown === true){

              this.mobileBlock.isJustDown = false;
              this.mobileBlock.IsPressed = false;
              this.mobileBlock.playBlockKey(0);

              object.isDown = true;

            }else{
              object.isDown = false;
            }
            
          });

          //pointer events when button is pressed to activate set pressed to true in the key object
          this.mobileBlock.on('pointerdown', function (pointer) {
            this.mobileBlock.IsPressed = true;
            this.mobileBlock.isJustDown = true;
            this.mobileBlock.playBlockKey(1);
          },this);
          
          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileBlock.on('pointerup',function(pointer){
            this.mobileBlock.IsPressed = false;
            this.mobileBlock.isJustDown = false;
            this.mobileBlock.playBlockKey(0);
          },this);

          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileBlock.on('pointerout',function(pointer){
            this.mobileBlock.IsPressed = false;
            this.mobileBlock.isJustDown = false;
            this.mobileBlock.playBlockKey(0);
          },this);

          //==========================================================================================

          this.mobileInventory = new mobileButton(this,this.screenWidth-60,mobileY+100).setInteractive(this.input.makePixelPerfect());
          this.mobileInventory.playInventoryKey();

          //define a emitter so that the gameplay scene can check if the key is being used
          controlKeyEmitter.on(controlKeyEvent.activateInventoryIndicatorKey,(object) =>{
            object.isDown = this.mobileInventory.IsPressed;
          });

          //pointer events when button is pressed to activate set pressed to true in the key object
          this.mobileInventory.on('pointerdown', function (pointer) {
            this.mobileInventory.IsPressed = true;
          },this);
          
          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileInventory.on('pointerup',function(pointer){
            this.mobileInventory.IsPressed = false;
          },this);

          //pointer even so that when the button is not being pressed, set value to false.
          this.mobileInventory.on('pointerout',function(pointer){
            this.mobileInventory.IsPressed = false;
          },this);

          //when player dies the prompt to skip animations need to pop up.
          this.skipIndicator = this.add.sprite(this.screenWidth-90, 840,'TABToSkip').setInteractive(this.input.makePixelPerfect());
          this.skipIndicator.setScale(0.8);
          this.skipIndicator.visible = false;
          this.skipIndicatorIsPressed = false;
          this.skipIndicator.setScrollFactor(0);

          //if tabtoskip is clicked then 
          this.skipIndicator.on('pointerdown', function (pointer) {
            console.log("pressing skip indicator button")
            gamehudtemp.skipIndicatorIsPressed = true;
          });

          //define a emitter so that the gameplay scene can check if the key is being used
          controlKeyEmitter.on(controlKeyEvent.activateSkipIndicatorKey,(object) =>{
            //console.log("gamehudtemp.skipIndicatorIsPressed: ",gamehudtemp.skipIndicatorIsPressed)
            if(this.skipIndicatorIsPressed === true){
              
              this.skipIndicatorIsPressed = false;
              
              object.isDown = true;

            }else{

              object.isDown = false;
            }
          });

          //when player dies the prompt to skip animations need to pop up.
          this.giveUpIndicator = this.add.sprite(this.screenWidth-150, 840,'TABToGiveUp').setInteractive(this.input.makePixelPerfect());
          this.giveUpIndicator.setScale(1/3);
          this.giveUpIndicator.visible = false;
          this.giveUpIndicatorIsPressed = false;
          this.giveUpIndicator.setScrollFactor(0);

          //if tabtoskip is clicked then 
          this.giveUpIndicator.on('pointerdown', function (pointer) {
            console.log("pressing skipindicator button")
            gamehudtemp.giveUpIndicatorIsPressed = true;
          });

          //define a emitter so that the gameplay scene can check if the key is being used
          controlKeyEmitter.on(controlKeyEvent.activateGiveUpIndicatorKey,(object) =>{
            if(this.giveUpIndicatorIsPressed === true){
              
              this.giveUpIndicatorIsPressed = false;
              
              object.isDown = true;

            }else{

              object.isDown = false;
            }
          });

          //emitter to hide the mobile controls if the player enters dialogue
          controlKeyEmitter.on(controlKeyEvent.toggleForTextBox,(toggle) =>{

            //check if the mobile controls are even visible.
            console.log("this.settings:: ",this.settings);
            console.log("this.settings.currentMobileControls: ",this.settings.mobileControls);
           if(this.settings.mobileControls === true){
              //if so then set the visibility of A,D,S,ATK,JMP,and Inventory.
              this.mobileA.visible = toggle;
              this.mobileS.visible = toggle;
              this.mobileD.visible = toggle;
              this.mobileJMP.visible = toggle;
              this.mobileATK.visible = toggle;
              this.mobileSpecial.visible = toggle;
              this.mobileBlock.visible = toggle;
              this.mobileConsume.visible = toggle;
              this.mobileInventory.visible = toggle;
            //otherwise we only want to toggle the inventory button
            }else{
              this.mobileInventory.visible = toggle;
            }
            
          });

          //emitter to hide the mobile controls if the player enters dialogue
          controlKeyEmitter.on(controlKeyEvent.toggleForInventory,(toggle) =>{

            //check if the mobile controls are even visible.
            console.log("this.playerInventory.settingsUI.currentMobileControls: ",this.playerInventory.settingsUI.currentMobileControls)
            if(this.playerInventory.settingsUI.currentMobileControls === true){
              //if so then set the visibility of A,D,S,ATK,JMP,and Inventory.
              this.mobileW.visible = toggle;
              this.mobileA.visible = toggle;
              this.mobileS.visible = toggle;
              this.mobileD.visible = toggle;
              this.mobileJMP.visible = toggle;
              this.mobileATK.visible = toggle;
              this.mobileSpecial.visible = toggle;
              this.mobileBlock.visible = toggle;
              this.mobileConsume.visible = toggle;
            //otherwise we only want to toggle the inventory button
            }else{
              this.mobileW.visible = false;
              this.mobileA.visible = false;
              this.mobileS.visible = false;
              this.mobileD.visible = false;
              this.mobileJMP.visible = false;
              this.mobileATK.visible = false;
              this.mobileSpecial.visible = false;
              this.mobileBlock.visible = false;
              this.mobileConsume.visible = false;
            }
            
          });

          //emitter to hide the mobile controls if the player enters dialogue
          controlKeyEmitter.on(controlKeyEvent.toggleForStruggle,(toggle) =>{

            //check if the mobile controls are even visible.
            if(this.settings.mobileControls === true){
              //if so then set the visibility of A,D,S,ATK,JMP,and Inventory.
              this.mobileJMP.visible = toggle;
              this.mobileATK.visible = toggle;
              this.mobileInventory.visible = toggle;
              this.mobileSpecial.visible = toggle;
              this.mobileBlock.visible = toggle;
              this.mobileConsume.visible = toggle;
            //otherwise we only want to toggle the inventory button
            }else{
              this.mobileInventory.visible = toggle;
            }
            
          });

          this.playerShop = null;

          //sets the buy array in the shop ui
          inventoryKeyEmitter.on(inventoryKey.setUpBuyArray,(object) =>{
            console.log("sending buyarray to shop array.",)
            //if the shop ui isnt already created.
            if(this.playerShop === null){
              //adds player storage ui
              this.playerShop = new shop(this,this.screenWidth/2-160,250+25);
              //this.playerShop.applyUIControlElements();

              //makes a tween for the inventory object so the interior is see through
              this.playerShopTween1 = this.tweens.add({
                targets:this.playerShop.shopInterior,
                alpha: { from: 1, to: 0.8 },
                ease: 'Sine.InOut',
                duration: 500,
                yoyo: false
              });

            //makes a tween for the inventory object so the interior is see through
            this.playerShopTween2  = this.tweens.add({
              targets:this.playerShop.playerInventoryInterior,
              alpha: { from: 1, to: 0.8 },
              ease: 'Sine.InOut',
              duration: 500,
              yoyo: false
            });

            //makes the player inventory slot
            this.playerShop.generateSlots(this);

            // applys interactions to the object apart of the inventory. 
            this.playerShop.applyInteractionToSlots(this);

            //set the buy array in the shop ui
            this.playerShop.setBuyArray(object.array);

            //sets the cost multiplier in the shop ui
            this.playerShop.setUpCostMultiplier(object.sellMultiplier);

            //if check to see if buy once is defined in shop ui object.
            this.playerShop.setUpBuyOnce(object.buyOnce, object.buyOnceFlags);

            }
             

          });

          inventoryKeyEmitter.on(inventoryKey.destroyBuyArray,() =>{

            console.log("destroying shop inventory ui since we are done using it.",)
            //clears slots, but also importantly, updates the players real data array.
            this.playerShop.SaveAndClearSlots();

            //destroy the shop ui container
            this.playerShop.destroy();
            this.playerShop = null;

            //stop the tweens for the containers.
            this.playerShopTween1.stop();
            this.playerShopTween2.stop();
            
          });


           //sets the buy array in the shop ui
          inventoryKeyEmitter.on(inventoryKey.createMap,(object) =>{

            console.log("setting up map for fast travel.",)
            //if the shop ui isnt already created.

            if(this.travelMap === null){
              //adds player storage ui
              this.travelMap = new fastTravelMap(this,this.screenWidth/2,350, object.NPCRef);
              
              //set npc ref in object.
              this.travelMap.npc = object.NPCRef;

            }
             

          });

          inventoryKeyEmitter.on(inventoryKey.destroyMap,() =>{

            console.log("destroying shop inventory ui since we are done using it.",)

            //destroy the shop ui container
            this.travelMap.destroy();
            this.travelMap = null;
            
          });


          //emitter to reduce item amount in inventory takes a reduction number, and slotLocation.
          inventoryKeyEmitter.on(inventoryKey.reduceItemAmount,(slotLocation, reduction) =>{
             //console.log("reducing slot ", slotLocation, "reduction ",reduction);
            //reduces item amount by redcution amount.
            this.inventoryDataArray[slotLocation].itemAmount = this.inventoryDataArray[slotLocation].itemAmount - reduction;
            
            //check to see if the value is at or below zero,
            if(this.inventoryDataArray[slotLocation].itemAmount <= 0){

              //if so then sent that item to a blank slot.
              let temp = {
                itemID: 0,
                itemName: ' ',
                itemDescription: ' ',
                itemStackable: 1,
                itemAmount: 0,
                itemType: "",
                sellValue: 0
              } 

              this.inventoryDataArray[slotLocation] = temp;

            }
              
            
          });

          //emitter to search the inventory, to see if a item is present use for non stackable items only!
          inventoryKeyEmitter.on(inventoryKey.isSingleItemInInventory,(object) =>{
            
            console.log("find item in inventory object: ",object )

            //then we need to search the inventory to see if the player has the object in there inventory.
            for(let counter = 5; counter <= 19 ;counter++){

              //if the item exists in the inventory
              if(this.inventoryDataArray[counter].itemID === object.findId){
                console.log("found instance of item with id :",object.findId);
                object.wasFound = true;
                object.foundInventoryLoc = counter;
                break;
              }

            }

            if(object.wasFound === false){
              console.log("no item with id :",object.findId, " was found :( ");
            }

          });

          //emitter to search the inventory, to see if a item is present.
          inventoryKeyEmitter.on(inventoryKey.ismultipleItemsInInventory,(object) =>{
            
            console.log("find item in inventory object: ",object )

            //sudo code for when i need this
            //need to pass in a object with an array.
            //that object stores any stack fo that item we find,
            //that way at the end of finding all of those stacks in the inventory
            //we can tell if theres enough for what the quest needs.

            //this would be implemented if theres a quest where a npc nees 5 of a renewable item.
            //find me 10 slime globs as an example.
            //player could have multipe stacks of that item spread out in the inventory. so we find them all
            //then tally them up.

            //then we need to search the inventory to see if the player has the object in there inventory.
            for(let counter = 5; counter <= 19 ;counter++){

              //if the item exists in the inventory
              if(this.inventoryDataArray[counter].itemID === oneTimeItemArray[object.oneTimeKey].itemID){
               
              }

            }

          });

          inventoryKeyEmitter.on(inventoryKey.getCurrency,(returnObject) =>{
            returnObject.currency = this.playerSaveSlotData.currency;
          });

          inventoryKeyEmitter.on(inventoryKey.changeCurrency,(returnObject) =>{

            let originalAmount = this.playerSaveSlotData.currency;
            //subtract internal value
            if(returnObject.changeType === "-"){
             this.playerSaveSlotData.currency = this.playerSaveSlotData.currency - returnObject.changeAmount;
            }else if(returnObject.changeType === "+"){
             this.playerSaveSlotData.currency = this.playerSaveSlotData.currency + returnObject.changeAmount;
            }
            let newAmount = this.playerSaveSlotData.currency;
            //call function to update currency display.
            this.currencyAnimation(this,originalAmount,newAmount);

            //make a recursive function using time out, to decrease the amount until it reaches the correct one.
            console.log("this.playerSaveSlotData.currency: ",this.playerSaveSlotData.currency)
            
          });

          inventoryKeyEmitter.on(inventoryKey.displayCurrency,() =>{

            if(this.displayCurrencyIcon === null){
              this.displayCurrencyIcon = new shellMark(this,100,93+20+20);
              this.displayCurrencyLetters = new makeText(this,this.displayCurrencyIcon.x + 39,this.displayCurrencyIcon.y+25,'charBubble',""+ this.playerSaveSlotData.currency);
              //this.displayCurrencyIcon.setScale(.6);
              this.displayCurrencyIcon.visible = true;
            }else{
              this.displayCurrencyIcon.destroy();
              this.displayCurrencyIcon = null;
              this.displayCurrencyLetters.textFadeOutAndDestroy(0);
            }
             

          });


          //emitter to return the save slot
          inventoryKeyEmitter.on(inventoryKey.getSaveSlot,(object) =>{
            console.log("this.playerSaveSlotData.saveSlot: ",this.playerSaveSlotData.saveSlot);
            console.log("object.saveSlot: ",object.saveSlot);
            object.saveSlot = this.playerSaveSlotData.saveSlot;
          });
          

          //emitter to return the updated data within the gamehud as the game is playing.
          inventoryKeyEmitter.on(inventoryKey.getCurrentData,(object) =>{
            //sets values for saving
            object.playerHpValue = this.healthDisplay.playerHealth;
            object.inventoryArray = this.inventoryDataArray;
            object.playerBestiaryData = this.playerBestiaryData;
            object.playerSkillsData = this.playerSkillsData;
            object.playerSaveSlotData = this.playerSaveSlotData;
            object.flagValues = this.flagValues;
            object.settings = this.settings;
            object.dreamReturnLocation = this.dreamReturnLocation;

            object.playerCurseValue = this.healthDisplay.playerCurse;
            object.playerFullValue = this.healthDisplay.playerFull;

            //set for save object so it can set hp to max.
            object.playerMaxHP = this.healthDisplay.playerHealthMax;

            //
            object.forageValues = this.forageValues;

            object.playerHomeData = this.playerHomeData;
          });

          //game saved graphic
          inventoryKeyEmitter.on(inventoryKey.playGameSaved,() =>{
            //game saved text
            if(this.saveGraphicDelay === false){
              this.saveGraphicDelay = true;
              this.savedText = new makeText(this,0,895,'charBubble'," GAME SAVED... ");
              this.savedText.textWave();
              this.savedText.textFadeOutAndDestroy(3000);
              let scene = this;
              setTimeout(function(){
                scene.savedText.destroy();
                scene.saveGraphicDelay = false;
              },3000);
              this.savedText.visible = true;
              this.savedText.setDepth(51);
            }
            
            
          });

          inventoryKeyEmitter.on(inventoryKey.playCustomMessage,(message) =>{

            if(this.saveGraphicDelay === false){
              this.saveGraphicDelay = true;
              this.savedText = new makeText(this,20,895,'charBubble',message);
              this.savedText.textWave();
              this.savedText.textFadeOutAndDestroy(3000);
              let scene = this;
              setTimeout(function(){
                scene.savedText.destroy();
                scene.saveGraphicDelay = false;
              },3000);
              this.savedText.visible = true;
              this.savedText.setDepth(51);
            }
          });

          // create inventory hub object
          this.playerInventory = new inventory(this,130,145);
          
          //makes a tween for the inventory object so the interior is see through
          this.inventoryTween = this.tweens.add({
              targets:this.playerInventory.inventoryInterior,
              alpha: { from: 1, to: 0.8 },
              ease: 'Sine.InOut',
              duration: 500,
              yoyo: false
          });
          //add inventory tweens to both the border of the player inventory, and the storage box

          //makes the player inventory slot
          this.playerInventory.generateSlots(this);

          // applys interactions to the object apart of the inventory. 
          this.playerInventory.applyInteractionToSlots(this);
        
          //emitter to opem and close the inventory when the tab input is recieved from the scene
          inventoryKeyEmitter.on(inventoryKey.activateWindow,(scene,bypass) =>{
              //opens inventory so long as the storage locker isnt open.
              //console.log("this.isStorageOpen: ",this.isStorageOpen);
              if(this.isStorageOpen === false){
                this.playerInventory.setView(scene,this,bypass);
              }
          });

          //emitter to opem and close the inventory when the tab input is recieved from the scene
          inventoryKeyEmitter.on(inventoryKey.inventoryVisible,(visible) =>{
              
            this.playerInventory.visible = false;
              
          });

          //emitter to check if key exists in foraging object
          inventoryKeyEmitter.on(inventoryKey.checkForageValue,(object) =>{
              
            console.log("checking to see if foraging locations has been added : ",object);

            for (let [key, value] of Object.entries(this.forageValues)) {

              console.log("TESTING EQUAlity,object.keyToFind:",object.keyToFind," key ",key)
              if (object.keyToFind === key) {
                console.log("found key!")
                object.foundKey = true;
                object.abundance = this.forageValues[object.keyToFind].abundance
                console.log("this.forageValues: ",this.forageValues);
              }
            }


            if( object.foundKey === false){
              console.log("could not find key, making it!")
              this.forageValues[object.keyToFind] = 
              {
                abundance: 100
              };
            }

          

              
          });

          //case to reduce abundance fo areas abundance value
          inventoryKeyEmitter.on(inventoryKey.reduceForageValue,(playerLocation,value) =>{

            if(this.forageValues[playerLocation].abundance > 0 ){
              console.log("value of abundance at : ",playerLocation," to ",this.forageValues[playerLocation].abundance);

              this.forageValues[playerLocation].abundance = this.forageValues[playerLocation].abundance - value;

              console.log("reduced value of abundance at : ",playerLocation," to ",this.forageValues[playerLocation].abundance);
            }else{
               console.log("value of abundance at : ",playerLocation," is already at zero. ");
            }

            console.log("object: ",this.forageValues);
 
          });

          inventoryKeyEmitter.on(inventoryKey.increaseForageValue,(incrementValue) =>{

            console.log("increasing all foraging values.");
            
            console.log("this.forageValues: ",this.forageValues);
            for (let [key, value] of Object.entries(this.forageValues)) {

              if(this.forageValues[key].abundance + incrementValue <= 100){
                this.forageValues[key].abundance = this.forageValues[key].abundance + incrementValue;
              }else{
                this.forageValues[key].abundance = 100;
              }

              console.log("this.forageValues[ ",key," ].abundance: ",this.forageValues[key].abundance);
                 
            }
 
          });


          this.playerStorage = null;

          //emitter to setup the storage ui
          inventoryKeyEmitter.on(inventoryKey.makeStorage,() =>{
            if(this.playerStorage === null){
                        //adds player storage ui
              this.playerStorage = new storage(this,this.screenWidth/2-160,190+17);
              this.playerStorage.applyUIControlElements();

                //makes a tween for the inventory object so the interior is see through
                this.storageTween1 = this.tweens.add({
                  targets:this.playerStorage.storageInterior,
                  alpha: { from: 1, to: 0.8 },
                  ease: 'Sine.InOut',
                  duration: 500,
                  yoyo: false
                });

              //makes a tween for the inventory object so the interior is see through
              this.storageTween2 = this.tweens.add({
                targets:this.playerStorage.playerInventoryInterior,
                alpha: { from: 1, to: 0.8 },
                ease: 'Sine.InOut',
                duration: 500,
                yoyo: false
              });

              //makes the player inventory slot
              this.playerStorage.generateSlots(this);

              // applys interactions to the object apart of the inventory. 
              this.playerStorage.applyInteractionToSlots(this);

            }
          });

          //emitter to destroy the storage ui
          inventoryKeyEmitter.on(inventoryKey.destroyStorage,() =>{
            if(this.playerStorage !== null){
              console.log("destroying shop inventory ui since we are done using it.",)
              //destroy the shop ui container
              this.playerStorage.destroy();
              this.playerStorage = null;

              //stop the tweens for the containers.
              this.storageTween1.stop();
              this.storageTween2.stop();

            }
          });

          //emitter to opem and close the inventory when the tab input is recieved from the scene
          inventoryKeyEmitter.on(inventoryKey.activateStorage,(scene) =>{
            console.log("activating storage emitter");
            this.playerStorage.setView(scene,this);
          });

           //emitter to open and close the inventory when the tab input is recieved from the scene
           inventoryKeyEmitter.on(inventoryKey.activateShop,(scene,object) =>{
            console.log("activating shop emitter",object);
            this.playerShop.setNPCRef(object.NPCRef);
            this.playerShop.setView(scene,this);
          });

          //activates storage locker ui
          inventoryKeyEmitter.on(inventoryKey.activateWindowWithContainer,(scene) =>{
            this.playerInventory.setView(scene,this);

            
          });

          //emitter so other classes can acess the players inventory 
          inventoryKeyEmitter.on(inventoryKey.getInventory,(playerDataObject) =>{
            //console.log("this.inventoryDataArray in inventoryKey.getInventory:" ,this.inventoryDataArray);
            playerDataObject.playerInventoryData = this.inventoryDataArray;
          });

          //important emitter called by warp to set the new location. important for the back to title screen button in settings.
          inventoryKeyEmitter.on(inventoryKey.setLocation,(location) =>{
              this.playerLocation = location;
          });

          //emitter to tell when the inventory is open or no so we can close it if the player gets grabbed ect.
          inventoryKeyEmitter.on(inventoryKey.isWindowOpen,(object) =>{
            object.isOpen =  this.playerInventory.isOpen;
          });

          //emitter so itemdrops can be added to the inventory.
          inventoryKeyEmitter.on(inventoryKey.addItem,(item,addedToInventory) => {
     
            console.log("ADDING item to inventory: ",item);
            let itemAdded = false;

            //need to add a extra case.
            //check to see if the item is in the player inventory at all.
            let itemStackExists = false;
            let addableStackLocation = null;

            //++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
            //need to check if there is a valid item stack to add to the players inventory
            for(let counter = 5; counter < 20 ;counter++){
              if(this.inventoryDataArray[counter].itemID === item.itemID && this.inventoryDataArray[counter].itemStackable === 1 && this.inventoryDataArray[counter].itemAmount + item.itemAmount < 65){
                itemStackExists = true;
                addableStackLocation = counter;
                break;

              }
            }


            //loop through inventory item array to see if the item added already been picked up. 19.
              for(let counter = 5; counter < 20 ;counter++){

                  console.log("this.inventoryDataArray[counter].itemID ",this.inventoryDataArray[counter].itemID," === item.ItemID: ",item.itemID);
                  console.log("this.inventoryDataArray[counter].itemStackable ",this.inventoryDataArray[counter].itemStackable,",=== 1");
                  console.log("this.inventoryDataArray[counter].itemAmount ",this.inventoryDataArray[counter].itemAmount," + item.itemAmount: ",item.itemAmount);

                  //if the item id matches, and the item is stackable, and the total amount does not go above 64 and the item has not already been added then add the item recieved to the item allready in the inventory.
                  if(this.inventoryDataArray[counter].itemID === item.itemID && this.inventoryDataArray[counter].itemStackable === 1 && this.inventoryDataArray[counter].itemAmount + item.itemAmount < 65){
                    
                    console.log("item stack adds to less than 65")
                    
                    //adds the item to the item in the inventory.
                    this.inventoryDataArray[counter].itemAmount = this.inventoryDataArray[counter].itemAmount + item.itemAmount;
                    //lets the check function know if it sucessfully put a item in the inventory.
                    itemAdded = true;
                    //item added so break out of the loop.
                    break;
                  
                  //alternatively, if the item amount plus the inventory object would create a stack larger than 64  we increase the stack to 64 and make a new stack.
                  }else if(this.inventoryDataArray[counter].itemID === item.itemID && this.inventoryDataArray[counter].itemStackable === 1 && this.inventoryDataArray[counter].itemAmount + item.itemAmount > 64 && this.inventoryDataArray[counter].itemAmount !== 64){
                    
                    console.log("item stack adds to more than 64")
                    //set the value in the item to be added to the difference.
                    item.itemAmount = (this.inventoryDataArray[counter].itemAmount + item.itemAmount) - 64;
                    //then set the initial value  of the item in the inventory to 64
                    this.inventoryDataArray[counter].itemAmount = 64;
                    //break out of loop not setting item added as there is still a item that needs to be added. goes to the next loop.
                    break;
                  
                  // else if the id at this space is zero, then place that item, but only if we know there isnt a stack the item can be filled into.
                  }else if(this.inventoryDataArray[counter].itemID === 0 && !itemStackExists){
                    //adds the item to the item in the inventory.
                    this.inventoryDataArray[counter] = item;

                    itemAdded = true;

                    //item added so break out of the loop.
                    break;
                  }
              }

              //if the item doesnt exist in the players inventory or that item slot is full, then add it to the nearest item slot that is empty.
              if(itemAdded === false){

                 //need to check if there is a valid item stack to add to the players inventory
                for(let counter = 20; counter < this.inventoryDataArray.length;counter++){
                  if(this.inventoryDataArray[counter].itemID === item.itemID && this.inventoryDataArray[counter].itemStackable === 1 && this.inventoryDataArray[counter].itemAmount + item.itemAmount < 65){
                    itemStackExists = true;
                    addableStackLocation = counter;
                    break;

                  }
                }

                //loop through inventory item array
                for(let counter = 20; counter < this.inventoryDataArray.length;counter++){

                  //if the item id matches, and the item is stackable, and the total amount does not go above 64 and the item has not already been added then add the item recieved to the item allready in the inventory.
                  if(this.inventoryDataArray[counter].itemID === item.itemID && this.inventoryDataArray[counter].itemStackable === 1 && this.inventoryDataArray[counter].itemAmount + item.itemAmount < 65){
                    
                    console.log("item stack adds to less than 65")
                    
                    //adds the item to the item in the inventory.
                    this.inventoryDataArray[counter].itemAmount = this.inventoryDataArray[counter].itemAmount + item.itemAmount;
                    //lets the check function know if it sucessfully put a item in the inventory.
                    itemAdded = true;
                    inventoryKeyEmitter.emit(inventoryKey.playCustomMessage,"ITEM ADDED TO STORAGE.");
                    //item added so break out of the loop.
                    break;
                  
                  //alternatively, if the item amount plus the inventory object would create a stack larger than 64  we increase the stack to 64 and make a new stack.
                  }else if(this.inventoryDataArray[counter].itemID === item.itemID && this.inventoryDataArray[counter].itemStackable === 1 && this.inventoryDataArray[counter].itemAmount + item.itemAmount > 64 && this.inventoryDataArray[counter].itemAmount !== 64){
                    
                    console.log("item stack adds to more than 64")
                    //set the value in the item to be added to the difference.
                    item.itemAmount = (this.inventoryDataArray[counter].itemAmount + item.itemAmount) - 64;
                    //then set the initial value  of the item in the inventory to 64
                    this.inventoryDataArray[counter].itemAmount = 64;
                    //break out of loop not setting item added as there is still a item that needs to be added. goes to the next loop.
                    break;
                  
                  // else if the id at this space is zero, then place that item, but only if we know there isnt a stack the item can be filled into.
                  }else if(this.inventoryDataArray[counter].itemID === 0 && !itemStackExists){
                    //adds the item to the item in the inventory.
                    this.inventoryDataArray[counter] = item;

                    itemAdded = true;
                    inventoryKeyEmitter.emit(inventoryKey.playCustomMessage,"ITEM ADDED TO STORAGE.");

                    //item added so break out of the loop.
                    break;
                  }
                }
          
                //if the item still has not been added, then we need to expand the storage array, so add a new page to the storage.
                //if inventory does not have 100 slots, then add those slots.
                if(itemAdded === false) {

                  for(let counter = 0; counter < 25; counter++){

                    //for some reason, by defininging the object here, it creates new instances of the object, so that all the items in the array,
                    //are not refrencing the same object like it would be if this variable was defined outside this for loop.
                    let item = {
                        itemID: 0,
                        itemName: ' ',
                        itemDescription: ' ',
                        itemStackable: 1,
                        itemAmount: 0 ,
                        itemType: "",
                        sellValue: 0
                    };
            
                    this.inventoryDataArray.push(item);
                  }
                  
                  //attemot to add the item after space increase.
                  for(let counter = 5; counter < this.inventoryDataArray.length;counter++){

                    //if the item id is empty then add the new item to that id.
                    //note, add here a check for the first and second item slot so things that arnt, a weapon, ring, clothing item, or ammo end dont end up in those slots.
                    if(this.inventoryDataArray[counter].itemID === 0 ){
                      //adds the item to the item in the inventory.
                      this.inventoryDataArray[counter] = item;
  
                      itemAdded = true;

                      inventoryKeyEmitter.emit(inventoryKey.playCustomMessage,"ITEM ADDED TO STORAGE AND STORAGE EXPANDED.");
  
                      //item added so break out of the loop.
                      break;
                    }
                  }
                }  

                console.log("this.inventoryDataArray: ",this.inventoryDataArray);
                
                


              }

            

              //if the player inventory is full, then place the item in the players storage.
              //but first you have to check if the players storage has space.

              addedToInventory.added = itemAdded;
              console.log("addedToInventory.added: ",addedToInventory.added)
              console.log("this.inventoryDataArray: ",this.inventoryDataArray)

          });

          //emitter that adds a container flag so that we can define a container give it a flag, and set that flag all from the init of that container object.
          inventoryKeyEmitter.on(inventoryKey.addContainerFlag,(containerString) =>{

            //pushes a value to the containerflags array in the flags object apart of player data.
            //console.log("containerString: ",containerString);
            this.flagValues.containerFlags.push(containerString);

            //console.log("adding flag to players flag data: ",this.flagValues);

          });

          //emitter to check if the value within this.flagValues.containerFlags exists. if it set object to true. otherwise, set it to false.
          inventoryKeyEmitter.on(inventoryKey.checkContainerFlag,(object) =>{
            console.log("after emitterchecking if flag exists. : ",object);

            for (let [key, value] of Object.entries(this.flagValues.containerFlags)) {
              //console.log("TESTING EQUAlity,key:",key," object.flagToFind: ",object.flagToFind, " value:", value)
              if (object.flagToFind  === value) {
                  object.foundFlag = true;
              }
              }

          console.log("search for flag complete: ",object);
          console.log("this.flagValues.containerFlags: ",this.flagValues.containerFlags);

          });

          //emitter to check if the value within this.flagValues.containerFlags exists. if it set object to true. otherwise, set it to false.
          inventoryKeyEmitter.on(inventoryKey.removeContainerFlag,(object) =>{
            console.log("after emitterchecking if flag exists. : ",object);

            for (let [key, value] of Object.entries(this.flagValues.containerFlags)) {
              //console.log("TESTING EQUAlity,key:",key," object.flagToFind: ",object.flagToFind, " value:", value)
              if (object.flagToFind  === value) {
                console.log("found flag: ",object.flagToFind, "now removing flag");
                this.flagValues.containerFlags.splice(key, 1);
                object.foundFlag = true;
                }
              }

              if(object.foundFlag === true){
                 console.log("delete flag: ",object);
              }else{
                console.log("could not find flag to delete: ",object);
              }
          console.log("this.flagValues.containerFlags: ",this.flagValues.containerFlags);

          });

          inventoryKeyEmitter.on(inventoryKey.checkBestiaryFlag,(object) =>{
            console.log("after emitterchecking if bestiary value exists. : ",object);
            
            console.log("this.playerBestiaryData: ",this.playerBestiaryData)
            //search for the string value in this.flagValues.containerFlags
            for (let [key, value] of Object.entries(this.playerBestiaryData)) {
              //console.log("TESTING EQUAlity,key:",key," object.flagToFind: ",object.flagToFind, " value:", value)
              if (object.flagToFind  === key && value === 1) {
                  object.foundFlag = true;
              }
              }

            console.log("search for flag complete: ",object);

          });

          //emitter to get the player skills object so the player class has acess to it for jump skilles ect.
          playerSkillsEmitter.on(playerSkills.getJump,(object) =>{

            //console.log("this.playerSkillsData when emitter is called",this.playerSkillsData);
            object.playerSkills = this.playerSkillsData;

          });

          //emitter for returning save slot data
          playerSaveSlotEmitter.on(playerSaveSlot.getSaveSlot,(object) =>{
            object.playerSaveSlotData = this.playerSaveSlotData;
          });


          //emitter for displaying tab to skip display
          skipIndicatorEmitter.on(skipIndicator.activateSkipIndicator,(visible) =>{
            this.skipIndicator.visible = visible;
          });

          //emitter for displaying tab to give up display
          giveUpIndicatorEmitter.on(giveUpIndicator.activateGiveUpIndicator,(visible) =>{
            this.giveUpIndicator.visible = visible;
          });

          inventoryKeyEmitter.on(inventoryKey.debugSceneRef,(scene) =>{
              this.gameplaySceneRef = scene;
              console.log("this.gameplaySceneRef: ",this.gameplaySceneRef);
          });


          //test to see if the emitters are active
          //this.printActiveEmitters();

          let emitterCheck = {
            activated: false
          };

          //after all set up is complete, call emmitter to start gameplay scene if it exists.
          controlKeyEmitter.emit(controlKeyEvent.forcedScheduling,emitterCheck);

          if(emitterCheck.activated === true){
            console.log("sucessfully connected to gameover emitter"); 
          }else{
            console.log("could not find gameover emitter"); 
          }

        console.log("create function in hud finished-------------------------------------------------------");

        endTimeTest();
          if(this.debugToggle === true){
            this.setupDebugHud();
          }
    }

    setupDebugHud(){

      let xValue = 1000

      //set up to display the cursors SceneTransitionLoad.reloadGame. used for debugging
      this.label1 = this.add.text(xValue, 0, 'Debug #>w<#', { fontFamily: '"Monospace"'});
      this.label2 = this.add.text(xValue, 15, 'Cursor Location: (x, y)', { fontFamily: '"Monospace"'});
      this.label3 = this.add.text(xValue, 30, 'player HP: (hp,hpMax)', { fontFamily: '"Monospace"'});
      this.label4 = this.add.text(xValue, 45, 'player Curse: (Curse,curseMax)', { fontFamily: '"Monospace"'});
      this.label15 = this.add.text(xValue, 60, 'player Full: (Full,fullMax)', { fontFamily: '"Monospace"'});
      this.label5 = this.add.text(xValue, 75, 'Saveslot: ', { fontFamily: '"Monospace"'});
      this.label6 = this.add.text(xValue, 90, 'Player Loc: (x, y)', { fontFamily: '"Monospace"'});
      this.label7 = this.add.text(xValue, 105, 'Num of SaveStones: ', { fontFamily: '"Monospace"'});
      this.label8 = this.add.text(xValue, 120, 'Num of itemDrops: ', { fontFamily: '"Monospace"'});
      this.label9 = this.add.text(xValue, 135, 'Num of itemContainers: ', { fontFamily: '"Monospace"'});
      this.label10 = this.add.text(xValue, 150, 'Num of wallLights: ', { fontFamily: '"Monospace"'});
      this.label11 = this.add.text(xValue, 165, 'Num of npcs: ', { fontFamily: '"Monospace"'});
      this.label12 = this.add.text(xValue, 180, 'Num of npcTriggers: ', { fontFamily: '"Monospace"'});
      this.label13 = this.add.text(xValue, 195, 'Num of Enemies: ', { fontFamily: '"Monospace"'});
      this.label14 = this.add.text(xValue, 210, 'Num of colliders: ', { fontFamily: '"Monospace"'});

    }

    updateDebugHud(){
      this.label2.setText('Cursor Location: (' + Math.floor(this.pointer.x) + ', ' + Math.floor(this.pointer.y) + ')'); 
      this.label3.setText('player HP: (' + this.healthDisplay.playerHealth + '/' + this.healthDisplay.playerHealthMax +')'); 
      this.label4.setText('player Curse: (' + this.healthDisplay.playerCurse + '/' + this.healthDisplay.playerCurseMax +')'); 
      this.label15.setText('player Full: (' + this.healthDisplay.playerFull + '/' + this.healthDisplay.playerFullMax +')'); 
      this.label5.setText('Saveslot: (' + this.playerSaveSlotData.saveSlot +')');
      
      if(this.gameplaySceneRef !== undefined && this.gameplaySceneRef !== null ){

        this.label6.setText('Player Loc: (x:' + Math.floor(this.gameplaySceneRef.player1.x) +' y:'+ Math.floor(this.gameplaySceneRef.player1.y) +')');

        if(this.gameplaySceneRef.saveStonePoints.children !== undefined && this.gameplaySceneRef.saveStonePoints.children !== null ){
          this.label7.setText('Num of SaveStones: (' + this.gameplaySceneRef.saveStonePoints.children.entries.length +')');
        }else{
          this.label7.setText('Num of SaveStones: 0');
        }

        if(this.gameplaySceneRef.itemDrops.children !== undefined && this.gameplaySceneRef.itemDrops.children !== null ){
          this.label8.setText('Num of itemDrops: (' + this.gameplaySceneRef.itemDrops.children.entries.length +')');
        }else{
          this.label8.setText('Num of itemDrops: 0');
        }

        if(this.gameplaySceneRef.itemContainers.children !== undefined && this.gameplaySceneRef.itemContainers.children !== null ){
          this.label9.setText('Num of itemContainers: (' + this.gameplaySceneRef.itemContainers.children.entries.length +')');
        }else{
          this.label9.setText('Num of itemContainers: 0');
        }

        if(this.gameplaySceneRef.lightingSystemActive === true){
          if(this.gameplaySceneRef.wallLights !== undefined && this.gameplaySceneRef.wallLights !== null ){
            if(this.gameplaySceneRef.wallLights.children !== undefined && this.gameplaySceneRef.wallLights.children !== null ){
              this.label10.setText('Num of wallLights: (' + this.gameplaySceneRef.wallLights.children.entries.length +')');
            }
          }
          
        }else{
          this.label10.setText('Num of wallLights: 0');
        }

        if(this.gameplaySceneRef.npcs.children !== undefined && this.gameplaySceneRef.npcs.children !== null ){
          this.label11.setText('Num of npcs: (' + this.gameplaySceneRef.npcs.children.entries.length +')');
        }else{
          this.label11.setText('Num of npcs: 0');
        }

        if(this.gameplaySceneRef.npcTriggers.children !== undefined && this.gameplaySceneRef.npcTriggers.children !== null ){
          this.label12.setText('Num of npcTriggers: (' + this.gameplaySceneRef.npcTriggers.children.entries.length +')');
        }else{
          this.label12.setText('Num of npcTriggers: 0');
        }
       // console.log("this.gameplaySceneRef.enemys: ",this.gameplaySceneRef.enemys.children);

        if(this.gameplaySceneRef.enemys !== undefined && this.gameplaySceneRef.enemys !== null ){
          if(this.gameplaySceneRef.enemys.children !== undefined && this.gameplaySceneRef.enemys.children !== null ){
             this.label13.setText('Num of Enemies:  (' + this.gameplaySceneRef.enemys.children.entries.length +')');
          }
        }else{
        this.label13.setText('Num of Enemies: 0');
        }
        
        this.label14.setText('Num of colliders: (' + this.gameplaySceneRef?.physics?.world?.colliders?._active?.length +')'); 

      }
      
     
    }

    currencyAnimation(scene,originalAmount,newAmount){

      //if the origial amount is larger than the new amount
      if(originalAmount > newAmount){
        
        setTimeout(function(){
          let reduced = originalAmount-1;
          scene.displayCurrencyLetters.textFadeOutAndDestroy(0);
          scene.displayCurrencyLetters = new makeText(scene,scene.displayCurrencyIcon.x + 39,scene.displayCurrencyIcon.y+25,'charBubble',""+reduced);
          scene.currencyAnimation(scene,reduced,newAmount)
        },0.1);

        //otherwise if the original amount is less than the new amount, then show amount increasing
      }else if(originalAmount < newAmount){
        
        setTimeout(function(){
          let reduced = originalAmount+1;
          scene.displayCurrencyLetters.textFadeOutAndDestroy(0);
          scene.displayCurrencyLetters = new makeText(scene,scene.displayCurrencyIcon.x + 39,scene.displayCurrencyIcon.y+25,'charBubble',""+reduced);
          scene.currencyAnimation(scene,reduced,newAmount)
        },0.1);

        //if the amounts are equal, then fadeout and hide currency.
      }else{
        
        scene.displayCurrencyLetters.textFadeOutAndDestroy(1000);
        setTimeout(function(){
          scene.displayCurrencyIcon.destroy();
          scene.displayCurrencyIcon = null;
        });
        

      }

    }

    

    //update loop.
    update(){
      //console.log("this.cameras.main: ",this.cameras.main);
      if(this.debugToggle === true){
        this.updateDebugHud();
      }
      
    }

}