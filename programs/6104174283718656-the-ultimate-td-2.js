

// LATEST UPDATE: Canvas Size suport is out so I enlarged the screen. However... I don't know if it works out perfectly.
/** I actually won on all four modes so it's possible.
 * 
 * [NOTE: KA introduced a bug so it may be difficult to get the game started. This is not my fault and I hope it's fixed soon.]
 * 
 * To play on a large canvas go to
 * http://www.khanacademy.org/computer-programming/the-ultimate-td-2/6104174283718656?width=500&height=500 (make sure it's square)
 * 
 * The Ultimate TD 2 by The #1 Base12 Proponent
 * Path finding by Jack K
 * Somewhat based on Bubble Tanks Tower Defense
 * 
 * It's the year 2800. The planet Dosanilit is under attack by aliens. They are coming through space to get to the planet. Luckily, back on Earth we have great defensive structures, so you were sent to defend the planet! Make sure none of the inhabitants get destroyed!
 * 
 * However, there's a catch. You can't take the defensive structures to Dosanilit, but you can take the MATERIALS with you. You don't know how to build them, but an inhabitant does. He only accepts gold. However, you brought some with you.
 * As he tells you his prices, you notice someting about him: He has 6 fingers on each hand.
 */
//scale(width / 400, height / 400);
var mouse = {
    get x() {
        return mouseX * (400 / width);
    },
    get y() {
        return mouseY * (400 / height);
    }
};
// WARNING!!! If you set the gold to Infinity, there will be glitches. Set it to something like 9999999999999999999 instead.
var gold = 2000;
var planetHealth = 4000; // how strong the planet is
var one_health = false; // this means you instantly lose when an enemy gets through.
var enemyDelay = 500; // milliseconds, so 3000 = 3 seconds
var healthMultiplier = function(wave) {
    return (wave / 20) + 1;
};

var t = 0;
var sellBack = 0.7; // Selling towers
var goldAward = function(wave) {
    /* Please delete this if you change the formula
    This will subtract 1 from wave, multiply by 2, and add 100.
       wave  |  goldAward(wave)
    ==============================
        1    |        100
        2    |        102
        3    |        104
        4    |        106
        5    |        108
    and so on.
    You can change it to whatever you want.
    Try changing it to just wave * wave!
    */
    return (
        // change this line!
        100 + 2 * (wave - 1)
    );
};

// Colors, don't change
// --------------------
var RED=color(255,0,0),GREEN1=color(0,255,0),GREEN2=color(0,128,0),BLUE=color(0,0,255),CYAN=color(0,255,255),PINK=color(255,0,255),YELLOW=color(255,255,0),ORANGE=color(255,128,0),PURPLE=color(128,0,255),BLACK=color(0,0,0),WHITE=color(255,255,255),TEAL=color(0,119,128);
var grey=function(val){return color(val*255,val*255,val*255);};
var randomColor=function(){return random(0xff000000,0xffffffff);};
angleMode = "degrees";
var dek = "χ", el = "ε";

// Circle function
var circle = function(e,t,r){ellipse(e,t,r*2,r*2);};
var tileSize;
// Tower stuff
// -----------
var redTower = {
    name: "Red Tower",
    description: "Normal tower. Medium range, damage, and fire rate. Can even target Ghosts!",
    damage: 15,
    delay: 1000, // milliseconds
    range: 2.5,
    cost: 100,
    speed: 6,
    maxHits: 1,
    ghost: true, // This tower can hit Ghost enemies!
    
    
    upgrades: {
        1: [
            { message: "Longer Range", cost: 100, code: "range 1.2", description: "Increases the range of the tower!" },
            { message: "Super Range", cost: 150, code: "range 1.3", description: "Increases the range of the tower even more!", dcost: "100", dcode: "range 1.3" }
        ],
        2: [
            { message: "Launch Speed", cost: 50, code: "speed 1.6", description: "Bullets come out faster." },
            { message: "Fire Rate", cost: 120, code: "delay 0.75", description: "It shoots faster!" },
            { message: "Super\nLaunch Speed", cost: 75, code: "speed 2; delay 0.95; damage 1.2", description: "This makes them launch faster, for great accuracy! Required if you have long range! Does a little extra damage too." }
        ],
        3: [
            { message: "Damage", cost: 70, code: "damage 1.4", description: "This tower will do more damage!" },
            { message: "2 Hits", cost: 120, code: "maxHits 2", description: "Each bullet will hit two enemies!" },
            { message: "Instant\nKill!", cost: 600, code: "damage 0.001; delay 5000", description: "Instantly kills enemies! Like it or your money back! Get it now for just six easy payments of $99.99!"},
            { message: "Gimme a\nrefund!", cost: -600, code: "damage 1000; delay 0.0002", description: "Ok, here's your money back!" }
        ]
    },
    
    // This draws the base!
    base: function(a) {
        fill(RED);
        rect((a.x - 1/2)*tileSize,(a.y - 1/2)*tileSize, tileSize, tileSize);
    },
    // This draws the turret!
    turret: function(a) {
        pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        rotate(a.angle);
        fill(PURPLE);
        ellipse(0, 0, tileSize/2, tileSize/2);
        ellipse(tileSize/4, 0, tileSize/5, tileSize/5);
        popMatrix();
    },
    bullet: function(a) {
        fill(0, 0, 0);
        noStroke();
        ellipse(a.x * tileSize, a.y * tileSize, 5, 5);
    }
};
var greenTower = {
    name: "Green Tower",
    description: "Fast fire rate but very short range. Also does less damage. Great launch speed, though. Cannot hit ghost enemies.",
    damage: 10,
    delay: 500,
    range: 1.5,
    cost: 80,
    speed: 10,
    maxHits: 1,
    ghost: false,
    
    upgrades: {
        1: [
            { message: "Good Range", cost: 125, code: "range 1.25", description: "Increases the range of the tower!" },
            { message: "Better Range", cost: 150, code: "range 1.25", description: "Increases the range of the tower even more!" },
            { message: "Best Range", cost: 200, code: "range 1.3", description: "This tower will have incredible range!" }
        ],
        2: [
            { message: "Great Fire\nRate", cost: 140, code: "delay 0.8", description: "This tower will shoot a little faster." },
            { message: "Awesome\nFire Rate", cost: 180, code: "delay 0.8", description: "It will shoot a lot faster!" },
            { message: "Best Fire\nRate EVER!!", cost: 220, code: "delay 0.75", description: "It will barely reload at all!" }
        ],
        3: [
            { message: "Launch\nSpeed", cost: 60, code: "speed 1.2; damage 1.2", description: "The tower will shoot the bullets at faster speeds, and also do more damage!" },
            { message: "Launch Speed", cost: 90, code: "speed 1.2; damage 1.2", description: "The tower will shoot the bullets at faster speeds, and also do more damage!" },
            { message: "Launch Speed", cost: 135, code: "speed 1.2; damage 1.2", description: "The tower will shoot the bullets at faster speeds, and also do more damage!" },
            { message: "Hit Ghosts", cost: 200, code: function(a) {
                a.ghost = true;
            }, description: "The tower can hit ghost enemies" },
            { message: "Death to\nall Ghosts!!", cost: 150, code: "antiGhost 2", description: "Does 2x damage to Ghosts!" }
        ]
    },
    base: function(a) {
        /*pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        rotate(a.angle);
        fill(GREEN2);
        ellipse(0, 0, tileSize * 2/3, tileSize * 1/2);
        popMatrix();*/
    },
    turret: function(a) {
        pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        rotate(a.angle);
        fill(CYAN);
        circle(0, 0, tileSize/2.5);
        fill(GREEN2);
        strokeWeight(1);
        circle(0, 0, tileSize/4);
        circle(-tileSize*7/40, -tileSize*7/40, tileSize/10);
        circle(-tileSize*7/40, +tileSize*7/40, tileSize/10);
        circle(+tileSize/4, 0, tileSize/7);
        popMatrix();
    },
    bullet: function(a) {
        fill(GREEN2);
        noStroke();
        ellipse(a.x * tileSize, a.y * tileSize, 4, 4);
    },
    specialProperties: {
        antiGhost: 1
    }
};
var blueTower = {
    name: "Blue Tower",
    description: "Shoots in 8 directions but has short range. Upgrade to 12 directions.",
    damage: 15,
    delay: 1250,
    range: 2,
    cost: 225,
    speed: 8,
    maxHits: 1,
    ghost: false,
    upgrades: {
        1: [
            { message: "Fire Rate", cost: 140, code: "delay 0.8", description: "Reloads a bit faster!" },
            { message: "Launch Speed", cost: 70, code: "speed 1.5; damage 1.1", description: "This tower will shoot the bullets at faster speeds!" }
        ],
        2: [
            { message: "Range", cost: 160, code: "range 1.2", description: "Increases the range of the tower!" },
            { message: "More Bullets", cost: 200, code: "bullets 1.5", description: "The tower shoots in more directions hitting more enemies (or the same enemy more times)!" },
            { message: "Two Hits\nPer Shot", cost: 200, code: "maxHits 2", description: "Each bullet hits two enemies for even more destruction!" }
        ],
        3: [
            { message: "Hit Ghosts", cost: 125, code: function(tower) {
                tower.ghost = true;
            }, description: "The tower can now target Ghost enemies!" },
            { message: "Double\nDamage", cost: 300, code: "damage 2", description: "The tower will do twice as much damage!" }
        ]
    },
    specialProperties: {
        bullets: 8
    },
    base: function(a) {
        fill(BLUE);
        ellipse(a.x*tileSize,a.y*tileSize, tileSize*2/3, tileSize*2/3);
    },
    turret: function(a) {
        pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        for (var i = 0; i < a.bullets; i++) {
            rotate(360 / a.bullets);
            fill(128, 128, 128);
            rect(tileSize/3, -2, 10, 4);
            rect(tileSize/3 + 7, -5, 3, 10);
        }
        popMatrix();
    },
    bullet: function(a) {
        pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        rotate(a.dir);
        fill(0, 0, 0);
        noStroke();
        triangle(-3, -3, -3, 3, 6, 0);
        popMatrix();
    }
};
var yellowTower = {
    name: "Yellow Tower",
    description: "Great damage but lacks good fire rate. Awesome launch speed and splash damage. Can't hit ghosts.",
    damage: 60,
    delay: 3000,
    range: 3.5,
    cost: 450,
    speed: 20,
    maxHits: 1,
    ghost: false,
    upgrades: {
        1: [
            { message: "Range", cost: 125, code: "range 1.25", description: "Increases the range of the tower!" },
            { message: "Splash\nRadius", cost: 150, code: "splash 1.5", description: "The splash damage will hit more enemies!" },
            { message: "Critical\nDamage!", cost: 200, code: function(twr) {
                twr.criticalChance = 0.2;
                twr.criticalBonus = 2;
            }, description: "Adds a 20% chance of double damage!" },
            { message: "Better\nCritical", cost: 500, code: function(twr) {
                twr.criticalChance = 0.4;
                twr.criticalBonus = 4;
            }, description: "Increases the chance of critical hit and the damage bonus!" }
        ],
        2: [
            { message: "Fire Rate", cost: 180, code: "delay 0.8", description: "This tower reloads a little faster." },
            { message: "Super Fire Rate", cost: 400, code: "delay 0.625", description: "The tower will reload twice as fast as normal!" }
        ],
        3: [
            { message: "Extra Damage", cost: 240, code: "damage 1.2", description: "Increases the damage the bullets do." },
            { message: "Extra Damage", cost: 255, code: "damage 1.2", description: "Increases the damage the bullets do." },
            { message: "Extra Damage", cost: 270, code: "damage 1.2", description: "Increases the damage the bullets do." },
            { message: "Extra Damage", cost: 285, code: "damage 1.2", description: "Increases the damage the bullets do." },
            { message: "Extra Damage", cost: 300, code: "damage 1.2", description: "Increases the damage the bullets do." }
        ]
    },
    specialProperties: {
        splash: 1.0,
        splashFactor: 0.5
    },
    base: function(a) {
        fill(YELLOW);
        ellipse(a.x*tileSize,a.y*tileSize, tileSize, tileSize);
    },
    turret: function(a) {
        pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        rotate(a.angle);
        fill(128, 128, 128);
        rect(-2, -2, tileSize/2 + 10, 4);
        rect(tileSize/2 + 5, -7, 4, 14);
        popMatrix();
    },
    bullet: function(a) {
        fill(41, 112, 255);
        noStroke();
        ellipse(a.x * tileSize, a.y * tileSize, 10, 10);
    }
};
var iceTower = {
    name: "Ice Tower",
    description: "Slows enemies on contact. Again, no Ghost enemies.",
    damage: 5,
    delay: 1000,
    range: 2.5,
    cost: 250,
    speed: 7,
    maxHits: 1,
    ghost: false,
    upgrades: {
        1: [
            { message: "Stronger\nslowing", cost: 150, code: "slowFactor 0.66667", description: "The enemies will move even slower when hit!" },
            { message: "Freeze\ncompletely", cost: 160, code: "slowFactor 0; slowTime 0.4; delay 1.5", description: "This will freeze the enemies, but increases reload time." },
            { message: "Longer\nfreeze time", cost: 200, code: "slowTime 1.25", description: "This upgrade freezes them for longer!" }
        ],
        2: [
            { message: "Freeze Time", cost: 200, code: "slowTime 1.5", description: "Slows/freezes enemies for even longer!" },
            { message: "Fire Rate", cost: 200, code: "delay 0.8", description: "Reloads faster!" },
            { message: "Increase\nDamage", cost: 200, code: "damage 2", description: "The bullets do a little damage. Now it's more!" }
        ],
        3: [
            { message: "Range", cost: 150, code: "range 1.5", description: "The range will be expanded!" },
            { message: "2 hits", cost: 225, code: "maxHits 2", description: "Each bullet will freeze or slow two enemies." },
            { message: "All enemies\nin range", cost: 320, code: function(twr) {
                twr.fullRange = true;
            }, description: "ALL enemies in the range will be affected!" }
        ]
    },
    specialProperties: {
        slowFactor: 0.75,
        slowTime: 1000
    },
    
    base: function(twr) {
        fill(0, 0, 255);
        ellipse(twr.x * tileSize, twr.y * tileSize, tileSize, tileSize);
    },
    turret: function(twr) {
        if (twr.fullRange) {
            stroke(0, 255, 255);
            noFill();
            strokeWeight(3);
            ellipse(twr.x * tileSize, twr.y * tileSize, tileSize + 3, tileSize + 3);
        } else {
            pushMatrix();
            translate(twr.x * tileSize, twr.y * tileSize);
            rotate(twr.angle);
            fill(0, 217, 255);
            rect(-2, -tileSize/3, tileSize/2 + 5, tileSize*2/3);
            //rect(tileSize/2 + 5, -7, 4, 14);
            popMatrix();
        }
    },
    bullet: function(a) {
        pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        rotate(a.dir);
        fill(33, 240, 255);
        stroke(255, 255, 255);
        strokeWeight(1);
        triangle(-3, -3, -3, 3, 6, 0);
        popMatrix();
    }
};
var wallTower = {
    name: "Wall",
    description: "Just a wall, the enemies (except Ghosts) cannot move through it.",
    damage: 0,
    delay: 1e+24,
    range: 0,
    cost: 10,
    upgrades: {},
    base: function(a) {
        fill(0, 0, 0);
        rect((a.x - 1/2) * tileSize, (a.y - 1/2) * tileSize, tileSize, tileSize);
    },
    turret: function() {return false;},
    bullet: function() {return false;}
};
var orangeTower = {
    name: "Orange Tower",
    description: "This tower has a way of earning gold on each hit. But not from Ghosts.",
    damage: 8,
    delay: 500,
    range: 2,
    cost: 300,
    speed: 7.5,
    upgrades: {
        1: [
            { message: "Extra gold\non hit", cost: 350, code: "gain 2", description: "More gold!! More gold!!" },
            { message: "Even more\ngold!", cost: 450, code: "gain 1.5", description: "I'll be rich in no time! (If the tower hits an enemy.)" },
            { message: "More gold\nstill!", cost: 600, code: "gain 1.33333", description: "You could put a tower on every square and upgrade it all the way!" }
        ],
        2: [
            { message: "Extra Damage", cost: 175, code: "damage 1.5", description: "Does more damage." },
            { message: "Longer Range", cost: 280, code: "range 1.3", description: "Grab gold from farther away!" },
            { message: "Super Range", cost: 320, code: "range 1.3", description: "Get gold from really far away!!" }
        ],
        3: [
            { message: "Faster fire rate", cost: 200, code: "delay 0.8; damage 1.2", description: "Faster fire rate allows for faster income!" },
            { message: "Launch Speed", cost: 140, code: "speed 1.7", description: "Extract information -- I mean gold -- from even the fastest prisoners -- I mean enemies!" }
        ]
    },
    specialProperties: {
        gain: 1
    },
    
    base: function(a) {
        // draw a hexagon
        fill(255, 162, 0);
        pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        beginShape();
        for (var i = 0; i < 6; i++) {
            vertex(tileSize/2 * cos(i * 60), tileSize/2 * sin(i * 60));
        }
        endShape(CLOSE);
        popMatrix();
    },
    turret: function(a) {
        pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        rotate(a.angle);
        fill(128, 128, 128);
        triangle(0, 0, tileSize/2 + 8, 4, tileSize/2 + 8, -4);
        popMatrix();
    },
    bullet: function(a) {
        fill(ORANGE);
        noStroke();
        pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        rotate(a.dir);
        rect(-3, -2, 6, 4);
        popMatrix();
    }
};
var dummyDill = {
    name: "Dummy Dill",
    description: "Blows up a big area in 1.5 seconds. Damage is lower farther away. Also hits ghost enemies. Tower dies when used.",
    damage: 0, // damage is covered already
    delay: 1,
    range: 999,
    cost: 200,
    speed: 0,
    ghost: false,
    upgrades: {},
    specialProperties: {
        fullRange: true,
        life: 1500
    },
    base: function(a) {
        image(getImage("avatars/mr-pink"), (a.x - 1/2) * tileSize, (a.y - 1/2) * tileSize, tileSize, tileSize);
    },
    turret: function() {return false;},
    bullet: function() {return false;}
};
var boostTower = {
    name: "Boost tower",
    description: "Boosts all towers in an area. Initially 20% damage boost only. UPGRADE!!",
    damage: 0,
    delay: 999999999,
    range: 3,
    cost: 160,
    speed: 0,
    ghost: false, // Of course it can't hit ghosts! It doesn't hit enemies at all!
    upgrades: {
        1: [
            // Note: delay is divided (not multiplied) by delayBoost
            { message: "20% Fire\nRate Boost", cost: 200, code: "delayBoost 1.2", description: "All towers in area (except ice towers) will get their reload time descreased!" },
            { message: "20% Range\nBoost", cost: 240, code: "rangeBoost 1.2", description: "All towers in an area will have longer range!" },
            { message: "Increase\nBoosts", cost: 500, code: function(a) {
                a.damageBoost += 0.3;
                a.rangeBoost += 0.1;
                a.delayBoost += 0.1;
            }, description: "Increases boosts in every category to 30% (damage to 50%)!" },
            { message: "Double\nDamage", cost: 400, code: "damageBoost 1.33333334", description: "Towers in the range will do twice as much damage!!" }
        ],
        2: [
            { message: "Extra Range", cost: 100, code: "range 1.1", description: "More towers will be boosted!" },
            { message: "Extra Range", cost: 150, code: "range 1.1", description: "Even more towers will be boosted!" },
            { message: "Extra Range", cost: 250, code: "range 1.2", description: "Boost about 1/3 of the board!" },
            { message: "Extra Range", cost: 400, code: "range 1.2", description: "Still more towers will be boosted!" },
            { message: "Maximum\nRange", cost: 600, code: "range 1.25", description: "Almost half the map will be boosted!!" },
        ],
        3: [
            { message: "Max hits boost", cost: 350, code: "hitsBoost 1.49999", description: "Towers will hit more enemies -- but not towers with only 1 hit." }
        ]
    },
    specialProperties: {
        damageBoost: 1.2,
        rangeBoost: 1,
        delayBoost: 1,
        hitBoost: 1
    },
    base: function(a) {
        if (!a.damageBoost) {
            a.damageBoost = 1.2;
        }
        if (!a.delayBoost) {
            a.delayBoost = 1;
        }
        if (!a.rangeBoost) {
            a.rangeBoost = 1;
        }
        var d = (a.damageBoost === 1 ? 0 : a.damageBoost);
        var f = (a.delayBoost === 1 ? 0 : a.delayBoost);
        var r = (a.rangeBoost === 1 ? 0 : a.rangeBoost);
        fill(192, 128, 255);
        rect((a.x - 1/2) * tileSize, (a.y - 1/2) * tileSize, tileSize, tileSize);
        fill(BLUE);
        ellipse(a.x*tileSize, a.y*tileSize - tileSize/4, d/2 * tileSize, tileSize/5);
        fill(GREEN2);
        ellipse(a.x*tileSize, a.y*tileSize, f/2 * tileSize, tileSize/5);
        fill(YELLOW);
        ellipse(a.x*tileSize, a.y*tileSize + tileSize/4, r/2 * tileSize, tileSize/5);
    },
    turret: function() {return false;},
    bullet: function() {return false;}
};
var fireTower = {
    name: "Fire Tower",
    description: "Does very low damage, but flaming attacks can set enemies on fire which makes them lose health over time. Great on Regeneratives.",
    damage: 1,
    delay: 300,
    range: 2,
    cost: 240,
    speed: 4,
    ghost: false,
    upgrades: {
        1: [
            { message: "Set fire\nchance", cost: 160, code: "setChance 2; damage 0.95", description: "Increases the chance that the enemy is set on fire." },
            { message: "Set fire\ndamage", cost: 160, code: "setDamage 2; damage 0.9", description: "When set on fire, the enemy will get more damage!" },
            { message: "Set fire\ndamage", cost: 160, code: "setDamage 1.5; damage 0.85", description: "When set on fire, the enemy will get even more damage!" },
            { message: "Set fire\ndamage", cost: 160, code: "setDamage 1.3333333333333333333; damage 0.8", description: "When set on fire, the enemy will get still more damage!" }
        ],
        2: [
            { message: "Range", cost: 150, code: "range 1.3", description: "Increases range of attack!" },
            { message: "Range", cost: 300, code: "range 1.4", description: "More range!" }
        ],
        3: [
            { message: "Launch Speed", cost: 50, code: "speed 1.4", description: "Makes the fire fly faster to burn faster enemies!" },
            { message: "Better\nLaunch Speed", cost: 75, code: "speed 1.3", description: "Better launch speed. Always good." }
        ]
    },
    specialProperties: {
        setChance: 1,
        setDamage: 10,
        setDelay: 2000, // how long before the next burn
        setType: "fire", // types: fire, poison. fire melts ice.
        setLife: 30000 // fire lasts 30 seconds
    },
    
    base: function(a) {
        fill(255, 0, 0);
        noStroke();
        ellipse(a.x * tileSize, a.y * tileSize, tileSize, tileSize);
        fill(255, 128, 0);
        ellipse(a.x * tileSize, a.y * tileSize, tileSize*3/4, tileSize*3/4);
    },
    turret: function(a) {
        fill(255, 255, 0);
        pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        rotate(a.angle);
        rect(-2, -3, tileSize/2 + 10, 6);
        rect(tileSize/2 + 5, -7, 5, 14);
        fill(255, 0, 0);
        noStroke();
        rect(-0.5, -1, tileSize/2 + 8, 2);
        rect(tileSize/2 + 7, -5, 1, 10);
        popMatrix();
    },
    
    bullet: function(a) {
        fill(RED);
        noStroke();
        pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        rotate(a.dir);
        rect(-5, -2, 10, 4);
        ellipse(0, 5, 2, 4);
        popMatrix();
    }
};
var bombTower = {
    name: "Bomb Tower",
    description: "Explodes every so often (without dying), damaging all enemies in an area heavily. The tower is immune to meteors.",
    damage: 50,
    delay: 5000,
    range: 2.5,
    cost: 250,
    speed: 0,
    ghost: false,
    
    upgrades: {
        1: [
            { message: "Stronger\nBombs", description: "Increases damage AND range!!", cost: 350, code: "damage 1.5; range 1.25" },
            { message: "Range +40%", description: "Self-explanatory.", cost: 300, code: "range 1.4" },
            { message: "More Damage", description: "Doubles the damage of the tower.", code: "damage 2", cost: 785 }
        ],
        2: [
            { message: "Ghost Bombs", description: "Allows the tower to hit Ghosts.", code: function(twr) {
                twr.ghost = true;
            }, cost: 260 },
            { message: "Faster Reload", description: "Reloads faster, duh", code: "delay 0.8", cost: 400 },
            { message: "Even faster\nreload", description: "Reload time is now 60% of the original!", cost: 535, code: "delay 0.75" }
        ]
    },
    specialProperties: {
        fullRange: true,
        health: 9999999999999999999999,
        shockwaveTime: 500
    },
    base: function(twr) {
        var s = (t - twr.lastFired) / twr.delay;
        s = min(1, s);
        if (s === 0 || s === 1 || (s >= s) === false) {
            s = 0.5;
        }
        if (!twr.delay) {
            s = 0.75;
        }
        
        fill(171, 171, 171);
        rect((twr.x - 1/2)*tileSize, (twr.y - 1/2)*tileSize, tileSize, tileSize);
        if (s > 0.2) {
            var b = min(0.6, (s-0.2)*4);
            fill(43, 43, 43);
            circle((twr.x - 0.1)*tileSize, (twr.y + 0.1)*tileSize, tileSize * b/2);
            if (s >= 0.5) {
                stroke(BLACK);
                var c = (2 - s*2) * 60;
                noFill();
                angleMode = "degrees";
                arc(
                    (twr.x + 0.3) * tileSize,
                    (twr.y - 0.05) * tileSize,
                    0.75 * tileSize,
                    0.55 * tileSize,
                    210,
                    210 + c
                );
            }
        } else {
            var cX = twr.x;
            var cY = twr.y;
            cX *= tileSize; cY *= tileSize;
            var radius = 0.8 * tileSize;
            fill(255, 0, 0, 128);
            beginShape();
            for (var i = 0, j = 0; i < 360; i += 5) {
                j++;
                var r = radius * ((j % 2 === 1) ? 0.9 : 1);
                vertex(cX + r * cos(i), cY + r * sin(i));
            }
            endShape(CLOSE);
        }
    },
    bullet: function() {return false;},
    turret: function() {return false;}
};
var lightningTower = {
    name: "Lightning Tower",
    description: "Zaps enemies in a chain. Starts very weak and gets stronger with upgrades. Can be upgraded in SO many different ways.",
    damage: 15,
    delay: 4000,
    range: 2.5,
    cost: 50,
    speed: Infinity,
    maxHits: 2,
    ghost: false,
    
    upgrades: {
        1: [
            { message: "Faster reload", cost: 50, code: "reload 0.75", description: "Reloads faster." },
            { message: "Extra Damage", cost: 150, code: "damage 2", description: "Does a lot more damage!" },
            { message: "More Hits", cost: 250, code: "maxHits 2", description: "Hits more enemies!" },
            { message: "Improved\nChain Damage", cost: 185, code: function(twr) {
                twr.chainFactor = (1 + twr.chainFactor) / 2;
            }, description: "Chain damage will not decrease as much." },
            { message: "ERROR...\nor not?", cost: -10, code: "damage 1", description: "Upgrade not found. Please reload upgrade.\n\n(This is not a bug!)" },
            { message: "Super Fire Rate", cost: 600, code: "delay 0.33333333333333", description: "Amazing reload speed!!" },
            { message: "High Damage", cost: 500, code: "damage 2", description: "This tower is going to be AWESOME!!" },
            { message: "Super Hit Chain", cost: 800, code: "maxHits 2", description: "Hits 8 enemies per chain!" },
            { message: "Name not found", cost: 600, code: function(twr) {twr.chainFactor = 1;}, description: "Chain damage won't decrease at every hit!" }
        ],
        2: [
            { message: "Longer Range", cost: 150, code: "range 1.6", description: "Bigger range is better!" },
            { message: "Super Range", cost: 400, code: "range 1.5", description: "Way bigger range!" }
        ]
    },
    specialProperties: {
        chainFactor: 0.5
    },
    base: function(a) {
        fill(112, 217, 255);
        ellipse(a.x*tileSize,a.y*tileSize, tileSize, tileSize);
    },
    turret: function(a) {
        pushMatrix();
        translate(a.x * tileSize, a.y * tileSize);
        //rotate(a.angle);
        strokeWeight(3);
        stroke(138, 168, 16);
        noFill();
        beginShape();
        vertex(-0.4*tileSize, 0);
        vertex(-0.2*tileSize, -0.25*tileSize);
        vertex(0, 0);
        vertex(0.2*tileSize, 0.25*tileSize);
        vertex(0.4*tileSize, 0);
        vertex(tileSize/2, 0);
        endShape();
        popMatrix();
    },
    bullet: function(a) {
        
    }
};

