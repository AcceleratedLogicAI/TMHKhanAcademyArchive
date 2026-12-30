/** This is and INSANELY laggy program i made a looonggg time ago with completely no knowledge of optimizing stuff. I don't even wanna update this game because its so laggy and messy. This program is based off of Bennimus's Minecraft but all the code is mine apart from Bob Lyon's collision functions. There are endless ways i can optimize this program but im too lazy :|


Controls:

-WASD for movement
-BACKSPACE for TNT explosion
-SHIFT to toggle flight
-E to open inventory
-I think i added some sort of key to turn of the hitboxes and stuff but was too lazy to look through the code


Notes:

-The fake 3D is broken
-some items are unobtainable in-game so you can manually add it to the starting inventory a few lines down
-redstone is completely broken
-furnaces and crafting are somewhat ok but buggy
-there are only like a few items you can make with crafting and smelting
-lighting is broken
-there are only like 3 potions


Cool items that are not completely broken:

-Ability to change seeds
-Advanced textures(toggles on or off on line 884 but only appear in leaves and water)
-Villages, which are empty except a house and a chest with 10 redstone dust
-World generation
-Caves
-Trees
-Pigs(which are the only mob)
-Particles
-Ender Pearl
-Bow and arrows
-TNT (you have *try* to light it with redstone because redstone is broken)
-Fire
-Chest
-Potions
-Diamonds
-Tools
-gravity blocks
-water


/**
 
 * 0 Air 
 * 1 Grass Block
 * 2 Dirt Block
 * 3 Stone
 * 4 Log
 * 5 Leaves
 * 6 Wooden Planks
 * 7 Wool
 * 8 Iron Ore
 * 9 Coal Ore
 * 10 Gold Ore
 * 11 Redstone Ore
 * 12 Lapiz Ore
 * 13 Diamond Ore
 * 14 Redstone Dust
 * 15 Redstone Torch
 * 16 Redstone Block
 * 17 Coal
 * 18 Lapiz
 * 19 Diamond
 * 20 Repeater
 * 21 Crafting Table
 * 22 Sticks
 * 23 Cobblestone
 * 24 Bedrock
 * 25 Sand
 * 26 Wooden Pickaxe
 * 27 Cactus
 * 28 Wooden Shovel
 * 29 Wooden Axe
 * 30 Fire
 * 31 Gravel
 * 32 Water
 * 33 Furnace
 * 34 Chest
 * 35 Iron Ingot
 * 36 Gold Ingot
 * 37 Wooden Sword
 * 38 Potion of Strength
 * 39 Potion of Speed
 * 40 Bow
 * 41 Ender Pearl
 * 42 Floating Sand
 * 43 TNT

*/  //Block ids


//{


var coords2Points = function (x1, y1) {
    var i, j, points = [];
    for (i = j = 0; i < arguments.length; j++) {
        points[j] = {
            x: arguments[i++],
            y: arguments[i++]
        };
    }
    return points;
};
 
var rotatePoint = function (x, y, theta, sine) {
    var cosine = theta;
    if (sine === undefined) {
        cosine = cos(theta);
        sine = sin(theta);
    }
    return {
        x: cosine * x + sine * y,
        y: -sine * x + cosine * y
    };
};
 
var rectangleMode = function (mode) {
    if (mode !== undefined) {
        rectangleMode.mode = mode;
    }
    return rectangleMode.mode;
};

rectangleMode(CENTER);
 
var rect2Points = function (x, y, w, h, theta) {
    var p;
    if (rectangleMode.mode === CORNERS) {
        w -= x;
        h -= y;
    }
    if (theta) {
        var cosine = cos(-theta);
        var sine = sin(-theta);
        if (rectangleMode.mode === CENTER) {
            w /= 2;
            h /= 2;
            p = [
                rotatePoint(-w, -h, cosine, sine),
                rotatePoint(+w, -h, cosine, sine),
                rotatePoint(+w, +h, cosine, sine),
                rotatePoint(-w, +h, cosine, sine)
            ];
        } else {
            p = [
                {
                    x: 0,
                    y: 0
                },
                rotatePoint(w, 0, cosine, sine),
                rotatePoint(w, h, cosine, sine),
                rotatePoint(0, h, cosine, sine)
            ];
        }
        for (var i = 0; i < p.length; i++) {
            p[i].x += x;
            p[i].y += y;
        }
    } else if (rectangleMode.mode === CENTER) {
        w /= 2;
        h /= 2;
        p = coords2Points(x - w, y - h, x + w, y - h, x + w, y + h, x - w, y + h);
    } else {
        p = coords2Points(x, y, x + w, y, x + w, y + h, x, y + h);
    }
    return p;
};
 
var isInPolygon = function (x, y, poly) {
    var isIn = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        var xi = poly[i].x, yi = poly[i].y;
        var xj = poly[j].x, yj = poly[j].y;
        var intersect = yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi;
        if (intersect) {
            isIn = !isIn;
        }
    }
    return isIn;
};
 
var isBetween = function (c, a, b) {
    return (a - c) * (b - c) <= 0;
};
 
var overlap = function (a, b, c, d) {
    return isBetween(c < d ? c : d, a, b) || isBetween(a < b ? a : b, c, d);
};
 
var lineLineCollide = function (ax1, ay1, ax2, ay2, bx1, by1, bx2, by2) {
    var denom = (ax1 - ax2) * (by1 - by2) - (ay1 - ay2) * (bx1 - bx2);
    if (denom === 0) {
        if (ax1 === ax2) {
            return ax1 === bx1 && overlap(ay1, ay2, by1, by2);
        } else {
            var m = (ay1 - ay2) / (ax1 - ax2);
            var ka = ay1 - m * ax1;
            var kb = by1 - m * bx1;
            return ka === kb && overlap(ax1, ax2, bx1, bx2);
        }
    }
    var base = 1 / 1024 / 1024 / 1024;
    var ROUND = function (n) {
        return round(n / base) * base;
    };
    var na = ax1 * ay2 - ay1 * ax2;
    var nb = bx1 * by2 - by1 * bx2;
    var x = ROUND((na * (bx1 - bx2) - (ax1 - ax2) * nb) / denom);
    var y = ROUND((na * (by1 - by2) - (ay1 - ay2) * nb) / denom);
    return isBetween(x, ROUND(ax1), ROUND(ax2)) && isBetween(x, ROUND(bx1), ROUND(bx2)) && isBetween(y, ROUND(ay1), ROUND(ay2)) && isBetween(y, ROUND(by1), ROUND(by2));
};
 
var linePolygonCollide = function (x1, y1, x2, y2, poly) {
    var collide = isInPolygon(x1, y1, poly);
    for (var j = poly.length - 1, i = 0; !collide && i < poly.length; j = i, i++) {
        collide = lineLineCollide(x1, y1, x2, y2, poly[j].x, poly[j].y, poly[i].x, poly[i].y);
    }
    return collide;
};
 
var lineRectCollide = function (x1, y1, x2, y2, x, y, w, h, theta) {
    var rect = rect2Points(x, y, w, h, theta);
    return linePolygonCollide(x1, y1, x2, y2, rect);
};
 
//} Bob Lyon's line and rect collision functions used for raycasting

var seaLevel=35;

var world=[

[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
];

var solidBlocks;


/*To add items manually to the inventory follow these instructions:

Each inventory slot has these defualt things: [0,0,null,[null,null]]. The first 0 is the id of the item you want to add(look at the block ids above)

The second 0 is the amount of the item you want.


The first null if the durability. If you want a tool, change it the a number

The [null,null] is the enchantment section. The first null is the id of the enchantment. I think 0 is unbreaking and 1 is sharpness. The second null is the level of the enchantment.

Changing the hotbar variable under the inventory does nothing because it is changed to the inventory array.


*/


var inventory=[
    
    [[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]],
    [[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]],
    [[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]],
    [[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]],

];

var hotbar=[[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]];

var invCrafting=[
    
    [[0,0,null,[null,null]],[0,0,null,[null,null]]],
    [[0,0,null,[null,null]],[0,0,null,[null,null]]],
    
];

var invOutput=[0,0,null,[null,null]];

var tabCrafting=[
    
    [[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]],
    [[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]],
    [[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]],
    
];

var tabOutput=[0,0,null,[null,null]];

var currentFurnace=[];
var currentChest=[];

world[22+seaLevel-16][world[0].length]=2;
world[21+seaLevel-16][world[0].length]=2;
world[20+seaLevel-16][world[0].length]=2;
world[19+seaLevel-16][world[0].length]=2;
world[18+seaLevel-16][world[0].length]=1;

var biomeNames=['starting_biome','plains_biome','plains_forest','desert','plains_mountains','ocean'];

var genVillageLoot=function(){
    
    var loot=[
        
        [[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]],
        [[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]],
        [[14,10,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]]
        
        ];

    for(var Y=0;Y<loot.length;Y++){
        
        
        
    }
    
    return loot;
};

var newTree=function(X,Y){
    
    world[Y][X]=4;
    world[Y-1][X]=4;
    world[Y-2][X]=4;
    world[Y-3][X]=5;
    world[Y-3][X-1]=5;
    world[Y-3][X-2]=5;
    world[Y-3][X+1]=5;
    world[Y-3][X+2]=5;
    world[Y-4][X]=5;
    world[Y-4][X-1]=5;
    world[Y-4][X+1]=5;
    world[Y-5][X]=5;
};

var newCactus=function(X,Y,h){
    
    for(var i=0;i<h;i++){
        
        world[Y-i][X]=27;
    }
    
};

var newVillage=function(X,Y){
    
    for(var _Y=Y-1;_Y<Y+4;_Y++){
        
        for(var _X=X-4;_X<X+4;_X++){
            
            world[Y][X]=0;
        }
    }
    
    for(var i=-3;i<4;i++){
        
        world[Y-1][X+i]=6;
        world[Y+4][X+i]=6;
        var foundGround=false;
        
        for(var _Y=Y+5;!foundGround;_Y++){
            
            if(solidBlocks[world[_Y][X+i][0]]){
                
                foundGround=true;
                
            } else {
                
            world[_Y][X+i]=4;
            
            }
            
        }
    }
    
    world[Y][X-3]=4;
    world[Y+1][X-3]=4;
    world[Y][X+3]=4;
    world[Y+1][X+3]=4;
    world[Y+3][X]=[34,275,'axe',undefined,true,0,undefined,genVillageLoot()];
    
    
};

for(var X=3;X<world[0].length-4;X+=floor(random(2,9))){
    
    newTree(X,17+seaLevel-16);
}

var load=function(X,Y){
        
        switch(world[Y][X]){
            
            case 0:
                
                world[Y][X]=[0,undefined,undefined,undefined,false,0];
                
            break;
            
            case 1:
                
                world[Y][X]=[1,35,'shovel',undefined,false,0];
                
            break;
            
            case 2:
                
                world[Y][X]=[2,35,'shovel',undefined,false,0];
                
            break;
            
            case 3:
                
                world[Y][X]=[3,1200,'pickaxe',undefined,false,0];
                
            break;
            
            case 4:
                
                world[Y][X]=[4,350,'axe',undefined,true,0];
                
            break;
            
            case 5:
                
                world[Y][X]=[5,20,'shears',undefined,true,0];
                
            break;
            
            case 6:
                
                world[Y][X]=[6,350,'axe',undefined,true,0];
                
            break;
            
            case 7:
                
                world[Y][X]=[7,80,'shears',undefined,true,0];
                
            break;
            
            case 8:
                
                world[Y][X]=[8,1250,'pickaxe',undefined,false,0];
                
            break;
            
            case 9:
                
                world[Y][X]=[9,1300,'pickaxe',undefined,false,0];
                
            break;
            
            case 10:
                
                world[Y][X]=[10,1600,'pickaxe',undefined,false,0];
                
            break;
            
            case 11:
                
                world[Y][X]=[11,1600,'pickaxe',undefined,false,0];
                
            break;
            
            case 12:
                
                world[Y][X]=[12,1600,'pickaxe',undefined,false,0];
                
            break;
            
            case 13:
                
                world[Y][X]=[13,1600,'pickaxe',undefined,false,0];
                
            break;
            
            case 14:
                
                world[Y][X]=[14,20,'hand','sideways',false,0];
                
            break;
            
            case 15:
                
                world[Y][X]=[15,20,'hand','up',false,15];
                
            break;
            
            case 16:
                
                world[Y][X]=[16,1300,'pickaxe',undefined,false,15];
                
            break;
            
            case 20:
                
                if(mouseX>300){
                    
                    world[Y][X]=[20,20,'hand','left',false,0];
                    
                } else {
                    
                    world[Y][X]=[20,20,'hand','right',false,0];
                }
                
            break;
            
            case 21:
                
                world[Y][X]=[21,350,'axe',undefined,true,0];
                
            break;
            
            case 23:
                
                world[Y][X]=[23,1100,'pickaxe',undefined,false,0];
                
            break;
            
            case 24:
                
                world[Y][X]=[24,1000,'hand',undefined,false,0];
                
            break;
            
            case 25:
                
                world[Y][X]=[25,35,'shovel',undefined,false,0];
                
            break;
            
            case 27:
                
                world[Y][X]=[27,25,'hand',undefined,false,0];
                
            break;
            
            case 30:
                
                world[Y][X]=[30,1,'hand',undefined,false,undefined];
                
            break;
            
            case 31:
                
                world[Y][X]=[31,150,'shovel',undefined,false,0];
                
            break;
            
            case 32:
                
                world[Y][X]=[32,undefined,undefined,false,undefined];
                
            break;
            
            case 33:
                
                world[Y][X]=[33,1200,'pickaxe',undefined,false,0,undefined,[
                    
                    [0,0,null,[null,null]],
                    [0,0,null,[null,null]],
                    [0,0,null,[null,null]],
                    
                    ],0
                    
                    ];
                
            break;
            
            case 34:
                
                world[Y][X]=[34,275,'axe',undefined,true,0,undefined,[
                    
                    [[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]],
                    [[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]],
                    [[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]],[0,0,null,[null,null]]],
                    
                    ]
                    
                    ];
                
            break;
            
            case 42:
                
                world[Y][X]=[42,35,'shovel',undefined,false,0];
                
            break;
            
            case 43:
                
                world[Y][X]=[43,20,'hand',undefined,true,0];
                
            break;
            
        }
        
    world[Y][X][12]=10;
    world[Y][X][13]=[];
};

var loadWorld=function(genOre,oreMin,start,startingX,biome){

var genL;

if(start){
    
    var genL=23+seaLevel-16;
    
} else {
    
    var genL=seaLevel+6;
}

for(var Y=0;Y<world.length;Y++){
    
    for(var X=startingX;X<world[Y].length;X++){
        
        var r=floor(random(1,100));
        var r2=random(0,1);
        
        if(Y===40+seaLevel-16){
            
            world[Y][X]=24;
        }
        
        if(genOre && Y>genL && X>=oreMin && Y<40+seaLevel-16 && world[Y][X][0]===3 || genOre && Y>genL && X>=oreMin && Y<40+seaLevel-16 && world[Y][X]===3){
            
            switch(r){
                
                case 1:
                    
                case 7:
                    
                    if(r2<0.85 && Y>genL+1){
                        
                        world[Y][X]=8;
                    }
                    
                break;
                
                case 2:
                    
                case 8:
                    
                    world[Y][X]=9;
                    
                break;
                
                case 3:
                    
                    if(r2<0.60 && Y>genL+9){
                        
                        world[Y][X]=10;
                    }
                    
                break;
                
                case 4:
                    
                    if(r2<=0.8 && Y>genL+9){
                        
                        world[Y][X]=11;
                    }
                    
                break;
                
                case 5:
                    
                    if(r2<=0.75 && Y>genL+9){
                        
                        world[Y][X]=12;
                    }
                    
                break;
                
                case 6:
                    
                    if(r2<=0.45 && Y>genL+10){
                        
                        world[Y][X]=13;
                    }
                    
                break;
                    
            }
        }
        
        load(X,Y);
        world[Y][X][10]=biomeNames[biome];
    }
}

};

loadWorld(true,0,true,0,0);

var blockDurabilities=[0,130,130,1000,275,20,275,160,1250,1100,1300,1300,1300,1300,20,20,1300,undefined,undefined,undefined,20,275,undefined,1100,undefined,130,undefined,30,undefined,undefined,1,150,undefined,1200,275,undefined,undefined,undefined,undefined,undefined,undefined,undefined,130,20];

var toolDurabilities=[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,80,null,80,80,null,null,null,null,null,null,null,80,null,null,100,null,null,null];

var maxStacks=[64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,1,64,1,1,64,64,64,64,64,64,64,1,1,1,1,16,64,64];

var solidBlocks=[false,true,true,true,true,false,true,true,true,true,true,true,true,true,false,false,true,false,false,false,false,true,false,true,true,true,false,true,false,false,false,true,false,true,false,false,false,false,false,false,false,false,true,false];

var placeable=[false,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,true,false,false,false,true,true,false,true,true,true,false,true,false,false,true,true,false,true,true,false,false,false,false,false,false,false,false,true];

var blastResistance=[undefined,25,25,200,115,15,115,250,250,250,250,250,250,15,15,200,undefined,undefined,undefined,15,115,undefined,207,Infinity,27,15,undefined,undefined,undefined,undefined,35,undefined,235,120,undefined,undefined,undefined,undefined,undefined,undefined,undefined,undefined,27,undefined];

var collideable=[];

for(var i=0;i<placeable.length;i++){
    
    collideable[i]=true;
}

collideable[0]=false;
collideable[14]=false;
collideable[15]=false;
collideable[17]=false;
collideable[18]=false;
collideable[19]=false;
collideable[20]=false;
collideable[23]=true;
collideable[30]=false;

var burnValues=[];

burnValues[4]=700;
burnValues[6]=700;
burnValues[17]=750;
burnValues[21]=700;
burnValues[22]=300;
burnValues[26]=450;
burnValues[28]=450;
burnValues[29]=450;
burnValues[34]=700;
burnValues[37]=450;
burnValues[40]=450;

var furnaceOutputs=[];

furnaceOutputs[8]=35;
furnaceOutputs[10]=36;
furnaceOutputs[23]=3;

var mobTypes=[0];

