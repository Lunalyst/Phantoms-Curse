
class textBox extends Phaser.GameObjects.Container{
    // every class needs constructor
    constructor(scene, xPos, yPos,font){
      
      super(scene, xPos, yPos);

      //console.log('font ',font);
      
      this.setDepth(50);
      scene.add.existing(this);
      this.visible = false;
      this.setScrollFactor(0);
      //this.setScale(1);

      this.textboxOffsetX = 50;

      this.delayText = false;
      this.delayTextTime = 0;

      //makes base sprite to boarder the text
      this.outSide = scene.add.sprite(0+this.textboxOffsetX, 0, 'textBox');
      this.outSide.anims.create({key: 'blank',frames: this.outSide.anims.generateFrameNames('textBox', { start: 0, end: 0 }),frameRate: 1,repeat: -1});
      this.outSide.anims.create({key: 'default',frames: this.outSide.anims.generateFrameNames('textBox', { start: 1, end: 1 }),frameRate: 1,repeat: -1});
      this.outSide.anims.create({key: 'cursed',frames: this.outSide.anims.generateFrameNames('textBox', { start: 2, end: 2 }),frameRate: 1,repeat: -1});
      this.outSide.play("default",true);
      this.add(this.outSide);
      this.blockVisiblity = false;

      this.hidingText = false;

      this.lines = [];
      let spacing = -200
      let y = -25

      //sets up text for the textbox there are 75 text characters used
      for(let i = 0; i < textEnd+1; i++){
        let textChar = new textBoxCharacter(scene, spacing+this.textboxOffsetX, y,font);
        //textChar.setScale(1/12);

        this.add(textChar);
        this.lines.push(textChar);

        spacing = spacing + 14.1;
        if(i === lineLength || i === lineLength*2+1){
          
          y += 19;
          spacing = -200;
        }
 
      }
      //variable to tell when text is complete.
      this.completedText = false;

      //displays prtofile sprite meant to resemble what is currently talking to the player.
      this.textBoxProfileImage = new textBoxProfile(scene, -257+this.textboxOffsetX, 0);
      this.add(this.textBoxProfileImage);
      
      this.currentText = "empty";
      this.finishedDisplayingText = false;
      this.textCoolDown = true;
      this.startPostion = 0;
      this.endPosition = 0;
      this.textBoxActivationCoolDown = false;
      this.profileArray;
      this.profileArrayPosition = 0;
      //progression amount is important so we know when to interupt recursive displaytexthelper.
      this.progressionAmount = 0;

      this.textInterupt = false;

      this.instantText = false;

      this.soundType = "default";

      //set when talking with a npc.
      this.npcRef = null;
      this.flag = null;

      this.textTint = null;
    }

    //function to change outside of text box.
    setTextboxBackground(type){
      this.outSide.anims.play(type,true);
    }

    //function to give textbox a refrence to the npc.
    setNPCRef(npc){
      this.npcRef = npc;
    }

    //delay to hault both the textbox, and the progression of the npc dialogue, with the same sewttime out.,
    activateTextboxDelay(){

        //lock out variable
        this.textCoolDown = false;

        //time out function to set the cooldown to true in .3 seconds.
        let currentTextBox = this;
        setTimeout(function(){
          //console.log("delay end for text box");
          
          currentTextBox.textCoolDown =  true;
          //console.log("reseting current hitbox");
        },500);

    }
    
    //function to hide the text of a text box. used to clear text lines.
    hideText(hideBool){
      for(let counter = 0;counter < this.lines.length-1;counter++){
        this.lines[counter].visible = hideBool;
      }
    }

