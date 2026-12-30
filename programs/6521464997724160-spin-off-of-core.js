/*
battle royale game wip


UPDATE LOG: {
    
    Dec 26 {
        
        Started :D
        
        - Image loading background texture
        - Image loading
        - First player skin graphic
        - Camera
        - Shooting
        - Tier 1 machine gun graphic
        - Machine gun bullets
        - Top left map UI
        
        704 lines of code
        
    }
    
    Dec 27 {
        
        Day two
        
        - Tier 2 machine gun graphic
        - Ground texture
        - Ground map
        
        1042 lines of code
        
    }
    
    Dec 28 {
        
        Day three
        
        - Armor
        - Bullet damage
        - Tier 3 machine gun graphic
        
        1350 lines of code
        
    }
    
    Jan 1 {
        
        Day Four
        
        - Tier 4 machine gun graphic
        - Skull icon
        - Person icon
        - Framework for AI (no functionality yet tho)
        
    }
    
    Jan 2 {
        
        Day Five
        
        - Tier 5 machine gun graphic
        - Pop ups
        
    }

    Jan 3 {
        
        Day Five
        
        - AI fighting v1
        
        Bugs:
        
        - Camera randomly goes haywire
        
    }
    
    Jan 4 {
        
        - AI fighting v1.1
        
        Fixed Bugs:
        
        - Camera no longer randomly goes haywire 
          Cause: Forgot to put a popMatrix(); in popups
        
    }
    
    Jan 5 {
        
        - AI fighting v2.0
        
            features: different difficulties

        
    }
    
}


*/


/**** GAME VARIABLES ****/

//holds all the keys being pressed
var keys = [];

//holds all the bullets
var bullets = [];

//holds all the popups that come up
var popups = [];

//holds the chat messages
var chat = [];

//for the in game leader
var lead = [];

//camera
var cam = {
    
    //cam coords
    x: 0,
    y: 0,
    
    //cam speed
    speed: 0.16,

    //arena size
    arenaW: 3600,
    arenaH: 3600,

};

//damage machine guns do
var machineGunDamage = 25;

//all of the bot names (tell me your username and I'll add it)
var botNames = ["spectral_phantom", "RiftWarden_42", "its_epicJourneyer", "XenoHunter", "quantum_sorcery", "Shattered_Vortex_7", "its_nebulaRogue", "lunar_revenant", "celestial_wander_21", "Vivid_Paragon_99", "ecliptic_champion", "Tempest_Nomad_56", "Havoc_Pioneer_13", "blitz_specter", "Ethereal_Guardian_80", "silent_expanse", "penumbral_seeker", "phoenix_vagabond", "chrono_enigma_3", "sable_wraith", "apex_vanguard_47", "abyssal_voyage", "eternal_shadow", "Velvet_Sorcerer_25", "cipher_striker", "harmony_pilgrim", "Radiant_Ninja_18", "solar_recluse", "aurora_navigator", "Ignis_Serpent_12", "spartan_pulse", "zenith_ranger_50", "rogue_spectacle", "Typhoon_Blade_6", "ephemeral_pioneer", "eclipse_reaper_11", "Valkyrie_Vagrant_77", "cyber_phoenix", "Quantum_Nebula_36", "Vortex_Wanderer_88", "azure_sorcery", "nyx_wraith", "raptor_prowler_9", "aether_seeker", "crimson_voyager", "stellar_tempest", "Vivid_Vigilante_64", "Havoc_Pilgrim_22", "Abyssal_Sorcerer_14", "lunarranger95", "zenithexplorer32", "stellarninja68", "cipherwanderer11", "ephemeralranger57", "tempestpilgrim84", "sablenomad29", "celestialexpanse44", "silencevoyager73", "solarchampion37"];


/*-******************************************************-*/



/**** NON GAME VARIABLES ****/

//keeps track of the current scene
var scene = 'load';

//if this is true, you are clicking
var click = true;

//to load the images
var curLoad = 0;

//scene to go to after loading
var loadTo = 'game';

/*-******************************************************-*/



/**** IMAGES/GRAPHICS ****/