var edible=[];

edible[38]=true;
edible[39]=true;

var lightSources=[];

lightSources[30]=15;
lightSources[15]=8;

var potionColors=[color(190, 8, 4),color(168, 232, 240)];

var effects=[];
var checkForUpdates;
var gamePage='play';
var randomTickSpeed=500;
var xPos=-800;
var yPos=-1800;
var velX=0;
var velY=0;
var fric=0.8;
var grav=0.205;
var walkSpeed=3;
var flying=false;
var charFacing;
var floored=true;
var currentItem=0;
var itemHovering=[null,0,null,[null,null]];
var hotbarSelect=0;
var keys=[];
var mouseClicked=false;
var instaBreak=false; //Change to true to instanly break blocks
var invTimer=0;
var updateRedstoneDust;
var updateRedstoneTorch;
var updateRedstoneBlock;
var updateRepeater;
var worldRange=[100,-1100];
var playerX=300;
var playerY=300;
var items=[];
var mobs=[];
var item;
var renderItems;
var wasResult=12;
var terrainScale=0;
var terrainLevel=0;
var treeAmount=0;
var fireAnimation=0;
var caves=[];
var genCaves=true;
var runFurnaces;
var f3=true;
var worldAmplitude=1;
var playerDamage=1;
var eatTimer=0;
var bowTimer=0;
var throwTimer=0;
var grappling=false;
var particles=[];
var projectiles=[];
var mob;
var advandedTextures=false;
var emitParticle;
var textureReload=random(-1000000,1000000);

var avg=function(){
    
    this.num=0;
    
    for(var i in arguments){
        
        this.num+=arguments[i];
        
    }
    
    return this.num/arguments.length;
};

var seed=[];

for(var i=0;i<10;i++){
    
    if(!seed[i] && seed[i]!==0){
        
        seed[i]=round(random(-50,50));
    }
    
    if(i>9){
        
        seed.splice(i,1);
    }
}

var terrainBiome=round(noise(seed[3]*seed[4]-seed[0],seed[0]*seed[1]*seed[2]*seed[3]*seed[4]*seed[5]*seed[6]*seed[7]*seed[8]*seed[9]/100)*5);

rectMode(CENTER);
textAlign(CENTER,CENTER);
textFont(createFont('cursive'));

function explosion(_X,_Y,strength){
    
    emitParticle(_X*60-300,_Y*60,'large_explosion',undefined,0,0);
    
    for(var Y=constrain(round(_Y-strength),0,world.length-1);Y<constrain(round(_Y+strength),0,world.length-1);Y++){
        
        for(var X=constrain(round(_X-strength),0,world[Y].length-1);X<constrain(round(_X+strength),0,world[Y].length-1);X++){
            
            var x=X*60+xPos-300;
            var y=Y*60+yPos;
            var d=dist(x,y,_X*60+xPos-300,_Y*60+yPos);
            
            if(world[Y][X][0]===43 && world[Y][X][6]===0){
                
                world[Y][X][6]=280;
            }
            
            if(d<=strength*60-120 && random(5)>map(blastResistance[world[Y][X][0]],0,300,0,1) || d<strength*60-(blastResistance[world[Y][X][0]]*0.2) && random(1)>map(blastResistance[world[Y][X][0]],0,300,0,1) && random(1)<0.7){
                
                world[Y][X]=0;
                load(X,Y);
                
            }
        }
    }
    
    for(var i in mobs){
        
        var m=mobs[i];
        var d=dist(m.x,m.y,_X*60+xPos-300,_Y*60+yPos);
        text(d,200,200);
        if(d<=strength*60+100){
            
            m.health-=(strength*0.15+1.75)*(strength*70/d*2);
            m.damageTimer=0;
            m.runRandom=random(-m.maxSpeed,m.maxSpeed);
            m.velY=random(-4,-2.5);
        }
        
        text(m.health,m.x,m.y-50);
    }
}

var grapplingHook=function(){
    
    this.pos=new PVector(0,0);
    this.Pos=new PVector(300-xPos,270-yPos);
    this.acc=new PVector(0,0);
    this.angle=atan2(mouseY-270,mouseX-300)+180;
    this.vel=new PVector(-35*cos(this.angle),-35*sin(this.angle));
    this.v=this.acc;
    this.prePos=this.pos;
};

grapplingHook.prototype.update=function(){
    
    this.Pos.add(this.vel);
    this.pos.set(this.Pos);
    this.pos.add(xPos,yPos);
    colorMode(HSB);
    stroke(135, 0, -(sin(frameCount*0.1)*255+190)+255);
    colorMode(RGB);
    strokeWeight(3);
    line(300,270,this.pos.x,this.pos.y);
    noStroke();
    
    for(var Y=constrain(round((this.pos.y-yPos+300)*0.01665)-7,0,world.length-1);Y<constrain(round((this.pos.y-yPos+300)*0.01665)-2,0,world.length-1);Y++){
        
        for(var X=constrain(round((this.pos.x-xPos+300)*0.01665)-2,0,world[Y].length-1);X<constrain(round((this.pos.x-xPos+300)*0.01665)+3,0,world[Y].length-1);X++){
            
            var x=X*60+xPos-300;
            var y=Y*60+yPos;
            
            if(lineRectCollide(this.pos.x,this.pos.y,this.prePos.x,this.prePos.y,x,y,60,60) && collideable[world[Y][X][0]]){
                
                this.hit=true;
                this.vel.mult(0);
            }
        }
    }
    
    if(this.hit){
        
        this.playerPos=new PVector(300,270);
        this.dir=PVector.sub(this.playerPos,this.pos);
        this.dir.normalize();
        this.acc=this.dir;
        this.acc.mult(7);
        this.v.add(this.acc);
        this.v.limit(10);
        xPos+=this.v.x;
        yPos+=this.v.y;
    }
    
    this.prePos=this.pos;
};

var genWorld=function(){
    
    worldRange[1]-=60;
        
        for(var Y=0;Y<world.length;Y++){
            
            if(Y>20+seaLevel-16 && Y<40+seaLevel-16){
                
                world[Y][world[Y].length]=3;
                
            } else {
            
                world[Y][world[Y].length]=0;
            }
            
        }
        
        if(noise(xPos*0.03,seed[6]*seed[4]-seed[5]+seed[7]*seed[1])>0.567){
            
            terrainBiome=constrain(round(17*noise(xPos*0.02,avg(seed[8],seed[0],seed[5])))-5,1,5);
            
        }
        
        if(noise(xPos*0.04,seed[0]*seed[1]*seed[2]+avg(seed[3],seed[4],seed[5]-seed[6]-seed[7])-seed[8]*seed[8]-seed[9])>0.56){
            
            if(noise(xPos*0.04,seed[4]*seed[1]*seed[9]-avg(seed[5]*seed[2],seed[4]-seed[6]))>0.466668){
                
                caves.push([floor(map(noise(xPos*0.4,seed[4]*seed[3]-seed[1]+seed[8]),0,1,seaLevel,40+seaLevel-16)),round(noise(xPos*0.045,seed[4]/2*seed[5]-seed[9])*3)]);
                
            } else {
                
                caves.splice(round(noise(xPos*0.4,seed[8]-seed[2]+seed[5]*seed[7]/(1+dist(201,seed[0]*2,seed[1]/3,320))*0.1)*2),1);
            }
            
        }
        
        for(var i=0;i<caves.length;i++){
            
            if(noise(xPos*0.04,seed[4]*seed[6]-seed[0]+seed[5]-avg(30,seed[1],seed[5],seed[3]))>0.466666666666666){
                
                if(noise(xPos*0.04,seed[4]*seed[1]*seed[9]-avg(seed[5]*seed[2],seed[4]-seed[6]))>0.466666666666666){
                    
                    caves[i][0]+=round(10*noise(xPos*0.6,i*avg(sqrt(seed[4]*seed[3]/5+seed[2]),3*seed[0]*seed[1],seed[3]*seed[6])-seed[9]))-5;
                    
                } else {
                    
                    caves[i][1]+=floor(map(noise(xPos*0.6,i*dist(seed[4],seed[5]*seed[2],seed[8]*seed[0],seed[2]*seed[3])*seed[1]),0,1,-2,2));
                    
                }
            }
            
            caves[i][0]=constrain(caves[i][0],seaLevel-1,40+seaLevel-16);
            caves[i][1]=constrain(caves[i][1],3,5);
        }
        
        switch(terrainBiome){
            
            case 1:
                
                //Plains
                terrainLevel=-6;
                terrainScale=0.01;
                treeAmount=5.4;
                
            break;
            
            case 2:
                
                //Forest
                terrainLevel=-8;
                terrainScale=0.01;
                treeAmount=5;
                
            break;
            
            case 3:
                
                //Desert
                terrainLevel=-6;
                terrainScale=0.01;
                treeAmount=0;
                
            break;
            
            case 4:
                
                //Mountains
                terrainLevel=-6;
                terrainScale=0.18;
                treeAmount=5.42;
                
            break;
            
            case 5:
                
                //Ocean
                terrainLevel=-2;
                terrainScale=0.00000000000000000000000001;
                treeAmount=0;
                
            break;
        }
        
        var result=noise((worldRange[1]/100)*terrainScale*worldAmplitude,avg(seed[1],seed[4],seed[9],10));
        var wasResult=(round(result*100)-30)+terrainLevel+seaLevel-16;
        wasResult=constrain(wasResult,seaLevel-10,seaLevel+4);
        
        for(var Y=wasResult;Y<22+seaLevel-16;Y++){
            
            if(world[Y][world[0].length]!==3){
                
                switch(terrainBiome){
                    
                    case 1:
                        
                    case 2:
                        
                    case 4:
                        
                        if(Y===wasResult){
                            
                            world[wasResult][world[0].length]=1;
                            
                        }
                        
                        world[Y+1][world[0].length]=2;
                        
                    break;
                    
                    case 3:
                        
                        if(Y===wasResult){
                            
                            world[wasResult][world[0].length]=42;
                            
                        }
                        
                        world[Y+1][world[0].length]=42;
                        
                    break;
                    
                    case 5:
                        
                        if(Y>=wasResult && Y<30+seaLevel-16){
                            
                            world[wasResult][world[0].length]=32;
                        }
                        
                        world[Y+1][world[0].length]=32;
                        
                    break;
                }
            }
            
        }
        
        if(noise(xPos*0.05,seed[1]-seed[3]+seed[7])*10>=treeAmount){
            
            for(var Y=0;Y<world.length;Y++){
                
                if(world[Y][world[Y].length-4][0]===1 && world[Y-1][world[Y].length-5][0]===0 && world[Y-1][world[Y].length-3][0]===0){
                    
                    newTree(world[Y].length-4,Y-1);
                }
            }
        }
        
        if(noise(xPos*0.04,seed[4],avg(seed[6],3.14,seed[3]*2)-seed[0])>0.507 && terrainBiome===3){
            
            for(var Y=0;Y<world.length;Y++){
                
                if(world[Y][world[Y].length-4][0]===25 && world[Y-1][world[Y].length-5][0]===0 && world[Y-1][world[Y].length-3][0]===0){
                    
                    newCactus(world[Y].length-4,Y-1,floor(random(1,4)));
                }
            }
        }
        
        if(floor(random(1,17))===1){
            
            for(var Y=seaLevel-7;Y<seaLevel+7;Y++){
                
                if(world[Y+1][world[Y].length-1]===1 && world[Y][world[Y].length-1]===0){
                    
                    mobs.push(new mob(((world[0].length-1)*60+xPos-300)-xPos,(Y*60+yPos)-yPos,mobTypes[floor(random(mobTypes.length))]));
                    
                }
                
            }
            
        }
        
        for(var i=0;i<caves.length;i++){
            
            for(var j=0;j<caves[i][1];j++){
            
                if(world[caves[i][0]+j][world[caves[i][0]+j].length-1]!==32 && genCaves){
                    world[caves[i][0]+j][world[caves[i][0]+j].length-1]=0;
                }
            }
        }
        
        if(random(1)<0.02){
            
            newVillage(world[0].length-7,wasResult-5);
        }
        
        loadWorld(true,world[0].length-1,false,world[0].length-10,terrainBiome);
        
};

var drawParticles=function(x,y,type,timer){
    
    translate(x,y);
    
    switch(type){
        
        case 'crit_hit':
            
            stroke(0);
            strokeWeight(0.9);
            fill(237, 207, 147);
            beginShape();
            vertex(-10,-10);
            vertex(0,-5);
            vertex(+10,-10);
            vertex(+5,0);
            vertex(+10,+10);
            vertex(0,+5);
            vertex(-10,+10);
            vertex(-5,0);
            endShape(CLOSE);
            noStroke();
            fill(153, 123, 83);
            beginShape();
            vertex(-7,-7);
            vertex(0,-2);
            vertex(+7,-7);
            vertex(+2,0);
            vertex(+7,+7);
            vertex(0,+2);
            vertex(-7,+7);
            vertex(-2,0);
            endShape(CLOSE);
            
        break;
        
        case 'potion_cloud':
            
            for(var i=0;i<10;i++){
                
                pushMatrix();
                rotate(i*40);
                rect(i*1.1,0,5,5);
                popMatrix();
            }
            
        break;
        
        case 'ender_dust':
            
            fill(242, 0, 255);
            rect(0,0,10,10);
            rect(7,7,5,5);
            rect(7,-7,5,5);
            rect(-7,7,5,5);
            rect(-7,-7,5,5);
            
        break;
        
        case 'large_explosion':
            
            fill(random(175,255));
            ellipse(0,0,40+timer*30,40+timer*30);
            
        break;
    }
    
    resetMatrix();
    
};

var particle=function(x,y,type,angle,velX,velY,speed,color){
    
    this.speed=speed;
    this.color=color;
    
    switch(type){
        
        case 'crit_hit':
            
            this.grav=new PVector(0,0.1);
            this.lifeSpan=20;
            
        break;
        
        case 'potion_cloud':
            
            this.grav=new PVector(0,-0.035);
            this.lifeSpan=70;
            
        break;
        
        case 'ender_dust':
            
            this.grav=new PVector(0,-0.035);
            this.lifeSpan=95;
            
        break;
        
        case 'large_explosion':
            
            this.grav=new PVector(0,0);
            this.lifeSpan=7;
            
        break;
        
    }
    
    this.pos=new PVector(0,0);
    this.Pos=new PVector(x,y);
    this.type=type;
    this.lifeTime=0;
    
    if(angle && speed){
        
        this.vel=new PVector(this.speed*cos(angle),-this.speed*sin(angle));
        
    } else {
        
        this.vel=new PVector(velX,velY);
    }
};

particle.prototype.update=function(){
    
    this.vel.add(this.grav);
    this.Pos.add(this.vel);
    this.pos.set(this.Pos);
    this.pos.add(xPos,yPos);
    this.lifeTime++;
    fill(this.color);
    drawParticles(this.pos.x,this.pos.y,this.type,this.lifeTime);
    
    if(this.lifeTime>this.lifeSpan){
        
        for(var p in particles){
            
            if(particles[p]===this){
                
                particles.splice(p,1);
            }
        }
    }
    
};

var emitParticle=function(x,y,type,angle,velX,velY,speed,color){
    
    particles.push(new particle(x,y,type,angle,velX,velY,speed,color));
    
};

var drawProjectiles=function(x,y,type){
    
    switch(type){
        
        case 'arrow':
            
            fill(200);
            triangle(x-3,y+30,x-3,y+50,x-10,y+60);
            triangle(x+3,y+30,x+3,y+50,x+10,y+60);
            fill(245);
            triangle(x-10,y+10,x+10,y+10,x,y-10);
            fill(133, 101, 19);
            rect(x,y+30,7,40);
            
        break; 
        
        case 'ender_pearl':
            
            fill(34, 122, 82);
            ellipse(x,y,30,30);
            fill(13, 89, 41);
            ellipse(x,y,20,20);
            fill(1, 38, 12);
            ellipse(x,y,10,10);
            
        break;
    }
    
    
};

var projectile=function(x,y,type,angle,speed,damage){
    
    this.pos=new PVector(0,0);
    this.Pos=new PVector(x,y);
    this.vel=new PVector(0.07*(mouseX-300)*speed,(mouseY-300)*0.1*speed);
    this.grav=new PVector(0,0.2);
    this.type=type;
    this.damage=damage;
    
    if(angle){
        
        this.vel=new PVector(speed*cos(angle),-speed*sin(angle));
    }
    
    this.prePos=this.pos;
    
};

projectile.prototype.update=function(){
    
    this.vel.add(this.grav);
    this.Pos.add(this.vel);
    this.pos.set(this.Pos);
    this.pos.add(xPos,yPos);
    translate(this.pos.x,this.pos.y);
    rotate(atan2(this.vel.y,this.vel.x)+90);
    drawProjectiles(0,0,this.type);
    resetMatrix();
    
    if(this.pos.x-xPos>worldRange[1]+600){
        
        genWorld();
    }
    
    for(var Y=constrain(round((this.pos.y-yPos+300)*0.01665)-7,0,world.length-1);Y<constrain(round((this.pos.y-yPos+300)*0.01665)-2,0,world.length-1);Y++){
        
        for(var X=constrain(round((this.pos.x-xPos+300)*0.01665)-2,0,world[Y].length-1);X<constrain(round((this.pos.x-xPos+300)*0.01665)+3,0,world[Y].length-1);X++){
            
            var x=X*60+xPos-300;
            var y=Y*60+yPos;
            
            if(lineRectCollide(this.pos.x,this.pos.y,this.prePos.x,this.prePos.y,x,y,60,60) && collideable[world[Y][X][0]]){
                
                this.hit=true;
            }
        }
    }
    
    switch(this.type){
        
        case 'arrow':
            
            if((frameCount/7)%1===0){
                
                emitParticle(this.pos.x-xPos,this.pos.y-yPos,'crit_hit',undefined,random(-3,3),random(-3.5,0.3));
            }
            
        break;
        
        case 'ender_pearl':
            
            if((frameCount/15)%1===0){
                
                emitParticle(this.pos.x-xPos,this.pos.y-yPos,'ender_dust',undefined,random(-3,3),random(-3.5,0.3));
            }
            
        break;
    }
    
    if(this.hit){
        
        this.vel.set(0);
        
        if(this.type==='ender_pearl'){
            
            xPos-=this.pos.x-300;
            yPos-=this.pos.y-300;
        }
        
    }
    
    if(dist(this.pos.x,this.pos.y,300,300)>=9000 || this.hit){
        
        for(var i in projectiles){
            
            if(projectiles[i]===this){
                
                projectiles.splice(i,1);
            }
        }
    }
    
    this.prePos=this.pos;
    
};