// Enemies!
// To spawn a basic enemy, type 0 in the wave list
var basic = {
    health: 100,
    speed: 2.5,
    gain: 10,
    description: "Basic enemy. Starts with %(health)s health. Normal speed, too. Gain %(gain)s gold when destroyed.",
    miniGame: true,
    draw: function(a) {
        fill(136, 154, 227);
        stroke(GREEN2);
        strokeWeight(1);
        if (a.boss) {
            fill(0, 0, 0);
            stroke(255, 255, 255);
        }
        circle(a.x, a.y, tileSize/4);
        circle(a.x - tileSize*7/40, a.y - tileSize*7/40, tileSize/10);
        circle(a.x - tileSize*7/40, a.y + tileSize*7/40, tileSize/10);
        circle(a.x + tileSize/4, a.y, tileSize/10);
    }
};
// Fast = 1
var fast = {
    health: 60,
    speed: 5,
    gain: 10,
    //description: "The fast enemy is just that. Fast. Oh wait, it's weaker, too. In fact, it's "+(function() {return round(100 * this.health / basic.health);})()+"% of the basic health.",
    miniGame: true,
    draw: function(a) {
        fill(191, 136, 227);
        stroke(GREEN2);
        strokeWeight(1);
        if (a.boss) {
            fill(BLACK);
            stroke(255, 255, 255);
        }
        circle(a.x + tileSize*0.15, a.y, tileSize/4);
        circle(a.x - tileSize*7/40, a.y - tileSize*7/40, tileSize/5);
        circle(a.x - tileSize*7/40, a.y + tileSize*7/40, tileSize/5);
    }
};
fast.description = "The fast enemy is just that. Fast. Oh wait, it's weaker, too. In fact, it's "+(function() {return round(100 * fast.health / basic.health);})()+"% of the basic health.";
// Strong = 2
var strong = {
    health: 250,
    speed: 1.5,
    gain: 15,
    description: "The strong enemy has a lot more health: %(health)s. You will get a big profit for destroying it. It's slower, though.",
    miniGame: true,
    draw: function(a) {
        fill(38, 61, 212);
        stroke(GREEN2);
        strokeWeight(1);
        if (a.boss) {
            fill(0, 0, 0);
            stroke(255, 255, 255);
        }
        circle(a.x, a.y, tileSize/2.5);
        circle(a.x - tileSize/4, a.y - tileSize/4, tileSize/5);
        circle(a.x - tileSize/4, a.y + tileSize/4, tileSize/5);
    }
};
// Regenerative = 3
var regenerative = {
    health: 100,
    speed: 2.4,
    gain: 20,
    description: "This enemy can gain back health over time, at the rate of %(specialProperties)(healthRate)s per second. Once defeated, it can no longer come back.",
    miniGame: true,
    draw: function(a) {
        fill(212, 163, 38);
        stroke(GREEN2);
        strokeWeight(1);
        if (a.boss) {
            fill(0, 0, 0);
            stroke(255, 255, 255);
        }
        circle(a.x - tileSize/5, a.y - tileSize/5, tileSize/5);
        circle(a.x + tileSize/5, a.y - tileSize/5, tileSize/5);
        circle(a.x - tileSize/5, a.y + tileSize/5, tileSize/5);
        circle(a.x + tileSize/5, a.y + tileSize/5, tileSize/5);
    },
    specialProperties: {
        healthRate: 10 // per second
    }
};
// speedy = 4
var speedy = {
    health: 75,
    speed: 4,
    gain: 25,
    description: "This is not just fast. It accelerates over time, at a rate of %(specialProperties)(speedRate)s tiles per second, per second. Make sure you've got good launch speed! Ice towers work too.",
    miniGame: true,
    draw: function(a) {
        fill(212, 163, 38);
        if (a.boss) {
            fill(0, 0, 0);
            stroke(255, 255, 255);
        }
        var r = tileSize/7;
        noStroke();
        circle(a.x - tileSize/4, a.y - tileSize/4, r);
        circle(a.x - tileSize/4, a.y, r);
        circle(a.x - tileSize/4, a.y + tileSize/4, r);
        circle(a.x, a.y - tileSize/8, r);
        circle(a.x, a.y + tileSize/8, r);
        circle(a.x + tileSize/4, a.y, r);
    },
    specialProperties: {
        speedRate: 0.25 // per second
    }
};
// 5
var splitter = {
    health: 150,
    speed: 2.5,
    gain: 10,
    description: "Uh oh! The splitter enemy splits into up to 9 smaller enemies when killed! (It can't spawn into a wall and it won't spawn where it can't reach the exit)",
    miniGame: true,
    draw: function(a) {
        fill(212, 38, 38);
        stroke(0, 0, 0);
        if (a.boss) {
            fill(0, 0, 0);
            stroke(255, 255, 255);
        }
        var r = tileSize/7;
        circle(a.x, a.y, tileSize/2.5);
        circle(a.x - tileSize/4, a.y - tileSize/4, tileSize/5);
        circle(a.x - tileSize/4, a.y + tileSize/4, tileSize/5);
        circle(a.x + tileSize/4, a.y - tileSize/4, tileSize/5);
        circle(a.x + tileSize/4, a.y + tileSize/4, tileSize/5);
    }
};
// Oh Noes! Redefinition of 'split'.
var splitEnemy = {
    health: 50,
    speed: 4,
    gain: 5,
    description: "These never appear on their own but are split from Splitter enemies.",
    miniGame: false,
    draw: function(a) {
        fill(212, 38, 38);
        stroke(255, 255, 255);
        if (a.boss) {
            fill(0, 0, 0);
            stroke(255, 255, 255);
        }
        var r = tileSize/7;
        circle(a.x, a.y, tileSize/4.5);
        circle(a.x - tileSize*7/40, a.y - tileSize*6/40, tileSize/12);
        circle(a.x - tileSize*7/40, a.y + tileSize*6/40, tileSize/12);
        circle(a.x + tileSize/4, a.y, tileSize/12);
    }
};
// ghost = 7
var ghost = {
    health: 90,
    speed: 3.5,
    gain: 20,
    description: "The ghost enemy passes through towers and can only be hit by a few towers.",
    miniGame: true,
    draw: function(a) {
        // draw a green, transparent Fast enemy
        fill(35, 158, 35, 128);
        stroke(0, 0, 0, 128);
        if (a.boss) {
            fill(0, 0, 0, 128);
            stroke(255, 255, 255);
        }
        circle(a.x + tileSize*0.15, a.y, tileSize/4);
        circle(a.x - tileSize*7/40, a.y - tileSize*7/40, tileSize/5);
        circle(a.x - tileSize*7/40, a.y + tileSize*7/40, tileSize/5);
    }
};
// 8
var EMP1 = {
    health: 150,
    speed: 2,
    gain: 8,
    //description: "The EMP1 enemies disable towers in an area when killed. Credit to BubbleTanksTowerDefense for the idea and color.",
    miniGame: true,
    draw: function(a) {
        fill(213, 28, 230);
        stroke(0, 0, 0);
        strokeWeight(1);
        if (a.boss) {
            fill(0, 0, 0);
            stroke(255, 255, 255);
        }
        var r = tileSize/7;
        circle(a.x, a.y, tileSize/2.25);
        circle(a.x, a.y, tileSize/5);
        var d = tileSize * 3/8;
        var angle = millis()/4;
        if (this.boss) {angle /= 2;}
        circle(a.x + d*cos(angle), a.y + d*sin(angle), tileSize/5);
        circle(a.x - d*cos(angle), a.y - d*sin(angle), tileSize/5);
    },
    specialProperties: {
        disable: 5000,
        range: 3
    }
};
EMP1.description = "The EMP1 enemies disable towers in a %(specialProperties)(range)s tile radius when killed, for "+(round(EMP1.specialProperties.disable / 100) / 10)+" seconds. Credit to Bubble Tanks Tower Defense (on CoolMathGames) for the idea and color.";
// 9
var EMP2 = {
    health: 40,
    speed: 1.5,
    gain: 8,
    description: "The EMP2 enemies send electromagnetic pulses constantly! Use long-range towers to defeat. Good thing it's weak and slow.",
    miniGame: false,
    draw: function(a) {
        fill(240, 67, 179);
        stroke(0, 0, 0);
        strokeWeight(1);
        if (a.boss) {
            fill(0, 0, 0);
            stroke(255, 255, 255);
        }
        var r = tileSize/7;
        circle(a.x, a.y, tileSize/2.25);
        circle(a.x, a.y, tileSize/5);
        var d = tileSize * 3/10;
        var angle = -millis()/4;
        circle(a.x + d*cos(angle), a.y + d*sin(angle), tileSize/6);
        circle(a.x + d*cos(angle + 120), a.y + d*sin(angle + 120), tileSize/6);
        circle(a.x + d*cos(angle + 240), a.y + d*sin(angle + 240), tileSize/6);
    },
    specialProperties: {
        disable: 3000,
        range: 2
    }
};
// A
var swarmer = {
    get health() {
        try {
            return random(30, 80);
        } catch (err) {
            return 0; // again, not gonna happen
        }
    },
    set health(a) {}, set speed(a) {},
    get speed() {
        try {
            return random(2, 5);
        } catch (err) {
            return 0; // again, not gonna happen
        }
    },
    gain: 5,
    description: "Spawns in large groups and has all different health and speed.",
    miniGame: true,
    group: 5, // comes in groups of 5
    draw: function(a) {
        fill(150, 228, 242);
        stroke(GREEN2);
        strokeWeight(1);
        if (a.boss) {
            fill(BLACK);
            stroke(255, 255, 255);
        }
        noStroke();
        circle(a.x + tileSize*0.15, a.y, tileSize/5);
        circle(a.x - tileSize*0.2, a.y - tileSize*5/40, tileSize/5);
        circle(a.x - tileSize*0.2, a.y + tileSize*5/40, tileSize/5);
        fill(255, 0, 0);
        circle(a.x - tileSize*0.15, a.y, tileSize/8);
    }
};
// B
var superSplitter = {
    health: 1000,
    speed: 0.8,
    gain: 15,
    description: "The super splitter splits into three Splitters, which THEN split FURTHER! Watch out!!",
    miniGame: false,
    draw: function(a) {
        fill(255, 0, 0);
        stroke(255, 255, 255);
        strokeWeight(1);
        if (a.boss) {
            fill(0, 0, 0);
            stroke(255, 255, 255);
        }
        var r = tileSize/7;
        circle(a.x, a.y, tileSize/2.25);
        //circle(a.x, a.y, tileSize/5);
        var d = tileSize * 3/10;
        var angle = (millis() / 3) % 720;
        if (angle > 360) {
            angle = 720 - angle;
        }
        for (var i = 0; i < 360; i += 60) {
            circle(a.x + d*cos(angle + i), a.y + d*sin(angle + i), tileSize/7);
        }
        
    },
};
// C
var invisible = {
    health: 250,
    speed: 1.6,
    gain: 8,
    description: "Goes invisible after 1 second, but your towers can sense them.",
    invisible: true,
    miniGame: true,
    draw: function(e) {
        var t = e.t;
        if (!e.t) {
            t = 250;
        }
        var s = 1.0 - (t / 1000);
        fill(225, 235, 235, s*255);
        stroke(255, 255, 235, 128 + s*128);
        if (e.boss) {
            fill(0, 0, 0, s);
            stroke(255, 255, 255);
        }
        circle(e.x, e.y, tileSize/4);
        circle(e.x - tileSize*7/40, e.y - tileSize*7/40, tileSize/10);
        circle(e.x - tileSize*7/40, e.y + tileSize*7/40, tileSize/10);
        circle(e.x + tileSize/4, e.y, tileSize/10);
    }
};