//all the images
var imgs = {
    
    //----- TEXTURES -----
    
    loadBG: {
        
        //width and height
        w: 590,
        h: 590,
        
        //image
        d: function() {
            
            rectMode(CENTER);
            noStroke();
            
            
            fill(91, 112, 87);
            rect(300, 300, 600, 600);
            
            fill(0, 4);
            
            for (var i = 0; i < 500; i ++) {
                
                ellipse(random(0, width), random(0, height), 30, 30);
                
            }
            
            fill(255, 247, 0, 4);
            
            for (var i = 0; i < 500; i ++) {
                
                ellipse(random(0, width), random(0, height), 30, 30);
                
            }
            
            fill(0, 3);
            
            for (var i = 0; i < 600; i += 24) {
                
                ellipse(width / 2, height / 2, i, i);
                
            }
            
            filter(BLUR, 3);
            
        },
        
    },
    groundTexture: {
        
        w: 600,
        h: 600,
        
        d: function() {
            
            noStroke();
            rectMode(CENTER);
            
            fill(133, 117, 53);
            rect(300, 300, 600, 600);
            
            fill(162, 255, 0, 20);
            
            for (var i = 0; i < 700; i ++) {
                
                ellipse(random(6, 594), random(6, 594), 10, 10);
                
            }
            
            fill(134, 145, 19, 5);
            
            for (var i = 0; i < 500; i ++) {
                
                ellipse(random(20, 580), random(20, 580), 40, 40);
                
            }
            
            filter(BLUR, 4);            
            
        },
        
    },
    popupSquare: {
        
        w: 100,
        h: 25,
        
        d: function() {
            
            noStroke();
            rectMode(CENTER);
            
            fill(43, 43, 43);
            rect(50, 12.5, 100, 25);
            
            fill(196, 131, 131, 1);
            
            //shadow
            for (var i = 0; i < 100; i += 4) {
                
                rect(50, 12.5, i, i / 4);
                
            }                
            
        },
        
    },
    killLeaderboard: {
        
        w: 252,
        h: 252,
        
        d: function() {
            
            textAlign(CENTER, CENTER);
            textFont(createFont("Trebuchet MS Bold"));
            
            noStroke();
            rectMode(CENTER);
            
            fill(0, 5);
            
            for (var i = 0; i < 400; i ++) {
                
                rect(random(0, 250), random(0, 250), 20, 20);
                ellipse(random(0, 250), random(0, 250), 20, 20);
                
            }
            
            filter(BLUR, 3);
            
            stroke(189, 107, 44, 100);
            strokeWeight(1);
            
            fill(0, 100);
            rect(126, 126, 250, 250);
            
            rect(126, 13, 250, 24);
            
            for (var i = 0; i < 4; i ++) {
                
            rect(126, 64 + i * 50, 184, 24);    
            rect(17, 64 + i * 50, 33, 24);  
            rect(234, 64 + i * 50, 33, 24);
                
            }
            
            for (var i = 0; i < 9; i ++) {
                
                textSize(16);
                fill(255);
                text(i + 1, 18, 39 + i * 25);
            
            }
            
            line(34, 1, 34, 251);
            line(218, 1, 218, 251);
            
            textSize(14);
            
            fill(255);
            
            text("LEADERS:", 126, 14);
            
            textSize(10);
            
            text("RANK", 18, 13);
            text("KILLS", 235, 13);
            
            
            
        },
        
    },
    leaderButtonTexture: {
        
        w: 54,
        h: 54,
        
        d: function() {
            
            rectMode(CENTER);
            
            noStroke();
            fill(255, 10);
            
            for (var i = 0; i < 200; i ++) {
                
                rect(random(0, 54), random(0, 54), 6, 6);
                ellipse(random(0, 54), random(0, 54), 6, 6);
                
            }
            
            filter(BLUR, 2);

            strokeWeight(2);
            stroke(100);
            fill(0, 100);
            
            rect(27, 27, 50, 50, 4);

            noStroke();
            fill(255);
            
            triangle(27, 17, 15, 35, 40, 35);
            
        },
        
    },
    healthBarOutline: {
        
        w: 206,
        h: 58,
        
        d: function() {
            
            noStroke();
            rectMode(CENTER);
            
            noFill();
            
            fill(0);
            
            noFill();
            
            stroke(161, 36, 15);
            strokeWeight(7);
            
            ellipse(29, 29, 48, 48);
            
            stroke(199, 152, 22);
            strokeWeight(7);
            
            ellipse(29, 29, 50, 50);
            
            //texture
            
            stroke(255, 3);
            
            for (var i = 0; i < 7; i += 0.5) {
                
                strokeWeight(i);
                ellipse(29, 29, 50, 50);
                
            }
            
            noStroke();
            
            fill(199, 152, 22);
            
            triangle(76, 29, 54, 15, 54, 42);
            
            fill(161, 36, 15);
            
            triangle(72, 29, 56, 19, 56, 39);
            
            noFill();
            
            stroke(199, 152, 22);
            strokeWeight(2);
            
            rect(130, 29, 150, 20);                
            
        },
        
    },
    healthBar: {
        
        w: 150,
        h: 20,
        
        d: function() {
            
            noStroke();
            rectMode(CENTER);
            
            fill(82, 6, 6);
            
            for (var i = 0; i < 593; i ++) {
                
                ellipse(random(0, 150), random(0, 20), 6, 6);
                
            }
            
            filter(BLUR, 3);
            
            fill(163, 29, 29, 100);
            rect(75, 10, 150, 20);
            
            fill(255, 4);
            
            for (var i = 0; i < 20; i ++) {
                
                rect(75, 10, 150, i);
                
            }
            
        },
        
    },
    
    //----- SKINS --------
    
    //default player body and face
    defaultPlayerBodyShooting: {
        
        //width and height
        w: 100,
        h: 100,
        
        //image
        d: function() {
            
            //arms
            stroke(59, 33, 0);
            strokeWeight(2);
            
            
            ///outline
            stroke(59, 33, 0);
            strokeWeight(2);
            
            fill(135, 96, 29);
            
            pushMatrix();
            
            translate(50, 50);
            rotate(45);
            
            //arm
            fill(148, 102, 46);
            
            rect(-26, -14, 20, 20, 8);
            
            //hands
            fill(181, 153, 119);
            ellipse(-27, -26, 21, 21);
            ellipse(11, -14, 21, 21);
            
            //body
            fill(135, 96, 29);
            ellipse(0, 0, 72, 39);
            
            //backpack
            fill(10, 97, 20);
            rect(0, 17, 43, 20, 4);
            rect(0, 22, 26, 20, 4);
            
            popMatrix();

        },
        
    },
    defaultPlayerFace: {
        
        w: 100,
        h: 100,
        
        d: function() {

            stroke(59, 33, 0);
            strokeWeight(2);
            
            //body of hair
            fill(201, 178, 26);
            ellipse(50, 50, 50, 50);
            
            noStroke();
            fill(255, 239, 148, 30);
            ellipse(57, 60, 20, 20);
            ellipse(34, 55, 10, 10);
            
            noStroke();
            
            //face
            fill(207, 191, 127);
            arc(50, 40, 40, 24, -180, 0);
            
            stroke(84, 55, 1);
            fill(201, 178, 26);
            
            //front of hair
            beginShape();
            
            vertex(29, 40);
            vertex(39, 34);
            vertex(48, 40);
            vertex(47, 40);
            vertex(51, 35);
            vertex(68, 34);
            vertex(70, 45);
            vertex(66, 47);
            
            endShape();
            
            //hiding excess hairline
            noStroke();
            rect(50, 42, 42, 4);
            rect(51, 46, 42, 4);
            rect(68, 38, 4, 4);    
            
            
        },
        
    },
    
    //----- GUNS ---------
    
    //machine guns
    tierOneMachineGun: {
        
        //width and height
        w: 20,
        h: 50,
        
        //graphic
        d: function() {
            
            rectMode(CENTER);
            noStroke();
            
            fill(20);
            rect(10, 16, 12, 20, 2);
            rect(10, 10, 8, 20, 2);
            rect(10, 19, 8, 20, 2);
            
            fill(71, 71, 71);
            rect(10, 39, 8, 20, 2);
            
            fill(105, 105, 105);
            rect(13, 16, 2, 21, 2);
            rect(10, 5, 2, 4, 2);
            
            fill(128, 70, 70);
            ellipse(10, 27, 4, 4);            
            
            
        },
        
    },
    tierTwoMachineGun: {
        
        //width and height
        w: 20,
        h: 50,
        
        //graphic
        d: function() {
            
            rectMode(CENTER);
            noStroke();
            
            fill(41, 41, 41);
            rect(10, 12, 8, 2, 4);
            rect(10, 9, 8, 2, 4);
            rect(10, 6, 8, 2, 4);
            
            rect(10, 25, 8, 2, 4);
            rect(10, 28, 8, 2, 4);
            rect(10, 31, 8, 2, 4);
            
            fill(71, 71, 71);
            
            rect(10, 25, 4, 46, 4);
            
            rect(10, 18, 8, 6, 4);
            
            rect(10, 18, 14, 2, 4);
            
            fill(0);
            
            ellipse(6, 18, 2, 2);
            ellipse(14, 18, 2, 2);
            
            rect(9, 37, 6, 2, 4);
            rect(5, 37, 2, 4, 4);            
            
            
        },
        
    },
    tierThreeMachineGun: {
        
        w: 20,
        h: 50,
        
        d: function() {
            
            noStroke();
            
            fill(0);
            
            rect(10, 15, 6, 20, 4);
            
            rect(14, 16, 4, 16);
            rect(6, 16, 4, 16);
            
            rect(10, 22, 14, 4);
            
            rect(10, 29, 6, 30, 4);
            
            rect(10, 31, 10, 1);
            rect(10, 33, 10, 1);
            rect(10, 35, 10, 1);
            
            fill(161, 102, 24);
            rect(10, 26, 12, 4);
            
            fill(56, 56, 56);
            rect(10, 15, 2, 18);

            
        },
        
    },
    tierFourMachineGun: {
        
        //width and height
        w: 20,
        h: 50,
        
        d: function() {
            
            noStroke();
            rectMode(CENTER);
            
            fill(74, 74, 74);
            rect(10, 10, 6, 20, 2);
            
            fill(245, 245, 245);
            rect(10, 18, 8, 20, 2);
            
            fill(74, 74, 74);
            rect(10, 14, 2, 10, 2);
            rect(10, 21, 6, 1, 2);
            rect(10, 24, 6, 1, 2);
            rect(10, 32, 10, 10, 2);
            
            fill(245, 245, 245);
            rect(10, 42, 6, 14, 2);
            
            fill(74, 74, 74);
            rect(10, 40, 2, 10, 2);
            
            fill(225, 255, 0);
            rect(10, 31, 10, 4, 2);            
            
        },
        
    },
    tierFiveMachineGun: {
        
        w: 20,
        h: 50,
        
        d: function() {
            
            noStroke();
            rectMode(CENTER);
            
            fill(0);
            
            rect(10, 32, 2, 34, 6);
            rect(12, 30, 3, 34);
            rect(7, 30, 3, 34);
            rect(10, 25, 8, 34);
            rect(10, 18, 6, 34);
            rect(10, 13, 10, 5);
            rect(10, 19, 10, 5);
            
            rect(10, 32, 10, 5);
            rect(10, 39, 10, 5);
            rect(10, 23, 10, 5);
            
            strokeWeight(2);
            stroke(255, 102, 0);
            ellipse(10, 22, 6, 6);
            
            strokeWeight(1);
            line(10, 25, 10, 35);
            line(7, 44, 10, 35);
            line(13, 44, 10, 35);
            
            noStroke();
            
            
        },
        
    },
    
    //---- BULLETS -------
    
    machineGunBullet: {
        
        w: 14,
        h: 14,
        
        d: function() {
            
            noStroke();
            
            //body
            fill(0);
            ellipse(7, 7, 14, 14);
            
            fill(255, 5);
            
            for (var i = 0; i < 22; i ++) {
                
                ellipse(9, 5, i, i);
                
            }
            
            strokeWeight(2);
            stroke(207, 207, 207);
            noFill();
            
            arc(7, 7, 10, 10, -180, -105);
            
            
            noStroke();            
        },
        
    },
    otherGunBullet: {
        
        w: 8,
        h: 20,
        
        d: function() {
            
            rectMode(CENTER);
            noStroke();
            
            fill(56, 56, 56);
            arc(5, 14, 6, 28, -180, 0);
            
            fill(115, 97, 62);
            rect(5, 15, 6, 6, 2);
            
            fill(196, 191, 181);
            rect(5, 14, 6, 2);
            
        },
        
    },
    
    //----- ARMOR --------
    lightArmor: {
        
        //width and height
        w: 100,
        h: 100,
        
        //image
        d: function() {
            
            rectMode(CENTER);            
            
            stroke(59, 33, 0);
            strokeWeight(2);
            
            ///outline
            stroke(41, 41, 41);
            strokeWeight(2);
            
            fill(135, 96, 29);
            
            pushMatrix();
            
            translate(50, 50);
            rotate(45);
            
            //body
            fill(171, 120, 66);
            
            rect(0, -18, 55, 10, 6);
            rect(0, -20, 40, 10, 6);
            
            ellipse(0, 0, 72, 39);
            
            strokeCap(SQUARE);
            strokeWeight(16);
            
            noFill();
            
            stroke(138, 89, 19);
            arc(-3, 11, 50, 98, -27, 0);
            arc(-46, 11, 50, 98, -27, 0);
            
            popMatrix();
            
            strokeCap(NORMAL);
            
            
            

        },
        
    },
    mediumArmor: {
        
        //width and height
        w: 100,
        h: 100,
        
        //image
        d: function() {
            
            rectMode(CENTER);            
            
            stroke(59, 33, 0);
            strokeWeight(2);
            
            ///outline
            stroke(41, 41, 41);
            strokeWeight(2);
            
            fill(135, 96, 29);
            
            pushMatrix();
            
            translate(50, 50);
            rotate(45);
            
            //body
            fill(173, 173, 173);
            
            rect(0, -18, 55, 10, 6);
            rect(0, -20, 40, 10, 6);
            
            ellipse(0, 0, 72, 39);
            
            strokeCap(SQUARE);
            strokeWeight(16);
            
            noFill();
            
            stroke(171, 171, 171);
            arc(-3, 11, 50, 98, -27, 0);
            arc(-46, 11, 50, 98, -27, 0);
            
            popMatrix();
            
            strokeCap(NORMAL);
            
            
            

        },
        
    },   
    heavyArmor: {
        
        //width and height
        w: 100,
        h: 100,
        
        //image
        d: function() {
            
            rectMode(CENTER);            
            
            stroke(59, 33, 0);
            strokeWeight(2);
            
            ///outline
            stroke(41, 41, 41);
            strokeWeight(2);
            
            fill(135, 96, 29);
            
            pushMatrix();
            
            translate(50, 50);
            rotate(45);
            
            //body
            fill(18, 18, 18);
            
            rect(0, -18, 55, 10, 6);
            rect(0, -20, 40, 10, 6);
            
            ellipse(0, 0, 72, 39);
            
            strokeCap(SQUARE);
            strokeWeight(16);
            
            noFill();
            
            stroke(66, 66, 66);
            arc(-3, 11, 50, 98, -27, 0);
            arc(-46, 11, 50, 98, -27, 0);
            
            popMatrix();
            
            strokeCap(NORMAL);
            
            
            

        },
        
    },       
    
    //----- ICONS --------
    
    skullIcon: {
        
        //width and height
        w: 50,
        h: 50,
        
        d: function() {
            
            noStroke();

            fill(0, 0, 0);
            ellipse(25, 25, 50, 50);
            
            textAlign(CENTER, CENTER);
            textSize(27);
            
            //hehe... 
            text("☠️", 25, 25);
            
        },
        
    },
    personIcon: {
        
        w: 50,
        h: 50,
        
        d: function() {
            
            rectMode(CENTER);
            noStroke();

            fill(0, 0, 0);
            ellipse(25, 25, 50, 50);

            pushMatrix();
            translate(25, 24);
            scale(0.9);

            fill(255, 255, 255);
            
            arc(0, 11, 26, 17, -180, 0);
            rect(0, 12, 26, 6, 2);

            fill(0, 0, 0);
            ellipse(0, -1, 14, 14);
            
            fill(255, 255, 255);
            
            ellipse(0, -5, 16, 16);
            
            popMatrix();
            
        },
        
    },
    
    
    
};