var render3D=function(id,X,Y,x,y){
    
    switch(world[Y][X][0]){
        
        case 0:
            
            var fill1=color(0,0,0,0);
            var fill2=color(0,0,0,0);
            var fill3=color(0,0,0,0);
            var fill4=color(0,0,0,0);
            
        break;
        
        case 1:
            
            var fill1=color(0,220,0);
            var fill2=color(145, 86, 9);
            var fill3=color(145, 86, 9);
            var fill4=color(145, 86, 9);
            
        break;
        
        case 2:
            
            var fill1=color(145, 86, 9);
            var fill2=color(145, 86, 9);
            var fill3=color(145, 86, 9);
            var fill4=color(145, 86, 9);
            
        break;
        
        case 3:
            
        case 8:
            
        case 9:
            
        case 10:
            
        case 11:
            
        case 12:
            
        case 13:
            
            var fill1=color(162, 161, 168);
            var fill2=color(162, 161, 168);
            var fill3=color(162, 161, 168);
            var fill4=color(162, 161, 168);
            
        break;
        
        case 4:
            
            var fill1=color(122, 86, 36);
            var fill2=color(122, 86, 36);
            var fill3=color(122, 86, 36);
            var fill4=color(122, 86, 36);
            
        break;
        
        case 5:
            
            var fill1=color(15, 214, 35);
            var fill2=color(15, 214, 35);
            var fill3=color(15, 214, 35);
            var fill4=color(15, 214, 35);
            
        break;
        
        case 6:
            
        case 21:
            
            var fill1=color(245, 207, 93);
            var fill2=color(245, 207, 93);
            var fill3=color(245, 207, 93);
            var fill4=color(245, 207, 93);
            
        break;
        
        case 7:
            
            var fill1=color(230);
            var fill2=color(230);
            var fill3=color(230);
            var fill4=color(230);
            
        break;
        
        case 16:
            
            var fill1=color(230,0,0);
            var fill2=color(230,0,0);
            var fill3=color(230,0,0);
            var fill4=color(230,0,0);
            
        break;
        
        case 24:
            
            var fill1=color(85);
            var fill2=color(85);
            var fill3=color(85);
            var fill4=color(85);
            
        break;
            
        case 25:
            
        case 42:
            
            var fill1=color(245, 229, 157);
            var fill2=color(245, 229, 157);
            var fill3=color(245, 229, 157);
            var fill4=color(245, 229, 157);
            
        break;
        
        case 27:
            
            var fill1=color(0, 158, 32);
            var fill2=color(0, 158, 32);
            var fill3=color(0, 158, 32);
            var fill4=color(0, 158, 32);
            
        break;
        
        case 31:
            
            var fill1=color(140, 139, 136);
            var fill2=color(140, 139, 136);
            var fill3=color(140, 139, 136);
            var fill4=color(140, 139, 136);
            
        break;
        
        case 32:
            
            var fill1=color(14, 136, 242);
            var fill2=color(14, 136, 242);
            var fill3=color(14, 136, 242);
            var fill4=color(14, 136, 242);
            
        break;
        
        case 33:
            
            var fill1=color(175);
            var fill2=color(175);
            var fill3=color(175);
            var fill4=color(175);
            
        break;
        
        case 34:
            
            var fill1=color(242, 187, 58);
            var fill2=color(242, 187, 58);
            var fill3=color(242, 187, 58);
            var fill4=color(242, 187, 58);
            
        break;
        
    }
    
    stroke(0);
    strokeWeight(0.3);
    var tX=x*0.9;            
    var tY=y*0.9-10;
    fill(fill1);
    
    if(tY<y-30 && world[Y-1][X][0]===0 && world[Y][X][0]!==0 && world[Y][X][0]!==14 && world[Y][X][0]!==15){
        
        quad(x-30,y-30,x+30,y-30,tX+60,tY,tX,tY);
        fill(0,0,0,(-world[Y][X][12]+15)*13);
        quad(x-30,y-30,x+30,y-30,tX+60,tY,tX,tY);
    }
    
    fill(fill2);
    
    if(x>300 && world[Y][X-1][0]===0 && world[Y][X][0]!==0 && world[Y][X][0]!==14 && world[Y][X][0]!==15 && world[Y][X][0]!==20){
        
        quad(x-30,y-30,x-30,y+30,tX,tY+60,tX,tY);
        
        if(world[Y][X][0]===1){
            
            fill(fill1);
            quad(x-30,y-30,x-30,y-20,tX,tY+10,tX,tY);
            
        }
        
        fill(0,0,0,(-world[Y][X][12]+15)*13);
        quad(x-30,y-30,x-30,y+30,tX,tY+60,tX,tY);
    }
    
    fill(fill3);
    
    if(x<300 && world[Y][X+1][0]===0 && world[Y][X][0]!==0 && world[Y][X][0]!==14 && world[Y][X][0]!==15 && world[Y][X][0]!==20){
        
        quad(x+30,y-30,x+30,y+30,tX+60,tY+60,tX+60,tY);
        
        if(world[Y][X][0]===1){
            
            fill(fill1);
            quad(x+30,y-30,x+30,y-20,tX+60,tY+10,tX+60,tY);
        }
        
        fill(0,0,0,(-world[Y][X][12]+15)*13);
        quad(x+30,y-30,x+30,y+30,tX+60,tY+60,tX+60,tY);
    }
    
    fill(fill4);
    
    if(tY>y-30 && world[Y+1][X][0]===0 && world[Y][X][0]!==0 && world[Y][X][0]!==14 && world[Y][X][0]!==15 && world[Y][X][0]!==20){
        
        quad(x-30,y+30,x+30,y+30,tX+60,tY+60,tX,tY+60);
        fill(0,0,0,(-world[Y][X][12]+15)*13);
        quad(x-30,y+30,x+30,y+30,tX+60,tY+60,tX,tY+60);
    }
    
    noStroke();
    
};

var fragmentImg=function(x,y,dur,oDur){
    
    var og=oDur;
    var increment=(og/6);
    stroke(0);
    strokeWeight(3);
    
    if(dur<increment){
        
        line(x+10,y-10,x+11,y-1);
        line(x+10,y-10,x,y-17);
        line(x-15,y+16,x-20,y+29);
        line(x+9,y+13,x+29,y+25);
        
    }
    
    if(dur<increment*2){
        
        line(x+10,y+15,x+6,y+30);
        line(x+16,y-2,x+30,y-11);
        line(x-2,y-20,x+8,y-28);
        line(x-7,y-15,x-18,y-29);
        line(x-6,y-6,x-29,y-4);
    }
    
    if(dur<increment*3){
        
        line(x,y,x+10,y+15);
        line(x-16,y+17,x-28,y+15);
        line(x-8,y-10,x-2,y-20);
        line(x+20,y-1,x+29,y+6);
    
    }
    
    if(dur<increment*4){
        
        line(x-5,y+10,x-16,y+17);
        line(x+6,y-2,x+20,y-1);
        line(x-6,y-4,x-8,y-10);
        
    }
    
    if(dur<increment*5){
        
        line(x,y,x-5,y+10);
        line(x,y,x+6,y-2);
        line(x,y,x-6,y-4);
        
    }
    
    noStroke();
    
};

var updateBlockCollision=function(X,Y,x,y){
    
    floored=false;
    
    if(playerX>x-50 && playerX<x && playerY>y-50 && playerY<y+80 && velX>0 || playerX<x+50 && playerX>x && playerY>y-50 && playerY<y+80 && velX<0){
        
        if(world[Y][X][0]!==32){
            
            velX=0;
            
        } else {
            
            velX*=0.8;
        }
        
    }
    
    if(playerY>y-80 && playerY<y && playerX>x-30 && playerX<x+30 && velY>0 && !floored){
        
        if(world[Y][X][0]!==32){
            
            velY=-0.2;
            floored=true;
            
        } else {
            
            velY=1;
            floored=true;
        }
        
    }
    
    if(playerY<y+90 && playerY>y && playerX>x-30 && playerX<x+30 && velY<0 && world[Y][X][0]!==32){
        
        velY=0;
    }
    
    if(keys[DOWN] && world[Y][X][0]===32 || keys[83] && world[Y][X][0]===32){
        
        velY=3;
        
    }
    
    if(keys[UP] || keys[87]){
    
        if(floored || grappling.hit){
            
            velY=-5.5;
            walkSpeed*=1.5;
            floored=false;
        }
        
        if(300>x-30 && 300<x+30 && 300>y-80 && 300<y+30 && world[Y][X][0]===32){
            
            velY=-2.5;
            floored=false;
        }
    }
    
};

