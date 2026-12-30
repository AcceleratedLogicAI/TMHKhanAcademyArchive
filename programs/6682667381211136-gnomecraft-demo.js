
/*
  8/6/22 - v0.0.1:
    * Working camera & player
    * full world generation
    * Preliminary physics engine
    * plan
  
  8/11/22 - v0.0.3:
    * placing & inventory added
    * Engine objectified & standardized
    * Block drops and crude mining developed
    
  ...
  
  9/3/22 - v0.1.0:
    * mining is tool-dependent
    * Water & lava spread
    * "crouching" for player added
    * sand & gravel fall
    * object inheritence is optimized
  
  9/6/22 - v0.1.1:
    * Inventory appears
    * block ordering added
    * tootlips
  
  9/6/22 - v0.1.2:
    * Blocks can be combined in inventory
    * Mushrooms bounce the player
    * Mouse preview fixed
    * Mining fixed
  
  9/9/22 - v0.1.2:
    * Inventory bug resolved
    
*/

// GnomeCraft -- a VERY original game By HSstudent16
// Hopefully will be completed within the next millenia.
// Heavily inspired by Bennimus, but with original code.


/*
===========================================================
0: air              8: coal ore        16: cobblestone
1: dirt             9: iron ore        17: torch
2: grass           10: gold ore        18: crafting table
3: stone           11: emerald ore     19: ladder
4: log             12: lava            20: door
5: leaves          13: water           21: planks
6: sand            14: obsidian        22: chest
7: gravel          15: plant           23: furnace
===========================================================
24: coal block     32: flint           40: tnt
25: iron block     33: stick           41: portal
26: gold block     34: coal            42: bow
27: emerald block  35: ingot           43: arrow
28: bedrock        36: bullion         44: crystal
29: crystal ore    37: emerald         45: leather
30: crystal block  38: string          46: raw meat
31: glass          39: flint+stl/fire  47: cooked meat
===========================================================
48: bucket         56: shoes *
49: gp             57: sword +
50: mushroom**     58: pickaxe +
51: paper          59: axe +
52: lanterns       60: shovel +
53: helmet *       61: hoe +
54: suit *         62: brick
55: pants *        63: firecracker
===========================================================

bit mask (world blocks):

+------ Orientation (h/v for logs, l/r for doors & torches)
|+------- Light source (lit/not for furnace & lantern, bottom orientation for torches)
||   id
00 000000

bitmask (inventory):

 count stat   id
000000 0000 000000

-------------------------------

OJ Squid        -> raw meat
Skunk           -> Nothin' (particles, though)
+Butterflies    -> GP
+Flying monkeys -> Random
Pig             -> raw meat
Goat            -> string
Cow             -> leather
mining gnome    -> ore, rock, or tool
+Gnome archer   -> arrows
+Gnome soldier  -> Nothin'

-Gnome wizard (boss)
> butterflies
> flying monkeys
> Gnome soldiers
> Gnome archers

*/

/// jshint esnext:true, curly: false