    //function activates textbox and progresses text box when w is pressed
    activateTextBox(){

      //if the cooldown is not true then
      if(this.textBoxActivationCoolDown === false){

        //textbox cooldown check.
        if(this.textCoolDown){
          //this.visible = true;
          //this.textBoxProfileImage.visible = true;
          this.hideText(true);
          this.scene.isPaused = true;
          this.scene.pausedInTextBox = true;
          //console.log("this.scene.isPaused: "+ this.scene.isPaused);
          this.completedText = false;

          //use emmitter to hide the mobile controls if there on.
          controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,false);

        }
        
        
        //if the player pressed w then
        /*if((this.scene.checkWPressed() && this.textInterupt === false && this.textCoolDown && this.atTheBeginning === false)){

          console.log("this.textInterupt: ",this.textInterupt, " this.textCoolDown:",this.textCoolDown);
          //progression amount is important so we know when to interupt recursive displaytexthelper.
          this.progressionAmount++;
            
          //update position so we can display the next set of text.
          this.startPosition = this.endPosition;
          this.endPosition = this.endPosition+textEnd;

          //calls function to display that next set of text
          this.displayText(this.startPosition,this.endPosition);

          this.activateTextboxDelay(); 
        }*/

        //once we reach the end of the text, we release the player back into the scene
        if(this.endPosition-textEnd > this.currentText.length-1){
              
          //resets values in scene, and this object
          this.scene.isPaused = false;
          this.scene.pausedInTextBox = false;
          this.visible = false;
          this.textBoxProfileImage.visible = false;
          this.hideText(false);
          this.startPosition = 0;
          this.endPosition = 0;
          this.textBoxActivationCoolDown = true;
          this.progressionAmount = 0;
              
          //reset sound type once dialogue is over.
          //this.soundType = "default";

          this.completedText = true;
          //use emmitter to show the mobile controls if there on.
          controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true);


          let tempTextBox = this;
          setTimeout(function(){
            tempTextBox.completedText = false;
            tempTextBox.textBoxActivationCoolDown = false;
          },1000); 
        }
      }
    }

    //special activation function, giving the npc more control of the textbox.
    activateNPCTextBox(bypass){

      //console.log("bypass: ",bypass);

      //if the nodeProgressionDelay is not true then
      //also have a variable called bypass which allows the node progression delay to be ignored.
      //only used in cases where a dialogue button needs to progress a node, so that way, dialogue doesnt get behind because the delay locked out the progression of that dialogue.
      if(this.npcRef.nodeProgressionDelay === false || bypass === true){

        //case is check every press, to ensure textbox is visible 
        if(this.textCoolDown){

        //exception to text, if the text we are meant to display is @HIDETEXT@ then hide the whole text box.
        //console.log("this.lastLine: >",this?.lastLine?.trim(),"<");
       // console.log("this.currentText: ",this.currentText);
        if(this?.lastLine?.trim() === "*HIDETEXT*"){
          //sets visibility of this text box entity
          console.log("HIDING TEXTBOX!");
          this.hidingText = true;
          this.visible = false;
          this.textBoxProfileImage.visible = false;
          this.hideText(false);
          this.scene.isPaused = true;
          this.scene.pausedInTextBox = true;
          this.completedText = false;
        }else{
          //sets visibility of this text box entity
          //console.log("doing default logic for last line");
          this.hidingText = false;
          this.visible = true;
          this.textBoxProfileImage.visible = true;
          this.hideText(true);
          this.scene.isPaused = true;
          this.scene.pausedInTextBox = true;
          this.completedText = false;
        }
        

        //use emmitter to hide the mobile controls if there on.
        controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,false);

        }
        //same as regular activation function, but, it depends on the delay for the nodeProgressionDelay in the npc to be finished.
        if(this.textInterupt === false){
          //progression amount is important so we know when to interupt recursive displaytexthelper.
          this.progressionAmount++;
            
          //update position so we can display the next set of text.
          this.startPosition = this.endPosition;
          this.endPosition = this.endPosition+textEnd;

          //console.log("displaying text function")
          //console.log("this.lastLine: >",this?.lastLine?.trim(),"<");
          //calls function to display that next set of text
          this.displayText(this.startPosition,this.endPosition);
        }

        //once we reach the end of the text, we release the player back into the scene
        //console.log("this.npcRef.finished: ",this.npcRef.finished);
        if(this.npcRef.finished === true && this.textInterupt === false){
            
          //resets values in scene, and this object
          this.scene.isPaused = false;
          this.scene.pausedInTextBox = false;
          this.visible = false;
          this.textBoxProfileImage.visible = false;
          this.hideText(false);
          this.startPosition = 0;
          this.endPosition = 0;
          this.textBoxActivationCoolDown = true;
          this.progressionAmount = 0;

          console.log("finishing dialogue! : this.scene.player1.lockedInIdialogue", this.scene.player1.lockedInIdialogue);

          //attempt to add flag to player data if its set. 
          this.addFlag();

          console.log("now reseting variable : this.scene.player1.lockedInIdialogue", this.scene.player1.lockedInIdialogue);
          //check to see if npc flag needs incrementing.
          this.incNPCState();

          //this.scene.player1.lockedInIdialogue = false;

          //since we just closed the text box set a short time out shorter then the dialogue array that resets the finished value in that npc.
          let tempNPC = this.npcRef;
            setTimeout(function(){
              tempNPC.finished = false;
              
          },300);
            
          //reset sound type once dialogue is over.
          //this.soundType = "default";

          this.completedText = true;
          //use emmitter to show the mobile controls if there on.
          controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true);

          let tempTextBox = this;
          setTimeout(function(){
            tempTextBox.completedText = false;
            tempTextBox.textBoxActivationCoolDown = false;
             // chenge the player1 variable to let the game know that we are no longer
            tempTextBox.scene.player1.lockedInIdialogue = false;
          },1000); 
        }
      }
    }

    triggerComplete(){

    }

    //set flag to add. store flag to the value
    storeFlag(flag){
      this.flag = flag;
    }

    // function to add a flag to the player once the dialogue finishes.
    addFlag(){

      //call emitter to add flag to data
      if(this.flag !== null){

        //use emitter to check nectar ambush skip flag
        let checkFlag = {
          flagToFind: this.flag.flagToFind,
          foundFlag: false,
        };

        inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, checkFlag);

        if(checkFlag.foundFlag === false){

          inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,this.flag.flagToFind);
        }
        
         //then wipe flag value so it does not linger.
        this.flag = null;
      }else{
        //console.log(" attempted to add flag but flag was not set!");
      }
      
    }

    //function to increment a state of a npc forward ath the end of a dialogue logic sequence.
    storeNPCInc(){
      this.storeStateInc = true;
    }

    //check to see if npc flag should be incremented. useful for npc logic where we want a state to reset on load in
    // similiar to store flag, but without perminent results. 
    //ex vivian pops out of chest has a dialogue where here chest open for knock. increment flag at the end
    //now vivian logic knows to enter shop keeper dialogue.
    incNPCState(){
      //console.log("testing if npc increment is occuring. ",this.storeStateInc);
      if(this.storeStateInc === true){
        this.storeStateInc = false;
        this.npcRef.npcState++;
        //console.log("this.npcRef.npcState: ", this.npcRef.npcState);
      }
    }

    //reset function 
    npcReset(){
      //if the visibility of the textbox is false, then completele reset the npc dict node, just in case it was set in the last dialogue tree traversal
      if(this.npcRef !== null && this.visible === false && this.npcRef.finished === true){
        //reset npc dictionary. 
        this.npcRef.dialogueDictSet = false;
        this.npcRef.dialogueDict = null;
        this.npcRef.currentDictNode = null;
        this.npcRef = null;
      }
    }

    //function to skip forward in dialogue. used when we have a dialogue choice.
    progressDialogue(){
      
      //progression amount is important so we know when to interupt recursive displaytexthelper.
      this.progressionAmount++;
      
      //update position so we can display the next set of text.
      this.startPosition = this.endPosition;
      this.endPosition = this.endPosition+textEnd;

      if(this.endPosition-textEnd > this.currentText.length-1){
        //resets values in scene, and this object
        this.scene.isPaused = false;
        this.scene.pausedInTextBox = false;
        this.visible = false;
        this.textBoxProfileImage.visible = false;
        this.hideText(false);
        this.startPosition = 0;
        this.endPosition = 0;
        this.textBoxActivationCoolDown = true;
        this.progressionAmount = 0;
        
        //reset sound type once dialogue is over.
        //this.soundType = "default";

        this.completedText = true;
        //use emmitter to show the mobile controls if there on.
        controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true);


        let tempTextBox = this;
        setTimeout(function(){
          tempTextBox.completedText = false;
          tempTextBox.textBoxActivationCoolDown = false;
        },1000); 
      
      }else{

        //calls function to display that next set of text
        this.displayText(this.startPosition,this.endPosition);

        this.activateTextboxDelay();
      }
    }

    //displays text to textbox.
    displayText(start,end){

        let textPos = 0;
        //clear the text character first.
        for(let counter = start;counter < end+1;counter++){
          this.lines[textPos].anims.play(' ');
          textPos++;
        }

        textPos = 0;

        if(this.instantText === true){
          this.displayInstant(textPos,end+1);
        }else{

          //awsome wack ass recursion using anims complete to create text scrolling.
          this.displayHelper(start,textPos,end+1,this.progressionAmount);
        }
        if(this.profileArray.length > 0){
          this.textBoxProfileImage.anims.play(this.profileArray[this.profileArray.length-1]);
        }
         
    }

    //function that makes delayed text 
    displayHelper(counter,textPos,end,wPosition){

      //if we arnt at the end of the text to be displayed
      if(counter < end-1 && wPosition === this.progressionAmount){

        //console.log("this.delayTextTime: ",this.delayTextTime);

        //if there is a character in length of the texbox to be idsplayed
        if(counter < this.currentText.length){
          
          //sound check for text scroll  only for characters not space and while the text is visible
          if(this.visible && this.currentText.charAt(counter) !== ' '){
            //decision making for sound that player during dialogue
            //
           this.playSoundType();

          }
          
          if(this.textTint !== null){
            this.lines[textPos].setTint(this.textTint);
          }else{
            this.lines[textPos].clearTint();
          }
          this.lines[textPos].settint
          this.lines[textPos].anims.play(this.currentText.charAt(counter)/*.toUpperCase()*/).once('animationcomplete', () => {

          if(this.delayText === true){
              let temp = this;
              console.log("this.delayTextTime: ",this.delayTextTime);
              setTimeout(function () {
                temp.displayHelper(counter+1,textPos+1,end,wPosition);
              },this.delayTextTime);
            }else{
              this.displayHelper(counter+1,textPos+1,end,wPosition);
            }
          });
        
          //else we fill in the rest with spaces, dialogue over
        }else{
  
          this.lines[textPos].anims.play(' ').once('animationcomplete', () => {
            if(this.delayText === true){
              let temp = this;
              console.log("this.delayTextTime: ",this.delayTextTime);
              setTimeout(function () {
                temp.displayHelper(counter+1,textPos+1,end,wPosition);
              },this.delayTextTime);
            }else{
              this.displayHelper(counter+1,textPos+1,end,wPosition);
            }
            
        });

        }

        //case to tell when dialogue is finished displaying.
        if(this.npcRef !== null){
          if(counter === end-60){
            //console.log("text display finished");
            //console.log("counter: ",counter," end ",end-2);
            this.npcRef.nodeProgressionDelay = false;
            //console.log("this.npcRef.nodeProgressionDelay: ",this.npcRef.nodeProgressionDelay);
            
          }

          //console.log("this.npcRef.nodeProgressionDelay: ",this.npcRef.nodeProgressionDelay);
        }
        

      }
      
    }

    displayInstant(textPos,end){

      let PosInText = textPos;

      for(PosInText; PosInText < end; PosInText++){

       //if there is a character in length of the texbox to be idsplayed
        if(PosInText < this.currentText.length){
          
          if(this.textTint !== null){
            this.lines[PosInText].setTint(this.textTint);
          }else{
            this.lines[PosInText].clearTint();
          }
          this.lines[PosInText].settint
          this.lines[PosInText].anims.play(this.currentText.charAt(PosInText));
        
          //else we fill in the rest with spaces, dialogue over
        }else{
          this.lines[PosInText].anims.play(' ');
        }
      }
    }

    playSoundType(){
      if(this.soundType === "default"){
        this.scene.initSoundEffect('buttonSFX','oldButton',0.05);
      }else if(this.soundType === "hit"){
        this.scene.initSoundEffect('buttonSFX','hit',0.05);
      }else if(this.soundType === "drum"){
        this.scene.initSoundEffect('buttonSFX','drum',0.05);
      }else if(this.soundType === "trumpet"){
        this.scene.initSoundEffect('buttonSFX','trumpet',0.05);
      }else if(this.soundType === "mediumVoice"){
        this.scene.initSoundEffect('buttonSFX','mediumVoice',0.05);
      }else if(this.soundType === "lightVoice"){
        this.scene.initSoundEffect('buttonSFX','lightVoice',0.1);
      }else if(this.soundType === "mediumPiano"){
        this.scene.initSoundEffect('buttonSFX','mediumPiano',0.05);
      }else if(this.soundType === "lightPiano"){
        this.scene.initSoundEffect('buttonSFX','lightPiano',0.05);
      }else if(this.soundType === "digest"){
        this.scene.initSoundEffect('stomachSFX','2',0.03);
      }else if(this.soundType === "wah"){
        this.scene.initSoundEffect('buttonSFX','wah',0.03);
      }else if(this.soundType === "squeak"){
        this.scene.initSoundEffect('buttonSFX','squeak',0.03);
      }else if(this.soundType === "batChirp"){
        this.scene.initSoundEffect('buttonSFX','batChirp',0.2);
      }
    }

    //formatting function so text properly fixts in textbox
    formatText(){
      //temp array for testing used to check if all the line align with each other.
      //let tempArray = [];

      //string to store new formatted string.
      let formattedString = "";
      //temp string to store data
      let tempString = "";
      //variable to keep track fo line positioning.
      let tempLineCounter = 0;

      //loop through the text in the object
      for(let counter = 0;counter < this.currentText.length+1;counter++){
      
        //if the templinecounter reaches 24 then 
        //check to see if the current char is a space. if not then 
        if(tempLineCounter === lineLength+1 && this.currentText.charAt(counter) !== ' '){
          
          //reverse through the temp string
          for(let tempStringPosition = tempString.length;tempStringPosition > 0;tempStringPosition--){


            //if the char in tempstring is a space then 
            if(tempString.charAt(tempStringPosition) === ' '){
              //slice off the extra word getting cut off 
              tempString = tempString.slice(0,tempStringPosition);

              //add spaces back to the tempstring until it is the correct line size
              while(tempString.length < lineLength+1){
                tempString+= ' ';
              }

              //array for testing purposes
              //tempArray.push(tempString);

              formattedString += tempString;
              //reset the templinecounter variable
              tempLineCounter = 0;
              //empty out string
              tempString = "";
              //moves the counter forward one so it doesnt pick up the space at the end of the line.
              counter+=2;
              //kills loop
              tempStringPosition = 0;
            }

            //keeps position in outer loop so that word being removed is not lost
            counter--;
            
          }      
        }else if(tempLineCounter === lineLength+1 && this.currentText.charAt(counter) === ' '){

          //add spaces back to the tempstring until it is the correct line size
          while(tempString.length < lineLength+1){
            tempString+= ' ';
          }
          //array for testing purposes
          //tempArray.push(tempString);

          formattedString += tempString;
          //reset the templinecounter variable
          tempLineCounter = 0;
          //empty out string
          tempString = "";
          //moves the counter forward one so it doesnt pick up the space at the end of the line.
          counter++;
        }
         
        //adds to the temp ling
        tempString += this.currentText.charAt(counter);
        //increment line every character.
        tempLineCounter++;
      }

      //for testing purposes
      //tempArray.push(tempString);
      //console.log("tempArray: ", tempArray);

      //adds the last line to the string and sets our text object to it.
      formattedString += tempString;
      this.currentText = formattedString;

    }

    //simple setter function to set text string.
    setText(text,line){
      this.lastLine = line;
      this.currentText = text;
    }

    //simple setter for profile array.
    setProfileArray(profileArray){
      this.profileArray = profileArray;

    }

    //specialized view for titlescreen.
    setTitleScreenView(){
      this.setScale(1);
      let offset = -98; 
      let lineCounter = 0;
      let lineYoffset = 0;
      for(let counter = 0;counter < this.lines.length-1;counter++){
        if(lineCounter === lineLength){
          offset = -98;
          lineCounter = 0;
          lineYoffset++;
        }
        this.lines[counter].x = this.lines[counter].x + offset + 33;
        //console.log("this.lines[counter].x: "+this.lines[counter].x);
        //console.log("offset: "+offset);
        offset = offset + 7;
        this.lines[counter].setScale(.25);
        if(lineYoffset === 0){
          this.lines[counter].y = this.lines[counter].y - 10;
        }else if(lineYoffset === 2){
          this.lines[counter].y = this.lines[counter].y + 10;
        }

        lineCounter++;
      }
      this.textBoxProfileImage.x = this.textBoxProfileImage.x-109;
      this.textBoxProfileImage.y = this.textBoxProfileImage.y-5;
      this.textBoxProfileImage.setScale(1/3);

    }

    //specialized activation function for titlescreen.
    activateTitleScreenTextbox(scene,isVisible,profileArray,text){

            this.setText(text);
            this.formatText();
            this.setProfileArray(profileArray);
            
            //makes the text box visible
            if(this.blockVisiblity === false){
              this.visible = true;
              this.textBoxProfileImage.visible = true;
              this.hideText(true);
            }
            
           
            this.displayText(0,textEnd);
            this.visible = isVisible;  
            console.log("textbox: ",this)  
    }
}