var renderBlocks=function(X,Y,x,y){
    
    if(X!==0 && X!==world[Y].length-1 && Y!==0 && Y!==world.length-1){
        
        if(world[Y][X-1][0]!==14 && world[Y][X+1][0]!==14 && world[Y-1][X][0]!==14){
            
            world[Y][X][5]=0;
            
        }
    }
    
    if(world[Y][X][6]===undefined){
        
        world[Y][X][6]=0;
        
    } else if(world[Y][X][0]!==33 && world[Y][X][0]!==43){
    
        world[Y][X][6]++;
        
    } else if(world[Y][X][0]===33){
        
        runFurnaces(X,Y);
    }
    
    switch(world[Y][X][0]){
        
        case 1:
            
            fill(145, 86, 9);
            rect(x,y,60,60);
            fill(0,220,0);
            rect(x,y-25,60,10);
            
            
            if(world[Y-1][X][0]!==0 && floor(random(1,randomTickSpeed+200))===1){
                
                world[Y][X]=[2,35,'shovel',undefined,false,0];
            }
            
        break;
        
        case 2:
            
            fill(145, 86, 9);
            rect(x,y,60,60);
            
        break;
        
        case 3:
            
            fill(162, 161, 168);
            rect(x,y,60,60);
            
        break;
        
        case 4:
            
            fill(102, 66, 16);
            rect(x,y,60,60);
            fill(138, 76, 25);
            rect(x-20,y-10,5,40);
            rect(x+11,y+20,5,20);
            rect(x+27,y+5,5,50);
            rect(x-4,y-10,5,20);
            
        break;
        
        case 5:
            
            if(advandedTextures){
                
            var __x=0;
            var __y=0;
            
            for(var _x=-25;_x<26;_x+=10){
                
                __x++;
                
                for(var _y=-25;_y<26;_y+=10){
                    
                    __y++;
                    
                    var _n=100*noise(__x*0.3,__y*0.3,((x-xPos)+(y-yPos)+(frameCount*0.001))+textureReload);
                    fill(0,_n+160,0);
                    rect(_x+x,_y+y,10,10);
                }
            }
            
            } else {
                
                fill(15, 214, 35);
                rect(x,y,60,60);
            }
            
        break;
        
        case 6:
            
            fill(245, 207, 93);
            rect(x,y,60,60);
            fill(230, 164, 51);
            rect(x,y-15,60,5);
            rect(x,y,60,5);
            rect(x,y+15,60,5);
            rect(x,y+28,60,5);
            rect(x-20,y-22,5,16);
            rect(x+16,y-5,5,15);
            rect(x-5,y+22,5,15);
            
        break;
        
        case 7:
            
            fill(230);
            rect(x,y,60,60);
            fill(220);
            rect(x+10,y+10,10,10);
            rect(x+-25,y+-16,10,10);
            rect(x+-17,y+25,10,10);
            rect(x+25,y+-25,10,10);
            rect(x+-17,y+5,10,10);
            rect(x+10,y+-9,10,10);
            rect(x+25,y+25,10,10);
            fill(226);
            rect(x+-25,y+-6,10,10);
            rect(x+10,y+0,10,10);
            rect(x+-7,y+-25,10,10);
            
        break;
        
        case 8:
            
            fill(162, 161, 168);
            rect(x,y,60,60);
            fill(242, 234, 164);
            ellipse(x+-12,y+13,20,15);
            ellipse(x+-2,y+-15,5,10);
            ellipse(x+17,y+-3,12,18);
            
        break;
        
        case 9:
            
            fill(162, 161, 168);
            rect(x,y,60,60);
            fill(100);
            ellipse(x+-12,y+13,20,15);
            ellipse(x+-2,y+-15,5,10);
            ellipse(x+17,y+-3,12,18);
            
        break;
        
        case 10:
            
            fill(162, 161, 168);
            rect(x,y,60,60);
            fill(255,255,0);
            ellipse(x+-12,y+13,20,15);
            ellipse(x+-2,y+-15,5,10);
            ellipse(x+17,y+-3,12,18);
            
        break;
        
        case 11:
            
            fill(162, 161, 168);
            rect(x,y,60,60);
            fill(230, 24, 14);
            ellipse(x+-12,y+13,20,15);
            ellipse(x+-2,y+-15,5,10);
            ellipse(x+17,y+-3,12,18);
            
        break;
        
        case 12:
            
            fill(162, 161, 168);
            rect(x,y,60,60);
            fill(67, 81, 232);
            ellipse(x+-12,y+13,20,15);
            ellipse(x+-2,y+-15,5,10);
            ellipse(x+17,y+-3,12,18);
            
        break;
        
        case 13:
            
            fill(162, 161, 168);
            rect(x,y,60,60);
            fill(130, 247, 255);
            ellipse(x+-12,y+13,20,15);
            ellipse(x+-2,y+-15,5,10);
            ellipse(x+17,y+-3,12,18);
            
        break;
        
        case 14:
            
            updateRedstoneDust(X,Y,x,y);
            
            if(world[Y][X][5]>0 && world[Y][X][5]<16){
                
                fill(-world[Y][X][5]+255,world[Y][X][5]*15-70,0);
                
            } else {
                
                fill(200, 0, 0);
            }
            
            rect(x,y+25,60,10);
            
            switch(world[Y][X][3]){
                
                case 'right':
                    
                    rect(x+25,y-10,10,60);
                    
                break;
                
                case 'left':
                    
                    rect(x-25,y-10,10,60);
                    
                break;
                
                case 'both':
                    
                    rect(x+25,y-10,10,60);
                    rect(x-25,y-10,10,60);
                    
                break;
                
            }
            
        break;
        
        case 15:
            
            updateRedstoneTorch(X,Y,x,y);
            
            switch(world[Y][X][5]){
                
                default:
                    
                    fill(255,150,0);
                    stroke(255,50,0);
                    strokeWeight(5);
                    rect(x-0.55,y-13,10,10);
                    
                break;
                
                case 0:
                    
                    fill(180,0,0);
                    rect(x,y-11,10,13);
                    
                break;
            }
            
            noStroke();
            fill(189, 141, 73);
            rect(x,y+13.5,10,39);
            
        break;
        
        case 16:
            
            updateRedstoneBlock(X,Y,x,y);
            fill(255, 0, 0);
            rect(x,y,60,60);
            fill(220,0,0);
            rect(x,y,40,40);
            fill(200,0,0);
            rect(x,y,20,20);
            
        break;
        
        case 20:
            
            fill(200);
            rect(x,y+25,60,12);
            
            switch(world[Y][X][3]){
                
                case 'left':
                    
                    fill(189, 141, 73);
                    rect(x+5,y+9,8,20);
                    rect(x+20,y+9,8,20);
                    fill(200,0,0);
                    
                    if(world[Y][X][5]>0){
                        
                        fill(255,50,0);
                        
                    }
                        
                    rect(x+5,y+2,8,8);
                    rect(x+20,y+2,8,8);
                    
                break;
                
                case 'right':
                    
                    fill(189, 141, 73);
                    rect(x-5,y+9,8,20);
                    rect(x-20,y+9,8,20);
                    fill(200,0,0);
                    
                    if(world[Y][X][5]>0){
                        
                        fill(255,50,0);
                        
                    }
                        
                    rect(x-5,y+2,8,8);
                    rect(x-20,y+2,8,8);
                    
                break;
                
            }
            
            updateRepeater(X,Y,x,y);
            
        break;
        
        case 21:
            
            fill(232, 182, 30);
            rect(x,y,60,60);
            fill(245, 158, 59);
            rect(x,y-24,60,10);
            stroke(148, 113, 33,200);
            strokeWeight(3);
            line(x-10,y-28,x-10,y+28);
            line(x-20,y-28,x-20,y+28);
            line(x+10,y-28,x+10,y+28);
            line(x+20,y-28,x+20,y+28);
            line(x,y-28,x,y+28);
            noStroke();
            fill(156, 94, 19);
            rect(x-18,y+10,7,25);
            rect(x+10,y+7,8,30);
            fill(210);
            rect(x-18,y,10,6);
            rect(x+10,y-7,13,10);
            
            if(mouseClicked && mouseButton===RIGHT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17){
                
                gamePage='craftingTable';
            }
            
        break;
        
        case 23:
            
            fill(150);
            rect(x,y,60,60);
            noFill();
            stroke(100);
            strokeWeight(6);
            arc(x+28,y+8,20,20,90,270);
            arc(x+4,y-28,35,20,0,180);
            arc(x-28,y+33,30,30,-90,-20);
            arc(x,y,45,45,150,250);
            arc(x-1,y+5,39,30,10,170);
            line(x-28,y-2,x-25,y-2);
            line(x+22,y+27,x+22,y+16);
            line(x+20,y,x+20,y-20);
            noStroke();
            
        break;
        
        case 24:
            
            fill(87, 85, 87);
            rect(x,y,60,60);
            fill(0);
            rect(x+17,y+5,8,8);
            rect(x-17,y-10,8,8);
            rect(x+5,y-20,8,8);
            rect(x-7,y+20,8,8);
            fill(120);
            rect(x-15,y+20,8,8);
            rect(x-15,y+20,8,8);
            rect(x-17,y-18,8,8);
            rect(x+13,y-12,8,8);
            rect(x-15,y+20,8,8);
            fill(160);
            rect(x+10,y+5,8,8);
            rect(x-15,y+12,8,8);
            rect(x-3,y-20,8,8);
            rect(x+10,y+5,8,8);
            
        break;
        
        case 25:
            
            fill(245, 229, 157);
            rect(x,y,60,60);
            fill(217, 203, 143);
            rect(x+17,y+5,8,8);
            rect(x-17,y-10,8,8);
            rect(x+5,y-20,8,8);
            rect(x-7,y+20,8,8);
            fill(247, 224, 123);
            rect(x-15,y+20,8,8);
            rect(x-15,y+20,8,8);
            rect(x-17,y-18,8,8);
            rect(x+13,y-12,8,8);
            rect(x-15,y+20,8,8);
            fill(232, 219, 178);
            rect(x+10,y+5,8,8);
            rect(x-15,y+12,8,8);
            rect(x-3,y-20,8,8);
            rect(x+10,y+5,8,8);
            
            if(world[Y+1][X][0]===0 && world[Y][X][6]>3 && !world[Y][X][9]){
                
                world[Y][X][6]=undefined;
                world[Y][X]=[0];
                world[Y+1][X]=[25,35,'shovel',undefined,false,0];
                
            }
            
        break;
        
        case 27:
            
            fill(0, 158, 32);
            rect(x,y,60,60);
            fill(16, 61, 9);
            rect(x-5,y-20,8,8);
            rect(x+6,y+20,8,8);
            rect(x-20,y+5,8,8);
            rect(x+20,y-2,8,8);
            
            if(world[Y+1][X][0]===25 && world[Y][X-1][0]===0 && world[Y][X+1][0]===0 ||  world[Y+1][X][0]===27 && world[Y][X-1][0]===0 && world[Y][X+1][0]===0){
                
            } else {
                
                world[Y][X]=[0];
                items.push(new item(x-xPos,y-yPos,27,'dropped'));
            }
            
        break;
        
        case 30:
            
            beginShape();
            
            for(var i=-30;i<30;i+=6){
                
                var fireNoise=noise(i,(x-xPos)+(y-yPos)+fireAnimation*0.01+textureReload)*100;
                fill(255,fireNoise-y,0);
                curveVertex(i+x,fireNoise+y-70);
            }
            curveVertex(x+30,y+15);
            curveVertex(x+25,y+30);
            
            curveVertex(x-25,y+30);
            curveVertex(x-30,y+15);
            endShape(CLOSE);
            
            translate(x,y+5);
            scale(0.6,0.5);
            beginShape();
            
            for(var i=-30;i<31;i+=6){
                
                var fireNoise=noise(i,(x-xPos)+(y-yPos)+fireAnimation*0.01+textureReload)*100;
                fill(255,200,0);
                curveVertex(i,fireNoise-70);
            }
            
            curveVertex(0+30,0+30);
            curveVertex(0-30,0+30);
            endShape(CLOSE);
            resetMatrix();
            
            if(world[Y][X-1][4] && floor(random(1,randomTickSpeed-150))===1){
                
                world[Y][X-1]=30;
                load(X-1,Y);
            }
            
            if(world[Y][X+1][4] && floor(random(1,randomTickSpeed-150))===1){
                
                world[Y][X+1]=30;
                load(X+1,Y);
                
            }
            
            if(world[Y-1][X][4] && floor(random(1,randomTickSpeed-150))===1){
                
                world[Y-1][X]=30;
                load(X,Y-1);
            }
            
            if(world[Y+1][X][4] && floor(random(1,randomTickSpeed-150))===1){
                
                world[Y+1][X]=30;
                loadWorld(X,Y+1);
            }
            
            if(floor(random(1,randomTickSpeed+700))===1 || world[Y+1][X]===0){
                
                world[Y][X]=0;
                load(X,Y);
            }
            
        break;
        
        case 31:
            
            fill(140, 139, 136);
            rect(x,y,60,60);
            fill(166, 165, 163);
            rect(x+17,y+5,8,8);
            rect(x-17,y-10,8,8);
            rect(x+5,y-20,8,8);
            rect(x-7,y+20,8,8);
            fill(112, 107, 91);
            rect(x-15,y+20,8,8);
            rect(x-15,y+20,8,8);
            rect(x-17,y-18,8,8);
            rect(x+13,y-12,8,8);
            rect(x-15,y+20,8,8);
            fill(171, 167, 152);
            rect(x+10,y+5,8,8);
            rect(x-15,y+12,8,8);
            rect(x-3,y-20,8,8);
            rect(x+10,y+5,8,8);
            
            if(world[Y+1][X][0]===0 && world[Y][X][6]>3){
                
                world[Y][X][6]=undefined;
                world[Y][X]=[0];
                world[Y+1][X]=[31,150,'shovel',undefined,false,0];
            }
            
        break;
        
        case 32:
            
            if(advandedTextures){
                
            var __x=0;
            var __y=0;
            
            for(var _x=-25;_x<26;_x+=10){
                
                __x++;
                
                for(var _y=-25;_y<26;_y+=10){
                    
                    __y++;
                    
                    var _n=170+130*noise(__x*0.3,__y*0.3,((x-xPos)+(y-yPos)+(frameCount*0.02))+textureReload);
                    fill(10,150,_n);
                    rect(_x+x,_y+y,10,10);
                }
            }
            
            } else {
                
                fill(14, 136, 242);
                rect(x,y,60,60);
            }
            
            if(world[Y][X-1][0]===0 && world[Y+1][X][0]!==0 && world[Y+1][X][0]!==32 && world[Y][X][6]>25){
                
                world[Y][X-1]=32;
                load(X-1,Y);
                world[Y][X][6]=0;
            }
            
            if(world[Y][X+1][0]===0 && world[Y+1][X][0]!==0 && world[Y+1][X][0]!==32 && world[Y][X][6]>25){
                
                world[Y][X+1]=32;
                load(X+1,Y);
                world[Y][X][6]=0;
            }
            
            if(world[Y+1][X][0]===0 && world[Y][X][6]>25){
                
                world[Y+1][X]=32;
                load(X,Y+1);
            }
            
        break;
        
        case 33:
            
            fill(120);
            rect(x,y,60,60);
            fill(175);
            rect(x,y,52,52);
            fill(90);
            
            if(world[Y][X][6]>0){
                
                fill(255,150,0);
            }
            
            rect(x,y+7,25,10);
            rect(x,y+15,35,12);
            fill(90);
            rect(x,y-10,30,12);
            rect(x,y-15,22,12);
            
            if(mouseClicked && mouseButton===RIGHT && mouseX>x-30 && mouseX<x+30 && mouseY>y-30 && mouseY<y+30){
                
                gamePage='furnace';
                currentFurnace=[X,Y];
                
            }
            
        break;
        
        case 34:
            
            fill(50);
            rect(x,y,60,60);
            fill(242, 187, 58);
            rect(x,y,52,52);
            fill(50);
            rect(x,y-10,55,5);
            fill(200);
            rect(x,y-6,7.5,12.5);
            
            if(mouseClicked && mouseButton===RIGHT && mouseX>x-30 && mouseX<x+30 && mouseY>y-30 && mouseY<y+30){
                
                gamePage='chest';
                currentChest=[X,Y];
                
            }
            
        break;
        
        case 42:
            
            fill(245, 229, 157);
            rect(x,y,60,60);
            fill(217, 203, 143);
            rect(x+17,y+5,8,8);
            rect(x-17,y-10,8,8);
            rect(x+5,y-20,8,8);
            rect(x-7,y+20,8,8);
            fill(247, 224, 123);
            rect(x-15,y+20,8,8);
            rect(x-15,y+20,8,8);
            rect(x-17,y-18,8,8);
            rect(x+13,y-12,8,8);
            rect(x-15,y+20,8,8);
            fill(232, 219, 178);
            rect(x+10,y+5,8,8);
            rect(x-15,y+12,8,8);
            rect(x-3,y-20,8,8);
            rect(x+10,y+5,8,8);
            
            
            
            if(world[Y][X][6]>75){
                
                if(world[Y-1][X][0]!==world[Y][X][13][0] || world[Y+1][X][0]!==world[Y][X][13][1] || world[Y][X-1][0]!==world[Y][X][13][2] || world[Y][X+1][0]!==world[Y][X][13][3]){
                    
                    world[Y][X]=25;
                    load(X,Y);
                    
                }
                
            }
            
            world[Y][X][13]=[world[Y-1][X][0],world[Y+1][X][0],world[Y][X-1][0],world[Y][X+1][0]];
            
        break;
        
        case 43:
            
            fill(255, 30, 0);
            
            if(world[Y][X-1][5] || world[Y][X+1][5] || world[Y-1][X][5] || world[Y+1][X][5] || world[Y][X][5]){
                
                if(world[Y][X][6]===0){
                    
                    world[Y][X][6]=1;
                }
            }
            
            if(sin(world[Y][X][6]*4)<=0.5 && world[Y][X][6]!==0){
                
                fill(255);
            }
            
            rect(x,y,60,60);
            fill(255);
            rect(x,y,60,20);
            
            if(world[Y][X][6]!==0){
                
                world[Y][X][6]++;
            }
            
            if(world[Y][X][6]>300){
                
                world[Y][X]=0;
                load(X,Y);
                explosion(X,Y,4);
            }
            
        break;
    }
    
    if(lightSources[world[Y][X][0]]){
        
        world[Y][X][12]=lightSources[world[Y][X][0]];
        
    } else {
        
        world[Y][X][12]=0;
    }
    
    if(sin(frameCount*0.1)*255+190>170  && !solidBlocks[world[Y-1][X][0]] && Y<seaLevel+3){
        
        world[Y][X][12]=14;
    }
    
    world[Y][X][12]=constrain(max(max(max(world[Y-1][X][12]-1,world[Y+1][X][12]-1),max(world[Y][X-1][12]-1,world[Y][X+1][12]-1)),world[Y][X][12]),0,15);
    
    if(world[Y][X][0]!==0){
        
        fill(0,0,0,(-world[Y][X][12]+15)*13);
        rect(x,y,60,60);
    }
    
    if(world[Y][X][0]!==30){
        
        render3D(world[Y][X][0],X,Y,x,y);
    }
};

var returnDrops=function(X,Y,x,y,id){
    
    switch(id){
        
        default:
            
            items.push(new item(x-xPos,y-yPos,id,'dropped'));
            
        break;
        
        case 5:
            
        case 30:
            
        case 32:
            
            
        break;
        
        case 11:
            
        case 12:
            
            for(var i=0;i<floor(random(3,7));i++){
                
                if(id===11){
                    
                items.push(new item(x-xPos,y-yPos,14,'dropped'));
                
                } else {
                    
                    items.push(new item(x-xPos,y-yPos,18,'dropped'));
                }
            }
            
        break;
        
        case 9:
            
            items.push(new item(x-xPos,y-yPos,17,'dropped'));
            
        break;
            
        case 13:
            
            items.push(new item(x-xPos,y-yPos,id+6,'dropped'));
            
        break;
        
        case 42:
            
            items.push(new item(x-xPos,y-yPos,25,'dropped'));
            
        break;
        
    }
    
    
};

var updateRedstoneDust=function(X,Y,x,y){
    
    if(world[Y-1][X+1][0]===14 && world[Y-1][X-1][0]!==14 && world[Y-1][X][0]===0){
        
        world[Y][X][3]='right';
     
    } else if(world[Y-1][X-1][0]===14 && world[Y-1][X+1][0]!==14 && world[Y-1][X][0]===0){
        
        world[Y][X][3]='left';
        
    } else if(world[Y-1][X+1][0]===14 && world[Y-1][X-1][0]===14 && world[Y-1][X][0]===0){
        
        world[Y][X][3]='both';
        
    } else {
        
        world[Y][X][3]='sideways';
        
    }
    
    world[Y][X][5]=0;
    
    switch(world[Y][X][3]){
        
        case 'sideways':
            
            if(solidBlocks[world[Y][X-1][0]] && world[Y][X-1][11]==='strong' || world[Y][X-1][0]===15){
                
                world[Y][X][5]=max(world[Y][X][5],world[Y][X-1][5]);
            } else if(solidBlocks[world[Y][X+1][0]] && world[Y][X+1][11]==='strong' || world[Y][X+1][0]===15){
                
                world[Y][X][5]=max(world[Y][X][5],world[Y][X+1][5]);
            } else if(world[Y][X-1][0]===14 && world[Y][X+1][0]!==14){
                
                world[Y][X][5]=max(world[Y][X-1][5]-1,world[Y][X][5]);
                
            } else if(world[Y][X+1][0]===14 && world[Y][X-1][0]!==14){
                world[Y][X][5]=max(world[Y][X+1][5]-1,world[Y][X][5]);
                
            } else if(world[Y][X-1][0]===14 && world[Y][X+1][0]===14){
                world[Y][X][5]=max(world[Y][X-1][5]-1,world[Y][X+1][5]-1);
            }
            
            if(world[Y+1][X+1][0]===14){
                
                world[Y][X][5]=max(world[Y][X][5],world[Y+1][X+1][5]-1);
            }
            
            if(world[Y+1][X-1][0]===14){
                
                world[Y][X][5]=max(world[Y][X][5],world[Y+1][X-1][5]-1);
            }
            
        break;
        
        case 'left':
            
            world[Y][X][5]=max(world[Y-1][X-1][5]-1,world[Y][X][5]);
            
            if(world[Y+1][X+1][0]===14){
                
                world[Y][X][5]=max(world[Y+1][X+1][5]-1,world[Y][X][5]);
            }
            
            if(solidBlocks[world[Y][X+1][0]] || world[Y][X+1][0]===14 || world[Y][X+1][0]===15 || world[Y][X+1][0]===16 || world[Y][X+1][0]===20){
                
                world[Y][X][5]=max(world[Y][X][5],world[Y][X+1][5]-1);
            }
            
        break;
        
        case 'right':
            
            world[Y][X][5]=max(world[Y-1][X+1][5]-1,world[Y][X][5]);
            
            if(world[Y+1][X-1][0]===14){
                
                world[Y][X][5]=max(world[Y+1][X-1][5]-1,world[Y][X][5]);
            }
            
            if(solidBlocks[world[Y][X-1][0]] || world[Y][X-1][0]===14 || world[Y][X-1][0]===15 || world[Y][X-1][0]===16 || world[Y][X+1][0]===20){
                
                world[Y][X][5]=max(world[Y][X][5],world[Y][X+1][5]-1);
            }
            
        break;
        
        case 'both':
            
            world[Y][X][5]=max(max(world[Y-1][X-1][5]-1,world[Y-1][X+1][5]-1),world[Y][X][5]);
            
        break;
    }
    
    if(world[Y+1][X][5]>0 && world[Y+1][X][11]==='strong' && solidBlocks[world[Y+1][X][0]]){
        
        world[Y][X][5]=max(world[Y+1][X][5],world[Y][X][5]);
    }
    
    if(world[Y-1][X][5]>0 && world[Y-1][X][11]==='strong' && solidBlocks[world[Y-1][X][0]]){
        
        world[Y][X][5]=max(world[Y-1][X][5],world[Y][X][5]);
    }
    
    if(!solidBlocks[world[Y+1][X][0]]){
        
        world[Y][X]=[0];
        items.push(new item(x-xPos,y-yPos,14,'dropped'));
    }
    
};

var updateRedstoneTorch=function(X,Y,x,y){
      
    if(!solidBlocks[world[Y+1][X][0]]){
        
        world[Y][X]=[0];
        items.push(new item(x-xPos,y-yPos,15,'dropped'));
    }
    
    if(world[Y+1][X][5]>0 && solidBlocks[world[Y+1][X][0]]){
        
        world[Y][X][5]=0;
        
    } else {
        
        world[Y][X][5]=15;
        world[Y][X][11]='strong';
        world[Y-1][X][5]=15;
        world[Y-1][X][11]='strong';
    }
    
};

var updateRedstoneBlock=function(X,Y,x,y){
    
    world[Y][X][5]=15;
    world[Y][X][11]='strong';
    
};

var updateRepeater=function(X,Y,x,y){
    
    switch(world[Y][X][3]){
        
        case 'left':
            
            if(world[Y][X-1][5]>0){
                
                world[Y][X][5]=15;
                world[Y][X+1][5]=15;
                world[Y][X+1][11]='strong';
                
            } else {
                
                world[Y][X][5]=0;
            }
            
        break;
        
        case 'right':
            
            if(world[Y][X+1][5]>0){
                
                world[Y][X][5]=15;
                world[Y][X-1][5]=15;
                world[Y][X-1][11]='strong';
                
            } else {
                
                world[Y][X][5]=0;
            }
            
        break;
        
    }
    
    if(!solidBlocks[world[Y+1][X][0]]){
        
        world[Y][X]=[0];
        items.push(new item(x-xPos,y-yPos,20,'dropped'));
    }
    
};

var updateChar=function(){
    
    translate(300,300);
    fill(242, 206, 114);
    rect(0,-50,30,30);
    fill(21, 189, 219);
    rect(0,-10,30,50);
    fill(143, 103, 23);
    
    switch(charFacing){
        
        case 'left':
            
            rect(-7.3,-60,15,10);
            rect(7,-55,15,20);
            fill(255);
            rect(-10,-49,7,5);
            fill(4, 11, 209);
            rect(-11,-49,4,5);
            
            
        break;
        
        case 'right':
            
            rect(7.3,-60,15,10);
            rect(-7.5,-55,15,20);
            fill(255);
            rect(9,-49,7,5);
            fill(4, 11, 209);
            rect(11,-49,4,5);
            
        break;
            
    }
    
    resetMatrix();
    translate(300,310);
    fill(80, 61, 255);
    
    if(round(velX)!==0){
        
        rotate(sin(frameCount*25)*15);
    }
    
    rect(-5,22,15,35);
    
    if(round(velX)!==0){
        
        rotate(-sin(frameCount*25)*15);
        rotate(sin(-frameCount*25)*15);
    }
    
    rect(5,22,15,35);
    resetMatrix();
    translate(300,276);
    
    if(round(velX)!==0){
        
        rotate(sin(frameCount*15)*25);
    }
    
    if(mouseIsPressed || keys[82] || keys[32]){
        
        resetMatrix();
        translate(300,276);
        
        if(charFacing==='left'){
            
            rotate((sin(frameCount*40)*15)+35);
            
        } else {
            
            rotate((sin(frameCount*40)*15)-35);
        }
    }
    
    fill(55, 156, 232);
    rect(-1,0,15,15);
    fill(242, 206, 114);
    rect(0,20,12,25);
    renderItems(inventory[3][hotbarSelect][0],0,40,inventory[3][hotbarSelect][3][0]);
    resetMatrix();
    
};