var gameState;

var ultimateBoss = {
    health: 2.5e+4,
    speed: 0.5,
    gain: 1e6,
    description: "Enourmous monster that moves very slow. When killed he disables all your towers for a few seconds and splits into smaller enemies.",
    miniGame: false,
    draw: function(a) {
        fill(0, 0, 0);
        circle(a.x, a.y, tileSize/2);
        circle(a.x - tileSize/2.4, a.y - tileSize/2.4, tileSize/5);
        circle(a.x - tileSize/2.4, a.y + tileSize/2.4, tileSize/5);
        circle(a.x + tileSize/2.4, a.y - tileSize/2.4, tileSize/5);
        circle(a.x + tileSize/2.4, a.y + tileSize/2.4, tileSize/5);
    },
    specialProperties: {
        disable: 2500
    }
};

var enemyTypes = [
    basic, fast, strong, regenerative, speedy,
    splitter, splitEnemy, ghost, EMP1, EMP2,
    swarmer, superSplitter, invisible, ultimateBoss
];

// DO NOT use 6, as that's the "split" enemy. Split enemies are spawned by Splitter enemies, and do not come on their own.
// Use lowercase b for boss (e.g. b0 means boss basic), uppercase B for the 12th enemy type
var waves = [
    "", // wave 0 is empty
/*       5    10   15   20   25   30   35   40   45   50  
         V    V    V    V    V    V    V    V    V    V
*/                                                     
    "0000000000", // wave 1
    "000000000000000",
    "11111000001111100000",
    "000001112 2 000001112 2",
    "1111111111111111111111111", // wave 5
//                                                     
    "3 3 3 3 3 ",
    "00000111112 2 2 2 2 3 3 3 3 3 ",
    "0000011112 2 2 3 3 4",
    "44444444",
    "b0", // wave 10
//                                                     
// Putting "b" before the enemy means it's a boss
    "3 3 3 3 3 3 3 3 3 3 ",
    "2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 44444",
    "b12 2 2 2 2 2 2 3 3 3 3 4444411111444441111100",
    "4444444444444444444444444",
    "b1b1", // wave 15
//                                                          
    "0000011111222223333344444",
    "141414141414141414141414141414",
    "111111111111111111111111111111",
    "0   5    5    5    5    5    5    5    5",
    "b2 b3 b2 b3", // wave 20
//                                                                         
    "7 7 7 7 7      7 7 7 7 7 ",
    "24242424242222244444222222222244444444444242424242",
    "777775555577747755555",
    "b0b0b0b0b0b0b0b0b0b0",
    "00000111112222233333444445555577777", // 25
//                                                                         
    "777777777777777777777777777777",
    "555552222211111222223333301234",
    "00000111112222233333444445555577777555554444433333222221111100000",
    "5555555555555",
    "8888888888     8888888888     8888888888", // 30
//                                                                         
    "9     9     9     9     9",
    "4444444444444444444444444444444444444444",
    "22222222222222222222  b1  b4",
    "AAAAAAAAAA",
    "   B   B   B   B   B", // 35
//                                                                        
    "CCCCCCCCCC", // 36
    "555555555555555BBBBB", // 37
    "000001111122222333445777889AABCC", // 38
    "b0b1b2b3b4b0b0b1b2b3b0b0b1b1b2b0b0b0b1b1", // 39
    "CCCCCCCCCC77777CCCCC77777777779", // 40...
    
    "000000000000000000000000000000000000000011111111111111111111"+
    "222222222233333445  7777777777777777777777777777777777777777",
    "D",
    "0"
];
var waveMessages = [
    "If you're seeing this, you shouldn't...", // 0
    
    "Great job! The next wave will have 15 basic enemies. Good luck!", // 1
    "The next wave will have a Fast enemy. Fast enemies are, well, fast.", // 2
    "The Strong enemy is blue and has a lot of health, but moves slower!", // 3
    "You may want to upgrade launch speed, as the next wave only has Fast enemies.", // 4
    "Here's a Regenerative enemy. It will gain health over time! Be careful!", // 5
    
    "A few more of each. You've totally got this!", // 6
    "Here's a gift to you: +100 planet health. I mean it! Why? The next enemy, a Speedy, gets faster over time. Just like the Regenerative gains health. So you might need it...", // 7
    "You know, Speedy enemies should be taken out early. So if your strategy is a bunch of towers at the end, it won't work well. The next wave is 8 Speedy enemies!", // 8
    "The boss is coming up! His health is 5 times as much as the basic enemy. Oh, there are 3 of them.", // 9
    "Sorry, I lied. There was only one.", // 10
    
    "The thing about Regenerative enemies is that they cannot get past full health. But still, you have to take them out \"all at once\": even if they only have 1 health then can fully heal when then get to your next batch of towers.", // 11
    " ", // 12
    "Speedy enemies incoming! 25 of them! Here's, uh, +200 planet health!", // 13
    "A good strategy is to slow down Speedy enemies with an ice tower. Or two. By the way, The fast boss is coming! ALL enemies have boss forms!", // 14
    "5 of each coming up!", // 15
    
    "The Fast enemies got jealous of the Speedy enemies. They decided to both come in the next wave. 15 of each incoming!", // 16
    "Remember that freeze completely (ice tower) increases the reload time! It also is bad if you face Fast/Speedy enemies!", // 17
    "Splitter enemies incoming! When killed they can split into up to 9 enemies, but they won't split into a wall or a place that they cannot get to the exit from. You *must* take them out early!", // 18
    "Dummy Dill towers almost never earn back what they cost, and they take 1.5 seconds before exploding. They are good last lines of defense. By the way, boss Regenerative enemies heal faster. Good luck!", // 19
    "Oh noes! Ghosts! They can fly right through most towers, AND they are immune to most towers (including ice towers)! Red towers and blue towers with the upgrade can kill them. Here: I'll give you more gold.", // 20
    
    "Man... you realize that you're not even half way through the full game? If you want, stop here. Or continue for more bragging rights! Oh by the way, the next wave has a weird combo: Speedy and Strong! 25 of each in weird patterns.", // 21
    "The enemies in the next wave are Splitters and Ghosts. Wait, I'll throw in a Speedy when you least expect it!", // 22
    "I won't tell you this next wave, but I will say it should be too Basic for you. Oops... I gave it away! Oh, and they're bosses. Who said a boss enemy had to come on multiples of 5?", // 23
    "Five of each. Split enemies don't count; they only come from Splitters.", // 24
    "Tired of Ghosts? Get the last upgrade on the third path of the Green Tower. It does 3x damage to ghosts.", // 25
    
    "Ok, so you passed wave 26. I wanted to give you a new enemy, but I'll wait for a few waves.", // 26
    "", // 27
    "", // 28
    "Ok, you're doing well. Here's the EMP. Be careful, they disable all towers nearby for "+(EMP1.disable / 1000).toFixed(1)+" seconds when they die. And there are 30 coming, with a break every 10. Be careful and use long range towers!!",  // 29
    "If you thought EMPs were bad, you'll hate me for this. Here comes the EMP 2! The range is smaller, but it sends out pulses CONSTANTLY. Use long-range towers to beat them. I won't send too many.", // 30
    
    "Two truths and a lie: (1) You are awesome. (2) The next wave has 30 EMP2 enemies. (3) I can do pretty much whatever I want, since I programmed the game. That's why 5 circles (the EMP2) can cause so much damage.", // 31
    "Here's a joke: A Fast cabbage and a Speedy tomato are in a race. Who wins?\n\nAnswer: The cabbage is ahead, but the tomato will ketchup!", // 32
    "Prepare to get swarmed, the next wave has 100 Swarm enemies! Swarms are generally fast. They come in sets of 5!", // 33
    "Eek! Were splitters a pain? Well they now have SUPER splitters, which split into 3 Splitters on death, which THEN split AGAIN on death!", // 34
    "Oh good, there are no enemies on this next wave... or are there?", // 35
    
    "Ok, yep, invisible enemies. But all your towers can see them.", // 36
    "I don't feel comfortable interrupting your game to ask for votes, but I do want to congratulate you for getting this far! Five more waves!", // 37
    "", // 38
    "", // 39
    "This next wave will help you get more gold to fight the boss. It's also the longest in the ENTIRE game.", // 40
    
    "Here it is. The ultimate adversary. With 25,000 HP. And when killed, it disables all your towers, and releases Super Splitters. IT'S NOT OVER UNTIL IT'S OVER!!",
    "Yay you win. Good job! Now try the mini-games! Oh wait. One enemy got stuck and is coming now. Luckily it's just a Basic. (Seriously. I just wanted to give you something to do after that intense fight.)",
    "Yay."
];

var bonusWaves = [
    "", // wave 0 is empty
/*       5    10   15   20   25   30   35   40   45   50  
         V    V    V    V    V    V    V    V    V    V
*/                                                     
    "0000000000",
    "11111",
    "00000     00000     00000     00000     0000000000",
    "00000000000000000000     0000000000000000000000",
    "000000000000000     11111     11111     22222", // wave5
    //                                                 
    "8    8",
    "000000000022222000000000022222000000000022222",
    "CCCCC",
    "A    A    A    A    A",
    "AAAAAAAAAAAAAAAbAbAbAbAbA4", // wave10
    //                                                 
    "b0b0b0b0b0",
    "8   88   888  8888 88888",
    "9   99   999  9999 99999"
];
var bonusMessages = [
    "Secret? Or Glitch?",
    
    "You'd better have orange (money) towers, as they accelerate fast here! (No, I'm not hinting Speedies, yet)", // 1
    "Good. Now try 30 basics, but with breaks in between.", // 2
    "Now for 42 of those. You get a break after the first 20 come.", // 3
    "Ready for some Fast and Strong enemies?", // 4
    "Good. Do you remember the EMP enemy? (I assume you played the whole game)", // 5
    
    "I'll give you a few waves to set up your defenses.", // 6
    "How's that for a cash dump? Well, I assume you remember what this enemy is.", // 7
    "Swarms coming.", // 8
    "MORE swarms.", // 9
    "Ok, that's enough nonsense. Let's get in to more interesting stuff. Ghosts will come on wave 21.", // 10,
    
    "I made this wave pack in celebration of 1000 votes. \"But you had 1500 just a month ago!\" you say. My 1000 there was dozenal, which translates to 1728.",
    "EMP2 coming, same pattern as before.",
    "",
    
    "Thanks for winning."
];

