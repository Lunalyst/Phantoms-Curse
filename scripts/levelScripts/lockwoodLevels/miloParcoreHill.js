

class MiloParcoreHill extends defaultScene {
  
  constructor(){
    // scene settings
    super({key: 'MiloParcoreHill',active: false ,physics:{default:'arcade'}});
    //variables attached to the scene

    //this varialve stores the key so that when the player saves they load back in the correct location
    this.playerLocation = "MiloParcoreHill";

    //calls function apart of default scene to set up variables everyscene should need
    this.constructStockSceneVariables();

    //defines scene specific variables
    //map needs to be define in the level with tileset json and tileset image.
    this.processMap;
    this.myMap;

    //variables used for scrolling
    this.playerPreviousX = 0;
    this.playerPreviousY = 0;
    
    }

    preload(){
      //loads the image with the tiles and the .json file of the tilemap
      this.defaultPreload();

      //define an array of enemys we are using
      this.enemyGroupArray = ["blueSlimes"];

      //call built in function to preload enemys assets.
      this.setUpEnemyPreload(this.enemyGroupArray);

      this.load.image("forest_source_map" , "assets/tiledMap/LockWood/Forest_Tileset/Forest_Tileset.png");
      this.load.tilemapTiledJSON("milo_parcore_map" , "assets/tiledMap/LockWood/Forest_Tileset/Milo_Parcore_Hill.json");

      this.load.spritesheet('Hills_Background_Static',  'assets/backgrounds/Hills_Background_Static.png',{frameWidth: backgroundW , frameHeight: backgroundH});
      
      this.load.spritesheet('Hills_Background_Wide_Static',  'assets/backgrounds/Hills_Background_Wide_Static.png',{frameWidth: backgroundW*2 , frameHeight: backgroundH});
      
      this.load.spritesheet('Hills_Far_Background_Static',  'assets/backgrounds/Hills_Far_Background_Static.png',{frameWidth: backgroundW*2 , frameHeight: backgroundH});
      
      this.load.spritesheet('Hills_Far_Background_Lockwood_Static',  'assets/backgrounds/Hills_Far_Background_Lockwood_Static.png',{frameWidth: backgroundW*2 , frameHeight: backgroundH});
      
      this.load.spritesheet('Sky_Background_Static',  'assets/backgrounds/Sky_Background_Static.png',{frameWidth: backgroundW , frameHeight: backgroundH});
      

      this.load.spritesheet('backgroundForestRavineLevelMissingTop',  'assets/backgrounds/Forest_Background_Static_Missing_Top.png',{frameWidth: backgroundW , frameHeight: backgroundH});
      this.load.spritesheet('tree_parrallax', 'assets/parrallax/Forest_Parrallax_Trees.png',{frameWidth: 1920 , frameHeight: 1920});
      this.load.spritesheet('ground_parrallax', 'assets/parrallax/Forest_Parrallax_Ground.png',{frameWidth: 1920 , frameHeight: 1920});

      this.load.audioSprite('forestSFX','audio/used-audio/forest-sounds/forest-sounds.json',[
        "audio/used-audio/forest-sounds/birds4.mp3"
      ]);

      this.load.spritesheet('foragingPoint',  'assets/gameObjects/foragingPoint.png',{frameWidth: 192 , frameHeight: 192});


    }