var renderItems=function(id,X,Y,enchant){
    
    var x=X;
    var y=Y;
        
    switch(id){
        
        case 1:
            
            fill(145, 86, 9);
            rect(x,y,25,25);
            fill(0,220,0);
            rect(x,y-10,25,5);
            
        break;
        
        case 2:
            
            fill(145, 86, 9);
            rect(x,y,25,25);
            
        break;
        
        case 3:
            
            fill(162, 161, 168);
            rect(x,y,25,25);
            
        break;
        
        case 4:
            
            fill(102, 66, 16);
            rect(x,y,25,25);
            fill(138, 76, 25);
            rect(x-7,y-4,2,17);
            rect(x+3,y+7,2,12);
            rect(x+11,y+2,2,22);
            rect(x-2,y-7,2,7);
            
        break;
        
        case 5:
            
            fill(43, 194, 60);
            rect(x,y,25,25);
            
        break;
        
        case 6:
            
            fill(245, 207, 93);
            rect(x,y,25,25);
            fill(230, 164, 51);
            rect(x,y-7,25,2);
            rect(x,y,25,2);
            rect(x,y+7,25,2);
            rect(x,y+12,25,2);
            rect(x-7,y-10,2,5);
            rect(x+8,y-5,2,7);
            rect(x-2,y+10,2,6);
            
        break;
        
        case 7:
            
            fill(220);
            rect(x,y,25,25);
            fill(230);
            rect(x-2,y-4,5,5);
            rect(x+5,y+9,5,5);
            rect(x+10,y-5,5,5);
            rect(x-10,y+7,5,5);
            
        break;
        
        case 8:
            
            fill(162, 161, 168);
            rect(x,y,25,25);
            fill(242, 234, 164);
            ellipse(x+-5,y+7,7,5);
            ellipse(x+-1,y+-7,2,4);
            ellipse(x+7,y+1,6,7);
            
        break;
        
        case 9:
            
            fill(162, 161, 168);
            rect(x,y,25,25);
            fill(100);
            ellipse(x+-5,y+7,7,5);
            ellipse(x+-1,y+-7,2,4);
            ellipse(x+7,y+1,6,7);
            
        break;
        
        case 10:
            
            fill(162, 161, 168);
            rect(x,y,25,25);
            fill(255,255,0);
            ellipse(x+-5,y+7,7,5);
            ellipse(x+-1,y+-7,2,4);
            ellipse(x+7,y+1,6,7);
            
        break;
        
        case 11:
            
            fill(162, 161, 168);
            rect(x,y,25,25);
            fill(230, 24, 14);
            ellipse(x+-5,y+7,7,5);
            ellipse(x+-1,y+-7,2,4);
            ellipse(x+7,y+1,6,7);
            
        break;
        
        case 12:
            
            fill(162, 161, 168);
            rect(x,y,25,25);
            fill(67, 81, 232);
            ellipse(x+-5,y+7,7,5);
            ellipse(x+-1,y+-7,2,4);
            ellipse(x+7,y+1,6,7);
            
        break;
        
        case 13:
            
            fill(162, 161, 168);
            rect(x,y,25,25);
            fill(130, 247, 255);
            ellipse(x+-5,y+7,7,5);
            ellipse(x+-1,y+-7,2,4);
            ellipse(x+7,y+1,6,7);
            
        break;
        
        case 14:
            
            fill(240,0,0);
            stroke(200,0,0);
            strokeWeight(2);
            ellipse(x,y+10,20,5);
            beginShape();
            curveVertex(x,y+35);
            curveVertex(x-10,y+10);
            curveVertex(x,y+-8);
            curveVertex(x+10,y+10);
            endShape(CLOSE);
            noStroke();
            fill(200,0,0);
            rect(x-4,y+5,5,5);
            rect(x+1,y-2,5,5);
            rect(x+3,y+8,5,5);
            
        break;
        
        case 15:
            
            stroke(255,50,0);
            strokeWeight(5);
            rect(x,y-9,4,4);
            fill(255,150,0);
            noStroke();
            rect(x+0.5,y-9,4,4);
            fill(189, 141, 73);
            rect(x,y+4,5,17);
            
        break;
        
        case 16:
            
            fill(255, 0, 0);
            rect(x,y,25,25);
            fill(220,0,0);
            rect(x,y,15,15);
            fill(200,0,0);
            rect(x,y,5,5);
            
        break;
        
        case 17:
            
            fill(50);
            translate(2,0);
            bezier(x+9,y+9,x+-21,y+29,x+-21,y+-33,x+10,y+2);
            ellipse(x+6,y+5,9,9);
            resetMatrix();
            
        break;
        
        case 18:
            
            fill(23, 123, 237);
            bezier(x+2,y+8,x+25,y+1,x+10,y+-19,x+-6,y+1);
            fill(12, 95, 230);
            ellipse(x-4,y+6,11,11);
            stroke(0);
            strokeWeight(0.1);
            line(x-5,y+5,x+8,y-3);
            noStroke();
            
        break;
        
        case 19:
            
            fill(0, 213, 255);
            ellipse(x,y,20,25);
            stroke(29, 143, 161);
            strokeWeight(0.7);
            line(x-10,y+4,x+8,y+4);
            line(x-8,y-8,x,y+5);
            line(x+8,y-8,x,y+5);
            line(x-7,y+8,x,y+5);
            line(x+7,y+8,x,y+5);
            line(x-4,y+12,x,y+5);
            line(x+4,y+12,x,y+5);
            noStroke();
            
        break;
        
        case 20:
            
            fill(200);
            rect(x,y+1,20,5);
            fill(189, 141, 73);
            rect(x+1,y+-4,3,7);
            rect(x+7,y+-4,3,7);
            fill(200,0,0);
            rect(x+1,y+-7,3,3);
            rect(x+7,y+-7,3,3);
            
        break;
        
        case 21:
            
            fill(232, 182, 30);
            rect(x,y,25,25);
            fill(245, 158, 59);
            rect(x,y-10,25,5);
            stroke(148, 113, 33,200);
            strokeWeight(2);
            line(x-10,y-11,x-10,y+11);
            line(x+10,y-11,x+10,y+11);
            line(x,y-11,x,y+11);
            noStroke();
            fill(156, 94, 19);
            rect(x-6,y+4,3,10);
            rect(x+5,y+5,4,12);
            fill(210);
            rect(x-6,y,5,3);
            rect(x+4,y-4,7,5);
            
        break;
        
        case 22:
            
            fill(173, 125, 12);
            stroke(0);
            strokeWeight(0.5);
            translate(x,y);
            rotate(-45);
            rect(0,0,30,5);
            noStroke();
            resetMatrix();
            
        break;
        
        case 23:
            
            fill(150);
            rect(x,y,25,25);
            noFill();
            stroke(100);
            strokeWeight(3);
            arc(x+28/2.4,y+8/2.4,20/2.4,20/2.4,90,270);
            arc(x+4/2.4,y-28/2.4,35/2.4,20/2.4,0,180);
            arc(x-28/2.4,y+33/2.4,30/2.4,30/2.4,-90,-20);
            arc(x,y,45/2.4,45/2.4,150,250);
            arc(x-1/2.4,y+5/2.4,39/2.4,30/2.4,10,170);
            line(x-28/2.4,y-2/2.4,x-25/2.4,y-2/2.4);
            line(x+22/2.4,y+27/2.4,x+22/2.4,y+16/2.4);
            line(x+20/2.4,y,x+20/2.4,y-20/2.4);
            noStroke();
            
        break;
        
        case 24:
            
            fill(85);
            rect(x,y,25,25);
            fill(120);
            rect(x+8,y+2,3,3);
            rect(x-8,y-5,3,3);
            rect(x+2,y-9,3,3);
            rect(x-4,y+9,3,3);
            fill(150);
            rect(x-9,y+8,3,3);
            rect(x-9,y+8,3,3);
            rect(x-8,y-10,3,3);
            rect(x+6,y-7,3,3);
            rect(x-8,y+10,3,3);
            fill(0);
            rect(x+4,y+2,3,3);
            rect(x-5,y+7,3,3);
            rect(x-1,y-7,3,3);
            rect(x+6,y+3,3,3);
            
            
        break;
        
        case 25:
            
            fill(245, 229, 157);
            rect(x,y,25,25);
            fill(217, 203, 143);
            rect(x+8,y+2,3,3);
            rect(x-8,y-5,3,3);
            rect(x+2,y-9,3,3);
            rect(x-4,y+9,3,3);
            fill(247, 224, 123);
            rect(x-9,y+8,3,3);
            rect(x-9,y+8,3,3);
            rect(x-8,y-10,3,3);
            rect(x+6,y-7,3,3);
            rect(x-8,y+10,3,3);
            fill(232, 219, 178);
            rect(x+4,y+2,3,3);
            rect(x-5,y+7,3,3);
            rect(x-1,y-7,3,3);
            rect(x+6,y+3,3,3);
            
        break;
        
        case 26:
            
            fill(173, 125, 12);
            stroke(0);
            strokeWeight(0.5);
            translate(x,y);
            rotate(-45);
            rect(-6,1,22,4);
            resetMatrix();
            stroke(140, 105, 15);
            strokeWeight(5);
            noFill();
            arc(x-5,y+5,30,30,-90,0);
            noStroke();
            
        break;
        
        case 27:
            
            fill(0, 158, 32);
            rect(x,y,25,25);
            fill(16, 61, 9);
            rect(x-6,y-8,4,4);
            rect(x+4,y+8,4,4);
            rect(x-6,y+4,4,4);
            rect(x+6,y-4,4,4);
            
        break;
        
        case 28:
            
            fill(173, 125, 12);
            stroke(0);
            strokeWeight(0.5);
            translate(x,y);
            rotate(-45);
            rect(-6,1,22,4);
            fill(140, 105, 15);
            arc(0,0,30,20,-90,90);
            resetMatrix();
            noStroke();
            
        break;
        
        case 29:
            
            fill(173, 125, 12);
            stroke(0);
            strokeWeight(0.5);
            translate(x,y);
            rotate(-45);
            rect(-6,1,22,4);
            fill(140, 105, 15);
            arc(5,0,30,20,50,130);
            resetMatrix();
            noStroke();
            
        break;
        
        case 31:
            
            fill(125, 124, 120);
            rect(x,y,25,25);
            fill(161, 160, 156);
            rect(x+8,y+2,3,3);
            rect(x-8,y-5,3,3);
            rect(x+2,y-9,3,3);
            rect(x-4,y+9,3,3);
            fill(87, 86, 82);
            rect(x-9,y+8,3,3);
            rect(x-9,y+8,3,3);
            rect(x-8,y-10,3,3);
            rect(x+6,y-7,3,3);
            rect(x-8,y+10,3,3);
            fill(99, 95, 83);
            rect(x+4,y+2,3,3);
            rect(x-5,y+7,3,3);
            rect(x-1,y-7,3,3);
            rect(x+6,y+3,3,3);
            
        break;
        
        case 33:
            
            fill(120);
            rect(x,y,25,25);
            fill(175);
            rect(x,y,22,22);
            fill(90);
            rect(x,y+7,20,6);
            rect(x,y-5,14,6);
            rect(x,y+5,14,5);
            rect(x,y-4,19,5);
            
        break;
        
        case 34:
            
            fill(50);
            rect(x,y,25,25);
            fill(242, 187, 58);
            rect(x,y,22,22);
            fill(50);
            rect(x,y-5,25,3);
            fill(200);
            rect(x,y-3,5,6);
            
        break;
        
        case 35:
            
            translate(2,5);
            fill(210);
            stroke(0);
            strokeWeight(0.5);
            beginShape();
            vertex(x-7,y+2);
            vertex(x+13,y-3);
            vertex(x+13,y-12);
            vertex(x-7,y-7);
            endShape(CLOSE);
            beginShape();
            vertex(x+13,y-12);
            vertex(x+8,y-18);
            vertex(x-10,y-13.5);
            vertex(x-7,y-7);
            endShape(CLOSE);
            beginShape();
            vertex(x-7,y-7);
            vertex(x-10,y-13.5);
            vertex(x-10,y-1);
            vertex(x-7,y+2);
            endShape(CLOSE);
            noStroke();
            resetMatrix();
            
        break;
        
        case 36:
            
            translate(2,5);
            fill(255, 234, 0);
            stroke(0);
            strokeWeight(0.5);
            beginShape();
            vertex(x-7,y+2);
            vertex(x+13,y-3);
            vertex(x+13,y-12);
            vertex(x-7,y-7);
            endShape(CLOSE);
            beginShape();
            vertex(x+13,y-12);
            vertex(x+8,y-18);
            vertex(x-10,y-13.5);
            vertex(x-7,y-7);
            endShape(CLOSE);
            beginShape();
            vertex(x-7,y-7);
            vertex(x-10,y-13.5);
            vertex(x-10,y-1);
            vertex(x-7,y+2);
            endShape(CLOSE);
            noStroke();
            resetMatrix();
            
        break;
        
        case 37:
            
            fill(173, 125, 12);
            stroke(0);
            strokeWeight(0.5);
            translate(x,y);
            rotate(-45);
            rect(-6,1,22,4);
            fill(140, 105, 15);
            translate(0,1.3);
            rotate(90);
            beginShape();
            vertex(-4,+9);
            vertex(+4,+9);
            vertex(+6,-7);
            vertex(0,-18);
            vertex(-6,-7);
            endShape(CLOSE);
            resetMatrix();
            noStroke();
            
        break;
        
        case 38:
            
        case 39:
            
            fill(138, 104, 17);
            rect(x+1,y-9,8,5);
            fill(potionColors[id-38]);
            stroke(225);
            strokeWeight(1.8);
            beginShape();
            vertex(x+4,y-5);
            vertex(x+4,y+1);
            vertex(x+7,y+3);
            vertex(x+7,y+7);
            vertex(x+4,y+10);
            vertex(x-2,y+10);
            vertex(x-5,y+7);
            vertex(x-5,y+3);
            vertex(x-2,y+1);
            vertex(x-2,y-5);
            endShape(CLOSE);
            noStroke();
            
            
        break;
        
        case 40:
            
            stroke(138, 104, 17);
            strokeWeight(4);
            noFill();
            arc(x,y,20,26,-80,80);
            stroke(255);
            strokeWeight(2);
            line(x,y-10,x,y+10);
            noStroke();
            
        break;
        
        case 41:
            
            fill(34, 122, 82);
            ellipse(x,y,22,22);
            fill(13, 89, 41);
            ellipse(x,y,15,15);
            fill(1, 38, 12);
            ellipse(x,y,7,7);
            
        break;
        
        case 43:
            
            fill(255, 30, 0);
            rect(x,y,25,25);
            fill(255);
            rect(x,y,25,10);
        
    }
    
    if(enchant!==null){
        
        colorMode(HSB);
        fill(sin(frameCount*1.5)*23+200,255,255,100);
        colorMode(RGB);
        rect(x,y,25,25);
    }
    
};

var renderMobs=function(id,x,y,facing,velX,red){
    
    var redAdd=0;
    
    if(red){
        
        redAdd=40;
        
    }
    
    switch(id){
        
        case 0:
            
            fill(232,144-redAdd,144-redAdd);
            
            if(facing==='left'){
                
                rect(x,y,75,45);
                fill(252, 164-redAdd, 164-redAdd);
                rect(x-40,y-20,35,35);
                fill(245);
                rect(x-52,y-25,12,8);
                fill(0);
                rect(x-55,y-25,5.5,8);
            
            } else {
                
                rect(x,y,75,45);
                fill(252, 164-redAdd, 164-redAdd);
                rect(x+40,y-20,35,35);
                fill(245);
                rect(x+52,y-25,12,8);
                fill(0);
                rect(x+55,y-25,5.5,8);
            }
            
            fill(252,164-redAdd,164-redAdd);
            
            if(round(velX)!==0){
                
                
                translate(x-20,y);
                rotate(sin(frameCount*25)*15);
                rect(0,30,15,25);
                rotate(-sin(frameCount*25)*15);
                translate(40,0);
                rotate(sin(-frameCount*25)*15);
                rect(0,30,15,25);
                resetMatrix();
                
            } else {
                
                rect(x-20,y+30,15,25);
                rect(x+20,y+30,15,25);
            }
            
            resetMatrix();
            
        break;
    }
    
};

var updateInventory=function(X,Y,x,y){
    
    if(mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && inventory[Y][X][0]!==0 && itemHovering[0]===null){
        
        itemHovering[0]=inventory[Y][X][0];
        itemHovering[1]=inventory[Y][X][1];
        itemHovering[2]=inventory[Y][X][2];
        itemHovering[3]=inventory[Y][X][3];
        inventory[Y][X][0]=0;
        inventory[Y][X][3]=[null,null];
        
    } else if(mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && inventory[Y][X][0]===0 && itemHovering[0]!==null){
        
        inventory[Y][X][0]=itemHovering[0];
        inventory[Y][X][1]=itemHovering[1];
        inventory[Y][X][2]=itemHovering[2];
        inventory[Y][X][3]=itemHovering[3];
        itemHovering[0]=null;
        
    } else if(itemHovering[0]!==null && itemHovering[0]===inventory[Y][X][0] && mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && inventory[Y][X][1]+itemHovering[1]<=maxStacks[inventory[Y][X][0]] && itemHovering[3][0]===inventory[Y][X][3][0] && itemHovering[3][1]===inventory[Y][X][3][1]){
        
        inventory[Y][X][1]+=itemHovering[1];
        itemHovering[0]=null;
    }
    
    if(itemHovering[0]!==null){
        
        renderItems(itemHovering[0],constrain(mouseX,120,480),constrain(mouseY,140,460),itemHovering[3][0]);
    }
    
    if(inventory[Y][X][1]===0 && inventory[Y][X][0]!==0){
        
        inventory[Y][X][1]=1;
        
    }
    
    if(inventory[Y][X][0]===0){
        
        inventory[Y][X][1]=0;
    }
    
    renderItems(inventory[Y][X][0],x,y,inventory[Y][X][3][0]);
    fill(0);
    textSize(15);
    
    if(inventory[Y][X][1]!==0){
        
        text(inventory[Y][X][1],x+17,y+17);
    }
    
};

