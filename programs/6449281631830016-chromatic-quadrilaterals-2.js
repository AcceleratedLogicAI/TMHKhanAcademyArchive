/** CHROMATIC QUADRILATERALS 2 - my thirty-ninth game! **/

/*
 - Creator: Green Ghost @GreenGhost1
 - Started: 11/21/2018
 - Finished: 11/21/2022
 - Released: 11/21/2022
 - Notes: Don't leave the program until the loading screen appears, it might not load or Oh Noes could throw a random error for no reason. If this does happen, try reloading the page.
*/

/* ABOUT -=-+ 
    In 2018, I created the first version of this game at a friend's house and called it "Boom". We liked playing multiplayer computer games and I wanted to create a custom one; I believe it was inspired by the game "Arena" on Scratch (https://scratch.mit.edu/projects/142035134/ [also there's an updated version of that game too; it looks awesome]). Anyways, it sucked. But out of that little three player game with weird mechanics came the first Chromatic Quadrilaterals game.
    This game was designed to be played with people. It focused on being fun rather than being perfect. Turns out everyone else enjoyed it as much as my friends and I did, as it was a big hit!
    Fast forward four years to 2022, and I finally find the motivation to finish the second game after four years of on and off work. I tried to keep Chromatic Quadrilaterals 2 as fun as the first version, while improve the game mechanics, features, and overall style! This second game turned out to be massive, but I'm glad I finished it as I pushed myself to fit everything I could think of in it. 
    Every character in the game was created for someone in real life! Huge shoutout to all the people who gave me ideas and feedback, and also encouraged me to actually finish this game!
    On a sidenote, there's an interactive Easter egg on the menu scene, see if you can find it!
    
    ~GG
*/

/* CREDITS -=-+
 - Credit to xacer @xacer for the idea to fix the text when using Brave browser!
 - Credit to an article written by Tyler Glaiel for the code to keep the game running at a consistent frame rate!
 - Credit to Mike Kamermans on Stack Overflow for his shearing formula using rotation and scaling!
 - Thanks to TheDoughSmith @theDoughSmith for pointing out some bugs to me, it helps me a lot to view the program with new eyes!
 - Credit to my friends who gave me name ideas because it was actually a lot harder than I thought it would be to think of them!
 
 Khan Academy skin credits:
 - PSI-portal @pkstarstormB
 - Porygon4 @kaid_8496956695044063412734567
 - ice to meet you @HTMLCoder4life
 - Velvet Faith (It's the space in between the "Velvet" and the "Faith") @velvetfaith
 - S. M. V. @MildlyAwkward
 - Weedy Camel @Imraan2009
 - No Name @Logan4ever
 - Electric Dolphin @Dolphin0002

...Also Levi @LeviCoder for a very special skin (but don't tell anyone)
*/

/*
    In CQ v1 you had a projectile limit and couldn't shoot until a bullet had collided with something (problematic for guns with slower projectiles and unfair at close range). Now instead of waiting for bullets to collide with an object, you have an automatic reload time (which varies depending on the gun) which adds consistency to how each gun acts. On top of that, I’ve added new guns (5) and made some changes to the more interesting weapons. Here are the special updates and new guns:
 
 8th weapon (ricochet) — Before it bounced once off of walls, now it bounces twice. It also bounces backwards off the edge of the screen, and if it bounces of the edge of the screen and then off of a block, it angles down instead of up.
 
 9th weapon (bomb) — Before it allowed you to shoot two large squares that would bounce around, eventually “exploding” by expanding, regardless of blocks. It was weird, difficult to control and made no sense. The new version allows you to throw just one bomb, which falls down until it lands on a block (not bouncy). Hitting the fire button (down) a second time ignites the bomb (even midair). The bomb releases particles instead of expanding, each causing damage if it hits another player which allows you to hit multiple targets. They also disappear if they hit a block, which just makes sense.
 
 11th weapon (blunderbuss) — Shoots three projectiles at a time in a wide angle. It also gives you knockback, shooting you backwards across the map (can be frustrating at times, but is also good for a quick getaway).
 
 12th weapon (poison) — Other players become poisoned when you hit them, causing them ongoing damage. This effect only works until they’re down to half a life.
 
 13th weapon (flame thrower) — Releases particles, similar to the bomb.
 
 14th weapon (laser) — Shoots across the map until it hits something, so it’s hard to miss.
 
 15th weapon (knife) — Close range weapon, also causes knockback to other players.
*/ // GUN UPDATES -=-+

/* 
GAME
- 20 new characters (including Alternate and Original)
- 5 new weapons
- 8 new arenas (plus mobs in some of them)
- New game mode (points mode) + power ups
- Improved gun mechanics

GRAPHICS
- Improved graphics in general (backgrounds, UI, players, blocks, intro)
- Improved menu design
- Cool thumbnail image
- Displays player stats better
- New winner scene (multiple winners displayed in points mode)

PERFORMANCE
- Consistent frame rate
- Better collisions (mainly for the viking)
- Improved AI - They now check for getting stuck and try to get unstuck, as well as trying to survive block degeneration.

SETTINGS
- Volume control slider
- Pause settings (change player skins and mode; delag; sound on/off in game)
- Control over the rounds needed to win the game/time the game will take.
- Better player select system (player, bot, no player)
- Delag option
- Gun shuffling
- Block degeneration modes (top down, bottom up, random)

MISCELLANEOUS
- More juicing
- Notification pump stystem
- Fixes text for Brave Browser
- More info on the instructions page (guns, mobs)
- Cute dancing squares

 v2.4 - The KA Update (released 5/1/23)
- Eight new characters by programmers from KA (and maybe a secret one too)!
- Three new alternate characters!
- Lives degenerate radially (like in the original game, but still heart shaped)!
- Power-ups now do a better job of staying on the screen!
- Also some styling/juicing additions and a few minor bug fixes...

 v2.5 - Quality of Life Update (released 1/25/24)
- Two new "classic" characters
- New level select system
- Character select code updated (refactored code, players set to "none" are faded out)
- Magic Library's portal updated (three teleportation destinations instead of two, added randomization, improved teleportation animation)
- Added a hazard toggle button (you can turn off lava, turrets, ghosts and fragmenters)
- Also changed some of the background colors 'cause I realized they were ugly

*/ // GENERAL UPDATES -=-+

// Makes everything smoother
smooth();
size(600, 600, P2D);

// Fixes the text for Brave users!
var iAmUsingBrave = iAmUsingBrave || false, textTest = false;

function fixTxt(txt, x, y) {
    text(txt, x, y - (iAmUsingBrave ? 4 : 0));
}

/** BASIC VARIABLES **/
// {
    // Scene variables
    var scene;
    var game, menu, settings, instructions, options, choosePlayers, chooseArena, pause, win, logoScene;
    var run;
    var helpScene = 0;
    var worldTime = 0;
    var mobTimer = 0;
    
    // Mouse events
    var click, overButton;

    // Frame rate
    var mainFrameRate = 45;
    var fps = mainFrameRate; // Changes to 60 for the logo
    var framesRun = 0;
    
    // Map variables
    var level = 0, newRound, setToGame;
    
    // Predefines constructors
    var Player, Block, Robot, Mob, Particle;
    var PolyButton, Button, Slider;
    
    // Object sizes
    var blockSize = 40, playerSize = blockSize / 4 * 3;
    
    // Objects and object arrays
    var blocks = [], players = [], mobs = [];
    var alivePlayers = [];
    var viking, lavaBlock, current, portal, powerUp;
    var drawPlayer;
    
    // Scaling
    var widthInBlocks = width / blockSize, heightInBlocks = height / blockSize;
    
    // Movement
    var gravityAmount = 0.565, jumpPower = 12;
    var playerSpeed = 4.5;
    var keys = {};
    var bombShake = 0;
    
    // The class and skin of the winner of a game
    var winnerC, winnerS;
    
    // For skipping
    var showSkip = false;
    var randWinner;
    
    // For degeneration
    var degenTime = 30;
    
    // Control game options
    var gameOptions = {
        delag : false,
        gameMode : 0,
        degenMode : 0,
        shuffleGuns : false,
        sound : true,
        volume : 100,
        rounds : 15,
        quick : false,
        hazards : true,
        time : {min : 2, sec : 0, frames : 0}
    };
    
	// List of possible starting positions in PvP mode
	var startPositions = (function() {
		startPositions = [
			{x : 1, y : 0},
			{x : widthInBlocks - 2, y : 0},
			{x : 1, y : heightInBlocks - 2},
			{x : widthInBlocks - 2, y : heightInBlocks - 2}
		];
		startPositions.forEach(function(val) {
			val.x *= blockSize;
			val.y *= blockSize;
		});
		return startPositions;
	})();
    
    // Amount of players left alive
    var playersAlive = 4;
    
    // Predefine some variables
    var images = images || {
        backgrounds : [], 
        blocks : [],
        menu : [],
        lives : []
    };
    var loadingScreen = loadingScreen || undefined;
    var generateMap;
    var gear;
    
    // For running at correct frame rate
    var deltaTime = 0, prevTime = millis(), accumulator = 0;
    
    // For player buttons
    var playerButtonPos = [
        {x : 180, y : 230},
        {x : 420, y : 230},
        {x : 180, y : 410},
        {x : 420, y : 410}
    ];
    
    // Predefine objects and functions for later
    var collide, rectToMouse, rectToMouse2, popUp, transition, gameIntro, countIn, message, roundTimer, mist, drawDate, snow;
    
    // Biggest score
    var maxScore = 0, maxScoreCount;
    
    // For player position shuffling
	var takenPositions = [false, false, false, false];
	var findPosition;
	
    // Green Apple
    var danceMode = false, danceFade = 0, danceTime = 0;
    var menuApple = {x : 70, y : 455, sz : 64, r : 0, dancing : false};
    var diamonds = [];
    for (var i = 0; i < 100; i++) {
        diamonds.push({x : random(width), y : random(height), sz : random(10, 30), phase : random(360)});
    }
    
    // Menu animation
    var menuTimer = 0;
// }

// Fonts
var fonts = [
	createFont("FreeSans", 20),       // 0
	createFont("FreeSans", 25),
	createFont("FreeSans", 30),
	createFont("FreeSans", 28),
	createFont("FreeSans", 18), 
	createFont("monospace", 20),      // 5
	createFont("FreeSans", 22),
	createFont("monospace", 10),
	createFont("monospace", 45),
	createFont("monospace", 65),
	createFont("FreeSans Bold", 90),  // 10
	createFont("FreeSans Bold", 70),
	createFont("FreeSans Bold", 40),
	createFont("FreeSans Bold", 100),
	createFont("FreeSans Bold", 150),
    createFont("FreeSans Bold", 35),  // 15
    createFont("FreeSans Bold", 20),
    createFont("FreeSans Bold", 320),
    createFont("FreeSans Bold", 200),
    createFont("FreeSans Bold", 500),
    createFont("FreeSans Bold", 30)   // 20
];

// SOUND
// {
	var sounds = [
        getSound("retro/boom1"),      // 0
        getSound("retro/boom2"), 
        getSound("retro/hit2"),
        getSound("retro/rumble"),
        getSound("retro/laser2"),
        getSound("rpg/water-bubble"), // 5
        getSound("retro/laser4"),
        getSound("rpg/battle-swing"),
        getSound("rpg/metal-clink"),
        getSound("rpg/battle-magic"),
        getSound("rpg/giant-no"),     // 10
        getSound("rpg/giant-hyah"),
        getSound("retro/whistle1"),
        getSound("rpg/hit-whack"),
        getSound("rpg/step-heavy")
    ];
    
    function useSound (sound) {
        if (gameOptions.sound) {
            playSound(sounds[sound]);
        }
    }
    
    function setVolume (percent) {
        percent /= 100;
        for (var i = 0; i < sounds.length; i++) {
            sounds[i].audio.volume = percent;
        }
    }
// }

/** PARTICLE EFFECTS **/
// {
    var particles = [];
    Particle = (function() {
        Particle = function(x, y, ang, shape, sz, color, opac, fade, speed) {
            this.x = x || 0;
            this.y = y || 0;
            this.ang = ang || 0;
            this.shape = (shape || "circle").toLowerCase();
            this.sz = sz || 15;
            this.color = color || color(0, 0, 0);
            this.opac = opac || 100;
            this.fade = fade || 5;
            this.speed = speed || 0;
            this.dead = false;
        };
        
        Particle.prototype.run = function() {
            this.opac -= this.fade;
            this.x += cos(this.ang) * this.speed;
            this.y += sin(this.ang) * this.speed;
            
            if (this.opac <= 0) {
                this.dead = true;
            }
        };
        
        Particle.prototype.display = function() {
            noStroke();
            pushMatrix();
            translate(this.x, this.y);
            rotate(this.ang + worldTime * this.speed * 3);
            fill(this.color, this.opac);
            if (this.shape === "circle") {
                ellipse(0, 0, this.sz, this.sz);
            } else {
                rect(-this.sz / 2, -this.sz / 2, this.sz, this.sz);
            }
            popMatrix();
        };
        
        return Particle;
    })();
    
    // For the menu    
    var stars = (function() {
        stars = {};
        
        stars.pts = [];
        
        for (var i = 0; i < 30; i++) {
            stars.pts.push(
                {
                    x : random(width),
                    y : random(height),
                    sz : random(6, 14),
                    r : random(360),
                    spd : random(0.5, 1.5),
                    spin : ((Math.floor(random(2)) * 2) - 1) * random(1.5, 2)
                }
            );
        }
        
        stars.run = function() {
            if (gameOptions.delag) {
                return;
            }
            for (var i = 0; i < this.pts.length; i++) {
                this.pts[i].y -= this.pts[i].spd;
		this.pts[i].x += this.pts[i].spd / 4;
                this.pts[i].r = (this.pts[i].r + this.pts[i].spin) % 360;
                if (this.pts[i].y < -15) {
                    this.pts[i].y = height + 15;
                }
                if (this.pts[i].x > width + 15) {
                    this.pts[i].x = -15;
                }
            }
        };
        
        stars.display = function(clr) {
            if (gameOptions.delag) {
                return;
            }
            noStroke();
            for (var i = 0; i < this.pts.length; i++) {
                if (clr === true) {
                    colorMode(HSB);
                    fill(map(this.pts[i].y, -15, height + 15, 0, 25), 150, 255);
                    colorMode(RGB);
                } else {
                    fill(255, 255, 245, 50);
                }
                beginShape();
                for (var j = 0; j < 5; j++) {
                    vertex(
                        this.pts[i].x + cos(j * 144 + this.pts[i].r) * this.pts[i].sz,
                        this.pts[i].y + sin(j * 144 + this.pts[i].r) * this.pts[i].sz
                    );
                }
                endShape();
            }
        };
        
        return stars;
    })();
// }

/** MOTION **/
// {
    // Smooth motion
    Math.smooth = function(pos, dest, div) {
        return (dest - pos) / div;
    };
	
	// Bouncy motion
	var Bounce = (function() {
		Bounce = function(pos, dest, speed) {
			this.pos = pos;
			this.dest = dest;
			this.speed = speed;
			this.veloc = Math.smooth(this.pos, this.dest, 5);
			this.start = true;
		};
		
		Bounce.prototype.move = function() {
            if (this.start) {
		        this.veloc --;
		    } else {
		        this.veloc /= (1 + this.speed / 28);
				this.speed += Math.smooth(this.speed, 0, 28);
		    }
			if (this.pos < this.dest) {
				this.veloc += this.speed;
			} else if (this.pos > this.dest) {
			    this.veloc -= this.speed;
			    this.start = false;
			}
			if (Math.abs(this.pos - this.dest) < this.speed && Math.abs(this.veloc) < 2) {
				this.pos = this.dest;
				this.veloc = 0;
			} else {
				this.pos += this.veloc;
			}
		};
		
		Bounce.prototype.getPos = function(div) {
		    return this.pos / div;
		};
		
		return Bounce;
	})();
	
	// Dancing
    var danceAmt;
    var danceSpeed = 2;
    function dance (x, y, sz, speed, graphic) {
        pushMatrix();
        translate(x, y);
        scale(sz / 100, sz / 100);
        
        if ((worldTime * 5 * speed) % 360 < 180) {
            rotate(sin(worldTime * 10 * speed) * 30);
        } else {
            danceAmt = map(sin((((worldTime - 135) * 5 * speed) % 180) * 2), -1, 1, 0.5, 1);
            scale(2 - danceAmt, danceAmt);
        }
        
        graphic();
        
        popMatrix();
    }
// }

/** Entity information (players, guns, mobs) **/
// {
    // Player information
    function PlayerStat (fill, stroke, name, func) {
        return {
            fill : fill || color(100, 100, 100),
            stroke : stroke || color(255, 255, 255),
            name : name || "Player",
            func : func || function() {}
        };
    }
    
    // Player stats
    var stats = {
        original : [
            PlayerStat(color(255, 0, 0), color(255, 255, 255), "OG Red Apple"),
            PlayerStat(color(0, 255, 0), color(255, 255, 255), "OG Green Apple"),
            PlayerStat(color(0, 0, 255), color(255, 255, 255), "OG Blue Apple")
        ], classic : [
            PlayerStat(color(60, 90, 255), color(255, 255, 255), "Dr. Relative", function(sz, eyePlus) {
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                pushMatrix();
                translate(sz / 32 * 3, 0);
                for (var i = 0; i < 6; i++) {
                    triangle(-sz / 10, 0, sz / 10, 0, sin(i * 175) * 10, -sz / 3 + sin(i * 215) * sz / 10);
                    translate(sz / 6, 0);
                }
                popMatrix();
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                line(sz / 4 * 3, sz / 3 * 2, sz / 2, sz / 4 * 3);
                noStroke();
                fill(100, 100, 100);
                rect(-sz / 90, 0, sz / 45 * 46, sz / 6);
                fill(150, 150, 150);
                ellipse(sz / 10 * 3, sz / 11, sz / 5, sz / 6);
                ellipse(sz / 10 * 7, sz / 11, sz / 5, sz / 6); 
                // Dr. Relative
            }),
            PlayerStat(color(255, 255, 255, 0), color(100, 100, 100), "Nobody", function(sz, eyePlus) {
                strokeJoin(ROUND);
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                beginShape();
                vertex(sz / 5 * 4, sz / 4 + eyePlus);
                vertex(sz / 8 * 5, sz / 16 * 5 + eyePlus);
                vertex(sz / 5 * 4, sz / 8 * 3 + eyePlus);
                endShape();
                beginShape();
                vertex(sz / 5, sz / 4 + eyePlus);
                vertex(sz / 8 * 3, sz / 16 * 5 + eyePlus);
                vertex(sz / 5, sz / 8 * 3 + eyePlus);
                endShape();  
                // Nobody
            }),
            PlayerStat(color(130, 0, 255), color(255, 255, 255), "Da Witch", function(sz, eyePlus) {
                strokeJoin(ROUND);
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                arc(sz / 8 * 5, sz / 8 * 5, sz / 4, sz / 4, -30, 150);
                quad(sz / 3, 0, sz, sz / 10, sz * 1.3, 0 - sz / 2, sz / 3 * 2, 0  - sz / 3);
                stroke(0, 0, 0);
                strokeWeight(sz / 45 * 2);
                noFill();
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 60, 150);
                beginShape();
                vertex(sz / 15 * 11, sz / 4 + eyePlus);
                vertex(sz / 5 * 3, sz / 16 * 5 + eyePlus);
                vertex(sz / 15 * 11, sz / 8 * 3 + eyePlus);
                endShape();
                strokeWeight(sz / 8);
                arc(sz / 2.3, sz / 5, sz * 1.5, sz / 2, 230, 330);  
                // Da Witch
            }),
            PlayerStat(color(60, 200, 60), color(255, 255, 255), "Green Apple", function(sz, eyePlus) {
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                fill(10, 150, 10);
                pushMatrix();
                translate(sz / 2, 0);
                rotate(55);
                ellipse(0, -sz / 6, sz / 7, sz / 15 * 4);
                popMatrix();
                fill(90, 60, 50);
                rect(sz / 5 * 2, -sz / 8, sz / 5, sz / 8);
                noFill();
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                pushMatrix();
                translate(sz / 2, sz / 3 * 2);
                beginShape();
                vertex(-sz / 4, 0);
                bezierVertex(-sz / 32 * 7, sz / 12, -sz / 32 * 5, sz / 12, -sz / 8, sz / 12);
                bezierVertex(0, 0, 0, 0, sz / 8, sz / 12);
                bezierVertex(sz / 32 * 5, sz / 12, sz / 32 * 7, sz / 12, sz / 4, 0);
                endShape();
                popMatrix();
                noStroke();  
                // Green Apple
            }),
            PlayerStat(color(100, 60, 20), color(255, 255, 255), "Mon-Mon", function(sz, eyePlus) {
                fill(250, 100, 255, 50);
                ellipse(sz / 4, sz / 8 * 5, sz / 5, sz / 5);
                ellipse(sz / 4 * 3, sz / 8 * 5, sz / 5, sz / 5);
                fill(255, 255, 255, 50);
                arc(sz / 2, 0, sz / 2, sz / 2, 0, 180);
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                stroke(0, 0, 0);
                strokeWeight(sz / 45 * 2);
                noFill();
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 90, 150);
                arc(sz / 5 * 4, sz / 5 + eyePlus, sz / 5, sz / 5, 30, 90);
                noStroke();
                fill(0, 0, 0);
                arc(sz / 2, sz / 8 * 5, sz / 3, sz / 3, 0, 180);
                fill(255, 255, 255);
                pushMatrix();
                translate(-sz / 6, 0);
                for (var i = 0; i < 4; i++) {
                    triangle(sz / 2 + i * sz / 12, sz / 8 * 5, sz / 2 + i * sz / 12 + sz / 12, sz / 8 * 5, sz / 2 + i * sz / 12 + sz / 24, sz / 4 * 3);
                }
                popMatrix();  
                // Mon Mon
            }),
            PlayerStat(color(0, 0, 0), color(0, 0, 0), "Psycho-Gik", function(sz, eyePlus) {
                fill(70, 70, 70);
                rect(sz / 6, sz / 6 + eyePlus, sz / 3 * 2, sz / 4);
                fill(40, 40, 40);
                rect(0, sz / 6 * 5, sz, sz / 6);
                fill(255, 40, 20);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 6, sz / 6);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 6, sz / 6);
                fill(70, 70, 70);
                rect(sz / 2, sz / 2.8 + eyePlus, sz / 3.1, sz / 20);
                rect(sz / 6, sz / 6 + eyePlus, sz / 3 * 2, sz / 10);
                // Psycho-Gik
            }),
            PlayerStat(color(255, 250, 240), color(250, 245, 230), "Sweet Tooth", function(sz, eyePlus) {
                fill(255, 255, 255, 180);
                quad(0, sz / 3, 0, sz / 3 * 2, sz / 3, sz, sz / 3 * 2, sz);
                quad(0, 0, sz, sz, sz, sz / 3 * 2, sz / 3, 0);
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                arc(sz / 10 * 3, sz / 10 * 3 + sz / 24 + eyePlus, sz / 6, sz / 6, 181, 360);
                arc(sz / 10 * 7, sz / 10 * 3 + sz / 24 + eyePlus, sz / 6, sz / 6, 181, 360);
                strokeJoin(ROUND);
                fill(245, 245, 255);
                beginShape();
                vertex(sz / 4, sz / 3 * 2);
                vertex(sz / 4 * 3, sz / 3 * 2);
                bezierVertex(sz / 3 * 2, sz / 8 * 7, sz / 3, sz / 8 * 7, sz / 4, sz / 3 * 2);
                endShape();
                strokeJoin(MITER);
                noStroke();
                fill(255, 255, 255, 180);
                pushMatrix();
                translate(sz / 10 * 9, 0 - sz / 10);
                rotate(45);
                rect(0, 0, sz / 8, sz / 8);
                popMatrix();  
                // Sweet Tooth
            }),
            PlayerStat(color(255, 140, 255), color(255, 255, 255), "Cherry Blossom", function(sz, eyePlus) {
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                arc(sz / 10 * 3, sz / 10 * 3 + sz / 24 + eyePlus, sz / 6, sz / 6, 181, 360);
                arc(sz / 10 * 7, sz / 10 * 3 + sz / 24 + eyePlus, sz / 6, sz / 6, 181, 360);
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 90, 150);
                arc(sz / 5 * 4, sz / 5 + eyePlus, sz / 5, sz / 5, 30, 90);
                pushMatrix();
                translate(sz / 2, sz / 12 * 7 + eyePlus / 2);
                scale(0.8, 1);
                beginShape();
                vertex(-sz / 4, 0);
                bezierVertex(-sz / 4, sz / 6, 0, sz / 12, 0, 0);
                bezierVertex(0, sz / 12, sz / 4, sz / 6, sz / 4, 0);
                endShape();
                popMatrix();
                noStroke();
                fill(230, 50, 255);
                ellipse(0, sz / 10, sz / 10, sz / 4);
                ellipse(0, sz / 10, sz / 4, sz / 10); 
                // Cherry Blossom
            }),
            PlayerStat(color(60, 105, 80), color(70, 80, 90), "Blarney Stone", function(sz, eyePlus) {
                noStroke();
                fill(70, 80, 90, 100);
                ellipse(sz / 5, sz / 6, sz / 2, sz / 8);
                ellipse(sz / 5 * 3.5, sz / 4, sz / 2, sz / 8);
                ellipse(sz / 2.8, sz / 7 * 3, sz / 2, sz / 8);
                
                ellipse(sz / 5, sz / 7 * 5, sz / 3, sz / 3);
                ellipse(sz / 5 * 4, sz / 7 * 5, sz / 3, sz / 3);
                
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 4, sz / 4);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 4, sz / 4);
                
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 90, 150);
                arc(sz / 5 * 4, sz / 5 + eyePlus, sz / 5, sz / 5, 30, 90);
                pushMatrix();
                translate(sz / 2, sz / 12 * 7 + eyePlus / 2);
                fill(170, 90, 140);
                strokeJoin(ROUND);
                beginShape();
                vertex(-sz / 10, sz / 50);
                vertex(sz / 10, 0);
                bezierVertex(sz / 10, sz / 4, -sz / 35, sz / 5, -sz / 10, sz / 50);
                endShape();
                popMatrix();
                noStroke();
                
                fill(65, 165, 60);
                pushMatrix();
                translate(sz / 2, sz / 7);
                
                popMatrix();
                
                // Blarney Stone
            }),
            PlayerStat(color(255, 120, 0), color(255, 255, 255), "Newton", function(sz, eyePlus) {
                strokeWeight(sz / 40);
                stroke(0, 0, 0);
                line(sz / 10, sz / 10 * 3 + eyePlus, sz / 10 * 9, sz / 10 * 3 + eyePlus);
                fill(255, 255, 255);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 3, sz / 3);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 3, sz / 3);
                noStroke();
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 6, sz / 6);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 6, sz / 6);
                noFill();
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                pushMatrix();
                translate(sz / 2, sz / 3 * 2);
                beginShape();
                vertex(-sz / 4, 0);
                bezierVertex(-sz / 32 * 7, sz / 12, -sz / 32 * 5, sz / 12, -sz / 8, sz / 12);
                bezierVertex(0, 0, 0, 0, sz / 8, sz / 12);
                bezierVertex(sz / 32 * 5, sz / 12, sz / 32 * 7, sz / 12, sz / 4, 0);
                endShape();
                popMatrix();
                noStroke();
                fill(0, 0, 0);
                
                beginShape();
                vertex(sz / 10 * 9, 0);
                bezierVertex(sz / 3 * 2, -sz / 3, sz / 3, 0, 0, -sz / 6);
                bezierVertex(sz / 8, sz / 10, sz / 3 * 2, sz / 20, sz / 10 * 9, 0);
                endShape(); 
                // Newton
            }),
            PlayerStat(color(255, 255, 0), color(255, 255, 255), "El Lubrador Seneval VIII", function(sz, eyePlus) {
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                noFill();
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                arc(sz / 2, sz / 3 * 2.1, sz / 2, sz / 4, 20, 160);
                line(sz / 8 * 3, sz / 8 * 5, sz / 4, sz / 8 * 4.8);
                line(sz / 8 * 5, sz / 8 * 5, sz / 4 * 3, sz / 8 * 4.8);
                strokeWeight(sz / 15 * 2);
                stroke(100, 70, 50);
                arc(sz / 2, -sz / 6, sz / 2, sz / 3, 30, 150);
                noStroke();
                fill(100, 60, 50);
                arc(sz / 2, 0, sz / 3, sz / 2, 181, 360);
                // El Lubrador Seneval VIII
            }),
            PlayerStat(color(250, 50, 50), color(255, 255, 255), "Cute Chicken", function(sz, eyePlus) {
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                fill(255, 200, 0);
                strokeWeight(sz / 30);
                stroke(0, 0, 0);
                pushMatrix();
                translate(sz / 2, sz / 5 * 3 + eyePlus / 2);
                beginShape();
                vertex(-sz / 4, 0);
                bezierVertex(0, -sz / 5, 0, -sz / 5, sz / 4, 0);
                bezierVertex(-sz / 12, sz / 6, sz / 12, sz / 6, -sz / 4, 0);
                endShape();
                bezier(-sz / 4, 0, 0, sz / 15, 0, sz / 15, sz / 4, 0);
                popMatrix();
                noStroke();
                fill(200, 0, 0);
                pushMatrix();
                translate(sz / 2, 0);
                beginShape();
                vertex(sz / 4, 0);
                bezierVertex(sz / 6, -sz / 5, 0, -sz / 4, -sz / 6, -sz / 4);
                bezierVertex(-sz / 4, -sz / 6, -sz / 4, -sz / 9, 0, -sz / 12);
                bezierVertex(-sz / 2, -sz / 12, -sz / 8, sz / 5, 0, 0);
                endShape();
                popMatrix();  
                // Cute Chicken
            }),
            PlayerStat(color(40, 190, 220), color(255, 255, 255), "Sumo Wrestler", function(sz, eyePlus) {
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 6, sz / 6);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 6, sz / 6);
                rect(sz / 7, sz / 5 + eyePlus, sz / 4, sz / 14);
                rect(sz / 7 * 6 - sz / 4, sz / 5 + eyePlus, sz / 4, sz / 14);
                rect(sz / 8 * 5, 0 - sz / 6, sz / 2.5, sz / 5, sz);
                stroke(0, 0, 0);
                strokeWeight(sz / 10);
                strokeCap(PROJECT);
                beginShape();
                vertex(0, 0);
                vertex(sz, 0);
                vertex(sz, sz / 8);
                bezierVertex(sz / 6 * 5, 0, sz / 6, 0, 0, sz / 8);
                vertex(0, 0);
                endShape();
                pushMatrix();
                translate(0, -sz / 25);
                strokeCap(SQUARE);
                noFill();
                arc(sz / 2, sz / 2, sz / 2, sz / 3, 50, 130);
                strokeWeight(sz / 20);
                arc(sz / 10, sz / 8 * 5, sz / 2, sz / 3, -20, 30);
                arc(sz / 10 * 9, sz / 8 * 5, sz / 2, sz / 3, 150, 200);
                noStroke();
                strokeCap(ROUND);
                popMatrix();
                // Sumo Wrestler
            }),
            PlayerStat(color(135, 135, 150), color(100, 100, 115), "Buckethead", function(sz, eyePlus) {
                fill(this.stroke);
                triangle(0, sz / 2, 0, sz / 2 + sz / 5, sz / 8, sz / 2 + sz / 10);
                triangle(sz, sz / 3 * 2, sz, sz / 3 * 2 + sz / 5, sz - sz / 8, sz / 3 * 2 + sz / 10);
                
                noFill();
                stroke(0, 0, 0);
                strokeWeight(sz / 45 * 2);
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 90, 150);
                arc(sz / 5 * 4, sz / 5 + eyePlus, sz / 5, sz / 5, 30, 90);
                noStroke();
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 4.5, sz / 4.5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 4.5, sz / 4.5);
                noFill();
                strokeWeight(4);
                stroke(this.stroke);
                arc(sz / 5 * 3, 0, sz / 1, sz / 2, 181, 270);
                arc(sz / 5 * 3, 0, sz / 1.5, sz / 2, 271, 360);
                
                strokeCap(SQUARE);
                stroke(0, 0, 0);
                line(sz / 5 * 2, sz / 5 * 3.2, sz / 5 * 3, sz / 5 * 3.2);
                // Bucket head
            }),
            PlayerStat(color(200, 200, 200), color(255, 255, 255), "Ms. Pesto", function(sz, eyePlus) {
                strokeJoin(ROUND);
                noStroke();
                fill(100, 130, 30);
                beginShape();
                vertex(0, sz / 12 * 7);
                for (var i = 0; i < 3; i++) {
                    bezierVertex(i * sz / 3 + sz / 10, sz / 12 * 7, i * sz / 3 + sz / 6 - sz / 10, sz / 12 * 5, i * sz / 3 + sz / 6, sz / 12 * 5);
                    bezierVertex(i * sz / 3 + sz / 6 + sz / 10, sz / 12 * 5, i * sz / 3 + sz / 3 - sz / 10, sz / 5 * 3, i * sz / 3 + sz / 3, sz / 5 * 3);
                }
                vertex(sz, sz);
                vertex(0, sz);
                endShape();
                noFill();
                strokeWeight(sz / 10);
                stroke(255, 255, 255);
                rect(0, 0, sz, sz);
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 90, 150);
                noStroke();
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                beginShape();
                vertex(sz / 5 * 4, sz / 4 + eyePlus);
                vertex(sz / 8 * 5, sz / 16 * 5 + eyePlus);
                vertex(sz / 5 * 4, sz / 8 * 3 + eyePlus);
                endShape();
                beginShape();
                vertex(sz / 12 * 5, sz / 3 * 2);
                vertex(sz / 3 * 2, sz / 3 * 2);
                vertex(sz / 3 * 2, sz / 4 * 3);
                bezierVertex(lerp(sz / 3 * 2, sz / 1.8, 0.3), sz / 5 * 4, lerp(sz / 3 * 2, sz / 1.8, 0.7), sz / 5 * 4, sz / 1.8, sz / 4 * 3);
                vertex(sz / 1.8, sz / 3 * 2);
                endShape();
                noStroke();
                // Ms. Pesto
            }),
            PlayerStat(color(150, 180, 255), color(255, 255, 255), "Pixie", function(sz, eyePlus) {
                strokeWeight(sz / 30);
                stroke(255, 255, 255, 50);
                fill(lerpColor(this.fill, color(100, 255, 150), 0.3), 150);
                
                pushMatrix();
                translate(0, sz / 3);
                rotate(30);
                ellipse(0, 0, sz / 1.2, sz / 2.2);
                popMatrix();
                pushMatrix();
                translate(sz, sz / 3);
                rotate(-30);
                ellipse(0, 0, sz / 1.2, sz / 2.2);
                popMatrix();
                
                pushMatrix();
                translate(0, sz / 3 * 2);
                rotate(-30);
                ellipse(0, 0, sz / 2, sz / 3);
                popMatrix();
                pushMatrix();
                translate(sz, sz / 3 * 2);
                rotate(30);
                ellipse(0, 0, sz / 2, sz / 3);
                popMatrix();
                
                fill(this.fill);
                strokeWeight(sz / 10);
                stroke(255, 255, 255);
                rect(0, 0, sz, sz);
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 90, 150);
                arc(sz / 5 * 4, sz / 5 + eyePlus, sz / 5, sz / 5, 30, 90);
                noStroke();
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);  
                stroke(0, 0, 0);
                noFill();
                arc(sz / 8 * 3, sz / 8 * 5, sz / 4, sz / 5, 60, 180); 
                // Pixie
            }),
            PlayerStat(color(240, 50, 255), color(255, 255, 255), "Awesome Cat", function(sz, eyePlus) {
                strokeJoin(ROUND);
                stroke(this.fill);
                fill(this.fill);
                triangle(sz / 6, 0, sz / 3, 0, sz / 4, -sz / 6);
                triangle(sz / 6 * 5, 0, sz / 3 * 2, 0, sz / 4 * 3, -sz / 6);
                strokeJoin(MITER);
                
                noStroke();
                fill(0, 0, 0);
                triangle(sz / 2, sz / 2 + eyePlus, sz / 12 * 5, sz / 12 * 5 + eyePlus, sz / 12 * 7, sz / 12 * 5 + eyePlus);
                
                noFill();
                strokeWeight(sz / 10);
                stroke(255, 255, 255);
                rect(0, 0, sz, sz);
                
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                pushMatrix();
                translate(sz / 2, sz / 12 * 7 + eyePlus / 2);
                scale(0.8, 1);
                beginShape();
                vertex(-sz / 4, 0);
                bezierVertex(-sz / 4, sz / 6, 0, sz / 12, 0, 0);
                bezierVertex(0, sz / 12, sz / 4, sz / 6, sz / 4, 0);
                endShape();
                popMatrix();
                
                noFill();
                arc(sz / 10 * 3, sz / 10 * 3 + sz / 24 + eyePlus, sz / 6, sz / 6, 181, 360);
                arc(sz / 10 * 7, sz / 10 * 3 + sz / 24 + eyePlus, sz / 6, sz / 6, 181, 360);
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 90, 150);
                arc(sz / 5 * 4, sz / 5 + eyePlus, sz / 5, sz / 5, 30, 90);
                
                strokeWeight(sz / 30);
                stroke(lerpColor(this.fill, 0, 0.4));
                ellipse(sz / 10 * 3, sz / 10 * 3 + sz / 50 + eyePlus, sz / 3.5, sz / 3.5);
                line(sz / 12 * 5.35, sz / 10 * 3 + eyePlus, sz / 12 * 6.65, sz / 10 * 3 + eyePlus);
                ellipse(sz / 10 * 7, sz / 10 * 3 + sz / 50 + eyePlus, sz / 3.5, sz / 3.5);
                
                noStroke();
                // Awesome Cat
            }),
            PlayerStat(color(240, 215, 170), color(255, 255, 255), "The Inventor", function(sz, eyePlus) {
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                arc(sz / 10 * 7, sz / 10 * 3 + sz / 24 + eyePlus, sz / 6, sz / 6, 181, 360);
                arc(sz / 2, sz / 9 * 5, sz / 4, sz / 4, 20, 160);
                stroke(230, 200, 100);
                arc(sz / 5 * 2, 0, sz / 3 * 2, sz / 3, 200, 360);
                arc(sz / 6, 0, sz / 1.2, sz / 8, 250, 360);
                line(sz / 3, 0, sz / 5, -sz / 10);
                noStroke();
                fill(150, 0, 0);
                ellipse(sz / 2, sz / 12 * 11, sz / 6, sz / 6);
                pushMatrix();
                translate(sz / 2, sz / 12 * 11);
                quad(-sz / 5, -sz / 10, sz / 5, sz / 10, sz / 5, -sz / 10, -sz / 5, sz / 10);
                popMatrix();
                // The Inventor
            }),
            PlayerStat(color(215, 200, 230), color(255, 255, 255), "Drywall McPurple", function(sz, eyePlus) {
                fill(110, 0, 200, 20);
                ellipse(sz / 2.5, sz / 4, sz / 10, sz / 10);
                ellipse(sz / 5, sz / 1.8, sz / 15, sz / 15);
                ellipse(sz / 5 * 4, sz / 1.8, sz / 13, sz / 13);
                rect(sz / 1.5, sz / 1.8, sz / 16, sz / 4);
                rect(sz / 1.2, sz / 1.3, sz / 18, sz / 6);
                stroke(110, 0, 200, 20);
                noFill();
                strokeWeight(sz / 45 * 2);
                beginShape();
                vertex(0, sz / 8 * 7);
                vertex(sz / 6, sz / 3 * 2);
                vertex(sz / 4, sz / 4 * 3);
                vertex(sz / 3, sz / 2);
                vertex(sz / 4, sz / 4 * 3);
                vertex(sz / 2.5, sz / 5 * 4);
                endShape();
                noStroke();
                fill(80, 180, 255);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);   
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                beginShape();
                vertex(sz / 3, sz / 3 * 2);
                bezierVertex(sz / 3, sz / 4 * 3, sz / 2, sz / 4 * 3, sz / 1.8, sz / 4.3 * 3);
                endShape();
                noStroke();
                // Drywall McPurple
            }),
            PlayerStat(color(60, 105, 145), color(255, 255, 255), "Paisley McSqueegee", function(sz, eyePlus) {
                noFill();
                strokeWeight(sz / 45 * 2);
                noStroke();
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);   
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                
                pushMatrix();
                translate(0, -sz / 15);
                line(sz / 2, sz / 3 * 1.8, sz / 2, sz / 5 * 4); 
                line(sz / 5 * 2.1, sz / 3 * 1.95, sz / 5 * 2.9, sz / 5 * 3.75);
                line(sz / 5 * 2.9, sz / 3 * 1.95, sz / 5 * 2.1, sz / 5 * 3.75);
                popMatrix();
                
                noStroke();
                fill(this.fill);
                rect(sz / 6, -sz / 10, sz / 3 * 2, sz / 10);
                fill(0, 0, 0);
                rect(0, -sz / 10 * 3, sz, sz / 5, 0, 0, sz / 2, sz / 2);
                // Paisley McSqueegee
            }),
            PlayerStat(color(210, 150, 235), color(255, 255, 255), "Her Majesty", function(sz, eyePlus) {
                strokeWeight(sz / 45 * 2);
                stroke(100, 50, 0);
                noFill();
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 90, 150);
                arc(sz / 5 * 4, sz / 5 + eyePlus, sz / 5, sz / 5, 30, 90);
                noStroke();
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                fill(this.fill);
                triangle(sz / 2, sz / 2.0, sz / 6 * 5, sz / 2.3, sz / 4 * 3, sz / 2);
                rect(sz / 2, sz / 5, sz / 3, sz / 10);
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                arc(sz / 2, sz / 5 * 3, sz / 4, sz / 4, 20, 140);       
                noStroke();
                fill(255, 215, 0);
                beginShape();
                vertex(sz / 3, 0);
                vertex(sz / 3 * 2, 0);
                vertex(sz / 4 * 3, -sz / 2);
                vertex(sz / 5 * 3, -sz / 4);
                vertex(sz / 2, -sz / 2);
                vertex(sz / 5 * 2, -sz / 4);
                vertex(sz / 4, -sz / 2);
                endShape();
                ellipse(sz / 4 * 3, -sz / 2, sz / 9, sz / 9);
                ellipse(sz / 4, -sz / 2, sz / 9, sz / 9);
                ellipse(sz / 2, -sz / 2, sz / 8, sz / 8);
                fill(255, 0, 20);
                ellipse(sz / 3 * 2, -sz / 8, sz / 12, sz / 10);
                ellipse(sz / 3, -sz / 8, sz / 12, sz / 10);
                ellipse(sz / 2, -sz / 8, sz / 10, sz / 10);
                // Her Majesty
            }),
            PlayerStat(color(255, 215, 0), color(255, 255, 255), "Get with the PROGRAM!!!", function(sz, eyePlus) {
                fill(255, 255, 255, 80);
                quad(0, sz / 3, 0, sz / 3 * 2, sz / 3, sz, sz / 3 * 2, sz);
                quad(0, 0, sz, sz, sz, sz / 3 * 2, sz / 3, 0);
                stroke(0, 0, 0);
                strokeWeight(sz / 45 * 2);
                line(sz / 15, sz / 10 * 2.5 + eyePlus, sz / 15 * 14, sz / 10 * 2.5 + eyePlus);
                noFill();
                arc(sz / 3 * 2, sz / 4 * 3, sz / 5, sz / 5, 190, 300);
                noStroke();
                fill(0, 0, 0);
                rect(sz / 6, sz / 5 + eyePlus, sz / 4, sz / 5, 0, 0, sz / 10, sz / 20);
                rect(sz / 6 * 5 - sz / 4, sz / 5 + eyePlus, sz / 4, sz / 5, 0, 0, sz / 20, sz / 10);
                // Get with the PROGRAM!!!
            }),
            PlayerStat(color(150, 90, 20), color(255, 255, 255), "Mini Arsenal", function(sz, eyePlus) {
                fill(150, 150, 150);
                rect(sz / 5, 0, sz / 10, sz);
                rect(sz / 10 * 7, 0, sz / 10, sz);
                fill(120, 110, 100);
                beginShape();
                vertex(sz / 10, sz / 10);
                vertex(sz / 10 * 9, sz / 10);
                vertex(sz / 10 * 9, sz / 2);
                bezierVertex(sz / 4 * 3, sz / 2, sz / 3 * 2, sz / 5 * 3, sz / 3 * 2, sz / 5 * 3);
                vertex(sz / 3, sz / 5 * 3);
                bezierVertex(sz / 3, sz / 5 * 3, sz / 4, sz / 2, sz / 10, sz / 2);
                endShape();
                rect(0, sz / 8 * 7, sz, sz / 8);
                fill(this.fill);
                rect(sz / 6, sz / 7 + eyePlus, sz / 3 * 2, sz / 4.5);
                fill(0, 0, 0);
                arc(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5, 181, 360);
                arc(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5, 181, 360);
                arc(sz / 2, sz / 3 * 1.9, sz / 5, sz / 5, 0, 180);
                // Mini Arsenal
            }),
            PlayerStat(color(70, 80, 180), color(255, 255, 255), "Madame Arachnie", function(sz, eyePlus) {
                noStroke();
                fill(250, 250, 240);
                pushMatrix();
                translate(sz / 5 * 3, sz / 4 * 2.7);
                triangle(-sz / 10, 0, -sz / 25, 0, -sz / 22, sz / 9);
                triangle(sz / 10, 0, sz / 25, 0, sz / 22, sz / 9);
                popMatrix();
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 90, 150);
                arc(sz / 5 * 4, sz / 5 + eyePlus, sz / 5, sz / 5, 30, 90);
                beginShape();
                vertex(sz / 4 * 3, sz / 3 * 1.8);
                bezierVertex(sz / 4 * 3, sz / 4 * 2.7, sz / 3 * 2, sz / 4 * 2.7, sz / 2, sz / 4 * 2.7);
                endShape();
                noStroke();
                fill(70, 230, 30);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 5, sz / 10 * 1.5 + eyePlus, sz / 10, sz / 10);
                ellipse(sz / 5 * 2, sz / 10 * 1.5 + eyePlus, sz / 10, sz / 10);
                ellipse(sz / 5 * 3, sz / 10 * 1.5 + eyePlus, sz / 10, sz / 10);
                ellipse(sz / 5 * 4, sz / 10 * 1.5 + eyePlus, sz / 10, sz / 10);
                // Madame Arachnie
            }),
            PlayerStat(color(135, 110, 50), color(220, 215, 135), "Big Baked Potato", function(sz, eyePlus) {
                strokeJoin(ROUND);
                fill(lerpColor(this.fill, this.stroke, 0.3));
                ellipse(sz / 4 * 3, sz / 6, sz / 4, sz / 8);
                ellipse(sz / 5, sz / 3 * 2, sz / 5, sz / 10);
                ellipse(sz / 3 * 2, sz / 6 * 5, sz / 4, sz / 8);
                
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                beginShape();
                vertex(sz / 5 * 4, sz / 4 + eyePlus);
                vertex(sz / 8 * 5, sz / 16 * 5 + eyePlus);
                vertex(sz / 5 * 4, sz / 8 * 3 + eyePlus);
                endShape();
                beginShape();
                vertex(sz / 5, sz / 4 + eyePlus);
                vertex(sz / 8 * 3, sz / 16 * 5 + eyePlus);
                vertex(sz / 5, sz / 8 * 3 + eyePlus);
                endShape();  
                
                beginShape();
                vertex(sz / 5, sz / 3 * 2);
                bezierVertex(sz / 6, sz / 2, sz / 6 * 5, sz / 2, sz / 5 * 4, sz / 3 * 2);
                endShape();
                // Big Baked Potato
            }),
            PlayerStat(color(150, 225, 185), color(255, 255, 255), "Stone Pineapple", function(sz, eyePlus) {
                fill(135, 200, 100);
                triangle(sz / 3 * 2, 0, sz / 3, 0, sz / 4, -sz / 2.5);
                triangle(sz / 3, 0, sz / 3 * 2, 0, sz / 4 * 3, -sz / 2);
                triangle(sz / 3, -sz / 6, sz / 3 * 2, -sz / 6, sz / 2, -sz / 3 * 2);
                
                pushMatrix();
                translate(sz / 2, sz / 2);
                rotate(45);
                scale(0.9, 0.9);
                translate(-sz / 2, -sz / 2);
                stroke(lerpColor(this.fill, color(0, 0, 50), 0.1));
                strokeWeight(sz / 20);
                line(sz / 4, sz / 6, sz / 4, sz / 6 * 5);
                line(sz / 2, sz / 6, sz / 2, sz / 6 * 5);
                line(sz / 4 * 3, sz / 6, sz / 4 * 3, sz / 6 * 5);
                line(sz / 6, sz / 4, sz / 6 * 5, sz / 4);
                line(sz / 6, sz / 2, sz / 6 * 5, sz / 2);
                line(sz / 6, sz / 4 * 3, sz / 6 * 5, sz / 4 * 3);
                popMatrix();
                
                noStroke();
                fill(255, 255, 245, 120);
                rect(sz / 3 * 2, sz / 10, sz / 4, sz / 4, 0, sz / 4, 0, sz / 12);
                rect(sz / 5 * 2.5, sz / 10, sz / 8, sz / 8, sz / 20);
                
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 90, 150);
                arc(sz / 5 * 4, sz / 5 + eyePlus, sz / 5, sz / 5, 30, 90);
                noStroke();
                fill(0, 0, 0);
                arc(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5, 120, 420);
                rect(sz / 4, sz / 10 * 2.7 + eyePlus, sz / 10, sz / 10);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                
                fill(0, 0, 0);
                rect(sz / 3, sz / 3 * 1.8, sz / 3, sz / 15, 0, 0, sz / 2, sz / 2);
                // Stone Pineappple
            }),
            PlayerStat(color(255, 215, 255), color(255, 255, 255), "Cocodeedee", function(sz, eyePlus) {
                fill(80, 35, 25, 150);
                pushMatrix();
                translate(sz / 2, sz / 2);
                scale(-1, 1);
                rotate(45);
                rect(-sz / 12, sz / 2.7, sz / 8, sz / 8);
                rect(-sz / 4.5, sz / 4, sz / 10, sz / 10);
                rect(-sz / 14, -sz / 2, sz / 9, sz / 9);
                popMatrix();
                
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                
                arc(sz / 10 * 3, sz / 10 * 3 + sz / 24 + eyePlus, sz / 6, sz / 6, 181, 360);
                arc(sz / 10 * 7, sz / 10 * 3 + sz / 24 + eyePlus, sz / 6, sz / 6, 181, 360);
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 90, 150);
                arc(sz / 5 * 4, sz / 5 + eyePlus, sz / 5, sz / 5, 30, 90);
                
                pushMatrix();
                translate(sz / 2, sz / 3 * 2);
                beginShape();
                vertex(-sz / 4, 0);
                bezierVertex(-sz / 32 * 7, sz / 12, -sz / 32 * 5, sz / 12, -sz / 8, sz / 12);
                bezierVertex(0, 0, 0, 0, sz / 8, sz / 12);
                bezierVertex(sz / 32 * 5, sz / 12, sz / 32 * 7, sz / 12, sz / 4, 0);
                endShape();
                popMatrix();
                // Cocodeedee
            }),
            PlayerStat(color(235, 230, 205), color(255, 255, 255), "Ricelover", function(sz, eyePlus) {
                for (var i = 0; i < 5; i++) {
                    for (var j = 0; j < 5; j++) {
                        fill(lerpColor(this.fill, this.stroke, 0.5 + sin(153 + i * j * 171 + i * 247) / 4));
                        pushMatrix();
                        translate(sz / 5 * i + sz / 10, sz / 5 * j + sz / 10);
                        rotate(cos(i * 153 + j * 247 + i * j * j * 233 + 137) * 180);
                        rect(-sz / 20, -sz / 10, sz / 10, sz / 5, sz / 10);
                        popMatrix();
                    }
                }
                
                fill(145, 45, 45);
                pushMatrix();
                translate(sz / 10 * 3, sz / 10 * 3 + eyePlus);
                rotate(35);
                beginShape();
                vertex(-sz / 10, -sz / 10);
                bezierVertex(-sz / 10, -sz / 4, sz / 10, - sz / 4, sz / 10, -sz / 10);
                vertex(sz / 10, sz / 10);
                vertex(-sz / 10, sz / 10);
                bezierVertex(-sz / 4, sz / 10, -sz / 4, -sz / 10, -sz / 10, -sz / 10);
                endShape();
                popMatrix();
                
                pushMatrix();
                translate(sz / 10 * 7, sz / 10 * 3 + eyePlus);
                rotate(55);
                beginShape();
                vertex(-sz / 10, -sz / 10);
                bezierVertex(-sz / 10, -sz / 4, sz / 10, - sz / 4, sz / 10, -sz / 10);
                vertex(sz / 10, sz / 10);
                vertex(-sz / 10, sz / 10);
                bezierVertex(-sz / 4, sz / 10, -sz / 4, -sz / 10, -sz / 10, -sz / 10);
                endShape();
                popMatrix();
                
                fill(0, 0, 0);
                arc(sz / 2, sz / 5 * 3, sz / 4, sz / 3, 0, 180);
                // Ricelover
            }),
            PlayerStat(color(180, 30, 30), color(255, 255, 255), "Local Bard", function(sz, eyePlus) {
                noStroke();
                fill(0, 0, 0);
                ellipse(sz / 2, sz / 3 * 2, sz / 5, sz / 4);
                
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                line(sz / 4, sz / 5 * 3, sz / 5 * 2, sz / 1.95);
                line(sz / 4 * 3, sz / 5 * 3, sz / 5 * 3, sz / 1.95);
                
                noStroke();
                fill(0, 0, 0);
                arc(sz / 10 * 3, sz / 10 * 3.1 + eyePlus, sz / 5, sz / 4, 151, 330);
                arc(sz / 10 * 7, sz / 10 * 3.1 + eyePlus, sz / 5, sz / 4, 211, 390);  
                
                beginShape();
                vertex(sz / 2, 0);
                bezierVertex(sz / 3 * 2, -sz / 10, sz / 4 * 5, sz / 4, sz / 6 * 7, -sz / 10);
                bezierVertex(sz, sz / 10, sz / 4 * 3, -sz / 2.5, sz / 2, -sz / 10);
                bezierVertex(sz / 4, -sz / 2.5, 0, sz / 10, -sz / 6, -sz / 10);
                bezierVertex(-sz / 4, sz / 4, sz / 3, -sz / 10, sz / 2, 0);
                endShape();
                // Local Bard
            }),
            PlayerStat(color(250, 250, 250), color(220, 220, 220), "Fluffy", function(sz, eyePlus) {
                noStroke();
                fill(120, 80, 50, 100);
                ellipse(sz / 10 * 3, sz / 10 * 3.2 + eyePlus, sz / 4, sz / 4);
                ellipse(sz / 10 * 7, sz / 10 * 3.2 + eyePlus, sz / 4, sz / 4);
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                fill(250, 250, 250);
                rect(sz / 6, sz / 6, sz / 3 * 2, sz / 6.5);
                
                fill(220, 220, 220);
                beginShape();
                vertex(0, sz);
                bezierVertex(0, sz / 8 * 7, sz, sz / 8 * 7, sz, sz);
                bezierVertex(sz / 8 * 7, sz, sz / 8 * 7, 0, sz, 0);
                bezierVertex(sz, sz / 8, 0, sz / 8, 0, 0);
                bezierVertex(sz / 8, 0, sz / 8, sz, 0, sz);
                vertex(0, 0);
                vertex(sz, 0);
                vertex(sz, sz);
                vertex(0, sz);
                endShape();
                
                stroke(0, 0, 0);
                strokeWeight(sz / 45 * 2);
                line(sz * 0.45, sz / 3 * 2, sz * 0.55, sz / 3 * 2);
                // Fluffy
            })
        ], alternate : [
            PlayerStat(color(100, 160, 110), color(255, 255, 255), "Doctor Reactive", function(sz, eyePlus) {
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                fill(this.fill);
                rect(sz / 5 * 3, sz / 10 * 3.7 + eyePlus, sz / 5, sz / 5);
                fill(230, 230, 230);
                beginShape();
                vertex(0, 0);
                vertex(sz / 4, 0);
                vertex(sz / 5, -sz / 5);
                vertex(sz / 10, -sz / 10);
                vertex(-sz / 10, -sz / 7);
                endShape();
                beginShape();
                vertex(sz / 4 * 3, 0);
                vertex(sz, 0);
                vertex(sz / 8 * 9, -sz / 5);
                vertex(sz, -sz / 10);
                vertex(sz, -sz / 6);
                vertex(sz / 8 * 7, -sz / 9);
                vertex(sz / 5 * 4, -sz / 5);
                endShape();
                ellipse(sz / 5 * 2, sz / 3 * 2, sz / 4, sz / 9);
                ellipse(sz / 5 * 3, sz / 3 * 2, sz / 4, sz / 9);
                fill(lerpColor(this.fill, color(255, 255, 0), 0.3));
                ellipse(sz / 2, -sz / 20, sz / 4, sz / 4);
                ellipse(sz / 5 * 3, -sz / 4, sz / 6, sz / 6);
                ellipse(sz / 5 * 2, -sz / 3, sz / 10, sz / 10);
                // Doctor Reactive
            }), PlayerStat(color(140, 95, 105), color(255, 255, 255), "Somebody", function(sz, eyePlus) {
                scale(sz / 100); // Scale the character
                
                strokeWeight(40 / 9);
                
                noStroke();
                fill(255, 255, 245, 50);
                for (var i = 0; i < 3; i++) {
                    for (var j = 0; j < 6; j++) {
                        if (i === 2 && j % 2 === 1) {
                            rect(10.5 + i * 28 + j % 2 * 14, 10 + j * 14, 10, 10);
                            rect(10.5, 10 + j * 14, 10, 10);
                        } else {
                            rect(10.5 + i * 28 + j % 2 * 14, 10 + j * 14, 24, 10);
                        }
                    }
                }
                
                strokeJoin(ROUND);
                stroke(0, 0, 0);
                strokeWeight(40 / 9);
                noFill();
                beginShape();
                vertex(80 / 3, 25 + eyePlus / sz * 100);
                vertex(40, 125 / 4 + eyePlus / sz * 100);
                vertex(80 / 3, 75 / 2 + eyePlus / sz * 100);
                endShape();
                
                line(40, 65, 30, 65);
                
                strokeCap(SQUARE);
                for (var i = 0; i < 5; i++) {
                    line(
                        70 + cos(i * 72 - 90) * 10,
                        30 + eyePlus / sz * 100 + sin(i * 72 - 90) * 10, 
                        70,
                        30 + eyePlus / sz * 100
                    );
                }
                noStroke();
            }), PlayerStat(color(215, 205, 190), color(195, 180, 165), "Lil' Muffin", function(sz, eyePlus) {
                noStroke();
                fill(255, 255, 245, 50);
                for (var i = 0; i < 6; i++) {
                    rect(i * sz / 6 + sz / 30, 0, sz / 10, sz * 0.95);
                }
                fill(195, 180, 165);
                rect(0, -sz / 6, sz, sz / 2.05, sz / 6);
                
                strokeJoin(ROUND);
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                arc(sz / 8 * 5, sz / 8 * 5, sz / 4, sz / 4, -30, 150);
                stroke(0, 0, 0);
                strokeWeight(sz / 45 * 2);
                noFill();
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 60, 150);
                beginShape();
                vertex(sz / 15 * 11, sz / 4 + eyePlus);
                vertex(sz / 5 * 3, sz / 16 * 5 + eyePlus);
                vertex(sz / 15 * 11, sz / 8 * 3 + eyePlus);
                endShape();
                
                strokeWeight(sz / 4);
                stroke(165, 125, 85);
                fill(165, 125, 85);
                strokeJoin(ROUND);
                beginShape();
                vertex(-sz * 0.05, sz * 0.1);
                bezierVertex(sz * 0.3, sz * 0.135, sz * 0.7, sz * 0.135, sz * 1.05, sz * 0.1);
                bezierVertex(sz * 0.9, -sz * 0.25, sz * 0.1, -sz * 0.25, -sz * 0.05, sz * 0.1);
                endShape();
                fill(60, 70, 185);
                noStroke();
                ellipse(sz / 4, -sz / 8, sz / 6, sz / 7);
                ellipse(sz / 4 * 3, -sz / 6, sz / 7, sz / 8.5);
                ellipse(sz / 5 * 2.9, sz / 50, sz / 6, sz / 7);
                // Lil' Muffin
            }), PlayerStat(color(240, 60, 0), color(255, 255, 255), "Red Pumpkin", function(sz, eyePlus) {
                strokeWeight(sz / 45 * 2);
                stroke(180, 35, 15);
                line(sz / 8, sz / 3 * 2, sz / 8, sz / 3);
                line(sz / 4 * 3, sz / 4, sz  / 4 * 3, sz / 5 * 3);
                line(sz / 4 * 3, sz / 4 * 2.75, sz  / 4 * 3, sz / 5 * 3.6);
                line(sz / 3.5, sz / 5, sz / 3.5, sz / 1.2);
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                noStroke();
                arc(sz / 2, sz / 3 * 2, sz / 4, sz / 4, 0, 180);
                fill(180, 35, 15);
                ellipse(sz / 20 * 7, sz / 10 * 3 + eyePlus, sz / 8, sz / 8);
                ellipse(sz / 4 * 3, sz / 10 * 3 + eyePlus, sz / 8, sz / 8);
                fill(90, 60, 50);
                rect(sz / 5 * 2, -sz / 7.5, sz / 5, sz / 7.5);
                rect(sz / 5, -sz / 4, sz / 5 * 2, sz / 8, 0, sz, 0, sz / 10);
                // Red Pumpkin
            }), PlayerStat(color(81, 102, 74), color(255, 255, 255), "Aunt Suzy", function(sz, eyePlus) {
                fill(255, 255, 240, 40);
                rect(sz / 20, sz / 2.5, sz / 10 * 9, sz / 2.35);
                fill(255, 100, 200, 100);
                ellipse(sz / 4, sz / 8 * 5, sz / 4.5, sz / 4.5);
                ellipse(sz / 4 * 3, sz / 8 * 5, sz / 4.5, sz / 4.5);
                fill(0, 0, 50, 100);
                ellipse(sz / 10 * 3, sz / 10 * 2.7 + eyePlus, sz / 4, sz / 4);
                ellipse(sz / 10 * 7, sz / 10 * 2.7 + eyePlus, sz / 4, sz / 4);
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                stroke(0, 0, 0);
                strokeWeight(sz / 45 * 2);
                noFill();
                arc(sz / 5, sz / 5 + eyePlus, sz / 5, sz / 5, 90, 150);
                arc(sz / 5 * 4, sz / 5 + eyePlus, sz / 5, sz / 5, 30, 90);
                noStroke();
                fill(0, 0, 0);
                arc(sz / 2, sz / 8 * 5, sz / 3, sz / 3, 0, 180);
                fill(255, 255, 255);
                rect(sz / 3, sz / 5 * 3, sz / 3, sz / 22, 0, 0, sz, sz);
                fill(255, 245, 120);
                ellipse(sz / 6 * 5, sz / 22, sz / 3.5, sz / 7);
                // Aunt Suzy
            }),
            PlayerStat(color(230, 230, 230), color(255, 255, 255), "Gyko-Sik", function(sz, eyePlus) {
                fill(20, 20, 140);
                rect(sz / 6, sz / 6 + eyePlus, sz / 3 * 2, sz / 4);
                fill(210, 210, 230);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 6, sz / 6);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 6, sz / 6);
                fill(235, 210, 90);
                beginShape();
                vertex(sz / 5, sz / 6);
                vertex(sz / 8, sz / 4);
                vertex(sz / 3.5, sz / 5);
                vertex(sz / 4, sz / 3);
                vertex(sz / 2.5, sz / 6);
                endShape();
                fill(200, 170, 40);
                rect(0, 0, sz, sz / 6);
                // Gyko-Sik
            }),
            PlayerStat(color(245, 200, 200), color(255, 255, 255), "\"BunnyBunny\"", function(sz, eyePlus) {
                fill(255, 255, 255, 100);
                quad(0, sz / 3, 0, sz / 3 * 2, sz / 3, sz, sz / 3 * 2, sz);
                quad(0, 0, sz, sz, sz, sz / 3 * 2, sz / 3, 0);
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                noFill();
                arc(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 6, sz / 6, 0, 180);
                arc(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 6, sz / 6, 0, 180);
                fill(245, 245, 255);
                beginShape();
                vertex(sz / 4, sz / 8 * 7 - sz / 12);
                vertex(sz / 4 * 3, sz / 8 * 7 - sz / 12);
                bezierVertex(sz / 3 * 2, sz / 3 * 2 - sz / 12, sz / 3, sz / 3 * 2 - sz / 12, sz / 4, sz / 8 * 7 - sz / 12);
                endShape();
                
                noStroke();
                fill(this.fill);
                translate(sz / 5, 0);
                beginShape();
                vertex(0, 0);
                vertex(-sz / 6, -sz / 3);
                vertex(-sz / 6, -sz / 2);
                vertex(sz / 6, -sz / 2);
                vertex(sz / 6, -sz / 3);
                vertex(0, -sz / 2.7);
                vertex(sz / 10, 0);
                endShape();
                translate(sz / 2, 0);
                beginShape();
                vertex(0, 0);
                vertex(-sz / 6, -sz / 3);
                vertex(-sz / 6, -sz / 2);
                vertex(sz / 6, -sz / 2);
                vertex(sz / 6, -sz / 3);
                vertex(0, -sz / 2.7);
                vertex(sz / 10, 0);
                endShape();
                // BunnyBunny
            }), 
            PlayerStat(color(255, 255, 255), color(255, 255, 255), "El Salvador", function(sz, eyePlus) {
                fill(0, 0, 255);
                rect(0, 0, sz, sz / 5);
                rect(0, sz / 5 * 4, sz, sz / 5);
                fill(0, 0, 0);
                ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                ellipse(sz / 10 * 7, sz / 10 * 3 + eyePlus, sz / 5, sz / 5);
                noFill();
                strokeWeight(sz / 45 * 2);
                stroke(0, 0, 0);
                arc(sz / 2, sz / 3 * 2.1, sz / 2, sz / 4, 20, 160);
                line(sz / 8 * 3, sz / 8 * 5, sz / 4, sz / 8 * 4.8);
                line(sz / 8 * 5, sz / 8 * 5, sz / 4 * 3, sz / 8 * 4.8);
                strokeWeight(sz / 20);
                stroke(200, 180, 100);
                triangle(sz / 2, -sz / 8, sz / 3, sz / 6, sz / 3 * 2, sz / 6);
                // El Salvador
            })
        ], KA : [
            PlayerStat(color(180, 115, 255), color(255, 255, 255), "PSI-portal", function(sz, eyePlus) {
                scale(sz / 100);
    
                strokeWeight(40 / 9);
    
                pushMatrix();
                translate(30, 30 + eyePlus / sz * 100);
    
                fill(0, 0, 0);
                ellipse(0, 0, 20, 20); // Left Eye
    
                fill(113, 32, 227);
                ellipse(31, -10, 14, 14);
    
                fill(94, 26, 189);
                ellipse(42, 0, 30, 32);
    
                fill(79, 21, 160);
                ellipse(49, 6, 25, 22); // Right Eye/Portal eye
    
                noFill();
                stroke(0, 0, 0);
                arc(-10, -10, 20, 20, 90, 150);
                popMatrix(); // Eyelash
    
                noFill();
                stroke(0, 0, 0);
                strokeJoin(ROUND);
                beginShape();
                vertex(34, 72);
                bezierVertex(38, 74, 46, 72, 51, 70);
                bezierVertex(55, 72, 66, 70, 68, 68); // Mouth
                endShape();
    
                noFill();
                stroke(255, 200, 0);
                ellipse(50, -18, 73, 10);
                noStroke();
            }), PlayerStat(color(42, 165, 252), color(210, 221, 252), "Porygon 4", function(sz, eyePlus) {
                scale(sz / 100);
    
                strokeWeight(40 / 9);
    
                pushMatrix();
    
                translate(30, 30 + eyePlus / sz * 100);
    
                fill(5, 4, 48);
                ellipse(0, 0, 20, 20); // Left Eye
    
                ellipse(40, 0, 20, 20); // Right eye
    
                // Eyelashes
                noFill();
                stroke(5, 4, 48);
                arc(-10, -10, 20, 20, 90, 150);
                arc(50, -10, 20, 20, 30, 90);
                noStroke();
    
                fill(170, 255, 240);
    
                ellipse(40, 16, 4, 4); // Right eye glowey stuff
                ellipse(51, 13, 6, 6);
                ellipse(59, 4, 6, 6);
    
                popMatrix();
    
                noFill();
                stroke(0, 11, 38);
                arc(50, 57, 25, 13, 3, 160); // Mouth
    
                stroke(210, 221, 252);
    
                strokeJoin(ROUND);
                triangle(100, 0, 55, 1, 92, 31);
                triangle(0, 0, 45, 1, 8, 31);
    
                noStroke();
            }), PlayerStat(color(104, 237, 228), color(212, 255, 251), "ice to meet you", function(sz, eyePlus) {
                scale(sz / 100);
    
                strokeWeight(40 / 9); 
    
                pushMatrix();
    
                translate(30, 30 + eyePlus / sz * 100);
    
                fill(0, 60, 50);
                ellipse(0, 0, 20, 20); // Left Eye
    
                ellipse(40, 0, 20, 20); // Right eye
                popMatrix();
    
                // Changing eyes
                fill(104, 237, 228);
                noStroke();
                rect(20, 22, 60, 12);
    
                // Starting hair
                fill(135, 253, 255);
                triangle(5, 5, 12, 20, 25, 5);
                triangle(20, 5, 30, 15, 45, 5);
                triangle(40, 5, 50, 20, 60, 5);
                triangle(55, 5, 70, 15, 80, 5);
                triangle(75, 5, 88, 20, 95, 5);
    
                fill(60, 217, 252);
                stroke(0, 61, 52);
                ellipse(50, 68, 25, 25); // Mouth
                noStroke();
            }), PlayerStat(color(50, 0, 65), color(0, 0, 0), "The space in between", function(sz, eyePlus) {
                scale(sz / 100);
                
                strokeWeight(40 / 9);
                
                pushMatrix();
                translate(30, 30 + eyePlus / sz * 100);
                fill(80, 0, 130, 90);
                ellipse(31, 25, 56, 55);
                fill(0, 5, 130, 100);
                ellipse(-6, 7, 42, 65);
                fill(115, 2, 76, 100);
                ellipse(36, -9, 55, 37);
                fill(47, 64, 7, 100);
                ellipse(9, 44, 53, 23);
                fill(90, 75, 75, 100);
                rect(-25, -33, 90, 90);
    
                fill(250, 250, 220); // Stars
                ellipse(22, 21, 2, 2);
                ellipse(1, -22, 2, 2);
                ellipse(24, 1, 2, 2);
                ellipse(-13, 43, 2, 2);
                ellipse(56, 27, 2, 2);
                ellipse(54, -28, 2, 2);
                ellipse(41, 48, 2, 2);
                ellipse(-16, 18, 2, 2);
                ellipse(37, 21, 3, 3);
                ellipse(38, -22, 3, 3);
                ellipse(18, -14, 3, 3);
                ellipse(-21, -2, 3, 3);
                ellipse(56, 27, 3, 3);
                ellipse(57, -7, 3, 3);
                ellipse(15, 45, 3, 3);
                ellipse(2, 15, 3, 3);
    
                fill(220, 220, 220, 100);
                ellipse(0, 0, 25, 25); // Left Eye
    
                ellipse(40, 0, 25, 25); // Right eye
    
                fill(255, 255, 255);
                ellipse(0, 0, 20, 20);
                ellipse(40, 0, 20, 20);
    
                popMatrix();
    
                fill(0);
                stroke(0, 0, 0);
                ellipse(50, 65, 15, 15); // Mouth
    
                noStroke();
            }), PlayerStat(color(212, 159, 212), color(255, 255, 255), "S. M. V.", function(sz, eyePlus) {
                scale(sz / 100);
                fill(173, 0, 0);
                rect(5, 20, 90, 35);
                pushMatrix();
                translate(30, 30 + eyePlus / sz * 100);
                fill(0, 0, 0);
                ellipse(0, 0, 20, 20);
                ellipse(40, 0, 20, 20);
                popMatrix();
    
                strokeWeight(40 / 9);
                noFill();
                stroke(0, 0, 0);
                arc(50, 60, 33, 33, 20, 105);
                strokeWeight(sz / 55);
                stroke(75, 30, 85);
                for (var i = 0; i < 5; i++) {
                    line(62 + i * 8, 94, 94, 67);
                }
            }), PlayerStat(color(219, 211, 57), color(163, 163, 42), "Weedy Camel", function(sz, eyePlus) {
                pushMatrix();
                translate(sz / 10 * 3, sz / 10 * 3 + eyePlus);
    
                fill(0, 0, 0);
                ellipse(0, 0, sz / 5, sz / 5); // Left Eye
    
                translate(sz / 5 * 2, 0);
    
                ellipse(0, 0, sz / 5, sz / 5); // Right Eye
                popMatrix();
    
                strokeWeight(sz / 45 * 2);
                fill(219, 211, 57);
                rect(sz / 6, sz / 6, sz / 3, sz / 7);
                
                // Glasses
                stroke(160, 160, 165);
                fill(120, 120, 120, 75);
                rect(sz / 24 * 13, sz / 2.8, sz / 3, sz / 7, sz / 20);
                fill(120, 120, 120, 75);
                rect(sz / 8, sz / 2.8, sz / 3, sz / 7, sz / 20);
                line(sz / 5 * 2.35, sz / 2.5, sz / 5 * 2.65, sz / 2.5);
                
                // Mouth
                
                // Muzzle
                noFill();
                stroke(163, 163, 42);
                rect(sz / 11 * 3, sz / 6 * 3.5, sz / 11 * 5, sz / 3.1, sz / 20);
                
                // Smile
                stroke(70, 70, 70);
                strokeJoin(ROUND);
                noFill();
                line(sz / 2, sz / 3 * 2, sz / 2, sz / 6 * 5);
                beginShape();
                vertex(sz / 5.5 * 2, sz / 5 * 3.9);
                vertex(sz / 5.5 * 2, sz / 6 * 5);
                vertex(sz / 5.5 * 3.5, sz / 6 * 5);
                vertex(sz / 5.5 * 3.5, sz / 5 * 3.9);
                endShape();
                
                // Nostrils
                stroke(112, 115, 83);
                fill(70, 70, 70);
                rect(sz / 8 * 2.85, sz / 6 * 3.2, sz / 8, sz / 8, 2);
                rect(sz / 8 * 4.15, sz / 6 * 3.2, sz / 8, sz / 8, 2);
    
                // Whiskers (do camels have whiskers?)
                stroke(163, 163, 42);
                point(sz / 3, sz / 3 * 2.15);
                point(sz / 4 * 1.7, sz / 4 * 3);
                point(sz / 3 * 2, sz / 3 * 2.15);
                point(sz / 4 * 2.3, sz / 4 * 3);
                
                // Ears
                pushMatrix();
                translate(0, sz / 5);
                stroke(163, 163, 42);
                fill(219, 211, 57);
                
                beginShape();
                vertex(0, 0);
                vertex(-sz / 5.5, -sz / 6);
                vertex(-sz / 5, -sz / 3);
                bezierVertex(-sz / 4.8, -sz / 2.3, -sz / 9, -sz / 2.5, -sz / 10, -sz / 2.8);
                vertex(-sz / 50, -sz / 4);
                endShape(CLOSE);
                
                translate(sz, 0);
                scale(-1, 1);
                beginShape();
                vertex(0, 0);
                vertex(-sz / 5.5, -sz / 6);
                vertex(-sz / 5, -sz / 3);
                bezierVertex(-sz / 4.8, -sz / 2.3, -sz / 9, -sz / 2.5, -sz / 10, -sz / 2.8);
                vertex(-sz / 50, -sz / 4);
                endShape(CLOSE);
                
                noStroke();
                
                popMatrix();
                
                noStroke();
            }), PlayerStat(color(222, 210, 182), color(255, 255, 255), "No Name", function(sz, eyePlus) {
                scale(sz / 100); // Scale the character
    
                strokeWeight(40 / 9);
    
                pushMatrix();
                // Try not to mess with eye positioning
    
                translate(30, 30 + eyePlus / sz * 100);
    
                fill(0, 0, 0);
                ellipse(0, 0, 25, 10); // Left Eye
                ellipse(40, 0, 25, 10); // Right eye
    
                popMatrix();
    
                noFill();
    
                stroke(36, 9, 9);
                arc(51, 62, 70, 8, 20, 160);
    
                stroke(189, 165, 145);
                arc(42, 77, 15, 15, 20, 160);
                arc(58, 77, 15, 15, 20, 160);
    
                noStroke();
            }), PlayerStat(color(255, 234, 0), color(255, 255, 255), "Electric Dolphin", function(sz, eyePlus) {
                scale(sz / 100); // Scale the character
    
                strokeWeight(40 / 9); // The strokeweight I use for a lot of the character graphics.
    
                stroke(250, 255, 120);
    
                line(10, 10, 35, 17);
                line(28, 58, 35, 17);
                line(28, 58, 35, 93);
                line(28, 58, 58, 41);
                line(74, 73, 58, 41);
                line(74, 73, 92, 87);
                line(74, 73, 86, 16);
                line(74, 73, 50, 89);
    
                noStroke();
    
                pushMatrix();
    
                translate(30, 30 + eyePlus / sz * 100);
    
                fill(0, 0, 0);
                ellipse(0, 0, 20, 20); // Left Eye
    
                ellipse(40, 0, 20, 20); // Right eye
    
                popMatrix();
    
                noFill();
                stroke(0, 0, 0);
                strokeWeight(3);
                arc(50, 70, 40, 15, 0, 180);
                arc(50, 70, 40, 25, 180, 360); // Beak
                arc(50, 70, 40, 4, 0, 180); // Mouth
    
                fill(255, 234, 0);
                noStroke();
                triangle(50, -15, 35, -4, 65, -4);
    
                noStroke();
            })
        ]
    };
    var objKeys = Object.keys(stats);
    
    // Gun information
    var GunStat = function(speed, mag, reload, damage, type, sound, color, dimen, name) {
        return {
            speed : speed * 2 || 10,
            mag : mag || 1,
            reload : reload * 5 || 10,
            damage : damage / 10 || 0.5,
            type : type || 0,
            sound : sound || 0,
            color : color || 100,
            dimen : dimen || {w : 4, h : 8},
            name : name || ""
        };
    };
    var gunStats = [
        GunStat(5, 1, 5, 5, 0, 2, color(50, 50, 50), {w : 5, h : 8}, "pistol"),
        GunStat(7, 4, 5, 2, 0, 4, color(255, 120, 0), {w : 6, h : 8}, "machine gun"),
        GunStat(6, 2, 5, 5, 0, 2, color(255, 200, 0), {w : 4, h : 9}, "heavy gun"),
        GunStat(3, 1, 10, 10, 0, 0, color(20, 20, 50), {w : 4, h : 6}, "cannon"),
        GunStat(8, 5, 1, 1, 1, 4, color(225, 225, 220), {w : 7, h : 8}, "dual pistols"),
        GunStat(6, 5, 4, 2, 2, 0, color(240, 110, 255), {w : 5, h : 5}, "wave gun"),
        GunStat(10, 1, 5, 5, 0, 3, color(140, 180, 100), {w : 3, h : 9}, "sniper"),
        GunStat(6, 3, 9, 2, 3, 1, color(160, 200, 240), {w : 6, h : 6}, "ricochet gun"),
        GunStat("", 1, 15, 2, 4, 0, color(0, 0, 0), {w : 4,  h : 4}, "bomb"),
        GunStat(5, 1, 3, 2, 0, 2, color(80, 70, 50), {w : 5, h : 8}, "pocket gun"),
        GunStat(7, 3, 9, 2, 5, 1, color(170, 125, 90), {w : 5, h : 5}, "blunderbuss"),
        GunStat(5, 1, 10, 1, 6, 5, color(100, 245, 50), {w : 5, h : 9}, "poison gun"),
        GunStat("", 3, 36, 1, 7, 3, color(0, 0, 0), {}, "flame thrower"),
        GunStat("", 3, 22.5, 4, 8, 6, color(150, 230, 255), {}, "laser"),
        GunStat("", "", 5, 2, 9, 7, color(0, 0, 0), {}, "knife")
    ];
    
    // Mob information
    var MobStat = function(fill, stroke, life, damage, name) {
        if (damage) {
            for (var i = 0; i < damage.length; i++) {
                damage[i] /= 10;
            }
        }
        return {
            fill : fill || [
                color(100, 100, 100),
                color(150, 150, 150)
            ],
            stroke : stroke || [
                color(255, 255, 255),
                color(255, 255, 255)
            ],
            life : life || [1, 2],
            damage : damage || [0.1, 0.2],
            name : name || ""
        };
    };
    var mobStats = [
        MobStat(
            [
                color(100, 255, 190),
                color(70, 235, 200)
            ], [
                color(50, 200, 150),
                color(20, 150, 160)
            ], [1, 2], [1, 1], "Fragmenter"
        ), MobStat(
            [
                color(230, 240, 255),
                color(175, 170, 210),
            ], [
                color(230, 240, 255),
                color(190, 220, 255),
            ], [0, 0], [1, 2], "Phantom"
        ), MobStat(
            [
                color(60, 60, 80),
                color(20, 20, 50),
            ], [
                color(120, 120, 130),
                color(90, 90, 110),
            ], [0, 0], [1, 1], "Turret"
        )
    ];
// }

// Level info
// {
    // Colors for the text in the game
    var mapTxt = [255, 0, 255, 0, 255, 255, 255, 0, 255, 255, 255, 255];
    
    // Make the score text at the top of the screen brighter or darker (slightly different from mapTxt)
    var scoreBrightness = [255, 0, 0, 0, 255, 255, 255, 0, 0, 255, 255, 255];
    
    // Brightness for projectiles (slightly different from mapTxt)
    var projectileBrightness = [255, 255, 255, 0, 255, 255, 255, 255, 0, 255, 255, 255];
    
    // Game arenas
    var mapNames = [
        "RUINS",
        "FROST",
        "JUNKYARD",
        "VIKING HILLS",
        "LAVA TUBES",
        "MAGIC LIBRARY",
        "MOONBASE",
        "THE REEF",
        "TURRETOWN",
        "FRAGMENTED EARTH",
        "SWISHYPINE FOREST",
        "BLANDER MANOR"
    ];
    var mapStats = [
        "The most basic map, but really fun to use!",
        "Has snowmen which are solid until you shoot them!",
        "Use springs to launch you up!",
        "Avoid the giant viking!",
        "Don't stay in one place for too long!",
        "Use the portal to make the game more interesting!",
        "Gravity gets a little weird here...",
        "Use currents to get around!",
        "Fight while dodging the attacking turrets!",
        "Watch out for the hordes of the undead!",
        "Leap from tree to tree but look out for ghosts!",
        "Just a map, what else is there to say?"
    ];
    var MAPS = [
        [
            "               ",
            "       1       ",
            "       0       ",
            "      000      ",
            "0000       0000",
            "              0",
            "     0  0000  0",
            "           0 00",
            "0     0    0  0",
            "00    0    00 0",
            "      000  0  0",
            "   1       0 00",
            " 000000 0000  0",
            "              0",
            "000000000000000"
        ], [
            "               ",
            "0   1        00",
            "   000  000    ",
            "  00      00   ",
            "               ",
            "00 0  00  0  00",
            "0  0      0   0",
            "   000  000    ",
            "  0        0   ",
            "       1       ",
            " 1    00       ",
            " 0000000000 000",
            "               ",
            "   1     1     ",
            "000000000000000"
        ], [
            "               ",
            "      0 0      ",
            "0    00 00    0",
            "               ",
            "     00000     ",
            "  00       00  ",
            " 0           0 ",
            " 0           0 ",
            " 0           0 ",
            " 0     00    0 ",
            " 0     00    0 ",
            " 0 00        0 ",
            "   00 0   0    ",
            "1  00         1",
            "000000000000000"
        ], [
            "               ",
            "               ",
            "0    00000    0",
            "  0            ",
            "           0   ",
            "00   0    0000 ",
            "             0 ",
            "   0         0 ",
            "             0 ",
            " 0     00    0 ",
            "             0 ",
            "00  00       0 ",
            "        00     ",
            "               ",
            "00000000000000 "
        ], [
            "               ",
            "   0           ",
            "  00 0     000 ",
            "0 0         0  ",
            "  0    00   0 0",
            " 00  00000  0  ",
            "      000  000 ",
            "0 000          ",
            "  0       000 0",
            " 00         0  ",
            "  0000000  000 ",
            "0              ",
            "00 000  0000  0",
            "0              ",
            "000000000000000"
        ], [
            "               ",
            "     110       ",
            "    11 0     0 ",
            "   01  0 00  00",
            "       0 0     ",
            "   000000000   ",
            "  00          1",
            "               ",
            " 011110   00 1 ",
            "               ",
            "0 01110   0   1",
            "         000   ",
            " 011110 00   1 ",
            "               ",
            "000000000000000"
        ], [
            "               ",
            "        0      ",
            "111    000     ",
            "        0    0 ",
            "            000",
            "  00         0 ",
            "       0       ",
            "      000      ",
            "111    0       ",
            "00        1  00",
            "0              ",
            "00        1    ",
            " 0     00000   ",
            "    1   000    ",
            "000000000001111"
        ], [
            "               ",
            "          000  ",
            "        00   1 ",
            "  1    00   00 ",
            " 00    0       ",
            "           000 ",
            "    1 1  000   ",
            "    001        ",
            "   00000       ",
            "      000   1  ",
            "  00   000  0  ",
            "   00       0  ",
            " 1   0000    1 ",
            " 11        0 1 ",
            "000000000000000"
        ], [
            "               ",
            "   000 0 000   ",
            " 0           0 ",
            "               ",
            "       3       ",
            "0 0 0 010 0 0 0",
            "               ",
            "   0       0   ",
            "2     0 0     2",
            "1             1",
            " 0           0 ",
            "       0       ",
            "               ",
            "   2   3   2   ",
            "000100010001000"
        ], [
            "               ",
            "               ",
            "0             0",
            " 0     0     0 ",
            "  0         0  ",
            "   0   0   0   ",
            "       0       ",
            "               ",
            "0  0   0   0  0",
            "  0    0    0  ",
            " 0           0 ",
            "   1       1   ",
            "   1       1   ",
            "               ",
            "111111111111111"
        ], [
            "               ",
            "      1    1   ",
            "      1    1   ",
            "  00  1   111  ",
            "1    111  111  ",
            "1    333 11111 ",
            "1    111   0   ",
            "11  11111  0   ",
            "11    0    2   ",
            "11    0   00   ",
            "111   2    0   ",
            "0     00   00  ",
            "0     0    0   ",
            "0  1  0    2   ",
            "111111111111111"
        ], [
            "               ",
            "               ",
            "  1            ",
            "000   000 0000 ",
            "     000    000",
            "    000      00",
            "  1  1   1     ",
            "  11 1   1  1  ",
            "  1            ",
            "1    000000 000",
            "1  1         1 ",
            "1 11       1   ",
            "1 1  11   1 1  ",
            "1    1         ",
            "000000000000000"
        ]
    ];
    var MAP;
// }

// Collision function
collide = function(x1, y1, w1, h1, x2, y2, w2, h2) {
    return Math.abs((x2 + w2 / 2) - (x1 + w1 / 2)) < w2 / 2 + w1 / 2 && Math.abs((y2 + h2 / 2) - (y1 + h1 / 2)) < h2 / 2 + h1 / 2;
};

// Find if the mouse touched a rectangle
rectToMouse = function(x, y, w, h) {
    return Math.abs(x + w / 2 - mouseX) < w / 2 && Math.abs(y + h / 2 - mouseY) < h / 2;
};

rectToMouse2 = function(x, y, w, h, r) {
    var newX, newY;
    
    // Distance from the center of the circle to the center of the rectangle
    var distToRect = dist(mouseX, mouseY, x, y);
    
    // Angle from the center of the rectangle to the center of the circle
    var ang = atan2(mouseY - y, mouseX - x);
    
    // Make a new position for the circle, rotated backwards the amount of degrees that the rectangle is rotated
    newX = x + cos(ang - r) * distToRect;
    newY = y + sin(ang - r) * distToRect;
    
    
    // Find if the new point is over the rectangle as if the rectangle was not rotated
    
    // Position of the closest point to the circle on the rectangle
    var closeX = constrain(newX, x - w / 2, x + w / 2);
    var closeY = constrain(newY, y - h / 2, y + h / 2);
    
    // Return the distance from the circle to the closest point on the rectangle
    return closeX === newX && closeY === newY;
};

// Shear transformation
function shear (theta, flip, h) {
    rotate(-flip * theta / 2);
    scale(sin(theta / 2), cos(theta / 2));
    rotate(45);
    scale(Math.sqrt(2) / sin(theta), Math.sqrt(2) * h);
}

// Scene transition
transition = (function() {
    transition = {
        fade : 0,
        speed : 15,
    };
    
    transition.display = function() {
        noStroke();
        fill(255, 255, 255, this.fade);
        rect(0, 0, width, height);
        this.fade -= this.speed;
    };
    
    transition.reset = function(sceneTo) {
        scene = sceneTo;
        this.fade = 255;
    };
    
    return transition;
})();

// Scene transition to the actual game
gameIntro = (function() {
    gameIntro = {};
    
    gameIntro.display = function() {
        for (var i = 0; i < this.players.length; i++) {
            if (this.y[i] > -height - this.buffer && this.y[i] < height) {
                pushMatrix();
                translate(i * this.scale, this.y[i]);
                noStroke();
                fill(220, 220, 215);
                rect(0, 0, this.scale, height + this.buffer);
                fill(200, 200, 200);
                rect(10, 0, this.scale - 20, height + this.buffer);
                fill(165, 165, 175);
                quad(20, 20, this.scale - 20, 20, this.scale - 20, 150, 20, 200);
                quad(20, 250, this.scale - 20, 190, this.scale - 20, 250, 20, 350);
                quad(20, 380, this.scale - 20, 310, this.scale - 20, height + this.buffer - 20, 20, height + this.buffer - 20);
                
                image(images.backgrounds[14], 0, 0, this.scale, height + this.buffer);
                
                drawPlayer(this.scale / 4, height / 2 + (0.25 + i / 3) * this.buffer - this.scale / 4, this.scale / 2, this.players[i].Class, this.players[i].skin);
                
                textAlign(CENTER, CENTER);
                fill(130, 125, 140);
                textFont(fonts[11]);
                fixTxt("P" + (i + 1), this.scale / 2, height / 2 + (0.25 + i / 3) * this.buffer + this.scale / 2 + 8);
                fill(255, 255, 255);
                fixTxt("P" + (i + 1), this.scale / 2, height / 2 + (0.25 + i / 3) * this.buffer + this.scale / 2);
                popMatrix();
            }
        }
    };
    
    gameIntro.run = function() {
        this.timer ++;
        for (var i = 0; i < this.players.length; i++) {
            if (this.changed) {
                if (this.y[i] > -height - this.buffer && this.y[i] < height) {
                    this.y[i] -= Math.smooth(this.y[i], i % 2 ? 50 : -300, 15);
                }
            } else {
                if (this.timer / 20 > i) {
                    if (i % 2) {
                        if (this.y[i] < -this.buffer / 2) {
                            this.y[i] --;
                        } else {
                            this.y[i] += Math.smooth(this.y[i], -5 -this.buffer / 2, 5);
                        }
                        if (this.y[i] + 600 + this.buffer <= height + 5) {
                            this.changed = true;
                            scene = game;
                            this.running = false;
                        }
                    } else {
                        if (this.y[i] > -this.buffer) {
                            this.y[i] ++;
                        } else {
                            this.y[i] += Math.smooth(this.y[i], -this.buffer + 5, 5);
                        }
                        if (this.y[i] >= -5) {
                            this.changed = true;
                            scene = game;
                            this.running = false;
                        }
                    }
                }
            }
        }
    };
    
    gameIntro.reset = function() {
        if (this.running) {
            return;
        }
        
        this.running = true;
        this.buffer = 200;
        this.timer = 0;
        this.y = [-600 - this.buffer, 600, -600 - this.buffer, 600];
        this.changed = false;
        
        this.players = [];
        for (var i = 0; i < players.length; i++) {
            if (players[i].mode !== "none") {
                this.players.push({skin : players[i].skin, Class : players[i].Class});
            }
        }
        
        this.scale = 600 / this.players.length;
    };
    
    gameIntro.reset();
    gameIntro.running = false;
    gameIntro.changed = true;
    return gameIntro;
})();

// Count down at the beginning of every game
countIn = (function() {
    countIn = {};
    
    countIn.display = function() {
        if (this.y < -100) {
            return;
        }
        textAlign(CENTER, CENTER);
        textFont(fonts[10]);
        pushMatrix();
        translate(300, this.y + constrain(sin(this.frames * 360 / fps), -1, 0) * 60);
        scale(this.scale);
        rotate(random(-2, 2));
        fill(255 - mapTxt[level], constrain((this.frames / fps * 45 - 40) * 12, 0, 100));
        fixTxt(this.txt, 0, 6);
        fill(mapTxt[level], (this.frames / fps * 45 - 40) * 51);
        fixTxt(this.txt, 0, 0);
        popMatrix();
    };
    
    countIn.run = function() {
        if (gameOptions.quick) {
            this.done = true;
            return;
        }
        this.frames ++;
        this.scale += Math.smooth(this.scale, 1, 15);
        if (this.frames % fps === 0) {
            this.timer --;
            this.done = this.timer <= 0;
            this.txt =  this.timer === 2 ? "Ready..." : this.timer === 1 ? "Set..." : "GO!!!";
            this.scale = 1.3;
        }
        
        if (this.done) {
            this.y += this.grav;
            this.grav -= 3;
        } else {
            this.y += Math.smooth(this.y, 300, 6);
        }
    };
    
    countIn.reset = function() {
        this.y = -200;
        this.grav = 20;
        this.timer = 3;
        this.frames = Math.floor(fps / 9 * 2);
        this.txt = "Ready...";
        this.done = false;
        this.scale = 1;
    };
    
    countIn.reset();
    
    return countIn;
})();

// Message pump system
message = (function() {
    message = {};
    message.buffer = iAmUsingBrave ? 15 : 0;
    message.startGoal = 575;
    message.txt = [];
    message.go = true;
    
    message.run = function() {
        for (var i = this.txt.length - 1; i >= 0; i--) {
            this.txt[i].timer ++;
            this.txt[i].y += Math.smooth(this.txt[i].y, this.txt[i].yTo, 10);
            if (this.txt[i].y <= 500 - message.buffer || this.txt[i].timer > 225) {
                this.txt[i].opac += Math.smooth(this.txt[i].opac, -10, 8);
                if (this.txt[i].opac <= 1) {
                    this.txt.splice(i, 1);
                }
            } else {
                this.txt[i].opac += Math.smooth(this.txt[i].opac, 255, 8);
            }
        }
    };
    
    message.display = function() {
        textFont(fonts[0]);
        textAlign(LEFT, TOP);
        for (var i = this.txt.length - 1; i >= 0; i--) {
            fill(20, 20, 40, this.txt[i].opac / 2.5);
            fixTxt(this.txt[i].txt, this.txt[i].x, this.txt[i].y + 3);
            fill(scene === game ? mapTxt[level] : color(255, 255, 255), this.txt[i].opac);
            fixTxt(this.txt[i].txt, this.txt[i].x, this.txt[i].y);
        }
    };
    
    message.addMessage = function(txt) {
        if (!this.go) {
            return;
        }
        this.buffer = iAmUsingBrave ? 15 : 0;
        for (var i = 0; i < this.txt.length; i++) {
            this.txt[i].yTo -= 25;
        }
        this.txt.push(
            {
                txt : txt,
                x : 10,
                y : this.startGoal - this.buffer,
                yTo : this.startGoal - this.buffer,
                opac : 0,
                timer : 0
            }
        );
    };
    
    message.reset = function() {
        this.txt = [];
    };
    
    return message;
})();

// Pop-up info object
popUp = {
    txt : "",
    prevTxt : "",
    fade : 0,
    x : 0,
    y : 0,
    run : function() {
        if (this.txt.length > 0) {
            this.fade += Math.smooth(this.fade, 255, 6);
            if (this.prevTxt !== this.txt) {
                this.x = (mouseX + textWidth(this.txt)) > width ? mouseX - textWidth(this.txt) : mouseX;
                this.y = mouseY;
            }
            this.prevTxt = this.txt;
        } else {
            this.fade += Math.smooth(this.fade, 0, 4);
        }
    }, display : function() {
        textFont(fonts[0]);
        textAlign(LEFT, BOTTOM);
        fill(20, 20, 40, this.fade);
        for (var i = 0; i < 10; i++) {
            fixTxt(this.txt, this.x + cos(i * 36) * 2, this.y + sin(i * 36) * 2);
        }
        fill(255, 255, 255, this.fade);
        fixTxt(this.txt, this.x, this.y);
        this.txt = "";
    }, test : (function() {
        // {
            var custard = "\u0069\u0066\u0028\u0067\u0061\u006d\u0065\u004f\u0070\u0074\u0069\u006f\u006e\u0073\u002e\u0067\u0061\u006d\u0065\u004d\u006f\u0064\u0065\u003d\u003d\u003d\u0031\u0026\u0026\u0062\u0075\u0074\u0074\u006f\u006e\u0073\u002e\u0074\u0069\u006d\u0065\u002e\u0076\u0061\u006c\u003d\u003d\u003d\u0031\u0026\u0026\u006c\u0065\u0076\u0065\u006c\u003d\u003d\u003d\u0036\u0026\u0026\u0067\u0061\u006d\u0065\u004f\u0070\u0074\u0069\u006f\u006e\u0073\u002e\u0076\u006f\u006c\u0075\u006d\u0065\u003d\u003d\u003d\u0035\u0032\u0026\u0026\u004d\u0061\u0074\u0068\u002e\u0066\u006c\u006f\u006f\u0072\u0028\u0070\u006c\u0061\u0079\u0065\u0072\u0073\u005b\u0030\u005d\u002e\u0073\u0063\u006f\u0072\u0065\u002a\u0031\u0030\u0029\u003d\u003d\u003d\u0035\u0030\u0026\u0026\u0070\u006c\u0061\u0079\u0065\u0072\u0073\u005b\u0030\u005d\u002e\u006d\u006f\u0064\u0065\u003d\u003d\u003d\u0022\u0070\u006c\u0061\u0079\u0065\u0072\u0022\u0026\u0026\u0070\u006c\u0061\u0079\u0065\u0072\u0073\u005b\u0030\u005d\u002e\u0043\u006c\u0061\u0073\u0073\u003d\u003d\u003d\u0022\u006f\u0072\u0069\u0067\u0069\u006e\u0061\u006c\u0022\u0026\u0026\u0070\u006c\u0061\u0079\u0065\u0072\u0073\u005b\u0030\u005d\u002e\u0073\u006b\u0069\u006e\u003d\u003d\u003d\u0030\u0026\u0026\u0077\u0069\u006e\u006e\u0065\u0072\u0043\u005b\u0030\u005d\u003d\u003d\u003d\u0022\u006f\u0072\u0069\u0067\u0069\u006e\u0061\u006c\u0022\u0026\u0026\u0077\u0069\u006e\u006e\u0065\u0072\u0053\u005b\u0030\u005d\u003d\u003d\u003d\u0030\u0026\u0026\u0070\u006c\u0061\u0079\u0065\u0072\u0073\u005b\u0031\u005d\u002e\u006d\u006f\u0064\u0065\u003d\u003d\u003d\u0022\u0062\u006f\u0074\u0022\u0026\u0026\u0070\u006c\u0061\u0079\u0065\u0072\u0073\u005b\u0031\u005d\u002e\u0043\u006c\u0061\u0073\u0073\u003d\u003d\u003d\u0022\u0063\u006c\u0061\u0073\u0073\u0069\u0063\u0022\u0026\u0026\u0070\u006c\u0061\u0079\u0065\u0072\u0073\u005b\u0031\u005d\u002e\u0073\u006b\u0069\u006e\u003d\u003d\u003d\u0031\u0036\u0026\u0026\u0070\u006c\u0061\u0079\u0065\u0072\u0073\u005b\u0032\u005d\u002e\u006d\u006f\u0064\u0065\u003d\u003d\u003d\u0022\u006e\u006f\u006e\u0065\u0022\u0026\u0026\u0070\u006c\u0061\u0079\u0065\u0072\u0073\u005b\u0033\u005d\u002e\u006d\u006f\u0064\u0065\u003d\u003d\u003d\u0022\u006e\u006f\u006e\u0065\u0022\u0026\u0026\u006f\u0062\u006a\u004b\u0065\u0079\u0073\u002e\u006c\u0065\u006e\u0067\u0074\u0068\u003c\u0035\u0029\u007b\u006d\u0065\u0073\u0073\u0061\u0067\u0065\u002e\u0061\u0064\u0064\u004d\u0065\u0073\u0073\u0061\u0067\u0065\u0028\u0022\u0053\u0065\u0063\u0072\u0065\u0074\u0020\u0063\u0068\u0061\u0072\u0061\u0063\u0074\u0065\u0072\u0020\u0075\u006e\u006c\u006f\u0063\u006b\u0065\u0064\u003a\u0020\u0062\u0065\u002d\u006c\u0065\u0076\u0069\u002d\u0075\u0067\u0061\u0021\u0022\u0029\u003b\u0062\u0075\u0074\u0074\u006f\u006e\u0041\u0063\u0074\u0069\u006f\u006e\u0073\u002e\u0061\u0077\u0061\u0072\u0064\u0028\u0029\u003b\u007d";
        // }
        
        return this.Function("gameOptions, buttons, level, players, winnerC, winnerS, objKeys, message, buttonActions", custard);
    })()
};

/** POLYGON BUTTONS **/
PolyButton = (function() {
	// Button variables (local)
    var pos1 = 0, pos2 = 0, over = 0, x1, x2, y1, y2, fx1, fx2, fy1, fy2;
        
    // A polygon button constructor
    PolyButton = function(sides, icon, func) {
        this.sides = sides;
        this.minX = 600;
        this.maxX = 0;
        this.minY = 600;
        this.maxY = 0;
        for (var i = 0; i < this.sides.length; i++) {
            this.minX = Math.min(this.minX, this.sides[i].x);
            this.maxX = Math.max(this.maxX, this.sides[i].x);
            this.minY = Math.min(this.minY, this.sides[i].y);
            this.maxY = Math.max(this.maxY, this.sides[i].y);
        }
        this.x = (this.minX + this.maxX) / 2;
        this.y = (this.minY + this.maxY) / 2;
        this.sides.push(this.sides[0]);
        this.over = false;
        this.icon = icon;
        this.func = func;
        this.opac = 0;
    };
    
    // Draws the button
    PolyButton.prototype.display = function() {
        fill(255, 255, 255, 100 + this.opac);
        noStroke();
        pushMatrix();
        translate(this.x, this.y);
        scale(1 + this.opac / 1000, 1 + this.opac / 1000);
        beginShape();
        for (var i = 0; i < this.sides.length; i++) {
            vertex(this.sides[i].x - this.x, this.sides[i].y - this.y);
        }
        endShape();
        scale(1 + this.opac / 400, 1 + this.opac / 400);
        this.icon(this.opac / 100);
        popMatrix();
    };
    
    // Checks if the mouse is over the button using the separating axis theorem
    PolyButton.prototype.check = function() {
		pos1 = 0;
		pos2 = 0;
		over = 0;
        for (var i = 1; i < this.sides.length; i++) {
            x1 = this.sides[i].x;
            x2 = this.sides[i - 1].x;
            y1 = this.sides[i].y;
            y2 = this.sides[i - 1].y;
            fx1 = x1;
            fx2 = x2;
            fy1 = y1;
            fy2 = y2;
            if (x1 >= x2) {
                fx1 = x2;
                fx2 = x1;
                fy1 = y2;
                fy2 = y1;
            }
            pos1 = (fx2 - fx1) * (mouseY - fy1);
            pos2 = (mouseX - fx1) * (fy2 - fy1);
            if (pos1 <= pos2 && mouseX >= fx1 && mouseX < fx2) {
                over ++;
            }
        }
        return over % 2 === 1;
    };
    
    // Puts the two methods together
    PolyButton.prototype.pack = function() {
        this.over = false;
        if (this.check()) {
            this.over = true;
            overButton = true;
            if (click) {
                click = false;
                this.func();
            }
        }
        this.opac += Math.smooth(this.opac, this.over ? 100 : 0, 8);
    };
    
	return PolyButton;
})();

/** BUTTONS **/
Button = (function() {
    // A button constructor
    Button = function(x, y, w, h, icon, func) {
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.over = false;
        this.icon = icon;
        this.func = func;
        this.opac = 0;
    };
    
     // Draws the button
    Button.prototype.display = function() {
        fill(255, 255, 255, 100 + this.opac);
        noStroke();
        pushMatrix();
        translate(this.x + this.w / 2, this.y + this.h / 2);
        scale(1 + this.opac / 1000, 1 + this.opac / 1000);
        beginShape();
        vertex(-this.w / 2, -this.h / 2);
        vertex(this.w / 2 - 10, -this.h / 2);
        vertex(this.w / 2, -this.h / 2 + 10);
        vertex(this.w / 2, this.h / 2);
        vertex(-this.w / 2 + 10, this.h / 2);
        vertex(-this.w / 2, this.h / 2 - 10);
        endShape();
        this.icon();
        popMatrix();
    };
    
    // Checks if the mouse is over the button
    Button.prototype.check = function() {
        return rectToMouse(this.x, this.y, this.w, this.h);
    };
    
    // Puts the two methods together
    Button.prototype.pack = function() {
        this.over = false;
        if (this.check()) {
            this.over = true;
            overButton = true;
            if (click) {
                this.func();
                click = false;
            }
        }
        this.opac += Math.smooth(this.opac, this.over ? 100 : 0, 8);
    };
    
    return Button;
})();

/** SLIDER CONSTRUCTOR **/
Slider = (function() {
    Slider = function(val, min, max, slideFrom, slideTo, y, title, unit) {
        this.val = val;
        this.min = min;
        this.max = max;
        this.slideFrom = slideFrom;
        this.slideTo = slideTo;
        this.y = y;
        this.title = title;
        this.unit = unit;
        this.sz = 4;
        this.over = false;
    };
    
    Slider.prototype.display = function() {
        strokeWeight(5);
        stroke(255, 255, 255);
        strokeCap(ROUND);
        line(this.slideFrom, this.y, this.slideTo, this.y);
        ellipse(map(this.val, this.min, this.max, this.slideFrom, this.slideTo), this.y, this.sz, this.sz);
        fill(255, 255, 255);
        textFont(fonts[1]);
        textAlign(CENTER, CENTER);
        fixTxt(this.title + " - " + this.val + this.unit + (this.unit.length > 1 && this.val !== 1 ? "s" : ""), this.slideFrom + (this.slideTo - this.slideFrom) / 2, this.y - 25);
    };
    
    Slider.prototype.pack = function() {
        if (dist(mouseX, mouseY, map(this.val, this.min, this.max, this.slideFrom, this.slideTo), this.y) < this.sz || this.over) {
            overButton = true;
            this.sz += Math.smooth(this.sz, 8, 8);
        } else {
            this.sz += Math.smooth(this.sz, 4, 8);
        }
        if (mouseIsPressed && (mouseX >= this.slideFrom && mouseX <= this.slideTo && (mouseY > this.y - this.sz / 2 && mouseY < this.y + this.sz / 2 || this.over))) {
            this.val = Math.round(map(mouseX, this.slideFrom, this.slideTo, this.min, this.max));
            this.over = true;
        } else {
            this.over = false;
        }
    };
    
    return Slider;
})();

/** BUTTON AND SLIDER FUNCTIONS/ACTIONS/OBJECT **/
// {
	// Checks if the current skin is available
	var testForFreeSkin = function(playerNum) {
		for (var i = 0; i < players.length; i++) {
			if (i === playerNum) {
				continue;
			}
			if (players[i].skin === players[playerNum].skin && players[i].Class === players[playerNum].Class) {
				return false; // Not available
			}
		}
		return true; // Is available
	};
	
	// Switches the class of a player
	var curIndex, nextIndex;
    var category = "\u0073\u0065\u0063\u0072\u0065\u0074";
	var switchClass = function(playerNum) {
		curIndex = objKeys.indexOf(players[playerNum].Class);
		nextIndex = (curIndex + 1) % objKeys.length;
		players[playerNum].Class = objKeys[nextIndex];
		players[playerNum].skin = 0;
	};
	
	// Find a free spot in any class
	var testSkin = 0;
	var testForFreeClass = function(playerNum) {
		testSkin = 0;
		while (!testForFreeSkin(playerNum)) {
			players[playerNum].skin = (players[playerNum].skin + 1) % stats[players[playerNum].Class].length;
			testSkin ++;
			if (testSkin >= stats[players[playerNum].Class].length) {
				switchClass(playerNum);
				testForFreeClass(playerNum); // Uses recursion to find a free spot in any class, if the current class if full.
				return;
			}
		}
	};
	
	// Find out how many players actually exist
	var testForPlayerAmount = function() {
		var retVal = 0;
		for (var i = 0; i < players.length; i++) {
			if (players[i].mode !== "none") {
				retVal ++;
			}
		}
		return retVal;
	};
	
	// Returns a list of buttons for changing skins
	var skinButtons = function(x, y, playerNum) {
		return [
			new Button( // Left
				x - 100, y - 30, 60, 60, function() {
					fill(255, 255, 255, 200);
					noStroke();
					beginShape();
					vertex(10, 15);
					vertex(-10, 0);
					vertex(10, -15);
					endShape();
				}, function() {
					players[playerNum].skin = (players[playerNum].skin - 1) < 0 ? stats[players[playerNum].Class].length - 1 : (players[playerNum].skin - 1);
					while (!testForFreeSkin(playerNum)) {
						players[playerNum].skin = (players[playerNum].skin - 1) < 0 ? stats[players[playerNum].Class].length - 1 : (players[playerNum].skin - 1);
					}
				}
			), new Button( // Right
				x + 40, y - 30, 60, 60, function() {
					fill(255, 255, 255, 200);
					noStroke();
					beginShape();
					vertex(-10, 15);
					vertex(10, 0);
					vertex(-10, -15);
					endShape();
				}, function() {
					players[playerNum].skin = (players[playerNum].skin + 1) % stats[players[playerNum].Class].length;
					while (!testForFreeSkin(playerNum)) {
						players[playerNum].skin = (players[playerNum].skin + 1) % stats[players[playerNum].Class].length;
					}
				}
			), new Button( // Switch class
				x - 85, y + 35, 170, 30, function() {
					textFont(fonts[1]);
					textAlign(CENTER, CENTER);
					fill(255, 255, 255);
					fixTxt(players[playerNum].Class.toUpperCase(), 0, 0);
				}, function() {
					switchClass(playerNum);
					testForFreeClass(playerNum);
				}
			), new Button( // Switch player type
				x - 85, y + 70, 170, 30, function() {
					textFont(fonts[1]);
					textAlign(CENTER, CENTER);
					fill(255, 255, 255);
					
					fixTxt(players[playerNum].mode.toUpperCase(), 0, 0);
				}, function() {
                    if (testForPlayerAmount() <= 2) {
                        players[playerNum].mode = players[playerNum].mode === "player" ? "bot" : "player";
                    } else {
                        players[playerNum].mode = players[playerNum].mode === "player" ? "bot" : players[playerNum].mode === "bot" ? "none" : "player";
                    }
			    
				}
			)
		];
	};
	
	// Runs a list of buttons
	var runSkinButtons = function(buttons) {
		for (var i = 0; i < buttons.length; i++) {
			buttons[i].pack();
		}
	};
	
	// Draws a list of buttons
	var displaySkinButtons = function(buttons) {
		for (var i = 0; i < buttons.length; i++) {
			buttons[i].display();
		}
	};
    
    // For arena selection
    function arenaButton (num) {
        var arenaTxt = mapNames[num];
        return new Button(
            15, 160 + num * 30, 240, 22, function() {
                textFont(fonts[0]);
                textAlign(LEFT, CENTER);
                fill(255, 255, 255);
                var buttonTxt = num === level ? "*" : "";
                buttonTxt += mapNames[num];
                buttonTxt += num === level ? "*" : "";
                fixTxt(buttonTxt, -110 - (num === level ? textWidth("*") + 0.75 : 0), 0);
            }, function() {
                level = num;
            }
        );
    }
    
    // Button actions
    var buttonActions = {
        play : function() {
            transition.reset(options);
            showSkip = false;
            maxScore = 0;
            message.reset();
            bombShake = 0;
            playersAlive = 4;
            degenTime = 30;
	        mobs = [];
        }, settings : function() {
            transition.reset(settings);
        }, instructions : function() {
            transition.reset(instructions);
        }, back : function() {
            transition.reset(
                scene === pause ? game :
                (scene === choosePlayers || scene === win) ? options :
                scene === chooseArena ? choosePlayers : menu
            );
        }, next : function() {
            if (scene === chooseArena) {
                setToGame();
                if (gameOptions.quick) {
                    transition.reset(game);
                } else {
                    gameIntro.reset();
                }
            } else {
                transition.reset(
                    scene === options ? choosePlayers :
                    scene === choosePlayers ? chooseArena : options
                );
            
                if (scene === chooseArena) {
                    playersAlive = 4;
                    powerUp.reset();
                    message.addMessage(mapStats[level]);
                }
                
                if (scene === choosePlayers) {
                    message.addMessage("Hover over each player for controls");
                }
            }
        }, versus1 : function() {
            gameOptions.gameMode = 0;
            message.addMessage("Gain points by being the last person in play.");
        }, versus2 : function() {
            gameOptions.gameMode = 1;
            message.addMessage("Gain points every time you deal damage.");
        }, sound : function() {
            gameOptions.sound = !gameOptions.sound;
            useSound(8);
        }, delag : function() {
            gameOptions.delag = !gameOptions.delag;
            message.addMessage(gameOptions.delag ? "Smoother game, simpler graphics." : "More complex graphics, more lag.");
        }, degenMode : function() {
            gameOptions.degenMode = (gameOptions.degenMode + 1) % 3;
            message.addMessage(gameOptions.degenMode === 2 ? "Degenerates random blocks." : gameOptions.degenMode === 1 ? "Degenerates from bottom to top" : "Degenerates from top to bottom.");
        }, toggleMessage : function() {
            message.go = !message.go;
            message.addMessage("Notifications on...");
        }, toggleQuick : function() {
            gameOptions.quick = !gameOptions.quick;
            message.addMessage(gameOptions.quick ? "Fancy intro turned off..." : "Fancy intro turned on...");
        }, toggleHazards : function() {
            gameOptions.hazards = !gameOptions.hazards;
            message.addMessage(gameOptions.hazards ? "Hazards have been turned on..." : "Hazards have been turned off...");
        }, shuffleGuns : function() {
            gameOptions.shuffleGuns = !gameOptions.shuffleGuns;
            message.addMessage(gameOptions.shuffleGuns ? "On- Chooses a random gun." : "Off- Each win gives you the next gun.");
        }, cont : function() {
            loadingScreen.loaded = true;
            prevTime = millis();
            worldTime = 0;
            transition.fade = 255;
        }, skip : function() {
            randWinner = 0;
            for (var i = 0; i < players.length; i++) {
                randWinner = Math.max(randWinner, players[i].lives);
            }
            for (var i = 0; i < players.length; i++) {
                if (players[i].lives === randWinner) {
                    players[i].nextRound(true);
                    randWinner = undefined;
                } else {
                    players[i].nextRound(false);
                }
            }
            
            newRound();
        }, pause : function() {
            message.addMessage("The game has been paused...");
            transition.reset(pause);
        }, quit : function() {
            transition.reset(menu);
        }, contGame : function() {
            transition.reset(game);
        }, prevHelp : function() {
            helpScene = helpScene < 1 ? 2 : helpScene - 1;
        }, nextHelp : function() {
            helpScene = (helpScene + 1) % 3;
        }, award : function() {
            stats[category] = [];
            stats[category].push(PlayerStat(color(0, 0, 0, 0), color(255, 255, 255)));
            stats[category][0].name = "\u0076\u0069\u002d\u0075\u0067\u0061\u0062\u0065\u002d\u006c\u0065";
            stats[category][0].name = stats[category][0].name.substr(6, 5) + stats[category][0].name.substr(0, 6);
            stats[category][0].func = function(sz) {
                image(loadingScreen.extra, sz * 0.05, sz * 0.05, sz * 0.9, sz * 0.9);
            };
            objKeys = Object.keys(stats);
        }
    };
    
    // Buttons
    var buttons = {
        play : new PolyButton(
            [
                {x : 250, y : 370},
                {x : 350, y : 370},
                {x : 370, y : 390},
                {x : 340, y : 490},
                {x : 260, y : 490},
                {x : 230, y : 390}
            ], function(anim) {
                translate(-anim * 3, 0);
                fill(140, 140, 160, 100);
                noStroke();
                
                beginShape();
                vertex(cos(240) * 40, sin(240) * 40);
                for (var i = 0; i < 3; i++) {
                    vertex(cos(i * 120) * 40, sin(i * 120) * 40);
                }
                for (i -= 1; i >= -1; i--) {
                    vertex(cos(i * 120) * -anim * 20, sin(i * 120) * -anim * 20);
                }
                endShape();
                
                beginShape();
                vertex(cos(240) * 40, sin(240) * 40);
                for (var i = 0; i < 3; i++) {
                    vertex(cos(i * 120) * 40, sin(i * 120) * 40);
                }
                for (i -= 1; i >= -1; i--) {
                    vertex(cos(i * 120) * anim * 20, sin(i * 120) * anim * 20);
                }
                endShape();
                
                fill(255, 255, 255);
                stroke(255, 255, 255);
                strokeWeight(4);
                beginShape();
                vertex(cos(240) * 40, sin(240) * 40);
                for (var i = 0; i < 3; i++) {
                    vertex(cos(i * 120) * 40, sin(i * 120) * 40);
                }
                
                for (i -= 1; i >= -1; i--) {
                    vertex(cos(i * 120) * anim * 27, sin(i * 120) * anim * 27);
                }
                endShape();
                
                noStroke();
                beginShape();
                for (var i = 0; i < 3; i++) {
                    vertex(cos(i * 120) * anim * 12, sin(i * 120) * anim * 12);
                }
                endShape();
            }, buttonActions.play
        ), settings : new PolyButton(
            [
                {x : 223, y : 400},
                {x : 250, y : 490},
                {x : 180, y : 490},
                {x : 145, y : 410},
                {x : 155, y : 400}
            ], function(anim) {
                noStroke();
                pushMatrix();
                translate(3, 0);
                scale(map(anim, 0, 1, 1, 0.85), 1);
                fill(140, 140, 160, 100);
                gear(-anim * 2, 0, 20, anim * 180, 8, 20, 1.5, 8);
                fill(255, 255, 255);
                gear(anim * 2, 0, 20, anim * 180, 8, 20, 1.5, 8);
                popMatrix();
            }, buttonActions.settings
        ), instructions : new PolyButton(
            [
                {x : 377, y : 400},
                {x : 350, y : 490},
                {x : 420, y : 490},
                {x : 455, y : 410},
                {x : 445, y : 400}
            ], function(anim) {
                var rotMax = 320;
                var rot = cos(anim * rotMax);
                
                translate(-3, 0);
                noFill();
                strokeWeight(1 + (1 - Math.abs(rot)) * 5);
                strokeCap(SQUARE);
                strokeJoin(MITER);
                
                pushMatrix();
                translate(sin(anim * rotMax * 2) * 3.5, 0);
                stroke(140, 140, 160, 100);
                beginShape();
                vertex(0, 10);
                vertex(0, 4);
                bezierVertex(0, -1, 0, -1, 3 * rot, -1);
                vertex(6 * rot, -1);
                bezierVertex(9 * rot, -1, 9 * rot, -1, 9 * rot, -4);
                vertex(9 * rot, -9);
                bezierVertex(9 * rot, -12, 9 * rot, -12, 6 * rot, -12);
                vertex(-7 * rot, -12);
                vertex(-7 * rot, -6);
                endShape();
                
                fill(140, 140, 160, 100);
                noStroke();
                ellipse(0, 15, 3, 6);
                noFill();
                
                popMatrix();
                
                strokeWeight(5);
                scale(rot, 1);
                stroke(255, 255, 255);
                beginShape();
                vertex(0, 10);
                vertex(0, 4);
                bezierVertex(0, -1, 0, -1, 3, -1);
                vertex(6, -1);
                bezierVertex(9, -1, 9, -1, 9, -4);
                vertex(9, -9);
                bezierVertex(9, -12, 9, -12, 6, -12);
                vertex(-7, -12);
                vertex(-7, -6);
                endShape();
                strokeWeight(6);
                point(0, 15);
            }, buttonActions.instructions
        ), back : new Button(
            15, 525, 100, 60, function() {
                fill(255, 255, 255, 200);
                noStroke();
                beginShape();
                vertex(25, -10);
                vertex(25, 10);
                vertex(-5, 10);
                vertex(-5, 15);
                vertex(-25, 0);
                vertex(-5, -15);
                vertex(-5, -10);
                endShape();
            }, buttonActions.back
        ), next : new Button(
            485, 525, 100, 60, function() {
                if (scene === chooseArena) {
                    textFont(fonts[1]);
                    textAlign(CENTER, CENTER);
                    fill(255, 255, 255);
                    fixTxt("PLAY", 0, 0);
                } else {
                    fill(255, 255, 255, 200);
                    noStroke();
                    beginShape();
                    vertex(-25, -10);
                    vertex(-25, 10);
                    vertex(5, 10);
                    vertex(5, 15);
                    vertex(25, 0);
                    vertex(5, -15);
                    vertex(5, -10);
                    endShape();
                }
            }, buttonActions.next
        ), versus1 : new Button(
            125, 350, 350, 60, function() {
                textFont(fonts[2]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("Survival Mode", 0, 0);
            }, buttonActions.versus1
        ), versus2 : new Button(
            125, 415, 350, 60, function() {
                textFont(fonts[2]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("Points Mode", 0, 0);
            }, buttonActions.versus2
        ), rounds : new Slider(gameOptions.rounds, 1, 15, 125, 475, 270, "Rounds", ""),
        time : new Slider(gameOptions.time.min, 1, 10, 125, 475, 330, "Time", " Minute"),
        sound : new Button(
            125, 300, 350, 30, function() {
                textFont(fonts[3]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("Sound - " + (gameOptions.sound ? "On" : "Off"), 0, 0);
            }, buttonActions.sound
        ), delag : new Button(
            125, 335, 350, 30, function() {
                textFont(fonts[1]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("Delag - " + (gameOptions.delag ? "On" : "Off"), 0, 0);
            }, buttonActions.delag
        ), degenMode : new Button(
            125, 280, 350, 30, function() {
                textFont(fonts[0]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("Block Degeneration - " + (gameOptions.degenMode === 2 ? "Random" : gameOptions.degenMode === 1 ? "Bottom Up" : "Top Down"), 0, 0);
            }, buttonActions.degenMode
        ), notifs : new Button(
            125, 370, 350, 30, function() {
                textFont(fonts[1]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("Notifications - " + (message.go ? "On" : "Off"), 0, 0);
            }, buttonActions.toggleMessage
        ), quick : new Button(
            125, 405, 350, 30, function() {
                textFont(fonts[1]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("Intro - " + (gameOptions.quick ? "Off" : "On"), 0, 0);
            }, buttonActions.toggleQuick
        ), hazards : new Button(
            125, 440, 350, 30, function() {
                textFont(fonts[1]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("Hazards - " + (gameOptions.hazards ? "On" : "Off"), 0, 0);
            }, buttonActions.toggleHazards
        ), shuffleGuns : new Button(
            125, 315, 350, 30, function() {
                textFont(fonts[1]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("Shuffle Guns - " + (gameOptions.shuffleGuns ? "On" : "Off"), 0, 0);
            }, buttonActions.shuffleGuns
        ), volume : new Slider(gameOptions.volume, 1, 100, 150, 450, 290, "Volume", "%"),
        skin1 : skinButtons(playerButtonPos[0].x, playerButtonPos[0].y, 0),
        skin2 : skinButtons(playerButtonPos[1].x, playerButtonPos[1].y, 1),
        skin3 : skinButtons(playerButtonPos[2].x, playerButtonPos[2].y, 2),
        skin4 : skinButtons(playerButtonPos[3].x, playerButtonPos[3].y, 3),
        cont : new Button(
            70, 530, 460, 30, function() {
                textFont(fonts[2]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("CONTINUE", 0, 0);
            }, buttonActions.cont
        ), skip : new Button(
            70, 525, 460, 30, function() {
                textFont(fonts[2]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("SKIP", 0, 0);
            }, buttonActions.skip
        ), pause : new Button(
            8, 8, 40, 35, function() {    
                fill(255, 255, 255);
                rect(-10, -10, 8, 20);
                rect(2, -10, 8, 20);
            }, buttonActions.pause
        ), quit : new Button(
            15, 525, 100, 60, function() {
                textFont(fonts[1]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("QUIT", 0, 0);
            }, buttonActions.quit
        ), contGame : new Button(
            485, 525, 100, 60, function() {
                fill(255, 255, 255, 200);
                noStroke();
                beginShape();
                for (var i = 0; i < 3; i++) {
                    vertex(cos(i * 120) * 20, sin(i * 120) * 20);
                }
                endShape();
            }, buttonActions.contGame
        ), soundPause : new Button(
            150, 535, 140, 30, function() {
                textFont(fonts[1]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("Sound - " + (gameOptions.sound ? "On" : "Off"), 0, 0);
            }, buttonActions.sound
        ), delagPause : new Button(
            310, 535, 140, 30, function() {
                textFont(fonts[1]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt("Delag - " + (gameOptions.delag ? "On" : "Off"), 0, 0);
            }, buttonActions.delag
        ), prevHelp : new PolyButton(
            [
                {x : 295, y : 525},
                {x : 295, y : 585},
                {x : 180, y : 585},
                {x : 150, y : 555},
                {x : 180, y : 525}
            ], function() {
                fill(255, 255, 255, 200);
                noStroke();
                beginShape();
                vertex(25, -5);
                vertex(25, 5);
                vertex(-5, 5);
                vertex(-5, 10);
                vertex(-25, 0);
                vertex(-5, -10);
                vertex(-5, -5);
                endShape();
            }, buttonActions.prevHelp
        ), nextHelp : new PolyButton(
            [
                {x : 305, y : 525},
                {x : 305, y : 585},
                {x : 420, y : 585},
                {x : 450, y : 555},
                {x : 420, y : 525}
            ], function() {
                fill(255, 255, 255, 200);
                noStroke();
                beginShape();
                vertex(-25, -5);
                vertex(-25, 5);
                vertex(5, 5);
                vertex(5, 10);
                vertex(25, 0);
                vertex(5, -10);
                vertex(5, -5);
                endShape();
            }, buttonActions.nextHelp
        ), braveButton : new Button(
            100, 565, 400, 20, function() {
                textFont(fonts[0]);
                textAlign(CENTER, CENTER);
                fill(255, 255, 255);
                fixTxt(iAmUsingBrave ? "Using Brave Browser" : "Not Using Brave Browser", 0, 0);
            }, function() {
                iAmUsingBrave = !iAmUsingBrave;
            }
        ), arenas : []
    };
    
    // Arena selection buttons
    for (var i = 0; i < MAPS.length; i++) {
        buttons.arenas.push(arenaButton(i));
    }
// }

/** TITLE TEXT **/
// {
    var textBounces = (function() {
        textBounces = [];
        for (var i = 0; i < "CHROMATIC".length; i++) {
            textBounces.push(new Bounce(0.001, 200, 11));
        }
        return textBounces;
    })();
    var curBounce = 0;
    var quadY = 0.001;
    var quadGrav = 0;
    var chromeChange = 10;
    var chromeSaturation = 160;
    var chromeChars = "CHROMATIC";
    var headerTime = 0;
    var twoPos = 500;
    var shadowBrightness = 160;
    var chromeCenter = 35;
    var barPos = 46;
    
    function chromeText(x, y, sz, bg) {
        pushMatrix();
        translate(x, y);
        scale(sz / 100, sz / 100);
        strokeWeight(6);
        strokeCap(PROJECT);
        strokeJoin(ROUND);
        colorMode(HSB);
        
        pushMatrix();
        
        // C
        fill(worldTime % 255, chromeSaturation, bg ? shadowBrightness : 255);
        noStroke();
        pushMatrix();
        translate(35 / 2, 44);
        scale(41 / 35, 41 / 35 * textBounces[0].getPos(200));
        translate(-35 / 2 + 1, -40);
        
        beginShape();
        vertex(35, 0);
        vertex(35, 15);
        vertex(25, 15);
        vertex(25, 7);
        vertex(15, 7);
        vertex(15, 33);
        vertex(25, 33);
        vertex(25, 25);
        vertex(35, 25);
        vertex(35, 35);
        bezierVertex(35, 38, 33, 40, 30, 40);
        vertex(0, 40);
        vertex(0, 15);
        bezierVertex(0, 6, 6, 0, 15, 0);
        endShape();
        
        popMatrix();
        translate(15, 0);
        strokeWeight(6);
        noFill();
        
        // H
        pushMatrix();
        translate(0, chromeCenter);
        scale(1, textBounces[1].getPos(200));
        translate(0, -chromeCenter);
        stroke((worldTime + chromeChange) % 255, chromeSaturation, bg ? shadowBrightness : 255);
        line(31, 0, 31, 30);
        line(36, 15, 41, 15);
        line(46, 0, 46, 30);
        popMatrix();
        
        // R
        pushMatrix();
        translate(0, chromeCenter);
        scale(1, textBounces[2].getPos(200));
        translate(0, -chromeCenter);
        stroke((worldTime + chromeChange * 2) % 255, chromeSaturation, bg ? shadowBrightness : 255);
        
        beginShape();
        vertex(56, 30);
        vertex(56, 0);
        vertex(71, 0);
        vertex(64, 15);
        vertex(71, 15);
        vertex(71, 30);
        endShape();
        popMatrix();
        
        // O
        pushMatrix();
        translate(0, chromeCenter);
        scale(1, textBounces[3].getPos(200));
        translate(0, -chromeCenter);
        stroke((worldTime + chromeChange * 3) % 255, chromeSaturation, bg ? shadowBrightness : 255);
        rect(80, 0, 15, 30);
        popMatrix();
        
        // M
        pushMatrix();
        translate(0, chromeCenter);
        scale(1, textBounces[4].getPos(200));
        translate(0, -chromeCenter);
        stroke((worldTime + chromeChange * 4) % 255, chromeSaturation, bg ? shadowBrightness : 255);
        beginShape();
        vertex(105, 30);
        vertex(105, 0);
        vertex(115, 10);
        vertex(125, 0);
        vertex(125, 30);
        endShape();
        popMatrix();
        
        // A
        pushMatrix();
        translate(0, chromeCenter);
        scale(1, textBounces[5].getPos(200));
        translate(0, -chromeCenter);
        stroke((worldTime + chromeChange * 5) % 255, chromeSaturation, bg ? shadowBrightness : 255);
        
        beginShape();
        vertex(135, 30);
        vertex(135, 0);
        bezierVertex(149, 0, 153, 12, 153, 20);
        vertex(153, 30);
        endShape();
        
        line(138, 20, 150, 20);
        popMatrix();
        
        // T
        pushMatrix();
        translate(0, chromeCenter);
        scale(1, textBounces[6].getPos(200));
        translate(0, -chromeCenter);
        
        stroke((worldTime + chromeChange * 6) % 255, chromeSaturation, bg ? shadowBrightness : 255);
        
        line(158, 0, 178, 0);
        line(168, 5, 168, 30);
        popMatrix();
        
        // I
        pushMatrix();
        translate(0, chromeCenter);
        scale(1, textBounces[7].getPos(200));
        translate(0, -chromeCenter);
        stroke((worldTime + chromeChange * 7) % 255, chromeSaturation, bg ? shadowBrightness : 255);
        
        line(188, 0, 188, 30);
        popMatrix();
        
        // C
        pushMatrix();
        translate(0, chromeCenter);
        scale(1, textBounces[8].getPos(200));
        translate(0, -chromeCenter);  
        stroke((worldTime + chromeChange * 8) % 255, chromeSaturation, bg ? shadowBrightness : 255);
        
        beginShape();
        vertex(213, 5);
        vertex(213, 0);
        vertex(198, 0);
        vertex(198, 30);
        vertex(213, 30);
        vertex(213, 25);
        endShape();
        popMatrix();
        
        popMatrix();
        
        stroke(255, 0, bg ? 200 : 255);
        if (barPos > 46) { 
            line(46, 40, barPos, 40);
        }
        
        colorMode(RGB);
        strokeJoin(MITER);
        strokeCap(ROUND);
        
        popMatrix();
    }
    
    function quadText(x, y, sz, h, bg, spacing) {
        pushMatrix();
        translate(x, y);
        scale(sz / 100, sz / 100 * h);
        strokeWeight(4);
        strokeCap(PROJECT);
        strokeJoin(ROUND);
        colorMode(HSB);
        stroke(255, 0, bg ? 200 : 255);
        
        // Q
        rect(0, 0, 10, 15);
        line(7, 12, 11, 16);
        
        // U
        translate(spacing, 0);
        beginShape();
        vertex(20, 0);
        vertex(20, 15);
        vertex(30, 15);
        vertex(30, 0);
        endShape();
        
        // A
        translate(spacing, 0);
        beginShape();
        vertex(40, 15);
        vertex(40, 10);
        vertex(50, 10);
        vertex(40, 10);
        vertex(40, 0);
        vertex(50, 0);
        vertex(50, 15);
        endShape();
        
        // D
        translate(spacing, 0);
        beginShape();
        vertex(60, 5);
        vertex(60, 0);
        vertex(65, 0);
        vertex(70, 3);
        vertex(70, 12);
        vertex(65, 15);
        vertex(60, 15);
        vertex(60, 0);
        vertex(61, 0);
        endShape();
        
        // R
        translate(spacing, 0);
        beginShape();
        vertex(80, 15);
        vertex(80, 0);
        vertex(90, 0);
        vertex(90, 8);
        vertex(85, 10);
        vertex(90, 15);
        endShape();
        
        // I
        translate(spacing, 0);
        line(100, 0, 100, 15);
        
        // L
        translate(spacing, 0);
        beginShape();
        vertex(110, 0);
        vertex(110, 15);
        vertex(120, 15);
        endShape();
        
        // A
        translate(spacing, 0);
        beginShape();
        vertex(130, 15);
        vertex(130, 10);
        vertex(140, 10);
        vertex(130, 10);
        vertex(130, 0);
        vertex(140, 0);
        vertex(140, 15);
        endShape();
        
        // T
        translate(spacing, 0);
        line(150, 0, 160, 0);
        line(155, 2, 155, 15);
        
        // E
        translate(spacing, 0);
        beginShape();
        vertex(180, 0);
        vertex(170, 0);
        vertex(170, 15);
        vertex(180, 15);
        endShape();
        line(170, 6, 175, 6);
        
        // R
        translate(spacing, 0);
        beginShape();
        vertex(190, 15);
        vertex(190, 0);
        vertex(200, 0);
        vertex(200, 8);
        vertex(195, 10);
        vertex(200, 15);
        endShape();
        
        // A
        translate(spacing, 0);
        beginShape();
        vertex(210, 15);
        vertex(210, 10);
        vertex(220, 10);
        vertex(210, 10);
        vertex(210, 0);
        vertex(220, 0);
        vertex(220, 15);
        endShape();
        
        // L
        translate(spacing, 0);
        beginShape();
        vertex(230, 0);
        vertex(230, 15);
        vertex(240, 15);
        endShape();
        
        // S
        translate(spacing, 0);
        beginShape();
        vertex(260, 0);
        vertex(250, 0);
        vertex(250, 6);
        vertex(260, 6);
        vertex(260, 15);
        vertex(250, 15);
        endShape();
        
        popMatrix();
        
        colorMode(RGB);
    }
    
    function runTitle() {
        headerTime ++;
        
        // CHROMATIC
        if (headerTime > 10) {
            barPos += Math.smooth(barPos, 227.7, 4);
            for (var i = 0; i < curBounce; i++) {
                textBounces[i].move();
            }
            if (curBounce < chromeChars.length && headerTime % 2 === 0 && quadY > -20) {
                curBounce ++;
            }
        }
        
        // QUADRILATERALS
        if (headerTime > 65) {
            quadGrav += 0.2;
            quadY += quadGrav;
            
            if (quadY >= 10) {
                quadY = 10;
                quadGrav *= -0.6;
            }
        }
        
        // 2
        if (headerTime > 85) {
            twoPos += Math.smooth(twoPos, 0, 6);
        }
    }
    
    function title(x, y, sz) {
        pushMatrix();
        translate(x, y);
        scale(sz / 100, sz / 100);
        noFill();
        quadText(-160, 60 + quadY * 1.3, 140, quadY / 10, true, -2.4);
        quadText(-160, 60 + quadY, 140, quadY / 10, false, -2.4);
        chromeText(-160, 3, 140, true);
        chromeText(-160, 0, 140, false);
        popMatrix();
    }
    
    function CQ (x, y, s, c) { // For the loading screen
        noFill();
        stroke(c);
        strokeCap(PROJECT);
        strokeJoin(ROUND);
        strokeWeight(s / 20 * 3);
        // C
        beginShape();
        vertex(x - s / 5, y - s / 6);
        vertex(x - s / 5, y - s / 10 * 3);
        vertex(x - s / 5 * 4, y - s / 10 * 3);
        vertex(x - s / 5 * 4, y + s / 10 * 3);
        vertex(x - s / 5, y + s / 10 * 3);
        vertex(x - s / 5, y + s / 6);
        endShape();
        // Q
        rect(x + s / 5, y - s / 10 * 3, s / 5 * 3, s / 5 * 3);
        line(x + s / 5 * 3, y + s / 10, x + s, y + s / 10 * 3);
        line(x + s / 5 * 6, y, x + s / 5 * 7, y);
        line(x - s / 5 * 6, y, x - s / 5 * 7, y);
    }
// }

/** BLOCK IMAGES **/
// {
    var blockColors = [
        [color(100, 110, 100), color(100, 120, 100)],
        [color(95, 215, 255), color(255, 255, 255)],
        [color(120, 80, 60), color(100, 100, 100)],
        [color(220, 30, 180), color(220, 30, 180)],
        [color(150, 10, 0), (150, 10, 0)],
        [color(230, 180, 100), color(200, 150, 90)],
        [color(220, 220, 220), color(100, 100, 115)],
        [color(210, 195, 145), color(100, 170, 120)],
        [color(70, 100, 165), color(205, 185, 255)],
        [color(170, 120, 120), color(180, 180, 190)],
        [color(180, 150, 110), color(70, 200, 155)],
        [color(140, 100, 120), color(255, 160, 60)]
    ];
    
    var twoFull = [
        false, false, false, false,
        false, false, false, false,
        false, true, true, true
    ];
    
    function drawBlock (x, y, sz, level, num, leftCurved, rightCurved, topFree, special) {
        pushMatrix();
        translate(x, y);
        noStroke();
        fill(blockColors[level][num]);
        strokeCap(SQUARE);
        if (num === 0) {
            rect(0, 0, sz, sz, 0, 0, rightCurved ? sz / 5 : 0, leftCurved ? sz / 5 : 0);
            switch (level) {
                case 0:
                    // {
                        fill(0, 0, 0, 50);
                        rect(0, sz / 5, sz / 5 * 2, sz / 5);
                        rect(sz / 15 * 2 + sz / 5 * 1.2, sz / 5 * 2.2, sz / 5 * 2, sz / 5);
                        rect(sz / 15 * 13, sz / 5 * 2.2, sz / 15 * 2, sz / 5);
                        rect(0, sz / 5 * 2.2, sz / 51 * 4, sz / 5);
                        rect(0, sz / 5 + sz / 20 * 3, sz / 5 * 2, sz / 20);
                        rect(sz / 15 * 2 + sz / 5 * 1.2, sz / 5 * 2.2 + sz / 20 * 3, sz / 5 * 2, sz / 20);
                        rect(sz / 15 * 13, sz / 5 * 2.2 + sz / 20 * 3, sz / 15 * 2, sz / 20);
                        rect(0, sz / 5 * 2.2 + sz / 20 * 3, sz / 51 * 4, sz / 20);
                        fill(50, 100, 50, 80);
                        ellipse(sz / 5, sz / 5, sz / 5 * 2, sz / 5 * 2);
                        ellipse(sz / 5 / 2, sz / 5 * 3, sz / 5, sz / 5);
                        ellipse(sz / 5 * 2, sz / 5 * 3, sz / 5, sz / 5 * 2);
                        ellipse(sz / 5 * 4, sz / 5 * 4, sz / 5, sz / 5);
                        if (topFree) {
                            rect(0, 0, sz, sz / 6);
                        }
                        if (special) {
                            fill(25, 80, 55);
                            rect(0, 0, sz, sz / 5, 0, 0, sz / 5, sz / 5);
                            rect(sz / 10, 0, sz / 5, sz / 2, 0, 0, sz / 5, sz / 5);
                            rect(sz / 2, 0, sz / 5, sz / 4 * 3, 0, 0, sz / 5, sz / 5);
                            rect(sz / 5 * 4, 0, sz / 5, sz / 3 * 2, 0, 0, sz / 5, sz / 5);
                        }
                    // }
                    break;
                case 1:
                    // {
                        fill(10, 185, 235);
                        triangle(sz * 0.2, sz * 0.1, sz * 0.7, sz * 0.1, sz * 0.2, sz * 0.3);
                        quad(sz * 0.1, sz * 0.9, sz * 0.1, sz * 0.5, sz * 0.9, sz * 0.2, sz * 0.9, sz * 0.3);
                        triangle(sz * 0.9, sz * 0.425, sz * 0.9, sz * 0.8, sz * 0.45, sz * 0.9);
                        if (topFree) {
                            fill(255, 255, 255);
                            rect(0, 0, sz, sz / 8);
                            rect(sz / 8, sz / 16, sz / 4, sz / 5, 0, 0, sz, sz);
                            rect(sz / 7 * 4, sz / 16, sz / 3, sz / 3, 0, 0, sz, sz);
                            ellipse(sz / 2.6, sz / 20 * 9, sz / 3.5, sz / 3.5);
                        }
                        if (special) {
                            fill(170, 245, 255);
                            quad(sz / 3 * 2, 0, sz, 0, sz, sz / 3, sz / 3, sz / 3 * 2);
                            triangle(sz / 2, 0, sz / 4, 0, sz / 6, sz / 3);
                        }
                    // }
                    break;
                case 2:
                    // {
                        fill(100, 100, 100);
                        rect(sz / 5, sz / 5, sz / 5, sz / 5 * 2);
                        rect(sz / 5 * 1.5, sz / 5 * 1.2, sz / 5 * 2, sz / 5);
                        rect(sz / 5 * 3, sz / 5 / 2, sz / 5 * 2, sz / 25);
                        rect(sz / 5 * 2, sz / 5 * 3, sz / 5 * 2, sz / 5 * 2);
                        
                        fill(0, 0, 40, 60);
                        rect(sz / 5, sz / 5 * 2.75, sz / 5, sz / 20);
                        rect(sz / 5 * 1.5, sz / 5 * 1.95, sz / 5 * 2, sz / 20);
                        rect(sz / 5 * 2, sz / 5 * 4.5, sz / 5 * 2, sz / 10);
                        
                        fill(100, 100, 100);
                        ellipse(sz / 3, sz / 4, sz / 3, sz / 3);
                        
                        fill(100, 100, 100);
                        ellipse(sz / 3, sz / 4, sz / 3, sz / 3);
                        
                        fill(255, 255, 255, 50);
                        ellipse(sz / 3, sz / 4, sz / 5, sz / 5);
                        if (topFree) {
                            fill(0, 0, 0, 30);
                            rect(0, 0, sz, sz / 6);
                        }
                        if (special) {
                            fill(100, 100, 100);
                            rect(sz / 5, sz / 5, sz / 5, sz / 5 * 2);
                            fill(130, 130, 130);
                            pushMatrix();
                            translate(sz / 3 * 2, sz / 3);
                            rotate(40);
                            rect(-sz / 15, 0, sz / 7.5, sz / 2);
                            rect(-sz / 10, sz / 4, sz / 5, sz / 4);
                            popMatrix();
                        }
                    // }
                    break;
                case 3:
                    // {
                        fill(0, 0, 0, 50);
                        rect(sz / 5, 0, sz / 5, sz);
                        rect(sz / 5 * 3, 0, sz / 10, sz);
                        if (topFree) {
                            fill(255, 255, 255);
                            rect(0, 0, sz, sz / 6);
                        }
                    // }
                    break;
                case 4:
                    // {
                        fill(0, 0, 10, 50);
                        ellipse(sz / 3, sz / 2, sz / 2, sz / 3);
                        ellipse(sz / 2, sz / 4 * 3, sz / 4, sz / 5);
                        ellipse(sz / 4 * 3, sz / 4, sz / 5, sz / 6);
                        if (special) {
                            fill(blockColors[level][0]);
                            stroke(255, 110, 20, 200);
                            strokeWeight(sz / 15);
                            line(sz / 4, 0, sz / 4, sz / 3 * 2);
                            line(sz / 4, sz / 3 * 2, sz / 2, sz / 3 * 2);
                            line(sz / 5 * 2, sz / 3, sz / 4 * 3, sz / 3);
                            line(sz / 4 * 3, sz / 3, sz / 4 * 3, sz / 2);
                            line(sz / 4 * 3, sz / 2, sz, sz / 2);
                            ellipse(sz / 2, sz / 3 * 2, sz / 8, sz / 8);
                            ellipse(sz / 5 * 2, sz / 3, sz / 8, sz / 8);
                            noStroke();
                        }
                        if (topFree) {
                            fill(255, 120, 10, 50);
                            rect(0, 0, sz, sz / 6);
                        }
                    // }
                    break;
                case 5:
                    // {
                        fill(10, 0, 10, 20);
                        rect(0, sz / 7, sz / 2, sz / 10);
                        rect(sz / 3, sz / 2, sz / 3 * 2, sz / 9);
                        rect(sz / 4, sz / 3, sz / 8, sz / 8);
                        rect(sz / 3 * 2, sz / 5 * 3, sz / 7, sz / 7);
                        fill(255, 255, 250, 50);
                        rect(sz / 4, sz / 5, sz / 4 * 3, sz / 10);
                        rect(0, sz / 4 * 3, sz / 4 * 3, sz / 9);
                        if (special) {
                            fill(0, 0, 10, 30);
                            rect(0, 0, sz, sz);
                        }
                        if (topFree) {
                            fill(160, 100, 50, 120);
                            rect(0, 0, sz, sz / 6);
                        }
                    // }
                    break;
                case 6: 
                    // {
                        noFill();
                        stroke(20, 20, 50, 25);
                        strokeWeight(sz / 14);
                        ellipse(sz / 3, sz / 4, sz / 3, sz / 4);
                        strokeWeight(sz / 18);
                        ellipse(sz / 4 * 3, sz / 5 * 3, sz / 5, sz / 5);
                        ellipse(sz / 2, sz / 5 * 4, sz / 6, sz / 4.5);
                        noStroke();
                        if (topFree) {
                            fill(20, 20, 50, 20);
                            rect(0, 0, sz, sz / 6);
                        }
                    // }
                    break;
                case 7:
                    // {
                        fill(0, 0, 0, 15);
                        for (var i = 0; i < 10; i++) {
                            ellipse(sz / 2 + cos(i * 327) * sz / 3, sz / 2 + sin(i * 141) * sz / 3, sz / 5 + sin(i * 156) * sz / 10, sz / 5 + sin(i * 156) * sz / 10);
                        }
                        fill(255, 255, 255, 30);
                        for (var i = 0; i < 10; i++) {
                            ellipse(sz / 2 + cos(i * 133) * sz / 3, sz / 2 + sin(i * 307) * sz / 3, sz / 8 + sin(i * 243) * sz / 10, sz / 8 + sin(i * 243) * sz / 10);
                        }
                    // }
                    break;
                case 8:
                    // {
                        stroke(blockColors[level][1]);
                        strokeWeight(5);
                        beginShape();
                        vertex(20, 0);
                        vertex(20, 20);
                        vertex(0, 20);
                        endShape();
                        beginShape();
                        vertex(80, 0);
                        vertex(80, 20);
                        vertex(100, 20);
                        endShape();
                        beginShape();
                        vertex(80, 100);
                        vertex(80, 80);
                        vertex(100, 80);
                        endShape();
                        beginShape();
                        vertex(20, 100);
                        vertex(20, 80);
                        vertex(0, 80);
                        endShape();
                        pushMatrix();
                        translate(50, 50);
                        rotate(45);
                        rect(-35, -35, 70, 70, 5);
                        popMatrix();
                        
                        if (topFree) {
                            noStroke();
                            fill(250, 245, 255, 80);
                            rect(0, 0, 100, 10);
                        }
                    // }
                    break;
                case 9:
                    // {
                        strokeWeight(6);
                        stroke(lerpColor((blockColors[level][num]), color(255, 255, 245), 0.35));
                        line(0, 25, 100, 25);
                        line(0, 50, 100, 50);
                        line(0, 75, 100, 75);
                        line(25, 0, 25, 25);
                        line(75, 0, 75, 25);
                        line(10, 25, 10, 50);
                        line(50, 25, 50, 50);
                        line(90, 25, 90, 50);
                        line(25, 50, 25, 75);
                        line(75, 50, 75, 75);
                        line(10, 75, 10, 100);
                        line(50, 75, 50, 100);
                        line(90, 75, 90, 100);
                        line(0, 0, 100, 0);
                        
                        if (topFree) {
                            noStroke();
                            fill(255, 255, 255, 80);
                            rect(0, 0, 100, 10);
                        }
                    // }
                    break;
                case 10:
                    // {
                        strokeJoin(MITER);
                        noFill();
                        stroke(lerpColor(blockColors[level][num], color(50, 0, 50), 0.15));
                        strokeWeight(6);
                        line(12, 10, 12, 100);
                        line(25, 20, 25, 100);
                        line(25, 0, 25, 10);
                        line(63, 0, 63, 50);
                        line(63, 60, 63, 100);
                        line(80, 0, 80, 25);
                        rect(75, 35, 12, 12);
                        rect(37, 35, 12, 12);
                        rect(37, 10, 12, 12);
                        beginShape();
                        vertex(45, 100);
                        vertex(45, 60);
                        vertex(80, 60);
                        vertex(80, 100);
                        endShape();
                        
                        if (topFree) {
                            noStroke();
                            fill(255, 255, 200, 80);
                            rect(0, 0, 100, 10);
                        }
                    // }
                    break;
                case 11:
                    // {
                        noStroke();
                        fill(lerpColor(blockColors[level][num], color(50, 0, 50), 0.15));
                        rect(20, 0, 20, 100);
                        rect(60, 0, 20, 100);
                        rect(0, 25, 100, 20);
                        fill(lerpColor(blockColors[level][num], color(50, 0, 50), 0.25));
                        rect(20, 95, 20, 5);
                        rect(60, 95, 20, 5);
                        rect(0, 40, 100, 5);
                        
                        if (topFree) {
                            noStroke();
                            fill(255, 255, 235, 80);
                            rect(0, 0, 100, 10);
                        }
                    // }
                    break;
            }
        } else if (num === 1) {
            switch (level) {
                case 0:
                    // {
                        rect(0, 0, sz, sz, sz / 5, sz / 5, 0, 0);
                        fill(0, 0, 0, 50);
                        ellipse(sz / 4, sz / 3, sz / 5, sz / 5);
                        ellipse(sz / 4 * 3, sz / 3, sz / 5, sz / 5);
                        rect(sz / 4, sz / 3 * 2, sz / 2, sz / 4, sz / 5, sz / 5, 0, 0);
                        fill(blockColors[level][num]);
                        ellipse(sz / 4, sz / 3, sz / 10, sz / 10);
                        ellipse(sz / 4 * 3, sz / 3, sz / 10, sz / 10);
                        pushMatrix();
                        translate(sz / 2, sz / 3 * 2);
                        triangle(-sz / 25, 0, -sz / 5, 0, -sz / 8.5, sz / 8);
                        scale(-1, 1);
                        triangle(-sz / 25, 0, -sz / 5, 0, -sz / 8.5, sz / 8);
                        popMatrix();
                        fill(50, 60, 50, 15);
                        ellipse(sz / 3, sz / 2, sz / 2.1, sz / 2.1);
                        ellipse(sz / 1.6, sz / 3 * 2, sz / 2.5, sz / 2.5);
                    // }
                    break;
                case 2:
                    // {
                        noFill();
                        stroke(130, 130, 130);
                        strokeWeight(sz / 8);
                        for (var i = 0; i < 3; i++) {
                            arc(sz / 2, sz / 3 + i * sz / 3, sz / 2, sz / 2, 91, 270);
                            arc(sz / 2, sz / 2 + i * sz / 3, sz / 2, sz / 6, -90, 90);
                        }
                        noStroke();
                        fill(blockColors[level][num]);
                        rect(0, 0, sz, sz / 3, sz / 5, sz / 5, 0, 0);
                        fill(0, 0, 0, 30);
                        rect(0, 0, sz / 3, sz / 3);
                        rect(sz / 3 * 2, 0, sz / 3, sz / 3);
                    // }
                    break;
                case 5:
                    // {
                        rect(0, 0, sz, sz);
                        fill(0, 0, 0, 100);
                        rect(sz / 10, sz / 10, sz / 5 * 4, sz / 5 * 4);
                        fill(0, 0, 0, 40);
                        rect(sz / 10, sz / 3, sz / 5 * 4, sz / 8);
                        rect(sz / 10, sz / 3 * 2, sz / 5 * 4, sz / 8);
                        fill(200, 80, 130);
                        rect(sz / 10, sz / 4, sz / 4, sz / 10 * 9 - sz / 4);
                        fill(80, 100, 70);
                        pushMatrix();
                        translate(sz / 5 * 3, sz / 2.7);
                        rotate(20);
                        rect(0, 0, sz / 6, sz / 2);
                        popMatrix();
                        fill(70, 110, 130);
                        rect(sz / 4 * 3, sz / 3 + sz / 20, sz / 8, sz / 2);
                    // }
                    break;
                case 6:
                    // {
                        rect(0, 0, sz, sz);
                        fill(20, 20, 50, 100);
                        rect(0, 0, sz, sz / 5);
                        fill(255, 255, 250, 40);
                        rect(0, sz / 5, sz, sz / 8);
                        fill(80, 80, 100);
                        for (var i = 0; i < 5; i++) {
                            rect(i * sz / 5, -sz / 20, sz / 8, sz / 5);
                        }
                        ellipse(sz / 10, sz / 8 * 7, sz / 10, sz / 8);
                        ellipse(sz / 10 * 9, sz / 8 * 7, sz / 10, sz / 8);
                    // }
                    break;
                case 7:
                    // {
                        beginShape();
                        vertex(sz / 3 * 2, sz);
                        bezierVertex(sz / 4 * 3, sz / 3 * 2, sz / 2, sz / 2, sz / 3 * 2, 0);
                        vertex(sz / 3, 0);
                        bezierVertex(0, sz / 3, sz / 2, sz / 3 * 2, sz / 3, sz);
                        endShape();
                    // }
                    break;
                case 8:
                    // {
                        fill(blockColors[level][0]);
                        rect(0, 0, sz, sz, 0, 0, rightCurved ? sz / 5 : 0, leftCurved ? sz / 5 : 0);
                        stroke(blockColors[level][1]);
                        strokeWeight(5);
                        beginShape();
                        vertex(20, 0);
                        vertex(20, 20);
                        vertex(0, 20);
                        endShape();
                        beginShape();
                        vertex(80, 0);
                        vertex(80, 20);
                        vertex(100, 20);
                        endShape();
                        beginShape();
                        vertex(80, 100);
                        vertex(80, 80);
                        vertex(100, 80);
                        endShape();
                        beginShape();
                        vertex(20, 100);
                        vertex(20, 80);
                        vertex(0, 80);
                        endShape();
                        fill(blockColors[level][1]);
                        strokeJoin(ROUND);
                        strokeCap(ROUND);
                        beginShape();
                        for (var i = 0; i < 5; i++) {
                            vertex(cos(i * 144 - 90) * 30 + 50, sin(i * 144 - 90) * 30 + 50);
                        }
                        endShape(CLOSE);
                            
                        if (topFree) {
                            noStroke();
                            fill(250, 245, 255, 80);
                            rect(0, 0, 100, 10);
                        }
                    // }
                    break;
                case 9:
                    // {
                        noStroke();
                        fill(blockColors[level][num]);
                        rect(0, 0, sz, sz, 0, 0, rightCurved ? sz / 5 : 0, leftCurved ? sz / 5 : 0);
                        
                        fill(lerpColor((blockColors[level][num]), color(245, 245, 255), 0.4));
                        ellipse(15, 15, 10, 10);
                        ellipse(85, 15, 10, 10);
                        ellipse(15, 85, 10, 10);
                        ellipse(85, 85, 10, 10);
                        
                        if (topFree) {
                            noStroke();
                            fill(255, 255, 255, 80);
                            rect(0, 0, 100, 10);
                        }
                    // }
                    break;
                case 10:
                    // {
                        noStroke();
                        fill(blockColors[level][num]);
                        rect(0, 0, sz, sz, 0, 0, rightCurved ? sz / 5 : 0, leftCurved ? sz / 5 : 0);
                        fill(lerpColor(blockColors[level][num], color(255, 255, 200), 0.35));
                        triangle(20, 50, 30, 20, 40, 50);
                        triangle(70, 35, 80, 10, 90, 35);
                        triangle(40, 85, 55, 50, 70, 85);
                        
                        if (topFree) {
                            noStroke();
                            fill(220, 255, 255, 80);
                            rect(0, 0, 100, 10);
                        }
                    // }
                    break;
                case 11:
                    // {
                        noStroke();
                        fill(blockColors[level][num]);
                        rect(0, 0, sz, sz, 0, 0, rightCurved ? sz / 5 : 0, leftCurved ? sz / 5 : 0);
                        
                        stroke(140, 100, 120);
                        strokeWeight(5);
                        line(20, 0, 0, 20);
                        line(80, 0, 100, 20);
                        line(20, 100, 0, 80);
                        line(80, 100, 100, 80);
                        rect(20, 20, 60, 60);
                        line(40, 20, 40, 80);
                        line(60, 20, 60, 80);
                        line(20, 40, 80, 40);
                        line(20, 60, 80, 60);
                        
                        if (topFree) {
                            noStroke();
                            fill(255, 255, 255, 80);
                            rect(0, 0, 100, 10);
                        }
                    // }
                    break;
            }
        }
        popMatrix();
    }
    
    var BlockImage = (function() {
        BlockImage = function(normal, left, right, both, top, topLeft, topRight, topBoth, detail, special, specialL, specialR, specialB, specialT, specialTL, specialTR, specialTB, specialD, twoFull) {
            this.normal = normal;
            this.left = left;
            this.right = right;
            this.both = both;
            this.top = top;
            this.topLeft = topLeft;
            this.topRight = topRight;
            this.topBoth = topBoth;
            this.detail = detail;
            this.special = special;
            this.specialL = specialL;
            this.specialR = specialR;
            this.specialB = specialB;
            this.specialT = specialT;
            this.specialTL = specialTL;
            this.specialTR = specialTR;
            this.specialTB = specialTB;
            this.specialD = specialD;
            this.x = 0;
            this.y = 0;
            if (twoFull) {
                this.images = [
                    this.normal,
                    this.left,
                    this.right,
                    this.both,
                    this.top,
                    this.topLeft,
                    this.topRight,
                    this.topBoth,
                    this.detail,
                    this.special,
                    this.specialL,
                    this.specialR,
                    this.specialB,
                    this.specialT,
                    this.specialTL,
                    this.specialTR,
                    this.specialTB,
                    this.specialD
                ];
            } else {
                this.images = [
                    this.normal,
                    this.left,
                    this.right,
                    this.both,
                    this.top,
                    this.topLeft,
                    this.topRight,
                    this.topBoth,
                    this.detail,
                    this.special
                ];
            }
        };
        
        BlockImage.prototype.load = function(imgNum) {
            background(255, 255, 255, 0);
            this.images[imgNum]();
            return get(this.x, this.y, 100, 100);
        };
        
        return BlockImage;
    })();
    
    var getBlockImage = function(level, twoFull) {
        return new BlockImage(
            function() {
                drawBlock(this.x, this.y, 100, level, 0, false, false, false, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 0, true, false, false, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 0, false, true, false, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 0, true, true, false, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 0, false, false, true, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 0, true, false, true, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 0, false, true, true, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 0, true, true, true, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 0, false, false, false, true);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 1, false, false, false, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 1, true, false, false, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 1, false, true, false, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 1, true, true, false, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 1, false, false, true, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 1, true, false, true, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 1, false, true, true, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 1, true, true, true, false);
            }, function() {
                drawBlock(this.x, this.y, 100, level, 1, false, false, false, true);
            }, twoFull
        );
    };
    
    var blockImages = (function() {
        blockImages = [];
    
        for (var i = 0; i < blockColors.length; i++) {
            blockImages.push(getBlockImage(i, twoFull[i]));
        }
        
        return blockImages;
    })();
    
    var drawTile = function(tileNum) {
        image(images.blocks[level][tileNum], 0, 0, blockSize, blockSize);
    };
// }

/** CHARACTER GRAPHICS **/
// {
    // Function to draw players.
    drawPlayer = function(x, y, sz, designSet, num) {
        rectMode(CORNER);
        var strC = stats[designSet][num].stroke;
        var c = stats[designSet][num].fill;
        var eyePlus = Math.floor(sz / 12);
        stroke(strC);
        strokeWeight(sz / 10);
        strokeCap(ROUND);
        strokeJoin(MITER);
        fill(c);
        pushMatrix();
        translate(x, y);
        rect(0, 0, sz, sz);
        noStroke();
        
        stats[designSet][num].func(sz, eyePlus);
            
        if (designSet === "original") {
            fill(0, 0, 0);
            rect(sz / 5, sz / 5, sz / 5, sz / 5);
            rect(sz / 5 * 3, sz / 5, sz / 5, sz / 5);
        }
        
        noStroke();
        popMatrix();
    };

    // Mob graphics
    function turret (x, y, sz, r, num) {
        fill(mobStats[2].fill[num]);
        pushMatrix();
        translate(x, y);
        rotate(r);
        if (num === 1) {    
            rect(-sz / 1.4, -sz / 8, sz / 20, sz / 4);
        }
        rect(-sz / 1.5, -sz / 6, sz / 1.5, sz / 3);
        fill(mobStats[2].stroke[num]);
        rect(-sz / 1.5, -sz / 8, sz / 1.5, sz / 8);
        fill(255, 255, 255, 50);
        rect(-sz / 1.5, sz / 30, sz / 1.5, sz / 15);
        popMatrix();
    }
    
    function drawMob (x, y, sz, skin, num, num2) {
        rectMode(CORNER);
        strokeJoin(MITER);
        pushMatrix();
        translate(x, y);
        strokeWeight(sz / 10);
        var eyePlus = Math.floor(sz / 12);
        switch (skin) {
            case 0:
                // {
                    strokeJoin(MITER);
                    strokeCap(SQUARE);
                    noStroke();
                    fill(mobStats[skin].fill[num]);
                    beginShape();
                    vertex(sz / 3 * 2, 0);
                    vertex(0, 0);
                    vertex(0, sz);
                    vertex(sz, sz);
                    vertex(sz, sz / 4);
                    vertex(sz / 6 * 5, sz / 4);
                    vertex(sz / 6 * 5, sz / 6);
                    vertex(sz / 3 * 2, sz / 6);
                    endShape();
                    stroke(mobStats[skin].stroke[num]);
                    noFill();
                    beginShape();
                    vertex(sz / 3 * 2, 0);
                    vertex(0, 0);
                    vertex(0, sz);
                    vertex(sz, sz);
                    vertex(sz, sz / 4);
                    endShape();
                    noStroke();
                    if (num === 0) {
                        fill(0, 0, 0);
                    } else {
                        fill(255, 255, 255);
                    }
                    ellipse(sz / 10 * 3, sz / 10 * 3 + eyePlus, sz / 7, sz / 7);
                    ellipse(sz / 10 * 7, sz / 3 + eyePlus, sz / 5, sz / 5);
                    fill(0, 0, 0);
                    pushMatrix();
                    translate(0, sz / 30);
                    beginShape();
                    vertex(sz / 10 * 3, sz / 5 * 3);
                    bezierVertex(sz / 10 * 3, sz / 2, sz / 10 * 7, sz / 2, sz / 10 * 7, sz / 3 * 2);
                    bezierVertex(sz / 10 * 7, sz / 5 * 4, sz / 11 * 6, sz / 3 * 2, sz / 2, sz / 3 * 2);
                    bezierVertex(sz / 5 * 2, sz / 3 * 1.9, sz / 10 * 3, sz / 4 * 3, sz / 10 * 3, sz / 5 * 3);
                    endShape();
                    fill(255, 255, 255);
                    if (num === 0) {
                        rect(sz / 3, sz / 1.9, sz / 12, sz / 10, 0, 0, sz / 5, sz / 5);
                        rect(sz / 2, sz / 1.9, sz / 12, sz / 10, 0, 0, sz / 5, sz / 5);
                        rect(sz / 1.64, sz / 1.85, sz / 12, sz / 10, 0, 0, sz / 5, sz / 5);
                    } else {
                        strokeJoin(ROUND);
                        stroke(255, 255, 255);
                        strokeWeight(sz / 30);
                        pushMatrix();
                        translate(sz / 3, sz / 1.9);
                        for (var i = 0; i < 3; i++) {
                            triangle(0, 0, sz / 12, 0, sz / 24, sz / 12);
                            translate(sz / 8, sz / 200 * (i + 1));
                        }
                        popMatrix();
                    }
                    noFill();
                    strokeWeight(sz / 20);
                    stroke(mobStats[skin].fill[num]);
                    beginShape();
                    vertex(sz / 11 * 3, sz / 5 * 3);
                    bezierVertex(sz / 10 * 3, sz / 2.2, sz / 10 * 7, sz / 2.2, sz / 9 * 7, sz / 3 * 2);
                    endShape();
                    noStroke();
                    popMatrix();
                    fill(mobStats[skin].fill[num]);
                    if (num === 0) {
                        rect(sz / 5, sz / 5 + eyePlus, sz / 5 * 3, sz / 12);
                    }
                // } Fragmenter
                break;
            case 1:
                // {
                    strokeCap(ROUND);
                    noStroke();
                    fill(mobStats[skin].fill[num], num2);
                    beginShape();
                    for (var i = 0; i < 5; i++) {
                        vertex(i * sz / 5, sz);
                        vertex(i * sz / 5 + sz / 10, sz / 8 * 9);
                    }
                    vertex(sz, sz);
                    vertex(sz, 0);
                    vertex(0, 0);
                    endShape();
                    fill(lerpColor(mobStats[skin].fill[num], color(0, 0, 100), 0.03), num2);
                    ellipse(sz / 2, sz / 8 * 3, sz / 2.5, sz / 2);
                    ellipse(sz / 8 * 5, sz / 8 * 5, sz / 4, sz / 4);
                    ellipse(sz / 4, sz / 2, sz / 3, sz / 5);
                    
                    fill(0, 0, 0, num2);
                    arc(sz / 2, sz / 4 * 3, sz / 6, sz / 6, 181, 360);
                    
                    if (num === 1) {
                        fill(60, 200, 50, num2);
                        pushMatrix();
                        translate(sz / 2, 0);
                        rotate(45);
                        rect(-sz / 6, -sz / 6, sz / 3, sz / 3);
                        fill(255, 255, 245, num2 / 5);
                        rect(-sz / 6, 0, sz / 6, sz / 6);
                        rect(0, -sz / 6, sz / 6, sz / 6);
                        fill(255, 255, 245, num2 / 5 * 2);
                        rect(0, 0, sz / 6, sz / 6);
                        popMatrix();
                    }
                    
                    noFill();
                    if (num === 1) {            
                        stroke(255, 255, 255, num2);
                    } else {
                        stroke(0, 0, 0, num2);
                    }
                    strokeWeight(sz / 22);
                    pushMatrix();
                    translate(sz / 2, sz / 3);
                    pushMatrix();
                    translate(-sz / 5, 0);
                    beginShape();
                    vertex(0, 0);
                    bezierVertex(sz / 30, 0, sz / 30, sz / 20, 0, sz / 20);
                    bezierVertex(-sz / 30, sz / 20, -sz / 30, sz / 10, 0, sz / 10);
                    bezierVertex(sz / 30, sz / 10, sz / 30, sz / 20 * 3, 0, sz / 20 * 3);
                    bezierVertex(-sz / 30, sz / 20 * 3, -sz / 30, sz / 5, 0, sz / 5);
                    endShape();
                    popMatrix();
                    pushMatrix();
                    translate(sz / 5, 0);
                    beginShape();
                    vertex(0, 0);
                    bezierVertex(sz / 30, 0, sz / 30, sz / 20, 0, sz / 20);
                    bezierVertex(-sz / 30, sz / 20, -sz / 30, sz / 10, 0, sz / 10);
                    bezierVertex(sz / 30, sz / 10, sz / 30, sz / 20 * 3, 0, sz / 20 * 3);
                    bezierVertex(-sz / 30, sz / 20 * 3, -sz / 30, sz / 5, 0, sz / 5);
                    endShape();
                    popMatrix();
                    popMatrix();
                // } Phantom
                break;
            case 2:
                // {
                    noStroke();
                    turret(sz / 2, sz / 8 * 3, sz, num2, num);
                    fill(mobStats[skin].stroke[num]);
                    ellipse(sz / 2, sz / 8 * 3, sz / 1.5, sz / 1.5);
                    fill(mobStats[skin].fill[num]);
                    if (num === 0) {
                        beginShape();    
                        vertex(0, sz);
                        vertex(0, sz / 3 * 2);
                        vertex(sz / 2, sz / 3);
                        vertex(sz, sz / 3 * 2);
                        vertex(sz, sz);
                        endShape();
                        ellipse(sz / 2, sz / 8 * 3, sz / 2.5, sz / 2.5);
                        fill(mobStats[skin].stroke[num]);
                        ellipse(sz / 10, sz / 10 * 9, sz / 12, sz / 12);
                        ellipse(sz / 10 * 9, sz / 10 * 9, sz / 12, sz / 12);
                    } else {
                        beginShape();
                        vertex(0, sz / 3);
                        vertex(sz / 6, sz / 3);
                        vertex(sz / 5, sz / 2);
                        vertex(sz / 5 * 4, sz / 2);
                        vertex(sz / 6 * 5, sz / 3);
                        vertex(sz, sz / 3);
                        vertex(sz, sz);
                        vertex(0, sz);
                        endShape();
                        fill(255, 255, 255);
                        ellipse(sz / 4, sz / 3 * 2, sz / 4, sz / 12);
                        ellipse(sz / 4 * 3, sz / 3 * 2, sz / 4, sz / 12);
                        fill(0, 0, 0);
                        ellipse(sz / 4 + sin(worldTime) * sz / 30, sz / 3 * 2, sz / 20, sz / 12);
                        ellipse(sz / 4 * 3 + sin(worldTime) * sz / 30, sz / 3 * 2, sz / 20, sz / 12);
                        fill(255, 255, 255);
                        arc(sz / 2, sz / 5 * 4, sz / 3, sz / 5, 0, 180);
                        strokeWeight(sz / 30);
                        stroke(0, 0, 0, 100);
                        line(sz / 8 * 3, sz / 5 * 4, sz / 8 * 3, sz / 7 * 6);
                        line(sz / 2, sz / 5 * 4, sz / 2, sz / 9 * 8);
                        line(sz / 8 * 5, sz / 5 * 4, sz / 8 * 5, sz / 7 * 6);
                        noStroke();
                    }
                    pushMatrix();
                    translate(sz / 2, sz / 8 * 3 * (num === 0 ? 2 : 1));
                    fill(210, 55, 50);
                    rotate(45);
                    rect(-sz / 16, -sz / 16, sz / 8, sz / 8);
                    fill(255, 255, 245, 40);
                    triangle(-sz / 16, -sz / 16, 0, 0, -sz / 16, sz / 16);
                    triangle(sz / 16, -sz / 16, 0, 0, sz / 16, sz / 16);
                    fill(255, 255, 245, 80);
                    triangle(-sz / 16, sz / 16, 0, 0, sz / 16, sz / 16);
                    popMatrix();
                // } Turret
        }
        
        popMatrix();
    }
    
    // Other characters
    function drawViking (x, y, sz, c) {
        strokeCap(ROUND);
        pushMatrix();
        translate(x, y);
        noStroke();
        pushStyle();
        noFill();
        strokeWeight(sz / 6);
        stroke(c ? color(245, 255, 245, 150) : color(255, 255, 255, 40));
        arc(sz / 2, -sz / 3, sz * 2, sz, 0, 55);
        arc(sz / 2, -sz / 3, sz * 2, sz, 125, 180);
        strokeWeight(sz / 12);
        arc(sz / 2, -sz / 2.7, sz * 2, sz, 3, 48);
        arc(sz / 2, -sz / 2.7, sz * 2, sz, 132, 177);
        popStyle();
        if (c) {
            fill(100, 100, 100);
        } else {
            strokeWeight(3);
            fill(255, 255, 255, 40);
        }
        rect(-sz * 0.1, sz / 4.1, sz * 1.2, sz / 1.6);
        if (c) {
            fill(60, 60, 70);
            rect(-sz * 0.1, sz / 1.25, sz * 1.2, sz / 15);
            fill(230, 210, 180);
        }
        rect(0, 0, sz, sz, 0, 0, sz / 5, sz / 5);
        if (c) {
            fill(195, 160, 140);
            arc(sz / 2, sz / 4, sz , sz / 10, 0, 180);
            fill(255, 255, 255, 40);
            rect(sz / 5 * 2.1, sz / 4, sz / 2, sz / 2, 0, 0, sz / 5, sz / 5);
        }
        if (c) {
            fill(0, 0, 0);
        }
        arc(sz / 10 * 3, sz / 2, sz / 6, sz / 5, 181, 360);
        arc(sz / 10 * 7, sz / 2, sz / 6, sz / 5, 181, 360);
        arc(sz / 2, sz / 3 * 2, sz / 2, sz / 2, 0, 180);
        if (c) {
            fill(100, 100, 100);
        }
        arc(sz / 2, sz / 4, sz * 1.2, sz * 1.2, 181, 360);
        if (c) {
            pushStyle();
            noFill();
            strokeWeight(sz / 4);
            stroke(255, 255, 255, 50);
            arc(sz / 2, sz / 4, sz / 1.5, sz / 1.5, 271, 325);
            popStyle();
        }
        popMatrix();
    }
    
    function drawSnowman (x, y, w, h, c) {
        noStroke();
        if (c) {
            fill(255, 255, 255);
        } else {
            fill(255, 255, 255, 30);
        }
        rect(x + w / 8, y, w / 4 * 3, h / 8 * 3);
        if (c) {
            fill(245, 245, 255);
        }
        rect(x, y + h / 8 * 3, w, h / 8 * 5);
        if (c) {
            fill(0, 0, 0);
        }
        ellipse(x + w / 3, y + h / 6, w / 6, h / 12);
        ellipse(x + w / 3 * 2, y + h / 6, w / 6, h / 12);
        ellipse(x + w / 2, y + h / 2, w / 7, h / 14);
        ellipse(x + w / 2, y + h / 8 * 5, w / 7, h / 14);
        if (c) {
            fill(150, 90, 50);
        }
        rect(x - w / 2, y + h / 1.7, w / 2, h / 20);
        rect(x + w, y + h / 1.7, w / 2, h / 20);
        if (c) {
            fill(255, 100, 0);
        }
        triangle(x + w / 2, y + h / 3.5, x + w / 12 * 5, y + h / 5, x + w / 12 * 7, y + h / 5);
    }
// }

/** OTHER GRAPHICS **/
// {
    // Guns
    function drawGun(x, y, direc, sz, level) {
        pushMatrix();
        translate(x, y);
        scale(sz / 100, sz / 100);
        noStroke();
        scale(direc === "right" ? 1 : -1, 1);
        switch (level) {
            case 0:
                // {
                    scale(0.7, 0.7);
                    fill(105, 100, 95);
                    beginShape();
                    vertex(2, 0);
                    vertex(50, 0);
                    vertex(50, 12);
                    vertex(40, 12);
                    vertex(35, 15);
                    vertex(-5, 15);
                    endShape();
                    fill(30, 30, 50);
                    beginShape();
                    vertex(0, 15);
                    vertex(20, 15);
                    bezierVertex(20, 20, 15, 20, 10, 20);
                    vertex(8, 25);
                    vertex(10, 25);
                    vertex(10, 30);
                    vertex(-4, 30);
                    vertex(-6, 28);
                    endShape();
                    ellipse(25, 8, 8, 8);
                    rect(25, 6, 10, 4);
                // } Basic
                break;
            case 1:
                // {
                    scale(0.8, 0.8);
                    fill(255, 70, 20);
                    beginShape();
                    vertex(45, 7);
                    bezierVertex(45, 20, 55, 20, 55, 20);
                    vertex(45, 30);
                    bezierVertex(30, 25, 30, 15, 30, 7);
                    endShape();
                    fill(140, 140, 130);
                    beginShape();
                    vertex(0, 0);
                    vertex(50, 0);
                    vertex(50, 10);
                    vertex(45, 10);
                    vertex(45, 7);
                    vertex(35, 7);
                    vertex(30, 10);
                    vertex(15, 10);
                    vertex(13, 12);
                    vertex(-8, 12);
                    endShape();
                    fill(255, 130, 60);
                    rect(20, 3, 10, 4);
                    fill(110, 110, 120);
                    beginShape();
                    vertex(-5, 12);
                    vertex(5, 12);
                    vertex(1, 17);
                    vertex(5, 18);
                    vertex(5, 20);
                    vertex(-10, 20);
                    endShape();
                    rect(50, 2, 5, 6);
                // } Machine
                break;
            case 2:
                // {
                    fill(130, 130, 125);
                    beginShape();
                    vertex(7, 9);
                    vertex(0, 20);
                    vertex(-4, 20);
                    vertex(-7, 17);
                    vertex(-2, 9);
                    endShape();
                    rect(20, 1, 15, 8);
                    rect(35, 10, 5, 3);
                    fill(100, 100, 120);
                    beginShape();
                    vertex(0, 0);
                    vertex(20, 0);
                    vertex(25, 10);
                    vertex(23, 12);
                    vertex(5, 12);
                    vertex(3, 9);
                    vertex(-5, 9);
                    endShape();
                    beginShape();
                    vertex(35, 0);
                    vertex(30, 10);
                    vertex(45, 10);
                    vertex(50, 0);
                    endShape();
                    strokeCap(ROUND);
                    strokeWeight(2);
                    stroke(0, 0, 0, 100);
                    line(0, 13, 3, 13);
                    line(-2, 16, 1, 16);
                    line(27, 2, 27, 7);
                    noStroke();
                    fill(255, 215, 0);
                    arc(10, 0, 10, 10, 181, 270);
                // } Rifle
                break;
            case 3:
                // {
                    scale(1.2, 1.2);
                    fill(110, 110, 110);
                    beginShape();
                    vertex(12, 12);
                    vertex(15, 15);
                    vertex(36, 15);
                    vertex(36, 14);
                    vertex(30, 12);
                    endShape();
                    quad(0, 0, 15, 0, 10, -3, -5, -3);
                    fill(30, 30, 50);
                    quad(10, 2, 40, 2, 33, 13, 10, 13);
                    fill(255, 255, 250, 100);
                    quad(10, 4, 39, 4, 37.5, 6, 10, 6);
                    fill(0, 0, 20);
                    quad(0, 8, 36, 8, 33.5, 12, 0, 12);
                    fill(75, 75, 80);
                    beginShape();
                    vertex(0, 0);
                    vertex(20, 0);
                    vertex(10, 15);
                    vertex(0, 15);
                    bezierVertex(-15, 17, -15, -2, 0, 0);
                    endShape();
                    fill(255, 255, 250, 50);
                    rect(-3, 2, 13, 7, 5, 2, 2, 5);
                // } Cannon
                break;
            case 4:
                // {
                    scale(0.9, 0.9);
                    fill(30, 30, 35);
                    beginShape();
                    vertex(0, 0);
                    vertex(20, 0);
                    vertex(20, 2);
                    vertex(35, 2);
                    vertex(35, 8);
                    vertex(25, 8);
                    vertex(20, 10);
                    vertex(5, 10);
                    vertex(0, 15);
                    vertex(10, 15);
                    vertex(12, 13);
                    vertex(14, 13);
                    vertex(10, 17);
                    vertex(-8, 17);
                    vertex(-3, 10);
                    vertex(-6, 10);
                    endShape();
                    fill(255, 255, 245, 100);
                    ellipse(5, 5, 5, 5);
                    ellipse(15, 5, 5, 5);
                // } Double
                break;
            case 5:
                // {
                    fill(100, 100, 120);
                    quad(42, 2, 46, 0, 46, 10, 42, 8);
                    fill(60, 60, 80);
                    pushMatrix();
                    translate(36, 0);
                    rotate(20);
                    rect(0, 0, 4, 10, 3);
                    popMatrix();
                    pushMatrix();
                    translate(40, 0);
                    rotate(20);
                    rect(0, 0, 4, 10, 3);
                    popMatrix();
                    fill(230, 80, 255);
                    beginShape();
                    vertex(3, 0);
                    vertex(8, 0);
                    vertex(8, -3);
                    vertex(25, -3);
                    vertex(25, 0);
                    vertex(30, 0);
                    vertex(30, -8);
                    vertex(3, -8);
                    endShape();
                    fill(100, 100, 120);
                    beginShape();
                    vertex(0, 0);
                    vertex(35, 0);
                    vertex(35, 10);
                    vertex(-3, 10);
                    vertex(-3, 3);
                    endShape();
                    fill(60, 60, 80);
                    beginShape();
                    vertex(20, 10);
                    vertex(22, 10);
                    vertex(22, 12);
                    vertex(30, 12);
                    vertex(30, 10);
                    vertex(32, 10);
                    vertex(32, 14);
                    vertex(20, 14);
                    endShape();
                    rect(5, 2, 2, 6);
                    rect(8, 2, 2, 6);
                    pushMatrix();
                    translate(13, 2);
                    rotate(20);
                    rect(0, 0, 2, 6);
                    popMatrix();
                    pushMatrix();
                    translate(16, 2);
                    rotate(20);
                    rect(0, 0, 2, 6);
                    popMatrix();
                    fill(255, 255, 245, 100);
                    ellipse(15 + sin(worldTime * 6 + 20) * 5, -5, 4, 4);
                    ellipse(20 + sin(worldTime * 6) * 5, -5, 3, 3);
                // } Wave
                break;
            case 6:
                // {
                    fill(90, 90, 100);
                    beginShape();
                    vertex(0, 0);
                    vertex(0, 10);
                    vertex(5, 20);
                    vertex(10, 20);
                    vertex(8, 15);
                    vertex(15, 15);
                    vertex(20, 10);
                    vertex(20, -4);
                    vertex(10, -2);
                    vertex(10, 0);
                    endShape();
                    rect(20, 1, 25, 6);
                    fill(20, 20, 50);
                    ellipse(30, 5, 3, 4);
                    ellipse(35, 5, 3, 4);
                    ellipse(40, 5, 3, 4);
                    fill(90, 140, 40);
                    beginShape();
                    vertex(0, 0);
                    vertex(30, 0);
                    vertex(28, 10);
                    vertex(15, 10);
                    vertex(10, 13);
                    vertex(5, 11);
                    vertex(0, 15);
                    vertex(-7, 10);
                    endShape();
                    fill(20, 20, 50, 80);
                    quad(27, 1, 25, 7, 24, 7, 26, 1);
                    quad(24, 1, 22, 7, 21, 7, 23, 1);
                    rect(3, 4, 10, 4);
                // } Sniper
                break;
            case 7:
                // {
                    fill(100, 100, 120);
                    beginShape();
                    vertex(0, 10);
                    vertex(15, 10);
                    bezierVertex(15, 14, 13, 14, 11, 14);
                    vertex(8, 20);
                    vertex(10, 20);
                    vertex(10, 22);
                    vertex(0, 22);
                    vertex(3, 13);
                    vertex(0, 11);
                    endShape();
                    rect(20, -2, 10, 2);
                    fill(100, 180, 255);
                    rect(22, -8, 6, 6, 5, 5, 0, 0);
                    fill(255, 255, 245, 100);
                    ellipse(25, -4, 3 + sin(worldTime * 8), 3 + sin(worldTime * 8));
                    fill(160, 160, 160);
                    quad(0, 0, 45, 0, 45, 10, -3, 10);
                    fill(100, 100, 120);
                    pushMatrix();
                    translate(35, -2);
                    rotate(20);
                    rect(0, 0, 3, 13, 5);
                    popMatrix();
                    rect(43, 3, 2, 4);
                    beginShape();
                    vertex(35, 10);
                    vertex(40, 10);
                    vertex(40, 13);
                    vertex(43, 13);
                    vertex(43, 15);
                    vertex(37, 15);
                    endShape();
                    ellipse(28, 5, 4, 4);
                    ellipse(23, 5, 4, 4);
                // } Richochet
                break;
            case 8:
                // {
                    fill(100, 100, 120);
                    ellipse(5, 9, 13, 5);
                    fill(235 + sin(worldTime * 8) * 15, 50 + sin(worldTime * 8) * 15, 50 + sin(worldTime * 8) * 15);
                    rect(0, 0, 10, 9, 10, 10, 2, 2);
                    strokeCap(ROUND);
                    stroke(255, 255, 255, 120);
                    strokeWeight(3);
                    arc(5, 5, 6, 6, 260, 350);
                // } Mine
                break;
            case 9:
                // {
                    fill(10, 10, 10);
                    rect(-5, 2, 5, 6);
                    rect(20, -2, 5, 2);
                    quad(7, 10, 7, 13, 20, 13, 23, 10);
                    fill(60, 60, 80);
                    beginShape();
                    vertex(-2, 5);
                    vertex(-4, 10);
                    vertex(0, 10);
                    vertex(-3, 17);
                    vertex(4, 17);
                    vertex(9, 10);
                    vertex(15, 10);
                    vertex(10, 5);
                    endShape();
                    fill(100, 100, 100);
                    beginShape();
                    vertex(0, 0);
                    vertex(30, 0);
                    vertex(30, 5);
                    vertex(35, 10);
                    vertex(15, 10);
                    vertex(10, 5);
                    vertex(-2, 5);
                    endShape();
                // } Light
                break;
            case 10:
                // {
                    fill(80, 80, 90);
                    beginShape();
                    vertex(-10, 2);
                    vertex(15, 2);
                    vertex(15, 12);
                    vertex(-2, 12);
                    vertex(-4, 17);
                    vertex(-12, 17);
                    vertex(-8, 8);
                    vertex(-10, 8);
                    endShape();
                    rect(20, 2, 15, 6);
                    fill(40, 40, 70);
                    quad(5, 0, 30, 0, 20, 10, 5, 10);
                    fill(180, 125, 70);
                    beginShape();
                    vertex(3, 0);
                    vertex(30, 0);
                    vertex(25, 5);
                    vertex(10, 5);
                    vertex(5, 10);
                    vertex(-5, 10);
                    endShape();
                    beginShape();
                    vertex(35, 2);
                    vertex(35, 8);
                    bezierVertex(38, 8, 40, 13, 40, 15);
                    bezierVertex(45, 12, 45, -2, 40, -5);
                    bezierVertex(40, -5, 38, 2, 35, 2);
                    endShape();
                    fill(80, 80, 90);
                    ellipse(5, 5, 3, 3);
                // } Blunderbuss
                break;
            case 11:
                // {
                    fill(100, 230, 30);
                    rect(20, 10, 6, 10, 2);
                    fill(255, 255, 245, 150);
                    ellipse(23, 12 + sin(worldTime * 4) * 1, 4, 4);
                    ellipse(23, 16 + sin(worldTime * 4 + 60) * 1, 3, 3);
                    fill(100, 100, 120);
                    beginShape();
                    vertex(0, -2);
                    vertex(15, -2);
                    vertex(15, 10);
                    vertex(12, 18);
                    vertex(15, 19);
                    vertex(14, 21);
                    vertex(4, 17);
                    vertex(7, 10);
                    vertex(0, 5);
                    endShape();
                    rect(25, 1, 20, 6);
                    arc(45, 7, 6, 6, 91, 180);
                    fill(150, 150, 160);
                    quad(12, -2, 25, -2, 22, 10, 10, 10);
                    rect(25, 1, 12, 6);
                    fill(100, 100, 120);
                    quad(20, -2, 33, -2, 30, 11, 17, 11);
                    strokeCap(SQUARE);
                    strokeWeight(2);
                    stroke(20, 20, 50, 50);
                    line(24, 0, 21, 8);
                    line(28, 0, 25, 8);
                    strokeCap(ROUND);
                // } Poison
                break;
            case 12:
                // {
                    stroke(200, 200, 200);
                    strokeWeight(1.5);
                    fill(255, 255, 255);
                    rect(17, -5, 5, 7, 5, 5, 0, 0);
                    rect(25, -5, 5, 7, 5, 5, 0, 0);
                    noStroke();
                    fill(110, 110, 125);
                    beginShape();
                    vertex(0, 0);
                    vertex(15, 0);
                    vertex(15, 10);
                    bezierVertex(15, 13, 12, 13, 12, 13);
                    vertex(7, 13);
                    vertex(2, 17);
                    vertex(-1, 17);
                    vertex(-2, 15);
                    vertex(3, 10);
                    vertex(0, 9);
                    endShape();
                    beginShape();
                    vertex(35, 0);
                    vertex(50, 0);
                    vertex(50, 5);
                    vertex(45, 10);
                    vertex(35, 10);
                    endShape();
                    fill(150, 150, 150);
                    rect(8, 2, 27, 6);
                    stroke(200, 200, 200);
                    strokeWeight(1.5);
                    fill(255, 255, 255);
                    beginShape();
                    vertex(20, 6);
                    vertex(35, 6);
                    vertex(35, 12);
                    vertex(30, 12);
                    vertex(30, 10);
                    vertex(23, 10);
                    vertex(23, 12);
                    vertex(18, 12);
                    vertex(18, 8);
                    vertex(20, 6);
                    endShape();
                    noStroke();
                // } Flame Thrower
                break;
            case 13:
                // {
                    fill(sin(worldTime * 5) * 25, 40 + sin(worldTime * 5) * 25, 100 + sin(worldTime * 5) * 25);
                    rect(20, 1, 25, 8);
                    fill(100 + sin(worldTime * 5) * 25, 190 + sin(worldTime * 5) * 25, 255 + sin(worldTime * 5) * 25);
                    rect(45, 1, 3, 8);
                    fill(230 + sin(worldTime * 5) * 25, 240 + sin(worldTime * 5) * 25, 255 + sin(worldTime * 5) * 25);
                    rect(48, 1, 3, 8);
                    fill(100, 100, 110);
                    rect(15, 9, 20, 5);
                    beginShape();
                    vertex(5, 5);
                    vertex(-5, 15);
                    vertex(-3, 17);
                    vertex(5, 19);
                    vertex(6, 17);
                    vertex(4, 16);
                    vertex(9, 12);
                    vertex(12, 12);
                    vertex(13, 10);
                    endShape();
                    fill(160, 160, 165);
                    beginShape();
                    vertex(0, 0);
                    vertex(20, 0);
                    vertex(20, 10);
                    vertex(5, 10);
                    bezierVertex(5, 5, 0, 5, 0, 5);
                    endShape();
                    quad(25, 3, 45, 3, 50, -1, 25, -1);
                    quad(25, 7, 45, 7, 50, 11, 25, 11);
                    fill(100, 100, 110);
                    triangle(10, 3, 16, 5, 10, 7);
                    
                // } Laser
                break;
            case 14:
                // {
                    fill(150, 100, 50);
                    rect(0, 0, 30, 5);
                    fill(255, 250, 235);
                    quad(10, 0, 15, 0, 20, 5, 15, 5);
                    quad(15, 5, 20, 5, 25, 0, 20, 0);
                    fill(20, 20, 50, 100);
                    rect(0, 3, 30, 2);
                    fill(120, 120, 130);
                    beginShape();
                    vertex(10, 5);
                    vertex(35, 5);
                    vertex(36, 7);
                    vertex(38, 5);
                    vertex(50, 5);
                    bezierVertex(45, 10, 35, 10, 30, 10);
                    vertex(15, 10);
                    endShape();
                // } Broken Knife
                break;
        }
        popMatrix();
    }
    
    // Draws lava underneath the blocks
    function lavaAnimation() {
        noStroke();
        for (var i = 0; i < 6; i++) {
            fill(lerpColor(color(255, 120, 0), color(255, 80, 0), 0.5 + sin(worldTime * 2 + i * 137) / 2));
            rect(i * 100, 585 + sin(worldTime * 2 + i * 233) * 2, 100, 17);
        }
    }
    
    // Draws hearts
    var totalLifeImgs = 11;
    var lifeImg = lifeImg;
    function life(x, y, sz) {
        pushMatrix();
        translate(x, y);
        scale(sz / 100, sz / 100);
        noStroke();
        fill(255, 255, 255);
        beginShape();
        vertex(0, 50);
        vertex(50, 0);
        bezierVertex(90, -40, 40, -90, 0, -50);
        bezierVertex(-40, -90, -90, -40, -50, 0);
        endShape();
        popMatrix();
    }
    
    // Header
    function header(txt, sz) {
        textFont(fonts[sz + 10]);
        textAlign(CENTER, CENTER);
        fill(200, 200, 200);
        fixTxt(txt, 300, 105);
        fill(255, 255, 255);
        fixTxt(txt, 300, 100);
    }
    
    // Draws a star
    function drawStar(x, y, sz, ang, amt) {
        fill(255, 255, 245, 80);
        pushMatrix();
        translate(x + cos(worldTime * 2 + ang) * amt, y + sin(worldTime * 2 + ang) * amt);
        rotate(45);
        rect(-sz / 2, -sz / 2, sz, sz, 1);
        popMatrix();
    }
    
    // Menu characters
    function speshBez(x1, y1, cx1, cy1, cx2, cy2, x2, y2, w) {
        w /= 2;
        
        var calcTX1 = bezierTangent(x1, cx1, cx2, x2, 1 / 3);
        var calcTY1 = bezierTangent(y1, cy1, cy2, y2, 1 / 3);
        
        var a1 = atan2(calcTY1, calcTX1);
        
        var calcTX2 = bezierTangent(x1, cx1, cx2, x2, 2 / 3);
        var calcTY2 = bezierTangent(y1, cy1, cy2, y2, 2 / 3);
        
        var a2 = atan2(calcTY2, calcTX2);
        
        var moveL1X = cx1 + cos(a1 + 90) * w;
        var moveL2X = cx2 + cos(a2 + 90) * w;
        var moveR1X = cx1 + cos(a1 - 90) * w;
        var moveR2X = cx2 + cos(a2 - 90) * w;
        
        var moveL1Y = cy1 + sin(a1 + 90) * w;
        var moveL2Y = cy2 + sin(a2 + 90) * w;
        var moveR1Y = cy1 + sin(a1 - 90) * w;
        var moveR2Y = cy2 + sin(a2 - 90) * w;
        
        beginShape();
        vertex(x1, y1);
        bezierVertex(moveL1X, moveL1Y, moveL2X, moveL2Y, x2, y2);
        bezierVertex(moveR2X, moveR2Y, moveR1X, moveR1Y, x1, y1);
        endShape();
    }
    
    function bigCharacter(x, y, sz, r, num) {
            noStroke();
            pushMatrix();
            translate(x, y);
            scale(sz / 100, sz / 100);
            rotate(r);
            switch(num) {
                case 0:
                    // {
                        fill(lerpColor(mobStats[2].fill[1], color(55, 30, 70), 0.8));
                        quad(0, 0, 10, 40, -40, 20, -50, -20);
                        fill(lerpColor(mobStats[2].fill[1], color(45, 15, 65), 0.55));
                        quad(0, 0, -50, -20, 0, -50, 50, -30);
                        
                        pushMatrix();
                        
                        rotate(-48);
                        scale(1.2, 0.8);
                        rotate(24);
                        
                        fill(255, 255, 255, 100);
                        ellipse(-15, -57, 37, 36);
                        fill(lerpColor(mobStats[2].stroke[1], color(20, 0, 50), 0.5));
                        ellipse(-15, -55, 36, 36);
                        quad(-32, -48, -2, -67, 40, -10, 5, 0);
                        fill(lerpColor(mobStats[2].stroke[1], color(100, 0, 50), 0.2));
                        ellipse(25.5, 0, 36, 36);
                        
                        fill(mobStats[2].fill[1]);
                        beginShape();
                        vertex(0, 0);
                        vertex(8, 0);
                        vertex(13, 10);
                        vertex(38, 10);
                        vertex(43, 0);
                        vertex(51, 0);
                        vertex(51, 47);
                        vertex(0, 47);
                        endShape();
                        
                        fill(255, 255, 255);
                        arc(27, 35, 30, 12, 0, 180);
                        
                        ellipse(13, 25, 15, 5 + sin(worldTime * 48) / 2);
                        ellipse(37, 25, 15, 5 + sin(worldTime * 48) / 2);
                        
                        fill(0, 0, 0);
                        ellipse(10 + (worldTime % 225 < 15 ? 6 : 0), 25, 3, 5);
                        ellipse(34 + (worldTime % 225 < 15 ? 6 : 0), 25, 3, 5);
                        
                        fill(0, 0, 0, 100);
                        speshBez(18, 35, 19, 37, 18, 39, 18, 41, 3);
                        speshBez(27, 35, 28, 37, 26, 39, 27, 43, 3);
                        speshBez(36, 35, 36, 37, 35, 39, 36, 41, 3);
                        
                        fill(255, 255, 255, 100);
                        speshBez(0, 2, 1, 15, -3, 25, 0, 45, 2);
                        speshBez(51, 2, 50, 15, 53, 25, 51, 45, 2);
                        
                        speshBez(12, 10, 17, 9, 34, 11, 39, 10, 2);
                        speshBez(2, 47, 17, 48, 34, 45, 49, 47, 2);
                        
                        pushMatrix();
                        translate(25.5, 0);
                        fill(210, 55, 50);
                        rotate(45);
                        rect(-5, -5, 10, 10);
                        fill(255, 255, 245, 40);
                        triangle(-5, -5, 0, 0, -5, 5);
                        triangle(5, -5, 0, 0, 5, 5);
                        fill(255, 255, 245, 80);
                        triangle(-5, 5, 0, 0, 5, 5);
                        popMatrix();
                        
                        popMatrix();
                        
                        fill(255, 255, 255, 100);
                        speshBez(-40, 20, -40, 5, -50, -10, -50, -20, 2);
                        
                        noStroke();
                        fill(mobStats[2].fill[1]);
                        pushMatrix();
                        translate(sz / 16, -sz / 4.5);
                        rotate(40);
                        rect(-sz / 1.4, -sz / 8, sz / 20, sz / 4);
                        rect(-sz / 1.5, -sz / 6, sz / 2, sz / 3);
                        fill(lerpColor(mobStats[2].stroke[1], color(30, 0, 50), 0.2));
                        rect(-sz / 1.5, -sz / 8, sz / 2, sz / 8);
                        fill(245, 195, 255, 50);
                        rect(-sz / 1.5, sz / 30, sz / 2, sz / 15);
                        fill(mobStats[2].fill[1]);
                        ellipse(-sz / 1.5, 0, sz / 9, sz / 3);
                        ellipse(-sz / 1.4, 0, sz / 10, sz / 4);
                        fill(0, 0, 20);
                        ellipse(-sz / 1.4, 0, sz / 16, sz / 6);
                        stroke(lerpColor(mobStats[2].stroke[1], color(20, 0, 50), 0.5));
                        noFill();
                        strokeWeight(6);
                        arc(-sz / 2.4, 0, sz / 1.8, sz / 1.8, -30, 30);
                        popMatrix();
                    // } Turret
                    break;
                case 1:
                    // {
                        translate(-10, -60);
                        noStroke();
                        pushMatrix();
                        scale(0.9, 1);
                        rotate(30);
                        fill(lerpColor(mobStats[0].stroke[0], color(0, 0, 50), 0.45));
                        rect(20, 10, 70, 70);
                        quad(90, 10, 20, 80, -2, 74, 70, -2);
                        fill(lerpColor(mobStats[0].stroke[0], color(0, 0, 50), 0.55));
                        quad(90, 10, 90, 80, 70, 72, 70, -2);
                        fill(lerpColor(mobStats[0].stroke[0], color(0, 0, 60), 0.65));
                        rect(0, -2, 70, 15);
                        rect(0, 10, 74, 7);
                        drawMob(0, 0, 70, 0, 0, 0);
                        
                        fill(255, 255, 255, 100);
                        speshBez(-3, 15, -5, 25, -2, 55, -3, 65, 3);
                        speshBez(73, 15, 72, 25, 75, 55, 73, 65, 3);
                        speshBez(15, -3, 25, -4, 55, -2, 65, -3, 3);
                        speshBez(15, 73, 25, 72, 55, 74, 65, 73, 3);
                        speshBez(90, 25, 88, 35, 91, 65, 90, 75, 3); 
                        popMatrix();
                        fill(mobStats[0].fill[0], 130);
                        pushMatrix();
                        translate(70, 30);
                        rotate(50);
                        rect(-6, -6, 12, 12);
                        popMatrix();
                        fill(mobStats[0].fill[0], 80);
                        pushMatrix();
                        translate(80, 50);
                        rotate(20);
                        rect(-4, -4, 8, 8);
                        popMatrix();
                        fill(mobStats[0].fill[0], 50);
                        pushMatrix();
                        translate(90, 40);
                        rotate(-10);
                        rect(-3, -3, 6, 6);
                        popMatrix();
                    // } Fragmenter
                    break;
                case 2:
                    // {
                        translate(-10, -30);
                        fill(lerpColor(stats.classic[0].fill, color(70, 50, 60), 0.4));
                        quad(20, 80, 35, 65, 98, 25, 70, 50);
                        fill(lerpColor(stats.classic[0].fill, color(60, 30, 40), 0.6));
                        quad(-2, -3, -13, 20, 20, 80, 35, 65);
                        pushMatrix();
                        scale(0.95, 1);
                        rotate(-30);
                        drawGun(70, 30, "right", 140, 13);
                        drawPlayer(0, 0, 70, "classic", 0);
                        fill(255, 255, 255, 100);
                        speshBez(-20, 15, -22, 25, -19, 55, -20, 65, 2);
                        fill(stats.classic[0].fill);
                        rect(10, 16, 50, 5);
                        rect(10, 32 + sin(worldTime * 48) / 2, 50, 5);
                        popMatrix();
                    // } Dr. Relative
                    break;
            }
            popMatrix();
        }
    
    // Power-ups
    function drawPowerUp(x, y, sz) {
        strokeWeight(10);
        strokeJoin(BEVEL);
        pushMatrix();
        translate(x, y);
        scale(sz / 100, sz / 100);
        pushMatrix();
        scale(0.75 + sin(-worldTime * 6) / 4, 0.75 + sin(-worldTime * 2) / 4);
        rotate(worldTime * 1.7);
        stroke(255, 130, 50, 100);
        fill(255, 130, 50, 80);
        rect(-50, -50, 100, 100);
        popMatrix();
        pushMatrix();
        scale(0.75 + sin(worldTime * 4.3) / 4, 0.75 + sin(-worldTime * 8) / 4);
        rotate(-worldTime * 2);
        stroke(245, 245,255, 100);
        fill(245, 245, 255, 100);
        rect(-50, -50, 100, 100);
        popMatrix();
        pushMatrix();
        scale(0.75 + sin(worldTime * 2) / 4, 0.75 + sin(-worldTime * 5.5) / 4);
        rotate(worldTime * 3.5);
        stroke(200, 100, 255, 100);
        fill(200, 100, 255, 120);
        rect(-50, -50, 100, 100);
        popMatrix();
        textAlign(CENTER, CENTER);
        textFont(fonts[11]);
        fill(30, 30, 50, 100);
        fixTxt("?", 5, 5);
        fill(255, 255, 255);
        fixTxt("?", 0, 0);
        popMatrix();
        noStroke();
        strokeJoin(MITER);
    }
    
    // Gear detail for settings
    gear = function(x, y, sz, r, teeth, w, h, inner) {
        beginShape();            
        for (var i = 0; i < teeth; i++) {
            vertex(x + cos(360 / teeth * i - w / 2 + r) * (sz / h), y + sin(360 / teeth * i - w / 2 + r) * (sz / h));
            vertex(x + cos(360 / teeth * i - w / h / 2 + r) * sz, y + sin(360 / teeth * i - w / h / 2 + r) * sz);
            vertex(x + cos(360 / teeth * i + w / h / 2 + r) * sz, y + sin(360 / teeth * i + w / h / 2 + r) * sz);
            vertex(x + cos(360 / teeth * i + w / 2 + r) * (sz / h), y + sin(360 / teeth * i + w / 2 + r) * (sz / h));
        }
        for (i -= 1; i >= -1; i--) {
            vertex(x + cos(360 / teeth * i + w / 2 + r) * (sz / w * inner), y + sin(360 / teeth * i + w / 2 + r) * (sz / w * inner));
        }
        i ++;
        vertex(x + cos(360 / teeth * i + w / 2 + r) * (sz / h), y + sin(360 / teeth * i + w / 2 + r) * (sz / h));
        endShape();
    };
// }

/** BACKGROUNDS **/
// {
    // Thumbnail "2" alignment fix
    var alignmentFix = alignmentFix || -75;
    var alignmentFix2 = alignmentFix2 || -45;
                        
    // Waves in backgrounds
    var waveD;
    var smallWaves = function(waveY, waveH, waveA) {
        waveD = width / waveA;
        noStroke();
        beginShape();
        vertex(0, waveY);
        for (var i = 0; i < waveA; i++) {
            bezierVertex(
                i * waveD + waveD / 5 * 3, waveY + sin((i - 1) * 173) * waveH / 10,
                i * waveD, waveY + waveH, 
                i * waveD + waveD / 2, waveY + waveH
            );
            bezierVertex(
                i * waveD + waveD, waveY + waveH,
                i * waveD + waveD / 5 * 2, waveY + sin(i * 173) * waveH / 10, 
                i * waveD + waveD, waveY + sin(i * 173) * waveH / 10
            );
        }
        vertex(600, 0);
        vertex(0, 0);
        endShape();
    };
    var bigWaves = function(waveY, waveH, waveA) {
        waveD = width / waveA;
        noStroke();
        beginShape();
        vertex(0, waveY);
        for (var i = 0; i < waveA; i++) {
            bezierVertex(i * waveD + waveD / 5 * 2, waveY, i * waveD + waveD / 10, waveY + waveH, i * waveD + waveD / 2, waveY + waveH);
            bezierVertex(i * waveD + waveD / 10 * 9, waveY + waveH, i * waveD + waveD / 5 * 3, waveY, i * waveD + waveD, waveY);
        }
        vertex(600, 600);
        vertex(0, 600);
        endShape();
    };
    
    // Recursive triangle background
    var drawTri = function(x1, y1, x2, y2, x3, y3, num) {
        var lerp1, lerp2, lerp3, lerp4;
        num = num || 0;
        if (num > 1) {
            return;
        }
        fill(255, random(15 - num * 2, 70 - num * 5));
        triangle(x1, y1, x2, y2, x3, y3);
        lerp1 = [
            random(0.4, 0.6),
            random(0.4, 0.6),
            random(0.4, 0.6)
        ];
        drawTri(
            lerp(x1, x2, lerp1[0]),
            lerp(y1, y2, lerp1[0]),
            lerp(x2, x3, lerp1[1]),
            lerp(y2, y3, lerp1[1]),
            lerp(x3, x1, lerp1[2]),
            lerp(y3, y1, lerp1[2]),
            num + 1
        );
        lerp2 = [
            random(0.1, 0.3),
            random(0.7, 0.9),
            random(0.4, 0.6)
        ];
        drawTri(
            lerp(x1, x2, lerp2[0]),
            lerp(y1, y2, lerp2[0]),
            lerp(x3, x1, lerp2[1]),
            lerp(y3, y1, lerp2[1]),
            lerp(lerp(x1, x2, lerp1[0]), lerp(x3, x1, lerp1[2]), lerp2[2]),
            lerp(lerp(y1, y2, lerp1[0]), lerp(y3, y1, lerp1[2]), lerp2[2]),
            num + 1
        );
        
        lerp3 = [
            random(0.1, 0.3),
            random(0.7, 0.9),
            random(0.4, 0.6)
        ];
        drawTri(
            lerp(x2, x3, lerp3[0]),
            lerp(y2, y3, lerp3[0]),
            lerp(x1, x2, lerp3[1]),
            lerp(y1, y2, lerp3[1]),
            lerp(lerp(x2, x3, lerp1[1]), lerp(x1, x2, lerp1[0]), lerp3[2]),
            lerp(lerp(y2, y3, lerp1[1]), lerp(y1, y2, lerp1[0]), lerp3[2]),
            num + 1
        );
        
        lerp4 = [
            random(0.1, 0.3),
            random(0.7, 0.9),
            random(0.4, 0.6)
        ];
        drawTri(
            lerp(x3, x1, lerp4[0]),
            lerp(y3, y1, lerp4[0]),
            lerp(x2, x3, lerp4[1]),
            lerp(y2, y3, lerp4[1]),
            lerp(lerp(x3, x1, lerp1[2]), lerp(x2, x3, lerp1[1]), lerp4[2]),
            lerp(lerp(y3, y1, lerp1[2]), lerp(y2, y3, lerp1[1]), lerp4[2]),
            num + 1
        );
        
    };
    var gradBack = function(c1, c2) {
        noStroke();
        for (var i = 0; i < height; i++) {
            fill(lerpColor(lerpColor(c1, c2, i / height), color(0, 20, 60), 0.25));
            rect(0, i, 600, 1);
        }
        drawTri(0, 400, 0, 600, 400, 600);
        drawTri(0, 400, 400, 600, 600, 300);
        drawTri(400, 600, 600, 600, 600, 300);
        drawTri(0, 400, 600, 300, 200, 200);
        drawTri(0, 0, 200, 200, 0, 400);
        drawTri(0, 0, 200, 200, 600, 100);
        drawTri(200, 200, 600, 300, 600, 100);
        drawTri(0, 0,  600, 0, 600, 100);
    };
    
    // Menu waves
    function drawWaves (x, y, sz) {
        stroke(255, 235, 250, 50);
        strokeWeight(35);
        noFill();
        
        beginShape();
        for (var i = height / sz; i > y / sz; i--) {
            curveVertex(x - 200 + sin(i * 180 - 90) * 10, i * sz + sz / 4);
            curveVertex(x - 200 + sin(i * 180 - 90) * 10, i * sz - sz / 4);
        }
        
        for (var i = 0; i < 360 / (Math.floor(sz / 30) * 30) + 1; i++) {
            curveVertex(
                x + cos(i / 2 * (Math.floor(sz / 30) * 30) - 183.5) * (200 + sin(i * 180 + 90) * 10), 
                y + sin(i / 2 * (Math.floor(sz / 30) * 30) - 183.5) * (150 + sin(i * 180 + 90) * 10)
            );
            curveVertex(
                x + cos(i / 2 * (Math.floor(sz / 30) * 30) - 176.5) * (200 + sin(i * 180 + 90) * 10), 
                y + sin(i / 2 * (Math.floor(sz / 30) * 30) - 176.5) * (150 + sin(i * 180 + 90) * 10)
            );
        }
        
        for (var i = y / sz + 1; i < height / sz + 1; i++) {
            curveVertex(x + 200 + sin(i * 180 + 90) * 10, i * sz - sz / 4);
            curveVertex(x + 200 + sin(i * 180 + 90) * 10, i * sz + sz / 4);
        }
        
        endShape();
    }
    
    // Object of images to cache for backgrounds
    var backgroundImg = { 
        x : 0,
        y : 0,
        w : width,
        h : height,
        length : 16,
        display : function(num) {
            noStroke();
            switch (num) {
                case 0:
                    // {
                        background(30, 60, 30);
                        fill(255, 255, 255, 20);
                        beginShape();
                        vertex(0, 160);
                        vertex(40, 140);
                        vertex(100, 135);
                        vertex(150, 200);
                        vertex(155, 240);
                        vertex(170, 245);
                        vertex(170, 235);
                        vertex(173, 230);
                        vertex(170, 210);
                        vertex(170, 200);
                        vertex(160, 195);
                        vertex(170, 190);
                        vertex(170, 180);
                        vertex(180, 180);
                        vertex(180, 160);
                        vertex(185, 165);
                        vertex(195, 165);
                        vertex(195, 150);
                        vertex(200, 155);
                        vertex(210, 155);
                        vertex(210, 140);
                        vertex(220, 140);
                        vertex(230, 143);
                        vertex(232, 140);
                        vertex(240, 140);
                        vertex(240, 155);
                        vertex(250, 155);
                        vertex(255, 150);
                        vertex(255, 165);
                        vertex(265, 165);
                        vertex(270, 160);
                        vertex(270, 180);
                        vertex(280, 180);
                        vertex(280, 190);
                        vertex(290, 195);
                        vertex(280, 200);
                        vertex(280, 205);
                        vertex(285, 205);
                        vertex(285, 210);
                        vertex(280, 210);
                        vertex(280, 215);
                        vertex(285, 215);
                        vertex(285, 220);
                        vertex(280, 220);
                        vertex(280, 225);
                        vertex(285, 225);
                        vertex(285, 230);
                        vertex(280, 230);
                        vertex(280, 250);
                        vertex(277, 265);
                        vertex(280, 268);
                        vertex(280, 270);
                        vertex(300, 300);
                        vertex(350, 320);
                        vertex(370, 340);
                        vertex(400, 290);
                        vertex(430, 280);
                        vertex(430, 275);
                        vertex(425, 275);
                        vertex(425, 265);
                        vertex(430, 265);
                        vertex(430, 240);
                        vertex(425, 240);
                        vertex(425, 230);
                        vertex(430, 230);
                        vertex(430, 215);
                        vertex(427, 215);
                        vertex(427, 180);
                        vertex(425, 180);
                        vertex(425, 175);
                        vertex(430, 175);
                        vertex(428, 173);
                        vertex(420, 170);
                        vertex(420, 165);
                        vertex(410, 165);
                        vertex(410, 150);
                        vertex(420, 150);
                        vertex(422, 153);
                        vertex(425, 150);
                        vertex(490, 150);
                        vertex(490, 160);
                        vertex(485, 165);
                        vertex(460, 165);
                        vertex(460, 170);
                        vertex(452, 173);
                        vertex(450, 175);
                        vertex(455, 175);
                        vertex(455, 180);
                        vertex(453, 180);
                        vertex(453, 215);
                        vertex(450, 215);
                        vertex(450, 230);
                        vertex(455, 230);
                        vertex(455, 240);
                        vertex(450, 240);
                        vertex(450, 250);
                        vertex(448, 252);
                        vertex(450, 255);
                        vertex(450, 265);
                        vertex(455, 265);
                        vertex(455, 275);
                        vertex(450, 275);
                        vertex(450, 280);
                        vertex(470, 275);
                        vertex(480, 275);
                        vertex(490, 260);
                        vertex(510, 255);
                        vertex(510, 240);
                        vertex(505, 240);
                        vertex(505, 230);
                        vertex(510, 230);
                        vertex(510, 215);
                        vertex(515, 225);
                        vertex(530, 230);
                        vertex(535, 230);
                        vertex(535, 240);
                        vertex(530, 240);
                        vertex(530, 255);
                        vertex(550, 230);
                        vertex(580, 215);
                        vertex(600, 210);
                        vertex(600, 600);
                        vertex(0, 600);
                        endShape();
                        fill(30, 60, 30);
                        beginShape();
                        vertex(0, 400);
                        vertex(100, 430);
                        vertex(130, 400);
                        vertex(150, 395);
                        vertex(190, 420);
                        vertex(250, 450);
                        vertex(260, 430);
                        vertex(280, 425);
                        vertex(350, 400);
                        vertex(370, 390);
                        vertex(400, 360);
                        vertex(450, 340);
                        vertex(480, 310);
                        vertex(510, 320);
                        vertex(520, 350);
                        vertex(550, 360);
                        vertex(570, 355);
                        vertex(600, 370);
                        vertex(600, 600);
                        vertex(0, 600);
                        endShape();
                    // } Ruins
                    break;
                case 1:
                    // {
                        background(5, 125, 220);
                        fill(60, 170, 235);
                        beginShape();
                        vertex(0, 200);
                        vertex(50, 180);
                        vertex(120, 130);
                        vertex(200, 80);
                        vertex(290, 120);
                        vertex(295, 130);
                        vertex(360, 150);
                        vertex(370, 145);
                        vertex(385, 150);
                        vertex(400, 170);
                        vertex(430, 180);
                        vertex(450, 190);
                        vertex(470, 230);
                        vertex(520, 245);
                        vertex(600, 260);
                        vertex(600, 600);
                        vertex(0, 600);
                        endShape();
                        fill(5, 125, 220);
                        beginShape();
                        vertex(600, 350);
                        vertex(550, 300);
                        vertex(500, 280);
                        vertex(400, 310);
                        vertex(300, 350);
                        vertex(250, 385);
                        vertex(175, 400);
                        vertex(130, 375);
                        vertex(100, 330);
                        vertex(30, 310);
                        vertex(0, 320);
                        vertex(0, 600);
                        vertex(600, 600);
                        endShape();
                    // } Frost
                    break;
                case 2:
                    // {
                        background(160, 140, 120);
                        fill(255, 250, 245, 30);
                        smallWaves(50, 100, 10, 20);
                        smallWaves(200, 100, 10, 20);
                        fill(160, 140, 120);
                        beginShape();
                        vertex(0, 100);
                        vertex(100, 105);
                        vertex(80, 200);
                        vertex(75, 250);
                        vertex(100, 240);
                        vertex(200, 245);
                        vertex(205, 190);
                        vertex(240, 185);
                        vertex(235, 150);
                        vertex(210, 155);
                        vertex(207, 140);
                        vertex(250, 132);
                        vertex(255, 180);
                        vertex(260, 180);
                        vertex(255, 120);
                        vertex(245, 100);
                        vertex(240, 70);
                        vertex(260, 65);
                        vertex(265, 100);
                        vertex(275, 120);
                        vertex(280, 180);
                        vertex(300, 190);
                        vertex(350, 300);
                        vertex(400, 290);
                        vertex(410, 200);
                        vertex(420, 150);
                        vertex(470, 145);
                        vertex(470, 150);
                        vertex(445, 160);
                        vertex(440, 180);
                        vertex(460, 200);
                        vertex(480, 190);
                        vertex(485, 170);
                        vertex(490, 165);
                        vertex(495, 200);
                        vertex(500, 250);
                        vertex(495, 300);
                        vertex(560, 300);
                        vertex(600, 170);
                        vertex(600, 180);
                        vertex(570, 300);
                        vertex(600, 600);
                        vertex(0, 600);
                        endShape();
                    // } Junkyard
                    break;
                case 3:
                    // {
                        background(120, 240, 255);
                        fill(170, 255, 255);
                        bigWaves(60, 100, 3, 50);
                        fill(90, 230, 255);
                        beginShape();
                        vertex(0, 200);
                        vertex(30, 150);
                        vertex(70, 145);
                        vertex(85, 110);
                        vertex(120, 105);
                        vertex(125, 130);
                        vertex(150, 135);
                        vertex(180, 270);
                        vertex(220, 280);
                        vertex(215, 320);
                        vertex(160, 330);
                        vertex(130, 370);
                        vertex(120, 430);
                        vertex(100, 440);
                        vertex(50, 600);
                        vertex(60, 600);
                        vertex(105, 445);
                        vertex(125, 435);
                        vertex(135, 375);
                        vertex(165, 335);
                        vertex(220, 325);
                        vertex(225, 285);
                        vertex(235, 260);
                        vertex(240, 260);
                        vertex(244, 230);
                        vertex(240, 230);
                        vertex(242, 200);
                        vertex(239, 200);
                        vertex(243, 170);
                        bezierVertex(200, 165, 200, 125, 240, 120);
                        vertex(245, 130);
                        bezierVertex(215, 130, 215, 155, 240, 160);
                        bezierVertex(270, 145, 290, 120, 295, 100);
                        vertex(290, 95);
                        vertex(310, 95);
                        vertex(305, 100);
                        vertex(360, 160);
                        bezierVertex(385, 155, 385, 130, 355, 130);
                        vertex(360, 120);
                        bezierVertex(400, 125, 400, 165, 357, 170);
                        vertex(360, 200);
                        vertex(356, 200);
                        vertex(361, 230);
                        vertex(357, 230);
                        vertex(360, 260);
                        vertex(370, 255);
                        vertex(400, 250);
                        vertex(500, 170);
                        vertex(600, 150);
                        vertex(600, 600);
                        vertex(0, 600);
                        endShape();
                        fill(120, 240, 255);
                        rect(450, 520, 60, 40);
                        rect(455, 480, 7, 40);
                        rect(498, 480, 7, 40);
                        rect(470, 490, 3, 30);
                        rect(460, 492, 40, 5);
                        triangle(445, 480, 515, 480, 480, 450);
                        arc(345, 480, 50, 130, 181, 360);
                        arc(385, 480, 30, 70, 181, 360);
                    // } Viking Hills
                    break;
                case 4:
                    // {
                        background(70, 0, 10);
                        fill(0, 0, 0, 50);
                        beginShape();
                        vertex(0, 200);
                        vertex(50, 210);
                        vertex(100, 250);
                        vertex(120, 300);
                        vertex(140, 260);
                        vertex(180, 215);
                        vertex(250, 210);
                        vertex(300, 220);
                        vertex(340, 250);
                        vertex(350, 280);
                        vertex(330, 350);
                        vertex(300, 370);
                        vertex(250, 380);
                        vertex(200, 395);
                        vertex(180, 380);
                        vertex(170, 350);
                        vertex(155, 370);
                        vertex(150, 380);
                        vertex(100, 400);
                        vertex(50, 410);
                        vertex(0, 405);
                        endShape();
                        beginShape();
                        vertex(600, 250);
                        vertex(500, 240);
                        vertex(450, 255);
                        vertex(400, 260);
                        vertex(380, 270);
                        vertex(370, 300);
                        vertex(375, 350);
                        vertex(390, 380);
                        vertex(400, 390);
                        vertex(450, 420);
                        vertex(550, 440);
                        vertex(600, 420);
                        endShape();
                        fill(80, 10, 20);
                        beginShape();
                        vertex(0, 0);
                        vertex(0, 100);
                        vertex(100, 120);
                        vertex(150, 160);
                        vertex(180, 200);
                        vertex(200, 300);
                        vertex(190, 330);
                        vertex(180, 380);
                        vertex(160, 440);
                        vertex(120, 470);
                        vertex(50, 490);
                        vertex(0, 500);
                        vertex(0, 600);
                        vertex(600, 600);
                        vertex(600, 480);
                        vertex(500, 490);
                        vertex(400, 470);
                        vertex(380, 450);
                        vertex(370, 430);
                        vertex(360, 460);
                        vertex(320, 490);
                        vertex(300, 485);
                        vertex(270, 460);
                        vertex(250, 400);
                        vertex(230, 300);
                        vertex(240, 250);
                        vertex(300, 210);
                        vertex(350, 200);
                        vertex(400, 220);
                        vertex(430, 240);
                        vertex(440, 270);
                        vertex(450, 300);
                        vertex(460, 280);
                        vertex(470, 250);
                        vertex(490, 230);
                        vertex(550, 200);
                        vertex(600, 150);
                        vertex(600, 0);
                        endShape();
                    // } Lava Tubes
                    break;
                case 5:
                    // {
                        noStroke();
                        background(25, 10, 70);
                        
                        // Arcs
                        fill(255, 255, 255, 20);
                        arc(100, 80, 190, 200, 181, 360);
                        arc(300, 80, 190, 200, 181, 360);
                        arc(500, 80, 190, 200, 181, 360);
                        rect(0, 80, 600, 10);
                        rect(80, 90, 40, 15, 0, 0, 5, 5);
                        rect(280, 90, 40, 15, 0, 0, 5, 5);
                        rect(480, 90, 40, 15, 0, 0, 5, 5);
                        
                        // Windows
                        for (var i = 0; i < 8; i++) {
                            rect(70 + i * 60, 160, 40, 70);
                            arc(90 + i * 60, 160, 40, 40, 181, 360);
                        }
                        
                        // Platforms
                        rect(20, 320, 560, 10, 0, 0, 5, 5);
                        rect(20, 560, 560, 10, 0, 0, 5, 5);
                        rect(300, 480, 60, 10, 0, 0, 5, 5);
                        rect(360, 440, 40, 10, 0, 0, 5, 5);
                        rect(550, 240, 45, 10, 0, 0, 5, 5);
                        
                        // Book shelf
                        rect(180, 280, 5, 40, 5, 0, 0, 0);
                        rect(190, 280, 70, 5, 0, 5, 0, 0);
                        rect(255, 290, 5, 30);
                        
                        pushMatrix();
                        translate(200, 289);
                        rotate(15);
                        rect(0, 0, 8, 30);
                        popMatrix();
                        rect(207, 295, 8, 25);
                        rect(217, 290, 6, 30);
                        rect(226, 288, 8, 32);
                        rect(240, 295, 5, 25);
                        rect(247, 295, 6, 25);
                        
                        // Floating book stand
                        rect(420, 300, 30, 5, 0, 0, 5, 5);
                        ellipse(435, 312, 20, 10);
                        
                        pushMatrix();
                        translate(13, 10);
                        beginShape();
                        vertex(410, 260);
                        vertex(425, 265);
                        vertex(440, 262);
                        vertex(438, 280);
                        vertex(422, 285);
                        vertex(408, 278);
                        endShape();
                        popMatrix();
                        
                        ellipse(443, 265, 5, 5);
                        ellipse(435, 260, 4, 4);
                        ellipse(445, 253, 3, 3);
                        
                        // Potted plant
                        rect(560, 216, 25, 4, 5, 5, 0, 0);
                        quad(563, 222, 582, 222, 580, 240, 565, 240);
                        pushMatrix();
                        translate(578, 208);
                        rotate(-35);
                        beginShape();
                        vertex(-8, 0);
                        bezierVertex(-3, -5, 3, -5, 8, 0);
                        bezierVertex(3, 5, -3, 5, -8, 0);
                        endShape();
                        popMatrix();
                        pushMatrix();
                        translate(565, 202);
                        rotate(42);
                        beginShape();
                        vertex(-8, 0);
                        bezierVertex(-3, -5, 3, -5, 8, 0);
                        bezierVertex(3, 5, -3, 5, -8, 0);
                        endShape();
                        popMatrix();
                        ellipse(575, 190, 5, 5);
                        ellipse(585, 185, 4, 4);
                        
                        // Banister
                        rect(300, 450, 10, 30);
                        rect(360, 410, 10, 30);
                        quad(305, 445, 295, 440, 305, 435, 315, 440);
                        quad(365, 405, 355, 400, 365, 395, 375, 400);
                        quad(315, 450, 315, 460, 355, 420, 355, 410);
                        rect(323, 455, 6, 25, 5, 5, 0, 0);
                        rect(343, 435, 6, 45, 5, 5, 0, 0);
                        
                        // Globe section
                        rect(10, 535, 20, 25, 5, 5, 0, 0);
                        rect(35, 545, 15, 15, 5, 5, 0, 0);
                        
                        ellipse(460, 530, 35, 35);
                        
                        rect(485, 540, 20, 20, 5, 5, 0, 0);
                        rect(415, 530, 20, 30, 5, 5, 0, 0);
                        rect(400, 545, 12, 15, 5, 5, 0, 0);
                        
                        ellipse(440, 510, 5, 5);
                        ellipse(445, 500, 4, 4);
                        ellipse(460, 505, 4, 4);
                        
                        pushStyle();
                        fill(25, 10, 70);
                        stroke(255, 255, 255, 20);
                        strokeCap(SQUARE);
                        strokeWeight(3);
                        arc(460, 530, 40, 40, -30, 150);
                        line(455, 557, 465, 557);
                        popStyle();
                        
                        arc(460, 530, 30, 30, -30, 150);
                        
                        pushStyle();
                        stroke(25, 10, 70);
                        strokeCap(SQUARE);
                        strokeWeight(2);
                        pushMatrix();
                        translate(460, 530);
                        rotate(-30);
                        line(-16, 0, 16, 0);
                        popMatrix();
                        popStyle();
                    // } Magic Library
                    break;
                case 6:
                    // {
                        background(10, 10, 65);
                        fill(25, 20, 75);
                        bigWaves(100, 150, 3);
                        
                        fill(10, 10, 65);
                        ellipse(75, 265, 20, 20);
                        ellipse(120, 290, 60, 60);
                        ellipse(300, 310, 80, 80);
                        ellipse(350, 260, 30, 30);
                        ellipse(470, 285, 50, 50);
                        ellipse(520, 275, 20, 20);
                        ellipse(510, 310, 25, 25);
                        
                        fill(45, 30, 85);
                        bigWaves(350, 150, 3);
                        for (var i = 0; i < 500; i++) {
                            ellipse(300 + sin(i * 173 + 8) * 300, 250 + cos(i * i / 36 - 24) * 250, 3.5 + sin(i * 55) * 2, 3.5 + sin(i * 55) * 2);
                        }
                    // } Moon Base
                    break;
                case 7:
                    // {
                        background(0, 150, 200);
                        pushMatrix();
                        rotate(180);
                        translate(-600, -600);
                        fill(255, 250, 245, 50);
                        bigWaves(150, 100, 3, 30);
                        bigWaves(350, 100, 3, 30);
                        popMatrix();
                        fill(0, 150, 200);
                        quad(0, 190, 120, 190, 200, 550, 0, 550);
                        quad(370, 270, 470, 270, 520, 550, 320, 550);
                        fill(255, 255, 255, 30);
                        ellipse(100, 510, 10, 10);
                        ellipse(120, 500, 5, 5);
                        ellipse(350, 300, 10, 10);
                        ellipse(330, 290, 5, 5);
                        ellipse(340, 320, 5, 5);
                    // } The Reef
                    break;
                case 8:
                    // {
                        background(105, 65, 200);
                        fill(105, 120, 225);
                        bigWaves(70, 150, 3, 40);
                        fill(120, 170, 240);
                        beginShape();
                        vertex(0, 280);
                        vertex(100, 280);
                        bezierVertex(95, 350, 105, 400, 100, 450);
                        vertex(120, 450);
                        vertex(120, 410);
                        vertex(170, 380);
                        vertex(220, 410);
                        vertex(220, 450);
                        vertex(250, 450);
                        vertex(250, 370);
                        vertex(210, 360);
                        vertex(250, 350);
                        vertex(250, 345);
                        vertex(255, 345);
                        vertex(255, 450);
                        vertex(270, 450);
                        bezierVertex(265, 420, 275, 380, 270, 350);
                        bezierVertex(270, 300, 350, 290, 350, 350);
                        bezierVertex(355, 380, 345, 400, 350, 420);
                        vertex(380, 420);
                        vertex(380, 350);
                        vertex(400, 350);
                        vertex(400, 300);
                        vertex(360, 290);
                        vertex(400, 280);
                        vertex(400, 275);
                        vertex(405, 275);
                        vertex(405, 350);
                        vertex(425, 350);
                        vertex(425, 300);
                        vertex(445, 300);
                        vertex(445, 250);
                        vertex(405, 240);
                        vertex(445, 230);
                        vertex(450, 225);
                        vertex(450, 300);
                        vertex(470, 300);
                        bezierVertex(490, 300, 500, 310, 500, 330);
                        bezierVertex(495, 360, 505, 380, 500, 400);
                        vertex(580, 400);
                        bezierVertex(585, 420, 575, 440, 580, 460);
                        vertex(600, 460);
                        vertex(600, 600);
                        vertex(0, 600);
                        endShape();
                        fill(255, 230, 240, 50);
                        rect(0, 0, width, height);
                    // } Turretown
                    break;
                case 9:
                    // {
                        background(45, 35, 40);
                        fill(70, 60, 55, 100);
                        noStroke();
                        beginShape();
                        vertex(0, 80);
                        vertex(200, 280);
                        vertex(200, 340);
                        vertex(300, 400);
                        vertex(400, 340);
                        vertex(400, 280);
                        vertex(600, 80);
                        vertex(600, 600);
                        vertex(0, 600);
                        endShape();
                        beginShape();
                        vertex(50, 50);
                        vertex(160, 50);
                        vertex(300, 160);
                        vertex(440, 50);
                        vertex(550, 50);
                        vertex(300, 270);
                        endShape();
                        triangle(300, 130, 165, 25, 435, 25);
                        
                        fill(45, 35, 40);
                        triangle(50, 600, 250, 600, 50, 450);
                        triangle(350, 600, 550, 600, 550, 450);
                    // } Fragmented Earth
                    break;
                case 10:
                    // {
                        background(14, 34, 56);
                        noStroke();
                        fill(14, 48, 64);
                        beginShape();
                        vertex(0, 100);
                        vertex(80, 300);
                        vertex(150, 80);
                        vertex(195, 250);
                        vertex(240, 160);
                        vertex(280, 230);
                        vertex(340, 90);
                        vertex(370, 180);
                        vertex(400, 50);
                        vertex(450, 260);
                        vertex(480, 150);
                        vertex(540, 300);
                        vertex(575, 100);
                        vertex(600, 200);
                        vertex(600, 600);
                        vertex(0, 600);
                        endShape();
                        
                        fill(16, 79, 87);
                        beginShape();
                        vertex(0, 280);
                        vertex(50, 470);
                        vertex(95, 215);
                        vertex(160, 440);
                        vertex(215, 275);
                        vertex(285, 455);
                        vertex(365, 240);
                        vertex(390, 375);
                        vertex(450, 200);
                        vertex(520, 470);
                        vertex(535, 245);
                        vertex(600, 430);
                        vertex(600, 600);
                        vertex(0, 600);
                        endShape();
                    // } Swishypine Forest
                    break;
                case 11:
                    // {
                        noStroke();
                        background(25, 10, 20);
                        fill(55, 40, 45);
                        var sz;
                        for (var i = 0; i < 1000; i++) {
                            sz = random(2, 5);
                            ellipse(random(width), random(520), sz, sz);
                        }
                        
                        beginShape();
                        vertex(0, 120);
                        vertex(120, 120);
                        vertex(120, 400);
                        vertex(160, 400);
                        vertex(160, 520);
                        vertex(200, 520);
                        vertex(200, 200);
                        vertex(300, 120);
                        vertex(500, 120);
                        vertex(600, 200);
                        vertex(600, 600);
                        vertex(0, 600);
                        endShape();
                        
                        stroke(25, 10, 20);
                        strokeJoin(ROUND);
                        strokeCap(ROUND);
                        strokeWeight(15);
                        fill(25, 10, 20);
                        triangle(0, 450, 0, 530, 150, 250);
                        triangle(290, 600, 370, 600, 500, 260);
                        triangle(600, 220, 600, 310, 480, 500);
                    // } Blander Manor
                    break;
                case 12:
                    // {
                        if (alignmentFix !== -75) {
                            images.backgrounds.pop(); // Remove bad "2" image
                        }
                    
                        background(255, 255, 255, 0);
                        
                        textFont(fonts[19]);
                        fill(255, 0, 0);
                        textAlign(CENTER, CENTER);
                        text("2", 316, 418 + (iAmUsingBrave ? alignmentFix : 0));
                        
                        // Check if alignment is wrong
                        if (iAmUsingBrave && alpha(get(350, 599)) < 255) {
                            alignmentFix ++; // Move text down
                            
                            // Prevent loading screen from moving on
                            loadingScreen.curImg --;
                            loadingScreen.amount --;
                            return;
                        }
                        
                        // Once alignment is correct, add effects
                        loadPixels();
                        var d = imageData.data, l, n;
                        
                        for (var i = 160; i < width - 160; i++) {
                            for (var j = 240; j < height; j++) {
                                n = i + j * width << 2;
                                
                                if (d[n + 3 + 4 * 30] > 0) {
                                    d[n + 3] += constrain((j - 285 + Math.max(i - 300, 0) * 1.5) * map(d[n + 3 + 4 * 30], 0, 255, 0, 1), 0, 255);
                                }
                                
                                if (d[n] !== 70 && d[n + 1] !== 70) {
                                    l = (i / 4 + j / 2 + 18) % 100 < 50 ? 20 : 0;
                                    d[n] = i - 350 + j / 3 + l;
                                    d[n + 1] = -i + 110 + j / 1.8 + l;
                                    d[n + 2] = 100 + i - 200 + j / 3 + l;
                                }
                            }
                        }
                        
                        updatePixels();
                        
                        var twoImg = get();
                    
                        background(255, 255, 255);
                        
                        gradBack(color(130, 16, 98), color(0, 0, 0));
                        noStroke();
                        
                        noStroke();
                        fill(20, 0, 50, 150);
                        rect(0, 0, width, height);
                        
                        // Ruins
                        // {
                            pushMatrix();
                            translate(-215, 115);
                            scale(1.3, 1.3);
                            fill(30, 10, 35);
                            beginShape();
                            vertex(155, 240);
                            vertex(170, 245);
                            vertex(170, 235);
                            vertex(173, 230);
                            vertex(170, 210);
                            vertex(170, 200);
                            vertex(160, 195);
                            vertex(170, 190);
                            vertex(170, 180);
                            vertex(180, 180);
                            vertex(180, 160);
                            vertex(185, 165);
                            vertex(195, 165);
                            vertex(195, 150);
                            vertex(200, 155);
                            vertex(210, 155);
                            vertex(210, 140);
                            vertex(220, 140);
                            vertex(230, 143);
                            vertex(232, 140);
                            vertex(240, 140);
                            vertex(240, 155);
                            vertex(250, 155);
                            vertex(255, 150);
                            vertex(255, 165);
                            vertex(265, 165);
                            vertex(270, 160);
                            vertex(270, 180);
                            vertex(280, 180);
                            vertex(280, 190);
                            vertex(290, 195);
                            vertex(280, 200);
                            vertex(280, 205);
                            vertex(285, 205);
                            vertex(285, 210);
                            vertex(280, 210);
                            vertex(280, 215);
                            vertex(285, 215);
                            vertex(285, 220);
                            vertex(280, 220);
                            vertex(280, 225);
                            vertex(285, 225);
                            vertex(285, 230);
                            vertex(280, 230);
                            vertex(280, 250);
                            vertex(277, 265);
                            vertex(280, 268);
                            vertex(280, 270);
                            vertex(300, 300);
                            vertex(350, 320);
                            vertex(370, 340);
                            vertex(450, 600);
                            vertex(0, 600);
                            endShape();
                            popMatrix();
                        // }
                        
                        noStroke();
                        drawStar(565, 30, 20, 0, 0);
                        drawStar(545, 60, 10, 0, 0);
                        
                        drawStar(45, 20, 15, 0, 0);
                        drawStar(60, 50, 18, 0, 0);
                        drawStar(25, 95, 10, 0, 0);
                        
                        noStroke();
                        pushMatrix();
                        translate(0, -130);
                        fill(100, 70, 90, 150);
                        beginShape();
                        vertex(-10, 300);
                        vertex(70, 190);
                        vertex(530, 190);
                        vertex(610, 300);
                        vertex(530, 410);
                        vertex(70, 410);
                        endShape();
                        fill(50, 25, 80, 200);
                        beginShape();
                        vertex(30, 300);
                        vertex(80, 210);
                        vertex(520, 210);
                        vertex(570, 300);
                        vertex(520, 390);
                        vertex(80, 390);
                        endShape();
                        
                        textFont(fonts[12]);
                        textAlign(CENTER, CENTER);
                        fill(0, 0, 50, 150);
                        fixTxt("Green Ghost Presents", 300, 165);
                        fill(255, 255, 255);
                        fixTxt("Green Ghost Presents", 300, 160);
                        popMatrix();
                        
                        bigCharacter(100, 500, 120, 0, 2);
                        
                        image(twoImg, 90, 0);
                    // } Thumbnail
                    break;
                case 13:
                    // {
                        background(5, 10, 25);
                        
                        loadPixels();
                        var d = imageData.data, n, clr, l;
                        for (var i = 0; i < width; i++) {
                            for (var j = 0; j < height; j++) {
                                n = i + j * width << 2;
                                
                                clr = Math.max(240 - (sqrt(i) * 1.1 + sqrt(600 - i) * 1.1 + sqrt(j)) * 5.2, 0) / 1.4;
                                l = Math.pow(j / 150, 4) / 2;
                                
                                d[n + 0] += clr * map(i, 0, 600, 1.8, 0.7) + l / 1.1;
                                d[n + 1] += clr * map(i, 0, 600, 0.9, 1.5) + l / 1.25;
                                d[n + 2] += clr * map(i, 0, 600, 1.2, 1.6) + l;
                            }
                        }
                        updatePixels();
                        
                        fill(255, 255, 255, 10);
                        pushMatrix();
                        rotate(180);
                        translate(-600, -600);
                        smallWaves(180, 100, 10, 8);
                        smallWaves(340, 100, 10, 8);
                        popMatrix();
                        drawWaves(300, 200, 50);
                    // } Menu
                    break; 
                case 14:
                    // {
                        background(255, 255, 255);
                        loadPixels();
                        var data = imageData.data;
                        
                        for (var i = 0; i < width * height; i++) {
                            data[i * 4 + 3] = random(20);
                        }
                        
                        updatePixels();
                    // } Texture
                    break;
                case 15:
                    // {
                        if (alignmentFix2 !== -45) {
                            images.backgrounds.pop(); // Remove bad "2" image
                        }
                        
                        background(255, 255, 255, 0);
                        
                        textFont(fonts[17]);
                        fill(155, 155, 165);
                        textAlign(CENTER, CENTER);
                        
                        fixTxt("2", 300, 300 + (iAmUsingBrave ? alignmentFix2 : 0));
                        
                        // Check if alignment is wrong
                        if (iAmUsingBrave && alpha(get(300, 417)) < 255) {
                            alignmentFix2 ++; // Move text down
                            
                            // Prevent loading screen from moving on
                            loadingScreen.curImg --;
                            loadingScreen.amount --;
                            return;
                        }
                        
                        // Once alignment is correct, add effects
                        loadPixels();
                        var d = imageData.data, n, l, lightFade = 0;
                        for (var i = 220; i < width - 220; i++) {
                            for (var j = 190; j < height - 180; j++) {
                                var n = i + j * width << 2;
                                
                                if (((i + j + 17 + random(2)) % 180 < 45 || 
                                    (i + j + 15 + random(2)) % 300 < 15) &&
                                    i > 270
                                ) {
                                    lightFade = constrain(lightFade + random(10, 15), 0, 35);
                                } else {
                                    lightFade = constrain(lightFade - random(10, 15), 0, 35);
                                }
                                if (i + j > 520) {
                                    l = random(0.9, 1.2);
                                    d[n] += lightFade * l;
                                    d[n + 1] += lightFade * l;
                                    d[n + 2] += lightFade * l * 1.05;
                                }
                                
                                l = Math.min(Math.pow((j - 190) / 20, 2) * 3, 110);
                                l -= Math.max(Math.pow((j - 200) / 5, 2) / 25, 0);
                                l -= Math.max(i + j - 700, 0) * 0.5;
                                d[n] -= l * 1.05;
                                d[n + 1] -= l;
                                d[n + 2] -= l * 1.1;
                            }
                        }
                        updatePixels();
                    // } 2
                    break;
            }
        }
    };
    
    var menuBackgrounds = [
        {c1 : color(140, 240, 110), c2 : color(25, 170, 230)},
        {c1 : color(235, 140, 255), c2 : color(255, 160, 35)},
        {c1 : color(140, 210, 255), c2 : color(65, 25, 155)},
        {c1 : color(255, 220, 100), c2 : color(50, 150, 170)},
        {c1 : color(210, 210, 190), c2 : color(240, 125, 15)},
        {c1 : color(170, 15, 170), c2 : color(0, 115, 145)}
    ];
// }

/** IMAGE LOADING **/
loadingScreen = loadingScreen || (function() {
    loadingScreen = {};
    
    loadingScreen.init = function() {
        this.loaded = false;
        this.done = false;
        
        this.textY = [];
        this.text = "LOADING";
        for (var i = 0; i < this.text.length; i++) {
            this.textY.push({val : 0, grav : 0});
        }
        
        this.glitch = 0;
        this.time = 0;
        
        this.mode = "backgrounds";
        this.curImg = 0;
        this.curBlock = 0; // For loading blocks
        this.total = backgroundImg.length + menuBackgrounds.length + totalLifeImgs;
        
        for (var i = 0; i < blockImages.length; i++) {
            this.total += blockImages[i].images.length;
        }
        
        this.amount = 0;
        
        this.oneTimeOnly = this.getInfo();
    };
    
    Object.defineProperty(loadingScreen, "percent", {
        get : function() {
            return this.amount / this.total * 100;
        }
    });
    
    loadingScreen.run = function() {
        if (!this.text) {
            if (this.done) {
                this.text = "LOADED";
            } else {
                this.text = "LOADING...";
            }
            this.textY = [];
            for (var i = 0; i < this.text.length; i++) {
                this.textY.push({val : 0, grav : 0});
            }
        }
        for (var i = 0; i < this.textY.length; i++) {
            if ((this.time / 4) % 30 === i) {
                this.textY[i].grav = -10;
            }
            this.textY[i].grav += 0.8;
            this.textY[i].val += this.textY[i].grav;
            if (this.textY[i].val > 0) {
                this.textY[i].val = 0;
                this.textY[i].grav /= -2;
            }
        }
        this.time ++;
        if (this.done) {
            buttons.cont.pack();
            buttons.braveButton.pack();
        }
    };
    
    loadingScreen.cover = function() {
        var percentTxt;
        if (!this.done) {
            background(255, 255, 255, 0);
            fill(255, 255, 255);
            textFont(fonts[0]);
            textAlign(CENTER, CENTER);
            fixTxt("+-=- " + Math.floor(this.percent) + "% -=-+", 230 - this.percent * 4.6, 540);
            percentTxt = get();
        }
        background(45, 40, 50);
        textAlign(CENTER, CENTER);
        textFont(fonts[18]);
        fill(75, 70, 75);
        fixTxt("2", 300, 105 - (iAmUsingBrave ? 22 : 0));
        
        if (this.done) {
            dance(180, 360, 60, danceSpeed, function() {
                drawPlayer(-50, -100, 100, "original", 2);
            });
            dance(300, 360, 60, danceSpeed, function() {
                drawPlayer(-50, -100, 100, "classic", 0);
            });
            dance(420, 360, 60, danceSpeed, function() {
                drawPlayer(-50, -100, 100, "alternate", 0);
            });
        } else {
            colorMode(HSB);
            noStroke();
            for (var i = 0; i < 4; i++) {
                fill((Math.floor(worldTime / 60) * 60 + i * 255 / 4) % 255, 255, 255);
                pushMatrix();
                translate(300 + cos(worldTime * 2 + i * 90) * sin(worldTime * 6) * 70, 330 + sin(worldTime * 2 + i * 90) * sin(worldTime * 6) * 70);
                rotate(worldTime / 2 + i * 90);
                rect(-15, -15, 30, 30, 5);
                popMatrix();
            }
            colorMode(RGB);
        }
        
        CQ (300, 140, 100, color(255, 250, 245));
        for (var i = 0; i < 5; i++) {
            CQ (300, 143 + i * 3, 100, color(255, 250, 245, 15));
        }
        
        fill(255, 255, 255);
        textAlign(LEFT, CENTER);
        textFont(fonts[8]);
        for (var i = 0; i < this.text.length; i++) {
            text(this.text.charAt(i), 300 - this.text.length * 20 + i * 40, 500 + this.textY[i].val);
        }
        if (this.done) {
            buttons.cont.display();
            buttons.braveButton.display();
        } else {
            noStroke();
            rect(70, 530, this.percent * 4.6, 20, 3);
            fill(45, 40, 50);
            textFont(fonts[0]);
            textAlign(CENTER, CENTER);
            fixTxt("+-=- " + Math.round(this.percent) + "% -=-+", 300, 540);
            image(percentTxt, 70 + this.percent * 4.6, 0);
        }
        strokeWeight(3);
        stroke(255, 255, 255, 100);
        noFill();
        rect(10, 10, 580, 580);
        rect(20, 20, 15, 15);
        rect(565, 20, 15, 15);
        rect(565, 565, 15, 15);
        rect(20, 565, 15, 15);
        noStroke();
    };
    
    loadingScreen.getInfo = function() {
        // {
            var pudding = "\u0076\u0061\u0072\u0020\u0070\u0075\u0064\u0064\u0069\u006e\u0067\u003d\u0022\u010c\u0143\u00ee\u00d2\u00e0\u0165\u0105\u0056\u0111\u00ca\u0110\u0065\u006b\u0059\u011f\u0119\u014b\u0048\u010f\u002e\u003c\u016c\u0023\u0057\u00ed\u0043\u003d\u0142\u0054\u014d\u00fc\u0135\u0074\u00c0\u003e\u0159\u0103\u0039\u0034\u0144\u0151\u0042\u00d7\u00e8\u011d\u0108\u010b\u0137\u00e6\u0107\u013a\u0104\u0131\u013e\u0149\u00e4\u0025\u0029\u0055\u00ff\u00da\u0079\u0145\u0139\u0123\u005d\u0141\u0061\u0136\u0162\u0077\u0154\u00f2\u0046\u0167\u0072\u0073\u005b\u0156\u00c4\u0120\u0058\u00d3\u0132\u0163\u0112\u0064\u0122\u00f8\u005a\u0045\u0044\u0071\u0117\u0113\u0148\u014c\u0031\u015a\u010d\u003b\u0130\u0147\u00ce\u0078\u00f0\u00c3\u00d6\u0068\u011b\u013b\u013f\u014a\u015b\u013d\u016a\u003f\u0118\u00df\u0129\u004b\u007a\u00cf\u00d5\u011c\u0109\u0169\u0133\u00fa\u0127\u00de\u0047\u0062\u015d\u00d9\u0032\u0146\u0037\u00ef\u012c\u005e\u00eb\u010e\u00cd\u00d8\u00f7\u0036\u013c\u014e\u006d\u00ec\u0052\u006a\u0155\u002c\u012e\u004d\u015c\u015e\u004a\u0121\u004e\u0102\u0030\u011e\u0101\u0033\u004f\u00dc\u0164\u00e5\u00ea\u00f3\u0168\u016d\u00e9\u0041\u0076\u00f1\u0138\u0125\u00cb\u010a\u0038\u0035\u00f4\u00d4\u0128\u00e3\u0100\u012f\u00c5\u006f\u0050\u002a\u00e2\u0028\u0114\u00cc\u002f\u00c9\u012b\u005f\u00c2\u011a\u0157\u0161\u016b\u00d0\u0116\u0049\u004c\u0024\u0160\u006e\u0066\u0124\u00c8\u002b\u0021\u015f\u00c1\u0158\u00fd\u006c\u0134\u0040\u00fe\u012a\u0063\u002d\u00f6\u0075\u00e1\u0069\u00d1\u0140\u0150\u014f\u00e7\u0106\u0026\u00c6\u0153\u0126\u0166\u00db\u00c7\u00f5\u0053\u0115\u0152\u00fb\u003a\u012d\u00f9\u0070\u00dd\u0067\u0051\u0060\u00da\u004b\u00ee\u005e\u0121\u00ca\u003b\u004b\u003b\u0105\u004b\u003b\u00ca\u004b\u00ee\u003b\u0056\u004b\u003b\u0105\u004b\u00ee\u003b\u004b\u0125\u0121\u0111\u003b\u004b\u00d2\u005e\u0121\u00e0\u0125\u0121\u00ee\u005e\u0121\u004b\u003b\u0165\u004b\u003b\u0056\u004b\u003b\u004b\u00e0\u003b\u00ee\u004b\u0165\u003b\u004b\u00ee\u003b\u004b\u0165\u0125\u005e\u0121\u0125\u00d2\u0121\u00e0\u003b\u004b\u00ee\u005e\u00ee\u0121\u00ee\u0125\u00ee\u0121\u0165\u004b\u003b\u00e0\u004b\u00e0\u003b\u0165\u004b\u003b\u004b\u0059\u003b\u00ee\u004b\u00ee\u003b\u004b\u0121\u005e\u00ee\u0121\u0125\u00e0\u0121\u00d2\u004b\u00d2\u005e\u0121\u0111\u005e\u0121\u00ee\u005e\u003b\u00d2\u004b\u003b\u004b\u00ee\u003b\u004b\u003b\u00ee\u004b\u00ee\u003b\u004b\u011f\u003b\u004b\u003b\u004b\u005e\u004b\u005e\u0121\u0125\u00e0\u0121\u00e0\u004b\u005e\u004b\u005e\u0121\u00d2\u0125\u0121\u0125\u0121\u00d2\u005e\u0121\u00ee\u003b\u004b\u00d2\u003b\u004b\u003b\u00e0\u004b\u003b\u00e0\u004b\u0111\u005e\u004b\u0105\u003b\u005e\u004b\u005e\u0121\u00ee\u0125\u0165\u0121\u00d2\u003b\u004b\u00ee\u005e\u0121\u00d2\u0125\u00ee\u00c9\u0125\u00ee\u0121\u00e0\u0125\u004b\u00ee\u005e\u004b\u005e\u004b\u003b\u004b\u00ee\u003b\u004b\u00ee\u003b\u00d2\u004b\u0056\u0121\u005e\u004b\u0111\u005e\u0121\u00d2\u0125\u00ee\u0121\u0125\u0121\u00d2\u004b\u005e\u00ee\u004b\u005e\u0121\u00ee\u0125\u0121\u0125\u0121\u0125\u00ee\u0121\u00ee\u0125\u00c9\u00d2\u0125\u00ee\u00c9\u00ee\u0125\u0121\u005e\u0121\u00ee\u004b\u00ee\u003b\u004b\u00d2\u005e\u003b\u004b\u0056\u005e\u004b\u00d2\u003b\u005e\u0121\u0125\u0056\u0121\u00d2\u003b\u005e\u0121\u004b\u005e\u0121\u00d2\u0125\u0056\u00c9\u00ee\u015f\u00ee\u00c9\u015f\u00e0\u00c9\u015f\u00ee\u00c9\u015f\u00c9\u0121\u005e\u0125\u0121\u005e\u004b\u00ee\u003b\u0105\u004b\u00d2\u003b\u004b\u0121\u0125\u0111\u0121\u00ee\u0125\u003b\u004b\u0121\u005e\u004b\u0121\u00ee\u0125\u0165\u00c9\u0056\u015f\u00ee\u00c9\u015f\u00d2\u0106\u00ee\u015f\u00d2\u0106\u015f\u00ee\u0125\u005e\u003b\u004b\u0120\u00e0\u00da\u0120\u00d2\u003b\u00ee\u005e\u00ee\u0121\u0125\u0110\u003b\u004b\u005e\u0121\u005e\u00ee\u0121\u00c9\u0065\u0125\u00c9\u00ee\u0125\u015f\u0106\u0111\u015f\u00ee\u00c9\u004b\u0120\u003b\u0120\u004b\u0120\u00e0\u00da\u0120\u00ee\u003b\u005e\u0121\u0125\u0165\u0121\u00ee\u0125\u00e0\u004b\u00ee\u005e\u0121\u0125\u00ee\u00c9\u0056\u0125\u00c9\u0125\u00ee\u00c9\u0125\u015f\u00d2\u0106\u0110\u015f\u00ee\u0121\u0120\u003b\u0120\u004b\u0151\u00da\u0120\u00da\u00ee\u0120\u00ee\u004b\u00ee\u0121\u0125\u0121\u00ee\u0125\u00ee\u00c9\u0125\u0165\u004b\u00ee\u0121\u0125\u0165\u00c9\u0125\u0056\u00c9\u00ee\u015f\u00d2\u0106\u0059\u015f\u005e\u0121\u005e\u003b\u00d2\u00da\u0120\u00d2\u003b\u004b\u00ee\u005e\u00ee\u0121\u0125\u00d2\u0121\u0125\u00d2\u00c9\u00ee\u0120\u004b\u0121\u00d2\u0125\u00ee\u0121\u00c9\u0125\u00ee\u0121\u0125\u00d2\u00c9\u015f\u0165\u0106\u011f\u00c9\u0125\u005e\u004b\u005e\u0120\u00d2\u00da\u0120\u00ee\u003b\u004b\u005e\u00ee\u0121\u00d2\u0125\u0165\u00c9\u0125\u0120\u005e\u0125\u00d2\u0121\u0125\u0111\u00c9\u0125\u015f\u0165\u0106\u011f\u015f\u00c9\u0125\u0121\u00ee\u003b\u00d2\u00da\u00ee\u0120\u00ee\u003b\u004b\u005e\u00ee\u0121\u00ee\u0125\u0121\u0125\u00ee\u00c9\u00d2\u003b\u0125\u0121\u0125\u0110\u00c9\u00ee\u015f\u0105\u0106\u00ca\u0060\u0106\u00e0\u015f\u00ee\u00c9\u00ee\u0121\u00ee\u004b\u00ee\u0120\u00da\u00ee\u0120\u003b\u005e\u004b\u005e\u0121\u00d2\u0125\u00ee\u00c9\u00e0\u004b\u0125\u00ee\u0121\u00ee\u0125\u0056\u005e\u00c9\u00ee\u015f\u0105\u0106\u0056\u0060\u0106\u0105\u015f\u00d2\u00c9\u00ee\u0125\u0121\u003b\u004b\u0120\u00e0\u003b\u005e\u0121\u005e\u0121\u0125\u0165\u00c9\u005e\u0120\u0121\u0125\u0105\u0121\u00ee\u0125\u0165\u00c9\u015f\u00e0\u0106\u0111\u0060\u00ee\u0106\u0165\u015f\u00e0\u00c9\u00ee\u0121\u005e\u003b\u00d2\u0120\u00d2\u004b\u0121\u00ee\u0125\u0105\u00c9\u004b\u0121\u00ee\u00c9\u00e0\u0125\u00d2\u0121\u0125\u0121\u005e\u00e0\u0125\u015f\u00d2\u0106\u00ca\u0060\u0106\u0165\u015f\u0165\u00c9\u0121\u004b\u00ee\u003b\u00ee\u0120\u00ee\u00da\u003b\u005e\u0121\u00d2\u0125\u00d2\u00c9\u0125\u005e\u004b\u00c9\u015f\u00ee\u00c9\u00ee\u0125\u0121\u00d2\u005e\u003b\u00da\u003b\u00d2\u0121\u0125\u00c9\u015f\u0165\u0106\u00ca\u015f\u0106\u015f\u0105\u00c9\u0125\u005e\u0120\u003b\u0120\u00d2\u003b\u005e\u00ee\u0121\u0125\u00d2\u00c9\u0125\u00ee\u005e\u0125\u015f\u00ee\u00c9\u00d2\u0125\u0121\u00ee\u005e\u0120\u004b\u0120\u0151\u00da\u0120\u004b\u00ee\u0125\u015f\u0165\u0106\u0056\u015f\u0056\u00c9\u00ee\u0125\u005e\u00d2\u004b\u0120\u00ee\u003b\u00ee\u0120\u003b\u005e\u0121\u0125\u0105\u005e\u015f\u00c9\u015f\u00c9\u015f\u00ee\u00c9\u00ee\u0121\u0120\u005e\u00da\u0151\u00e0\u00da\u003b\u005e\u015f\u0165\u0106\u0056\u015f\u0105\u0125\u003b\u00da\u00d2\u0120\u00ee\u003b\u00ee\u00da\u003b\u0120\u00ee\u003b\u004b\u005e\u0121\u0125\u00c9\u00e0\u005e\u015f\u00c9\u00ee\u015f\u0165\u005e\u00ee\u003b\u0151\u00e0\u005e\u0151\u003b\u00ee\u015f\u0165\u0106\u0105\u015f\u0165\u00c9\u0121\u00da\u00e0\u0151\u00ee\u00da\u0120\u003b\u00ee\u0120\u00da\u0120\u003b\u004b\u005e\u0121\u0125\u015f\u00c9\u00ee\u0125\u004b\u015f\u00c9\u00ee\u015f\u00d2\u0106\u015f\u003b\u0125\u0151\u00ee\u00da\u0151\u00d2\u0120\u003b\u00ee\u00c9\u015f\u0165\u0106\u0165\u015f\u0165\u0121\u00da\u0120\u00da\u0151\u00ee\u00da\u003b\u00da\u0120\u00ee\u003b\u0120\u00da\u00ee\u0120\u003b\u005e\u0121\u0125\u00c9\u00d2\u004b\u00ee\u015f\u00c9\u00ee\u015f\u00d2\u0106\u00ee\u0121\u00ee\u00da\u0151\u0120\u0151\u00d2\u00da\u005e\u0120\u015f\u0111\u0106\u00ee\u015f\u0165\u00c9\u0120\u004b\u00da\u0151\u00e0\u00da\u005e\u00da\u003b\u00ee\u0120\u00da\u00ee\u0120\u003b\u005e\u0121\u0125\u00c9\u00ee\u005e\u004b\u00ee\u00c9\u00d2\u015f\u00e0\u0106\u015f\u005e\u003b\u0151\u00e0\u00da\u004b\u0121\u003b\u00c9\u015f\u011f\u0125\u004b\u003b\u0151\u00d2\u0121\u0151\u00ee\u003b\u00ee\u0120\u00d2\u00da\u0120\u00da\u0120\u00da\u0120\u005e\u0125\u0121\u004b\u00d2\u00c9\u00e0\u015f\u00d2\u0106\u00ee\u015f\u005e\u003b\u00da\u00ee\u003b\u004b\u0121\u005e\u004b\u00c9\u015f\u0059\u00c9\u0121\u005e\u004b\u00da\u00ee\u0151\u00d2\u00da\u00ee\u0125\u0120\u004b\u0120\u00da\u0151\u00da\u00e0\u0120\u004b\u005e\u004b\u00d2\u00c9\u00e0\u015f\u00d2\u0106\u00d2\u015f\u00ee\u00c9\u0121\u00d2\u0125\u004b\u00c9\u015f\u0065\u00c9\u00ee\u015f\u00c9\u0121\u004b\u005e\u003b\u0151\u0165\u0120\u0125\u00da\u005e\u00ee\u004b\u0120\u0151\u00ee\u00da\u0120\u00d2\u004b\u005e\u0125\u00ee\u00c9\u00e0\u015f\u00d2\u0106\u0105\u015f\u00ee\u00c9\u00ee\u015f\u014b\u0125\u0121\u004b\u0121\u004b\u0151\u0165\u004b\u005e\u0120\u0121\u005e\u0120\u003b\u00ee\u00da\u0165\u003b\u0121\u00c9\u0056\u015f\u0165\u0106\u00e0\u015f\u0111\u00c9\u015f\u00ee\u00c9\u00e0\u015f\u00ee\u00c9\u00e0\u0120\u0125\u005e\u004b\u0120\u00da\u00ee\u003b\u005e\u0120\u00c9\u0125\u0121\u003b\u0120\u00d2\u0151\u00ee\u0120\u00da\u0120\u004b\u0125\u00c9\u0111\u015f\u00e0\u0106\u00ee\u015f\u0165\u00c9\u014b\u015f\u00c9\u00ee\u015f\u00ee\u00c9\u0125\u00ee\u00c9\u015f\u00d2\u0125\u005e\u00ee\u004b\u003b\u0120\u00ee\u00da\u00d2\u0120\u003b\u0125\u00c9\u00e0\u0125\u00c9\u00e0\u015f\u0110\u00c9\u0119\u015f\u0105\u0106\u0105\u015f\u00c9\u0125\u004b\u00ee\u0120\u00da\u003b\u00da\u0151\u00da\u0120\u00ee\u0121\u00c9\u0125\u0165\u00c9\u00ee\u015f\u00c9\u00ee\u015f\u0111\u00c9\u0125\u00ee\u00c9\u00e0\u015f\u00d2\u00c9\u0165\u015f\u0105\u0106\u0056\u015f\u0125\u0121\u00ee\u003b\u005e\u004b\u0120\u00da\u00ee\u0120\u00ee\u004b\u00c9\u0125\u0165\u00c9\u0056\u015f\u00c9\u015f\u00d2\u0125\u0121\u0125\u00ee\u00c9\u0165\u015f\u00ee\u00c9\u00ee\u0125\u00ee\u00c9\u00ee\u015f\u0105\u0106\u015f\u0106\u00ee\u015f\u00e0\u00c9\u0125\u0121\u0125\u0121\u0120\u00da\u00ee\u0120\u003b\u004b\u00c9\u0125\u0165\u00c9\u0065\u015f\u00c9\u0125\u005e\u00ee\u004b\u0125\u00c9\u0056\u0125\u00ee\u0121\u00c9\u015f\u011f\u00c9\u00e0\u0125\u004b\u0120\u00da\u00ee\u003b\u004b\u0125\u0105\u00c9\u0125\u00c9\u00ca\u015f\u00d2\u00c9\u0125\u0121\u005e\u00c9\u00e0\u0125\u003b\u00ee\u004b\u005e\u0121\u00c9\u00ee\u015f\u00d2\u00c9\u00ee\u015f\u00c9\u015f\u00d2\u00c9\u015f\u00ee\u00c9\u0165\u0121\u0120\u00da\u00ee\u003b\u00ee\u0125\u011f\u00c9\u00d2\u015f\u00d2\u00c9\u00ee\u0125\u0165\u00c9\u00ee\u005e\u00ee\u0121\u00c9\u015f\u00ee\u00c9\u015f\u00d2\u00c9\u00e0\u015f\u00c9\u0165\u015f\u00c9\u0165\u005e\u003b\u0120\u003b\u004b\u0121\u0125\u00d2\u0121\u0125\u0110\u00c9\u0056\u0125\u00ca\u00c9\u015f\u0105\u00c9\u00ca\u0125\u00ee\u00c9\u0105\u0125\u005e\u003b\u00ee\u004b\u00c9\u0125\u00ee\u0121\u0056\u0125\u0121\u0125\u0105\u00c9\u00e0\u0125\u00d2\u0121\u0125\u00d2\u00c9\u00e0\u015f\u00d2\u00c9\u015f\u00c9\u00ca\u0125\u0121\u0125\u00c9\u00d2\u015f\u00c9\u00ee\u0125\u004b\u003b\u0121\u00c9\u0125\u00ee\u0121\u006b\u0125\u00d2\u00c9\u0125\u0165\u0121\u00d2\u0125\u00c9\u0125\u00c9\u00ca\u0125\u00ee\u00c9\u0125\u00c9\u00e0\u0125\u0121\u00ee\u0125\u00c9\u00ee\u015f\u00c9\u00ee\u0125\u00ee\u0121\u0125\u015f\u0125\u0121\u0111\u004b\u005e\u00d2\u0121\u00ee\u0125\u0121\u0125\u00d2\u0121\u0125\u0121\u00ee\u005e\u0125\u0056\u00c9\u00ee\u0125\u00c9\u00ee\u0125\u00d2\u00c9\u0125\u00c9\u0125\u00c9\u00ee\u0125\u0121\u00ee\u0125\u00c9\u0165\u0125\u00ee\u0121\u00c9\u015f\u0121\u0105\u005e\u00d2\u004b\u00e0\u005e\u0121\u00ca\u005e\u00ee\u0121\u0125\u00ee\u0121\u0125\u0165\u00c9\u0125\u0165\u0121\u0125\u0056\u0121\u0125\u00c9\u00d2\u015f\u00d2\u00c9\u00d2\u015f\u0121\u0105\u005e\u0121\u005e\u00ee\u004b\u0111\u005e\u00ee\u004b\u005e\u0121\u005e\u00d2\u0121\u00e0\u0125\u0121\u00d2\u0125\u00d2\u0121\u0056\u0125\u00e0\u0121\u0125\u00ee\u00c9\u00ee\u015f\u0056\u0121\u0111\u005e\u0111\u004b\u0065\u005e\u004b\u005e\u00e0\u0121\u00e0\u005e\u00d2\u0121\u005e\u0121\u005e\u0121\u00d2\u0125\u00d2\u00c9\u00d2\u015f\u0056\u0121\u00ca\u005e\u00ee\u0121\u005e\u00ee\u0121\u005e\u0165\u0121\u005e\u0056\u004b\u005e\u004b\u00e0\u005e\u004b\u0165\u005e\u00d2\u0121\u00d2\u0125\u0121\u0125\u00d2\u00c9\u00ee\u015f\u0056\u0121\u00ed\u005e\u0065\u004b\u0165\u005e\u00e0\u0121\u00e0\u0125\u00ee\u00c9\u00e0\u015f\u0165\u0106\u0121\u003d\u005e\u0056\u0121\u005e\u00d2\u004b\u005e\u004b\u005e\u00d2\u0121\u00d2\u0125\u0121\u00ee\u0125\u00c9\u0165\u015f\u00e0\u0106\u0121\u0135\u005e\u00ee\u0121\u00ee\u005e\u00ee\u004b\u00ee\u005e\u00e0\u0121\u00d2\u0125\u0121\u00d2\u0125\u00c9\u00d2\u015f\u00e0\u0106\u00ee\u0121\u003e\u005e\u00ca\u0121\u0105\u0125\u00ee\u00c9\u00d2\u015f\u0165\u0106\u0121\u0074\u005e\u0121\u005e\u0111\u0121\u0165\u0125\u0121\u0125\u00d2\u00c9\u00d2\u015f\u00d2\u0106\u00ee\u0121\u00d2\u0125\u00d2\u0121\u003d\u005e\u0110\u0121\u0056\u0125\u00d2\u00c9\u00d2\u015f\u00ee\u0106\u00d2\u0121\u00e0\u0125\u00d2\u0121\u0125\u0121\u003c\u005e\u0065\u0121\u005e\u0121\u0056\u0125\u00d2\u00c9\u00d2\u015f\u00ee\u0106\u00d2\u0121\u0105\u0125\u00d2\u0121\u0059\u005e\u003c\u0121\u0165\u0125\u00d2\u00c9\u0165\u015f\u00d2\u0106\u00ee\u0121\u0111\u0125\u00ee\u0121\u0065\u005e\u016c\u0121\u00e0\u0125\u00e0\u00c9\u00e0\u015f\u00d2\u0106\u00d2\u0121\u016c\u005e\u0110\u004b\u005e\u00ca\u0121\u00d2\u0125\u0165\u00c9\u0165\u015f\u00d2\u0106\u00d2\u0121\u016c\u005e\u010f\u0121\u00d2\u0125\u0056\u00c9\u0165\u015f\u00ee\u0106\u00e0\u0125\u0121\u0023\u005e\u0119\u0121\u00d2\u0125\u0105\u00c9\u0056\u015f\u00ee\u0106\u00e0\u0125\u00ee\u0121\u0057\u005e\u00ca\u0121\u0105\u0125\u0165\u00c9\u0111\u015f\u00ee\u0106\u015f\u0106\u00d2\u0125\u00d2\u0121\u0103\u0125\u0165\u00c9\u0111\u015f\u00d2\u0106\u0165\u0125\u00d2\u0121\u0159\u0125\u0056\u00c9\u0105\u015f\u00e0\u0106\u0165\u0125\u00e0\u0121\u0159\u0125\u0105\u00c9\u0105\u015f\u00d2\u0106\u0105\u00da\u003b\u00ee\u004b\u005e\u00ca\u00da\u0120\u00da\u0165\u0120\u00d2\u00da\u00d2\u0120\u00da\u00d2\u0120\u00d2\u00da\u00ee\u0120\u00e0\u00da\u0120\u00da\u00ee\u0120\u00da\u0120\u0105\u0121\u005e\u0165\u004b\u00d2\u0120\u003b\u00d2\u004b\u005e\u00ee\u0121\u005e\u0121\u005e\u00ee\u004b\u00ee\u0120\u00da\u0059\u0120\u00da\u0120\u00e0\u00da\u00ee\u0120\u00da\u00d2\u0120\u00da\u0120\u00ee\u00da\u00d2\u0120\u00d2\u005e\u004b\u00ee\u005e\u0165\u004b\u00ee\u0120\u003b\u00ee\u004b\u00ee\u005e\u00d2\u0121\u005e\u00d2\u004b\u00ee\u0120\u00da\u00e0\u0120\u00da\u00ee\u0120\u00da\u0165\u0120\u00da\u0120\u0056\u00da\u0120\u00ee\u00da\u0120\u00da\u00d2\u0120\u00ee\u00da\u0120\u004b\u003b\u00ee\u005e\u0105\u004b\u00ee\u0120\u003b\u00ee\u004b\u005e\u0111\u004b\u005e\u004b\u003b\u00da\u00d2\u0120\u00da\u00ee\u0120\u00da\u0165\u0120\u00da\u0120\u00d2\u00da\u0120\u00ca\u00da\u0120\u00ee\u00da\u0120\u003b\u0120\u003b\u004b\u005e\u0165\u004b\u00d2\u003b\u00d2\u004b\u005e\u00d2\u0121\u005e\u00e0\u004b\u003b\u004b\u00ee\u0120\u00e0\u00da\u0120\u00da\u00e0\u0120\u00da\u00e0\u0120\u014b\u003b\u0120\u004b\u005e\u00ee\u0121\u00ee\u005e\u00d2\u004b\u00d2\u0120\u004b\u003b\u004b\u005e\u00d2\u0121\u00d2\u005e\u0056\u003b\u0120\u003b\u0120\u003b\u0120\u00da\u0120\u00ee\u00da\u0120\u00da\u0120\u00da\u00d2\u0120\u00ee\u00da\u0120\u00d2\u003b\u0120\u0111\u003b\u00ee\u004b\u005e\u00e0\u004b\u005e\u004b\u00ee\u005e\u0120\u004b\u00ee\u003b\u004b\u005e\u00ee\u0121\u005e\u00e0\u0121\u005e\u00ee\u0121\u0125\u0121\u00ee\u005e\u00ee\u0125\u0121\u005e\u004b\u003b\u004b\u00ee\u0120\u00ee\u00da\u0120\u00d2\u003b\u00da\u0120\u0056\u003b\u0120\u00e0\u003b\u004b\u005e\u00d2\u0121\u005e\u00d2\u004b\u00ee\u005e\u00da\u003b\u005e\u003b\u004b\u005e\u00e0\u0121\u005e\u00ee\u0121\u00d2\u0125\u0056\u00c9\u0125\u00e0\u0121\u0125\u0121\u004b\u003b\u005e\u00ee\u004b\u003b\u00d2\u0120\u00da\u0120\u00e0\u003b\u0120\u00da\u003b\u005e\u0056\u0121\u005e\u004b\u005e\u00ee\u0120\u003b\u005e\u004b\u003b\u004b\u005e\u00ee\u0121\u00d2\u005e\u0121\u00ee\u0125\u0121\u0125\u0056\u00c9\u0111\u0125\u00ee\u0121\u004b\u003b\u00ee\u0120\u00ee\u00da\u00ee\u0151\u00da\u00e0\u0120\u003b\u004b\u00ee\u005e\u0110\u00da\u003b\u004b\u005e\u004b\u00ee\u005e\u0121\u0110\u0125\u0121\u0125\u0121\u00ee\u0125\u00c9\u0110\u0121\u0120\u00ee\u003b\u0120\u004b\u00da\u00e0\u0151\u00ee\u00da\u0120\u004b\u00ee\u005e\u0165\u004b\u00ee\u005e\u00e0\u003b\u00ee\u004b\u005e\u00ee\u0121\u0065\u005e\u0121\u005e\u0125\u00ee\u00c9\u0059\u004b\u00da\u0120\u00da\u003b\u0151\u00da\u00d2\u0151\u00da\u00ee\u0120\u003b\u004b\u005e\u00e0\u0121\u00ee\u005e\u0165\u0120\u003b\u005e\u00ee\u0121\u00ee\u005e\u0121\u0110\u0125\u00ee\u00c9\u0056\u015f\u00c9\u00e0\u015f\u00ee\u00c9\u00ee\u004b\u005e\u004b\u0120\u003b\u0120\u0151\u00da\u00e0\u0120\u003b\u00ee\u004b\u005e\u00e0\u004b\u005e\u00d2\u0121\u00ee\u0151\u0120\u004b\u005e\u00ee\u0121\u00ee\u005e\u0121\u00d2\u005e\u0121\u00d2\u0125\u00d2\u00c9\u0056\u015f\u00c9\u00ee\u015f\u0165\u00c9\u00ee\u0125\u0121\u004b\u003b\u004b\u00da\u0120\u00ee\u0151\u00da\u00ee\u0120\u003b\u00ee\u004b\u00ee\u005e\u0056\u0121\u00ee\u0151\u003b\u005e\u0121\u005e\u00ee\u0121\u00ee\u005e\u0121\u005e\u00d2\u0121\u00d2\u00c9\u0111\u015f\u0110\u00c9\u00ee\u0125\u0121\u005e\u00ee\u0120\u00d2\u0151\u00ee\u00da\u00ee\u0120\u003b\u00ee\u004b\u00d2\u005e\u004b\u005e\u00ee\u0121\u00d2\u0120\u005e\u004b\u005e\u0121\u0165\u005e\u00e0\u0121\u0125\u00d2\u00c9\u0105\u015f\u00c9\u015f\u0111\u00c9\u00d2\u0125\u0121\u0125\u005e\u00ee\u003b\u00ee\u00da\u0151\u00da\u00ee\u0120\u003b\u00ee\u004b\u00e0\u005e\u00ee\u0121\u005e\u00ee\u0121\u0120\u005e\u00d2\u004b\u0121\u00ee\u005e\u00d2\u0121\u00ee\u004b\u0121\u0125\u00ee\u00c9\u0125\u00c9\u00e0\u015f\u0065\u00c9\u00d2\u0125\u00e0\u0121\u005e\u0120\u003b\u00da\u00e0\u0120\u004b\u00e0\u005e\u0165\u0121\u003b\u00da\u004b\u0121\u005e\u00ee\u0121\u00d2\u005e\u004b\u005e\u0121\u00ee\u005e\u00ee\u0125\u00ee\u00c9\u0125\u00c9\u0105\u015f\u0056\u00c9\u0105\u0125\u00ee\u0121\u005e\u004b\u0120\u00d2\u00da\u00d2\u0120\u004b\u00ee\u005e\u0105\u0121\u0120\u004b\u00ee\u0121\u0165\u005e\u00ee\u004b\u005e\u004b\u003b\u004b\u003b\u00ee\u005e\u0125\u00ee\u00c9\u0105\u015f\u0056\u00c9\u0165\u0125\u00d2\u0121\u005e\u003b\u00ee\u0120\u00ee\u00da\u00d2\u0120\u004b\u00e0\u005e\u0165\u0120\u00ee\u0125\u00e0\u0121\u005e\u004b\u00d2\u003b\u0120\u0151\u00da\u00d2\u004b\u005e\u0125\u00ee\u00c9\u0165\u015f\u0105\u00c9\u0165\u0125\u00c9\u00d2\u0125\u00ee\u0121\u004b\u00da\u0120\u00da\u00d2\u0120\u003b\u00ee\u004b\u005e\u0105\u003b\u0121\u0125\u00e0\u0121\u00ee\u005e\u004b\u003b\u00da\u003b\u00da\u0151\u00ee\u00da\u003b\u0120\u005e\u0125\u00e0\u00c9\u00ee\u015f\u0165\u00c9\u00d2\u0125\u00c9\u00ee\u0125\u00e0\u0121\u004b\u00d2\u003b\u00da\u00ee\u0120\u00ee\u00da\u0120\u003b\u004b\u00ee\u005e\u0165\u003b\u0125\u0056\u0121\u005e\u0151\u004b\u0151\u0105\u0120\u003b\u0125\u00e0\u00c9\u00d2\u015f\u00c9\u015f\u00c9\u00ee\u0125\u00e0\u00c9\u0125\u0121\u00da\u0151\u00d2\u00da\u00ee\u0120\u00ee\u0151\u0120\u00ee\u00da\u0120\u00ee\u003b\u004b\u00ee\u0121\u00e0\u003b\u0125\u0111\u003b\u00ee\u0120\u0151\u00e0\u005e\u0151\u00da\u00ee\u0125\u0165\u00c9\u0105\u0125\u0105\u004b\u0151\u0056\u00da\u0120\u00ee\u00da\u00d2\u0120\u00ee\u004b\u00ee\u005e\u0125\u0121\u00ee\u005e\u0120\u0125\u0105\u00c9\u0125\u00da\u005e\u0151\u00ee\u00da\u0151\u00d2\u0120\u00ee\u00da\u0121\u0125\u00e0\u00c9\u0105\u0125\u0165\u005e\u0151\u00da\u0151\u00d2\u00da\u0120\u0151\u00da\u0120\u00ee\u00da\u0151\u00ee\u00da\u0120\u003b\u004b\u0121\u00e0\u0120\u00ee\u0125\u0165\u00c9\u00d2\u004b\u00ee\u0151\u00ee\u0120\u0151\u00e0\u003b\u0151\u0125\u0165\u00c9\u0105\u0125\u00e0\u0121\u0151\u003b\u0151\u0105\u004b\u0151\u0120\u00ee\u00da\u0151\u00da\u00ee\u0120\u003b\u004b\u0121\u00d2\u004b\u003b\u0120\u0125\u0165\u00c9\u00d2\u0125\u003b\u0120\u0151\u0165\u003b\u004b\u00da\u0121\u0125\u011f\u005e\u003b\u00ee\u0151\u00d2\u0121\u0151\u00ee\u0120\u00da\u00e0\u0151\u00da\u0151\u00da\u0151\u00da\u004b\u005e\u004b\u0120\u00d2\u0125\u0165\u00c9\u00e0\u0125\u003b\u0120\u0151\u00da\u0120\u003b\u004b\u003b\u0120\u0121\u0125\u011f\u004b\u003b\u00ee\u00da\u0151\u00e0\u00da\u0151\u004b\u00da\u003b\u00da\u0151\u0165\u00da\u00ee\u003b\u004b\u003b\u00ee\u0120\u0125\u0105\u00c9\u0105\u0125\u005e\u00e0\u0120\u0121\u0125\u011f\u0121\u003b\u0120\u003b\u0120\u0151\u0165\u00da\u005e\u0151\u004b\u00ee\u003b\u00da\u0151\u00d2\u00da\u00d2\u003b\u004b\u005e\u0121\u0125\u0121\u0125\u00e0\u00c9\u00ca\u0125\u0121\u0125\u0111\u0121\u00ee\u0125\u0105\u005e\u004b\u0120\u004b\u003b\u0151\u0165\u003b\u00ee\u00da\u005e\u003b\u00da\u0120\u00ee\u00da\u0151\u00ee\u00da\u0151\u0120\u005e\u0121\u0165\u0125\u0165\u00c9\u0056\u0125\u0111\u0121\u0105\u0125\u00ee\u0121\u00e0\u0151\u005e\u004b\u003b\u00da\u0151\u00da\u0120\u004b\u0151\u0121\u005e\u004b\u0120\u00da\u00ee\u0120\u0151\u00ee\u00da\u00d2\u003b\u0121\u0111\u0125\u00e0\u00c9\u00e0\u0125\u0056\u0121\u00ca\u0125\u0121\u0125\u0121\u0125\u0121\u00ee\u0125\u00d2\u0121\u00d2\u00c9\u00ee\u0125\u005e\u004b\u00ee\u003b\u00ee\u0120\u00da\u0165\u0120\u0121\u00ca\u0125\u0059\u0121\u0165\u005e\u0121\u0165\u0125\u0056\u00c9\u0111\u0121\u00ee\u003b\u00ee\u0120\u0151\u0120\u00da\u0151\u00da\u00d2\u004b\u0121\u0111\u0125\u0065\u0121\u005e\u0165\u0121\u00e0\u005e\u00d2\u0121\u00ee\u0125\u00e0\u00c9\u0056\u015f\u00c9\u0125\u0121\u005e\u00ee\u003b\u004b\u00ee\u0120\u00da\u0151\u00da\u00ee\u003b\u0125\u0121\u0105\u0125\u0065\u005e\u004b\u00d2\u005e\u0165\u0121\u00ee\u005e\u00e0\u0121\u00ee\u0125\u00e0\u00c9\u0110\u0125\u0121\u005e\u0121\u005e\u00da\u0151\u00ee\u00da\u00ee\u003b\u0121\u00d2\u005e\u00ee\u0121\u0056\u0125\u0105\u0121\u004b\u003b\u0120\u00da\u004b\u005e\u0056\u004b\u005e\u004b\u0121\u0125\u0056\u00c9\u0105\u0125\u0165\u0121\u004b\u00da\u0151\u00da\u0120\u00ee\u0121\u00ee\u005e\u0121\u0110\u0125\u0056\u005e\u004b\u003b\u00da\u004b\u00d2\u005e\u004b\u0151\u00ee\u00da\u0120\u003b\u0121\u0125\u002e\u005e\u00da\u0151\u00ee\u0120\u00ee\u0121\u005e\u00d2\u0121\u005e\u0121\u0110\u0125\u00e0\u0121\u005e\u004b\u0056\u0120\u003b\u004b\u0121\u00ee\u0125\u006b\u0121\u00ee\u0125\u0056\u004b\u003b\u00da\u0120\u003b\u005e\u0105\u0121\u005e\u00e0\u0121\u00d2\u005e\u0121\u0056\u004b\u003b\u004b\u003b\u004b\u00e0\u005e\u0125\u0111\u0121\u0125\u0121\u0125\u00e0\u0121\u005e\u0121\u0125\u0105\u0121\u004b\u0120\u00ee\u003b\u0121\u005e\u006b\u0121\u00ee\u005e\u00ee\u0121\u005e\u0121\u00ee\u005e\u00ee\u004b\u003b\u00d2\u004b\u00ee\u005e\u00ee\u0121\u0125\u0111\u0121\u0125\u0121\u0125\u0121\u00ee\u0125\u005e\u00ee\u0121\u0125\u0105\u0121\u004b\u0120\u005e\u0125\u005e\u0056\u004b\u00e0\u005e\u0165\u0121\u005e\u0165\u004b\u003b\u00d2\u004b\u005e\u00ee\u0121\u011f\u0125\u00ee\u0121\u00ee\u005e\u00ee\u0121\u0125\u0165\u0121\u00ee\u005e\u0121\u0125\u005e\u0165\u004b\u00e0\u003b\u00d2\u004b\u00d2\u005e\u004b\u005e\u00ee\u004b\u00e0\u003b\u0120\u004b\u00e0\u005e\u00d2\u0121\u0119\u005e\u00d2\u0121\u0125\u00e0\u0121\u00d2\u0125\u00c9\u005e\u0165\u004b\u00e0\u0120\u00e0\u003b\u004b\u0111\u003b\u0120\u00ee\u004b\u00e0\u005e\u0165\u0121\u005e\u0056\u0121\u00d2\u005e\u0121\u00ee\u005e\u00ee\u0121\u0125\u00e0\u00c9\u0125\u00d2\u00c9\u005e\u0165\u004b\u00e0\u003b\u0120\u0111\u003b\u00ee\u0120\u00ee\u003b\u0120\u00ee\u003b\u00ee\u004b\u003b\u004b\u005e\u004b\u00d2\u005e\u00d2\u004b\u00ee\u005e\u0105\u0121\u005e\u0121\u005e\u00ee\u0121\u00ee\u0125\u00c9\u0056\u005e\u0105\u004b\u00e0\u003b\u0105\u0120\u0059\u003b\u00e0\u004b\u006b\u005e\u00d2\u0121\u00d2\u0125\u00ee\u00c9\u0056\u005e\u0105\u004b\u0105\u003b\u00ee\u004b\u003b\u0059\u0120\u003b\u0120\u0111\u003b\u00ee\u004b\u00d2\u005e\u0165\u0121\u00d2\u0125\u00e0\u00c9\u0165\u005e\u0056\u004b\u0048\u003b\u011f\u0120\u003b\u00ee\u004b\u00d2\u005e\u00e0\u0121\u00ee\u0125\u0165\u00c9\u0165\u005e\u0056\u004b\u002e\u003b\u0056\u004b\u003b\u004b\u003b\u00ee\u004b\u003b\u004b\u003b\u004b\u00d2\u005e\u00e0\u0121\u0125\u0165\u00c9\u0165\u005e\u0111\u004b\u014d\u003b\u00d2\u004b\u00e0\u005e\u0105\u0121\u0125\u00e0\u00c9\u00e0\u015f\u005e\u0110\u004b\u006b\u005e\u004b\u0119\u003b\u004b\u00e0\u005e\u0105\u0121\u00ee\u0125\u00e0\u00c9\u0165\u005e\u006b\u004b\u0048\u005e\u004b\u0059\u005e\u0105\u0121\u00d2\u0125\u00d2\u00c9\u00e0\u015f\u005e\u0059\u004b\u011f\u005e\u00ee\u004b\u0059\u005e\u0056\u0121\u00d2\u0125\u00d2\u00c9\u00ee\u015f\u00d2\u005e\u0059\u004b\u0135\u005e\u00e0\u0121\u00e0\u0125\u00d2\u00c9\u00ee\u015f\u00d2\u005e\u010f\u004b\u005e\u004b\u0023\u005e\u00e0\u0121\u0165\u0125\u00e0\u00c9\u00d2\u015f\u00ee\u005e\u010f\u004b\u006b\u003b\u004b\u0065\u005e\u00e0\u0121\u00e0\u0125\u0165\u00c9\u00d2\u015f\u00ee\u005e\u002e\u004b\u0065\u003b\u00d2\u004b\u0111\u005e\u0165\u0121\u00e0\u0125\u00e0\u00c9\u00d2\u015f\u00d2\u005e\u00ee\u004b\u005e\u010f\u004b\u0111\u003b\u00e0\u004b\u0105\u005e\u00d2\u0121\u0056\u0125\u0165\u00c9\u00d2\u015f\u00d2\u005e\u00d2\u004b\u005e\u010f\u004b\u0110\u003b\u004b\u0165\u005e\u00d2\u0121\u0105\u0125\u0056\u00c9\u00ee\u015f\u00e0\u005e\u00ed\u004b\u0110\u005e\u0105\u0121\u0105\u0125\u0165\u00c9\u0125\u00c9\u00d2\u015f\u00e0\u005e\u0144\u0121\u0165\u0125\u0111\u00c9\u00d2\u015f\u0165\u005e\u0034\u0121\u0056\u0125\u0056\u00c9\u00e0\u015f\u00e0\u005e\u0144\u0121\u0105\u0125\u0056\u00c9\u00e0\u015f\u00e0\u00ee\u0120\u003b\u004b\u005e\u004b\u00e0\u005e\u00ee\u004b\u005e\u00da\u0120\u00da\u00ee\u0151\u00da\u0059\u0120\u00da\u0111\u0120\u00da\u0056\u0120\u00d2\u0121\u004b\u0111\u0120\u003b\u00d2\u004b\u00ee\u005e\u0165\u004b\u00d2\u00da\u00d2\u0151\u00da\u0056\u0151\u00da\u0165\u0120\u00ee\u00da\u0056\u0120\u00da\u0105\u0120\u00d2\u005e\u004b\u00d2\u005e\u004b\u0165\u0120\u003b\u00ee\u004b\u00d2\u005e\u0165\u004b\u00d2\u0120\u00da\u0151\u00ee\u00da\u014b\u0120\u00da\u00d2\u0120\u00da\u0056\u0120\u00da\u0120\u004b\u003b\u00ee\u004b\u005e\u00d2\u004b\u00e0\u0120\u003b\u00ee\u004b\u00d2\u005e\u0105\u004b\u00d2\u0120\u00da\u0105\u0120\u00da\u014b\u0120\u00da\u0111\u003b\u0120\u003b\u004b\u00ee\u005e\u004b\u0105\u003b\u00d2\u004b\u00ee\u005e\u0056\u004b\u003b\u004b\u00ee\u00da\u00d2\u0120\u00da\u010f\u0120\u00d2\u00da\u00e0\u0120\u00da\u003b\u0120\u003b\u004b\u00ee\u005e\u00e0\u004b\u00e0\u0120\u003b\u0120\u003b\u005e\u00d2\u0121\u00d2\u005e\u00ee\u004b\u00e0\u005e\u0120\u00ee\u003b\u0120\u003b\u0120\u00da\u0120\u00da\u0065\u0120\u00da\u0120\u003b\u0120\u00da\u00d2\u0120\u0165\u003b\u004b\u0110\u0120\u004b\u00ee\u003b\u00ee\u004b\u00ee\u005e\u004b\u005e\u00e0\u004b\u005e\u0121\u00e0\u005e\u00ee\u0121\u00ee\u005e\u004b\u003b\u004b\u00ee\u0120\u00da\u00d2\u0120\u00da\u0120\u00da\u0120\u00da\u0120\u0105\u00da\u0120\u00ee\u00da\u003b\u00ee\u005e\u0056\u004b\u00d2\u00da\u003b\u004b\u003b\u00ee\u004b\u005e\u004b\u005e\u00e0\u0121\u00e0\u0125\u0065\u0121\u0125\u0121\u004b\u003b\u005e\u004b\u003b\u0120\u00d2\u00da\u0165\u0120\u00d2\u00da\u0120\u004b\u005e\u0056\u004b\u00e0\u00da\u003b\u004b\u00ee\u003b\u004b\u00ee\u005e\u0121\u00d2\u005e\u0121\u00e0\u0125\u00ee\u0121\u0125\u00e0\u00c9\u00e0\u0125\u00d2\u00c9\u0125\u00ee\u005e\u004b\u0120\u003b\u00da\u00e0\u0151\u00da\u0151\u00da\u00ee\u0120\u003b\u004b\u00ee\u005e\u0056\u004b\u00ee\u005e\u00da\u0120\u003b\u005e\u003b\u004b\u00ee\u0121\u0110\u0125\u0121\u0125\u0121\u005e\u0125\u00c9\u0165\u0125\u00c9\u00d2\u0125\u0121\u0120\u00da\u003b\u0120\u004b\u00da\u00e0\u0151\u00d2\u00da\u004b\u00e0\u005e\u00d2\u004b\u00d2\u005e\u00d2\u0120\u003b\u004b\u005e\u00ee\u0121\u0110\u005e\u00ee\u0121\u005e\u0125\u00ee\u00c9\u006b\u0125\u004b\u00da\u0120\u00da\u003b\u0151\u00ee\u00da\u0151\u00e0\u0120\u003b\u004b\u00e0\u005e\u00ee\u0121\u005e\u004b\u00ee\u005e\u00ee\u0120\u00ee\u005e\u00ee\u0121\u00ee\u005e\u0121\u0105\u005e\u00d2\u0121\u0125\u00e0\u00c9\u0059\u0125\u003b\u004b\u00ee\u0120\u00d2\u0151\u00da\u0151\u00da\u00ee\u0120\u00ee\u003b\u00ee\u004b\u005e\u00ee\u004b\u0165\u005e\u00ee\u0151\u0120\u004b\u005e\u004b\u005e\u0121\u005e\u0121\u00ee\u005e\u00d2\u0121\u005e\u0121\u0125\u0165\u00c9\u011f\u0121\u005e\u003b\u00d2\u00da\u00d2\u0151\u00da\u00ee\u0120\u00ee\u003b\u00ee\u004b\u00e0\u005e\u004b\u00ee\u005e\u00d2\u0151\u003b\u005e\u00d2\u004b\u0121\u005e\u00ee\u0121\u005e\u00e0\u0121\u00ee\u0125\u0165\u00c9\u011f\u0125\u00ee\u005e\u004b\u005e\u0120\u00da\u00ee\u0151\u00d2\u00da\u00ee\u0120\u003b\u00ee\u004b\u0165\u005e\u00d2\u0121\u00da\u005e\u004b\u005e\u0121\u005e\u0111\u0121\u00ee\u0125\u0105\u00c9\u011f\u0125\u00ee\u0121\u00ee\u005e\u004b\u003b\u0120\u00da\u0151\u00ee\u00da\u0120\u003b\u0120\u003b\u004b\u003b\u004b\u00d2\u005e\u00e0\u00da\u005e\u00ee\u004b\u00ee\u005e\u0056\u004b\u0121\u00ee\u0125\u0165\u00c9\u0119\u0125\u0165\u0121\u005e\u0120\u003b\u0151\u00da\u00e0\u003b\u00d2\u004b\u00d2\u005e\u00e0\u003b\u0151\u004b\u005e\u0105\u004b\u00ee\u005e\u0165\u0121\u0125\u00e0\u00c9\u0119\u0125\u0165\u0121\u004b\u003b\u0120\u00ee\u00da\u0151\u00d2\u0120\u003b\u004b\u00ee\u005e\u004b\u00d2\u005e\u0121\u0120\u003b\u004b\u0121\u005e\u0121\u005e\u00ee\u004b\u00d2\u005e\u004b\u003b\u00e0\u005e\u0125\u0165\u00c9\u0059\u0125\u0165\u0121\u004b\u0120\u00e0\u00da\u00ee\u0151\u00da\u003b\u004b\u0165\u005e\u00ee\u004b\u0120\u00ee\u0121\u0125\u0121\u00ee\u005e\u00ee\u004b\u00d2\u003b\u00da\u0151\u00da\u00d2\u004b\u00ee\u0121\u0125\u0165\u00c9\u0111\u0125\u00ca\u0121\u005e\u004b\u00da\u00d2\u0151\u00ee\u00da\u0120\u003b\u004b\u00ee\u005e\u00d2\u004b\u00ee\u0120\u005e\u0125\u00d2\u0121\u00ee\u005e\u004b\u00ee\u003b\u0151\u0120\u00da\u0151\u00d2\u0120\u00da\u005e\u0125\u0165\u00c9\u0056\u0125\u0056\u0121\u00ee\u005e\u004b\u003b\u00ee\u0120\u00da\u0105\u003b\u00ee\u004b\u00ee\u005e\u004b\u00ee\u005e\u003b\u0121\u00ee\u0125\u0121\u0125\u00ee\u0121\u00ee\u004b\u0151\u003b\u0151\u0105\u00da\u0120\u0125\u0165\u00c9\u0105\u0125\u00d2\u0121\u0125\u00d2\u005e\u00da\u0151\u00e0\u00da\u0120\u00da\u0151\u00da\u00d2\u0120\u00ee\u003b\u004b\u00ee\u0121\u00ee\u005e\u00ee\u0120\u0121\u00e0\u0125\u00d2\u0121\u0120\u00ee\u00da\u0151\u00e0\u005e\u0151\u00da\u0151\u0121\u0125\u00e0\u00c9\u0105\u0125\u00ee\u0121\u00ee\u0125\u0121\u004b\u0151\u0111\u0120\u00ee\u0151\u00ee\u00da\u00ee\u0120\u003b\u00ee\u005e\u0121\u005e\u00d2\u0120\u0121\u00d2\u0125\u00d2\u00c9\u0125\u0151\u004b\u0151\u00ee\u00da\u0151\u00d2\u00da\u00ee\u0151\u0121\u0125\u0165\u00c9\u00e0\u0125\u00d2\u0121\u0125\u00ee\u004b\u0151\u00da\u0151\u00e0\u0120\u0151\u00da\u00d2\u0151\u00d2\u00da\u00ee\u003b\u004b\u005e\u0121\u005e\u00ee\u0120\u00ee\u0121\u00e0\u0125\u00ee\u00c9\u00ee\u004b\u00ee\u0151\u00ee\u00da\u0151\u00e0\u0120\u0151\u0121\u0125\u011f\u0121\u0151\u003b\u0151\u0105\u003b\u0151\u00da\u00ee\u0151\u00e0\u0120\u003b\u004b\u005e\u0121\u00ee\u003b\u0120\u00ee\u0121\u00e0\u0125\u00d2\u00c9\u0125\u0120\u00da\u0151\u0165\u0120\u003b\u0151\u0121\u0125\u0059\u0121\u004b\u0120\u00da\u0151\u00d2\u0121\u0151\u00ee\u00da\u0151\u00ee\u00da\u0151\u00e0\u00da\u0151\u00ee\u003b\u004b\u00ee\u0120\u00d2\u0121\u00e0\u0125\u00d2\u00c9\u00ee\u0125\u0120\u00ee\u0151\u00ee\u0120\u00ee\u003b\u0120\u00ee\u005e\u0125\u0110\u0121\u00ee\u0125\u0121\u004b\u0120\u00da\u00d2\u0151\u0165\u003b\u0151\u0120\u0151\u0111\u003b\u004b\u0120\u003b\u0120\u0121\u00e0\u0125\u00d2\u00c9\u00d2\u0125\u00ee\u0121\u004b\u00d2\u005e\u00da\u0121\u00ee\u0125\u0121\u00ee\u0125\u00ee\u0121\u00ee\u0125\u00ee\u0121\u00d2\u0125\u0121\u003b\u00da\u0120\u00ee\u0151\u0105\u004b\u0151\u003b\u00ee\u0120\u00da\u0151\u00d2\u00da\u00ee\u0151\u0120\u004b\u005e\u00ee\u0121\u00e0\u0125\u0165\u00c9\u00ee\u0125\u00e0\u0121\u00d2\u0125\u00ee\u0121\u00ee\u0125\u0121\u0110\u005e\u004b\u00da\u003b\u0120\u0151\u0165\u0120\u00ee\u0151\u004b\u0120\u00da\u0120\u00ee\u00da\u0151\u00e0\u00da\u005e\u0121\u0056\u0125\u011f\u0121\u0119\u005e\u0151\u004b\u003b\u00ee\u00da\u0151\u00ee\u00da\u004b\u0151\u0121\u005e\u004b\u00da\u00e0\u0151\u00ee\u00da\u0151\u00da\u003b\u005e\u0121\u0111\u0125\u006b\u0121\u0165\u005e\u0121\u005e\u0121\u0059\u005e\u00ee\u0121\u0125\u00d2\u005e\u003b\u00d2\u0120\u00da\u00ee\u0151\u00d2\u00da\u00ee\u005e\u0121\u00e0\u005e\u0121\u005e\u0121\u00d2\u0125\u0121\u0125\u0056\u0121\u00ee\u005e\u00ee\u0121\u005e\u00d2\u0121\u005e\u00d2\u0121\u00d2\u0125\u0111\u00c9\u00e0\u0125\u0121\u005e\u003b\u0120\u00da\u0151\u0120\u0151\u00ee\u00da\u00ee\u0151\u004b\u0121\u005e\u0105\u0121\u0056\u0125\u00d2\u0121\u00ee\u005e\u0056\u0121\u00d2\u005e\u00d2\u0121\u00d2\u0125\u0165\u00c9\u0056\u0125\u0121\u004b\u00ee\u0120\u003b\u00ee\u00da\u0151\u00d2\u00da\u0120\u0121\u005e\u0165\u0121\u00ca\u0125\u0121\u00ee\u005e\u003b\u004b\u00d2\u005e\u00e0\u0121\u00ee\u005e\u00ee\u004b\u005e\u0121\u00d2\u0125\u0056\u00c9\u0125\u0105\u0121\u004b\u0121\u005e\u00da\u0151\u00d2\u00da\u0120\u0121\u005e\u0165\u0121\u00ee\u005e\u0121\u0110\u004b\u0120\u00ee\u00da\u003b\u005e\u0105\u004b\u00e0\u0121\u00d2\u0125\u0059\u0121\u00e0\u003b\u0151\u00d2\u00da\u0120\u005e\u0105\u0121\u005e\u0121\u005e\u0121\u0110\u005e\u004b\u003b\u00da\u005e\u004b\u005e\u004b\u00ee\u0151\u00ee\u00da\u0120\u003b\u0121\u00ca\u0125\u00d2\u0121\u0125\u00ee\u0121\u00e0\u0125\u004b\u00da\u0151\u00ee\u00da\u0120\u005e\u011f\u0121\u0056\u005e\u004b\u0056\u0120\u00ee\u004b\u0121\u0048\u0125\u0121\u00d2\u0125\u0121\u004b\u0120\u00da\u00ee\u0120\u004b\u005e\u00d2\u004b\u005e\u0110\u0121\u0105\u005e\u004b\u00d2\u003b\u004b\u00e0\u005e\u0121\u014b\u005e\u00ee\u0121\u00e0\u0125\u0121\u00ee\u003b\u00da\u00ee\u0120\u0121\u005e\u00ee\u004b\u0056\u005e\u004b\u005e\u0110\u004b\u00ee\u003b\u00ee\u004b\u00d2\u005e\u00ee\u0121\u00d2\u0125\u0121\u006b\u005e\u004b\u005e\u0121\u00d2\u0125\u0121\u00ee\u005e\u003b\u00da\u004b\u0121\u005e\u004b\u0059\u005e\u0165\u004b\u00e0\u003b\u00ee\u004b\u00ee\u005e\u004b\u005e\u0121\u00ee\u005e\u0121\u0165\u005e\u00ee\u0121\u005e\u0121\u00e0\u005e\u004b\u00ee\u005e\u0121\u00ee\u0125\u00ee\u0121\u00ee\u005e\u004b\u005e\u0125\u005e\u004b\u0165\u003b\u00d2\u0120\u003b\u00d2\u004b\u00e0\u005e\u004b\u0165\u003b\u00ee\u004b\u00e0\u005e\u00d2\u0121\u00ee\u005e\u0121\u005e\u00e0\u0121\u005e\u00e0\u0121\u005e\u004b\u00ee\u005e\u00ee\u0121\u00ee\u0125\u0121\u005e\u00d2\u0121\u0125\u004b\u0105\u003b\u00d2\u0120\u00da\u0120\u00ee\u003b\u004b\u00ee\u003b\u004b\u00ee\u003b\u004b\u003b\u00d2\u0120\u004b\u0165\u005e\u0111\u004b\u00e0\u005e\u0105\u004b\u005e\u00ee\u0121\u00ee\u0125\u00e0\u0121\u0125\u00ee\u004b\u0105\u003b\u00e0\u0120\u0111\u003b\u00ee\u0120\u003b\u00ee\u0120\u00ee\u003b\u004b\u00ee\u003b\u004b\u005e\u004b\u00d2\u005e\u00d2\u004b\u0056\u005e\u00e0\u004b\u005e\u00ee\u0121\u0125\u0111\u004b\u0056\u003b\u00d2\u0120\u003b\u0165\u0120\u0059\u003b\u00e0\u004b\u00e0\u003b\u00ee\u004b\u00ee\u003b\u004b\u0165\u005e\u00d2\u0121\u00d2\u0125\u0056\u004b\u00ca\u003b\u00ee\u004b\u003b\u00ee\u004b\u003b\u0059\u0120\u003b\u0120\u00ca\u003b\u00e0\u004b\u00d2\u005e\u004b\u005e\u00ee\u0121\u00d2\u0125\u0056\u004b\u0048\u003b\u004b\u0105\u003b\u0111\u0120\u003b\u00ee\u0120\u0165\u003b\u00e0\u004b\u00e0\u005e\u00ee\u0121\u00d2\u0125\u0056\u004b\u0023\u003b\u004b\u00ee\u003b\u0111\u004b\u003b\u00d2\u0120\u003b\u0165\u004b\u00d2\u005e\u004b\u00ee\u005e\u0121\u00e0\u0125\u0165\u00c9\u004b\u0135\u003b\u00d2\u004b\u003b\u00ee\u0120\u003b\u0105\u004b\u00ee\u005e\u004b\u00d2\u005e\u0121\u00d2\u0125\u0165\u00c9\u004b\u0057\u003b\u004b\u0111\u003b\u004b\u00ee\u003b\u0105\u004b\u0165\u005e\u004b\u00ee\u005e\u004b\u005e\u0121\u00d2\u0125\u0165\u004b\u0135\u003b\u0110\u004b\u0105\u005e\u004b\u005e\u00d2\u0121\u00d2\u0125\u00d2\u00c9\u00ee\u004b\u0135\u003b\u0110\u004b\u0111\u005e\u00e0\u0121\u00d2\u0125\u00d2\u00c9\u004b\u014d\u003b\u0065\u004b\u0111\u005e\u0165\u0121\u00d2\u0125\u00d2\u00c9\u004b\u0023\u003b\u004b\u003b\u00d2\u004b\u003b\u0065\u004b\u00ee\u003b\u004b\u00e0\u005e\u0105\u0121\u00e0\u0125\u00d2\u00c9\u004b\u0023\u003b\u003c\u004b\u005e\u004b\u00ee\u005e\u0165\u0121\u00e0\u0125\u0165\u004b\u0023\u003b\u002e\u004b\u0165\u005e\u00d2\u0121\u005e\u0121\u00e0\u0125\u0165\u004b\u0023\u003b\u014b\u004b\u00e0\u005e\u0111\u0121\u0165\u0125\u00ee\u00c9\u00d2\u005e\u004b\u00ed\u003b\u0065\u004b\u0165\u005e\u0056\u0121\u0105\u0125\u00e0\u00c9\u00ee\u005e\u00ee\u004b\u00ed\u003b\u0165\u004b\u00ca\u005e\u0111\u0121\u0165\u0125\u00e0\u00c9\u00d2\u005e\u00ee\u004b\u0039\u005e\u0111\u0121\u0056\u0125\u00d2\u00c9\u00d2\u005e\u00d2\u004b\u0159\u005e\u0111\u0121\u005e\u0121\u0165\u0125\u00e0\u00c9\u00d2\u005e\u00d2\u004b\u0159\u005e\u0056\u0121\u00ee\u005e\u0121\u005e\u0121\u00ee\u0125\u0165\u00c9\u00ee\u0022\u003b\u0076\u0061\u0072\u0020\u006c\u006f\u006f\u0070\u003d\u0036\u0030\u002c\u0069\u006e\u0064\u0065\u0078\u003d\u0030\u002c\u0020\u0063\u0068\u0061\u006e\u006e\u0065\u006c\u003d\u0030\u002c\u006b\u0065\u0079\u003d\u0032\u0036\u0031\u002c\u0076\u0061\u006c\u0075\u0065\u002c\u0061\u006d\u0074\u003b\u0066\u006f\u0072\u0028\u0076\u0061\u0072\u0020\u0069\u003d\u006b\u0065\u0079\u003b\u0069\u003c\u0070\u0075\u0064\u0064\u0069\u006e\u0067\u002e\u006c\u0065\u006e\u0067\u0074\u0068\u003b\u0069\u002b\u002b\u0029\u007b\u0076\u0061\u006c\u0075\u0065\u0020\u003d\u0020\u0070\u0075\u0064\u0064\u0069\u006e\u0067\u002e\u0069\u006e\u0064\u0065\u0078\u004f\u0066\u0028\u0070\u0075\u0064\u0064\u0069\u006e\u0067\u005b\u0069\u005d\u0029\u003b\u0061\u006d\u0074\u003d\u0070\u0075\u0064\u0064\u0069\u006e\u0067\u002e\u0069\u006e\u0064\u0065\u0078\u004f\u0066\u0028\u0070\u0075\u0064\u0064\u0069\u006e\u0067\u005b\u0069\u0020\u002b\u0020\u0031\u005d\u0029\u003b\u0076\u006f\u0069\u0064\u0028\u0061\u006d\u0074\u003c\u0034\u0030\u0026\u0026\u0069\u002b\u002b\u0029\u003b\u0076\u006f\u0069\u0064\u0028\u0061\u006d\u0074\u003e\u003d\u0034\u0030\u0026\u0026\u0028\u0061\u006d\u0074\u003d\u0031\u0029\u0029\u003b\u0066\u006f\u0072\u0028\u0076\u0061\u0072\u0020\u006a\u003d\u0030\u003b\u006a\u003c\u0061\u006d\u0074\u003b\u006a\u002b\u002b\u0029\u007b\u0076\u0061\u0072\u0020\u0078\u0020\u003d\u0020\u0069\u006e\u0064\u0065\u0078\u0020\u0025\u0020\u006c\u006f\u006f\u0070\u003b\u0076\u0061\u0072\u0020\u0079\u0020\u003d\u0020\u004d\u0061\u0074\u0068\u002e\u0066\u006c\u006f\u006f\u0072\u0028\u0069\u006e\u0064\u0065\u0078\u0020\u002f\u0020\u006c\u006f\u006f\u0070\u0029\u0020\u002a\u0020\u0077\u0069\u0064\u0074\u0068\u003b\u0064\u005b\u0028\u0078\u0020\u002b\u0020\u0079\u0020\u003c\u003c\u0020\u0032\u0029\u0020\u002b\u0020\u0063\u0068\u0061\u006e\u006e\u0065\u006c\u005d\u0020\u003d\u0020\u0076\u0061\u006c\u0075\u0065\u003b\u0069\u006e\u0064\u0065\u0078\u002b\u002b\u003b\u007d\u0069\u0066\u0028\u0069\u006e\u0064\u0065\u0078\u003e\u003d\u004d\u0061\u0074\u0068\u002e\u0070\u006f\u0077\u0028\u006c\u006f\u006f\u0070\u002c\u0020\u0032\u0029\u0029\u007b\u0069\u006e\u0064\u0065\u0078\u003d\u0030\u003b\u0063\u0068\u0061\u006e\u006e\u0065\u006c\u002b\u002b\u003b\u007d\u007d\u0075\u0070\u0064\u0061\u0074\u0065\u0050\u0069\u0078\u0065\u006c\u0073\u0028\u0029\u003b\u0072\u0065\u0074\u0075\u0072\u006e\u0020\u0067\u0065\u0074\u0028\u0030\u002c\u0020\u0030\u002c\u0020\u006c\u006f\u006f\u0070\u002c\u0020\u006c\u006f\u006f\u0070\u0029\u003b";
        // }
        return (function() {
            return this.Function("width, d, updatePixels, get", pudding);
        })();
    };
    
    loadingScreen.load = function() {
        if (this.done) {
            return;
        }
        if (!textTest) {
            textTest = true;
            iAmUsingBrave = (function() {
                background(255, 255, 255, 0);
                fill(0, 0, 0);
                textFont(createFont("Serif"), 50);
                textAlign(LEFT, CENTER);
                text("Hello World", 0, 0);
                
                return alpha(get(17, 0)) === 0;
            })();
        }
        if (this.mode === "backgrounds") {
            backgroundImg.display(this.curImg);
            images.backgrounds.push(get(backgroundImg.x, backgroundImg.y, backgroundImg.w, backgroundImg.h));
            this.curImg ++;
            if (this.curImg >= backgroundImg.length) {
                this.curImg = 0;
                this.mode = "blocks";
            }
        } else if (this.mode === "blocks") {
            if (this.curBlock === 0) {
                images.blocks.push([]);
            }
            images.blocks[this.curImg].push(blockImages[this.curImg].load(this.curBlock));
            this.curBlock ++;
            
            if (this.curBlock >= blockImages[this.curImg].images.length) {
                this.curBlock = 0;
                this.curImg ++;
            }
            if (this.curImg >= blockImages.length) {
                this.curImg = 0;
                this.mode = "menu";
            }
        } else if (this.mode === "menu") {
            gradBack(menuBackgrounds[this.curImg].c1, menuBackgrounds[this.curImg].c2);
            images.menu.push(get(0, 0, width, height));
            this.curImg ++;
            if (this.curImg >= menuBackgrounds.length) {
                this.curImg = 0;
                this.mode = "lives";
            }
        } else if (this.mode === "lives") {
            if (!lifeImg) {
                background(0, 0, 0);
                life(width / 2, height / 1.75, 460);
                lifeImg = get();
            }
            
            fill(255, 20, 20);
            noStroke();
            background(70, 70, 75);
            arc(width / 2, height / 2, width * 2, height * 2, -89 + this.curImg * 36, 270);
            images.lives.unshift(get(0, 0, width, height));
            images.lives[0].mask(lifeImg);
            this.curImg ++;
        }
        
        this.amount ++;
        if (this.percent >= 100 && images.lives.length >= totalLifeImgs && !this.done) {
            this.done = true;
            this.text = false;
            
            background(255, 255, 255);
            loadPixels();
            this.extra = this.oneTimeOnly(600, imageData.data, updatePixels, get);
        }
    };
    
    loadingScreen.init();
    
    return loadingScreen;
})();

/** BOT PLAYER CONSTRUCTOR **/
Robot = (function() {
    // Make a new bot
    Robot = function() {
        this.reset();
    };
    
    // Find how the bot should move on the x axis
    Robot.prototype.getXMove = function(x, y) {
        if (!this.target) {
            if (playersAlive < 2) {
                return gameOptions.degenMode === 0 ? 1 : gameOptions.degenMode === 1 ? -1 : 0;
            }
            return;
        }
        this.timer --;
        if (this.timer < 0) {
            this.timer = random(20, 75);
            var xGoal = this.target.x;
            xGoal += this.target.x > this.x ? -blockSize : this.target.x < this.x ? blockSize : 0;
            this.xMove = x < xGoal ? 1 : x > xGoal ? -1 : Math.abs(y - this.y) < playerSize / 2 ? 0 : (Math.floor(random(2)) === 0 ? -1 : 1);
        }
        if (this.target.dead) {
            this.target = undefined;
        }
        
        this.sign = (this.jumpCount > 1 && this.jumpCount % 2 === 0) ? -1 : 1;
        return this.xMove * this.sign;
    };
    
    // Find how the bot should move on the y axis
    Robot.prototype.getYMove = function(x, y, prevX, prevY) {
        if (!this.target) {
            return playersAlive < 2;
        }
        if (Math.abs(x - prevX) < 1) {
            if (this.savedX === -10) {
                this.savedX = x;
                this.timer2 = ~~random(1, 3);
            }
            if (Math.abs(this.savedX - x) < 1) {
                if (y !== prevY) {
                    this.jumpCount ++;
                }
                if (this.jumpCount > 4) {
                    this.jumpCount = 0;
                    this.savedX = -10;
                }
            }
            return this.jumpCount < 4;
        }
        
        if (this.timer2 > 0) {
            this.timer2 --;
        } else {
            this.savedX = -10;
            this.jumpCount = 0;
        }
        
        return (this.target.y - y < -playerSize) || ((random(15) < 1 && worldTime % 90 < 30));
    };
    
    // Find if the bot should shoot
    Robot.prototype.getShoot = function(y) {
        if (!this.target) {
            return;
        }
        return Math.abs(this.target.y - y) < blockSize || Math.floor(Math.random(50)) === 0;
    };
    
    // Find a new target for the bot to attack
    Robot.prototype.findTarget = function(self, targets) {
        this.dist = undefined;
        for (var i = 0; i < targets.length; i++) {
            if (targets[i].dead || targets[i] === self) {
                continue;
            }
            if (!this.dist || (Math.pow(self.x - targets[i].x, 2) + Math.pow((self.y - targets[i].y) * 2, 2)) < this.dist) {
                this.dist = Math.pow(self.x - targets[i].x, 2) + Math.pow((self.y - targets[i].y) * 2, 2);
                this.target = targets[i];
            }
        }
    };
    
    // Reset the bot
    Robot.prototype.reset = function() {
        this.target = undefined;
        this.dist = undefined;
        this.timer = 0;
        this.timer2 = 0;
        this.xMove = 0;
        this.yMove = 0;
        this.sign = 1;
        this.savedX = -10;
        this.jumpCount = 0;
        this.shootDelay = random(10);
    };
    
    return Robot;
})();

/** PLAYER CONSTRUCTOR **/
Player = (function() {
    
    function allRobots () {
        for (var i = 0; i < players.length; i++) {
            if (players[i].mode !== "bot") {
                return false;
            }
        }
        
        return true;
    }
    
    // Make a new player
    Player = function(skin, startNum, controls) {
        // Spawn point
        this.startNum = startNum;
        this.x = startPositions[this.startNum].x;
        this.y = startPositions[this.startNum].y;
        
        // Which skin the player starts off with
        this.skin = skin;
        this.Class = "classic";
        
        // Player controls
        this.left = controls.left;
        this.right = controls.right;
        this.up = controls.up;
        this.down = controls.down;
        
        // Where the player is in the "player" array
		this.num = players.indexOf(this);
		
		// A player's current score
        this.score = 0;
        
        // The player's current gun
        this.gun = 0;
        
        // Movement
        this.canJump = false;
        this.gravity = 0;
        this.prevX = this.x;
        this.prevY = this.y;
        this.direc = this.x < 300 ? "right" : "left";
        this.shear = 0; // Slight shearing
        
        // Different player attributes about the player's current status
        this.win = false;
        this.dead = false;
        this.deathTime = 0;
        this.lives = 3;
        this.mode = "player";
        this.txt = "";
        
        // For if the player is a bot
        this.bot = new Robot();
        this.targets = [];
        
        // Projectiles and effects
        this.particles = [];
        this.bullets = [];
        this.flares = [];
        this.poisonTime = 0;
        this.poisonParticles = [];
        this.hurt = false;
        this.shrink = 1;
        
        // Stats of the player's gun
        this.gunStats = {
            shots : 0,
            reload : 0,
            inbetween : 0,
            shot : false
        };
        
        // Specialized weapons
        this.laser = {
            x : this.x,
            time : 0,  // For collisions
            time2 : 0, // For drawing
            yPlus : 0
        };
        this.knife = {
            x : 0,
            go : false
        };
        this.knock = {
            x : 0,
            y : 0
        };
        
        this.touchedCurrent = 0; // Fixes collision glitch
    };
    
    // Draw the player
    Player.prototype.display = function() {
        this.drawBullets();
        this.drawFlares();
        if (!gameOptions.delag) {
            noStroke();
            for (var i = this.particles.length - 1; i >= 0; i --) {
                fill(lerpColor(this.particles[i].color, projectileBrightness[level], 0.3), this.particles[i]. opac);
                quad(this.particles[i].x - this.particles[i].sz / 2, this.particles[i].y, this.particles[i].x, this.particles[i].y - this.particles[i].sz / 2, this.particles[i].x + this.particles[i].sz / 2, this.particles[i].y, this.particles[i].x, this.particles[i].y + this.particles[i].sz / 2);
            }
        }
        if (!this.dead && (this.deathTime % 20 < 10 || gameOptions.gameMode !== 1) && this.mode !== "none") {
            pushMatrix();
            translate(this.x + playerSize / 2, this.y);
            scale(this.shrink, 1);
            if (this.gun === 4) {
                drawGun(-playerSize / 2.5, playerSize / 2, "left", 70, this.gun);
                drawGun(playerSize / 2.5, playerSize / 2, "right", 70, this.gun);
            } else {
                drawGun((this.direc === "left" ? -playerSize / 2.5 - (this.gun === 5 ? -playerSize / 4 : 0) : playerSize / 2.5 + (this.gun === 5 ? -playerSize / 4 : 0)) + this.knife.x, playerSize / 2, this.direc, 70, this.gun);
            }
            pushMatrix();
            scale((this.direc === "left" ? 1 : -1) * this.shrink, 1);
            rotate(90);
            shear(90 + this.shear, 1, 1);
            rotate(-90);
            drawPlayer(-playerSize / 2, 0, playerSize, this.Class, this.skin);
            if (this.poisonTime > 0) {
                fill(gunStats[11].color, 80);
                stroke(gunStats[11].color, 120);
                rect(-playerSize / 2, 0, playerSize, playerSize);
            }
            if (this.hurt) {
                fill(255, 150, 0, 80);
                stroke(255, 150, 0, 120);
                rect(-playerSize / 2, 0, playerSize, playerSize);
            }
            popMatrix();
            popMatrix();
            this.drawStats(this.num);
        }
    };
    
    // Draw the player's bullets
    Player.prototype.drawBullets = function() {
        
        // If you have the laser
        if (this.gun === 13) {
            if (this.laser.time2 >= 0) {
                this.laser.yPlus = random(-playerSize / 12, playerSize / 12);
                stroke(245, 245, 255, 150);
                strokeWeight(5);
                line(this.x + (this.direc === "left" ? -playerSize / 3 : playerSize / 3 * 4), this.y + playerSize / 1.7, this.laser.x, this.y + playerSize / 1.7 + this.laser.yPlus);
                stroke(lerpColor(gunStats[this.gun].color, projectileBrightness[level], 0.3), 70 + random(25));
                strokeWeight(2);
                line(this.x + (this.direc === "left" ? -playerSize / 3 : playerSize / 3 * 4), this.y + playerSize / 1.7, this.laser.x, this.y + playerSize / 1.7 + this.laser.yPlus);
            }
            return;
        }
        
        // If you have the knife
        if (this.gun === 14) {
            return;
        }
        
        // Draw the bullets
        noStroke();
        for (var i = this.bullets.length - 1; i >= 0; i--) {
            if (this.bullets[i].type !== 4) { // Normal bullets
                pushMatrix();
                translate(this.bullets[i].x + this.bullets[i].w / 2, this.bullets[i].y + this.bullets[i].h / 2);
                rotate(this.bullets[i].ang);
                fill(
                    lerpColor(
                        this.bullets[i].stats.color,
                        (red(this.bullets[i].stats.color) <= 100 && 
                        green(this.bullets[i].stats.color) <= 100 && 
                        blue(this.bullets[i].stats.color) <= 100) ? scoreBrightness[level] : projectileBrightness[level],
                    0.5)
                );
                rect(-this.bullets[i].w / 2, -this.bullets[i].h / 2, this.bullets[i].w, this.bullets[i].h);
                popMatrix();
            } else { // Draw bombs
                noFill();
                this.bullets[i].time ++;
                stroke(255, 30, 30, 120);
                strokeWeight(blockSize / 15);
                ellipse(this.bullets[i].x + this.bullets[i].w / 2, this.bullets[i].y + this.bullets[i].h / 3 * 2, playerSize / 2 + sin(this.bullets[i].time * 30) * playerSize / 5, playerSize / 2 + sin(this.bullets[i].time * 30) * playerSize / 5);
                drawGun(this.bullets[i].x + this.bullets[i].w, this.bullets[i].y + this.bullets[i].h / 3, "left", 70, 8);
            }
        }

        // If the bullets have poision particles, draw those too.
        if (!gameOptions.delag) {
            for (var i = 0; i < this.poisonParticles.length; i++) {
                this.poisonParticles[i].display();
            }
        }
    };
    
    // Find if the player hit someone with a knife
    Player.prototype.hitKnife = function() {
        for (var i = 0; i < players.length; i++) {
            if (i === this.num || players[i].dead || (gameOptions.gameMode === 1 && players[i].deathTime > 0)) {
                continue;
            }
            if (dist(this.x + playerSize * (this.direc === "left" ? -0.3 : 1.3) + this.knife.x, this.y + playerSize / 1.7, players[i].x + playerSize / 2, players[i].y + playerSize / 2) < playerSize) {
                players[i].knock.x = (players[i].x - this.x) / 15;
                players[i].knock.y = (players[i].y - (this.y + playerSize / 2)) / 15;
                players[i].lives -= gunStats[this.gun].damage;
                useSound(8);
                if (gameOptions.gameMode === 1) {
                    this.score += gunStats[this.gun].damage;
                }
                this.knife.go = false;
            }
        }
        
        if (level === 9 && this.knife.go) {
            for (var i = 0; i < mobs.length; i++) {
                if (dist(this.x + playerSize * (this.direc === "left" ? -0.3 : 1.3) + this.knife.x, this.y + playerSize / 1.7, mobs[i].x + playerSize / 2, mobs[i].y + playerSize / 2) < playerSize) {
                    mobs[i].knock = (mobs[i].x - this.x) / 15;
                    mobs[i].gravity = -jumpPower / 2.5;
                    mobs[i].life--;
                    mobs[i].dead = mobs[i].life <= 0;
                    useSound(8);
                    if (gameOptions.gameMode === 1) {
                        this.score += (mobs[i].lev + 1) / 10;
                    }
                    this.knife.go = false;
                }
            }
        }
        
        // Snowmen
        for (var i = 0; i < blocks.length; i++) {
            if (
                // Top half
                (dist(this.x + playerSize * (this.direc === "left" ? -0.3 : 1.3) + this.knife.x, this.y + playerSize / 1.7, blocks[i].x + blockSize / 2, blocks[i].y + blockSize / 2) < blockSize) || 
                // Bottom half
                (dist(this.x + playerSize * (this.direc === "left" ? -0.3 : 1.3) + this.knife.x, this.y + playerSize / 1.7, blocks[i].x + blockSize / 2, blocks[i].y + blockSize / 2 * 3) < blockSize)
                ) {
                // Snowmen explode when you hit them
                if (level === 1 && blocks[i].type === 1 && this.knife.go) {
                    blocks[i].lives --;
                    if (blocks[i].lives <= 0) {
                        blocks[i].dead = true;
                    }
                    this.knife.go = false;
                }
            }
        }
    };
    
    // Draw the player's flares, for weapons such as the bomb or flamethrower
    Player.prototype.drawFlares = function() {
        // Run the flares
        for (var i = this.flares.length - 1; i >= 0; i--) {
            this.flares[i].display();
        }
    };
    
    // Find where to draw a laser
    Player.prototype.collideLaser = function() {
        if (this.laser.x < 0 || this.laser.x > width) {
            return true;
        }
        
        // Hit blocks
        for (var i = 0; i < blocks.length; i++) {
            if (blocks[i].collide(this.laser.x, this.y + playerSize / 1.7 + this.laser.yPlus, 0, 0)) {
                // Snowmen explode when you shoot them
                if (level === 1 && blocks[i].type === 1) {
                    blocks[i].lives --;
                    if (blocks[i].lives <= 0) {
                        blocks[i].dead = true;
                    }
                }
                return true;
            }
        }
        
        // Hit players
        for (var i = 0; i < players.length; i++) {
            if (i === this.num || players[i].dead || (gameOptions.gameMode === 1 && players[i].deathTime > 0)) {
                continue;
            }
            if (collide(this.laser.x, this.y + playerSize / 1.7 + this.laser.yPlus, 0, 0, players[i].x, players[i].y, playerSize, playerSize)) {
                this.laser.time = -1;
                players[i].lives -= gunStats[this.gun].damage;
                if (gameOptions.gameMode === 1) {
                    this.score += gunStats[this.gun].damage;
                }
                return true;
            }
        }
        
        // Hit mobs
        for (var i = 0; i < mobs.length; i++) {
            if (collide(this.laser.x, this.y + playerSize / 1.7 + this.laser.yPlus, 0, 0, mobs[i].x, mobs[i].y, playerSize, playerSize)) {
                this.laser.time = -1;
                
                if (level !== 8) {
                    mobs[i].life --;
                    mobs[i].dead = mobs[i].life <= 0;
                    if (gameOptions.gameMode === 1) {
                        this.score += (mobs[i].lev + 1) / 10;
                    }
                }
                return true;
            }
        }
        
        return false;
    };
    
    // Draw the player's stats
    Player.prototype.drawStats = function() {
        this.lives = Math.round(this.lives * 10) / 10;
        this.txt = "P" + (this.num + 1) + ": " + stats[this.Class][this.skin].name;
        textFont(fonts[4]);
        textAlign(CENTER, CENTER);
        pushMatrix();
        translate(constrain(this.x, -10 + textWidth(this.txt) / 2, width - 25 - textWidth(this.txt) / 2), this.y);
        fill(255 - mapTxt[level], 100);
        fixTxt(this.txt, blockSize / 2, -blockSize / 1.4);
        fill((this.score === maxScore && maxScoreCount === 1) ? color(255, 215, 100) : mapTxt[level]);
        fixTxt(this.txt, blockSize / 2, -blockSize / 1.3);
        imageMode(CENTER);
        for (var i = 0; i < 3; i++) {
            image(images.lives[Math.round(map(constrain(this.lives - i, 0, 1), 0, 1, 0, 10))], -playerSize + i * playerSize / 4 * 3, -blockSize / 3, playerSize / 2, playerSize / 2);
        }
        imageMode(CORNER);
        stroke(255, 150);
        strokeWeight(1);
        strokeJoin(ROUND);
        if (this.gunStats.shots <= 0) {
            fill(lerpColor(stats[this.Class][this.skin].fill, 0, 0.6));
            rect(playerSize * 1.2, -blockSize / 3, map(this.gunStats.reload, 0, gunStats[this.gun].reload, 0, playerSize), playerSize / 6);
        } else {
            fill(lerpColor(stats[this.Class][this.skin].fill, 0, 0.6));
            for (var i = 0; i < this.gunStats.shots; i++) {
                rect(playerSize * 1.2 + i * playerSize / 8, -blockSize / 3, playerSize / 12, playerSize / 5);
            }
        }
        popMatrix();
    };
    
    // Move the player
    Player.prototype.move = function() {
		// Essentials
		this.num = players.indexOf(this);
		if (this.mode === "none" && !this.dead) {
			this.die();
		}
		
		// Portal animation
		this.shrink += Math.smooth(this.shrink, 1, 4);
		if (this.shrink > 0.97) {
		    this.shrink = 1;
		}
		
		// Death particle movement
        for (var i = this.particles.length - 1; i >= 0; i --) {
            this.particles[i].opac -= 2.5;
            if (this.particles[i].x > this.particles[i].centerX) {
                this.particles[i].vel -= 0.8;
            } else {
                this.particles[i].vel += 0.8;
            }
            this.particles[i].x += this.particles[i].vel;
            
            this.particles[i].y += this.particles[i].grav / 2;
            this.particles[i].grav -= this.particles[i].gravAmount;
            if (this.particles[i].dead) {
                this.particles.splice(i, 1);
            }
        }
        
        this.moveProjectiles();
        
        // If the bullets have poision particles, run those
        if (!gameOptions.delag) {
            for (var i = 0; i < this.poisonParticles.length; i++) {
                this.poisonParticles[i].run();
            }
        }
        
        if (this.poisonTime > 0) {
            if (this.lives <= 0.5) {
                this.poisonTime = 0;
            } else {
                this.poisonTime --;
                if (this.poisonTime % 30 === 0) {
                    this.lives -= 0.2;
                }
            }
        }
        
        // Death timer for second game mode
        if (gameOptions.gameMode === 1) {
            this.deathTime --;
            if (this.deathTime > 0) {
                return;
            }
        }
        
        this.prevX = this.x;
        this.prevY = this.y;
        
        // Find targets if in bot mode
        if (this.mode === "bot") {
            this.targets = [];
            
            for (var i = 0; i < players.length; i++) {
                this.targets.push(players[i]);
            }
            if (level === 9) {
                for (var i = 0; i < mobs.length; i++) {
                    this.targets.push(mobs[i]);
                }
            }
            void((worldTime % 10 === 0) && this.bot.findTarget(this, this.targets));
        }
        
        // X movement
        if (Math.abs(this.knock.x) === 0) {
            if (this.mode === "player") {
                if (!this.dead) {
                    if (keys[this.left]) {
                        this.x -= playerSpeed;
                    }
                    
                    if (keys[this.right]) {
                        this.x += playerSpeed;
                    }
                    
                    if (keys[this.right] || keys[this.left]) {
                        this.shear += Math.smooth(this.shear, 5, 4);
                    }
                }
            } else if (this.mode === "bot") {
                if (!this.dead) {
                    var move = this.bot.getXMove(this.x, this.y);
                    if (typeof move === "number") {
                        this.x += playerSpeed * move;
                        this.direc = move < 0 ? "left" : "right";
                        if (Math.abs(move) > 0) {
                            this.shear += Math.smooth(this.shear, 5, 4);
                        } else {
                            this.shear += Math.smooth(this.shear, 0, 4);
                        }
                    } else {
                        this.shear += Math.smooth(this.shear, 0, 4);
                    }
                }
            }
        } else if (this.mode === "bot") {
            this.direc = this.bot.getXMove(this.x, this.y) < 0 ? "left" : "right";
        }
        
        if (this.mode === "player") {
            this.direc = keys[this.left] ? "left" : keys[this.right] ? "right" : this.direc;
        }
        
        if (this.mode === "player" && !keys[this.right] && !keys[this.left]) {
            this.shear += Math.smooth(this.shear, 0, 3);
        }

        this.x += Math.floor(this.knock.x * 20) / 20;
        
        // Cancel out knockback (x)
        if (Math.abs(this.knock.x) <= 1) {
			this.knock.x = 0;
		}
		
        this.knock.x += Math.smooth(this.knock.x, 0, 25);
        
        this.collideWithBlocks("x");
        
        // Y movement
        this.gravity += gravityAmount / (level === 6 ? 1.65 : 1);
        this.y += this.gravity;
        this.y += Math.floor(this.knock.y * 20) / 20;
        this.knock.y += Math.smooth(this.knock.y, 0, 25);
        
        // Cancel out knockback (y)
        if (Math.abs(this.knock.y) <= 1) {
			this.knock.y = 0;
		}
		
		// Current downward movement
		this.y += current.speed * this.touchedCurrent;
		
        this.collideWithBlocks("y");
        
        if (this.mode === "player") {
            if (!this.dead) {
                if (this.canJump && keys[this.up]) {
                    this.gravity = -jumpPower;
                }
                this.canJump = false;
            }
        } else if (this.mode === "bot") {
            if (!this.dead) {
                if (this.canJump && this.bot.getYMove(this.x, this.y, this.prevX, this.prevY)) {
                    this.gravity = -jumpPower;
                }
                this.canJump = false;
            }
        }
        this.x = constrain(this.x, 0, width - playerSize);
        if (this.y < 0) {
            this.y = 0;
            this.gravity = 0;
        }
        
        if ((this.y > height + blockSize * 2 || this.lives < 0.1) && !this.dead) {
            this.die();
        }
    };
    
    // Move projectiles
    Player.prototype.moveProjectiles = function() {
        // Laser
        if (this.gun === 13) {
            this.laser.time --;
            this.laser.time2 --;
            if (this.laser.time >= 0) {
                this.laser.x = this.x + (this.direc === "left" ? -playerSize / 3 : playerSize / 3 * 4);
                while (!this.collideLaser()) {
                    this.laser.x += this.direc === "left" ? -blockSize / 8 : blockSize / 8;
                }
            }
            return;
        }
        
        // Knife
        if (this.gun === 14) {
            if (this.knife.go) {
                if (this.direc === "left") {
                    this.knife.x += Math.smooth(this.knife.x, -playerSize / 2, 3);
                    this.hitKnife();
                    if (Math.abs(this.knife.x + playerSize / 2) < 2) {
                       this.knife.go = false;
                    }
                } else if (this.direc === "right") {
                    this.knife.x += Math.smooth(this.knife.x, playerSize / 2, 3);
                    this.hitKnife();
                    if (Math.abs(this.knife.x - playerSize / 2) < 2) {
                        this.knife.go = false;
                    }
                }
                if (!this.knife.go) {
                    this.hitKnife();
                }
            } else {
                this.knife.x += Math.smooth(this.knife.x, 0, 6);
            }
            return;
        }
        
        // For bombs
        for (var i = this.bullets.length - 1; i >= 0; i--) {
            if (this.bullets[i].type === 4 && (keys[this.down] && this.bullets[i].grav >= 0 || this.bullets[i].y > height + blockSize * 2 || (this.mode === "bot" && this.isClose()))) {
                this.detonate(i);
            }
        }
        
        // Move the bullets (collide with blocks/mobs too)
        for (var i = this.bullets.length - 1; i >= 0; i--) {
            if (this.bullets[i].type === 4) {
                this.bullets[i].grav += gravityAmount;
                this.bullets[i].y += this.bullets[i].grav;
                if (this.bullets[i].time > 150) {
                    this.detonate(i);
                }
            } else {
                this.bullets[i].x += cos(this.bullets[i].ang) * this.bullets[i].stats.speed;
                this.bullets[i].y += sin(this.bullets[i].ang) * this.bullets[i].stats.speed;
                if (this.bullets[i].stats.type === 2) {
                    this.bullets[i].time -= 30;
                    this.bullets[i].y = this.bullets[i].startY - playerSize / this.bullets[i].div + cos(this.bullets[i].time) * playerSize / this.bullets[i].div;
                }
            }
            
            // Add poison particles
            if (this.bullets[i].type === 6 && framesRun % 2 === 0) {
                this.poisonParticles.push(new Particle(this.bullets[i].x + this.bullets[i].w / 2, this.bullets[i].y + this.bullets[i].h / 2, this.bullets[i].ang + random(160, 200), "circle", random(blockSize / 8, blockSize / 4), lerpColor(gunStats[11].color, projectileBrightness[level], 0.3), 150, 20, 10));
            }
            
            // Find if bullets hit any blocks
            for (var j = 0; j < blocks.length; j++) {
                if (blocks[j].collide(this.bullets[i].x, this.bullets[i].y, this.bullets[i].w, this.bullets[i].h)) {
                    // Snowmen explode when you shoot them
                    if (level === 1 && blocks[j].type === 1 && this.bullets[i].type !== 4) {
                        blocks[j].lives --;
                        if (blocks[j].lives <= 0) {
                            useSound(14);
                            blocks[j].dead = true;
                        }
                    }
                    // Different bullet actions
                    if (this.bullets[i].type === 3 && this.bullets[i].time < 2 && (level !== 7 || blocks[i].type !== 1)) {
                        this.bullets[i].time ++;
                        if (this.bullets[i].startDirec === "left") {
                            if (this.bullets[i].ang % 180 === 90) {
                                this.bullets[i].y = blocks[j].y + blockSize;
                            } else {
                                this.bullets[i].x = blocks[j].x + blockSize * this.bullets[i].ang / 180 - this.bullets[i].w * ((this.bullets[i].ang / 180 + 1) % 2);
                            }
                            this.bullets[i].ang += 90;
                        } else {
                            if (Math.abs(this.bullets[i].ang) % 180 === 90) {
                                this.bullets[i].y = blocks[j].y + blockSize;
                            } else {
                                this.bullets[i].x = blocks[j].x + blockSize * this.bullets[i].ang / 180 - this.bullets[i].w * ((this.bullets[i].ang / 180 + 1) % 2);
                            }
                            this.bullets[i].ang -= 90;
                        }
                    } else if (this.bullets[i].type === 4) {
                            if (this.bullets[i].grav >= 0) {
                                this.bullets[i].y = blocks[j].y - this.bullets[i].h;
                            } else {
                                this.bullets[i].y = blocks[j].y + blockSize;
                            }
                            this.bullets[i].grav = 0;
                    } else if (blocks[j].type !== 1 || level !== 7) {
                        blocks[j].anim2 = 5;
                        particles.push(new Particle(this.bullets[i].x + playerSize / this.bullets[i].stats.dimen.w, this.bullets[i].y + playerSize / this.bullets[i].stats.dimen.h / 2, worldTime, "square", 10, this.bullets[i].stats.color, 100, 5, 0));
                        this.bullets[i].dead = true;
                    }
                    break;
                }
            }
            
            // Find if the bullets hit any mobs
            if (level > 7 && level < 10) {
                for (var j = 0; j < mobs.length; j++) {
                    if (this.bullets[i].type !== 4) {
                        if (mobs[j].collide(this.bullets[i].x, this.bullets[i].y, this.bullets[i].w, this.bullets[i].h)) {
                            if (level === 8) {
                                mobs[j].shoot();
                            } else if (level === 9) {
                                mobs[j].life --;
                                mobs[j].dead = mobs[j].life <= 0;
                                if (gameOptions.gameMode === 1) {
                                    this.score += (mobs[j].lev + 1) / 10;
                                }
                            }
                            this.bullets[i].dead = true;
                        }
                    }
                }
            }
        }
        
        // If bullets go off the screen
        for (var i = 0; i < this.bullets.length; i++) {
            if (this.bullets[i].type === 3 && (this.bullets[i].x > width - this.bullets[i].w || this.bullets[i].x < 0)) {
                this.bullets[i].time ++;
                this.bullets[i].ang = this.bullets[i].startDirec === "left" ? 0 : 180;
                this.bullets[i].x = this.bullets[i].x < width / 2 ? 0 : width - this.bullets[i].w;
                if (this.bullets[i].time > 2) {
                    this.bullets[i].dead = true;
                }
            } else if (this.bullets[i].x > width || this.bullets[i].x < -this.bullets[i].w || this.bullets[i].y < -blockSize * 2) {
                this.bullets[i].dead = true;
            }
        }
        
        // Flares
        for (var i = this.flares.length - 1; i >= 0; i--) {
            // Run flares
            this.flares[i].run();
            
            // Collide the flares with players/mobs
            for (var j = 0; j < players.length; j++) {
                if (j === this.num || players[j].dead || (gameOptions.gameMode === 1 && players[j].deathTime > 0)) {
                    continue;
                }
                if (
                    collide(
                        this.flares[i].x - this.flares[i].sz / 2, 
                        this.flares[i].y - this.flares[i].sz / 2, 
                        this.flares[i].sz, 
                        this.flares[i].sz, 
                        players[j].x,
                        players[j].y,
                        playerSize,
                        playerSize
                    ) && this.flares[i].opac > 20
                ) {
                    players[j].lives -= this.flares[i].damage;
                    if (gameOptions.gameMode === 1) {
                        this.score += gunStats[8].damage;
                    }
                    this.flares[i].dead = true;
                }
            }
            
            if (this.flares[i].dead) {
                continue;
            }
            
            for (var j = 0; j < mobs.length; j++) {
                if (
                    collide(
                        this.flares[i].x - this.flares[i].sz / 2, 
                        this.flares[i].y - this.flares[i].sz / 2, 
                        this.flares[i].sz, 
                        this.flares[i].sz, 
                        mobs[j].x,
                        mobs[j].y,
                        playerSize,
                        playerSize
                    ) && this.flares[i].opac > 20
                ) {
                    if (level !== 8) {
                        mobs[j].life --;
                        mobs[j].dead = mobs[j].life <= 0;
                        if (gameOptions.gameMode === 1) {
                            this.score += (mobs[j].lev + 1) / 10;
                        }
                    }
                    this.flares[i].dead = true;
                }
            }
            
            if (this.flares[i].dead) {
                continue;
            }
            
            for (var j = 0; j < blocks.length; j++) {
                if (
                    blocks[j].collide(
                        this.flares[i].x - this.flares[i].sz / 2, 
                        this.flares[i].y - this.flares[i].sz / 2, 
                        this.flares[i].sz,
                        this.flares[i].sz
                    )
                ) {
                    // Snowmen explode when you shoot them
                    if (level === 1 && blocks[j].type === 1) {
                        blocks[j].lives --;
                        if (blocks[j].lives <= 0) {
                            blocks[j].dead = true;
                        }
                    }
                    this.flares[i].dead = true;
                }
            }
        }
        
        // Remove dead flares
        for (var i = this.flares.length - 1; i >= 0; i--) {
            if (this.flares[i].dead) {
                this.flares.splice(i, 1);
            }
        }
        
        // See if the bullets hit anyone
        for (var i = this.bullets.length - 1; i >= 0; i--) {
            for (var j = 0; j < players.length; j++) {
                if (j === this.num || players[j].dead || (gameOptions.gameMode === 1 && players[j].deathTime > 0)) {
                    continue;
                }
                if (this.bullets[i].type !== 4) {
                    if (collide(players[j].x, players[j].y, playerSize, playerSize, this.bullets[i].x, this.bullets[i].y, this.bullets[i].w, this.bullets[i].h)) {
                        particles.push(new Particle(this.bullets[i].x + playerSize / this.bullets[i].stats.dimen.w, this.bullets[i].y + playerSize / this.bullets[i].stats.dimen.h / 2, worldTime, "square", 10, this.bullets[i].stats.color, 100, 5, 0));
                        players[j].lives -= this.bullets[i].stats.damage;
                        if (gameOptions.gameMode === 1) {
                            this.score += this.bullets[i].stats.damage;
                        }
                        if (this.bullets[i].type === 6) {
                            players[j].poisonTime = 150;
                        }
                        this.bullets[i].dead = true;
                        break;
                    }
                }
            }
        }
        
        // Remove bullets that need to be removed
        for (var i = this.bullets.length - 1; i >= 0; i--) {
            if (this.bullets[i].dead) {
                this.bullets.splice(i, 1);
            }
        }
    };
    
    // Allow the player to shoot
    Player.prototype.shoot = function() {
        if (this.dead || (gameOptions.gameMode === 1 && this.deathTime > 0)) {
            return;
        }
        if (this.gunStats.shots <= 0) {
            if (gunStats[this.gun].type !== 4 || this.bullets.length < 1) {
                this.gunStats.reload ++;
                if (this.gunStats.reload > gunStats[this.gun].reload) {
                    this.gunStats.shots = gunStats[this.gun].mag;
                    this.gunStats.reload = 0;
                }
            }
        } else {
            if (
                ((this.mode === "player" && keys[this.down]) || 
                (this.mode === "bot" && this.bot.getShoot(this.y))) &&
                !this.gunStats.shot
            ) {
                this.gunStats.shots --;
                if (gunStats[this.gun].type < 3 || gunStats[this.gun].type === 5) {
                    // NORMAL BULLET
                    
                    this.bullets.push(
                        {
                            x : this.x + (this.direc === "left" ? -playerSize / 3 - (this.gun === 5 ? playerSize / 2.5 : 0) : playerSize / 3 * 4 + (this.gun === 5 ? playerSize / 2.5 : 0) - playerSize / gunStats[this.gun].dimen.w),
                            y : this.y + playerSize / 1.9 + (this.gun === 2 || this.gun === 3 ? this.gun === 3 ? blockSize / 10 : blockSize / 20 : 0),
                            startY : this.y + playerSize / 1.9,
                            time : 30,
                            ang : this.direc === "left" ? 180 : 0,
                            w : playerSize / gunStats[this.gun].dimen.w, 
                            h : playerSize / gunStats[this.gun].dimen.h,
                            stats : gunStats[this.gun],
                            dead : false,
                            div : 1
                        }
                    );
                    
                    // DOUBLE PISTOLS
                    if (gunStats[this.gun].type === 1) {
                        this.bullets.push(
                            {
                                x : this.x + (this.direc === "left" ? playerSize / 3 * 4 - playerSize / gunStats[this.gun].dimen.w : -playerSize / 3),
                                y : this.y + playerSize / 1.9 + (this.gun === 2 || this.gun === 3 ? this.gun === 3 ? blockSize / 10 : blockSize / 20 : 0),
                                ang : this.direc === "left" ? 0 : 180, 
                                w : playerSize / gunStats[this.gun].dimen.w, 
                                h : playerSize / gunStats[this.gun].dimen.h,
                                stats : gunStats[this.gun],
                                dead : false
                            }
                        );
                    }
                    
                    // BLUNDERBUSS
                    if (gunStats[this.gun].type === 5) {
                        this.knock.x += this.direc === "left" ? 5 : -5;
                        this.knock.y += -2;
                        this.bullets.push(
                            {
                                x : this.x + (this.direc === "left" ? -playerSize / 3 - (this.gun === 5 ? playerSize / 2.5 : 0) : playerSize / 3 * 4 + (this.gun === 5 ? playerSize / 2.5 : 0) - playerSize / gunStats[this.gun].dimen.w),
                                y : this.y + playerSize / 1.9 + (this.gun === 2 || this.gun === 3 ? this.gun === 3 ? blockSize / 10 : blockSize / 20 : 0),
                                startY : this.y + playerSize / 1.9,
                                time : 30,
                                ang : this.direc === "left" ? 175 : 5,
                                w : playerSize / gunStats[this.gun].dimen.w, 
                                h : playerSize / gunStats[this.gun].dimen.h,
                                stats : gunStats[this.gun],
                                dead : false
                            }
                        );
                        this.bullets.push(
                            {
                                x : this.x + (this.direc === "left" ? -playerSize / 3 - (this.gun === 5 ? playerSize / 2.5 : 0) : playerSize / 3 * 4 + (this.gun === 5 ? playerSize / 2.5 : 0) - playerSize / gunStats[this.gun].dimen.w),
                                y : this.y + playerSize / 1.9 + (this.gun === 2 || this.gun === 3 ? this.gun === 3 ? blockSize / 10 : blockSize / 20 : 0),
                                startY : this.y + playerSize / 1.9,
                                time : 30,
                                ang : this.direc === "left" ? 185 : -5,
                                w : playerSize / gunStats[this.gun].dimen.w, 
                                h : playerSize / gunStats[this.gun].dimen.h,
                                stats : gunStats[this.gun],
                                dead : false
                            }
                        );
                    }
                    useSound(gunStats[this.gun].sound);
                } else if (gunStats[this.gun].type === 3) {
                    // RICOCHET
                    
                    this.bullets.push(
                        {
                            x : this.x + (this.direc === "left" ? -playerSize / 3 - (this.gun === 5 ? playerSize / 2.5 : 0) : playerSize / 3 * 4 + (this.gun === 5 ? playerSize / 2.5 : 0) - playerSize / gunStats[this.gun].dimen.w),
                            y : this.y + playerSize / 1.9 + (this.gun === 2 || this.gun === 3 ? this.gun === 3 ? blockSize / 10 : blockSize / 20 : 0),
                            startY : this.y + playerSize / 1.9,
                            time : 0,
                            startDirec : this.direc,
                            type : gunStats[this.gun].type,
                            ang : this.direc === "left" ? 180 : 0, 
                            w : playerSize / gunStats[this.gun].dimen.w, 
                            h : playerSize / gunStats[this.gun].dimen.h,
                            stats : gunStats[this.gun],
                            dead : false
                        }
                    );
                    useSound(gunStats[this.gun].sound);
                } else if (gunStats[this.gun].type === 4) {
                    // BOMB
                    
                    this.bullets.push(
                        {
                            x : this.x + (this.direc === "left" ? -playerSize / 3 : playerSize / 3 * 4 - playerSize / gunStats[this.gun].dimen.w),
                            y : this.y + playerSize / 1.9 + (this.gun === 2 || this.gun === 3 ? this.gun === 3 ? blockSize / 10 : blockSize / 20 : 0),
                            ang : this.direc === "left" ? 180 : 0, 
                            w : playerSize / gunStats[this.gun].dimen.w, 
                            h : playerSize / gunStats[this.gun].dimen.h,
                            type : gunStats[this.gun].type,
                            time : 0,
                            grav : -jumpPower / 2,
                            stats : gunStats[this.gun],
                            sound : gunStats[this.gun].sound,
                            dead : false
                        }
                    );
                    for (var i = 0; i < blocks.length; i++) {
                        if (blocks[i].collide(this.bullets[this.bullets.length - 1].x, this.bullets[this.bullets.length - 1].y, this.bullets[this.bullets.length - 1].w, this.bullets[this.bullets.length - 1].h)) {
                            this.bullets[this.bullets.length - 1].x += (this.direc === "left" ? blockSize / 2 : -blockSize / 2);
                        }
                    }
                } else if (gunStats[this.gun].type === 6) {
                    // POISON GUN
                    
                    this.bullets.push(
                        {
                            x : this.x + (this.direc === "left" ? -playerSize / 3 - (this.gun === 5 ? playerSize / 2.5 : 0) : playerSize / 3 * 4 + (this.gun === 5 ? playerSize / 2.5 : 0) - playerSize / gunStats[this.gun].dimen.w),
                            y : this.y + playerSize / 1.9 + (this.gun === 2 || this.gun === 3 ? this.gun === 3 ? blockSize / 10 : blockSize / 20 : 0),
                            startY : this.y + playerSize / 1.9,
                            ang : this.direc === "left" ? 180 : 0,
                            w : playerSize / gunStats[this.gun].dimen.w, 
                            h : playerSize / gunStats[this.gun].dimen.h,
                            type : gunStats[this.gun].type,
                            stats : gunStats[this.gun],
                            dead : false
                        }
                    );
                    useSound(gunStats[this.gun].sound);
                } else if (gunStats[this.gun].type === 7) {
                    // FLAME THROWER
                    
                    for (var i = 0; i < 6; i++) {
                        this.flares.push(
                            new Particle(
                                this.x + (this.direc === "left" ? -playerSize / 1.5 : playerSize + playerSize / 1.5), 
                                this.y + blockSize / 1.7, 
                                (this.direc === "right" ? -5 : 185) + random(-15, 15),
                                "square",
                                random(blockSize / 6, blockSize / 3), 
                                color(255, random(50, 200), 0), 
                                120,
                                5, 
                                random(5, 8)
                            )
                        );
                        this.flares[this.flares.length - 1].damage = gunStats[this.gun].damage;
                    }
                    useSound(gunStats[this.gun].sound);
                } else if (gunStats[this.gun].type === 8) {
                    // LASER
                    
                    this.laser.time = 5;
                    this.laser.time2 = 5;
                    this.laser.x = this.x;
                    useSound(gunStats[this.gun].sound);
                } else if (gunStats[this.gun].type === 9) {
                    // KNIFE
                    
                    this.knife.go = true;
                    this.knife.x = 0;
                    useSound(gunStats[this.gun].sound);
                }
                this.gunStats.shot = true;
            } else {
                this.gunStats.inbetween ++;
                if (this.gunStats.inbetween > 5 + (this.mode === "bot" ? this.bot.shootDelay : 0)) {
                    this.bot.shootDelay = random(10);
                    this.gunStats.shot = false;
                    this.gunStats.inbetween = 0;
                }
            }
        }
    };
    
    // Allow the player's bombs to explode
    Player.prototype.detonate = function(num) {
        for (var i = 0; i < 10; i++) {
            this.flares.push(
                new Particle(
                    this.bullets[num].x + this.bullets[num].w / 2, 
                    this.bullets[num].y,
                    180 + random(180), 
                    "square", 
                    random(blockSize / 6, blockSize / 3),
                    color(255, random(50, 200), 0),
                    120, 
                    5, 
                    random(3, 6)
                )
            );
            this.flares[this.flares.length - 1].damage = gunStats[this.gun].damage;
        }
        useSound(this.bullets[num].sound);
        this.bullets[num].dead = true;
        bombShake = 10;
    };
    
    // Find if a bullet is close to another player (for bot's with bombs)
    Player.prototype.isClose = function() {
        for (var i = 0; i < players.length; i++) {
            if (players[i].dead || i === this.num) {
                continue;
            }
            for (var j = 0; j < this.bullets.length; j++) {
                if (dist(this.bullets[j].x + this.bullets[j].w / 2, this.bullets[j].y + this.bullets[j].h / 2, players[i].x + playerSize / 2, players[i].y + playerSize / 2) < playerSize) {
                    return true;
                }
            }
        }
        return false;
    };
    
    // Find if the player has run into a block
    Player.prototype.collideWithBlocks = function(mode) {
        for (var i = 0; i < blocks.length; i++) {
            if (blocks[i].collide(this.x, this.y, playerSize, playerSize)) {
                if (mode === "x") {
                    if (this.prevX < blocks[i].x) {
                        blocks[i].getAction(this, "left");
                    } else {
                        blocks[i].getAction(this, "right");
                    }
                    this.knock.x *= -0.8;
                } else {
                    if (this.prevY < blocks[i].y) {
                        blocks[i].getAction(this, "top");
                    } else {
                        blocks[i].getAction(this, "bottom");
                        if (this.mode === "bot" && this.bot.jumpCount > 2) {
                            this.bot.jumpCount --;
                        }
                    }
                }
            }
        }
    };
    
    // Reset the player's stats for a new game
    Player.prototype.setToGame = function() {
        this.x = startPositions[this.startNum].x;
        this.y = startPositions[this.startNum].y;
        this.gun = 0;
        this.canJump = false;
        this.gravity = 0;
        this.prevX = this.x;
        this.prevY = this.y;
        this.direc = this.x < 300 ? "right" : "left";
        this.shear = 0;
        this.win = false;
        this.dead = false;
        this.score = 0;
        
        this.bot.reset();
        
        // Projectiles and effects
        this.particles = [];
        this.bullets = [];
        this.flares = [];
        this.poisonTime = 0;
        this.poisonParticles = [];
        this.hurt = false;
        
        // Stats of the player's gun
        this.gunStats = {
            shots : 0,
            reload : 0,
            inbetween : 0,
            shot : false
        };
        
        // Specialized weapons
        this.laser = {
            x : this.x,
            time : 0,  // For collisions
            time2 : 0, // For drawing
            yPlus : 0
        };
        this.knife = {
            x : 0,
            go : false
        };
        this.knock = {
            x : 0,
            y : 0
        };
        
        if (gameOptions.gameMode === 0) {
            this.lives = 3;
        } else if (gameOptions.gameMode === 1) {
            this.lives = 3;
        }
    };
    
    // Upgrade the player
    Player.prototype.upgrade = function(shuffle) {
        var old = this.gun;
        this.gun = shuffle ? Math.floor(random(gunStats.length)) : this.gun + 1;
        
        // Make sure that in shuffle mode you don't get the same gun twice in a row
        while (shuffle && this.gun === old) {
            this.gun = Math.floor(random(gunStats.length));
        }
        
        this.gun = constrain(this.gun, 0, gunStats.length - 1);
        this.gunStats.shots = gunStats[this.gun].mag;
        this.gunStats.shot = false;
        this.gunStats.inbetween = 0;
        this.gunStats.reload = 0;
        
        if (old === 8 && this.bullets.length > 0) {
            this.detonate(0);
        }
    };
    
    // Kill the player
    Player.prototype.die = function() {
        if (this.dead) {
            return;
        }
        
        if (!gameOptions.delag && this.mode !== "none") {
            this.particles = [];
            for (var i = 0; i < 8; i++) {
                this.particles.push(
                    {
                        x : this.x + random(-playerSize / 4, playerSize / 4 * 3),
                        y : this.y + random(-playerSize / 4, playerSize / 4 * 3),
                        centerX : Math.floor(this.x / blockSize) * blockSize + blockSize / 2,
                        sz : random(playerSize / 3.5, playerSize / 2),
                        color : lerpColor(stats[this.Class][this.skin].fill, stats[this.Class][this.skin].stroke, 0.5),
                        opac : 150,
                        vel : random(-1, 1),
                        grav : random(1),
                        gravAmount : random(0.05, 0.1)
                    }
                );
            }
        }
        
        this.dead = true;
        this.hurt = false;
        
        if (gameOptions.gameMode === 0) {
            this.lives = 0;
            playersAlive --;
            alivePlayers = [];
            if (players.every(
                function(element) {
                    alivePlayers.push(element);
                    return element.mode === "bot" || element.dead;
                }
            ) && !allRobots()) {
                showSkip = true;
            }
            
            if (this.mode !== "none") {
                useSound(10);
                message.addMessage(stats[this.Class][this.skin].name + " is out...");
            }
        } else if (gameOptions.gameMode === 1 && this.mode !== "none") {
            findPosition = Math.floor(random(startPositions.length));
            this.x = startPositions[findPosition].x;
            this.y = startPositions[findPosition].y;
            
            this.canJump = false;
            this.gravity = 0;
            this.prevX = this.x;
            this.prevY = this.y;
            this.direc = this.x < 300 ? "right" : "left";
            this.dead = false;
            this.poisonTime = 0;
            this.poisonParticles = [];
            this.laser.time = -1;
            this.laser.time2 = -1;
            this.knife.go = false;
            this.knife.x = 0;
            this.lives = 3;
            this.deathTime = fps;
            
            // When you die in points mode you lose your gun
            this.gun = 0;
            this.gunStats.shots = gunStats[this.gun].mag;
            this.gunStats.shot = false;
            this.gunStats.inbetween = 0;
            this.gunStats.reload = 0;
        }
    };
    
    // Upgrade the player for the next round
    Player.prototype.nextRound = function(upgrade) {
		findPosition = Math.floor(random(startPositions.length));
		while (takenPositions[findPosition]) {
			findPosition = Math.floor(random(startPositions.length));
		}
		takenPositions[findPosition] = true;
		
        this.x = startPositions[findPosition].x;
        this.y = startPositions[findPosition].y;
        
        if (upgrade) {
            this.upgrade(gameOptions.shuffleGuns);
        }
        
        this.score += upgrade ? 1 : 0;
        this.canJump = false;
        this.gravity = 0;
        this.prevX = this.x;
        this.prevY = this.y;
        this.direc = this.x < 300 ? "right" : "left";
        this.shear = 0;
        this.dead = false;
        this.poisonTime = 0;
        this.poisonParticles = [];
        this.laser.x = this.x;
        this.laser.time = -1;
        this.laser.time2 = -1;
        this.knife.go = false;
        this.knife.x = 0;
        this.hurt = false;
        
        this.bot.reset();
        
        if (gameOptions.gameMode === 0) {
            this.bullets = [];
            this.particles = [];
            this.flares = [];
            this.lives = 3;
            if (this.score >= gameOptions.rounds) {
                transition.reset(win);
                winnerC = this.Class;
                winnerS = this.skin;
            }
            if (upgrade) {
                if (this.score < gameOptions.rounds) {
                    message.addMessage(stats[this.Class][this.skin].name + " now has the " + gunStats[this.gun].name + "!");
                }
                if (this.score === gameOptions.rounds - 1) {
                    message.addMessage(stats[this.Class][this.skin].name + " only needs one more point to win!");
                }
            }
        }
    };
    
    // Set the player's skin
    Player.prototype.setSkin = function(skin, Class) {
        this.skin = skin;
        this.Class = Class;
    };
    
    return Player;
})();

/** MOB CONSTRUCTOR **/
Mob = (function() {
    // Make a new mob
    Mob = function(x, y, type, lev) {
        // Basic attributes
        this.x = x * blockSize + (blockSize - playerSize) / 2;
        this.y = y * blockSize + (blockSize - playerSize);
        this.prevX = this.x;
        this.prevY = this.y;
        this.type = type;
        this.lev = lev;
        this.bot = new Robot();
        this.dead = false;
        this.direc = "left";
        
        // Mob stats
        this.attrSet = mobStats[this.type];
        this.fill = this.attrSet.fill[this.lev];
        this.stroke = this.attrSet.stroke[this.lev];
        this.life = this.attrSet.life[this.lev];
        this.damage = this.attrSet.damage[this.lev];
        this.name = this.attrSet.name[this.lev];
        
        // Movement
        this.gravity = 0;
        this.canJump = false;
        this.veloc = 0;
        this.shear = 0; // Slight shearing
        
        /*
         - Phantoms - Opacity
         - Turrets - Cannon angle
        */
        this.num = this.type === 1 ? 200 : 90;
        
        // For Turrets
        this.cannonDirec = this.x < width / 2 ? 1 : -1;
        this.fireTime = fps * 5;
        this.bullets = [];
        this.hide = false;
        
        // For Fragmenters
        this.knock = 0;
    };
    
    // Draw the mob
    Mob.prototype.display = function() {
        if (this.type === 2) {
            rectMode(CENTER);
            fill(20, 5, 10);
            for (var i = this.bullets.length - 1; i >= 0; i--) {
                rect(this.bullets[i].x, this.bullets[i].y, this.bullets[i].sz, this.bullets[i].sz);
            }
            rectMode(CORNER);
        }
        
        pushMatrix();
        translate(this.x + playerSize / 2, this.y + playerSize / 2);
        scale(this.direc === "left" ? 1 : -1, 1);
        rotate(90);
        shear(90 + this.shear, 1, 1);
        rotate(-90);
        if (this.hide) {
            rotate(sin(worldTime * 60) * 3);
        }
        drawMob(-playerSize / 2, -playerSize / 2, playerSize, this.type, this.lev, this.num);
        popMatrix();
    };
    
    // Move the mob
    Mob.prototype.move = function() {
        if (this.type === 0) {
            this.prevX = this.x;
            this.prevY = this.y;
            void(worldTime % 10 === 0 && this.bot.findTarget(this, players));
            
            if (Math.abs(this.knock) < 0.1) {
                var move = this.bot.getXMove(this.x, this.y);
                if (move === -1) {
                    this.x -= playerSpeed / 1.2;
                    this.direc = "left";
                    this.shear += Math.smooth(this.shear, 5, 4);
                } else if (move === 1) {
                    this.x += playerSpeed / 1.2;
                    this.direc = "right";
                    this.shear += Math.smooth(this.shear, 5, 4);
                } else {
                    this.shear += Math.smooth(this.shear, 0, 4);
                }
            } else {
                this.shear += Math.smooth(this.shear, 0, 4);
                this.x += this.knock;
                this.knock += Math.smooth(this.knock, 0, 10);
            }
            
            this.collideWithBlocks("x");
            this.gravity += gravityAmount;
            this.y += this.gravity;
            
            if (this.y > height) {
                this.dead = true;
            }
            
            this.collideWithBlocks("y");
            
            if (this.canJump && this.bot.getYMove(this.x, this.y, this.prevX, this.prevY) && Math.abs(this.knock) < 0.1) {
                this.gravity = -jumpPower;
            }
            this.canJump = false;
            
            // Particle parameters:
            // x, y, ang, shape, sz, color, opac, fade, speed
            if (worldTime % 10 === 0 && !gameOptions.delag) {
                particles.push(
                    new Particle(
                        this.x + playerSize / 3 * (this.direc === "left" ? 2 : 1),
                        this.y + playerSize / 4,
                        this.direc === "left" ? random(-90) : random(181, 270), 
                        "square", 
                        random(10, 15),
                        this.fill, 
                        random(60, 100), random(4, 5), random(2, 3)
                    )
                );
            }
            
            this.lev = this.life - 1;
            
            for (var i = 0; i < players.length; i++) {
                if (this.collide(players[i].x, players[i].y, playerSize, playerSize) && !players[i].dead && players[i].mode !== "none") {
                    players[i].lives -= 0.1;
                    useSound(13);
                    this.gravity = -jumpPower / 2.5;
                    if (this.prevX > players[i].prevX) {
                        this.knock = 5;
                    } else {
                        this.knock = -5;
                    }
                    players[i].knock.x = (players[i].x - this.x) / 5;
                    players[i].knock.y = (players[i].y - (this.y + playerSize / 2)) / 5;
                    if (this.bot.target.dead) {
                        this.bot.target = undefined;
                    }
                }
            }
        } else if (this.type === 1) {
            this.y -= 1 + this.lev;
            
            for (var i = 0; i < players.length; i++) {
                if (this.collide(players[i].x, players[i].y, playerSize, playerSize)) {
                    this.dead = true;
                    players[i].lives -= (this.lev + 1) / 2;
                    useSound(12);
                }
            }
            
            this.num = map(sin((this.y - 600) * 4), -1, 1, 0, 200);
        } else if (this.type === 2) {
            this.num += this.cannonDirec;
            
            if (this.lev === 0) {
                if (this.num < 0 || this.num > 180 || (this.x < blockSize && this.num < 90) || (this.x > width - blockSize && this.num > 90)) {
                    this.cannonDirec *= -1;
                }
            } else {
                var dst = Infinity, playerDst, target = 0, ang;
                for (var i = 0; i < players.length; i++) {
                    
                    if (players[i].y <= this.y + playerSize / 2 && !players[i].dead) {
                        playerDst = dist(this.x, this.y, players[i].x, players[i].y);
                        if (playerDst < dst) {
                            dst =  playerDst;
                            target = i;
                        }
                    }
                }
                ang = atan2(this.y - players[target].y, this.x - players[target].x);
                this.cannonDirec = 2 * (ang > this.num ? 1 : -1);
            }
            
            this.num = constrain(this.num, 0, 180);
            
            this.fireTime --;
            if (this.fireTime <= 0 && !this.hide) {
                this.shoot();
                this.fireTime = (2 - this.lev) * fps * random(0.75, 2);
            }
            
            for (var i = this.bullets.length - 1; i >= 0; i--) {
                // Move Turret bullets
                this.bullets[i].x += cos(this.bullets[i].ang) * 5;
                this.bullets[i].y += sin(this.bullets[i].ang) * 5;
                
                // Collide Turret bullets with players
                for (var j = 0; j < players.length; j++) {
                    if (collide(this.bullets[i].x, this.bullets[i].y, this.bullets[i].sz, this.bullets[i].sz, players[j].x, players[j].y, playerSize, playerSize) && !players[j].dead) {
                        this.bullets[i].dead = true;
                        players[j].lives -= 0.5;
                    }
                }
                
                // Collide Turret bullets with blocks
                for (var j = 0; j < blocks.length; j++) {
                    if (blocks[j].collide(this.bullets[i].x, this.bullets[i].y, this.bullets[i].sz, this.bullets[i].sz)) {
                        blocks[j].anim2 = 5;
                        this.bullets[i].dead = true;
                    }
                }
                
                if (this.bullets[i].x < -this.bullets[i].sz || this.bullets[i].x > width + this.bullets[i].sz || this.bullets[i].y < -this.bullets[i].sz || this.bullets[i].y > height + this.bullets[i].sz) {
                    this.bullets[i].dead = true;
                }
            }
            for (var i = this.bullets.length - 1; i >= 0; i--) {
                if (!gameOptions.delag && this.bullets[i].dead) {
                        particles.push(
                            new Particle(
                                this.bullets[i].x, 
                                this.bullets[i].y, worldTime, "square", 10, color(0, 0, 0), 100, 5, 0
                            )
                        );
                    this.bullets.splice(i, 1);
                }
            }
            
			if (playersAlive < 3) {
			    for (var i = 0; i < blocks.length; i++) {
			        var fX = Math.floor(this.x / blockSize) * blockSize;
			        var fY = Math.floor(this.y / blockSize + 1) * blockSize;
			        
			        if (blocks[i].x === fX && blocks[i].y === fY) {
			            return;
			        }
			    }
			    this.hide = true;
			}
			if (this.hide && this.bullets.length === 0) {
			    this.dead = true;
			}
        }
    };
    
    // For turrets
    Mob.prototype.shoot = function() {
        useSound(2);
        this.fireTime += 5;
        this.bullets.push({x : this.x + playerSize / 2, y : this.y + playerSize / 3, ang : this.num + 180, sz : 5});
    };
    
    // Collide with another object
    Mob.prototype.collide = function(x, y, w, h) {
        return collide(this.x, this.y + (this.type === 2 ? playerSize / 6 : 0), playerSize, playerSize * (this.type === 2 ? 5 / 6 : 1), x, y, w, h);
    };
    
    // Find if the mob has run into a block
    Mob.prototype.collideWithBlocks = function(mode) {
        for (var i = 0; i < blocks.length; i++) {
            if (blocks[i].collide(this.x, this.y, playerSize, playerSize)) {
                if (mode === "x") {
                    if (this.prevX < blocks[i].x) {
                        blocks[i].getAction(this, "left");
                    } else {
                        blocks[i].getAction(this, "right");
                    }
                } else {
                    if (this.prevY < blocks[i].y) {
                        blocks[i].getAction(this, "top");
                    } else {
                        blocks[i].getAction(this, "bottom");
                    }
                }
            }
        }
    };
    
    // For Fragmenters
    Mob.prototype.die = function() {
        if (!gameOptions.delag) {
            this.particles = [];
            for (var i = 0; i < 8; i++) {
                particles.push(
                    new Particle(
                        this.x + random(0, playerSize),
                        this.y + random(0, playerSize),
                        this.direc === "left" ? random(-90) : random(181, 270), 
                        "square", 
                        random(playerSize / 3.5, playerSize / 2),
                        this.fill, 
                        random(60, 150), random(4, 5), random(2, 3)
                    )
                );
            }
        }
        void (this.type === 0 && useSound(11));
    };
    
    return Mob;
})();

/** BLOCK CONSTRUCTOR **/
Block = (function() {
    //  Block attributes
    var basicAction = {
        left : function(player, self) {
            player.x = self.x - playerSize;
        }, right : function(player, self) {
            player.x = self.x + blockSize;
        }, top : function(player, self) {
            player.y = self.y - playerSize;
            player.canJump = true;
            player.gravity = 0;
        }, bottom : function(player, self) {
            player.y = self.y + blockSize;
            player.gravity = 0;
        }
    };
    
    var actions = {
        left : [
            basicAction.left,
            basicAction.left,
            basicAction.left,
            function() {    
                return;
            }, function() {
                return;
            },
            basicAction.left,
            basicAction.left,
            function() {
                return;
            },
            basicAction.left,
            basicAction.left,
            basicAction.left,
            basicAction.left
        ], right : [
            basicAction.right,
            basicAction.right,
            basicAction.right,
            function() {    
                return;
            }, function() {
                return;
            },
            basicAction.right,
            basicAction.right,
            function() {
                return;
            },
            basicAction.right,
            basicAction.right,
            basicAction.right,
            basicAction.right
        ], top : [
            basicAction.top,
            basicAction.top,
            function(player, self) {
                player.y = self.y - playerSize;
                player.gravity = -jumpPower * 1.75;
                self.anim = 5;
            }, function() {    
                return;
            }, function() {
                return;
            },
            basicAction.top,
            basicAction.top,
            function() {
                return;
            },
            basicAction.top,
            basicAction.top,
            basicAction.top,
            basicAction.top
        ], bottom : [
            basicAction.bottom,
            basicAction.bottom,
            basicAction.bottom,
            function() {    
                return;
            }, function() {
                return;
            },
            basicAction.bottom,
            basicAction.bottom,
            function() {
                return;
            },
            basicAction.bottom,
            basicAction.bottom,
            basicAction.bottom,
            basicAction.bottom
        ]
    };
    
    var heights = {
        0 : [1, 1, 1, 1],
        1 : [1, 2, 1, 1],
        2 : [1, 1, 1, 1],
        3 : [1, 1, 1, 1],
        4 : [1, 1, 1, 1],
        5 : [1, 1, 1, 1],
        6 : [1, 1, 1, 1],
        7 : [1, 1, 1, 1],
        8 : [1, 1, 1, 1],
        9 : [1, 1, 1, 1],
        10 : [1, 1, 1, 1],
        11 : [1, 1, 1, 1]
    };
    
    var curChar, leftChar, rightChar;
    
    // Make a new block
    Block = function(x, y, type) {
        this.type = Number(type);
        this.x = x * blockSize;
        this.y = y * blockSize;
        this.w = blockSize;
        this.h = heights[level][this.type] * blockSize;
        this.y -= this.h - blockSize;
        this.dead = false;
        this.lives = 3;
        this.anim = 0;
        this.anim2 = 0;
        this.isTop = this.y > 0 && MAP[this.y / blockSize - 1][this.x / blockSize] === " ";
    };
    
    // Draw the block
    Block.prototype.display = function() {
        pushMatrix();
        translate(this.x, this.y);
        curChar = MAP[this.y / blockSize].charAt(this.x / blockSize);
        leftChar = MAP[this.y / blockSize].charAt(this.x / blockSize - 1);
        rightChar = MAP[this.y / blockSize].charAt(this.x / blockSize + 1);
        if (this.anim > 0) {
            translate(this.w / 2, this.anim);
            scale(1 + this.anim / 15, 1);
            translate(-this.w / 2, 0);
        }
        
        if (this.anim2 > 0) {
            translate(0, this.h / 2);
            scale(1, 1 + this.anim2 / 15);
            translate(0, -this.h / 2);
        }
        
        var char0 = "0";
        var char1 = "1";
        var blank = " ";
        if (this.type === 0) {
            if (this.isTop) {
                if (leftChar !== char0 && (MAP[this.y / blockSize + 1] && MAP[this.y / blockSize + 1][this.x / blockSize] === blank)) {
                    if (rightChar !== blank) {
                        drawTile(5);
                    } else {
                        if (leftChar !== blank) {
                            drawTile(6);
                        } else {
                            drawTile(7);
                        }
                    }
                } else if (rightChar === blank && leftChar !== blank && (MAP[this.y / blockSize + 1] && MAP[this.y / blockSize + 1][this.x / blockSize] === blank)) {
                    drawTile(6);
                } else {
                    drawTile(4);
                }
            } else if (leftChar !== char0 && (MAP[this.y / blockSize + 1] && MAP[this.y / blockSize + 1][this.x / blockSize] === blank)) {
                if (rightChar === char0) {
                    drawTile(1);
                } else {
                    drawTile(3);
                }
            } else if (rightChar !== char0 && leftChar === char0 && (MAP[this.y / blockSize + 1] && MAP[this.y / blockSize + 1][this.x / blockSize] === blank)) {
                drawTile(2);
            } else if (sin(this.y / blockSize * 175 + this.x / blockSize * 55) < 0) {
                drawTile(8);
            } else {
                drawTile(0);
            }
        } else if (this.type === 1) {
            if (level === 1) {
                drawSnowman(0, 0, this.w, this.h, true);
                imageMode(CENTER);
                for (var i = 0; i < 3; i++) {
                    if (i >= this.lives) {
                        image(images.lives[0], i * this.w / 2, this.h / 5 * 3.9, playerSize / 2, playerSize / 2);
                    } else {
                        image(images.lives[10], i * this.w / 2, this.h / 5 * 3.9, playerSize / 2, playerSize / 2);
                    }
                }
                imageMode(CORNER);
            } else if (twoFull[level]) {
                if (this.isTop) {
                    if (leftChar !== char1 && (MAP[this.y / blockSize + 1] && MAP[this.y / blockSize + 1][this.x / blockSize] === blank)) {
                        if (rightChar !== blank) {
                            drawTile(14);
                        } else {
                            if (leftChar !== blank) {
                                drawTile(15);
                            } else {
                                drawTile(16);
                            }
                        }
                    } else if (rightChar === blank && leftChar !== blank && (MAP[this.y / blockSize + 1] && MAP[this.y / blockSize + 1][this.x / blockSize] === blank)) {
                        drawTile(15);
                    } else {
                        drawTile(13);
                    }
                } else if (leftChar !== char1 && (MAP[this.y / blockSize + 1] && MAP[this.y / blockSize + 1][this.x / blockSize] === blank)) {
                    if (rightChar === char1) {
                        drawTile(10);
                    } else {
                        drawTile(12);
                    }
                } else if (rightChar !== char1 && leftChar === char1 && (MAP[this.y / blockSize + 1] && MAP[this.y / blockSize + 1][this.x / blockSize] === blank)) {
                    drawTile(11);
                } else if (sin(this.y / blockSize * 175 + this.x / blockSize * 55) < 0) {
                    drawTile(17);
                } else {
                    drawTile(9);
                }
            } else {
                drawTile(9);
            }
        } else if (this.type < 4) {
            noStroke();
            fill(lerpColor(blockColors[level][this.type - 2], color(10, 0, 40), 0.25));
            rect(0, 0, blockSize, blockSize);
        }
        popMatrix();
    };
    
    // Find if the block is touching something else
    Block.prototype.collide = function(x, y, w, h) {
        if (
            (level === 7 && this.type === 1) || this.type > 1) {
            return false;
        }
        return collide(this.x, this.y, this.w, this.h, x, y, w, h);
    };
    
    // Find what to do if the block touches a player
    Block.prototype.getAction = function(player, side) {
        if (this.type === 0) {
            basicAction[side](player, this);
        } else {
            actions[side][level](player, this);
        }
    };
    
    // Animate blocks slightly
    Block.prototype.animate = function() {
        this.anim += Math.smooth(this.anim, 0, 6);
        this.anim2 += Math.smooth(this.anim2, 0, 6);
        
        if (this.anim < 0.1) {
            this.anim = 0;
        }
        if (this.anim2 < 0.1) {
            this.anim2 = 0;
        }
    };
    
    return Block;
})();

// List of players
players = [
    new Player(0, 0, {
        left : LEFT,
        right : RIGHT,
        up : UP,
        down : DOWN
    }), new Player(1, 1, {
        left : 65,
        right : 68,
        up : 87,
        down : 83
    }), new Player(2, 2, {
        left : 71,
        right : 74,
        up : 89,
        down : 72
    }), new Player(3, 3, {
        left : 76,
        right : 222,
        up : 80,
        down : 186
    })
];
var playerControls = "Arrow keys|WASD|YGHJ|PL:\"".split("|");

// Mist [menu]
mist = (function() {
    mist = { 
        points : [
            {x : 50, y : 550, sz : 8},
            {x : 140, y : 570, sz : 4},
            {x : 80, y : 460, sz : 3},
            {x : 550, y : 540, sz : 9},
            {x : 230, y : 580, sz : 5},
            {x : 300, y : 590, sz : 4},
            {x : 400, y : 580, sz : 6},
            {x : 350, y : 510, sz : 3}
        ]
    };
    
    mist.pack = function() {
        drawSnowman(440, 520, 60, 120, false);
        drawViking(80, 530, 50, false);
        noStroke();
        fill(255, 255, 255, 30);
        pushMatrix();
        translate(60, 470);
        rotate(-40);
        for (var i = 0; i < 7; i++) {
            rect(0, 0, 12, 5);
            rotate(10);
            translate(30, 0);
        }
        popMatrix();
        fill(255, 255, 255, 15);
        for (var i = 0; i < this.points.length; i++) {
            for (var j = 0; j < this.points[i].sz; j++) {
                ellipse(this.points[i].x, this.points[i].y, j * 30 + sin(worldTime * 3 + i * 150) * 5, j * 30 + sin(worldTime * 3 + i * 150) * 5);
            }
        }
    };
    
    return mist;
})();

// Snow [2nd arena]
snow  = (function() {
    snow = {
        particles : []
    };
    
    for (var i = 0; i < 200; i++) {
        snow.particles.push({x : random(width), y : random(height), z : random(3, 7), phase : random(360), opac : random(60, 100)});
    }
    
    snow.run = function() {
        if (gameOptions.delag) {
            return;
        }
        
        for (var i = 0; i < this.particles.length; i++) {
            this.particles[i].y += this.particles[i].z / 2.5;
            if (this.particles[i].y > height - blockSize * 1.5) {
                this.particles[i].opac -= 5;
            }
            if (this.particles[i].opac <= 0) {
                this.particles[i].z = random(3, 7);
                this.particles[i].x = random(width);
                this.particles[i].y = -this.particles[i].z / 2;
                this.particles[i].phase = random(360);
                this.particles[i].opac = random(60, 100);
            }
        }
    };
    
    snow.display = function() {
        if (gameOptions.delag) {
            return;
        }
        
        noStroke();
        for (var i = 0; i < this.particles.length; i++) {
            fill(255, 255, 255, this.particles[i].opac);
            ellipse(this.particles[i].x + sin(worldTime * 2 + this.particles[i].phase) * this.particles[i].z * 2.5, this.particles[i].y, this.particles[i].z, this.particles[i].z);
        }
    };
    
    return snow;
})();

// Controls the viking [fourth arena]
viking = (function() {
    
    // viking object
	viking = {};
	
	// run method
	viking.run = function() {
		if (this.timer <= 0) {
			this.x += this.speed * (this.side === "right" ? -1 : 1);
			if ((this.side === "left" && this.x > width / 2 * 3 - this.sz) || (this.side === "right" && this.x < -width / 2)) {
				this.side = this.side === "left" ? "right" : "left";
				if (this.side === "left") {
                    this.x = -width / 2;
                } else {
                    this.x = width / 2 * 3 - this.sz;
                }
                this.y = Math.floor(random(3)) * this.sz;
                
				for (var i = 0; i < players.length; i++) {
					players[i].hurt = false;
				}
				
				this.frames = fps;
				this.timer = this.startTime;
			}
		} else {
            this.frames --;
            if (this.frames <= 0) {
                this.frames = fps;
                this.timer --;
            }
		}
	};
	
	// collision function
	viking.collision = function() {
		for (var i = 0; i < players.length; i++) {
			if (players[i].hurt || players[i].dead) {
				continue;
			}
			if (collide(this.x, this.y, this.sz, this.sz, players[i].x, players[i].y, playerSize, playerSize) || this.helmetCollide(players[i].x, players[i].y, playerSize, playerSize)) {
				players[i].hurt = true;
				players[i].lives --;
				players[i].knock.x = ((players[i].x + playerSize / 2) - (this.x + this.sz / 2)) / 15;
                players[i].knock.y = -constrain(Math.abs((players[i].y - (this.y + this.sz)) / 12), 10, 15);
                useSound(13);
			}
		}
	};
	
	// collide the helmet (circle to rect)
	viking.helmetCollide = function(x, y, w, h) {
	    var rad = this.sz * 0.6;
	    var cX = constrain(this.x + this.sz / 2, x, x + w);
	    var cY = constrain(this.y + this.sz / 4, y, y + h);
	    
	    return dist(cX, cY, this.x + this.sz / 2, this.y + this.sz / 4) < rad;
	};
	
	// pack method
	viking.pack = function() {
        this.run();
        this.collision();
	};
	
	// display method
	viking.display = function() {
        if (this.timer <= 0) {
            drawViking(this.x, this.y, this.sz + sin(worldTime * 5) * 5, true);
        }   
	};
	
	// txt method
	viking.txt = function() {
		textFont(fonts[16]);
		fill(20, 20, 40, 120);
		textAlign(CENTER, CENTER);
		if (this.timer > 0) {
		    fixTxt(this.timer + " seconds until viking", width / 2, blockSize / 2 * 3);
		} else {
		    fixTxt("Viking is here!", width / 2, blockSize / 2 * 3);
		}
		
	};
	
	// reset method
	viking.reset = function() {
		this.x = -width / 2;
	    this.y = Math.floor(random(3)) * this.sz;
		this.timer = this.startTime;
		this.side = "left";
	};
	
	// init method
	viking.init = function() {
		this.x = -width / 2;
		this.y = 0;
		this.sz = 200;
		this.startTime = 6;
		this.timer = this.startTime;
		this.frames = fps;
		this.side = "left";
		this.speed = playerSpeed;
	};
	
	viking.init();
	
	return viking;
})();

// Controls the lava [fifth arena]
lavaBlock = (function() {
    
    // lavaBlock object
	lavaBlock = {};
	
	// run method
	lavaBlock.run = function() {
	    if (this.waitTimer > 0) {
	        this.frames --;
			
			if (this.frames <= 0) {
				this.waitTimer --;
				this.frames = fps;
			}
			return;
	    }
		switch (this.mode) {
			case 0:
				this.opac += Math.smooth(this.opac, 255, 6);
				if (this.opac > 254) {
					this.opac = 255;
					this.mode ++;
				}
				break;
			case 1:
				this.yPlus += Math.smooth(this.yPlus, -blockSize / 8 * 7, 6);
				
				if (this.yPlus + blockSize / 8 * 7 < 0.1) {
					this.yPlus = -blockSize / 8 * 7;
					this.mode++;
				}
				break;
			case 2:
				this.frames --;
				
				if (this.frames <= 0) {
					this.timer --;
					this.frames = fps;
				}
				if (this.timer === 0) {
				    this.timer = this.startTime;
					this.mode++;
				}
				break;
			case 3:
				this.yPlus += Math.smooth(this.yPlus, 0, 6);
				
				if (this.yPlus > -0.1) {
					this.yPlus = 0;
					this.mode++;
				}
				break;
			case 4:
				this.opac += Math.smooth(this.opac, 0, 4);
				if (this.opac < 1) {
					this.opac = 0;
					if (this.shouldWork()) {
						this.choose();
						this.mode = 0;
						for (var i = 0; i < players.length; i++) {
							players[i].hurt = false;
						}
					}
				}	
				break;
		}
		
		this.h = map(this.yPlus, 0, -blockSize / 8 * 7, blockSize / 4, blockSize / 8 * 7);
	};
	
	// collision method
	lavaBlock.collision = function() {
		if (this.yPlus < 0) {
			for (var i = 0; i < players.length; i++) {
				if (players[i].hurt || players[i].dead) {
					continue;
				}
				if (collide(this.x, this.y + this.yPlus, blockSize, this.h, players[i].x, players[i].y, playerSize, playerSize)) {
					players[i].hurt = true;
					players[i].lives --;
					players[i].knock.x = ((players[i].x + playerSize / 2) - (this.x + blockSize / 2)) / 6;
					players[i].gravity = -Math.abs(players[i].gravity);
					useSound(5);
				}
			}
		}
	};
	
	// choose method
	lavaBlock.choose = function() {
		this.index = Math.floor(random(blocks.length));
	
        while (!blocks[this.index].isTop || !this.find()) {
            this.index = Math.floor(random(blocks.length));
        }
	    
		this.x = blocks[this.index].x;
		this.y = blocks[this.index].y;
	};
	
	// find method
	lavaBlock.find = function() {
        for (var i = 0; i < blocks.length; i++) {
            if (collide(blocks[this.index].x, blocks[this.index].y - blockSize, blockSize, blockSize, blocks[i].x, blocks[i].y, blockSize, blockSize)) {
                return false;
            }
        }
        return true;
	};
	
	// pack method
	lavaBlock.pack = function() {
		this.run();
		this.collision();
	};
	
	// display method
	lavaBlock.display = function() {
		fill(230, 40, 20, this.opac);
		arc(this.x + blockSize / 3, this.y + this.yPlus, worldTime % blockSize / 4, worldTime % blockSize / 4, 181, 360);
		arc(this.x + blockSize / 3 * 2, this.y + this.yPlus, (worldTime + 20) % blockSize / 5, (worldTime + 20) % blockSize / 5, 181, 360);
		
		fill(255, 115 + sin(worldTime * 5) * 10, 10 + sin(worldTime * 5) * 10, this.opac);
		rect(this.x, this.y + this.yPlus, blockSize, this.h, 0, 0, map(this.h, blockSize / 4, blockSize / 8 * 7, blockSize / 5, 0), map(this.h, blockSize / 4, blockSize, blockSize / 5, 0));
	};
	
	// shouldWork method
	lavaBlock.shouldWork = function() {
		return blocks.length > 1;
	};
	
	// reset method
	lavaBlock.reset = function() {
		this.choose();
		
		this.mode = 0;
		
		this.timer = this.startTime;
		this.waitTimer = this.startTime;
		this.frames = fps;
		
		this.opac = 0;
		
		this.yPlus = 0;
		this.h = blockSize / 4;
	};
	
	// init method
	lavaBlock.init = function() {
		this.index = 0;
		
		this.mode = 0;
		
		this.startTime = 3;
		this.timer = this.startTime;
		this.waitTimer = this.startTime;
		this.frames = fps;
		
		this.opac = 0;
		this.x = 0;
		this.y = 0;
		this.yPlus = 0;
		this.h = blockSize / 4;
	};
	
	lavaBlock.init();
	
	return lavaBlock;
})();

// Controls the portal [sixth arena]
portal = (function() {
	
	// portal object
	portal = {};
	
	// move method
	portal.move = function() {
	    if (blocks.length < 51) {
            if (!gameOptions.delag) {
                this.opac -= 5;
            }
            return;
        } else {
            this.opac = 100;
            
        }
        
		for (var i = 0; i < players.length; i++) {
			if (collide(players[i].x, players[i].y, playerSize, playerSize, this.x, this.y, blockSize, blockSize)) {
                if (!gameOptions.delag) {
                    for (var j = 0; j < 10; j++) {
                        particles.push(
                            new Particle(
                                random(players[i].x, players[i].x + playerSize),
                                random(players[i].y + playerSize / 5 * 2, players[i].y + playerSize),
                                -90 + random(-3, 3),
                                "circle",
                                random(6, 10),
                                lerpColor(stats[players[i].Class][players[i].skin].fill, stats[players[i].Class][players[i].skin].stroke, 0.5),
                                random(140, 160),
                                random(3, 6),
                                random(0.5, 1.5)
                            )
                        );
                    }
                }
				
				players[i].shrink = 0;
				players[i].y = this.y + (this.mode === 2 ? blockSize * 9 : 0);
				players[i].x += this.mode === 0 ? -blockSize * 2 : this.mode === 1 ? blockSize * 2 : -blockSize;
				this.mode = (this.mode + ~~random(1, 3)) % 3;
				
				useSound(9);
			}
			
			for (var j = 0; j < players[i].bullets.length; j++) {
                if (collide(
                    players[i].bullets[j].x,
                    players[i].bullets[j].y,
                    players[i].bullets[j].w,
                    players[i].bullets[j].h, 
                    this.x, this.y, blockSize, blockSize)
                ) {
                    // BOMBS AND RICOCHET BULLETS
                    if (players[i].bullets[j].type === 3 || players[i].bullets[j].type === 4) {
                        useSound(9);
                        if (players[i].bullets[j].type === 3) { // RICOCHET
                            players[i].bullets[j].ang = this.mode === 0 ? 180 : 0;
                            players[i].bullets[j].x += this.mode === 0 ? -blockSize - players[i].bullets[j].w : this.mode === 1 ? blockSize * 2 - players[i].bullets[j].w : -players[i].bullets[j].w;
                            players[i].bullets[j].y = this.y + blockSize / 2 + (this.mode === 2 ? blockSize * 9 : 0);
                        } else { // BOMB
                            players[i].bullets[j].x += this.mode === 0 ? -blockSize * 2 : this.mode === 1 ? blockSize * 2 : -blockSize;
                            players[i].bullets[j].y = this.y + blockSize / 3 + (this.mode === 2 ? blockSize * 9 : 0);
                        }
			            this.mode = (this.mode + ~~random(1, 3)) % 3;
                        if (!gameOptions.delag) {
                            for (var k = 0; k < 10; k++) {
                                particles.push(
                                    new Particle(
                                        random(powerUp.x, powerUp.x + playerSize),
                                        random(powerUp.y + playerSize / 5 * 2, powerUp.y + playerSize),
                                        -90 + random(-3, 3),
                                        "circle",
                                        random(6, 10),
                                        color(225, 210, 255),
                                        random(140, 160),
                                        random(3, 6),
                                        random(0.5, 1.5)
                                    )
                                );
                            }
                        }
                    }
			    }
			}
		}
		
		// Power-ups
		if (gameOptions.gameMode === 1 && collide(this.x, this.y, blockSize, blockSize, powerUp.x - playerSize / 2, powerUp.y - playerSize / 2, playerSize, playerSize)) {
            if (!gameOptions.delag) {
                for (var i = 0; i < 10; i++) {
                    particles.push(
                        new Particle(
                            random(powerUp.x, powerUp.x + playerSize),
                            random(powerUp.y + playerSize / 5 * 2, powerUp.y + playerSize),
                            -90 + random(-3, 3),
                            "circle",
                            random(6, 10),
                            color(225, 210, 255),
                            random(140, 160),
                            random(3, 6),
                            random(0.5, 1.5)
                        )
                    );
                }
            }
            
			powerUp.x += this.mode === 0 ? -blockSize * 2 : this.mode === 1 ? blockSize * 2 : -blockSize;
			powerUp.y = this.y + (this.mode === 2 ? blockSize * 9 : 0);
			this.mode = (this.mode + ~~random(1, 3)) % 3;
			
			useSound(9);
        }
	};
	
	// display method   
    portal.display = function() {
		pushMatrix();
		translate(this.x, this.y);
		
		noStroke();
		fill(10, 10, 40, this.opac * 0.6);
		for (var i = 0; i < 5; i++) {
            ellipse(blockSize / 2, blockSize / 2, blockSize / 2 + i * blockSize / 5, blockSize / 2 + i * blockSize / 5);
		}
		
		noFill();
		strokeWeight(1);
		for (var i = 0; i < blockSize / 4; i++) {
		    stroke(255, 130, 50, map(i, 0, blockSize / 4, this.opac * 0.1, this.opac * 0.8));
		    ellipse(blockSize / 2, blockSize / 2, i * 5 + sin(worldTime * 3 + i * 117) * 2, i * 5 + sin(worldTime * 3 + i * 117) * 2);
		}
		
		stroke(255, 130, 50, this.opac * 0.8);
		for (var i = 0; i < 100; i++) {
		    fill(255, 130, 50, (80 + sin(i * 173 + worldTime) * 3) * this.opac / 100);
		    ellipse(blockSize / 2 + cos(i * 185) * blockSize * (1 + Math.abs(sin(i * 241 + worldTime * 3 + 130) / 2)) / 2.2, blockSize / 2 + sin(i * 185) * blockSize * (1 + Math.abs(sin(i * 317 + worldTime * 3) / 2)) / 2.2, 2.5 + sin(worldTime * 6 + i * 213) * 2, 2.5 + sin(worldTime * 6 + i * 213) * 2);
		}
		popMatrix();
	};
	
	// init method
	portal.init = function() {
		this.mode = ~~random(3);
		this.x = blockSize * 8;
		this.y = blockSize * 4;
		this.opac = 100;
	};
	
	portal.init();
	
	return portal;
})();

// Controls the current [eighth arena]
current = (function() {
    
    // current object
	current = {
	    fade : 80,
	};
	
	// move method
	current.move = function() {
	    if (playersAlive < 3) {
	        this.fade += Math.smooth(this.fade, -32, 20);
	        return;
	    } else {
	        this.fade = 80;
	    }
	    
		for (var i = 0; i < players.length; i++) {
			players[i].touchedCurrent = 0;
		}
		
	    if (this.fade < -30) {
	        return;
	    }
	    
		this.timer ++;
		
		for (var i = 0; i < players.length; i++) {
			if (players[i].dead) {
				continue;
			}
			
			if (collide(width - blockSize, 0, blockSize, height - blockSize * 2, players[i].x, players[i].y, playerSize, playerSize)) {
				players[i].gravity = 0;
				players[i].canJump = false;
				players[i].touchedCurrent = 1;
			} else if (collide(0, 0, width - blockSize, blockSize, players[i].x, players[i].y, playerSize, playerSize)) {
				players[i].canJump = true;
				players[i].x += this.speed;
				if (players[i].x <= blockSize) {
				    players[i].y -= this.speed;
				}
			} else if (collide(0, blockSize, blockSize, height - blockSize * 2, players[i].x, players[i].y, playerSize, playerSize)) {
				players[i].gravity = 0;
				players[i].canJump = false;
				players[i].touchedCurrent = -1;
			}
		}
	};
	
	// display method
	current.display = function() {
	    if (this.fade < -30) {
	        return;
	    }
	    
	    noFill();
	    
	    // left
		for (var i = 0; i < this.lineAmt; i++) {
            stroke(255, 255, 255, this.fade + sin(i * 126 + this.timer * 3) * 30);
		    strokeWeight(4 + sin(i * 105 + this.timer * 4) * 2);
			bezier(
				i * blockSize / this.lineAmt + cos(this.timer * 4 + i * 80) * blockSize / 6, blockSize + sin(this.timer * 4 + i * 80) * blockSize / 6,
				i * blockSize / this.lineAmt + sin(this.timer * 12 + i * 117) * blockSize / this.lineAmt * 3, height / 3 + blockSize,
				i * blockSize / this.lineAmt + sin(this.timer * 10 + i * 159) * blockSize / this.lineAmt * 3, height / 3 * 2 - blockSize,
				i * blockSize / this.lineAmt + cos(this.timer * 4 + i * 80) * blockSize / 6, height - blockSize + sin(this.timer * 4 + i * 80) * blockSize / 6
			);
		}
		
		
		// top
		for (var i = 0; i < this.lineAmt; i++) {
            stroke(255, 255, 255, this.fade + sin(i * 138 + this.timer * 3) * 30);
		    strokeWeight(4 + sin(i * 122 + this.timer * 4) * 2);
			bezier(
				sin(this.timer * 4 + i * 80) * blockSize / 6, i * blockSize / this.lineAmt + cos(this.timer * 4 + i * 80) * blockSize / 6,
				width / 3, i * blockSize / this.lineAmt + sin(this.timer * 12 + i * 117) * blockSize / this.lineAmt * 3,
				width / 3 * 2 - blockSize, i * blockSize / this.lineAmt + sin(this.timer * 10 + i * 159) * blockSize / this.lineAmt * 3,
				width - blockSize + sin(this.timer * 4 + i * 80) * blockSize / 6, i * blockSize / this.lineAmt + cos(this.timer * 4 + i * 80) * blockSize / 6
			);
		}
		
		// right
		for (var i = 0; i < this.lineAmt; i++) {
            stroke(255, 255, 255, this.fade + sin(i * 113 + this.timer * 3) * 30);
		    strokeWeight(4 + sin(i * 289 + this.timer * 4) * 2);
			bezier(
				width - blockSize + i * blockSize / this.lineAmt + cos(this.timer * 4 + i * 80) * blockSize / 6, sin(this.timer * 4 + i * 80) * blockSize / 6,
				width - blockSize + i * blockSize / this.lineAmt + sin(this.timer * 12 + i * 127) * blockSize / this.lineAmt * 3, height / 3,
				width - blockSize + i * blockSize / this.lineAmt + sin(this.timer * 10 + i * 143) * blockSize / this.lineAmt * 3, height / 3 * 2,
				width - blockSize + i * blockSize / this.lineAmt + cos(this.timer * 4 + i * 80) * blockSize / 6, height - blockSize * 2 + sin(this.timer * 4 + i * 80) * blockSize / 6
			);
		}
	};
	
	// init method
	current.init = function() {
		this.timer = 0;
		this.lineAmt = 8;
		this.speed = 3;
		this.fade = 80;
	};
	
	current.init();
	
	return current;
})();

// Controls the power-up [second and third game modes]
powerUp = (function() {
    powerUp = {};
    
    powerUp.move = function() {
        if (this.waiting()) {
            return;
        }
        
        this.prevX = this.x;
        this.prevY = this.y;
        
        this.gravity += gravityAmount;
        this.y += this.gravity;
        
        // Collide with blocks for y axis collisions
        for (var i = 0; i < blocks.length; i++) {
            if (blocks[i].collide(this.x - playerSize / 2, this.y - playerSize / 2, playerSize, playerSize)) {
                this.y = blocks[i].y - playerSize / 2;
                this.gravity = 0;
            }
        }
        
        this.x += this.vel * Math.max(1 - this.gravity, 0);
        
        // Collide with blocks for x axis collisions
        for (var i = 0; i < blocks.length; i++) {
            if (blocks[i].collide(this.x - playerSize / 2, this.y - playerSize / 2, playerSize, playerSize)) {
                if (this.prevX > blocks[i].x) {
                    this.x = blocks[i].x + blockSize + playerSize / 2;
                } else {
                    this.x = blocks[i].x - playerSize / 2;
                }
                this.vel *= -1;
            }
        }

        if ((this.x - playerSize / 2 < 0 || this.x + playerSize / 2 > width) && !this.hitEdge) {
            this.vel *= -1;
            this.hitEdge = true;
        }
        
        // If touching player give new gun in points mode and resets lives
        for (var i = 0; i < players.length; i++) {
            if (players[i].dead || players[i].mode === "none") {
                continue;
            }
            if (collide(players[i].x, players[i].y, playerSize, playerSize, this.x - playerSize / 2, this.y - playerSize / 2, playerSize, playerSize)) {
                if (!gameOptions.delag) {
                    for (var j = 0; j < 12; j++) {
                        particles.push(
                            new Particle(
                                this.x, this.y,
                                random(360), 
                                "rect",
                                random(5, 10), 
                                color(200, random(100, 255), 255),
                                80, 
                                random(3, 6), 
                                random(2, 4)
                            )
                        );
                    }
                }
                if (gameOptions.gameMode === 1) {
                    players[i].upgrade(true);
                    players[i].lives = 3;
                }
                this.reset();
            }
        }
        
        // if it falls off the screen
        if (this.y > height + playerSize) {
            this.reset();
        }
    };
    
    powerUp.display = function() {
        drawPowerUp(this.x, this.y, playerSize);
    };
    
    powerUp.waiting = function() {
        this.timer --;
        if (this.timer <= 0) {
            this.timer = fps;
            this.wait --;
        }
        return this.wait > 0;
    };
    
    powerUp.reset = function() {
        this.x = Math.round(random(playerSize / 2, width - playerSize));
        this.y = -blockSize;
        this.hitEdge = false;
        this.wait = 10;
        this.timer = fps;
        this.gravity = 0;
        this.vel = this.x > width / 2 ? -1 : 1;
        this.prevX = this.x;
        this.prevY = this.y;
    };
    
    powerUp.reset();
    
    return powerUp;
})();

// Generates the game map
generateMap = function() {
    mobTimer = 0;
    mobs = [];
    blocks = [];
    for (var i = 0; i < MAP.length; i++) {
        for (var j = 0; j < MAP[i].length; j++) {
            if (MAP[i].charAt(j) !== " ") {
                if (level === 8 && Number(MAP[i].charAt(j)) > 1) {
                    // Turrets
                    if (gameOptions.hazards) {
                        mobs.push(
                            new Mob(
                                j, i, 2, 
                                Number(MAP[i].charAt(j)) - 2
                            )
                        );
                    }
                } else {
                    blocks.push(new Block(j, i, MAP[i].charAt(j)));
                }
            }
        }
    }
};

// Timer at the end of each round that waits for a possible tie to happen
roundTimer = (function() {
    roundTimer = {};
    
    // Initial time, in seconds
    roundTimer.time = 3;
    
    // Time in between each number
    roundTimer.inbetween = fps;
    
    // Counts down for each second
    roundTimer.countdown = function() {
        this.inbetween --;
        if (this.inbetween < 0) {
            this.time --;
            this.inbetween = fps;
        }
    };
    
    // If the timer has reached zero
    roundTimer.done = function() {
        return this.time <= 0;
    };
    
    // Draw the time
    roundTimer.display = function() {
        textFont(fonts[14]);
        textAlign(CENTER, CENTER);
        pushMatrix();
        translate(width / 2, height / 2);
        scale(map(this.inbetween, 0, fps, 1, 1.25));
        fill(255 - mapTxt[level], 100);
        fixTxt(this.time, 0, height * 0.01);
        fill(mapTxt[level]);
        fixTxt(this.time, 0, 0);
        popMatrix();
    };
    
    return roundTimer;
})();

// Draws copyright in the corner
drawDate = function(start) {
    fill(255, 255, 255);
    textAlign(RIGHT, CENTER);
    textFont(fonts[7]);
    fixTxt(start + (year() === start ? "" : "-" + year()) + " Green Ghost", 590, 590);
};

// Start a new round
newRound = function() {
	generateMap();
	playersAlive = 4;
	roundTimer.time = 3;
    alivePlayers = [];
	showSkip = false;
	takenPositions = [false, false, false, false];
	
	if (level === 3) {
	    viking.reset();
	} else if (level === 4) {
	    lavaBlock.reset();
	} 
	if (level !== 8) {
	    mobs = [];
	}
};

// Reset important parts of the game
setToGame = function() {
    MAP = MAPS[level];
    
    for (var i = 0; i < players.length; i++) {
        players[i].setToGame();
    }
    
    generateMap();
    particles = [];
    
	viking.reset();
	lavaBlock.reset();
	message.reset();
	countIn.reset();
};

/** SCENES **/
// {
    game = {
        winner : [0],
        run : function() {
            gameIntro.run();
            countIn.run();
			
            buttons.pause.pack();
            
            if (level === 1) {
			    snow.run();
			}
            
            if (!countIn.done) {
                return;
            }
            
			if (playersAlive < 3 && degenTime <= 0) {
                degenTime = 30;
				if (gameOptions.degenMode === 2) {
					blocks.splice(Math.floor(random(blocks.length)), 1);
				} else if (gameOptions.degenMode === 1) {
				    blocks.pop();
				} else {
					blocks.shift();
				}
			}
			
			degenTime --;
			
			if (gameOptions.gameMode === 0 && playersAlive < 2) {
				roundTimer.countdown();
				if (roundTimer.done()) {
                    for (var i = 0; i < players.length; i++) {
                        players[i].nextRound(players[i].lives > 0);
                    }
                    newRound();
				}
			}
			
			if (gameOptions.gameMode === 1) {
                powerUp.move();
                
			    if (gameOptions.time.frames <= 0) {
                    gameOptions.time.frames = fps;
                    if (gameOptions.time.sec <= 0) {
                        gameOptions.time.sec = 60;
                        gameOptions.time.min --;
                    }
                    gameOptions.time.sec --;
			    }
                gameOptions.time.frames --;
                
                // Game end
                if (gameOptions.time.min < 0) {
                    this.winner = [0];
                    for (var i = 1; i < players.length; i++) {
                        if (players[i].mode === "none") {
                            continue;
                        }
                        if (Math.floor(players[this.winner[0]].score * 10) < Math.floor(players[i].score * 10)) {
                            this.winner = [i];
                        } else if (Math.floor(players[this.winner[0]].score * 10) === Math.floor(players[i].score * 10)) {
                            this.winner.push(i);
                        }
                    }
                    
                    winnerC = [];
                    winnerS = [];
                    for (var i = 0; i < this.winner.length; i++) {
                        if (players[this.winner[i]].mode !== "none") { 
                            winnerC.push(players[this.winner[i]].Class);
                            winnerS.push(players[this.winner[i]].skin);
                        }
                    }
                    
                    transition.reset(win);
                }
			}
			
			mobTimer ++;
			
			if (level === 3) {
                viking.pack();
			} else if (level === 4 && gameOptions.hazards) {
                lavaBlock.pack();
			} else if (level === 5) {
			    portal.move();
			} else if (level === 7) {
			    current.move();
			} else if (level === 9 && gameOptions.hazards) {
			    if (mobTimer % 225 === 0) {
			        mobs.push(new Mob(~~random(15), -1, 0, ~~random(4) === 0 ? 1 : 0));
			    }
			} else if (level === 10 && gameOptions.hazards) {
			    if (mobTimer >= 400 && blocks.length >= 15) {
			        mobs.push(new Mob(~~random(15), 15, 1, ~~random(5) === 0 ? 1 : 0));
			        mobTimer = random(90);
			    }
			}
			
            for (var i = 0; i < mobs.length; i++) {
                mobs[i].move();
                if (mobs[i].dead) {
                    mobs[i].die();
                    mobs.splice(i, 1);
                }
            }
			
			for (var i = 0; i < players.length; i++) {
				players[i].shoot();
				players[i].move();
				maxScore = Math.max(maxScore, players[i].score);
			}
			
			maxScoreCount = 0;
			
			for (var i = 0; i < players.length; i++) {
			    if (players[i].score === maxScore) {
				    maxScoreCount ++;
				}
			}
			
			for (var i = particles.length - 1; i >= 0; i--) {
				particles[i].run();
				if (particles[i].dead) {
					particles.splice(i, 1);
				}
			}
			
			if (showSkip && playersAlive > 1) {
                buttons.skip.pack();
            }
            
			for (var i = blocks.length - 1; i >= 0; i--) {
			    blocks[i].animate();
				if (blocks[i].dead) {
                    if (!gameOptions.delag) {
                        for (var j = 0; j < 40; j++) {
                            particles.push(
                                new Particle(
                                    random(blocks[i].x, blocks[i].x + blocks[i].w),
                                    random(blocks[i].y, blocks[i].y + blocks[i].h),
                                    random(360),
                                    "Circle",
                                    random(5, 20),
                                    color(random(210, 230), random(210, 230), 255),
                                    100, 5, 3.5
                                )
                            );
                        }
                    }
                    blocks.splice(i, 1);
				}
			}
            
            message.run();
            
            bombShake += Math.smooth(bombShake, 0, 12);
		}, update : function() {
			background(255, 255, 255);
			
			imageMode(CENTER);
			image(images.backgrounds[level], width / 2, height / 2);
			pushMatrix();
			translate(width / 2, height / 2);
			rotate(sin(worldTime / 2) * 3);
			image(images.backgrounds[level], 0, 0, 620 + sin(worldTime / 2) * 5, 615 + sin(worldTime / 2 + 90) * 5);
			popMatrix();
			imageMode(CORNER);
			
			image(images.backgrounds[14], 0, 0);
			lavaAnimation();
			
			pushMatrix();
            translate(Math.round(-bombShake, bombShake), Math.round(-bombShake, bombShake));
            
            if (level === 1) {
                snow.display();
            }
            
			for (var i = 0; i < blocks.length; i++) {
				blocks[i].display();
			}
			
			if (level === 3) {
			    viking.display();
			} else if (level === 4 && gameOptions.hazards) {
			    lavaBlock.display();
			} else if (level === 5) {
			    portal.display();
			} else if (level === 7) {
			    current.display();
			}
			
			if (gameOptions.gameMode > 0) {
                powerUp.display();
			}
			if (gameOptions.gameMode === 1) {
                textFont(fonts[4]);
                textAlign(CENTER, CENTER);
                fill(mapTxt[level]);
                fixTxt("Time- " + gameOptions.time.min + ":" + (gameOptions.time.sec < 10 ? "0" : "") + gameOptions.time.sec, width / 2, height - blockSize / 2);
			}
			
			for (var i = 0; i < mobs.length; i++) {
                mobs[i].display();
			}
			
			for (var i = 0; i < players.length; i++) {
				players[i].display();
			}
			
			if (!gameOptions.delag) {
                for (var i = particles.length - 1; i >= 0; i--) {
                    particles[i].display();
                }
			} else {
                particles.length = 0;
			}
			if (playersAlive < 2) {
				roundTimer.display();
			}
			
			popMatrix();
			
			if (showSkip && playersAlive > 1) {
                buttons.skip.display();
            }
            
            buttons.pause.display();
            
            message.display();
            
            textFont(fonts[16]);
            textAlign(CENTER, CENTER);
            for (var i = 0; i < players.length; i++) {
                fill(lerpColor(alpha(stats[players[i].Class][players[i].skin].fill) < 255 ? stats[players[i].Class][players[i].skin].stroke : stats[players[i].Class][players[i].skin].fill, scoreBrightness[level], 0.5), 120);
                fixTxt("P" + (i + 1) + ": " + (players[i].mode === "none" ? "/" : Math.floor(players[i].score * (gameOptions.gameMode === 1 ? 10 : 1))), map(i, -1, players.length, 0, width), blockSize / 2);
            }
            
            if (level === 3) {
                viking.txt();
            }
            
            countIn.display();
            gameIntro.display();
		}
    };
    
    menu = {
		run : function() {
            helpScene = 0;
            
		    if (!danceMode) {
                buttons.play.pack();
                buttons.settings.pack();
                buttons.instructions.pack();
            }
            runTitle();
            
            if (danceMode) {
                menuApple.x += Math.smooth(menuApple.x, 300, 8);
                menuApple.y += Math.smooth(menuApple.y, 300, 8);
                menuApple.r += Math.smooth(menuApple.r, 0, 8);
                menuApple.sz += Math.smooth(menuApple.sz, 200, 8);
                danceFade += Math.smooth(danceFade, 255, 8);
                if (menuApple.x > 298 && !menuApple.dancing) {
                    menuApple.r = 0;
                    worldTime = 0;
                    menuApple.dancing = true;
                }
                if (click) {
                    menuApple.dancing = false;
                    danceMode = false;
                }
                for (var i = 0; i < diamonds.length; i++) {
                    diamonds[i].y -= diamonds[i].sz / 5;
                    if (diamonds[i].y < -diamonds[i].sz * 2) {
                        diamonds[i].sz = random(10, 30);
                        diamonds[i].x = random(width);
                        diamonds[i].y = height + diamonds[i].sz * 2;
                        diamonds[i].phase = random(360);
                    }
                }
            } else {
                if (rectToMouse2(menuApple.x, menuApple.y, menuApple.sz, menuApple.sz, menuApple.r)) {
                    if (click) {
                        danceMode = true;
                    }
                    overButton = true;
                }
                menuApple.r += Math.smooth(menuApple.r, 10 + sin(worldTime + 45) * 5, 8);
                menuApple.x += Math.smooth(menuApple.x, 70, 8);
                menuApple.y += Math.smooth(menuApple.y, 455, 8);
                menuApple.sz += Math.smooth(menuApple.sz, 64, 8);
                danceFade += Math.smooth(danceFade, 0, 8);
            }
            
            if (worldTime % fps === 0 && headerTime > 100) {
                menuTimer = (menuTimer + 1) % 8;
            }
            
            if (menuTimer === 4 && worldTime % 5 === 0) {
                particles.push(
                    new Particle(
                        305, 242, random(180), "rect", random(8, 15), color(230, 240, 255), 120, 6, random(1, 3)
                    )
                );
            }
            
            for (var i = particles.length - 1; i >= 0; i--) {
				particles[i].run();
				if (particles[i].dead) {
					particles.splice(i, 1);
				}
			}
        }, update : function() {
            if (keys[32] && keys[84] && keys[16]) {
                worldTime = 130;
                image(images.backgrounds[12], 0, 0);
                title(300, 110, 130);
			    image(images.backgrounds[14], 0, 0);
                return;
            }
            
			background(255, 255, 255);
			
			imageMode(CENTER);
			image(images.backgrounds[13], width / 2, height / 2, width + map(sin(worldTime * 3), -1, 1, 15, 35), height + map(cos(worldTime * 3), -1, 1, 15, 30));
			image(images.backgrounds[14], width / 2, height / 2);
            
            noStroke();
            drawStar(35, 205, 15, 0, 5); // Left
            drawStar(50, 235, 18, 200, 5);
            drawStar(20, 275, 10, 125, 5);
            
			drawStar(565, 215, 20, 160, 5); // Right
            drawStar(545, 245, 10, 290, 5);
            
            // Phantom/Gyko-sik
			pushMatrix();
            translate(20, 500);
            rotate(-15 + sin(worldTime) * 2);
            drawMob(0, 0, 50, 1, 0, 200);
            popMatrix();
            
            pushMatrix();
            translate(575, 480);
            rotate(75 + sin(worldTime + 90) * 2);
            drawPlayer(0, 0, 50, "alternate", 5);
            popMatrix();
            
            // Mist
			mist.pack();
			
			// Button area
			noStroke();
			fill(255, 255, 255, 30);        
			beginShape(); 
			vertex(80, 400);
			vertex(90, 390);
			vertex(150, 390);
			vertex(200, 350);
			vertex(400, 350);
			vertex(450, 390);
			vertex(510, 390);
			vertex(520, 400);
			vertex(460, 500);
			vertex(140, 500);
			endShape();
			buttons.play.display();
			buttons.settings.display();
			buttons.instructions.display();
			
			// Date in the corner
			drawDate(2018);
			
			// Green apple
	        if (!danceMode && menuApple.x <= 73) {
                pushMatrix();
                translate(menuApple.x, menuApple.y);
                rotate(menuApple.r);
                drawPlayer(-menuApple.sz / 2, -menuApple.sz / 2, menuApple.sz, "classic", 3);
                popMatrix();
            }
			// Turret
            bigCharacter(450, 350, 100, -10 + sin(worldTime) * 2, 0);
            
            // Fragmenter
            bigCharacter(510, 450, 100, sin(worldTime + 135) * 2, 1);
            
            // Dr. Relative
            var relativeJitter = random(-2, 2);
            if (menuTimer === 4) {
                var laserJitter = random(-5, 5);
                strokeWeight(8);
                stroke(245, 245, 255, 150);
                strokeWeight(7 + random(2));
                line(206, 300 + relativeJitter, 301 + laserJitter, 242);
                stroke(lerpColor(gunStats[13].color, 255, 0.0), 70 + random(25));
                strokeWeight(5);
                line(206, 300 + relativeJitter, 301 + laserJitter, 242);
            }
            bigCharacter(80, 370, 100, menuTimer === 4 ? relativeJitter : sin(worldTime + 180) * 2, 2);
            
            // Version
            textFont(fonts[5]);
            fill(255, 255, 255, 100);
            textAlign(CENTER, CENTER);
            fixTxt("CQ v2.5", 300, 520);
            
			// "2"
            pushMatrix();
            translate(300, -twoPos + 125);
            rotate(twoPos + (menuTimer === 4 ? random(-2, 2) : 0));
            image(images.backgrounds[15], 0, 0);
            popMatrix();
			
			// Title
            imageMode(CORNER);
			title(300, 110, 130);
			
            for (var i = 0; i < particles.length; i++) {
                particles[i].display();
            }
            
            // Dance
            if (danceFade > 1) {
                danceTime ++;
                rectMode(CORNER);
                fill(0, 0, 20, danceFade);
                noStroke();
                rect(0, 0, width, height);
                
                for (var i = 0; i < diamonds.length; i++) {
                    fill(255, 255, 255, map(sin(worldTime * 8 + diamonds[i].phase), -1, 1, 0, 70 * danceFade / 255));
                    quad(
                        diamonds[i].x - diamonds[i].sz, diamonds[i].y, 
                        diamonds[i].x, diamonds[i].y - diamonds[i].sz * 2,
                        diamonds[i].x + diamonds[i].sz, diamonds[i].y,
                        diamonds[i].x, diamonds[i].y + diamonds[i].sz * 2
                    );
                }
                
                textAlign(CENTER, CENTER);
                textFont(fonts[11]);
                fill(255, 255, 255, danceFade / 1.3);
                for (var i = 0; i < 4; i++) {
                    fixTxt("DANCE", i * 250 - (danceTime % 250) + 125, 50);
                    fixTxt("DANCE", i * 250 + (danceTime % 250) - 125, 500);
                }
                
                fill(255, 255, 255, map(sin(danceTime * 4), -1, 1, 0, danceFade / 1.3));
                textFont(fonts[5]);
                fixTxt("< click to go back >", 300, 570);
            }
            
			if (menuApple.dancing) {
                dance(menuApple.x, menuApple.y + menuApple.sz / 2, menuApple.sz, danceSpeed, function() {
                    drawPlayer(-50, -100, 100, "classic", 3);
                });
			} else if (danceMode || menuApple.x > 73) {
                pushMatrix();
                translate(menuApple.x, menuApple.y);
                rotate(menuApple.r);
                drawPlayer(-menuApple.sz / 2, -menuApple.sz / 2, menuApple.sz, "classic", 3);
                popMatrix();
			}
        }
    };
    
    settings = {
		run : function() {
			buttons.volume.pack();
			gameOptions.volume = buttons.volume.val;
			setVolume(gameOptions.volume);
			
			buttons.sound.pack();
			buttons.delag.pack();
			buttons.notifs.pack();
			buttons.quick.pack();
			buttons.hazards.pack();
			
			buttons.back.pack();
			
            message.run();
        }, update : function() {
			background(255, 255, 255);
			image(images.menu[2], 0, 0);
			image(images.backgrounds[14], 0, 0);
            
            fill(255, 255, 255, 80);
            gear(300, 380, 200, worldTime, 8, 20, 1.3, 10);
			
            header("SETTINGS", 0);
            
            textFont(fonts[2]);
			
			buttons.volume.display();
			buttons.sound.display();
			buttons.delag.display();
			buttons.notifs.display();
			buttons.quick.display();
			buttons.hazards.display();
			
			buttons.back.display();
			
            message.display();
		}
    };
    
    instructions = {
        x : 0,
        y : 0,
        gun : undefined,
        gunInfo : undefined,
        mobInfo : undefined,
        run : function() {
            if (this.gunInfo === undefined) {
                this.gunInfo = [
                    "Basic gun",
                    "Very fast gun",
                    "Good gun overall",
                    "High damage",
                    "You get two!",
                    "Bullets move in a wave",
                    "Very fast bullets",
                    "Bullets ricochet",
                    "Shoot to\nplace bomb, press\nagain to detonate",
                    "Weak gun, quicker reload",
                    "Shoots three bullets at a time",
                    "Poisons other individuals",
                    "Shoots flames",
                    "Fires a laser",
                    "Stabs forward (close range), with knockback"
                ];
            }
            if (this.mobInfo === undefined) {
                this.mobInfo = [
                    "Don't touch these guys!\nYou can attack them to get\nrid of them, and they give you extra\npoints in points mode!",
                    "Don't touch these\neither! They float up across\nthe screen, and you\ncan't fight back against them!",
                    "These don't move, but avoid\ntheir projectiles! If you shoot\nthem, they shoot too!"
                ];
            }
            if (helpScene === 1) {
                for (var i = 0; i < gunStats.length; i++) {
                    this.gun = gunStats[i];
                    this.x = map(i % 5, 0, 4, 120, 480);
                    this.y = map(Math.floor(i / 5), 0, Math.floor(gunStats.length / 5), 200, 480);
                    if (dist(mouseX, mouseY, this.x, this.y) < 50) {
                        var reloadTime = Math.floor(this.gun.reload / fps * 10) / 10;
                        popUp.txt = this.gun.name.toUpperCase() +  "\nSpeed: " + this.gun.speed + "\nMagazine: " + this.gun.mag + " shot" + (this.gun.mag !== 1 ? "s" : "") + "\nReload time: " + reloadTime + " second" + (reloadTime === 1 ? "" : "s") + "\nDamage: " + this.gun.damage + "\n\n" + this.gunInfo[i];
                    }
                }
		    } else if (helpScene === 2) {
                for (var i = 0; i < mobStats.length; i++) {
                    this.x = map(i, 0, 2, 100, 450);
                    if (rectToMouse(this.x, 200, 50, 50)) {
                        popUp.txt = mobStats[i].name + " Lv. 1: " + this.mobInfo[i];
                    }
                    if (rectToMouse(this.x, 350, 50, 50)) {
                        popUp.txt = mobStats[i].name + " Lv. 2: " + this.mobInfo[i];
                    }
                }
		    }
            popUp.run();
			buttons.back.pack();
			buttons.prevHelp.pack();
			buttons.nextHelp.pack();
        }, update : function() {
			background(255, 255, 255);
			image(images.menu[3], 0, 0);
			image(images.backgrounds[14], 0, 0);
			
			switch (helpScene) {
			    case 0:
                    header("INSTRUCTIONS", 1);
                    textFont(fonts[16]);
                    fixTxt("LEFT/RIGHT to move, UP to jump, DOWN to shoot.\n\n\n- OBJECTIVES -\nSurvival mode--Be the last player standing!\nPoints mode--You get more points\nthe more times you shoot other players!", 300, 340);
                    break;
                case 1:
                    header("GUNS", 1);
                    textFont(fonts[16]);
                    fixTxt("Hover over a gun to see info.", 300, 500);
                    fill(255, 255, 250, 80);
                    rect(80, 170, 440, 270, 0, 70, 0, 70);
                    for (var i = 0; i < gunStats.length; i++) {
                        this.x = map(i % 5, 0, 4, 120, 480) - 15;
                        this.y = map(Math.floor(i / 5), 0, Math.floor(gunStats.length / 5), 200, 480);
                        drawGun(this.x, this.y, "right", 100, i);
                    }
                    break;
                case 2:
                    header("MOBS", 1);
                    textFont(fonts[16]);
                    fixTxt("Hover over a mob to see info.", 300, 500);
                    for (var i = 0; i < mobStats.length; i++) {
                        this.x = map(i, 0, 2, 100, 450);
                        drawMob(this.x, 200, 50, i, 0, 200 - i * 30); 
                        drawMob(this.x, 350, 50, i, 1, 200 - i * 30);
                    }
                    break;
			}
			textFont(fonts[16]);
			fill(255, 255, 255, 200);
			textAlign(RIGHT, BOTTOM);
			fixTxt("Page " + (helpScene + 1) + "/3", 590, 590);
            
			buttons.back.display();
			buttons.prevHelp.display();
			buttons.nextHelp.display();
            popUp.display();
		}
    };
    
    options = {
		run : function() {
			if (gameOptions.gameMode === 0) {
                buttons.rounds.pack();
                gameOptions.rounds = buttons.rounds.val;
                buttons.shuffleGuns.pack();
			    buttons.degenMode.pack();
			} else if (gameOptions.gameMode === 1) {
                buttons.time.pack();
                gameOptions.time.min = buttons.time.val;
			}
            gameOptions.time.sec = 0;
            gameOptions.time.frames = 0;
			
			buttons.back.pack();
			buttons.next.pack();
            buttons.versus1.pack();
            buttons.versus2.pack();
			message.run();
        }, update : function() {
			background(255, 255, 255);
			image(images.menu[0], 0, 0);
			image(images.backgrounds[14], 0, 0);
			
			if (gameOptions.gameMode === 0) {
                buttons.rounds.display();
                buttons.shuffleGuns.display();
			    buttons.degenMode.display();
			} else if (gameOptions.gameMode === 1) {
                buttons.time.display();
			}
            
			buttons.back.display();
			buttons.next.display();
			
            buttons.versus1.display();
            buttons.versus2.display();
            
            pushMatrix();
            translate(0, 380 + gameOptions.gameMode * 70);
            
            var triSz = 20 * map(sin(worldTime * 10), -1, 1, 1, 1.2);
            
            fill(255, 255, 245, 125 + triSz / 2);
            
            beginShape();
            for (var i = 0; i < 3; i++) {
                vertex(105 + cos(i * 120 + 180) * triSz - (gameOptions.gameMode === 0 ? buttons.versus1.opac : buttons.versus2.opac) / 8, sin(i * 120 + 180) * triSz);
            }
            endShape();
            
            beginShape();
            for (var i = 0; i < 3; i++) {
                vertex(495 + cos(i * 120) * triSz + (gameOptions.gameMode === 0 ? buttons.versus1.opac : buttons.versus2.opac) / 8, sin(i * 120) * triSz);
            }
            endShape();
            
            popMatrix();
            
            header("OPTIONS", 0);
            message.display();
		}
    };
	
	choosePlayers = {
		run : function() {
            // Draw controls for each player
			for (var i = 0; i < playerButtonPos.length; i++) {
			    if (rectToMouse(playerButtonPos[i].x - 20, playerButtonPos[i].y - 20, 40, 40)) {
                    popUp.txt = "CONTROLS: " + playerControls[i];
                }
			}
			stars.run();
			
            popUp.run();
            
			buttons.back.pack();
			buttons.next.pack();
			runSkinButtons(buttons.skin1);
			runSkinButtons(buttons.skin2);
			runSkinButtons(buttons.skin3);
			runSkinButtons(buttons.skin4);
			
            message.run();
        }, update : function() {
			background(255, 255, 255);
			image(images.menu[4], 0, 0);
			image(images.backgrounds[14], 0, 0);
			
			stars.display(true);
			
			buttons.back.display();
			buttons.next.display();
			displaySkinButtons(buttons.skin1);
			displaySkinButtons(buttons.skin2);
			displaySkinButtons(buttons.skin3);
			displaySkinButtons(buttons.skin4);
			
			// Draw the players
            for (var i = 0; i < players.length; i++) {
                // Draw the players
                drawPlayer(playerButtonPos[i].x - 20, playerButtonPos[i].y - 20, 40, players[i].Class, players[i].skin);
                // Draw their names
                textAlign(CENTER, CENTER);
                textFont(fonts[4]);
                fill(20, 20, 40, 50);
                fixTxt("P" + (i + 1) + ": " + stats[players[i].Class][players[i].skin].name, playerButtonPos[i].x, playerButtonPos[i].y - 45);
                fill(255, 255, 255);
                fixTxt("P" + (i + 1) + ": " + stats[players[i].Class][players[i].skin].name, playerButtonPos[i].x, playerButtonPos[i].y - 50);
                if (players[i].mode === "none") {
                    // Draw a semi-transparent square over the player if it's set to "none"
                    rectMode(CORNER);
                    noStroke();
                    fill(20, 20, 25, 100);
                    rect(playerButtonPos[i].x - 22, playerButtonPos[i].y - 22, 44, 44);
                }
            }
		
			header("PLAYERS", 0);
			
            message.display();
            popUp.display();
		}
    };
    
    chooseArena = {
		run : function() {
		    if (!gameIntro.running) {
                buttons.back.pack();
                
                for (var i = 0; i < buttons.arenas.length; i++) {
                    buttons.arenas[i].pack();
                }
            }
            buttons.next.pack();
            message.run();
            gameIntro.run();
        }, update : function() {
			background(255, 255, 255);
			image(images.menu[1], 0, 0);
			
            noStroke();
            pushMatrix();
            translate(300, 300);
            rotate(-30);
            fill(175, 120, 205);
            rect(-450, -230, 330, 50, 50);
            fill(130, 100, 175);
            rect(-460, -135, 450, 100, 50);
            fill(95, 75, 130);
            rect(-400, 280, 450, 50, 50);
            popMatrix();
			
			image(images.backgrounds[14], 0, 0);
			
			header("ARENA", 0);
			
			textFont(fonts[20]);
            textAlign(CENTER, CENTER);
            fill(255, 255, 255);
            fixTxt(mapNames[level], 300, 555);
            
			imageMode(CENTER);
			rectMode(CENTER);
            fill(255, 255, 255);
            noStroke();
            rect(430, 350, 310, 310);
            rectMode(CORNER);
			image(images.backgrounds[level], 430, 350, 300, 300);
			fill(projectileBrightness[level], 100);
			for (var i = 0; i < MAPS[level].length; i++) {
			    for (var j = 0; j < MAPS[level][i].length; j++) {
			        if (MAPS[level][i].charAt(j) === "0" || (MAPS[level][i].charAt(j) === "1" && level !== 7)) {
			            rect(j * 20 + 280, i * 20 + 200, 20, 20);
			        }
			    }
			}
			imageMode(CORNER);
			buttons.back.display();
			buttons.next.display();
			
			for (var i = 0; i < buttons.arenas.length; i++) {
			    buttons.arenas[i].display();
			}
			
            message.display();
            gameIntro.display();
		}
    };
    
    pause = {
		run : function() {
            // Draw controls for each player
			for (var i = 0; i < playerButtonPos.length; i++) {
			    if (rectToMouse(playerButtonPos[i].x - 20, playerButtonPos[i].y - 20, 40, 40)) {
                    popUp.txt = "CONTROLS: " + playerControls[i];
                }
			}
            popUp.run();
		    
			buttons.quit.pack();
			buttons.contGame.pack();
			
            buttons.soundPause.pack();
            buttons.delagPause.pack();
            
			runSkinButtons(buttons.skin1);
			runSkinButtons(buttons.skin2);
			runSkinButtons(buttons.skin3);
			runSkinButtons(buttons.skin4);
			message.run();
			
			// For points mode, make it so that new players can be added
			for (var i = 0; i < players.length; i++) {
                if (gameOptions.gameMode === 1 && players[i].mode === "player" && players[i].dead) {
                    for (var j = 0; j < takenPositions.length; j++) { // Without this, all the spots would eventually be taken and a while loop would crash the game
                        takenPositions[j] = false;
                    }
                    players[i].nextRound(false);
                }
			}
        }, update : function() {
			background(255, 255, 255);
			image(images.menu[5], 0, 0);
			image(images.backgrounds[14], 0, 0);
			
			header("PAUSED", 0);
			
			buttons.quit.display();
			buttons.contGame.display();
			
            buttons.soundPause.display();
            buttons.delagPause.display();
			
			displaySkinButtons(buttons.skin1);
			displaySkinButtons(buttons.skin2);
			displaySkinButtons(buttons.skin3);
			displaySkinButtons(buttons.skin4);
			
			// Draw the players
            for (var i = 0; i < players.length; i++) {
                // Draw the players
                drawPlayer(playerButtonPos[i].x - 20, playerButtonPos[i].y - 20, 40, players[i].Class, players[i].skin);
                // Draw their names
                textAlign(CENTER, CENTER);
                textFont(fonts[4]);
                fill(20, 20, 40, 50);
                fixTxt("P" + (i + 1) + ": " + stats[players[i].Class][players[i].skin].name, playerButtonPos[i].x, playerButtonPos[i].y - 45);
                fill(255, 255, 255);
                fixTxt("P" + (i + 1) + ": " + stats[players[i].Class][players[i].skin].name, playerButtonPos[i].x, playerButtonPos[i].y - 50);
                if (players[i].mode === "none") {
                    // Draw a semi-transparent square over the player if it's set to "none"
                    rectMode(CORNER);
                    noStroke();
                    fill(20, 20, 25, 100);
                    rect(playerButtonPos[i].x - 22, playerButtonPos[i].y - 22, 44, 44);
                }
            }
            
			message.display();
            popUp.display();
		}
    };
    
    win = {
        winnerName : "",
        run : function() {
            players[0].score = Math.floor(players[0].score * 10) / 10;
            popUp.test(gameOptions, buttons, level, players, winnerC, winnerS, objKeys, message, buttonActions);
            
            stars.run();
            
			buttons.back.pack();
        }, update : function() {
            colorMode(HSB);
			background((worldTime / 2) % 255, 100, 200);
			colorMode(RGB);
			
            fill(20, 20, 40, 40);
            noStroke();
            quad(0, 0, 200 - sin(worldTime * 10) * 5, 0, 700, 600 + cos(worldTime * 10) * 5, 0, 600);
            quad(450 + cos(worldTime * 10) * 5, 0, 600, 0, 600, 600, 50 + sin(worldTime * 10) * 5, 600);
            quad(0, 250 + cos(worldTime * 10) * 5, 600, 350 + sin(worldTime * 10) * 5, 600, 600, 0, 600);
            
			image(images.backgrounds[14], 0, 0);
			
			stars.display(false);
            
			if (winnerC instanceof Array && winnerC.length > 0) {
                winnerC.forEach(
                    function(item, i) {
                        dance(340 - (winnerC.length / 2) * 80 + i * 80, 260, 50, danceSpeed, function() {
                            drawPlayer(-50, -100, 100, item, winnerS[i]);
                        });
                    }
                );
                
                pushMatrix();
                translate(width / 2, 0);
                scale(1 + sin(worldTime * 15) * 0.05, 1);
                translate(-width / 2, 0);
                header(winnerC.length > 1 ? "TIE!!!" : "WINS!!!", 3);
                popMatrix();
                textFont(fonts[16]);
                
                this.winnerName = "";
                
                for (var i = 0; i < winnerC.length; i++) {
                    this.winnerName += stats[winnerC[i]][winnerS[i]].name.toUpperCase();
                    if (i < winnerC.length - 1) {
                        this.winnerName += " + ";
                    }
                }
                
                text(this.winnerName, 0, -65 - (iAmUsingBrave ? 4 : 0), 600, 200);
			} else {
                dance(300, 260, 50, danceSpeed, function() {
                    drawPlayer(-50, -100, 100, winnerC, winnerS);
                });
                
                pushMatrix();
                translate(width / 2, 0);
                scale(1 + sin(worldTime * 15) * 0.05, 1);
                translate(-width / 2, 0);
                header("WINS!!!", 3);
                popMatrix();
                textFont(fonts[12]);
                this.winnerName = stats[winnerC][winnerS].name.toUpperCase();
                fixTxt(this.winnerName, 300, 45);
			}
			textFont(fonts[1]);
			fixTxt("- SCORES -", 300, 290);
			this.scores = [];
			
            var winX = 0;
            var winTxt = [];
            for (var i = 0; i < players.length; i++) {
                if (players[i].mode !== "none") {
                    this.scores.push(players[i]);
                }
            }
            this.scores.sort(function(a, b) {
                return b.score - a.score;
            });
            textAlign(LEFT, CENTER);
	        for (var i = 0; i < this.scores.length; i++) {
                winTxt.push(
                    (i + 1) + 
                    ". " + 
                    stats[this.scores[i].Class][this.scores[i].skin].name +
                    ": " +
                    Math.floor(this.scores[i].score * (gameOptions.gameMode === 1 ? 10 : 1)) + 
                    " point" + 
                    (this.scores[i].score !== 1 ? "s" : "")
                );
                winX = Math.max(winX, textWidth(winTxt[winTxt.length - 1]));
			}
            winX = width / 2 - winX / 2;
			for (var i = 0; i < winTxt.length; i++) {
			    fixTxt(winTxt[i], winX, 340 + i * 30);
			}
			
			textFont(fonts[0]);
			textAlign(RIGHT, BASELINE);
			fixTxt("\u2727\u2727\u2727  CHROMATIC QUADRILATERALS 2  \u2727\u2727\u2727", 590, 590);
			
			buttons.back.display();
		}, scores : []
    };
	
    logoScene = (function() {
        function greenGhostLogo (x, y, sz) {
            noStroke();
            pushMatrix();
            translate(x, y);
            scale(sz / 600, sz / 600);
            translate(0, -300);
            beginShape();
            vertex(-270, 20);
            bezierVertex(-600, 250, -700, 600, -50, 600);
            vertex(-125, 400);
            vertex(-255, 480);
            bezierVertex(-305, 430, -395, 280, -205, 180);
            endShape();
            beginShape();
            vertex(270, 20);
            bezierVertex(600, 250, 700, 600, 50, 600);
            vertex(125, 400);
            vertex(255, 480);
            bezierVertex(305, 430, 395, 280, 205, 180);
            endShape();
            beginShape();
            vertex(0, 600);
            vertex(225, 0);
            bezierVertex(100, -50, -100, -50, -225, 0);
            endShape();
            popMatrix();
        }
        
        var logo = {
            time : -20,
            mode : 0,
            bgColor : color(20, 10, 40),
            rectColor : color(60, 45, 65),
            logoColor : color(80, 180, 140),
            rays : [],
            logoPos : {x : 300, y : 300, r : -300, sz : 0, veloc : 35, veloc2 : 40, grav : 0},
            camY : 0,
            camVel : 0,
            circle : {sW : 0, sz : 850}
        };
        
        return {
            run : function() {
                fps = 60;
                logo.time ++;
                
                if (logo.time < 0) {
                    return;
                }
                
                for (var i = 0; i < logo.rays.length; i++) {
                    logo.rays[i].ang ++;
                    logo.rays[i].sz += 3;
                    logo.rays[i].opac -= 12;
                }
                
                switch (logo.mode) {
                    case 0:
                        if (logo.time < 80) { 
                            logo.logoPos.veloc += (logo.logoPos.sz > 200 ? -0.5 : logo.logoPos.sz < 200 ? 0.5 : 0);
                            logo.logoPos.veloc2 += (logo.logoPos.r > 0 ? -1.5 : logo.logoPos.r < 0 ? 0.5 : 0);
                        }
                        logo.logoPos.veloc += Math.smooth(logo.logoPos.veloc, 0, 10);
                        logo.logoPos.veloc2 += Math.smooth(logo.logoPos.veloc2, 0, 10);
                        logo.logoPos.sz += logo.logoPos.veloc;
                        logo.logoPos.r += logo.logoPos.veloc2;
                        
                        if (logo.logoPos.veloc < 16 && logo.rays.length <= 0) {
                            for (var i = 0; i < 12; i++) {
                                logo.rays.push({ang : i * 30, sz : 0, opac : 255});
                            }
                        }
                        if (Math.abs(logo.logoPos.veloc2) < 0.5 && Math.abs(logo.logoPos.r - 1.5) < 0.5) {
                            logo.mode = 1;
                        }
                        break;
                    case 1:
                        logo.logoPos.r += Math.smooth(logo.logoPos.r, 0, 15);
                        
                        logo.camY -= logo.camVel;
                        if (logo.camY < -250) {
                            logo.logoPos.grav += 0.3;
                            logo.logoPos.y += logo.logoPos.grav;
                            if (logo.logoPos.y > 700) {
                                logo.logoPos.grav *= -1;
                                logo.logoPos.y = 700;
                                logo.mode = 2;
                            }
                        } 
                        if (logo.camY < -550) {
                            logo.camY += Math.smooth(logo.camY, -600, 20);
                            logo.camVel += Math.smooth(logo.camVel, 0, 5);
                        } else {
                            logo.camVel += Math.smooth(logo.camVel, 8, 10);
                        }
                        break;
                    case 2:
                        logo.logoPos.sz *= 1.1;
                        if (logo.logoPos.y > 900) {
                            logo.logoPos.grav = 0;
                        } else {
                            logo.logoPos.grav += 0.9;
                            logo.logoPos.y += logo.logoPos.grav;
                        }
                        if (logo.logoPos.sz > 3000000) {
                            logo.mode = 3;
                        }
                        break;
                    case 3:
                        logo.circle.sW += Math.smooth(logo.circle.sW, 850, 6);
                        if (logo.circle.sW > 849) {
                            logo.circle.sW = 850;
                            logo.mode = 4;
                        }
                        break;
                    case 4:
                        logo.circle.sz += Math.smooth(logo.circle.sz, 0, 6);
                        logo.circle.sW += Math.smooth(logo.circle.sW, 0, 6);
                        if (logo.circle.sz < 1) {
                            fps = mainFrameRate;
                            transition.reset(menu);
                        }
                        break;
                }
                
                if (click) {
                    fps = mainFrameRate;
                    transition.reset(menu);
                }
            }, update : function() {
                
                background(logo.mode === 3 ? logo.logoColor : logo.mode === 4 ? color(255, 255, 255) : logo.bgColor);
                
                image(images.backgrounds[14], 0, 0);
                
                noStroke();
                pushMatrix();
                translate(0, logo.camY);
                if (logo.mode < 3) {
                    fill(logo.rectColor);
                    rect(10, height + 10, width - 20, height - 20);
                }
                
                translate(logo.logoPos.x, logo.logoPos.y);
                
                for (var i = 0; i < logo.rays.length; i++) {
                    pushMatrix();
                    rotate(logo.rays[i].ang);
                    fill(lerpColor(logo.logoColor, logo.bgColor, 0.2), logo.rays[i].opac);
                    rect(-logo.rays[i].sz / 2, -logo.rays[i].sz * 8, logo.rays[i].sz, logo.rays[i].sz * 3.5, logo.rays[i].sz / 2);
                    popMatrix();
                }
                
                if (logo.mode < 2) {
                    rotate(logo.logoPos.r * 1.5);
                    fill(lerpColor(logo.logoColor, color(255, 255, 255), constrain(map(logo.logoPos.sz, 200, 250, 0, 1), 0, 1)));
                    greenGhostLogo(0, 0, logo.logoPos.sz);
                } else if (logo.mode === 2) {
                    fill(logo.logoColor);
                    greenGhostLogo(0, 0, logo.logoPos.sz);
                }
                
                popMatrix();
                if (logo.mode > 1 && logo.mode < 4) {
                    fill(logo.rectColor);
                    textFont(fonts[11]);
                    textAlign(CENTER, CENTER);
                    fixTxt("GREEN GHOST\nPRESENTS", 300, 300);
                }
                if (logo.mode > 2) {
                    strokeCap(ROUND);
                    noFill();
                    stroke(logo.bgColor);
                    strokeWeight(logo.circle.sW);
                    ellipse(300, 300, logo.circle.sz, logo.circle.sz);
                }
            }
        };
    })();
// }

// Function for running at correct frame rate
function runAtCorrectFPS(action) {
    if (millis() - prevTime >= 300) {
        prevTime = millis() - 1;
    }
    deltaTime = millis() - prevTime;
    prevTime = millis();
    
    if (Math.abs(deltaTime - 1 / (fps * 2)) < 0.0002) {
        deltaTime = 1 / (fps * 2);
    }
    if (Math.abs(deltaTime - 1 / fps) < 0.0002) {
        deltaTime = 1 / fps;
    }
    if (Math.abs(deltaTime - 1 / (fps / 2)) < 0.0002) {
        deltaTime = 1 / (fps / 2);
    }
    
    accumulator += deltaTime / 1000;
    
    accumulator = Math.min(accumulator, 0.5);
    
    framesRun = 0;
    while (accumulator >= 1 / fps && framesRun < 40) {
        action();
        
        worldTime ++;
        framesRun ++;
        
        accumulator -= 1 / fps;
        
        click = false;
    }
}

// Runs the loading screen
function loadImages() {
    loadingScreen.run();
}

// Sets starting scene
scene = logoScene;

// Runs whole game
run = function() {
    if (!loadingScreen.loaded) {
        loadingScreen.load();
        runAtCorrectFPS(loadImages);
        
        loadingScreen.cover();
    } else {
        imageMode(CORNER);
        textFont(fonts[0]);
        runAtCorrectFPS(scene.run);
        scene.update();
        noStroke();
        fill(55, 85, 15, 5);
        rectMode(CORNER);
        rect(0, 0, width, height);
    }
};

// Functions for animation and user interaction
draw = function() {
    try { // Catch errors
        frameRate(fps);
        
        run();
        
        cursor(overButton ? "pointer" : "default");
        overButton = false;
        click = false;
        transition.display();
    } catch (error) {
        resetMatrix();
        println(error);
    }
    
};

mouseClicked = function() {
    click = true;
};

keyPressed = function() {
    keys[keyCode] = true;
};

keyReleased = function() {
    keys[keyCode] = false;
};

// Wow, that's a lot of code! Did you find the Easter egg in the menu yet?

