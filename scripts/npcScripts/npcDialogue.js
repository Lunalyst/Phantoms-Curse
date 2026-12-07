const npcDialogue = {

        "cutscenes":{
            "intro":{
                "intro1":{
                    "node1":{
                        "dialogue": "It is finally time to begin...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "You awake in your bed knowing that today is special...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "You are leaving home, in search for adventure...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Your destination? the Ruinous Rombus...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "Where many have disappeared over the past two centuries...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "On the edges of this sea, it is calm and peaceful.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "But toward the center, a powerful storm always seems to be brewing...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "Many believe it to be cursed by evil spirits...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "But you believe there is something special hiding past the maelstrom... ",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "Something worth risking Your life for...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    },
                },
            },
            "nectar":{
                "nectarAteMiloAndPlayer":{
                    "node1":{
                        "dialogue": "Ugggggg...",
                        "profile":"miloPain",
                        "textvoice":"trumpet",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Your still in one piece?",
                        "profile":"miloScared",
                        "textvoice":"trumpet",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Im sorry I couldnt get you out of here.",
                        "profile":"miloScared",
                        "textvoice":"trumpet",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Couldn't even keep myself safe....",
                        "profile":"miloNeutral",
                        "textvoice":"trumpet",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "At least you dont have to face this alone...",
                        "profile":"miloScared",
                        "textvoice":"trumpet",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"miloScared",
                        "textvoice":"trumpet",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "ugggg...... sooo tight.....",
                        "profile":"miloPain",
                        "textvoice":"trumpet",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"miloScared",
                        "textvoice":"trumpet",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "our bodys are....",
                        "profile":"miloScared",
                        "textvoice":"trumpet",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "melting....",
                        "profile":"miloPain",
                        "textvoice":"trumpet",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "so why does this feel...",
                        "profile":"miloScared",
                        "textvoice":"trumpet",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "soo goood......",
                        "profile":"miloKO",
                        "textvoice":"trumpet",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"miloScared",
                        "textvoice":"trumpet",
                        "children":["node14"]
                    },
                    "node14":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"blank",
                        "textvoice":"lightPiano",
                        "children":[]
                    },
                },
            },
            "memorys":{
                "memory1":{
                    "node1":{
                        "dialogue": "Hello?",
                        "profile":"memoryNeutral",
                        "textvoice":"squeak",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Can you hear me? ",
                        "profile":"memoryEyeRaise",
                        "textvoice":"squeak",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "I saw you get swallowed back there... ",
                        "profile":"memoryNeutral",
                        "textvoice":"squeak",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "I\'m glad I got to you in time. ",
                        "profile":"memoryHappy",
                        "textvoice":"squeak",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "I wasn\'t about to sit by and let another person be consumed.",
                        "profile":"memoryMad",
                        "textvoice":"squeak",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "Whats your name? ",
                        "profile":"memoryEyeRaise",
                        "textvoice":"squeak",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "Luke is it? Well it\'s nice to meet you. ",
                        "profile":"memoryHappy",
                        "textvoice":"squeak",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "my...name...is..............",
                        "profile":"memoryHappyGlitch",
                        "textvoice":"squeak",
                        "children":[]
                    },
                },
            },

        },

        "tutorial":{
            "beach":{
                "movement":{
                    "node1":{
                        "dialogue": "Welcome to Kuko Nui, the island beyond the storm.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["nodeA"]
                    },
                    "nodeA":{
                        "dialogue": "You can progress dialogue with the W button on screen.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "To move left or right use the a or d key.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "If something is interactable, then a Key prompt will appear below it.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "platforms":{
                    "node1":{
                        "dialogue": "Some surfaces can be jumped through. you can move back down through them by pressing S.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "worldDrops":{
                    "node1":{
                        "dialogue": "Sometimes items will appear on the ground, or be dropped by a monster. You can walk over these items to pick them up and add them to your inventory.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "So keep an eye out for items that glow.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                  
                },
                "warps":{
                    "node1":{
                        "dialogue": "Interactable doors and passages will lead to new places. Keep an eye out for them.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "containers":{
                    "node1":{
                        "dialogue": "Some interactables will give you an item.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "You can open your inventory with a tab, or use the inventory button on the right side of the screen.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Your inventory has equippment slots which allow you to change your equipment.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Your weapon slot allows you to use active items with shift. By default your attack is a weak swipe.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "Your ring slot allows you to have a special effect. What that special effect is depends on the item.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "If you are ever confused about what an item does, simply hover over the item in your inventory, as it displays the item name, info, and sell price.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "Try opening that chest and testing out the weapon inside, by putting it in your weapon slot, then use shift to attack, or the attack button on the right.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                }
                ,"saveStones":{

                    "node1":{
                        "dialogue": "Use these shrines to save your progress. You will find them scattered all over Kuko Nui.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "These shrines are special and will restore your strength as well.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "In your inventory, you have a settings button. By clicking on it, it opens up the game settings.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Here you can change various aspects of phantoms curse such as volume, and turning off or on the mobile control buttons.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "But most importantly you can change your sexual preference so enemies reflect your desires.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "As well as your player sex. Just be aware that changing some settings requires the game to reload, so make sure to save at a save stone.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                }
                ,"combat":{

                    "node1":{
                        "dialogue": "Be wary of monsters on Kuko Nui. They are dangerous, and will try to curse or eat you.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Enemies will try to grab you, and if they do then you need to struggle free, using on the button prompts.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Some enemies will reduce your hp while others will build up your cursed energy. In most cases, cursed energy is built up from sexual acts.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "If your curse bar maxes out, then the monster will transform you into a monster, resulting in a gameover.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "If you run out of health, then you are probably going to get trapped in a monster's stomach and digested.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "When monsters are defeated, they can drop items.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "Defeated Enemies will fall to the ground from exhaustion when defeated in most cases. ",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "If you are defeated by an enemy, then check the bestiary. It is full of useful information about what damage types an enemy is weak to, along with some information about that enemy.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                }
                ,"safe":{
                    "node1":{
                        "dialogue": "Safe zones usually contain a bed, and a storage container.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "The storage locker can be used to store your items. It is opened and closed with w",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node3"]
                    },"node3":{
                        "dialogue": "It can expand if you fill it up, and can be acessed from any storage locker.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "The bed is a place for you to rest. When you lay down you enter the dreamscape, a place where you can reexperience memories of your encounter's, and defeats.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    }
                }
            }

        },

        "sign":{
            "generic":{
                "tutorialSign1":{
                    "node1":{
                        "dialogue": "To anyone who wash up here, head towards the cave to the right. ",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "tutorialCabin":{
                    "node1":{
                        "dialogue": "",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "dreamView1":{
                    "node1":{
                        "dialogue": "this space exists in your dreams. ",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "In Here you can relive past experiences that lead to dead ends for you enjoyment...",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "devRoomJoke1":{
                    "node1":{
                        "dialogue": "I like ya, and I want ya.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Now we can do this the easy way, or we can do this the hard way.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "The choice is yaaawws.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "devRoomStatue":{
                    "node1":{
                        "dialogue": "figured i would hide this strange statue. touching it seems to warp your memories. be careful -lunalyst",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "slimeWarning":{
                    "node1":{
                        "dialogue": "DANGER!",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Beware, slime nests ahead; try to stay outside of the slime as the nesting slimes don't like to leave their slime.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "ominousOmen1":{
                    "node1":{
                        "dialogue": "All that you are, and all that you could be. Your heart becomes apart of me. From your seed sprouted a great tree. With branches so wide, that in its shade, our nightmares could hide.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "ominousOmen2":{
                    "node1":{
                        "dialogue": "What is it you seek? A future or a dead end? Won't you reach out your heart, and show me?",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "ominousOmen3":{
                    "node1":{
                        "dialogue": "The heart of Kuko Nui hungers for you. Devouring Memories, and sweet sentiments unfilled. Spurned on by an intense yearning, for something it cannot yet perceive. When it reaches out its hand, will you take it?",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "fallWarning":{
                    "node1":{
                        "dialogue": "WARNING! FALL HAZARD!",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Beware of holes in the floor, as the lower part of this cave is rather deep.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "both the upper and lower part of this cave are connected.",
                        "profile":"signLoop",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "secretSighting1":{
                     "node1":{
                        "dialogue": "theres nothing here besides a few barrels",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "you feel like it was trying to tell you something...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "lockwoodEntranceSign":{
                     "node1":{
                        "dialogue": "Gathered Friends...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "This marks the place where our comunity was first born.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "built on the desires of our hearts, to make a new home. ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "I will cherish this safe haven for all of eternity. ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "Thank you for helping my dream come true. -Julia",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "nectarBridgeUp":{
                     "node1":{
                        "dialogue": "The draw bridge is Raised.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "There is no way forward...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "nectarMemoryText":{
                     "node1":{
                        "dialogue": "before you, lies a significant memory.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node3":{
                        "dialogue": "serving as a marker of how far you have come.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                     "node4":{
                        "dialogue": "yet this memory is more than it seems.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                     "node2":{
                        "dialogue": "in between the world of the waking, and the sleeping, reality grows thin.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                     "node2":{
                        "dialogue": "Perhaps if this outcome isnt what you desire, reliving this memory may alter things in the waking world... ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                  "PostOfficeVIP":{
                    "node1":{
                        "dialogue": "only VIPs past this point!",
                        "profile":"VIP",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "burdenOfTheSoul":{
                     "node1":{
                        "dialogue": "the responsibility one as may weight on them heavily. ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "of all the things you need to take care of it can feel as if theres a million things you just couldnt get to. ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },"node3":{
                        "dialogue": "especially of your world gets complete turned upside down, for better or for worse.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "I find myself wresseling with my mind over those burdens. ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "for the death of one life must bring a new one to fill the void. ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "even if that fear of loss can be paralysing, you must continue. ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "demoEnd":{
                     "node1":{
                        "dialogue": "this place marks the end of the current version of phantoms curse.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Thanks for playing!",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "as for whats next...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": " past the bridge lies a castle. and beyone the castle, lies the village of lockwood.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": " which will be home to many npcs, with plenty of lewd scenes.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":['node6']
                    },
                    "node6":{
                        "dialogue": "but before that, a battle must take place!",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":['node7']
                    },"node7":{
                        "dialogue": "but will your hero be able to save you in time? ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":['node8']
                    },"node8":{
                        "dialogue": "find out next update.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":['node9']
                    },"node9":{
                        "dialogue": "but be warned this one may take me a while.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    }
                },
                "demoSwamp":{
                     "node1":{
                        "dialogue": "this place marks the end of the current version of phantoms curse.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Thanks for playing!",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "as for whats next...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "well past his point will be a rainy swamp full of strange cursed.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "during the development of lockwood I'm going to expand out this way. ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":['node6']
                    },
                    "node6":{
                        "dialogue": "the first enemy of that area will be a purple slug.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":['node7']
                    },"node7":{
                        "dialogue": "crazy to think I made the pre alpha sprites of that slug three years ago. ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":['node8']
                    },"node8":{
                        "dialogue": "hopefully sometime soon I can implement it.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":['node9']
                    },"node9":{
                        "dialogue": "but until then, stay tuned.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    }
                },
            },
            "question":{
                "Fundamentals of Cursed Energy":{
                    "node1":{
                        "dialogue": "One book on the shelf stands out to you.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "it is titled \"Fundamentals of Cursed Energy\" by Wolf",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["nodeQuestion"]
                    },"nodeQuestion":{
                        "dialogue": "Will you read it?",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["nodeYes","nodeNo"]
                    },"nodeYes":{
                        "dialogue": "The curses which afflicts almost everyone on Kuko Nui where created from cursed energy. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node3"] 
                    },"node3":{
                        "dialogue": "It\'s imbedded itself through out Kuko Nui by spreading through animals and flora.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "Once a human has come into contact with cursed energy, there human body expels it little by little.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "It can be used to manifest ones desires allowing for the creation of enhancement marks and ability marks. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "Enhancement marks are marks created to passively improve the user\'s body. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node7"]
                    },"node7":{
                        "dialogue": "Whether it be running faster, jumping higher. These marks do not take cursed energy to maintain, and remain part of the user.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node8"]
                    },"node8":{
                        "dialogue": "Ability marks are less so marks in the traditional sense. It\'s more like a manifestation of a desire to take action. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node9"]
                    },"node9":{
                        "dialogue": "As an example one might want to use cursed energy to make an object levitate, or create a projectile out of cursed energy.  ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node10"]
                    },"node10":{
                        "dialogue": "These take cursed energy to maintain and take quite a lot of practice and concentration to use.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":[]
                    },"nodeNo":{
                        "dialogue": "You Leave the book on the shelf.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":[]
                    },
                    
                },
                "The Curse Mark Plague":{
                    "node1":{
                        "dialogue": "One book on the shelf stands out to you.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "it is titled \"The Curse Mark Plague\" by Wolf",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["nodeQuestion"]
                    },"nodeQuestion":{
                        "dialogue": "Will you read it?",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["nodeYes","nodeNo"]
                    },"nodeYes":{
                        "dialogue": "The cursed plague currently ravages Kuko Nui. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node3"] 
                    },"node3":{
                        "dialogue": "It\'s theorized that long ago, there was a great collapse of a previous civilization and during that collapse the first strains of the curse marks emerged. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "These strains where somehow mutated from enhancement marks to create infectious variants that drastically alter the physiology and mental state of the human it inhabits.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "Those afflicted by these curses often lose their sense of self and seek to spread the curse if they sense a human nearby.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "When spreading the curse, they often try to engage in sexual behavior to transmit cursed energy to the victim. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node7"]
                    },"node7":{
                        "dialogue": "Having high levels of cursed energy in the human\'s body is the catalyst for the transformations. There needs to be clear intent to spread the curse for it to be transferred.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node8"]
                    },"node8":{
                        "dialogue": "However the process is not perfect and strange things can occur. Mutations in the mark can lead to new variations in the cursed. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node9"]
                    },"node9":{
                        "dialogue": "Those who go through this process but managed to retain their sense of self are all mutations of existing marks. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node10"]
                    },"node10":{
                        "dialogue": "That being said, a cursed that still retains their sense of self is likely to still suffer from some mental alterations, and spreading there mutated curse mark isn\'t safe either. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node11"]
                    },"node11":{
                        "dialogue": "Nearly every cursed produces cursed energy passively, which makes them a useful source of cursed energy. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":[]
                    },"nodeNo":{
                        "dialogue": "You Leave the book on the shelf.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":[]
                    },
                    
                },
                "Devourment on the Island.":{
                     "node1":{
                        "dialogue": "One book on the shelf stands out to you.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "it is titled \"Devourment on the Island.\" by Wolf",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["nodeQuestion"]
                    },"nodeQuestion":{
                        "dialogue": "Will you read it?",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["nodeYes","nodeNo"]
                    },"nodeYes":{
                        "dialogue": "The cursed plague has done strange things to those it infects.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node3"] 
                    },"node3":{
                        "dialogue": "Both feral and Sentient cursed have been known to swallow humans and even other cursed whole.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "It seems that the strange changes to the body are not limited to external body changes but also internal changes as well. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "Many cursed have gained the ability to extend their stomach many times the size of a regular human, Allowing for them to swallow individual whole.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "Whether it is for nutritional needs, or for some strange mental urge brought on by the curse itself, a variety of factors can cause this behavior. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node7"]
                    },"node7":{
                        "dialogue": "When a prey has been swallowed they will begin to digest and be absorbed into the cursed body, though some cursed can completely halt this process.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node8"]
                    },"node8":{
                        "dialogue": "Of those who have escaped the harrowing ordeal, many have expressed positive sentiment about the process. Stating how the stomach acid made them feel good as the process began.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node9"]
                    },"node9":{
                        "dialogue": "Analyzing the stomach acid samples I have collected reveals that the acid insides cursed stomach functions both as a sedative and an aphrodisiac.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node10"]
                    },"node10":{
                        "dialogue": "Those who stay inside the stomach of a cursed get absorbed fully into their body causing the cursed to gain a bit of weight.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node11"]
                    },"node11":{
                        "dialogue": "Strangely those who are consumed may not be dead in some cases. Observation of their curse mark reveals that the curse mark changes slightly after this process.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node12"]
                    },"node12":{
                        "dialogue": "Leading some to theorize that prey becomes fully apart of the preds body, and that there mind resides within their curse mark.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":[]
                    },"nodeNo":{
                        "dialogue": "You Leave the book on the shelf.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "Types of Cursed":{
                     "node1":{
                        "dialogue": "One book on the shelf stands out to you.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "it is titled \"Types of Cursed\" by Wolf",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["nodeQuestion"]
                    },"nodeQuestion":{
                        "dialogue": "Will you read it?",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["nodeYes","nodeNo"]
                    },"nodeYes":{
                        "dialogue": "There are many types of cursed on the island. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node3"] 
                    },"node3":{
                        "dialogue": "Any given curse mark could be considered its own species, but they can be generally put into a few categories.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "First is the category of sentient curse, and the second is feral cursed. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "Sentient cursed retaining their sense of self while gaining the other traits of the curse marks, while feral cursed lose their sense of self.  ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "In addition to this, cursed can sometimes mutate so much that they become specialized.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node7"]
                    },"node7":{
                        "dialogue": "Royal curse marks are very rare, but allow the holder the host of this mark the ability to transmit a lesser version of their curse to other. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node8"]
                    },"node8":{
                        "dialogue": "Even being able to overwrite a curse mark of other cursed, Though this process does often come with downsides for those who receive the lesser version. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node9"]
                    },"node9":{
                        "dialogue": "Those who go through this process but managed to retain their sense of self are all mutations of existing marks. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node10"]
                    },"node10":{
                        "dialogue": "Even if these cursed retain their sense of self, they are often wholly subject to the desires of the royal curse holder. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node11"]
                    },"node11":{
                        "dialogue": "Royal curse holders can be powerful allies who can be used to help quell the ever increasing number of cursed on the island, or dangerous enemies with many minions at their disposal. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node12"]
                    },"node12":{
                        "dialogue": "Not every royal curse holder is sentient, which could lead to a dangerous scenario of the island being overrun if left unchecked.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":[]
                    },"nodeNo":{
                        "dialogue": "You Leave the book on the shelf.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":[]
                    },
                },

                "memoryLog2":{
                    "node1":{
                        "dialogue": "there is a book on the barrel.",
                        "profile":"blueBook",
                        "textvoice":"default",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "Inside it are some tattered papers between pages.",
                        "profile":"blueBook",
                        "textvoice":"default",
                        "children":["nodeQuestion"]
                    },"nodeQuestion":{
                        "dialogue": "Will you read them?",
                        "profile":"blueBook",
                        "textvoice":"default",
                        "children":["nodeYes","nodeNo"]
                    },"nodeYes":{
                        "dialogue": "Turns out the wild life of this island is quite strange.",
                        "profile":"blueBook",
                        "textvoice":"default",
                        "children":["node3"] 
                    },"node3":{
                        "dialogue": "Traveling deeper inland I found a densely wooded forest.",
                        "profile":"blueBook",
                        "textvoice":"default",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "At first I thought I saw a person among the brush. But as I got closer, they weren\'t exactly human. ",
                        "profile":"blueBook",
                        "textvoice":"default",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "They had white fur, round ears, and a tail. When it noticed me, could tell there was something wrong with it.",
                        "profile":"blueBook",
                        "textvoice":"default",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "It gave me this animalistic look, and began to chase me. ",
                        "profile":"blueBook",
                        "textvoice":"default",
                        "children":["node7"]
                    },"node7":{
                        "dialogue": "I eventually managed to lose it after a while. But it clearly couldn\'t or wouldn\'t respond to my pleas for it to stop chasing me.",
                        "profile":"blueBook",
                        "textvoice":"default",
                        "children":["node8"]
                    },"node8":{
                        "dialogue": "No telling what it wanted to do to me... ",
                        "profile":"blueBook",
                        "textvoice":"default",
                        "children":[]
                    },"nodeNo":{
                        "dialogue": "You Leave the pages in the book.",
                        "profile":"blueBook",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "memoryLog5":{
                    "node1":{
                        "dialogue": "theres a tattered red book.",
                        "profile":"redBook",
                        "textvoice":"default",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "Inside it are some tattered papers between pages.",
                        "profile":"redBook",
                        "textvoice":"default",
                        "children":["nodeQuestion"]
                    },"nodeQuestion":{
                        "dialogue": "Will you read them?",
                        "profile":"redBook",
                        "textvoice":"default",
                        "children":["nodeYes","nodeNo"]
                    },"nodeYes":{
                        "dialogue": "I\'m finally not alone!",
                        "profile":"redBook",
                        "textvoice":"default",
                        "children":["node3"] 
                    },"node3":{
                        "dialogue": "Found another survivor and her name is Rachel.",
                        "profile":"redBook",
                        "textvoice":"default",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "She said she washed up after the ship she was on sunk.",
                        "profile":"redBook",
                        "textvoice":"default",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "It was nice having some company, though it did take her a while to get over my appearance.",
                        "profile":"redBook",
                        "textvoice":"default",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "I warned her about the dangerous creatures of the island. ",
                        "profile":"redBook",
                        "textvoice":"default",
                        "children":["node7"]
                    },"node7":{
                        "dialogue": "Hopefully she doesn\'t have to go through what I did.",
                        "profile":"redBook",
                        "textvoice":"default",
                        "children":["node8"]
                    },"node8":{
                        "dialogue": "Even if it was enjoyable, I think I got lucky.",
                        "profile":"redBook",
                        "textvoice":"default",
                        "children":["node9"]   
                    },"node9":{
                        "dialogue": "Why am I still me, while those creatures seem feral?",
                        "profile":"redBook",
                        "textvoice":"default",
                        "children":[]
                    },"nodeNo":{
                        "dialogue": "You Leave the pages in the book.",
                        "profile":"redBook",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "memoryLog6":{
                    "node1":{
                        "dialogue": "theres a dusty book.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "Inside it are some tattered papers between pages.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["nodeQuestion"]
                    },"nodeQuestion":{
                        "dialogue": "Will you read them?",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["nodeYes","nodeNo"]
                    },"nodeYes":{
                        "dialogue": "This is terrible...",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node3"] 
                    },"node3":{
                        "dialogue": "Rachel, she\'s gone...",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "we found a high spot in these hills to camp out for the night.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "We both must have fallen asleep.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "I was woken up to the sound of her muffled crys, as a bat creature had her head up its rear...",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node7"]
                    },"node7":{
                        "dialogue": "I tried to pull her free but she slipped all the way in...",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node8"]
                    },"node8":{
                        "dialogue": "I couldn\'t save her. ",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node9"]   
                    },"node9":{
                        "dialogue": "whats wrong with me?",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node10"]
                    },"node10":{
                        "dialogue": "she\'s gone and my brain is full of terrible thoughts...",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node11"]
                    },"node11":{
                        "dialogue": "it\'s like they were attracted to her.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node12"]
                    },"node12":{
                        "dialogue": "Sort of like they were attracted to me before I turned...",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":[]
                    },"nodeNo":{
                        "dialogue": "You Leave the pages in the book.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "memoryLog8":{
                    "node1":{
                        "dialogue": "a box of supplies sits at the foot of the bookcase.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "Inside it are some tattered papers among the supplies.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["nodeQuestion"]
                    },"nodeQuestion":{
                        "dialogue": "Will you read them?",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["nodeYes","nodeNo"]
                    },"nodeYes":{
                        "dialogue": "I found more than I ever could have imagined. ",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node3"] 
                    },"node3":{
                        "dialogue": "There\'s a whole little village built into hills full of people just like me.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "Its seems that lots of people have washed up here over the years.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "Eventually enough survivors got to together to form a town.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "I got to talking with the town doctor. Wolf was her name?",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node7"]
                    },"node7":{
                        "dialogue": "she told me about how the curse works. It\'s sort of like a virus that spreads from person to person.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node8"]
                    },"node8":{
                        "dialogue": "I was right in thinking I was lucky, as most that are infected seems to lose their sense of self. But this curse is also a blessing in disguise.  ",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node9"]   
                    },"node9":{
                        "dialogue": "I\'m working on a little technique to create heat using this power. Hopefully I can use it to help others.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node10"]
                    },"node10":{
                        "dialogue": "For now I\'m choosing to reside outside the village. I got some building supplies.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":["node11"]
                    },"node11":{
                        "dialogue": ". I\'m going to make a shed out where I lost Rachel... hopefully I can build something to keeps other safe.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":[]
                    },"nodeNo":{
                        "dialogue": "You Leave the pages with the rest of the supplies.",
                        "profile":"yellowBook",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "memoryLog11":{
                    "node1":{
                        "dialogue": "the bookshelf hold many dusty books.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "some tattered pages stick out to you.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["nodeQuestion"]
                    },"nodeQuestion":{
                        "dialogue": "Will you read them?",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["nodeYes","nodeNo"]
                    },"nodeYes":{
                        "dialogue": "Together we built this little cabin out in the woods.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node3"] 
                    },"node3":{
                        "dialogue": "A little place to call our own, far enough away from town but close enough in case we need anything. ",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "I figured it would be a good spot since it\'s close to the shore.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "If anyone washes up like we did, they have a nice place to rest.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":[]
                    },"nodeNo":{
                        "dialogue": "You Leave the pages on the shelf.",
                        "profile":"brownBook",
                        "textvoice":"default",
                        "children":[]
                    },
                    
                },
            },
            "Fervor":{
                "love1":{
                    "node1":{
                        "dialogue": "From an unlikely place she came, to steal me away from my sorrow and pain. Our friendship helped clear my eyes from the ties that kept me blind. The bond that was formed kept our hearts warm. Together we can withstand the worst of weather, even though we are not birds of the same feather.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "For what brings us together is our love for one another. To keep each other safe from what one alone cannot see. As I change you, and you change me I begin to think about what the future could be with just you and me. Of sweet nights holding you close, and bright days sharing shattered sun rays.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Of long walks on the beach, and sunsets spent with sweet treats. Cause when I think about you,  I want these dreams to come true.  More than anything, my it reminds me of my love for you. So won't you come with me? To finally be free, and make these dreams a reality? Come escape with me hunny.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                },
                "redLooksGoodOnYou":{
                    "node1":{
                        "dialogue": "There's a little red book on the shelf. The cover of the book has a round spider with '88w88' as a face holding hands with an equally round human with a ':3' as a face. Will you read it?",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "I could tell he had something to give me.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "( the spider girl and human sit atop a cliff overlooking the ocean.)",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "the nervious energy was impossible to ignore. i knew it would be special.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "as he messed with it in his hand I craned my neck to see what it was.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "(the spider girl can be seen peaking behind a wall staring at what the human has in there hands.)",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "gimmi! gimmi! gimmi!",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "(the spider girl can bee seen hopping up and down excitedly)",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "we leaned in to kiss and he tells me 'i wrote a little note for you'",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "do you want me to share with the class or read to myself?  'to yourself' he said shyly. ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "I read it and was taken back by what he had said, this is the sweetest thing anyone has ever done for me. ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node11":{
                        "dialogue": "red looks good on you...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                },
                "hunnyBun":{
                    "node1":{
                        "dialogue": "hey baby i know its a little late but im here writing this note to tell you how much you mean to me and how amazing you are. oh yeah P.S. by a little late i mean It's like....",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "(theres a chunk of text scribbled out)",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "i know ;_; i'm bad. ok ok back on track. my precious boy, that first day we hung out and sat on that bench i knew i had feelings for you. you have treated me better than 99% of the people I've met in life and i'm so thankful for having you in my life.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "you give me so much love and motivation that it helps me get out of bed. I look forward to spending so many more days with you in my life. you bring the best out of me babe, so I thank you for that.",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node5":{
                        "dialogue": "I love you to the deepest reaches of my heart!! ~hunnybun",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                }


            },
        },

        "beeSecret":{
            "Behavior1":{
                "beeSecret":{
                    "node1":{
                        "dialogue": "The bee seems to still be hanging in there. its tail twitches... ",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "It looks awfully comfortable...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "reach your hand out?",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node4","node5"]
                    },
                    "node4":{
                        "dialogue": "...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                    "node5":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "you where swallowed up...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                }
            }
        },

        // character name / behavior group / specific behavior.
        "autumn":{
            "Behavior1":{
                "introFastTravel":{
                    "node1":{
                        "dialogue": "Oh! A new face in town!",
                        "profile":"autumnStarEyes",
                        "textvoice":"batChirp",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Name\'s Autumn, and me and my friend Moff are in charge of this lovely post office behind you!",
                        "profile":"autumnHappy",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "We here are in the business of  transporting packages, and we also offer a public transit service.",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "If there\'s a place you have been to, then I would be happy to take you, for a small fee of course.",
                        "profile":"autumnWinkAndHeart",
                        "textvoice":"batChirp",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "Just let me know if you\'re interested! ",
                        "profile":"autumnHappy",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                },
                "fastTravel":{
                    "node1":{
                        "dialogue": "What\'s up? ",
                        "profile":"autumnNeutral",
                        "textvoice":"batChirp",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "how can I help you?",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node3","nodeCarryMe1","nodeAutumnInfo","nodeAutumnExit"]
                    },

                    //I would like to travel.(opens up the fast travel menu)
                    "node3":{
                        "dialogue": "lets check the map. ",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Point me to it, and a hop, slurp, and a gulp, and we\'ll be there!",
                        "profile":"autumnStarEyes",
                        "textvoice":"batChirp",
                        "children":["nodeAccept","nodeAcceptDiscount"]
                    },
                    "nodeAccept":{
                        "dialogue": "sounds good.",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "that will be 25 shell.",
                        "profile":"autumnNeutral",
                        "textvoice":"batChirp",
                        "children":["nodeE","node8","node13"]
                    },

                    "nodeAcceptDiscount":{
                        "dialogue": "since your a VIP... ",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["nodeDiscount"]
                    },
                    "nodeDiscount":{
                        "dialogue": "that will be 15 shell.",
                        "profile":"autumnHappy",
                        "textvoice":"batChirp",
                        "children":["nodeE","node8","node13"]
                    },
                    //here you go (and has the shell.)
                    "nodeE":{
                        "dialogue": "perfect!",
                        "profile":"autumnHappy",
                        "textvoice":"batChirp",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "up and...",
                        "profile":"autumnNeutral",
                        "textvoice":"batChirp",
                        "children":["nodeA"]
                    },
                    "nodeA":{
                        "dialogue": "In you go.",
                        "profile":"autumnSmirk",
                        "textvoice":"batChirp",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "now lets embark.",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["nodeB"]
                    },
                    "nodeB":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":[]
                    },

                    //I dont have enough.
                    "node8":{
                        "dialogue": "oh... well I can still take you....",
                        "profile":"autumnNeutral",
                        "textvoice":"batChirp",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "Though I am likely to take my payment another way. ",
                        "profile":"autumnWink",
                        "textvoice":"batChirp",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "if your not careful. ",
                        "profile":"autumnSmirk",
                        "textvoice":"batChirp",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "up and...",
                        "profile":"autumnNeutral",
                        "textvoice":"batChirp",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "In you go.",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "now lets embark.",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node14"]
                    },
                    "node14":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                    //never mind.

                    "node13":{
                        "dialogue": "oh... ok. let me know if you change your mind.",
                        "profile":"autumnNeutral",
                        "textvoice":"batChirp",
                        "children":[]
                    },

                    //thoughts, could use the dialogue box like i do in shop menu. have that dialogue in npc

                    //how are you going to carry me?
                    "nodeCarryMe1":{
                        "dialogue": "You haven\'t guessed by now? ",
                        "profile":"autumnEyeRaise",
                        "textvoice":"batChirp",
                        "children":["nodeCarryMe2"]
                    },
                    "nodeCarryMe2":{
                        "dialogue": "Heh, you\'re cute~ ",
                        "profile":"autumnSmirk",
                        "textvoice":"batChirp",
                        "children":["nodeCarryMe3"]
                    },
                    "nodeCarryMe3":{
                        "dialogue": "You\'ll be riding along in my belly of course!",
                        "profile":"autumnHappy",
                        "textvoice":"batChirp",
                        "children":[]
                    },

                    //tell me about yourself
                    "nodeAutumnInfo":{
                        "dialogue": "I\'m just your friendly neighborhood spiderma- err, spider bat!",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["nodeAutumnInfo1"]
                    },
                    "nodeAutumnInfo1":{
                        "dialogue": "Also loves apples!",
                        "profile":"autumnSmirk",
                        "textvoice":"batChirp",
                        "children":[]
                    },

                    //exit dialogue
                    "nodeAutumnExit":{
                        "dialogue": "Carry on then cutie, I\'ll be here if you need me!",
                        "profile":"autumnHappy",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                },
                "landingSequence":{
                    "node1":{
                        "dialogue": "We\'ve made it dear, just go ahead and squirm your way out.",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },
                    //on this hide the button prompt pos up
                    "node3":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node4","node5"]
                    },

                    //on progression to this node play escape animation and then progress to exit
                    "node4":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                    "node5":{
                        "dialogue": "Hmm? Did you fall asleep in there honey?",
                        "profile":"autumnEyeRaise",
                        "textvoice":"batChirp",
                        "children":["node6","node7"]
                    },

                    //on progression to this node play escape animation and then progress to exit
                    "node6":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":[]
                    },

                    //if player still doesnt struggle out then do warp to post office area.
                    "node7":{
                        "dialogue": "Don\'t want out dear?",
                        "profile":"autumnHappy",
                        "textvoice":"batChirp",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "Mmm, I understand, I\'ll take care of the rest.",
                        "profile":"autumnHeartEyes",
                        "textvoice":"batChirp",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                },
                "endoSequence1":{
                    "node1":{
                        "dialogue": "zzzzzzz.......",
                        "profile":"autumnEyesClosed",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },
                    //on this hide the button prompt pos up
                    "node3":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },

                    "node4":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node5"]
                    },

                    "node5":{
                        "dialogue": "ugh...",
                        "profile":"autumnSquish",
                        "textvoice":"batChirp",
                        "children":["node6"]
                    },

                    "node6":{
                        "dialogue": "five more minutes..?",
                        "profile":"autumnSmirk",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                    

                },
                "endoSequence2":{
                    "node1":{
                        "dialogue": "i had a lovely time dear.",
                        "profile":"autumnEyesClosed",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },
                    //on this hide the button prompt pos up
                    "node3":{
                        "dialogue": "your a special cutomer and i would love to do this again some time",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },

                    "node4":{
                        "dialogue": "since you enjoy being a gut slut",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node5"]
                    },

                    "node5":{
                        "dialogue": "ill give you a special discount on travel.",
                        "profile":"autumnSquish",
                        "textvoice":"batChirp",
                        "children":["node6"]
                    },

                    "node6":{
                        "dialogue": "I still need to wake up for a bit so im just going to chill here.",
                        "profile":"autumnSmirk",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                    
                },
                "endoSequence3":{
                    "node1":{
                        "dialogue": "thanks for another great time dear!",
                        "profile":"autumnEyesClosed",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },
                    //on this hide the button prompt pos up
                    "node3":{
                        "dialogue": "its always a pleasure keeping you in my tummby while I sleep.",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },

                    "node4":{
                        "dialogue": "I hope you feel well rested. ",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":["node5"]
                    },

                    "node5":{
                        "dialogue": "I still need to wake up for a bit so im just going to chill here.",
                        "profile":"autumnSmirk",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                    

                },
                "fastTravelEndoWakingUp":{
                    "node1":{
                        "dialogue": "hmmmmhhmmm....",
                        "profile":"autumnEyesClosed",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },
                    //on this hide the button prompt pos up
                    "node3":{
                        "dialogue": "I still need to wake up for a bit. ill see you around.",
                        "profile":"autumnSmile",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                    

                }



            },
        },
        "istara":{
            "Behavior1":{
                "istaraCaveDialogue1":{
                    "node1":{
                        "dialogue": "Oh? ",
                        "profile":"istaraNeutral",
                        "textvoice":"mediumVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Lucky me, it seems I have an uninvited guest to my lair.",
                        "profile":"istaraStarEyes",
                        "textvoice":"mediumVoice",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Feel free to stay a while, it's nice to have some company.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "I hope you don't find me too intimidating.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "Shame my lair is quite sparse. I'm in the process of moving in.",
                        "profile":"istaraKO",
                        "textvoice":"mediumVoice",
                        "children":[]
                    },

                },
                "istaraCaveDialogue2":{
                    "node1":{
                        "dialogue": "Oh?",
                        "profile":"istaraNeutral",
                        "textvoice":"mediumVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "I'm glad you're sticking around. It's nice to have some company. ",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "I'm in the process of moving. Which is a pain.",
                        "profile":"istaraKO",
                        "textvoice":"mediumVoice",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "I really wish I had some loyal cobrabolds to help me get settled.",
                        "profile":"istaraNeutral",
                        "textvoice":"mediumVoice",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "Sadly I haven't had the time to go on a hunt for feral curses.",
                        "profile":"istaraSquish",
                        "textvoice":"mediumVoice",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "I can curse them so that they become my sweet loyal cobrabolds.",
                        "profile":"istaraNeutral",
                        "textvoice":"mediumVoice",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "Hmmm. You're not cursed. Would you like to become one of my cobrabolds?",
                        "profile":"istaraStarEyes",
                        "textvoice":"mediumVoice",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "Even though you will serve me, I promise that I will keep you safe.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "My cobrabolds are very precious to me.",
                        "profile":"istaraHeartEyes",
                        "textvoice":"mediumVoice",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "I promise you will be well taken care of.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":[ "node11","node27"]
                    },
                    "node11":{
                        "dialogue": "EEEEEEE! ",
                        "profile":"istaraHeartEyes",
                        "textvoice":"mediumVoice",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "I'm so happy to hear that! You should get undressed.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":[ "node13"]
                    },
                    "node13":{
                        "dialogue": "You're the perfect size to fit comfortably in my womb.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node14"]
                    },
                    "node14":{
                        "dialogue": "Just relax and slide into your new mistress's belly.",
                        "profile":"istaraHeartEyes",
                        "textvoice":"mediumVoice",
                        "children":["node15"]
                    },
                    "node15":{
                        "dialogue": "It'll work its magic and you will be a cute cobrabold in no time.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node16"]
                    },
                    "node16":{
                        "dialogue": "Awww you're so cute down there.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node17"]
                    },
                    "node17":{
                        "dialogue": "Just relax, I'll push you inside me.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node18"]
                    },
                    "node18":{
                        "dialogue": "Huffff so full...",
                        "profile":"istaraSquish",
                        "textvoice":"mediumVoice",
                        "children":["node19"]
                    },
                    "node19":{
                        "dialogue": "Ohhhhhhh...... huff... I was a bit tighter than I thought.",
                        "profile":"istaraHeartEyes",
                        "textvoice":"mediumVoice",
                        "children":["node20"]
                    },
                    "node20":{
                        "dialogue": "Huffffff....",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node21"]
                    },
                    "node21":{
                        "dialogue": "Aaahhhhh..... I feel you settling into my womb.",
                        "profile":"istaraHeartEyes",
                        "textvoice":"mediumVoice",
                        "children":["node22"]
                    },
                    "node22":{
                        "dialogue": "You look so cute on me I might just keep you in there a while...",
                        "profile":"istaraSquish",
                        "textvoice":"mediumVoice",
                        "children":["node23"]
                    },
                    "node23":{
                        "dialogue": "That's it give yourself up to your new mistress. I can feel you changing.",
                        "profile":"istaraSquish",
                        "textvoice":"mediumVoice",
                        "children":["node24"]
                    },
                    "node24":{
                        "dialogue": "Huffffff....",
                        "profile":"istaraSquish",
                        "textvoice":"mediumVoice",
                        "children":["node25"]
                    },
                    "node25":{
                        "dialogue": "Ohhhhhhh......",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node26"]
                    },
                    "node26":{
                        "dialogue": "I'll keep you safe, my precious child.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":[]
                    },
                    "node27":{
                        "dialogue": "Such a shame...",
                        "profile":"istaraAnnoyed",
                        "textvoice":"mediumVoice",
                        "children":["node28"]
                    },
                    "node28":{
                        "dialogue": "I'll be here if you change your mind....",
                        "profile":"istaraSad",
                        "textvoice":"mediumVoice",
                        "children":[]
                    },
                }
            },
            "Behavior2":{
                
                "dreamView":{
                    "node1":{
                        "dialogue": "Hmmm. You're not cursed. Would you like to become one of my cobrabolds?",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":[ "node11","node27"]
                    },
                    "node11":{
                        "dialogue": "EEEEEEE! ",
                        "profile":"istaraHeartEyes",
                        "textvoice":"mediumVoice",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "I'm so happy to hear that! You should get undressed.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":[ "node13"]
                    },
                    "node13":{
                        "dialogue": "You're the perfect size to fit comfortably in my womb.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node14"]
                    },
                    "node14":{
                        "dialogue": "Just relax and slide into your new mistress's belly.",
                        "profile":"istaraHeartEyes",
                        "textvoice":"mediumVoice",
                        "children":["node15"]
                    },
                    "node15":{
                        "dialogue": "It'll work its magic and you will be a cute cobrabold in no time.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node16"]
                    },
                    "node16":{
                        "dialogue": "Awww you're so cute down there.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node17"]
                    },
                    "node17":{
                        "dialogue": "Just relax, I'll push you inside me.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node18"]
                    },
                    "node18":{
                        "dialogue": "Huffff so full...",
                        "profile":"istaraSquish",
                        "textvoice":"mediumVoice",
                        "children":["node19"]
                    },
                    "node19":{
                        "dialogue": "Ohhhhhhh...... huff... I was a bit tighter than I thought.",
                        "profile":"istaraHeartEyes",
                        "textvoice":"mediumVoice",
                        "children":["node20"]
                    },
                    "node20":{
                        "dialogue": "Huffffff....",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node21"]
                    },
                    "node21":{
                        "dialogue": "Aaahhhhh..... I feel you settling into my womb.",
                        "profile":"istaraHeartEyes",
                        "textvoice":"mediumVoice",
                        "children":["node22"]
                    },
                    "node22":{
                        "dialogue": "You look so cute on me I might just keep you in there a while...",
                        "profile":"istaraSquish",
                        "textvoice":"mediumVoice",
                        "children":["node23"]
                    },
                    "node23":{
                        "dialogue": "That's it give yourself up to your new mistress. I can feel you changing.",
                        "profile":"istaraSquish",
                        "textvoice":"mediumVoice",
                        "children":["node24"]
                    },
                    "node24":{
                        "dialogue": "Huffffff....",
                        "profile":"istaraSquish",
                        "textvoice":"mediumVoice",
                        "children":["node25"]
                    },
                    "node25":{
                        "dialogue": "Ohhhhhhh......",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":["node26"]
                    },
                    "node26":{
                        "dialogue": "I'll keep you safe, my precious child.",
                        "profile":"istaraHappy",
                        "textvoice":"mediumVoice",
                        "children":[]
                    },
                    "node27":{
                        "dialogue": "Such a shame...",
                        "profile":"istaraAnnoyed",
                        "textvoice":"mediumVoice",
                        "children":["node28"]
                    },
                    "node28":{
                        "dialogue": "I'll be here if you change your mind....",
                        "profile":"istaraSad",
                        "textvoice":"mediumVoice",
                        "children":[]
                    },
                }
            }
        },
        "lunalyst":{
            "Behavior1":{
                "lunaDevDialogue1Start":{
                    "node1":{
                        "dialogue": "",
                        "profile":"lunaSleeping",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "What the..... How did you get in here? ",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },"node3":{
                        "dialogue": "You should probably tell me how you got in here.",
                        "profile":"lunaKO",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "This place should be hard to reach.",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "Oh, but don't worry, I'm not opposed to visitors. ",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "Anyway I have to get back to my research. The exit's by the heater.",
                        "profile":"lunaStarEyes",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                },

                "lunaDevDialogueMale1":{
                    "node1":{
                        "dialogue": "Oh? Still sticking around?",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "You're quite the cute boy. You should be careful.",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },"node3":{
                        "dialogue": "The cursed love eating and transforming guys like you.",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "I was human once before I washed up here. ",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "One of the bats caught me... ",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "But I got lucky, and didn't lose my mind.",
                        "profile":"lunaStarEyes",
                        "textvoice":"batChirp",
                        "children":["node7"]
                    },"node7":{
                        "dialogue": "My appearance quite different from theirs.",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node8"]
                    },"node8":{
                        "dialogue": "I wonder why that is.",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                },

                "lunaDevDialogueFemale1":{
                     "node1":{
                        "dialogue": "Oh? still sticking around?",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "You're quite the cute girl. You should be careful.",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },"node3":{
                        "dialogue": "The cursed love eating and transforming girls like you.",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "I was human once before I washed up here. ",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "One of the bats caught me... ",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "But I got lucky, and didnt lose my mind.",
                        "profile":"lunaStarEyes",
                        "textvoice":"batChirp",
                        "children":["node7"]
                    },"node7":{
                        "dialogue": "My appearance quite different from theirs.",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node8"]
                    },"node8":{
                        "dialogue": "I wonder why that is.",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                },
                "lunaDevDialogue2Start":{
                    "node1":{
                        "dialogue": "",
                        "profile":"lunaSleeping",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "What the... Oh no. You're back...",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },"node3":{
                        "dialogue": "You should probably tell me how you got in here, if something weird happened.",
                        "profile":"lunaKO",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "This place should be hard to reach, but it might no longer be.",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "If you got in here safely however, its probably fine. ",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "Anyway, Make your self comfortable if you wish. Exit's by the heater. ",
                        "profile":"lunaStarEyes",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                },
                "lunaDevDialogue2":{
                    "node1":{
                        "dialogue": "Oh? Sticking Around?  ",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "Make yourself comfortable. ",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },"node3":{
                        "dialogue": "I have been trying to clear a path to Lockwood in my spare time.",
                        "profile":"lunaKO",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "It's a nice town in the trees. Plenty of folks like me reside there.",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "Progress is slow however, due to the cursed. Even though I'm cursed, they still try to eat me. ",
                        "profile":"lunaAngryEyes",
                        "textvoice":"batChirp",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "It's almost like they know I'm not one of them.",
                        "profile":"lunaCry",
                        "textvoice":"batChirp",
                        "children":[]
                    }
                },
                
               

                

            },
            "Behavior2":{
                "flags":{
                    "children": ["lunaCTWDialogue1", "lunaCTWDialogue2"]
                    },

                "lunaCTWDialogue1":{
                    "node1":{
                        "dialogue": "Oh, hello Human!",
                        "profile":"lunaStarEyes",
                        "textvoice":"batChirp",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "My name is Lunalyst, and I'm sure you can tell I'm not quite human anymore.",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },"node3":{
                        "dialogue": "However I'm not gona try and eat or fornicate with you, promise.",
                        "profile":"lunaKO",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "Just a humble maid helping those in need.",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "Unfortinately, the gate to lockwood is closed.",
                        "profile":"lunaKO",
                        "textvoice":"batChirp",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "maybe some day soon it will open.",
                        "profile":"lunaStarEyes",
                        "textvoice":"batChirp",
                        "children":[]
                    },
                },
                "lunaCTWDialogue2":{
                    "node1":{
                        "dialogue": "Hello again. ",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "I hope your doing well!",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "How can I assist you?  ",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node5","node10","node12","node13"]
                    },"node5":{
                        "dialogue": "Oh? Of course! ",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "Come here. Everythings going to be alright. ",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node7"]
                    },"node7":{
                        "dialogue": "",
                        "profile":"lunaHearts",
                        "textvoice":"batChirp",
                        "children":["node8"]
                    },"node8":{
                        "dialogue": "",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":["node9"]
                    },"node9":{
                        "dialogue": "Stay safe out there.",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":[]
                    },"node10":{
                        "dialogue": "Supplies? Sure we can do some trading.",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node11"]
                    },"node11":{
                        "dialogue": "Here's what I got.",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":[]
                    },"node12":{
                        "dialogue": "Goodbye.",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":[]
                    },"node13":{
                        "dialogue": "The door to Lockwood is currently close and I am not sure where everyone is. ",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node14"]
                    },"node14":{
                        "dialogue": "I just get this feeling, that this is going to be the beginning of something special.",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node15"]
                    },"node15":{
                        "dialogue": "I get the impression that your going to get yourself in danger. ",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":["node16"]
                    },"node16":{
                        "dialogue": "and when all hope seems lost... ",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node17"]
                    },"node17":{
                        "dialogue": "someone will be there for you, in your time of need. ",
                        "profile":"lunaStarEyes",
                        "textvoice":"batChirp",
                        "children":[]
                    }
                }
            
            },
            "clearingTheWay":{
                
            }

        },
        "milo":{
            "Behavior1":{
                "test":{
                    "node1":{
                        "dialogue": "heyyya pal!",
                        "profile":"miloExcited",
                        "textvoice":"trumpet",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "I am so Excited to finally be here!",
                        "profile":"miloHappy",
                        "textvoice":"trumpet",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Wanta tap out for a bit?",
                        "profile":"miloEyeRaise",
                        "textvoice":"trumpet",
                        "children":["node4","node5"]
                    },
                    "node4":{
                        "dialogue": "Awww Darn... well you know where to find me.",
                        "profile":"miloPain",
                        "textvoice":"trumpet",
                        "children":[]
                    },
                    "node5":{
                        "dialogue": "Awwwya!",
                        "profile":"miloHappy",
                        "textvoice":"trumpet",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "Time to show em what I can do!",
                        "profile":"miloStarEyes",
                        "textvoice":"trumpet",
                        "children":[]
                    },
                },
                "testRelease":{
                    "node1":{
                        "dialogue": "alright I have had my fun.",
                        "profile":"miloExcited",
                        "textvoice":"trumpet",
                        "children":["node2"]
                    },
                     "node2":{
                        "dialogue": "you can take the wheel back. ",
                        "profile":"miloHappy",
                        "textvoice":"trumpet",
                        "children":[]
                    },
                },
                
            }
        },
        "nectar":{
            "Behavior1":{
                "ambush":{
                    "node1":{
                        "dialogue": "What do we have here?",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "A tasty snack perhaps? ",
                        "profile":"nectarWideSmile",
                        "textvoice":"wah",
                        "children":["node3"]
                    },
                     "node3":{
                        "dialogue": "It's been a long time since my last human meal.",
                        "profile":"nectarSquint",
                        "textvoice":"wah",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "but where are my manners?",
                        "profile":"nectarShock",
                        "textvoice":"wah",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "If you can answer a riddle of mine I\'ll let you live.",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "How does that sound?",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node7","node10"]
                    },

                    //player says no
                    "node7":{
                        "dialogue": "you pathetic little worm! ",
                        "profile":"nectarMad",
                        "textvoice":"wah",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "Guess your content with becoming my food.",
                        "profile":"nectarMad",
                        "textvoice":"wah",
                        "children":["node17"]
                    },

                    //player says yes
                     "node10":{
                        "dialogue": "smart choice. ",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "With pointed fangs I lie in wait. With piercing force I crunch out fate.",
                        "profile":"nectarNeutral",
                        "textvoice":"wah",
                        "children":["node12"]
                    },
                     "node12":{
                        "dialogue": "Grabbing victims, proclaiming might, to join together with a single bite.",
                        "profile":"nectarNeutral",
                        "textvoice":"wah",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "What am I?",
                        "profile":"nectarShock",
                        "textvoice":"wah",
                        "children":["node14","node16","node23"]
                    },
                    "node14":{
                        "dialogue": "Better hurry up. I\'m getting awfully hungry.",
                        "profile":"nectarSquint",
                        "textvoice":"wah",
                        "children":["node15","node16","node23"]
                    },

                    //if player takes too long
                     "node15":{
                        "dialogue": "If you\'re not going to answer...",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["nodeC"]
                    },
                    "nodeC":{
                        "dialogue": "then I guess ill dig in! ",
                        "profile":"nectarWideSmile",
                        "textvoice":"wah",
                        "children":["node17"]
                    },
                    //if player guesses incorrectly
                    "node16":{
                        "dialogue": "That\'s incorrect.",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node8"]
                    },
                    
                    //player loses swallowing sequence
                    "node17":{
                        "dialogue": "hmmmm awfully tasty, but I\'m still not full... ",
                        "profile":"nectarNeutral",
                        "textvoice":"wah",
                        "children":["nodeA"]
                    },
                    "nodeA":{
                        "dialogue": "AAAACK!",
                        "profile":"nectarHurt",
                        "textvoice":"wah",
                        "children":["node18"]
                    },
                    "node18":{
                        "dialogue": "WHO DARES INTERUPT MY MEAL!",
                        "profile":"nectarMad",
                        "textvoice":"wah",
                        "children":["nodeB"]
                    },
                    "nodeB":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"blank",
                        "textvoice":"wah",
                        "children":["node19"]
                    },
                    "node19":{
                        "dialogue": "ohhh you little punk! ",
                        "profile":"nectarMad",
                        "textvoice":"wah",
                        "children":["node20"]
                    },
                    "node20":{
                        "dialogue": "Trying to play the hero are we? ",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node21"]
                    },
                    "node21":{
                        "dialogue": "But who am I to complain?",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node22"]
                    },
                    "node22":{
                        "dialogue": "when my next meal willingly presents itself!",
                        "profile":"nectarWideSmile",
                        "textvoice":"wah",
                        "children":[]
                    },

                    "node23":{
                        "dialogue": "what!?! ",
                        "profile":"nectarShock",
                        "textvoice":"wah",
                        "children":["node24"]
                    },"node24":{
                        "dialogue": "thats correct... ",
                        "profile":"nectarNeutral",
                        "textvoice":"wah",
                        "children":["node25"]
                    },"node25":{
                        "dialogue": "damn you! damn you! damn you!",
                        "profile":"nectarHurt",
                        "textvoice":"wah",
                        "children":["node26"]
                    },"node26":{
                        "dialogue": "this Isn't the last you will see of me! ",
                        "profile":"nectarMad",
                        "textvoice":"wah",
                        "children":["node27"]
                    },
                    "node27":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"nectarMad",
                        "textvoice":"wah",
                        "children":["node28"]
                    },
                    "node28":{
                        "dialogue": "Heya Stranger!",
                        "profile":"miloEyeRaise",
                        "textvoice":"trumpet",
                        "children":["node29"]
                    },
                    "node29":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"nectarMad",
                        "textvoice":"wah",
                        "children":["node30"]
                    },
                    "node30":{
                        "dialogue": "Don't know what you told her, but getting her to leave without a fight is mighty impressive. ",
                        "profile":"miloStarEyes",
                        "textvoice":"trumpet",
                        "children":["node31"]
                    },
                    "node31":{
                        "dialogue": "past this castle lies Lockwood village, its a safe haven for those who still have there wits about them.",
                        "profile":"miloNeutral",
                        "textvoice":"trumpet",
                        "children":["node32"]
                    },
                    "node32":{
                        "dialogue": "your free to enter, but I think we should have our doctor look at you before you proceed.",
                        "profile":"miloNeutral",
                        "textvoice":"trumpet",
                        "children":["node33"]
                    },
                    "node33":{
                        "dialogue": "come along with me.",
                        "profile":"miloHappy",
                        "textvoice":"trumpet",
                        "children":[]
                    },


                },
                "playerDigested":{
                    "node1":{
                        "dialogue": "huuurrkk.....",
                        "profile":"nectarHurt",
                        "textvoice":"wah",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "UUURRRRPPPPPP!",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Not Much left of them for you to save. ",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "huurrk...",
                        "profile":"nectarHurt",
                        "textvoice":"wah",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "Some \"hero\"  you are. you can have what is left of them. ",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "I'm growing tired of this little scuffle.",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "consider yourself lucky I am leaving.",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "Otherwise you would have met the same fate.",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "No.....",
                        "profile":"miloScared",
                        "textvoice":"trumpet",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "I'm Sorry I couldn't Save you...",
                        "profile":"miloScared",
                        "textvoice":"trumpet",
                        "children":[]
                    },
                },
                "playerAndMiloEaten":{
                    "node1":{
                        "dialogue": "Pathetic....",
                        "profile":"nectarWideSmile",
                        "textvoice":"wah",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "You can\'t even save yourself, let alone someone else.",
                        "profile":"nectarSquint",
                        "textvoice":"wah",
                        "children":["node3"]
                    },
                     "node3":{
                        "dialogue": "Not to worry however. its about time you join that tasty human.",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Im sure you two will have plenty to talk about while in my gut.",
                        "profile":"nectarWideSmile",
                        "textvoice":"wah",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "milo? are you out here?",
                        "profile":"regiNeutral",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "Time to get out of here.",
                        "profile":"nectarNeutral",
                        "textvoice":"wah",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "Dont need any more interuptions while im digesting my meal.",
                        "profile":"nectarNeutral",
                        "textvoice":"wah",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":[]
                    },
                
                },
                "playerRegurgitated":{
                    "node1":{
                        "dialogue": "huuurrkk.....",
                        "profile":"nectarHurt",
                        "textvoice":"wah",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "BLOOOOGGGGHHHH!",
                        "profile":"nectarHurt",
                        "textvoice":"wah",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "uggggg......",
                        "profile":"nectarSquint",
                        "textvoice":"wah",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Damit you stupid little rabbit! There goes my meal. ",
                        "profile":"nectarMad",
                        "textvoice":"wah",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "Your more trouble than you worth.",
                        "profile":"nectarNeutral",
                        "textvoice":"wah",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "But dont think im going to forget this you little pest....",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "I\'m going to make you regret saving them.",
                        "profile":"nectarMad",
                        "textvoice":"wah",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "so your better watch your back. ",
                        "profile":"nectarSquint",
                        "textvoice":"wah",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "There hanging on by just a thread.",
                        "profile":"miloNeutral",
                        "textvoice":"trumpet",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "I got to get you to the clinic immediately.",
                        "profile":"miloScared",
                        "textvoice":"trumpet",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "oh.....",
                        "profile":"miloBlank",
                        "textvoice":"trumpet",
                        "children":["node13"]
                    },
                     "node13":{
                        "dialogue": "ummmm....",
                        "profile":"miloblush1",
                        "textvoice":"trumpet",
                        "children":["node14"]
                    },
                    "node14":{
                        "dialogue": "There a lot cuter up close....",
                        "profile":"miloblush2",
                        "textvoice":"trumpet",
                        "children":["node15"]
                    },
                    "node15":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"nectarSmile",
                        "textvoice":"wah",
                        "children":[]
                    },
                },

                
                

                //player run out of time
            },
        },
        "vivian":{
            "Behavior1":{
                "rummaging":{
                    "node1":{
                        "dialogue": "These chests are just full of dust and junk. Come on theres got to be something good...",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Oh!",
                        "profile":"vivianStarEyes",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Ah, wait, just a lantern.",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Hmm, good condition, wonder if anyone would want to buy it...",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "AH!",
                        "profile":"vivianShocked",
                        "textvoice":"lightVoice",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "Dont scare me like that! Tch, figures it\'s a human.",
                        "profile":"vivianAngry",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "Say… Would you like to buy this lantern?",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["nodeA"]
                    },
                     "nodeA":{
                        "dialogue": "Last one in stock, just 999 shells! ",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node8","node14","node20"]
                    },
                    //three branches for dialogue firs is if the player has enough money
                    "node8":{
                        "dialogue": "...Oh, really?!?",
                        "profile":"vivianShocked",
                        "textvoice":"lightVoice",
                        "children":["nodePatch"]
                    },
                    "nodePatch":{
                        "dialogue": "Didn\'t think you had that much...",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "Ah, I mean.",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "Deal! Here you go!",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "Well, now that business is done, I have another offer for you. ",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "Do you like games?",
                        "profile":"vivianStarEyes",
                        "textvoice":"lightVoice",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "If you come back in a bit, I will have a little game set up just for a cutie like you.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node32"]
                    },

                    //player says yes but doesnt have enough money
                    "node14":{
                        "dialogue": "Uh, you seem to be a little short of the price. ",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node15"]
                    },
                    "node15":{
                        "dialogue": "Sorry, but no special discounts. ",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node16"]
                    },
                    "node16":{
                        "dialogue": "Hmm, I COULD be willing to part with it if you are willing to play a little game of mine.  ",
                        "profile":"vivianStarEyes",
                        "textvoice":"lightVoice",
                        "children":["node17"]
                    },
                    "node17":{
                        "dialogue": "Win, and the lantern is yours! ",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node18"]
                    },
                    "node18":{
                        "dialogue": "Lose and... ",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node19"]
                    },
                    "node19":{
                        "dialogue": "Well, let\'s just say that I\'ll get a prize of my own. ",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node32"]
                    },
                    
                    //player says no
                    "node20":{
                        "dialogue": "Hmph, well then good luck getting through those dark caves. Come on, I am sure you can find enough to buy it. ",
                        "profile":"vivianAngry",
                        "textvoice":"lightVoice",
                        "children":["node21"]
                    },
                    "node21":{
                        "dialogue": "Or... Perhaps you would like to try and win it, hm?",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node22"]
                    },
                    "node22":{
                        "dialogue": "I have a fun game we could play, and if you win, I will let you have the lantern for free!",
                        "profile":"vivianStarEyes",
                        "textvoice":"lightVoice",
                        "children":["node23"]
                    },
                    "node23":{
                        "dialogue": "But if you lose...",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node24"]
                    },
                    "node24":{
                        "dialogue": "Heh, let\'s just say the lantern won\'t be the only thing I\'ll be keeping. ",
                        "profile":"vivianWink",
                        "textvoice":"lightVoice",
                        "children":["node25"]
                    },
                    "node25":{
                        "dialogue": "So, up for a game?",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node26","node29"]
                    },
                    // extra branch if they refuse. if they say yess to the game
                    "node26":{
                        "dialogue": "Hah, great! Haven\'t had fun like this in forever.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node27"]
                    },
                    "node27":{
                        "dialogue": "But uh, first let me clean up this mess of a shack. Come back in a little and I\'ll have everything set up.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node28"]
                    },
                    "node28":{
                        "dialogue": "Go on, shoo shoo!",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //no to game
                    "node29":{
                        "dialogue": "Aww, had my hopes up that you would be fun.",
                        "profile":"vivianKO",
                        "textvoice":"lightVoice",
                        "children":["node30"]
                    },
                    "node30":{
                        "dialogue": "Oh well. If you get enough shells, or you change your mind, either offer will still be available for you.",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node31"]
                    },
                    "node31":{
                        "dialogue": "But for now... Get outta here before I get hungry.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //dialogue for yes in first dialogue branch
                    "node32":{
                        "dialogue": "Let me clean up this mess of a shack. Come back in a little and I\'ll have everything set up.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node28"]
                    },
                    
   
                },
                "cleaningRich":{
                    "node1":{
                        "dialogue": "You're still here Money Bags?",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Gosh give me a little bit of time. I'll have somthing fun for you soon enough.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },
                    
                    "node3":{
                        "dialogue": "Now go on, shoo shoo!",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },

                "cleaningNice":{
                    "node1":{
                        "dialogue": "You're still here? Can't you give a girl some privacy?",
                        "profile":"vivianAngry",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Let me clean up this mess of a shack. Come back in a little and I will have everything set up.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },
                    
                    "node3":{
                        "dialogue": "Go on, shoo shoo!",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },
                "cleaningMean":{
                    "node1":{
                        "dialogue": "Why are you still here? ",
                        "profile":"vivianAngry",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Go on, shoo shoo!",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },
                
            },
            "Behavior2":{
                "minigameIntro":{
                    "node1":{
                        "dialogue": "Oh! You're back.",
                        "profile":"vivianStarEyes",
                        "textvoice":"lightVoice",
                        "children":[ "node3"]
                    },
                    // based on previous encounter use logic in flags to tell how to progress the node.
                    "node3":{
                        "dialogue": "Just finished setting everything up.",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Now, what would you like to do?",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node5","node6","node8","node9","node15"]
                    },

                    //i want to play your game
                    "node5":{
                        "dialogue": "Heh, lovely. Give me a sec to get it ready.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //branch for explaining game 
                    "node6":{
                        "dialogue": "There will be three chests and all you need to do is open the correct one.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "So, would you like to play?",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node20","node21"]
                    },

                    //yes to game 
                    "node20":{
                        "dialogue": "Perfect. No peeking now, and choose carefully, hehe.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //no to game
                    "node21":{
                        "dialogue": "Awwww... You're no fun.",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":[]
                    },



                    //i want to buy something
                    "node8":{
                        "dialogue": "Alright. Here is what I got for you today. ",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //who are you?
                    "node9":{
                        "dialogue": "Me? ",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "Well I\'m just your local wandering wolf girl, Vivian.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "Just going around to different places, finding cool items, maybe make some money, find some nice friends, or perhaps find some cute snack, heh.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "Ah, don't worry, I won t eat you now, since you're a customer.",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "Besides, it is much more fun when it is a surprise.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node14"]
                    },
                    "node14":{
                        "dialogue": "You definitely look pretty filling though...",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //nothing im just looking around
                    "node15":{
                        "dialogue": "I see...",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node16"]
                    },
                    "node16":{
                        "dialogue": "Well, you know where to find me.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node17"]
                    },
                    "node17":{
                        "dialogue": "I will have my other treasure chests scattered around, so give those just 2 knocks.",
                        "profile":"vivianStarEyes",
                        "textvoice":"lightVoice",
                        "children":["node18"]
                    }, 
                    "node18":{
                        "dialogue": "I will know it is you as a customer.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node19"]
                    },
                    "node19":{
                        "dialogue": "Otherwise you will be my next lunch.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                    
                },
                "minigameRepeat":{
                    "node1":{
                        "dialogue": "Oh! It's you agian.",
                        "profile":"vivianStarEyes",
                        "textvoice":"lightVoice",
                        "children":[ "node3"]
                    },
                    // based on previous encounter use logic in flags to tell how to progress the node.
                    "node3":{
                        "dialogue": "Welcome back.",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Now, what would you like to do?",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node5","node6","node8","node9","node15"]
                    },

                    //i want to play your game
                    "node5":{
                        "dialogue": "Heh, lovely. Give me a sec to get it ready.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //branch for explaining game 
                    "node6":{
                        "dialogue": "There will be three chests and all you need to do is open the correct one.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["nodeB"]
                    },
                    "nodeB":{
                        "dialogue": "Since you already got the lantern... I'll just put some shell in the correct chest.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "So would you like to play?",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node20","node21"]
                    },

                    //yes to game 
                    "node20":{
                        "dialogue": "Perfect. No peeking now, and choose carefully, hehe.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //no to game
                    "node21":{
                        "dialogue": "Awww... You're no fun.",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //i want to buy something
                    "node8":{
                        "dialogue": "Alright. Here is what I got for you today. ",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //who are you?
                    "node9":{
                        "dialogue": "Me? ",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "Well I\'m just your local wandering wolf girl, Vivian.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "Just going around to different places, finding cool items, maybe make some money, find some nice friends, or perhaps find some cute snack, heh.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "Ah, don t worry, I won t eat you now, since you're a customer.",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "Besides, it is much more fun when it is a surprise.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node14"]
                    },
                    "node14":{
                        "dialogue": "You definitely look pretty filling though...",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //nothing im just looking around
                    "node15":{
                        "dialogue": "Alright...",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node16"]
                    },
                    "node16":{
                        "dialogue": "Well, you know where to find me.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node17"]
                    },
                    "node17":{
                        "dialogue": "If you see any of my chest around, just knock twice.",
                        "profile":"vivianStarEyes",
                        "textvoice":"lightVoice",
                        "children":["node18"]
                    }, 
                    "node18":{
                        "dialogue": "Unless you wanna be my snack.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                   
                    
                },
                "minigameRepeatRich":{
                    "node1":{
                        "dialogue": "Oh! Money Bags!",
                        "profile":"vivianStarEyes",
                        "textvoice":"lightVoice",
                        "children":[ "node3"]
                    },
                    // based on previous encounter use logic in flags to tell how to progress the node.
                    "node3":{
                        "dialogue": "Welcome back, Cutie.",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "How can I help you?",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node5","node6","node8","node9","node15"]
                    },

                    //i want to play your game
                    "node5":{
                        "dialogue": "Heh, lovely. Give me a sec to get it ready.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //branch for explaining game 
                    "node6":{
                        "dialogue": "There will be three chests and all you need to do is open the correct one.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["nodeB"]
                    },
                    "nodeB":{
                        "dialogue": "Since you already bought the lantern... I'll just put some shell in the correct chest.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "So would you like to play?",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node20","node21"]
                    },

                    //yes to game 
                    "node20":{
                        "dialogue": "Perfect. No peeking now, and choose carefully, hehe.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //no to game
                    "node21":{
                        "dialogue": "Awww... You're no fun.",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //i want to buy something
                    "node8":{
                        "dialogue": "Alright. Here is what I got for you today. ",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //who are you?
                    "node9":{
                        "dialogue": "Me? ",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "Well I\'m just your local wandering wolf girl, Vivian.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "Just going around to different places, finding cool items, maybe make some money, find some nice friends, or perhaps find some cute snack, heh.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "Ah, don t worry, I won t eat you now, since you're a customer.",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "Besides, it is much more fun when it is a surprise.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node14"]
                    },
                    "node14":{
                        "dialogue": "You definitely look pretty filling though...",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //nothing im just looking around
                    "node15":{
                        "dialogue": "Ok",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node16"]
                    },
                    "node16":{
                        "dialogue": "Well, you know where to find me, Money Bags.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node17"]
                    },
                    "node17":{
                        "dialogue": "If you see any of my chest around, just knock twice.",
                        "profile":"vivianStarEyes",
                        "textvoice":"lightVoice",
                        "children":["node18"]
                    }, 
                    "node18":{
                        "dialogue": "Unless you wanna be my tasty snack.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                   
                    
                },
                "overworldShopKnockM":{
                    //ask the player if they want to knock on chest. gives the option for 1 knock, 2 knock 3 knocks, or do nothing.
                    "node1":{
                        "dialogue": "Knock on the chest?",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[ "nodeJUNKT", 'node5','node6']
                    },


                    //logic if they skrew up the knock

                    "nodeJUNKT":{
                        "dialogue": "....",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },

                    "node2":{
                        "dialogue": "In all honesty, I was hoping you would mess up the knocking code.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Thanks for being a dummy, human :3",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    //
                    "node4":{
                        "dialogue": "....",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["nodeB"]
                    },

                    "nodeB":{
                        "dialogue": "didn't expect you to put up so much of a fuss...",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":["nodeC"]
                    },
                    "nodeC":{
                        "dialogue": "But i'm not too mad.",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeD"]
                    },
                    "nodeD":{
                        "dialogue": "I knew how filling you would be the moment I first saw you.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["nodeE"]
                    },
                    "nodeE":{
                        "dialogue": "Even if you were a guy, you still make good pudge.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //exit if the player doesnt want to knock
                    "node5":{
                        "dialogue": "...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                     "node6":{
                        "dialogue": "...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "Oh, its you.",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },
                "overworldShopKnockF":{
                    //ask the player if they want to knock on chest. gives the option for 1 knock, 2 knock 3 knocks, or do nothing.
                    "node1":{
                        "dialogue": "Knock on the chest?",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[ "nodeJUNKT", 'node5','node6']
                    },

                    "nodeJUNKT":{
                        "dialogue": "....",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node2"]
                    },

                    //logic if they skrew up the knock
                    "node2":{
                        "dialogue": "In all honesty, I was hoping you would mess up the knocking code.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Thanks for being a dummy, human :3",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    //
                    "node4":{
                        "dialogue": "....",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["nodeB"]
                    },

                    "nodeB":{
                        "dialogue": "didn't expect you to put up so much of a fuss...",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":["nodeC"]
                    },
                    "nodeC":{
                        "dialogue": "But i'm not too mad.",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeD"]
                    },
                    "nodeD":{
                        "dialogue": "I knew how filling you would be the moment I first saw you.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["nodeE"]
                    },
                    "nodeE":{
                        "dialogue": "Can always count on girls to be a delicious meal~",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                    
                    //exit if the player doesnt want to knock
                    "node5":{
                        "dialogue": "...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":[]
                    },
                     "node6":{
                        "dialogue": "...",
                        "profile":"blank",
                        "textvoice":"default",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "Oh, its you.",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },
                "overworldShop":{
                    //if player gets knock amount correct the proceed to shop dialogue
                    "node1":{
                        "dialogue": "How can I help you?",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node8","node9","node15"]
                    },

                    //i want to buy something
                    "node8":{
                        "dialogue": "Alright. Here is what I got for you today. ",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //who are you?
                    "node9":{
                        "dialogue": "Me? ",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "Well I\'m just your local wandering wolf girl, Vivian.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "Just going around to different places, finding cool items, maybe make some money, find some nice friends, or perhaps find some cute snack, heh.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "Ah, don t worry, I won t eat you now, since you're a customer.",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "Besides, it is much more fun when it is a surprise.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node14"]
                    },
                    "node14":{
                        "dialogue": "You definitely look pretty filling though...",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //nothing im just looking around
                    "node15":{
                        "dialogue": "See you around then.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                    

                   
                    
                },
                
            },

            //behavior 3 handles minigame logic
            "Behavior3":{
                "voreSequenceM":{
                    //player is grabbed by vivian
                     "node1":{
                        "dialogue": "Oops!",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Looks like you chose the wrong chest. ",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Now it is time for MY prize! ",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    //vivian does swallowing sequence until playeri s fully swallowed.
                    "node4":{
                        "dialogue": "Hmmm, guess that will do. Still, not as good as girls.",
                        "profile":"vivianNeutral",
                        "textvoice":"lightVoice",
                        "children":["node5"]
                    },
                    //player struggle animation in her engorged belly.
                    "node5":{
                        "dialogue": "Though that does not mean I will let you out, heheh.",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node6"]
                    },
                    // vivian becomes annoyed and grabbs her belly tightly
                     "node6":{
                        "dialogue": "You lost fair and square.",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    //squishes player having there outline show 
                     "node7":{
                        "dialogue": "So here is your consolation prize!",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node8"]
                    },
                    //open her mouth to burp and spits up clothing, as the player melts and is absorbed.
                    "node8":{
                        "dialogue": "BBBUUURRRPPP! ",
                        "profile":"vivianShocked",
                        "textvoice":"lightVoice",
                        "children":["node9"]
                    },
                    
                    "node9":{
                        "dialogue": "Shame he was not a girl. Might have been more fun to tease...",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":["node10"]
                    },
                     "node10":{
                        "dialogue": "At least he knew how to fill a wolfs curves out.",
                        "profile":"vivianWink",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },
                "voreSequenceF":{
                    //player is grabbed by vivian
                     "node1":{
                        "dialogue": "Oops!",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Looks like you chose the wrong chest. ",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Now it is time for MY prize! ",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    //vivian does swallowing sequence until playeri s fully swallowed.
                    "node4":{
                        "dialogue": "Ohhhh. Soo tasty.",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node5"]
                    },
                    //player struggle animation in her engorged belly.
                    "node5":{
                        "dialogue": "Struggle all you like, you're mine now...",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":["node6"]
                    },
                     "node6":{
                        "dialogue": "Your Squirms feel sooo good. Hehe",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    //belly shrinks with here gaining weight.
                     "node7":{
                        "dialogue": "Now melt for me...",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":["node8"]
                    },
                    //open her mouth to burp and spits up clothing
                    "node8":{
                        "dialogue": "BBBUUURRRPPP! ",
                        "profile":"vivianShocked",
                        "textvoice":"lightVoice",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "I can always rely on humans to be filling and tasty. ",
                        "profile":"vivianWink",
                        "textvoice":"lightVoice",
                        "children":["node10"]
                    },
                     "node10":{
                        "dialogue": " And also a good supply of new clothing, heheh. ",
                        "profile":"vivianWink",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },
                "tfSequence":{
                    //player is grabbed by vivian and moved into the chest
                     "node1":{
                        "dialogue": "Too bad!",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":[ "node2"]
                    },
                    //idle in the chest
                     "node2":{
                        "dialogue": "That was the wrong choice! But don\'t worry.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":[ "node3"]
                    },
                    //moves hand back and grabs bottle, and idle
                     "node3":{
                        "dialogue": "I have something special for an adorable human like you. ",
                        "profile":"vivianSmug",
                        "textvoice":"lightVoice",
                        "children":[ "node4"]
                    },
                    //swift motion of vivian putting the bottles tip into there mouth, with the player swallowing the contents             
                    "node4":{
                        "dialogue": "Now quick! Drink this! ",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":[ "node5"]
                    },
                    //player appears woozy after drinking it. 
                    "node5":{
                        "dialogue": "Just relax and...",
                        "profile":"vivianSmugTongue",
                        "textvoice":"lightVoice",
                        "children":[ "node6"]
                    },
                    //player transforms to have wolf appearance 
                    "node6":{
                        "dialogue": "There we go!",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":[ "node7"]
                    },
                    //player falls into vivians breasts 
                    "node7":{
                        "dialogue": "You were cute as a human, but now you\'re SO much better as another wolf girl like me.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":[ "node8"]
                    },
                    //vivian hugs player.
                    "node8":{
                        "dialogue": "We are gonna have such a great time together. ",
                        "profile":"vivianHeartEyes",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },
                "playerWinsLantern":{
                     "node1":{
                        "dialogue": "Ugh, dumb cute lucky human.",
                        "profile":"vivianKO",
                        "textvoice":"lightVoice",
                        "children":[ "node2"]
                    },
                     "node2":{
                        "dialogue": "Fine, I will keep my word. ",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":[ "node3"]
                    },
                     "node3":{
                        "dialogue": "The lantern is yours.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },
                "playerWinsShell":{
                     "node1":{
                        "dialogue": "Ugh, You win...",
                        "profile":"vivianKO",
                        "textvoice":"lightVoice",
                        "children":[ "node2"]
                    },
                     "node2":{
                        "dialogue": "Fine, I will keep my word. ",
                        "profile":"vivianSquish",
                        "textvoice":"lightVoice",
                        "children":[ "node3"]
                    },
                     "node3":{
                        "dialogue": "The Shells are yours.",
                        "profile":"vivianHappy",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                }
                
            }
        },
        "wolf":{
             "Behavior1":{
                // three scenarios. 1) the player got eaten by nectar 2) answered riddle at full hp 3) player answered riddle below max hp.
                "nectarFinish":{
                    "node1":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeEatenByNectar1Male","nodeEatenByNectar1Female","nodeRiddleAnsweredFullHp","nodeRiddleAnsweredHurt1"]
                    },

                    // 1) the player got eaten by nectar
                    "nodeEatenByNectar1Male":{
                        "dialogue": "There we go. he should be all better now.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeEatenByNectar2"]
                    },
                    "nodeEatenByNectar1Female":{
                        "dialogue": "There we go. she should be all better now.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeEatenByNectar2"]
                    },
                    "nodeEatenByNectar2":{
                        "dialogue": "So Your finally awake. You really got roughed up there.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeEatenByNectar3"]
                    },
                    "nodeEatenByNectar3":{
                        "dialogue": "Whoa, easy there. Easy. Your safe here I promise.",
                        "profile":"wolfKO",
                        "textvoice":"lightVoice",
                        "children":["nodeEatenByNectar4"]
                    },
                    "nodeEatenByNectar4":{
                        "dialogue": "You\'re quite lucky all things considered.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeEatenByNectar5"]
                    },
                    "nodeEatenByNectar5":{
                        "dialogue": "If Milo wasn\'t there to save you, then you probably would have just ended up as pudge on that monster.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeEatenByNectar6"]
                    },
                    "nodeEatenByNectar6":{
                        "dialogue": "hey I\'m just happy to help those in need. It\'s my job as a guard here. ",
                        "profile":"miloHappy",
                        "textvoice":"trumpet",
                        "children":["nodeEatenByNectar7"]
                    },
                    "nodeEatenByNectar7":{
                        "dialogue": "Besides, it\'s been a long while since we have had a human guest. ",
                        "profile":"miloEyeRaise",
                        "textvoice":"trumpet",
                        "children":["nodeEatenByNectar8"]
                    },
                    "nodeEatenByNectar8":{
                        "dialogue": "Though I\'m sure just being here must be quite jarring. Wolf you\'re the expert here, maybe some explanation about what we are is in order.",
                        "profile":"miloNeutral",
                        "textvoice":"trumpet",
                        "children":["nodeConverge"]
                    },

                    //player answered riddle correctly with full hp.
                    "nodeRiddleAnsweredFullHp":{
                        "dialogue": "doesnt seem like theres a scratch on you.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeRiddleAnsweredConverge"]
                    },

                    //player answered riddle correctly but was injured.
                    "nodeRiddleAnsweredHurt1":{
                        "dialogue": "seems you got a little roughed up out there.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeRiddleAnsweredHurt2"]
                    },
                    "nodeRiddleAnsweredHurt2":{
                        "dialogue": "not to worry. should be all better now.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeRiddleAnsweredConverge"]
                    },

                    //answered riddle correctly converge on this node
                    "nodeRiddleAnsweredConverge":{
                        "dialogue": "your quite the impressive human. It\'s not easy making it this deep into the island.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeRiddleAnswered1"]
                    },
                    "nodeRiddleAnswered1":{
                        "dialogue": "I\'m still pretty suprised you got through that without a fight. ",
                        "profile":"miloHappy",
                        "textvoice":"trumpet",
                        "children":["nodeRiddleAnswered2"]
                    },
                    "nodeRiddleAnswered2":{
                        "dialogue": "you seem to already know whats going on here to some degree, but we would be happy to answer any question you might have.",
                        "profile":"miloHappy",
                        "textvoice":"trumpet",
                        "children":["nodeConverge"]
                    },

                    //player answered riddle correctly with less than full hp.
                    "nodeConverge":{
                        "dialogue": "well does our new guest have any questions?",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeAnimals1","nodeStorm1","nodeLockwood1","nodeSkip1"]
                    },

                    //why do you all look like animals?)
                    "nodeAnimals1":{
                        "dialogue": "Well on this island known as Kuko Nui, there is a great curse. Think of it like a virus with different strains. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeAnimals2"]
                    },
                    "nodeAnimals2":{
                        "dialogue": "Everyone on this island use to be human, and many of us washed up here on Kuko Nui after getting too close.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeAnimals3"]
                    },
                    "nodeAnimals3":{
                        "dialogue": "Ruins on the island indicate a prior civilization that lived here long ago, and likely caused the Curse.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeAnimals4"]
                    },
                    "nodeAnimals4":{
                        "dialogue": "Regardless those infected seek to spread the curse to new victims through sexual acts",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeAnimals5"]
                    },
                    "nodeAnimals5":{
                        "dialogue": "Some of us got lucky and managed to keep our personalities through this process.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeAnimals6"]
                    },
                    "nodeAnimals6":{
                        "dialogue": "Though many simply get there personalities over written to act mostly like feral animals. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeAnimals7"]
                    },
                    "nodeAnimals7":{
                        "dialogue": "I wrote a book about it, that should be somewhere around here. ",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":["nodeAnimals8"]
                    },
                    "nodeAnimals8":{
                        "dialogue": "Regardless we are quite lucky, as the feral cursed on Kuko Nui will chase uninfected individuals relentlessly. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeConverge2"]
                    },

                    //What with the storm surrounding the island?)
                    "nodeStorm1":{
                        "dialogue": "There is a perpetual storm surrounding Kuko Nui that traps us here.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeStorm2"]
                    },
                    "nodeStorm2":{
                        "dialogue": "With the physical enhancement of the curse, some have tried to swim or fly through it, while other tried conventional means. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeStorm3"]
                    },
                    "nodeStorm3":{
                        "dialogue": "though any attempt to escape has been met with failure. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeStorm4"]
                    },
                    "nodeStorm4":{
                        "dialogue": "often we find... ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeStorm5"]
                    },
                    "nodeStorm5":{
                        "dialogue": "Remnants of them washing ashore...",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeStorm6"]
                    },
                     "nodeStorm6":{
                        "dialogue": "It\'s like the storm itself is alive.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeConverge2"]
                    },

                    //What is this place?)
                    "nodeLockwood1":{
                        "dialogue": "We are currently on the edges of one of the few settlements on the island.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeLockwood2"]
                    },
                    "nodeLockwood2":{
                        "dialogue": "Lockwood was founded a long time ago by a group of cursed individuals who wanted to make a safe haven for everyone who still had their sense of self intact.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeLockwood3"]
                    },
                    "nodeLockwood3":{
                        "dialogue": "Today it\'s quite a bustling little town with plenty of lovely folks.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeStorm2"]
                    },
                    "nodeLockwood3":{
                        "dialogue": "If you\'re looking to get away from the dangers of the island, then this is one of the best places to do so.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeConverge2"]
                    },

                    //I don\'t really have any questions. 
                    "nodeSkip1":{
                        "dialogue": "oh really?",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["nodeSkip2"]
                    },
                    "nodeSkip2":{
                        "dialogue": "Well fair enough.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeSkip3"]
                    },
                    "nodeSkip3":{
                        "dialogue": "If you have gotten this far I\'m sure you get the gist of how this island works. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeConverge2"]
                    },

                    // converge node2
                    "nodeConverge2":{
                        "dialogue": "Either way you\'re now free to explore Lockwood. Everything about you seems normal for a human. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodefinish1"]
                    },

                    "nodefinish1":{
                        "dialogue": "Though please do try to avoid getting in trouble. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodefinish2"]
                    },

                    "nodefinish2":{
                        "dialogue": "feel free to stay as long as you need.  ",
                        "profile":"miloHappy",
                        "textvoice":"trumpet",
                        "children":["nodefinish3"]
                    },
                    "nodefinish3":{
                        "dialogue": "though you seem like the adventurous type.",
                        "profile":"miloEyeRaise",
                        "textvoice":"trumpet",
                        "children":["nodefinish4"]
                    },
                    "nodefinish4":{
                        "dialogue": "Maybe I could help you get stronger. I could use a good buddy for some training exercises.",
                        "profile":"miloExcited",
                        "textvoice":"trumpet",
                        "children":["nodefinish5"]
                    },
                    "nodefinish5":{
                        "dialogue": "For now though, I think I\'m going to head back to the barracks.",
                        "profile":"miloNeutral",
                        "textvoice":"trumpet",
                        "children":["nodefinish6"]
                    },
                    "nodefinish6":{
                        "dialogue": " See you around.",
                        "profile":"miloHappy",
                        "textvoice":"trumpet",
                        "children":[]
                    },



                },
                "labEncounter1":{
                    "node1":{
                        "dialogue": "Oh hello dear.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Is there something I can help you with?",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk1","nodeSupplies1","nodeStoppingBy1"]
                    },

                    "nodeAsk1":{
                        "dialogue": "me? Well I guess I never gave you a proper introduction did I? ",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk2"]
                    },
                    "nodeAsk2":{
                        "dialogue": "My name is wolf and I ended up on Kuko Nui like many others.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk3"]
                    },
                    "nodeAsk3":{
                        "dialogue": "Washing ashore after the ship I was on got recked by the perpetual storm. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk4"]
                    },
                    "nodeAsk4":{
                        "dialogue": "It didn\'t take long for me to be transformed. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk5"]
                    },
                    "nodeAsk5":{
                        "dialogue": "I was enamored by the creatures of this island. You see, I always wanted to have fur and a tail. ",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk6"]
                    },
                    "nodeAsk6":{
                        "dialogue": "Thanks to the curse my dream came true, though it wasn\'t without its risks.",
                        "profile":"wolfConcentrate",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk7"]
                    },
                    "nodeAsk7":{
                        "dialogue": "But it\'s also thanks to the curse that I\'m able to do so much more than just look pretty. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk8"]
                    },
                    "nodeAsk8":{
                        "dialogue": "I have cultivated an ability to use cursed energy to heal others which allowed me to save many people over the years.",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk9"]
                    },
                    "nodeAsk9":{
                        "dialogue": "For now my focus is on researching the curse and understanding it.",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":["nodeconverge1"]
                    },

                    "nodeSupplies1":{
                        "dialogue": "well normally I would. I do sell some medicine on the side. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeSupplies2"]
                    },
                    "nodeSupplies2":{
                        "dialogue": "but lately I have been low on supplies. ",
                        "profile":"wolfKO",
                        "textvoice":"lightVoice",
                        "children":["nodeSupplies3"]
                    },
                    "nodeSupplies3":{
                        "dialogue": "One of my good friends should be stopping by soon with a shipment I need.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeconverge1"]
                    },


                    "nodeStoppingBy1":{
                        "dialogue": "oh.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeStoppingBy2"]
                    },
                    "nodeStoppingBy2":{
                        "dialogue": "Well it\'s nice you stopped in.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeStoppingBy3"]
                    },
                    "nodeStoppingBy3":{
                        "dialogue": "glad to see your doing alright.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeconverge1"]
                    },

                    "nodeconverge1":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },

                    "node3":{
                        "dialogue": "hey wolf! ",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "I brought you the supplies you asked for.  ",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "oh? perfect timing.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "You should put those in the storage room and then wait there.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "I\'ll meet you over there in just a moment. ",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": " I need your help with something else\'s in the storage room. ",
                        "profile":"wolfWink",
                        "textvoice":"lightVoice",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "sounds good. I\'m just happy to help out. ",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "Also I\'m wearing my more revealing maid outfit just like you asked for.",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "I see that. you look adorable dear.",
                        "profile":"wolfHeartEyes",
                        "textvoice":"lightVoice",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "It\'s going to be very important for the little experiment I need your help with.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["node14"]
                    },
                    "node14":{
                        "dialogue": "I have to attend to my lovely bat friend.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["node15"]
                    },
                    "node15":{
                        "dialogue": "See you in a little while.",
                        "profile":"wolfKiss",
                        "textvoice":"lightVoice",
                        "children":["node16"]
                    },
                    "node16":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfKiss",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },
                //smart idea. at the end of the door part of the quest, add flag, then turn wolf into the door npc to trigger the next part of the quest.
                "storageRoomDoor":{
                    "node1":{
                        "dialogue": "wolf\'s cloths are scattered across the floor...",
                        "profile":"wolfCloths",
                        "textvoice":"lightPiano",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "the door is locked from the inside.",
                        "profile":"wolfCloths",
                        "textvoice":"lightPiano",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Ease drop on them?",
                        "profile":"wolfCloths",
                        "textvoice":"lightPiano",
                        "children":["node4","node6"]
                    },
                    "node4":{
                        "dialogue": "...",
                        "profile":"wolfCloths",
                        "textvoice":"lightPiano",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "best to give them their privacy...",
                        "profile":"wolfCloths",
                        "textvoice":"lightPiano",
                        "children":[]
                    },
                    "node6":{
                        "dialogue": "...",
                        "profile":"wolfCloths",
                        "textvoice":"lightPiano",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "you listen closely to the door...",
                        "profile":"wolfCloths",
                        "textvoice":"lightPiano",
                        "children":[]
                    },
                },

                "wolfXLunalyst":{
                    "node1":{
                        "dialogue": "all right I set the supplies over there.",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Is that where you would like them?",
                        "profile":"lunaNeutral",
                        "textvoice":"batChirp",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "yes lunalyst that\'s perfect.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Your such a good boy.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "i am? ",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "yes you are.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "yay!",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "how can I help you next? ",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "what the experiment i\'m going to be helping you with? ",
                        "profile":"lunaEyeRaise",
                        "textvoice":"batChirp",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "well about that. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "There isn\'t an experiment I wanted to do. I just wanted an excuse to get you alone. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "You wanted me alone? But why? ",
                        "profile":"lunaEyeRaise",
                        "textvoice":"batChirp",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "you have been helping me so much lately, and I wanted to reward you.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["node14"]
                    },
                    "node14":{
                        "dialogue": "You\'re always so helpful and sweet.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node15"]
                    },
                    "node15":{
                        "dialogue": "awww you\'re too kind. I just like feeling useful is all.",
                        "profile":"lunaFingerTouch",
                        "textvoice":"batChirp",
                        "children":["node16"]
                    },
                    "node16":{
                        "dialogue": "I know, and you do a great job.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node17"]
                    },
                    "node17":{
                        "dialogue": "Lately I have been, wanting to just hold you.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["node18"]
                    },
                    "node18":{
                        "dialogue": "Can I hold you?",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["node19"]
                    },
                    "node19":{
                        "dialogue": "sure, I wouldn\'t mind spending some time in your arms.",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node20"]
                    },
                    "node20":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node21"]
                    },
                    "node21":{
                        "dialogue": "your so comfy and warm....",
                        "profile":"lunaHearts",
                        "textvoice":"batChirp",
                        "children":["node22"]
                    },
                    "node22":{
                        "dialogue": "I ummmmm......",
                        "profile":"lunaSquish",
                        "textvoice":"batChirp",
                        "children":["node23"]
                    },
                    "node23":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node24"]
                    },
                    "node24":{
                        "dialogue": "ahhhh! ",
                        "profile":"lunaShock1",
                        "textvoice":"batChirp",
                        "children":["node25"]
                    },
                    "node25":{
                        "dialogue": "im sorry...",
                        "profile":"lunaShock2",
                        "textvoice":"batChirp",
                        "children":["node26"]
                    },
                    "node26":{
                        "dialogue": "awww your so cute down there.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node27"]
                    },
                    "node27":{
                        "dialogue": "Perhaps I could help you with that if you wish? ",
                        "profile":"wolfHeartEyes",
                        "textvoice":"lightVoice",
                        "children":["node28"]
                    },
                    "node28":{
                        "dialogue": "ahhhh....",
                        "profile":"lunaShock2",
                        "textvoice":"batChirp",
                        "children":["node29"]
                    },
                    "node29":{
                        "dialogue": "yes Please!",
                        "profile":"lunaSquish",
                        "textvoice":"batChirp",
                        "children":["node30"]
                    },
                    "node30":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node31"]
                    },
                    "node31":{
                        "dialogue": "hmmmm.....",
                        "profile":"lunaSquish",
                        "textvoice":"batChirp",
                        "children":["node32"]
                    },
                    "node32":{
                        "dialogue": "that it... who\'s a good boy?",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node33"]
                    },
                    "node33":{
                        "dialogue": "ahhhhh... I am...",
                        "profile":"lunaHorny",
                        "textvoice":"batChirp",
                        "children":["node34"]
                    },
                    "node34":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["node35"]
                    },
                    "node35":{
                        "dialogue": "you\'re so adorable like this.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["nodeA"]
                    },
                    "nodeA":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"lunaHappy",
                        "textvoice":"batChirp",
                        "children":["nodeB"]
                    },
                    "nodeB":{
                        "dialogue": "that\'s it.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["nodeC"]
                    },
                    "nodeC":{
                        "dialogue": "Now cum for me.",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":["node36"]
                    },
                    "node36":{
                        "dialogue": "mmmhhmmmmahhhhh!",
                        "profile":"lunaClimax",
                        "textvoice":"batChirp",
                        "children":["node37"]
                    },
                    "node37":{
                        "dialogue": "Good boy! ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node38"]
                    },
                    "node38":{
                        "dialogue": "I\'m so proud of you~",
                        "profile":"wolfKiss",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },

                "wolfShop1":{
                    "node1":{
                        "dialogue": "ohh welcome back cutie.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "my shipment arrived, so I how have some extra supplies. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "How can I assist you?  ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk1","node10","node12","nodeHealFull1","nodeHeal1","nodeFirstHeal1"]

                    //who are you dialogue again. 
                    },
                    "nodeAsk1":{
                        "dialogue": "me?",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk2"]
                    },
                    "nodeAsk2":{
                        "dialogue": "My name is wolf and I ended up on Kuko Nui like many others.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk3"]
                    },
                    "nodeAsk3":{
                        "dialogue": "Washing ashore after the ship I was on got recked by the perpetual storm. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk4"]
                    },
                    "nodeAsk4":{
                        "dialogue": "It didn\'t take long for me to be transformed. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk5"]
                    },
                    "nodeAsk5":{
                        "dialogue": "I was enamored by the creatures of this island. You see, I always wanted to have fur and a tail. ",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk6"]
                    },
                    "nodeAsk6":{
                        "dialogue": "Thanks to the curse my dream came true, though it wasn\'t without its risks.",
                        "profile":"wolfConcentrate",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk7"]
                    },
                    "nodeAsk7":{
                        "dialogue": "But it\'s also thanks to the curse that I\'m able to do so much more than just look pretty. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk8"]
                    },
                    "nodeAsk8":{
                        "dialogue": "I have cultivated an ability to use cursed energy to heal others which allowed me to save many people over the years.",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk9"]
                    },
                    "nodeAsk9":{
                        "dialogue": "For now my focus is on researching the curse and understanding it.",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    // shop inventory
                    "node10":{
                        "dialogue": "sure thing. I got some medical supplies.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node11"]
                    },"node11":{
                        "dialogue": "Here\'s what I got.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":[]

                    //leaving dialogue
                    },"node12":{
                        "dialogue": "stay safe out there, and don\'t get in any trouble.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":[]
                    
                        //I'm hurt could you heal me? (but player isnt hurt)
                    },"nodeHealFull1":{
                        "dialogue": "there isn\'t a scratch on you silly.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeHealFull2"]
                    },"nodeHealFull2":{
                        "dialogue": "You dont need to lie if you want a smooch my sweet little cutie",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeHealFull3"]     
                    },"nodeHealFull3":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeHealFull4"]
                    },"nodeHealFull4":{
                        "dialogue": "there we go.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeHealFull5"]
                    },"nodeHealFull5":{
                        "dialogue": "your so adorable.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":[]
                    //can you heal me
                    },"nodeHeal1":{
                        "dialogue": "oh dear.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeHeal2"]
                    },"nodeHeal2":{
                        "dialogue": "don\'t worry I will patch you up. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeHeal3"]
                    },"nodeHeal3":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeHeal4"]
                    },"nodeHeal4":{
                        "dialogue": "there we go.",
                        "profile":"wolfKiss",
                        "textvoice":"lightVoice",
                        "children":["nodeHeal5"]
                    },"nodeHeal5":{
                        "dialogue": "should be all better in no time.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":[]

                    },"nodeFirstHeal1":{
                        "dialogue": " I can heal you up, though I won\'t need a curse iv drip this time.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeFirstHeal2"]
                    },"nodeFirstHeal2":{
                        "dialogue": "just stay still for a moment.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeFirstHeal3"]
                    },"nodeFirstHeal3":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeFirstHeal4"]
                    },"nodeFirstHeal4":{
                        "dialogue": "there we go.",
                        "profile":"wolfKiss",
                        "textvoice":"lightVoice",
                        "children":["nodeFirstHeal5"]
                    },"nodeFirstHeal5":{
                        "dialogue": "should be all better in no time.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":[]

                    }
                },

                "wolfShop2":{
                    "node1":{
                        "dialogue": "what\'s the component I\'m missing?",
                        "profile":"wolfMad",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "After all the research I have done, I\'m still no closer to finding some reversal to the mental alterations...",
                        "profile":"wolfKO",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },"node3":{
                        "dialogue": "oh hello. I\'m just thinking aloud.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "How can I assist you?",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk1","node10","node12","nodeHealFull1","nodeHeal1","nodeFirstHeal1","nodequest1","nodeHelp1","nodeEarly1","nodeComplete1"]

                    //who are you dialogue again. 
                    },
                    "nodeAsk1":{
                        "dialogue": "me?",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk2"]
                    },
                    "nodeAsk2":{
                        "dialogue": "My name is wolf and I ended up on Kuko Nui like many others.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk3"]
                    },
                    "nodeAsk3":{
                        "dialogue": "Washing ashore after the ship I was on got recked by the perpetual storm. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk4"]
                    },
                    "nodeAsk4":{
                        "dialogue": "It didn\'t take long for me to be transformed. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk5"]
                    },
                    "nodeAsk5":{
                        "dialogue": "I was enamored by the creatures of this island. You see, I always wanted to have fur and a tail. ",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk6"]
                    },
                    "nodeAsk6":{
                        "dialogue": "Thanks to the curse my dream came true, though it wasn\'t without its risks.",
                        "profile":"wolfConcentrate",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk7"]
                    },
                    "nodeAsk7":{
                        "dialogue": "But it\'s also thanks to the curse that I\'m able to do so much more than just look pretty. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk8"]
                    },
                    "nodeAsk8":{
                        "dialogue": "I have cultivated an ability to use cursed energy to heal others which allowed me to save many people over the years.",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk9"]
                    },
                    "nodeAsk9":{
                        "dialogue": "For now my focus is on researching the curse and understanding it.",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    // shop inventory
                    "node10":{
                        "dialogue": "sure thing. I got some medical supplies.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node11"]
                    },"node11":{
                        "dialogue": "Here\'s what I got.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":[]

                    //leaving dialogue
                    },"node12":{
                        "dialogue": "stay safe out there, and don\'t get in any trouble.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":[]
                    
                    //I'm hurt could you heal me? (but player isnt hurt)
                    },"nodeHealFull1":{
                        "dialogue": "there isn\'t a scratch on you silly.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeHealFull2"]
                    },"nodeHealFull2":{
                        "dialogue": "You dont need to lie if you want a smooch my sweet little cutie.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeHealFull3"]     
                    },"nodeHealFull3":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeHealFull4"]
                    },"nodeHealFull4":{
                        "dialogue": "there we go.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeHealFull5"]
                    },"nodeHealFull5":{
                        "dialogue": "your so adorable. ",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":[]
                    //can you heal me
                    },"nodeHeal1":{
                        "dialogue": "oh dear.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeHeal2"]
                    },"nodeHeal2":{
                        "dialogue": "don\'t worry I will patch you up. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeHeal3"]
                    },"nodeHeal3":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeHeal4"]
                    },"nodeHeal4":{
                        "dialogue": "there we go.",
                        "profile":"wolfKiss",
                        "textvoice":"lightVoice",
                        "children":["nodeHeal5"]
                    },"nodeHeal5":{
                        "dialogue": "should be all better in no time.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":[]

                    },"nodeFirstHeal1":{
                        "dialogue": " I can heal you up, though I won\'t need a curse iv drip this time.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeFirstHeal2"]
                    },"nodeFirstHeal2":{
                        "dialogue": "just stay still for a moment.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeFirstHeal3"]
                    },"nodeFirstHeal3":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeFirstHeal4"]
                    },"nodeFirstHeal4":{
                        "dialogue": "there we go.",
                        "profile":"wolfKiss",
                        "textvoice":"lightVoice",
                        "children":["nodeFirstHeal5"]
                    },"nodeFirstHeal5":{
                        "dialogue": "should be all better in no time.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":[]

                    }
                    //asking about reversal
                    ,"nodequest1":{
                        "dialogue": "hmmmm well, since your asking there is one lead I have.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodequest2"]
                    },"nodequest2":{
                        "dialogue": "I need a sample of a mushroom cursed thats in the cave east of here.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodequest3"]
                    },"nodequest3":{
                        "dialogue": "they glow purple like cursed energy and shake spores at you when get to close. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodequest4"]
                    },"nodequest4":{
                        "dialogue": "I tried to have someone else fetch me a sample but, they always seemed slip away through their mycelium network.",
                        "profile":"wolfConcentrate",
                        "textvoice":"lightVoice",
                        "children":["nodequest5"]
                    },"nodequest5":{
                        "dialogue": "I have a theory about them, but I\'m still in the process of writing a new book about it.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodequest6"]
                    },"nodequest6":{
                        "dialogue": "anyway there\'s also some shadows in that cave which are quite dangerous.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodequest7"]
                    },"nodequest7":{
                        "dialogue": "I wouldn\'t feel comfortable sending you out there without some supplies. ",
                        "profile":"wolfConcentrate",
                        "textvoice":"lightVoice",
                        "children":["nodequest8"]
                    },"nodequest8":{
                        "dialogue": "who knows what the mushrooms might do if you attack all of them. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodequest9"]
                    },"nodequest9":{
                        "dialogue": "it could cause the mycelium network to have a massive defensive response.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodequest10"]
                    },"nodequest10":{
                        "dialogue": "you should take these if your serious about getting that sample for me. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodequest11"]
                    },"nodequest11":{
                        "dialogue": "please stay safe, and try not to get cursed.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":[]
                    }
                    //player is lost and needs info again. 
                    ,"nodeHelp1":{
                        "dialogue": "oh you forgot?",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeHelp2"]
                    },"nodeHelp2":{
                        "dialogue": "I need a sample of a mushroom cursed thats in the cave to the east. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeHelp3"]
                    },"nodeHelp3":{
                        "dialogue": "they glow purple like cursed energy and shake spores at you when get too close. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeHelp4"]
                    },"nodeHelp4":{
                        "dialogue": "you should try attacking them all. and then follow where they go. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeHelp5"]
                    },"nodeHelp5":{
                        "dialogue": "it could cause the mycelium network to have a massive defensive response.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeHelp6"]
                    },"nodeHelp6":{
                        "dialogue": "likely giving you the opertunity to get that sample for me.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["nodeHelp7"]
                    },"nodeHelp7":{
                        "dialogue": "please be careful and don\'t get eaten or cursed. ",
                        "profile":"wolfKO",
                        "textvoice":"lightVoice",
                        "children":[]
                    }
                    //if the player gets the mycelium star early
                    ,"nodeEarly1":{
                        "dialogue": "thats...",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeEarly2"]
                    },"nodeEarly2":{
                        "dialogue": "oh! thats a sample of those purple mushroom cursed!",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["nodeEarly3"]
                    },"nodeEarly3":{
                        "dialogue": "I was looking for someone get a sample for me so I could continue my research, but it seems you beat me to it. ",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["nodeConverge1"]

                    // if player has quest flag and has item in there inventory.
                    },"nodeComplete1":{
                        "dialogue": "yes!",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["nodeComplete2"]
                    },"nodeComplete2":{
                        "dialogue": "That\'s exactly what I\'m looking for.",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":["nodeConverge1"]

                    //player choices (sure) (I want a reward for it.)
                    },"nodeConverge1":{
                        "dialogue": "Give it here so I can examine it.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeSure1","nodeReward1"]
                    },

                    //sure option
                    "nodeSure1":{
                        "dialogue": "Thank you dear.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeSure2"]
                    },"nodeSure2":{
                        "dialogue": "Here\'s a little bit of shell for a job well done.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeSure3"]
                    },"nodeSure3":{
                        "dialogue": "I\'m sure getting this was quite dangerous.",
                        "profile":"wolfConcentrate",
                        "textvoice":"lightVoice",
                        "children":["wolfHasSample1"]
                    }

                    //i want a reward for it.
                    ,"nodeReward1":{
                        "dialogue": "oh?",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeReward2"]

                        //player choice (some shell would be nice.) (How about I get a feel?)
                    },"nodeReward2":{
                        "dialogue": "what would you like for a reward?",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeReward3","vore1"]
                    }

                    //(some shell would be nice.) branches back to tf scene route.

                    ,"nodeReward3":{
                        "dialogue": "fair enough. I\'m sure getting it was dangerous.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeReward4"]
                    },"nodeReward4":{
                        "dialogue": "I was already planning to pay you for it regardless so here you go.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["wolfHasSample1"]
                    },

                    //(How about I get a feel?)
                    "vore1":{
                        "dialogue": "Mh....?",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["vore2"]
                    },"vore2":{
                        "dialogue": "I see you\'re one of \"those\" kind of helpers. ",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore3"]
                    },"vore3":{
                        "dialogue": "ahhhh.....",
                        "profile":"wolfKO",
                        "textvoice":"lightVoice",
                        "children":["vore4"]
                    },"vore4":{
                        "dialogue": "well it cant be helped. By all means, help yourself.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore5"]
                    },"vore5":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore6"]
                    },"vore6":{
                        "dialogue": "Naughty, naughty...",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":["vore7"]
                    },"vore7":{
                        "dialogue": "has your mother never told you its very rude to ask such things to a lady?",
                        "profile":"wolfMad",
                        "textvoice":"lightVoice",
                        "children":["voreA"]
                    },"voreA":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore8"]
                    },"vore8":{
                        "dialogue": "I\'m thinking that adding you to the source of your lust will help you learn to be polite. ",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore9"]
                    },"vore9":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore10"]
                    },"vore10":{
                        "dialogue": "Mhhhh~ this is always the best part~ ",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore11"]
                    },"vore11":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore12"]
                    },"vore12":{
                        "dialogue": "Ahhhh....",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["vore13"]
                    },"vore13":{
                        "dialogue": "this feels perfect...",
                        "profile":"wolfHeartEyes",
                        "textvoice":"lightVoice",
                        "children":["vore14"]
                    },"vore14":{
                        "dialogue": "gosh I\'m going to need a new pair of pants because of you.",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["vore15"]
                    },"vore15":{
                        "dialogue": "Well then better get comfy. ",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["vore16"]
                    },"vore16":{
                        "dialogue": "you\'ll be staying for a veeeery long time.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //convergence of quest.
                     "wolfHasSample1":{
                        "dialogue": "Now lets get a good look at this sample you brought me.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["wolfHasSample2"]
                    },
                    "wolfHasSample2":{
                        "dialogue": "hmmmmmmm........",
                        "profile":"wolfLookDown",
                        "textvoice":"lightVoice",
                        "children":["wolfHasSample3"]
                    },
                    "wolfHasSample3":{
                        "dialogue": "OH?",
                        "profile":"wolfShock1",
                        "textvoice":"lightVoice",
                        "children":["wolfHasSample4"]
                    },
                    "wolfHasSample4":{
                        "dialogue": "This isn't exactly what I was expecting....",
                        "profile":"wolfShock2",
                        "textvoice":"lightVoice",
                        "children":["wolfHasSample5"]
                    },
                    "wolfHasSample5":{
                        "dialogue": "this is just like...",
                        "profile":"wolfLookLeft",
                        "textvoice":"lightVoice",
                        "children":["wolfHasSample6"]
                    },
                    "wolfHasSample6":{
                        "dialogue": "oh! um... ",
                        "profile":"wolfConcentrate",
                        "textvoice":"lightVoice",
                        "children":["wolfHasSample7"]
                    },
                    "wolfHasSample7":{
                        "dialogue": "well that part isn't important. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["wolfHasSample8"]
                    },
                    "wolfHasSample8":{
                        "dialogue": "give me some time to tinker with this sample. ",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["wolfHasSample9"]
                    },
                    "wolfHasSample9":{
                        "dialogue": "see you in a little while dear. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":[]
                    },


                },

                "wolfBreastVoreDream":{
                    "node1":{
                        "dialogue": "Thanks for bringing me the sample.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },

                    "node2":{
                        "dialogue": "what do you want for it?",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["node3","vore1"]
                    },

                    //vore scene as usual.
                    "vore1":{
                        "dialogue": "Mh....?",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["vore2"]
                    },"vore2":{
                        "dialogue": "I see you\'re one of \"those\" kind of helpers. ",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore3"]
                    },"vore3":{
                        "dialogue": "ahhhh.....",
                        "profile":"wolfKO",
                        "textvoice":"lightVoice",
                        "children":["vore4"]
                    },"vore4":{
                        "dialogue": "well it cant be helped. By all means, help yourself.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore5"]
                    },"vore5":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore6"]
                    },"vore6":{
                        "dialogue": "Naughty, naughty...",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":["vore7"]
                    },"vore7":{
                        "dialogue": "has your mother never told you its very rude to ask such things to a lady?",
                        "profile":"wolfMad",
                        "textvoice":"lightVoice",
                        "children":["voreA"]
                    },"voreA":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore8"]
                    },"vore8":{
                        "dialogue": "I\'m thinking that adding you to the source of your lust will help you learn to be polite. ",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore9"]
                    },"vore9":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore10"]
                    },"vore10":{
                        "dialogue": "Mhhhh~ this is always the best part~ ",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore11"]
                    },"vore11":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["vore12"]
                    },"vore12":{
                        "dialogue": "Ahhhh....",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["vore13"]
                    },"vore13":{
                        "dialogue": "this feels perfect...",
                        "profile":"wolfHeartEyes",
                        "textvoice":"lightVoice",
                        "children":["vore14"]
                    },"vore14":{
                        "dialogue": "gosh I\'m going to need a new pair of pants because of you.",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["vore15"]
                    },"vore15":{
                        "dialogue": "Well then better get comfy. ",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["vore16"]
                    },"vore16":{
                        "dialogue": "you\'ll be staying for a veeeery long time.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //you already paid me.
                    "node3":{
                        "dialogue": "ohhh right.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "thank you dear.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },

                "wolfComeBackLater":{
                    "node1":{
                        "dialogue": "Hey dear. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Give me some time to tinker with this sample. ",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "see you in a little while. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },

                "deaughsRoomDoor":{
                    "node1":{
                        "dialogue": "It wont open...",
                        "profile":"blank",
                        "textvoice":"lightPiano",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "wolf\'s seems to have locked the door...",
                        "profile":"blank",
                        "textvoice":"lightPiano",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Ease drop on her?",
                        "profile":"blank",
                        "textvoice":"lightPiano",
                        "children":["node4","node6"]
                    },
                    "node4":{
                        "dialogue": "...",
                        "profile":"blank",
                        "textvoice":"lightPiano",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "best to give her some privacy...",
                        "profile":"blank",
                        "textvoice":"lightPiano",
                        "children":[]
                    },
                    "node6":{
                        "dialogue": "...",
                        "profile":"blank",
                        "textvoice":"lightPiano",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "you listen closely to the door...",
                        "profile":"blank",
                        "textvoice":"lightPiano",
                        "children":[]
                    },
                },

                "wolfSecretCutscene":{
                    "node1":{
                        "dialogue": "It really is another cursed without a mark... ",
                        "profile":"wolfShock2",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "There\'s no way they just showed up THERE of all places when the seals start to weaken.",
                        "profile":"wolfAnnoyed",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Oh Ciracle.... ",
                        "profile":"wolfKO",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "We might be running out of time faster than we thought. ",
                        "profile":"wolfConcentrate",
                        "textvoice":"lightVoice",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "But this sample, and the power coming off it... ",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "Maybe I could subsume it...",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "It\'s a part of me now... my womb? ",
                        "profile":"wolfConfused",
                        "textvoice":"lightVoice",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "Gosh... I feel so horny...",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "I can\'t stop thinking about that helpful human...",
                        "profile":"wolfHeartEyes",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },

                "wolfShop3":{
                    "node1":{
                        "dialogue": "oh! hello dear.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "how can I help my new adorable helper?",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk1","node10","node12","nodeHeal1","sampleDialogue1","sampleRepeatYes1","nodeHealFull1","nodeFirstHeal1"]
                    },

                    //who are you dialogue again. modify this to reflect the player helping her, and forgetting about her.
                    "nodeAsk1":{
                        "dialogue": "Forget about me dear? well...",
                        "profile":"wolfAnnoyed",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk2"]
                    },
                    "nodeAsk2":{
                        "dialogue": "My name is wolf and I ended up on Kuko Nui like many others.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk3"]
                    },
                    "nodeAsk3":{
                        "dialogue": "Washing ashore after the ship I was on got recked by the perpetual storm. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk4"]
                    },
                    "nodeAsk4":{
                        "dialogue": "It didn\'t take long for me to be transformed. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk5"]
                    },
                    "nodeAsk5":{
                        "dialogue": "I was enamored by the creatures of this island. You see, I always wanted to have fur and a tail. ",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk6"]
                    },
                    "nodeAsk6":{
                        "dialogue": "Thanks to the curse my dream came true, though it wasn\'t without its risks.",
                        "profile":"wolfConcentrate",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk7"]
                    },
                    "nodeAsk7":{
                        "dialogue": "But it\'s also thanks to the curse that I\'m able to do so much more than just look pretty. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk8"]
                    },
                    "nodeAsk8":{
                        "dialogue": "I have cultivated an ability to use cursed energy to heal others which allowed me to save many people over the years.",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["nodeAsk9"]
                    },
                    "nodeAsk9":{
                        "dialogue": "For now my focus is on researching the curse and understanding it.",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    // shop inventory
                    "node10":{
                        "dialogue": "sure thing. I got some medical supplies.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node11"]
                    },"node11":{
                        "dialogue": "Here\'s what I got.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":[]

                    //leaving dialogue
                    },"node12":{
                        "dialogue": "stay safe out there, and don\'t get in any trouble.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":[]
                    
                        
                    },
                    //I'm hurt could you heal me? (but player isnt hurt)
                    "nodeHealFull1":{
                        "dialogue": "there isn\'t a scratch on you silly.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeHealFull2"]
                    },"nodeHealFull2":{
                        "dialogue": "You dont need to lie if you want a smooch my sweet little cutie.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeHealFull3"]     
                    },"nodeHealFull3":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeHealFull4"]
                    },"nodeHealFull4":{
                        "dialogue": "there we go.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeHealFull5"]
                    },"nodeHealFull5":{
                        "dialogue": "your so adorable. ",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":[]
                    //can you heal me
                    },"nodeHeal1":{
                        "dialogue": "oh dear.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeHeal2"]
                    },"nodeHeal2":{
                        "dialogue": "don\'t worry I will patch you up. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeHeal3"]
                    },"nodeHeal3":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeHeal4"]
                    },"nodeHeal4":{
                        "dialogue": "there we go.",
                        "profile":"wolfKiss",
                        "textvoice":"lightVoice",
                        "children":["nodeHeal5"]
                    },"nodeHeal5":{
                        "dialogue": "should be all better in no time.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":[]

                    },"nodeFirstHeal1":{
                        "dialogue": " I can heal you up, though I won\'t need a curse iv drip this time.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["nodeFirstHeal2"]
                    },"nodeFirstHeal2":{
                        "dialogue": "just stay still for a moment.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["nodeFirstHeal3"]
                    },"nodeFirstHeal3":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["nodeFirstHeal4"]
                    },"nodeFirstHeal4":{
                        "dialogue": "there we go.",
                        "profile":"wolfKiss",
                        "textvoice":"lightVoice",
                        "children":["nodeFirstHeal5"]
                    },"nodeFirstHeal5":{
                        "dialogue": "should be all better in no time.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":[]

                    //Any luck with that sample? 
                    },"sampleDialogue1":{
                        "dialogue": "oh that sample you got me?",
                        "profile":"wolfConfused",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogue2"]
                    },"sampleDialogue2":{
                        "dialogue": "Well I can\'t state enough how thankful I am that you got it for me.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogue3"]
                    },"sampleDialogue3":{
                        "dialogue": "As for it helping me reverse the mental alterations of the Curse, well I have no clue to be honest with you.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogue4"]
                    },"sampleDialogue4":{
                        "dialogue": "The goal was to find something that I could use to improve my body.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogue5"]
                    },"sampleDialogue5":{
                        "dialogue": "You see some cursed have the ability to alter and even overwrite the curse mark of other cursed. ",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogue6"]
                    },"sampleDialogue6":{
                        "dialogue": "I think the sample you gave me was the thing I needed to achieve that. ",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogue7"]
                    },"sampleDialogue7":{
                        "dialogue": "But even if I can edit other cursed, that\'s no guarantee I can revert the mental alterations, or even safely pass on my curse mark. ",
                        "profile":"wolfConcentrate",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogue8"]
                    },"sampleDialogue8":{
                        "dialogue": "This is a huge step forward in my research!",
                        "profile":"wolfStarEyes",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogueA"]
                    },"sampleDialogueA":{
                        "dialogue": "I know I already paid you for it but...",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogue9"]
                    },"sampleDialogue9":{
                        "dialogue": "well I want to reward you a little more. ",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogue10"]
                    },"sampleDialogue10":{
                        "dialogue": "You\'re just so adorable, and I would love to have some fun with you.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogue11"]
                    },"sampleDialogue11":{
                        "dialogue": "Promise I won\'t curse you,",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogue12"]
                    },"sampleDialogue12":{
                        "dialogue": "unless you want me to test out our little theory. ",
                        "profile":"wolfWink",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogueYes1","sampleDialogueNo1"]
                    }

                    //branch in dialogue of player saying yes or no.

                    //yes / i want have fun with you.
                    //repeat smex, and also if the player says no on first ask.

                    ,"sampleDialogueYes1":{
                        "dialogue": "perfect.",
                        "profile":"wolfHeartEyes",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogueYes2"]
                    },"sampleDialogueYes2":{
                        "dialogue": "Now get over here.",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":[]
                    }

                    // no.
                    ,"sampleDialogueNo1":{
                        "dialogue": "awwww.....",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogueNo2"]
                    },"sampleDialogueNo2":{
                        "dialogue": "well thats alright dear.",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["sampleDialogueNo3"]
                    },"sampleDialogueNo3":{
                        "dialogue": "just let me know if you change your mind. ",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":[]
                    }

                    //this option replaces the one above if the player has already had fun with wolf
                    //Want to have some fun?
                    ,"sampleRepeatYes1":{
                        "dialogue": "I would love to dear.",
                        "profile":"wolfHeartEyes",
                        "textvoice":"lightVoice",
                        "children":["sampleRepeatYes2"]
                    },"sampleRepeatYes2":{
                        "dialogue": "Now get over here.",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":[]
                    }

                    
                    
                },

                "WolfdreamSmexAndTF":{
                    "node1":{
                        "dialogue": "hey dear.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "what is up?",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["sampleRepeatYes1","node3"]
                    },

                    //yes
                    "sampleRepeatYes1":{
                        "dialogue": "I would love to dear.",
                        "profile":"wolfHeartEyes",
                        "textvoice":"lightVoice",
                        "children":["sampleRepeatYes2"]
                    },"sampleRepeatYes2":{
                        "dialogue": "Now get over here.",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                    //no
                    "node3":{
                        "dialogue": "oh ok.",
                        "profile":"wolfKissing1",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "your adorable.",
                        "profile":"wolfKissing1",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },

                "smexSceneMale":{
                    //1
                    "node1":{
                        "dialogue": "mmmhhhhh.....",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    //1Faster
                    "node2":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },
                    //2
                    "node3":{
                        "dialogue": "Ahhhh...",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["nodeA"]
                    },
                    "nodeA":{
                        "dialogue": "you feel so good....",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    //3
                    "node4":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["nodeB"]
                    },
                    //5
                    "nodeB":{
                        "dialogue": "ohhh...",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "im getting close dear...",
                        "profile":"wolfConcentrate",
                        "textvoice":"lightVoice",
                        "children":["node6"]
                    },
                    //finishing
                    "node6":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["nodeC"]
                    },
                    "nodeC":{
                        "dialogue": "ahhhhh....",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "Did my new helper enjoy themselves?",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node8", "node10"]
                    },
                    //Thank you this was great.
                    "node8":{
                        "dialogue": "I\'m glad dear.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "I'm happy to do this again any time you like.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                    //I want to test your theory.
                    "node10":{
                        "dialogue": "are you sure?",
                        "profile":"wolfShock1",
                        "textvoice":"lightVoice",
                        "children":["node11"]
                    },
                    //I want to test your theory.
                    "node11":{
                        "dialogue": "There\'s no guarantee you will still be you after the process is done.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["node12","node14"]
                    },
                    //Player choices(yes I’m sure.)( on second though…)
                    //Player choices(yes I’m sure.)
                    "node12":{
                        "dialogue": "Alright dear. lets do it then.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "No matter what happens I promise I\'ll take care of you.",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                    "node14":{
                        "dialogue": "That\'s aright dear. I understand your hesitancy.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node15"]
                    },
                    "node15":{
                        "dialogue": "Still this was lovely.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                },

                "smexSceneFemale":{
                    //1
                    "node1":{
                        "dialogue": "Ahhhh...",
                        "profile":"wolfKissing1",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    //1to2
                    "node2":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },
                    //2
                    "node3":{
                        "dialogue": "mmmhhhhh.....",
                        "profile":"wolfKissing2",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    //2 to 3
                    "node4":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["nodeB"]
                    },
                    //3
                    "nodeB":{
                        "dialogue": "ohhhmmm...",
                        "profile":"wolfKissing3",
                        "textvoice":"lightVoice",
                        "children":["node6"]
                    },
                    //finishing
                    "node6":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["nodeC"]
                    },
                    "nodeC":{
                        "dialogue": "ahhhhh....",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "Did my new helper enjoy themselves?",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node8", "node10"]
                    },
                    //Thank you this was great.
                    "node8":{
                        "dialogue": "I\'m glad dear.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "I'm happy to do this again any time you like.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                    //I want to test your theory.
                    "node10":{
                        "dialogue": "are you sure?",
                        "profile":"wolfShock1",
                        "textvoice":"lightVoice",
                        "children":["node11"]
                    },
                    //I want to test your theory.
                    "node11":{
                        "dialogue": "There\'s no guarantee you will still be you after the process is done.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["node12","node14"]
                    },
                    //Player choices(yes I’m sure.)( on second though…)
                    //Player choices(yes I’m sure.)
                    "node12":{
                        "dialogue": "Alright dear. lets do it then.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "No matter what happens I promise I\'ll take care of you.",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                    "node14":{
                        "dialogue": "That\'s aright dear. I understand your hesitancy.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node15"]
                    },
                    "node15":{
                        "dialogue": "Still this was lovely.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },

                },

                "unbirthTFScene":{
                    //1
                    "node1":{
                        "dialogue": "Mmmmmhhhhhh...",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Time to tuck you away.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfKissing1",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Aahhh...",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "Right where you belong.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "Don\'t be alarmed.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "Melting you down is just the first step. ",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfKissing1",
                        "textvoice":"lightVoice",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "This is going to take a while.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node10"]
                    },
                    "node10":{
                        "dialogue": "I\'m going to enjoy every second.",
                        "profile":"wolfHeartEyes",
                        "textvoice":"lightVoice",
                        "children":["node11"]
                    },
                    "node11":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfKissing1",
                        "textvoice":"lightVoice",
                        "children":["node12"]
                    },
                    "node12":{
                        "dialogue": "you\'re nothing but goo now...",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node13"]
                    },
                    "node13":{
                        "dialogue": "I wonder if you can hear me like that?",
                        "profile":"wolfConfused",
                        "textvoice":"lightVoice",
                        "children":["node14"]
                    },
                    "node14":{
                        "dialogue": "Not that it matters.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node15"]
                    },
                    "node15":{
                        "dialogue": "It\'s times to give you my gift.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["node16"]
                    },
                    "node16":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfKissing1",
                        "textvoice":"lightVoice",
                        "children":["node17"]
                    },
                    "node17":{
                        "dialogue": "Mmmmmhhhhhh...",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node18"]
                    },
                    "node18":{
                        "dialogue": "Aaaahhhh.....",
                        "profile":"wolfConcentrate",
                        "textvoice":"lightVoice",
                        "children":["node19"]
                    },
                    "node19":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfKissing1",
                        "textvoice":"lightVoice",
                        "children":["node20"]
                    },
                    "node20":{
                        "dialogue": "That felt soo gooooood!",
                        "profile":"wolfHeartEyes",
                        "textvoice":"lightVoice",
                        "children":["node21"]
                    },
                    "node21":{
                        "dialogue": "As much as I would love to keep you in my belly, it\'s time to reform you.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node22"]
                    },
                    "node22":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfKissing1",
                        "textvoice":"lightVoice",
                        "children":["node23"]
                    },
                    "node23":{
                        "dialogue": "I feel you squirming.",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node24"]
                    },
                    "node24":{
                        "dialogue": "*HIDETEXT*",
                        "profile":"wolfKissing1",
                        "textvoice":"lightVoice",
                        "children":["node25"]
                    },
                    "node25":{
                        "dialogue": "Ooohhhh...",
                        "profile":"wolfHeartEyes",
                        "textvoice":"lightVoice",
                        "children":["node26"]
                    },
                    "node26":{
                        "dialogue": "That was euphoric but...",
                        "profile":"wolfPant",
                        "textvoice":"lightVoice",
                        "children":["node27"]
                    },
                    "node27":{
                        "dialogue": "Are you still you?",
                        "profile":"wolfConfused",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },

                "wolfHalloween1":{

                    "node1":{
                        "dialogue": "Hi there! my names wolf.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "You must be new to the island.",
                        "profile":"wolfHappy2",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },"node3":{
                        "dialogue": "well....",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "Happy Halloween!",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "here, have some candy.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "Come back next year and I'll make a better batch~",
                        "profile":"wolfSmirk2",
                        "textvoice":"lightVoice",
                        "children":[]
                    },
                },

                "wolfHalloween2":{

                    "node1":{
                        "dialogue": "Oh hello again. ",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "Don't mind me, I'm just doing some scouting.",
                        "profile":"wolfNeutral",
                        "textvoice":"lightVoice",
                        "children":["node3"]
                    },"node3":{
                        "dialogue": "Hopefully next year we will have a fun little party if I find a good spot.",
                        "profile":"wolfSmirk1",
                        "textvoice":"lightVoice",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "For now hang in there.",
                        "profile":"wolfHappy1",
                        "textvoice":"lightVoice",
                        "children":["node5"]
                    },"node5":{
                        "dialogue": "I'm sure I'll see you again sometime soon. ",
                        "profile":"wolfKiss",
                        "textvoice":"lightVoice",
                        "children":[]
                    }
                }



                
                    
            }
        },

        "gameover":{

            "eaten":{
                "default":{
                    "node1":{
                        "dialogue": "You were eaten, but I have no clue what ate you or how it happened x3.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "tiger_female_vore":{
                    "node1":{
                        "dialogue": "Kuko Nui is inhabited by quite a few dangerous predators, so perhaps some caution would have helped you survive. For you, however, there will never be a second chance. The tiger ambushed you and quickly devoured you with all the skill youd expect from such a predator. The tiger's powerful stomach quickly churned you into a nutritious stew like the weak meal you were. The good news is, the tiger enjoyed you very much. In fact, she thought you were grrrrrrrrrreat!",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "tiger_male_vore":{
                    "node1":{
                        "dialogue": "Kuko Nui is inhabited by quite a few dangerous predators, so perhaps some caution would have helped you survive. For you, however, there will never be a second chance. The tiger ambushed you and quickly devoured you with all the skill youd expect from such a predator. The tiger's powerful stomach quickly churned you into a nutritious stew like the weak meal you were. As your body melted, you could feel yourself being absorbed into the tiger's body. The rest of your existence will be spent as padding on the tiger. At least on the bright side, when the tiger pleaures himself, you feel it too.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "bat_male_vore":{
                    "node1":{
                        "dialogue": "A swooshing sound was all that announced your fate. You were caught unaware, and swiftly ended up stuffed into a bats bowels. You couldnt even scream within the warm, smothering chamber, and instead you simply whimpered. Within a few minutes, your body was mere liquid within the bats intestines. Ultimately, your life came to a end, your entire existence only remembered as ass fat.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "bat_female_vore":{
                    "node1":{
                        "dialogue": "A swooshing sound was all that announced your fate. You were caught unaware, and swiftly ended up stuffed into a bats bowels. You couldnt even scream within the warm, smothering chamber, and instead you simply whimpered. Within a few minutes, your body was mere liquid within the bats intestines. Ultimately, your life came to a end, your entire existence only remembered as ass fat.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "blueSlime_hs_vore":{
                    "node1":{
                        "dialogue": "The face should have been a dead give away that this slime was different. As it latched on to your face, you struggled to break free. Once you were exausted, it coated your body with its slime.  Now you were under its control. It enjoyed playing with you until you climaxed.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "blueSlime_female_hm_vore":{
                    "node1":{
                        "dialogue": "You where caught off guard, the strength of the slime overpowered you. Helpless to stop it, the slime engulfed you with their chest. enjoying playing with you, it squished you into her stomache, then moved you to her now engorged breasts. Moving you between the now massive sacks of soft slime. Once she had her fun, you where absorbed into her body. Now you will spend the rest of your days padding out the breasts of a engorged slime girl.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "blueSlime_male_hm_vore":{
                    "node1":{
                        "dialogue": "You where caught off guard, the strength of the slime overpowered you. Helpless to stop it, the slime engulfed you with their engorged penis. Quickly squeezing you through its urethra and into its large balls. as the slime began to pleasure itself, you felt your body throbbing with pleasure as you melted. When the slime climaxed you could feel what little of you was left rise quickly out the slimes massive cock. Only to be swallowed and reabsorbed. Now you will spend the rest of your days as slimey pudge on this engorged slime boy. ",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "mimic_male_vore":{
                    "node1":{
                        "dialogue": "Greed. A five-letter word that can spell doom for even the most seasoned of adventurers, and you were far from seasoned. A single moment of greed was all it took for you to cause your own doom. Your last thoughts as your body melted in the guts of the mimic were of regret. All the treasure in the world couldn\'t save you now. Your death was simply an open-and-shut case.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "mimic_female_vore":{
                    "node1":{
                        "dialogue": "Greed. A five-letter word that can spell doom for even the most seasoned of adventurers, and you were far from seasoned. A single moment of greed was all it took for you to cause your own doom. Your last thoughts as your body melted in the guts of the mimic were of regret. All the treasure in the world couldn\'t save you now. Your death was simply an open-and-shut case.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "whiteCat_female_vore":{
                    "node1":{
                        "dialogue": "Your short-lived adventure has come to an unfortunate, though not undeserved, end. You were quickly overpowered by an angry feline, forcefully shoved into its ravenous rear. Your exploratory trip into a cat\'s bowels was one-way trip to an eternity as cat pudge, though it seems that your soul is going to stay around for a while. It turns out you'really are a girl kisser, or at least, you\'re part of one.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "whiteCat_male_vore":{
                    "node1":{
                        "dialogue": "Your short-lived adventure has come to an unfortunate, though not undeserved, end. You were quickly overpowered by an angry feline, forcefully shoved into its ravenous rear. Your exploratory trip into a cat\'s bowels was one-way trip to an eternity as cat pudge, though it seems that your soul is going to stay around for a while. It turns out you'really are a boy kisser, or at least, you\'re part of one.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "shadow_curse_vore":{
                    "node1":{
                        "dialogue": "The darkness of the cave didn't dicourage you at all from entering. As you stubbled around, something grabbed the lower half of your body. Pulling you partially into the floor this creature began to suck you in. Despite your best efforts to struggle free, it tired you out, and sucked you completely inside is dark body. As you wiggled you could feel the shadow restrain you, with tendrils of black shadow. More tendrils formed with the intent of filling your body with some unknown substance. As it began to pump your body full, you could feel your chest become heavier, and your genitalia swell. once it had spread its self completely through your body, it was finally able to fully absorb you into its form. Now that you became one with the shadow, it began to pleasure itself... ",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "rabbit_male_vore":{
                    "node1":{
                        "dialogue": "Your smell was irresistible to them... Overcome by their hunger, the rabbit chased you down. Before you could react it shoved you to the ground. Stunned by the impact, you couldnt get up fast enough. In a moment the rabbit was already swallowing you whole. You were being squished both by the walls of the rabbits stomach, as well as the weight of the rabbit's body. You struggled and gradually lost your strength until you were completely subdued and digested. You could feel yourself melt and be absorbed into the rabbit's form, causing the rabbit to grow a size larger. With the rabbit's new strength and size it happily dominates other rabbits. Pleasure overwelms you as the rabbits fornicate...",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "rabbit_female_vore":{
                    "node1":{
                        "dialogue": "Your smell was irresistible to them... Overcome by their hunger, the rabbit chased you down. Before you could react it shoved you to the ground. Stunned by the impact, you couldnt get up fast enough. In a moment the rabbit was already swallowing you whole. You were being squished both by the walls of the rabbits stomach, as well as the weight of the rabbit's body. You struggled and gradually lost your strength until you were completely subdued and digested. You could feel yourself melt and be absorbed into the rabbit's form, causing the rabbit to grow a size larger. With the rabbit's new strength and size it happily dominates other rabbits. Pleasure overwelms you...",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "vivian_vore_1":{
                    "node1":{
                        "dialogue": "You knew the risks of playing with a hungry wolf girl. As soon as you opened the wrong chest, your fate was sealed. Vivian swiftly swallowed you up with ease. She enjoyed her newest meal as you struggled and squirmed all the way into her belly. There was little time to get comfortable, as Vivian's stomach made quick work of you. Before long, your form melted in with the stomach acids completely, and began to be absorbed into the wolf girl\'s body. All that remains of you is your clothing that is now being stretched out by Vivian, and the wolf pudge that you've become.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "vivian_vore_2":{
                    "node1":{
                        "dialogue": "You were warned. You were told that this would happen if you didn\'t knock right. And yet you still messed up. As you slide down the hungry wolf girl\'s throat, you can\'t even remember if you forgot the code or if you intentionally made a mistake. Either way, your adventure ends here, now as belly fat for Vivian.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
				"matangoRoot_female_unbirth":{
                    "node1":{
                        "dialogue": "In a moment, you found yourself facing first against the giant's vagina. Your body slid gracefully inside her enlarged belly. For as much as you struggled against the rhythmic movements of her body it was not enough to escape her womb. You could feel your body quickly melting into her fluids. Before you knew it, your body was turned into her climax. What was left of you was released in a big wave and left on the ground. Strangely you could still feel yourself to some degree in this state. Eventually you learned how to control your new body. spreading through the ground and sprouting as a new mycelium network should.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "matangoRoot_female_absorb":{
                    "node1":{
                        "dialogue": "you strayed too close to the giant. Taking advantage of the distance, two massive hands grabbed you, lifting your body up to her massive belly. In a moment, your arms and legs were restrained inside her body, as your head was being squished by her massive breasts. Your attempts to struggle where in vain, as she pulled you deeper into her. Completely at her mercy you gave into her desire. Feeling snug and comfy as you both began to pleasure each other. Your body fusing into hers as she played with your genitals, You both came in unison. Feeling tired from the struggle, you relaxed and fell asleep as she fully absorbed you. looking quite pleased with herself, you spend the rest of your days as big matango pudge.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "matangoRoot_female_oral":{
                    "node1":{
                        "dialogue": "You were knocked down by the giant. Before you could get up, one of her hands slipped around your body. Despite your best effort to squirm free, the massive hand carried you up and into the giants' waiting mouth. Slipping down her throat and into her engorged belly. As you struggled to escape the warm chambers of her tummy, you began to tire out. Eventually giving in and letting her body absorb you completely. Feeling your body quickly becoming one with her massive rear. You thought that this was the end. Becoming just pudge for the rest of your existence. But fortunately or unfortunately for you, she enjoyed your company. Your apart from her now in the most literal sense. Occasionally she gives you form through her strange mycelium body to play with you. You're bonded to her in body and spirit, unable to resist her urges. Though it's not really so bad. After all the pleasure you two share is quite immense. Even if your just her toy, it feels nice to be apart of a creature much greater than yourself. ",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "matangoRoot_male_anal":{
                    "node1":{
                        "dialogue": "You were not cautious. A large hand was quick to shove you in into the matangos anus. Sliding gracefully inside the warm, gooey chamber, you struggled with all your might. Pressing against the warm tight chamber was a challenge. But eventually you tired out. your body melted and was absorbed. Causing him to climax like he never had before. You thought that this was the end. Becoming just pudge for the rest of your existence. But fortunately or unfortunately for you, he enjoyed your company. Your apart of him now in the most literal sense. Occasionally he gives you form through his strange mycelium body to play with you. You're bonded to him in body and spirit, unable to resist his urges. Though it's not really so bad. After all the pleasure you two share is quite immense. Even if your just his toy, it feels nice to be apart of a creature much greater than yourself. ",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                 "matangoRoot_male_absorb":{
                    "node1":{
                        "dialogue": "You strayed too close to the giant. Taking advantage of the distance, two massive hands grabbed you, lifting your body up to his massive belly. In a moment, your arms and legs were restrained inside his body, as your lower body was ocasionally squished by his massive cock. Your attempts to struggle where in vain, as he pulled you deeper into him. Completely at his mercy you gave into his sexual urges. Feeling snug and comfy as you both began to pleasure each other. Your body fusing into his as he squished you with his cock, You both came in unison. Feeling tired from the struggle, you relaxed and fell asleep as he fully absorbed you. Now your nothing more than muscle and butt fat on the matango. ",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },

                "matangoRoot_male_cock":{
                    "node1":{
                        "dialogue": "You were knocked down. Before you could get up, a strong fungus hand grabbed you. You tried to struggle free, but you couldn't get free in time. You felt a warm soft sleeve quickly start to pull you in. Looking back, it was the Matango's massive cock swallowing you. You were stuffed down his urethra and slid comfortably into the matangos warm, cum filled sack. You tried to struggle free, but you were not strong enough to escape. As he sensed your vigor fading, he started to clench his balls, tightening the cramped space and sealing off your one exit. With your fate sealed, he began to pleasure himself while you melted in his sac. When he finally climaxed, what was left of you was spurted onto the cave floor. Now you spend your time slowly reforming as a brand new matango. ",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },

                "nectar_vore_1":{
                    "node1":{
                        "dialogue": "Hot and gurgly, inevitable fate, Reduced to nothing more than weight. What am I? The answer: you. ",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "nectar_vore_2":{
                    "node1":{
                        "dialogue": "devoured by Nectar together, nothing of you two remains save for pudge. You are gone, but not unappreciated.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "wolf_vore_1":{
                    "node1":{
                        "dialogue": "your lust as brought you to become one with wolfs breasts.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":["node2"]
                    },"node2":{
                        "dialogue": "you\'re stuck as wolf boob fat...",
                        "profile":"",
                        "textvoice":"digest",
                        "children":["node3"]
                    },"node3":{
                        "dialogue": "Why would you want to leave~?",
                        "profile":"",
                        "textvoice":"digest",
                        "children":["node4"]
                    },"node4":{
                        "dialogue": "Its so comfy here~",
                        "profile":"",
                        "textvoice":"digest",
                        "children":["node6"]
                    },"node6":{
                        "dialogue": "Her heartbeat is so soothing...",
                        "profile":"",
                        "textvoice":"digest",
                        "children":["node7"]
                    },"node7":{
                        "dialogue": "a little snooze would feel great~",
                        "profile":"",
                        "textvoice":"digest",
                        "children":["node8"]
                    },"node8":{
                        "dialogue": "Lips on you... it feels amazing~",
                        "profile":"",
                        "textvoice":"digest",
                        "children":["node9"]
                    },"node9":{
                        "dialogue": "you made her so big, that shes going to have trouble workin on her next book...",
                        "profile":"",
                        "textvoice":"digest",
                        "children":["node10"]
                    },"node10":{
                        "dialogue": "shes going to squish you up against the DRAWING BOARD Later.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
                "autumn_vore_1":{
                    "node1":{
                        "dialogue": "you where going somewhere, but the bat spiders soft belly seemed to have other plans. you became so comfortable on the ride there that you fell asleep. when she arrived, she noticed you had dozed off long ago. seeing that you where a special customer, she happily took you back to the post office for some private time. holding you close and snuggling her belly, eventually she dozed off too.",
                        "profile":"",
                        "textvoice":"digest",
                        "children":[]
                    }
                },
            },
            "cursed":{
                "default":{
                    "node1":{
                        "dialogue": "You blacked out....",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "blueSlime_tf":{
                    "node1":{
                        "dialogue": "Theres no way you would lose to a slime, right? As much as you told yourself this, one small misstep, and that weak slime had engulfed your leg, and then quickly moved up to your torso. To your surprise, it began to pleasure you. Feeling your strength weaken, you ultimately lie back in defeat as you climax. You then feel a filling sensation as you'realize the slime is now within you. It doesnt take long before your skin is changed into blue slime. But you actually feel... glad? You have a second chance now. No, a second life. A simple life as a humanoid slime.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "blueSlime_large_tf":{
                    "node1":{
                        "dialogue": "It's larger, but still a slime. Unfortunately the easy thing to defeat was you, as you are brought to the ground and encased in the blue slime. It decided to play with its prey, and invaded your lower body. Before long, it fills you up with slime and your consciousness fades, along with any traces of your body. However, you wake up soon after, but bigger, and less human. Your adventure ends as a human, but now you have a brand new life as a large slime ahead of you.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "tiger_female_tf":{
                    "node1":{
                        "dialogue": "The tiger was satisfied from her previous meal, which was lucky for you. She was quite slow due to her fullness and yet she still got her hands on you, smothering you with her enlarged breasts. Your will to struggle faded as she laid down, with you on top of her. As she forced your body onto hers, you could feel yourself transforming as you climaxed. Now you're her precious tiger cub. You might be cursed, but atleast your tiger momma will keep you safe.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "tiger_male_tf":{
                    "node1":{
                        "dialogue": "The tiger was satisfied from his previous meal, which was lucky for you. He was quite slow due to his fullness and yet he still got his hands on you, scooping you up and placing you on his massive cock. As you gave into temptation, he slid his massive penis inside you, the girth of it buldging your stomach. At first it was a little straining but eventually your body got used to it. The feeling of the tiger's cock filling you up sent waves of pleasure through your body as you transformed. Now you will spend the rest of your days, as the tigers chubby mate, full of his seed... ",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "rabbit_male_tf":{
                    "node1":{
                        "dialogue": "In a humiliating turn of events, you suddenly get to experience how rabbits multiply so quickly as you are bent over at the mercy of the male rabbit that caught you. Before long, he penetrates your rear and goes to town with many loud PLAPS. As the two of you both climax in pleasure, you see your body change, growing fur and paws. As the male rabbit finishes and wanders off to find a new partner, you're left alone with your new rabbit body. You feel very warm as your crotch gets hot and twitches. Its time to start helping the rabbits multiply more.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "rabbit_female_tf":{
                    "node1":{
                        "dialogue": "Before you can react, you're knocked down, and a female rabbit hops on top of you. Giving you no time to recover, she begins to hump you, occasionally smothering you with her breasts. Her bounces get faster and faster before you'realize your body looks like hers now. Satisfied, the rabbit jumps off and leaves you be. You stand up, still unsatisfied, panting and squeezing your boob. Perhaps that female rabbit was on to something, and you take after her lead and find a proper mate of your own to bounce on.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "bee_drone_male_tf":{
                    "node1":{
                        "dialogue": "The flap of wings should have been a indicator to run. You tried to stand your ground. Clearly that didn't work out too well for you. The bee grabbed you. You were lifted of the ground, struggling against the strength of the cursed insect. When it could tell you were exausted, it opened up its large abdomen to swallow you, packing you tightly. Happy to have caught a human, it took you back to its hive, where a lucky larva could swallow you. All you feel now is the rythmic wiggle of the grub as your powerless to stop it from absorbing you. Its warm walls masaging your body as your mind is clouded with pleasure.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "bee_drone_male_secret":{
                    "node1":{
                        "dialogue": "You gave into your desires. After happly entering the bees' warm, comfy abdomen, You felt the bee eventually get up and carry you to some unknown place. However the exhausted creature barely made it back to the hive...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "bee_drone_female_tf":{
                    "node1":{
                        "dialogue": "The flap of wings should have been a indicator to run. You tried to stand your ground. Clearly that didn't work out too well for you. The bee grabbed you. You were lifted of the ground, struggling against the strength of the cursed insect. When it could tell you were exausted, it opened up its large abdomen to swallow you, packing you tightly. Happy to have caught a human, it took you back to its hive, where a lucky larva could swallow you. All you feel now is the rythmic wiggle of the grub as your powerless to stop it from absorbing you. Its warm walls masaging your body as your mind is clouded with pleasure.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "bee_drone_female_secret":{
                    "node1":{
                        "dialogue": "You gave into your desires. After happly entering the bees' warm, comfy abdomen, You felt the bee eventually get up and carry you to some unknown place. However the exhausted creature barely made it back to the hive...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "bat_female_tf":{
                    "node1":{
                        "dialogue": "The newly pudgy bat caught you and decided your face would make an excellent seat for her exceedingly plush rear. Did you plan for this? Doesn\'t matter, she enjoyed your body as she smothered you in her fattened folds, pleasuring herself and you, until your orgasm filled her horny maw, and her orgasm filled your mouth. Wings and ears grew, as your entire body became covered in fur. New body, and a new partner? Now that\'s a good deal~",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "bee_grub_tf":{
                    "node1":{
                        "dialogue": "The grub was excited to see you. It was happy to gobble you up. Sucking you into its warm fleshy body from the bottom up. As it pulsed rythmically your strength began to fade, until you just relaxed and let the grub have its way. The walls began to tighten around you, Squishing and absorbing your body. Once the process was finished, you were just another member of the hive, and fortunately for you, the queen bee took a liking to you. So much so that she keeps you close. You spend the rest of your days as her favorite little drone.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "grubSecret1":{
                    "node1":{
                        "dialogue": "awwwwww.......",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Why are you crying?",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Isn't this what you wanted?",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Its too late now...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "they can't help you...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    },
                },
                "bat_male_tf":{
                    "node1":{
                        "dialogue": "You where completely stunned by the bat's massive rear. Before you could get up, the bat was on top of you, rubbing his cock on your head.  When you were too tired to fight back he forced his cock into your mouth, as he pleasured you. Humping you with his soft pudgy gut squishing against your chest. After a while both you and him climaxed. With your new body, you gained the ability to fly and hang upside down just like your new partner. now you spend your days snuggling upside down as the two of you begin a new colony.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                
                "mimic_female_tf":{
                    "node1":{
                        "dialogue": "Thinking you found something, you instead were found BY something. Grabbed by a mimic, she pulls you into the chest and the lid closes after. Surrounded by squishy pink flesh, you're face to face with the mimic as she has her long tongue going down your throat. As her motions get faster, your skin gets pinker, and before you know it, your entire vision is pink. As the chest opens once more, it appears you DID get something from the chest. A loving mama that will care for you until you're ready for a chest of your very own.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "mimic_male_tf":{
                    "node1":{
                        "dialogue": "As you open the chest, youre immediately grabbed by the mimic that was waiting for you. You can only hear the lid closing as you're face down, surrounded by pink flesh. It actually feels comfy, but you dont have time to enjoy it as you feel something being inserted into your butt. Of course, the mimic is here with you, and he proceeds to violate your rear rhythmically to the pulsating flesh around you. It doesnt take long to start enjoying as you then become a loving member of the mimics family. Dont worry, he is very proud of you.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "istara_unbirth":{
                    "node1":{
                        "dialogue": "The little human willingly gives themselves to the cobra dragoness to forever feel the joys of being close to their mistress, adored by her for all eternity, and always looking to please. Occasionally going out to get whatever mistress demands them to, sometimes these requests require the rare human or common beast, to grow her following. The new followers having different features to their Cobrabold selves retaining some small semblance of their former selves. It fills the former human with pride that they look the most like mistress, the most pure, the closest to mistress; her main Cobrabold. The little Cobrabold knows that they will always be the first and most cherished. Forever safe in her ever expanding lair among their new brothers and sisters that are growing in number as the weeks go on. All hail Istara the Cobra Queen",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "whiteCat_male_tf":{
                    "node1":{
                        "dialogue": "Enamored by its cute roar, you willingly get closer to the male cat. Close enough for it to grab and give a big smooch, and then hold you up as it inserts its penis into you. Despite the insertion, you cant seem to be mad at him as he's just way too cute. You offer no resistance and let him do what he wants, as the cat gets faster and faster. When you both reach your peaks, your body becomes like his, along with your very own cat shaft. Now partners for life, you await for his return for your next session with a little self deserved cat nap.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "whiteCat_female_tf":{
                    "node1":{
                        "dialogue": "Your head starts to get fuzzy, similar to the female cats fur in front of you. With only that on your mind, you rush forward to try to nestle your head in her fur. But she gives you a loving hug first, along with a very passionate kiss to set the mood. Your desire is made true as the cat shoves your head in between her breasts, nearly covering your entire head with how big and furry they are. The cat satisfies her own desires too, as she nuzzles her lower half against yours. As you both get your fill, you realize that you now have a pair of fuzzy breasts of you own, along with a loving mate for eternity. But for now, a little cat nap as a reward for all your hard work.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "curseShadowSecret1":{
                    "node1":{
                        "dialogue": "Oh?",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "Where do you think you're going?",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Ahhh... I see. A gift for me?",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node5"]
                    },
                    "node5":{
                        "dialogue": "I happily accept...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "I will consume all of your desires...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "shadow_earie_tf":{
                    "node1":{
                        "dialogue": "You're all mine now....",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node2"]
                    },
                    "node2":{
                        "dialogue": "I can feel you squirming inside me....",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node3"]
                    },
                    "node3":{
                        "dialogue": "Let's fix that. ",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node4"]
                    },
                    "node4":{
                        "dialogue": "Much better. I'm going to enjoy playing with you. ",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node5"]
                    }, 
                    "node5":{
                        "dialogue": "Is this what your heart desired? ",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node6"]
                    },
                    "node6":{
                        "dialogue": "How interesting...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node7"]
                    },
                    "node7":{
                        "dialogue": "My cute toy, I will enjoy consuming your every desire...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node8"]
                    },
                    "node8":{
                        "dialogue": "Now cum for me...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":["node9"]
                    },
                    "node9":{
                        "dialogue": "Very good...",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    },
                },
                "vivian_tf":{
                    "node1":{
                        "dialogue": "The odds were against you, but you thought you could still win. After choosing wrong, Vivian made you swallow your pride with your loss, along with a strange potion she forced you to drink. In mere moments, your body changed. Fur, paws, a tail; all these were now part of your body, and you now look like the wolf girl you lost to. Your mind began to become fuzzy like your now furry body, and now only thoughts of staying with Vivian fill your mind. Wolf girls stay in packs, and Vivian is more than happy to have you in hers.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "mushroom_female_tf":{
                    "node1":{
                        "dialogue": "You were allured by the mushrooms dancing. Against your better judgment, you lingered too close to the humanoid fungus. As it emitted its spores, your body slowly became infected.  Once a critical amount of cursed energy was present in your body, it was too late. A mushroom of your own began to grow on your head. It felt weird at first. Pulsing on your scalp, and eventually swallowing your head, but your body began to feel waves of pleasure with each throb.  And as the mushroom began to grow, you began to lose control of your body. Despite that, you enjoyed every second of it. As your body began to dance in a rhythmic way, the mushroom began to fill your insides as well. Eventually, your body became one with the mushroom.  Causing your belly, thighs, and breasts to expand. Being fully transformed, your new body finds an emptier part of the cave to set up your mycelium. Parts of your body were able to shrink inside of you, allowing for you to spread throughout the surrounding ground. Eventually creating little offshoots of you who were ready to start the cycle all over again, if any unlucky visitors come your way.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },

                "mushroom_male_tf":{
                    "node1":{
                        "dialogue": "You were allured by the mushrooms dancing. Against your better judgment, you lingered too close to the humanoid fungus. As it emitted its spores, your body slowly became infected.  Once a critical amount of cursed energy was present in your body, it was too late. A mushroom of your own began to grow on your head. It felt weird at first. Pulsing on your scalp, and eventually swallowing your head, but your body began to feel waves of pleasure with each throb.  And as the mushroom began to grow, you began to lose control of your body. Despite that, you enjoyed every second of it. As your body began to dance in a rhythmic way, the mushroom began to cover your penis. Eventually, your body became one with the mushroom.  Causing your penis, thighs, and chest to expand. Being fully transformed, your new body finds an emptier part of the cave to set up your mycelium. Parts of your body were able to shrink inside of you, allowing for you to spread throughout the surrounding ground. Eventually creating little offshoots of you who were ready to start the cycle all over again, if any unlucky visitors come your way.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "jackOVine_male_tf":{
                    "node1":{
                        "dialogue": "Darkness falls across your eyes, the lustful hour was close at hand. pumpkin vines crawl in search of your seed, to terrorize your wobbling knees. and who so ever who shall be found with out the desire to be bound, must stand and take the penetration all the way through, and be stuck inside a pumpkins shell.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "jackOVine_female_tf":{
                    "node1":{
                        "dialogue": "The Lustful stench is in the air. The funk of two centurys of lustful desire, as the vines where closing in to seal your digestive tract. Though you fight to stay free your body start to transform and no mortal can resist the desire of the curse.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                "wolf_unbirth_tf":{
                    "node1":{
                        "dialogue": "You offered yourself up to test wolfs theory. She was happy to tuck you into her womb and melted your body down. In your gooey state she applied her curse to you in the hopes that she could protect your mind. Working hard to reform your new body, she released you back into the world. While she had succeeded in creating a process that results in a sentient cursed, your memories where not completely preserved. Wolf continues her research with you as her mate, Hoping to find a way to bring back your old memories. In the mean time Lunalyst also offered himself up to wolf to further her research. Together the three of you make a happy little family.",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
                
                "template":{
                    "node1":{
                        "dialogue": "",
                        "profile":"",
                        "textvoice":"lightPiano",
                        "children":[]
                    }
                },
            }
        }
}