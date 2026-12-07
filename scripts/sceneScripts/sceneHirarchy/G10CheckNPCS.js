/****************************************************************************** 
description: handles gameplay logic for npc during gameplay?
*******************************************************************************/
class G10CheckNPCS extends G9CheckEnemys {

  //checks to see if the player can activate a npc object
  checkNpc(scene) {

   
    //applies a function to each portal object in the scene

    //console.log("scene.npcs:", scene.npcs);
    scene.npcs.children.each(function (tempNpc) {
      
      if ((((scene.player1.x > tempNpc.x - 50 && scene.player1.x < tempNpc.x + 50) && 
      (scene.player1.y > tempNpc.y - 40 && scene.player1.y < tempNpc.y + 40)) 
      || tempNpc.ignoreTriggerRange === true) && scene.grabbed === false && tempNpc.lockoutNPC === false) {
        //console.log("within npc range");
        tempNpc.safeToSpeak = true;
        scene.activatedNpcId = tempNpc.npcId;
      } else {
        //console.log("outside npc range");
        tempNpc.safeToSpeak = false;
      }
      //console.log("activating npc!")
      if(this.player1.lockedInIdialogue === false || scene.activatedNpcId === tempNpc.npcId){
        tempNpc.activateNpc();
      }
      

      //console.log("this.moveFunctionActive: ",this.moveFunctionActive);
      if(tempNpc.moveFunctionActive === true){
        tempNpc.MoveNPC();
      }


    }, scene);
  }

  Player2checkNpc(scene) {
    //applies a function to each portal object in the scene
    scene.npcs.children.each(function (tempNpc) {
      if ((((scene.player2.x > tempNpc.x - 40 && scene.player2.x < tempNpc.x + 40) && (scene.player2.y > tempNpc.y - 40 && scene.player2.y < tempNpc.y + 40)) || tempNpc.ignoreTriggerRange === true)&& scene.grabbed === false && tempNpc.lockoutNPC === false) {
        //console.log("within npc range");
        tempNpc.safeToSpeak = true;
        scene.activatedNpcId = tempNpc.npcId;
      } else {
        //console.log("outside save point");
        tempNpc.safeToSpeak = false;
      }
      if(this.player2.lockedInIdialogue === false || scene.activatedNpcId === tempNpc.npcId){
        tempNpc.activateNpc();
      }

      //console.log("this.moveFunctionActive: ",this.moveFunctionActive);
      if(tempNpc.moveFunctionActive === true){
        tempNpc.MoveNPC();
      }

    }, scene);
  }

  //function to check npc that trigger 
  checkNpcTriggers(scene) {

    //console.log("checking");

    //applies a function to each trigger npc object in the scene
    scene.npcTriggers.children.each(function (tempNpc) {
        //if the player is within x range., the trigger wasnt already finished, and that the player isnt grabbed?
      
      if(this.player1.lockedInIdialogue === false || scene.activatedNpcId === tempNpc.npcId){

          //default range of trigger npc
        if(tempNpc.npcTriggerRange === false){
          //alter here for the trigger of the trigger npc dialogue.
          //console.log("catching player in trigger npc");
          //console.log("scene.grabbed:", scene.grabbed, " tempNpc.triggerNpcFinished: ",tempNpc.triggerNpcFinished);
          if (((this.objectsInRangeX(tempNpc,scene.player1,20) && this.objectsInRangeY(tempNpc,scene.player1,300)) || tempNpc.ignoreTriggerRange === true) && scene.grabbed === false && tempNpc.triggerNpcFinished === false) {
            
            //console.log("activating overlap npc in G10CHECKNPCS");
            //set id to this object.
            this.activatedNpcId = tempNpc.npcId;

            if(tempNpc.customTrigger === true){
              tempNpc.customTriggerFunction();
            }else{
              tempNpc.overlapActivateNpc();
            }
            
            
          } 
        //if special range is set, then use that range instead.
        }else{
            //console.log('this.objectsInRangeX(scene.player1,tempNpc,tempNpc.npcTriggerRangeX): ',this.objectsInRangeX(scene.player1,tempNpc,tempNpc.npcTriggerRangeX)," this.objectsInRangeY(tempNpc,scene.player1,tempNpc.npcTriggerRangeY): ",this.objectsInRangeY(tempNpc,scene.player1,tempNpc.npcTriggerRangeY), " tempNpc.triggerNpcFinished: ",tempNpc.triggerNpcFinished)
          if (((this.objectsInRangeX(scene.player1,tempNpc,tempNpc.npcTriggerRangeX) && this.objectsInRangeY(tempNpc,scene.player1,tempNpc.npcTriggerRangeY)) || tempNpc.ignoreTriggerRange === true) && tempNpc.triggerNpcFinished === false) {
            
            //console.log("in range");
            //set id to this object.
            this.activatedNpcId = tempNpc.npcId;
            
            if(tempNpc.customTrigger === true){
              tempNpc.customTriggerFunction();
            }else{
              //console.log("default overlapnpc function")
              tempNpc.overlapActivateNpc();
            }

            
          } 
        }
      }

      //console.log("this.moveFunctionActive: ",this.moveFunctionActive);
       if(tempNpc.moveFunctionActive === true){
        tempNpc.MoveNPC();
      }
      
    }, scene);
  }