var updateHotbar=function(i){
    
    if(mouseIsPressed && mouseX>i*40+140-20 && mouseX<i*40+140+20 && mouseY>550-20 && mouseY<555+20 && hotbar[i]!==0){
        
        currentItem=hotbar[i];
        hotbarSelect=i;
    }
};

var addItem=function(id,dur,enchants){
    
    var added=false;
    
    for(var i=0;i<inventory[3].length;i++){
        
        if(inventory[3][i][0]===id && !added && inventory[3][i][1]<maxStacks[id] && inventory[3][i][3][0]===enchants[0] && inventory[3][i][3][1]===enchants[1]){
            
            added=true;
            inventory[3][i][1]++;
        }
    }
    
    for(var i=0;i<inventory[3].length;i++){
        
        if(inventory[3][i][0]===0 && !added){
            
            added=true;
            inventory[3][i][0]=id;
            inventory[3][i][1]=1;
            inventory[3][i][2]=dur;
            inventory[3][i][3]=enchants;
        }
    }
    
    for(var Y=0;Y<inventory.length;Y++){
        
        for(var X=0;X<inventory[Y].length;X++){
            
            if(inventory[Y][X][0]===id && inventory[Y][X][1]<maxStacks[id] && !added && inventory[Y][X][3][0]===enchants[0] && inventory[Y][X][3][1]===enchants[1]){
                
                inventory[Y][X][1]++;
                added=true;
                
            }
        }
    }
    
    for(var Y=0;Y<inventory.length;Y++){
        
        for(var X=0;X<inventory[Y].length;X++){
            
            if(inventory[Y][X][0]===0 && !added){
                
                inventory[Y][X][0]=id;
                inventory[Y][X][1]=1;
                added=true;
                inventory[Y][X][2]=dur;
                inventory[Y][X][3]=enchants;
            }
        }
    }
    
};

var item=function(X,Y,id,velType,dur,enchant){
    
    this.x=0;
    this.y=0;
    this.X=X;
    this.Y=Y;
    this.enchant=enchant;
    
    if(enchant===undefined){
        
        this.enchant=[null,null];
        
    }
    
    if(velType==='thrown'){
        
        if(charFacing==='left'){
         
            this.velX=-random(5,8);
         
        } else {
            
            this.velX=random(5,8);
        }
        
        this.velY=random(-3,-4);
        this.timer=0;
        
    } else {
        
        this.velX=random(-1,1);
        this.velY=random(-0.5,-3);
        this.timer=50;
        
    }
    
    
    this.type=id;
    this.dur=dur;
    
    this.updateCollision=function(X,Y){
        
        var x=X*60+xPos-300;
        var y=Y*60+yPos;
          
        if(this.x>x-40 && this.x<x && this.y>y-30 && this.y<y+30 && this.velX>0 && collideable[world[Y][X][0]] || this.x<x+40 && this.x>x && this.y>y-30 && this.y<y+30 && this.velX<0 && collideable[world[Y][X][0]]){
            
            this.velX=0;
            
        }
        
        if(this.y>y-50 && this.y<y && this.x>x-30 && this.x<x+30 && this.velY>0 && collideable[world[Y][X][0]]){
            
            this.floored=true;
            
        }
        
    };
    
};

item.prototype.update=function(){
    
    this.velX*=0.96;
    this.X+=this.velX;
    this.Y+=this.velY;
    this.x=this.X;
    this.y=this.Y;
    this.x+=xPos;
    this.y+=yPos;
    this.timer++;
    
    renderItems(this.type,this.x,this.y,this.enchant[0]);
    
    if(this.floored){
        
        this.velY=sin(frameCount*3)*0.3;
        this.velX*=0.8;
        
    } else {
        
        this.velY+=grav;
    }
    
    for(var Y=constrain(round((this.y-yPos+300)*0.01665)-7,0,world.length-1);Y<constrain(round((this.y-yPos+300)*0.01665)-2,0,world.length-1);Y++){
        
        for(var X=constrain(round((this.x-xPos+300)*0.01665)-2,0,world[Y].length-1);X<constrain(round((this.x-xPos+300)*0.01665)+3,0,world[Y].length-1);X++){
            
            this.updateCollision(X,Y);
        }
    }
    
    if(this.x>275-20 && this.x<325+20 && this.y>230 && this.y<355 && this.timer>80){
        
        addItem(this.type,this.dur,this.enchant);
        this.splice=true;
        
    }
    
    if(items.length>100){
        
        items.splice(0,1);
    }
    
    if(this.splice || this.timer>3000 || dist(300,300,this.x,this.y)>=1500){
        
        for(var i in items){
            
            if(items[i]===this){
                
                items.splice(i,1);
            }
        }
    }
};

var itemRun=function(){
    
    for(var i=items.length-1;i>=0;i--){
        
        items[i].update();
    }
};

var mob=function(X,Y,id){
    
    this.x=0;
    this.y=0;
    this.X=X;
    this.Y=Y;
    this.facing='left';
    this.id=id;
    this.velX=0;
    this.velY=0;
    
    switch(id){
        
        case 0:
            
            this.damage=0;
            this.hostile=false;
            this.maxHealth=5;
            this.type='pig';
            this.hitboxes=[[0,0,95,60]];
            this.maxSpeed=6;
            this.idleSpeed=3;
            
        break;
        
    }
    
    this.health=this.maxHealth;
    this.damageTimer=100;
    
    this.updateCollision=function(X,Y){
        
        var x=X*60+xPos-300;
        var y=Y*60+yPos;
          
        if(this.x>x-80 && this.x<x && this.y>y-50 && this.y<y+30 && this.velX>0 && collideable[world[Y][X][0]] || this.x<x+80 && this.x>x && this.y>y-50 && this.y<y+30 && this.velX<0 && collideable[world[Y][X][0]]){
        
        this.velX*=0.001;
        
    }
    
    if(this.y>y-70 && this.y<y && this.x>x-30 && this.x<x+30 && collideable[world[Y][X][0]]){
        
        this.velY=-0.2;
    }
    
    if(this.y<y+50 && this.y>y && this.x>x-30 && this.x<x+30 && this.velY>0 && collideable[world[Y][X][0]]){
        
        this.velY=0;
        
    }
    
    };
    
    this.checkProjectiles=function(obj,middleX,middleY,i){
        
        if(obj.pos.x>middleX-this.hitboxes[i][2]/2 && obj.pos.x<middleX+this.hitboxes[i][2]/2 && obj.pos.y>middleY-this.hitboxes[i][3]/2 && obj.pos.y<middleY+this.hitboxes[i][3]/2 && this.damageTimer>30){
            
            this.damageTimer=0;
            this.runRandom=random(-this.maxSpeed,this.maxSpeed);
            this.velY=random(-6,-3);
            this.velX=obj.vel.x*1.5;
            this.health-=obj.damage;
            obj.hit=true;
        }
        
    };
    
};

mob.prototype.update=function(){
    
    this.velX*=0.9;
    this.X+=this.velX;
    this.Y+=this.velY;
    this.x=this.X;
    this.y=this.Y;
    this.x+=xPos;
    this.y+=yPos;
    this.damageTimer++;
    
    if(this.x-xPos<worldRange[1]+600){
        
        genWorld();
    }
    
    if(this.velX>0){
        
        this.facing='right';
        
    } else {
        
        this.facing='left';
    }
        
    if(floor(random(1,150))===1){
        
        this.randomizer=floor(random(1,5));
        
    }
    
    switch(this.randomizer){
        
        case 1:
            
            this.velX=-this.idleSpeed;
            
        break;
        
        case 2:
            
            this.velX=this.idleSpeed;
            
        break;
        
    }
    
    noFill();
    stroke(255, 255, 255);
    strokeWeight(1.5);
    
    for(var i=0;i<this.hitboxes.length;i++){
        
        var middleX=this.x+this.hitboxes[i][0];
        var middleY=this.y+this.hitboxes[i][1];
        
        if(mouseClicked && mouseX>middleX-this.hitboxes[i][2]/2 && mouseX<middleX+this.hitboxes[i][2]/2 && mouseY>middleY-this.hitboxes[i][3]/2 && mouseY<middleY+this.hitboxes[i][3]/2 && this.damageTimer>30){
            
            if(velY>0.5){
                
                this.health-=playerDamage*1.5;
                
                for(var i=0;i<5;i++){
                    
                    emitParticle(this.x-xPos,this.y-yPos,'crit_hit',undefined,random(-3,3),random(-3.5,0.3));
                    
                }
                
            } else {
                
                this.health-=playerDamage;
            }
            
            if(inventory[3][hotbarSelect][2]!==null){
                
                inventory[3][hotbarSelect][2]--;
            
            }
            
            this.damageTimer=0;
            this.runRandom=random(-this.maxSpeed,this.maxSpeed);
            this.velY=random(-4,-2.5);
            
        }
        
        for(var p in projectiles){
            
            this.checkProjectiles(projectiles[p],middleX,middleY,i);
        }
        
    }
    
    if(f3){
        
        for(var i=0;i<this.hitboxes.length;i++){
            
            var middleX=this.x+this.hitboxes[i][0];
            var middleY=this.y+this.hitboxes[i][1];
            rect(middleX,middleY,this.hitboxes[i][2],this.hitboxes[i][3]);
        }
        
        }
    
    noStroke();
    
    if(this.damageTimer<100 && this.damageTimer>40){
        
        this.velX=this.runRandom;
        
    }
    
    this.velY+=grav;
    
    for(var Y=constrain(round((this.y-yPos+300)*0.01665)-7,0,world.length-1);Y<constrain(round((this.y-yPos+300)*0.01665)-2,0,world.length-1);Y++){
        
        for(var X=constrain(round((this.x-xPos+300)*0.01665)-2,0,world[Y].length-1);X<constrain(round((this.x-xPos+300)*0.01665)+3,0,world[Y].length-1);X++){
            
            this.updateCollision(X,Y);
        }
    }
    
    if(this.damageTimer<30){
        
        renderMobs(this.id,this.x,this.y,this.facing,this.velX,true);
    
    } else {
        
        renderMobs(this.id,this.x,this.y,this.facing,this.velX,false);
    
    }
    
    if(dist(this.x,this.y,300,300)>=8500 || this.health<=0){
        
        for(var m in mobs){
            
            if(mobs[m]===this){
                
                mobs.splice(m,1);
            }
        }
    }

};

var mobRun=function(){
    
    for(var i=mobs.length-1;i>=0;i--){
        
        mobs[i].update();
    }
};

var updateInvCrafting=function(X,Y,x,y){
    
    if(mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && invCrafting[Y][X][0]!==0 && itemHovering[0]===null){
        
        itemHovering[0]=invCrafting[Y][X][0];
        itemHovering[1]=invCrafting[Y][X][1];
        itemHovering[2]=invCrafting[Y][X][2];
        itemHovering[3]=invCrafting[Y][X][3];
        invCrafting[Y][X][0]=0;
        invCrafting[Y][X][3]=[null,null];
        
    } else if(mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && invCrafting[Y][X][0]===0 && itemHovering[0]!==null){
        
        invCrafting[Y][X][0]=itemHovering[0];
        invCrafting[Y][X][1]=itemHovering[1];
        invCrafting[Y][X][2]=itemHovering[2];
        invCrafting[Y][X][3]=itemHovering[3];
        itemHovering[0]=null;
        
    }  else if(mouseIsPressed && mouseButton===RIGHT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && itemHovering[0]!==null && invCrafting[Y][X][1]===0 || mouseIsPressed && mouseButton===RIGHT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && itemHovering[0]!==null && invCrafting[Y][X][0]===itemHovering[0] && invCrafting[Y][X][3][0]===itemHovering[3][0] && invCrafting[Y][X][3][1]===itemHovering[3][1]){
        
        invCrafting[Y][X][0]=itemHovering[0];
        invCrafting[Y][X][3]=itemHovering[3];
        invCrafting[Y][X][1]++;
        itemHovering[1]--;
        
    } else if(itemHovering[0]!==null && itemHovering[0]===invCrafting[Y][X][0] && mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && invCrafting[Y][X][1]+itemHovering[1]<=maxStacks[invCrafting[Y][X][0]] && itemHovering[3][0]===invCrafting[Y][X][3][0] && itemHovering[3][1]===invCrafting[Y][X][3][1]){
        
        invCrafting[Y][X][1]+=itemHovering[1];
        itemHovering[0]=null;
    }
    
    if(invCrafting[Y][X][0]===0){
        
        invCrafting[Y][X][1]=0;
    }
    
    renderItems(invCrafting[Y][X][0],x,y,invCrafting[Y][X][3][0]
);
    fill(0);
    textSize(15);
    
    if(invCrafting[Y][X][1]!==0){
        
        text(invCrafting[Y][X][1],x+17,y+17);
    }
    
    
};

var runInvRecipes=function(){
    
    invOutput=[0,0,null,[null,null]];
    
    if(invCrafting[0][0][0]===4){
        
        invOutput=[6,invCrafting[0][0][1]*4,null,[null,null]];
    }
    
    if(invCrafting[0][1][0]===6 && invCrafting[1][1][0]===6){
        
        invOutput=[22,min(invCrafting[0][1][1],invCrafting[1][1][1])*4,null,[null,null]];
    }
    
    if(invCrafting[0][0][0]===6 && invCrafting[1][0][0]===6 && invCrafting[1][1][0]===6 && invCrafting[0][1][0]===6){
        
        invOutput=[21,min(min(invCrafting[0][0][1],invCrafting[1][0][1]),min(invCrafting[1][1][1],invCrafting[0][1][1])),null,[null,null]];
        
    }
    
    
};

var updateInvOutput=function(x,y){
    
    if(mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && invOutput[0]!==0 && itemHovering[0]===invOutput[0] && invOutput[3][0]===itemHovering[3][0] && invOutput[3][1]===itemHovering[3][1] || mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && invOutput[0]!==0 && itemHovering[0]===null){
        
        itemHovering[3]=invOutput[3];
        
        for(var i=0;i<invOutput[1];i++){
            
            itemHovering[0]=invOutput[0];
            itemHovering[1]+=1;
            
            for(var Y=0;Y<invCrafting.length;Y++){
                
                for(var X=0;X<invCrafting[Y].length;X++){
                    
                    if(invCrafting[Y][X][1]===1){
                        
                        invCrafting[Y][X][3]=[null,null];
                    }
                    
                    invCrafting[Y][X][1]-=1;
                    
                    if(invCrafting[Y][X][1]<=0){
                     
                        invCrafting[Y][X][0]=0;
                    }
                    
                }
            }
        }
    }
    
    if(invOutput[0]===0){
        
        invOutput[1]=0;
    }
    
    renderItems(invOutput[0],x,y,invOutput[3][0]);
    fill(0);
    textSize(15);
    
    if(invOutput[1]!==0){
        
        text(invOutput[1],x+17,y+17);
    }
};

var updateTabCrafting=function(X,Y,x,y){
    
    if(mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && tabCrafting[Y][X][0]!==0 && itemHovering[0]===null){
        
        itemHovering[0]=tabCrafting[Y][X][0];
        itemHovering[1]=tabCrafting[Y][X][1];
        itemHovering[2]=tabCrafting[Y][X][2];
        itemHovering[3]=tabCrafting[Y][X][3];
        tabCrafting[Y][X][0]=0;
        tabCrafting[Y][X][3]=[null,null];
        
    } else if(mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && tabCrafting[Y][X][0]===0 && itemHovering[0]!==null){
        
        tabCrafting[Y][X][0]=itemHovering[0];
        tabCrafting[Y][X][1]=itemHovering[1];
        tabCrafting[Y][X][2]=itemHovering[2];
        tabCrafting[Y][X][3]=itemHovering[3];
        itemHovering[0]=null;
        
    }  else if(mouseIsPressed && mouseButton===RIGHT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && itemHovering[0]!==null && tabCrafting[Y][X][1]===0 || mouseIsPressed && mouseButton===RIGHT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && itemHovering[0]!==null &&  tabCrafting[Y][X][0]===itemHovering[0] && tabCrafting[Y][X][3][0]===itemHovering[3][0] && tabCrafting[Y][X][3][1]===itemHovering[3][1]){
        
        tabCrafting[Y][X][0]=itemHovering[0];
        tabCrafting[Y][X][1]++;
        tabCrafting[Y][X][3]=itemHovering[3];
        itemHovering[1]--;
        
    }  else if(itemHovering[0]!==null && itemHovering[0]===tabCrafting[Y][X][0] && mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && tabCrafting[Y][X][1]+itemHovering[1]<=maxStacks[tabCrafting[Y][X][0]] && itemHovering[3][0]===tabCrafting[Y][X][3][0] && itemHovering[3][1]===tabCrafting[Y][X][3][1]){
        
        tabCrafting[Y][X][1]+=itemHovering[1];
        itemHovering[0]=null;
    }
    
    if(tabCrafting[Y][X][0]===0){
        
        tabCrafting[Y][X][1]=0;
    }
    
    renderItems(tabCrafting[Y][X][0],x,y,tabCrafting[Y][X][3][0]);
    fill(0);
    textSize(15);
    
    if(tabCrafting[Y][X][1]!==0){
        
        text(tabCrafting[Y][X][1],x+17,y+17);
    }
    
};