// Block type data
function main () {
  var pjs = this;

  var WORLD_WIDTH  = 1024;
  var WORLD_HEIGHT = 256;
  
  var CHUNK_SIZE   = 256;
  
  
  // PJS Setup {
  var root = (function () {return this;}) (),
      ctx = pjs.externals.context;
      
  pjs.PJSCodeInjector.applyInstance = sq.constructor(
    'e','return (...a)=>new e(...a);'
  );
  var extend = sq.constructor (
    "s, f", 
    "class o extends s{constructor(...a){super(...a);f.apply(this, a);}}return o;"
  );
  
  var keys = [],
      rKeys = [],
      keyIsReleased = false,
      clicked = false;
  
  pjs.mouseClicked = function () {
    clicked = true;
  };
  pjs.keyPressed = function () {
    keys[this.keyCode] = true;
    keys[this.key.toString()] = true;
  };
  pjs.keyReleased = function () {
    delete keys[pjs.keyCode];
    rKeys[pjs.keyCode] = true;
    delete keys[pjs.key.toString()];
    rKeys[pjs.key.toString()] = true;
    keyIsReleased = true;
  };
  // }
   
  // World data
  var world = pjs.world = pjs.world  || (
    new root.ArrayBuffer(WORLD_WIDTH * WORLD_HEIGHT)
  );
  var chunks = pjs.chunks = pjs.chunks || [];
  
  function aabb (x1, y1, w1, h1, x2, y2, w2, h2) {
    return x1 + w1 > x2 && y1 + h1 > y2 && x1 < x2 + w2 && y1 < y2 + h2;
  }
  
  function noop () {}
  
  var blocks = [
    {
      name: "air",
      color: 0x00ffffff,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // air
    {
      name: "dirt",
      color: 0xff775500,
      transparent: false,
      durability: 5,
      mining: 0,
      placing: 1,
      tool: 61,
      drops: [1]
    }, // dirt
    {
      name: "grass",
      color: 0xff775500,
      transparent: false,
      durability: 5,
      mining: 0,
      placing: 1,
      tool: 61,
      drops: [1]
    }, // grass (block)
    {
      name: "stone",
      color: 0xff7f7f7f,
      transparent: false,
      durability: 25,
      mining: 1,
      placing: 1,
      tool: 58,
      drops: [16]
    }, // stone
    {
      name: "log",
      color: 0xff664400,
      transparent: false,
      durability: 10,
      mining: 0,
      placing: 2,
      tool: 60,
      drops: [4]
    }, // log
    {
      name: "leaves",
      color: 0xff00c000,
      transparent: true,
      durability: 4,
      mining: 0,
      placing: 0,
      tool: 62,
      drops: [0, 0, 0, 0, 0, 0, 33]
    }, // leaves
    {
      name: "sand",
      color: 0xfff4e490,
      transparent: false,
      durability: 4,
      mining: 0,
      placing: 1,
      tool: 61,
      drops: [6]
    }, // sand
    {
      name: "gravel",
      color: 0xff90afaf,
      transparent: false,
      durability: 5,
      mining: 0,
      placing: 1,
      tool: 61,
      drops: [7, 7, 7, 7, 32]
    }, // gravel
    {
      name: "coal ore",
      color: 0xff202020,
      transparent: false,
      durability: 35,
      mining: 1,
      placing: 1,
      tool: 58,
      drops: [34]
    }, // coal ore
    {
      name: "iron ore",
      color: 0xffc4a54e,
      transparent: false,
      durability: 45,
      mining: 2,
      placing: 1,
      tool: 58,
      drops: [9]
    }, // iron ore
    {
      name: "gold ore",
      color: 0xffefd912,
      transparent: false,
      durability: 50,
      mining: 3,
      placing: 1,
      tool: 58,
      drops: [10]
    }, // gold ore
    {
      name: "emerald ore",
      color: 0xff00cd40,
      transparent: false,
      durability: 65,
      mining: 3,
      placing: 1,
      tool: 58,
      drops: [37]
    }, // emerald ore
    {
      name: "lava",
      color: 0xffff7f00,
      transparent: !true,
      durability: 0,
      mining: 1,
      placing: 0,
      tool: 48,
      drops: []
    }, // lava
    {
      name: "water",
      color: 0x7f0000ff,
      transparent: !true,
      durability: 0,
      mining: 1,
      placing: 0,
      tool: 48,
      drops: []
    }, // water
    {
      name: "obsidian",
      color: 0xff3b0456,
      transparent: false,
      durability: 100,
      mining: 4,
      placing: 1,
      tool: 58,
      drops: [14]
    }, // obsidian
    {
      name: "plant",
      color: 0xff80b75c,
      transparent: true,
      durability: 2,
      mining: 0,
      placing: 1,
      tool: 61,
      drops: [15]
    }, // grass (plant)
    {
      name: "cobblestone",
      color: 0xff7f7f7f,
      transparent: false,
      durability: 25,
      mining: 1,
      placing: 1,
      tool: 58,
      drops: [16]
    }, // cobblestone
    {
      name: "torch",
      color: 0xff8e592b,
      transparent: true,
      durability: 0,
      mining: 0,
      placing: 3,
      tool: 0,
      drops: [17]
    }, // torch
    {
      name: "crafting table",
      color: 0xFFBFA559,
      transparent: false,
      durability: 12,
      mining: 0,
      placing: 1,
      tool: 59,
      drops: [18]
    }, // crafting table
    {
      name: "ladder",
      color: 0xFFBFA559,
      transparent: true,
      durability: 8,
      mining: 0,
      placing: 1,
      tool: 59,
      drops: [19]
    }, // ladder
    {
      name: "door",
      color: 0xFFBFA559,
      transparent: true,
      durability: 14,
      mining: 0,
      placing: 2,
      tool: 59,
      drops: [20]
    }, // door
    {
      name: "planks",
      color: 0xFFBFA559,
      transparent: false,
      durability: 10,
      mining: 0,
      placing: 1,
      tool: 59,
      drops: [21]
    }, // planks
    {
      name: "chest",
      color: 0xFFBFA559,
      transparent: false,
      durability: 15,
      mining: 0,
      placing: 1,
      tool: 59,
      drops: [22]
    }, // chest
    {
      name: "furnace",
      color: 0xff505050,
      transparent: false,
      durability: 25,
      mining: 1,
      placing: 1,
      tool: 58,
      drops: [23]
    }, // furnace
    {
      name: "coal block",
      color: 0xff202020,
      transparent: false,
      durability: 30,
      mining: 1,
      placing: 1,
      tool: 58,
      drops: [9250]
    }, // coal block
    {
      name: "iron block",
      color: 0xffd0d0d0,
      transparent: false,
      durability: 40,
      mining: 2,
      placing: 1,
      tool: 58,
      drops: [9251]
    }, // iron block
    {
      name: "gold block",
      color: 0xffefd912,
      transparent: false,
      durability: 45,
      mining: 3,
      placing: 1,
      tool: 58,
      drops: [9252]
    }, // gold block
    {
      name: "emerald block",
      color: 0xff00cd40,
      transparent: false,
      durability: 60,
      mining: 3,
      placing: 1,
      tool: 58,
      drops: [9253]
    }, // emerald block
    {
      name: "bedrock",
      color: 0xff505050,
      transparent: false,
      durability: 100,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // bedrock
    {
      name: "crystal ore",
      color: 0xffa0ffff,
      transparent: false,
      durability: 100,
      mining: 4,
      placing: 0,
      tool: 58,
      drops: [44]
    }, // Crystal ore
    {
      name: "crystal block",
      color: 0xffa0ffff,
      transparent: false,
      durability: 90,
      mining: 4,
      placing: 1,
      tool: 58,
      drops: [8236]
    }, // crystal block
    {
      name: "glass block",
      color: 0x00ffffff,
      transparent: true,
      durability: 2,
      mining: 0,
      placing: 1,
      tool: 62,
      drops: []
    }, // glass
    {
      name: "flint",
      color: 0xff2f2f3a,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // Flint
    {
      name: "stick",
      color: 0xff8e592b,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // Stick
    {
      name: "coal",
      color: 0xff202020,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // Coal
    {
      name: "iron ingot",
      color: 0xffd0d0d0,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // ingot
    {
      name: "gold ingot",
      color: 0xffefd912,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // bullion
    {
      name: "emerald",
      color: 0xff00cd40,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // emerald
    {
      name: "string",
      color: 0xffe7e7e7,
      transparent: true,
      durability: 5,
      mining: 0,
      placing: 1,
      tool: 0,
      drops: []
    }, // string
    {
      name: "flint + steel",
      color: 0xffd0d0d0,
      transparent: true,
      durability: 0,
      mining: 0,
      placing: 1,
      tool: 0,
      drops: []
    }, // flint+steel
    {
      name: "tnt",
      color: 0xffa70000,
      transparent: false,
      durability: 5,
      mining: 0,
      placing: 1,
      tool: 0,
      drops: [40]
    }, // tnt
    {
      name: "you shouldn't see this :(",
      color: 0x7fff00ff,
      transparent: false,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // portal
    {
      name: "bow",
      color: 0xff8e592b,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // Bow
    {
      name: "arrow",
      color: 0xff8e592b,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // Arrow
    {
      name: "crystal",
      color: 0xffa0ffff,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // crystal
    {
      name: "leather",
      color: 0xff803d27,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // leather
    {
      name: "raw porkchop",
      color: 0xfffa8072,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // raw meat
    {
      name: "cooked porkchop",
      color: 0xff803d27,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // cooked meat
    {
      name: "bucket",
      color: 0xffd0d0d0,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // bucket
    {
      name: "gunpowder",
      color: 0xffa0a0a0,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // GP
    {
      name: "mushroom",
      color: 0xff2345ff,
      transparent: true,
      durability: 0,
      mining: 0,
      placing: 1,
      tool: 0,
      drops: [50]
    }, // mushroom
    {
      name: "paper",
      color: 0xffd0d0d0,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // paper
    {
      name: "lantern",
      color: 0xffa0ffff,
      transparent: true,
      durability: 0,
      mining: 0,
      placing: 1,
      drops: [52]
    }, // lantern
    {
      name: "helmet",
      color: 0x00ffffff,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // helment
    {
      name: "suit of armor",
      color: 0x00ffffff,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // Suit
    {
      name: "pants",
      color: 0x00ffffff,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // pants
    {
      name: "shoes",
      color: 0x00ffffff,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // shoes
    {
      name: "sword",
      color: 0x00ffffff,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // sword
    {
      name: "pickaxe",
      color: 0x00ffffff,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // pickaxe
    {
      name: "axe",
      color: 0x00ffffff,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // axe
    {
      name: "shovel",
      color: 0x00ffffff,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // shovel
    {
      name: "flyswatter",
      color: 0x00ffffff,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    }, // flyswatter
    {
      name: "stone bricks",
      color: 0xff7f7f7f,
      transparent: false,
      durability: 30,
      mining: 1,
      placing: 1,
      tool: 58,
      drops: [62]
    }, // stone bricks
    {
      name: "firecracker",
      color: 0xffff0000,
      transparent: true,
      durability: 0,
      mining: 7,
      placing: 0,
      tool: 0,
      drops: []
    } // Firecracker
  ];
  
  var armourColors = [
    0xFFBFA559,
    0xff803d27,
    0xffd0d0d0,
    0xffefd912,
    0xff00cd40,
    0xffa0ffff
  ];
  var toolColors = [
    0xFFBFA559,
    0xff7f7f7f,
    0xffd0d0d0,
    0xffefd912,
    0xff00cd40,
    0xffa0ffff
  ];
  
  var cam = {
    x: 0,
    y: 0,
    width: 16,
    height: 16,
    bw: width / 16,
    bh: height / 16
  };
  
  var scene = {
    page: "game",
    popup: "none"
  };
  
  
  function paintSideSprite (id) {
    var mode_id = id,
        fill = this.fill,
        stroke = this.stroke,
        noStroke = this.noStroke,
        rect = this.rect,
        arc = this.arc,
        line = this.line,
        strokeCap = this.strokeCap,
        strokeWeight = this.strokeWeight,
        strokeJoin = this.strokeJoin,
        ellipse = this.ellipse,
        ctx = this.externals.context,
        triangle = this.triangle,
        noFill = this.noFill,
        beginShape = this.beginShape,
        endShape = this.endShape,
        vertex = this.vertex,
        quad = this.quad;
    id &= 63;
    if (!blocks[id].transparent) {
      if (id > 7 && id < 12) {
        fill (blocks[3].color);
      } else {
        fill (blocks[id].color);
      }
      rect (0, 0, 10, 10);
    }
    switch (mode_id) {
      case 2: // {
        fill (10, 173, 10);
        rect (0, 0, 10, 2);
        rect (1, 2, 2, 2, 0, 0, 0.5, 0.5);
        rect (3, 2, 2.5, 1, 0, 0, 0.5, 0);
        rect (8, 2, 1.5, 1, 0, 0, 0.5, 0.5);
        break; // }
      case 5: // {
        fill (blocks[id].color);
        rect (0, 0, 2.5, 2.5, 0.5);
        rect (0, 5, 2.5, 2.5, 0.5);
        rect (5, 5, 2.5, 2.5, 0.5);
        rect (5, 0, 2.5, 2.5, 0.5);
        rect (2.5, 2.5, 2.5, 2.5, 0.5);
        rect (2.5, 7.5, 2.5, 2.5, 0.5);
        rect (7.5, 2.5, 2.5, 2.5, 0.5);
        rect (7.5, 7.5, 2.5, 2.5, 0.5);
        break; // }
      case 8: // {
      case 9: // {
      case 10: // {
      case 11: // {
        fill (blocks[id].color);
        rect (2, 3, 3, 1.5, 0.5, 0, 0.5, 0.5);
        rect (3.5, 1.5, 3, 1.5, 0.5, 0.5, 0.5, 0);
        rect (3, 2.5, 2.5, 1);
        rect (6, 5, 2, 3.5, 0.5, 0.5, 0.5, 0);
        rect (5, 6.5, 1, 2, 0.5, 0, 0, 0.5);
        rect (8, 5.5, 1, 2, 0, 0.5, 0.5, 0);
        rect (1.5, 6, 1.5, 1.5, 0.5);
        fill (0xff7f7f7f);
        rect (3, 2.5, 0.5, 0.5, 0, 0, 0.5, 0);
        rect (5, 3, 0.5, 0.5, 0.5, 0, 0, 0);
        break; // }
      case 15: // {
        fill (blocks[id].color);
        rect (0, 9, 10, 1);
        rect (0.5, 4.5, 1, 4.5, 0.5, 0.5, 0, 0);
        rect (2.5, 3.5, 1, 5.5, 0.5, 0.5, 0, 0);
        rect (4.5, 5.5, 1, 3.5, 0.5, 0.5, 0, 0);
        rect (8.5, 5, 1, 4, 0.5, 0.5, 0, 0);
        rect (6.5, 4, 1, 5, 0.5, 0.5, 0, 0);
        break; // }
      case 16: // {
        fill (255, 64);
        rect (2.5, 2, 3, 3, 0.5);
        rect (0.5, 5.5, 2, 2, 0.5);
        rect (3.5, 6, 3.5, 3.5, 0.5);
        rect (6.5, 2.5, 2.5, 2.5, 0.5);
        rect (7.5, 5.5, 2, 2, 0.5);
        rect (6, 0.5, 1.5, 1.5, 0.5);
        rect (0.5, 3, 1.5, 1.5, 0.5);
        rect (0, 0, 2.5, 2.0, 0, 0, 0.5, 0);
        rect (0, 8.5, 2.5, 1.5, 0, 0.5, 0, 0);
        rect (8.5, 8.5, 1.5, 1.5, 0.5, 0, 0, 0);
        rect (8.5, 0, 1.5, 2.0, 0, 0, 0, 0.5);
        break; // }
      case 17: // {
        fill (255, 255, 0, 32);
        ellipse (6, 4.5, 8, 8);
        ellipse (5, 5, 10, 10);
        this.pushMatrix();
        this.translate(10, 8);
        this.rotate (45);
        fill (blocks[id].color);
        rect (-4, -1, 5, 2);
        fill (255, 255, 63);
        rect (-6, -1, 2, 2, 0.5, 0, 0, 0.5);
        this.popMatrix();
        break; // }
      case 145: // {
        fill (255, 255, 0, 32);
        ellipse (4, 4.5, 8, 8);
        ellipse (5, 5, 10, 10);
        this.pushMatrix();
        this.translate (0, 8);
        this.rotate (-45);
        fill (blocks[id].color);
        rect (-1, -1, 5, 2);
        fill (255, 255, 63);
        rect (4, -1, 2, 2, 0, 0.5, 0.5, 0);
        this.popMatrix();
        break; // }
      case 81: // {
        fill (255, 255, 0, 32);
        ellipse (5, 5, 8, 8);
        ellipse (5, 5, 10, 10);
        fill (blocks[id].color);
        rect (4, 6, 2, 4);
        fill (255, 255, 63);
        rect (4, 4, 2, 2, 0.5, 0.5, 0, 0);
        break; // }
      case 18: // {
        stroke(0, 64);
        strokeCap(SQUARE);
        strokeWeight(0.5);
        line (0, 2.4, 10, 2.5);
        line (0, 7.5, 10, 7.6);
        line (0, 10.1, 10, 10);
        line (0, 5.1, 2.5, 5.05);
        line (6.5, 5.05, 10, 5);
        line (0, 0.1, 10, 0);
        noStroke();
        fill (0xFFdFc579);
        rect (1, -1, 8, 2, 0, 0, 1, 1);
        this.pushMatrix();
        this.translate (5, 5);
        this.rotate (-45);
        fill (0xff8f8f8f);
        rect (-1.5, -2.5, 3, 2, 0.5);
        fill (0xff8e592b);
        rect (-0.5, -0.5, 1, 3);
        this.popMatrix();
        break; // }
      case 19: // {
        stroke(0xff8e592b);
        strokeWeight (1.0001);
        strokeCap (SQUARE);
        line (2.5, 0, 2.5, 10);
        line (7.5, 0, 7.5, 10);
        stroke (blocks[id].color);
        strokeCap (ROUND);
        line (1.5, 1, 8.5, 1);
        line (1.5, 3, 8.5, 4);
        line (1.5, 6, 8.5, 6);
        line (1.5, 9, 8.5, 8);
        break; // }
      // Door, closed right
      case 20: // {
      case 276: // {
        fill (blocks[id].color);
        rect (7, 0, 2, 10);
      break; // }
      // Door, open top right
      case 340: // {
        fill (blocks[id].color);
        rect (1, 0, 8, 2);
        rect (1, 8, 8, 2);
        rect (1, 2, 1, 6);
        rect (8, 2, 1, 6);
        rect (4.75, 2, 0.5, 6);
        rect (2, 4.75, 6, 0.5);
        fill (0xff808080);
        arc (2, 10, 1, 1, 180, 360);
        break; // }
      // Door, open bottom right
      case 84: // {
        fill (blocks[id].color);
        rect (1, 0, 8, 10);
        fill (0xff808080);
        arc (2, 0, 1, 1, 0, 180);
        break; // }
      // Door, closed left
      case 404: // {
      case 148: // {
        fill (blocks[id].color);
        rect (1, 0, 2, 10);
        break; // }
      // Door, open top left
      case 468: // {
        fill (blocks[id].color);
        rect (1, 0, 8, 2);
        rect (1, 8, 8, 2);
        rect (1, 2, 1, 6);
        rect (8, 2, 1, 6);
        rect (4.75, 2, 0.5, 6);
        rect (2, 4.75, 6, 0.5);
        fill (0xff808080);
        arc (8, 10, 1, 1, 180, 360);
        break; // }
      // Door, open bottom left
      case 212: // {
        fill (blocks[id].color);
        rect (1, 0, 8, 10);
        fill (0xff808080);
        arc (8, 0, 1, 1, 0, 180);
        break; // }
      case 21: // {
        stroke(0, 64);
        strokeCap(SQUARE);
        strokeWeight(0.5);
        line (0, 2.4, 10, 2.5);
        line (0, 7.5, 10, 7.6);
        line (0, 10.1, 10, 10);
        line (0, 5.1, 10, 5);
        line (0, 0.1, 10, 0);
        break; // }
      case 22: // {
        fill (20);
        rect (0, 3, 10, 0.5);
        fill (255, 255, 10);
        rect (4, 2.5, 2, 2, 0.5);
        fill (0);
        rect (4.5, 3, 1, 1, 0.25);
        break; // }
      case 23: // {
        fill (20);
        rect (2.5, 1.5, 5, 1, 0.25);
        rect (2, 6, 6, 4);
        stroke (0xff7f7f7f);
        strokeCap(SQUARE);
        strokeWeight (0.5);
        arc (5, 7, 6, 6, 180, 360);
        line (2, 6, 2, 10);
        line (8, 6, 8, 10);
        break; // }
      case 24: // {
      case 25: // {
      case 26: // {
      case 27: // {
      case 30: // {
        fill (0, 64);
        triangle (0.5, 3, 1.5, 8.5, 0.5, 8.5);
        arc (1.5, 8.5, 2, 2, 90, 180);
        triangle (1.5, 8.5, 7, 9.5, 1.5, 9.5);
        fill (255, 64);
        triangle (3, 0.5, 8.5, 1.5, 8.5, 0.5);
        arc (8.5, 1.5, 2, 2, 270, 360);
        triangle (8.5, 1.5, 9.5, 7, 9.5, 1.5);
        break; // }
      case 31: // {
        fill (0, 64);
        triangle (0.5, 3, 1.5, 8.5, 0.5, 8.5);
        arc (1.5, 8.5, 2, 2, 90, 180);
        triangle (1.5, 8.5, 7, 9.5, 1.5, 9.5);
        fill (255, 64);
        triangle (3, 0.5, 8.5, 1.5, 8.5, 0.5);
        arc (8.5, 1.5, 2, 2, 270, 360);
        triangle (8.5, 1.5, 9.5, 7, 9.5, 1.5);
        noFill ();
        stroke (255);
        strokeWeight (0.5);
        rect (0, 0, 10, 10);
        break; // }
      case 29: // {
        fill (0xff505050);
        rect (0, 0, 10, 10);
        fill (blocks[id].color);
        rect (1, 1, 1, 1, 0.25);
        rect (3.5, 1.25, 1.25, 1.25, 0.25);
        rect (8.5, 1.5, 1.25, 1.25, 0.25);
        rect (6, 0.5, 0.75, 0.75, 0.25);
        break; // }
      case 32: // {
        fill (blocks[id].color);
        stroke(blocks[id].color);
        strokeWeight(1.0001);
        strokeJoin(ROUND);
        beginShape();
        vertex (2, 2);
        vertex (8, 1.5);
        vertex (7, 6.5);
        vertex (6, 8);
        vertex (3, 6.5);
        endShape(CLOSE);
        fill (0xff7f7f9f);
        stroke(0xff7f7f9f);
        strokeWeight(0.5);
        quad (
          5, 2.25,
          7.5, 2,
          7.1, 4,
          6, 5.1
        );
      break; // }
      case 33: // {
        stroke(blocks[id].color);
        strokeWeight(1.5);
        strokeJoin(ROUND);
        line (1, 1, 9, 9);
        break; // }
      case 34: // {
        fill (blocks[id].color);
        rect (1, 1, 7, 7, 1);
        fill (0xff7f7f7f);
        rect (5, 2, 2, 2, 0.5);
        break; // }
      case 35: // {
      case 36: // {
        strokeJoin(ROUND);
        strokeWeight(0.5);
        stroke(blocks[id].color);
        fill (blocks[id].color);
        beginShape();
        vertex(4.5, 7.5);
        vertex(8.5, 5);
        vertex(8.5, 3);
        vertex(5.5, 2.5);
        vertex(1.5, 4);
        vertex(1.5, 6.5);
        endShape(CLOSE);
        fill (255, 64);
        noStroke();
        quad (
          1.5, 4,
          5.5, 2.5,
          8.5, 3,
          4.5, 4.75
        );
        fill (0, 64);
        triangle (
          1.5, 4,
          1.5, 6.5,
          4.5, 7.5
        );
        break; // }
      case 37: // {
        strokeJoin(ROUND);
        strokeCap(ROUND);
        strokeWeight(1);
        stroke(blocks[id].color);
        fill (blocks[id].color);
        quad (5, 2, 8, 5, 5, 8, 2, 5);
        strokeWeight(1.5);
        stroke(0, 64);
        quad (2.25, 5, 5, 7.75, 5.75, 7, 3, 4.25);
        stroke (255, 64);
        quad (5, 2.25, 7.75, 5, 6.75, 6, 4.25, 3);
        noStroke();
        fill (blocks[id].color);
        rect (3, 3, 4, 4, 1);
        break; // }
      case 38: // {
        strokeJoin (ROUND);
        strokeCap(ROUND);
        noFill();
        stroke(0, 64);
        strokeWeight(1);
        this.bezier(4.5, 0, 6.5, 2, 0.5, 4, 3.1, 7);
        this.bezier(5.5, 8, 10.5, 7, 2.5, 4, 4.5, 10);
        stroke (blocks[id].color);
        this.bezier(5, 0, 7, 2, 1, 4, 3.6, 7);
        this.bezier(6, 8, 11, 7, 3, 4, 5, 10);
        break; // }
      case 39: // {
        fill (0xff2f2f3a);
        stroke(0xff2f2f3a);
        strokeWeight(0.5);
        strokeJoin(ROUND);
        beginShape();
        vertex (2, 2);
        vertex (5, 1.75);
        vertex (4.5, 4.25);
        vertex (4, 5);
        vertex (2.5, 4.25);
        endShape(CLOSE);
        fill (0xff7f7f9f);
        stroke(0xff7f7f9f);
        strokeWeight(0.25);
        quad (
          3.5, 2.125,
          4.75, 2,
          4.505, 3,
          4, 3.505
        );
        stroke(blocks[id].color);
        fill (blocks[id].color);
        beginShape();
        vertex(6.25, 7.75);
        vertex(8.25, 6.5);
        vertex(8.25, 5.5);
        vertex(6.75, 5.25);
        vertex(4.75, 6);
        vertex(4.75, 7.25);
        endShape(CLOSE);
        fill (255, 64);
        noStroke();
        quad (
          4.75, 6,
          6.75, 5.25,
          8.25, 5.5,
          6.25, 6.5
        );
        fill (0, 64);
        triangle (
          4.75, 6,
          4.75, 7.25,
          6.25, 7.5
        );
        break; // }
      case 40: // {
        fill (255);
        noStroke();
        rect (0, 3, 10, 4);
        stroke(0);
        strokeWeight(0.5);
        line (0.5, 3.7, 2.5, 3.8);
        line (1.5, 3.5, 1.5, 6.5);
        line (4, 3.5, 4, 6.5);
        line (4, 6.2, 6, 3.8);
        line (6, 3.5, 6, 6.5);
        line (7.5, 3.7, 9.5, 3.8);
        line (8.5, 3.5, 8.5, 6.5);
        break; // }
      case 41: // {
        fill (0x1000ffff);
        rect (1, 1, 8, 8, 0.5);
        rect (2, 2, 6, 6, 1);
        rect (3, 3, 4, 4, 2);
      break; // }
      case 42: // {
        stroke(blocks[id].color);
        strokeWeight(1.5);
        strokeCap(ROUND);
        noFill();
        this.bezier(2, 8, 1, 4, 4, 1, 8, 2);
        stroke(255);
        strokeWeight(0.5);
        this.bezier(2.5, 8, 5, 7, 7, 5, 8, 2.5);
        break; // }
      case 43: // {
        strokeWeight(1);
        strokeCap(ROUND);
        strokeJoin(ROUND);
        stroke (0xffa00000);
        fill (0xffa00000);
        quad (
          7.5, 7, 9.5, 8,
          8, 9.5, 7, 7.5
        );
        stroke(blocks[id].color);
        line (2, 2, 8, 8);
        fill (0xff2f2f3a);
        stroke(0xff2f2f3a);
        strokeWeight(1);
        quad (
          1, 1, 3, 1.5, 1.5, 1.5, 1.5, 3);
        break; // }
      case 44: // {
        fill (blocks[id].color);
        rect (1, 6, 3, 4, 1, 0, 0, 0);
        rect (3, 1, 4, 9, 1, 1, 0, 0);
        rect (6, 4, 3, 6, 0, 1, 0, 0);
        fill (0, 16);
        rect (6, 4, 3, 6, 1, 1, 0, 0);
        fill (0, 32);
        rect (1, 6, 3, 4, 1, 1, 0, 0);
        break; // }
      case 45: // {
        fill (blocks[id].color);
        stroke (blocks[id].color);
        strokeWeight(0.5);
        strokeJoin(ROUND);
        strokeCap(ROUND);
        beginShape ();
        vertex (5, 1.5);
        vertex (9, 5.5);
        vertex (8, 5.5);
        vertex (8, 6.5);
        vertex (7, 7.5);
        vertex (6, 7.5);
        vertex (6, 8.5);
        vertex (2, 4.5);
        vertex (3, 3.5);
        vertex (4, 3.5);
        vertex (4, 2.5);
        vertex (5, 2.5);
        vertex (5, 1.5);
        endShape ();
        stroke (0, 64);
        line (4, 3.5, 5.5, 5);
        line (4, 5.5, 6, 7.5);
        line (5, 2.5, 8, 5.5);
        break; // }
      case 46: // {
      case 47: // {
        fill (0, 64);
        rect (1.5, 2.5, 4, 4, 1);
        rect (3.5, 5.5, 4, 4, 1);
        fill (blocks[id].color);
        quad (
          6, 2.5, 7.7, 5.1, 4, 7, 3, 5.5);
        rect (2, 2, 4, 4, 1);
        rect (4, 5, 4, 4, 1);
        if (mode_id === 47) {
          stroke (0, 64);
          strokeWeight (0.5);
          strokeCap (ROUND);
          line (3, 5, 5, 3);
          line (4.5, 6, 6.5, 4.5);
          line (5, 8, 7, 7);
        }
        break; // }
      case 48: // {
      case 112: // {
      case 176: // {
        fill (blocks[id].color);
        quad (2, 4, 8, 4, 7.5, 8, 2.5, 8);
        arc (5, 8, 5, 1.5, 0, 180);
        arc (5, 4, 6, 1.5, 180, 360);
        fill (0, 64);
        ellipse (5, 4, 6, 1.5);
        noFill();
        stroke(0xff505050);
        strokeWeight(0.5);
        strokeCap(ROUND);
        arc(5, 4, 5.5, 5, 180, 360);
        noStroke();
        if (mode_id === 112) {
          fill (blocks[12].color);
          ellipse (5, 4.25, 5, 1);
        } else if (mode_id === 176) {
          fill (blocks[13].color);
          ellipse (5, 4.25, 5, 1);
        }
        break; // }
      case 49: // {
        fill (blocks[id].color);
        ellipse (5, 6, 8, 2);
        quad (1, 5.75, 9, 5.75, 6.5, 3, 3.5, 3);
        ellipse (5, 3.6, 3, 3);
        noFill();
        stroke(0xff7f7f7f);
        strokeWeight(0.8);
        arc (5, 5.5, 6, 1, 100, 150);
        strokeWeight(0.5);
        line (2.4, 5.5, 3, 4.8);
        break; // }
      case 50: // {
        fill (blocks[id].color);
        rect (3, 3, 4, 5, 1, 1, 0.5, 0.5);
        fill (0xffffffa0);
        rect (3, 3, 1.5, 1.5, 1, 0, 0.5, 0);
        rect (6, 4.25, 1, 1.5, 0.5, 0, 0, 0.5);
        rect (3.75, 5.5, 1.5, 1.5, 0.5);
        rect (4, 8, 2, 2);
        fill (0, 64);
        rect (4, 8, 2, 0.5);
        break; // }
      case 51: // {
        fill (0, 64);
        rect (2, 1.5, 5, 8);
        fill (blocks[id].color);
        beginShape();
        vertex (2.5, 1);
        vertex (4, 1);
        vertex (4.5, 1.5);
        vertex (5, 1);
        vertex (6, 1);
        vertex (7.5, 2);
        vertex (7.5, 9);
        vertex (6.5, 9);
        vertex (6, 8.5);
        vertex (5.5, 9);
        vertex (2.5, 9);
        endShape();
        stroke(0, 64);
        strokeWeight(0.2);
        strokeCap(SQUARE);
        line (6, 1, 6.5, 2.5);
        line (6.5, 2.5, 7.5, 2);
        break; // }
      case 52: // {
        fill (0, 64);
        ellipse (4.5, 1, 2, 2);
        fill (0xffe7e7e7);
        ellipse (5, 1, 2, 2);
        fill (0xff505050);
        rect (2.5, 8, 5, 2, 0.5, 0.5, 0, 0);
        rect (3, 3.5, 4, 1, 0.5, 0.5, 0, 0);
        rect (3, 4.5, 0.5, 3.5);
        rect (4, 2, 2, 2, 0.5, 0.5, 0, 0);
        rect (6.5, 4.5, 0.5, 3.5);
        fill (blocks[id].color);
        rect (3.5, 4.5, 3, 3.5);
        arc (5, 8, 3, 0.5, 0, 180);
        arc (5, 4.5, 3, 0.5, 180, 360);
        fill (0xff505050);
        rect (4.75, 4, 0.5, 4.5);
        break; // }
      case 53: // { // wood
      case 117: // { // leather
      case 181: // { // iron
      case 245: // { // gold
      case 309: // { // emerald
      case 373: // { // crystal
        var c = armourColors[(mode_id >> 6) & 15];
        fill (c);
        rect (1, 1, 8, 8, 2);
        fill (0, 128);
        rect (2.5, 3, 5, 6, 1, 1, 0, 0);
        fill (0, 64);
        rect (2.5, 3, 3, 3, 1, 0.5, 0.5, 0.5);
        break; // }
      case 54: // {
      case 118: // {
      case 182: // {
      case 246: // {
      case 310: // {
      case 374: // {
        var c = armourColors[(mode_id >> 6) & 15];
        fill (c);
        rect (2, 2, 6, 7, 1);
        rect (0.5, 1.5, 3, 3, 0.5);
        rect (6.5, 1.5, 3, 3, 0.5);
        fill (0, 128);
        rect (3.5, 2, 3, 1, 0, 0, 1, 1);
        break; // }
      case 55: // {
      case 119: // {
      case 183: // {
      case 247: // {
      case 311: // {
      case 375: // {
        var c = armourColors[(mode_id >> 6) & 15];
        fill (c);
        rect (2, 1, 6, 3);
        rect (2, 4, 2.5, 5, 0, 0, 1.5, 1.5);
        rect (5.5, 4, 2.5, 5, 0, 0, 1.5, 1.5);
        fill (0, 64);
        rect (2.5, 1, 5, 0.5);
        arc (2.5, 1, 1, 1, 90, 180);
        arc (7.5, 1, 1, 1, 0, 90);
        break; // }
      case 56: // {
      case 120: // {
      case 184: // {
      case 248: // {
      case 312: // {
      case 376: // {
        var c = armourColors[(mode_id >> 6) & 15];
        fill (c);
        rect (0.5, 7, 3.5, 2, 2, 0, 0, 0.5);
        rect (6, 7, 3.5, 2, 0, 2, 0.5, 0);
        rect (2, 5, 2.5, 4, 0.5, 0.5, 0, 0);
        rect (6, 5, 2.5, 4, 0.5, 0.5, 0, 0);
        noFill();
        stroke (0, 64);
        strokeWeight(0.25);
        strokeCap(SQUARE);
        arc (2.5, 8, 2, 2, 270, 360);
        arc (8, 8, 2, 2, 180, 270);
        line (2, 7, 2.5, 7);
        line (8, 7, 8.5, 7);
        break; // }
      case 57: // { // Wood
      case 121: // { // Stone
      case 185: // { // Iron
      case 249: // { // Gold
      case 313: // { // Emerald
      case 377: // { // Crystal
        var c = toolColors[(mode_id >> 6) & 15];
        fill (c);
        this.pushMatrix();
        this.translate (5, 5);
        this.rotate (45);
          rect (-1, -6, 2, 7.5, 2, 2, 0, 0);
          fill (0xFFBFA559);
          rect (-2.5, 1, 5, 1, 1);
          rect (-0.75, 1.5, 1.5, 3, 0, 0, 1, 1);
          fill (0, 64);
          rect (-2.5, 1, 5, 1, 1);
          rect (-0.75, 1.75, 1.5, 0.5);
          rect (-0.75, 2.5, 1.5, 0.5);
          rect (-0.75, 3.25, 1.5, 0.5);
          fill (0, 32);
          rect (0, -6, 1, 7, 0, 0.5, 0, 0);
        this.popMatrix();
        break; // }
      case 58: // { // Wood
      case 122: // { // Stone
      case 186: // { // Iron
      case 250: // { // Gold
      case 314: // { // Emerald
      case 378: // { // Crystal
        var c = toolColors[(mode_id >> 6) & 15];
        this.pushMatrix();
        this.translate (5, 5);
        this.rotate (45);
          fill (0xFFBFA559);
          rect (-0.75, -4.5, 1.5, 9, 0, 0, 1, 1);
          fill (0, 64);
          rect (-0.75, 1.75, 1.5, 0.5);
          rect (-0.75, 0.75, 1.5, 0.5);
          rect (-0.75, -0.25, 1.5, 0.5);
        this.popMatrix();
        fill (c);
        rect (3, 0.5, 6.5, 1.5, 1, 1, 0, 1);
        rect (8, 1.5, 1.5, 5, 0, 0, 1, 1);
        fill (0, 32);
        rect (3, 1.25, 5.75, 0.75, 0, 0.5, 0, 0.5);
        rect (8, 2, 0.75, 4.5, 0, 0, 0, 1);
        break; // }
      case 59: // { // Wood
      case 123: // { // Stone
      case 187: // { // Iron
      case 251: // { // Gold
      case 315: // { // Emerald
      case 379: // { // Crystal
        var c = toolColors[(mode_id >> 6) & 15];
        fill (c);
        rect (6, 2.5, 4, 4, 0.5, 0.5, 4, 0.5);
        fill (0, 16);
        rect (6, 3.5, 3, 3, 0.5, 0.5, 1, 0.5);
        rect (6, 3.5, 1, 3, 0.5, 0.5, 0, 0.5);
        rect (7, 5.5, 2, 1, 0, 0.5, 0.5, 0);
        this.pushMatrix();
        this.translate (5, 5);
        this.rotate (45);
          fill (c);
          rect (-2, -3.5, 1.5, 2, 0.5, 0, 0, 0.5);
          fill (0, 32);
          rect (-2, -2.5, 1.5, 1, 0, 0, 0, 0.5);
          fill (0xFFBFA559);
          rect (-0.75, -4.5, 1.5, 9, 1);
          fill (0, 64);
          rect (-0.75, 1.75, 1.5, 0.5);
          rect (-0.75, 0.75, 1.5, 0.5);
          rect (-0.75, -0.25, 1.5, 0.5);
        this.popMatrix();
        break; // }
      case 60: // { // Wood
      case 124: // { // Stone
      case 188: // { // Iron
      case 252: // { // Gold
      case 316: // { // Emerald
      case 380: // { // Crystal
        var c = toolColors[(mode_id >> 6) & 15];
        this.pushMatrix();
        this.translate (5, 5);
        this.rotate (45);
          fill (c);
          rect (-2, -5, 4, 4, 2, 2, 0.5, 0.5);
          fill (0, 16);
          rect (-1.25, -3.5, 2.5, 2.5, 1, 1, 0, 0);
          rect (-2, -5, 2, 4, 2, 0, 0.5, 0);
          fill (0xFFBFA559);
          rect (-0.75, -2, 1.5, 6.5, 1);
          fill (0, 64);
          rect (-0.75, 1.75, 1.5, 0.5);
          rect (-0.75, 2.5, 1.5, 0.5);
          rect (-0.75, 3.25, 1.5, 0.5);
        this.popMatrix();
        break; // }
      case 61: // { // Wood
      case 125: // { // Stone
      case 189: // { // Iron
      case 253: // { // Gold
      case 317: // { // Emerald
      case 381: // { // Crystal
        var c = toolColors[(mode_id >> 6) & 15];
        this.pushMatrix();
        this.translate (5, 5);
        this.rotate (45);
          fill (c);
          rect (-2, -5, 4, 5, 0.5);
          fill (0, 32);
          ellipse (0, -2.75, 1, 1);
          ellipse (1, -3.75, 1, 1);
          ellipse (-1, -3.75, 1, 1);
          ellipse (1, -1.75, 1, 1);
          ellipse (-1, -1.75, 1, 1);
          fill (0, 64);
          ellipse (0, -2.75, 0.5, 0.5);
          ellipse (1, -3.75, 0.5, 0.5);
          ellipse (-1, -3.75, 0.5, 0.5);
          ellipse (1, -1.75, 0.5, 0.5);
          ellipse (-1, -1.75, 0.5, 0.5);
          fill (0xFFBFA559);
          rect (-0.75, -1, 1.5, 5.5, 1);
          fill (0, 64);
          rect (-0.75, 1.75, 1.5, 0.5);
          rect (-0.75, 2.5, 1.5, 0.5);
          rect (-0.75, 3.25, 1.5, 0.5);
        this.popMatrix();
        break; // }
      case 62: // {
        fill (255, 64);
        rect (0.5, 0.5, 9, 4, 1);
        rect (0, 5.5, 4.5, 4, 0, 1, 1, 0);
        rect (5.5, 5.5, 4.5, 4, 1, 0, 0, 1);
        break; // }
      case 63: // {
        fill (blocks[id].color);
        rect (3.5, 2.5, 3, 4.5, 0, 0, 0.5, 0.5);
        fill (0xffe0e0e0);
        quad (5, 0, 6.5, 2.5, 3.5, 3.5, 3.5, 2.5);
        quad (3.5, 4.5, 3.5, 6, 6.5, 5, 6.5, 3.5);
        quad (3.5, 7, 6, 7, 6.5, 6.5, 6.5, 6);
        arc (6, 6.5, 1, 1, 0, 90);
        fill (0xFFBFA559);
        rect (4.5, 7, 1, 3);
        break; // }
    }
  }
  
  var graphics = (function () {
    var pjs = createGraphics(60 * 8, 60 * 17, P2D),
        pt = pjs.externals.context,
        cnv = pjs.externals.canvas;
    var id_map = [], i, extras = [
      145, 81, 276, 340, 84, 404, 148, 468, 212, 112, 176, 117,
      181, 245, 309, 373, 118, 182, 246, 310, 374, 
      119, 120, 121, 122, 123, 124, 125,
      183, 184, 185, 186, 187, 188, 189,
      247, 248, 249, 250, 251, 252, 253,
      311, 312, 313, 314, 315, 316, 317,
      375, 376, 377, 378, 379, 380, 381
    ];
    for (i = 0; i < 64; id_map.push(i++)) {}
    for (; extras.length > 0; id_map.push(extras.pop())) {}
    
    pjs.background (0, 0);
    pjs.noStroke();
    pjs.smooth();
    pjs.scale(6);
    pjs.angleMode = "degrees";
    pt.setTransform (6, 0, 0, 6, 0, 0);
    var x, y;
    var f = paintSideSprite.bind(pjs);
    unbroken:for (y = 0; y < 17; y ++) {
      for (x = 0; x < 8; x++) {
        i = x + y * 8;
        if (i >= id_map.length) {
          break unbroken;
        }
        i = id_map[i];
        pt.save ();
        pt.beginPath();
        pt.rect (0, 0, 10, 10);
        pt.clip();
        pjs.noStroke();
        f (i);
        pt.restore();
        pt.translate (10, 0);
      }
      pt.translate (-80, 10);
    }
    for (i = id_map.length; i--;) {
      id_map[id_map[i]] = i;
    }
    return {
      draw: function (block_id, x, y, w, h) {
        var t = id_map[block_id],
            sx = t & 7,
            sy = t >> 3;
        ctx.drawImage(
          cnv,
          sx * 60,
          sy * 60,
          60, 60,
          x, y, w, h
        );
      },
      pjs: pjs,
      ctx: pt
    };
  }) ();
  
  var particles = [], drops = [], fallingBlocks = [];
  
  var Item = (function () {
    
    function $Item (x, y, num) {
      this.dead = false;
      this.life = 100;
      this.timer = 0;
      this.x = x;
      this.y = y;
      this.vx = Math.random() * 0.2 - 0.1;
      this.vy = -Math.random() * 0.15;
      this.num = num;
      this.climb = false;
      this.onGround = false;
      this.friction = 0.9;
      this.width = 0.33;
      this.height = 0.33;
    }
    $Item.prototype.update = function () {
      this.friction = 0.75;
      if (this.climb) {
        this.vy *= this.friction;
      }
      this.moveY();
      this.vy += 0.01;
      this.vy = constrain (this.vy, -1, 1);
      this.y += this.vy;
      this.climb = false;
      this.onGround = false;
      this.checkCollision(0);  
      this.moveX ();
      this.vx *= this.friction;
      this.vx = constrain (this.vx, - 0.1, + 0.1);
      this.x += this.vx;   
      this.checkCollision (1);
      if (this.timer > 0) {
        this.timer --;
      }
      if (typeof this.tick === "function") {
        this.tick ();
      }
    };
    $Item.prototype.checkCollision = function (isX) {
      var minX = Math.max(Math.floor(this.x / 16), 0),
          maxX = Math.min(Math.ceil((this.x + this.width) / 16), 64),
          minY = Math.max(Math.floor(this.y / 16), 0),
          maxY = Math.min(Math.ceil((this.y + this.height) / 16), 16);
      var tx, ty, i, f;
      
      for (ty = minY; ty < maxY; ty++) {
        for (tx = minX; tx < maxX; tx++) {
          i = (ty << 6) | tx;
          if (isX) {
            this.checkChunkX (i);
          } else {
            this.checkChunkY (i);
          }
        }
      }
    };
    $Item.prototype.checkChunkX = function (idx) {
      var realX = (idx & 63) << 4,
          realY = (idx >> 6) << 4;
      var chunk = chunks[idx];
      var cx = this.x, cy = this.y;
      var minX = Math.max(Math.floor(cx - realX), 0),
          minY = Math.max(Math.floor(cy - realY), 0),
          maxX = Math.min(Math.ceil(this.width + cx) - realX, 16),
          maxY = Math.min(Math.ceil(this.height + cy) - realY, 16);
      
      var tx, ty, i, dx, dy;
      
      for (ty = minY; ty < maxY; ty ++) {
        for (tx = minX; tx < maxX; tx ++) {
          i = chunk[(ty << 4) | tx];
          dx = tx + realX;
          dy = ty + realY;      
          if (i <= 0) {
            continue;
          }
          if (aabb(
            this.x, this.y, this.width, this.height, 
            dx, dy, 1, 1
          )){
            this.collideX (i, dx, dy, 1, 1, chunk);
          }
        }
      }           
    };
    $Item.prototype.checkChunkY = function (idx) {
      var realX = (idx & 63) << 4,
          realY = (idx >> 6) << 4;
      var chunk = chunks[idx];
      var cx = this.x, cy = this.y;
      var minX = Math.max(Math.floor(cx - realX), 0),
          minY = Math.max(Math.floor(cy - realY), 0),
          maxX   = Math.min(Math.ceil(this.width + cx) - realX, 16),
          maxY   = Math.min(Math.ceil(this.height + cy) - realY, 16);
      
      var tx, ty, i, dx, dy;
      for (ty = minY; ty < maxY; ty ++) {
        for (tx = minX; tx < maxX; tx ++) {
          i = chunk[(ty << 4) | tx];
          dx = tx + realX;
          dy = ty + realY;
          if (i <= 0) {
            continue;
          }
          if (aabb(
            this.x, this.y, this.width, this.height, 
            dx, dy, 1, 1
          )){
            this.collideY (i, dx, dy, 1, 1, chunk);
          }
        }
      }           
    };
    $Item.prototype.moveX = noop;
    $Item.prototype.moveY = noop;
    $Item.prototype.collideX = function (id, x, y, w, h) {
      switch (id) {
        case 50:
        case 39:
        case 12:
        case 13:
        case 15:
        case 19:
         return;
      }
      this.x = this.x > x ? x + w : x - this.width;
      this.vx = 0;
    };
    $Item.prototype.collideY = function (id, x, y, w, h) {
      switch (id) {
        case 50:
          if (this.vy > 0.1) {
            this.vy *= -1.2;
          }
          /* falls through */
        case 39:
        case 15:
         return;
        case 12:
        case 13:
          this.friction = 0.5;
          /* falls through */
        case 19:
          this.climb = true;
          return;
      }

      this.y = this.y > y ? y + h : this.onGround = true && y - this.height;
      this.vy = 0;
    };
    $Item.prototype.display = function () {
      if (this.num > 0 && this.num < blocks.length) {
        fill (blocks[this.num].color);
      } else {
        fill (0, 0, 255);
      }
      noStroke();
      rect (
        (this.x - cam.x) * cam.bw,
        (this.y - cam.y) * cam.bh,
        this.width * cam.bw,
        this.height * cam.bh
      );
    };
    return $Item;
  }) ();
  
  var Drop = (function () {
    var $Drop = extend(Item, function () {
      this.width = 0.66;
      this.height = 0.66;
    });
    $Drop.prototype.display = function () {
      var i = this.num & 63;
      graphics.draw(i,
        (this.x - cam.x) * cam.bw,
        (this.y - cam.y) * cam.bh,
        this.width * cam.bw,
        this.height * cam.bh
      );
    };
    
    return $Drop;
  }) ();
  
  var BlockFall = (function () {
    var $BlockFall = extend (Item, function () {
      this.vx = 0;
      this.vy = 0;
      this.width = this.height = 1;
    });
    
    $BlockFall.prototype.display = function () {
      var i = this.num & 63;
      graphics.draw(i,
        (this.x - cam.x) * cam.bw,
        (this.y - cam.y) * cam.bh,
        this.width * cam.bw,
        this.height * cam.bh
      );
    };
    $BlockFall.prototype.checkChunkX = noop;
    $BlockFall.prototype.checkChunkY = function (idx) {
      var realX = (idx & 63) << 4,
          realY = (idx >> 6) << 4;
      var chunk = chunks[idx];
      var cx = this.x, cy = this.y;
      var minX = Math.max(Math.floor(cx - realX), 0),
          minY = Math.max(Math.floor(cy - realY), 0),
          maxX   = Math.min(Math.ceil(this.width + cx) - realX, 16),
          maxY   = Math.min(Math.ceil(this.height + cy) - realY, 16);
      
      var tx, ty, i, dx, dy;
      for (ty = minY; ty < maxY; ty ++) {
        for (tx = minX; tx < maxX; tx ++) {
          i = chunk[(ty << 4) | tx];
          dx = tx + realX;
          dy = ty + realY;
          if (i <= 0 || i === 12 || i === 13) {
            continue;
          }
          if (aabb(
            cx, cy, this.width, this.height, 
            dx, dy, 1, 1
          )){
            if (cy < dy) {
              this.y = dy - this.height;
              this.vy = 0;
              this.dead = true;
              if (ty <= 0 && idx > 63) {
                chunk = chunks[idx-64];
                chunk[(ty + 15 << 4) | tx] = this.num & 255;
                return;
              }
              chunk[(ty - 1 << 4) | tx] = this.num & 255;
              return;
            }
          }
        }
      }           
    };
    return $BlockFall;
  }) ();
  
  var player = (function () {
    var $Player = extend(Item, function () {
      this.canJump = false;
      this.width = 0.9;
      this.height = 1.8;
      this.activeBlockId = 0;
      /*this.inventory = [
        58, 0, 0, 0, 0, 0, 0, 0, 0,
         0, 0, 0, 0, 0, 0, 0, 0, 0,
         0, 0, 0, 0, 0, 0, 0, 0, 0,
         0, 0, 0, 0, 0, 0, 0, 0, 0
      ];*/
      this.inventory = Array(36).fill(0).map(function () {
        return Math.random() * 64 | (0xf << 10);
      });
      this.breaker = 0;
    });
    $Player.prototype.moveX = function () {
      if (scene.popup !== "none") {
        return;
      }
      if (keys[LEFT] || keys.a) {
        this.vx -= 0.05;
      }
      if (keys[RIGHT] || keys.d) {
        this.vx += 0.05;
      }
    };
    $Player.prototype.moveY = function () {
      if (scene.popup !== "none") {
        return;
      }
      if (keys[UP] || keys.w) {
        if (this.climb) {
          this.vy = -0.1;
        } else if (this.onGround) {        
          if (this.canJump) {
            this.canJump = false;
            this.vy = -0.18;          
          }
        }
      } else {
        this.canJump = true;
      }
      
      this.height = 1.8;
      if (keys[DOWN] || keys.s) {
        this.friction = 0.5;
        if (this.onGround) {
          this.height = 1.5;
          this.y += 0.3;
        }
        this.vy += 0.05;
      }
    };
    $Player.prototype.addToInventory = function (num) {
      var count = num >> 10, id = num & 63;
      for (var i = 0, ci, ii; i < 36; i++) {
        ci = this.inventory[i] >> 10;
        ii = this.inventory[i] & 63;
        if (ii <= 0) {
          this.inventory[i] = num;
          break;
        }
        if (ci >= 63) {
          continue;
        }
        if (ii !== id && ii >= 0) {
          continue;
        }
  
        if (ci + count > 63) {
          this.inventory[i] = (Math.min(ci + count, 63) << 10) | id;
          this.addToInventory (ci + count - 63);
          break;
        } else {
          this.inventory[i] = (ci + count << 10) | id;
          break;
        }
      }
    };
    return new $Player ();
  }) ();
  
  
  function setIt (chunk, x, y, n) {
    var i = (y << 4) | x, c = chunk[i];
    if (c > 0 && (n === 0 || n === 5)) { return;}
    chunk[i] = n;
  
  }
  
  function loadChunk (idx) {
    idx &= 1023;
    var chunk = new root.Uint8Array (world, idx * CHUNK_SIZE, CHUNK_SIZE);
    var cx = (idx & 63) << 4, cy = (idx >> 6) << 4, x, y, i, g, j, c, n, tx, ty, p;
    for (x = 0; x < 16; x++) {
      tx = cx + x;
      g = 256 - 256 / Math.pow(2, Math.pow((tx - 512) / 512, 2)) + 16;
  
      g += noise ((tx) / 64) * 64;
      
      g |= 0;
      
      for (y = 0; y < 16; y++) {
        ty = cy + y;
        i = (y << 4) | x;
        j = tx +  ty * 1024 << 2;
        
        if (ty > g && ty < g + 4) {
          n = ty > 120 ? ty < 150 ? 0x6 : 0x07 : 0x1;
        } else if (ty === g) {
          n = ty > 120 ? ty < 150 ? 0x6 : 0x07 : 0x2;
        } else if (ty > g * 0.05 + 245) {
          n = Math.random() < 0.03 ? 29 : 28;
        } else if (ty > g) {
          n = noise (tx / 32, ty / 32);
          if (n > 0.4 || ty - 8 < g) {
            p = Math.random();
            if (p < 0.01 && ty > 210) {
              n = 0xb;
            } else if (p < 0.01 && ty > 192) {
              n = 0xa;
            } else if (p < 0.02 && ty - 16 > g) {
              n = 0x9;
            } else if (p < 0.02 || Math.random() < 0.01) {
              n = 0x8;
            } else {
              n = 0x3;
            }
          } else {
            n = noise (tx / 64, ty / 64);
            if (n < 0.35 || (y > 0 && chunk[i-16] === 0xc)) {
              n = 0xc;
            } else {
              n = 0x0;
            }
          }
        } else {
          n = chunk[i] || ty < 130 ? 0x0 : 0xd;
          
        }
        setIt(chunk, x, y, n);
      }
      if (x > 2 && x < 14 && g < 120 && g - cy > 4 && g - cy < 16) {
        if (Math.random() < 0.3) {
          var h = random(3, min(g - cy - 2, 6)) | 0;
          ty = g - h;
          setIt(chunk, x + 1, ty - cy, 0x5);
          setIt(chunk, x - 1, ty - cy, 0x5);
          setIt(chunk, x - 2, ty - cy, 0x5);
          setIt(chunk, x + 2, ty - cy, 0x5);
          setIt(chunk, x - 1, ty - cy - 1, 0x5);
          setIt(chunk, x - 2, ty - cy - 1, 0x5);
          setIt(chunk, x + 1, ty - cy - 1, 0x5);
          setIt(chunk, x, ty - cy - 1, 0x5);
          setIt(chunk, x + 2, ty - cy - 1, 0x5);
          setIt(chunk, x + 1, ty - cy + 1, 0x5);
          setIt(chunk, x - 1, ty - cy + 1, 0x5);
          setIt(chunk, x - 2, ty - cy + 1, 0x5);
          setIt(chunk, x + 2, ty - cy + 1, 0x5);
          
          setIt(chunk, x + 1, ty - cy - 2, 0x5);
          setIt(chunk, x - 1, ty - cy - 2, 0x5);
          
          setIt(chunk, x, ty - cy - 2, 0x5);
          for (; h > 0;h--) {
            ty = g - h;
            setIt(chunk, x, ty - cy, 0x4);
          }

        }
      } else if (Math.random() < 0.1 && g < 120) {
        setIt(chunk, x, g - 1 - cy, 0xf);
      }
    }
    chunks.push(chunk);
  }
  
  function manageCursor (chunk, idx, mx, my) {
    var toDrop,
        dropProbLen,
        i,
        j,
        val = chunk[idx],
        block = blocks[val & 63],
        chosen = player.inventory[player.activeBlockId],
        newObj;
    
    if (scene.popup !== "none") {
      noStroke();
      return;
    }
    
    if (block.tool) {
      if (block.mining > 0) {
        stroke(255, 0, 0);
      }
    
      if ((chosen & 63) === block.tool) {
        i = (chosen >> 6) & 15;
        i++;
        if (i >= block.mining) {
          stroke(0, 255, 0);
        }
      }
    }
    
    if (!mouseIsPressed) {
      return;
    }
    if (mouseButton === LEFT) {
      if (!val) {
        return;
      }
      if (block.mining >= 7) {
        return;
      }
      if (block.tool) {
        if (block.tool !== (chosen & 63)) {
          if (block.mining > 0) {
            return;
          }
        }
        i = (chosen >> 6) & 15;
        i++;
        if (i < block.mining) {
          return;
        }
      }
      chunk[idx] = 0;
      
      for (j = 4; j--;) {
        newObj = new Item (
          mx + Math.random() * 0.6,
          my + Math.random() * 0.6,
          val
        );
        newObj.timer = Math.random() * 40 + 50;
        particles.push(newObj);
      }
      toDrop = block.drops;
      dropProbLen = toDrop.length;
      if (!dropProbLen) {
        return;
      }
      i = toDrop[Math.random() * dropProbLen | 0];
      
      if(!i) {
        return;
      }
      
      newObj = new Drop(
        mx + Math.random() * 0.333,
        my + Math.random() * 0.333,
        i | (1 << 10)
      );
      drops.push(newObj);
      
      
      
    } else if (mouseButton === RIGHT) {
      if (val && val !== 12 && val !== 13) {
        return;
      }
      i = chosen;
      if (!blocks[i & 63].placing) {
        return;
      }
      j = i >> 10;
      player.inventory[player.activeBlockId] = (
        --j << 10) | (i & 63
      );
      chunk[idx] = chosen & 63;
      if (j <= 0) {
        player.inventory[player.activeBlockId] = 0;
      }
      
    }
  }
  
  function renderChunk (idx, mx, my) {
    var realX = (idx & 63) << 4,
        realY = (idx >> 6) << 4;
    var chunk = chunks[idx];
    var cx = cam.x, cy = cam.y;
    var startX = Math.max(Math.floor(cx - realX), 0),
        startY = Math.max(Math.floor(cy - realY), 0),
        endX   = Math.min((cam.width + Math.ceil(cx)) - realX, 16),
        endY   = Math.min((cam.height + Math.ceil(cy)) - realY, 16);
  
    var tx, ty, i, j, dx, dy, changed = false;
    for (ty = startY; ty < endY; ty ++) {
      for (tx = startX; tx < endX; tx ++) {
        i = chunk[(ty << 4) | tx];
        
        if (i <= 0 && !changed) {
          if (ty > 0) {
            j = chunk[(ty-1 << 4) | tx];
            if (j === 12 || j === 13) {
              chunk[(ty << 4) | tx] = j;
              changed = true;
            } else if (j === 6 || j === 7) {
              fallingBlocks.push(new BlockFall(
                tx + realX,
                ty + realY - 1,
                j
              ));
              chunk[(ty-1 << 4) | tx] = 0;
              changed = true;
            }
          }
          if (tx > 0) {
            j = chunk[(ty << 4) | (tx - 1)];
            if (j === 12 || j === 13) {
              chunk[(ty << 4) | tx] = j;
              changed = true;
            }
          }
          if (tx < 15) {
            j = chunk[(ty << 4) | (tx + 1)];
            if (j === 12 || j === 13) {
              chunk[(ty << 4) | tx] = j;
              changed = true;
            }
          }
        }
        
        dx = Math.floor((tx + realX - cx) * cam.bw);
        dy = Math.floor((ty + realY - cy) * cam.bh);
        graphics.draw (
          i,
          dx, dy, Math.ceil(cam.bw), Math.ceil(cam.bh)
        );
      }
    }
    
    mx -= realX;
    my -= realY;
    
    if (mx < 0 || my < 0 || mx >= 16 || my >= 16) {
      return;
    }
    
    manageCursor(
      chunk,
      my << 4 | mx,
      mx + realX,
      my + realY
    );
  }
  
  function horizChunkPatch (idx) {
    var tx = 0, i, j, a, b;
    var chunkA = chunks[idx],
        chunkB = chunks[idx + 64];
    for (; tx < 16; tx ++) {
      i = tx | 240;
      j = tx;
      a = chunkA[i];
      b = chunkB[j];
      if (b) {
        continue;
      }
      
      if (a === 12 || a === 13) {
        chunkB[j] = a;
        break;
      }
      if (a === 6 || a === 7) {
        fallingBlocks.push(new BlockFall(
          ((idx & 63) << 4) | tx,
          ((idx >> 6) << 4) | 15,
          a
        ));
        chunkA[i] = 0;
      }
    }
  }
  function vertiChunkPatch (idx) {
    var ty = 0, i, j, a, b;
    var chunkA = chunks[idx],
        chunkB = chunks[idx + 1];
    for (; ty < 16; ty ++) {
      j = ty << 4;
      i = j | 15;
      a = chunkA[i];
      b = chunkB[j];
      
      if (!b) {
        if (a === 12 || a === 13) {
          chunkB[j] = a;
          break;
        }
      }
      if (!a) {
        if (b === 12 || b === 13) {
          chunkA[i] = b;
          break;
        }
      }
    }
  }
  
  function drawBitmap () {
    var mx = Math.floor((mouseX / cam.bw) + cam.x),
        my = Math.floor((mouseY / cam.bh) + cam.y);
    var startX = Math.max(Math.floor(cam.x / 16), 0),
        startY = Math.max(Math.floor(cam.y / 16), 0),
        endX = Math.min(Math.ceil((cam.x + cam.width) / 16), 64),
        endY = Math.min(Math.ceil((cam.y + cam.height) / 16), 16);
    var tx, ty, i;
    stroke(0);
    for (ty = startY; ty < endY; ty++) {
      for (tx = startX; tx < endX; tx ++) {
        i = (ty << 6) | tx;
        renderChunk (i, mx, my);
        if (ty + 1 < endY && ty + 1 < 16) {
          horizChunkPatch (i);
        }
        if (tx + 1 < endX && tx + 1 < 64) {
          vertiChunkPatch (i);
        }
      }
    }
    
    noFill();
    rect ((mx - cam.x) * cam.bw, (my - cam.y) * cam.bh, cam.bw, cam.bh);
  }
  
  
  var gameUI = (function () {
    var slide = 0, slideTo = 0;
    var mouse = {
      x: 0,
      y: 0,
      has: 0x0,
      cursor: "default"
    };
    function uiText (msg, x, y) {
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "white";
      ctx.strokeText(msg, x, y);
      ctx.fillStyle = "black";
      ctx.fillText(msg, x, y);
    }
    function inventUI () {
      var sy = 610 - slide * 485;
      fill (0, 128 * slide);
      rect (0, 0, width, height);
      fill (0xffaeaeae);
      noStroke();
      rect(90, sy, 410, 410, 3);
      for (
        var i = 9, y = 0, x = 0, d;
        i < 36;
        i++, x ++, (x % 9 === 0) && (y++, x = 0)
      ) {
        fill (0xffd7d7d7);
        rect (95 + x * 45, sy + 5 + y * 45, 40, 40, 2);
        var count = player.inventory[i] >> 10;
        d = player.inventory[i] & 1023;
        
        if (d > 0) {
          graphics.draw( d,
            100 + x * 45, sy + 10 + y * 45, 30, 30
          );
        }

        uiText (i+1, 97 + x * 45, sy + 17 + y * 45);
        if (count > 1) {
          uiText ("x" + count, 113 + x * 45, sy + 41 + y * 45);
        }
      }
      if (slide < 0.9) {
        return;
      }
      x = Math.floor((mouseX - 95) / 45);
      y = Math.floor((mouseY - sy - 5) / 45);
      
      if (x < 0 || y < 0 || x > 8 || y > 2) {
        return;
      }
      noFill ();
      strokeWeight (1);
      stroke(0, 0, 255);
      rect (92 + x * 45, sy + 2 + y * 45, 44, 44, 2);
      mouse.cursor = "pointer";
      i = x + y * 9 + 9;
      
      if (!mouse.has) {
        d = player.inventory[i] & 63;
        fill (0, 128+64);
        noStroke();
        rect (
          mouseX+10, mouseY+10,
          textWidth(blocks[d].name)+4, 18
        );
        fill(255);
        text (blocks[d].name, mouseX + 12, mouseY + 23);
      }
      
      if (!clicked) {
        return;
      }
      
      if (mouseButton === LEFT) {
        d = mouse.has;
        y = player.inventory[i];
        if ((d & 1023) === (y & 1023)) {
          
          x = (d >> 10) + (y >> 10);
          if (x >= 63) {
            player.inventory[i] |= 63 << 10;
            mouse.has = (x - 63 << 10) | (d & 1023);
          } else {
            player.inventory[i] = (x << 10) | (d & 1023);
            mouse.has = 0;
          }
        } else {
            mouse.has = player.inventory[i];
            player.inventory[i] = d;
        }
      }
    }
    function hotbarUI () {
      var sy = 525 - slide * 485;
      fill (0xffaeaeae);
      noStroke();
      rect(90, sy, 410, 50, 3);
      
      for (var i = 0, d; i < 9;) {
        fill (0xffd7d7d7);
        rect (95 + i * 45, sy + 5, 40, 40, 2);
        var count = player.inventory[i] >> 10;
        d = player.inventory[i] & 1023;
        
        if (d > 0) {
          graphics.draw( d,
            100 + i * 45, sy + 10, 30, 30
          );
        }

        uiText (i+1, 97 + i * 45, sy + 17);
        if (count > 1) {
          uiText ("x" + count, 113 + i * 45, sy + 41);
        }
        i++;
      }
      noFill ();
      strokeWeight (1);
      stroke(0, 0, 255);
      rect (92 + player.activeBlockId * 45, sy + 2, 44, 44, 2);
      
      if (keys["1"]) {
        player.activeBlockId = 0;
      }
      if (keys["2"]) {
        player.activeBlockId = 1;
      }
      if (keys["3"]) {
        player.activeBlockId = 2;
      }
      if (keys["4"]) {
        player.activeBlockId = 3;
      }
      if (keys["5"]) {
        player.activeBlockId = 4;
      }
      if (keys["6"]) {
        player.activeBlockId = 5;
      }
      if (keys["7"]) {
        player.activeBlockId = 6;
      }
      if (keys["8"]) {
        player.activeBlockId = 7;
      }
      if (keys["9"]) {
        player.activeBlockId = 8;
      }
      
      if (slide < 0.9) {
        return;
      }
      var x = Math.floor((mouseX - 95) / 45), d;
          
      if (
        x < 0 || x > 8 ||
        mouseY < sy + 5 || mouseY > sy + 45
      ) {
        return;
      }
      noFill ();
      strokeWeight (1);
      stroke(0, 0, 255);
      rect (92 + x * 45, sy + 2, 44, 44, 2);
      mouse.cursor = "pointer";
      
      if (!mouse.has) {
        d = player.inventory[x] & 63;
        fill (0, 128+64);
        noStroke();
        rect (
          mouseX+10, mouseY+10,
          textWidth(blocks[d].name)+4, 18
        );
        fill(255);
        text (blocks[d].name, mouseX + 12, mouseY + 23);
      }
      
      if (!clicked) {
        return;
      }
      
      if (mouseButton === LEFT) {
        d = mouse.has;
        var y = player.inventory[x];
        if ((d & 1023) === (y & 1023)) {
          
          i = (d >> 10) + (y >> 10);
          if (i >= 63) {
            player.inventory[x] |= 63 << 10;
            mouse.has = ((i - 63) << 10) | (d & 1023);
          } else {
            player.inventory[x] = (i << 10) | (d & 1023);
            mouse.has = 0;
          }
        } else {
            mouse.has = player.inventory[x];
            player.inventory[x] = d;
        }
      }
    }
    function manage () {
      var poppingUp = scene.popup !== "none";
      mouse.cursor = "default";
      textSize(12);
      switch (scene.popup) {
        default:
          
        case "none":
          break;
        case "inv":
          inventUI();
      }
      hotbarUI ();
      if (poppingUp && mouse.has) {
        graphics.draw(
          mouse.has & 1023,
          mouseX, mouseY, 30, 30
        );
        
        uiText ("x" + (mouse.has >> 10), mouseX + 15, mouseY + 33);
      }
      if (rKeys.e) {
        scene.popup = poppingUp ? "none" : "inv";
        slideTo = poppingUp ? 0 : 1;
      }
      slide = lerp(slide, slideTo, 0.2);
      cursor(mouse.cursor);
    }
    return manage;
  }) ();
  
  
  function game () {
    
    background (207, 207, 255);
    drawBitmap ();
    
    player.update();
    
    player.display();
    cam.x = lerp (cam.x, player.x - cam.width * 0.5, 0.1);
    cam.y = lerp (cam.y, player.y - cam.height * 0.5, 0.1);
    for (var i = particles.length, d; i--;) {
      d = particles[i];
      d.update();
      d.display();
      if (d.timer <= 0) {
        particles.splice(i, 1);
      }
    }
    for (i = drops.length; i--;) {
      d = drops[i];
      d.update();
      d.display();
      
      if (aabb(
        player.x, player.y, player.width, player.height,
        d.x, d.y, d.width, d.height
      )) {
        player.addToInventory(d.num);
        drops.splice(i, 1);
      }
    }
    for (i = fallingBlocks.length; i--;) {
      d = fallingBlocks[i];
      d.update();
      d.display();
      
      if (d.dead) {
        fallingBlocks.splice(i, 1);
      }
    }
    
    gameUI ();
  }
  
  player.x = 128;
  player.y = 64;
    
  smooth();
  
  var t = 0;
  var loaded = pjs.loaded = pjs.loaded || false;
  pjs.draw = function () {
    background (255);
    if (!loaded) {
      var d = Date.now();
      for (; t < 1024 && Date.now() - d < 15;) {
        loadChunk(t++);
      }
      fill (0);
      text ("loading... " + t + " / 1024 (" + round(t / 10.24) + "%)", 20, 20);
      if (t >= 1024) {
        loaded = pjs.loaded = true;
      }
    } else {
      try {
        game();
      } catch(e) {
        noLoop();
        println(e);
      }
    }
    keyIsReleased = false;
    clicked = false;
    rKeys = [];
  };
}

// Scope evaded thanks to a root bug
main ();