  player2CheckNpcTriggers(scene) {

    //applies a function to each trigger npc object in the scene
    scene.npcTriggers.children.each(function (tempNpc) {
        //if the player is within x range., the trigger wasnt already finished, and that the player isnt grabbed?
      
      if(this.player2.lockedInIdialogue === false || scene.activatedNpcId === tempNpc.npcId){
        //default range of trigger npc
       //console.log("tempNpc.npcTriggerRange; ",tempNpc.npcTriggerRange);
      if(tempNpc.npcTriggerRange === false){
        //alter here for the trigger of the trigger npc dialogue.
        //console.log("catching player in trigger npc");
        //console.log("scene.grabbed:", scene.grabbed, " tempNpc.triggerNpcFinished: ",tempNpc.triggerNpcFinished);
        if (this.objectsInRangeX(tempNpc,scene.player2,20) && this.objectsInRangeY(tempNpc,scene.player2,300) && scene.grabbed === false && tempNpc.triggerNpcFinished === false) {
          
          //console.log("activating overlap npc in G10CHECKNPCS");
          //set id to this object.
          this.activatedNpcId = tempNpc.npcId;

          if(tempNpc.customTrigger === true){
            tempNpc.customTriggerFunction();
          }else{
            tempNpc.overlapActivateNpc();
          }
          
        } 
      //if special range is set, then use that range instead.
      }else{
        //console.log('this.objectsInRangeX(tempNpc,scene.player2,tempNpc.npcTriggerRangeX): ',this.objectsInRangeX(tempNpc,scene.player2,tempNpc.npcTriggerRangeX), "tempNpc.npcTriggerRangeX: ",tempNpc.npcTriggerRangeX)
        if (this.objectsInRangeX(tempNpc,scene.player2,tempNpc.npcTriggerRangeX) && this.objectsInRangeY(tempNpc,scene.player2,tempNpc.npcTriggerRangeY) && tempNpc.triggerNpcFinished === false) {
          
          //set id to this object.
          this.activatedNpcId = tempNpc.npcId;

          if(tempNpc.customTrigger === true){
            tempNpc.customTriggerFunction();
          }else{
            tempNpc.overlapActivateNpc();
          }
          //console.log("this.moveFunctionActive: ",this.moveFunctionActive);
          if(this.moveFunctionActive === true){
             tempNpc.MoveNPC()
          }

          
        } 
      }
    }
      

    }, scene);
  }

  checkNPCAnimationPause(){
    //do it this way, otherwise it creates a stale refrence? skrewed with npc and the inevntory opeb variable causing npcs to have there animations paused still on reload. 
    let temp = this;
    if(temp.npcs.children.entries.length > 0){
      temp.npcs.children.each(function (tempNPC) {
      tempNPC.pauseAnimations(temp);
    });
    }
   
  }
}