var waveActions = [];
waveActions[7] = function() {planetHealth += 100;};
waveActions[13] = function() {
    planetHealth += 100;
};
waveActions[20] = function() {
    gold += 100;
};
waveActions[41] = function() {
    gold += 2500;
};

// Important game variables, don't change
// --------------------------------------
// I would suggest you not change this stuff

var setupMiniGame = function() {
    waves = [""];
    for (var i = 0; i < enemyTypes.length; i++) {
        // Some enemies don't appear in mini games
        if (!enemyTypes[i].miniGame) {
            continue;
        }
        var w = "";
        var num = i.toString(36).toUpperCase();
        for (var j = 0; j < 9; j++) {
            w += num;
            if (j === 2 || j === 5) {
                w += "  ";
            }
        }
        w += "  b" + num;
        waves.push(w);
    }
    // final wave
    var lastWave = "";
    for (i = 0; i < enemyTypes.length; i++) {
        if (!enemyTypes[i].miniGame) {
            continue;
        }
        lastWave += "b" + i.toString(36).toUpperCase();
    }
    waves.push(lastWave);
};

var difficultyMultiplier = 1;

var boardSize = 300;
var gridLength = 15;
tileSize = boardSize / gridLength;
var towerTypes = [redTower, greenTower, blueTower, yellowTower, iceTower, wallTower, orangeTower, dummyDill, boostTower, fireTower, bombTower, lightningTower];
var nextTowerType = -1;
var t = 0;
var startMillis = millis();
var lastMillis = millis();
var userFont = "chalkboard";
var userFontInput = "chalkboard";
var font = createFont(userFont, 20);
textFont(font, 12);
gameState = "loading";
var lastState = gameState;
var go = function(where) {
    lastState = gameState;
    gameState = where;
};
var wave = 0;
var towers = [], enemies = [], bullets = [], shockwaves = [];
var fastForward = false;
var waveActive = false;
var lastEnemy = 0;
var enemyCounter = 0;
var messageShown = true;
var messageClosed = false;
var invertColors = false, grayscale = false;
var messageTitle = "Welcome!";
var messageText = "Thanks for playing The Ultimate TD 2! The first wave is easy, 10 basic enemies! Good luck!\nIf you click this box, it will close.";
var mouseTicks = 0;
var helpPage = 0;
var helpScroll = 0;


/**
 * 
╔╗─╔╗╔════╗╔══╗╔╗───╔══╗╔════╗╔╗──╔╗
║║─║║║╔╗╔╗║╚╣╠╝║║───╚╣╠╝║╔╗╔╗║║╚╗╔╝║
║║─║║╚╝║║╚╝─║║─║║────║║─╚╝║║╚╝╚╗╚╝╔╝
║║─║║──║║───║║─║║─╔╗─║║───║║───╚╗╔╝
║╚═╝║──║║──╔╣╠╗║╚═╝║╔╣╠╗──║║────║║
╚═══╝──╚╝──╚══╝╚═══╝╚══╝──╚╝────╚╝
╔═══╗╔╗─╔╗╔═╗─╔╗╔═══╗╔════╗╔══╗╔═══╗╔═╗─╔╗╔═══╗
║╔══╝║║─║║║║╚╗║║║╔═╗║║╔╗╔╗║╚╣╠╝║╔═╗║║║╚╗║║║╔═╗║
║╚══╗║║─║║║╔╗╚╝║║║─╚╝╚╝║║╚╝─║║─║║─║║║╔╗╚╝║║╚══╗
║╔══╝║║─║║║║╚╗║║║║─╔╗──║║───║║─║║─║║║║╚╗║║╚══╗║
║║───║╚═╝║║║─║║║║╚═╝║──║║──╔╣╠╗║╚═╝║║║─║║║║╚═╝║
╚╝───╚═══╝╚╝─╚═╝╚═══╝──╚╝──╚══╝╚═══╝╚╝─╚═╝╚═══╝

 */
var copyArray = function(array) {
    var newArray = [];
    for (var i = 0; i < array.length; i++) {
        newArray.push(array[i]);
    }
    return newArray;
};
// my logo
var base12ProponentLogo = function(x, y, sz){
    var countDuration = 10;
    var clockBounce = 4;
    
    var showConversion = true;
    
    var place1Color = color(235, 178, 65);
    var place2Color = color(65, 162, 235);
    var place3Color = color(77, 235, 65);
    
    pushMatrix();
    translate(x, y);
    scale(sz);
    
    var sine = function(amplitude, displacement){
        displacement = displacement ? displacement : 0;
        return (sin(frameCount * 360 / countDuration + displacement) + 1) * amplitude;
    };
    
    var base12Text = function(n, x, y){
        pushMatrix();
        translate(x, y);
        textAlign(CENTER, CENTER);
        switch(n){
            case 10:
                rotate(180);
                text(2, 0, 0);
                break;
            case 11:
                rotate(180);
                text(3, 0, 0);
                break;
            case 0:
                text(0, 0, 0);
                break;
            default:
                text(n, 0, 0);
        }
        popMatrix();
    };
    
    var clockDiameter = -sine(clockBounce, 45) + 160;
    var outerEllipseDiameter = clockDiameter * 2 - 100;
    var innerEllipseDiameter = 120 + sine(10, 45);
    
    var numberExact = (frameCount / countDuration) % 1728;
    
    var number = floor(numberExact);
    var place1 = floor(number) % 12;
    var place2 = floor(number / 12) % 12;
    var place3 = floor(number / 144) % 12;
    
    //Back Text
    textFont(loadFont("Avenir", 300));
    fill(255, 255, 255, 130);
    text("12", 0, 0);
    fill(255, 255, 255, 130);
    textSize(30);
    text("THE #1 BASE", 0, -150);
    text("PROPONENT", 0, 150);
    
    //Outer Ellipse
    fill(0, 0, 0, 100);
    noStroke();
    ellipse(0, 0, outerEllipseDiameter, outerEllipseDiameter);
    
    //Inner Ellipse
    noFill();
    stroke(255, 255, 255, 150);
    strokeWeight(10 - sine(2, 225));
    ellipse(0, 0, innerEllipseDiameter, innerEllipseDiameter);
    
    //Arrows
    var arrow = function(a){
        pushMatrix();
        arc(0, 0, innerEllipseDiameter, innerEllipseDiameter, -90, (a + 180) % 360 - 90);
        strokeWeight(9);
        rotate(a);
        var outerSegmentY = outerEllipseDiameter / 2 + 15;
        line(0, innerEllipseDiameter / 2, 0, outerSegmentY);
        line(-10, outerSegmentY - 10, 0, outerSegmentY);
        line(10, outerSegmentY - 10, 0, outerSegmentY);
        strokeWeight(5);
        //arc(0, 0, clockDiameter * 2, clockDiameter * 2, 81, 99);
        popMatrix();
    };
    
    stroke(place1Color);
    arrow(numberExact * 360/12 + 180);
    
    stroke(place2Color);
    arrow(numberExact * 360/144 + 180);
    
    stroke(place3Color);
    arrow(numberExact * 360/1728 + 180);
    
    //Clock
    strokeWeight(9);
    stroke(255, 255, 255, 200);
    for(var n = 0; n < 12; n++){
        var a = n * -360/12 + 180;
        var highlight = place1 === n;
        
        pushMatrix();
        translate(sin(a) * clockDiameter, cos(a) * clockDiameter);
        
        stroke(255, 255, 255, 200);
        strokeWeight(25);
        point(0, 0);
        
        fill(0, 0, 0, 150);
        textSize(14);
        
        if(n === place3){
            stroke(place3Color);
            strokeWeight(60);
            point(0, 0);
            fill(255);
            textSize(38);
        }
        if(n === place2){
            stroke(place2Color);
            strokeWeight(50);
            point(0, 0);
            fill(255);
            textSize(30);
        }
        if(n === place1){
            stroke(place1Color);
            strokeWeight(40);
            point(0, 0);
            fill(255);
            textSize(22);
        }
        
        base12Text(n);
        
        popMatrix();
    }
    
    //Counter
    textAlign(CENTER, CENTER);
    textFont(loadFont("monospace", 70));
    textSize(50);
    fill(place3Color);
    base12Text(place3, -27, 0);
    fill(place2Color);
    base12Text(place2, 0, 0);
    fill(place1Color);
    base12Text(place1, 27, 0);
    
    if(showConversion){
        fill(255);
        textSize(11);
        textAlign(LEFT, CENTER);
        text(number + " in Base 10 is", -187, 165);
        text("in Base 12.", -159, 182);
        fill(0, 0, 0, 200);
        noStroke();
        rect(-190, 175, 26, 14, 3);
        fill(place3Color);
        base12Text(place3, -184, 182);
        fill(place2Color);
        base12Text(place2, -177, 182);
        fill(place1Color);
        base12Text(place1, -170, 182);
    }
    
    popMatrix();
};

var $={_:function(n,l){
    l = l || {};
    var d = n.replace(/%\(([\w_]+)\)s/g, function(n,r) {
        var a = l[r];
        return a === undefined ? n : a;
    });
    d = d.replace(/%\(([\w_]+)\)\(([\w_]+)\)s/g, function(n,r,s) {
        var a = l[r][s];
        return a === undefined ? n : a;
    });
    
    return d;
}};

var getCurrentCode = function(){
    var caller = getCurrentCode.caller.toString();
    var index1 = caller.indexOf('{');
    var index2 = caller.lastIndexOf('}');
    var code = caller.substring(index1+1,index2);
    index1 = code.indexOf('{');
    index2 = code.lastIndexOf('}');
    code = code.substring(index1+1,index2);
    return code.substring(1,code.length-1);
};

// This makes a shockwave animation that fades as it grows. Values must be in pixels, not grid tiles (time in milliseconds). It does not do damage to enemies.
var Shockwave = function(x, y, r, time, c) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.t = 0;
    this.life = time;
    this.c = (c ? c : BLACK);
    this.draw = function() {
        fill(red(this.c), green(this.c), blue(this.c), 128 - 128 * (this.t / this.life));
        noStroke();
        circle(this.x, this.y, this.r * (this.t / this.life));
    };
};
Shockwave.prototype.update = function(dt) {
    this.t += dt;
    if (this.t > this.life) {
        this.deleteMe = true;
    }
};
// They are similar but that "EMP.prototype = new Shockwave()" stuff just doesn't work. Please push EMP objects to shockwaves array for proper handling.
var EMP = function(x, y, range, time, disable) {
    this.x = x;
    this.y = y;
    this.range = range;
    this.t = 0;
    this.life = time;
    this.draw = function() {
        noFill();
        strokeWeight(8);
        stroke(255, 0, 255, 128 - 128 * (this.t / this.life));
        circle(
            this.x * tileSize,
            this.y * tileSize,
            this.range * tileSize * (this.t / this.life)
        );
    };
    this.update = function(dt) {
        this.t += dt;
        if (this.t > this.life) {
            this.deleteMe = true;
        }
        
        // DISABLE ALL TOWERS
        for (var i = 0; i < towers.length; i++) {
            var twr = towers[i];
            if (dist(this.x, this.y, twr.x, twr.y) < this.range + 0.5) {
                twr.disable = disable;
            }
        }
    };
};

var Line = function(x, y, x2, y2, c, sw, life) {
    this.x = x;
    this.y = y;
    this.x2 = x2;
    this.y2 = y2;
    this.strk = [c, sw];
    this.life = life;
    this.t = 0;
};
Line.prototype.draw = function() {
    stroke(this.strk[0]);
    strokeWeight(this.strk[1]);
    line(this.x, this.y, this.x2, this.y2);
};
Line.prototype.update = Shockwave.prototype.update; /** @all_colors */   /* */

var drawShockwaves = function() {
    for (var i = 0; i < shockwaves.length; i++) {
        shockwaves[i].draw();
    }
};
var updateShockwaves = function(dt) {
    for (var i = shockwaves.length - 1; i >= 0; i--) {
        shockwaves[i].update(dt);
        if (shockwaves[i].deleteMe) {
            shockwaves.splice(i, 1);
        }
    }
};


var upgradeTower = function(tower, code) {
    if (typeof(code) === "function") {
        code(tower);
        return;
    }
    if (code && code.split) {
        var multiUpg = code.split("; ");
        if (multiUpg.length >= 2) {
            for (var b in multiUpg) {
                upgradeTower(tower, multiUpg[b]);
            }
            return;
        }
        var a = code.split(" ");
        if (!a) {return;}
        var property=a[0], multiplier = parseFloat(a[1]);
        tower[property] *= multiplier;
    }
};
// You can supply a filter.
var findClosest = function(x, y, array, filter) {
    if (!filter) {
        filter = function() {return true;};
    }
    var closestDist = Infinity;
    var closestObj = null;
    for (var i = 0; i < enemies.length; i += 1) {
        var obj = array[i] || {x: Infinity, y: Infinity};
        var distance = dist(x, y, obj.x, obj.y);
        if (distance < closestDist && filter(obj)) {
            closestDist = distance;
            closestObj = obj;
        }
    }
    
    return closestObj;
};

var over_button; //After the function is called, this variable will be either true or false

var drawButton = function(button_text, x, y, length, color, h, s) {
    // Version 2.1; written by Timothy Smith
    // http://www.khanacademy.org/cs/drawbutton/1082731226
    
    var button_height = h; //This is the button's height.
    
    over_button = false;
    var outline = color;
    var greyV = 180; // This is the lightness of the button.
    var greyVB = 220; // This is the lightness of the button when the mouse is over it
    var Val = greyV;
    
    x -= length/2;
            
    //Button's Side
    strokeWeight(1);
    stroke(0, 0, 0, 100);
    fill(outline);
    rect(x-2, y+2, length, button_height, 3);
    
    if (mouse.x >= x && mouse.x <= x + length && mouse.y >= y && mouse.y <= y + button_height) {
        Val = greyVB;
        over_button = true;
        if (mouseIsPressed) {
            x -= 2;
            y += 2;
        }
    }

    // Button Face
    strokeWeight(2);
    stroke (outline);
    fill(Val, Val, Val);
    rect(x, y, length, button_height, 2);
    
    // Text
    textAlign(CENTER,CENTER);
    fill (0, 102, 19);
    textSize(s ? s : 12);
    text (button_text, x + length/2, y + button_height/2);
    textAlign(LEFT, 0);
};

var missiles = [];
var Missile = function(x, y, dx, dy, tower) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.tower = tower;
    this.range = tower.range + 0.1;
    this.distance = 0;
    this.hits = tower.maxHits;
    this.enemiesHit = [];
    this.ghost = tower.ghost;
    
    if (tower.splash) {
        this.splashRadius = tower.splash;
        this.splashFactor = tower.splashFactor;
        this.splash = true;
    }
    if (tower.criticalChance) {
        if (random() < tower.criticalChance) {
            this.damage *= (tower.criticalBonus ? tower.criticalBonus : 2);
        }
    }
    if (tower.gain) {
        this.gain = tower.gain;
    }
    if (tower.antiGhost) {
        this.antiGhost = tower.antiGhost;
    } else {
        this.antiGhost = 1;
    }
    var s = tower.type.specialProperties;
    /*
    specialProperties: {
        setChance: 0.05,
        setDamage: 20,
        setDelay: 4000, // how long before the next burn
        setType: "fire", // types: fire, poison. fire melts ice.
        setLife: 30000 // fire lasts 30 seconds
    },
    */
    if (s && s.setType) {
        this.setChance = s.setChance;
        this.setDamage = s.setDamage;
        this.setDelay = s.setDelay;
        this.setType = s.setType;
        this.setLife = s.setLife;
    }
    //println(this.setType);
    this.update = function(dt) {
        this.x += (this.dx * dt / 1000);
        this.y += (this.dy * dt / 1000);
        this.distance += mag(this.dx * dt/1000, this.dy * dt/1000);
        if (this.distance > this.range) {
            this.deleteMe = true;
        }
    };
    this.draw = function() {
        this.dir = atan2(this.dy, this.dx);
        this.tower.type.bullet(this);
    };
};
var updateMissiles = function(dt) {
    for (var i = missiles.length - 1; i >= 0; i--) {
        var m = missiles[i];
        if (!m) {continue;}
        if (mag(m.dx, m.dy) > 6) {
            m.update(dt / 2);
            for (var j = enemies.length - 1; j >= 0; j--) {
                enemies[j].collideWith(m);
            }
            if (!m.deleteMe) {
                m.update(dt / 2);
            }
        } else {m.update(dt);}
        if (m.deleteMe) {
            missiles.splice(i, 1);
        }
    }
};
var drawMissiles = function() {
    for (var i = missiles.length - 1; i >= 0; i--) {
        missiles[i].draw();
    }
};