//make image mode center
imageMode(CENTER);


/*-******************************************************-*/



/**** KEYS ****/

//when pressing a key
keyPressed = function() {
    
    //know when a key is pressed
    keys[keyCode] = true;
    
};

//when releasing a key
keyReleased = function() {
    
    //know when a key is released
    keys[keyCode] = false;
    
};


/*-******************************************************-*/



/**** COLLISIONS ****/

//circle to circle
var circleCircle = function(x1, y1, r1, x2, y2, r2) {
    
    //return the distance between
    return dist(x1, y1, x2, y2) < (r1 + r2) / 2;
    
};

//mouse to rect
var mouseRect = function(x, y, w, h) {
    
    //return, mouse within rect
    return mouseX > x - w / 2 &&
           mouseX < x + w / 2 &&
           mouseY > y - h / 2 &&
           mouseY < y + h / 2;
            
    
};


/*-******************************************************-*/



/**** SHOOT ****/

//shooting
var shoot = function(x, y, r, rot, speed, type, gunLvl, shooter, username) {
    
    this.x = x;
    this.y = y;
    this.r = r;
    this.rot = rot;
    this.speed = speed;
    this.type = type;
    
    this.shooter = shooter;
    this.username = username;
    
    this.health = 1;
    this.healthTimer = 0;
    
};
shoot.prototype = {
    
    display: function() {
        
        pushMatrix();
        translate(this.x, this.y);
        scale(this.r / 14);
        rotate(this.rot + 90);
        
        if (this.type === 'machine gun') {
            
            //image
            image(imgs.machineGunBullet, 0, 0, 14, 14);    
            
        }
        
        
        popMatrix();
        
    },
    
    run: function() {
        
        //move it towards its rotation
        this.x += cos(this.rot) * this.speed;
        this.y += sin(this.rot) * this.speed;
        
        //make them disappear
        this.healthTimer ++;
        
        //they will die
        if (this.healthTimer > 140) {

            this.health = 0;
            
        }
        
    },
    
};


/*-******************************************************-*/



/**** PLAYER ****/

//sorting player bodies
var playerBody = function(x, y, r, rot, action, type, armor) {
    
    pushMatrix();
    translate(x, y);
    scale(r / 100);
    rotate(rot);
    
    //first skin
    if (type === 1) {
        
        //shooting
        if (action === 'shooting') {
        
            //image
            image(imgs.defaultPlayerBodyShooting, 0, 0, 140, 140);
            
        }
        
    }
    
    //armor
    if (armor === 1) {
        
        image(imgs.lightArmor, 0, 0, 140, 140);
        
    }
    if (armor === 2) {
        
        image(imgs.mediumArmor, 0, 0, 140, 140);
        
    }
    if (armor === 3) {
        
        image(imgs.heavyArmor, 0, 0, 140, 140);
        
    }    
    
    popMatrix();
    
};