var updateTabOutput=function(x,y){
    
    if(mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && tabOutput[0]!==0 && itemHovering[0]===tabOutput[0] && itemHovering[3][0]===tabOutput[3][0] && itemHovering[3][1]===tabOutput[3][1] || mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && tabOutput[0]!==0 && itemHovering[0]===null){
        itemHovering[3]=tabOutput[3];
        
        for(var i=0;i<tabOutput[1];i++){
            
            itemHovering[0]=tabOutput[0];
            itemHovering[1]+=1;
            itemHovering[2]=tabOutput[2];
            
            for(var Y=0;Y<tabCrafting.length;Y++){
                
                for(var X=0;X<tabCrafting[Y].length;X++){
                    
                    if(tabCrafting[Y][X][1]===1){
                        
                        tabCrafting[Y][X][3]=[null,null];
                    }
                    
                    tabCrafting[Y][X][1]-=1;
                    
                    
                    if(tabCrafting[Y][X][1]<=0){
                     
                        tabCrafting[Y][X][0]=0;
                    }
                    
                }
            }
        }
        
    }
    
    if(tabOutput[0]===0){
        
        tabOutput[1]=0;
    }
    
    renderItems(tabOutput[0],x,y,tabOutput[3][0]);
    fill(0);
    textSize(15);
    
    if(tabOutput[1]!==0){
        
        text(tabOutput[1],x+17,y+17);
    }
};

var runTabRecipes=function(){
    
    tabOutput=[0,0,null,[null,null]];
    
    if(tabCrafting[1][1][0]===4){
        
        tabOutput=[6,tabCrafting[1][1][1]*4,null,[null,null]];
    }
    
    if(tabCrafting[0][0][0]===6 && tabCrafting[1][0][0]===6 && tabCrafting[1][1][0]===6 && tabCrafting[0][1][0]===6){
        
        tabOutput=[21,min(min(tabCrafting[0][0][1],tabCrafting[1][0][1]),min(tabCrafting[0][1][1],tabCrafting[1][1][1])),[null,null]];
    }
    
    if(tabCrafting[1][1][0]===6 && tabCrafting[2][1][0]===6){
        
        tabOutput=[22,min(tabCrafting[1][1][1],tabCrafting[2][1][1])*4,null,[null,null]];
    }
    
    if(tabCrafting[0][0][0]===14 && tabCrafting[0][1][0]===14 && tabCrafting[0][2][0]===14 && tabCrafting[1][0][0]===14 && tabCrafting[1][1][0]===14 && tabCrafting[1][2][0]===14 && tabCrafting[2][0][0]===14 && tabCrafting[2][1][0]===14 && tabCrafting[2][2][0]===14){
        
        tabOutput=[16,min(min(min(min(tabCrafting[0][0][1],tabCrafting[0][1][1]),min(tabCrafting[0][2][1],tabCrafting[1][0][1])),min(min(tabCrafting[1][1][1],tabCrafting[1][2][1]),min(tabCrafting[2][0][1],tabCrafting[2][1][1]))),tabCrafting[2][2][1]),null,[null,null]];
    }
    
    if(tabCrafting[0][1][0]===6 && tabCrafting[1][1][0]===22 && tabCrafting[2][1][0]===22){
        
        tabOutput=[28,min(min(tabCrafting[0][1][1],tabCrafting[1][1][1]),tabCrafting[2][1][1]),80,[null,null]];
        
    }
    
    if(tabCrafting[0][0][0]===6 && tabCrafting[0][1][0]===6 && tabCrafting[1][0][0]===6 && tabCrafting[1][1][0]===22 && tabCrafting[2][1][0]===22){
        
        tabOutput=[29,min(min(min(tabCrafting[0][0][1],tabCrafting[0][1][1]),min(tabCrafting[1][0][1],tabCrafting[1][1][1])),tabCrafting[2][1][1]),80,[null,null]];
        
    }
    
    if(tabCrafting[0][0][0]===6 && tabCrafting[0][1][0]===6 && tabCrafting[0][2][0]===6 && tabCrafting[1][1][0]===22 &&  tabCrafting[2][1][0]===22){
        
        tabOutput=[26,min(min(min(tabCrafting[0][0][1],tabCrafting[0][1][1]),min(tabCrafting[0][2][1],tabCrafting[1][1][1])),tabCrafting[2][1][1]),80,[null,null]];
        
    }
    
    
};

var runFurnaces=function(X,Y){
    
    world[Y][X][6]--;
    
    if(world[Y][X][6]>0){
        
        world[Y][X][8]++;
        
    } else {
        
        world[Y][X][8]-=2.4;
    }
    
    if(burnValues[world[Y][X][7][1][0]] && world[Y][X][6]<0 && furnaceOutputs[world[Y][X][7][0][0]]){
        
        world[Y][X][6]=burnValues[world[Y][X][7][1][0]];
        world[Y][X][9]=burnValues[world[Y][X][7][1][0]];
        world[Y][X][7][1][1]--;
        
    }
    
    if(world[Y][X][7][2][0]===furnaceOutputs[world[Y][X][7][0][0]] && world[Y][X][8]>600 || world[Y][X][7][2][0]===0 && world[Y][X][8]>600){
        
        if(furnaceOutputs[world[Y][X][7][0][0]]){
            
            world[Y][X][7][2][0]=furnaceOutputs[world[Y][X][7][0][0]];
            world[Y][X][7][2][1]++;
            world[Y][X][7][0][1]--;
        }
        
        world[Y][X][8]=0;
    }
    
    if(world[Y][X][6]<=0){
        
        world[Y][X][6]=0;
    }
    
    world[Y][X][8]=constrain(world[Y][X][8],0,600);
    
    if(world[Y][X][7][0][1]<=0){
        
        world[Y][X][7][0][0]=0;
        world[Y][X][7][0][3]=[null,null];
    }
    
    if(world[Y][X][7][1][1]<=0){
        
        world[Y][X][7][1][0]=0;
        world[Y][X][7][1][3]=[null,null];
    }
};

var updateFurnace=function(i,x,y){
    
    if(mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && world[currentFurnace[1]][currentFurnace[0]][7][i][0]!==0 && itemHovering[0]===null){
        
        itemHovering[0]=world[currentFurnace[1]][currentFurnace[0]][7][i][0];
        itemHovering[1]=world[currentFurnace[1]][currentFurnace[0]][7][i][1];
        itemHovering[2]=world[currentFurnace[1]][currentFurnace[0]][7][i][2];
        itemHovering[3]=world[currentFurnace[1]][currentFurnace[0]][7][i][3];
        world[currentFurnace[1]][currentFurnace[0]][7][i][0]=0;
        world[currentFurnace[1]][currentFurnace[0]][7][i][3]=[null,null];
        
    } else if(mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && world[currentFurnace[1]][currentFurnace[0]][7][i][0]===0 && itemHovering[0]!==null){
        
        world[currentFurnace[1]][currentFurnace[0]][7][i][0]=itemHovering[0];
        world[currentFurnace[1]][currentFurnace[0]][7][i][1]=itemHovering[1];
        world[currentFurnace[1]][currentFurnace[0]][7][i][2]=itemHovering[2];
        world[currentFurnace[1]][currentFurnace[0]][7][i][3]=itemHovering[3];
        
        itemHovering[0]=null;
        
    } else if(mouseIsPressed && mouseButton===RIGHT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && itemHovering[0]!==null && world[currentFurnace[1]][currentFurnace[0]][7][i][1]===0 || mouseIsPressed && mouseButton===RIGHT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && itemHovering[0]!==null && world[currentFurnace[1]][currentFurnace[0]][7][i][3][0]===itemHovering[3][0] && world[currentFurnace[1]][currentFurnace[0]][7][i][3][1]===itemHovering[3][1]){
        
        world[currentFurnace[1]][currentFurnace[0]][7][i][0]=itemHovering[0];
        world[currentFurnace[1]][currentFurnace[0]][7][i][1]++;
        world[currentFurnace[1]][currentFurnace[0]][7][i][3]=itemHovering[3];
        itemHovering[1]--;
        
    } else if(itemHovering[0]!==null && itemHovering[0]===world[currentFurnace[1]][currentFurnace[0]][7][i][0] && mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && world[currentFurnace[1]][currentFurnace[0]][7][i][1]+itemHovering[1]<=maxStacks[world[currentFurnace[1]][currentFurnace[0]][7][i][0]] && itemHovering[3][0]===world[currentFurnace[1]][currentFurnace[0]][7][i][3][0] && itemHovering[3][1]===world[currentFurnace[1]][currentFurnace[0]][7][i][3][1]){
        
        world[currentFurnace[1]][currentFurnace[0]][7][i][1]+=itemHovering[1];
        itemHovering[0]=null;
    }
    
    if(world[currentFurnace[1]][currentFurnace[0]][7][i][0]===0){
        
        world[currentFurnace[1]][currentFurnace[0]][7][i][1]=0;
    }
    
    renderItems(world[currentFurnace[1]][currentFurnace[0]][7][i][0],x,y,world[currentFurnace[1]][currentFurnace[0]][7][i][3][0]);
    fill(0);
    textSize(15);
    
    if(world[currentFurnace[1]][currentFurnace[0]][7][i][1]!==0){
        
        text(world[currentFurnace[1]][currentFurnace[0]][7][i][1],x+17,y+17);
    }
};

var furnacePage=function(){
    
    if(keys[69] && invTimer>20){
        
        gamePage='play';
        invTimer=0;
        itemHovering=[null,0,null,[null,null]];
        
    }
    
    fill(200);
    rect(310,290,400,350,15);    
    fill(220);
    rect(300,300,400,350,15);
    fill(190);
    rect(300,450,395,45,5);
    fill(245);
    rect(250,170,35,35,3);
    rect(250,250,35,35,3);
    rect(350,210,35,35,3);
    
    for(var x=50;x<230;x+=20){
        
        for(var y=1;y<5;y++){
            
            rect(x*2.2+15,y*45+270,35,35,3);
        }
    }
    
    for(var Y=0;Y<inventory.length;Y++){
        
        for(var X=0;X<inventory[Y].length;X++){
            
            var x=X*44+125;
            var y=Y*45+315;
            updateInventory(X,Y,x,y);
            
            if(inventory[Y][X][1]>maxStacks[inventory[Y][X][0]] && inventory[Y][X][0]!==0){
                
                for(var i=0;i<inventory[Y][X][1]-maxStacks[inventory[Y][X][0]];i++){
                    
                    addItem(inventory[Y][X][0],inventory[Y][X][2],inventory[Y][X][3]);
                }
                
                inventory[Y][X][1]=maxStacks[inventory[Y][X][0]];
            }
            
            if(inventory[Y][X][2]<=0 && inventory[Y][X][2]!==null){
                
                inventory[Y][X][1]--;
            }
            
        }
    }
    
    for(var i=0;i<world[currentFurnace[1]][currentFurnace[0]][7].length;i++){
        
        switch(i){
            
            case 0:
                
                var x=250;
                var y=170;
                
            break;
            
            case 1:
                
                var x=250;
                var y=250;
                
            break;
            
            case 2:
                
                var x=350;
                var y=210;
                
            break;
            
        }
        
        updateFurnace(i,x,y);
    }
    
    runFurnaces(currentFurnace[0],currentFurnace[1]);
    
    fill(190);
    rect(251,210,30,30);
    rect(300,210,50,15);
    fill(255,150,0);
    rectMode(CORNERS);
    rect(251-15,-(((world[currentFurnace[1]][currentFurnace[0]][6]/world[currentFurnace[1]][currentFurnace[0]][9])*30)+30)+255,251+15,210+15);
    fill(255);
    rectMode(LEFT);
    rect(275,203,(world[currentFurnace[1]][currentFurnace[0]][8]/600)*50,15);
    rectMode(CENTER);
};

var updateChest=function(X,Y,x,y){
    
    if(mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && world[currentChest[1]][currentChest[0]][7][Y][X][0]!==0 && itemHovering[0]===null){
        
        itemHovering[0]=world[currentChest[1]][currentChest[0]][7][Y][X][0];
        itemHovering[1]=world[currentChest[1]][currentChest[0]][7][Y][X][1];
        itemHovering[2]=world[currentChest[1]][currentChest[0]][7][Y][X][2];
        itemHovering[3]=world[currentChest[1]][currentChest[0]][7][Y][X][3];
        world[currentChest[1]][currentChest[0]][7][Y][X][0]=0;
        world[currentChest[1]][currentChest[0]][7][Y][X][3]=[null,null];
        
    } else if(mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && world[currentChest[1]][currentChest[0]][7][Y][X][0]===0 && itemHovering[0]!==null){
        
        world[currentChest[1]][currentChest[0]][7][Y][X][0]=itemHovering[0];
        world[currentChest[1]][currentChest[0]][7][Y][X][1]=itemHovering[1];
        world[currentChest[1]][currentChest[0]][7][Y][X][2]=itemHovering[2];
        world[currentChest[1]][currentChest[0]][7][Y][X][3]=itemHovering[3];
        itemHovering[0]=null;
        
    }  else if(mouseIsPressed && mouseButton===RIGHT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && itemHovering[0]!==null && world[currentChest[1]][currentChest[0]][7][Y][X][3][0]===itemHovering[3][0] && world[currentChest[1]][currentChest[0]][7][Y][X][3][1]===itemHovering[3][1] || mouseIsPressed && mouseButton===RIGHT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && itemHovering[0]!==null && world[currentChest[1]][currentChest[0]][7][Y][X][1]===0){
        
        world[currentChest[1]][currentChest[0]][7][Y][X][0]=itemHovering[0];
        world[currentChest[1]][currentChest[0]][7][Y][X][1]++;
        world[currentChest[1]][currentChest[0]][7][Y][X][3]=itemHovering[3];
        itemHovering[1]--;
        
    } else if(itemHovering[0]!==null && itemHovering[0]===world[currentChest[1]][currentChest[0]][7][Y][X][0] && mouseIsPressed && mouseButton===LEFT && mouseX>x-17 && mouseX<x+17 && mouseY>y-17 && mouseY<y+17 && world[currentChest[1]][currentChest[0]][7][Y][X][1]+itemHovering[1]<=maxStacks[world[currentChest[1]][currentChest[0]][7][Y][X][0]] && itemHovering[3][0]===world[currentChest[1]][currentChest[0]][7][Y][X][3][0] && itemHovering[3][1]===world[currentChest[1]][currentChest[0]][7][Y][X][3][1]){
        
        world[currentChest[1]][currentChest[0]][7][Y][X][1]+=itemHovering[1];
        itemHovering[0]=null;
    }
    
    if(world[currentChest[1]][currentChest[0]][7][Y][X][0]===0){
        
        world[currentChest[1]][currentChest[0]][7][Y][X][1]=0;
    }
    
    renderItems(world[currentChest[1]][currentChest[0]][7][Y][X][0],x,y,world[currentChest[1]][currentChest[0]][7][Y][X][3][0]);
    fill(0);
    textSize(15);
    
    if(world[currentChest[1]][currentChest[0]][7][Y][X][1]!==0){
        
        text(world[currentChest[1]][currentChest[0]][7][Y][X][1],x+17,y+17);
    }
};

var chestPage=function(){
    
    if(keys[69] && invTimer>20){
        
        gamePage='play';
        invTimer=0;
        itemHovering=[null,0,null,[null,null]];
        
    }
    
    fill(200);
    rect(310,290,400,350,15);    
    fill(220);
    rect(300,300,400,350,15);
    fill(190);
    rect(300,450,395,45,5);
    fill(245);
    
    for(var x=50;x<230;x+=20){
        
        for(var y=1;y<5;y++){
            
            rect(x*2.2+15,y*45+270,35,35,3);
        }
    }
    
    for(var x=50;x<230;x+=20){
        
        for(var y=1;y<4;y++){
            
            rect(x*2.2+15,y*45+120,35,35,3);
        }
    }
    
    for(var Y=0;Y<inventory.length;Y++){
        
        for(var X=0;X<inventory[Y].length;X++){
            
            var x=X*44+125;
            var y=Y*45+315;
            updateInventory(X,Y,x,y);
            
            if(inventory[Y][X][1]>maxStacks[inventory[Y][X][0]] && inventory[Y][X][0]!==0){
                
                for(var i=0;i<inventory[Y][X][1]-maxStacks[inventory[Y][X][0]];i++){
                    
                    addItem(inventory[Y][X][0],inventory[Y][X][2],inventory[Y][X][3]);
                }
                
                inventory[Y][X][1]=maxStacks[inventory[Y][X][0]];
            }
            
            if(inventory[Y][X][2]<=0 && inventory[Y][X][2]!==null){
                
                inventory[Y][X][1]--;
            }
            
        }
    }
    
    for(var Y=0;Y<world[currentChest[1]][currentChest[0]][7].length;Y++){
        
        for(var X=0;X<world[currentChest[1]][currentChest[0]][7][Y].length;X++){
            
            var x=X*44+125;
            var y=Y*45+165;
            updateChest(X,Y,x,y);
            
        }
    }
};

var interactBlocks=function(X,Y,x,y){
    
    if(mouseIsPressed && mouseX>x-30 && mouseX<x+30 && mouseY>y-30 && mouseY<y+30 && mouseButton===LEFT && mouseY<500 && world[Y][X][0]!==0 && world[Y][X][0]!==24){
        
        if(!instaBreak){
            
            world[Y][X][1]--;
            
            switch(world[Y][X][2]){
                
                case 'pickaxe':
                    
                    switch(inventory[3][hotbarSelect][0]){
                        
                        case 26:
                            
                            world[Y][X][1]-=7.5;
                            
                        break;
                        
                    }
                    
                break;
                
                case 'shovel':
                    
                    switch(inventory[3][hotbarSelect][0]){
                        
                        case 28:
                            
                            world[Y][X][1]-=0.8;
                            
                        break;
                        
                    }
                    
                break;
                
                case 'axe':
                    
                    switch(inventory[3][hotbarSelect][0]){
                        
                        case 29:
                            
                            world[Y][X][1]-=1.5;
                            
                        break;
                        
                    }
                    
                break;
            }
            
            if(inventory[3][hotbarSelect][3][0]===0){
                
                world[Y][X][1]-=inventory[3][hotbarSelect][3][1]*1.08;
            }
            
            fragmentImg(x,y,world[Y][X][1],blockDurabilities[world[Y][X][0]]);
            
            if(world[Y][X][1]<=0){
              
                if(inventory[3][hotbarSelect][2]!==null){
                    
                    inventory[3][hotbarSelect][2]--;
                }
                
                returnDrops(X,Y,x,y,world[Y][X][0]);
                world[Y][X]=[0];
            }
            
        } else {
            
            returnDrops(X,Y,x,y,world[Y][X][0]);
            world[Y][X]=[0];
        }
        
    } else {
        
        world[Y][X][1]=blockDurabilities[world[Y][X][0]];
    }
    
    if(mouseClicked && world[Y][X][0]===0 && mouseX>x-30 && mouseX<x+30 && mouseY>y-30 && mouseY<y+30 && currentItem!==null && mouseButton===RIGHT && mouseY<500 && placeable[currentItem] || keys[32] && world[Y][X][0]===0 && mouseX>x-30 && mouseX<x+30 && mouseY>y-30 && mouseY<y+30 && currentItem!==null && mouseY<500 && placeable[currentItem] || mouseClicked && world[Y][X][0]===32 && mouseX>x-30 && mouseX<x+30 && mouseY>y-30 && mouseY<y+30 && currentItem!==null && mouseButton===RIGHT && mouseY<500 && placeable[currentItem] || keys[32] && world[Y][X][0]===32 && mouseX>x-30 && mouseX<x+30 && mouseY>y-30 && mouseY<y+30 && currentItem!==null && mouseY<500 && placeable[currentItem]){
        
        if(world[Y][X-1][0]!==0 || world[Y][X+1][0]!==0 || world[Y-1][X][0]!==0 || world[Y+1][X][0]!==0 || random(1)<0.05){
           
            hotbar[hotbarSelect][1]--;
            inventory[3][hotbarSelect][1]--;
            world[Y][X]=currentItem;
            load(X,Y);
        
        }
    }
};