// Tower constructor
// -----------------

// note: some methods are in the Tower constructor, since they depend on variables defined inside Tower. Same for Enemy
var Tower = function(x, y, type) {
    this.x = x + 1/2;
    this.y = y + 1/2;
    this.tX = x;
    this.tY = y;
    
    this.type = type;
    
    this.disable = 0;
    
    this.damage = type.damage;
    this.range = type.range;
    this.delay = type.delay;
    this.speed = type.speed;
    this.maxHits = type.maxHits;
    
    this.base = type.base;
    this.turret = type.turret;
    
    this.ghost = type.ghost;
    
    this.damageBonus = 1;
    this.delayBonus = 1;
    this.rangeBonus = 1;
    this.rawDamage = this.damage;
    this.rawDelay = this.delay;
    this.rawRange = this.range;
    this.rawHits = this.maxHits;
    
    var lastDamage = this.rawDamage;
    var lastDelay = this.rawDelay;
    var lastRange = this.rawRange;
    var lastHits = this.rawHits;
    
    // get special properties
    var s = type.specialProperties;
    for (var prop in s) {
        this[prop] = s[prop];
    }
    
    if (this.life !== undefined) {
        this.lastFired = t;
        this.delay = 1;
    }
    
    this.upgrades = [];
    for (var n in type.upgrades) {
        this.upgrades.push(Object.create(type.upgrades[n]));
        this.upgrades[this.upgrades.length - 1].level = 0;
        this.upgrades[this.upgrades.length - 1].push({
            message: "Maxed Out", cost: Infinity, code: "damage 1", description: "You can't upgrade this tower any more here."
        });
    }
    this.totalCost = this.type.cost;
    this.getLevel = function(i) {
        return this.upgrades[i].level;
    };
    this.currentUpg = function(i) {
        return this.upgrades[i][this.getLevel(i)];
    };
    this.update = function(dt) {
        // check for boosts
        // first check for upgrades
        if (this.damage > this.rawDamage * this.damageBonus) {
            if (this.damageBonus === lastDamage) {
                this.rawDamage = this.damage / this.damageBonus;
            }
        }
        if (this.range > this.rawRange * this.rangeBonus) {
            if (this.rangeBonus === lastRange) {
                this.rawRange = this.range / this.rangeBonus;
            }
        }
        if (this.delay < this.rawDelay / this.delayBonus && this.type !== iceTower) {
            if (this.delayBonus === lastDelay) {
                this.rawDelay = this.delay * this.delayBonus;
            }
        }
        if (this.maxHits > this.rawHits * this.hitBonus) {
            if (this.hitBonus === lastHits) {
                this.rawHits = this.maxHits / this.hitBonus;
            }
        }
        // Then check for negative upgrades (yes, these exist, mostly on fire tower)
        if (this.damage < this.rawDamage * this.damageBonus) {
            if (this.damageBonus === lastDamage) {
                this.rawDamage = this.damage / this.damageBonus;
            }
        }
        if (this.range < this.rawRange * this.rangeBonus) {
            if (this.rangeBonus === lastRange) {
                this.rawRange = this.range / this.rangeBonus;
            }
        }
        if (this.delay > this.rawDelay / this.delayBonus && this.type !== iceTower) {
            if (this.delayBonus === lastDelay) {
                this.rawDelay = this.delay * this.delayBonus;
            }
        }
        if (this.maxHits < this.rawHits * this.hitBonus) {
            if (this.hitBonus === lastHits) {
                this.rawHits = this.maxHits / this.hitBonus;
            }
        }
        if (this.type !== boostTower) {
            this.damageBonus = this.rangeBonus = this.delayBonus = this.hitBonus = 1;
            for (var i = 0; i < towers.length; i++) {
                var twr = towers[i];
                if (dist(this.x, this.y, twr.x, twr.y) < (twr.range + 0.5)) {
                    this.damageBonus = max(this.damageBonus, twr.damageBoost);
                    this.rangeBonus = max(this.rangeBonus, twr.rangeBoost);
                    this.delayBonus = max(this.delayBonus, twr.delayBoost);
                    this.hitBonus = max(this.hitBonus, twr.hitsBoost);
                }
                if (this.type === iceTower) {
                    this.delayBonus = 1;
                }
            }
        }
        this.damage = this.rawDamage * this.damageBonus;
        this.range = this.rawRange * this.rangeBonus;
        this.maxHits = this.rawHits * this.hitBonus;
        if (this.type !== iceTower) {
            this.delay = this.rawDelay / this.delayBonus;
        }
        lastDamage = this.damageBonus;
        lastRange = this.rangeBonus;
        lastDelay = this.delayBonus;
        lastHits = this.hitBonus;
        
        if (this.disable >= 0) {
            this.disable -= dt;
            return;
        }
        
        
        if (this.life !== undefined) {
            this.life -= dt;
            if (this.life <= 0) {
                this.deleteMe = true;
            }
        }
        var x1 = this.x;
        var y1 = this.y;
        var enemy = findClosest(x1, y1, enemies); 
        if (enemy === null) {
            return;
        }
        var x2 = enemy.x, y2 = enemy.y;
        var distToEnemy = dist(x1, y1, x2, y2);
        if (distToEnemy >= this.range + 0.15) {
            return;
        }
        this.angle = atan2(y2 - y1, x2 - x1);
    };
};
Tower.prototype.draw = function() {
    strokeWeight(1);
    this.base(this);
    this.turret(this);
    if (this.disable > 0) {
        stroke(255, 0, 0);
        strokeWeight(2);
        var x = this.x * tileSize, y = this.y * tileSize;
        line(x - tileSize/2, y - tileSize/2, x + tileSize/2, y + tileSize/2);
        line(x - tileSize/2, y + tileSize/2, x + tileSize/2, y - tileSize/2);
    }
};
Tower.prototype.fire = function() {
    if (this.disable >= 0 || enemies.length === 0 || (t - this.lastFired < this.delay)) {
        return;
    }
    // dummy dill, explodes by accident
    if (this.type === dummyDill) {
        if (this.life <= 0) {
            // explode
            shockwaves.push(new Shockwave(
                this.x * tileSize,
                this.y * tileSize,
                300,
                500
            ));
            // damage
            for (var a = enemies.length - 1; a >= 0; a--) {
                var e = enemies[a];
                var d = dist(this.x, this.y, e.x, e.y);
                var damage = 1000 / (5 + d);
                e.health -= damage;
                if (e.health <= 0) {
                    e.deleteMe = true;
                }
            }
        }
    }
    
    var x1 = this.x;
    var y1 = this.y;
    var dx, dy;
    var canHitGhost = this.ghost ? true : false;
    var enemy = findClosest(x1, y1, enemies, function(a) {
        if (canHitGhost) {return true;} else {return (a.type !== ghost);}
    }); 
    if (enemy === null) {
        return;
    }
    var x2 = enemy.x, y2 = enemy.y;
    var distToEnemy = dist(x1, y1, x2, y2);
    if (distToEnemy >= this.range + 0.15) {
        return;
    }
    var angle = atan2(y2 - y1, x2 - x1);
    var speed = this.speed;
    
    if (this.type === lightningTower) {
        // Lightning tower
        stroke(0, 255, 255);
        strokeWeight(1.5);
        var enemyArray = copyArray(enemies);
        var boltX = this.x, boltY = this.y;
        // for every hit we have left...
        for (var i = 0; i < this.maxHits; i++) {
            // find closest non-hit enemy
            var firstE = findClosest(boltX, boltY, enemyArray);
            if (firstE === null) {
                continue; // no more enemies
            }
            if (dist(firstE.x, firstE.y, boltX, boltY) > this.range * pow(this.chainFactor, i)) {
                break; // can't reach him
            }
            // draw the line
            var chain = new Line(
                boltX*tileSize,
                boltY*tileSize,
                firstE.x*tileSize,
                firstE.y*tileSize,
                color(0, 255, 255),
                2,
                500
            );
            shockwaves.push(chain);
            // do damage
            var dmg = this.damage * pow(this.chainFactor, i);
            firstE.health -= dmg;
            
            boltX = firstE.x;
            boltY = firstE.y;
            
            // remove the enemy from our non-hit array
            enemyArray.splice(enemyArray.indexOf(firstE), 1);
        }
    } else if (this.fullRange) {
        var sl = this.shockwaveTime || this.delay / 2;
        shockwaves.push(new Shockwave(this.x * tileSize, this.y * tileSize, this.range * tileSize, sl));
        for (var k = enemies.length - 1; k >= 0; k--) {
            if (!this.ghost && enemies[k].type === ghost) {
                continue;
            }
            if (dist(this.x, this.y, enemies[k].x, enemies[k].y) < this.range + 0.15) {
                var enemy = enemies[k];
                enemy.health -= this.damage;
                if (this.slowFactor !== undefined) {
                    enemy.slowFactor = this.slowFactor;
                    enemy.slowTime = this.slowTime;
                }
                gold += (this.gain ? this.gain : 0);
            }
        }
    } else if (this.bullets && this.bullets !== 1) {
        if (this.bullets <= 0) {
            return;
        }
        for (var j = 0; j < 360; j += (360 / this.bullets)) {
            dx = speed * cos(j);
            dy = speed * sin(j);
            missiles.push(new Missile(x1, y1, dx, dy, this));
        }
    } else {
        dx = this.speed * cos(angle);
        dy = this.speed * sin(angle);
        missiles.push(new Missile(x1, y1, dx, dy, this));
    }
    this.lastFired = t;
    this.used = true;
};

var drawTowers = function() {
    for (var i = 0; i < towers.length; i++) {
        var twr = towers[i];
        if (twr) {
            stroke(BLACK);
            noFill();
            strokeWeight(twr.selected ? 2 : 0.25);
            circle(twr.x * tileSize, twr.y * tileSize, twr.range*tileSize);
            towers[i].draw();
        }
        strokeWeight(1);
    }
};

var updateEnemyPath, start, end, board, rows, cols, path, a_star;
var updateTowers = function(dt) {
    for (var i = towers.length - 1; i >= 0; i--) {
        var tower = towers[i];
        tower.update(dt);
        tower.fire();
        if (tower.deleteMe) {
            board[tower.tY][tower.tX] = 0;
            towers.splice(i, 1);
            path = a_star(start, end, board, rows, cols);
            updateEnemyPath();
        }
    }
};


/****************\
|* PATH FINDING *|
\****************/

var node = function(x, y, parent_index, g, h, f) {
    this.x = x; /*X Position of Node.*/ this.y = y; /*Y Position of Node.*/
    this.parent_index = parent_index; // Index of parent node.
    this.g = g; // Distance from start.
    this.h = h; // Estimated distance from end.
    this.f = f; // g + h.
};
var heuristic = function(current, end) {
    // Find the straight line distance from current node and end node.
    var x=abs(current.x-end.x),y=abs(current.y-end.y); return x+y;
};

a_star = function(Start, End, board, columns, rows) {
    // Create start and end nodes
    Start=new node(Start[0],Start[1],-1,-1,-1,-1);
    End=new node(End[0],End[1],-1,-1,-1,-1);
    
    // Create Open & Closed lists
    var open = [], closed = [];
    
    var g = 0; // Cost from current node;
    var h = heuristic(Start,End); // Cost from current node to end.
    var f = g + h;
    
    // Push the start node into the list of open nodes
    open.push(Start);
    
    // Keep going while there is nodes in the open list
    while (open.length > 0) {
        // Find the best open node (lowest f value);
        var best_cost = open[0].f;
        var bestNode = 0;
        
        for (var i = 1; i < open.length; i++) {
            if (open[i].f < best_cost) {
                best_cost = open[i].f; bestNode = i;
            }
        }
        
        // Set it as our current node.
        var currentNode = open[bestNode];
        
        // Check if we have reached our end
        if(currentNode.x === End.x && currentNode.y === End.y) {
            var path = [End];
            while (currentNode.parent_index !== -1) {
                currentNode = closed[currentNode.parent_index];
                path.unshift(currentNode);
            }
            return path;
        }
        // Remove the current node from the open list
        open.splice(bestNode, 1);
        // Add it to closed list.
        closed.push(currentNode);
        
        // Expand our current node and look in all eight directions.
        // nnx = new node x, nny = new node y
        for(var nnx = max(0,currentNode.x-1); nnx <= min(columns-1, currentNode.x+1); nnx++){
            for(var nny=max(0,currentNode.y-1); nny<=min(rows-1,currentNode.y+1); nny++){
                var pass = (board[nny][nnx] === 0);
                var pass2 = 1;
                if (nnx !== currentNode.x && nny !== currentNode.y) {
                    var dx = nnx - currentNode.x;
                    var dy = nny - currentNode.y;
                    if (board[currentNode.y][nnx] === 1 ||
                        board[nny][currentNode.x] === 1) {
                        pass = false;
                        pass2 = 0;
                    }
                }
                
                if (pass || (End.x === nnx && End.y === nny && pass2)) {
                    //See if the node is already in closed
                    var foundInClosed = false;
                    for (var cl in closed) {
                        if(closed[cl].x === nnx && closed[cl].y === nny) {
                            foundInClosed = true;
                            break;
                        }
                    }
                    if (foundInClosed===true) {continue;}
                    
                    // See if the node is in our open list
                    var foundInOpen = false;
                    for (var op in open) {
                        if(open[op].x===nnx && open[op].y === nny) { foundInOpen = true;  break; }
                    }
                    
                    if (!foundInOpen) {
                        var newNode = new node(nnx,nny,closed.length-1,-1,-1,-1);
                        newNode.g=currentNode.g+sqrt(pow(newNode.x-currentNode.x, 2)+pow(newNode.y-currentNode.y,2));
                        newNode.h = heuristic(newNode,End);
                        newNode.f = newNode.g+newNode.h;
                        open.push(newNode);
                    }
                }
            }
        }
    }
    return [];
};

/*** --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------***/

// Set up board,
rows = gridLength;
cols = gridLength;
start = [0,0];
end = [cols-1,rows-1];
board = [];
var clearBoard = function() {
    for(var y=0;y<rows;y++){board[y]=[];for(var x=0;x<cols;x++){board[y][x] = 0;}}
};
clearBoard();
var drawBoard = function() {
    stroke(0, 0, 0);
    strokeWeight(1);
    for(var y = 0; y < board.length;y++) {
        for(var x = 0; x < board[y].length; x++) {
            fill(/*board[y][x] === 1 ? BLACK : */WHITE);
            rect(x*tileSize,y*tileSize,tileSize,tileSize);
        }
    }
};
path = a_star(start, end, board, rows, cols);
var drawPath = function() {
    strokeWeight(1);
    stroke(BLACK);
    for (var i = 0; i < path.length; i++) { fill(255, 0, 0, 32); rect(path[i].x*tileSize,path[i].y*tileSize,tileSize,tileSize); }
    fill(RED); rect(start[0]*tileSize,start[1]*tileSize,tileSize,tileSize);
    fill(BLUE); rect(end[0]*tileSize,end[1]*tileSize,tileSize,tileSize);
    // base
    image(getImage("space/planet"), (end[0]-0.05)*tileSize, (end[1]-0.14)*tileSize, tileSize*1.3, tileSize*1.3);
};

var setupGrid = function(length) {
    rows = cols = gridLength = length;
    end = [cols-1, rows-1];
    board = [];
    clearBoard();
    path = a_star(start, end, board, rows, cols);
    tileSize = boardSize / gridLength;
};
setupGrid(15);

var resetBoard = function(gl) {
    rows = gl;
    cols = gl;
    start = [0, 0];
    
};


/**
 * ENEMY CONSTRUCTOR
 */