//sorting player heads
var playerHead = function(x, y, r, rot, type) {
    
    pushMatrix();
    translate(x, y);
    scale(r / 100);
    rotate(rot);
    
    //first skin
    if (type === 1) {
        
        //image
        image(imgs.defaultPlayerFace, 0, 0, 140, 140);
        
    }
    
    popMatrix();
    
};

//sorting guns
var guns = function(x, y, w, h, rot, type, lvl) {
    
    pushMatrix();
    translate(x, y);
    scale(w / 20, h / 50);
    rotate(rot);
    
    //MACHINE GUNS
    if (type === 'machine gun') {
        
        //tier 1 machine gun
        if (lvl === 1) {
            
            //draw image
            image(imgs.tierOneMachineGun, 0, 0, 20, 50);
            
        }

        //tier 2 machine gun
        if (lvl === 2) {
            
            //draw image
            image(imgs.tierTwoMachineGun, 0, 0, 24, 70);
            
        }

        //tier 3 machine gun
        if (lvl === 3) {
            
            //draw image
            image(imgs.tierThreeMachineGun, 0, -10, 24, 70);
            
        }

        //tier 4 machine gun
        if (lvl === 4) {
            
            //draw image
            image(imgs.tierFourMachineGun, 0, -10, 24, 70);
            
        }

        //tier 5 machine gun
        if (lvl === 5) {
            
            //draw image
            image(imgs.tierFiveMachineGun, 0, -10, 24, 70);
            
        }
        
    }
    
    
    
    popMatrix();
    
};

var Player = function(x, y) {
    
    //coords
    this.x = x;
    this.y = y;
    
    //size and rot
    this.r = 60;
    this.rot = 0;
    
    //username
    this.username = "Vortex";
    this.target = null;
    
    //for moving
    this.xVel = 0;
    this.yVel = 0;
    this.slide = 0.16;
    
    this.speed = 5;
    this.alterSpeed = 0;
    
    //skin
    this.skin = 1;
    
    //whats the player doing
    this.action = 'shooting';
    
    //can the player shoot
    this.canShoot = false;
    
    //can the player move
    this.canMove = false;
    
    //look at mouse
    this.lookAtMouse = false;
    
    //gun stuff
    this.gunPath = 'machine gun';
    this.gun = 5;
    this.gunRot = 0;
    this.gunLvlDamageBonus = 5;
    
    //shoot stuff
    this.shootTimer = 0;
    this.shootLength = 20;
    
    this.bulletUp = 40;

    this.armorReductionPercent = 0.2;
    this.armor = 3;
    this.health = 100;
    this.maxHealth = 100;
    
    this.healthTimer = 0;
    
    //kills
    this.kills = 0;
    
};
Player.prototype = {
    
    display: function() {
        
        //display player
        pushMatrix();
        translate(this.x, this.y);
        scale(this.r / 100);
        rotate(this.rot);
        
            //player body
            playerBody(0, 0, 100, 90, this.action, this.skin, this.armor);
            
            //GUN
            guns(50, 0, 30, 75, 90, this.gunPath, this.gun);
            
            //player head
            playerHead(0, 0, 100, 90, this.skin);
    
            popMatrix();
        
    },
    
    movement: function() {
        
        //if the player is shooting
        if (this.action === 'shooting') {
            
            this.canMove = true;    
            this.canShoot = true;
            this.lookAtMouse = true;
            
        }    
        
        
        //movement
        if (this.canMove) {
            
            //moving to the left
            if (keys[LEFT] || keys[65]) {
                
                this.xVel = - (this.speed + this.alterSpeed);
                
            }
            
            //moving to the right
            if (keys[RIGHT] || keys[68]) {
                
                this.xVel = (this.speed + this.alterSpeed);
                
            }
            
            //moving down
            if (keys[DOWN] || keys[83]) {
                
                this.yVel = (this.speed + this.alterSpeed);
                
            }
            
            //moving up
            if (keys[UP] || keys[87]) {
                
                this.yVel = - (this.speed + this.alterSpeed);
                
            }            
            
            //make that slide effect
            this.xVel = lerp(this.xVel, 0, this.slide);
            this.yVel = lerp(this.yVel, 0, this.slide);
            
            //move the player
            this.x += this.xVel;
            this.y += this.yVel;
            
            
        }
        
    },
    
    run: function() {
        
        //add to health timer
        this.healthTimer ++;
        
        //health stuff
        if (this.healthTimer > 15) {
            
            this.health ++;
            
            this.healthTimer = 0;
            
        }
        
        //prevent health from going over max
        if (this.health >= this.healthMax) {
            
            this.health = this.healthMax;
            
        }
        
        //move the player towards the rotation
        if (this.lookAtMouse) {
            
            //look at mouse
            this.rot = atan2(mouseY - (this.y + cam.y), mouseX - (this.x + cam.x));
            this.gunRot = atan2(mouseY - (this.y + cam.y), mouseX - (this.x + cam.x));
            
        }

        //allow the player to take damage
        for (var i = 0; i < bullets.length; i ++) {

            //colliding
            if (circleCircle(this.x, this.y, this.r,
                        bullets[i].x, bullets[i].y, bullets[i].r)) {
                            
                //damage
                if (bullets[i].type === 'machine gun') {
                    
                    if (this.armor >= 1) {
                    
                        //damage if you have armor
                        this.health -= (machineGunDamage + 
                        ((this.gun - 1) * 
                        this.gunLvlDamageBonus)) * 
                        (1 - (this.armor * this.armorReductionPercent));
                
                    }
                    else {
                        
                        //normal damage
                        this.health -= (machineGunDamage + 
                        ((this.gun - 1) * this.gunLvlDamageBonus));
                        
                    }
                
                    bullets[i].health = 0;
                
                }    
                
                            
            }
            
            
        }
      
        
        //stop the player from leaving the arena
        if (this.x < -cam.arenaW + this.r + 5) {
            
            //left side
            this.x = -cam.arenaW + this.r + 5;
            
        }  
        if (this.x > cam.arenaW - this.r - 5) {
            
            //right side
            this.x = cam.arenaW - this.r - 5;
            
        }  
        if (this.y < -cam.arenaH + this.r + 5) {
            
            //top side
            this.y = -cam.arenaH + this.r + 5;
            
        }  
        if (this.y > cam.arenaH - this.r - 5) {
            
            //bottom side
            this.y = cam.arenaH - this.r - 5;
            
        }
          
    },
    
    shoot: function() {
        
        //make the shoot timer go up
        this.shootTimer ++;
        
        //DIFFERENT GUNS:
        
        //machine gun path
        if (this.gunPath === 'machine gun') {
            
            //change the shoot length
            this.shootLength = 20 - ((this.gun - 1) * 2.5);
            
            //change the bulletUp
            if (this.gun === 1) {
                
                this.bulletUp = 50;
                
            }
            if (this.gun === 2) {
                
                this.bulletUp = 65;
                
            }
            if (this.gun === 3) {
                
                this.bulletUp = 70;
                
            }
            if (this.gun === 4) {
                
                this.bulletUp = 70;
                
            }
            if (this.gun === 5) {
                
                this.bulletUp = 70;
                
            }
            
            //when shooting
            if (mouseIsPressed && this.shootTimer > this.shootLength) {
                
                //reset the shoot timer
                this.shootTimer = 0;
                
                /* so i can make the bullet spawn
                at the tip of the gun instead of
                the center of the player       */
                
                var bulletX = cos(this.rot) * this.bulletUp;
                var bulletY = sin(this.rot) * this.bulletUp;
                
                //make the bullet
                bullets.push(
                    
                    new shoot(this.x + bulletX, this.y + bulletY, 6, 
                    this.rot, 7 + ((this.gun) / 2.4), this.gunPath, this.gun,
                    this, this.username)
            
                );    

            }
            
        }
            

    },
    
};
var player = new Player(0, 0);

