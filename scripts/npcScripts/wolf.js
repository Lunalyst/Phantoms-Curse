//basic npc class of wolf.
class wolf extends npc{
    // every class needs constructor
    constructor(scene, xPos, yPos,npcType){
      
      super(scene, xPos, yPos, 'deaugh');

       if(scene.preferance === 0){
           
          this.playerPref = 0;
        }else if(scene.preferance === 1){

          this.playerPref = 1;
        //if the pref is either, then we randomly pick a sex for the jackOVine.
        }else{
          let randomPref = Math.floor((Math.random() * 2));
          console.log('randomPref',randomPref);
          if(randomPref === 1){
            this.playerPref = 1;
          }else{
            this.playerPref = 0;
          }
        }

      //then we add new instance into the scene. 
      scene.add.existing(this);

      //then we call this next line to give it collision
      scene.physics.add.existing(this);

      this.anims.create({ key: 'idle', frames: this.anims.generateFrameNames('deaugh', { start: 0, end: 3 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'sideIdle', frames: this.anims.generateFrameNames('deaugh', { start: 4, end: 7 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'sideHeal', frames: this.anims.generateFrameNames('deaugh', { start: 8, end: 11 }), frameRate: 4, repeat: -1 });
      this.anims.create({ key: 'finishHeal', frames: this.anims.generateFrameNames('deaugh', { start: 12, end: 14 }), frameRate: 4, repeat: 0 });
      this.anims.create({ key: 'sideWalk', frames: this.anims.generateFrameNames('deaugh', { start: 15, end: 24 }), frameRate: 12, repeat: -1 });
      this.anims.create({ key: 'fastSideWalk', frames: this.anims.generateFrameNames('deaugh', { start: 15, end: 24 }), frameRate: 20, repeat: -1 });

      this.anims.create({ key: 'halloweenIdle', frames: this.anims.generateFrameNames('deaugh', { start: 68, end: 71 }), frameRate: 7, repeat: -1 });
      this.anims.create({ key: 'halloweenSideIdle', frames: this.anims.generateFrameNames('deaugh', { start: 72, end: 75 }), frameRate: 7, repeat: -1 });

      this.anims.create({ key: 'halloweenGiveItem1', frames: this.anims.generateFrameNames('deaugh', { start: 76, end: 78 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'halloweenGiveItem2', frames: this.anims.generateFrameNames('deaugh', { start: 79, end: 83 }), frameRate: 6, repeat: 0 });

      this.anims.create({ key: 'nudeIdle', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 0, end: 3 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'nudeSideIdle', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 4, end: 7 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'nudeSideWalk', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 8, end: 17 }), frameRate: 12, repeat: -1 });
      this.anims.create({ key: 'sitDown', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 18, end: 19 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'sittingDown', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 20, end: 23 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'lunaSitOnLap', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 24, end: 27 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'lunaSitOnLapIdle', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 28, end: 31 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'lunaSitOnLapIdleHoldingBack', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 32, end: 35 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'lunaSitOnLapPoppinIt', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 36, end: 39 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'lunaSitOnLapIdleErrect', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 40, end: 43 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'lunaSitOnLapIdleErrectExcited', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 44, end: 47 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'lunaSitOnLapGrabPenor', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 48, end: 51 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'lunaSitOnLapJorkinIt1', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 52, end: 55 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'lunaSitOnLapJorkinItTrans', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 56, end: 59 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'lunaSitOnLapJorkinIt2', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 60, end: 63 }), frameRate: 8, repeat: -1 });
      this.anims.create({ key: 'lunaSitOnLapJorkinIt3', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 64, end: 67 }), frameRate: 10, repeat: -1 });
      this.anims.create({ key: 'lunaSitOnLapJorkinIt4', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 68, end: 71 }), frameRate: 14, repeat: -1 });
      this.anims.create({ key: 'lunaSitOnLapJorkinItFinished1', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 72, end: 76 }), frameRate: 8, repeat: 0 });
      this.anims.create({ key: 'lunaSitOnLapJorkinItFinished2', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 77, end: 83 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'lunaSitOnLapFinishedIdle', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 84, end: 87 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'lunaSitOnLapFinishedHugStart', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 88, end: 91 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'lunaSitOnLapFinishedHug', frames: this.anims.generateFrameNames('deaughAndLuna', { start: 92, end: 95 }), frameRate: 6, repeat: -1 });

      this.anims.create({ key: 'cursePatchIdle', frames: this.anims.generateFrameNames('deaughAndPlayerMale', { start: 0, end: 3 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'cursePatchSideIdle', frames: this.anims.generateFrameNames('deaughAndPlayerMale', { start: 4, end: 7 }), frameRate: 6, repeat: -1 });

      if(scene.playerSex === 0){

        this.anims.create({ key: 'healingKiss1', frames: this.anims.generateFrameNames('deaugh', { start: 25, end: 29 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'healingKiss2', frames: this.anims.generateFrameNames('deaugh', { start: 30, end: 36 }), frameRate: 6, repeat: 0 });

        this.anims.create({ key: 'grabBooba', frames: this.anims.generateFrameNames('deaughMaleVore', { start: 0, end: 3 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'grabBoobaIdle', frames: this.anims.generateFrameNames('deaughMaleVore', { start: 4, end: 7 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'grabBoobaIdleHorny', frames: this.anims.generateFrameNames('deaughMaleVore', { start: 9, end: 12 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'suckedIntoBooba1', frames: this.anims.generateFrameNames('deaughMaleVore', { start: 13, end: 19 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'suckedIntoBooba2', frames: this.anims.generateFrameNames('deaughMaleVore', { start: 20, end: 24 }), frameRate: 6, repeat: 0 });

        this.anims.create({ key: 'wolfRidingPlayer1', frames: this.anims.generateFrameNames('deaughAndPlayerMale', { start: 8, end: 13 }), frameRate: 8, repeat: -1 });
        this.anims.create({ key: 'wolfRidingPlayer1Faster', frames: this.anims.generateFrameNames('deaughAndPlayerMale', { start: 8, end: 13 }), frameRate: 9, repeat: -1 });
        this.anims.create({ key: 'wolfRidingPlayer2', frames: this.anims.generateFrameNames('deaughAndPlayerMale', { start: 14, end: 19 }), frameRate: 10, repeat: -1 });
        this.anims.create({ key: 'wolfRidingPlayer3', frames: this.anims.generateFrameNames('deaughAndPlayerMale', { start: 20, end: 25 }), frameRate: 12, repeat: -1 });
        this.anims.create({ key: 'wolfRidingPlayer4', frames: this.anims.generateFrameNames('deaughAndPlayerMale', { start: 26, end: 31 }), frameRate: 14, repeat: -1 });
        this.anims.create({ key: 'wolfRidingPlayerFinish1', frames: this.anims.generateFrameNames('deaughAndPlayerMale', { start: 32, end: 35 }), frameRate: 5, repeat: 0 });
        this.anims.create({ key: 'wolfRidingPlayerFinish2', frames: this.anims.generateFrameNames('deaughAndPlayerMale', { start: 36, end: 40 }), frameRate: 5, repeat: 0 });
        this.anims.create({ key: 'wolfRidingPlayerFinish2Hold', frames: this.anims.generateFrameNames('deaughAndPlayerMale', { start: 40, end: 40 }), frameRate: 2, repeat: 0 });
        this.anims.create({ key: 'wolfRidingPlayerFinish3', frames: this.anims.generateFrameNames('deaughAndPlayerMale', { start: 41, end: 42 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfRidingPlayerFinishedIdle', frames: this.anims.generateFrameNames('deaughAndPlayerMale', { start: 43, end: 46 }), frameRate: 6, repeat: -1 });

        this.anims.create({ key: 'wolfFaceSittingPlayer', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 0, end: 5 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'wolfPullingPlayerIn1', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 6, end: 10 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfPullingPlayerIn2', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 11, end: 14 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfPullingPlayerIn3', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 15, end: 24 }), frameRate: 6, repeat: 0 });
        
        this.anims.create({ key: 'wolfReleasePlayer2', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth2', { start: 28, end: 30 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfReleasePlayer3', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth2', { start: 31, end: 35 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfAndPlayerTFIdleClosed', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth2', { start: 36, end: 39 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'wolfAndPlayerEyesOpening', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth2', { start: 40, end: 41 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfAndPlayerTFIdle', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth2', { start: 42, end: 45 }), frameRate: 6, repeat: -1 });
        
        //two males and wolf
        //if(this.playerPref === 0){

          this.anims.create({ key: 'wolfUnbirthGameover', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth2', { start: 46, end: 49 }), frameRate: 6, repeat: -1 });
        
          //male and female and wolf
        /*}else{

          this.anims.create({ key: 'wolfUnbirthGameover', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth2', { start: 50, end: 53 }), frameRate: 6, repeat: -1 });
        
        }*/

      }else{

        this.anims.create({ key: 'healingKiss1', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 0, end: 4 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'healingKiss2', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 5, end: 11 }), frameRate: 6, repeat: 0 });

        this.anims.create({ key: 'grabBooba', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 0+13, end: 3+13 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'grabBoobaIdle', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 4+13, end: 7+13 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'grabBoobaIdleHorny', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 9+13, end: 12+13 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'suckedIntoBooba1', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 13+13, end: 19+13 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'suckedIntoBooba2', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 20+13, end: 24+12 }), frameRate: 6, repeat: 0 });

        this.anims.create({ key: 'wolfLesbians1', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 37, end: 42 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'wolfLesbians1To2', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 43, end: 48 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfLesbians2', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 49, end: 54 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'wolfLesbians2To3', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 55, end: 60 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfLesbians3', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 61, end: 66 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'wolfLesbiansFinish1', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 67, end: 70 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfLesbiansFinish2', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 71, end: 74 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfLesbiansFinishIdle', frames: this.anims.generateFrameNames('deaughPlayerFemale', { start: 75, end: 78 }), frameRate: 6, repeat: -1 });

        this.anims.create({ key: 'wolfFaceSittingPlayer', frames: this.anims.generateFrameNames('deaughAndPlayerFemaleUnbirth1', { start: 0, end: 5 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'wolfPullingPlayerIn1', frames: this.anims.generateFrameNames('deaughAndPlayerFemaleUnbirth1', { start: 6, end: 10 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfPullingPlayerIn2', frames: this.anims.generateFrameNames('deaughAndPlayerFemaleUnbirth1', { start: 11, end: 14 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfPullingPlayerIn3', frames: this.anims.generateFrameNames('deaughAndPlayerFemaleUnbirth1', { start: 15, end: 24 }), frameRate: 6, repeat: 0 });
        
        this.anims.create({ key: 'wolfReleasePlayer2', frames: this.anims.generateFrameNames('deaughAndPlayerFemaleUnbirth2', { start: 28-28, end: 30-28 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfReleasePlayer3', frames: this.anims.generateFrameNames('deaughAndPlayerFemaleUnbirth2', { start: 31-28, end: 35-28 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfAndPlayerTFIdleClosed', frames: this.anims.generateFrameNames('deaughAndPlayerFemaleUnbirth2', { start: 36-28, end: 39-28 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'wolfAndPlayerEyesOpening', frames: this.anims.generateFrameNames('deaughAndPlayerFemaleUnbirth2', { start: 40-28, end: 41-28 }), frameRate: 6, repeat: 0 });
        this.anims.create({ key: 'wolfAndPlayerTFIdle', frames: this.anims.generateFrameNames('deaughAndPlayerFemaleUnbirth2', { start: 42-28, end: 45-28 }), frameRate: 6, repeat: -1 });
        
        //female and male and wolf
        //if(this.playerPref === 0){

          this.anims.create({ key: 'wolfUnbirthGameover', frames: this.anims.generateFrameNames('deaughAndPlayerFemaleUnbirth2', { start: 18, end: 21 }), frameRate: 6, repeat: -1 });
        
          //male and female and wolf
        //}else{

          //this.anims.create({ key: 'wolfUnbirthGameover', frames: this.anims.generateFrameNames('deaughAndPlayerFemaleUnbirth2', { start: 22, end: 25 }), frameRate: 6, repeat: -1 });
        
        //}
      }

      this.anims.create({ key: 'backIdle', frames: this.anims.generateFrameNames('deaugh', { start: 37, end: 40 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'wolfGiveItem1', frames: this.anims.generateFrameNames('deaugh', { start: 41, end: 42 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'wolfGiveItem2', frames: this.anims.generateFrameNames('deaugh', { start: 43, end: 48 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'wolfGiveItemIdle', frames: this.anims.generateFrameNames('deaugh', { start: 43, end: 46 }), frameRate: 6, repeat: -1 });

      this.anims.create({ key: 'shookItemHold', frames: this.anims.generateFrameNames('deaugh', { start: 49, end: 52 }), frameRate: 6, repeat: -1 });

      this.anims.create({ key: 'takeOffCoat', frames: this.anims.generateFrameNames('deaugh', { start: 53, end: 62 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'annoyedIdle', frames: this.anims.generateFrameNames('deaugh', { start: 63, end: 66 }), frameRate: 6, repeat: -1 });


      this.anims.create({ key: 'bigBoobaSideIdle', frames: this.anims.generateFrameNames('deaughMaleVore', { start: 25, end: 28 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'bigBoobaIdle', frames: this.anims.generateFrameNames('deaughMaleVore', { start: 29, end: 32 }), frameRate: 6, repeat: -1 });

      this.anims.create({ key: 'bigBoobaLift', frames: this.anims.generateFrameNames('deaughMaleVore', { start: 33, end: 36 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'bigBoobaSquish', frames: this.anims.generateFrameNames('deaughMaleVore', { start: 37, end: 42 }), frameRate: 6, repeat: 0 });

      this.anims.create({ key: 'bigBoobaDigest', frames: this.anims.generateFrameNames('deaughMaleVore', { start: 43, end: 52 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'bigBoobaFinish', frames: this.anims.generateFrameNames('deaughMaleVore', { start: 53, end: 56 }), frameRate: 6, repeat: -1 });

      this.anims.create({ key: 'breastVoreGameover', frames: this.anims.generateFrameNames('deaughMaleVore', { start: 57, end: 62 }), frameRate: 6, repeat: -1 });
      

      this.anims.create({ key: 'subsume1', frames: this.anims.generateFrameNames('deaughCutscene', { start: 0, end: 7 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'subsume2', frames: this.anims.generateFrameNames('deaughCutscene', { start: 8, end: 15 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'subsume3', frames: this.anims.generateFrameNames('deaughCutscene', { start: 16, end: 20 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'hornyIdle', frames: this.anims.generateFrameNames('deaughCutscene', { start:21, end: 24 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'crouchToMicroscope', frames: this.anims.generateFrameNames('deaughCutscene', { start:25, end: 28 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'MicroscopeIdle', frames: this.anims.generateFrameNames('deaughCutscene', { start:29, end: 29 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'MicroscopeStandUp', frames: this.anims.generateFrameNames('deaughCutscene', { start:30, end: 32 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'thinking', frames: this.anims.generateFrameNames('deaughCutscene', { start:33, end: 36 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'thinkingHard', frames: this.anims.generateFrameNames('deaughCutscene', { start:37, end: 40 }), frameRate: 6, repeat: -1 });
      
      this.anims.create({ key: 'wolfPullingPlayerIn4', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 25, end: 27 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'wolfWithWombedPlayer1', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 28, end: 31 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'wolfLiftHandToMeltPlayer', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 31, end: 33 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'wolfMeltPlayerIdle', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 34, end: 37 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'wolfMeltingPlayer', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 38, end: 48 }), frameRate: 6, repeat: 0 });
      //re use for reforming player.
      this.anims.create({ key: 'wolfMeltedPlayerIdle', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 49, end: 52 }), frameRate: 6, repeat: -1 });
      
      this.anims.create({ key: 'wolfMovingHandToJorkinIt', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 53, end: 65 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'wolfJorkinIt', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 66, end: 69 }), frameRate: 11, repeat: -1 });
      this.anims.create({ key: 'wolfJorkinItHarder', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 70, end: 73 }), frameRate: 14, repeat: -1 });
      this.anims.create({ key: 'wolfCursingPlayer', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 74, end: 81 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'wolfLiftHandToReform', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 82, end: 88 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'wolfLiftHandToReformIdle', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth1', { start: 89, end: 92 }), frameRate: 6, repeat: -1 });
      
      this.anims.create({ key: 'wolfReformPlayer', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth2', { start: 0, end: 16 }), frameRate: 6, repeat: 0 });
      this.anims.create({ key: 'wolfReformedPlayerIdle', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth2', { start: 17, end: 20 }), frameRate: 6, repeat: -1 });
      this.anims.create({ key: 'wolfReleasePlayer1', frames: this.anims.generateFrameNames('deaughAndPlayerMaleUnbirth2', { start: 21, end: 27 }), frameRate: 6, repeat: 0 });
      
      //makes a key promptsa object to be displayed to the user
       this.npcKeyPrompts = new keyPrompts(scene, xPos, yPos + 70,'keyPrompts');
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

       this.inDialogue = false;

       this.formattingText = false;

       this.isPlayerControlled = false;

       this.playerInPosition = false;

       this.choke = false;

       this.activatedTradeUI = false;

       this.doOnce = false;

       this.canSkipScene = false;

       //this.body.setGravityY(600); 

        this.setScale(1);
        this.setSize(27, 70, true);
        this.setOffset(47, 45);
 
       if(this.npcType === 'miloSavedThePlayer'){

        //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
        let playerHealthObject = {
          playerHealth: null
        };

        //gets the hp value using a emitter
        healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

        //take the difference of the current max hp and the player current health, then subtract by one to get the damage that would drop the user hp to 1.
        let dropToOne = playerHealthObject.playerHealth - 1;
        console.log("dropToOne: ",dropToOne);
        healthEmitter.emit(healthEvent.loseHealth,dropToOne);

        this.anims.play('sideHeal');
        this.restoreHp();
        this.scene.initSoundEffect('healSFX','heal',0.1);
        this.flipX = true;

        //this.scene.player1.visible = false;

        this.playerOnStrecher = this.scene.add.sprite(752, 760+3, "playerOnStrecher");

        this.loadStrecherAnimations();
  
        this.playerOnStrecher.anims.play("idleHeal", true);
        this.playerOnStrecher.flipX = true;
        this.playerOnStrecher.setScale(1/3);

        //this.customTrigger = true;
        this.npcTriggerRange = true;
        this.npcTriggerRangeX = 2000;
        this.npcTriggerRangeY = 2000;

        this.moveWolf = false;

        this.scene.mycamera.startFollow(this.playerOnStrecher,true);
        this.scene.cameras.main.zoom = 2;
        this.scene.cameras.main.followOffset.set(0,70);

       }else if(this.npcType === 'riddleAnswered'){

        this.flipX = true;

        //this.scene.player1.visible = false;

        this.playerOnStrecher = this.scene.add.sprite(752, 760+3, "playerOnStrecher");

        this.loadStrecherAnimations();

        this.playerOnStrecher.flipX = true;
        this.playerOnStrecher.setScale(1/3);

        //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
        let playerHealthObject = {
          playerHealth: null
        };

        //gets the hp value using a emitter
        healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

        console.log("playerHealthObject: ",playerHealthObject);

        if(playerHealthObject.playerHealth !== playerHealthObject.playerMaxHealth){
          this.playerHpWasNotFull = true;
          console.log("player hp not at max.")
          this.playerOnStrecher.anims.play("idleHeal", true);
          this.restoreHp();
          this.anims.play('sideHeal');
          this.scene.initSoundEffect('healSFX','heal',0.1);
          
        }else{
          this.playerHpWasNotFull = false;
          console.log("player is max.")
          this.playerOnStrecher.anims.play("upIdleForward", true);
          this.anims.play('sideIdle');
          
        }

        //this.customTrigger = true;
        this.npcTriggerRange = true;
        this.npcTriggerRangeX = 2000;
        this.npcTriggerRangeY = 2000;
        
        this.scene.mycamera.startFollow(this.playerOnStrecher,true);
        this.scene.cameras.main.zoom = 2;
        this.scene.cameras.main.followOffset.set(0,70);


       }else if(this.npcType === 'labEncounter1'){
        this.advancedIdleAnimation = true;
       }else if(this.npcType === 'storageRoomDoor'){
        this.visible = false;
       }else if (this.npcType === 'wolfxLuna'){

        this.ignoreTriggerRange = true;
        this.anims.play('nudeSideIdle');
        this.moveWolf = false;


        this.skipSceneActivated = false;

        this.npcTriggerRange = true;

        this.scene.mycamera.startFollow(this,true);
        this.scene.cameras.main.zoom = 2;
        this.scene.cameras.main.followOffset.set(0,70);
       }else if(this.npcType === 'wolfShop1'){
          this.advancedIdleAnimation = true;
       }else if(this.npcType === 'wolfShop2'){
          this.advancedIdleAnimation = false;
          this.anims.play("backIdle",true);
       }else if(this.npcType === 'wolfShop3'){
          this.advancedIdleAnimation = false;
          this.anims.play("backIdle",true);
       }else if(this.npcType === 'halloween'){
          this.advancedIdleAnimation = true;
          this.anims.play("halloweenIdle",true);
       }else if(this.npcType === 'deaughsRoomDoor'){
        this.visible = false;
       }else if (this.npcType === 'wolfSecretCutscene'){

        this.ignoreTriggerRange = true;
        this.anims.play('MicroscopeIdle');
        this.moveWolf = false;

        this.npcTriggerRange = true;

        this.scene.mycamera.startFollow(this,true);
        this.scene.cameras.main.zoom = 2;
        this.scene.cameras.main.followOffset.set(0,70);
       }else if (this.npcType === 'smexSceneMale' || this.npcType === 'smexSceneFemale'){

        this.ignoreTriggerRange = true;

        this.setLoopingSound('plapSFX','plap1',.6,800);

        if(this.scene.playerSex === 0 ){
          this.anims.play('wolfRidingPlayer1');
        }else{
          this.anims.play('wolfLesbians1');
          this.interuptSoundLoop('plapSFX','plap2',.6,900);
          this.setLoopingSoundChannel2('jumpySFX','4',0.1,900);
        }
        
        this.flipX = true;
        this.moveWolf = false;

        this.npcTriggerRange = true;

        this.scene.mycamera.startFollow(this,true);
        this.scene.cameras.main.zoom = 2;
        this.scene.cameras.main.followOffset.set(0,70);
       }else if (this.npcType === 'unbirthTFScene'){

        this.setLoopingSound('plapSFX','plap2',.6,900);

        this.ignoreTriggerRange = true;
        this.anims.play('wolfFaceSittingPlayer');
        this.moveWolf = false;

        this.npcTriggerRange = true;
         this.flipX = true;

        this.scene.mycamera.startFollow(this,true);
        this.scene.cameras.main.zoom = 2;
        this.scene.cameras.main.followOffset.set(0,70);
       }else if(this.npcType ==="wolfBreastVoreDream"){
        this.advancedIdleAnimation = false;
        this.anims.play("backIdle",true);
       }else if(this.npcType === "WolfdreamSmexAndTF"){
        this.advancedIdleAnimation = false;
        this.anims.play("idle",true);
       }

  }

  loadStrecherAnimations(){
    if(this.scene.playerSex === 0){
      this.playerOnStrecher.anims.create({ key: 'idleHeal', frames: this.scene.anims.generateFrameNames('playerOnStrecherMale', { start: 0, end: 0 }), frameRate: 7, repeat: -1 });
      this.playerOnStrecher.anims.create({ key: 'healFade', frames: this.scene.anims.generateFrameNames('playerOnStrecherMale', { start: 0, end: 5 }), frameRate: 4, repeat: 0 });
      this.playerOnStrecher.anims.create({ key: 'idle', frames: this.scene.anims.generateFrameNames('playerOnStrecherMale', { start: 5, end: 5 }), frameRate: 7, repeat: -1 });
      this.playerOnStrecher.anims.create({ key: 'eyeOpen', frames: this.scene.anims.generateFrameNames('playerOnStrecherMale', { start: 5, end: 7 }), frameRate: 7, repeat: 0 });
      this.playerOnStrecher.anims.create({ key: 'idleEyeOpen', frames: this.scene.anims.generateFrameNames('playerOnStrecherMale', { start: 7, end: 7 }), frameRate: 7, repeat: -1 });
      this.playerOnStrecher.anims.create({ key: 'gettingUp', frames: this.scene.anims.generateFrameNames('playerOnStrecherMale', { start: 8, end: 11 }), frameRate: 7, repeat: 0 });
      this.playerOnStrecher.anims.create({ key: 'upIdleForward', frames: this.scene.anims.generateFrameNames('playerOnStrecherMale', { start: 11, end: 14 }), frameRate: 5, repeat: -1 });
      this.playerOnStrecher.anims.create({ key: 'upIdleBackward', frames: this.scene.anims.generateFrameNames('playerOnStrecherMale', { start: 15, end: 18 }), frameRate: 5, repeat: -1 });      
    
    }else{
      this.playerOnStrecher.anims.create({ key: 'idleHeal', frames: this.scene.anims.generateFrameNames('playerOnStrecherFemale', { start: 0, end: 0 }), frameRate: 7, repeat: -1 });
      this.playerOnStrecher.anims.create({ key: 'healFade', frames: this.scene.anims.generateFrameNames('playerOnStrecherFemale', { start: 0, end: 5 }), frameRate: 4, repeat: 0 });
      this.playerOnStrecher.anims.create({ key: 'idle', frames: this.scene.anims.generateFrameNames('playerOnStrecherFemale', { start: 5, end: 5 }), frameRate: 7, repeat: -1 });
      this.playerOnStrecher.anims.create({ key: 'eyeOpen', frames: this.scene.anims.generateFrameNames('playerOnStrecherFemale', { start: 5, end: 7 }), frameRate: 7, repeat: 0 });
      this.playerOnStrecher.anims.create({ key: 'idleEyeOpen', frames: this.scene.anims.generateFrameNames('playerOnStrecherFemale', { start: 7, end: 7 }), frameRate: 7, repeat: -1 });
      this.playerOnStrecher.anims.create({ key: 'gettingUp', frames: this.scene.anims.generateFrameNames('playerOnStrecherFemale', { start: 8, end: 11 }), frameRate: 7, repeat: 0 });
      this.playerOnStrecher.anims.create({ key: 'upIdleForward', frames: this.scene.anims.generateFrameNames('playerOnStrecherFemale', { start: 11, end: 14 }), frameRate: 5, repeat: -1 });
      this.playerOnStrecher.anims.create({ key: 'upIdleBackward', frames: this.scene.anims.generateFrameNames('playerOnStrecherFemale', { start: 15, end: 18 }), frameRate: 5, repeat: -1 });      
    
    }
  }

  //overwrites base npc classes function with flagging logic specific to wolf.
  flagLogic(){
    
    //logic to decide what the npcs activated function is.
    if(this.npcType === 'miloSavedThePlayer'){
      this.miloSavedThePlayer();
    }else if(this.npcType === 'riddleAnswered'){
      this.riddleAnswered();
    }else if(this.npcType === 'labEncounter1'){
      this.labEncounter1();
    }else if(this.npcType === 'storageRoomDoor'){
      this.storageRoomDoor();
    }else if(this.npcType === 'wolfxLuna'){
      this.wolfxLuna();
    }else if(this.npcType === 'wolfShop1'){
      this.wolfShop1();
    }else if(this.npcType === 'wolfShop2'){
      this.wolfShop2();
    }else if(this.npcType === 'wolfShop3'){
      this.wolfShop3();
    }else if(this.npcType === 'smexSceneMale'){
      this.smexSceneMale();
    }else if(this.npcType === 'smexSceneFemale'){
      this.smexSceneFemale();
    }else if(this.npcType === 'unbirthTFScene'){
      this.unbirthTFScene();
    }else if(this.npcType === 'deaughsRoomDoor'){
      this.deaughsRoomDoor();
    }else if(this.npcType === 'wolfSecretCutscene'){
      this.wolfSecretCutscene();
    }else if(this.npcType === 'halloween'){
      this.halloween();
    }else if(this.npcType === 'wolfBreastVoreDream'){
      this.wolfBreastVoreDream();
    }else if(this.npcType === "WolfdreamSmexAndTF"){
      this.WolfdreamSmexAndTF();
    }else{
      
      this.default();
    }
  }

  //over written functions of base class
  activateNpc(){

    if(this.canSkipScene === true){

        console.log("trying to skip wolf scene?");
          if(this.scene.checkSkipIndicatorIsDown()){

            console.log("trying to skip wolf scene?");
            if(this.npcType === "wolfShop2" || this.npcType === "wolfBreastVoreDream"){

              this.startGameoverActivated  = true;
              this.dialogueCatch = true;

              let temp = this;

              setTimeout(function () {
                temp.scene.gameoverLocation = "wolfGameover";
                temp.scene.enemyThatDefeatedPlayer = bestiaryKey.wolfVore1;
                temp.scene.changeToGameover();

              },1);
              
            }else{
              
            }
          } 
          
      }

    if(this.lockoutNPC === false){

      //if the player meets activation requiements for the sign display the text box
      if(this.safeToSpeak === true && this.scene.checkWPressed() && this.scene.activatedNpcId === this.npcId && this.scene.player1.mainHitbox.body.blocked.down && this.scene.inventoryOpen === false){

        //console.log("this.currentDictNode: ",this.currentDictNode);

        //logic to start dialogue
        this.dialogueLogicStart();

        //calls function overwritten children class to handle npc logic.
        console.log("flag logic function acxtivated!")
        this.flagLogic();
          
        //ending dialoguce logic.
        this.dialogueLogicEnd();
            
        //otherwise we want to display the key prompts 
      }else if(this.safeToSpeak === true && this.scene.activatedNpcId === this.npcId && this.promptCooldown === false ){

        this.npcKeyPrompts.visible = true;
        this.npcKeyPrompts.playWKey();
        this.promptCooldown = true;        
    
      }
          
    }else{
       this.npcKeyPrompts.visible = false;

    }

     // resets variables.
      if(this.safeToSpeak === false){
        this.npcKeyPrompts.visible = false;
        this.promptCooldown = false;

      }

      
    

    if(this.advancedIdleAnimation === true){
      if(this.npcType === "labEncounter1" || this.npcType === "wolfShop1"){
        if(this.scene.player1.x < this.x - 25){
          this.anims.play('sideIdle',true);
          this.flipX = true;
        }else if(this.scene.player1.x > this.x + 25){
          this.anims.play('sideIdle',true);
          this.flipX = false;
        }else{
          this.anims.play('idle',true);
        }
      }

      if(this.npcType === "halloween"){
        if(this.scene.player1.x < this.x - 25){
          this.anims.play('halloweenSideIdle',true);
          this.flipX = true;
        }else if(this.scene.player1.x > this.x + 25){
          this.anims.play('halloweenSideIdle',true);
          this.flipX = false;
        }else{
          this.anims.play('halloweenIdle',true);
        }
      }
    }


  }

  //overwrites the trigger npc function so we can apply skip for those scenes
  overlapActivateNpc(){
    //console.log("this.scene.activatedNpcId: ",this.scene.activatedNpcId, " this.triggerNpcFinished: ",this.triggerNpcFinished);
    //if the id matches and we havent activated the trigger yet.


    //checks to see if cutscene is skippable.
    //console.log("this.canSkipScene: ",this.canSkipScene, " this.skipSceneActivated: ",this.skipSceneActivated);
      if(this.canSkipScene === true && this.skipSceneActivated === false){
        
       // console.log("trying to skip wolf scene?");
          if(this.scene.checkSkipIndicatorIsDown()){

            this.skipSceneActivated = true;

            //console.log("trying to skip wolf scene?");
            if(this.npcType === "wolfxLuna"){

              //set flag for first part of the quest being finished
              inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"labEncounter1Flag3");

              let temp = this;
              setTimeout(function () {
                //creates a object to hold data for scene transition
                let playerDataObject = temp.scene.makePlayerDataObject();
                
                temp.scene.cutSceneActive = false;
                //console.log(playerDataObject)

                //grabs the latests data values from the gamehud. also sets hp back to max hp.
                inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
            
                //after flag has been removed, if in dream add the dreamflag.
                let wolfLunaDream = {
                  flagToFind: "wolfLunaDream",
                  foundFlag: false,
                };

                inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, wolfLunaDream);



                  if(wolfLunaDream.foundFlag === true){
                    // remove flag, and
                    console.log(" wolfLunaDream FLAG FOUND!")
                    inventoryKeyEmitter.emit(inventoryKey.removeContainerFlag, wolfLunaDream);

                    playerDataObject.saveX = 1027;
                    playerDataObject.saveY = 760;
                    playerDataObject.playerSex = temp.scene.playerSex;
                    playerDataObject.playerLocation = "deaughsDreamRoom";
                    temp.scene.destination = "deaughsDreamRoom";

                    //makes sure that m,obile controls dont get left behind.
                    setTimeout(function(){
                      controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true)
                    },500);

                  }else{

                    console.log(" wolfLunaDream NOT FOUND!")
                    //then we set the correct location values to the scene transition data.
                    playerDataObject.saveX = 1027;
                    playerDataObject.saveY = 760;
                    playerDataObject.playerSex = temp.scene.playerSex;
                    playerDataObject.playerLocation = "DeaughsRoom";
                    temp.scene.destination = "DeaughsRoom";

                    //makes sure that m,obile controls dont get left behind.
                    setTimeout(function(){
                      controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true)
                    },500);
                  }
                

                // then we save the scene transition data.
                temp.scene.saveGame(playerDataObject);

                //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                  let playerHealthObject = {
                      playerHealth: null
                  };

                //gets the hp value using a emitter
                healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

                //kills gameplay emitters so they dont pile up between scenes
                temp.scene.clearGameplayEmmitters();

                //stops player momentum in update loop.
                temp.scene.playerWarping = true;

                //for loop looks through all the looping music playing within a given scene and stops the music.
                for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                  temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
                }

                //temp.scene.player1.visible = false;
                //warps player to the next scene
                temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                    //time out function which leads to deaugh cutscene here.
            },1);
              
            }
          } 
          
      }
      
    //console.log("this.scene.activatedNpcId: ",this.scene.activatedNpcId ," this.npcId: ",this.npcId, "this.triggerNpcFinished: ",this.triggerNpcFinished," this.triggerNpcActivated: ",this.triggerNpcActivated);
    if(this.scene.activatedNpcId === this.npcId && this.triggerNpcActivated === false){

      //console.log("this.scene.activatedNpcId: ",this.scene.activatedNpcId, " this.triggerNpcActivated: ",this.triggerNpcActivated);
      //logic to start dialogue
      this.dialogueLogicStart();

      //calls function overwritten children class to handle npc logic.
      console.log("starting dialogue for trigger npc!")
      this.flagLogic();
        
      //ending dialoguce logic.
      this.dialogueLogicEnd();

      //lock out starting logic.
      this.triggerNpcActivated = true;

    //otherwise if the trigger was activated, and the player is in dialogue, then have w progress dialogue.
    
    }else if(this.scene.checkWPressed() && this.scene.activatedNpcId === this.npcId && this.triggerNpcFinished === false){

      //console.log("this.scene.activatedNpcId: ",this.scene.activatedNpcId, " this.triggerNpcActivated: ",this.triggerNpcActivated);

      //console.log("continuing dialogue for trigger npc!")
      //logic to start dialogue
      this.dialogueLogicStart();

      //calls function overwritten children class to handle npc logic.
      //console.log("flag logic function acxtivated!")
      this.flagLogic();
        
      //ending dialoguce logic.
      this.dialogueLogicEnd();

      //choke to make sure this cant be activated agian.
      if(!this.scene.sceneTextBox.visible && this.scene.sceneTextBox.hidingText === false){
        this.triggerNpcFinished = true;

        //here is a good place to put things that need to happen after dialogue is finished!
        console.log("checking if trigger npc is going to be added to regular npc group");
        if(this.addTriggerNPCToRegularNPC === true){
          console.log("trigger npc finished, now adding them to the regular npc pool");

          this.scene.npcs.add(this);

          console.log("this.scene.npcs: ", this.scene.npcs)
        }
        


      }
          
    }
  }

  //generic reset function for variables.
  resetVariables(){
    //reset finished, and other variables
    console.log("finished dialogue!");
    this.dialogueDictSet = false;
    this.dialogueDict = null;
    this.inDialogue = false;
    this.currentDictNode = null;
    this.profileArray = [];
    this.textToDisplay = "";
    this.nodeProgressionDelay = false;

    //resets catch so dialogue can end. useful for shop ui.
    this.dialogueCatch = false;

    if(this.npcType === "wolfShop2" || this.npcType === "wolfShop3" || this.npcType ==="wolfBreastVoreDream"){
      this.anims.play("backIdle",true);
    }
    
    //this.scene.sceneTextBox.soundType = "default";
    
  }

  restoreHp(){

    //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
    let playerHealthObject = {
      playerHealth: null
    };

    //gets the hp value using a emitter
    healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

    console.log("playerHealthObject: ",playerHealthObject);

    // need to build up player curse
    if(playerHealthObject.playerCurse < (playerHealthObject.playerCurseMax/2) ){
      healthEmitter.emit(healthEvent.curseBuildUp,(playerHealthObject.playerCurseMax/3));
    }

    this.recurseRestoreHp(playerHealthObject);
    // then use recursion to 
    // 1 decrease player curse
    // increase player hp

  }

  recurseRestoreHp(playerHealthObject){

    if(playerHealthObject.playerHealth === playerHealthObject.playerMaxHealth){
      console.log("player fully heal by wolf.")

    }else{

      //reduce curse and increase hp
      healthEmitter.emit(healthEvent.reduceCurse,1);
      healthEmitter.emit(healthEvent.gainHealth,1);
      
      //call emiter to update object holding hp and curse values
      //gets the hp value using a emitter
      healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

      let temp = this;
      setTimeout(function () {
        temp.recurseRestoreHp(playerHealthObject);
      }, 500);
    }

  }

  MoveNPC(){
    console.log("activating move function")
    if(this.npcType === 'miloSavedThePlayer' || this.npcType === 'riddleAnswered'){
      this.MoveNPCMiloSavedThePlayer();
    }else if(this.npcType === 'labEncounter1'){
      this.MoveLabEncounter1();
    }else if(this.npcType === 'wolfxLuna'){
      this.MoveWolfxLuna();
    }
  }

  MoveNPCMiloSavedThePlayer(){
    //console.log("this.moveWolf: ",this.moveWolf);
    if(this.moveWolf === false){
      if(this.x > 425){

        this.setVelocityX(-80);
        this.anims.play('sideWalk',true);

        this.setDepth(10);
      }else{

        this.visible = false;
        this.setVelocityX(0);
        this.moveFunctionActive = false;
        this.inDialogue = false;
        this.scene.sceneTextBox.textInterupt = false;
        this.progressNode("nodefinish2");
        this.playerOnStrecher.anims.play('upIdleBackward', true);
        this.scene.CutscenePhysics = false;
        this.scene.cutSceneActive = false;
        this.moveWolf = true;

      }
    }else if(this.moveMilo === false){
       if(this.scene.Milo.x > 425){

        this.scene.Milo.setVelocityX(-80);
        this.scene.Milo.anims.play('walk',true);
        this.scene.Milo.setDepth(9);
        this.scene.Milo.flipX = true;
      }else{

        this.scene.Milo.visible = false;
        this.scene.Milo.setVelocityX(0);
        this.moveFunctionActive = false;
        this.inDialogue = false;

        this.scene.sceneTextBox.textInterupt = false;
        this.scene.CutscenePhysics = false;
        this.scene.cutSceneActive = false;

      }
    }
  }

  MoveLabEncounter1(){
    console.log("activating lab walking function")
    if(this.moveLunaToPosition1 === false){
      
       if(this.scene.lunalyst.x > 560 && this.playerIsOnRight === true){
        this.scene.lunalyst.y = 763;
        this.scene.lunalyst.visible = true;
        this.scene.lunalyst.setVelocityX(-120);
        this.scene.lunalyst.anims.play('lunalystSkimpyBoxSideWalk',true);
        this.scene.lunalyst.setDepth(9);
        this.scene.lunalyst.flipX = true;
        this.npcKeyPrompts.visible = false;
      }else if(this.scene.lunalyst.x > 520 && this.playerIsOnLeft === true){
        this.scene.lunalyst.y = 763;
        this.scene.lunalyst.visible = true;
        this.scene.lunalyst.setVelocityX(-120);
        this.scene.lunalyst.anims.play('lunalystSkimpyBoxSideWalk',true);
        this.scene.lunalyst.setDepth(9);
        this.scene.lunalyst.flipX = true;
        this.npcKeyPrompts.visible = false;
      }else{

        this.npcKeyPrompts.visible = true;
        this.scene.lunalyst.setVelocityX(0);
        this.moveFunctionActive = false;
        this.inDialogue = false;

        this.moveLunaToPosition1 = true;

        this.scene.lunalyst.anims.play('lunalystSkimpyBoxSideIdle',true);

        this.scene.sceneTextBox.textInterupt = false;
        this.progressNode("node3");
        this.scene.CutscenePhysics = false;
        this.scene.cutSceneActive = false;

        //have the player face the correct way

        if(this.scene.player1.x > this.x){
          this.scene.player1.flipXcontainer(false);
        }

      }
    }else if(this.moveLunaToPosition2 === false){

      if(this.scene.lunalyst.x < 863){
        this.scene.lunalyst.setVelocityX(120);
        this.scene.lunalyst.anims.play('lunalystSkimpyBoxSideWalk',true);
        this.scene.lunalyst.setDepth(9);
        this.scene.lunalyst.flipX = false;
        this.npcKeyPrompts.visible = false;
      }else{
        this.npcKeyPrompts.visible = true;
        this.scene.lunalyst.visible = false;
        this.scene.lunalyst.setVelocityX(0);
        this.moveFunctionActive = false;
        this.inDialogue = false;

        this.moveLunaToPosition2 = true;

        this.scene.sceneTextBox.textInterupt = false;
        this.progressNode("node14");
        this.scene.CutscenePhysics = false;
        this.scene.cutSceneActive = false;

        if(this.scene.player1.x > this.x){
          this.scene.player1.flipXcontainer(true);
        }else{
          this.flipX = true;
        }

      }
    }else if(this.moveWolfOut === false){

      if(this.x < 821){

        this.ignoreTriggerRange = true;
        this.setVelocityX(160);
        this.anims.play('fastSideWalk',true);
        this.npcKeyPrompts.visible = false;

        this.flipX = false;

        this.setDepth(10);
      }else{

        //this.npcKeyPrompts.visible = true;
        this.visible = false;
        this.setVelocityX(0);
        this.moveFunctionActive = false;
        this.inDialogue = false;
        this.scene.sceneTextBox.textInterupt = false;
        this.progressNode("");
        this.scene.CutscenePhysics = false;
        this.scene.cutSceneActive = false;
        this.visible = false;
        this.triggerNpcFinished = true;
        this.moveWolfOut = true;
        console.log("this.currentDictNode",this.currentDictNode)

        this.forceDialogueEnd();

        let that = this;
        setTimeout(function(){
        
      
          that.scene.initSoundEffect('doorSFX','lockingDoorSound',0.1);
        },1000);

        

        //spawn wolfs cloths on the ground.
        this.headBand = this.scene.add.sprite(1050,760+37, "wolfProps");
        this.headBand.anims.create({ key: 'idle', frames: this.anims.generateFrameNames('wolfProps', { start: 0, end: 0 }), frameRate: 7, repeat: -1 });
        this.headBand.anims.play("idle", true);
        this.headBand.setScale(1/3);
        this.headBand.setDepth(1);

        this.LabCoat = this.scene.add.sprite(985,760+37, "wolfProps");
        this.LabCoat.anims.create({ key: 'idle', frames: this.anims.generateFrameNames('wolfProps', { start: 1, end: 1 }), frameRate: 7, repeat: -1 });
        this.LabCoat.anims.play("idle", true);
        this.LabCoat.setScale(1/3);
        this.LabCoat.setDepth(1);

        this.pants = this.scene.add.sprite(940,760+37, "wolfProps");
        this.pants.anims.create({ key: 'idle', frames: this.anims.generateFrameNames('wolfProps', { start: 2, end: 2 }), frameRate: 7, repeat: -1 });
        this.pants.anims.play("idle", true);
        this.pants.setScale(1/3);
        this.pants.setDepth(1);

        this.scene.lunalyst.lockoutNPC = true;



      }

       if(this.scene.player1.x < this.x){
        
        this.scene.player1.flipXcontainer(false);

        }
    }
  }

  MoveWolfxLuna(){
    if(this.moveWolfToPosition === false){

      if(this.x < 784){

        this.ignoreTriggerRange = true;
        this.setVelocityX(80);
        this.anims.play('nudeSideWalk',true);
        this.flipX = false;
        this.x = Math.round(this.x);

        this.setDepth(10);
      }else{

        this.setVelocityX(0);
        this.moveFunctionActive = false;
        this.inDialogue = false;
        this.scene.sceneTextBox.textInterupt = false;
        this.progressNode("node3");
        this.scene.CutscenePhysics = false;
        this.scene.cutSceneActive = false;
        this.moveWolfToPosition = true;
        this.anims.play('nudeSideIdle',true);

        console.log("this.currentDictNode",this.currentDictNode);

      }
    }else if(this.moveLunaToWolf === false){

      console.log("this.scene.lunalyst.x: ",this.scene.lunalyst.x)
      if(this.scene.lunalyst.x > 790){
        this.scene.lunalyst.setVelocityX(-120);
        this.scene.lunalyst.anims.play('lunalystSkimpySideWalk',true);
        this.scene.lunalyst.setDepth(11);
        this.scene.lunalyst.flipX = true;
      }else{
        this.scene.lunalyst.setVelocityX(0);
        this.scene.lunalyst.visible = false;

        if(this.choke === false){
          this.choke = true;
          this.scene.lunalyst.anims.play('lunalystSkimpySideIdle',true);
          this.anims.play('lunaSitOnLap', true).once('animationcomplete', () => {
            this.anims.play('lunaSitOnLapIdle', true);
            this.choke = false;
            this.inDialogue = false;
            this.scene.sceneTextBox.textInterupt = false;
             

          this.moveFunctionActive = false;
          this.inDialogue = false;

          this.moveLunaToWolf = true;

          this.progressNode("node21");
          this.scene.CutscenePhysics = false;
          this.scene.cutSceneActive = false;
          });
        }        

       

      }
    }
  }

  miloSavedThePlayer(){

    //if(this.isPlayerControlled === false){
    this.nodeHandler("wolf","Behavior1","nectarFinish");
      //this.scene.player1.mainHitbox.x = this.x;
    //}

    

    if(this.currentDictNode !== null){

      //hault on first node
      if(this.currentDictNode.nodeName === "node1" && this.inDialogue === false){

        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        //now that player is safely in npc dialogue set grabbed variable to false.
        this.scene.grabbed = false;

        let temp = this;
        setTimeout(function () {
          temp.anims.play('finishHeal', true).once('animationcomplete', () => {
            temp.anims.play('sideIdle', true);
          });

          temp.playerOnStrecher.anims.play('healFade').once('animationcomplete', () => {

            temp.playerOnStrecher.anims.play('idle', true);
            temp.scene.sceneTextBox.textInterupt = false;
      
            if(temp.scene.playerSex === 0){
              temp.progressNode("nodeEatenByNectar1Male");
            }else{
              temp.progressNode("nodeEatenByNectar1Female");
            }
            temp.scene.sceneTextBox.textInterupt = true;

            setTimeout(function () {
              temp.playerOnStrecher.anims.play('eyeOpen').once('animationcomplete', () => {
                temp.playerOnStrecher.anims.play('idleEyeOpen', true);
                temp.scene.sceneTextBox.textInterupt = false;
                temp.progressNode("nodeEatenByNectar2");
                temp.inDialogue = false;

              });
            }, 2000);


          }, 2000);

          

        });

      }else if(this.currentDictNode.nodeName === "nodeEatenByNectar3" && this.inDialogue === false){

        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;
        this.playerOnStrecher.anims.play('gettingUp').once('animationcomplete', () => {
          this.playerOnStrecher.anims.play('upIdleForward', true);
          this.inDialogue = false;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = false;
        });

      }else if(this.currentDictNode.nodeName === "nodeEatenByNectar6"){

        this.playerOnStrecher.anims.play('upIdleBackward', true);
       
      }else if(this.currentDictNode.nodeName === "nodeConverge" && this.inDialogue === false){

        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        this.playerOnStrecher.anims.play('upIdleForward', true);
        
        //create dialogue buttons for player choice
        this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300,'charBubble',"why do you all look like animals?",true);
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

          this.progressNode("nodeAnimals1",true);
          
          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          this.inDialogue = false;

              

        },this);

        //create dialogue buttons for player choice
        this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300+35,'charBubble',"What with the storm surrounding the island? ",true);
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

          this.progressNode("nodeStorm1",true);
          
          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          this.inDialogue = false;

              

        },this);

        //create dialogue buttons for player choice
        this.scene.npcChoice3 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300+70,'charBubble',"What is this place? ",true);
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

          this.progressNode("nodeLockwood1",true);
          
          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          this.inDialogue = false;

              

        },this);

        this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300+105,'charBubble',"I don\'t really have any questions. ",true);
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
            
          this.scene.initSoundEffect('buttonSFX','2',0.05);

          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = false;

          this.progressNode("nodeSkip1",true);
          
          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          this.inDialogue = false;

        },this);
      }else if(this.currentDictNode.nodeName === "nodefinish1" && this.inDialogue === false){

        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        this.moveFunctionActive = true;

        this.scene.physics.resume();
        this.scene.CutscenePhysics = true;
        this.scene.cutSceneActive = true;

      }else if(this.currentDictNode.nodeName === "nodefinish6" && this.inDialogue === false){

        //use emitter to check nectar ambush skip flag
        let nectarFlag = {
          flagToFind: "nectarAmbushComplete",
          foundFlag: false,
        };

        inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, nectarFlag);

        //if the encounter has not happened, then set variables. 
        if(nectarFlag.foundFlag === false){
          //now to add the flag to the player data so the health upgrade doesn't spawn multiple times.
          inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,nectarFlag.flagToFind);
        }
        
        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        this.moveFunctionActive = true;

        this.scene.physics.resume();
        this.scene.CutscenePhysics = true;
        this.scene.cutSceneActive = true;

        this.moveMilo = false;

        let temp = this;
            setTimeout(function () {
              //creates a object to hold data for scene transition
              let playerDataObject = temp.scene.makePlayerDataObject();
              
              temp.scene.cutSceneActive = false;
              //console.log(playerDataObject)

              //after flag has been removed, if in dream add the dreamflag.
              let nectarMiloDream = {
                flagToFind: "nectarMiloDream",
                foundFlag: false,
              };

              inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, nectarMiloDream);


              if(nectarMiloDream.foundFlag === true){
                // remove flag, and
                inventoryKeyEmitter.emit(inventoryKey.removeContainerFlag, nectarMiloDream);

                playerDataObject.saveX = 2254;
                playerDataObject.saveY = 728;
                playerDataObject.playerSex = temp.scene.playerSex;
                playerDataObject.playerLocation = "dreamLockwoodBridges";

              }else{
                //then we set the correct location values to the scene transition data.
                playerDataObject.saveX = 752+30;
                playerDataObject.saveY = 760;
                playerDataObject.playerSex = temp.scene.playerSex;
                playerDataObject.playerLocation = "ClinicRoom";
              } 

              //grabs the latests data values from the gamehud. also sets hp back to max hp.
              inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
              

              // then we save the scene transition data.
              temp.scene.saveGame(playerDataObject);

              //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                let playerHealthObject = {
                    playerHealth: null
                };

              //kills gameplay emitters so they dont pile up between scenes
              temp.scene.clearGameplayEmmitters();

              //stops player momentum in update loop.
              temp.scene.playerWarping = true;

              //for loop looks through all the looping music playing within a given scene and stops the music.
              for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
              }

              temp.scene.player1.visible = false;
              //warps player to the next scene
              if(nectarMiloDream.foundFlag === true){
                temp.scene.destination = "dreamLockwoodBridges";
              }else{
                temp.scene.destination = "ClinicRoom";
              }
              temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                  //time out function which leads to deaugh cutscene here.
          },4000);
      }
      
      
    }
  }

  riddleAnswered(){

    //if(this.isPlayerControlled === false){
    this.nodeHandler("wolf","Behavior1","nectarFinish");
      //this.scene.player1.mainHitbox.x = this.x;
    //}

    

    if(this.currentDictNode !== null){

      //hault on first node
      if(this.currentDictNode.nodeName === "node1" && this.inDialogue === false){

        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        //now that player is safely in npc dialogue set grabbed variable to false.
        this.scene.grabbed = false;

        console.log("starting dialogue?")

        //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
        let playerHealthObject = {
          playerHealth: null
        };

        //gets the hp value using a emitter
        healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

        console.log("playerHealthObject: ",playerHealthObject);

         let temp = this;

         //heres the problem. if player is at a high enough hp to be full almost imediately. , then we need to account for that so this animation goes through. 
        if(this.playerHpWasNotFull === true){

          console.log("player hp not at max.")

          setTimeout(function () {
          temp.anims.play('finishHeal', true).once('animationcomplete', () => {
            temp.anims.play('sideIdle', true);
          });

          temp.playerOnStrecher.anims.play('healFade').once('animationcomplete', () => {

            temp.playerOnStrecher.anims.play('idle', true);
            temp.scene.sceneTextBox.textInterupt = false;
      
            temp.progressNode("nodeRiddleAnsweredHurt1");
            
            temp.scene.sceneTextBox.textInterupt = true;

            setTimeout(function () {
              temp.playerOnStrecher.anims.play('eyeOpen').once('animationcomplete', () => {
                 temp.playerOnStrecher.anims.play('gettingUp').once('animationcomplete', () => {
                  temp.playerOnStrecher.anims.play('upIdleForward', true);
                  });
                temp.scene.sceneTextBox.textInterupt = false;
                temp.progressNode("nodeRiddleAnsweredHurt2");
                temp.inDialogue = false;

              });
            }, 2000);


          }, 2000);

          

        });
       

        }else{

            console.log("player is max.")
            setTimeout(function () {
         
            temp.scene.sceneTextBox.textInterupt = false;

            temp.progressNode("nodeRiddleAnsweredFullHp");

            temp.inDialogue = false;

        },1000);
            }


       
       

      }else if(this.currentDictNode.nodeName === "nodeEatenByNectar6"){

        this.playerOnStrecher.anims.play('upIdleBackward', true);
       
      }else if(this.currentDictNode.nodeName === "nodeConverge" && this.inDialogue === false){

        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        this.playerOnStrecher.anims.play('upIdleForward', true);
        
        //create dialogue buttons for player choice
        this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300,'charBubble',"why do you all look like animals?",true);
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

          this.progressNode("nodeAnimals1",true);
          
          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          this.inDialogue = false;

              

        },this);

        //create dialogue buttons for player choice
        this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300+35,'charBubble',"What with the storm surrounding the island? ",true);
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

          this.progressNode("nodeStorm1",true);
          
          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          this.inDialogue = false;

              

        },this);

        //create dialogue buttons for player choice
        this.scene.npcChoice3 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300+70,'charBubble',"What is this place? ",true);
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

          this.progressNode("nodeLockwood1",true);
          
          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          this.inDialogue = false;

              

        },this);

        this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300+105,'charBubble',"I don\'t really have any questions. ",true);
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
            
          this.scene.initSoundEffect('buttonSFX','2',0.05);

          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = false;

          this.progressNode("nodeSkip1",true);
          
          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          this.inDialogue = false;

        },this);
      }else if(this.currentDictNode.nodeName === "nodefinish1" && this.inDialogue === false){

        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        this.moveFunctionActive = true;

        this.scene.physics.resume();
        this.scene.CutscenePhysics = true;
        this.scene.cutSceneActive = true;

        this.moveWolf = false;

      }else if(this.currentDictNode.nodeName === "nodefinish6" && this.inDialogue === false){

        //use emitter to check nectar ambush skip flag
        let nectarFlag = {
          flagToFind: "nectarAmbushComplete",
          foundFlag: false,
        };

        inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, nectarFlag);

        //if the encounter has not happened, then set variables. 
        if(nectarFlag.foundFlag === false){
          //now to add the flag to the player data so the health upgrade doesn't spawn multiple times.
          inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,nectarFlag.flagToFind);
        }
        
        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        this.moveFunctionActive = true;

        this.scene.physics.resume();
        this.scene.CutscenePhysics = true;
        this.scene.cutSceneActive = true;

        this.moveMilo = false;

        let temp = this;
            setTimeout(function () {
              //creates a object to hold data for scene transition
              let playerDataObject = temp.scene.makePlayerDataObject();
              
              temp.scene.cutSceneActive = false;
              //console.log(playerDataObject)

              //right here do a check for deam viewer flag!

              //after flag has been removed, if in dream add the dreamflag.
              let nectarMiloDream = {
                flagToFind: "nectarMiloDream",
                foundFlag: false,
              };

              inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, nectarMiloDream);


              if(nectarMiloDream.foundFlag === true){
                // remove flag, and
                inventoryKeyEmitter.emit(inventoryKey.removeContainerFlag, nectarMiloDream);

                playerDataObject.saveX = 2254;
                playerDataObject.saveY = 728;
                playerDataObject.playerSex = temp.scene.playerSex;
                playerDataObject.playerLocation = "dreamLockwoodBridges";

                setTimeout(function(){
                  controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true)
                },500);

              }else{
                //then we set the correct location values to the scene transition data.
                playerDataObject.saveX = 752+30;
                playerDataObject.saveY = 760;
                playerDataObject.playerSex = temp.scene.playerSex;
                playerDataObject.playerLocation = "ClinicRoom";

                setTimeout(function(){
                  controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true)
                },500);
                
              } 

              //grabs the latests data values from the gamehud. also sets hp back to max hp.
              inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
              
              // then we save the scene transition data.
              temp.scene.saveGame(playerDataObject);

              //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                let playerHealthObject = {
                    playerHealth: null
                };

              //kills gameplay emitters so they dont pile up between scenes
              temp.scene.clearGameplayEmmitters();

              //stops player momentum in update loop.
              temp.scene.playerWarping = true;

              //for loop looks through all the looping music playing within a given scene and stops the music.
              for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
              }

              temp.scene.player1.visible = false;
              //warps player to the next scene

              if(nectarMiloDream.foundFlag === true){
                temp.scene.destination = "dreamLockwoodBridges";
              }else{
                temp.scene.destination = "ClinicRoom";
              }

              temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                  //time out function which leads to deaugh cutscene here.
          },4000);
      }
      
      
    }
  }

  labEncounter1(){
    this.nodeHandler("wolf","Behavior1","labEncounter1");

    if(this.currentDictNode !== null){

      //orient the player so it looks like they are facing vivian.
        this.advancedIdleAnimation = false;

        if(this.scene.player1.x < this.x){

          this.playerIsOnLeft = true;
          this.scene.player1.flipXcontainer(false);
          this.anims.play('sideIdle',true);
          this.flipX = true;
        }else{
          this.playerIsOnRight = true;
          this.scene.player1.flipXcontainer(true);
          this.anims.play('sideIdle',true);
          this.flipX = false;
        }

      if(this.scene.player1.x < 461){
          this.scene.player1.x = 461-40;
          this.scene.player1.mainHitbox.x = 461-40;
        }else{
          this.scene.player1.x = 461+40;
          this.scene.player1.mainHitbox.x = 461+40;
        }
        
        
      if(this.currentDictNode.nodeName === "node2" && this.inDialogue === false){
            this.inDialogue = true;
            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = true;

            //create dialogue buttons for player choice
            this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300,'charBubble',"who are you?",true);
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

              this.progressNode("nodeAsk1",true);
          
              //destroy itself and other deciosions
              this.scene.npcChoice1.destroy();
              this.scene.npcChoice2.destroy();
              this.scene.npcChoice3.destroy();

              this.inDialogue = false;

              

            },this);

            //dialogue option for no.
            this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-260,'charBubble',"do you have an supplies?",true);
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
              this.progressNode("nodeSupplies1");

              //destroy itself and other deciosions
              this.scene.npcChoice1.destroy();
              this.scene.npcChoice2.destroy();
              this.scene.npcChoice3.destroy();

              this.inDialogue = false;

            },this);

            this.scene.npcChoice3 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-220,'charBubble',"just stopping by.",true);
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
              this.progressNode("nodeStoppingBy1");

              //destroy itself and other deciosions
              this.scene.npcChoice1.destroy();
              this.scene.npcChoice2.destroy();
              this.scene.npcChoice3.destroy();

              this.inDialogue = false;

            },this);
            
            //call scene variable to create interupt.
            this.scene.sceneTextBox.textInterupt = true;

            //let the npc know they are in dialogue
            this.inDialogue = true;
            
      }else if(this.currentDictNode.nodeName === "nodeconverge1" && this.inDialogue === false){
        this.inDialogue = true;
        this.moveFunctionActive = true;
        this.moveLunaToPosition1 = false;
        this.scene.sceneTextBox.textInterupt = true;

        this.scene.physics.resume();
        this.scene.CutscenePhysics = true;
        this.scene.cutSceneActive = true;
      }else if(this.currentDictNode.nodeName === "node5"|| this.currentDictNode.nodeName === "node11"){
        
        if(this.scene.player1.x > this.x){
          this.scene.player1.flipXcontainer(true);
        }else{
          this.flipX = false;
        }
      }else if(this.currentDictNode.nodeName === "node9"){
        
        if(this.scene.player1.x > this.x){
          this.scene.player1.flipXcontainer(false);
        }
      }else if(this.currentDictNode.nodeName === "node13" && this.inDialogue === false){

        if(this.scene.player1.x > this.x){
          this.scene.player1.flipXcontainer(false);
        }

        this.inDialogue = true;
        this.moveFunctionActive = true;
        this.moveLunaToPosition2 = false;
        this.scene.sceneTextBox.textInterupt = true;

        this.scene.physics.resume();
        this.scene.CutscenePhysics = true;
        this.scene.cutSceneActive = true;
      }else if(this.currentDictNode.nodeName === "node16" && this.inDialogue === false){

        this.inDialogue = true;
        this.moveFunctionActive = true;
        this.moveWolfOut = false;
        this.scene.sceneTextBox.textInterupt = true;

        this.scene.physics.resume();
        this.scene.CutscenePhysics = true;
        this.scene.cutSceneActive = true;

        //set flag for first part of the quest being finished
        inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"labEncounter1Flag1");

        //init npc for the next part of the quest.
        //remove interactable door, place false one, and spawn wolf npc for door.
        console.log("this.scene.storageRoomDoor: ",this.scene.storageRoomDoor);
        this.scene.fakeWarp1 = new fakeWarp(this.scene,this.scene.storageRoomDoor.x,this.scene.storageRoomDoor.y+7,'door2');
        this.scene.initWolf(this.scene.storageRoomDoor.x, this.scene.storageRoomDoor.y, "storageRoomDoor");
        this.scene.storageRoomDoor.destroy();
        this.lockoutNPC = true;
        this.npcKeyPrompts.visible = false;
        this.safeToSpeak = false;

        //need to lock out this npc here!
      }
    }
  }

  storageRoomDoor(){

    this.nodeHandler("wolf","Behavior1","storageRoomDoor");

    //if in dream level then set dream flag os player is correctly returned into the dream viewer.
        if(this.scene.playerLocation === "deaughsDreamRoom" && this.wolfLunaDreamFlaggAdded === undefined){

          //object to hold flag
          let wolfLunaDream = {
            flagToFind: "wolfLunaDream",
            foundFlag: false,
          };
          //check to make sure we dont already have flag
          inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, wolfLunaDream);

          if(wolfLunaDream.foundFlag !== true){
            inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"wolfLunaDream");
          }
          

          this.wolfLunaDreamFlaggAdded = true;
        
        }

    if(this.currentDictNode !== null){

      if(this.currentDictNode.nodeName === "node3" && this.inDialogue === false){


            this.inDialogue = true;
            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = true;

            //create dialogue buttons for player choice
            this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300,'charBubble',"yes",true);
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

              this.progressNode("node6",true);
          
              //destroy itself and other deciosions
              this.scene.npcChoice1.destroy();
              this.scene.npcChoice2.destroy();
             

              this.inDialogue = false;

              

            },this);

            //dialogue option for no.
            this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-260,'charBubble',"no",true);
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
              this.progressNode("node4");

              //destroy itself and other deciosions
              this.scene.npcChoice1.destroy();
              this.scene.npcChoice2.destroy();
              
              //set flag for first part of the quest being finished
              //set flag for first part of the quest being finished

              let lab3 = {
                  flagToFind: "labEncounter1Flag3",
                  foundFlag: false,
              };

              let lab4 = {
                  flagToFind: "labEncounter1Flag4",
                  foundFlag: false,
              };

              inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, lab3);

              inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, lab4);

              if(lab3.foundFlag === false && !this.scene.playerLocation === "deaughsDreamRoom"){
                inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"labEncounter1Flag3");
              }

              if(lab4.foundFlag === false){
                inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"labEncounter1Flag4");
              }
              

              this.inDialogue = false;

            },this);
            
            //call scene variable to create interupt.
            this.scene.sceneTextBox.textInterupt = true;

            //let the npc know they are in dialogue
            this.inDialogue = true;
            
      }if(this.currentDictNode.nodeName === "node7" && this.inDialogue === false){
        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        let lab2 = {
          flagToFind: "labEncounter1Flag2",
          foundFlag: false,
        };

        inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, lab2);
  
        if(lab2.foundFlag === false){
          
          inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"labEncounter1Flag2");

        }

        let temp = this;
            setTimeout(function () {
                //creates a object to hold data for scene transition
                let playerDataObject = temp.scene.makePlayerDataObject();
                
                temp.scene.cutSceneActive = false;
                //console.log(playerDataObject)

                //grabs the latests data values from the gamehud. also sets hp back to max hp.
                inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
            
                //then we set the correct location values to the scene transition data.
                playerDataObject.saveX = 640;
                playerDataObject.saveY = 760;
                playerDataObject.playerSex = temp.scene.playerSex;
                playerDataObject.playerLocation = "StorageRoom";
                //this.scene.destination = "ClinicRoom";

                // then we save the scene transition data.
                temp.scene.saveGame(playerDataObject);

                //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                  let playerHealthObject = {
                      playerHealth: null
                  };

                //gets the hp value using a emitter
                healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

                //kills gameplay emitters so they dont pile up between scenes
                temp.scene.clearGameplayEmmitters();

                //stops player momentum in update loop.
                temp.scene.playerWarping = true;

                //for loop looks through all the looping music playing within a given scene and stops the music.
                for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                  temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
                }

                //temp.scene.player1.visible = false;
                //warps player to the next scene
                temp.scene.destination = "StorageRoom";
                temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                    //time out function which leads to deaugh cutscene here.
            },2000);
      }
    }
  }

  halloween(){

    //make a temp object
    let object = {
      flagToFind: "wolfHalloween1",
      foundFlag: false,
    };

    //call the emitter to check if the value already was picked up.
    inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, object);

    if(object.foundFlag === false){
      this.nodeHandler("wolf","Behavior1","wolfHalloween1");
    }else{
      this.nodeHandler("wolf","Behavior1","wolfHalloween2");
    }
    

    if(this.currentDictNode !== null){

      //orient the player so it looks like they are facing wolf.
      if(this.scene.player1.x < this.x){
        this.scene.player1.x = this.x-30;
        this.scene.player1.mainHitbox.x = this.x-30;
      }else{
        this.scene.player1.x = this.x+30;
        this.scene.player1.mainHitbox.x = this.x+30;
      }

      if(this.scene.player1.x < this.x){

        this.playerIsOnLeft = true;
        this.scene.player1.flipXcontainer(false);
        
      }else{
        this.playerIsOnRight = true;
        this.scene.player1.flipXcontainer(true);
       
      }


      if(this.currentDictNode.nodeName === "node1" && object.foundFlag === false){
          //check to see if flag already exists
          let wolfDialogue1 = {
            flagToFind: "wolfHalloween1",
            foundFlag: false,
          };

          // set the trigger flag to be added at the end of the dialogue.
          this.scene.sceneTextBox.storeFlag(wolfDialogue1);
          
      }else if(this.currentDictNode.nodeName === "node5" && this.inDialogue === false && object.foundFlag === false){
       
        this.advancedIdleAnimation = false;
        if(this.doOnce === false){

            this.doOnce = true;

            if(!this.animationPlayed){

              this.animationPlayed = true;

                //used to tell if the item was added
                let addedToInventory = {
                    added: false
                };

                let item = {
                  itemID: 34,
                  itemName: 'RED CANDY',
                  itemDescription: 'A SPOOKY TREAT WHICH RESTORES A GREAT AMOUNT OF HP.',
                  itemStackable: 1,
                  itemAmount: 3,
                  itemType: "consumable",
                  sellValue: 20
                };

                let item1 = {
                  itemID: 35,
                  itemName: 'PURPLE CANDY',
                  itemDescription: 'A LUSTFUL TREAT WHICH FILLS THE CURSE BAR GREATLY.',
                  itemStackable: 1,
                  itemAmount: 3,
                  itemType: "consumable",
                  sellValue: 20
                };

                inventoryKeyEmitter.emit(inventoryKey.addItem,item, addedToInventory);

                inventoryKeyEmitter.emit(inventoryKey.addItem,item1, addedToInventory);
              
              //play animation of giving lantern // have the animation player after a period of time
              //or if dialogue is skipped through, then make sure to destroy fake drop on next node.
              this.anims.play('halloweenGiveItem1').once('animationcomplete', () => {

                    //spawn fake item that disapears.
                  if(this.flipX === false){
                    this.scene.initFakeItemDropWithSpeed(this.x+14 , this.y-13 ,34,1000);
                  }else{
                    this.scene.initFakeItemDropWithSpeed(this.x-14 , this.y-13 ,34,1000);
                  }

                    this.anims.play('halloweenGiveItem2').once('animationcomplete', () => {
                    this.advancedIdleAnimation = true;
                    //this.anims.play('halloweenSideIdle',true);
                    this.animationPlayed = false;

                });
              });

            }

          }
      
      }
    }
  }

  wolfxLuna(){
    
    this.nodeHandler("wolf","Behavior1","wolfXLunalyst");

    if(this.currentDictNode !== null){

      if(this.currentDictNode.nodeName === "node1"){

        //calls emitter to show the tabtoskip graphic
        this.canSkipScene = true;
        skipIndicatorEmitter.emit(skipIndicator.activateSkipIndicator,true);

        //use emitter to check nectar ambush skip flag
        let labEncounter1Flag3 = {
          flagToFind: "labEncounter1Flag3",
          foundFlag: false,
        };

        inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, labEncounter1Flag3);

        if(labEncounter1Flag3.foundFlag !== true){
          //set flag for first part of the quest being finished
          inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"labEncounter1Flag3");
        }
        

        this.scene.lunalyst.anims.play("lunalystSkimpySideIdle",true);
      }else if(this.currentDictNode.nodeName === "node2" && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.physics.resume();
        this.scene.CutscenePhysics = true;
        this.scene.cutSceneActive = true;  
        this.moveFunctionActive = true;
        this.scene.sceneTextBox.textInterupt = true;
        this.moveWolfToPosition = false;
        
      }else if(this.currentDictNode.nodeName === "node16" && this.choke === false && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
        if(this.choke === false){

          this.choke = true;
           this.anims.play('sitDown', true).once('animationcomplete', () => {
             console.log("starting wolf sit down Finished")
            this.inDialogue = false;
            this.scene.sceneTextBox.textInterupt = false;
            this.anims.play('sittingDown', true);
          });
        }        
      }else if(this.currentDictNode.nodeName === "node20" && this.inDialogue === false){
        //console.log("activating move function for luna?")

        this.choke = false;
        
        this.inDialogue = true;
        this.scene.physics.resume();
        this.scene.CutscenePhysics = true;
        this.scene.cutSceneActive = true;  
        this.moveFunctionActive = true;
        this.scene.sceneTextBox.textInterupt = true;
        this.moveLunaToWolf = false;
        
      }else if(this.currentDictNode.nodeName === "node22" ){
      
        this.anims.play('lunaSitOnLapIdleHoldingBack', true);

      }else if(this.currentDictNode.nodeName === "node23" && this.choke === false && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
        if(this.choke === false){

          this.choke = true;
           this.anims.play('lunaSitOnLapPoppinIt', true).once('animationcomplete', () => {
            this.inDialogue = false;
            this.scene.sceneTextBox.textInterupt = false;
            this.progressNode("node24");

            this.anims.play('lunaSitOnLapIdleErrect', true);
          });
        }        
      }else if(this.currentDictNode.nodeName === "node25" ){
      
        this.choke = false;

      }else if(this.currentDictNode.nodeName === "node26" ){
      
        this.anims.play('lunaSitOnLapIdleErrectExcited', true);

      }else if(this.currentDictNode.nodeName === "node30" && this.choke === false && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
        if(this.choke === false){

          this.choke = true;
           this.anims.play('lunaSitOnLapGrabPenor', true).once('animationcomplete', () => {

            let temp = this;
            setTimeout(function () {
              temp.inDialogue = false;
              temp.scene.sceneTextBox.textInterupt = false;
              temp.progressNode("node31");
              temp.choke = false;
            }, 3000);

            this.anims.play('lunaSitOnLapJorkinIt1', true);

            //temp.setLoopingSound('stomachSFX','3',0.1,800);
            temp.setLoopingSound('plapSFX','plap1',.3,800);

          });
        }        
      }else if(this.currentDictNode.nodeName === "node32" && this.choke === false && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
        if(this.choke === false){

          this.choke = true;
           this.anims.play('lunaSitOnLapJorkinItTrans', true).once('animationcomplete', () => {

            let temp = this;
            setTimeout(function () {
              temp.inDialogue = false;
              temp.scene.sceneTextBox.textInterupt = false;
              temp.progressNode("node33");
              temp.choke = false;
            }, 2000);

            temp.interuptSoundLoop('plapSFX','plap9',.3,1000);
            this.anims.play('lunaSitOnLapJorkinIt2', true);
          });
        }        
      }else if(this.currentDictNode.nodeName === "node34" && this.choke === false && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;

        if(this.choke === false){

          this.choke = true;
           
          let temp = this;
          setTimeout(function () {

          temp.inDialogue = false;
          temp.scene.sceneTextBox.textInterupt = false;
          temp.choke = false;
          temp.progressNode("node35");

          }, 3000);

          this.anims.play('lunaSitOnLapJorkinIt3', true);
        }        
      }else if(this.currentDictNode.nodeName === "nodeA" && this.choke === false && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;

        if(this.choke === false){

          this.choke = true;
           
          let temp = this;
          setTimeout(function () {

          temp.inDialogue = false;
          temp.scene.sceneTextBox.textInterupt = false;
          temp.choke = false;
          temp.progressNode("nodeB");

          }, 3000);

        
          this.anims.play('lunaSitOnLapJorkinIt4', true);

          temp.interuptSoundLoop('plapSFX','plap9',.3,500);
        }        
      }else if(this.currentDictNode.nodeName === "node36" && this.choke === false && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
        if(this.choke === false){

          this.choke = true;

          this.killSoundLoop();
          this.scene.initSoundEffect('plapSFX','plap9',0.5);
                
           this.anims.play('lunaSitOnLapJorkinItFinished1', true).once('animationcomplete', () => {

            this.anims.play('lunaSitOnLapJorkinItFinished2', true).once('animationcomplete', () => {

              let temp = this;
              setTimeout(function () {
                temp.inDialogue = false;
                temp.scene.sceneTextBox.textInterupt = false;
                temp.progressNode("node37");
                temp.choke = false;
              }, 3000);

              this.anims.play('lunaSitOnLapFinishedIdle', true);
            });
          
          });
          
        }       
      }else if(this.currentDictNode.nodeName === "node38" && this.choke === false && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;

        console.log("starting wolf sit down")
        if(this.choke === false){

          this.choke = true;
           this.anims.play('lunaSitOnLapFinishedHugStart', true).once('animationcomplete', () => {

            let temp = this;
              setTimeout(function () {
                //creates a object to hold data for scene transition
                let playerDataObject = temp.scene.makePlayerDataObject();
                
                temp.scene.cutSceneActive = false;
                //console.log(playerDataObject)

                //grabs the latests data values from the gamehud. also sets hp back to max hp.
                inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
                

              //after flag has been removed, if in dream add the dreamflag.
                let wolfLunaDream = {
                  flagToFind: "wolfLunaDream",
                  foundFlag: false,
                };

                inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, wolfLunaDream);

                if(this.wolfLunaDreamFlagChecked === undefined ){

                  this.wolfLunaDreamFlagChecked = true;

                  if(wolfLunaDream.foundFlag === true){
                    // remove flag, and
                    console.log(" wolfLunaDream FLAG FOUND!")
                    inventoryKeyEmitter.emit(inventoryKey.removeContainerFlag, wolfLunaDream);

                    playerDataObject.saveX = 1027;
                    playerDataObject.saveY = 760;
                    playerDataObject.playerSex = temp.scene.playerSex;
                    playerDataObject.playerLocation = "deaughsDreamRoom";
                    temp.scene.destination = "deaughsDreamRoom";

                    //makes sure that m,obile controls dont get left behind.
                    setTimeout(function(){
                      controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true)
                    },500);

                  }else{
                    console.log(" wolfLunaDream NOT FOUND!")
                    //then we set the correct location values to the scene transition data.
                    playerDataObject.saveX = 1027;
                    playerDataObject.saveY = 760;
                    playerDataObject.playerSex = temp.scene.playerSex;
                    playerDataObject.playerLocation = "DeaughsRoom";
                    temp.scene.destination = "DeaughsRoom";

                    //makes sure that m,obile controls dont get left behind.
                    setTimeout(function(){
                      controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true)
                    },500);

                    //this.scene.destination = "ClinicRoom";
                  }
                }
                // then we save the scene transition data.
                temp.scene.saveGame(playerDataObject);

                //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                  let playerHealthObject = {
                      playerHealth: null
                  };

                //gets the hp value using a emitter
                healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

                //kills gameplay emitters so they dont pile up between scenes
                temp.scene.clearGameplayEmmitters();

                //stops player momentum in update loop.
                temp.scene.playerWarping = true;

                //for loop looks through all the looping music playing within a given scene and stops the music.
                for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                  temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
                }

                //temp.scene.player1.visible = false;
                //warps player to the next scene
                temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                    //time out function which leads to deaugh cutscene here.
            },2000);

            this.anims.play('lunaSitOnLapFinishedHug', true);
            
          });
          
        }       
      }
    }
  }

  wolfShop1(){

    this.nodeHandler("wolf","Behavior1","wolfShop1");

      if(this.currentDictNode !== null){
        //state machine for dialogue 

        //orient the player so it looks like they are facing wolf.
    
      if(this.scene.player1.x < 461){
          this.scene.player1.x = 461-30;
          this.scene.player1.mainHitbox.x = 461-30;
        }else{
          this.scene.player1.x = 461+30;
          this.scene.player1.mainHitbox.x = 461+30;
        }      

        console.log("this.currentDictNode:", this.currentDictNode);
        console.log("this.inDialogue", this.inDialogue);
        console.log(" this.activatedTradeUI: ", this.activatedTradeUI);
        if(this.currentDictNode.nodeName === "node1"){
          if(this.scene.player1.x < this.x){

          this.playerIsOnLeft = true;
          this.scene.player1.flipXcontainer(false);
          this.anims.play('sideIdle',true);
          this.flipX = true;
        }else{
          this.playerIsOnRight = true;
          this.scene.player1.flipXcontainer(true);
          this.anims.play('sideIdle',true);
          this.flipX = false;
        }
        }if(this.currentDictNode.nodeName === "node4" && this.inDialogue ===false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"who are you?",true);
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
            this.progressNode("nodeAsk1");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"Got any supplies?",true);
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
            this.progressNode("node10",true);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice3 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-200,'charBubble',"could you heal me?",true);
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

          //check flag for lantern
          //make a temp object
            let object = {
              flagToFind: "kissedByWolf",
              foundFlag: false,
            };

            //call the emitter to check if the value already was picked up.
            inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, object);

          //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
            let playerHealthObject = {
                playerHealth: null
            };

            //gets the hp value using a emitter
            healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

          if(object.foundFlag === false){
            this.progressNode("nodeFirstHeal1");
            inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,object.flagToFind);

          }else if(playerHealthObject.playerHealth === playerHealthObject.playerMaxHealth){
            this.progressNode("nodeHealFull1");
          }else{
            this.progressNode("nodeHeal1");
          }
          //progress to node branch with state name node5
         

          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          },this);

          this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-160,'charBubble',"See you later.",true);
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
          this.progressNode("node12");

          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();

          },this);

          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

      }else if(this.currentDictNode.nodeName === "node11"&& this.activatedTradeUI === false){

            this.activatedTradeUI = true;
            
            this.setUpBuyInventory();

            this.scene.sceneTextBox.textInterupt = true;
      }else if(this.currentDictNode.nodeName === "nodeHealFull3" || this.currentDictNode.nodeName === "nodeHeal3" || this.currentDictNode.nodeName === "nodeFirstHeal3" && this.animationPlayed === false){

        this.scene.player1.visible = false;

          console.log("activating kiss?", " this.animationPlayed: ",this.animationPlayed);
          
          
        if(this.animationPlayed  === false){
          this.animationPlayed = true;

          this.advancedIdleAnimation = false;

          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

          this.anims.play('healingKiss1').once('animationcomplete', () => {

            this.restoreHp();

            this.scene.initSoundEffect('healSFX','kiss',0.1);

            this.anims.play('healingKiss2').once('animationcomplete', () => {

              ///this.anims.play('lunalystMaleHug',true);
              this.animationPlayed = false;
              this.advancedIdleAnimation  = true;
              //this.scene.player1.visible = false;

              //call scene variable to create interupt.
              this.scene.sceneTextBox.textInterupt = false;

              //let the npc know they are in dialogue
              this.inDialogue = false;
              if(this.currentDictNode.nodeName === "nodeFirstHeal3"){
                this.progressNode("nodeFirstHeal4");
              }else if(this.currentDictNode.nodeName === "nodeHealFull3"){
                this.progressNode("nodeHealFull4");
              }else{
                this.progressNode("nodeHeal4");
              }

              this.scene.player1.visible = true;

            });
          });
        }
         
      }
  
    }
       
    
  }

  wolfShop2(){

    let wolfDialogue1 = {
      flagToFind: "labEncounter1Flag5",
      foundFlag: false,
    };
            
    inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, wolfDialogue1);
    
    if(wolfDialogue1.foundFlag === false){
      this.nodeHandler("wolf","Behavior1","wolfShop2");
      if(this.currentDictNode !== null){
        //state machine for dialogue 

        //orient the player so it looks like they are facing wolf.
    
      if(this.scene.player1.x < this.x){
        this.scene.player1.x = this.x-35;
        this.scene.player1.mainHitbox.x = this.x-35;
      }else{
        this.scene.player1.x = this.x+35;
        this.scene.player1.mainHitbox.x = this.x+35;
      }

      

        if(this.scene.player1.x < this.x){

          this.playerIsOnLeft = true;
          this.scene.player1.flipXcontainer(false);
          //this.anims.play('sideIdle',true);
          //this.flipX = true;
        }else{
          this.playerIsOnRight = true;
          this.scene.player1.flipXcontainer(true);
          //this.anims.play('sideIdle',true);
          //this.flipX = false;
        }


      

        console.log("this.currentDictNode:", this.currentDictNode);
        console.log("this.inDialogue", this.inDialogue);
        console.log(" this.activatedTradeUI: ", this.activatedTradeUI);

         

      if(this.currentDictNode.nodeName === "node3" && this.inDialogue ===false){
          if(this.scene.player1.x < this.x){

            this.anims.play('sideIdle',true);
            this.flipX = true;
          }else{

            this.anims.play('sideIdle',true);
            this.flipX = false;
          }
      }else if(this.currentDictNode.nodeName === "node4" && this.inDialogue ===false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"who are you?",true);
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
            this.progressNode("nodeAsk1");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();
            this.scene.npcChoice5.destroy();

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"Got any supplies?",true);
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
            this.progressNode("node10",true);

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
          this.scene.npcChoice3 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-200,'charBubble',"could you heal me?",true);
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

          //check flag for lantern
          //make a temp object
            let object = {
              flagToFind: "kissedByWolf",
              foundFlag: false,
            };

            //call the emitter to check if the value already was picked up.
            inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, object);

          //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
            let playerHealthObject = {
                playerHealth: null
            };

            //gets the hp value using a emitter
            healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

          if(object.foundFlag === false){
            this.progressNode("nodeFirstHeal1");
            inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,object.flagToFind);

          }else if(playerHealthObject.playerHealth === playerHealthObject.playerMaxHealth){
            this.progressNode("nodeHealFull1");
          }else{
            this.progressNode("nodeHeal1");
          }
          //progress to node branch with state name node5
         

          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();
          this.scene.npcChoice5.destroy();

          },this);

          let findObject = {
            findId: 31,
            wasFound: false,
            foundInventoryLoc: null
          };

          inventoryKeyEmitter.emit(inventoryKey.isSingleItemInInventory, findObject);

          //check to see if player has quest flag.
          let object = {
            flagToFind: "WolfMatangoQuest1",
            foundFlag: false,
          };

          //call the emitter to check if the value already was picked up.
          inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, object);


          //if item and quest variable
          if(findObject.wasFound === true && object.foundFlag === true){

            //create dialogue buttons for player choice
            this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-160,'charBubble',"is this the sample you need?",true);
            this.scene.npcChoice4.textWob();
            this.scene.npcChoice4.setScrollFactor(0);
            this.scene.npcChoice4.addHitbox();
            this.scene.npcChoice4.setScale(.8);

          //if item, and  no quest variable
          }else if(findObject.wasFound === true && object.foundFlag === false){

            //create dialogue buttons for player choice
            this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-160,'charBubble',"do you know what this is?",true);
            this.scene.npcChoice4.textWob();
            this.scene.npcChoice4.setScrollFactor(0);
            this.scene.npcChoice4.addHitbox();
            this.scene.npcChoice4.setScale(.8);

          //if no item and quest variable
          }else if(findObject.wasFound === false && object.foundFlag === true){

            //create dialogue buttons for player choice
            this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-160,'charBubble',"what do I do again?",true);
            this.scene.npcChoice4.textWob();
            this.scene.npcChoice4.setScrollFactor(0);
            this.scene.npcChoice4.addHitbox();
            this.scene.npcChoice4.setScale(.8);

          //if no item and no quest variable
          }else{

            //create dialogue buttons for player choice
            this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-160,'charBubble',"Can I help you with your research?",true);
            this.scene.npcChoice4.textWob();
            this.scene.npcChoice4.setScrollFactor(0);
            this.scene.npcChoice4.addHitbox();
            this.scene.npcChoice4.setScale(.8);
          }

         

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

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;
            
            let findObject = {
              findId: 31,
              wasFound: false,
              foundInventoryLoc: null
            };

            inventoryKeyEmitter.emit(inventoryKey.isSingleItemInInventory, findObject);

            //check to see if player has quest flag.
            let object = {
              flagToFind: "WolfMatangoQuest1",
              foundFlag: false,
            };

            //call the emitter to check if the value already was picked up.
            inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, object);


            //if item and quest variable
            if(findObject.wasFound === true && object.foundFlag === true){
              this.progressNode("nodeComplete1",true);

            //if item, and  no quest variable
            }else if(findObject.wasFound === true && object.foundFlag === false){
               this.progressNode("nodeEarly1",true);

            //if no item and quest variable
            }else if(findObject.wasFound === false && object.foundFlag === true){

              this.progressNode("nodeHelp1",true);

            //if no item and no quest variable
            }else{

              //progress to node branch with state name node10 special function which ignores lock out of text
              this.progressNode("nodequest1",true);
            }

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();
            this.scene.npcChoice5.destroy();

          },this);

          this.scene.npcChoice5 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-120,'charBubble',"See you later.",true);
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

          this.scene.sceneTextBox.textInterupt = false;
          
          //progress to node branch with state name node5
          this.progressNode("node12");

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

      }else if(this.currentDictNode.nodeName === "node11"&& this.activatedTradeUI === false){

            this.activatedTradeUI = true;
            
            this.setUpBuyInventory();
    
            this.scene.sceneTextBox.textInterupt = true;
      }else if(this.currentDictNode.nodeName === "nodeHealFull3" || this.currentDictNode.nodeName === "nodeHeal3" || this.currentDictNode.nodeName === "nodeFirstHeal3" && this.animationPlayed === false){

        this.scene.player1.visible = false;
         if(this.animationPlayed === false){

          this.animationPlayed = true;

          this.advancedIdleAnimation = false;

          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

          this.anims.play('healingKiss1').once('animationcomplete', () => {

            this.restoreHp();

            this.scene.initSoundEffect('healSFX','kiss',0.1);

            this.anims.play('healingKiss2').once('animationcomplete', () => {

              ///this.anims.play('lunalystMaleHug',true);
              this.animationPlayed = false;
              this.advancedIdleAnimation  = true;
              //this.scene.player1.visible = false;

              //call scene variable to create interupt.
              this.scene.sceneTextBox.textInterupt = false;

              //let the npc know they are in dialogue
              this.inDialogue = false;
              if(this.currentDictNode.nodeName === "nodeFirstHeal3"){
                this.progressNode("nodeFirstHeal4");
              }else if(this.currentDictNode.nodeName === "nodeHealFull3"){
                this.progressNode("nodeHealFull4");
              }else{
                this.progressNode("nodeHeal4");
              }

              if(this.scene.player1.x < this.x){

                this.anims.play('sideIdle',true);
                this.flipX = true;
              }else{

                this.anims.play('sideIdle',true);
                this.flipX = false;
              }

              this.scene.player1.visible = true;

            });
          });
         }
      }else if(this.currentDictNode.nodeName === "nodequest10"){

         this.scene.sceneTextBox.textInterupt = true;

        if(this.doOnce === false){

            this.doOnce = true;

            if(!this.animationPlayed){

              this.animationPlayed = true;

                //used to tell if the item was added
                let addedToInventory = {
                    added: false
                };

                let item = {
                  itemID: 29,
                  itemName: 'FRUIT JUICE',
                  itemDescription: 'FRUITY DRINK THAT RESTORES MODERATE AMOUNT OF HP.',
                  itemStackable: 1,
                  itemAmount: 5,
                  itemType: "consumable",
                  sellValue: 20
                };

                inventoryKeyEmitter.emit(inventoryKey.addItem,item, addedToInventory);
              
              
              //play animation of giving lantern // have the animation player after a period of time
              //or if dialogue is skipped through, then make sure to destroy fake drop on next node.
              this.anims.play('wolfGiveItem1').once('animationcomplete', () => {

                    //spawn fake item that disapears.
                  if(this.flipX === false){
                    this.scene.initFakeItemDropWithSpeed(this.x+14 , this.y-13 ,29,1000);
                  }else{
                    this.scene.initFakeItemDropWithSpeed(this.x-14 , this.y-13 ,29,1000);
                  }
                  console.log("finishing first animation!")

                    this.anims.play('wolfGiveItem2').once('animationcomplete', () => {

                      console.log("hand is now lowered!")
                    this.anims.play('sideIdle',true);
                    this.animationPlayed = false;
                    this.scene.sceneTextBox.textInterupt = false;

                    //set flag for first part of the quest being finished
                inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"WolfMatangoQuest1");
                });
              });

            }

          }
      }else if(this.currentDictNode.nodeName === "nodeConverge1" && this.inDialogue ===false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"Sure.",true);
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
            this.progressNode("nodeSure1");

            //display currency
            inventoryKeyEmitter.emit(inventoryKey.displayCurrency);

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
          
          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"I want a reward for it.",true);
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
            this.progressNode("nodeReward1",true);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
      
          },this);

      }else if(this.currentDictNode.nodeName === "nodeReward2" && this.inDialogue ===false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"Some shell would be nice.",true);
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
            this.progressNode("nodeReward3");

            //display currency
            inventoryKeyEmitter.emit(inventoryKey.displayCurrency);

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
          
          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"How about I get a feel?",true);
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
            this.progressNode("vore1",true);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
      
          },this);

      }else if(this.currentDictNode.nodeName === "nodeReward4" || this.currentDictNode.nodeName === "nodeSure2"){
        //subtract amount from players currency
        if(this.showShellOnce1 !== true){
          this.showShellOnce1 = true;
          let currencyObject = {
            changeType:'+',
            changeAmount:300,
          };

          inventoryKeyEmitter.emit(inventoryKey.changeCurrency,currencyObject);
        }

      }else if(this.currentDictNode.nodeName === "wolfHasSample1" && this.choke === false && this.inDialogue === false){

        console.log("starting look at item")
        if(this.choke === false){
          this.choke = true;

          if(this.spawnMatangoStarOnce !== true){
            
            this.spawnMatangoStarOnce = true;

            this.inDialogue = true;
            this.scene.sceneTextBox.textInterupt = true;

           this.anims.play('wolfGiveItem1', true).once('animationcomplete', () => {

              this.inDialogue = false;
              this.scene.sceneTextBox.textInterupt = false;
              this.choke = false;

              this.anims.play('wolfGiveItemIdle', true);

              if(this.scene.player1.x < this.x){
                this.matangoStar = this.scene.initFakeItem(this.x - 20, this.y-20,31);
              }else{
                this.matangoStar = this.scene.initFakeItem(this.x + 20, this.y-20,31);
              }
          
          });
        }  
      }  

      }else if(this.currentDictNode.nodeName === "wolfHasSample3"){
       
        this.anims.play('shookItemHold', true);
        
      }else if(this.currentDictNode.nodeName === "wolfHasSample6"){

       if(this.spawnMatangoStarOnce === true){
          this.spawnMatangoStarOnce = false;
           this.matangoStar.activateFakeDropWithSpeed(10);
       }

        this.anims.play('sideIdle', true);

        //set the trigger flag to be added at the end of the dialogue.
        this.scene.sceneTextBox.storeFlag(wolfDialogue1);
        
      }else{
        this.wolfBreastVoreLogic();
      }
      }
      
    }else{

      this.nodeHandler("wolf","Behavior1","wolfComeBackLater");
    }

       
    
  }

  wolfBreastVoreDream(){

    this.nodeHandler("wolf","Behavior1","wolfBreastVoreDream");

      if(this.currentDictNode !== null){
        //state machine for dialogue 

        //orient the player so it looks like they are facing wolf.
    
      if(this.scene.player1.x < this.x){
        this.scene.player1.x = this.x-35;
        this.scene.player1.mainHitbox.x = this.x-35;
      }else{
        this.scene.player1.x = this.x+35;
        this.scene.player1.mainHitbox.x = this.x+35;
      }

      
      if(this.currentDictNode.nodeName === "node1" && this.inDialogue === false){

        if(this.scene.player1.x < this.x){

          this.playerIsOnLeft = true;
          this.scene.player1.flipXcontainer(false);
          this.anims.play('sideIdle');
          this.flipX = true;
        }else{
          this.playerIsOnRight = true;
          this.scene.player1.flipXcontainer(true);
          this.anims.play('sideIdle');
          this.flipX = false;
        }

      }else if(this.currentDictNode.nodeName === "node2" && this.inDialogue === false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"you already paid me.",true);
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
            this.progressNode("node3");

            //display currency
            //inventoryKeyEmitter.emit(inventoryKey.displayCurrency);

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
          
          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"How about I get a feel?",true);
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
            this.progressNode("vore1",true);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
      
          },this);

      }else{

        this.wolfBreastVoreLogic();

      }
      }
  }

  wolfBreastVoreLogic(){

    if(this.currentDictNode.nodeName === "vore4" && this.choke === false && this.inDialogue === false){
        
        //for gameover testing purposes
        /*this.startGameoverActivated  = true;
        this.dialogueCatch = true;

        this.scene.gameoverLocation = "wolfGameover";
        this.scene.enemyThatDefeatedPlayer = bestiaryKey.wolfVore1;
        this.scene.changeToGameover();*/

        //calls emitter to show the tabtoskip graphic
        this.canSkipScene = true;
        skipIndicatorEmitter.emit(skipIndicator.activateSkipIndicator,true);

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
        if(this.choke === false){
          this.choke = true;
           this.anims.play('takeOffCoat', true).once('animationcomplete', () => {
            this.inDialogue = false;
            this.scene.sceneTextBox.textInterupt = false;
            this.choke = false;

            this.anims.play('annoyedIdle', true);
          });
        }        
      }else if(this.currentDictNode.nodeName === "vore5" && this.choke === false && this.inDialogue === false){
        this.scene.player1.visible = false;
        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
        if(this.choke === false){
          this.choke = true;
           this.anims.play('grabBooba', true).once('animationcomplete', () => {

            let temp = this;
            setTimeout(function () {

              temp.inDialogue = false;
              temp.choke = false;
              temp.scene.sceneTextBox.textInterupt = false;
              temp.progressNode("vore6");

              temp.anims.play('grabBoobaIdleHorny', true);
            }, 1000);

            this.anims.play('grabBoobaIdle', true);

            this.setLoopingSoundChannel2('jumpySFX','4',0.1,800);
          });
        }        
      }else if(this.currentDictNode.nodeName === "voreA" && this.choke === false && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
        if(this.choke === false){
          this.choke = true;

          this.killSoundLoopChannel2();

          this.scene.initSoundEffect('swallowSFX','1',0.6);

           this.anims.play('suckedIntoBooba1', true).once('animationcomplete', () => {

            this.scene.initSoundEffect('swallowSFX','2',0.6);
            this.anims.play('suckedIntoBooba2', true).once('animationcomplete', () => {
             let temp = this;
              setTimeout(function () {

                temp.inDialogue = false;
                temp.choke = false;
                temp.scene.sceneTextBox.textInterupt = false;
                temp.progressNode("vore8");

                temp.anims.play('bigBoobaIdle', true);
                temp.setLoopingSound('stomachSFX','3',0.1,800);
                temp.setLoopingSoundChannel2('jumpySFX','4',0.1,800);
              }, 1000);

            this.anims.play('bigBoobaSideIdle', true);
          });
          });
        }        
      }else if(this.currentDictNode.nodeName === "vore9" && this.choke === false && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
        if(this.choke === false){
          this.choke = true;
           this.anims.play('bigBoobaSquish', true).once('animationcomplete', () => {

            let playerHealthObject = {
              playerHealth: null
            };

            //gets the hp value using a emitter
            healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

          console.log("playerHealthObject: ",playerHealthObject);

            if(playerHealthObject.playerHealth - 2 > 0 ){
              healthEmitter.emit(healthEvent.loseHealth,2);
              playerHealthObject.playerHealth = playerHealthObject.playerHealth - 2;
              //otherwise set there hp to 1
            }else if (playerHealthObject.playerHealth > 1){
              healthEmitter.emit(healthEvent.loseHealth,(playerHealthObject.playerHealth-1));
              playerHealthObject.playerHealth = playerHealthObject.playerHealth - playerHealthObject.playerHealth-1;
            }

            this.setLoopingSound('stomachSFX','10',0.1,800);
            this.setLoopingSoundChannel2('jumpySFX','4',0.1,800);

          
            this.anims.play('bigBoobaLift', true).once('animationcomplete', () => {

              if(playerHealthObject.playerHealth - 3 > 0 ){
              healthEmitter.emit(healthEvent.loseHealth,3);
              playerHealthObject.playerHealth = playerHealthObject.playerHealth - 3;
              //otherwise set there hp to 1
              }else if(playerHealthObject.playerHealth > 1){
                healthEmitter.emit(healthEvent.loseHealth,(playerHealthObject.playerHealth-1));
                playerHealthObject.playerHealth = playerHealthObject.playerHealth - playerHealthObject.playerHealth-1;
              }
              this.inDialogue = false;
              this.choke = false;
              this.scene.sceneTextBox.textInterupt = false;
              this.progressNode("vore10");

              this.anims.play('bigBoobaIdle', true);
          });
          });
        }        
      }else if(this.currentDictNode.nodeName === "vore11" && this.choke === false && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
        if(this.choke === false){
          this.choke = true;

          let playerHealthObject = {
            playerHealth: null
          };

          //gets the hp value using a emitter
          healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

          console.log("playerHealthObject: ",playerHealthObject);

          //deal damage to the player if they have the hp to burn
          if(playerHealthObject.playerHealth - 2 > 0 ){
            healthEmitter.emit(healthEvent.loseHealth,2);
            playerHealthObject.playerHealth = playerHealthObject.playerHealth - 2;
            //otherwise set there hp to 1
          }else if (playerHealthObject.playerHealth > 1){
            healthEmitter.emit(healthEvent.loseHealth,(playerHealthObject.playerHealth-1));
            playerHealthObject.playerHealth = playerHealthObject.playerHealth - playerHealthObject.playerHealth-1;
          }

            this.interuptSoundLoop('stomachSFX','10',0.1,800);
            this.interuptSoundLoopChannel2('jumpySFX','4',0.1,800);

            this.anims.play('bigBoobaLift', true).once('animationcomplete', () => {
  
              if(playerHealthObject.playerHealth - 3 > 0 ){
                healthEmitter.emit(healthEvent.loseHealth,3);
                playerHealthObject.playerHealth = playerHealthObject.playerHealth - 3;
                //otherwise set there hp to 1
              }else if (playerHealthObject.playerHealth > 1){
                healthEmitter.emit(healthEvent.loseHealth,(playerHealthObject.playerHealth-1));
                playerHealthObject.playerHealth = playerHealthObject.playerHealth - playerHealthObject.playerHealth-1;
              }

              this.interuptSoundLoop('stomachSFX','4',0.1,800);
              this.interuptSoundLoopChannel2('jumpySFX','4',0.1,800);

              this.anims.play('bigBoobaSquish', true).once('animationcomplete', () => {

                if(playerHealthObject.playerHealth - 4 > 4 ){
                  healthEmitter.emit(healthEvent.loseHealth,4);
                  playerHealthObject.playerHealth = playerHealthObject.playerHealth - 4;
                  //otherwise set there hp to 1
                }else if (playerHealthObject.playerHealth > 1){
                  healthEmitter.emit(healthEvent.loseHealth,(playerHealthObject.playerHealth-1));
                  playerHealthObject.playerHealth = playerHealthObject.playerHealth - playerHealthObject.playerHealth-1;
                }

                this.interuptSoundLoop('stomachSFX','10',0.1,800);
                this.interuptSoundLoopChannel2('jumpySFX','4',0.1,800);

                this.anims.play('bigBoobaLift', true).once('animationcomplete', () => {
                  if(playerHealthObject.playerHealth - 5 > 0 ){
                    healthEmitter.emit(healthEvent.loseHealth,5);
                    playerHealthObject.playerHealth = playerHealthObject.playerHealth - 5;
                    //otherwise set there hp to 1
                  }else if (playerHealthObject.playerHealth > 1){
                    healthEmitter.emit(healthEvent.loseHealth,(playerHealthObject.playerHealth-1));
                    playerHealthObject.playerHealth = playerHealthObject.playerHealth - playerHealthObject.playerHealth-1;
                  }

                  this.interuptSoundLoop('stomachSFX','4',0.1,800);
                  this.interuptSoundLoopChannel2('jumpySFX','4',0.1,800);

                  this.anims.play('bigBoobaSquish', true).once('animationcomplete', () => {
                    if(playerHealthObject.playerHealth - 6 > 0 ){
                      healthEmitter.emit(healthEvent.loseHealth,6);
                      playerHealthObject.playerHealth = playerHealthObject.playerHealth - 6;
                      //otherwise set there hp to 1
                    }else if(playerHealthObject.playerHealth > 1){
                      healthEmitter.emit(healthEvent.loseHealth,(playerHealthObject.playerHealth-1));
                      playerHealthObject.playerHealth = playerHealthObject.playerHealth - playerHealthObject.playerHealth-1;
                    }

                    this.interuptSoundLoop('stomachSFX','12',0.1,800);
                    this.interuptSoundLoopChannel2('jumpySFX','4',0.1,800);

                    this.anims.play('bigBoobaSquish', true).once('animationcomplete', () => {

                      healthEmitter.emit(healthEvent.loseHealth,(playerHealthObject.playerHealth-1));
                      playerHealthObject.playerHealth = playerHealthObject.playerHealth - playerHealthObject.playerHealth-1;
                      
                      this.killSoundLoop();
                      this.scene.initSoundEffect('stomachSFX','11',0.1,800);
                      this.killSoundLoopChannel2();

                      this.anims.play('bigBoobaDigest', true).once('animationcomplete', () => {


                        healthEmitter.emit(healthEvent.loseHealth,(1));

                        healthEmitter.emit(healthEvent.setSpecialBarFace,'genericTF',"wolfBazongas","Wolf's Big Bazongas");

                        this.inDialogue = false;
                        this.choke = false;
                        this.scene.sceneTextBox.textInterupt = false;

                        this.progressNode("vore8");

                        this.anims.play('bigBoobaFinish', true);

                        

                      });
                    });
                });
              });
            });
          });
        }        
      }else if(this.currentDictNode.nodeName === "vore16"){

        this.startGameoverActivated  = true;
        this.dialogueCatch = true;

        let temp = this;

        setTimeout(function () {
          temp.scene.gameoverLocation = "wolfGameover";
          temp.scene.enemyThatDefeatedPlayer = bestiaryKey.wolfVore1;
          temp.scene.changeToGameover();

        },3000);

       

        this.scene.sceneTextBox.textInterupt = true;
        this.scene.sceneTextBox.textCoolDown = true;

      }
  }

  wolfShop3(){

    let wolfDialogue1 = {
      flagToFind: "labEncounter1Flag5",
      foundFlag: false,
    };
            
    inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, wolfDialogue1);
    
      this.nodeHandler("wolf","Behavior1","wolfShop3");
      if(this.currentDictNode !== null){
        //state machine for dialogue 

        //orient the player so it looks like they are facing wolf.
    
      if(this.scene.player1.x < this.x){
        this.scene.player1.x = this.x-35;
        this.scene.player1.mainHitbox.x = this.x-35;
      }else{
        this.scene.player1.x = this.x+35;
        this.scene.player1.mainHitbox.x = this.x+35;
      }

      

        if(this.scene.player1.x < this.x){

          this.playerIsOnLeft = true;
          this.scene.player1.flipXcontainer(false);
          //this.anims.play('sideIdle',true);
          //this.flipX = true;
        }else{
          this.playerIsOnRight = true;
          this.scene.player1.flipXcontainer(true);
          //this.anims.play('sideIdle',true);
          //this.flipX = false;
        }


      

        console.log("this.currentDictNode:", this.currentDictNode);
        console.log("this.inDialogue", this.inDialogue);
        console.log(" this.activatedTradeUI: ", this.activatedTradeUI);

         

      if(this.currentDictNode.nodeName === "node1" && this.inDialogue ===false){
          if(this.scene.player1.x < this.x){

            this.anims.play('sideIdle',true);
            this.flipX = true;
          }else{

            this.anims.play('sideIdle',true);
            this.flipX = false;
          }
      }else if(this.currentDictNode.nodeName === "node2" && this.inDialogue ===false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"who are you?",true);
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
            this.progressNode("nodeAsk1");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();
            this.scene.npcChoice5.destroy();

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"Got any supplies?",true);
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
            this.progressNode("node10",true);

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
          this.scene.npcChoice3 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-200,'charBubble',"could you heal me?",true);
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

          //check flag for lantern
          //make a temp object
            let object = {
              flagToFind: "kissedByWolf",
              foundFlag: false,
            };

            //call the emitter to check if the value already was picked up.
            inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, object);

          //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
            let playerHealthObject = {
                playerHealth: null
            };

            //gets the hp value using a emitter
            healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

          if(object.foundFlag === false){
            this.progressNode("nodeFirstHeal1");
            inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,object.flagToFind);

          }else if(playerHealthObject.playerHealth === playerHealthObject.playerMaxHealth){
            this.progressNode("nodeHealFull1");
          }else{
            this.progressNode("nodeHeal1");
          }
          //progress to node branch with state name node5
         

          //destroy itself and other deciosions
          this.scene.npcChoice1.destroy();
          this.scene.npcChoice2.destroy();
          this.scene.npcChoice3.destroy();
          this.scene.npcChoice4.destroy();
          this.scene.npcChoice5.destroy();

          },this);

          
          //check to see if player has quest flag.
          let object = {
            flagToFind: "wolfAskedForSmexed",
            foundFlag: false,
          };

          //call the emitter to check if the value already was picked up.
          inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, object);

         


          //if the player is first asking about the sample.
          if(object.foundFlag === true){

            //create dialogue buttons for player choice
            this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-160,'charBubble',"I want to be close with you.",true);
            this.scene.npcChoice4.textWob();
            this.scene.npcChoice4.setScrollFactor(0);
            this.scene.npcChoice4.addHitbox();
            this.scene.npcChoice4.setScale(.8);

          //if first time asking
          }else if(object.foundFlag === false){

            //create dialogue buttons for player choice
            this.scene.npcChoice4 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-160,'charBubble',"Any luck with that sample?",true);
            this.scene.npcChoice4.textWob();
            this.scene.npcChoice4.setScrollFactor(0);
            this.scene.npcChoice4.addHitbox();
            this.scene.npcChoice4.setScale(.8);

          }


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

            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = false;

            //check to see if player has quest flag.
            let object = {
              flagToFind: "wolfAskedForSmexed",
              foundFlag: false,
            };

            //call the emitter to check if the value already was picked up.
            inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, object);


            //if item and quest variable
            if(object.foundFlag === true){
              this.progressNode("sampleRepeatYes1",true);

            //if item, and  no quest variable
            }else if(object.foundFlag === false){
               this.progressNode("sampleDialogue1",true);

               //after traversing this branch, add flag to lock it out. 
               inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"wolfAskedForSmexed");

            
            }

            
            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            this.scene.npcChoice3.destroy();
            this.scene.npcChoice4.destroy();
            this.scene.npcChoice5.destroy();

          },this);

          this.scene.npcChoice5 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-120,'charBubble',"See you later.",true);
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

          this.scene.sceneTextBox.textInterupt = false;
          
          //progress to node branch with state name node5
          this.progressNode("node12");

          //important, add extra flag so player so they have repeat dialogue option after this one. 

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

      }else if(this.currentDictNode.nodeName === "node11"&& this.activatedTradeUI === false){

            this.activatedTradeUI = true;
            
            this.setUpBuyInventory();
    
            this.scene.sceneTextBox.textInterupt = true;

      }else if(this.currentDictNode.nodeName === "nodeHealFull3" || this.currentDictNode.nodeName === "nodeHeal3" || this.currentDictNode.nodeName === "nodeFirstHeal3" && this.animationPlayed === false){

        this.scene.player1.visible = false;

         if(this.animationPlayed === false){

          this.animationPlayed = true;

          this.advancedIdleAnimation = false;

          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

          this.anims.play('healingKiss1').once('animationcomplete', () => {

            this.restoreHp();

            this.scene.initSoundEffect('healSFX','kiss',0.1);

            this.anims.play('healingKiss2').once('animationcomplete', () => {

              ///this.anims.play('lunalystMaleHug',true);
              this.animationPlayed = false;
              this.advancedIdleAnimation  = true;
              //this.scene.player1.visible = false;

              //call scene variable to create interupt.
              this.scene.sceneTextBox.textInterupt = false;

              //let the npc know they are in dialogue
              this.inDialogue = false;
              if(this.currentDictNode.nodeName === "nodeFirstHeal3"){
                this.progressNode("nodeFirstHeal4");
              }else if(this.currentDictNode.nodeName === "nodeHealFull3"){
                this.progressNode("nodeHealFull4");
              }else{
                this.progressNode("nodeHeal4");
              }

              if(this.scene.player1.x < this.x){

                this.anims.play('sideIdle',true);
                this.flipX = true;
              }else{

                this.anims.play('sideIdle',true);
                this.flipX = false;
              }

              this.scene.player1.visible = true;

            });
          });
         }
      }else if(this.currentDictNode.nodeName === "sampleDialogue12" && this.inDialogue === false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"Lets Have Some Fun",true);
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
            this.progressNode("sampleDialogueYes1");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"Maybe Later",true);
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
            this.progressNode("sampleDialogueNo1",true);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
          

          },this);

          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

      }else if(this.currentDictNode.nodeName === "sampleDialogueYes2" || this.currentDictNode.nodeName === "sampleRepeatYes2" && this.inDialogue === false){
        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        this.anims.play('hornyIdle', true);
      
          // here is where to check dream viewer flag. check this.scene.playerLocation ==="dreamviewer location, then add temp flag to be removed once scene is over."

        let temp = this;
            setTimeout(function () {
                //creates a object to hold data for scene transition
                let playerDataObject = temp.scene.makePlayerDataObject();
                
                temp.scene.cutSceneActive = false;
                //console.log(playerDataObject)

                //grabs the latests data values from the gamehud. also sets hp back to max hp.
                inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
            
                //then we set the correct location values to the scene transition data.
                //playerDataObject.saveX = 385;
                playerDataObject.saveX = 387;
                playerDataObject.saveY = 760;
                playerDataObject.playerSex = temp.scene.playerSex;
                playerDataObject.playerLocation = "DeaughsRoom";
                //this.scene.destination = "ClinicRoom";

                // then we save the scene transition data.
                temp.scene.saveGame(playerDataObject);

                //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                  let playerHealthObject = {
                      playerHealth: null
                  };

                //gets the hp value using a emitter
                healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

                //kills gameplay emitters so they dont pile up between scenes
                temp.scene.clearGameplayEmmitters();

                //stops player momentum in update loop.
                temp.scene.playerWarping = true;

                //for loop looks through all the looping music playing within a given scene and stops the music.
                for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                  temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
                }

                //temp.scene.player1.visible = false;
                //warps player to the next scene
                temp.scene.destination = "DeaughsRoom";
                temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                    //time out function which leads to deaugh cutscene here.
            },2000);
      }
      }
      
    

       
    
  }

  deaughsRoomDoor(){

    this.nodeHandler("wolf","Behavior1","deaughsRoomDoor");

    if(this.currentDictNode !== null){

      if(this.currentDictNode.nodeName === "node3" && this.inDialogue === false){
            this.inDialogue = true;
            //set variable approperiately
            this.scene.sceneTextBox.textInterupt = true;

            //create dialogue buttons for player choice
            this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-300,'charBubble',"yes",true);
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

              this.progressNode("node6",true);
          
              //destroy itself and other deciosions
              this.scene.npcChoice1.destroy();
              this.scene.npcChoice2.destroy();
             

              this.inDialogue = false;

            
            },this);

            //dialogue option for no.
            this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-260,'charBubble',"no",true);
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
              this.progressNode("node4");

              //destroy itself and other deciosions
              this.scene.npcChoice1.destroy();
              this.scene.npcChoice2.destroy();
              
              //set flag for first part of the quest being finished
              //set flag for first part of the quest being finished

              let lab5 = {
                  flagToFind: "labEncounter1Flag5",
                  foundFlag: false,
              };

              let lab6 = {
                  flagToFind: "labEncounter1Flag6",
                  foundFlag: false,
              };

              inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, lab5);

              inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, lab6);

              if(lab5.foundFlag === false){
                inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"labEncounter1Flag5");
              }

              if(lab6.foundFlag === false){
                inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"labEncounter1Flag6");
              }
              

              this.inDialogue = false;

            },this);
            
            //call scene variable to create interupt.
            this.scene.sceneTextBox.textInterupt = true;

            //let the npc know they are in dialogue
            this.inDialogue = true;
            
      }else if(this.currentDictNode.nodeName === "node7" && this.inDialogue === false){
        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        let temp = this;
            setTimeout(function () {
                //creates a object to hold data for scene transition
                let playerDataObject = temp.scene.makePlayerDataObject();
                
                temp.scene.cutSceneActive = false;
                //console.log(playerDataObject)

                //grabs the latests data values from the gamehud. also sets hp back to max hp.
                inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
            
                //then we set the correct location values to the scene transition data.
                playerDataObject.saveX = 494;
                playerDataObject.saveY = 760;
                playerDataObject.playerSex = temp.scene.playerSex;
                playerDataObject.playerLocation = "DeaughsRoom";
                //this.scene.destination = "ClinicRoom";

                // then we save the scene transition data.
                temp.scene.saveGame(playerDataObject);

                //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                  let playerHealthObject = {
                      playerHealth: null
                  };

                //gets the hp value using a emitter
                healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

                //kills gameplay emitters so they dont pile up between scenes
                temp.scene.clearGameplayEmmitters();

                //stops player momentum in update loop.
                temp.scene.playerWarping = true;

                //for loop looks through all the looping music playing within a given scene and stops the music.
                for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                  temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
                }

                //temp.scene.player1.visible = false;
                //warps player to the next scene
                temp.scene.destination = "DeaughsRoom";
                temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                    //time out function which leads to deaugh cutscene here.
            },2000);
      }
    }
  }

  WolfdreamSmexAndTF(){

    this.nodeHandler("wolf","Behavior1","WolfdreamSmexAndTF");

    if(this.currentDictNode !== null){

       //state machine for dialogue 

        //orient the player so it looks like they are facing wolf.
    
      if(this.scene.player1.x < this.x){
        this.scene.player1.x = this.x-35;
        this.scene.player1.mainHitbox.x = this.x-35;
      }else{
        this.scene.player1.x = this.x+35;
        this.scene.player1.mainHitbox.x = this.x+35;
      }

      
      if(this.currentDictNode.nodeName === "node1" && this.inDialogue === false){

        if(this.scene.player1.x < this.x){

          this.playerIsOnLeft = true;
          this.scene.player1.flipXcontainer(false);
          this.anims.play('sideIdle');
          this.flipX = true;
        }else{
          this.playerIsOnRight = true;
          this.scene.player1.flipXcontainer(true);
          this.anims.play('sideIdle');
          this.flipX = false;
        }

      }else if(this.currentDictNode.nodeName === "node2" && this.inDialogue === false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"I want to be close with you. ",true);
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
            this.progressNode("sampleRepeatYes1");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"Maybe Later",true);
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
            this.progressNode("node3",true);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
          

          },this);

          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

      }else if(this.currentDictNode.nodeName === "sampleRepeatYes2" && this.inDialogue === false){
        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        this.anims.play('hornyIdle', true);
      
        //object to hold flag
          let wolfSexDream = {
            flagToFind: "wolfSexDream",
            foundFlag: false,
          };
          //check to make sure we dont already have flag
          inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, wolfSexDream);

          if(wolfSexDream.foundFlag !== true){
            inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"wolfSexDream");
          }
          

        let temp = this;

            setTimeout(function () {
                //creates a object to hold data for scene transition
                let playerDataObject = temp.scene.makePlayerDataObject();
                
                temp.scene.cutSceneActive = false;
                //console.log(playerDataObject)

                //grabs the latests data values from the gamehud. also sets hp back to max hp.
                inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
                
            
                //then we set the correct location values to the scene transition data.
                //debug for smex and tf scene
                //playerDataObject.saveX = 385;

                playerDataObject.saveX = 387;
                playerDataObject.saveY = 760;
                playerDataObject.playerSex = temp.scene.playerSex;
                playerDataObject.playerLocation = "DeaughsRoom";
                //this.scene.destination = "ClinicRoom";

                // then we save the scene transition data.
                temp.scene.saveGame(playerDataObject);

                //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                  let playerHealthObject = {
                      playerHealth: null
                  };

                //gets the hp value using a emitter
                healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

                //kills gameplay emitters so they dont pile up between scenes
                temp.scene.clearGameplayEmmitters();

                //stops player momentum in update loop.
                temp.scene.playerWarping = true;

                //for loop looks through all the looping music playing within a given scene and stops the music.
                for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                  temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
                }

                //temp.scene.player1.visible = false;
                //warps player to the next scene
                temp.scene.destination = "DeaughsRoom";
                temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                    //time out function which leads to deaugh cutscene here.
            },2000);
      }
    }
    
  }

  
  smexSceneMale(){

    this.nodeHandler("wolf","Behavior1","smexSceneMale");

    if(this.currentDictNode !== null){
      if(this.currentDictNode.nodeName === "node1"){
       
      }else if(this.currentDictNode.nodeName === "node2" && this.choke1 === undefined && this.inDialogue === false){

        this.anims.play('wolfRidingPlayer1Faster', true);

        

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        this.choke1 = true;
        let that = this;
        setTimeout(function(){
        
          that.inDialogue = false;
          that.scene.sceneTextBox.textInterupt = false;

          that.progressNode("nodeA");
        },5000);
   
      }else if(this.currentDictNode.nodeName === "nodeA"){
       
        this.anims.play('wolfRidingPlayer2', true);

        this.interuptSoundLoop('plapSFX','plap2',.6,800);
        
      }else if(this.currentDictNode.nodeName === "node4"  && this.choke2 === undefined && this.inDialogue === false){
       
        this.anims.play('wolfRidingPlayer3', true);

        this.interuptSoundLoop('plapSFX','plap3',.6,800);

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        this.choke2 = true;
        let that = this;
        setTimeout(function(){
        
          that.inDialogue = false;
          that.scene.sceneTextBox.textInterupt = false;
          that.progressNode("nodeB");
        },5000);
        
      }else if(this.currentDictNode.nodeName === "node5"){
       
        this.anims.play('wolfRidingPlayer4', true);
        this.interuptSoundLoop('plapSFX','plap3.5',.6,650);
        
      }else if(this.currentDictNode.nodeName === "node6" && this.choke3 === undefined && this.inDialogue === false){

        this.killSoundLoop();
        this.scene.initSoundEffect('plapSFX','plap9',0.5);

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
        
          this.choke3 = true;
          this.anims.play('wolfRidingPlayerFinish1', true).once('animationcomplete', () => {
              this.anims.play('wolfRidingPlayerFinish2', true).once('animationcomplete', () => {
                this.anims.play('wolfRidingPlayerFinish2Hold', true).once('animationcomplete', () => {
                  this.anims.play('wolfRidingPlayerFinish3', true).once('animationcomplete', () => {
                    this.inDialogue = false;
                    this.scene.sceneTextBox.textInterupt = false;

                    this.progressNode("nodefinish2");
                    this.anims.play('wolfRidingPlayerFinishedIdle', true);
                  });
              });
            });
          });
        
      }else if(this.currentDictNode.nodeName === "node7" && this.inDialogue === false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"Thank you this was great.",true);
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
            this.progressNode("node8");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"I want to test your theory.",true);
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
            this.progressNode("node10",true);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
          

          },this);

          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

      }else if(this.currentDictNode.nodeName === "node11" && this.inDialogue === false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"yes I\'m sure.",true);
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
            this.progressNode("node12");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"on second thought...",true);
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
            this.progressNode("node14",true);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
          

          },this);

          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

      }else if(this.currentDictNode.nodeName === "node9" || this.currentDictNode.nodeName === "node15" && this.inDialogue === false){
        
        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

       

        console.log("activating return male player after having sex to wolf")

        let temp = this;
            setTimeout(function () {
              console.log("temp.choke5: ", temp.choke5);

              if(temp.choke5 === undefined){
                temp.choke5 = true;
              
                //creates a object to hold data for scene transition
                let playerDataObject = temp.scene.makePlayerDataObject();
                
                temp.scene.cutSceneActive = false;
                //console.log(playerDataObject)

                //grabs the latests data values from the gamehud. also sets hp back to max hp.
                inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);

                let wolfSexDream = {
                  flagToFind: "wolfSexDream",
                  foundFlag: false,
                };

                inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, wolfSexDream);

                  if(wolfSexDream.foundFlag === true){
                    // remove flag, and
                    console.log(" wolfsexDream FLAG FOUND!")
                    inventoryKeyEmitter.emit(inventoryKey.removeContainerFlag, wolfSexDream);

                    playerDataObject.saveX = 440;
                    playerDataObject.saveY = 760;
                    playerDataObject.playerSex = temp.scene.playerSex;
                    playerDataObject.playerLocation = "deaughsDreamRoom";
                    temp.scene.destination = "deaughsDreamRoom";

                    //makes sure that m,obile controls dont get left behind.
                    setTimeout(function(){
                      controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true)
                    },500);

                  }else{
                    console.log(" wolfLunaDream NOT FOUND!")
                    //then we set the correct location values to the scene transition data.
                    playerDataObject.saveX = 440;
                    playerDataObject.saveY = 760;
                    playerDataObject.playerSex = temp.scene.playerSex;
                    playerDataObject.playerLocation = "DeaughsRoom";
                    temp.scene.destination = "DeaughsRoom";

                    //makes sure that m,obile controls dont get left behind.
                    setTimeout(function(){
                      controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true)
                    },500);

                    //this.scene.destination = "ClinicRoom";
                  }
               
          
                //this.scene.destination = "ClinicRoom";

                // then we save the scene transition data.
                temp.scene.saveGame(playerDataObject);

                //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                  let playerHealthObject = {
                      playerHealth: null
                  };

                //gets the hp value using a emitter
                healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

                //kills gameplay emitters so they dont pile up between scenes
                temp.scene.clearGameplayEmmitters();

                //stops player momentum in update loop.
                temp.scene.playerWarping = true;

                //for loop looks through all the looping music playing within a given scene and stops the music.
                for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                  temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
                }

                //temp.scene.player1.visible = false;
                //warps player to the next scene
                temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                    //time out function which leads to deaugh cutscene here.
              }
            },2000);
      }else if(this.currentDictNode.nodeName === "node13" && this.choke4 === undefined && this.inDialogue === false){
        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;
        console.log("activating return sequence for male player wolf sex.");
        this.choke4 = true;
        let temp = this;
            setTimeout(function () {
                //creates a object to hold data for scene transition
                let playerDataObject = temp.scene.makePlayerDataObject();
                
                temp.scene.cutSceneActive = false;
                //console.log(playerDataObject)

                //grabs the latests data values from the gamehud. also sets hp back to max hp.
                inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
            
                //then we set the correct location values to the scene transition data.
                playerDataObject.saveX = 385;
                playerDataObject.saveY = 760;
                playerDataObject.playerSex = temp.scene.playerSex;
                playerDataObject.playerLocation = "DeaughsRoom";
                //this.scene.destination = "ClinicRoom";

                // then we save the scene transition data.
                temp.scene.saveGame(playerDataObject);

                //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                  let playerHealthObject = {
                      playerHealth: null
                  };

                //gets the hp value using a emitter
                healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

                //kills gameplay emitters so they dont pile up between scenes
                temp.scene.clearGameplayEmmitters();

                //stops player momentum in update loop.
                temp.scene.playerWarping = true;

                //for loop looks through all the looping music playing within a given scene and stops the music.
                for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                  temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
                }

                //temp.scene.player1.visible = false;
                //warps player to the next scene
                temp.scene.destination = "DeaughsRoom";
                temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                    //time out function which leads to deaugh cutscene here.
            },4000);
      }
    }
  }

  smexSceneFemale(){
    this.nodeHandler("wolf","Behavior1","smexSceneFemale");

    if(this.currentDictNode !== null){

      if(this.currentDictNode.nodeName === "node2" && this.choke1 === undefined && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
      
          this.choke1 = true;
        
          this.anims.play('wolfLesbians1To2', true).once('animationcomplete', () => {
            this.inDialogue = false;
            this.scene.sceneTextBox.textInterupt = false;

            this.progressNode("node3");
            this.anims.play('wolfLesbians2', true);

            this.interuptSoundLoop('plapSFX','plap2',.6,900);
          });
   
      }else if(this.currentDictNode.nodeName === "node4" && this.choke2 === undefined && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
      
          this.choke2 = true;
        
          this.anims.play('wolfLesbians2To3', true).once('animationcomplete', () => {
            this.inDialogue = false;
            this.scene.sceneTextBox.textInterupt = false;

            this.progressNode("nodeB");
            this.anims.play('wolfLesbians3', true);

            
          });
   
      }else if(this.currentDictNode.nodeName === "node5"){
       
        this.anims.play('wolfRidingPlayer4', true);
        this.interuptSoundLoop('plapSFX','plap3.5',.6,650);
        
      }else if(this.currentDictNode.nodeName === "node6" && this.choke3 === undefined && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        console.log("starting wolf sit down")
        
        this.killSoundLoop();
        this.scene.initSoundEffect('plapSFX','plap9',0.5);

          this.choke3 = true;
          this.interuptSoundLoopChannel2('jumpySFX','4',0.1,900);
          this.anims.play('wolfLesbiansFinish1', true).once('animationcomplete', () => {

              this.interuptSoundLoopChannel2('jumpySFX','4',0.1,900);
              this.anims.play('wolfLesbiansFinish2', true).once('animationcomplete', () => {

                this.killSoundLoopChannel2();
               
                this.inDialogue = false;
                this.scene.sceneTextBox.textInterupt = false;

                this.progressNode("nodefinish2");
                this.anims.play('wolfLesbiansFinishIdle', true);
            });
          });
        
      }else if(this.currentDictNode.nodeName === "node7" && this.inDialogue === false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"Thank you this was great.",true);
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
            this.progressNode("node8");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"I want to test your theory.",true);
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
            this.progressNode("node10",true);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
          

          },this);

          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

      }else if(this.currentDictNode.nodeName === "node11" && this.inDialogue === false){

          this.inDialogue = true;
          //set variable approperiately
          this.scene.sceneTextBox.textInterupt = true;

          //create dialogue buttons for player choice
          this.scene.npcChoice1 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-280,'charBubble',"yes I\'m sure.",true);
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
            this.progressNode("node12");

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
            

          },this);

          //create dialogue buttons for player choice
          this.scene.npcChoice2 = new makeText(this.scene,this.scene.sceneTextBox.x-280,this.scene.sceneTextBox.y-240,'charBubble',"on second though...",true);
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
            this.progressNode("node14",true);

            //sets the dialogue catch so the textbox stays open during the shop ui interactions.
            this.dialogueCatch = true;

            //destroy itself and other deciosions
            this.scene.npcChoice1.destroy();
            this.scene.npcChoice2.destroy();
          

          },this);

          //call scene variable to create interupt.
          this.scene.sceneTextBox.textInterupt = true;

          //let the npc know they are in dialogue
          this.inDialogue = true;

      }else if(this.currentDictNode.nodeName === "node9" || this.currentDictNode.nodeName === "node15" && this.inDialogue === false){
        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        let temp = this;
            setTimeout(function () {
              console.log("temp.choke5: ", temp.choke5);

              if(temp.choke5 === undefined){
                temp.choke5 = true;
              
                //creates a object to hold data for scene transition
                let playerDataObject = temp.scene.makePlayerDataObject();
                
                temp.scene.cutSceneActive = false;
                //console.log(playerDataObject)

                //grabs the latests data values from the gamehud. also sets hp back to max hp.
                inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);

                let wolfSexDream = {
                  flagToFind: "wolfSexDream",
                  foundFlag: false,
                };

                inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, wolfSexDream);

                  if(wolfSexDream.foundFlag === true){
                    // remove flag, and
                    console.log(" wolfsexDream FLAG FOUND!")
                    inventoryKeyEmitter.emit(inventoryKey.removeContainerFlag, wolfSexDream);

                    playerDataObject.saveX = 440;
                    playerDataObject.saveY = 760;
                    playerDataObject.playerSex = temp.scene.playerSex;
                    playerDataObject.playerLocation = "deaughsDreamRoom";
                    temp.scene.destination = "deaughsDreamRoom";

                    //makes sure that m,obile controls dont get left behind.
                    setTimeout(function(){
                      controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true)
                    },500);

                  }else{
                    console.log(" wolfLunaDream NOT FOUND!")
                    //then we set the correct location values to the scene transition data.
                    playerDataObject.saveX = 440;
                    playerDataObject.saveY = 760;
                    playerDataObject.playerSex = temp.scene.playerSex;
                    playerDataObject.playerLocation = "DeaughsRoom";
                    temp.scene.destination = "DeaughsRoom";

                    //makes sure that m,obile controls dont get left behind.
                    setTimeout(function(){
                      controlKeyEmitter.emit(controlKeyEvent.toggleForTextBox,true)
                    },500);

                    //this.scene.destination = "ClinicRoom";
                  }
               
          
                //this.scene.destination = "ClinicRoom";

                // then we save the scene transition data.
                temp.scene.saveGame(playerDataObject);

                //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                  let playerHealthObject = {
                      playerHealth: null
                  };

                //gets the hp value using a emitter
                healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

                //kills gameplay emitters so they dont pile up between scenes
                temp.scene.clearGameplayEmmitters();

                //stops player momentum in update loop.
                temp.scene.playerWarping = true;

                //for loop looks through all the looping music playing within a given scene and stops the music.
                for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                  temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
                }

                //temp.scene.player1.visible = false;
                //warps player to the next scene
                temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                    //time out function which leads to deaugh cutscene here.
              }
            },2000);

      }else if(this.currentDictNode.nodeName === "node13"&& this.choke4 === undefined && this.inDialogue === false){
        this.inDialogue = true;
        //set variable approperiately
        this.scene.sceneTextBox.textInterupt = true;

        this.choke4 = true;

        let temp = this;
            setTimeout(function () {
                //creates a object to hold data for scene transition
                let playerDataObject = temp.scene.makePlayerDataObject();
                
                temp.scene.cutSceneActive = false;
                //console.log(playerDataObject)

                //grabs the latests data values from the gamehud. also sets hp back to max hp.
                inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
            
                //then we set the correct location values to the scene transition data.
                playerDataObject.saveX = 385;
                playerDataObject.saveY = 760;
                playerDataObject.playerSex = temp.scene.playerSex;
                playerDataObject.playerLocation = "DeaughsRoom";
                //this.scene.destination = "ClinicRoom";

                // then we save the scene transition data.
                temp.scene.saveGame(playerDataObject);

                //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                  let playerHealthObject = {
                      playerHealth: null
                  };

                //gets the hp value using a emitter
                healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

                //kills gameplay emitters so they dont pile up between scenes
                temp.scene.clearGameplayEmmitters();

                //stops player momentum in update loop.
                temp.scene.playerWarping = true;

                //for loop looks through all the looping music playing within a given scene and stops the music.
                for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                  temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
                }

                //temp.scene.player1.visible = false;
                //warps player to the next scene
                temp.scene.destination = "DeaughsRoom";
                temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                    //time out function which leads to deaugh cutscene here.
            },4000);
      }
    }
  }

  unbirthTFScene(){

    this.nodeHandler("wolf","Behavior1","unbirthTFScene");

    if(this.currentDictNode !== null){

      if(this.currentDictNode.nodeName === "node3" && this.choke1 === undefined && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true
      
        this.choke1 = true;
        this.killSoundLoop();
        this.scene.initSoundEffect('swallowSFX','1',0.6);
        this.scene.initSoundEffect('plapSFX','plap3',0.6);
        this.anims.play('wolfPullingPlayerIn1', true).once('animationcomplete', () => {
          this.scene.initSoundEffect('swallowSFX','2',0.6);
          this.scene.initSoundEffect('plapSFX','plap3',0.6);
          this.anims.play('wolfPullingPlayerIn2', true).once('animationcomplete', () => {
            this.scene.initSoundEffect('swallowSFX','2',0.6);
            //this.scene.initSoundEffect('plapSFX','plap3',0.6);
            this.anims.play('wolfPullingPlayerIn3', true).once('animationcomplete', () => {
              this.scene.initSoundEffect('jumpySFX','4',0.1,800);
              this.anims.play('wolfPullingPlayerIn4', true).once('animationcomplete', () => {
                this.inDialogue = false;
                this.scene.sceneTextBox.textInterupt = false;
                 this.setLoopingSound('stomachSFX','3',0.1,900);
                this.progressNode("node4");
                this.anims.play('wolfWithWombedPlayer1', true);
              });
            });
          });
        });
   
      }else if(this.currentDictNode.nodeName === "node8" && this.choke2 === undefined && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        this.choke2 = true;
        //this.setLoopingSound('stomachSFX','3',0.1,800);

          this.anims.play('wolfLiftHandToMeltPlayer', true).once('animationcomplete', () => {
            
            
            this.scene.initSoundEffect('healSFX','heal',0.1);

            this.scene.initSoundEffect('stomachSFX','5',0.1);

             this.killSoundLoop();

            let temp = this;
            setTimeout(function () {
              console.log(" progressing to node 9?")
              temp.inDialogue = false;
              temp.scene.sceneTextBox.textInterupt = false;

              temp.setLoopingSound('stomachSFX','3',0.1,900);

              temp.progressNode("node9");
            },1500);

            this.anims.play('wolfMeltPlayerIdle', true);
       
          });
   
      }else if(this.currentDictNode.nodeName === "node11" && this.choke3 === undefined && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        this.choke3 = true;
        
        this.scene.CutsceneFadeToBlackAndBack = true;

        let temp = this;
          setTimeout(function () {
            temp.scene.cameras.main.fadeOut(1000, 0, 0, 0);
            setTimeout(function () {

              //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
              let playerHealthObject = {
                playerHealth: null
              };

              //gets the hp value using a emitter
              healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

              //take the difference of the current max hp and the player current health, then subtract by one to get the damage that would drop the user hp to 1.
              let dropToOne = playerHealthObject.playerHealth - 1;
              console.log("dropToOne: ",dropToOne);
              healthEmitter.emit(healthEvent.loseHealth,dropToOne);

              //play player unbirth animation.
              healthEmitter.emit(healthEvent.setSpecialBarFace,'unbirth',"doesntmatter","Wolf Goo");
              temp.killSoundLoop();
              temp.scene.initSoundEffect('stomachSFX','11',0.1,800);

              temp.anims.play('wolfMeltingPlayer', true).once('animationcomplete', () => {
                temp.inDialogue = false;
                temp.scene.sceneTextBox.textInterupt = false;
                temp.anims.play('wolfMeltedPlayerIdle', true);
                temp.progressNode("node12");
                setTimeout(function () {
                  temp.setLoopingSound('stomachSFX','17',0.6,900);
                 },1000);
              });
            },2500);
          },1000);

      }else if(this.currentDictNode.nodeName === "node16" && this.choke4 === undefined && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true
      
        this.choke4 = true;
        
        this.anims.play('wolfMovingHandToJorkinIt', true).once('animationcomplete', () => {
          this.inDialogue = false;
          this.scene.sceneTextBox.textInterupt = false;

          this.progressNode("node17");
          this.interuptSoundLoop('stomachSFX','13',0.1,1000);
          this.setLoopingSoundChannel2('plapSFX','plap3',.6,800);
          this.anims.play('wolfJorkinIt', true);
   
        });
   
      }else if(this.currentDictNode.nodeName === "node18"){
       
        this.anims.play('wolfJorkinItHarder', true);
        this.interuptSoundLoopChannel2('plapSFX','plap3.5',.6,650);
      }else if(this.currentDictNode.nodeName === "node19" && this.choke5 === undefined && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true
        this.choke5 = true;
        
        this.killSoundLoopChannel2();
        this.scene.initSoundEffect('plapSFX','plap9',0.5);
        this.scene.initSoundEffect('curseSFX','curse',0.3);
        this.anims.play('wolfCursingPlayer', true).once('animationcomplete', () => {
          this.killSoundLoop();
          this.anims.play('wolfLiftHandToReform', true).once('animationcomplete', () => {
            this.inDialogue = false;
            this.scene.sceneTextBox.textInterupt = false;

            this.progressNode("node20");

            this.setLoopingSound('stomachSFX','17',0.6,900);

            this.scene.initSoundEffect('healSFX','heal',0.1);

            this.anims.play('wolfLiftHandToReformIdle', true);
    
          });
   
        });
   
      }else if(this.currentDictNode.nodeName === "node22" && this.choke6 === undefined && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;
        this.choke6 = true;
        
        this.scene.CutsceneFadeToBlackAndBack = true;

        this.anims.play('wolfMeltedPlayerIdle', true);

        let temp = this;
          setTimeout(function () {
            temp.scene.cameras.main.fadeOut(1000, 0, 0, 0);
            setTimeout(function () {
              //play player unbirth animation.
              healthEmitter.emit(healthEvent.setSpecialBarFace,'wolfRebirth');

              temp.restoreHp();
              temp.killSoundLoop();
              temp.scene.initSoundEffect('stomachSFX','8',0.1,800);

              temp.anims.play('wolfReformPlayer', true).once('animationcomplete', () => {
                temp.inDialogue = false;
                temp.scene.sceneTextBox.textInterupt = false;
                temp.anims.play('wolfReformedPlayerIdle', true);
                temp.setLoopingSound('stomachSFX','3',0.1,900);
                temp.progressNode("node23");
              });
            },2500);
          },1000);

      }else if(this.currentDictNode.nodeName === "node24" && this.choke7 === undefined && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true
      
        this.choke7 = true;
        this.killSoundLoop();
        this.scene.initSoundEffect('stomachSFX','8',0.1);
        this.anims.play('wolfReleasePlayer1', true).once('animationcomplete', () => {
           this.scene.initSoundEffect('stomachSFX','14',0.1);
          this.anims.play('wolfReleasePlayer2', true).once('animationcomplete', () => {
             this.scene.initSoundEffect('plapSFX','plap3',0.6);
            this.anims.play('wolfReleasePlayer3', true).once('animationcomplete', () => {
              this.inDialogue = false;
              this.scene.sceneTextBox.textInterupt = false;

              this.progressNode("node25");

              this.anims.play('wolfAndPlayerTFIdleClosed', true);
    
            });
   
          });
   
        });
   
      }else if(this.currentDictNode.nodeName === "node27" && this.choke8 === undefined){

        this.startGameoverActivated  = true;
        this.dialogueCatch = true;
        this.choke8 = true;

        this.anims.play('wolfAndPlayerEyesOpening', true).once('animationcomplete', () => {
              
          this.anims.play('wolfAndPlayerTFIdle', true);

          let temp = this;
          setTimeout(function () {
            temp.scene.gameoverLocation = "wolfGameover";
            temp.scene.enemyThatDefeatedPlayer = bestiaryKey.wolfUnbirthTF;
            temp.scene.changeToGameover();

          },3000);
    
        });

        this.scene.sceneTextBox.textInterupt = true;
        this.scene.sceneTextBox.textCoolDown = true;
      }

    }
  }

  wolfSecretCutscene(){

    this.nodeHandler("wolf","Behavior1","wolfSecretCutscene");

    if(this.currentDictNode !== null){

      if(this.currentDictNode.nodeName === "node2" && this.inDialogue === false){

  
        console.log("starting wolf stand up.");

        if(this.choke === false){
          
          this.inDialogue = true;
          this.scene.sceneTextBox.textInterupt = true;

          this.choke = true;
           this.anims.play('MicroscopeStandUp', true).once('animationcomplete', () => {
            this.inDialogue = false;
            this.scene.sceneTextBox.textInterupt = false;
            //this.progressNode("node24");

            this.anims.play('thinking', true);
          });
        }   

      }else if(this.currentDictNode.nodeName === "node3"){
        this.anims.play('thinkingHard', true);
      }else if(this.currentDictNode.nodeName === "node5"){
        this.anims.play('thinking', true);
      }else if(this.currentDictNode.nodeName === "node6"){
        this.choke = false;
      }else if(this.currentDictNode.nodeName === "node7" && this.inDialogue === false){

  
        console.log("wolf subsume");

        if(this.choke === false){
          
          this.inDialogue = true;
          this.scene.sceneTextBox.textInterupt = true;

          this.choke = true;
           this.anims.play('subsume1', true).once('animationcomplete', () => {
            this.scene.initSoundEffect('healSFX','heal',0.1);
              this.anims.play('subsume2', true).once('animationcomplete', () => {
                this.scene.initSoundEffect('curseSFX','curse',0.3);
                this.anims.play('subsume3', true).once('animationcomplete', () => {
                  
        
                this.inDialogue = false;
                this.scene.sceneTextBox.textInterupt = false;
                this.progressNode("node8");

                this.anims.play('sideIdle');
              });
            });
          });
        }   

      }else if(this.currentDictNode.nodeName === "node9"){
        this.anims.play('hornyIdle', true);
        this.choke = false;
      }else if(this.currentDictNode.nodeName === "node10" && this.inDialogue === false){

        this.inDialogue = true;
        this.scene.sceneTextBox.textInterupt = true;

        console.log("starting wolf sit down")
        if(this.choke === false){

          this.choke = true;

            //set flag for first part of the quest being finished
            inventoryKeyEmitter.emit(inventoryKey.addContainerFlag,"labEncounter1Flag3");

            let temp = this;
              setTimeout(function () {
                //creates a object to hold data for scene transition
                let playerDataObject = temp.scene.makePlayerDataObject();
                
                temp.scene.cutSceneActive = false;
                //console.log(playerDataObject)

                //grabs the latests data values from the gamehud. also sets hp back to max hp.
                inventoryKeyEmitter.emit(inventoryKey.getCurrentData,playerDataObject);
            
                //then we set the correct location values to the scene transition data.
                playerDataObject.saveX = 487;
                playerDataObject.saveY = 760;
                playerDataObject.playerSex = temp.scene.playerSex;
                playerDataObject.playerLocation = "WaitingRoom";
                //this.scene.destination = "ClinicRoom";

                // then we save the scene transition data.
                temp.scene.saveGame(playerDataObject);

                //make an object which is passed by refrence to the emitter to update the hp values so the enemy has a way of seeing what the current health value is.
                  let playerHealthObject = {
                      playerHealth: null
                  };

                //gets the hp value using a emitter
                healthEmitter.emit(healthEvent.returnHealth,playerHealthObject);

                //kills gameplay emitters so they dont pile up between scenes
                temp.scene.clearGameplayEmmitters();

                //stops player momentum in update loop.
                temp.scene.playerWarping = true;

                //for loop looks through all the looping music playing within a given scene and stops the music.
                for(let counter = 0; counter < temp.scene.sound.sounds.length; counter++){
                  temp.scene.sound.get(temp.scene.sound.sounds[counter].key).stop();
                }

                //temp.scene.player1.visible = false;
                //warps player to the next scene
                temp.scene.destination = "WaitingRoom";
                temp.scene.cameras.main.fadeOut(500, 0, 0, 0);

                    //time out function which leads to deaugh cutscene here.
            },4000);
         
        }       
      }
    }
  }

  setUpBuyInventory(){
    let object = {
      NPCRef: this,
    };
    
    this.buyBack = [];
    
    if(new Date().getMonth() === 9){

      this.buyBack.push(
      {
        itemID: 28,
        itemName: 'JARRED CURSE INK',
        itemDescription: 'LIQUID CURSE ENERGY. CAUSES CURSE BUILD UP.',
        itemStackable: 1,
        itemAmount: 1,
        itemType: "consumable",
        sellValue: 10
      },
      {
        itemID: 29,
        itemName: 'RED MEDICINE',
        itemDescription: 'FRUITY DRINK THAT RESTORES MODERATE AMOUNT OF HP.',
        itemStackable: 1,
        itemAmount: 1,
        itemType: "consumable",
        sellValue: 20
      },
      {
        itemID: 34,
        itemName: 'RED CANDY',
        itemDescription: 'A SPOOKY TREAT WHICH RESTORES A GREAT AMOUNT OF HP.',
        itemStackable: 1,
        itemAmount: 3,
        itemType: "consumable",
        sellValue: 20
      },
      {
        itemID: 35,
        itemName: 'PURPLE CANDY',
        itemDescription: 'A LUSTFUL TREAT WHICH FILLS THE CURSE BAR GREATLY.',
        itemStackable: 1,
        itemAmount: 3,
        itemType: "consumable",
        sellValue: 20
      },
    );

    }else{

      this.buyBack.push(
      {
        itemID: 28,
        itemName: 'JARRED CURSE INK',
        itemDescription: 'LIQUID CURSE ENERGY. CAUSES CURSE BUILD UP.',
        itemStackable: 1,
        itemAmount: 1,
        itemType: "consumable",
        sellValue: 10
      },
      {
        itemID: 29,
        itemName: 'RED MEDICINE',
        itemDescription: 'FRUITY DRINK THAT RESTORES MODERATE AMOUNT OF HP.',
        itemStackable: 1,
        itemAmount: 1,
        itemType: "consumable",
        sellValue: 20
        },
       
      );
    }

    console.log("this.buyBack: ",this.buyBack);
    if(this.npcType === 'wolfShop3'){
      this.buyBack.push(
      {
        itemID: 39,
        itemName: "WOLF\'S MILK",
        itemDescription: 'INCREASES MODERATE HP AND MINOR CURSE BUILD UP.',
        itemStackable: 1,
        itemAmount: 1,
        itemType: "consumable",
        sellValue: 35
      },
    );
    }
   
  //make a special object to pass to the listener
  let buyArray = {
    array: this.buyBack,
    sellMultiplier: 1.8
  };
    
  //send that object to the emiter so it can be set in the gamehud
  inventoryKeyEmitter.emit(inventoryKey.setUpBuyArray, buyArray);
    
  //call emitter to tell if the onetime item is present in the inventory.
  inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, object);
    
    
  inventoryKeyEmitter.emit(inventoryKey.activateShop,this.scene,object);
    
  }

  //called by the shop ui.
  sellButton(){

    //defines a line of dialogue to be displayed while in the shop ui
    this.scene.sceneTextBox.soundType = "lightVoice";

    this.textToDisplay += 
    'I will figure out a way  '+
    'to use that for          '+
    'something.               ';

    console.log("this.textToDisplay: ",this.textToDisplay);
    

    this.profileArray.push('wolfStarEyes');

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
    'Thanks for the purchase. '+
    '                         '+
    '                         ';

    //console.log("this.textToDisplay: ",this.textToDisplay);
    

    this.profileArray.push('wolfHappy1');

    //update the dialogue in the next box.
    this.scene.sceneTextBox.setText(this.textToDisplay);

    //this.scene.sceneTextBox.formatText();
    this.scene.sceneTextBox.setProfileArray(this.profileArray);

    //progress the dialogue by one stage so the button moves dialogue forward.
    this.scene.sceneTextBox.progressDialogue();
           
  }

  //called by the shop ui.
  buyButtonFail(){

    //defines a line of dialogue to be displayed while in the shop ui
    this.scene.sceneTextBox.soundType = "lightVoice";

    this.textToDisplay += 
    'Sorry, but it looks like '+
    'you dont have enough     '+
    'shell.                   ';

    console.log("this.textToDisplay: ",this.textToDisplay);
    

    this.profileArray.push('wolfNeutral');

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
    'what do you have for me? '+
    '                         '+
    '                         ';

    console.log("this.textToDisplay: ",this.textToDisplay);
    

    this.profileArray.push('wolfSmirk1');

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
    'These meds should help on'+
    'your travels.            '+
    '                         ';

    console.log("this.textToDisplay: ",this.textToDisplay);
    

    this.profileArray.push('wolfNeutral');

    //update the dialogue in the next box.
    this.scene.sceneTextBox.setText(this.textToDisplay);
    //this.scene.sceneTextBox.formatText();
    this.scene.sceneTextBox.setProfileArray(this.profileArray);

    //progress the dialogue by one stage so the button moves dialogue forward.
    this.scene.sceneTextBox.progressDialogue();
           
  }

  gameOverVore(){
    this.anims.play('breastVoreGameover', true);
  }

  gameOverUnbirth(){
    this.anims.play('wolfUnbirthGameover', true);
  }

}