var getDirection = function(a, b) {
    // atan2(y, x) is unreliable for values of 0
    switch (b) {
        case 0:
            return (a === 0 ? 0 : (a === 1 ? 0 : 180));
        case 1:
            return (a === 0 ? 90 : (a === 1 ? 45 : 135));
        case -1:
            return (a === 0 ? 270 : (a === 1 ? 315 : 225));
        default:
            return atan2(b, a);
    }
};
var enemyId = 0;
var blocking = function(tX, tY) {
    return !(
        tY in board && tX in board[tY] && board[tY][tX] === 0
    );
};
var trapped = function(tX, tY) {
    if (tY in board && tX in board[tY]) {
        var path = a_star([tX, tY], end, board, rows, cols);
        return (path.length === 0);
    }
    return true;
};
var Enemy = function(x, y, type, boss) {
    if (arguments.length === 2) {
        // passed new Enemy(type, boss)
        type = x;
        boss = y;
        x = start[0];
        y = start[1];
    }
    // give the enemy these properties
    this.x = x + 0.5;
    this.y = y + 0.5;
    this.tX = floor(this.x);
    this.tY = floor(this.y);
    this.boss = false;
    this.type = type;
    
    // give it a unique id
    this.id = enemyId;
    enemyId += 1;
    
    this.health = type.health * healthMultiplier(wave);
    this.maxHealth = this.health;
    if (boss) {
        this.health *= 5;
        this.maxHealth *= 5;
        this.boss = true;
    }
    this.speed = type.speed;
    this.gain = type.gain;
    
    // path
    this.path = a_star([this.tX, this.tY], end, board, rows, cols);
    this.previous = {x: this.tX, y: this.tY};
    this.next = this.path[1] || this.previous;
    this.step = 1;
    if (!this.next) {
        this.next = this.previous;
    }
    this.dir = getDirection(this.next.x - this.previous.x, this.next.y - this.previous.y);
    this.distLeft = dist(0, 0, this.next.x - this.tX, this.next.y - this.tY);
    
    // give any special properties
    for (var prop in type.specialProperties) {
        this[prop] = type.specialProperties[prop];
    }
    
    if (this.healthRate && boss) {
        this.healthRate *= 2;
    }
    this.pic = type.draw;
    this.updateDirection = function() {
        this.dir = getDirection(this.next.x - this.previous.x, this.next.y - this.previous.y);
    };
    //println(this.boss+" === "+boss);
    // For slowing (set it to 1 so it's not slowed)
    this.slowFactor = 1;
    this.slowTime = 0;
    
    
    this.t = 0;
    this.update = function(dt) {
        this.t += dt;
        if (!(this.tY in board) || !(this.tX in board[this.tY])) {
            // This enemy is out of bounds, destroy it instantly!
            this.deleteMe = true;
            debug(this.next);
            return;
        }
        
        this.slowTime -= dt;
        this.updateDirection();
        // incomplete
        var speed = this.speed * (dt / 1000);
        if (this.slowTime > 0) {
            speed *= this.slowFactor;
        }
        if (this.type === ghost) {
            this.dir = atan2((end[1] + 1) - this.y, (end[0] + 1) - this.x);
            this.x += (speed * cos(this.dir));
            this.y += (speed * sin(this.dir));
            if ((this.x >= end[0] && this.y >= end[1])) {
                this.deleteMe = true;
                if (this.health) {
                    planetHealth -= this.health;
                    if (this.type === ultimateBoss) {
                        planetHealth = 0; // The Boss instantly kills you!
                    }
                }
                return;
            } else {
                this.collide();
            }
            return;
        }
        // move (this is with respect to TILES, not pixels)
        this.x += (speed * cos(this.dir));
        this.y += (speed * sin(this.dir));
        this.distLeft -= speed;
        // set tX and tY
        this.tX = floor(this.x);
        this.tY = floor(this.y);
        if (this.distLeft < 0.05) {
            // we're close enough
            this.x = this.next.x + 0.5;
            this.y = this.next.y + 0.5;
            this.step++;
            if (this.step >= this.path.length) {
                this.deleteMe = true;
                if (this.health) {planetHealth -= this.health;}
                return;
            } else {
                this.next = this.path[this.step];
                debug(this.next);
                this.previous = {x: this.tX, y: this.tY};
            }
            this.distLeft = dist(this.tX, this.tY, this.next.x, this.next.y);
            
            if (this.type === EMP2) {
                // send out a pulse
                shockwaves.push(new EMP(
                    this.x,
                    this.y,
                    this.range,
                    400,
                    this.disable
                ));
            }
        }
        if (this.healthRate) {
            this.health += this.healthRate * dt / 1000;
            this.health = min(this.health, this.maxHealth);
        }
        if (this.speedRate) {
            this.speed += this.speedRate * dt / 1000;
        }
        
        if (this.setFire) {
            if (!this.lastFire) {
                this.lastFire = t;
            }
            if (t - this.lastFire > this.fireDelay) {
                this.health -= this.fireDamage;
                this.lastFire = t;
            }
        }
        this.collide();
    };
    this.die = function() {
        // Split a splitter into splits. (Say that 3 times fast!)
        if (this.type === splitter) {
            for (var dx = -1; dx <= 1; dx++) {
                for (var dy = -1; dy <= 1; dy++) {
                    var x = this.tX + dx, y = this.tY + dy;
                    if (!blocking(x, y) && !trapped(x, y)) {
                        enemies.push(new Enemy(x, y, splitEnemy, this.boss));
                    }
                }
            }
        } else if (this.type === EMP1) {
            // send out a pulse
            shockwaves.push(new EMP(
                this.x,
                this.y,
                this.range,
                400,
                this.disable
            ));
        } else if (this.type === superSplitter) {
            enemies.push(new Enemy(this.tX, this.tY, splitter, this.boss));
            enemies.push(new Enemy(this.previous.x, this.previous.y, splitter, this.boss));
            enemies.push(new Enemy(this.next.x, this.next.y, splitter, this.boss));
        } else if (this.type === ultimateBoss) {
            // EMP attack
            shockwaves.push(new EMP(
                this.x,
                this.y,
                sqrt(2) * gridLength,
                500,
                this.disable
            ));
            // Create 10 swarmer enemies!
            // for (var q = 0; q < 10; q++) {
            //     var x = this.tX;
            //     var y = this.tY;
            //     var xx = x, yy = y;
            //     // select new position
            //     var safety = 100;
            //     do {
            //         xx = round(random(-1.5, 1.5)) + x;
            //         yy = round(random(-1.5, 1.5)) + y;
            //         safety--;
            //     }
            //     // keep randomizing unless free
            //     while ( (blocking(xx, yy) || trapped(xx, yy)) && safety > 0);
            //     var swarmEnemy = new Enemy(xx, yy, swarmer, false));
            //     // Aidabaida convinced me to do this
            //     swarmEnemy.speed *= 0.6;
            //     enemies.push(swarmEnemy);
            // }
            // And of course, super splitters.
            enemies.push(new Enemy(this.tX, this.tY, superSplitter, 0));
            enemies.push(new Enemy(this.previous.x, this.previous.y, superSplitter, 0));
            enemies.push(new Enemy(this.next.x, this.next.y, superSplitter, 0));
        }
    };
    debug(this);
};
Enemy.prototype.draw = function() {
    this.updateDirection();
    pushMatrix();
    stroke(0, 0, 0);
    translate(this.x * tileSize, this.y * tileSize);
    rotate(this.dir);
    /** Draw it **/
    this.pic({x: 0, y: 0, boss: this.boss, t: this.t});
    popMatrix();
    
    // health bar
    if (!this.type.invisible) {
        fill(255, 0, 0);
        noStroke();
        rect(this.x*tileSize - tileSize/2, this.y*tileSize - tileSize/2 - 3, tileSize, 2);
        fill(0, 255, 0);
        rect(this.x*tileSize - tileSize/2, this.y*tileSize - tileSize/2 - 3, tileSize * max(0, this.health / this.maxHealth), 2);
    }
};
Enemy.prototype.collideWith = function(that) {
    if (this.deleteMe) {return;}
    if (!this.health) {
        this.health = 0;
    }
    if (that.deleteMe) {
        return;
    }
    // if missile already hit this enemy or is not a ghost missile colliding with a ghost
    if (that && that.enemiesHit.indexOf(this.id) !== -1 ||
            (this.type === ghost && !that.ghost)) {
        return;
    }
    // If there's no collision, stop!!
    if ((dist(that.x, that.y, this.x, this.y) < 0.55) === false) {return;}
    
    // multiply damage
    var damage = that.tower.damage;
    if (that.antiGhost && this.type === ghost && that.antiGhost !== 1) {
        damage *= that.antiGhost;
    }
    
    that.enemiesHit.push(this.id);
    this.health -= damage;
    //println(m.setType);
    if (that && that.setType === "fire" && random() < that.setChance) {
        this.setFire = true;
        // Fire melts ice
        this.slowTime = 0;
        this.health -= that.setDamage;
        this.fireDamage = max(that.setDamage, this.fireDamage || 0);
        this.fireDelay = that.setDelay;
    }
    
    that.hits -= 1;
    if (that.hits <= 0) {
        var i = missiles.indexOf(that);
        missiles.splice(i, 1);
    }
    var twr = that.tower;
    if (twr.slowFactor !== undefined) {
        this.slowFactor = twr.slowFactor;
        this.slowTime = twr.slowTime;
    }
    // If the tower has a money gain, gain gold
    gold += (that.gain ? that.gain : 0);
    
    if (that.splash) {
        // hit other enemies
        for (var j = 0; j < enemies.length; j++) {
            if (enemies[j] !== this) {
                var then = enemies[j]; // what comes after this and that? then?
                if (dist(then.x, then.y, that.x, that.y) < that.splashRadius + 0.3) {
                    then.health -= that.splashFactor * that.damage;
                }
            }
        }
    }
    if (!this.health) {
        this.health = 0;
    }
    if (this.health <= 0) {
        if (!this.deleteMe) {gold += this.gain;}
        this.deleteMe = true;
        this.die();
    }
};
Enemy.prototype.collide = function() {
    if (this.deleteMe) {return;}
    if (!this.health) {
        this.health = 0;
    }
    for (var i = missiles.length - 1; i >= 0; i--) {
        this.collideWith(missiles[i]);
        if (this.deleteMe) {return;}
    }
    // Check for undefined/null/NaN health
    if (!this.health) {
        this.health = 0;
    }
    if (this.health <= 0) {
        if (!this.deleteMe) {gold += this.gain;}
        this.deleteMe = true;
        this.die();
    }
};

var drawEnemies = function() {
    stroke(0, 0, 0);
    for (var i = 0; i < enemies.length; i++) {
        enemies[i].draw();
    }
};

var updateEnemies = function(dt) {
    for (var i = enemies.length - 1; i >= 0; i--) {
        // For fast enemies, update and collide 3 times
        if (enemies[i].speed > 3) {
            enemies[i].update(dt/3);
            enemies[i].update(dt/3);
            enemies[i].update(dt/3);
        } else {
            enemies[i].update(dt);
        }
        if (enemies[i].deleteMe) {
            enemies.splice(i, 1);
        }
    }
};

updateEnemyPath = function() {
    for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i];
        if (e.type === ghost) {
            continue;
        }
        e.tX = floor(e.x);
        e.tY = floor(e.y);
        var __start = [e.tX, e.tY];
        var __path = a_star([e.tX, e.tY], end, board, rows, cols);
        if (__path.length === 0) {
            println("Error Code 5203");
            return false;
        }
        e.path = __path;
        e.previous = {x: e.tX, y: e.tY};
        e.next = e.path[1];
        if (!e.next) {
            e.next = {x: e.tX, y: e.tY};
        }
        e.step = 1;
        e.dir = getDirection(e.next.x - e.previous.x, e.next.y - e.previous.y);
        if (dist(e.next.x, e.next.y, e.tX, e.tY) > 1.5) {
            println("Error Code 3125");
        }
        e.distLeft = dist(e.x - 1/2, e.y - 1/2, e.next.x, e.next.y);
    }
    return true;
};







// Stuff on side of screen
// -----------------------

/**
 * This definitely needs to be improved.
 */
var drawInfo = function() {
    fill(WHITE);
    textAlign(LEFT, TOP);
    textSize(16);
    textLeading(18);
    if (one_health) {
        planetHealth = min(planetHealth, 0.000000000001);
    }
    text("Gold: "+floor(gold)+"\nHealth: "+ceil(planetHealth)+"\nWave: "+wave, 0, 300);
    drawButton("Next Wave", 60, 365, 90, BLUE, 24, 14);
    if (over_button && mouseTicks === 1) {
        //enemies.push(new Enemy(basic));
        if (!waveActive && !enemies.length) {
            wave++;
            waveActive = true;
            enemyCounter = 0;
            messageShown = false;
            messageClosed = false;
            if (wave >= waves.length) {
                gameState = "win";
            }
        }
    }
};

var drawTowerInfo = function() {
    var saveTileSize = tileSize;
    tileSize = 20;
    
    fill(WHITE);
    textAlign(CENTER, CENTER);
    textSize(20);
    text("Towers", 350, 20);
    // draw the black rectangle
    fill(BLACK);
    stroke(ORANGE);
    strokeWeight(4);
    rect(115, 303, 185, 94, 2);
    strokeWeight(1);
    stroke(BLACK);
    var deselect = false;
    if (mouseIsPressed && (mouse.x >= boardSize || mouse.y >= boardSize)) {
        deselect = true;
    }
    if (deselect) {
        nextTowerType = -1;
    }
    // For every tower type...
    for (var i = 0; i < towerTypes.length; i++) {
        var xpos = 315 + (tileSize + 10) * (i%3);
        var ypos = 50 + (tileSize + 10) * (floor(i/3));
        // If the selected tower is this one,
        if (nextTowerType === i) {
            // draw a rectangle around it
            noFill();
            stroke(WHITE);
            strokeWeight(8);
            rect(xpos - tileSize/2, ypos - tileSize/2, tileSize, tileSize);
            strokeWeight(1);
            stroke(BLACK);
        }
        // The .base() and .turret() functions require an actual tower
        var twr = {
            x: xpos / tileSize,
            y: ypos / tileSize,
            bullets: 8,
            angle: t/10 * (1 + i/4),
            base: towerTypes[i].base,
            turret: towerTypes[i].turret
        };
        twr.base(twr);
        twr.turret(twr);
        // if your mouse is on it
        if (mouse.x > xpos - tileSize/2 && mouse.x < xpos + tileSize/2 &&
            mouse.y > ypos - tileSize/2 && mouse.y < ypos + tileSize/2) {
            fill(255, 255, 255);
            textAlign(CENTER, CENTER);
            textSize(14);
            textLeading(14);
            // draw the description
            text(towerTypes[i].description+" \nCost: "+towerTypes[i].cost, 115, 302, 190, 96);
            if (mouseIsPressed) {
                // select the tower
                nextTowerType = i;
                // Deselect any selected towers
                for (var j = 0; j < towers.length; j++) {
                    towers[j].selected = false;
                }
            }
        }
    }
    
    var tower;
    for (i = 0; i < towers.length; i++) {
        if (towers[i].selected) {
            tower = towers[i];
        }
        if (mouseTicks === 1 && (mouse.x >= boardSize || mouse.y >= boardSize)) {
            towers[i].selected = false;
        }
    }
    if (tower) {
        fill(255, 255, 255);
        noStroke();
        ellipse(tower.x * saveTileSize, tower.y * saveTileSize, 3, 3);
        fill(0, 0, 0);
        textSize(20);
        text("Selected:", 350, 160);
        textSize(16);
        text(tower.type.name, 350, 180);
        stroke(0, 0, 0);
        strokeWeight(2);
        line(305, 192, 395, 192);
        textSize(18);
        text("UPGRADES", 350, 205);
        for (var i = 0; i < tower.upgrades.length; i++) {
            var canAfford = (gold > tower.currentUpg(i).cost);
            drawButton(tower.currentUpg(i).message, 350, 220 + 45*i, 85, canAfford ? GREEN1 : RED, 35, 12);
            if (over_button && mouseTicks === 1 && gold >= tower.currentUpg(i).cost) {
                upgradeTower(tower, tower.currentUpg(i).code);
                gold -= tower.currentUpg(i).cost;
                tower.totalCost += tower.currentUpg(i).cost;
                tower.upgrades[i].level++;
                tower.selected = true;
                mouseTicks = 4;
            }
            if (over_button) {
                fill(255, 255, 255);
                textAlign(CENTER, CENTER);
                textSize(14);
                textLeading(15.2);
                if (textWidth(tower.currentUpg(i).description) > 400) {
                    textSize(13);
                    textLeading(14.4);
                }
                var cost = tower.currentUpg(i).cost;
                text(tower.currentUpg(i).description+(cost !== Infinity ? " \nCost: $"+cost : ""), 115, 300, 190, 100);
            }
        }
        if (tower.upgrades.length === 0) {
            textSize(16);
            text("This tower has no upgrades!", 300, 190, 100, 70);
        }
        drawButton("Sell Tower", 350, 360, 85, RED, 25, 16);
        if (over_button && mouseIsPressed) {
            board[tower.tY][tower.tX] = 0;
            towers.splice(towers.indexOf(tower), 1);
            gold += tower.totalCost * sellBack;
            path = a_star(start, end, board, rows, cols);
            updateEnemyPath();
        }
    }
    
    tileSize = saveTileSize;
};