//holds all the players, including the bots
var players = [player];

/*-******************************************************-*/



/**** Enemies ****/

var Enemy = function(x, y) {
    
    //coords
    this.x = x;
    this.y = y;
    
    this.username = botNames[floor(random(0, botNames.length - 1))];

    //size and rot
    this.r = 60;
    this.rot = 0;
    
    //range
    this.range = random(1200, 1700);
    this.closeToRange = this.range / 2.7;
    
    //for moving
    this.xVel = 0;
    this.yVel = 0;
    this.slide = 0.16;
    
    this.speed = 3;
    this.alterSpeed = 0;
    
    this.refindTarget = 0;
    
    //skin
    this.skin = 1; //this.skin = floor(random(1, skinNum));
    
    //whats the player doing
    this.action = 'shooting';
    
    //target
    this.target = 0;
    
    //can the player shoot
    this.canShoot = false;
    
    //can the player move
    this.canMove = false;
    
    //look at mouse
    this.lookAtMouse = false;
    
    //gun stuff
    this.gunPathChoose = floor(random(1, 4));
    
    this.gunPath = 'machine gun'; 
    this.gun = 1;
    this.gunRot = 0;
    this.gunLvlDamageBonus = 5;

    
    //shoot stuff
    this.shootTimer = 0;
    this.shootLength = 20;
    
    this.bulletUp = 40;

    this.armorReductionPercent = 0.2;
    this.armor = 0;
    this.health = 100;
    this.maxHealth = 100;
    this.healthTimer = 0;
    
    //kills
    this.kills = 0;
    
    //target
    this.hasTarget = false;
    
    this.targetX = 0;
    this.targetY = 0;
    this.rotToTarget = 0;
    this.target = null;
    
    this.xTargetVel = 0;
    this.yTargetVel = 0;
    
    this.rotTimer = 0;
    
    this.targetBelow = false;
    this.targetRight = false;
    
    //for leading shots
    this.leadX = 0;    
    this.leadY = 0;
    this.leadTimer = 0;
    
    this.closeToPlayer = false;
    
    this.randomDirX = floor(random(1, 3));
    this.randomDirY = floor(random(1, 3));    
    this.randomDirTimer = 0;
    this.randomDirChange = random(70, 120);

    this.killed = this;
    this.killer = "";
    
    this.gotShot = false;
    this.gotShotTimer = 0;
    
    this.noTarget = true;    
       
    this.xDir = 0;   
    this.yDir = 0;
    
    this.xRandomStop = 0;
    this.yRandomStop = 150;
    
    this.xRandom = random(30, 80);
    this.yRandom = random(30, 80);
    
    this.dirTimer = 0;
    
    this.moveAway = false;
    
    this.randomTimer = 0;
    
    this.difficulty = floor(random(1, 5));
        
};
Enemy.prototype = {
    
    display: function() {
        
        fill(0, 20);
        ellipse(this.x, this.y, this.range, this.range);

        fill(0, 20);
        ellipse(this.x, this.y, this.closeToRange, this.closeToRange);
        
        pushMatrix();
        translate(this.x, this.y);
        scale(this.r / 100);
        rotate(this.rot);
        
            //player body
            playerBody(0, 0, 100, 90, this.action, this.skin, this.armor);
            
            //GUN
            guns(50, 0, 30, 75, 90 - this.gunRot, this.gunPath, this.gun);
            
            //player head
            playerHead(0, 0, 100, 90, this.skin);
        
        popMatrix();
        
        pushMatrix();
            translate(this.x, this.y - 44);
            scale(this.r / 100);
            
            //username
            textAlign(CENTER, CENTER);
            textSize(20);
            textFont(createFont("Trebuchet MS Bold"));
            
            fill(255);
            text(this.username, 0, 0);
            
        popMatrix();        
        
    },
    
    run: function() {
        
        //add health timer
        this.healthTimer ++;
        
        //when to add health
        if (this.healthTimer > 15) {
            
            this.healthTimer = 0;
            
            this.health ++;
            
        }
        
        //max health
        if (this.health >= this.maxHealth) {
            
            this.health = this.maxHealth;
            
        }
        
        //loop to run all the players
        for (var i = 0; i < players.length; i ++) {
        
            //make sure the target isn't itself
            if (players[i] !== this) {

                //add to refind target
                this.refindTarget ++;

                //if refind target is greater then 50
                if (this.refindTarget > 100) {
                    
                    //reset refind target
                    this.refindTarget = 0;
                    
                    /* 
                    I had ran into a glitch where
                    it would keep going after a player
                    because the target would only reset
                    if it killed the target, so if something
                    else killed the target and it had
                    it as a target it would keep going
                    for it. Additionaly, this makes it so
                    you can't sneak up on the player
                    because it will constantly change
                    targets to the closest one in range (i think)
                    
                    */
                    
                    this.target = null;
                    
                }

                if (this.target === null) {
                    
                    //if it sees the player
                    if (circleCircle(this.x, this.y, this.range, players[i].x,                                    players[i].y, players[i].r)) {
                        
                        //it now has a target
                        this.hasTarget = true;
                        
                        //the target is i
                        this.target = i;
                        
                    }
                    
                    
                }    
                
                //if the player just killed and no longer has a target
                if (this.target === null) {
                
                    //now it has a target                 
                    this.hasTarget = false;
                           
                }
                
            
            }
        
        }
            
                //if it doesn't see the player
                if (this.target !== null && !circleCircle(this.x, this.y, 
                this.range, players[this.target].x,                                                   players[this.target].y, players[this.target].r)) {
                        
                    //no target
                    this.hasTarget = false;
                        
                    //the target is null
                    this.target = null;
                        
                }
            
                //if it has a target
                if (this.hasTarget) {
                    
                    this.targetX = players[this.target].x;
                    this.targetY = players[this.target].y;

                    this.xTargetVel = players[this.target].xVel;
                    this.yTargetVel = players[this.target].yVel;
                    
                    this.rotToTarget = atan2(players[this.target].y - this.y, 
                                             players[this.target].x - this.x);
                    
                }
            
            
        
        //checks which side the target is one
        if (this.targetX <= this.x) {
            
            this.targetRight = false;
            
        }
        if (this.targetX > this.x) {
            
            this.targetRight = true;
            
        }
        if (this.targetY <= this.y) {
            
            this.targetBelow = false;
            
        }
        if (this.targetY > this.y) {
            
            this.targetBelow = true;
            
        }        
        
        //checks if the enemy is close
        if (circleCircle(this.x, this.y, this.r, 
                         this.targetX, this.targetY, this.closeToRange)) {
            
            //its close to the player
            this.closeToPlayer = true;
            
        }
        else {
            
            //its not close to the player
            this.closeToPlayer = false;
            
        }
        
        //when the enemy has a target to the player

        
        //stop it from leaving the arena
        if (this.x < -cam.arenaW + this.r + 5) {
            
            //left side
            this.x = -cam.arenaW + this.r + 5;
            
        }  
        if (this.x > cam.arenaW - this.r - 5) {
            
            //right side
            this.x = cam.arenaW - this.r - 5;
            
        }  
        if (this.y < -cam.arenaH + this.r + 5) {
            
            //top side
            this.y = -cam.arenaH + this.r + 5;
            
        }  
        if (this.y > cam.arenaH - this.r - 5) {
            
            //bottom side
            this.y = cam.arenaH - this.r - 5;
            
        }
        
        /** Damage **/
        
        //allow the player to take damage
        for (var i = 0; i < bullets.length; i ++) {

            //colliding
            if (circleCircle(this.x, this.y, this.r,
                        bullets[i].x, bullets[i].y, bullets[i].r)) {
                            
                //damage
                if (bullets[i].type === 'machine gun') {
                    
                    if (this.armor >= 1) {
                        
                        //checkin if its dead
                        if (this.health <= (machineGunDamage + 
                        ((bullets[i].gunLvl - 1) * 
                        bullets[i].gunLvlDamageBonus)) * 
                        (1 - (this.armor * this.armorReductionPercent))) {
                            
                            this.killer = bullets[i].username;   
                            this.killed = bullets[i].shooter;

                        }
                        
                        //damage if you have armor
                        this.health -= (machineGunDamage + 
                        ((bullets[i].gunLvl - 1) * 
                        bullets[i].gunLvlDamageBonus)) * 
                        (1 - (this.armor * this.armorReductionPercent));
                
                    }
                    else {

    
                            
                        //find killer
                        this.killer = bullets[i].username;   
                        this.killed = bullets[i].shooter;

                        //normal damage
                        this.health -= (machineGunDamage + 
                        ((bullets[i].gunLvl - 1) * bullets[i].gunLvlDamageBonus));
                        
                        
                        
                    }
                
                    bullets[i].health = 0;
                
                }    
                
                            
            }
            
            
        }        
        
        
    },
    
    movement: function() {

        //moving
        this.x += this.xVel;
        this.y += this.yVel;
        
        //make it stop if not moving
        this.xVel = lerp(this.xVel, 0, this.slide);
        this.yVel = lerp(this.yVel, 0, this.slide);
        
        if (this.hasTarget) {
            
            //rotation
            this.rot = this.rotToTarget + (this.leadX + this.leadY);
            
            this.leadTimer ++;
            
            if (this.difficulty === 2) {
            
                //leading shots {
            
           
            if (this.targetBelow && this.targetRight) {
                
                this.leadX = -this.xTargetVel * 3;
                this.leadY = this.yTargetVel * 3;
                
            }
            if (!this.targetBelow && !this.targetRight) {
                
                this.leadX = this.xTargetVel * 3;
                this.leadY = -this.yTargetVel * 3;
                
            }
            if (this.targetBelow && !this.targetRight) {
                
                this.leadX = -this.xTargetVel * 3;
                this.leadY = -this.yTargetVel * 3;
                
            }
            if (!this.targetBelow && this.targetRight) {
                
                this.leadX = this.xTargetVel * 3;
                this.leadY = this.yTargetVel * 3;
                
            }            
            
            
            
            
            
            //}
            
            }
            
            if (this.closeToPlayer) {
            
                this.moveAway = true;            
            
            }
            else {
                
                this.moveAway = false;
                
            }
            
            if (this.moveAway) {
                
                this.randomMove = false;
                
                if (this.targetBelow) {
                    
                    this.yDir = 1;
                    
                }
                else if (!this.targetBelow) {
                    
                    this.yDir = 2;
                    
                }
                if (this.targetRight) {
                    
                    this.xDir = 1;
                    
                }
                else if (!this.targetRight) {
                    
                    this.xDir = 2;
                    
                }
                
            }
            else {
                
                this.randomMove = true;
                
            }
            
            //up random stop
            this.xRandomStop ++;
            this.yRandomStop ++;
            
            // to make random stops
            if (this.xRandomStop > this.xRandom * random(3.5, 4.4)) {
                
                this.xRandomStop = 0;
                
                this.xRandom = random(30, 80);
                
            } 
            if (this.yRandomStop > this.yRandom * random(3.5, 4.4)) {
                
                this.yRandomStop = 0;
                
                this.yRandom = random(30, 80);
                
            } 
              
                
        }
        else {
            
            this.closeToPlayer = false;
            this.randomMove = false;
            
        }

            if (this.randomMove) {
                
                this.randomTimer ++;
                
                if (this.randomTimer > 80) {
                    
                    this.randomTimer = 0;
                    
                    this.xDir = floor(random(1, 3));
                    this.yDir = floor(random(1, 3));
                    
                }
                
            }
        
            //directions
            if (this.xDir === 1) {
                
                if (this.xRandomStop < this.xRandom && this.yRandomStop < this.yRandom) {
                
                  
                
                }
                else {
                    
                    this.xVel = -this.speed;                    
                    
                }
                
            }   
            else if (this.xDir === 2) {
                
                if (this.xRandomStop < this.xRandom && this.yRandomStop < this.yRandom) {
                
                  
                
                }
                else {
                    
                    this.xVel = this.speed;                    
                    
                }
                
                
            }
            if (this.yDir === 1) {
                
                if (this.yRandomStop < this.yRandom) {
                
                    
                
                }
                else {
                    
                    this.yVel = -this.speed;                    
                    
                }
                
            }   
            else if (this.yDir === 2) {
                
                if (this.yRandomStop < this.yRandom) {
                
                    
                
                }
                else {
                    
                    this.yVel = this.speed;                    
                    
                }                
                
            }         
        
    },
    
    shoot: function() {

        //if it has a target
        if (this.hasTarget) {
            
            //make the shoot timer go up
        this.shootTimer ++;
        
        //DIFFERENT GUNS:
        
        //machine gun path
        if (this.gunPath === 'machine gun') {
            
            //change the shoot length
            this.shootLength = 20 - ((this.gun - 1) * 2.5);
            
            //change the bulletUp
            if (this.gun === 1) {
                
                this.bulletUp = 50;
                
            }
            if (this.gun === 2) {
                
                this.bulletUp = 65;
                
            }
            if (this.gun === 3) {
                
                this.bulletUp = 70;
                
            }
            if (this.gun === 4) {
                
                this.bulletUp = 70;
                
            }
            if (this.gun === 5) {
                
                this.bulletUp = 70;
                
            }
            
            //when shooting
            if (this.shootTimer > this.shootLength) {
                
                //reset the shoot timer
                this.shootTimer = 0;
                
                /* so i can make the bullet spawn
                at the tip of the gun instead of
                the center of the player       */
                
                var bulletX = cos(this.rot) * this.bulletUp;
                var bulletY = sin(this.rot) * this.bulletUp;
                
                //make the bullet
                bullets.push(
                    
                    new shoot(this.x + bulletX, this.y + bulletY, 6, 
                    this.rot, 8 + ((this.gun) / 2.4), this.gunPath, this.gun,
                    this, this.username, this.gunLvlDamageBonus)
            
                );    

            }
            
        }
        
        }

        
    },
    
};
players.push(new Enemy(-200, -400));
players.push(new Enemy(200, -400));