var play=function(){
    
    colorMode(HSB);
    background(135, 255, sin(frameCount*0.1)*255+190);
    colorMode(RGB);
    walkSpeed=3;
    playerDamage=1;
    
    switch(inventory[3][hotbarSelect][0]){
        
        case 37:
            
            playerDamage=3;
            
        break;
        
    }
    
    for(var i=0;i<effects.length;i++){
        
        switch(effects[i][0]){
            
            case 0:
                
                playerDamage*=effects[i][1]*1.7;
                
            break;
            
            case 1:
                
                walkSpeed+=effects[i][1]*0.5;
                
            break;
        }
        
    }
    
    stroke(255,0,0);
    strokeWeight(5);
    line(0,yPos+120,600,yPos+120);
    noStroke();
    velX*=fric;
    xPos-=velX;
    yPos-=velY;
    
    if(keys[UP]|| keys[87] ){
        
        walkSpeed*=1.18;
    }
    
    if(keys[LEFT] || keys[65]){
        
        if(flying){
            
            velX=-30;
            
        } else if(charFacing==='left'){
            
            velX=-walkSpeed*1.8333;
            
        } else if(charFacing==='right'){
            
            velX=-walkSpeed;
        }
        
    } else if(keys[RIGHT] || keys[68]){
        
        if(flying){
            
            velX=30;
            
        } else if(charFacing==='right'){
            
            velX=walkSpeed*1.8333;
            
        } else if(charFacing==='left'){
            
            velX=walkSpeed;
        }
    }
    
    if(keys[DOWN] && flying || keys[83] && flying){
        
        velY=7;
    }
    
    if(!flying && !floored && !grappling){
        
        velY+=grav;
        
    } else {
        
        velY*=fric;
    }
    
    try{
        
        grappling.update();
        
    } catch(e){}
    
    textAlign(LEFT,CENTER);
    
    for(var Y=constrain(round((-yPos+300)*0.01665)-6,0,world.length-1);Y<constrain(round((-yPos+300)*0.01665)+9,0,world.length-1);Y++){
        
        for(var X=constrain(round((-xPos+300)*0.01665)-1,0,world[Y].length-1);X<constrain(round((-xPos+300)*0.01665)+14,0,world[Y].length-1);X++){
            
            var x=X*60+xPos-300;
            var y=Y*60+yPos;
            
            if(collideable[world[Y][X][0]]){
                
                if(!flying || world[Y][X][0]===24){
                    
                    updateBlockCollision(X,Y,x,y);
                }
            }
            
            renderBlocks(X,Y,x,y);
            interactBlocks(X,Y,x,y);
            
            if(floor(random(1,8000))===1 && world[Y+1][X][0]===1 && world[Y][X][0]===0 && mobs.length<=20){
                
                mobs.push(new mob(x-xPos,y-yPos,mobTypes[floor(random(mobTypes.length))]));
            }
            
            if(330>x-30 && 330<x+30 && 330>y-30 && 330<y+30 && f3){
                colorMode(HSB);
                fill(135, 0, -(sin(frameCount*0.1)*255+190)+255);
                text('X,Y:  '+X+', '+Y,20,20);
                text('biome: '+world[Y][X-5][10],20,40);
                text('seed: '+seed,20,60);
                text('entities: '+(mobs.length+items.length+projectiles.length),20,80);
                text('particles: '+particles.length,20,100);
                text('light level: '+world[Y][X][12],20,120);
                text('frame rate: '+this.__frameRate,20,140);
                colorMode(RGB);
                
                if(keys[8] && invTimer>10){
                    
                    invTimer=0;
                    explosion(X,Y,4.1);
                }
            }
        }
    }
    
    textAlign(CENTER,CENTER);
    
    if(keys[UP] && flying || keys[87] && flying){
        
        velY=-7;
    }
    
    if(xPos>worldRange[0] && velX<0){
        
        velX=0;
    }
    
    if(yPos>100 && velY<0){
        
        velY=0;
    }
    
    if(caves.length>=4){
        
        caves.splice(floor(random(caves.length-1)));
        
    }
    
    if(xPos<worldRange[1]+600){
        
        genWorld();
    }
    
    updateChar();
    
    if(keys[69] && invTimer>20){
        
        gamePage='inventory';
        invTimer=0;
    }
    
    if(effects.length>0 && (frameCount/50)%1===0){
        
        emitParticle(300-xPos,270-yPos,'potion_cloud',undefined,random(-2,2),0,undefined,potionColors[effects[0][0]]);
        
    }
    
    for(var i=0;i<effects.length;i++){
        
        effects[i][2]--;
        
        var x=-(constrain(i,0,7)*45)+575;
        var y=25;
        fill(0);
        stroke(0,0,130);
        strokeWeight(3);
        rect(x,y,40,40,5);
        noStroke();
        
        switch(effects[i][0]){
            
            case 0:
                
                fill(173, 125, 12);
                stroke(0);
                strokeWeight(0.5);
                translate(x,y);
                rotate(-45);
                rect(-6,1,22,4);
                fill(200);
                translate(0,1.3);
                rotate(90);
                beginShape();
                vertex(-4,+9);
                vertex(+4,+9);
                vertex(+6,-7);
                vertex(0,-18);
                vertex(-6,-7);
                endShape(CLOSE);
                resetMatrix();
                noStroke();
            
            break;
            
            case 1:
                
                fill(74, 117, 247);
                rect(x-5,y,7,15);
                fill(242, 205, 138);
                rect(x-4.7,y-7,7,7);
                fill(173, 250, 245);
                rect(x+7.5,y-7,10,2,5);
                rect(x+7.5,y,10,2,5);
                rect(x+7.5,y+7,10,2,5);
                
            break;
        }
        
        if(mouseX>x-20 && mouseX<x+20 && mouseY>y-20 && mouseY<y+20){
            fill(0);
            text(round(effects[i][2]/60),x,y+35);
        }
        
        if(effects[i][2]<=0){
            
            effects.splice(i,1);
        }
    }
    
    if(mouseIsPressed && mouseButton===RIGHT || keys[32]){
        
        if(edible[inventory[3][hotbarSelect][0]]){
            
            eatTimer++;
            
        } else {
        
            eatTimer=0;
        }
        
        if(inventory[3][hotbarSelect][0]===40){
            
            bowTimer++;
            
        } else {
            
            bowTimer=0;
        }
        
        if(inventory[3][hotbarSelect][0]===41){
            
            throwTimer++;
            
        } else {
            
            throwTimer=0;
        }
    }
    
    if(eatTimer>100){
        
        switch(inventory[3][hotbarSelect][0]){
            
            case 38:
                
                effects.push([0,1,3600]);
                
            break;
            
            case 39:
                
                effects.push([1,2,3600]);
                
            break;
        }
        
        inventory[3][hotbarSelect][1]--;
        
    }
    
    if(bowTimer>100){
        
        projectiles.push(new projectile(300-xPos,270-yPos,'arrow',undefined,1,7.5));
        inventory[3][hotbarSelect][2]--;
        bowTimer=0;
    }
    
    if(throwTimer>75){
        
        projectiles.push(new projectile(300-xPos,270-yPos,'ender_pearl',undefined,1,7.5));
        inventory[3][hotbarSelect][1]--;
        throwTimer=0;
    }
    
    mobRun();
    itemRun();
    textSize(14);
    
    for(var i=0;i<hotbar.length;i++){
        
        fill(0,0,0,100);
        stroke(200);
        strokeWeight(5);
        rect(i*40+140,550,40,40,4);
        hotbar[i][0]=inventory[3][i][0];
        hotbar[i][1]=inventory[3][i][1];
        hotbar[i][2]=inventory[3][i][2];
        hotbar[i][3]=inventory[3][i][3];
        noStroke();
        renderItems(hotbar[i][0],i*40+140,550,hotbar[i][3][0]);
        updateHotbar(i);
        currentItem=hotbar[hotbarSelect][0];
        fill(255);
        
        if(hotbar[i][1]!==0 && hotbar[i][1]!==1 && hotbar[i][0]!==0){
            
            text(hotbar[i][1],i*40+152,560);
        }
        
        if(hotbar[i][1]<=0){
            
            inventory[3][i][0]=0;
            inventory[3][i][1]=0;
        }
        
        if(hotbar[i][2]<=0 && hotbar[i][2]!==null){
            
            inventory[3][i][1]--;
        }
        
        if(hotbar[i][2]!==null && hotbar[i][0]!==0){
            
            if(toolDurabilities[hotbar[i][0]]!==null){
                
                fill(0);
                rectMode(LEFT);
                rect(i*40+126,565,30,5);
                colorMode(HSB);
                fill((hotbar[i][2]/toolDurabilities[hotbar[i][0]])*85,255,255);
                rect(i*40+126,565,(hotbar[i][2]/toolDurabilities[hotbar[i][0]])*30,5);
                rectMode(CENTER);
                colorMode(RGB);
                
            }
        }
    }
    
    stroke(255);
    strokeWeight(6);
    noFill();
    rect(hotbarSelect*40+140,550,40,40,3);
    noStroke();
    fill(255);
    rect(mouseX,mouseY,25,3);
    rect(mouseX,mouseY,3,25);
    
    if(mouseX>300){
        
        charFacing='right';
        
    } else {
        
        charFacing='left';
    }
    
    for(var i=particles.length-1;i>=0;i--){
        
        particles[i].update();
        
    }
    
    for(var i=projectiles.length-1;i>=0;i--){
        
        projectiles[i].update();
    }
};

var inventoryPage=function(){
    
    if(keys[69] && invTimer>20){
        
        gamePage='play';
        invTimer=0;
        itemHovering=[null,0,null,[null,null]];
        
        for(var Y=0;Y<invCrafting.length;Y++){
            
            for(var X=0;X<invCrafting[Y].length;X++){
                
                if(invCrafting[Y][X][0]!==0){
                    
                    for(var i=0;i<invCrafting[Y][X][1];i++){
                        
                        items.push(new item(300-xPos,270-yPos,invCrafting[Y][X][0],'thrown',invCrafting[Y][X][2],invCrafting[Y][X][3]));
                        
                    }
                }
                
                invCrafting[Y][X][0]=0;
                invCrafting[Y][X][1]=0;
                invCrafting[Y][X][2]=null;
                invCrafting[Y][X][3]=[null,null];
            }
        }
    }
    
    fill(200);
    rect(310,290,400,350,15);    
    fill(220);
    rect(300,300,400,350,15);
    fill(50);
    rect(200,200,70,130,5);
    fill(190);
    rect(300,450,395,45,5);
    fill(245);
    
    for(var x=50;x<230;x+=20){
        
        for(var y=1;y<5;y++){
            
            rect(x*2.2+15,y*45+270,35,35,3);
        }
    }
    
    rect(330,175,35,35,3);
    rect(330,215,35,35,3);
    rect(370,175,35,35,3);
    rect(370,215,35,35,3);
    rect(448,195,35,35,3);
    rect(130,150,30,30,3);
    rect(130,185,30,30,3);
    rect(130,220,30,30,3);
    rect(130,255,30,30,3);
    
    for(var Y=0;Y<inventory.length;Y++){
        
        for(var X=0;X<inventory[Y].length;X++){
            
            var x=X*44+125;
            var y=Y*45+315;
            updateInventory(X,Y,x,y);
            
            if(inventory[Y][X][1]>maxStacks[inventory[Y][X][0]] && inventory[Y][X][0]!==0){
                
                for(var i=0;i<inventory[Y][X][1]-maxStacks[inventory[Y][X][0]];i++){
                    
                    addItem(inventory[Y][X][0],inventory[Y][X][2],inventory[Y][X][3]);
                }
                
                inventory[Y][X][1]=maxStacks[inventory[Y][X][0]];
            }
            
            if(inventory[Y][X][2]<=0 && inventory[Y][X][2]!==null){
                
                inventory[Y][X][1]--;
            }
        }
    }
    
    for(var Y=0;Y<invCrafting.length;Y++){
        
        for(var X=0;X<invCrafting[Y].length;X++){
            
            var x=X*40+330;
            var y=Y*40+175;
            updateInvCrafting(X,Y,x,y);
        }
    }
    
    var x=450;
    var y=195;
    runInvRecipes();
    updateInvOutput(x,y);
    
};

var craftingPage=function(){
    
    if(keys[69] && invTimer>20){
        
        gamePage='play';
        invTimer=0;
        itemHovering=[null,0,null,[null,null]];
        
        for(var Y=0;Y<tabCrafting.length;Y++){
            
            for(var X=0;X<tabCrafting[Y].length;X++){
                
                if(tabCrafting[Y][X][0]!==0){
                    
                    for(var i=0;i<tabCrafting[Y][X][1];i++){
                        
                        items.push(new item(300-xPos,270-yPos,tabCrafting[Y][X][0],'thrown',tabCrafting[Y][X][2],tabCrafting[Y][X][3]));
                        
                        
                    }
                }
                
                tabCrafting[Y][X][0]=0;
                tabCrafting[Y][X][1]=0;
                tabCrafting[Y][X][2]=null;
                tabCrafting[Y][X][3]=[null,null];
            }
        }
        
    }
    
    fill(200);
    rect(310,290,400,350,15);    
    fill(220);
    rect(300,300,400,350,15);
    fill(190);
    rect(300,450,395,45,5);
    fill(245);
    rect(365,215,35,35,3);
    
    for(var x=50;x<230;x+=20){
        
        for(var y=1;y<5;y++){
            
            rect(x*2.2+15,y*45+270,35,35,3);
            
        }
    }
    
    for(var Y=0;Y<tabCrafting.length;Y++){
        
        for(var X=0;X<tabCrafting[Y].length;X++){
            
            var x=X*45+190;
            var y=Y*45+170;
            fill(245);
            rect(x,y,35,35,3);
            updateTabCrafting(X,Y,x,y);
            
        }
    }
    
    var x=365;
    var y=215;
    updateTabOutput(x,y);
    runTabRecipes();
    
    for(var Y=0;Y<inventory.length;Y++){
        
        for(var X=0;X<inventory[Y].length;X++){
            
            var x=X*44+125;
            var y=Y*45+315;
            updateInventory(X,Y,x,y);
            
        }
    }
    
};

draw=function(){
    
    switch(gamePage){
        
        case 'play':
            
            play();
            
        break;
        
        case 'inventory':
            
            inventoryPage();
            
        break;
        
        case 'craftingTable':
            
            craftingPage();
            
        break;
        
        case 'furnace':
            
            furnacePage();
            
        break;
        
        case 'chest':
            
            chestPage();
            
        break;
    }
    
    if(itemHovering[0]===null){
        
        itemHovering[1]=0;
    }
    
    if(itemHovering[1]<=0){
        
        itemHovering=[null,0];
    }
    
    if(itemHovering[1]>maxStacks[itemHovering[0]]){
        
        for(var i=0;i<itemHovering[1]-maxStacks[itemHovering[0]];i++){
            
            addItem(itemHovering[0],itemHovering[2],itemHovering[3]);
        }
        
        itemHovering[1]=maxStacks[itemHovering[0]];
    }
    
    if(inventory[3][hotbarSelect][0]===0 || inventory[3][hotbarSelect][1]<=0){
        
        inventory[3][hotbarSelect][3]=[null,null];
    }
    
    mouseClicked=false;
    invTimer++;
    fireAnimation++;
    
    if(keys[78]){
        
        background(255);
    }
};

keyPressed=function(){
    
    keys[keyCode]=true;
    
    if(keyCode===82){
        
        textureReload=random(-1000000,1000000);
    }
    
    if(keyCode===85){
        
        if(!grappling){
            
            grappling=new grapplingHook();
            
        } else {
            
            grappling=false;
        }
    }
    
    if(keyCode===49 || keyCode===50 || keyCode===51 || keyCode===52 || keyCode===53 || keyCode===54 || keyCode===55 || keyCode===56 || keyCode===57){
        
        hotbarSelect=keyCode-49;
    }
    
    if(keyCode===81 && hotbar[hotbarSelect][1]>=1 && hotbar[hotbarSelect][0]!==0){
        
        items.push(new item(300-xPos,270-yPos,hotbar[hotbarSelect][0],'thrown',hotbar[hotbarSelect][2],hotbar[hotbarSelect][3]));
        
        inventory[3][hotbarSelect][1]--;
        
    }
    
    if(keyCode===SHIFT){
        
        if(!flying){
            
            flying=true;
        } else{flying=false;}
    }
    
    if(keyCode===67){
        
        if(f3){
        
            f3=false;
        
        } else {
        
            f3=true;
        }
    }
    
};

keyReleased=function(){
    
    keys[keyCode]=false;
    
};

mouseReleased=function(){
    
    mouseClicked=true;
};