    create(){
      
      //sets up gameover location
      this.setupGameoverLocation("forestGameover");

      //sets up player controls
      this.setUpPlayerInputs();
    
      //loads local save data.
      this.loadGamePlayData();
      
      this.grabbed = false;

      //creates tileset
      this.setUpTileSet("milo_parcore_map","Forest_Tileset","forest_source_map");
    
      //creates player object
      this.setUpPlayer();

      //adds looping sound effect.
      //this.initLoopingSound('forestSFX','forest',1,"ambience");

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

      //sets up enemy colliders and groups
      this.setUpEnemyCollider(this.enemyGroupArray);
      
      //creates a warp sprite and gives it a tag to tell it where to send the player.
      this.portals = this.physics.add.group();
      this.signPoints = this.physics.add.group();
      this.saveStonePoints = this.physics.add.group();
      
      
      
      //this.initSavePoints(2050,558);
        // as well as signs.

      //sets up containers
      this.setUpContainers();
      //sets up item drops for the scene
      this.setUpItemDrops();
      this.setUpItemDropCollider();

      //this sets up the text box which will be used by the signs to display text.
      this.setUpTextBox();

      //this.initSigns(813,1757+12,"generic","tutorialCabin");

      

      //code to handle value for spawning foraging objects.
      /*let foragingObject = {
        keyToFind: this.playerLocation,
        foundKey: false,
        abundance: 100
      };

      inventoryKeyEmitter.emit(inventoryKey.checkForageValue,foragingObject);

      let forageItem = {
        itemID: 9,
        itemName: 'PORTOBELLO CAP',
        itemDescription: 'MINOR INCREASE TO HEALTH, AND MINOR CURSE BUILD UP.',
        itemStackable: 1,
        itemAmount: 1,
        itemType: "consumable",
        sellValue: 9
      }

      if(this.calculateForagingPointSpawn(foragingObject.abundance, 30)){
        this.initForagingPoint(549,1304,forageItem,1,3,20);
      }

      if(this.calculateForagingPointSpawn(foragingObject.abundance, 30)){
        this.initForagingPoint(1724,1752,forageItem,1,3,20);
      }*/

      this.initSavePoints(502,1976-10);

      this.initPortals(339,1976-8,657,728,"warpCaveOutside","sunFlowerField");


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

        //sets the previous x for scrolling
        this.playerPreviousX = this.player1.x;
        this.playerPreviousY = this.player1.y;

        this.backroundXOrigin = 1000;
        this.backroundYOrigin = 950;

        this.background3 = new notCrappyTileSprite(this,-20, this.backroundYOrigin-540,backgroundW,"Sky_Background_Static", 11, -50, 0.6);

        this.background2Left = new notCrappyTileSprite(this,-20, this.backroundYOrigin-645,backgroundW*2,"Hills_Far_Background_Static", 2, -50, 0.6);

        this.background2Middle = new notCrappyTileSprite(this,-20 + (backgroundW * 4), this.backroundYOrigin-645,backgroundW*2,"Hills_Far_Background_Lockwood_Static", 11, -50, 0.6);

        this.background2Right = new notCrappyTileSprite(this,-20 + (backgroundW) + (backgroundW * 5), this.backroundYOrigin-645,backgroundW*2,"Hills_Far_Background_Static", 11, -50, 0.6);

        this.background1Left = new notCrappyTileSprite(this,-20 + (backgroundW/2), this.backroundYOrigin-460,backgroundW,"Hills_Background_Static", 3, -50, 0.6);
        
        this.background1Middle = new notCrappyTileSprite(this,-20 + (backgroundW * 4), this.backroundYOrigin-460,backgroundW * 2,"Hills_Background_Wide_Static", 1, -50, 0.6);
        
        this.background1Right = new notCrappyTileSprite(this,-20 + (backgroundW/2) + (backgroundW * 5), this.backroundYOrigin-460,backgroundW,"Hills_Background_Static", 3, -50, 0.6);
        
        this.background = new notCrappyTileSprite(this,-100, this.backroundYOrigin+100,backgroundW,"backgroundForestRavineLevelMissingTop", 12, -50, 0.7);

        //this.testback = this.add.sprite(1800, 600, "backgroundForestRavineLevelMissingTop");
        //this.testback.setScrollFactor(0.6);

        //this.testback1 = this.add.sprite(1480, 600, "backgroundForestRavineLevelMissingTop");
        //this.testback1.setScrollFactor(0.6);
        //original pos - player pos * scrol factor

        this.parrallax1XOrigin = 1500;
        this.parrallax1YOrigin = 1500;
        this.parrallax1 = this.add.tileSprite(1500, this.parrallax1YOrigin, 1920*6 ,1920, "tree_parrallax");
        this.parrallax1.setScale(1/3);
        this.parrallax1.setDepth(-50);
        this.parrallax1.setTint(0x444444);
        this.parrallax1.setScrollFactor(0.9);

        this.parrallax2XOrigin = 1500;
        this.parrallax2 = this.add.tileSprite(1500, this.parrallax1YOrigin+600, 1920*6 ,1920, "ground_parrallax");
        this.parrallax2.setScale(1/3);
        this.parrallax2.setDepth(-50);
        this.parrallax2.setTint(0x444444);
        this.parrallax2.setScrollFactor(0.9);
    }

    update(){
      
      //calls the built in update function
      this.defaultUpdate();
        //console.log("this.player1.x: "+this.player1.x+" this.player1.y: "+this.player1.y);

      //updates the y values stored every tick 
      this.playerPreviousY = this.player1.y;

    }

}
  

  