/*-******************************************************-*/



/**** GAME OBJECTS ****/




/*-******************************************************-*/



/**** GAME UI ****/

//pop ups
var Popup = function(x, y, w, h, type, txt) {
    
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.type = type;
    this.txt = txt;
    
    this.startY = y;
    
    this.timer = 0;
    
    this.health = 1;
    this.toY = y + 100;
    
    this.beforeY = y - 50;
    this.opacity = 0;
    
}; 
Popup.prototype = {
    
    display: function() {
        
        //display image based on type
        pushMatrix();
        translate(this.x, this.y);
        scale(this.w / 325, this.h / 50);
        
        //regular pop up
        if (this.type === 1) {
            
            image(imgs.popupSquare, 0, 0, 325, 40);
            
            textSize(12);
            
            text(this.txt, 0, 0);
            
        }

        //kill popup
        if (this.type === 2) {
            
            fill(255, this.opacity);
            textSize(12);
            
            text(this.txt, 0, this.beforeY - this.y);
            
        }        
        
        popMatrix();
        
    },
    
    run: function() {
        
        //regular pop up
        if (this.type === 1) {
            
            this.timer ++;
            
            if (this.timer < 100) {
            
                this.y = lerp(this.y, this.toY, 0.02);
            
            }
            
            if (this.timer > 250 && this.timer < 350) {
                
                this.y = lerp(this.y, this.startY, 0.02);
                
            }
            
            if (this.timer > 300) {
                
                this.health = 0;
                
            }
            
        }

        if (this.type === 2) {
            
            //add to timer
            this.timer ++;
            
            //lerp before Y
            this.beforeY = lerp(this.beforeY, this.y, 0.1);
            
            //timer less then 120
            if (this.timer < 120) {
            
                this.opacity += 3;
            
            }
            if (this.timer >= 120) {
                
                //lower opacity
                this.opacity -= 3;
                
                //opacity less or equal to zero
                if (this.opacity <= 0) {
                    
                    //no more health
                    this.health = 0;
                    
                }
                
            }
            
        }
        
    },
    
};