mouseClicked = function() {
    var x = floor(mouse.x / tileSize);
    var y = floor(mouse.y / tileSize);
    
    if (board[y] && board[y][x] === 0) {
        // cannot place towers on start or end
        if ((x === start[0] && y === start[1]) ||
                (x === end[0] && y === end[1])) {
            return;
        }
        // Disallow tower placement right on an enemy, unless it's a ghost (which doesn't exist)
        for (var a = 0; a < enemies.length; a++) {
            var e = enemies[a];
            if (x === e.tX && y === e.tY && e.type !== ghost) {
                return false;
            }
        }
        // selected a valid tower
        if (nextTowerType in towerTypes) {
            var type = towerTypes[nextTowerType];
            // if we have enough gold to buy it
            if (gold >= type.cost) {
                board[y][x] = 1;
                path = a_star(start, end, board, rows, cols);
                if (path.length > 0) {
                    var notBlocking = updateEnemyPath();
                    // Cannot place a tower here because it's blocking the path
                    if (!notBlocking) {
                        board[y][x] = 0;
                        updateEnemyPath();
                        return;
                    }
                    // all else is good, add the tower
                    towers.push(new Tower(x, y, towerTypes[nextTowerType]));
                    // spend gold
                    gold -= type.cost;
                    // Sort the towers so wall towers go below non-wall towers
                    towers.sort(function(a, b) {
                        return (a.type.name === "Wall" ? (b.type.name === "Wall" ? 0 : -1) : (b.type.name === "Wall" ? 1 : 0));
                    });
                } else {
                    // The tower cannot be placed, so update the path
                    board[y][x] = 0;
                    path = a_star(start, end, board, rows, cols);
                    updateEnemyPath();
                }
            }
        }
        // we've placed a tower, deselect all towers
        for (var i = 0; i < towers.length; i++) {
            towers[i].selected = false;
        }
    } else {
        if (board[y] && board[y][x] === 1) {
            var twr = false;
            for (var i = 0; i < towers.length; i++) {
                if (towers[i].y === (y + 1/2) && towers[i].x === (x + 1/2)) {
                    twr = towers[i];
                }
            }
            // select tower
            if (twr) {
                twr.selected = true;
                debug(twr);
                // Deselect other towers
                for (var j = 0; j < towers.length; j++) {
                    if (towers[j] !== twr) {
                        towers[j].selected = false;
                    }
                }
                // deselect the tower type
                nextTowerType = -1;
            }
        } else if (board[y] && board[y][x] === 0) {
            // not sure what I intended to put here
        }
    }
    path = a_star(start, end, board, rows, cols);
};
var w = 0;

var r23__ba = 0;

