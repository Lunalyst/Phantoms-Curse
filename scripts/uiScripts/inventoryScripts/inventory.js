class inventory extends Phaser.GameObjects.Container{
    // every class needs constructor
    constructor(scene, xPos, yPos){
      //super() calls the constructor() from the parent class we are extending
      super(scene, xPos, yPos);
      //then we add new instance into the scene. when ising this inside a class definition is refering to the instance of the class
      //so here in the subclass of sprite its refering to the image object we just made. 
      scene.add.existing(this);

      //connects the sprite to the camera so that it sticks with the player."inventory"
      this.setScrollFactor(0);
      this.setDepth(20);

      //seting variables 
      this.isOpen = false;
      this.openDelay = false;
      this.index = 0;
      this.isOnScreen = false;
      this.activeSlot1 = -1;
      this.activeSlot2 = -2;
      this.inventoryArray = [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1];

      //setting inventory objects
      this.weaponLabel;
      this.ringLabel;
      this.ammoLabel;
      this.costumeLabel;
      this.bestiaryLabel;
      this.skillLabel;
      //this.inventoryBorder;
      this.bestiaryUI;
      this.skillUI;
      //this.inventoryInterior = scene.add.sprite(this.x, this.y, 'inventory');
      this.settingsButton;
      this.settingsUI;
      this.settingsOpen = false;
      this.bestiaryOpen = false;

      this.specialSlotList = [0,1,2,3,4]

      this.scene = scene;

      this.ContainerArray = [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1];

      this.numberOfInventorySlots = 28-6-3 +1;

      this.numberOfColumns = 3;
      this.numberOfRows = 5;

      //setting the interior object of the inventory as a back drop for other objects.
      //this.inventoryInterior.setScale(1);
      //this.inventoryInterior.anims.create({key: 'closed',frames: this.inventoryInterior.anims.generateFrameNames('inventory', { start: 0, end: 0 }),frameRate: 10,repeat: -1});
      //this.inventoryInterior.anims.create({key: 'open',frames: this.inventoryInterior.anims.generateFrameNames('inventory', { start: 1, end: 1 }),frameRate: 10,repeat: -1});
      //this.inventoryInterior.anims.play("closed");
      //this.add(this.inventoryInterior);

      //object for turning of and on the visiblity of our inventory.
      this.inventoryElements = new Phaser.GameObjects.Group(scene); 

      //this.inventoryElements.add(this); 
      console.log('created the inevntory in the for the player');
    
    }

    makeEquipSlot(){
      
    }

    //creates the intem slots displayed in the inventory.
    generateSlots(scene){ 

      let index = 0;
      let col = 0;
      let row = 0;

      let settingsYOffset = 355;
      
      let equipX = 200;

      //creates boarder which is not translucent
      this.inventoryBorder = new inventoryBorder(scene,this.x+12,this.y+125,'inventoryBorder');
      this.inventoryElements.add(this.inventoryBorder);
      this.add(this.inventoryBorder);

      //makes the label for the inventory
      this.inventoryLabel = new makeText(scene,-90,17,'charBubble',"INVENTORY");
      this.inventoryLabel.visible = false;
      this.add(this.inventoryLabel);

      //weapon slot and its label setup

      this.inventoryArray[index] = new inventorySlots(scene,this.x-190 + (index * 101),this.y+235,'inventorySlots').setInteractive();
      this.inventoryElements.add(this.inventoryArray[index]);
      this.add(this.inventoryArray[index]);
      this.weaponLabel = new makeText(scene,this.inventoryArray[index].x-38,this.inventoryArray[index].y-37,'charBubble',"WEAPON");
      this.weaponLabel.visible = false;
      this.inventoryElements.add(this.weaponLabel);
      this.add(this.weaponLabel);
      this.inventoryElements.add(this.inventoryArray[index].number1);
      this.add(this.inventoryArray[index].number1);
      this.inventoryElements.add(this.inventoryArray[index].number2);
      this.add(this.inventoryArray[index].number2);

      //sets up bestiary and its label
      console.log("activated bestiary controls");
      this.bestiaryUI = new bestiary(scene,this.x-180 + (index * 101),this.y+settingsYOffset,this.x+705,this.y+60).setInteractive(scene.input.makePixelPerfect());
      this.inventoryElements.add(this.bestiaryUI);
      this.add(this.bestiaryUI);

      //fun fact any sprite object thats a sub object like the buttons for the bestiary, need to be added to the list otherwise they will not be aligned properly
      this.add(this.bestiaryUI.bestiaryLeft);
      this.add(this.bestiaryUI.bestiaryRight);

      //need to add the text to this container object.
      for(let counter = 0; counter < this.bestiaryUI.bestiaryTitle.length;counter++){
        this.add(this.bestiaryUI.bestiaryTitle[counter]);
      }

      for(let counter = 0; counter < this.bestiaryUI.bestiarySummary.length;counter++){
        this.add(this.bestiaryUI.bestiarySummary[counter]);
      }

      this.bestiaryLabel = new makeText(scene,this.bestiaryUI.x-43,this.bestiaryUI.y-29,'charBubble',"BESTIARY");
      this.bestiaryLabel.visible = false;
      this.inventoryElements.add(this.bestiaryLabel);
      this.add(this.bestiaryLabel);
      this.bestiaryUI.visible = this.isOnScreen;
      this.bestiaryUI.applyUIControlElements();

      //increments index so that the ring slot does not over write the weapon slot in the array.
      index++;

      //ring slot and its label setup
      this.inventoryArray[index] = new inventorySlots(scene,this.x-190 + (index * 101),this.y+235,'inventorySlots').setInteractive();
      this.inventoryElements.add(this.inventoryArray[index]);
      this.add(this.inventoryArray[index]);
      this.ringLabel = new makeText(scene,this.inventoryArray[index].x-23,this.inventoryArray[index].y-37,'charBubble',"RING");
      this.ringLabel.visible = false;
      this.inventoryElements.add(this.ringLabel);
      this.add(this.ringLabel);
      this.inventoryElements.add(this.inventoryArray[index].number1);
      this.add(this.inventoryArray[index].number1);
      this.inventoryElements.add(this.inventoryArray[index].number2);
      this.add(this.inventoryArray[index].number2);

      //adding settings menu
      this.settingsUI = new optionsMenu(scene,this,this.x+800,this.y-200+12);
      //this.add(this.settingsUI);

      //adds settings menu button
      this.settingsButton = new settingsButton(scene,this.x-190 + (index * 101)+50,this.y+settingsYOffset,this.settingsUI,this);
      this.settingsButton.setupSettingsButton();
      this.add(this.settingsButton);

      this.settingsLabel = new makeText(scene,this.settingsButton.x-43,this.settingsButton.y-29,'charBubble',"SETTINGS");
      this.settingsLabel.visible = false;
      this.inventoryElements.add(this.settingsLabel);
      this.add(this.settingsLabel);
      
      index++;

      //ammo slot and its label setup
      this.inventoryArray[index] = new inventorySlots(scene,this.x-190 + (index * 101),this.y+235,'inventorySlots').setInteractive();
      this.inventoryElements.add(this.inventoryArray[index]);
      this.add(this.inventoryArray[index]);
      this.ammoLabel = new makeText(scene,this.inventoryArray[index].x-23,this.inventoryArray[index].y-37,'charBubble',"AMMO");
      this.ammoLabel.visible = false;
      this.inventoryElements.add(this.ammoLabel);
      this.add(this.ammoLabel);
      this.inventoryElements.add(this.inventoryArray[index].number1);
      this.add(this.inventoryArray[index].number1);
      this.inventoryElements.add(this.inventoryArray[index].number2);
      this.add(this.inventoryArray[index].number2);

            //adds currency counter
      this.shellIcon = new shellMark(scene,this.x-190 + (index * 101)+90,this.y+settingsYOffset);
      this.inventoryElements.add(this.shellIcon);
      this.add(this.shellIcon);

 
      //while this does add the currency value its just so it can be over written when the inventory is open. actually update code is further down.
      if (scene.playerSaveSlotData !== undefined) {
        let animationNumber = "";
        animationNumber += scene.playerSaveSlotData.currency;
        console.log("animationNumber for currency: " + animationNumber);
        this.shellLetters = new makeText(scene,0,0,'charBubble',""+ scene.playerSaveSlotData.currency);
        this.shellLetters.visible = false;
        this.inventoryElements.add(this.shellLetters);
        this.add(this.shellLetters);
  
      }
      
      index++;

      //ammo slot and its label setup
      this.inventoryArray[index] = new inventorySlots(scene,this.x-190 + (index * 101),this.y+235,'inventorySlots').setInteractive();
      this.inventoryElements.add(this.inventoryArray[index]);
      this.add(this.inventoryArray[index]);
      this.costumeLabel = new makeText(scene,this.inventoryArray[index].x-38,this.inventoryArray[index].y-37,'charBubble',"VANITY");
      this.costumeLabel.visible = false;
      this.inventoryElements.add(this.costumeLabel);
      this.add(this.costumeLabel);
      this.inventoryElements.add(this.inventoryArray[index].number1);
      this.add(this.inventoryArray[index].number1);
      this.inventoryElements.add(this.inventoryArray[index].number2);
      this.add(this.inventoryArray[index].number2);
      
      index++;

      //ammo slot and its label setup
      this.inventoryArray[index] = new inventorySlots(scene,this.x-190 + (index * 101),this.y+235,'inventorySlots').setInteractive();
      this.inventoryElements.add(this.inventoryArray[index]);
      this.add(this.inventoryArray[index]);
      this.consumableLabel = new makeText(scene,this.inventoryArray[index].x-43,this.inventoryArray[index].y-37,'charBubble',"CONSUME");
      this.consumableLabel.visible = false;
      this.inventoryElements.add(this.consumableLabel);
      this.add(this.consumableLabel);
      this.inventoryElements.add(this.inventoryArray[index].number1);
      this.add(this.inventoryArray[index].number1);
      this.inventoryElements.add(this.inventoryArray[index].number2);
      this.add(this.inventoryArray[index].number2);
      
      index++;

      
      //nested for loop that generates rows and collums of the inventory slots.
      for(col = 0; col < this.numberOfColumns; col++){
        for(row = 0; row < this.numberOfRows; row++){
          //creates the slots as the loop generats the slots
          this.inventoryArray[index] = new inventorySlots(scene,(this.x-190) + (row*101), (this.y-90) +(col*101),'inventorySlots').setInteractive();
          //adds the object to this container.
          this.add(this.inventoryArray[index]);
          //adds this to a group to set sprite visibility.
          this.inventoryElements.add(this.inventoryArray[index]);

          //console.log("this.inventoryArray[index].x: ",this.inventoryArray[index].x," this.inventoryArray[index].y: ",this.inventoryArray[index].y);
          //adds the numbers in each slot to the visibility group
          this.inventoryElements.add(this.inventoryArray[index].number1);
          this.add(this.inventoryArray[index].number1);
          this.inventoryElements.add(this.inventoryArray[index].number2);
          this.add(this.inventoryArray[index].number2);
  
          index++;
          
        }
      }

       //create text button which can be used to split a stack
       this.split = new makeText(this.scene,200,-26 + 12,'charBubble',"SPLIT",true);
       this.split.addHitbox();
       this.split.clicked = false;
       this.split.setScrollFactor(0);
       this.split.visible = false;
       this.inventoryElements.add(this.split);
       this.add(this.split);

      //set up button functionality for split button
      this.split.on('pointerover',function(pointer){
          this.scene.initSoundEffect('buttonSFX','1',0.05);
          if(this.split.clicked === true){
          this.split.setTextTint(0xff0000);
          }else{
          this.split.setTextTint(0xff7a7a);
          }
       },this);

       this.split.on('pointerout',function(pointer){

        if(this.split.clicked === true){
          this.split.setTextTint(0xff0000);
        }else{
          this.split.clearTextTint();
        }
           
       },this);

       this.split.on('pointerdown', function (pointer) {
        if(this.split.clicked === true){
          this.split.clicked = false;
          this.split.setTextTint(0xff7a7a);
        }else{
          this.split.clicked = true;
          this.split.setTextTint(0xff0000);

        }

        if(this.single.clicked === true){
          this.single.clicked = false;
          this.single.clearTextTint();
        }
       
         this.scene.initSoundEffect('buttonSFX','2',0.05);

       },this);
       
       //create text button which can be used to split a stack
       this.single = new makeText(this.scene,300,-26+12,'charBubble',"SINGLE",true);
       this.single.addHitbox();
       this.single.clicked = false;
       this.single.setScrollFactor(0);
       this.single.visible = false;
       this.inventoryElements.add(this.single);
       this.add(this.single);

      //set up button functionality for single button
      this.single.on('pointerover',function(pointer){
        this.scene.initSoundEffect('buttonSFX','1',0.05);
        if(this.single.clicked === true){
        this.single.setTextTint(0xff0000);
        }else{
        this.single.setTextTint(0xff7a7a);
        }
     },this);

     this.single.on('pointerout',function(pointer){

      if(this.single.clicked === true){
        this.single.setTextTint(0xff0000);
      }else{
        this.single.clearTextTint();
      }
         
     },this);

     this.single.on('pointerdown', function (pointer) {
      if(this.single.clicked === true){
        this.single.clicked = false;
        this.single.setTextTint(0xff7a7a);
      }else{
        this.single.clicked = true;
        this.single.setTextTint(0xff0000);

      }

      if(this.split.clicked === true){
        this.split.clicked = false;
        this.split.clearTextTint();
      }
     
       this.scene.initSoundEffect('buttonSFX','2',0.05);

     },this);
    /*
            - | -
              |
      -       |       +
      -----------------
      -       |       +
              |
            + | +
    */
    //when making a container and adding object keep in mind the graph above for where it should be placed when setting up its x and y position.

    }
    
    // function opens the inventory. has a delay so that the player cant quickly open the inventory
    setView(scene,hud,bypass){

      if(bypass === true){
        this.openDelay = false;
      }

      console.log("this.isOpen: ",this.isOpen,"this.openDelay: ",this.openDelay,);
        // if the player hasnt opened the inventory and the delay is false then
        if(this.isOpen === false && this.openDelay === false){
            //set variables to reflect it is now open
            this.isOpen = true;
            //this.inventoryInterior.anims.play("open");
            this.openDelay = true;
            this.isOnScreen = true;
            scene.isPaused = true;
            this.visible = true;
            controlKeyEmitter.emit(controlKeyEvent.toggleForInventory,false)

            this.settingsButton.visible = true;
            this.settingsUI.visible = false;
            
            this.inventoryLabel.visible = true;

            //calls the slots functions so the slots are displaying items correctly
            //sets the elements of the ivnentory to ve visible
            this.inventoryElements.toggleVisible();
            console.log("setSlotView");
            this.updateCurrency(hud);
            console.log("setSlots");
            this.setSlots(hud);

            //call the bestiary object to reload its page values.
            //makes sure that if the bestiary is updated without a gameover, that the pages reflect that.
            this.bestiaryUI.reloadBestiaryPages(this.scene);

            //sets physics to stop? this may be redundant or obsolite code
            scene.physics.pause();
            scene.player1.pausePlayerAnimations();

             //tells the scene the inventory is open
            scene.inventoryOpen = true;

            //set time out for delay.
            let inventoryThat = this;
            setTimeout(function(){
                inventoryThat.openDelay = false; 
              },1000);

        // otherwise if inventory is open then
        }else if(this.isOpen === true && this.openDelay === false){
            //set variables to reflect that
            this.isOpen = false;
            //this.inventoryInterior.anims.play("closed");
            this.openDelay = true;
            this.isOnScreen = false;
            scene.isPaused = false;
            this.settingsButton.visible = false;
            this.settingsUI.visible = false;
            controlKeyEmitter.emit(controlKeyEvent.toggleForInventory,true);
            //if the menu is closed the make sure to reset settings if its prematurely closed.
            this.settingsUI.resetSettings();

            this.inventoryLabel.visible = false;

            //ensures that if thep layer closes inventory then the bestiary and
            //settings can be re opened.
            this.settingsOpen = false;
            this.bestiaryOpen = false;

            //resets active slot values so that activeslot does not linger between inventory opening, and closing.
            this.activeSlot1 = -1;
            this.activeSlot2 = -2;

            //sets physics to start? this may be redundant or obsolite code
            scene.physics.resume();
            scene.player1.resumePlayerAnimations();
            //tells the scene the inventory is open
            scene.inventoryOpen = false;

             //sets the elements of the ivnentory to ve visible
             this.inventoryElements.toggleVisible();

            //hides slots.
            this.updateCurrency(hud);
            this.setSlots(hud);

            //
            if(this.scene.itemName !== undefined){
              this.scene.itemName.destroy();
            }

            if(this.scene.itemDescription !== undefined){
              this.scene.itemDescription.destroy();
            }

            if(this.scene.itemValue !== undefined ){
              this.scene.itemValue.destroy();
            }

            //case to destroy damage dypes displayed by weapon. 
            if(this.scene.damageTypeDisplayArray !== undefined){

              for(let counter = 0; counter < this.scene.damageTypeDisplayArray.length; counter++){
                this.scene.damageTypeDisplayArray[counter].destroy();
                this.scene.damageTypeTextArray[counter].destroy();
                
              }

              this.scene.damageTypeDisplayArray = undefined;
              this.scene.damageTypeTextArray = undefined;

            }
            
            //set time out for delay.
            let inventoryThat = this;
            setTimeout(function(){
              console.log("openDelay set to false");
                inventoryThat.openDelay = false; 
              },1000);

        }
        
        //sets variables in bestiary to tell it that it can open.
        this.bestiaryUI.isOpen =true;
        this.bestiaryUI.openDelay = false;
        this.bestiaryUI.openBestiary(scene);
        this.bestiaryOpen = false;

    }
    
    //special function to close the hud when the player when they save there new settings from options menu
    closeInventoryForSettings(){
      //console.log("this.isOpen: ",this.isOpen,"this.openDelay: ",this.openDelay,);
      
      //this.scene.
      //set variables to reflect that
      this.openDelay = false;
      this.isOpen = false;
      this.isOnScreen = false;
      this.scene.isPaused = false;
      this.settingsButton.visible = false;
      this.settingsUI.visible = false;
      this.settingsOpen = false;
      this.bestiaryOpen = false;

      //resets active slot values so that activeslot does not linger between inventory opening, and closing.
      this.activeSlot1 = -1;
      this.activeSlot2 = -2;

      //if the menu is closed the make sure to reset settings if its prematurely closed.
      this.settingsUI.resetSettings();

      //hides the inventory slots, takes a scene object, so we have to pass it the gamehud scene instead of the usual 
      //gameplay scene. also applyes savefile inventory to the slots since we reset to the last save.   
      this.updateCurrency(this.scene);
      this.setSlots(this.scene);

      //removes the text if any is displayed.
      if(this.scene.itemName !== undefined){
        this.scene.itemName.destroy();
      }

      if(this.scene.itemDescription !== undefined){
        this.scene.itemDescription.destroy();
      }

      if(this.scene.itemValue !== undefined ){
        this.scene.itemValue.destroy();
      }

      //case to destroy damage dypes displayed by weapon. 
      if(this.scene.damageTypeDisplayArray !== undefined){

        for(let counter = 0; counter < this.scene.damageTypeDisplayArray.length; counter++){
          this.scene.damageTypeDisplayArray[counter].destroy();
          this.scene.damageTypeTextArray[counter].destroy();
                
        }

        this.scene.damageTypeDisplayArray = undefined;
        this.scene.damageTypeTextArray = undefined;

      }

      this.inventoryLabel.visible = false;
      
      //toggles the vilisbility of the inventory elements group
      this.inventoryElements.toggleVisible();

      //after we toggle inventory elements we want to leave some specific elements present, or have to manually hide those elements
      //displays closed inventory icon.
      //this.inventoryInterior.anims.play("closed");
      //this.inventoryInterior.visible = true;

      //loops through all slots to hide there numbers on closing.
      for(let counter = 0; counter < 20 ;counter++){
        this.inventoryArray[counter].number1.visible = false;
        this.inventoryArray[counter].number2.visible = false;
      }

      //hides the shell currency values.
      for (let counter = 0; counter < this.shellLetters.length; counter++) {
        this.shellLetters[counter].visible = false;
      }      
    }

    

    // controls if the inventory slots are viewable. makes them invisable if inventory is closed.
    updateCurrency(scene){

      let startingX = 39;
      let startingY = 22;

      this.shellLetters.destroy();

      if(this.isOpen === true){
        let animationNumber = "";
        animationNumber += scene.playerSaveSlotData.currency;
        console.log("animationNumber for currency: " + animationNumber);
        
        this.shellLetters = new makeText(this.scene,this.shellIcon.x + startingX,this.shellIcon.y+startingY,'charBubble',""+ scene.playerSaveSlotData.currency);
        this.inventoryElements.add(this.shellLetters);
        this.add(this.shellLetters);
      }
      
        
    }

    // applies the correct animation to the inventory slot based on the inventory data
    setSlots(scene){

      //index to keep track fo slots
      let index = 0;

      //sets the ring and weapon slot to play the correct animation
      this.inventoryArray[index].anims.play(""+scene.inventoryDataArray[index].itemID);
      this.inventoryArray[index].clearTint();
      index++;
      this.inventoryArray[index].anims.play(""+scene.inventoryDataArray[index].itemID);
      this.inventoryArray[index].clearTint();
      index++;
      this.inventoryArray[index].anims.play(""+scene.inventoryDataArray[index].itemID);
      this.inventoryArray[index].clearTint();
      index++;
      this.inventoryArray[index].anims.play(""+scene.inventoryDataArray[index].itemID);
      this.inventoryArray[index].clearTint();
      index++;
      this.inventoryArray[index].anims.play(""+scene.inventoryDataArray[index].itemID);
      this.inventoryArray[index].clearTint();
      index++;
      
      //nested loop to loop through all the rows and columns of the inventory slots
      for(let col = 0; col < this.numberOfColumns; col++){
        for(let row = 0; row < this.numberOfRows; row++){
          console.log("slot col: ",col, " row: ",row, " scene.inventoryDataArray[index].itemID: ",scene.inventoryDataArray[index].itemID )
          this.inventoryArray[index].anims.play(""+scene.inventoryDataArray[index].itemID);
          this.inventoryArray[index].clearTint();
          index++;
        }
      }
      

       //loops through all slots to set the correct number 
       for(let counter = 0; counter < this.numberOfInventorySlots ;counter++){
        this.inventoryArray[counter].number1.visible = this.isOnScreen;
        this.inventoryArray[counter].number2.visible = this.isOnScreen;

        if(this.isOnScreen === true){
          this.inventoryArray[counter].setSlotNumber(scene.inventoryDataArray[counter].itemAmount);
        }
        

      }
      
    }
    
    //applies interactive click events on all inventory slots
    applyInteractionToSlots(scene){
      console.log("this.inventoryArray: ", this.inventoryArray);
      let activeSlot = 0;
      // applys  lightupslot function to slots when clicked.
      for(let counter = 0; counter <= this.numberOfInventorySlots-1;counter++){
        // code that handles applying interaction on slots
        this.inventoryArray[counter].on('pointerdown', function (pointer) {
          activeSlot = counter;
          scene.playerInventory.lightUpSlot(scene,activeSlot);

          console.log("pointer: ",pointer);
          console.log("pointer.button: ",pointer.button);
          
        });

        // applies logic to slot to display item name and description?
        let tempInventory = this;
        let descriptionX = 30;
        let descriptionY = 740+17;
        
        this.inventoryArray[counter].on('pointerover',function(pointer){
          if(scene.inventoryDataArray[counter].itemID !== 0){
             //this.label.setText('(' + this.pointer.x + ', ' + this.pointer.y + ')');
            scene.itemName = new makeText(scene,descriptionX,descriptionY,'charWhiteBlack',scene.inventoryDataArray[counter].itemName);
            scene.itemName.setScale(1);
            scene.itemName.setDepth(21);
            scene.itemDescription = new makeText(scene,descriptionX,descriptionY+20,'charWhiteBlack',scene.inventoryDataArray[counter].itemDescription);
            scene.itemDescription.setScale(1);
            scene.itemDescription.setDepth(21);
            if(scene.inventoryDataArray[counter].itemID !== 0){
              scene.itemValue = new makeText(scene,descriptionX,descriptionY+40,'charWhiteBlack',"$"+scene.inventoryDataArray[counter].sellValue);
              scene.itemValue.setScale(1);
              scene.itemValue.setDepth(21);
            }

            //if the item is a weapon, display the damage types below its description.
            if(scene.inventoryDataArray[counter].itemType === 'weapon'){
              
              //set up an array to store the display for damage
              let displayStartX = 40;
              let displayStartY = descriptionY + 70;
              let gap = 42;
              scene.damageTypeDisplayArray = [];
              scene.damageTypeTextArray = [];

              if(weaponDamageArray[scene.inventoryDataArray[counter].itemID].sliceDamage !== undefined){

                //makes the sprite to show slash damage
                let display = scene.add.sprite(displayStartX, displayStartY-21,'damageTypes');
                //add it to our array for removal later
                scene.damageTypeDisplayArray.push(display);
                //shift x starting position over for text.
                displayStartX =  displayStartX + 25;
                //make text to go along with the damage type
                let text = new makeText(scene,displayStartX, displayStartY,'charWhiteBlack',""+weaponDamageArray[scene.inventoryDataArray[counter].itemID].sliceDamage);
                //add text to array for removal later
                scene.damageTypeTextArray.push(text);

                displayStartX =  displayStartX + gap;

              }

              if(weaponDamageArray[scene.inventoryDataArray[counter].itemID].bluntDamage !== undefined){

                //makes the sprite to show slash damage
                let display = scene.add.sprite(displayStartX, displayStartY-21,'damageTypes');
                display.anims.create({ key: 'bluntDamage', frames: this.anims.generateFrameNames('damageTypes', { start: 1, end: 1 }), frameRate: 7, repeat: -1 });
                display.anims.play("bluntDamage",true);
                //add it to our array for removal later
                scene.damageTypeDisplayArray.push(display);
                //shift x starting position over for text.
                displayStartX =  displayStartX + 25;
                //make text to go along with the damage type
                let text = new makeText(scene,displayStartX, displayStartY,'charWhiteBlack',""+weaponDamageArray[scene.inventoryDataArray[counter].itemID].bluntDamage);
                //add text to array for removal later
                scene.damageTypeTextArray.push(text);

                displayStartX =  displayStartX + gap;

              }

              if(weaponDamageArray[scene.inventoryDataArray[counter].itemID].pierceDamage !== undefined){

                //makes the sprite to show slash damage
                let display = scene.add.sprite(displayStartX, displayStartY-21,'damageTypes');
                display.anims.create({ key: 'pierceDamage', frames: this.anims.generateFrameNames('damageTypes', { start: 2, end: 2 }), frameRate: 7, repeat: -1 });
                display.anims.play("pierceDamage",true);
                //add it to our array for removal later
                scene.damageTypeDisplayArray.push(display);
                //shift x starting position over for text.
                displayStartX =  displayStartX + 25;
                //make text to go along with the damage type
                let text = new makeText(scene,displayStartX, displayStartY,'charWhiteBlack',""+weaponDamageArray[scene.inventoryDataArray[counter].itemID].pierceDamage);
                //add text to array for removal later
                scene.damageTypeTextArray.push(text);

                displayStartX =  displayStartX + gap;

              }

              if(weaponDamageArray[scene.inventoryDataArray[counter].itemID].heatDamage !== undefined){

                //makes the sprite to show slash damage
                let display = scene.add.sprite(displayStartX, displayStartY-21,'damageTypes');
                display.anims.create({ key: 'heatDamage', frames: this.anims.generateFrameNames('damageTypes', { start: 3, end: 3 }), frameRate: 7, repeat: -1 });
                display.anims.play("heatDamage",true);
                //add it to our array for removal later
                scene.damageTypeDisplayArray.push(display);
                //shift x starting position over for text.
                displayStartX =  displayStartX + 25;
                //make text to go along with the damage type
                let text = new makeText(scene,displayStartX, displayStartY,'charWhiteBlack',""+weaponDamageArray[scene.inventoryDataArray[counter].itemID].heatDamage);
                //add text to array for removal later
                scene.damageTypeTextArray.push(text);

                displayStartX =  displayStartX + gap;

              }

              if(weaponDamageArray[scene.inventoryDataArray[counter].itemID].lightningDamage !== undefined){

                //makes the sprite to show slash damage
                let display = scene.add.sprite(displayStartX, displayStartY-21,'damageTypes');
                display.anims.create({ key: 'lightningDamage', frames: this.anims.generateFrameNames('damageTypes', { start: 4, end: 4 }), frameRate: 7, repeat: -1 });
                display.anims.play("lightningDamage",true);
                //add it to our array for removal later
                scene.damageTypeDisplayArray.push(display);
                //shift x starting position over for text.
                displayStartX =  displayStartX + 25;
                //make text to go along with the damage type
                let text = new makeText(scene,displayStartX, displayStartY,'charWhiteBlack',""+weaponDamageArray[scene.inventoryDataArray[counter].itemID].lightningDamage);
                //add text to array for removal later
                scene.damageTypeTextArray.push(text);

                displayStartX =  displayStartX + gap;

              }

              if(weaponDamageArray[scene.inventoryDataArray[counter].itemID].coldDamage !== undefined){

                //makes the sprite to show slash damage
                let display = scene.add.sprite(displayStartX, displayStartY-21,'damageTypes');
                display.anims.create({ key: 'coldDamage', frames: this.anims.generateFrameNames('damageTypes', { start: 5, end: 5 }), frameRate: 7, repeat: -1 });
                display.anims.play("coldDamage",true);
                //add it to our array for removal later
                scene.damageTypeDisplayArray.push(display);
                //shift x starting position over for text.
                displayStartX =  displayStartX + 25;
                //make text to go along with the damage type
                let text = new makeText(scene,displayStartX, displayStartY,'charWhiteBlack',""+weaponDamageArray[scene.inventoryDataArray[counter].itemID].coldDamage);
                //add text to array for removal later
                scene.damageTypeTextArray.push(text);

                displayStartX =  displayStartX + gap;

              }

              if(weaponDamageArray[scene.inventoryDataArray[counter].itemID].curseDamage !== undefined){

                //makes the sprite to show slash damage
                let display = scene.add.sprite(displayStartX, displayStartY-21,'damageTypes');
                display.anims.create({ key: 'curseDamage', frames: this.anims.generateFrameNames('damageTypes', { start: 6, end: 6 }), frameRate: 7, repeat: -1 });
                display.anims.play("curseDamage",true);
                //add it to our array for removal later
                scene.damageTypeDisplayArray.push(display);
                //shift x starting position over for text.
                displayStartX =  displayStartX + 25;
                //make text to go along with the damage type
                let text = new makeText(scene,displayStartX, displayStartY,'charWhiteBlack',""+weaponDamageArray[scene.inventoryDataArray[counter].itemID].curseDamage);
                //add text to array for removal later
                scene.damageTypeTextArray.push(text);

                displayStartX =  displayStartX + gap;

              }
            }
          }
         
          
        });

        // removes name and discription.
        this.inventoryArray[counter].on('pointerout',function(pointer){
          //console.log("tempInventory.scene.itemName: ",tempInventory.scene.itemName);
          if(scene.inventoryDataArray[counter].itemID !== 0 || tempInventory.scene.itemName !== undefined ){
          tempInventory.scene.itemName.destroy();
          tempInventory.scene.itemDescription.destroy();
          
          if(tempInventory.scene.itemValue !== null && tempInventory.scene.itemValue !== undefined){
            tempInventory.scene.itemValue.destroy();
          }

          //case to destroy damage dypes displayed by weapon. 
          if(tempInventory.scene.damageTypeDisplayArray !== null && tempInventory.scene.damageTypeDisplayArray !== undefined){

            for(let counter = 0; counter < tempInventory.scene.damageTypeDisplayArray.length; counter++){
              tempInventory.scene.damageTypeDisplayArray[counter].destroy();
              tempInventory.scene.damageTypeTextArray[counter].destroy();
              
            }

            tempInventory.scene.damageTypeDisplayArray = undefined;
            tempInventory.scene.damageTypeTextArray = undefined;

          }
        }
        });
      }

      let inventoryThat = this;
      this.bestiaryUI.on('pointerdown', function (pointer) {
        //opens bestiary if settings is not open.
        if(inventoryThat.settingsOpen === false){
          inventoryThat.bestiaryUI.openBestiary(scene);
          if(inventoryThat.bestiaryOpen === false){
            inventoryThat.bestiaryOpen = true;
          }else{
            inventoryThat.bestiaryOpen = false;
          }
        }
        
        console.log("opening bestiary: ",inventoryThat.bestiaryOpen);
      });

    }

    //is called when click event on a slot to handle what happens. if one is selected then highlight slot. if two then switch items.
    lightUpSlot(scene,activeSlot){
      console.log("highlighting item, printing scene.inventoryDataArray[activeSlot]: ",scene.inventoryDataArray[activeSlot]);

          //if the current slot is not highlighted and there is no slots selected for either of the two active slots, then
          if(this.inventoryArray[activeSlot].isLitUp === false && this.activeSlot1 === -1 || this.activeSlot2 === -2){

            

            //if the player selects a slot and there is no slot in active lost 1, and the slot does not equal the second slot, then
            if(this.activeSlot1 === -1 && this.activeSlot1 !== activeSlot && activeSlot !== this.activeSlot2){
              //light up slot by setting bool to true.
              this.inventoryArray[activeSlot].isLitUp = true;

              //light up slot animation which is always item id + 1
              this.inventoryArray[activeSlot].animsNumber = scene.inventoryDataArray[activeSlot].itemID;
              this.inventoryArray[activeSlot].setTint(0xd3d3d3);
              //here as well, maybe?
              //yese we need the inverse of  the case below.
              //then set the selected slot equal to the active slot.
              this.activeSlot1 = activeSlot;

            //if the second slot is empty and does not equal the active slot and the active slot does not equal the first switching slot, then
            }else if(this.activeSlot2 === -2 && this.activeSlot2 !== activeSlot && activeSlot !== this.activeSlot1){
              //console.log("second slot logic this.activeSlot1: ",this.activeSlot1);
             // console.log("second slot logic this.inventoryArray: ",this.inventoryArray);
              console.log("second slot logic scene.inventoryDataArray[this.activeSlot1].itemType: ",scene.inventoryDataArray[this.activeSlot1].itemType);

              //here is where we need protection logic to stop items going in equip slots that arnt of the equip slot type.
              //this is half the solution, as this only covers when the protected slot is selected second.
              //if the active slot is the weapon slot and the item in this.activeslot1 is a weapon


              if(this.isSpecialSwitchValid(activeSlot,0,"weapon")){

                console.log(" weapon swap.");
                //then set active slot 2, and allow for the swap to occur
                //light up slot by setting bool to true.
                this.inventoryArray[activeSlot].isLitUp = true;
                this.inventoryArray[activeSlot].setTint(0xd3d3d3);
                this.activeSlot2 = activeSlot;

              //same logic for ring
              }else if(this.isSpecialSwitchValid(activeSlot,1,"ring")){

                  console.log(" ring swap.");

                this.inventoryArray[activeSlot].isLitUp = true;
                this.inventoryArray[activeSlot].setTint(0xd3d3d3);
                this.activeSlot2 = activeSlot;

              //same logic for ammo
              }else if(this.isSpecialSwitchValid(activeSlot,2,"ammo")){

                console.log(" ammo swap.");
                this.inventoryArray[activeSlot].isLitUp = true;
                this.inventoryArray[activeSlot].setTint(0xd3d3d3);
                this.activeSlot2 = activeSlot;

              //same logic for vanity
              }else if(this.isSpecialSwitchValid(activeSlot,3,"vanity")){

                console.log(" vanity swap.");

                this.inventoryArray[activeSlot].isLitUp = true;
                this.inventoryArray[activeSlot].setTint(0xd3d3d3);
                this.activeSlot2 = activeSlot;
              

                //same logic for consumable slot
              }else if(this.isSpecialSwitchValid(activeSlot,4,"consumable")){

                console.log(" consumable swap.");

                this.inventoryArray[activeSlot].isLitUp = true;
                this.inventoryArray[activeSlot].setTint(0xd3d3d3);
                this.activeSlot2 = activeSlot;
              
              //if we arnt trying to move a item into the equip slots, then highlight the correct slot.
              //case needs to ensure the active slot is not 0,1,2, or 3
              }else if((activeSlot !== 0 && activeSlot !== 1 && activeSlot !== 2 && activeSlot !== 3 && activeSlot !== 4) && (this.activeSlot1 !== 0 && this.activeSlot1 !== 1 && this.activeSlot1 !== 2 && this.activeSlot1 !== 3 && this.activeSlot1 !== 4)){

                console.log(" non protected slot swap detected.");
                this.inventoryArray[activeSlot].isLitUp = true;
                this.inventoryArray[activeSlot].setTint(0xd3d3d3);
                this.activeSlot2 = activeSlot;

              //lastly if we fail all cases above, then a invalid item swap was attempted, so do nothing.
              }else{
                console.log(" invalid swap detected! ");
              }

              //light up slot animation which is always item id + 1
              this.inventoryArray[activeSlot].animsNumber = scene.inventoryDataArray[activeSlot].itemID;
              

            //if the active slot matches the activeslot1 then
            }else if(activeSlot === this.activeSlot1){

              //slot is no longer lit up
              this.inventoryArray[activeSlot].isLitUp = false;
              //play default darken animation.
              //this.inventoryArray[activeSlot].animsNumber = scene.inventoryDataArray[activeSlot].itemID;
              this.inventoryArray[activeSlot].clearTint();
              //reset activeslot1
              this.activeSlot1 = -1;
            }
            
          //else if the activeslot is lit up and both activeslots are not empty, then 
          }else if(this.inventoryArray[activeSlot].isLitUp === true && this.activeSlot1 !== -1 || this.activeSlot2 !== -2){

            //darken active slot
            this.inventoryArray[activeSlot].isLitUp = false;
            //switch the id of the items by seting the animation number to the inventorydata at that slot in the inventorydataarray.
            this.inventoryArray[activeSlot].animsNumber = scene.inventoryDataArray[activeSlot].itemID;

            //resets activeslots1 and activeslots2
            if(this.activeSlot1 !== -1 && activeSlot === this.activeSlot1){
              this.activeSlot1 = -1;
            }else if(this.activeSlot2 !== -2 && activeSlot === this.activeSlot2){
              this.activeSlot2 = -2;
            }

          }


          console.log("this.activeSlot1: ",this.activeSlot1," this.activeSlot2: ",this.activeSlot2);
          //handle button functionality for split and single
          if(this.activeSlot1 !== -1 && this.activeSlot2 !== -2 && // if the slots are selected
            (this.split.clicked || this.single.clicked ) && //and on of the buttons is pressed
            scene.inventoryDataArray[this.activeSlot1].itemID !== 0 && // and the first slot is a item
            scene.inventoryDataArray[this.activeSlot2].itemID === 0  &&// and the second is a blank slot.
            scene.inventoryDataArray[this.activeSlot1].itemAmount > 1 //and the item in question has an amount larger than 1
            ){ 

            //if we are splitting
            if(this.split.clicked){

              // determine the value amount to be split. if the item amount is even
              if(scene.inventoryDataArray[this.activeSlot1].itemAmount % 2 === 0){
                this.splitAmount1 = scene.inventoryDataArray[this.activeSlot1].itemAmount / 2;
                this.splitAmount2 = this.splitAmount1;

              //otherwise use floor function to get proper split amount.
              }else{
                this.splitAmount1 = Math.floor(scene.inventoryDataArray[this.activeSlot1].itemAmount / 2) + 1;
                this.splitAmount2 = Math.floor(scene.inventoryDataArray[this.activeSlot1].itemAmount / 2);
              }

              //make a temp object which represents the split  of the stack
              let temp = {
                itemID: scene.inventoryDataArray[this.activeSlot1].itemID,
                itemName: scene.inventoryDataArray[this.activeSlot1].itemName,
                itemDescription: scene.inventoryDataArray[this.activeSlot1].itemDescription,
                itemStackable: scene.inventoryDataArray[this.activeSlot1].itemStackable,
                itemAmount: this.splitAmount2,
                itemType: scene.inventoryDataArray[this.activeSlot1].itemType,
                sellValue: scene.inventoryDataArray[this.activeSlot1].sellValue
              };

              //update item amount inside the first object.
              scene.inventoryDataArray[this.activeSlot1].itemAmount = this.splitAmount1;

              //set the empty slot to the other half of the stack.
              scene.inventoryDataArray[this.activeSlot2] = temp;


            }else if(this.single.clicked){

                //split values set.
                this.splitAmount1 = scene.inventoryDataArray[this.activeSlot1].itemAmount - 1;
                this.splitAmount2 = 1;


              //make a temp object which represents the split  of the stack
              let temp = {
                itemID: scene.inventoryDataArray[this.activeSlot1].itemID,
                itemName: scene.inventoryDataArray[this.activeSlot1].itemName,
                itemDescription: scene.inventoryDataArray[this.activeSlot1].itemDescription,
                itemStackable: scene.inventoryDataArray[this.activeSlot1].itemStackable,
                itemAmount: this.splitAmount2,
                itemType: scene.inventoryDataArray[this.activeSlot1].itemType,
                sellValue: scene.inventoryDataArray[this.activeSlot1].sellValue
              };

              //update item amount inside the first object.
              scene.inventoryDataArray[this.activeSlot1].itemAmount = this.splitAmount1;

              //set the empty slot to the other half of the stack.
              scene.inventoryDataArray[this.activeSlot2] = temp;
            }

           //set animation for activeSlot1
           this.inventoryArray[this.activeSlot1].isLitUp = false;
           this.inventoryArray[this.activeSlot1].animsNumber = scene.inventoryDataArray[this.activeSlot1].itemID;
           this.inventoryArray[this.activeSlot1].anims.play(''+this.inventoryArray[this.activeSlot1].animsNumber);
           this.inventoryArray[this.activeSlot1].setSlotNumber(scene.inventoryDataArray[this.activeSlot1].itemAmount);
           this.inventoryArray[this.activeSlot1].clearTint();

           //set animation for activeSlot2
           this.inventoryArray[this.activeSlot2].isLitUp = false;
           this.inventoryArray[this.activeSlot2].animsNumber = scene.inventoryDataArray[this.activeSlot2].itemID;
           this.inventoryArray[this.activeSlot2].anims.play(''+this.inventoryArray[this.activeSlot2].animsNumber);
           this.inventoryArray[this.activeSlot2].setSlotNumber(scene.inventoryDataArray[this.activeSlot2].itemAmount);
           this.inventoryArray[this.activeSlot2].clearTint();

           //clear both slots.
           this.activeSlot1 = -1;
           this.activeSlot2 = -2;

          //if the player some how gets two seperate stacks of the same item then allow them to stack it. first is if the two stacks add up to less than 64
          }else if(this.activeSlot1 !== -1 && this.activeSlot2 !== -2 && 
            scene.inventoryDataArray[this.activeSlot1].itemStackable === 1 && scene.inventoryDataArray[this.activeSlot2].itemStackable === 1 &&
            (scene.inventoryDataArray[this.activeSlot1].itemID === scene.inventoryDataArray[this.activeSlot2].itemID ) &&
            (scene.inventoryDataArray[this.activeSlot1].itemAmount + scene.inventoryDataArray[this.activeSlot2].itemAmount < 65)){
            
            console.log("scene.inventoryDataArray[this.activeSlot1].itemID: ",scene.inventoryDataArray[this.activeSlot1].itemAmount," scene.inventoryDataArray[this.activeSlot2].itemID",scene.inventoryDataArray[this.activeSlot2].itemAmount);
            // temp item to clear the slot
            let temp = {
              itemID: 0,
              itemName: ' ',
              itemDescription: ' ',
              itemStackable: 1,
              itemAmount: 0,
              itemType:"",
              sellValue: 0
           };

           //adds the amount to the second object
           scene.inventoryDataArray[this.activeSlot2].itemAmount = scene.inventoryDataArray[this.activeSlot2].itemAmount + scene.inventoryDataArray[this.activeSlot1].itemAmount;
           
           //set activeSlot1 to a empty object.
           scene.inventoryDataArray[this.activeSlot1] = temp;

           
           //set animation for activeSlot1
           this.inventoryArray[this.activeSlot1].isLitUp = false;
           this.inventoryArray[this.activeSlot1].animsNumber = scene.inventoryDataArray[this.activeSlot1].itemID;
           this.inventoryArray[this.activeSlot1].anims.play(''+this.inventoryArray[this.activeSlot1].animsNumber);
           this.inventoryArray[this.activeSlot1].setSlotNumber(scene.inventoryDataArray[this.activeSlot1].itemAmount);
           this.inventoryArray[this.activeSlot1].clearTint();

           //set animation for activeSlot2
           this.inventoryArray[this.activeSlot2].isLitUp = false;
           this.inventoryArray[this.activeSlot2].animsNumber = scene.inventoryDataArray[this.activeSlot2].itemID;
           this.inventoryArray[this.activeSlot2].anims.play(''+this.inventoryArray[this.activeSlot2].animsNumber);
           this.inventoryArray[this.activeSlot2].setSlotNumber(scene.inventoryDataArray[this.activeSlot2].itemAmount);
           this.inventoryArray[this.activeSlot2].clearTint();

           //clear both slots.
           this.activeSlot1 = -1;
           this.activeSlot2 = -2;
           
          //if the items amount add to larger than 64, make a full stack and update the first stack with the new amount.
          }else if(this.activeSlot1 !== -1 && this.activeSlot2 !== -2 && scene.inventoryDataArray[this.activeSlot1].itemStackable === 1 && scene.inventoryDataArray[this.activeSlot2].itemStackable === 1 && (scene.inventoryDataArray[this.activeSlot1].itemID === scene.inventoryDataArray[this.activeSlot2].itemID ) && (scene.inventoryDataArray[this.activeSlot1].itemAmount + scene.inventoryDataArray[this.activeSlot2].itemAmount > 64) && scene.inventoryDataArray[this.activeSlot1].itemAmount !== 64 && scene.inventoryDataArray[this.activeSlot2].itemAmount !== 64){
            console.log("scene.inventoryDataArray[this.activeSlot1].itemID: ",
            scene.inventoryDataArray[this.activeSlot1].itemID,
            " scene.inventoryDataArray[this.activeSlot2].itemID",
            scene.inventoryDataArray[this.activeSlot2].itemID);
            
            //set activeSlot1 to a empty object.
            scene.inventoryDataArray[this.activeSlot1].itemAmount = (scene.inventoryDataArray[this.activeSlot2].itemAmount + scene.inventoryDataArray[this.activeSlot1].itemAmount) - 64 ;

            //adds the amount to the second object
            scene.inventoryDataArray[this.activeSlot2].itemAmount = 64 ;

            //set animation for activeSlot1
            this.inventoryArray[this.activeSlot1].isLitUp = false;
            this.inventoryArray[this.activeSlot1].animsNumber = scene.inventoryDataArray[this.activeSlot1].itemID;
            this.inventoryArray[this.activeSlot1].anims.play(''+this.inventoryArray[this.activeSlot1].animsNumber);
            this.inventoryArray[this.activeSlot1].setSlotNumber(scene.inventoryDataArray[this.activeSlot1].itemAmount);
            this.inventoryArray[this.activeSlot1].clearTint();

            //set animation for activeSlot2
            this.inventoryArray[this.activeSlot2].isLitUp = false;
            this.inventoryArray[this.activeSlot2].animsNumber = scene.inventoryDataArray[this.activeSlot2].itemID;
            this.inventoryArray[this.activeSlot2].anims.play(''+this.inventoryArray[this.activeSlot2].animsNumber);
            this.inventoryArray[this.activeSlot2].setSlotNumber(scene.inventoryDataArray[this.activeSlot2].itemAmount);
            this.inventoryArray[this.activeSlot2].clearTint();

            //clear both slots.
            this.activeSlot1 = -1;
            this.activeSlot2 = -2;
           
          //if both slots are defined then switch the two items.
          }if(this.activeSlot1 !== -1 && this.activeSlot2 !== -2){

            //set temp to the item id in activeSlot1
            let temp = scene.inventoryDataArray[this.activeSlot1];
            //set activeSlot1 to activeslot2 
            scene.inventoryDataArray[this.activeSlot1] = scene.inventoryDataArray[this.activeSlot2];
            //set activeslot2 to temp
            scene.inventoryDataArray[this.activeSlot2] = temp;

            //set animation for activeSlot1
            this.inventoryArray[this.activeSlot1].isLitUp = false;
            this.inventoryArray[this.activeSlot1].animsNumber = scene.inventoryDataArray[this.activeSlot1].itemID;
            this.inventoryArray[this.activeSlot1].anims.play(''+this.inventoryArray[this.activeSlot1].animsNumber);
            this.inventoryArray[this.activeSlot1].setSlotNumber(scene.inventoryDataArray[this.activeSlot1].itemAmount);
            this.inventoryArray[this.activeSlot1].clearTint();

            //set animation for activeSlot2
            this.inventoryArray[this.activeSlot2].isLitUp = false;
            this.inventoryArray[this.activeSlot2].animsNumber = scene.inventoryDataArray[this.activeSlot2].itemID;
            this.inventoryArray[this.activeSlot2].anims.play(''+this.inventoryArray[this.activeSlot2].animsNumber);
            this.inventoryArray[this.activeSlot2].setSlotNumber(scene.inventoryDataArray[this.activeSlot2].itemAmount);
            this.inventoryArray[this.activeSlot2].clearTint();

            //clear both slots.
            this.activeSlot1 = -1;
            this.activeSlot2 = -2;
          }
          this.inventoryArray[activeSlot].anims.play(''+this.inventoryArray[activeSlot].animsNumber);
          //console.log("detecting click on inventory slot: "+ activeSlot +" this.activeSlot1: "+ this.activeSlot1 +" this.activeSlot2: "+this.activeSlot2);
    }

    //tells if the item in active slot matches the correct slot location
    doesSlotMatchItemTag(currentActiveSlot, slotNumber, activeSlotItemType, correctItemType){
      if(currentActiveSlot === slotNumber && activeSlotItemType === correctItemType){
        return true;
      }else{
        return false;
      }
    }

    //activeslot 1, 0
    //checks to see if the current slot is the weapon slot 
    isSpecialSlotCorrect(activeSlot,currentValidSlot){

      //filter out the correct slot number out of the array.
      let tempArray = this.specialSlotList.filter(item => item !== currentValidSlot);
      
      //loop through filtered array to see if active slot matches any of the values we dont want.
      for(let i = 0; i < tempArray.length; i++){
        // if so return false 
        if(activeSlot === tempArray[i]){
          return false;
        }
      }

      //if the slot doesnt not match any of the special slots we dont want it to, then return true.
      return true;
    }

    //ultimate function to see if switch to special slot is a valid scenario
    isSpecialSwitchValid(activeSlot,specialSlotNumber,correctItemType){
      // case where the first slot is contains a special item and the second slot is the weapon slot.
      if((this.doesSlotMatchItemTag(activeSlot, specialSlotNumber, this.scene.inventoryDataArray[this.activeSlot1].itemType, correctItemType) && this.isSpecialSlotCorrect(this.activeSlot1,specialSlotNumber)) || 
      // case where the first slot is the weapon slot, and the second slot is a weapon object
      (this.doesSlotMatchItemTag(this.activeSlot1, specialSlotNumber, this.scene.inventoryDataArray[activeSlot].itemType, correctItemType ) && this.isSpecialSlotCorrect(activeSlot,specialSlotNumber))||
      // case where first slot is the weapon slot and the second is a blank slot.
      (this.doesSlotMatchItemTag(this.activeSlot1, specialSlotNumber, this.scene.inventoryDataArray[activeSlot].itemType, "" ) && this.isSpecialSlotCorrect(activeSlot,specialSlotNumber)) || 
      //case where first los is blank and second slot is weapon.
      (this.doesSlotMatchItemTag(activeSlot, specialSlotNumber, this.scene.inventoryDataArray[this.activeSlot1].itemType, "") && this.isSpecialSlotCorrect(this.activeSlot1,specialSlotNumber)))   
      {
        return true;

      }else{

        return false;
      }    
    }


    
}