//chat
var Chat = function(x, y, w, h, txt) {
    
    this.x = x;
    this.y = y;
    this.startY = y;
    this.w = w;
    this.h = h;
    this.txt = txt;
    this.opacity = 0.1;
    this.chatLength = chat.length;
    this.fadeOutSpeed = 2;
    this.die = 0;
    this.goUp = 0;
    
};
Chat.prototype = {
    
    run: function() {
        
        //display
        pushMatrix();
        translate(this.x, this.y);
        scale(this.w / 250, this.h / 30);
        
        noStroke();
        //back rectangle
        fill(255, this.opacity / 3.64285714286);
        rect(0, 0, 250, 30);
        
        popMatrix();
        
        textAlign(LEFT, CENTER);
        fill(255, this.opacity);
        textSize(12);
        
        //text
        text(this.txt, this.x + -150, this.y);
        
        textAlign(CENTER, CENTER);
        
        if (this.y < 250) {
            
            //make the message disappear if its high up
            this.opacity -= this.fadeOutSpeed;
            
        }
        else {
            
            //die timer
            this.die ++;

            if (this.die > 300) {
                
                //fade out
                this.opacity -= this.fadeOutSpeed;
                
            }
            else {
               
                //fade in
                this.opacity += this.fadeOutSpeed * 2;
                
                if (this.opacity > 255) {
                    
                    this.opacity = 255;
                    
                }
                    
            }
            
        }
 
        //find how much to go up
        this.goUp = (-((chat.length - 1) - this.chatLength)) * 40;
        
        if (this.startY + this.goUp < this.y) {
        
            //make it move up when a new message pops up
            this.y = lerp(this.y, this.startY + this.goUp, 0.1);
        
        }
        
    },
    
};

//kill leaderboard
var killLeaders = function(x, y, r) {
    
    this.x = x;
    this.y = y;
    
    this.startY = y;
    this.hideY = -(r / 2) - 2;
    
    this.r = r;
    
    this.hide = false;
    this.hideTimer = 0;
    this.hideSpeed = 0.1;
    
    this.buttonX = width - 180;
    this.buttonY = 22;
    this.buttonSize = 24;
    this.buttonH = 1;
    
    this.leadLength = 0;

      
};
killLeaders.prototype = {
    
    display: function() {
        
        lead = [];
        
        //run a loop of the players
        for (var i = 0; i < players.length; i ++) {
            
            //push the kills for the lead based on the players
            lead.push(
            {    
                
                kills: players[i].kills,
                username: players[i].username,
                
            }    
            );
            
        }
        
        //function to sort lead by kills
        lead.sort(function(a, b) {
            
            //sort
            return b.kills - a.kills;
            
        });
        
        //image
        image(imgs.killLeaderboard, this.x, this.y, this.r, this.r);
        
        //display text
        textSize(10);
        fill(255);

        textAlign(LEFT, CENTER);
        
        if (players.length >= 9) {
            
            this.leadLength = 9;
            
        }
        else {
            
            this.leadLength = players.length;
            
        }
        
        for (var i = 0; i < this.leadLength; i ++) {
            
            textSize(9);
            textAlign(LEFT, CENTER);
            
            text(lead[i].username, this.x - 48, this.y - 52 + (i * 15));
            
            textAlign(CENTER, CENTER);
            textSize(8);
            
            
            text(lead[i].kills, this.x + 65, this.y - 52 + (i * 15));
            
        }

        textAlign(CENTER, CENTER);        
        
        //button texture
        pushMatrix();
        translate(this.buttonX, this.buttonY);
        rotate(this.buttonH * 180);
        
        image(imgs.leaderButtonTexture, 0, 0, 
              this.buttonSize, this.buttonSize);
        
        popMatrix();
        
        //if hovering over the circle
        if (mouseRect(this.buttonX, this.buttonY, 
                      this.buttonSize, this.buttonSize)) {
            
            //change cursor
            cursor(HAND);
            
                pushMatrix();
                translate(this.buttonX, this.buttonY);
                rotate(this.buttonH * -180);
            
            //draw image again to make an overlay    
            image(imgs.leaderButtonTexture, 0, 0, 
                  this.buttonSize, this.buttonSize);
            
            popMatrix();
          
            //clicking
            if (click && this.hideTimer >= 15) {
                
                /* make it hidden or not hidden
                   based on what it is          */
                this.hide = !this.hide;
                
                //reset hide timer
                this.hideTimer = 0;
                
            }
            
            
        }
        
        //update hide timer
        if (this.hideTimer <= 20) {
            
            this.hideTimer ++;
            
        }
        
        //hiding
        if (this.hide) {
            
            //go hide
            this.y = lerp(this.y, this.hideY, this.hideSpeed);
            
            //move x button
            this.buttonX = lerp(this.buttonX, width - 40, this.hideSpeed);

            //flip button h
            this.buttonH = lerp(this.buttonH, -1, this.hideSpeed);
            
        }
        else {
            
            //come back out
            this.y = lerp(this.y, this.startY, this.hideSpeed);

            //move x button
            this.buttonX = lerp(this.buttonX, width - 180, this.hideSpeed);

            //flip button h
            this.buttonH = lerp(this.buttonH, 2, this.hideSpeed);
            
        }
        
    },
    
};
var killsLeaderboard = new killLeaders(width - 85, 85, 150);


//game background
var gameBackground = function() {

        background(135, 113, 31);
    
        //loop
        for (var i = -cam.arenaW + 300; i < cam.arenaW; i += 600) {
              
            //loop   
            for (var j = -cam.arenaW + 300; j < cam.arenaW; j += 600) {
                    
                    //ground texture image
                    image(imgs.groundTexture, i, j, 600, 600);
                
            }                
                
        }
    
};

//top left map
var gameMap = function(x, y, r) {
    
    rectMode(CENTER);
    
    pushMatrix();
    translate(x, y);
    scale(r / 200);
    
    stroke(0, 200);
    strokeWeight(3);
    fill(0, 40);
    
    rect(0, 0, 200, 200);
    
    strokeWeight(1);
    stroke(0, 40);
    
    for (var i = -100; i < 100; i += 20) {
        
        line(i, -100, i, 100);
        
    }
 
    for (var i = -100; i < 100; i += 20) {
        
        line(-100, i, 100, i);
        
    } 
    
    //players
    for (var i = 0; i < players.length; i ++) {
        
        if (players[i] === player) {
        
            fill(46, 217, 37);
            ellipse(players[i].x / (5.5 + cam.arenaW / r), 
            players[i].y / (5.5 + (cam.arenaH / r)), 10, 10);
        
        }
        else {
            
            fill(217, 39, 39);
            ellipse(players[i].x / (5.5 + cam.arenaW / r), 
            players[i].y / (5.5 + (cam.arenaH / r)), 10, 10);            
            
        }
        
        
    }
    
    popMatrix();
    
};