var loadProgress = 0;
var loadscreen = {
    messages: [
        ["Making Towers...", 25],
        ["Calculating the answer to\nLife, the Universe, and Everything...", 65],
        ["42", 20], // reference to Hitchhiker's Guide to the Galaxy
        ["Voting Up...", 30],
        ["Failed to vote up.", 20],
        ["Checking for copies...", 45],
        ["Deleting copies...", 15],
        ["Playing The Ultimate TD 1...", 30],
        ["Searching for enemies...", 25],
        ["Destroying enemies...", 20],
        ["Failed to destroy enemies.", 20],
        ["WARNING! Pixels are falling!", 50], // reference to Falling Pixel
        ["Initializing game...", 40]
    ],
    t: 0,
    total: 0,
    current: false
};
{
    for (var i = 0; i < loadscreen.messages.length; i++) {
        loadscreen.total += loadscreen.messages[i][1];
    }
    loadscreen.current = 0;
    
    var c = getCurrentCode().split("\n");
    loadscreen.lineno = c.indexOf("var loadscreen = {") + 1;
}
var last = 0, last2 = 0;
keyPressed = function() {
    last2 = last;
    last = keyCode;
    if (last === 50 && last2 === 52) {
        go("secret");
        fill(221, 0, 255);
    }
    if (gameState === "cheats") {
        if (keyCode === DELETE || keyCode === BACKSPACE || keyCode === LEFT) {
            userFontInput = userFontInput.substring(0, userFontInput.length - 1);
        } else {
            if ([SHIFT, CONTROL, ENTER, RETURN, ALT].indexOf(keyCode) === -1) {
                userFontInput += key.toString();
            }
        }
    }
};
var draw = function() {
    if (mouseIsPressed) {mouseTicks++;} else {mouseTicks = 0;}
    pushMatrix();
    scale(width / 400, height / 400);
    
try {
    t = millis() - startMillis;
    background(128, 128, 128);
    if (keyIsPressed && key.toString() === "s" && gameState !== "secret") {
        fill(255, 255, 0);
        go("secret");
    }
    if (gameState === "loading") {
        if (Program.alreadyLoaded) {
            gameState = "menu";
        }
        
        pushMatrix();
        frameRate(30);
        background(0, 0, 0);
        fill(WHITE);
        textAlign(CENTER, CENTER);
        textFont(createFont("Chalkboard Bold", 20), 36);
        text("The Ultimate TD", 150, 50);
        
        fill(GREEN1);
        textSize(100);
        text("2", 340, 40);
        
        textSize(50);
        text("by", 50, 125);
        base12ProponentLogo(150, 150, 0.4);
        
        var cur = loadscreen.messages[loadscreen.current];
        var msg = cur[0];
        
        loadscreen.t++;
        
        stroke(0, 255, 0);
        noFill();
        strokeWeight(2);
        rect(50, 400 - 130, 400 - 100, 25, 5);
        var b = loadscreen.t / loadscreen.total;
        fill(0, 255, 0);
        rect(50, 400 - 130, b*(400 - 100), 25, 5);
        
        textFont(createFont("Futura", 20), 14);
        text(msg, 400/2, 400 - 80);
        fill(255, 0, 0);
        text("Please note: This is not a real loading screen. You can skip it if you want. See line "+loadscreen.lineno+" for the references.", 0, 400 - 75, 400, 80);
        
        cur[1]--;
        if (cur[1] <= 0) {
            loadscreen.messages.splice(loadscreen.current, 1);
            if (loadscreen.messages.length === 0) {
                gameState = "menu";
                Program.alreadyLoaded = true;
            }
        }
        
        drawButton("Skip", 400/2, 400 - 180, 40, RED, 22);
        if (over_button && mouseIsPressed) {
            gameState = "menu";
            Program.alreadyLoaded = true;
            mouseTicks = 1827381923;
        }
        popMatrix();
    }
    if (gameState === "secret") {
        textSize(30);
        textAlign(CENTER, CENTER);
        text("You found a secret!\nClick to return.", 200, 200);
        if (mouseTicks === 2) {
            go(lastState);
            mouseTicks = 500;
            return;
        }
    }
    if (gameState === "menu") {
        background(0, 0, 0);
        drawButton("Enter Code", 50, 0, 100, YELLOW, 20, 14);
        if (over_button && mouseTicks === 1) {
            gameState = "enter_code";
        }
        fill(WHITE);
        textAlign(CENTER, CENTER);
        textFont(createFont("Chalkboard Bold", 20), 36);
        text("The Ultimate TD", 150, 100);
        
        fill(GREEN1);
        textSize(100);
        text("2", 340, min(90, t/2 - 400));
        if (mouseTicks === 3 &&
                (mouse.x >= 320 && mouse.x <= 360) &&
                (mouse.y >= 50 && mouse.y <= 130)) {
            fill(0, 255, 0);
            go("secret");
            return;
        }
        
        textFont(createFont("Chalkboard", 20), 20);
        drawButton("Play", 200, 180, 100, GREEN2, 30, 20);
        if (over_button && mouseTicks === 1) {
            go("select");
            startMillis = millis();
            mouseX = -100;
        }
        drawButton("Help", 200, 220, 100, BLUE, 30, 20);
        if (over_button && mouseTicks === 1) {
            go("help");
            helpPage = 1;
        }
        drawButton("Settings", 200, 260, 100, RED, 30, 18);
        if (over_button && mouseTicks === 1) {
            go("cheats");
        }
        drawButton("Play The\nUltimate TD 1", 70, 200, 80, YELLOW, 35, 12);
        if (over_button && mouseTicks === 1) {
            println("***** The Ultimate TD 1 *****  \t  Close >>>>\nUsing special resources to directly open the link is not allowed. Instead, copy the link into a new tab to play.\nwww.khanacademy.org/cs/the-ultimate-td/1106141208\n\n\nDRAG THE GRAY BAR UP\n--------------------\n ");
        }
        drawButton("Important\nMessage", 70, 250, 80, CYAN, 35, 12);
        if (over_button && mouseTicks === 1) {
            println("***** Important Message *****  \t  Close >>>>\nA lot of people like to take programs and change them. This is OK as long as they use the \"Save as a spin-off\" button (below the canvas). This gives credit to the original creator. However, copying the program and claiming it as your own is not allowed. The Khan Academy Program Guidelines forbid copying programs:\nhttp://www.khanacademy.org/cs/program-guidelines\n\n\nDRAG THE GRAY BAR UP\n--------------------\n ");
        }
        drawButton("More Games", 330, 180, 100, PURPLE, 30, 14);
        if (over_button && mouseTicks === 1) {
            println("***** MORE GAMES *****   \t   Close >>>>\nUsing special resources to directly open the link is not allowed. Instead, copy the link into a new tab to play.\nwww.khanacademy.org/profile/tn1b12p/programs\n\nDRAG THE GRAY BAR UP\n--------------------\n ");
        }
        drawButton("Credits", 330, 220, 100, ORANGE, 30, 14);
        if (over_button && mouseTicks === 1) {
            go("credits");
        }
        drawButton("Report\nProblem", 330, 260, 80, WHITE, 30, 12);
        if (over_button && mouseTicks === 1) {
            println("***** REPORT PROBLEM *****   \t   Close >>>>\nIf a problem ever occurs while playing, I need to know specifically what happened. If you changed the code, restart. Otherwise, post this in the tips and feedback:\n\n\nWhat were you trying to do when the problem occured?\n\nWhat happened that you didn't expect?\n\nPlease provide any additional information below (for example, your browser).\n\n\n\n[Of course, fill in the blanks.]\n\n\nDRAG THE GRAY BAR UP\n--------------------\n ");
        }
        strokeWeight(1);
        var eee = 25;
        stroke(GREEN2);
        for (var ee in enemyTypes) {
            enemyTypes[ee].draw({x: eee, y: 310});
            eee += 30;
        }
        
        textSize(16);
        fill(181, 147, 43);
        text("If you want to, change some of the numbers in the code! Then click \"Save as a spin-off\" to save it!\nYes, this is another tower defense game!", 0, 320, 400, 80);
        textAlign(CENTER, CENTER);
        textSize(24);
        // DO NOT remove credit! How would you feel if I copied your program and got far more votes? Not that I would, but still...
        text("By The #1 Base-12 Proponent", 200, 140);
        
        text("It's finally out!\nNew canvased version!", 200, 40);
    }
    if (gameState === "enter_code") {
        if (random() < 0.01) {gameState = "menu";}
        println("Feature not finished.");
        background(0, 0, 0);
        fill(WHITE);
        textAlign(CENTER, CENTER);
        textFont(createFont("Chalkboard Bold", 20), 36);
        text("The Ultimate TD", 150, 100);
        
        fill(GREEN1);
        textSize(100);
        text("2", 340, min(90, t/2 - 400));
        
        fill(BLUE);
        textSize(14);
        text("There is a secret code that gives you +500 starting gold and +1000 planet health. I will hand out the code only to trustworthy people as rewards. If you spill the code, I will change it.", 0, 200, 400, 100);
        
        var code = [
            ([[(4+4+4+4+26)<<4,9107][(5+5+5+5+5)/(5*5)-5/5]+({4149186:8+8+8+8+8+8+8+8+8+8+8+8+8+8+8+8+8+8+8+8+9+9+9+9+9}["\x34\x31\x34\x39\x31\x38\x36"]<<(4+4))+3])^0x301f6,
            (~(0x34343 & 0x51515) + (0xff8800^0xabcdef))&51924,
            1*2*3*4*5*6*7*8*9-1*2*3*4*5*6*7*8+1*2*3*4*5*6*7*9-1*2*3*4*5*6*8*9-1*2*3*4*5*7*8*9+1*2*3*4*6*7*8*9+1*2*3*5*6*7*8*9+1*2*4*5*6*7*8*9-1*3*4*5*6*7*8*9-2*3*4*5*6*7*8*9 + 55555,
            1*2*3*4*5 + 1*2*3*4 + 1*2*3*5 + 1*2*4*5 + 1*3*4*5 + 2*3*4*5 + 1*2*3 + 1*2*4 + 1*2*5 + 1*3*4 + 1*3*5 + 1*4*5 + 2*3*4 + 2*3*5 + 2*4*5 + 3*4*5 + 1*2 + 1*3 + 1*4 + 1*5 + 2*3 + 2*4 + 2*5 + 3*4 + 3*5 + 4*5 + 1 + 2 + 3 + 4 + 5,
            ((((((1<<1)<<1)+1)<<1)<<1)+1)<<1
        ];
        
        text(code, 200, 350);
    }
    if (gameState === "help") {
        pushMatrix();
        translate(0, helpScroll);
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(40);
        text("Help", 200, 20);
        switch (helpPage) {
        case 0:
            go("menu");
        break;
        case 1:
            textSize(30);
            text("----- Basics -----", 200, 80);
            textSize(18);
            textAlign(LEFT, TOP);
            text("If you've played The Ultimate TD 1, it probably isn't enough. Because this game has changes. Lots of changes. For example, now when you start, you'll see a grid with a faded-out path. However, you can complicate things! Enemies can't move through towers! Also, you have a really cheap tower: the Wall tower! It will block the enemies allowing you to set up super-complex mazes for enemies!", 0, 110, 400, 300);
            textSize(30);
            textAlign(CENTER, CENTER);
            text("----- Towers -----", 200, 380);
            textSize(18);
            textAlign(LEFT, TOP);
            text("Click on a tower type on the right side of the screen. A white border will appear to let you know this tower is selected. Then click on any open spot to place the tower. It doesn't matter if your tower is on the path, but you can't completely block the exit path!\n\nOnce your tower is placed, you can select it. Click on the newly placed tower. You will see the upgrade list. In The Ultimate TD 1, it was 3 upgrades per tower. Now, it's 2 or 3 upgrade paths. Upgrading a tower unlocks the next upgrade. Some towers have long paths, like the Yellow Tower path 3.", 0, 410, 400, 400);
            textSize(30);
            textAlign(CENTER, CENTER);
            text("----- Difficulty -----", 200, 780);
            textSize(20);
            textAlign(LEFT, TOP);
            textLeading(24);
            text("When you press Play you can select:\n• Easy: You start with "+(planetHealth * 1.5)+" planet health, +25% gold, and enemies have 10% less health.\n• Medium: You start with "+planetHealth+" health. Everything is like in the code.\n• Hard: You start with "+planetHealth/2+" health and all towers are 10% more expensive. Upgrades are not affected. Enemies are 15% faster!\n• EXTREME: Six words: 1 health and double starting gold. That's about it.", 0, 810, 400, 400);
            
            textAlign(CENTER, CENTER);
            textSize(30);
            fill(ORANGE);
            text("You found a secret!", 200, 1450);
        break;
        case 2:
            textSize(25);
            text("----- Towers and Powers -----", 200, 80);
            textSize(18);
            for (var i = 0; i < towerTypes.length; i++) {
                var tt = towerTypes[i];
                stroke(0, 0, 0);
                strokeWeight(1);
                var xpos = 50;
                var ypos = 125 + 80*i;
                var twr = {
                    x: xpos / tileSize,
                    y: ypos / tileSize,
                    bullets: 8,
                    angle: t/10 * (1 + i/4),
                    base: tt.base,
                    turret: tt.turret
                };
                twr.base(twr);
                twr.turret(twr);
                textAlign(LEFT, CENTER);
                textSize(12);
                fill(255, 255, 0);
                text(tt.description+"\nDamage: "+tt.damage+", Reload time: "+(tt.delay / 1000).toFixed(2)+" seconds, Range: "+tt.range+" tiles", xpos + 25, ypos - 40, 375 - xpos, 80);
            }
        break;
        case 3:
            textSize(25);
            text("----- Enemy stuff -----", 200, 80);
            textSize(18);
            for (var i = 0; i < enemyTypes.length; i++) {
                var et = enemyTypes[i];
                stroke(0, 0, 0);
                strokeWeight(1);
                var xpos = 50;
                var ypos = 125 + 80*i;
                var enemy = {
                    x: xpos,
                    y: ypos,
                    draw: et.draw
                };
                enemy.draw(enemy);
                textAlign(LEFT, CENTER);
                textSize(12);
                fill(255, 255, 0);
                var h = et.health;
                if (et.health !== et.health) {
                    h = "Variable";
                }
                var _speed = et.speed;
                if (et.speed !== et.speed) {
                    _speed = "Variable";
                }
                text($._(et.description, et)+"\nHealth: "+h+", Speed: "+_speed+", Award: "+et.gain+" gold", xpos + 25, ypos - 40, 375 - xpos, 80);
            }
        break;
        case 4:
            textSize(30);
            text("----- Mini-games -----", 200, 80);
            textSize(18);
            textAlign(LEFT, TOP);
            textLeading(22);
            text("When you press Play you can select a difficulty level, AND mini-games.\nAll mini-games have the following pattern (the \"mini game pattern\") unless otherwise stated:\n9 basic enemies + boss\n9 fast enemies + boss\nAnd so on for every enemy type. At the end, there will be one boss of EVERY type.\n\n• Spooooky: All enemies are ghosts. 20 waves. You also have more gold. More boss ghosts come every wave.\n• No Upgrades! Self-explanatory. (not done)\n• Tiny grid: The board shrinks to 8x8 and is zoomed in. 3x gold. (not done)", 0, 110, 400, 800);
        break;
        case 10:
            textSize(30);
            fill(RED);
            textAlign(CENTER, CENTER);
            text("You found a secret!", 200, 80);
        }
        drawButton("Back", 50, 20, 60, RED, 22);
        if (over_button && mouseTicks === 1) {
            helpPage -= 1;
        }
        drawButton("Next", 350, 20, 60, GREEN1, 22);
        if (over_button && mouseTicks === 1) {
            helpPage += 1;
        }
        popMatrix();
        
        if (helpScroll < 0) {
            drawButton("Up", 380, 180, 40, BLUE, 20, 12);
            if (over_button && mouseIsPressed) {
                helpScroll += 2;
                if (mouseTicks > 50) {
                    helpScroll += 4;
                }
            }
        }
        drawButton("Down", 380, 200, 40, BLUE, 20, 12);
        if (over_button && mouseIsPressed) {
            helpScroll -= 2;
            if (mouseTicks > 50) {
                helpScroll -= 4;
            }
        }
    }
    if (gameState === "credits") {
        image(getImage("space/background"), 0, 0, 400, 400);
        fill(0, 0, 0);
        textSize(30);
        textAlign(CENTER, CENTER);
        text("Credits", 200, 30);
        textSize(16);
        textAlign(LEFT, TOP);
        text("• The #1 Base-12 Proponent: Most of the game\n• Timothy Smith: The drawButton() function\n• Bubble Tanks Tower Defense: for the ideas of many enemies and towers, and the track system, where your towers define the path the enemies take.\n• Mysteryas: getCurrentCode()\n• Jack K: For developing the path-finding system, which I used.\n• DY: My awesome logo in the splash screen.\n• Eva: The funny Dummy Dill cartoons which inspired the tower.\nAnd, of course, if this program is a spin-off, the person who created the spin-off, for whatever changes were made.", 10, 50, 380, 350);
        drawButton("Menu", 200, 360, 80, BLACK, 22);
        if (over_button && mouseTicks === 1) {
            go("menu");
        }
    }
    if (gameState === "cheats") {
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(40);
        text("Settings", 200, 20);
        textSize(20);
        text("Cheats", 100, 70);
        drawButton("Endless Range", 100, 100, 100, BLACK, 22, 12);
        if (over_button && mouseTicks === 1) {
            for (var i = 0; i < towerTypes.length; i++) {
                towerTypes[i].range = 50;
            }
        }
        drawButton("Free Towers", 100, 130, 100, BLACK, 22, 12);
        if (over_button && mouseTicks === 1) {
            for (var i = 0; i < towerTypes.length; i++) {
                towerTypes[i].cost = 0;
            }
        }
        drawButton("Free Upgrades", 100, 160, 100, BLACK, 22, 12);
        if (over_button && mouseTicks === 1) {
            for (var i = 0; i < towerTypes.length; i++) {
                var tt = towerTypes[i];
                for (var j in tt.upgrades) {
                    var tu = tt.upgrades[j];
                    for (var k = 0; k < tu.length; k++) {
                        tu[k].cost = 0;
                        tu[k].dcost = "0";
                    }
                }
            }
        }
        drawButton("10x Damage", 100, 190, 100, BLACK, 22, 12);
        if (over_button && mouseTicks === 1) {
            for (var i = 0; i < towerTypes.length; i++) {
                towerTypes[i].damage *= 10;
            }
        }
        drawButton("Slow Enemies", 100, 220, 100, BLACK, 22, 12);
        if (over_button && mouseTicks === 1) {
            for (var i = 0; i < enemyTypes.length; i++) {
                enemyTypes[i].speed /= 4;
            }
        }
        drawButton("Rapid Fire", 100, 250, 100, BLACK, 22, 12);
        if (over_button && mouseTicks === 1) {
            for (var i = 0; i < towerTypes.length; i++) {
                towerTypes[i].delay /= 4;
            }
        }
        
        textSize(20);
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        text("More Settings", 300, 70);
        
        fill(255, 255, 255);
        textAlign(LEFT, CENTER);
        textSize(18);
        text("Font: "+userFontInput+(focused && millis() % 1000 < 500 ? "|" : "")+"\nNOT WORKING", 200, 300);
        
        drawButton("Invert Colors", 300, 100, 100, BLACK, 22, 12);
        if (over_button && mouseTicks === 1) {
            invertColors ^= 1;
        }
        drawButton("Grayscale", 300, 130, 100, BLACK, 22, 12);
        if (over_button && mouseTicks === 1) {
            grayscale ^= 1;
        }
        
        drawButton("Save", 150, 350, 60, GREEN1, 22, 12);
        if (over_button && mouseTicks === 1) {
            textFont(createFont(userFontInput, 20), 20);
            go("menu");
        }
        drawButton("Cancel", 250, 350, 60, RED, 22, 12);
        if (over_button && mouseTicks === 1) {
            Program.restart();
        }
        drawButton("DO NOT PRESS", 200, 375, 100, BLUE, 22, 12);
        if (over_button && mouseTicks === 1) {
            fill(0, 0, 255);
            mouseTicks = 1290172;
            go("secret");
            return;
        }
    }
    if (gameState === "win") {
        background(0, 255, 0);
        textSize(50);
        textAlign(CENTER, CENTER);
        fill(0, 0, 0);
        text("You win!", 200, 50);
        textSize(20);
        textAlign(LEFT, TOP);
        var towerScore = 0;
        for (var i = 0; i < towers.length; i++) {
            towerScore += towers[i].totalCost;
        }
        var ts = towerScore + round(gold / 2) + ceil(planetHealth);
        ts *= difficultyMultiplier;
        text("You defeated all the enemy aliens attacking the planet. Even that one that tried to slip by when you were not looking.\n\nHere's your score:\n"+ceil(planetHealth)+" points for defense\n"+round(gold / 2) + " points for gold remaining\n" + towerScore + " points for towers\n"+difficultyMultiplier+"x multiplier for difficulty\n\n\t\t\tFinal score:", 0, 80, 400, 325);
        textSize(30);
        textAlign(RIGHT, 102);
        text(ts, 400, 400);
    }
    else if (gameState === "lose") {
        background(166, 20, 20);
        frameRate(30);
        //w = 0;
        
        w++;
        if (w < 80) {
            image(getImage("space/planet"), 200, 200, 100, 100);
            if (w >= 10) {
                stroke(0, 0, 0);
                strokeWeight(3);
                line(257, 262, 270, 270);
                line(257, 262, 253, 266);
                if (w >= 25) {
                    line(257, 262, 259, 255);
                    line(230, 280, 235, 265);
                }
                if (w >= 40) {
                    line(230, 240, 218, 232);
                    line(235, 265, 242, 263);
                }
                if (w >= 60) {
                    line(260, 220, 240, 240);
                    line(240, 240, 257, 262);
                    line(210, 250, 220, 250);
                }
            }
        }
        
        if (w >= 75) {
            var d = w - 75;
            noStroke();
            fill(255, 255, 0, 255 - d*3);
            ellipse(250, 250, d*20, d*20);
            fill(255, 128, 0, 255 - d*3);
            ellipse(250, 250, d*10, d*10);
            fill(255,   0, 0, 255 - d*3);
            ellipse(250, 250, d*5, d*5);
        }
        if (w > 100) {
            fill(0, 0, 0);
            textSize(36);
            textAlign(CENTER, CENTER);
            text("You lost!", 200, 50);
            if (w > 140) {
                textSize(24);
                text("You didn't save the planet.", 200, 100);
            }
            if (w > 180) {
                textSize(20);
                text("Luckily, everyone left, so no one died.", 200, 150);
            }
            if (w > 220) {
                textSize(18);
                text("But the bad guys stole many valuable things\nand are trying to find where everyone\nwent to so they can attack there.", 200, 225);
            }
            if (w > 260) {
                text("Press restart and try for a better defense.", 200, 320);
            }
        }
    }
    else if (gameState === "select") {
        fill(0, 0, 0);
        textSize(30);
        textAlign(CENTER, CENTER);
        text("Select Difficulty", 200, 30);
        textSize(20);
        text("Normal Game", 100, 80);
        
        // Easy mode: increased gold and health
        drawButton("Easy", 100, 120, 50, GREEN1, 30, 15);
        if (over_button && mouseTicks === 1) {
            planetHealth *= 1.5;
            gold *= 1.25;
            for (var i = 0; i < enemyTypes.length; i++) {
                try {
                    enemyTypes[i].health *= 0.9;
                } catch (err) {}
            }
            go("playing");
            mouseTicks = 5000;
            difficultyMultiplier = 1;
        }
        drawButton("Medium", 100, 180, 80, YELLOW, 30, 15);
        if (over_button && mouseTicks === 1) {
            go("playing");
            mouseTicks = 5000;
            difficultyMultiplier = 3;
        }
        // Hard: Less health, more expensive towers, faster enemies
        drawButton("Hard", 100, 240, 60, RED, 30, 15);
        if (over_button && mouseTicks === 1) {
            planetHealth *= 0.5;
            for (var i = 0; i < towerTypes.length; i++) {
                towerTypes[i].cost *= 1.1;
            }
            for (i = 0; i < enemyTypes.length; i++) {
                try {
                    enemyTypes[i].speed *= 1.15;
                } catch (err) {}
            }
            go("playing");
            mouseTicks = 5000;
            difficultyMultiplier = 6;
        }
        // Extreme: 1 health
        drawButton("EXTREME", 100, 300, 80, BLACK, 30, 15);
        if (over_button && mouseTicks === 1) {
            gold *= 2;
            planetHealth = 1;
            one_health = true;
            go("playing");
            mouseTicks = 5000;
            difficultyMultiplier = 10;
        }
        
        // Mini-games
        fill(0, 0, 0);
        textSize(20);
        textAlign(CENTER, CENTER);
        text("Mini-Games", 300, 80);
        drawButton("Spooooky", 300, 120, 100, PURPLE, 30, 12);
        if (over_button && mouseTicks === 1) {
            waveMessages = [];
            messageText = "In Spooooooky, all enemies are Ghosts!";
            // Each wave will have more bosses.
            waveActions = [];
            waves = [];
            ghost.health *= 0.8;
            ghost.gain *= 1.5;
            for (var i = 0; i <= 20; i++) {
                var newWave = "";
                newWave = "7777777777";
                for (var j = 0; j < i; j++) {
                    // placeholder
                    newWave += "&";
                }
                if (newWave.length > 20) {
                    // At most 20 enemies can appear per wave.
                    newWave = newWave.substr(newWave.length - 20, 20);
                }
                
                // Turn placeholders into enemies
                for (var j = newWave.length - 1; j >= 0; j--) {
                    if (newWave[j] === "&") {
                        newWave = newWave.substring(0, j) + "b7" + newWave.substring(j + 1, newWave.length);
                    }
                }
                waves[i + 1] = newWave;
            }
            //waves.splice(21);
            gold *= 2;
            go("playing");
            mouseTicks = 5000;
            difficultyMultiplier = 3;
        }
        
        drawButton("No Upgrades", 300, 170, 100, PURPLE, 30, 12);
        if (over_button && mouseTicks === 1) {
            waveMessages = [];
            messageText = "Towers can't be upgraded anymore!";
            setupMiniGame();
            for (var i = 0; i < towerTypes.length; i++) {
                towerTypes[i].upgrades = {};
            }
            gold *= 2;
            
            go("playing");
            mouseTicks = 5000;
            difficultyMultiplier = 5;
        }
        
        drawButton("Smaller Board", 300, 220, 100, PURPLE, 30, 12);
        if (over_button && mouseTicks === 1) {
            waveMessages = [];
            messageText = "The board size is only 10x10. Plan accordingly!";
            setupMiniGame();
            gold *= 3;
            setupGrid(10);
            
            go("playing");
            mouseTicks = 5000;
            difficultyMultiplier = 2;
        }
        
        drawButton("Limited Defense", 300, 270, 100, PURPLE, 30, 12);
        if (over_button && mouseTicks === 1) {
            gold = 10000;
            var wv = "";
            for (var i = 0; i < enemyTypes.length; i++) {
                var et = enemyTypes[i];
                if (!et.miniGame) {
                    continue;
                }
                var ii = i.toString(36).toUpperCase();
                for (var b = 0; b < 9; b++) {
                    wv += ii;
                }
                wv += "b" + ii + "\x20\x20\x20\x20\x20";
            }
            waves = ["", wv, ""];
            waveMessages = [];
            messageText = "Set up a defense with limited gold, then watch the wave come through.";
            go("game");
            mouseTicks = 31415;
        }
        
        // Back
        drawButton("Back", 200, 370, 50, BLUE, 22, 14);
        if (over_button && mouseTicks === 1) {
            go("menu");
        }
    }
    else if (gameState === "game" || gameState === "playing") {
        if (planetHealth < 0) {
            go("lose");
        }
        var dt = millis() - lastMillis;
        if (dt > 100) {
            // In extreme lag (< 10 FPS) we limit the update amount to prevent glitches.
            dt = 100;
        }
        lastMillis = millis();
        /*if (fastForward) {
            dt *= 3;
        }*/
        
        // ----- Update everything ----- \\
        var speed = (fastForward ? 3 : 1);
        for (var i = 0; i < speed; i++) {
            updateShockwaves(dt);
            updateEnemies(dt);
            updateTowers(dt);
            updateMissiles(dt);
        }
        // If a wave is active
        if (waveActive) {
            // Time to spawn enemies
            if (t - lastEnemy > enemyDelay) {
                var enemyNum = waves[wave][enemyCounter];
                if (enemyCounter >= waves[wave].length) {
                    waveActive = false;
                    // wave over!
                } else {
                    if (enemyNum !== " ") {
                        // A space means wait enemyDelay before the next enemy.
                        if (enemyNum === "b") {
                            // boss signal
                            enemyCounter += 1;
                            enemyNum = waves[wave][enemyCounter];
                            enemyNum = parseInt(enemyNum, 16);
                            var et = enemyTypes[enemyNum];
                            // Some enemies always come in groups
                            for (var i = 0; i < (et.group ? et.group : 1); i++) {
                                enemies.push(new Enemy(start[0], start[1], et, true));
                            }
                        } else {
                            // no boss
                            enemyNum = parseInt(enemyNum, 16);
                            var et = enemyTypes[enemyNum];
                            // handle groups
                            for (var i = 0; i < (et.group ? et.group : 1); i++) {
                                enemies.push(new Enemy(et, false));
                            }
                        }
                    }
                    lastEnemy = t;
                    enemyCounter++;
                }
            }
        }
        
        // The message is active and not closed
        if (!waveActive && enemies.length === 0) {
            if (!messageShown && !messageClosed) {
                messageShown = true;
                messageTitle = "Wave Passed";
                messageText = "Wave "+wave+" passed. Good job! $"+goldAward(wave)+" earned!\n"+waveMessages[wave];
                gold += goldAward(wave);
                // activate any rewards
                if (waveActions[wave]) {
                    waveActions[wave]();
                }
                nextTowerType = -1;
            }
        }
        
        // ----- Draws everything ----- \\
        drawBoard();
        drawPath();
        drawShockwaves();
        drawTowers();
        drawEnemies();
        drawMissiles();
        drawInfo();
        drawTowerInfo();
        
        // Draw the message
        if (messageShown && !messageClosed) {
            fill(BLACK);
            stroke(BLUE);
            strokeWeight(10);
            rect(75, 90, 250, 210, 10);
            textSize(20);
            textAlign(CENTER, CENTER);
            fill(WHITE);
            text(messageTitle, 200, 110);
            textSize(14);
text(messageText, 80, 125, 240, 170);
            if (mouseTicks === 1 && (mouse.x > 80 && mouse.x < 320 && mouse.y > 100 && mouse.y < 300)) {
                messageClosed = true;
            }
        }
    }
    
    if (invertColors) {
        filter(INVERT);
    }
    if (grayscale) {
        filter(GRAY);
    }
} catch (err) {
    debug(err);
    println("***** ERROR DETECTED *****  \t  Close >>>>\nAn error has been detected and the game has been stopped to prevent a crash. Please report the error message using the \"Report a Problem\" on the start screen.\nNOTICE: If you changed the code, please press \"Restart\", as changing the code causes many glitches!\n"+err+"\n\nDO NOT post this in the tips and feedback. Instead go to the home screen and click \"report a problem\".\n\n\nDRAG THE GRAY BAR UP\n--------------------");
    noLoop();
}
    popMatrix();
};

// KAInfiniteLoopProtect

var begin = function() {
    this[["KAInfiniteLoopSetTimeout"][0]](40000);
    this[["KAInfiniteLoopCount"][0]] = -Infinity;
};
begin();
mouseOver = function() {
    begin();
};

/**
 * Hey you! Yes, you! I've hidden some secrets in the game! Can you find them all? There are 6. They are all a "You found a secret" somewhere on the canvas and they are the colors of the rainbow!
 * You'll have better luck if you're on a computer.
 */