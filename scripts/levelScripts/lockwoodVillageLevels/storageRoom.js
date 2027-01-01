

class StorageRoom extends defaultScene {
  
  constructor(){
    // scene settings
    super({key: 'StorageRoom',active: false ,physics:{default:'arcade'}});
    //variables attached to the scene

    //this varialve stores the key so that when the player saves they load back in the correct location
    this.playerLocation = "StorageRoom";

    //calls function apart of default scene to set up variables everyscene should need
    this.constructStockSceneVariables();

    //defines scene specific variables
    //map needs to be define in the level with tileset json and tileset image.
    this.processMap;
    this.myMap;

    //labEncounter1Flag2

    

    }

    preload(){


      //loads the image with the tiles and the .json file of the tilemap
      this.load.image("castle_source_map" , "assets/tiledMap/LockWood/Castle_Interior_Tileset/Castle_Interior_Tileset.png");
      this.load.tilemapTiledJSON("Storage_Room_Prequest_map" , "assets/tiledMap/LockWood/Castle_Interior_Tileset/Storage_Room_Prequest.json");
      this.load.tilemapTiledJSON("Storage_Room_Postquest_map" , "assets/tiledMap/LockWood/Castle_Interior_Tileset/Storage_Room_Postquest.json");
      
      this.load.spritesheet("wolfEmots" , "assets/hudElements/wolfEmots.png" , {frameWidth: 105 , frameHeight: 96 });
      this.load.spritesheet("deaugh" , "assets/npcs/deaugh.png" , {frameWidth: 121 , frameHeight: 121 });
      this.load.spritesheet("deaughAndLuna" , "assets/npcs/deaughAndLuna.png" , {frameWidth: 121 , frameHeight: 121 });
      this.load.spritesheet("deaughMaleVore" , "assets/npcs/deaughMaleVore.png" , {frameWidth: 121 , frameHeight: 121 });
      this.load.spritesheet("deaughCutscene" , "assets/npcs/deaughCutscene.png" , {frameWidth: 121 , frameHeight: 121 });
      this.defaultPreload();

      this.enemyGroupArray = [];

      this.setUpEnemyPreload(this.enemyGroupArray);


      this.load.audioSprite('calmSFX','audio/used-audio/calm-sounds/calm-sounds.json',[
        "audio/used-audio/calm-sounds/Paws and Rest by Gangstalka.mp3"
      ]);

      this.load.spritesheet('storageLocker', 'assets/gameObjects/storageLocker.png',{frameWidth: 195, frameHeight: 291 });
      

    }

    create(){
    
      //sets up player controls
      this.setUpPlayerInputs();
    
      //loads local save data.
      this.loadGamePlayData();
      
      this.grabbed = false;

      
      let flag1 = {
        flagToFind: "labEncounter1Flag1",
        foundFlag: false,
      };

      inventoryKeyEmitter.emit(inventoryKey.checkContainerFlag, flag1);
      //this.initSigns(865,760+21,"question","Fundamentals of Cursed Energy",false);

      if(flag1.foundFlag === true){
        //creates tileset
        console.log("found labEncounter1Flag4")
        this.setUpTileSet("Storage_Room_Postquest_map","Castle_Interior_Tileset","castle_source_map");
      }else{
        //creates tileset\
        console.log("missing labEncounter1Flag2")
        this.setUpTileSet("Storage_Room_Prequest_map","Castle_Interior_Tileset","castle_source_map");
      }
      //creates player object
      this.setUpPlayer();

      //adds looping sound effect.
      this.initLoopingSound('calmSFX','Paws and Rest',0.05,"music");


      //sets up the player key prompts for when the player is grabbed
      this.setUpKeyPrompts();

      //adds colliders to player as well as slimes to the tiled level
      this.setUpPlayerCollider();
    
      //sets up the player camera
      this.setUpPlayerCamera();

      //sets up the loading emitters andscene fadeout transition.
      this.setUpSceneTransition();
      
      //sets up gameplay emitters
      this.setUpGameplayEmitters();
      
      //creates a warp sprite and gives it a tag to tell it where to send the player.
      this.portals = this.physics.add.group();
      this.signPoints = this.physics.add.group();
      this.saveStonePoints = this.physics.add.group();
      
      //this.initSavePoints(2050,558);
        // as well as signs.

      //this sets up the text box which will be used by the signs to display text.
      this.setUpTextBox();

      this.initPortalsWithTransparency(578,728+25,1024,760,"door2","DeaughsRoom",0.75);

      //sets up enemy colliders and groups
      this.setUpEnemyCollider(this.enemyGroupArray);
      
      //sets up containers
      this.setUpContainers();
      //sets up item drops for the scene
      this.setUpItemDrops();
      this.setUpItemDropCollider();

      this.setUpPlayerStorage();

      this.setUpFurnitureSpace();

      //make cutscene of wolf x luna if player is loaded into this exact spot
      if(this.player1.x === 640){

        this.player1.visible = false;

        //used to prevent the player from moving while in the scene load in before the trigger npc activates.
        this.grabbed = true;

        this.fakeLocker = this.add.sprite(671, 760-8, "storageLocker");
        this.fakeLocker.setScale(1/3);
        
        this.initWolf(636, 728+16, "wolfxLuna");
        this.initLunalyst(827+20,763,'wolfxLuna');

        
      }else{

        let storage = this.initStorage(671, 760-8);
      }

      if(flag1.foundFlag === true){
        this.initSigns(865,760+21,"question","memoryLog8",false);
      }

      


      //this.initSigns(579,760+16,"question","The Curse Mark Plague",false);

      //time out function to spawn enemys. if they are not delayed then the physics is not properly set up on them.
      let thisScene = this;
        setTimeout(function(){
          //generates enemys
          //thisScene.initSlimes(300, 500, 1,thisScene.playerSex);
          //thisScene.initSlimes(300, 500, 1,thisScene.playerSex);
          //thisScene.initSlimes(2380, 500, 1,thisScene.playerSex);
      
          thisScene.spawnedEnemys = true;
        },1000);

        //calls the time outs for various things.
        this.setUpDefaultTimeOuts();
    }

    update(){
      //calls the built in update function
      this.defaultUpdate();

    }

}
  

  