//top left stats
var playerStats = function(x, y, r) {
    
    pushMatrix();
    translate(x, y);
    scale(r / 50);
        
        textSize(14);
        textFont(createFont("Trebuchet MS Bold"));
        textAlign(LEFT, CENTER);
        
        //icons
        
        //kills icon
        image(imgs.skullIcon, -45, 0, 20, 20);
        
        //people icon
        image(imgs.personIcon, 2, 0, 20, 20);        
        
        //text
        fill(255);
        
        //kill count
        text(player.kills, -30, 0);
        text(players.length, 18, 0);
    
        textAlign(CENTER, CENTER); 
    
    popMatrix();
    
};

//player bottom left stats (health bar)
var playerBottomLeftStats = function(x, y, r) {
    
    this.x = x;
    this.y = y;
    this.r = r;
    
    this.barW = 150;
    this.dispW = 150;
    
};
playerBottomLeftStats.prototype = {
    
    display: function() {
        
        pushMatrix();
        translate(this.x, this.y);
        scale(this.r / 50);
        
        imageMode(CORNER);
        image(imgs.healthBar, -49, -10, this.dispW, 20);        
        
        imageMode(CENTER);
        
        image(imgs.healthBarOutline, 0, 0, 206, 58);
        
        popMatrix();
        
        //health bar logic
        this.barW = (player.health / player.maxHealth) * 150;

        this.barW = Math.min(this.barW, 150);
        
        this.dispW = lerp(this.dispW, this.barW, 0.15);
        
    },
    
};
var pblsHealthBar = new playerBottomLeftStats(120, height - 46, 50);

/*-******************************************************-*/



/**** LOAD SCENE ****/

var load = function() {
    
    //style the text
    textFont(createFont("Trebuchet MS Bold"));
    textAlign(CENTER, CENTER);
    
    if (curLoad < Object.keys(imgs).length) {
        
        background(255, 0);
        
        //create the img variable
        var img = imgs[Object.keys(imgs)[curLoad]];
        
        //run the image as a function from imgs
        img.d();
        
        //get the object after its loaded
        imgs[Object.keys(imgs)[curLoad]] = get(0, 0, img.w, img.h);
        
        //end the snapshot
        background(0, 0, 0, 0);
        
        //add to curLoad so it loads the images
        curLoad ++;
        
        //once the imgs are loaded, change the scene
        if (curLoad === Object.keys(imgs).length) {
            
            scene = loadTo;
        
        }
        
    }
    
    //display loading screen
    
    image(imgs.loadBG, width / 2, height / 2, width, height);
    
    fill(255);
    textSize(width / 24);
    
    //"loading... ___%" text
    text("Loading " + Object.keys(imgs)[curLoad], 
    width / 2, 
    height / 2.1);
    
    noFill();
    stroke(255);
    strokeWeight(4);
    
    rect(width / 2, height / 1.8, width / 1.6, height / 14);
    
    rectMode(LEFT);

    noStroke();

    
    //white loading sreen

    fill(255);

    rect((width / 2) / 2.56, (height / 1.79) / 1.06, ~ ~ (
    curLoad / + Object.keys(imgs).length) * (width / 1.64), height / 17);
    
    rectMode(CENTER);
    
    noStroke();
    
    
    
};


/*-******************************************************-*/



/**** GAME SCENE ****/

var game = function() {

    background(135, 113, 31);
    
    //translate based on the camera
    pushMatrix();
    translate(cam.x, cam.y);
        
        noStroke();
        
        //display the background titles
        gameBackground();

        //display and run bullets
        for (var i = bullets.length - 1; i >= 0; -- i) {
        
            //bullets
            bullets[i].display();
            bullets[i].run();
            
            //if bullets health less or equal to zero
            if (bullets[i].health <= 0) {
                
                //destroy bullets
                bullets.splice(i, 1);
                continue;
                
            }
            
        }
    
        //run loop for players (player and bots)
        for (var i = players.length - 1; i >= 0; -- i) {
        
            //display and run players
            players[i].display();
            players[i].movement();
            players[i].run();
            players[i].shoot();
        
            //if its a bot and its dead
            if (players[i] !== player && players[i].health <= 0) {
                
                //give the correct player the kill
                players[i].killed.kills ++;
                
                //display pop up
                chat.push(new Chat(445, 550, 350, 30, players[i].username + " was shot by " + players[i].killer));
                
                //if you killed them
                if (players[i].killed === player) {
                    
                    //create the popup
                    popups.push(new Popup(300, 200, 400, 61.5, 2, 
                        "You killed " + players[i].username));
                    
                }
                
                //change target
                players[i].killed.target = null;
                
                //splice it
                players.splice(i, 1);
                
                //skip frame
                //continue;
                
            }
            else if (players[i] === player && players[i].health <= 0) {
                
                
                
            }
        
        }
        
    
    popMatrix();
    
    
    /** GAME UI **/
    
    //top left map
    gameMap(70, 70, 110);
    
    //top left stats
    playerStats(70, 140, 50);
    
    //kill leaderboard
    killsLeaderboard.display();
    
    //bottom left health
    pblsHealthBar.display();
    
        //loop for popups
        for (var i = popups.length - 1; i >= 0; -- i) {
        
            //display and run popups
            popups[i].display();
            popups[i].run();
        
            //no health
            if (popups[i].health <= 0) {
                
                //splice it
                popups.splice(i, 1);
                
            }
        
        }

        //loop for chat
        for (var i = chat.length - 1; i >= 0; -- i) {
        
            //run chat
            chat[i].run();
        
            //if its a bot and its dead
            if (chat[i].opacity <= 0) {
                
                //splice it
                chat.splice(i, 1);
                
            }
        
        }
    
    ////////////////////////
    
    //make the camera go to the player if your within the arena (x coord)
    if (player.x > (-cam.arenaW + (width / 2)) && player.x < (cam.arenaW - width / 2)) 
    {
    
    //lerp camera
    cam.x = lerp(cam.x, ((width / 2) + 30) - player.x - (player.r / 2), 0.14) | 0; 
    
    }
    
    //make the camera go to the player if your within the arena (y coord)
    if (player.y > (-cam.arenaH + (height / 2)) && player.y < (cam.arenaH - height / 2)) 
    {
    
    //lerp camera
    cam.y = lerp(cam.y, ((height / 2) + 30) - player.y - (player.r / 2), 0.14) | 0; 
    
    }
    
    
    
};


/*-******************************************************-*/



/**** SCENES ****/




/*-******************************************************-*/



/**** DRAW FUNCTION ****/


draw = function() {
    
    //make the cursor default to arrow
    cursor(ARROW);

    
    switch(scene) {
        
        //display and run loading scene
        case 'load':
            
            load();
        
        break;
        
        //display and run game scene
        case 'game':
            
            game();
            
        break;
        
    }
    
    //click becomes false
    click = false;
    
};



/*-******************************************************-*/



/**** MOUSECLICKED FUNCTION ****/

//when mouse is clicked
mouseClicked = function() {
    
    //click is true
    click = true;
    
};


/*-******************************************************-*/

// var maxHealth = 259;  // Set your maximum health value
// var currentHealth = 280;  // Set your current health value

// // Calculate the width of the health bar as a percentage of the maximum health
// var barWidth = (currentHealth / maxHealth) * 100;

// // Ensure the width is capped at 100 to prevent it from exceeding the maximum
// barWidth = Math.min(barWidth, 100);

// // Now, barWidth represents the width of the health bar
// println("Health Bar Width: " + barWidth);
