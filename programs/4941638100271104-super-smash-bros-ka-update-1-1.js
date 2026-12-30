//Mega Bash Siblings Extreme Edition.
smooth();
/*

My Profile: https://www.khanacademy.org/profile/shrekisagod/projects

Sub to me here: https://www.khanacademy.org/computer-programming/subscribe-to-meme-lord/5133288225603584

*/
/**
 * ---INTRO---
 * 
 * Welcome to super smash bros on Khan Academy!
 * 
 * I have seen several smash bros games thoughout this site, while they were cool, I was always a little bit dissapointed with the amount of content they had. which is understandable since programming is a lot of work.
 * 
 * I decided to try and make something no one else has on KA, a smash bros game with multiple characters, stages, items, and possibly modes. I have been working very hard for the past several months, and am very excited with the result! This is the 1.1 Version of the game. it adds 3 new characters, 2 new stages, 1 new item, and 1 new alternate costume!
 * 
 * This program is by FAR the biggest ive ever made with 18,000+ lines of code! This took 9 months to create, but I wasnt working on it every day.
 * 
 * ---CONTROLS---
 * 
 * Player 1:
 * 
 * Arrow Keys: move
 * / key: attack/select
 * . key: speical attack
 * 
 * Player 2:
 * 
 * WASD Keys: move
 * 2 key: attack/select
 * 1 key: speical attack
 * 
 * Player 3:
 * 
 * TFGH: move
 * 5 key: attack/select
 * 4 key: speical attack
 * 
 * Player 4:
 * 
 * IJKL Keys: move
 * 8 key: attack/select
 * 7 key: speical attack
 * 
 * ---CHARACTERS---
 * 
 *Mario: You know him well. Averedge well rounded fighter.
 * "Its-a-me, Mario!"
 * 
 *Luigi: Mario's brother. Weirder version of Mario.
 * "Thats Mama Luigi to you!"
 * 
 *Ness: Boy from Earthbound. Has annoying high damage attacks, but is slow.
 * "Okay."
 * 
 *Quote: Robot from Cave Story. Least agile character but has projectile attacks.
 * "..."
 * 
 *Kirby: Just a pink ball. can copy spiecal moves.
 * "Poyo!"
 * 
 *Sonic: Extremely fast blue hedgehog
 * "Your too slow!"
 * 
 *Link: The legendary hero. Very heavy fighter.
 * "Hyaaaaaaaaah!"
 * 
 *Samus: Bounty hunter who hates purple dragons that are alo space pirates.
 * "The baby..."
 * 
 *Megaman X: A super fighting robot. Projectile Fighter.
 *  *Robot Noises*
 * 
 *Pikachu: Electric type pokemon. Its pretty zappy.
 * "PIKA PIKA"
 * 
 *Snake: Stealthy guy. has sneaky bomb move.
 * "Psyhco Mantis?"
 * 
 *Marth. Anime Swordfigher. Speedy.
 * "日本語記号"
 * 
 * ---ITEMS---
 * 
 *Fireflower: Burn you opponents with a short range flame blast.
 * 
 *Heart Container: Heals 25 damage
 * 
 *Mr Saturn: Throw it at you enemies.
 * 
 *Star Rod: Launches stars at enemies.
 * 
 *Portal Gun: Places two portals you can teleport between.
 * 
 *Shell: Is pretty shelly.
 * 
 *Fan: Wack you opponenets.
 * 
 *Bomber: Makes a big explosion after a few seconds.
 * 
 *Speical Flag: Gives you a 1up.
 * 
 *Pow Block: Hurts everyone on screen a small amount.
 **/

var game_version = "VER 1.0.5";

var saveFile = [[true,true,true,true,true,true,true,true,true,true,true,true,true,true],[9,9,9,9,9,9,9,9,9,9,9,9,9,9],[true,true,true,true,true,true,true,true,true,true,true,true,true,true]];
var troph = [[false,false,false,false,false,false,false,false,"gig",false,false,false,false,false,false,false],[false,false,false,false,false]];
var count = {
    char: 12,
    stage: 9,
    
    gamesPlayed: 0,
    classicsWon: 0,
    attacks: 0,
    speicals: 0,
    jumps: 0,
    deaths: 0,
    distanceWalked: 0,
    clicked: 0,
    damage: 0
};

var stage = null;

var sx = 100;
var sy= 200;
var sGameNames = ["Super Smash Bros.","Super Mario Bros.","Zelda II","Earthbound\nBeginnings","Cave Story","Sonic the Hedgehog","Metroid","Super Smash Bros.","Mega Man","Super\nMario Bros. 3"];
var sGameNameY = [0,20,0,15,0,0,0,20,0,15];
var sNames = ["BATTLEFEILD","MUSHROOM\nKINGDOM","TEMPLE","NINTENS HOUSE","OUTER WALL","GREEN HILL ZONE","NORFAIR","FINAL\nDESTINATION","CUT MAN STAGE","WATER WORLD"];
var cNames = ["MARIO","NESS","LUIGI","QUOTE","KIRBY","SONIC","LINK","SAMUS","GIGA MARIO","MEGAMAN X","PIKACHU","SNAKE","MARTH","SANS"];
var cPoses = [5,22,20,40,75,100,125,149,5,181,213,227,251,264];
var aPoses = [null,216,null,49];
var aNames = [null,"LUCAS",null,"CURLY",null,null,null,null,null,null,null,null,null,null];

var cpu = [false,false,false,false];//whos a cpu and who aint

var cLoadlist = [
    [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
    [21,22,23,24,25,26,27,28,29,30,31,32,33,34,35],
    [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,36,18,37,20],
    [38,39,40,41,42,43,44,45,46],
    [64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,18,32,33,84,134,189,190,191,192],
    [98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113],
    [119,120,121,122,123,124,125,126,127,128,129,131,132,133,134,135,136,137],
    [144,145,146,147,148,149,150,151,155,156,157,158],
    [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],
    [164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196],
    [204,205,206,207,208,209,210,211,212,213,214],
    [226,227,228,229,230,231,232,233,234],
    [245,246,247,248,249,250,251,252,253,254],
    [256,257,258,259,260,261,262,263,264,265,266,267,268]
    ];

var aLoadList = [
    [false],
    [215,216,217,218,219,220,221,222,223,224,225,32,33,34,35],
    [false],
    [47,48,49,50,51,52,53,54,55],
    [false],
    [false],
    [false],
    [false],
    [false],
    [false],
    [false],
    [false],
    [false],
    [false]
];

var sLoadList = [
    [0],
    [58,59,60,61,62,63],
    [88,89,90,91,92,93],
    [94,95,96,97],
    [114,115,116,117,118],
    [138,139,140,141,142,143],
    [159,160,161,162],
    [197,198,199,200,201,202,203],
    [235,236,237,238],
    [239,240,241,242,243,244]
];

var iLoadList = [56,18,57,85,86,87,130,152,153,154,163,255];

var debug_hitboxes = false;

var itemsOn = true;

/*  game = game
    menu = menu
    cSelect = character select screen
    win = win screen
*/
/*0 = characters unlocked
  1 = skins unlocked
  2 = alternate costumes unlocled
*/
//particle
var bloodMode = false;

//knockback multiplier lower value= more knockback
var kbm = 30;

//particles code
{
    var Particle = function(position,notBlood,xs,ys) {
  this.acceleration = new PVector(0, 0.05);
  this.size = [random(6,20),random(6,20)];
  this.position = position.get();
  this.timeToLive = 255.0;
  this.notBlood=notBlood;
  this.xs=xs;
  this.ys=ys;
  if(this.notBlood===true){
    this.velocity = new PVector(this.xs, this.ys);
    this.clr=color(random(0,255), random(0,255), random(0,255));
  }else{
  this.velocity = new PVector(random(-2, 2), random(-2, 1));
    this.clr=color(255, 0, 0);
  }
};

Particle.prototype.run = function() {
  this.update();
  this.display();
};

Particle.prototype.update = function(){
    if(this.notBlood===true){
        this.velocity.add(this.acceleration);
  this.position.add(this.velocity);
  this.timeToLive -= 8;
    }else{
  this.velocity.add(this.acceleration);
  this.position.add(this.velocity);
  this.timeToLive -= 3;
    }
};

Particle.prototype.display = function() {
    noStroke();
    fill(this.clr,this.timeToLive);
    if(this.notBlood===true){
  //fill(0, 0, 0,this.timeToLive);
  ellipse(this.position.x, this.position.y, this.size[0]*0.6, this.size[1]*0.6);
    }else{
     //fill(255, 0, 0, this.timeToLive);
  ellipse(this.position.x, this.position.y, this.size[0], this.size[1]);   
    }
};

Particle.prototype.isDead = function() {
  return this.timeToLive < 0;
};

var particles = [];
}

//logo
var gameState = "logo";

var menu = {
    backr: [50,100,150,200,410],
    ext: 0,
    ext2: 0,
    ext3: 0,
    ext4: 0,
    ext5: 0,
    freakout_time: 0,
    freakout: 0,
    classic: false,
    extra: 0,
    logo: 400
};
//character select screen)
var css = {
    playerCount: 2,
    positions: [null,[175],[175,425],[112,300,488],[75,225,375,525]],
    loadcolour: 0,
    buttonDelay: 0,
    p1: [75,100],
    p2: [525,100],
    p3: [225,100],
    p4: [375,100],
    grabbed: [true,true,true,true],
    p1i: [75,100],
    p2i: [525,100],
    p3i: [225,100],
    p4i: [375,100],
    alt: [false,false,false,false],
    index: [0,0,0,0]
};

var game = {
    mode: "stock",
    lives: 3,
    time: 180,
    countdown: 180,
    winner: null,
    progress: 0,
    svar: 0
};

var hitboxes = [];
/* 0=x 1=y 2=size 3=belongs to */
var hurtboxes = [[411,200,50,2]];
// 4=image
var projectiles = [[]];

var palettes=[0,0];
var isLuigi = false;

var p1 = {
    c: null,
    x: 150,
    y: 50,
    pose: 0,
    left: false,
    xs: 0,
    ys: -5,
    launch: [false,0],
    grounded: false,
    damage: 0,
    jumping: false,
    jumps: 2,
    canJump: 0,
    poop: 5,
    ledge: false,
    canLedge: [true,60],
    atax: [0,0],
    attacking: false,
    attackingPressed: false,
    poopA: 0,
    palette: 0,
    hbx: 0,
    hby: 0,
    lives: 3,
    death: 0,
    item: false,
    itemId: 0,
    uses: 0,
    ability: null,
};//dont remove p1.pallete
var p = [
    {
    c: null,
    x: 150,
    y: 50,
    pose: 0,
    left: false,
    xs: 0,
    ys: -5,
    launch: [false,0],
    grounded: false,
    damage: 0,
    jumping: false,
    jumps: 2,
    canJump: 0,
    poop: 5,
    ledge: false,
    canLedge: [true,60],
    atax: [0,0],
    attacking: false,
    attackingPressed: false,
    poopA: 0,
    palette: 0,
    hbx: 0,
    hby: 0,
    lives: 3,
    death: 0,
    item: false,
    itemId: 0,
    uses: 0,
    ability: null},
    {
    c: null,
    x: 450,
    y: 50,
    pose: 0,
    left: true,
    xs: 0,
    ys: -5,
    launch: [false,0],
    grounded: false,
    damage: 0,
    jumping: false,
    jumps: 2,
    canJump: 0,
    poop: 5,
    ledge: false,
    canLedge: [true,60],
    atax: [0,0],
    attacking: false,
    attackingPressed: false,
    poopA: 0,
    palette: 0,
    hbx: 0,
    hby: 0,
    lives: 3,
    death: 0,
    item: false,
    itemId: 0,
    uses: 0,
    ability: null,
},
    {
    c: null,
    x: 225,
    y: 50,
    pose: 0,
    left: false,
    xs: 0,
    ys: -5,
    launch: [false,0],
    grounded: false,
    damage: 0,
    jumping: false,
    jumps: 2,
    canJump: 0,
    poop: 5,
    ledge: false,
    canLedge: [true,60],
    atax: [0,0],
    attacking: false,
    attackingPressed: false,
    poopA: 0,
    palette: 0,
    hbx: 0,
    hby: 0,
    lives: 3,
    death: 0,
    item: false,
    itemId: 0,
    uses: 3,
    ability: null,
},
    {
    c: null,
    x: 375,
    y: 50,
    pose: 0,
    left: true,
    xs: 0,
    ys: -5,
    launch: [false,0],
    grounded: false,
    damage: 0,
    jumping: false,
    jumps: 2,
    canJump: 0,
    poop: 5,
    ledge: false,
    canLedge: [true,60],
    atax: [0,0],
    attacking: false,
    attackingPressed: false,
    poopA: 0,
    palette: 0,
    hbx: 0,
    hby: 0,
    lives: 3,
    death: 0,
    item: false,
    itemId: 0,
    uses: 3,
    ability: null,
}
];
var cp = [
    {
    actions: [50,50,50,50,50,50,50],
    timer: 60,
    target: 0,
    select: 0,
    offense: true,
    tx: 0,
    ty: 0,
    timer2: 200,
},
    {
    actions: [50,50,50,50,50,50,50],
    timer: 60,
    target: 0,
    select: 0,
    offense: true,
    tx: 0,
    ty: 0,
    timer2: 200,
},
    {
    actions: [50,50,50,50,50,50,50],
    timer: 60,
    target: 0,
    select: 0,
    offense: true,
    tx: 0,
    ty: 0,
    timer2: 200,
},
    {
    actions: [50,50,50,50,50,50,50],
    timer: 60,
    target: 0,
    select: 0,
    offense: true,
    tx: 0,
    ty: 0,
    timer2: 200,
}
];

//controls
var con = {
    r: [RIGHT,68,72,76],
    l: [LEFT,65,70,74],
    u: [UP,87,84,73],
    d: [DOWN,83,71,75],
    atk: [191,50,53,56],
    spl: [190,49,52,55]
};

//palette swaps data
var marioPalette = [[//modern=0
color(0,0,0,0),color(0, 0, 0),color(240,197,110),color(255,0,0),color(0, 0, 255),color(138,97,55),color(255, 255, 255),color(0),color(255, 255, 255),color(255,0,0),color(255,255,0),color(255, 221, 0)],
//classic=1
[color(0,0,0,0),color(0, 0, 0),color(250, 186, 58),color(138,97,55),color(255, 0, 0),color(138,97,55),color(250, 186, 58),color(138,97,55),color(250, 186, 58),color(255,0,0),color(250, 186, 58),color(250, 186, 58)],
//fire mayro=2
[0,color(0, 0, 0),color(250, 186, 58),color(224, 27, 27),color(252, 241, 202),color(224, 27, 27),color(250, 186, 58),color(224, 27, 27),color(250, 186, 58),color(247, 241, 202),color(250, 186, 58),color(250, 186, 58)],
//mario maker=3
[0,color(0, 0, 0),color(240,197,110),color(255, 234, 0),color(189, 6, 52),color(115, 54, 0),color(255, 255, 255),color(0, 0, 0),color(255, 255, 255),color(255, 234, 0),color(247, 255, 0),color(255, 242, 0)],
//flying mario=4
[0,color(0, 0, 0),color(240,197,110),color(255, 0, 0),color(0, 0, 0),color(115, 54, 0),color(255, 255, 255),color(0, 0, 0),color(255, 255, 255),color(255, 0, 0),color(255, 0, 0),color(255, 243, 10)],
//mario bros arcade mario=5
[0,color(0, 0, 0),color(255, 222, 122),color(255, 0, 102),color(65, 89, 250),color(0, 0, 0),color(65, 89,250),color(0, 0, 0),color(255,222,122),color(65,89,250),color(255, 255, 255),color(255, 200, 61)],
//wario=6
[0,color(0, 0, 0),color(240,197,110),color(255, 234, 0),color(160, 13, 189),color(115, 54, 0),color(255, 255, 255),color(0, 0, 0),color(255, 255, 255),color(255, 234, 0),color(255, 255, 255),color(255, 255, 255)],
//smg 4=7
[0,color(0, 0, 0),color(240,197,110),color(9, 0, 255),color(255, 255, 255),color(115, 54, 0),color(255, 255, 255),color(0, 0, 0),color(184, 184, 184),color(60, 0, 255),color(255, 242, 0),color(255, 213, 0)],
//7 grand dad=8
[0,color(0, 0, 0),color(255, 255, 255),color(255, 0, 13),color(255, 156, 156),color(0, 123, 255),color(89, 150, 255),color(0, 0, 0),color(255, 255, 255),color(255, 0, 0),color(255, 255, 255),color(255, 234, 0)],
//game boy mario=9
[0,color(0, 0, 0),color(162, 194, 145),color(55, 97, 52),color(138, 168, 109),color(59, 102, 9),color(165, 199, 133),color(14, 61, 4),color(172, 191, 151),color(23, 94, 9),color(189, 209, 170),color(118, 143, 71)]

];
var nessPalette = [[//normal
color(255, 255, 255,0),color(0, 0, 0),color(232, 195, 162),color(242, 8, 54),color(108, 121, 204),color(150, 150, 150),color(230, 230, 5),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(242, 170, 131),color(255, 255, 255),color(235, 162, 35),color(201, 10, 42),color(87, 130, 97),color(46, 71, 40),color(46, 71, 40),color(212, 171, 121),color(163, 141, 74),color(108, 121, 204),color(230, 230, 5),color(0, 0, 0),
color(8, 70, 194)],
//paula=1
[
color(255, 255, 255,0),color(0, 0, 0),color(232, 195, 162),color(237, 117, 255),color(237, 117, 255),color(150, 150, 150),color(255, 255, 255),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(242, 170, 131),color(255, 255, 255),color(235, 162, 35),color(255, 255, 255),color(255, 3, 37),color(46, 71, 40),color(46, 71, 40),color(184, 122, 51),color(148, 121, 41),color(255, 0, 0),color(204, 136, 0),color(247, 255, 0),
color(69, 36, 255)],
//bee ness=2
[
color(255, 255, 255,0),color(0, 0, 0),color(232, 195, 162),color(255, 243, 8),color(0, 0, 0),color(150, 150, 150),color(230, 230, 5),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(242, 170, 131),color(255, 255, 255),color(235, 162, 35),color(255, 234, 0),color(87, 130, 97),color(46, 71, 40),color(46, 71, 40),color(212, 171, 121),color(163, 141, 74),color(53, 53, 54),color(230, 230, 5),color(0, 0, 0),
color(41, 41, 41)],
//travis=3
[color(255, 255, 255,0),color(0, 0, 0),color(232, 195, 162),color(11, 158, 11),color(22, 173, 45),color(150, 150, 150),color(240, 240, 19),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(242, 170, 131),color(255, 255, 255),color(235, 162, 35),color(255, 255, 255),color(87, 130, 97),color(46, 71, 40),color(46, 71, 40),color(212, 171, 121),color(163, 141, 74),color(250, 238, 13),color(240, 240, 0),color(133, 84, 0),
color(98, 115, 158)],
//poo=4
[color(255, 255, 255,0),color(0, 0, 0),color(232, 195, 162),color(255, 255, 255),color(242, 242, 242),color(150, 150, 150),color(0, 0, 0),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(242, 170, 131),color(255, 255, 255),color(161, 161, 161),color(255, 255, 255),color(20, 20, 20),color(0, 0, 0),color(0, 0, 0),color(212, 171, 121),color(163, 141, 74),color(0, 0, 0),color(191, 191, 191),color(0, 0, 0),
color(74, 74, 74)],
//jeff=5
[color(255, 255, 255,0),color(0, 0, 0),color(232, 195, 162),color(230, 211, 0),color(40, 107, 12),color(150, 150, 150),color(255, 255, 255),color(0, 0, 0),color(230, 230, 230),color(196, 166, 139),color(242, 170, 131),color(255, 255, 255),color(120, 112, 120),color(255, 255, 255),color(20, 20, 20),color(87, 87, 87),color(0, 0, 0),color(212, 171, 121),color(163, 141, 74),color(224, 174, 47),color(255, 255, 255),color(232, 202, 51),
color(1, 107, 8)],
//indigoy skin=6
[
color(255, 255, 255,0),color(0, 0, 0),color(232, 195, 162),color(85, 70, 201),color(195, 202, 240),color(150, 150, 150),color(100, 56, 222),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(242, 170, 131),color(255, 255, 255),color(235, 162, 35),color(255, 255, 255),color(77, 58, 196),color(46, 71, 40),color(46, 71, 40),color(212, 171, 121),color(163, 141, 74),color(174, 74, 224),color(230, 230, 5),color(0, 0, 0),
color(66, 63, 107)],
//varik=7
[color(255, 255, 255,0),color(0, 0, 0),color(232, 195, 162),color(74, 41, 47),color(150, 54, 51),color(150, 150, 150),color(186, 195, 209),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(242, 170, 131),color(255, 255, 255),color(235, 162, 35),color(201, 10, 42),color(122, 32, 26),color(46, 71, 40),color(46, 71, 40),color(212, 171, 121),color(163, 141, 74),color(163, 25, 18),color(230, 230, 5),color(117, 19, 6),
color(74, 21, 14)],
//8bit ninten=8
[
color(255, 255, 255,0),color(0, 0, 0),color(227, 188, 154),color(242, 8, 54),color(0, 0, 255),color(0, 0, 0),color(227, 188, 154),color(0, 0, 0),color(212, 212, 212),color(227, 188, 154),color(227, 188, 154),color(255, 255, 255),color(227, 188, 154),color(201, 10, 42),color(0, 0, 0),color(10, 9, 10),color(0, 0, 255),color(227, 188, 154),color(227, 188, 154),color(0, 0, 0),color(227, 188, 154),color(0, 0, 0),
color(0, 0, 0)],
//alter ego=9
[color(255, 255, 255,0),color(0, 0, 0),color(255, 255, 255),color(56, 129, 255),color(53, 116, 227),color(150, 150, 150),color(53, 116, 227),color(0, 0, 0),color(212, 212, 212),color(230, 230, 230),color(255, 255, 255),color(255, 255, 255),color(235, 162, 35),color(255, 255, 255),color(245, 110, 255),color(46, 71, 40),color(46, 71, 40),color(212, 171, 121),color(163, 141, 74),color(60, 60, 61),color(230, 230, 5),color(255, 255, 255),
color(66, 64, 66)]
];
var luigiPalette = [[//modern=0
color(0,0,0,0),color(0, 0, 0),color(240,197,110),color(0, 196, 29),color(0, 0, 255),color(138,97,55),color(255, 255, 255),color(0),color(255, 255, 255),color(0,196,29),color(255,255,0),color(255, 221, 0)],
//classic=1
[color(0,0,0,0),color(0, 0, 0),color(250, 186, 58),color(0, 161, 24),color(255, 255, 255),color(0, 161, 24),color(250, 186, 58),color(0, 161, 24),color(250, 186, 58),color(255, 255, 255),color(250, 186, 58),color(250, 186, 58)],
//fire weegee=2
[0,color(0, 0, 0),color(250, 186, 58),color(224, 27, 27),color(0, 250, 33),color(224, 27, 27),color(250, 186, 58),color(224, 27, 27),color(250, 186, 58),color(0, 250, 33),color(250, 186, 58),color(250, 186, 58)],
//mr L=3
[0,color(0, 0, 0),color(240,197,110),color(0, 0, 0),color(51, 51, 51),color(115, 54, 0),color(255, 255, 255),color(0, 0, 0),color(130, 130, 130),color(0, 217, 14),color(255, 247, 0),color(251, 255, 0)],
//daisy=4
[0,color(0, 0, 0),color(240, 197, 110),color(255, 98, 0),color(255, 234, 0),color(130, 61, 0),color(255, 255, 255),color(0, 0, 0),color(255, 255, 255),color(255, 98, 0),color(255, 251, 0),color(255, 153, 10)],
//mario bros arcade luidi=5
[0,color(0, 0, 0),color(255, 222, 122),color(0, 250, 13),color(65, 89, 250),color(0, 0, 0),color(65, 89,250),color(0, 0, 0),color(255,222,122),color(65,89,250),color(255, 255, 255),color(255, 200, 61)],
//waluigi=6
[0,color(0, 0, 0),color(240,197,110),color(204, 0, 204),color(88, 0, 105),color(115, 54, 0),color(255, 255, 255),color(0, 0, 0),color(255, 255, 255),color(204, 0, 204),color(255, 255, 255),color(255, 255, 255)],
//smg 3=7
[0,color(0, 0, 0),color(240,197,110),color(9, 0, 255),color(0, 0, 0),color(115, 54, 0),color(0, 0, 0),color(0, 0, 0),color(255, 255, 255),color(60, 0, 255),color(255, 242, 0),color(255, 213, 0)],
//7 grand uncle=8
[0,color(0, 0, 0),color(255, 255, 255),color(163, 163, 163),color(158, 255, 179),color(0, 30, 255),color(148, 255, 191),color(0, 0, 0),color(255, 255, 255),color(168, 168, 168),color(255, 255, 255),color(255, 234, 0)],
//game boy mario=9
[//modern=0
color(0,0,0,0),color(0, 0, 0),color(240,197,110),color(252, 83, 252),color(207, 0, 0),color(138,97,55),color(255, 255, 255),color(0),color(255, 255, 255),color(252, 83, 252),color(255,255,0),color(255, 221, 0)]

];
var quotePalette = [[//normal
color(255, 255, 255,0),color(0, 0, 0),color(224, 224, 224),color(12, 54, 163),color(255, 62, 3),color(191, 191, 191),color(101, 212, 114),color(163, 250, 0),color(255, 68, 0),color(0, 0, 0),color(0, 0, 0)],
//easy mode=1
[//normal
color(255, 255, 255,0),color(0, 0, 0),color(224, 224, 224),color(12, 54, 163),color(252, 242, 0),color(191, 191, 191),color(45, 162, 240),color(31, 144, 242),color(255, 242, 0),color(0, 0, 0),color(0, 0, 0)],
//hard mode=2
[color(255, 255, 255,0),color(204, 194, 0),color(255, 230, 173),color(53, 46, 150),color(8,125,250),color(230, 214, 152),color(133, 240, 45),color(200, 250, 0),color(8, 125, 250),color(0, 0, 0),color(0, 0, 0)],
//king=3
[//normal
color(255, 255, 255,0),color(0, 0, 0),color(224, 224, 224),color(13, 13, 161),color(126, 0, 176),color(191, 191, 191),color(133, 240, 45),color(210, 235, 111),color(126, 0, 176),color(165, 0, 235),color(0, 0, 0)],
//the doctor=4
[color(255, 255, 255,0),color(52, 87, 0),color(245, 222, 182),color(41, 41, 41),color(56, 56, 56),color(222, 201, 146),color(0, 0, 0),color(0, 0, 0),color(71, 71, 71),color(242, 242, 242),color(0, 0, 0)],

//prof booster=7
[//normal
color(255, 255, 255,0),color(219, 219, 219),color(232, 202, 157),color(245, 5, 5),color(110, 110, 110),color(219, 189, 138),color(217, 15, 15),color(250, 0, 0),color(135, 135, 135),color(0, 0, 0),color(0, 0, 0)],
//jack=8
[color(255, 255, 255,0),color(0, 0, 0),color(214, 214, 214),color(12, 54, 163),color(148, 89, 0),color(181, 193, 196),color(74, 158, 0),color(125, 156, 0),color(143, 102, 0),color(7, 130, 0),color(0, 0, 0)],
//orange=9
[color(255, 255, 255,0),color(110, 73, 0),color(212, 212, 212),color(30, 0, 148),color(255, 111, 0),color(186, 186, 186),color(87, 87, 255),color(156, 156, 255),color(255, 111, 0),color(0, 0, 0),color(0, 0, 0)],
//beta=5
[//normal
color(255, 255, 255,0),color(0, 0, 0),color(224, 224, 224),color(181, 0, 0),color(19, 12, 112),color(191, 191, 191),color(133, 240, 45),color(200, 250, 0),color(0, 0, 140),color(0, 0, 0),color(0, 0, 0)],
//frog=6
[//normal
color(255, 255, 255,0),color(1, 117, 38),color(133, 255, 92),color(0, 0, 0),color(87, 81, 252),color(0, 191, 29),color(98, 74, 255),color(76, 85, 255),color(247, 166, 3),color(92, 92, 92),color(0, 0, 0)]
];
var curlyPalette = [[//normal
color(255, 255, 255,0),color(212, 188, 2),color(224, 224, 224),color(12, 54, 163),color(255, 234, 0),color(191, 191, 191),color(101, 212, 114),color(163, 250, 0),color(135, 0, 97),color(255, 41, 41),color(66, 0, 34)],
//sue=1
[
color(255, 255, 255,0),color(207, 141, 0),color(224, 224, 224),color(12, 54, 163),color(255, 164, 18),color(191, 191, 191),color(101, 212, 114),color(163, 250, 0),color(18, 0, 133),color(99, 141, 255),color(0, 0, 0)],
//toroko=2
[//normal
color(255, 255, 255,0),color(99, 99, 99),color(224, 224, 224),color(0, 94, 8),color(115, 115, 115),color(191, 191, 191),color(101, 111, 212),color(0, 150, 250),color(0, 115, 15),color(24, 158, 0),color(66, 0, 34)],
//chaco=3
[//normal
color(255, 255, 255,0),color(186, 107, 255),color(224, 224, 224),color(0, 0, 0),color(199, 150, 255),color(191, 191, 191),color(222, 86, 213),color(253, 135, 255),color(0, 0, 133),color(0, 46, 230),color(66, 0, 34)],
[//misery 2
color(255, 255, 255,0),color(71, 150, 32),color(224, 224, 224),color(125, 60, 0),color(0, 171, 23),color(191, 191, 191),color(25, 20, 105),color(33, 70, 133),color(2, 0, 130),color(0, 0, 135),color(66, 0, 34)],
//jack=8
[color(255, 255, 255,0),color(107, 59, 0),color(214, 214, 214),color(12, 54, 163),color(148, 89, 0),color(181, 193, 196),color(74, 158, 0),color(125, 156, 0),color(143, 102, 0),color(7, 130, 0),color(0, 0, 0)],
//orange=9
[color(255, 255, 255,0),color(158, 141, 110),color(212, 212, 212),color(30, 0, 148),color(201, 154, 118),color(186, 186, 186),color(87, 87, 255),color(156, 156, 255),color(255, 111, 0),color(0, 0, 0),color(0, 0, 0)],
[//normal
color(255, 255, 255,0),color(28, 28, 28),color(224, 224, 224),color(12, 54, 163),color(71, 71, 71),color(191, 191, 191),color(101, 212, 114),color(163, 250, 0),color(255, 0, 0),color(0, 0, 0),color(0, 0, 0)],
//sue human=8
[//normal
color(255, 255, 255,0),color(0, 122, 4),color(194, 149, 35),color(0, 0, 0),color(38, 153, 32),color(145, 114, 22),color(125, 25, 158),color(208, 0, 250),color(0, 0, 209),color(29, 0, 194),color(74, 42, 13)],
//misery=6
[//normal
color(255, 255, 255,0),color(0, 45, 168),color(224, 224, 224),color(125, 60, 0),color(0, 52, 196),color(191, 191, 191),color(20, 107, 30),color(100, 133, 33),color(0, 97, 23),color(12, 99, 0),color(66, 0, 34)]
];
var kirbyPalette = [[//pink=0
color(0,0,0,0),color(0, 0, 0),color(255, 181, 244),color(255, 112, 226),color(255, 112, 226),color(0, 0, 0),color(255)],
[//yellow=1
color(0,0,0,0),color(0, 0, 0),color(255, 245, 59),color(245, 204, 0),color(255, 200, 33),color(0)],
[//blue=2
color(0,0,0,0),color(0, 0, 0),color(138, 214, 255),color(89, 155, 255),color(99, 161, 255),color(0)],
[//green=3
color(0,0,0,0),color(0, 0, 0),color(110, 255, 125),color(98, 214, 104),color(59, 204, 105),color(0)],
[//game boy=4
color(0,0,0,0),color(0, 0, 0),color(199, 199, 199),color(158, 158, 158),color(158),color(0, 0, 0)],
[//white/red=5
color(0,0,0,0),color(0, 0, 0),color(255, 247, 254),color(255, 64, 89),color(230, 209, 226),color(0, 0, 0)],
[//orange=6
color(0,0,0,0),color(0, 0, 0),color(255, 164, 28),color(255, 69, 13),color(204, 139, 10),color(0)],
[//penguiny=7
color(0,0,0,0),color(0, 0, 0),color(125, 194, 255),color(255, 255, 28),color(112, 148, 255),color(0)],
[//gameboy green=8
color(0,0,0,0),color(0, 64, 10),color(143, 209, 0),color(19, 143, 0),color(19, 143, 0),color(0)],
[//metaknight=9
color(0,0,0,0),color(0, 0, 0),color(79, 88, 255),color(177, 41, 255),color(106, 25, 255),color(255, 244, 28)]

];
var sonicPalette = [
    [//sonic=0
color(0,0,0,0),color(0, 0, 0),color(7, 0, 209),color(0, 16, 117),color(0, 64, 255),color(255, 232, 117),color(230, 167, 7),color(179, 179, 179),color(255, 255, 255),color(0, 135, 2),color(163, 102, 12),color(255, 0, 0),color(194, 0, 0),color(255, 255, 0
)],
//super sonic / tails=1
[color(0,0,0,0),color(0, 0, 0),color(219, 183, 0),color(201, 151, 0),color(255, 225, 31),color(194, 146, 0),color(255, 196, 79),color(173, 173, 173),color(255, 255, 255),color(92, 92, 255),color(240, 180, 60),color(255, 0, 0),color(196, 0, 0),color(255, 0, 0)],
//classicy sonic=2
[0,color(0, 0, 0),color(0, 149, 224),color(0, 118, 214),color(28, 183, 255),color(245, 195, 44),color(247, 186, 94),color(194, 194, 194),color(255, 255, 255),color(0, 0, 0),color(194, 140, 41),color(255, 0, 0),color(217, 0, 0),color(255, 242, 0)],
//Shadow=3
[0,color(0, 0, 0),color(51, 0, 0),color(28, 28, 28),color(51, 51, 51),color(250, 196, 103),color(224, 182, 56),color(219, 219, 219),color(255, 255, 255),color(255, 0, 0),color(199, 134, 22),color(255, 255, 255),color(179, 179, 179),color(255,0,0)],
//Silver=4
[0,color(0, 0, 0),color(189, 189, 189),color(140, 140, 140),color(222, 222, 222),color(255, 226, 110),color(255, 201, 64),color(201, 201, 201),color(255, 255, 255),color(204, 136, 0),color(209, 150, 0),color(0, 184, 123),color(0, 140, 117),color(255, 234, 0)],
//aime=5
[0,color(0, 0, 0),color(255, 99, 250),color(230, 0, 215),color(255, 153, 253),color(255, 223, 148),color(255, 195, 43),color(189, 189, 189),color(255, 255, 255),color(43, 255, 0),color(201, 148, 34),color(240, 0, 80),color(237, 0, 40),color(255, 0, 102)],
//greeneagleguyidontcarewhathisnameiscauseidontevenlikethesonicseries=6
[0,color(0, 0, 0),color(0, 161, 24),color(0, 143, 33),color(0, 204, 48),color(255, 206, 120),color(255, 179, 28),color(196, 196, 196),color(255, 255, 255),color(28, 164, 255),color(194, 144, 56),color(255, 0, 0),color(214, 0, 0)],
//knuckles=7
[0,color(0, 0, 0),color(217, 0, 0),color(189, 28, 0),color(252, 5, 5),color(255, 207, 110),color(255, 164, 8),color(179, 179, 179),color(255, 255, 255),color(213, 0, 255),color(219, 138, 51),color(0, 207, 41),color(0, 173, 32),color(255,255,0)],
//Metal Sonic=8
[0,color(0, 0, 0),color(7, 0, 209),color(0, 16, 117),color(0, 64, 255),color(255, 232, 117),color(230, 167, 7),color(71, 71, 71),color(0, 0, 0),color(250, 3, 3),color(189, 126, 32),color(255, 0, 0),color(209, 0, 0),color(255,255,0)],
//COLDSTEEL THE EDGEHOG=9
[0,color(0, 0, 0),color(184, 0, 184),color(115, 0, 133),color(219, 41, 213),color(189, 157, 187),color(156, 134, 161),color(148, 148, 148),color(191, 191, 191),color(255, 0, 0),color(134, 107, 143),color(133, 133, 133),color(112, 112, 112),color(133)]

];
var linkPalette = [[//normal
color(255, 255, 255,0),color(10, 10, 10),color(235, 213, 179),color(209, 157, 52),color(0, 0, 0),color(39, 179, 4),color(35, 163, 6),color(115, 88, 14),color(204, 202, 202),color(255, 255, 255),color(0, 85, 255),color(120, 85, 16)],
//red link=1
[
color(255, 255, 255,0),color(10, 10, 10),color(235, 213, 179),color(209, 157, 52),color(0, 0, 0),color(214, 3, 3),color(214, 3, 3),color(117, 88, 2),color(204, 202, 202),color(255, 255, 255),color(0, 85, 255),color(247, 178, 178)],
//blue link=2
[color(255, 255, 255,0),color(10, 10, 10),color(235, 213, 179),color(209, 157, 52),color(0, 0, 0),color(68, 111, 219),color(68, 111, 219),color(117, 88, 2),color(204, 202, 202),color(255, 255, 255),color(0, 85, 255),color(179, 190, 230)],
//purple link=3
[
color(255, 255, 255,0),color(10, 10, 10),color(235, 213, 179),color(209, 157, 52),color(0, 0, 0),color(150, 74, 194),color(150, 74, 194),color(117, 88, 2),color(204, 202, 202),color(255, 255, 255),color(0, 85, 255),color(233, 207, 255)],
//classic =4
[color(255, 255, 255,0),color(163, 123, 21),color(235, 213, 179),color(163, 123, 21),color(163, 123, 21),color(84, 245, 44),color(84, 245, 44),color(163, 123, 21),color(235, 213, 179),color(235, 213, 179),color(84, 245, 44),color(163, 123, 21)],
//beta=5
[color(255, 255, 255,0),color(10, 10, 10),color(235, 213, 179),color(242, 153, 232),color(0, 0, 0),color(35, 163, 6),color(35, 163, 6),color(209, 57, 11),color(204, 202, 202),color(235, 213, 179),color(0, 85, 255),color(120, 85, 16)],
//toon link=6
[
color(255, 255, 255,0),color(10, 10, 10),color(235, 213, 179),color(255, 221, 0),color(0, 0, 0),color(79, 214, 45),color(79, 214, 45),color(115, 64, 2),color(204, 202, 202),color(255, 255, 255),color(0, 85, 255),color(200, 250, 0)],
//shadow link=7
[color(255, 255, 255,0),color(0, 0, 0),color(214, 214, 214),color(128, 128, 128),color(255, 8, 8),color(69, 69, 69),color(61, 61, 61),color(59, 59, 59),color(184, 184, 184),color(209, 209, 209),color(107, 107, 107),color(171, 171, 171)],
//morshu=8
[color(255, 255, 255,0),color(10, 10, 10),color(235, 213, 179),color(138, 91, 21),color(0, 0, 0),color(38, 138, 12),color(255, 89, 0),color(117, 88, 2),color(204, 202, 202),color(37, 122, 21),color(0, 85, 255),color(184, 126, 18)],
//feirce deity link=9
[color(255, 255, 255,0),color(10, 10, 10),color(235, 213, 179),color(174, 200, 207),color(255, 255, 255),color(87, 179, 212),color(87, 179, 212),color(117, 88, 2),color(145, 247, 206),color(66, 66, 66),color(0, 85, 255),color(66, 66, 66)]
];
var samusPalette = [[//default=0
color(0,0,0,0),color(41, 41, 41),color(245, 0, 0),color(255, 255, 255),color(255, 234, 0),color(255, 157, 0),color(0, 0, 0),color(64, 128, 255)],
[//fusion suit=1
color(0,0,0,0),color(41, 41, 41),color(245, 0, 106),color(255, 255, 255),color(255, 221, 0),color(51, 153, 255),color(0, 0, 0),color(92, 148, 106)],
[//gravity suit=2
color(0,0,0,0),color(41, 41, 41),color(245, 0, 0),color(255, 255, 255),color(255, 234, 0),color(201, 9, 230),color(0, 0, 0),color(0, 199, 46)],
//dark suit=3
[0,color(0, 0, 0),color(163, 106, 0),color(204, 204, 204),color(173, 173, 173),color(122, 79, 0),color(99, 99, 99),color(52, 137, 138)],
//light suit=4
[0,color(0, 0, 0),color(214, 214, 214),color(245, 245, 245),color(255, 255, 255),color(179, 179, 179),color(103, 117, 207),color(171, 207, 71)],
//phazon enhancement device unit=5
[0,color(0, 0, 0),color(255, 29, 25),color(255, 255, 255),color(217, 217, 217),color(255, 157, 0),color(255, 255, 255),color(104, 134, 173)],
//dark samus=6
[0,color(0, 0, 0),color(81, 128, 237),color(0, 96, 222),color(166, 228, 255),color(0, 54, 181),color(0, 43, 255),color(117, 117, 117)],
//ridley-ish=7
[0,color(0, 0, 0),color(255, 15, 255),color(245, 135, 255),color(98, 255, 66),color(199, 0, 209),color(106, 0, 133),color(153, 0, 255),color(255, 255, 255),color(255, 0, 0),color(255, 255, 255),color(255, 234, 0)],
[//zero suit=8
color(0,0,0,0),color(5, 5, 5),color(255, 234, 0),color(255, 255, 255),color(10, 165, 255),color(0, 149, 255),color(0, 0, 0),color(80, 111, 168)],
//phazon suit=9
[0,color(0, 0, 0),color(148, 148, 148),color(240, 240, 240),color(240, 77, 77),color(54, 54, 54),color(74, 74, 74),color(18, 160, 255)]

];
var XPalette=[
    //Normal = 0
    [color(0,0,0), color(120,216,240), color(80,160,240), color(0, 128,248), color(0, 64,240), color(24,87,176),color(32,48,128),color(248,176,128), color(184,96,72), color(128,64,32), color(204,65,16), color(240,240,240), color(224,224,224), color(152,152,152), color(80, 160, 240), color(24, 87, 176), color(24,87,176), color(128,64,32), color(204,65,16)
    ],
    //Red and White = 1
    [color(0,0,0), color(255, 255, 255), color(229, 229, 229), color(252, 0, 0), color(214, 0, 0), color(176, 0, 0),color(128, 0, 0),color(248,176,128), color(184,96,72), color(128,64,32), color(16, 29, 204), color(240,240,240), color(224,224,224), color(152,152,152), color(250, 55, 55), color(205, 205, 205), color(176,176,176), color(34, 32, 128), color(204,65,16)
    ],
    //Purple and Gold = 2
    [color(0,0,0), color(255,223,0), color(207,181,59), color(176, 0, 245), color(143, 4, 224), color(121, 25, 176),color(101, 32, 128),color(248,176,128), color(184,96,72), color(128,64,32), color(184, 184, 184), color(240,240,240), color(224,224,224), color(152,152,152), color(182, 82, 240), color(166, 144, 46), color(163, 141, 44), color(99, 99, 99), color(204,65,16)
    ],
    //Black and Blue = 3
    [color(0,0,0), color(161, 228, 245), color(136, 182, 227), color(74, 74, 74), color(56, 56, 56), color(41, 41, 41),color(33, 33, 33), color(248,176,128), color(184,96,72), color(128,64,32), color(204,65,16), color(240,240,240), color(224,224,224), color(152,152,152), color(69, 69, 69), color(102, 145, 186), color(121, 162, 201), color(128,64,32), color(204,65,16)
    ],
    //Grey and White = 4
    [color(0,0,0), color(255, 255, 255), color(229, 229, 229), color(184, 184, 184), color(165, 165, 165), color(148, 148, 148),color(132, 132, 132),color(248,176,128), color(184,96,72), color(128,64,32), color(66, 66, 66), color(240,240,240), color(224,224,224), color(152,152,152), color(229, 229, 229), color(205, 205, 205), color(173, 173, 173), color(41, 41, 41), color(204,65,16)
    ],
    //Gold and Black = 5
    [color(0,0,0), color(168, 146, 3), color(120, 104, 0), color(74, 74, 74), color(56, 56, 56), color(41, 41, 41),color(33, 33, 33), color(248,176,128), color(184,96,72), color(128,64,32), color(150, 0, 230), color(240,240,240), color(224,224,224), color(152,152,152), color(69, 69, 69), color(87, 76, 1), color(64, 55, 0), color(88, 0, 156), color(204,65,16)
    ],
    //Green (Y) = 6
    [color(0,0,0), color(0, 255, 0), color(0, 205, 0), color(0, 148, 0), color(0, 132, 0), color(0, 118, 0),color(0, 106, 0), color(248,176,128), color(184,96,72), color(128,64,32), color(204,65,16), color(240,240,240), color(224,224,224), color(152,152,152), color(0, 189, 0), color(0, 184, 0), color(0, 153, 0), color(128,64,32), color(204,65,16)
    ],
    //Light blue and Yellow = 7
    [color(0,0,0), color(255, 221, 0), color(230, 199, 0), color(110, 206, 250), color(99, 176, 235), color(25, 146, 176),color(32, 109, 128),color(248,176,128), color(184,96,72), color(128,64,32), color(204,65,16), color(240,240,240), color(224,224,224), color(152,152,152), color(80, 160, 240), color(255, 199, 0), color(214, 164, 0), color(128,64,32), color(204,65,16)
    ],
    //Red and Black = 8
    [color(0,0,0), color(27, 27, 27), color(21,21,21), color(165,0,0), color(148,0,0), color(106,0,0),color(118,0,0),color(248,176,128), color(184,96,72), color(128,64,32), color(16, 29, 204), color(240,240,240), color(224,224,224), color(152,152,152), color(48, 48, 240), color(14,14,14), color(8, 8, 8), color(2, 0, 105), color(204, 65, 16)
    ],
    //White and Black = 9
    [color(0,0,0), color(56,56,56), color(41,41,41), color(255,255,255), color(229,229,299), color(205,205,205),color(184,184,184),color(248,176,128), color(184,96,72), color(128,64,32), color(204,65,16), color(240,240,240), color(224,224,224), color(152,152,152), color(255,255,255), color(33,33,33), color(31, 31, 31), color(128,64,32)
    ],
    //these are the extra palettes.
    // Shot Palette = 10
    [
        color(248,248,248), color(255,219,120), color(248,190,0), color(88, 248, 157), color(0, 168, 73)
        ],
    // Fire Palette = 11
    [
            color(216,14,0), color(248,112,0), color(248,190,0)
            ],
    // End Shine = 12
    [
        color(255,255,255), color(208,248,248), color(136,248,248)
        ],
    ];
var pikachuPalette = [[//default=0
color(0,0,0,0),color(255, 221, 0),color(227, 174, 0),color(166, 113, 0),color(77, 77, 77),color(120, 64, 0),color(255,0,0),color(166, 94, 0)],
[//squirtle=1
color(0,0,0,0),color(0, 238, 255),color(0, 201, 227),color(0, 100, 166),color(82, 82, 82),color(0, 10, 120),color(255, 46, 224),color(0, 113, 166)],
[//charizard=2
color(189, 98, 0),color(255, 140, 0),color(227, 117, 0),color(166, 72, 0),color(224, 140, 38),color(120, 48, 0),color(255, 0, 0),color(186, 102, 0)],
[//ivysaur=3
color(0,0,0,0),color(34, 255, 0),color(0, 227, 0),color(0, 166, 0),color(77, 77, 77),color(10, 120, 0),color(255,0,0),color(0, 166, 0)],
[//eevee=4
color(0,0,0,0),color(212, 167, 63),color(168, 130, 88),color(115, 100, 65),color(69, 69, 69),color(66, 63, 58),color(255, 0, 123),color(148, 104, 50)],
[//idk the color white=5
color(0,0,0,0),color(240, 240, 240),color(199, 199, 199),color(148, 148, 148),color(77, 77, 77),color(77, 77, 77),color(0, 227, 23),color(122, 122, 122)],
[//idk evil pikachu i dont play pokemon=6
color(0,0,0,0),color(97, 97, 97),color(59, 59, 59),color(0, 0, 0),color(77, 77, 77),color(38, 38, 38),color(255,0,0),color(64, 64, 64)],
//pink=7
[0,color(248, 173, 255),color(255, 117, 255),color(240, 74, 255),color(77, 77, 77),color(199, 0, 209),color(255, 0, 0),color(255, 94, 255)],
[//n e s=8
color(0,0,0,0),color(255, 0, 0),color(209, 0, 0),color(125, 0, 0),color(74, 74, 74),color(74, 0, 0),color(222, 255, 10),color(166, 3, 3)],
[//n e s=0
color(0,0,0,0),color(255, 221, 0),color(0, 0, 0),color(0, 0, 0),color(0, 0, 0),color(0, 0, 0),color(255,0,0),color(255, 221, 0)],

];
var lucasPalette = [[//normal
color(255, 255, 255,0),color(0, 0, 0),color(252, 214, 176),color(255, 255, 255),color(255, 0, 0),color(242, 198, 126),color(255, 255, 3),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(250, 195, 165),color(255, 234, 0),color(235, 162, 35),color(252, 214, 176),color(255, 166, 0),color(0, 0, 0),color(232, 226, 109),color(212, 171, 121),color(163, 141, 74),color(255,0,0),color(235, 235, 14),color(255, 246, 125),
color(104, 137, 204)],
//Claus=1
[
color(255, 255, 255,0),color(0, 0, 0),color(252, 214, 176),color(255, 255, 255),color(0, 204, 255),color(240, 200, 136),color(255, 255, 3),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(250, 195, 165),color(0, 238, 255),color(235, 162, 35),color(252, 214, 176),color(2, 161, 209),color(0, 0, 0),color(252, 133, 5),color(212, 171, 121),color(163, 141, 74),color(0, 204, 255),color(255, 179, 28),color(255, 162, 0),
color(227, 130, 3)],
//kumatora =2
[
color(255, 255, 255,0),color(0, 0, 0),color(252, 214, 176),color(247, 0, 140),color(103, 92, 255),color(242, 198, 126),color(150, 213, 255),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(250, 195, 165),color(247, 0, 140),color(235, 162, 35),color(252, 214, 176),color(247, 0, 140),color(0, 0, 0),color(217, 46, 109),color(212, 171, 121),color(163, 141, 74),color(94, 82, 255),color(230, 230, 156),color(245, 39, 149),
color(103, 92, 255)],
//duster =3
[color(255, 255, 255,0),color(0, 0, 0),color(252, 214, 176),color(201, 10, 42),color(93, 183, 222),color(242, 198, 126),color(141, 200, 227),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(250, 195, 165),color(143, 94, 37),color(235, 162, 35),color(201, 10, 42),color(140, 93, 45),color(0, 0, 0),color(181, 128, 43),color(212, 171, 121),color(163, 141, 74),color(255, 255, 255),color(115, 113, 42),color(204, 149, 61),
color(191, 28, 28)],
//fuel =4
[color(255, 255, 255,0),color(0, 0, 0),color(252, 214, 176),color(255, 255, 255),color(255, 0, 0),color(242, 198, 126),color(255, 255, 255),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(250, 195, 165),color(196, 2, 2),color(235, 162, 35),color(252, 214, 176),color(196, 2, 2),color(0, 0, 0),color(99, 65, 20),color(212, 171, 121),color(163, 141, 74),color(255, 255, 255),color(153, 153, 153),color(125, 70, 7),
color(99, 99, 99)],
//masked man =5
[color(255, 255, 255,0),color(0, 0, 0),color(252, 214, 176),color(99,99,99),color(82, 82, 82),color(242, 198, 126),color(77, 77, 77),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(250, 195, 165),color(156, 156, 156),color(235, 162, 35),color(255, 132, 0),color(99, 99, 99),color(0, 0, 0),color(245, 123, 0),color(212, 171, 121),color(163, 141, 74),color(179, 179, 179),color(255, 255, 74),color(255, 147, 38),
color(255, 132, 0)],
//indigoy skin=6
[
color(255, 255, 255,0),color(0, 0, 0),color(252, 214, 176),color(255, 255, 255),color(255, 0, 0),color(242, 198, 126),color(255, 255, 3),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(250, 195, 165),color(255, 234, 0),color(235, 162, 35),color(252, 214, 176),color(255, 166, 0),color(0, 0, 0),color(232, 226, 109),color(212, 171, 121),color(163, 141, 74),color(255,0,0),color(235, 235, 14),color(255, 246, 125),
color(104, 137, 204)],
//varik=7
[color(255, 255, 255,0),color(0, 0, 0),color(232, 195, 162),color(74, 41, 47),color(150, 54, 51),color(150, 150, 150),color(186, 195, 209),color(0, 0, 0),color(212, 212, 212),color(196, 166, 139),color(242, 170, 131),color(255, 255, 255),color(235, 162, 35),color(201, 10, 42),color(122, 32, 26),color(46, 71, 40),color(46, 71, 40),color(212, 171, 121),color(163, 141, 74),color(163, 25, 18),color(230, 230, 5),color(117, 19, 6),
color(74, 21, 14)],
//8bit ninten=8
[
color(255, 255, 255,0),color(0, 0, 0),color(227, 188, 154),color(242, 8, 54),color(0, 0, 255),color(0, 0, 0),color(227, 188, 154),color(0, 0, 0),color(212, 212, 212),color(227, 188, 154),color(227, 188, 154),color(255, 255, 255),color(227, 188, 154),color(201, 10, 42),color(0, 0, 0),color(10, 9, 10),color(0, 0, 255),color(227, 188, 154),color(227, 188, 154),color(0, 0, 0),color(227, 188, 154),color(0, 0, 0),
color(0, 0, 0)],
//alter ego=9
[color(255, 255, 255,0),color(0, 0, 0),color(255, 255, 255),color(56, 129, 255),color(53, 116, 227),color(150, 150, 150),color(53, 116, 227),color(0, 0, 0),color(212, 212, 212),color(230, 230, 230),color(255, 255, 255),color(255, 255, 255),color(235, 162, 35),color(255, 255, 255),color(245, 110, 255),color(46, 71, 40),color(46, 71, 40),color(212, 171, 121),color(163, 141, 74),color(60, 60, 61),color(230, 230, 5),color(240, 240, 240),
color(66, 64, 66)]
];
var snakePalette = [
[//default=0
color(0,0,0),color(114, 147, 161),color(75, 113, 128),color(110, 79, 0),color(82, 60, 0),color(214, 180, 145),color(110, 110, 110),color(75, 113, 128),color(16, 80, 230)],
[//classic=1
color(0,0,0),color(0, 148, 96),color(2, 94, 36),color(173, 131, 7),color(117, 88, 0),color(214, 180, 145),color(110, 110, 110),color(2, 94, 36),color(16, 80, 230)],
[//red and black=2
color(0,0,0),color(56, 56, 56),color(219, 0, 0),color(173, 131, 7),color(117, 88, 0),color(214, 180, 145),color(110, 110, 110),color(61, 61, 61),color(16, 80, 230)],
[//camo=3
color(0,0,0),color(133, 186, 0),color(28, 138, 0),color(173, 131, 7),color(117, 88, 0),color(214, 180, 145),color(110, 110, 110),color(28, 138, 0),color(16, 80, 230)],
[//white=4
color(0,0,0),color(204, 204, 204),color(145, 145, 145),color(173, 131, 7),color(117, 88, 0),color(214, 180, 145),color(110, 110, 110),color(145),color(16, 80, 230)],
[//leopard=5
color(0,0,0),color(92, 78, 6),color(161, 134, 15),color(140, 140, 140),color(92, 92, 92),color(214, 180, 145),color(110, 110, 110),color(140, 119, 0),color(16, 80, 230)],
[//BLACC=6
color(0,0,0),color(99, 99, 99),color(48, 48, 48),color(173, 131, 7),color(117, 88, 0),color(214, 180, 145),color(110, 110, 110),color(48),color(230, 16, 16)],
[//shadow moses incident=7
color(0,0,0),color(128, 128, 128),color(235, 235, 167),color(173, 131, 7),color(117, 88, 0),color(214, 180, 145),color(110, 110, 110),color(107, 107, 107),color(16, 116, 230)],
[//pink for fun=8
color(0,0,0),color(255, 130, 228),color(239, 8, 255),color(119, 51, 255),color(93, 0, 207),color(214, 180, 145),color(110, 110, 110),color(239, 8, 255),color(217, 245, 5)],
[//old=9
color(0,0,0),color(77, 77, 77),color(43, 43, 43),color(201, 201, 201),color(148, 148, 148),color(214, 180, 145),color(110, 110, 110),color(43),color(230, 16, 16)],
];
var marthPalette = [
[//marth=0
color(0,0,0),color(0, 85, 255),color(97, 152, 255),color(255, 255, 255),color(201, 0, 0),color(255, 99, 99),color(0, 85, 255),color(97, 152, 255),color(255, 255, 255),color(0, 85, 255),color(97, 152, 255),color(255, 216, 153),color(196, 149, 61),color(194, 194, 194),color(140, 75, 0),color(168, 118, 2)],
[//classic=1
color(0,0,0),color(0, 85, 255),color(97, 152, 255),color(255, 255, 255),color(0, 85, 255),color(97, 152, 255),color(0, 85, 255),color(97, 152, 255),color(255, 255, 255),color(0, 85, 255),color(97, 152, 255),color(255, 255, 255),color(97, 152, 255),color(255),color(0, 85, 255),color(97, 152, 255)],
[//roy=2
color(0,0,0),color(255, 0, 0),color(255, 127, 127),color(255, 255, 255),color(130, 43, 230),color(172, 99, 255),color(0, 85, 255),color(97, 152, 255),color(255, 255, 255),color(0, 85, 255),color(97, 152, 255),color(255, 211, 166),color(196, 149, 61),color(194, 194, 194),color(133, 133, 133),color(115, 69, 0)],
[//byleth=3
color(0,0,0),color(0, 166, 119),color(0, 219, 164),color(255, 255, 255),color(79, 79, 79),color(117, 117, 117),color(82, 82, 82),color(107, 107, 107),color(255, 255, 255),color(255, 213, 0),color(255, 242, 99),color(255, 211, 166),color(196, 149, 61),color(255, 246, 74),color(66, 66, 66),color(107, 107, 107)],
[//Corrin=4
color(0,0,0),color(161, 161, 161),color(204, 204, 204),color(255, 255, 255),color(52, 111, 207),color(46, 144, 255),color(153, 153, 153),color(196, 196, 196),color(255, 255, 255),color(255, 213, 5),color(255, 242, 0),color(255, 211, 166),color(196, 149, 61),color(249, 255, 84),color(66, 66, 66),color(107, 107, 107)],
[//Lyn=5
color(0,0,0),color(0, 201, 34),color(0, 255, 43),color(255, 255, 255),color(33, 137, 255),color(15, 195, 255),color(33, 137, 255),color(5, 172, 255),color(255, 255, 255),color(120, 120, 120),color(173, 173, 173),color(255, 211, 166),color(196, 149, 61),color(199, 199, 199),color(0, 89, 232),color(0, 163, 245)],
[//BLACC=6
color(0,0,0),color(99, 99, 99),color(48, 48, 48),color(173, 131, 7),color(117, 88, 0),color(214, 180, 145),color(110, 110, 110),color(48),color(230, 16, 16)],
[//shadow moses incident=7
color(0,0,0),color(128, 128, 128),color(235, 235, 167),color(173, 131, 7),color(117, 88, 0),color(214, 180, 145),color(110, 110, 110),color(107, 107, 107),color(16, 116, 230)],
[//pink for fun=8
color(0,0,0),color(255, 130, 228),color(239, 8, 255),color(119, 51, 255),color(93, 0, 207),color(214, 180, 145),color(110, 110, 110),color(239, 8, 255),color(217, 245, 5)],
[//old=9
color(0,0,0),color(77, 77, 77),color(43, 43, 43),color(201, 201, 201),color(148, 148, 148),color(214, 180, 145),color(110, 110, 110),color(43),color(230, 16, 16)],
];
var sansPalette = [
[//deafualt=0
color(0,0,0),color(255, 255, 255),color(13, 115, 217),color(186, 186, 186),color(255, 255, 255),color(145, 145, 145,0),color(0, 0, 0),color(255, 255, 255),color(255, 255, 255)],
[//spiecal=1
color(0,0,0),color(255, 255, 255),color(13, 115, 217),color(186, 186, 186),color(255, 0, 0),color(0),color(94, 94, 94),color(196, 137, 0),color(34, 59, 0)],
[//ness=2
color(0,0,0),color(255, 255, 255),color(13, 146, 255),color(171, 171, 171),color(255, 0, 0),color(0, 0, 0),color(56, 112, 255),color(255, 255, 255),color(233, 237, 7),color(26, 96, 235)],
[//byleth=3
color(0,0,0),color(0, 166, 119),color(0, 219, 164),color(255, 255, 255),color(79, 79, 79),color(117, 117, 117),color(82, 82, 82),color(107, 107, 107),color(255, 255, 255),color(255, 213, 0),color(255, 242, 99),color(255, 211, 166),color(196, 149, 61),color(255, 246, 74),color(66, 66, 66),color(107, 107, 107)],
[//Corrin=4
color(0,0,0),color(161, 161, 161),color(204, 204, 204),color(255, 255, 255),color(52, 111, 207),color(46, 144, 255),color(153, 153, 153),color(196, 196, 196),color(255, 255, 255),color(255, 213, 5),color(255, 242, 0),color(255, 211, 166),color(196, 149, 61),color(249, 255, 84),color(66, 66, 66),color(107, 107, 107)],
[//Lyn=5
color(0,0,0),color(0, 201, 34),color(0, 255, 43),color(255, 255, 255),color(33, 137, 255),color(15, 195, 255),color(33, 137, 255),color(5, 172, 255),color(255, 255, 255),color(120, 120, 120),color(173, 173, 173),color(255, 211, 166),color(196, 149, 61),color(199, 199, 199),color(0, 89, 232),color(0, 163, 245)],
[//BLACC=6
color(0,0,0),color(99, 99, 99),color(48, 48, 48),color(173, 131, 7),color(117, 88, 0),color(214, 180, 145),color(110, 110, 110),color(48),color(230, 16, 16)],
[//shadow moses incident=7
color(0,0,0),color(128, 128, 128),color(235, 235, 167),color(173, 131, 7),color(117, 88, 0),color(214, 180, 145),color(110, 110, 110),color(107, 107, 107),color(16, 116, 230)],
[//pink for fun=8
color(0,0,0),color(255, 130, 228),color(239, 8, 255),color(119, 51, 255),color(93, 0, 207),color(214, 180, 145),color(110, 110, 110),color(239, 8, 255),color(217, 245, 5)],
[//old=9
color(0,0,0),color(77, 77, 77),color(43, 43, 43),color(201, 201, 201),color(148, 148, 148),color(214, 180, 145),color(110, 110, 110),color(43),color(230, 16, 16)],
];

var playerColors=[0,0];

var imageCode = function(char,grid){
    var marioGfx = function(x,y,s,t){
    var PrestonArray=grid;
    for (var i = 0; i < PrestonArray.length; i++)                    {   
            var arrayColors = PrestonArray[i];
            for (var c = 0; c < PrestonArray[i].length; c += 1){
        var rectSize = s;
                noStroke();
                
        var px = arrayColors[c];
        
        
    switch(char){
        case "sans":
        switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
            case "1":
                fill(sansPalette[p1.palette][0]);//
                break;
            case "2":
                fill(sansPalette[p1.palette][1]);//
                break;
            case "3":
                fill(sansPalette[p1.palette][2]);//
                break;
            case "4":
                fill(sansPalette[p1.palette][3]);//
                break;
            case "5":
                fill(sansPalette[p1.palette][6]);//
                break;
            case "6":
                fill(sansPalette[p1.palette][7]);//
                break;
            
            case "q":
                fill(sansPalette[p1.palette][4]);//
                break;
            case "w":
                fill(sansPalette[p1.palette][5]);//
                break;
            case "e":
                fill(sansPalette[p1.palette][8]);//
                break;
            case "f":
                fill(sansPalette[p1.palette][9]);//
                break;
                
            case "m":
                fill(0, 251, 255);
                break;
        }
        break;
        case "marth":
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
            case "1":
                fill(marthPalette[p1.palette][0]);//
                break;
            case "2":
                fill(marthPalette[p1.palette][1]);//
                break;
            case "3":
                fill(marthPalette[p1.palette][2]);//
                break;
            case "4":
                fill(marthPalette[p1.palette][3]);//
                break;
            case "5":
                fill(marthPalette[p1.palette][4]);//
                break;
            case "6":
                fill(marthPalette[p1.palette][5]);//
                break;
            case "q":
                fill(marthPalette[p1.palette][6]);//
                break;
            case "w":
                fill(marthPalette[p1.palette][7]);//
                break;  
            case "a":
                fill(marthPalette[p1.palette][8]);//
                break;
            case "s":
                fill(marthPalette[p1.palette][9]);//
                break;
            case "d":
                fill(marthPalette[p1.palette][10]);//
                break; 
            case "z":
                fill(marthPalette[p1.palette][11]);//
                break; 
            case "x":
                fill(marthPalette[p1.palette][12]);//
                break; 
            case "c":
                fill(marthPalette[p1.palette][13]);//
                break;
            case "e":
                fill(marthPalette[p1.palette][14]);//
                break; 
            case "r":
                fill(marthPalette[p1.palette][15]);//
                break;
            case "9":
                fill(0, 42, 179);
                break;
        }
        break;
        case "mario":
            if(isLuigi===false){
                
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(marioPalette[p1.palette][1]);//black
                break;
            case "2":
                fill(marioPalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(marioPalette[p1.palette][3]);//red
                break;
            case "4":
                fill(marioPalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(marioPalette[p1.palette][5]);//brown
                break;
        //mask
          
            case "6":
                fill(marioPalette[p1.palette][6]);//white
                break;
            case "7":
                fill(marioPalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(marioPalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(marioPalette[p1.palette][9]);//red
                break;
            case "a":
                fill(marioPalette[p1.palette][10]);//red
                break; 
            case "b":
                fill(marioPalette[p1.palette][11]);//cape
                break;
    
        }
            }else{
                
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(luigiPalette[p1.palette][1]);//black
                break;
            case "2":
                fill(luigiPalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(luigiPalette[p1.palette][3]);//red
                break;
            case "4":
                fill(luigiPalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(luigiPalette[p1.palette][5]);//brown
                break;
        //mask
          
            case "6":
                fill(luigiPalette[p1.palette][6]);//white
                break;
            case "7":
                fill(luigiPalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(luigiPalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(luigiPalette[p1.palette][9]);//red
                break;
            case "a":
                fill(luigiPalette[p1.palette][10]);//red
                break;    
    
        }
            }
            
            break;
        case "mario_head":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(marioPalette[0][1]);//black
                break;
            case "2":
                fill(marioPalette[0][2]);//skin
                break;
            case "3":
                fill(marioPalette[0][3]);//red
                break;
            case "4":
                fill(marioPalette[0][4]);//blue
                break;
            case "5":
                fill(marioPalette[0][5]);//brown
                break;
        //mask
          
            case "6":
                fill(marioPalette[0][6]);//white
                break;
            case "7":
                fill(marioPalette[0][7]);//eyeballlll
                break;
            case "8":
                fill(marioPalette[0][8]);//medium skin
                break;
          
            case "9":
                fill(marioPalette[0][9]);//red
                break;
            case "a":
                fill(marioPalette[0][10]);//red
                break;    
    
        }
        
            break;
        case "ness":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(nessPalette[p1.palette][1]);//black
                break;
            case "2":
                fill(nessPalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(nessPalette[p1.palette][3]);//red
                break;
            case "4":
                fill(nessPalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(nessPalette[p1.palette][5]);//brown
                break;
        //mask
          
            case "6":
                fill(nessPalette[p1.palette][6]);//white
                break;
            case "7":
                fill(nessPalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(nessPalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(nessPalette[p1.palette][9]);//red
                break;
            case "a":
                fill(nessPalette[p1.palette][10]);//red
                break;  
             case "b":
                fill(nessPalette[p1.palette][11]);//red
                break; 
                
                case "c":
                fill(nessPalette[p1.palette][12]);//red
                break;   
                case "d":
                fill(nessPalette[p1.palette][13]);//red
                break;    
                case "e":
                fill(nessPalette[p1.palette][14]);//red
                break;
                 case "f":
                fill(nessPalette[p1.palette][15]);//red
                break;
                 case "g":
                fill(nessPalette[p1.palette][16]);//red
                break;
                case "h":
                fill(nessPalette[p1.palette][17]);//red
                break;
                case "i":
                fill(nessPalette[p1.palette][18]);//red
                break;
               case "j":
                fill(nessPalette[p1.palette][19]);//blue
                break;
                case "k":
                fill(nessPalette[p1.palette][20]);//blue
                break;
                case "l":
                fill(nessPalette[p1.palette][21]);//blue
                break;
                case "m":
                fill(nessPalette[p1.palette][22]);//blue
                break;  
    
        }
        
            break;
        case "lucas":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(lucasPalette[p1.palette][1]);//black
                break;
            case "2":
                fill(lucasPalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(lucasPalette[p1.palette][3]);//red
                break;
            case "4":
                fill(lucasPalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(lucasPalette[p1.palette][5]);//brown
                break;
        //mask
          
            case "6":
                fill(lucasPalette[p1.palette][6]);//white
                break;
            case "7":
                fill(lucasPalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(lucasPalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(lucasPalette[p1.palette][9]);//red
                break;
            case "a":
                fill(lucasPalette[p1.palette][10]);//red
                break;  
             case "b":
                fill(lucasPalette[p1.palette][11]);//red
                break; 
                
                case "c":
                fill(lucasPalette[p1.palette][12]);//red
                break;   
                case "d":
                fill(lucasPalette[p1.palette][13]);//red
                break;    
                case "e":
                fill(lucasPalette[p1.palette][14]);//red
                break;
                 case "f":
                fill(lucasPalette[p1.palette][15]);//red
                break;
                 case "g":
                fill(lucasPalette[p1.palette][16]);//red
                break;
                case "h":
                fill(lucasPalette[p1.palette][17]);//red
                break;
                case "i":
                fill(lucasPalette[p1.palette][18]);//red
                break;
               case "j":
                fill(lucasPalette[p1.palette][19]);//blue
                break;
                case "k":
                fill(lucasPalette[p1.palette][20]);//blue
                break;
                case "l":
                fill(lucasPalette[p1.palette][21]);//blue
                break;
                case "m":
                fill(lucasPalette[p1.palette][22]);//blue
                break;
                case "n":
                fill(235, 172, 153);//blue
                break;
                case "o":
                fill(0, 0, 0);//blue
                break;
                case "p":
                fill(214, 58, 81);//blue
                break;
                case "q":
                fill(255, 205, 5);//blue
                break;
                case "o":
                fill(0, 0, 0);//blue
                break;
                case "r":
                fill(133, 209, 242);//blue
                break;
                case "s":
                fill(255, 173, 51);//blue
                break;
                
                 case "t":
                fill(204, 11, 8);//blue
                break;
               
                 case "u":
                fill(232, 201, 130);//blue
                break;
                  case "v":
                fill(93, 204, 29);//blue
                break;
                   case "z":
                fill(41, 157, 245);//blue
                break;
                    
               
    
    
       
    
        }
            
            break;
        case "quote":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(quotePalette[p1.palette][1]);//black
                break;
            case "2":
                fill(quotePalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(quotePalette[p1.palette][3]);//red
                break;
            case "4":
                fill(quotePalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(quotePalette[p1.palette][5]);//brown
                break;
        //mask
          
            case "6":
                fill(quotePalette[p1.palette][6]);//white
                break;
            case "7":
                fill(quotePalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(quotePalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(quotePalette[p1.palette][9]);//red
                break;
            case "a":
                fill(quotePalette[p1.palette][10]);//red
                break;  
             case "b":
                fill(quotePalette[p1.palette][11]);//red
                break; 
                
                case "c":
                fill(0, 136, 255);//blue
                break;
                case "o":
                fill(0, 0, 0);//blue
                break;
                case "p":
                fill(214, 58, 81);//blue
                break;
                case "q":
                fill(224, 87, 114);//blue
                break;
                case "o":
                fill(0, 0, 0);//blue
                break;
                case "r":
                fill(47, 75, 186);//blue
                break;
                case "s":
                fill(255, 173, 51);//blue
                break;
                
                 case "t":
                fill(255, 221, 0);//blue
                break;    
    
        }
        
            break;
        case "curly":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(curlyPalette[p1.palette][1]);//black
                break;
            case "2":
                fill(curlyPalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(curlyPalette[p1.palette][3]);//red
                break;
            case "4":
                fill(curlyPalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(curlyPalette[p1.palette][5]);//brown
                break;
        //mask
          
            case "6":
                fill(curlyPalette[p1.palette][6]);//white
                break;
            case "7":
                fill(curlyPalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(curlyPalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(curlyPalette[p1.palette][9]);//red
                break;
            case "a":
                fill(curlyPalette[p1.palette][10]);//red
                break;  
             case "b":
                fill(curlyPalette[p1.palette][11]);//red
                break; 
                
                case "c":
                fill(222, 0, 4);//blue
                break;
                case "o":
                fill(0, 0, 0);//blue
                break;
                case "p":
                fill(214, 58, 81);//blue
                break;
                case "q":
                fill(224, 87, 114);//blue
                break;
                case "o":
                fill(0, 0, 0);//blue
                break;
                case "r":
                fill(47, 75, 186);//blue
                break;
                case "s":
                fill(255, 173, 51);//blue
                break;
                
                 case "t":
                fill(255, 221, 0);//blue
                break;
               
               
    
    
       
    
        }
            
            break;
        case "mario_stage":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(0, 0, 0);//black
                break;
            case "b":
                fill(189, 120, 0);//brown
                break;
            case "t":
                fill(255, 211, 140);//tan
                break;
            case "y":
                fill(245, 176, 0);//yellowy
                break;
            case "2":
                fill(255);
                break;
            case "3":
                fill(23, 162, 255);
                break;
            case "g":
                fill(0, 168, 6);
                break;
    
            }
            
            break;
        case "bush":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(0, 0, 0);//black
                break;
            case "2":
                fill(145, 255, 0);
                break;
            case "3":
                fill(119, 199, 0);
                break;
    
            }
            
            break;
        case "kirby":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(kirbyPalette[p1.palette][1]);//outline
                break;
            case "2":
                fill(kirbyPalette[p1.palette][2]);//face
                break;
            case "3":
                fill(kirbyPalette[p1.palette][3]);//shoes
                break;
            case "4":
                fill(kirbyPalette[p1.palette][4]);//face_shading
                break;
            case "5":
                fill(kirbyPalette[p1.palette][5]);//eyes
                break;
        //mask
            case "6":
                fill(82, 38, 0);
                break;
            case "7":
                fill(235, 168, 0);
                break;
            case "8":
                fill(255, 218, 143);
                break;
            
            case "9":
                fill(255, 255, 255);
                break;
            case "r":
                fill(255, 0, 0);
                break;
            case "w":
                fill(255, 255, 255);
                break;
        }
            
            break;
        case "kirby_alt":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(kirbyPalette[p1.palette][1]);//outline
                break;
            case "2":
                fill(kirbyPalette[p1.palette][2]);//face
                break;
            case "3":
                fill(kirbyPalette[p1.palette][3]);//shoes
                break;
            case "4":
                fill(kirbyPalette[p1.palette][4]);//face_shading
                break;
            case "5":
                fill(kirbyPalette[p1.palette][5]);//eyes
                break;
        //mask
            case "6":
                fill(199, 119, 0);
                break;
            case "7":
                fill(232, 195, 109);
                break;
            case "8":
                fill(255, 238, 204);
                break;
        }
            
            break;
        case "zelda_stage":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(0, 0, 0);//outline
                break;
            case "2":
                fill(173, 95, 0);//brown
                break;
            case "3":
                fill(255, 255, 255);//white
                break;
            case "4":
                fill(191, 191, 191);//grey
                break;
            case "5":
                fill(128, 128, 128);//darker grey
                break;
        }
            
            break;
        case "ness_stage":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(0, 0, 0);//outline
                break;
            case "2":
                fill(245, 216, 130);//tan
                break;
            case "3":
                fill(235, 168, 0);//orang
                break;
            case "4":
                fill(156, 156, 156);//grey
                break;
            case "5":
                fill(89, 89, 89);//darker grey
                break;
            case "6":
                fill(112, 97, 21);//brown
                break;
            case "7":
                fill(255, 255, 255);//brown
                break;
            case "8":
                fill(168, 255, 248);//blue
                break;
        }
            
            break;
        case "sonic":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(sonicPalette[p1.palette][1]);//black
                break;
            case "2":
                fill(sonicPalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(sonicPalette[p1.palette][3]);//red
                break;
            case "4":
                fill(sonicPalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(sonicPalette[p1.palette][5]);//brown
                break;
            case "6":
                fill(sonicPalette[p1.palette][6]);//white
                break;
            case "7":
                fill(sonicPalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(sonicPalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(sonicPalette[p1.palette][9]);//red
                break;
            case "a":
                fill(sonicPalette[p1.palette][10]);//red
                break; 
            case "b":
                fill(sonicPalette[p1.palette][11]);//red
                break;
            case "c":
                fill(sonicPalette[p1.palette][12]);//red
                break;     
            case "d":
                fill(sonicPalette[p1.palette][13]);//red
                break;  
        }
            
            break;
        case "quote_stage":
            
            switch(px){
                case " ":
                    noFill();
                    break;
                case "q":
                    fill(135, 158, 199);
                    break;
                case "w":
                    fill(88, 106, 150);
                    break;
               case "e":
                    fill(60, 74, 105);
                    break;
                case "r":
                    fill(29, 42, 74);
                    break;
                case "t":
                    fill(118, 135, 179);
                    break;
                case "y":
                    fill(182, 194, 120);
                break;
                    case "u":
                    fill(149, 153, 97);
                break;
            }
            
            break;
        case "link":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(linkPalette[p1.palette][1]);//black
                break;
            case "2":
                fill(linkPalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(linkPalette[p1.palette][3]);//red
                break;
            case "4":
                fill(linkPalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(linkPalette[p1.palette][5]);//brown
                break;
        //mask
          
            case "6":
                fill(linkPalette[p1.palette][6]);//white
                break;
            case "7":
                fill(linkPalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(linkPalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(linkPalette[p1.palette][9]);//red
                break;
            case "a":
                fill(linkPalette[p1.palette][10]);//red
                break;  
             case "b":
                fill(linkPalette[p1.palette][11]);//red
                break; 
            case "c":
                fill(120, 120, 120);
                break;
            case "d":
                fill(145, 94, 0);
                break;
            case "e":
                fill(255, 230, 186);
                break;
            case "f":
                fill(122, 122, 122);
                break;
        }
        
            break;
        case "sonic_stage":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(230, 165, 0);//black
                break;
            case "2":
                fill(158, 68, 0);
                break;
            case "3":
                fill(71, 37, 0);
                break;
            case "4":
                fill(85, 232, 0);
                break;
            case "5":
                fill(8, 153, 0);
                break;
            case "6":
                fill(194, 247, 46);
                break;
            case "7":
                fill(255, 255, 255);
                break;
            case "8":
                fill(143, 221, 255);
                break;
            case "9":
                fill(5, 77, 0);
                break;
            case "a":
                fill(0, 130, 186);
                break;
            case "b":
                fill(0, 0, 0);
                break;
            case "q":
                fill(27, 247, 126);
                break;
            case "w":
                fill(181, 39, 0);
                break;
            case "f":
                fill(112, 112, 112);
                break;
        }
            
            break;
        case "samus":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(samusPalette[p1.palette][1]);//
                break;
            case "2":
                fill(samusPalette[p1.palette][2]);//sk
                break;
            case "3":
                fill(samusPalette[p1.palette][3]);//r
                break;
            case "4":
                fill(samusPalette[p1.palette][4]);//
                break;
            case "5":
                fill(samusPalette[p1.palette][5]);//
                break;  
            case "6":
                fill(samusPalette[p1.palette][6]);//
                break; 
            case "7":
                fill(samusPalette[p1.palette][7]);//
                break;
            case "8":
                fill(213, 0, 255);//
                break;
            case "9":
                fill(255, 255, 255);//
                break;
            case "a":
                fill(255, 170, 0);//
                break;
            case "b":
                fill(255, 0, 0);//
                break;
            case "q":
                fill(145, 0, 255);//
                break;
            case "w":
                fill(255, 0, 174);//
                break;
        }
            
            break;
        case "samus_stage":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(samusPalette[p1.palette][1]);//
                break;
            case "2":
                fill(samusPalette[p1.palette][2]);//sk
                break;
            case "3":
                fill(samusPalette[p1.palette][3]);//r
                break;
            case "4":
                fill(samusPalette[p1.palette][4]);//
                break;
            case "5":
                fill(samusPalette[p1.palette][5]);//
                break;  
            case "6":
                fill(samusPalette[p1.palette][6]);//
                break; 
            case "7":
                fill(samusPalette[p1.palette][7]);//
                break;
            case "8":
                fill(213, 0, 255);//
                break;
            case "9":
                fill(255, 255, 255);//
                break;
            case "a":
                fill(255, 170, 0);//
                break;
            case "b":
                fill(255, 0, 0);//
                break;
            case "q":
                fill(145, 0, 255);//
                break;
            case "w":
                fill(255, 0, 174);//
                break;
        }
            
            break;
        case "x":
            
            switch(px){
                case "0":
                    noFill();
                    break;
                case "1":
                    fill(XPalette[p1.palette][0]);
                    break;
                case "2":
                    fill(XPalette[p1.palette][1]);
                    break;
                case "3":
                    fill(XPalette[p1.palette][2]);
                    break;
                case "4":
                    fill(XPalette[p1.palette][3]);
                    break;
                case "5":
                    fill(XPalette[p1.palette][4]);
                    break;
                case "6":
                    fill(XPalette[p1.palette][5]);
                    break;
                case "7":
                    fill(XPalette[p1.palette][6]);
                    break;
                case "8":
                    fill(XPalette[p1.palette][7]);
                    break;
                case "9":
                    fill(XPalette[p1.palette][8]);
                    break;
                case "s":
                    fill(XPalette[p1.palette][9]);
                    break;
                case "r":
                    fill(XPalette[p1.palette][10]);
                    break;
                case "w":
                    fill(XPalette[p1.palette][11]);
                    break;
                case "g":
                    fill(XPalette[p1.palette][12]);
                    break;
                case "d":
                    fill(XPalette[p1.palette][13]);
                    break;
                case "b":
                    fill(XPalette[p1.palette][14]);
                    break;
                case "l":
                    fill(XPalette[p1.palette][15]);
                    break;
                case "c":
                    fill(XPalette[p1.palette][16]);
                    break;
                case "x":
                    fill(XPalette[11][0]);
                    break;
                case "y":
                    fill(XPalette[11][1]);
                    break;
                case "z":
                    fill(XPalette[11][2]);
                    break;
                case "i":
                    fill(XPalette[10][0]);
                    break;
                case "o":
                    fill(XPalette[10][1]);
                    break;
                case "u":
                    fill(XPalette[10][2]);
                    break;
                case "m":
                    fill(XPalette[10][3]);
                    break;
                case "p":
                    fill(XPalette[10][4]);
                    break;
                case "f":
                    fill(XPalette[p1.palette][17]);
                    break;
                case "k":
                    fill(XPalette[p1.palette][18]);
                    break;
                case "e":
                    fill(XPalette[12][0]);
                    break;
                case "h":
                    fill(XPalette[12][1]);
                    break;
                case "j":
                    fill(XPalette[12][2]);
                    break;
            }
            
            break;
        case "final":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(255, 255, 255);//white
                break;
            case "2":
                fill(219, 15, 219);//white
                break;
            case "3":
                fill(38, 143, 255);//white
                break;
            case "4":
                fill(0, 0, 176);//white
                break;
            case "5":
                fill(0, 0, 0);//white
                break;
            case "q":
                fill(247, 157, 13);
                break;
            case "w":
                fill(255, 200, 158);
                break;
            case "e":
                fill(135, 255, 255);
                break;
        }
            
            break;
        case "pikachu":
            
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "q":
                fill(pikachuPalette[p1.palette][0]);//
                break;
            case "w":
                fill(pikachuPalette[p1.palette][4]);//
                break;
            case "1":
                fill(pikachuPalette[p1.palette][1]);//
                break;
            case "2":
                fill(pikachuPalette[p1.palette][2]);//
                break;
            case "3":
                fill(pikachuPalette[p1.palette][3]);//
                break;
            case "4":
                fill(pikachuPalette[p1.palette][5]);//
                break;
            case "5":
                fill(pikachuPalette[p1.palette][7]);//
                break;
            case "z":
                fill(0);
                break;
            case "x":
                fill(255, 255, 255);
                break;
            case "a":
                fill(pikachuPalette[p1.palette][6]);//
                break;
        }
            
            break;
        case "snake":
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
            case "1":
                fill(snakePalette[p1.palette][0]);//
                break;
            case "2":
                fill(snakePalette[p1.palette][1]);//
                break;
            case "3":
                fill(snakePalette[p1.palette][2]);//
                break;
            case "q":
                fill(snakePalette[p1.palette][3]);//
                break;
            case "w":
                fill(snakePalette[p1.palette][4]);//
                break;
            case "4":
                fill(snakePalette[p1.palette][5]);//
                break;
            case "5":
                fill(snakePalette[p1.palette][6]);//
                break;
            case "6":
                fill(snakePalette[p1.palette][7]);
                break;
            case "7":
                fill(snakePalette[p1.palette][8]);
                break;
            case "8":
                fill(255, 255, 255);
                break;
            case "9":
                fill(97, 60, 0);
                break;
        }
            break;
    }
    
    rect ((c * rectSize) + x, (i * rectSize) + y, rectSize, rectSize);
    }
    }
    };
    background(0,0,0,0);
    if(char==="mario_head"||char==="sonic"){
        marioGfx(0,0,4);
    }else if(char==="quote"||char==="curly"||char==="kirby"||char==="kirby_alt"){
        marioGfx(0,0,8);
    }else if(char==="mario_stage"||char==="bush"||char==="zelda_stage"||char==="quote_stage"||char==="sonic_stage"||char==="samus_stage"||char==="final"){
        marioGfx(0,0,10);
    }else if(char === "snake"){
        marioGfx(0,0,3);
    }else{
        marioGfx(0,0,5);
    }
};

var thingsToLoad = [
    {
        draw: function() {
            imageCode("mario",[
    "0000000111111",
    "00000119999991",
    "00001999999661",
    "0001999999666111",
    "00019999999999991",
    "0001552722222721",
    "00152527722222221",
    "001525222222222221",
    "015525222522222221",
    "01552225555555551",
    "01555222555555551",
    "0011552222222221",
    "000014222222251",
    "000001334333411",
    "0000133334333431",
    "0000133334333441",
    "0001333333433341",
    "00013333434444431",
    "00133333434444481",
    "001333334444444881",
    "0018833344a444a881",
    "001888884444444881",
    "00188888144444481",
    "0018881814444411",
    "000188814444441",
    "000011144441441",
    "000001444441441",
    "000001444414441",
    "000001444414441",
    "000001444414441",
    "000001555515551",
    "0000015555115511",
    "00000155555515551",
    "00000155555515551",
    "0000001111111111",
    "",
    "",
    ""]);
            
        },
        width:200,
        height:200},//0                   MARIO
    {
        draw: function() {
            imageCode("mario",[
    "000000000111111",
    "000000111999991",
    "000001999999961",
    "000019999999661111",
    "0000199999999999991",
    "000015552272221111",
    "000152252211222221",
    "0001522552222222221",
    "0015522552225222221",
    "001552222255555551",
    "001555222225555551",
    "00111552222222221",
    "0000014442224111",
    "00000133443331",
    "000013333433341",
    "000013333443341",
    "000133333344341",
    "0001433333343341",
    "00014433333443341",
    "00014433333444441",
    "00014433888844441",
    "000144488888444481",
    "000144888888444481",
    "000014488884444481",
    "00001444884444441",
    "0000011444444441",
    "0000014444444441",
    "000001444414441",
    "000014444414441",
    "000014444144441",
    "000015555155551",
    "00001555511115111",
    "00001555555515551",
    "00001555555515551",
    "00000111111111111",
    

    

        ]);
        },
        width:200,
        height:200},//1
    {
        draw: function() {
            imageCode("mario",[
		
		'        11111',
		'      11999991',
		'     199999961',
		'    199999966111',
		'    1999999999991',
		'    155522722211',
		'   15225227722221',
		'   152255222222221',
		'  1552255222522221',
		'  155222225555551',
		'   15522222555551',
		'    155222222221',
		'     1133332211  1',
		'     1444443341 181',
		'    1333334433418881',
		'   13333333443438881',
		'  133333333443348881',
		'  133333333443343831',
		'  13333333444334331',
		' 13333333444a43a31',
		' 1333334444444441',
		' 1888888444444441',
		' 1888888444444441  11',
		' 1888884444444441 151',
		'  1888844444444411551',
		'   114444444445555551',
		'  1154144444445555551',
		' 15554414444445555551',
		' 15554441144445555551',
		' 15555444411115555551',
		' 155555411    111111',
		'  155511',
		'  15551',
		'  15551',
		'   15551',
		'    111',

]);
        },
        width:200,
        height:200},//2
    {
        draw: function() {
            imageCode("mario",['        11111        ',
		'      11999991       ',
		'     199999961       ',
		'    199999966111    ',
		'    1999999999991    ',
		'    155522722211     ',
		'   15225227722221    ',
		'   152255222222221   ',
		'  1552255222522221   ',
		'  155222225555551    ',
		'   15522222555551    ',
		'    155222222221     ',
		'     1444422111      ',
		'    1343344431       ',
		'   13433334431       ',
		'   134333344331      ',
		'   134333344431      ',
		'   134333338831      ',
		'   134333388881      ',
		'   1443333888841     ',
		'   14443338888441    ',
		'   14444338884441    ',
		'   14444445544441    ',
		'    144444555441     ',
		'     14445555551     ',
		'     1445555551      ',
		'      14455551       ',
		'      154445551      ',
		'      155551551      ',
		'     155555111       ',
		'     155555551       ',
		'      11555551       ',
		'        111111       ',
		'                    ',
		'                    ',
		'                    ']);
        },
        width:200,
        height:200},//3
    {
        draw: function() {
            imageCode("mario",['','        11111         ',
		'      11999991        ',
		'     199999961        ',
		'    199999966111     ',
		'    1999999999991    ',
		'    155522722211     ',
		'   15225227722221    ',
		'   152255222222221   ',
		'  1552255222522221   ',
		'  155222225555551    ',
		'   15522222555551    ',
		'    115222222221     ',
		'    13444222111       ',
		'   134333431          ',
		'   134333343111       ',
		'  133433333448811     ',
		'  1344333333388881    ',
		'  1344433333388881    ',
		'   144433333338881    ',
		'   144443333338881    ',
		'   14444443334111     ',
		'   144444444441       ',
		' 11144444444411       ',
		'1555544444441441      ',
		'1555544444114441      ',
		'155554444144441       ',
		'155554441144441       ',
		'15555111 155551       ',
		'15511    1555511      ',
		'151      15555551     ',
		'11       15555551     ',
		'          1111111     ']);
        },
        width:200,
        height:200},//4
    {
        draw: function() {
            imageCode("mario",[
		'             111        ',
		'            18881       ',
		'       11111888881      ',
		'     1199999188881      ',
		'    19999996188881      ',
		'   199999966111331      ',
		'   199999999999131      ',
		'   155522722211331      ',
		'  1522522772222331      ',
		'  1522552222222231      ',
		'  1522552225222231      ',
		' 1552222255555531       ',
		' 1555522225555231       ',
		'  115522222222331       ',
		'  111444433433331       ',
		' 133333344343331        ',
		'1333333334334331        ',
		'133333333443431         ',
		'133883333443341         ',
		'1388883344443a1         ',
		'1888883444a4441         ',
		'188888444444441 1       ',
		'181884444444441151      ',
		' 18844444444441551      ',
		'  1144444444455551      ',
		'111114444444455551      ',
		'155541144444455551      ',
		'155544411444455551      ',
		'155544444114455551      ',
		'1555444441 1111111      ',
		'155544441               ',
		'15511111                ',
		' 11                     ',
		'                        ',
		'                        ',
		'                        ']);
        },
        width:200,
        height:200},//5
    {
        draw: function() {
            imageCode("mario",[
	
	    '                        ',
		'                        ',
		'                        ',
		'                        ',
		'                        ',
		'                        ',
		'                        ',
		'                        ',
		'                        ',
		'                        ',
		'                        ',
		'        11111           ',
		'      11999991          ',
		'     199999961          ',
		'    199999966111        ',
		'    1999999999991       ',
		'    155522722211        ',
		'   15225227722221       ',
		'  1552225222522221      ',
		'  155222225555551       ',
		'  144322222555551       ',
		' 1333432222222221       ',
		' 1333433322233431       ',
		'13333433333333431       ',
		'133334333333344331      ',
		'133334333333443331      ',
		'133334a4444a433331      ',
		'133333444444333331      ',
		'133388844448883331      ',
		'143888844448888341      ',
		'148888444444888841      ',
		' 1488511111158841       ',
		' 1155551   155511       ',
		'15555551   1555551      ',
		'1111111     111111      '
		]);
        },
        width:200,
        height:200},//6
    {
        draw: function() {
            imageCode("mario",['        11111           ',
		'      11999991          ',
		'     199999961          ',
		'    199999966111        ',
		'    1999999999991       ',
		'    155522722211        ',
		'   15111227722221       ',
		'    18881222222221      ',
		'   188888125222221      ',
		'  188888815555551       ',
		' 1388888812555551       ',
		' 138888812222221        ',
		' 13388334322311         ',
		'  1333334433111         ',
		'  14333344333331        ',
		'  1444444433333311      ',
		'  144444a4433338881     ',
		'  144444444443888881    ',
		'  144444444443888881    ',
		'  144444444444888881    ',
		'  14444444444488881     ',
		'   144444111441111      ',
		'  1444444414441         ',
		'  1444444414441         ',
		'  1444444415441         ',
		' 154444444555551        ',
		' 154444415555551        ',
		' 154444441155551        ',
		' 15544441  11111        ',
		'15555511                ',
		'155551                  ',
		'155551                  ',
		' 1551                   ',
		'  11                    ',
		'                        ',
		'                        '
		]);
        },
        width:200,
        height:200},//7
    {
        draw: function() {
            imageCode("mario",[
		'                               ',
		'             11111             ',
		'           11999991            ',
		'          199999961            ',
		'         199999966111          ',
		'         1999999999991         ',
		'         155522722211          ',
		'        15225227722221         ',
		'        152255222222221        ',
		'       1552255222522221        ',
		'       155222225555551         ',
		'       155522222555551         ',
		'        113322222222111111     ',
		'       13343322222113388881    ',
		'     11333433333433333888881   ',
		'   1133333443333343333888881   ',
		'  13333333444333343333888881   ',
		'  1888333444444444333338881    ',
		' 18888811444a444a431111111     ',
		' 1888881144444444441           ',
		' 1888881144444444441           ',
		'  18881 144444444441           ',
		'   111  144444444441           ',
		'        144444444441           ',
		'       14444444444441          ',
		'       144444411444441         ',
		'      15444441 144455511       ',
		'     15554441  155555551       ',
		'     15555541  155555551       ',
		'     15555551  15555111        ',
		'     15555551   1111           ',
		'      155551                   ',
		'       1111                    ',
		'                               ',
		'                               ',
		'                               '  
		    
		]);
        },
        width:200,
        height:200},//8
    {
        draw: function() {
            imageCode("mario",[
		    '                               ', '                               ', '                               ', '                               ', '                               ', '                               ', '                               ', 
		  '                               ',
		'         11111                 ',
		'       11999991                ',
		'      199999991                ',
		'     1999999961                ',
		'     199999966111              ',
		'     1999999999991             ',
		'     155522722211              ',
		'    15225227722221             ',
		'    152255222222221            ',
		'   1552255222522221            ',
		'   155222225555551             ',
		'   155522222555551             ',
		'    1115222222221              ',
		'     114222233411111           ',
		'    13433343333338881          ',
		'    134444433333888881         ',
		'    134444443333888881         ',
		'   13444444a4433388881111      ',
		'   13444444444444488115557     ',
		'   1344a444444444444455557     ',
		'  188444444444444444455557     ',
		' 1888444444444444444455557     ',
		' 1888844444444441174455577     ',
		'  1888144444444444477777       ',
		'   111 114444444444445557      ',
		'         1111144444455557      ',
		'              1111175557       ',
		'                    777        ',
	 
		    ]);
        },
        width:200,
        height:200},//9 dash forward
    {
        draw: function() {
            imageCode("mario",[
		       '              1111                     ',
		'            11999911                   ',
		'           1999669991                  ',
		'          199966669991                 ',
		'          199999999991                 ',
		'         15527222272551                ',
		'         12527722772521                ',
		'        1225522222255221               ',
		'        1225252222525221               ',
		'         12255522555221                ',
		'          122555555221                 ',
		'           1225555221                  ',
		'  1111111111122222211111111111         ',
		' 188833333334333333433333338881        ',
		'18888333333343333334333333388881       ',
		'18888333333343333334333333388881       ',
		' 188833333334333333433333338881        ',
		'  1111111134433333344311111111         ',
		'          144433334441                 ',
		'          14a444444a41                 ',
		'          144444444441                 ',
		'          144444444441                 ',
		'          144444444441                 ',
		'         14444444444441                ',
		'         14444444444441                ',
		'         14444111144441                ',
		'        1444441  1444441               ',
		'        1444441  1444441               ',
		'        1444441  1444441               ',
		'        1555551  1555551               ',
		'        1555551  1555551               ',
		'        1555551  1555551               ',
		'         15551    15551                ',
		'          111      111                 '
	
		        ]);
        },
        width:200,
        height:200},//10 down attack
    {
        draw: function() {
            imageCode("mario",[
	'                                    ',
		'           11111                    ',
		'         11999991                   ',
		'        199999961                   ',
		'       199999966111                 ',
		'       1999999999991                ',
		'       155272222211                 ',
		'      1525277222221                 ',
		'      15252222222221                ',
		'     155252225222221                ',
		'     15522255555551                 ',
		'     15552225555551                 ',
		'      1155222222221                 ',
		'  111111142222221111111             ',
		' 18883333343333433338881            ',
		'1888833333433334333388881           ',
		'1888833333433334333388881           ',
		' 18883333343333343338881            ',
		'  111111344333334311111             ',
		'       144444444441                 ',
		'       1444a4444a41                 ',
		'       144444444441                 ',
		'       144444444441                 ',
		'       144444444441                 ',
		'       144444444441                 ',
		'       144444414441                 ',
		'       144444414441                 ',
		'      14444444144441                ',
		'      14444441444441                ',
		'      14444441444441                ',
		'      15555511555551                ',
		'      15555511555551                ',
		'      155551 155551                 ',
		'       1551   1551                  ',
		'        11     11                   '
		            ]);
        },
        width:200,
        height:200},//11
    {
        draw: function() {
            imageCode("mario",[
		          '              1111                     ',
		'            11999911                   ',
		'           1999999991                  ',
		'          199999999991                 ',
		'          199999999991                 ',
		'         15555555555551                ',
		'         12555555555521                ',
		'        1225555555555221               ',
		'        1225555555555221               ',
		'         12255555555221                ',
		'          122555555221                 ',
		'           1225555221                  ',
		'  1111111111122222211111111111         ',
		' 188833333333433334333333338881        ',
		'18888333333343333334333333388881       ',
		'18888333333343333334333333388881       ',
		' 188833333334333333433333338881        ',
		'  1111111134433333344311111111         ',
		'          144433334441                 ',
		'          144444444441                 ',
		'          144444444441                 ',
		'          144444444441                 ',
		'          144444444441                 ',
		'         14444444444441                ',
		'         14444444444441                ',
		'         14444111144441                ',
		'        1445541  1455441               ',
		'        1455551  1555541               ',
		'        1555551  1555551               ',
		'        1555551  1555551               ',
		'        1555551  1555551               ',
		'        1555551  1555551               ',
		'         15551    15551                ',
		'          111      111                 ',
		]);
        },
        width:200,
        height:200},//12
    {
        draw: function() {
            imageCode("mario",[
	'                                    ',
		'            11111                   ',
		'           19999911                 ',
		'           169999991                ',
		'         111669999991               ',
		'        1999999999991               ',
		'         112222272551               ',
		'         1222227725251              ',
		'        12222222225251              ',
		'        122222522252551             ',
		'         15555555222551             ',
		'         15555552225551             ',
		'         1222222225511              ',
		'     111111122222241111111          ',
		'    18883333433334333338881         ',
		'   1888833334333343333388881        ',
		'   1888833334333343333388881        ',
		'    18883334333334333338881         ',
		'     111113433333443111111          ',
		'         144444444441               ',
		'         14a4444a4441               ',
		'         144444444441               ',
		'         144444444441               ',
		'         144444444441               ',
		'         144444444441               ',
		'         144414444441               ',
		'         144414444441               ',
		'        14444144444441              ',
		'        14444414444441              ',
		'        14444414444441              ',
		'        15555511555551              ',
		'        15555511555551              ',
		'         155551 155551              ',
		'          1551   1551               ',
		'           11     11                ',
		'                                    ',
		'                                    ',
		'                                    ',
		'                                    ',
		'                                    ',
		'                                    ' 
		    ]);
        },
        width:200,
        height:200},//13
    {
        draw: function() {
            imageCode("mario",[
		     '                             11     ',
		'                           11551    ',
		'                 1111     155551    ',
		'               1144441111115551     ',
		'              14444444444445551     ',
		'     111     144444444444445551     ',
		'    1888111 1144444444444445551     ',
		'    188883314343344444444455551     ',
		'   1888883333343344444444455551     ',
		'   188888333334333344441111111      ',
		'    1888333333333334441             ',
		'   1138832233333333341              ',
		'  1222222223333333331               ',
		' 1555555222255333111                ',
		' 1555555522225551                   ',
		'12222252225522551                   ',
		'12222222225522551                   ',
		' 122222772252251                    ',
		'  1122227225551                     ',
		'  1999999999991                     ',
		'   111669999991                     ',
		'     169999991                      ',
		'     19999911                       ',
		'      11111                         ',
	
		      ]);
        },
        width:200,
        height:200},//14 up attacc
    {
        draw: function() {
            imageCode("mario",[
		        '             111                    ',
		'             1551                   ',
		'             15551                  ',
		'             155551                 ',
		'             1555551                ',
		'             1445551                ',
		'            144455551               ',
		'            14444551                ',
		'           14444441                 ',
		'         114444441                  ',
		'        1444444441                  ',
		'       1444444441                   ',
		'      14444444441                   ',
		'      14444444441                   ',
		'      1a444444441                   ',
		'      14433333341                   ',
		'      14433333331                   ',
		'      1433333331                    ',
		'      1333333331                    ',
		'  11111333333331                    ',
		' 188333333333331                    ',
		'188883333333331                     ',
		'188888333333331                     ',
		'188888333222551                     ',
		' 18888332222251                     ',
		' 188813222522251                    ',
		'  111225255525991                   ',
		'   12555222559991                   ',
		'  125552222299991                   ',
		'  155552722999991                   ',
		'  15522227999991                    ',
		'  12222229999991                    ',
		'  1222219969991                     ',
		'   12219916991                      ',
		'    11191 191                       ',
		'       1   1                        ',

		         
		         ]);
        },
        width:200,
        height:200},//15 up attacc
    {
        draw: function() {
            imageCode("mario",[
		            '      11                            ',
		'    11511                           ',
		'   155551                           ',
		'   15555411                         ',
		'  155554444111111                   ',
		' 155544444444444311       1111      ',
		'15555444444444433331111111999911    ',
		'155554444444444333333333559999991   ',
		' 111114444444443333333335259999991  ',
		'      11444444433333333322259999991 ',
		'        144444433333333222552999999 ',
		'         14444433333333225522299661 ',
		'         1444443333333322252227991  ',
		'          1444444333333322222722991 ',
		'           144a444333333325522221991',
		'            111111133333332555222111',
		'                  13388881255522221 ',
		'                  13888888125552221 ',
		'                  1888888811255221  ',
		'                  188888881 11111   ',
		'                   1888881          ',
		'                    11111           ',
		 
		             ]);
        },
        width:200,
        height:200},//16 up attacc
    {
        draw: function() {
            imageCode("mario_head",[
		'                  111111                          ',
		'               111333333111                       ',
		'             1133333333333311                     ',
		'           11333333333333333311                   ',
		'          1333333111111133333331                  ',
		'         133333316666666133333331                 ',
		'        13333331663363366133333331                ',
		'       1333333166333333366133333331               ',
		'      133333331663663663661333333331              ',
		'      133333331663666663661333333331              ',
		'     13333333331111111111133333333331             ',
		'    1333333331113333333333111333333331            ',
		'    1333333113111133333311113113333331            ',
		'   133333313311111111111111113313333331           ',
		'   133333133112221122221122211331333331           ',
		'  13333313311222221222212222211331333331          ',
		'  13333133121211122222222111212133133331          ',
		'  13333131222166612222221666122213133331          ',
		'   133131222166444122221444661222131331           ',
		'   133111222164411122221114461222111331           ',
		'    1315122216416112222116146122215131            ',
		'  11115551221641111222211114612215551111          ',
		' 1222155551216411111111111146121555512221         ',
		'122222155512216411222222114612215555122221        ',
		'122122155122221122222222221122221551221221        ',
		'122211151221221222222222222122122151112221        ',
		'122221112211221222222222222122112211122221        ',
		' 1221211221112122222222222212111221121221         ',
		' 1222212221111122222222222211111222122221         ',
		'  12221222221111222222222211112222212221          ',
		'   122122222111111222222111111222221221           ',
		'    1112222221111111111111111222222111            ',
		'       1222222221111111111222222221               ',
		'       1222222221111661111222222221               ',
		'        12222222216666661222222221                ',
		'         122222221111111122222221                 ',
		'          1222222133333312222221                  ',
		'           11222221333312222211                   ',
		'             1122221111222211                     ',
		'               112222222211                       ',
		'                 12222221                         ',
		'                  111111                          ',
		'                                                  ',
		'                                                  ',
		'                                                  ',
		'                                                  ',
		'                                                  ',
		'                                                  ',
		'                                                  ',
		'                                                  ']);
        },
        width:200,
        height:200},//17 face
    {
        draw: function() {
            imageCode("mario_head",[
		   '  3333                         ',
		' 33kk33                        ',
		'33k6akk3                        ',
		'3k6kk33                        ',
		'3kk333                         ',
		'33k3   3                       ',
		' 333 3                         ',
		'  333 3                        ', 
		    ]);
        },
        width:100,
        height:100},//18 fireball projectile
    {
        draw: function() {
            imageCode("mario",[
    '      11111                         ',
		'     199999111                      ',
		'     1699999991                     ',
		'  11116699999991                    ',
		' 199999999999991                    ',
		'  11122227225551                    ',
		'  122222772252251                   ',
		' 1222222222552251                   ',
		' 12222252225522551                  ',
		'  1555555522222551                  ',
		'  1555555222225551                  ',
		'   12222222225511    11111111111    ',
		'  1 11122555511   111bbbbbbbbbb1    ',
		' 181 1433444441111bbbbbbbbbbbbb1    ',
		'1888143344333331bbbbbbbbbbbbbb1     ',
		'18883434433333331bbbbbbbbbbbb1      ',
		'18884334433333331b11bbbbbbbbb1      ',
		'13834334433333331bbb11bbb1bb1       ',
		' 13343344433333331bbbb111bb1        ',
		'  13a34a444333333111bbbbbb1         ',
		'   144444444433331  111111          ',
		' 1 144444444888881                  ',
		'151144444444888881                  ',
		'155144444444488881                  ',
		'15555544444448881                   ',
		'15555544444414111                   ',
		'155555444441445551                  ',
		'155555444114455551                  ',
		'155555111444555551                  ',
		'111111   11455551                   ',
		'           115551                   ',
		'            15551                   ',
		'           15551                    ',
		'            111                     ', 
    

        ]);
        },
        width:200,
        height:200},//19 cape 1
    {
        draw: function() {
            imageCode("mario",[
    '            1111                    ',
		'           1999911                  ',
		'        11159999991                 ',
		'       1555259999991                ',
		'       15522259999991               ',
		'       152225529999991              ',
		'       15225522299661               ',
		'       1522252227991                ',
		'       15222222722991               ',
		'       122225522221991              ',
		'        1222255522211               ',
		'      114422255522221               ',
		'  1111333342225552221               ',
		' 1883333333442255221                ',
		'1888333333334311111                 ',
		'1888833333334431                    ',
		'18888334333444381                   ',
		'188881444444444881                  ',
		' 1881144444a444481                  ',
		'  11 1444444444441                  ',
		'     1444444441441                  ',
		'      1444444441441                 ',
		'      1444444441441                 ',
		'       114444441441                 ',
		'         1444444551                 ',
		'         14554445551                ',
		'         15555455551                ',
		'         1555554111                 ',
		'         15555551                   ',
		'         1111111                    ', 
    

        ]);
        },
        width:200,
        height:200},//20 knockback
                        //NESS
    {
        draw: function() {
            imageCode("ness",[
    '    111111                                ',
		'  111aa1aa1                               ',
		' 131333313b111                            ',
		'131333331333j81                           ',
		'1313333313jjj1                            ',
		' 1lllllll9ll1                             ',
		'1lllll99222l1                             ',
		'1lll219222121                             ',
		'1lll2222221221                            ',
		' 1lll2aaa2221                             ',
		'  1922aaa2291                             ',
		'   192aaa191                              ',
		'   11922291                               ',
		'  1kk11911                                ',
		' 1kc144661                                ',
		' 1c14414441                               ',
		' 112b166661                               ',
		'  1221mmmm1                               ',
		'   11mmmmm1                               ',
		'    1122b1                                ',
		'     13331                                ',
		'     158bb1                               ',
		'      1111                                ',
    

        ]);
        },
        width:180,
        height:180},//21 //idle
    {
        draw: function() {
            imageCode("ness",[
    '   11111111                            ',
		'  11a11a1a31                           ',
		' 1331333a131111                        ',
		'1331333331jjj81                        ',
		'1331333jjjjje1                         ',
		' 1lll9llll9l1                          ',
		'1llll99ll999l1                         ',
		'1l2l2212221291                         ',
		'1l222212221291                         ',
		' 19aa22222aa1                          ',
		'  1aa22222aa1                          ',
		'   1a2211fa1                           ',
		'   11992221                            ',
		'  1k1119111                            ',
		' 1c144444141                           ',
		' 116616666161                          ',
		'  144144441421                         ',
		' 1821c66664121                         ',
		' 1221mmmmmm11                          ',
		'  11mmmm1mm1                           ',
		'   1mmm1mm1                            ',
		'    1dd1fd1                            ',
		'   1eee81e81                           ',
		'    1111 11                            ',

    

    

        ]);
        },
        width:180,
        height:180},//22
    {
        draw: function() {
            imageCode("ness",[
	  '    111111                             ',
		'  111aa1aa1                            ',
		' 1313333138111                         ',
		'131333331333j51                        ',
		'1313333313jjj1                         ',
		' 1lllllll9ll1                          ',
		'1lllll99222l1                          ',
		'1lll9l9222121                          ',
		'1lll9222221221                         ',
		' 1lll2aaa2221                          ',
		'  1922aaa2291                          ',
		'   192aaa191                           ',
		'  111922291                            ',
		'  1kk11911                             ',
		' 1kk144441                             ',
		' 1kc1466111                            ',
		' 1c141442 1                            ',
		'  11114622m1                           ',
		'  1mmm111m11 1                         ',
		'1191mmmmm149181                        ',
		'153911111fg3351                        ',
		'15111    19351                         ',
		' 181      151                          ',
		'  11       1                           ',
	  

]);
        },
        width:180,
        height:180},//23 //walk
    {
        draw: function() {
            imageCode("ness",[
	'                                       ',
		'                                       ',
		'     11111111                          ',
		'    11111a1a31                         ',
		'   131ih133131111                      ',
		'  131ihhh131jjj81                      ',
		'  131ihhh1jjjje1                       ',
		'   11ihhh1lll91                        ',
		'  1ll1ihh1l999l1                       ',
		'  1l21ihh1221291                       ',
		'  1l21ihh1221291                       ',
		'   19a1hh122aa1                        ',
		'    1a1ih122aa1                        ',
		'     11ihh11a1                         ',
		'     1119h121                          ',
		'    1ck11h111                           ',
		'   1kk141h1641                          ',
		'   1k164111141                          ',
		'   1c142b12211                        ',
		'    111221121f1                       ',
		'   13mm111m13ef1                       ',
		'   1b3mmmmm2eff1                       ',
		'   1eb311111ef1                        ',
		'    1et1   1ff1                        ',
		'     11     11                         '
		]);
        },
        width:180,
        height:180},//24 //side attacc
    {
        draw: function() {
            imageCode("ness",['    111111                             ',
		'  111aa1aa1                            ',
		' 1313333138111                         ',
		'131333331333j51                        ',
		'1313333313jjj1                         ',
		' 1lllllllgll1     1111                 ',
		'1lllll99l22l1    1hhhh1                ',
		'1lll9l9222121   1hhhhh1                ',
		'1lll9222221221 1hhhhhh1                ',
		' 1lll2aaa2221  1hhhhi1                 ',
		'  1922aaa2291 1hhhhi1                  ',
		'   192aaa191 1hhhi11                   ',
		'  111922291  1hii1                     ',
		'  1kk11911  1hi11                      ',
		' 1kk144441 1hi1                        ',
		' 1kc1466111hi1                         ',
		' 1c141442 111                          ',
		'  1111462241                           ',
		'  1mmm111m11 1                         ',
		'1191mmmmm149181                        ',
		'153911111fg3351                        ',
		'15111    19351                         ',
		' 181      151                          ',
		'  11       1                           ',
]);
        },
        width:180,
        height:180},//25 
    {
        draw: function() {
            var marioGfx = function(x,y,s,t){
                var PrestonArray=[
		        '',
		        '',
        '                                       ',
		'                                      ',
		'      11111111                         ',
		'    11331zz1331                        ',
		'   1333131131331                       ',
		'  13331333333131                       ',
		'  1331333333311111                     ',
		'  13313111111144441                   ',
		' 111111992111991111                    ',
		' 1211922122121211                      ',
		' 1221222122221221                      ',
		' 1222222122221221                      ',
		'  192aaa222222221                      ',
		'   12aaa222222a1                       ',
		'   1aaaa221112a1                       ',
		'    1aaa2222221                        ',
		'     119222221                         ',
		'       111111                          ',
		        ];
            for (var i = 0; i < PrestonArray.length; i++) {
    var arrayColors = PrestonArray[i];
    for (var c = 0; c < PrestonArray[i].length; c += 1){
        var rectSize = s;
                noStroke();
                
        var px = arrayColors[c];
        switch(px) {
             case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(nessPalette[0][1]);//black
                break;
            case "2":
                fill(nessPalette[0][2]);//skin
                break;
            case "3":
                fill(nessPalette[0][3]);//red
                break;
            case "4":
                fill(nessPalette[0][4]);//blue
                break;
            case "5":
                fill(nessPalette[0][5]);//brown
                break;
        //mask
          
            case "6":
                fill(nessPalette[0][6]);//white
                break;
            case "7":
                fill(nessPalette[0][7]);//eyeballlll
                break;
            case "8":
                fill(nessPalette[0][8]);//medium skin
                break;
          
            case "9":
                fill(nessPalette[0][9]);//red
                break;
            case "a":
                fill(nessPalette[0][10]);//red
                break;  
             case "b":
                fill(nessPalette[0][11]);//red
                break; 
                
                case "c":
                fill(nessPalette[0][12]);//red
                break;   
                case "d":
                fill(nessPalette[0][13]);//red
                break;    
                case "e":
                fill(nessPalette[0][14]);//red
                break;
                 case "f":
                fill(nessPalette[0][15]);//red
                break;
                 case "g":
                fill(nessPalette[0][16]);//red
                break;
                case "h":
                fill(nessPalette[0][17]);//red
                break;
                case "i":
                fill(nessPalette[0][18]);//red
                break;
               case "j":
                fill(nessPalette[0][19]);//blue
                break;
                case "k":
                fill(nessPalette[0][20]);//blue
                break;
                case "l":
                fill(nessPalette[0][21]);//blue
                break;
                case "m":
                fill(nessPalette[0][22]);//blue
                break;
                case "n":
                fill(235, 172, 153);//blue
                break;
                case "o":
                fill(0, 0, 0);//blue
                break;
                case "p":
                fill(214, 58, 81);//blue
                break;
                case "q":
                fill(224, 87, 114);//blue
                break;
                case "o":
                fill(0, 0, 0);//blue
                break;
                case "r":
                fill(47, 75, 186);//blue
                break;
    
        }
                rect ((c * rectSize) + x, (i * rectSize) + y, rectSize, rectSize);
    }
}
            };
            background(0,0,0,0);
            marioGfx(0,0,5);
        },
        width:180,
        height:180},//26 //face
    {
        draw: function() {
            imageCode("ness",[
		'    1111111                            ',
		'  11a11a1a31                           ',
		' 1331333a131111                        ',
		'1331333331jjj81                        ',
		'1331333jjjjje1                         ',
		' 1ll99llll9ll1                         ',
		'1lll999ll999ll1                        ',
		'12l221222122l21                        ',
		'122221222122221                        ',
		' 11aa22222aa911                        ',
		'1821a21112aa1821                       ',
		'1221a21312a14221                       ',
		' 14419222914441                        ',
		' 1444119114441                         ',
		'  16644444661                          ',
		'  14466666441                          ',
		'   144444441                           ',
		'   166666661                           ',
		'  1mmmmmmmmm1                          ',
		'  1mmmmmmmmm1                          ',
		'113mmm111mmm311                        ',
		'18e311   113e81                        ',
		' 1ee1     1ee1                         ',
		'  11       11                          ',
		]);
        },
        width:180,
        height:180},//27 knocboack / down attack
    {
        draw: function() {
            imageCode("ness",[
		'                                       ',
		'                                       ',
		'     11111111                          ',
		'    11a11a1a31                         ',
		'   13313333131111                      ',
		'  1331333331jjj81                      ',
		'  1331333jjjjje1                       ',
		'   1lll9llll9l1                        ',
		'  1llll99ll999l1                       ',
		'  1l2l2212221291                       ',
		'  1l222212221291                       ',
		'   19aa22222aa1                        ',
		'    1aa22222aa1                        ',
		'     1a2211fa1                         ',
		'    111992221                          ',
		'    1ck11911                           ',
		'   1kk1466641                          ',
		'   1k16611441                          ',
		'   1c1642b16611                        ',
		'    111422141bf1                       ',
		'   13mm111m23ef1                       ',
		'   1b3mmmmm2eff1                       ',
		'   1eb311111ef1                        ',
		'    1et1   1ff1                        ',
		'     11     11                         '
		]);
        },
        width:180,
        height:180},//28 //neutral attacc
    {
        draw: function() {
            imageCode("ness",[
		'    1111111                            ',
		'  11a1a1a331111                        ',
		' 131333a13331j81                       ',
		'1313333331331jj1                       ',
		'131333333133311                        ',
		' 1133333313111                         ',
		' 1lllllllllll21                        ',
		' 1llllllllll221                        ',
		' 1llllllllll221                        ',
		' 1llllllllll221                        ',
		'  1llllllllla1                         ',
		'  1lllllll1a1                          ',
		'   12llll2a1   11                       ',
		'    11122111  1221                   ',
		'   1kkk14446114221                   ',
		'  1111114664464221                   ',
		'  1c1ckk7e14464111                    ',
		'  1kkkkk1411111                        ',
		'  1c1kkc144f                           ',
		'   1ccc1mmm1                           ',
		'    11111mm1                           ',
		'    133133311                          ',
		'    1ff1f88f1                          ',
		'     11 1111                           ',
		            
		  ]);
        },
        width:180,
        height:180},//29 
    {
        draw: function() {
            imageCode("ness",[
		  '                                       ',
		'                                       ',
		'      111111                           ',
		'    111aa1aa1                          ',
		'  1131333313a1111                      ',
		' 1331333331333jjj1                     ',
		' 13313333313jjj11                      ',
		' 1lllllllll9ll1                        ',
		'  1lllll99222l1                        ',
		'  1lll9l9222121                        ',
		'  1lll9222221221                       ',
		'   1lll2aaa2221                        ',
		'   19222aaa2221                        ',
		'    1922aaa131                         ',
		'     19222221                          ',
		'  1111119911                           ',
		'   1kk1446441                          ',
		'  1kk1666446411                        ',
		'  1kc14414644281                       ',
		'  1c146661116221                       ',
		'   1144441mm111                        ',
		'    11111mm11                          ',
		'     1mmmm1221                         ',
		'      11112231                         ',
		'         133e81                        ',
		'         1eee881                       ',
		'         111111                        ',
		    ]);
        },
        width:180,
        height:180},//30 up attack
    {
        draw: function() {
            imageCode("ness",[
		           '                                       ',
		'                                       ',
		'     11111111                          ',
		'    11a11a1a31                         ',
		'   13313333131111                      ',
		'  1331333331jjj81                      ',
		'  1331333jjjjje1                       ',
		'   1lll9llll9l1                        ',
		'  1llll99ll999l1                       ',
		'  1l2l2212221291                       ',
		'  1l222212221291                       ',
		'   19aa22222aa1                        ',
		'    1aa22222aa1                        ',
		'     1a2211fa1                         ',
		'    111992221                          ',
		'    1ck119111 11                         ',
		'   1kk14116411221                        ',
		'   1k156221414221                          ',
		'   1c1142b166111                        ',
		'    1m5111441f1                       ',
		'   131mmmmm13ef1                       ',
		'   1b31mmmm2eff1                       ',
		'   1eb311111ef1                        ',
		'    1et1   1ff1                        ',
		'     11     11                         ' 
		            ]);
        },
        width:180,
        height:180},//31 PK FIRE!!!
    {
        draw: function() {
            var marioGfx = function(x,y,s,t){
                var PrestonArray=[
		              '      1111111',
		              '     1ssttt1',
		              '  1111tt111',
		              ' 1ssstt1',
		              '11111111',
		              '',
		              '',
		              '',
		                
		                ];
            for (var i = 0; i < PrestonArray.length; i++) {
    var arrayColors = PrestonArray[i];
    for (var c = 0; c < PrestonArray[i].length; c += 1){
        var rectSize = s;
                noStroke();
                
        var px = arrayColors[c];
        switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(nessPalette[p1.palette][1]);//black
                break;
            case "2":
                fill(nessPalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(nessPalette[p1.palette][3]);//red
                break;
            case "4":
                fill(nessPalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(nessPalette[p1.palette][5]);//brown
                break;
        //mask
          
            case "6":
                fill(nessPalette[p1.palette][6]);//white
                break;
            case "7":
                fill(nessPalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(nessPalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(nessPalette[p1.palette][9]);//red
                break;
            case "a":
                fill(nessPalette[p1.palette][10]);//red
                break;  
             case "b":
                fill(nessPalette[p1.palette][11]);//red
                break; 
                
                case "c":
                fill(nessPalette[p1.palette][12]);//red
                break;   
                case "d":
                fill(nessPalette[p1.palette][13]);//red
                break;    
                case "e":
                fill(nessPalette[p1.palette][14]);//red
                break;
                 case "f":
                fill(nessPalette[p1.palette][15]);//red
                break;
                 case "g":
                fill(nessPalette[p1.palette][16]);//red
                break;
                case "h":
                fill(nessPalette[p1.palette][17]);//red
                break;
                case "i":
                fill(nessPalette[p1.palette][18]);//red
                break;
               case "j":
                fill(nessPalette[p1.palette][19]);//blue
                break;
                case "k":
                fill(nessPalette[p1.palette][20]);//blue
                break;
                case "l":
                fill(nessPalette[p1.palette][21]);//blue
                break;
                case "m":
                fill(nessPalette[p1.palette][22]);//blue
                break;   
                case "s":
                fill(255, 173, 51);//blue
                break;
                case "t":
                fill(255, 221, 0);//blue
                break;
                case "p":
                fill(214, 58, 81);//blue
                break;
    
        }
                rect ((c * rectSize) + x, (i * rectSize) + y, rectSize, rectSize);
    }
}
            };
            background(0,0,0,0);
            marioGfx(0,0,5);
        },
        width:180,
        height:180},//32 PK FIRE!!! projectile
    {
        draw: function() {
            var marioGfx = function(x,y,s,t){
                var PrestonArray=[
		              '         p',
		              '        ',
		              '       ',
		              '',
		              '   ',
		              '     p',
		              '',
		              '       p   p',
		              '       p',
		              '      p p',
		              '      p p',
		              '     p   p',
		              '      p p',
		              '      p p',
		              '       p',
		              '       p',
		              '',
		              '',
		              '  p',
		              '  p        p',     
		              ' p p',
		              ' p p',
		              'p   p  p  p',
		              ' p p      p',
		              ' p p p   p p',
		              '  p    1p   p',
		              '  p   1s1p p',
		              '   1  1s1 p',
		              '   11p1s1p  1',
		              '   1tp1tt1 11',
		              '1   ptpt1 1t1',
		              ' 11p1t1pt1tt1',      
		              ' 1s1ptp1ttts1',
		              ' 1s1tpttstst1',
		              '  1tsptttt11',
		              '   1sssss1',
		              '    11111',
		             
		                
		                ];
            for (var i = 0; i < PrestonArray.length; i++) {
    var arrayColors = PrestonArray[i];
    for (var c = 0; c < PrestonArray[i].length; c += 1){
        var rectSize = s;
                noStroke();
                
        var px = arrayColors[c];
        switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(nessPalette[p1.palette][1]);//black
                break;
            case "2":
                fill(nessPalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(nessPalette[p1.palette][3]);//red
                break;
            case "4":
                fill(nessPalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(nessPalette[p1.palette][5]);//brown
                break;
        //mask
          
            case "6":
                fill(nessPalette[p1.palette][6]);//white
                break;
            case "7":
                fill(nessPalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(nessPalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(nessPalette[p1.palette][9]);//red
                break;
            case "a":
                fill(nessPalette[p1.palette][10]);//red
                break;  
             case "b":
                fill(nessPalette[p1.palette][11]);//red
                break; 
                
                case "c":
                fill(nessPalette[p1.palette][12]);//red
                break;   
                case "d":
                fill(nessPalette[p1.palette][13]);//red
                break;    
                case "e":
                fill(nessPalette[p1.palette][14]);//red
                break;
                 case "f":
                fill(nessPalette[p1.palette][15]);//red
                break;
                 case "g":
                fill(nessPalette[p1.palette][16]);//red
                break;
                case "h":
                fill(nessPalette[p1.palette][17]);//red
                break;
                case "i":
                fill(nessPalette[p1.palette][18]);//red
                break;
               case "j":
                fill(nessPalette[p1.palette][19]);//blue
                break;
                case "k":
                fill(nessPalette[p1.palette][20]);//blue
                break;
                case "l":
                fill(nessPalette[p1.palette][21]);//blue
                break;
                case "m":
                fill(nessPalette[p1.palette][22]);//blue
                break;   
                case "s":
                fill(255, 173, 51);//blue
                break;
                case "t":
                fill(255, 221, 0);//blue
                break;
                case "p":
                fill(214, 58, 81);//blue
                break;
    
        }
                rect ((c * rectSize) + x, (i * rectSize) + y, rectSize, rectSize);
    }
}
            };
            background(0,0,0,0);
            marioGfx(0,0,5);
        },
        width:180,
        height:180},//33 PK FIRE!!! flames
    {
        draw: function() {
            var marioGfx = function(x,y,s,t){
                var PrestonArray=[
		                    '    u',
		                    ' u  u  u',
		                    '  u u u',
		                    '   vuv',
		                    'uuuuvuuuu ',
		                    '   vuv',
		                    '  u u u',
		                    ' u  u  u',
		                    '    u',
		                    '',
		                    '',
		                    
		                    ];
            for (var i = 0; i < PrestonArray.length; i++) {
    var arrayColors = PrestonArray[i];
    for (var c = 0; c < PrestonArray[i].length; c += 1){
        var rectSize = s;
                noStroke();
                
        var px = arrayColors[c];
        switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(nessPalette[p1.palette][1]);//black
                break;
            case "2":
                fill(nessPalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(nessPalette[p1.palette][3]);//red
                break;
            case "4":
                fill(nessPalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(nessPalette[p1.palette][5]);//brown
                break;
        //mask
          
            case "6":
                fill(nessPalette[p1.palette][6]);//white
                break;
            case "7":
                fill(nessPalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(nessPalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(nessPalette[p1.palette][9]);//red
                break;
            case "a":
                fill(nessPalette[p1.palette][10]);//red
                break;  
             case "b":
                fill(nessPalette[p1.palette][11]);//red
                break; 
                
                case "c":
                fill(nessPalette[p1.palette][12]);//red
                break;   
                case "d":
                fill(nessPalette[p1.palette][13]);//red
                break;    
                case "e":
                fill(nessPalette[p1.palette][14]);//red
                break;
                 case "f":
                fill(nessPalette[p1.palette][15]);//red
                break;
                 case "g":
                fill(nessPalette[p1.palette][16]);//red
                break;
                case "h":
                fill(nessPalette[p1.palette][17]);//red
                break;
                case "i":
                fill(nessPalette[p1.palette][18]);//red
                break;
               case "j":
                fill(nessPalette[p1.palette][19]);//blue
                break;
                case "k":
                fill(nessPalette[p1.palette][20]);//blue
                break;
                case "l":
                fill(nessPalette[p1.palette][21]);//blue
                break;
                case "m":
                fill(nessPalette[p1.palette][22]);//blue
                break;case "u":
                fill(168, 255, 198);//blue
                break;
                  case "v":
                fill(102, 247, 170);//blue
                break;
    
        }
                rect ((c * rectSize) + x, (i * rectSize) + y, rectSize, rectSize);
    }
}
            };
            background(0,0,0,0);
            marioGfx(0,0,5);
        },
        width:180,
        height:180},//34 PK FLASH 1
    {
        draw: function() {
            var marioGfx = function(x,y,s,t){
                var PrestonArray=[
		                  '              v                        ',
		'                                       ',
		'          v   u   v                    ',
		'      uuu    uvu    uuu                ',
		'      uvvu  uvvvu  uvvu                ',
		'      uvvuu  uvu  uuvvu                ',
		'       uuuuu uvu uuuuu                 ',
		'     v  uuvu uuu uvuu  v               ',
		'         uuv  u  vuu                   ',
		'       u     uuu     u                 ',
		'      uvuuu uvuvu uuuvu                ',
		'   v uvvvvuuuuvuuuuvvvvu v             ',
		'      uvuuu uvuvu uuuvu                ',
		'       u     uuu     u                 ',
		'         uuv  u  vuu                   ',
		'     v  uuvu uuu uvuu  v               ',
		'       uuuuu uvu uuuuu                 ',
		'      uvvuu  uvu  uuvvu                ',
		'      uvvu  uvvvu  uvvu                ',
		'      uuu    uvu    uuu                ',
		'          v   u   v                    ',
		'                                       ',
		'              v                        ',
		'                                       ',
		                    ];
            for (var i = 0; i < PrestonArray.length; i++) {
    var arrayColors = PrestonArray[i];
    for (var c = 0; c < PrestonArray[i].length; c += 1){
        var rectSize = s;
                noStroke();
                
        var px = arrayColors[c];
        switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(nessPalette[p1.palette][1]);//black
                break;
            case "2":
                fill(nessPalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(nessPalette[p1.palette][3]);//red
                break;
            case "4":
                fill(nessPalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(nessPalette[p1.palette][5]);//brown
                break;
        //mask
          
            case "6":
                fill(nessPalette[p1.palette][6]);//white
                break;
            case "7":
                fill(nessPalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(nessPalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(nessPalette[p1.palette][9]);//red
                break;
            case "a":
                fill(nessPalette[p1.palette][10]);//red
                break;  
             case "b":
                fill(nessPalette[p1.palette][11]);//red
                break; 
                
                case "c":
                fill(nessPalette[p1.palette][12]);//red
                break;   
                case "d":
                fill(nessPalette[p1.palette][13]);//red
                break;    
                case "e":
                fill(nessPalette[p1.palette][14]);//red
                break;
                 case "f":
                fill(nessPalette[p1.palette][15]);//red
                break;
                 case "g":
                fill(nessPalette[p1.palette][16]);//red
                break;
                case "h":
                fill(nessPalette[p1.palette][17]);//red
                break;
                case "i":
                fill(nessPalette[p1.palette][18]);//red
                break;
               case "j":
                fill(nessPalette[p1.palette][19]);//blue
                break;
                case "k":
                fill(nessPalette[p1.palette][20]);//blue
                break;
                case "l":
                fill(nessPalette[p1.palette][21]);//blue
                break;
                case "m":
                fill(nessPalette[p1.palette][22]);//blue
                break;case "u":
                fill(168, 255, 198);//blue
                break;
                  case "v":
                fill(102, 247, 170);//blue
                break;
    
        }
                rect ((c * rectSize) + x, (i * rectSize) + y, rectSize, rectSize);
    }
}
            };
            background(0,0,0,0);
            marioGfx(0,0,5);
        },
        width:180,
        height:180},//35 PK FLASH 2
                          //LUIGI
    {
        draw: function() {
            var marioGfx = function(x,y,s,t){
                var PrestonArray=[
		    '           11111',
		    '          13333311',
		    '         1311113331',
		    '         11888813331',
		    '         188388813331',
		    '         1883888133331',
		    '    1111118833381333331',
		    '  1133333311888813333331',
		    ' 13333333333118813333331',
		    '1333333333333311333333331',
		    '1333333333333333133333331',
		    ' 1333333311111133133333331',
		    '  133333122122111313333331',
		    '   113312222222211313333311',
		    '     11121122211211313333331',
		    '       118412184122131333331',
		    '       1841128411222113333331',
		    '    1111848128481222213333331',
		    '   12222111128411222151333331',
		    '  12222222122141122215511131',
		    '  1222222222221122215512221',
		    '  1222222222222222155121221',
		    '   122222222222222111212221',
		    '    11222221122122222111221',
		    '    1111111111111222212221',
		    '    1111111111111222211221',
		    '     11112111111222112221',
		    '      112222111222215111',
		    '        12111222221551',
		    '        121z12222215551',
		    '         11z122222155551',
		    '         12112222115551',
		    '          12222221 111',
		    '           1222221',
		    '            11111'
		    ];
            for (var i = 0; i < PrestonArray.length; i++) {
    var arrayColors = PrestonArray[i];
    for (var c = 0; c < PrestonArray[i].length; c += 1){
        var rectSize = s;
                noStroke();
                
        var px = arrayColors[c];
        switch(px) {
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(0, 0, 0);//black
                break;
            case "2":
                fill(color(240,197,110));//skin
                break;
            case "3":
                fill(0, 196, 29);//red
                break;
            case "4":
                fill(0, 0, 255);//blue
                break;
            case "5":
                fill(marioPalette[0][5]);//brown
                break;
        //mask
          
            case "6":
                fill(marioPalette[0][6]);//white
                break;
            case "7":
                fill(marioPalette[0][7]);//eyeballlll
                break;
            case "8":
                fill(255, 255, 255);//medium skin
                break;
          
            case "9":
                fill(marioPalette[0][9]);//red
                break;
            case "a":
                fill(marioPalette[0][10]);//red
                break; 
            case "b":
                fill(marioPalette[0][11]);//red
                break;   
            case "z":
                fill(255, 0, 0);//red
                break; 
    
        }
                rect ((c * rectSize) + x, (i * rectSize) + y, rectSize, rectSize);
    }
}
            };
            background(0,0,0,0);
            marioGfx(0,0,5);
        },
        width:180,
        height:180},//36 //face
    {
        draw: function() {
            var marioGfx = function(x,y,s,t){
                var PrestonArray=[
		'           11                     ',
		'      11111cc1                    ',
		'     19999ccc1                    ',
		'     16999ccc1                    ',
		'   11166999cc91                   ',
		'  1999999999991                   ',
		'   112227225551                   ',
		'  12222772252251                  ',
		' 122222222552251                  ',
		' 1222252225522551                 ',
		'  155555522222551                 ',
		'  155555222225551                 ',
		'  11222222225511                  ',
		' 188332225551111111               ',
		'18888443344333388881              ',
		'188844334433338888881             ',
		' 18843334433388888881             ',
		'  114444444338888881              ',
		'   1444444444488111               ',
		'   1444444444441                  ',
		'   1444444444441                  ',
		'   1444444444441   11111          ',
		'    144444444441 11ccddd1         ',
		'    1444444444411dcccddd1         ',
		'     14144444441ddcccdddd1        ',
		'     1441444441cddcccdddd1        ',
		'      141444441cddcccdddd1        ',
		'      141444441dddcccddd1         ',
		'      141444441111111111          ',
		'      151555551                   ',
		'     1515555551                   ',
		'    15155555551                   ',
		'    15155555551                   ',
		'     111111111                    ',
		
		   ];
            for (var i = 0; i < PrestonArray.length; i++) {
    var arrayColors = PrestonArray[i];
    for (var c = 0; c < PrestonArray[i].length; c += 1){
        var rectSize = s;
                noStroke();
                
        var px = arrayColors[c];
        switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(luigiPalette[p1.palette][1]);//black
                break;
            case "2":
                fill(luigiPalette[p1.palette][2]);//skin
                break;
            case "3":
                fill(luigiPalette[p1.palette][3]);//red
                break;
            case "4":
                fill(luigiPalette[p1.palette][4]);//blue
                break;
            case "5":
                fill(luigiPalette[p1.palette][5]);//brown
                break;
        //mask
          
            case "6":
                fill(luigiPalette[p1.palette][6]);//white
                break;
            case "7":
                fill(luigiPalette[p1.palette][7]);//eyeballlll
                break;
            case "8":
                fill(luigiPalette[p1.palette][8]);//medium skin
                break;
          
            case "9":
                fill(luigiPalette[p1.palette][9]);//red
                break;
            case "a":
                fill(luigiPalette[p1.palette][10]);//red
                break;
            case "c":
                fill(255, 172, 84);//red
                break;
            case "d":
                fill(194, 78, 0);//red
                break;
    
        }
                rect ((c * rectSize) + x, (i * rectSize) + y, rectSize, rectSize);
    }
}
            };
            background(0,0,0,0);
            marioGfx(0,0,5);
        },
        width:180,
        height:180},//37 //side speical
                          //QUOTE
    {
        draw: function() {
            imageCode("quote",[
        '','',
" 00000022222224",
" 000444444444444",
" 00000455551111407",
" 00000535222235106",
" 0000653222223216",
" 0000623222223216",
" 000001222222221",
" 00000011151111",
"0 0000000592",
"00 0000009992",
"ccccccc009992",
"0 00cc0c28822",
"00 0cc000888",
"000 000000888",
"00000 00aaaaa",
"",
    

        ]);
        },
        width:200,
        height:200},//38 //standin there
    {
        draw: function() {
            imageCode("quote",[
            '','',
        '  000  22222224',
		' 000444444444444',
		'  000 4555511114 7',
		'  000 5352222351 6',
		'0 00 653222223216',
		' 0 00623222223216',
		' 00 0 1222222221',
		'  00 0 11151111',
		'   00    592',
		'         992',
		'ccccccc  992',
		'  00ccac8228',
		'  00cca888888a',
		' 0 00 a888888a',
		'        000  a',
            ]);
        },
        width:200,
        height:200},//39 //walkin
    {
        draw: function() {
            imageCode("quote",[
                '',
                '',
        '  000  22222224                           ',
		'0 00444444444444                          ',
		' 0 00 4555511114 7                        ',
		' 00 0 5352222351 6                        ',
		'000  653222223216                         ',
		'000  623222223216                         ',
		' 000  1222222221                          ',
		' 000   11151111                           ',
		'  000    592                               ',
		'  000    9992                              ',
		'ccccccc  999 2                             ',
		'  0 cc 12888 2                             ',
		' 000cc a8888a                              ',
		' 000   a8888a                              ',
		'  000       a                              ', 
                ]);
        },
        width:200,
        height:200},//40 //walkin 2?
    {
        draw: function() {
            imageCode("quote",[
        '       c',
        '       c  ',            
        ' 00044444444444                            ',
		'     44444444444                           ',
		'      4355511114 7                         ',
		'      5352222321 6                         ',
		'     653222223216                          ',
		'     622222222216                          ',
		'      1222222221                           ',
		'       11151111                            ',
		'       5 592                               ',
		'       559992                              ',
		'         9992                              ',
		'         8822                              ',
		'         888                               ',
		'          888                              ',
		'        aaaaa                              ',
                    ]);
        },
        width:200,
        height:200},//41 //up
    {
        draw: function() {
            imageCode("quote",[
        ' 000   c',
        ' 000   c  ',
        ' 00044444444444                            ',
		' 000 44444444444                           ',
		' 000  4355511114 7                         ',
		' 000  5352222321 6                         ',
		' 000 653222223216                          ',
		' 000 622222222216                          ',
		' 000  1222222221                           ',
		' 000   11151111                            ',
		' 000   5 592                               ',
		' 000   55992                               ',
		' 000     992                               ',
		'  000 a 8228                               ',
		' 000  a888888a                             ',
		' 000  a888888a                             ',
		'  000        a                             ', 
                        ]);
        },
        width:200,
        height:200},//42 //up 2
    {
        draw: function() {
            imageCode("quote",[
            
        '                                       ',
		'                                       ',
		'      44444444                         ',
		'     4444444444                        ',
		'     4222222224                        ',
		'     4222222224                        ',
		'     4444444444 7                      ',
		'    44444444441 6                      ',
		'    444444444416                       ',
		'    653555553516                       ',
		'     1555555551                        ',
		'      11151111                         ',
		'        999                            ',
		'        9995                           ',
		'        8955                           ',
		'      a88888a                          ',
		'       a8888a                          ',
		'        a   a                          ',
		'        c                              ',
		'        c                              ',    
            
        ]);
        },
        width:200,
        height:200},//43 //down
    {
        draw: function() {
            imageCode("quote",[
         '                                       ',
		'                                       ',
		'       22222224                        ',
		'    444444444444                       ',
		'      4555511114 7                     ',
		'      5352222321 6                     ',
		'     653222223216                      ',
		'     623222223216                      ',
		'      1222222221                       ',
		'       11151111                        ',
		'         59                            ',
		'         99928                         ',
		'         99928                         ',
		'       288822                          ',
		'       a8888                           ',
		'       a888                            ',   
    ]);
        },
        width:200,
        height:200},//44 //knockback
    {
        draw: function() {
            imageCode("quote",[
        
    '                                       ',
		'                                       ',
		'    44444444444                        ',
		'     44444444444                       ',
		'      4355511314 7                     ',
		'      5352222321 6                      ',
		'     653222223216                       ',
		'     622222222216                       ',
		'      1222222221                       ',
		'       11151111                        ',
		'       5 592                           ',
		'       559992                          ',
		'         999 2 c                       ',
		'       a 888 2ccc                      ',
		'       a8888a c cc                     ',
		'       a8888a  cccc                    ',
		'            a  cc cc                   ',
		'                   c                   ',    
    ]);
        },
        width:200,
        height:200},//45 //ledge
    {
        draw: function() {
            imageCode("quote",[
'        2222222222222                  ',
		'     44252222222222252                 ',
		'    444222222222222222                 ',
		'7  4444444444444444444                 ',
		'7  444444444444444444444               ',
		' 6 44411111111511155544                ',
		' 6 44111111115511155154                ',
		'  1111111112222115511511               ',
		'  1611111122222122211511               ',
		'  16111233222222222335111              ',
		'  16112233222222222335511              ',
		'  16112233222222252332511              ',
		'  16112222222222222222511              ',
		'  111152222255555222251                ',
		'  111115222222222222511                ',
		'   1111111111551111111                 ',
		'     11 1111     11 1                  ',
		'      1          1                     ',
    ]);
        },
        width:200,
        height:200},//46 //face
                        //CURLY
    {
        draw: function() {
            imageCode("curly",[
        '','',
" 00000044444441 ",
" 000004444441111",
" 00004444441111107",
" 00044445222aa5106",
" 0040453222223216",
" 0000623222223216",
" 000001222222221",
" 000001111511111",
"0 00001115921111",
"00 0001119992101",
"ccccccc002252",
"0 00cc0c28822",
"00 0cc000888",
"000 000000888",
"0000 000aaaaa",
"",
    

        ]);
        },
        width:200,
        height:200},//47 //standin there
    {
        draw: function() {
            imageCode("curly",[
            '','',
        '       44444441',
		'      4444441111',
		'     44444411111 7',
		'    44445222aa51 6',
		'   4 453222223216',
		' 0 00623222223216',
		' 00 0 1222222221',
		'  00 01111511111',
		'   00 1115921111',
		'      11199211 1',
		'ccccccc  252',
		'  00ccac8228',
		'  00cca888888a',
		' 0 00 a888888a',
		'        000  a',
            ]);
        },
        width:200,
        height:200},//48 //walkin
    {
        draw: function() {
            imageCode("curly",[
            '','',
        '       44444441',
		'      4444441111',
		'     44444411111 7',
		'    44445222aa51 6',
		'   4 653222223216',
		' 0 00623222223216',
		' 00 0 1222222221',
		'  00 01111511111',
		'   00 1115921111',
		'      11199921 1',
		'ccccccc  222 2',
		'  00cc a2888 2',
		'  00cc a8888a',
		' 0 00  a8888a',
		'        000 a',
            ]);
        },
        width:200,
        height:200},//49 //walkin 2?
    {
        draw: function() {
            imageCode("curly",[
        '       c',
        '       c  ',            
        ' 00000444444441                            ',
		'    444444444411                           ',
		'   44 aa5551aa11 7                         ',
		'      5352222321 6                         ',
		'     653222223216                          ',
		'     622222222216                          ',
		'      1222222221                           ',
		'      1111511111                           ',
		'      1115921111                           ',
		'      1119992111                           ',
		'      1112252101                  ',
		'         8822                              ',
		'         888                               ',
		'          888                              ',
		'        aaaaa                              ',
                    ]);
        },
        width:200,
        height:200},//50 //up
    {
        draw: function() {
            imageCode("curly",[
        '       c',
        '       c  ',            
        ' 00000444444441                            ',
		'    444444444411                           ',
		'   44 aa5551aa11 7                         ',
		'      5352222321 6                         ',
		'     653222223216                          ',
		'     622222222216                          ',
		'      1222222221                           ',
		'      1111511111                           ',
		'      1115921111                           ',
		'      1119921111                           ',
		'      1115521101                  ',
		'      a  228                              ',
		'      a888888a                               ',
		'      a888888a                              ',
		'             a                              ',
                    ]);
        },
        width:200,
        height:200},//51 //up 2
    {
        draw: function() {
            imageCode("curly",[
            
        '                                       ',
		'                                       ',
		'                                      ',
		'      44444444                         ',
		'     4444444441                        ',
		'     4444444441                        ',
		'     4444444441 7                      ',
		'    44444444441 6                      ',
		'    444444444416                       ',
		'    444444453516                       ',
		'    44444555351                        ',
		'   444111511111                         ',
		'      11555 1 1                            ',
		'        9992                           ',
		'        8522                           ',
		'      a88888a                          ',
		'       a8888a                          ',
		'        a   a                          ',
		'        c                              ',
		'        c                              ',    
            
        ]);
        },
        width:200,
        height:200},//52 //down
    {
        draw: function() {
            imageCode("curly",[
         '                                       ',
		'                                       ',
		'       444444441                       ',
		'      44444441111                      ',
		'     4444444111117                     ',
		'    144452222aa116                     ',
		'    4452222222216                      ',
		'   1 633222223316                      ',
		'     115222222211                       ',
		'    111111511111                        ',
		'    11111591122                        ',
		'   1   11991112                        ',
		'       88811                         ',
		'       8888                          ',
		'      aa888                           ',
		'       aaa                            ',   
    ]);
        },
        width:200,
        height:200},//53 //knockback
    {
        draw: function() {
            imageCode("curly",[
        
    '                                       ',
		'                                       ',
		'      444444441                        ',
		'    444444444411                       ',
		'   44 aa5555aa11 7                     ',
		'      5352222321 6                      ',
		'     653222223216                       ',
		'     622222222216                       ',
		'      1222222221                       ',
		'      1111511111                       ',
		'      1515921111                       ',
		'      1559992111                       ',
		'      111999121c                       ',
		'       a 888 2ccc                      ',
		'       a8888a c cc                     ',
		'       a8888a  cccc                    ',
		'            a  cc cc                   ',
		'                   c                   ',    
    ]);
        },
        width:200,
        height:200},//54 //ledge
    {
        draw: function() {
            imageCode("curly",[
        '         4444444444              ',
		'      444444444444444                 ',
		'     44444444444444444                 ',
		'7   4444444444444444444                 ',
		'7  44444222244444444444               ',
		' 6 444422442244444444444                ',
		' 6 444424222225444444444                ',
		'  aa44442aaa22255444aa444               ',
		'  6aa442a3322222555aa4444              ',
		'  6aa44223322222255335444             ',
		'  6aa44223322222225335544              ',
		'  aaa422233222222523355 4              ',
		'  6aa422222222222222555               ',
		'  aaa45222222aaa222255                ',
		'   a111522222aa2222551                 ',
		'   1111111111111111111                 ',
		'   1111111111111111111                  ',
		'   1 11111111111111111',
    ]);
        },
        width:200,
        height:200},//55 //face
                            //Items
    {
        draw: function() {
            var marioGfx = function(x,y,s,t){
                var PrestonArray=[
            "   1111111111   ",
            " 11133333333111 ",
            "1133322222233311",
            "1332221221222331",
            "1332221221222331",
            "1333322222233331",
            "1133333333333311",
            " 11133333333111",
            "   1111111111",
            " 11   1551   11",
            "15511 1551 11551",
            "1565511551155651",
            "1556551551556551",
            " 15565155156551",
            "  115655556511",
            "    11111111"
        ];
            for (var i = 0; i < PrestonArray.length; i++) {
    var arrayColors = PrestonArray[i];
    for (var c = 0; c < PrestonArray[i].length; c += 1){
        var rectSize = s;
                noStroke();
                
        var px = arrayColors[c];
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(0);//black
                break;
            case "2":
                fill(255, 72, 0);//skin
                break;
            case "3":
                fill(250, 192, 0);//red
                break;
            case "4":
                fill(240);
                break;
            case "5":
                fill(13, 191, 0);
                break;
            case "6":
                fill(36, 153, 0);
                break;
    
        }
                rect ((c * rectSize) + x, (i * rectSize) + y, rectSize, rectSize);
    }
}
            };
            background(0,0,0,0);
            marioGfx(0,0,5);
        },
        width:200,
        height:200},//56 //fireflower
    {
        draw: function() {
            var marioGfx = function(x,y,s,t){
                var PrestonArray=[
            "  111   111  ",
            " 13331113331 ",
            "1333331333331",
            "1333223223331",
            "1332222222331",
            "1332222222331",
            " 13322222331",
            "  133222331  ",
            "   1332331   ",
            "    13331    ",
            "     131     ",
            "      1      ",
        ];
            for (var i = 0; i < PrestonArray.length; i++) {
    var arrayColors = PrestonArray[i];
    for (var c = 0; c < PrestonArray[i].length; c += 1){
        var rectSize = s;
                noStroke();
                
        var px = arrayColors[c];
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(94, 180, 255);//blue
                break;
            case "2":
                fill(255, 0, 0);//red
                break;
            case "3":
                fill(240, 240, 240);//white
                break;
    
        }
                rect ((c * rectSize) + x, (i * rectSize) + y, rectSize, rectSize);
    }
}
            };
            background(0,0,0,0);
            marioGfx(0,0,7);
        },
        width:200,
        height:200},//57 //heart container
                            //marioStage
    {
        draw: function() {
            imageCode("mario_stage",[
                "btttttttt1bttttb",
                "tbbbbbbbb1tbbbb1",
                "tbbbbbbbb1tbbbb1",
                "tbbbbbbbb1tbbbb1",
                "tbbbbbbbb1t1bbb1",
                "tbbbbbbbb1b1111b",
                "tbbbbbbbb1ttttt1",
                "tbbbbbbbb1tbbbb1",
                "tbbbbbbbb1tbbbb1",
                "tbbbbbbbb1tbbbb1",
                "11bbbbbb1tbbbbb1",
                "tt11bbbb1tbbbbb1",
                "tbtt1111tbbbbbb1",
                "tbbbttt1tbbbbbb1",
                "tbbbbbb1tbbbbb11",
                "b111111bt111111b"
                ]);
        },
        width:160,
        height:160},//58 //ground
    {
        draw: function() {
            imageCode("mario_stage",[
                " bbbbbbbbbbbbbb ",
                "byyyyyyyyyyyyyy1",
                "by1yyyyyyyyyy1b1",
                "byyyybbbbbyyyyy1",
                "byyybb111bbyyyy1",
                "byyybb1yybb1yyy1",
                "byyybb1yybb1yyy1",
                "byyyy11ybbb1yyy1",
                "byyyyyybb111yyy1",
                "byyyyyybb1yyyyy1",
                "byyyyyyy11yyyyy1",
                "byyyyyybbyyyyyy1",
                "byyyyyybb1yyyyy1",
                "by1yyyyy11yyy1y1",
                "byyyyyyyyyyyyyy1",
                "1111111111111111"
                ]);
        },
        width:160,
        height:160},//59 //question mark block
    {
        draw: function() {
            imageCode("mario_stage",[
                "tttttttttttttttttt",
                "1bbbbbbb1bbbbbbbb1",
                "1bbbbbbb1bbbbbbbb1",
                "111111111111111111",
                "1bbb1bbbbbbb1bbbb1",
                "1bbb1bbbbbbb1bbbb1",
                " 1bb1bbbbbbb1bbb1",
                "  11111111111111 "
                ]);
        },
        width:180,
        height:180},//60 //bricks
    {
        draw: function() {
            imageCode("mario_stage",[
                "               1111",
                "              122221",
                "            112222221",
                "           1222222221 1",
                "           1222222222121",
                "           12222222322221",
                "          122233222232221",
                "         1222322222222221",
                "      11122222222222222221  1",
                "     122222222222222222221 121",
                "    12222222222222222222221221",
                "   122222222222222222222222221 1",
                " 11222222222222222222222222222121",
                "122222222222222222222222222222221",
                "122222222222222222222222222222221",
                " 1222222222222222222222222222221",
                "  12232222222222222322222222221",
                "   12232223222222232222222222221",
                "    12233333222333332222322222221",
                "    12222223333333233333222222221",
                "     111122223322222333222222211",
                "         122222212222222212211",
                "          112221 11222211 11",
                "            111    1111"
                ]);
        },
        width:330,
        height:330},//61 //cloud
    {
        draw: function() {
            imageCode("bush",[
                "               1111",
                "              122221",
                "            112222221",
                "           1222222221 1",
                "           1222222222121",
                "           12222222322221",
                "          122233222232221",
                "         1222322222222221",
                "      11122222222222222221  1",
                "     122222222222222222221 121",
                "    12222222222222222222221221",
                "   122222222222222222222222221 1",
                " 11222222222222222222222222222121",
                "122222222222222222222222222222221",
                "122222222222222222222222222222221",
                " 1222222222222222222222222222221",
                "  12232222222222222322222222221",
                "   12232223222222232222222222221",
                "    12233333222333332222322222221",
                "    12222223333333233333222222221",
                "     111122223322222333222222211",
                "         122222212222222212211",
                "          112221 11222211 11",
                "            111    1111"
                ]);
        },
        width:330,
        height:330},//62 //bush
    {
        draw: function() {
            imageCode("mario_stage",[
                "                     111111",
                "                  111gggggg111",
                "                11gggggggggggg11",
                "               1ggggggggggggg1gg1",
                "              1ggggggggggggg111gg1",
                "             1gggggggggggggg111ggg1",
                "            1ggggggggggggggg111gggg1",
                "           1ggggggggggggg11g111ggggg1",
                "          1gggggggggggggg11gg1ggggggg1",
                "         1ggggggggggggggg11ggggggggggg1",
                "        1gggggggggggggggg11gggggggggggg1",
                "       1gggggggggggggggggggggggggggggggg1",
                "      1gggggggggggggggggggggggggggggggggg1",
                "     1gggggggggggggggggggggggggggggggggggg1",
                "    1gggggggggggggggggggggggggggggggggggggg1",
                "   1gggggggggggggggggggggggggggggggggggggggg1",
                "  1gggggggggggggggggggggggggggggggggggggggggg1",
                " 1gggggggggggggggggggggggggggggggggggggggggggg1",
                "1gggggggggggggggggggggggggggggggggggggggggggggg1"
                ]);
        },
        width:480,
        height:480},//63 //hill
                        //kirby
    {
        draw: function() {
            imageCode("kirby",[
        "00000011111",
        "0000114222411",
        "00014222222241",
        "00142222222221",
        "001222222222241",
        "012222222525241",
        "1422222225252221",
        "1222222225252221",
        "1222224422224421",
        "1422422222222421",
        "0142122222122141",
        "001142222222411",
        "00011442222411",
        "001331111111331",
        "0133333111133331",
        "001111100011111"
        ]);
            
        },
        width:200,
        height:200},//64 standin there
    {
        draw: function() {
            imageCode("kirby",[
        "     11111",
        "   114222411",
        "  14222222241",
        "  12222222221",
        " 1422222222521",
        " 1222222222521",
        "14222412222521",
        "12222212244221",
        "14222212222221",
        " 1422122222121",
        "  111222222241",
        "  14222222241",
        "  11422222411",
        " 1331111111331",
        " 133331 133331",
        "  1111   1111"
        ]);
            
        },
        width:200,
        height:200},//65 standin 2
    {
        draw: function() {
            imageCode("kirby",[
        "     11111",
        "   114222411",
        "  14222222241",
        " 11122222222111",
        "1422422252524121",
        "1222222252522121",
        "1222222252522121",
        "1422244222244131",
        " 11422222222211",
        " 1422222212231",
        "131222222222111",
        "1331222222241331",
        " 133142224113331",
        " 13331111133311",
        "  1331    111",
        "   11"
        ]);
            
        },
        width:200,
        height:200},//66 walk
    {
        draw: function() {
            imageCode("kirby",[
        "",
        "     111111",
        "   114222241",
        "  14222222221",
        " 142222222221",
        " 1222222252521",
        "122222222525211",
        "122222222525211",
        "122242442222411",
        "142212222222211",
        " 14212222212211",
        "  114222222241",
        "   1142222241",
        "   131111111",
        "    13333131",
        "     111111" 
        ]);
            
        },
        width:200,
        height:200},//67
    {
        draw: function() {
            imageCode("kirby",[
        "     11111",
        "   114222411",
        "  14222222241",
        "  12222222221",
        " 1422222222521",
        " 1222222222521",
        " 1222412222521",
        " 1222221244221",
        " 1422221222221",
        "11142212222121",
        "13111222222241",
        "13314222222411",
        "133314222231131",
        " 133111111133331",
        "  11     1333331",
        "          11111"
        ]);
            
        },
        width:200,
        height:200},//68
    {
        draw: function() {
            imageCode("kirby",[
        "",
        "     111111  11",
        "    142222411331",
        "   1422212141331",
        "  11222221214131",
        " 142222221212131",
        "1422222222222131",
        "1422222222224411",
        "142222222212241",
        " 14322222222241",
        "  142222222221",
        "   14222222241",
        "   1142222241",
        "  1331142411",
        " 133333111",
        " 111111"
        ]);
            
        },
        width:200,
        height:200},//69 nair
    {
        draw: function() {
            imageCode("kirby",[
        "",
        "      11111",
        "    11422241",
        "   1422222241",
        "  122222222211",
        " 14222222222241",
        " 122222222222241",
        " 122222222222241",
        "1142222222222241",
        "131222222222441",
        "13142222222241",
        "1331422222241",
        "1333114222411",
        "1331  11411331",
        " 11     1333331",
        "         11111"
        ]);
            
        },
        width:200,
        height:200},//70 
    {
        draw: function() {
            imageCode("kirby",[
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "     1111111",
        "   11422222211",
        " 11222222222231",
        "1422222222222211",
        "1422222225252211",
        " 142422425252411",
        "  1112222222211",
        " 133114222121331",
        "  1111111111111"
        ]);
            
        },
        width:200,
        height:200},//71 dair
    {
        draw: function() {
            imageCode("kirby",[
        "",
        "",
        "      11111",
        "     14222411",
        "     114222241",
        "    12222222241",
        "   142222222221",
        " 1111222222222411",
        "114442222222122131",
        "1222242222122141331",
        "1222222222212121331",
        "142222222221222111",
        " 1332222233221213311",
        "  1144222222221333331",
        "    113322223133333331",
        "      1111111 1111111"
        ]);
            
        },
        width:200,
        height:200},//72
    {
        draw: function() {
            imageCode("kirby",[
        "",
        "",
        "   66786 67666666666",
        "        6666767777776",
        "    676777788888887776",
        " 6666666666778888888776",
        "    66667778877778888876",
        "   666677666767788868676",
        "666777888888887888868676",
        "   666677777778888868676",
        "     6766677677887788776",
        "        666666777777776",
        "  66667677788887777666",
        "           66666666",
        "       66 6 6677"
        ]);
            
        },
        width:200,
        height:200},//73 fair
    {
        draw: function() {
            imageCode("kirby_alt",[
        "",
        "",
        "   66786 67666666666",
        "        6666767777776",
        "    676777788888887776",
        " 6666666666778888888776",
        "    66667778877778888876",
        "   666677666767788868676",
        "666777888888887888868676",
        "   666677777778888868676",
        "     6766677677887788776",
        "        666666777777776",
        "  66667677788887777666",
        "           66666666",
        "       66 6 6677"
        ]);
            
        },
        width:200,
        height:200},//74
    {
        draw: function() {
            imageCode("kirby_alt",[
        "      11111 11",
        "    11422241421",
        "   1422222221221",
        "  14222525222421",
        "  12222525222441",
        " 122222525222241",
        "1422244222442221",
        "1224222212222241",
        "122422221222221",
        " 11122222222241",
        "133312222222241",
        "13333122222241",
        "13333122222411",
        " 13333144411331",
        "  13311111333331",
        "   111    11111"
        ]);
            
        },
        width:200,
        height:200},//75 da pose
    {
        draw: function() {
            imageCode("kirby",[
        "",
        "         111111",
        "      11142222411",
        "    114222222222411",
        "   14222222222222241",
        "  1422222222222222241",
        "  1222222222222222221",
        " 142222222222225252241",
        " 122222222222225252221",
        "14222222222222252522241",
        "12222222224422222224421",
        "12222222222221222222221",
        "12222222222222122242221",
        "14222422222222111112241",
        " 1424122222222122222241",
        "  11142222222122222241",
        "  14222222222222222241",
        " 13142222222222222241",
        " 13144222222222222441",
        "13331444222222224441",
        "1333311444222244411",
        "13333131144444411",
        "13331331 111111",
        " 111 11"
        ]);
            
        },
        width:200,
        height:200},//76 inflated jump
    {
        draw: function() {
            imageCode("kirby",[
        "",
        "         1111111",
        "   11111142222411 111",
        "  14224122222222414241",
        " 1422224222222222222241",
        " 1222222222222222222241",
        " 1222222222222222222221",
        " 1422222222222252522241",
        "  12222222222225252221",
        " 1422222222222252522241",
        " 1222222224422222224421",
        " 1222222222221222222221",
        " 1222222222222122242221",
        " 1422222222222111112241",
        " 1422222222222122222241",
        "  12222222222122222241",
        "  14222222222222222241",
        " 13142222222222222241",
        " 13144222222222222441",
        "13331444222222224441",
        "1333311444222244411",
        "13333131144444411",
        "13331331 111111",
        " 111 11"
        ]);
            
        },
        width:200,
        height:200},//77
    {
        draw: function() {
            imageCode("kirby",[
        "            6",
        "           686",
        "          67676",
        "         6768676",
        "         6868686",
        "        676787676",
        "        676888676",
        "        676888676",
        "        676787676",
        "        676686676",
        "         6768676",
        "          66666",
        "         6687866",
        "         6768676",
        "          66766",
        "            6",
        "      11111 11",
        "    11422241421",
        "   1422222221221",
        "  14222525222421",
        "  12222525222441",
        " 122222525222241",
        "1422244222442221",
        "1224222212222241",
        "122422221222221",
        " 11122222222241",
        "133312222222241",
        "13333122222241",
        "13333122222411",
        " 13333144411331",
        "  13311111333331",
        "   111    11111"
        ]);
            
        },
        width:200,
        height:300},//78 up air
    {
        draw: function() {
            imageCode("kirby",[
        "          6886",
        "        66666666",
        "       6776886776",
        "      677668866776",
        "      677678876776",
        "      676678876676",
        "      676678876676",
        "      676678876676",
        "      676678876676",
        "       6767887676",
        "       6767887676",
        "        66766766",
        "        67666676",
        "         6 66 6",
        "           66",
        "           66",
        "      11111 11",
        "    11422241421",
        "   1422222221221",
        "  14222525222421",
        "  12222525222441",
        " 122222525222241",
        "1422244222442221",
        "1224222212222241",
        "122422221222221",
        " 11122222222241",
        "133312222222241",
        "13333122222241",
        "13333122222411",
        " 13333144411331",
        "  13311111333331",
        "   111    11111"
        ]);
            
        },
        width:200,
        height:300},//79
    {
        draw: function() {
            imageCode("kirby",[
        "",
        "           66",
        "        66677666",
        "      667866668766",
        "     67886677668876",
        "     68766788766786",
        "    6786667887666876",
        "    6876668888666786",
        "    6866678888766686",
        "    6766678888766676",
        "    6666678888766666",
        "    6    666666    6",
        "           66",
        "           66",
        "           66",
        "           66",
        "      11111 11",
        "    11422241421",
        "   1422222221221",
        "  14222525222421",
        "  12222525222441",
        " 122222525222241",
        "1422244222442221",
        "1224222212222241",
        "122422221222221",
        " 11122222222241",
        "133312222222241",
        "13333122222241",
        "13333122222411",
        " 13333144411331",
        "  13311111333331",
        "   111    11111"
        ]);
            
        },
        width:200,
        height:300},//80
    {
        draw: function() {
            imageCode("kirby",[
        "        1111",
        "     11141241",
        "   11422224241",
        "  142222122221",
        "  1222122124241",
        " 14222212222221",
        " 12222222212221",
        " 111224222222211",
        "1422422222222131",
        "1222222222222131",
        "1222221122224131",
        "1422213312221331",
        " 142213331221331",
        "  1441333314131",
        "   11413331111",
        "     11111"
        ]);
            
        },
        width:200,
        height:200},//81 ow
    {
        draw: function() {
            imageCode("kirby",[
        "     66   66",
        "    68766676",
        "    686677686",
        "   6667766686",
        " 6667766777686",
        "67676677778686",
        "686677778888686",
        "686777888888686",
        " 686888888777686",
        " 686888877776686",
        "  68687777667676",
        "  6867776677666",
        "   6866677666",
        "   686776686",
        "    67666786",
        "    66   66"
        ]);
            
        },
        width:200,
        height:200},//82 hammer
    {
        draw: function() {
            imageCode("kirby",[
        "",
        "       1111",
        "     11422411",
        "  111422222241",
        " 14221222221241",
        "142224222222121",
        "1222222222221241",
        "1222222224422221",
        "1222222222222241",
        "142222222241241",
        " 1422222222211",
        "14222222222241",
        "12222222222221",
        "12222222222221",
        "12222222222221",
        "14222222222221",
        " 12222222222411",
        " 142222222231221",
        "  14222222222241",
        "  11144222224411",
        "  133111111111",
        "   133333331",
        "    1111111"
        ]);
            
        },
        width:200,
        height:200},//83 S U C C
    {
        draw: function() {
            imageCode("kirby",[
        "                11111",
        "        11111111444441",
        "      1144442241422441",
        "     14422222224222241",
        "    144992222222222241",
        "   1442994542454222241",
        "   14222249424942222441",
        "  144222245424542222241",
        " 1442244245222542442241",
        " 1422444425222524444241",
        "14422444222222222444241",
        "14422222224111422222241",
        "144222222241r1422222241",
        "144442222221r1222222241",
        "14411422222414222222331",
        "141rr14222224222222441",
        "141rrr1422222222223331",
        "11rrrrr14222222224441r1",
        " 1rrrrrr142222244441rrr1",
        " 1rrrrrr14444444441rrrr1",
        "  1rrrrr1444444411rrrrr1",
        "  11rrrr11111111111rrrr1",
        "   11rrr1          1111",
        "     111"
        ]);
            
        },
        width:200,
        height:200},//84 face
                    //more items
    {
        draw: function() {
            var marioGfx = function(x,y,s,t){
                var PrestonArray=[
            "00000000010000000000",
            "000000j01",
            "00000jjj100000000000",
            "00000001jjj",
            "000000010j0000000000",
            "00000111111",
            "00001h8888h100000000",
            "00018888888h1",
            "00181188881181000000",
            "00188888888881000000",
            "01h8188888188h100000",
            "1118888888888h100000",
            "01h88188818881110000",
            "0118188888188h1",
            "11h8188888188111",
            "01h8h1hhh1h88h1",
            "01h88h111h88hh1",
            "01hhhhhhhhhhhh1",
            "18hh1111111hhh1",
            "01110000000188h1",
            "000000000000111"
        ];
            for (var i = 0; i < PrestonArray.length; i++) {
    var arrayColors = PrestonArray[i];
    for (var c = 0; c < PrestonArray[i].length; c += 1){
        var rectSize = s;
                noStroke();
                
        var px = arrayColors[c];
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(0);//black
                break;
            case "8":
                fill(222, 182, 140);//pinkish tan
                break;
            case "h":
                fill(240, 153, 139);//duller pink
                break;
            case "j":
                fill(250, 35, 89);//hot pink
                break;
        }
                rect ((c * rectSize) + x, (i * rectSize) + y, rectSize, rectSize);
    }
}
            };
            background(0,0,0,0);
            marioGfx(0,0,5);
        },
        width:200,
        height:200},//85 mr. saturn
    {
        draw: function() {
            var marioGfx = function(x,y,s,t){
                var PrestonArray=[
            "   11",
            "  122111",
            " 1122221",
            "1222221",
            "1122221",
            " 1122221",
            "  121111",
            "   1431",
            "   1341",
            "   1431",
            "   1331",
            "   1341",
            "    11"
        ];
            for (var i = 0; i < PrestonArray.length; i++) {
    var arrayColors = PrestonArray[i];
    for (var c = 0; c < PrestonArray[i].length; c += 1){
        var rectSize = s;
                noStroke();
                
        var px = arrayColors[c];
            switch(px) {
            case "-":
                fill(0);//another useless thing
                break;
            case "0":
                noFill();//background
                break;
             case " ":
                noFill();//background
                break;    
        //jacket
            case "1":
                fill(0);//black
                break;
            case "2":
                fill(255, 243, 5);//pinkish tan
                break;
            case "3":
                fill(255, 255, 255);//duller pink
                break;
            case "4":
                fill(255, 82, 200);//hot pink
                break;
        }
                rect ((c * rectSize) + x, (i * rectSize) + y, rectSize, rectSize);
    }
}
            };
            background(0,0,0,0);
            marioGfx(0,0,8);
        },
        width:200,
        height:200},//86 star rod
    {
        draw: function() {
            imageCode("kirby",[
        "         666",
        "        6876",
        "  666  67876",
        " 68876678886",
        " 67888788886",
        "  68888888876",
        "  6788888888766",
        "   6788888888876",
        "  67888888888766",
        " 6688888888766",
        " 67888888886",
        "678887888886",
        "687766788886",
        " 666  667886",
        "        6776",
        "         66"
        ]);
            
        },
        width:200,
        height:200},//87 star rod star
                    //zelda stage
    {
        draw: function() {
            imageCode("zelda_stage",[
                "2212211222122112",
                "2222122222221222",
                "2112221121122211",
                "1222222212222222",
                "2211211222112112",
                "2222122222221222",
                "2112222221122222",
                "1222221112222211",
                "2212211222122112",
                "2222122222221222",
                "2112221121122211",
                "1222222212222222",
                "2211211222112112",
                "2222122222221222",
                "2112222221122222",
                "1222221112222211"
                ]);
        },
        width:160,
        height:160},//88 //dirty dirt
    {
        draw: function() {
            imageCode("zelda_stage",[
                "1333333333333311",
                "3343443333333311",
                "3444444444444141",
                "3444444444444411",
                "3444444444444441",
                "3441444114414141",
                "1414414441441411",
                "1111111111111111",
                "3333331113333333",
                "4444441133434434",
                "4444414134444444",
                "4444441134444444",
                "4444444134444444",
                "1441414134414441",
                "4144141114144144",
                "1111111111111111",
                ]);
        },
        width:160,
        height:160},//89 //bricky bricks
    {
        draw: function() {
            imageCode("zelda_stage",[
                " 33333333333331 ",
                "3343443333333311",
                "3444444444444141",
                "3444444444444411",
                "3444444444444441",
                "3441444114414141",
                "1414414441441411",
                " 11111111111111"
                ]);
        },
        width:160,
        height:160},//90 //blocky block
    {
        draw: function() {
            imageCode("zelda_stage",[
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                "3434431431144111",
                ]);
        },
        width:160,
        height:160},//91 //pillary pillar
    {
        draw: function() {
            imageCode("zelda_stage",[
                "3333133333313311",
                "3444144444414411",
                "3444144444414411",
                "3411111441111111",
                "3411331111331111",
                " 41344411344411 ",
                " 41344411344411 ",
                " 11144111144111 ",
                " 14111111111111 ",
                " 14133333333111 ",
                "  134444444441  ",
                " 13431111113441 ",
                "1341331111331411",
                "1444444444444411",
                "1444444444444411",
                " 11111111111111 "
                ]);
        },
        width:160,
        height:160},//92 //facey face
    {
        draw: function() {
            imageCode("zelda_stage",[
                "",
                "",
                "         33",
                "      333333  3",
                "    333333333333  34",
                "  33333333333333   34",
                " 3343333333333333",
                "3333333433333333434  3",
                "333333433333333434434",
                "3343333443333333 344 34",
                " 3344344333333433334333",
                "  344434333344433444444",
                "    4444434443443434 4",
                "     344444434434344",
                "       344  444444   4",
                "          4  44   4",
                ]);
        },
        width:320,
        height:160},//93 //cloudy cloud
                    //ness stage
    {
        draw: function() {
            imageCode("ness_stage",[
                "2222222222222221221",
                "222222222222221221",
                "22222222222221221",
                "2222222222221221",
                "2222222222212212",
                "2222222222122122",
                "2222222221221222",
                "2222222212212222",
                "2222222122122222",
                "2222221221222222",
                "2222212212222222",
                "2222122122222222",
                "2221221222222222",
                "2212212222222222",
                "2122122222222222",
                "1221222222222222",
                "221",
                "21",
                "1"
                ]);
        },
        width:320,
        height:320},//94 //house edge
    {
        draw: function() {
            imageCode("ness_stage",[
                " 11111111111",
                "1144444444441",
                "1414444444441",
                "1414444444441",
                "1414444444441",
                "14111444444411",
                "141441111111441",
                "1414111444414111",
                "1441141444441141",
                "1444111111111111",
                " 144144444444441",
                "  14144444444441",
                "   111111111111",
                "",
                "",
                ""
                ]);
        },
        width:160,
        height:160},//95 //chair
    {
        draw: function() {
            imageCode("ness_stage",[
                "11",
                "11",
                "111111",
                "112211",
                "1221711111",
                "1217712211",
                "1177122171111",
                "1771221771221",
                "1712217712211",
                "1122177122171",
                "1221771221771",
                "121771221771",
                "11771221771",
                "1771221771",
                "171221771",
                "11221771",
                "1221771",
                "121771",
                "11771",
                "1771",
                "171",
                "11",
                "1"
                ]);
        },
        width:320,
        height:320},//96 //house edge
    {
        draw: function() {
            imageCode("ness_stage",[
                "      1111",
                "   1118888111",
                " 11888888888811",
                "1888888888888881",
                "1118888888888111",
                "1841118888111841",
                "1848841111484841",
                "1848848884484841",
                "1848848884484841",
                "1848848884484841",
                " 11884888448411",
                "   1118884111",
                "      1111"
                ]);
        },
        width:160,
        height:160},//97 //table
                    //sonic
    {
        draw: function() {
            imageCode("sonic",[
		"       222222222", 
		"     3344444422422",
		"    344444443223442",
		"      33324432534442",
		"       33332456434443",
		"     3324442444422443333",
		"    324444444422424443443",
		"   324444444427724444146",
		"   22222334447887444433",
		"  32221324442888824443",
		"  323132444aa888934423",
		"  33  3444265a8818223",
		"  3  3242326556898337",
		"     322211a6a56aaa7",
		"     323aaa1a6555611",
		"     336555221a66aa 11",
		"    1165aa2246aa   188111",
		"   18811 32455166a18788781",
		"  1777881 24551a6678778787",
		" 18887771324a6  aa188177781",
		"18888881333423     18111771",
		"17888881  34333     771881",
		" 1777881 343 223       11",
		"  17771 324  123",
		"    1111233 11231",
		"     17111  17777",
		"    178871   1771",
		"   1cc771   1cc77cc",
		"  1c78881  1cb77bbbcc",
		"  1d7bbbc1 1cc77bbbbbc",
		"  1dcbbbb1 17777777771",
		"  11788881 11111111111",
		"   111111"
		]);
        },
        width:200,
        height:200},//98 //idle
    {
        draw: function() {
            imageCode("sonic",[
		"   33222222  32",
		" 322444444422342",
		"3444444444443454333333",
		" 3222222224424653434443",
		"   3333344444244434243",
		"    33444444242242442",
		"   324444444427724443",
		"  3244444444478874443",
		" 32444423244288882443",
		" 32221334444288892423",
		"322313244444aa881823",
		"333 3244444a55689833",
		"3   344422265aa6aa611",
		"   322223111655556a",
		"   322a6552211aaa",
		"   33a55a4266a8111",
		"   3a5777465a778171",
		"    618887551178787",
		"    1877887a18177871",
		"   18887781318111771",
		"   187887712 771771",
		"   1877817713   11",
		"    7871117123",
		"     1133   231",
		"    1131   11171",
		"   17111  177771",
		"  178871   17771",
		" 1cc771   1ccc7771",
		" c88881   ccc77ccc11",
		"1dd7bbb1 1ccc77ccccc1",
		"17dcbbbb1177777777771",
		"111788881111111111111",
		"  111111"
		]);
        },
        width:200,
        height:200},//99 //idle 2
    {
        draw: function() {
            imageCode("sonic",[
		"        32222222",
		"         3444444222",
		"          32444444432",
		"       333333244444343   33",
		"     322444423244432543 343",
		"    34444444444244226533443",
		"      322244444442444434243",
		"        332244444442242442",
		"          3324444427724243",
		"        311133244478874243",
		"      33222244444288882443",
		"     322244444444288892423",
		"      33224444444aa881823",
		"     11111112244a55689833",
		"   117776661113265aa6aa611777",
		"  1771776aaa661116aa556a788881",
		"  17117771   332411aaa17788887",
		"   1771771 32424561   188788881",
		"   177771 344444a556aaa78788771",
		"    1771   3424461a555678717771",
		"     11     33446a 1aaa111 111",
		"    11    332444a",
		"   18b1    3342233",
		"  18bbb1111 34332423 11     11",
		"  78dbb7881324   342171   11cc1",
		" 18cdbc8812243    3177111cccc71",
		" 78d88c781333     1777c77ccc71",
		"18b781 171         17cc77dc71",
		"18bb1   1           1ccc7771",
		"18bc7               1cc7711",
		"17c1                17711",
		" 11                 1111"
		]);
        },
        width:200,
        height:200},//100 //walk
    {
        draw: function() {
            imageCode("sonic",[
		"         2222222",
		"       22444444422 23",
		"      344444444444343",
		"        3332444443453",
		"      3322222244225633333",
		"     324444444424444342443",
		"    324444444444422424423",
		"   333332222444427724243",
		"   3    1133244478874243",
		"       32244444288882443",
		"      322444444288892423",
		"     3224444444aa881823",
		"     322113244a55689833",
		"     311  1132656a6aa611",
		"     3     31116a6556a",
		"          3322211aaa",
		"         326546a",
		"        3265a45a1111",
		"         a5a465177771",
		"         a544117711771",
		"        3a651877888171",
		"          a1878888881",
		"           1778888871",
		"         11117778877",
		"         1812117881",
		"        1788131",
		"      1cbc7881",
		"     1bbbbb1181",
		"     18bd7887711",
		"      18cd7881c11",
		"       188bbbb1cc1",
		"        1188bbb1771",
		"         111888111",
		"            111"
		]);
        },
        width:200,
        height:200},//101 //walk 2
    {
        draw: function() {
            imageCode("sonic",[
		"         2222222",
		"       34444444422  23",
		"        32224444442343",
		"         3322244443453",
		"       33333322442256333333",
		"     3224444444424444342443",
		"   34444444444444422424423",
		"    332222444444427724243",
		"      3311133244478874243",
		"        33244444288882443",
		"       324444444288892423",
		"      3244444444aa881823",
		"     3113322244a55689833",
		"         11113265a56aa611",
		"          aaa111655556a",
		"       a6555562211aaa",
		"    177556aaaa46a     1777",
		"   17787aa332465a    777881",
		"  1788881  344551a  7777881",
		"  7888881 33445616a177817881",
		"  7888881332446a1a6177881781",
		"  1777881  3343   aa71771771",
		"   11771c1111343    1177 11",
		"    711cc77711243",
		"   1777cc7712334311",
		"  177777c7713111781",
		" 17ccc771171 188881",
		"17ccc17   1   1778111",
		"1cc111       11cbc8877cc",
		"111          1cbbdd7bbbb7",
		"             1bbdccdbb881",
		"             177888888111",
		"             111111111"
		]);
        },
        width:200,
        height:200},//102 //walk 3
    {
        draw: function() {
            imageCode("sonic",[
		"        3222222",
		"      34444443222",
		"     3222244434343",
		"        3332435434333333",
		"      322244236534434463",
		"     322444424444344363",
		"    3224444444224244243",
		"   3224444444277243442",
		"   3223112444788742443",
		"   3311324442888824427 1777",
		"   3  32444428888344381778877",
		"     3244444aa889834987777881",
		"     172222a6568183817717111",
		"    1787311a5aa566a1a77177881",
		"   187871aa1a55555511178171781",
		"  187177655221a666a   1817711",
		" 17717715a24556a       1 171",
		" 7817778134455a           1",
		"187111781244661",
		" 11   188124423",
		"       111334143",
		"           124143",
		"       1117114123",
		"      17c1713313",
		"      1711881171",
		"      11bc78817",
		"      18bbc717",
		"      18bdbb1",
		"      18dcd87",
		"       18cd87",
		"       18dbbc",
		"       18bbc",
		"       18bbc",
		"       18bb1",
		"        18b1",
		"         11"
		]);
        },
        width:200,
        height:200},//103 //jump
    {
        draw: function() {
            imageCode("sonic",[
		"    33222222  32",
		"  322444444422342    33",
		" 3444444444443454333343",
		"  322222222442465343443",
		"    3333344444244434243",
		"     33444444242242442",
		"    324444444427724443",
		"   3244444444478874443",
		"  32444423117771882443",
		"  32221311888888192423",
		" 32231318788888881823",
		" 333 3a18778888871833",
		" 3   3a5187778877aa611",
		"    322a51177881556a",
		"    3223a561111aaa77",
		"    333  a5245a777881",
		"    3    32465a777887",
		"         3446a77817881",
		"        32444377881781",
		"       333443233771771",
		"         343332177 11",
		"        243  322",
		"     11323    323",
		" 11c18123     3231",
		"18bc78811    17771",
		"18bbc7881    177711",
		"18dbbc17     1ccc777711",
		" 7cd887     1ccc777cccc7",
		" 18d87      1ccc77ccc771",
		" 18bn1      17777777711",
		" 18bbb1     111111111",
		"  1111"
		]);
        },
        width:200,
        height:200},//104 //nair 1
    {
        draw: function() {
            imageCode("sonic",[
		"          3322222   3",
		"        32444444422342",
		"       3244444444443442",
		"         32222444442443",
		"          33222224444432",
		"        33113313222444442",
		"      3221322122244444244",
		"     322134412244444427443",
		"    3221344132444444428243",
		"   32213244324444424428143",
		"  322212443244442344428923",
		"   33322423244233444aa8123",
		"     32222342312444a55693      11771",
		"     32233123124442a555611  117788881",
		"     3231   124442336aaa66a18788888881",
		"     33    332442316655555518788888871",
		"          34324333aaaa66aaa1787888887",
		"           3333444371       111177881",
		"            32444371          177881",
		"           3224443             1111",
		"          3322441",
		"       11    34213",
		"   1111881333421223",
		"  1778bc781222  143",
		"  1778bbc8133   1431",
		"  1778dbc71    17771",
		"  1778cd11     1771",
		" 1778dd1      1c77711",
		"17778b1      1cc77ccc11",
		"1778bc      1cc77cccccc1",
		"1778bb1     177777777777",
		"1777881     111111111111",
		" 11111"
		]);
        },
        width:200,
        height:200},//105 //nair 2
    {
        draw: function() {
            imageCode("sonic",[
		"   2322222223    32",
		"  32444444343223342",
		"  24444443453444343",
		" 333333243562344423",
		"   3324442244424442",
		"  324444424422424443",
		"  244444444277244443",
		" 3444444444788724423",
		" 2222132442888874423",
		"3223132444288889343",
		"323 3244442a7881723",
		"33 3244444a5568988a",
		"3  3244422655a6aa611",
		"   32423111655556a7",
		"   32171aaa21aaa771",
		"   3178755646a7771",
		"   18787a4446a111",
		"  18717712446342",
		"  771771 3423424",
		" 1817778124442343",
		" 771117813333 34311",
		"181   1881322332781  cccc",
		" 1     111 3218888177bbbb1",
		"          1321788cc88bbb87",
		"         17711ccbbddbb787",
		"         177cccb6d6c8887",
		"   b      bbbb6ddd8888777",
		"    bbbccccbbbb788877887",
		"     cbbbbbbbbbb7778877",
		"       ccbbbbbc7788777",
		"    7     1777888777",
		"      778888887777",
		"         777777"
		]);
        },
        width:200,
        height:200},//106 //fair 1
    {
        draw: function() {
            imageCode("sonic",[
		"                       32",
		"           332222222  242 1",
		"         3244324444433462181 1",
		"        32444342444442363781781",
		"       322222354333244423817881",
		"         333436524442442238881",
		"         32443424422424443771",
		"        32444444427724442371",
		"       32444444447887244737811 17",
		"      322222244428888342877888cb87",
		"      322213444428888923911118cbb81",
		"      7231344444278881731    1cbb781",
		"     787 1244444aa668988a     cbbb81",
		"  11 787 324223a655556aa11    78bb81",
		" 1881181 32221116aaa556a      78dc81",
		"  1881881323aaaa1aaaaa      111cdc81",
		"  1188781aa555562266a       188cbdd81",
		" 1887778165aa 344465a     333788bbb81",
		"1871777881a   34244563 332442288cbb81",
		"1118711181      3244332442223387c1171",
		"  181  1881      32444233     11",
		"  181   11       32333",
		"   1            33323",
		"                   321",
		"                 13223",
		"                177113",
		"                177771",
		"               1cc771",
		"              1cccc771",
		"             1cccc777c11",
		"             1777777cccc1",
		"              11117777777",
		"                  1111111"
		    ]);
        },
        width:200,
        height:200},//107 //fair 2
    {
        draw: function() {
            imageCode("sonic",[
		"                    77777777",
		"                7777788888877777",
		"              77788886666dd8888777",
		"            778886666668888d66888877",
		"          7788d6bbb8888888888866888877",
		"         788d6bbb886668888d6b8886688887",
		"        7886bbb6bbb88888888886b88b6d8887",
		"       788bbbccbb6888     778886b8bbd8887",
		"      788bbbccbc88    33333377887bbbb68787",
		"     788bbbcbcc8    3222224442178dbbbb68787",
		"    788bbbbbcc    2      32244437ddbbbb68 8",
		"    786b6bbc7              3243 1c66bcbb88 8",
		"   78db6bbc7               243  111c6bcbb8",
		"   78668bc7               243 177771 b cb 8",
		"  78d686b7  8            343 17777881 b c",
		"  78d886d7 8            343  17711781",
		" 77888887 88     11    323  a177181887 b",
		" 78888 87 8    11881  323  a6677188787",
		" 78788 8 8    177887 3421 a6a aa67877",
		" 8878 88 8   17788881244a 6a 656a3333",
		"78778 888    178888834445a6a655a834442333",
		"7877  8 8     1888878124651a6a691834442443",
		"78 7  8 8      178781124466aaa68992244423",
		"78 7            11815a22444aa56888874243",
		"78             3423a65aa653155a888874343",
		"77          111423  a6555a13aa22887243333",
		"77          187111    aaa 322444222426542",
		"77          188881       322444444424543",
		" 7         177781       1324444444444432",
		" 7        78cbbc       13244442244444342",
		" 77      788ddbb1    1322222332444444442",
		" 77    ccbbdccdbc1    333311324444424442",
		"  7   cbbb78888771        3224444234442",
		"  7   78888711111        32244443324442",
		"       1111             32222233 34442",
		"   7                   3333333  34443",
		"                                3233",
		"                               333"
		]);
        },
        width:200,
        height:200},//108 //uair
    {
        draw: function() {
            imageCode("sonic",[
		"                     77777777",
		"                         77777777",
		"                7c         7777d777",
		"               18bc       7777777ddd7",
		"               18bc         777777d88d7",
		"               18bb7         77777b6d887",
		"               187b87      77777777bbd887",
		"       7        78d881   77777788877bb6887",
		"      7         18cdc711      777886bbbb887",
		"     7          18cdb7881        7786bbbb887",
		"    77 8        18dbb78733         786  bb887",
		"   7778         17bbc881222          86  b 87",
		"   778          17c111811143       7  d   b 87",
		"  7777           17871117143        7  d     7",
		"  7 7            7877817714         77     b  7",
		" 77              7878877143          77       7",
		" 7             1a1888778143          777  11",
		" 7            33a6187788742233       78771c71  7",
		"          3   32165188874422222233333788cbb71  7",
		"7         33  32336577746513333444444788bbb71",
		"7         323 32233a534651a6618833333887bbc71",
		"7         322312422311461  a1877887 1887c8871",
		"          322212442211aaa   1887117 181188777",
		"          3242134442a5aa66   188711     78c771",
		"          3244234444a55aa56  1777181     7cc71",
		"           3444224442a66655a 1887781      cc71",
		"        3  34444244428889a6a  17871       1c71",
		"        333 34444442888918a11   11         17",
		"        3243324444428889833",
		"         344234444427882343",
		"         344442444242772443",
		"          34444444424444443",
		"           244443256332442",
		"            22444345344423",
		"              222232333243",
		"                   23  343",
		"                        3"
		]);
        },
        width:200,
        height:200},//109 //uair
    {
        draw: function() {
            imageCode("sonic",[
		"                 32",
		"     332222222  342",
		"   7774324444433462",
		"  78881342444442363",
		" 188887354333244423",
		" 1888871652444244223",
		" 1888881424422424443",
		" 1788871144277244423",
		" 3177778144788724473",
		"32211881a4288883428",
		"322213365a288888239",
		"3231344a5a278889731 11",
		"33 12444651a668188a18871",
		"3  32422a5155556aa1188877",
		"   32223a5a1aa556a78888887",
		"   32311a5a1aaaa 177788887",
		"   331   a1661    11778887",
		"   3     3a6553   7 11771",
		"        24365543   7  11",
		"        3421aa442   8",
		"         341122442  78",
		"         1788133343  78",
		"         187711  343  78",
		"          1cbbb1  343 7887",
		"          cbbb881  243 7587",
		"          cd78771  3223 6587",
		"          187771 7  3237 6587",
		"           1111   7 3328166587",
		"                   b18887b65587",
		"                    b177b5858687",
		"                    7bbbb788b8687",
		"                     7b888885b8887",
		"                      cb88658bb878",
		"                       cbbb6c8b7878",
		"                        cbbbcc6b 8 8",
		"                         cbbbc bb   8",
		"                          b bbc b",
		"                           b bbb b",
		"                            b cbb",
		"                             b cb",
		"                                 b"
		]);
        },
        width:200,
        height:200},//110 //dair
    {
        draw: function() {
            imageCode("sonic",[
		"              3",
		"               3  3",
		"        22222  23",
		"         222222243 3",
		"      222244442242333",
		"    22224887444444233",
		"   2224488877444444233",
		" 2  244788877444444233",
		"   2447777774444444423 3",
		"  2427747744444444442333",
		" 22247744444444444442233",
		"2  247444444444444742233",
		"   247444444444444742233",
		"  2244444444444447742c3",
		"  2344444444444447722c3333",
		"  234444444444447742c3c3",
		"  33344444444447742ccc3",
		"  3 34444444474442ccc3  3",
		"    3374444444422cbcc33",
		"    3322d744422bbbcc13",
		"     33227ddd666bc113",
		"     33323cbbbcc3113",
		"      3 33333cccc",
		"         33  33333",
		"       3  3",
		"           3"
		]);
        },
        width:200,
        height:200},//111 //ball 1
    {
        draw: function() {
            imageCode("sonic",[
		    "",
		    "           2",
		    "            23     3",
		    "        22222223",
		    "     2224444444423  3",
		    "    224444774444443 3",
		    "  2   2448887444444323",
		    "     24488887444444223",
		    "    244788874444444423",
		    "    2447887444444444233",
		    "   24444774444444444233",
		    "   24444444444444444223",
		    "  224444444444444474223 3",
		    "  2244444444444447722233",
		    " 2 244444444444477422233",
		    "   37444444447777722223",
		    "   37747777777777222c23",
		    "   378744777777433ccc3",
		    "    778874444433cccc13",
		    "    377888777bbbbcc1",
		    "    37 3c66666bccc133  3",
		    "     3  33cccccc113333",
		    "          33331133",
		    "      3     33",
		    "              3"
		]);
        },
        width:200,
        height:200},//112 //ball 2
    {
        draw: function() {
            imageCode("sonic",[
		    '        22222',
		    '    222222222222',
		    '  3333222223322222    3',
		    '    3333322353242222 33',
		    '       3333655324422233',
		    '        323655524442223',
		    '       2223662244444222',
		    '    2222222222444744222',
		    '  2222222444444333244222',
		    ' 22222222247423378742227',
		    '233333332224223788873228',
		    '333333333322223788871318',
		    '     3333322222788871818',
		    '       33332222788887878',
		    '      2233332655788886711',
		    '     2222333658555885511',
		    '    2223333365565555556',
		    '   2233333333665655566',
		    '   23     3333366666',
		    ]);
        },
        width:200,
        height:200},//113 //HEDD
                    //outer wall stage
    {
        draw: function() {
            imageCode("quote_stage",[
        'qqqqtqqqqqqttqtq',
        'rrrrrrrrrrrrrrrr',
        'rrreerrrreereerr',
        'wwwwttwwwttwwwww',
        '   wwtwwwttww',
        '    wwtwttww',
        '     ww  qw',
        '     ww  qw',
        '     wwqqww',
        '    wwwwwwtw',
        '   wttwwwwttw',
        'wwwtttwwwtttttww',
        'ttwwwwtwwwwwwwww',
        'qqqtttqqtqqqtqtq',
        'reerrrrrerrerrrr'
            ]);
        },
        width:160,
        height:160},//114 //smol ground
    {
        draw: function() {
            imageCode("quote_stage",[
        "qqqqqqqqqqqqqqqqqqqqwqqqqqqqqqqw",
        "qwwwwwwwwwwwwwwwwwwwerewwwwwwwwr",
        "qwqwwwwwwwwwwwwwwwwwwerewwwwwqwr",
        "qwwrrrrrrrrrrrrrrrrrrrrrrrrrrwwr",
        "qwwreeeeeewwwwwwwwweeweerrwqqwwr",
        "qwwreeeewqqqttwwwwwweettwweqqwwr",
        "qwwrwewqqqqqqwwwwwwtwetwwwwtqwwr",
        'qwwrwetttttqqwwwwtttwetwwwwetwwr',
        'qwwrwettttttqtwwtttttewwwwweewwr',
        'qwwrettttttwwtwwwwwwwewwwweeewwr',
        'qwwretqqttwwwttwwwwweeewteettwwr',
        'qwwrewttwwwtwwttttwweeewqqttwwwr',
        'qwwrewttwwqqwwttttteeewwqqqwwwwr',
        'qwwrewwtwqqqwwwttteeeewwqqwwwwwr',
        'qwwrewweeeetwwwtwewttttttwwwwwwr',
        'qwwrewwwewweewweewtqttwwwtwwwwwr',
        'qwwrewwweqqqtweqqqqqqwwwwttwwwwr',
        'qwwrewwwtqqttttqtqqqtwwwwwttwwwr',
        'qwwrwwwwtttwwwetttttwwwwwwweewwr',
        'qwwrtttwwtwwwwettttwwwwwwwwttwwr',
        'qwwrtqtwwtwwwwetttwwwwtwwwwtwwwr',
        'qwwrwwwweewwweetttwwwwtwwwwwwwwr',
        'qwwrwwweeeeeeettwwwwwwttwwweewwr',
        'qwwreeeeewwwttttwwwtwwttttwwewwr',
        'qwwrewwttttttwteetttwwtttttetwwr',
        'qwwrwtttttwwtttweettwwtttteqqwwr',
        'qwwrewwqqwwqqtwwwwwwwwtttweqwwwr',
        'qwwrewqqwwwqttwwwweeeeeeweetwwwr',
        'qwwreeqqwwettwwwwwwewettttttwwwr',
        'qwqwwwwwwwwwwwwwwwwwwerwwwwwwqwr',
        'qwwwwwwwwwwwwwwwwwwwerwwwwwwwwwr',
        'wrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr'
        ]);
        },
        width:320,
        height:320},//115 //big ground
    {
        draw: function() {
            imageCode("quote_stage",['',
        '',
        '',
        'tt',
        'tttt',
        'twt t',
        'twt t wttt  t',
        'wwtttttwwwtttttw',
        'wwtwwtwwwwtwwtww',
        'www w   w  ww',
        'www w',
        'wwww',
        'ww']);
        },
        width:160,
        height:160},//116 //chain end
    {
        draw: function() {
            imageCode("quote_stage",[
            '',
            '',
            '',
            '',
            '',
            '',
            '  t   wttt  t',
            'wttttttwwwtttttw',
            'wwtwwtwwwwtwwtww',
            '    w   w  ww'
            ]);
        },
        width:160,
        height:160},//117 //chain link
    {
        draw: function() {
            imageCode("quote_stage",[
            "  yqqqqqqqqqru",
            ' yyqwwwwwwwwruu',
            'yyyqwewwwwewruuu',
            'qqqqwwwwwwwwwqqq',
            'qwwweeeeeewwwwwr',
            'qweweeeewqqqwewr',
            'qwwwwewqqqqqwwwr',
            'qwwwwetttttqwwwr',
            'qwwwwettttttwwwr',
            'qwwwettttttwwwwr',
            'qwewetqqttwwwewr',
            'qwwwewttwwwqwwwr',
            'rrrwwwwwwwwwrrrr',
            'uuuqwewwwwewruuu',
            ' uuqwwwwwwwwruu',
            '  uqrrrrrrrrru'
        ]);
        },
        width:160,
        height:160},//118 //floating-y block
                    //link
    {
        draw: function() {
            imageCode("link",[
        '    111111                             ',
		'   1551555111                          ',
		'  155121553331                         ',
		' 1515121533331                         ',
		' 111512133221 111                      ',
		'   151223242111a1                      ',
		'    13223242221a1                      ',
		'   113322222211a1                      ',
		'    113222211 1a1                      ',
		'    111122221 1a1                      ',
		'   116612111  1a1                      ',
		'   1b1661161  1a1                      ',
		'   1bb16616111111                      ',
		'  1bbbb1666188881                      ',
		'  1bbb16661888881                      ',
		' 1bbb166618888811                      ',
		' 1bbb1111888811a1                      ',
		'  1b122218811  1                       ',
		'   122221811                            ',
		'   122221161                           ',
		'    122116661                           ',
		'   1111111111                           ',
		'    199911991',
		'    1999199991',
		'    19991199991',
		'    1191  19111',
		'   17711   1771',
		'   17771   17771',
		'  17771    17771',
		'  1771     17771',
		'  11771    177771',
		'    1111   111111',
                ]);
            
        },
        width:200,
        height:200},//119 //idle 
    {
        draw: function() {
            imageCode("link",[
        '    111111                             ',
		'   1551555111                          ',
		'  155121553331                         ',
		' 1515121533331                         ',
		' 111512133221 111                      ',
		'   151223242111a1                      ',
		'    13223242221a1                      ',
		'   113322222211a1                      ',
		'    113222211 1a1                      ',
		'    111122221 1a1                      ',
		'   116612111  1a1                      ',
		'   1b1661161  1a1                      ',
		'   1bb16616111111                      ',
		'  1bbbb1666188881                      ',
		'  1bbb16661888881                      ',
		' 1bbb166618888811                      ',
		' 1bbb1111888811a1                      ',
		'  1b122218811  1                       ',
		'   122221811                            ',
		'   1222211611                           ',
		'    122111191                           ',
		'   11111199991',
		'    19991199991',
		'    19991 19111',
		'    19991  1771',
		'    1191   1771',
		'   17711   1771',
		'   17771   177711',
		'  17771    177111',
		'  1771     111',
		'  11771',
		'    1111'
                ]);
            
        },
        width:200,
        height:200},//120 //walk 1
    {
        draw: function() {
            imageCode("link",[
        '',
        '     111111                             ',
		'    1551555111                          ',
		'   155121553331                         ',
		'  1515121533331                         ',
		'  111512133221111                       ',
		'    15122324211a1                      ',
		'     132232422211                      ',
		'    11332222221a1                      ',
		'     1132222111a1                      ',
		'     1111222211a1                      ',
		'    116612111 1a1',
		'    1b1661161 1a1',
		'    1bb1661611111',
		'   1bbbb166618881',
		'   1bbb1666188881',
		'  1bbb16661888811',
		'  1bb1111188811a1',
		'   1122218881 1a1',
		'   122221811   1',
		'  1122221161 ',
		'  1612216111 ',
		'   1111111911',
		'   1999119991',
		'  19991 19991',
		' 171991  1991',
		' 17771   1111',
		'17771    1771',
		'1771     1771',
		'1771     1771',
		' 1771    17771 ',
		'  111    111111'
		]);
            
        },
        width:200,
        height:200},//121 //walk 2
    {
        draw: function() {
            imageCode("link",[
        '    111111                             ',
		'   1551555111                          ',
		'  155121553331                         ',
		' 1515121533331                         ',
		' 111512133221 111                      ',
		'   151223242111a1                      ',
		'    13223242221a1                      ',
		'   113322222211a1                      ',
		'    113222211 1a1                      ',
		'    111122221 1a1                      ',
		'   116612111  1a1                      ',
		'   1b1661161  1a1                      ',
		'   1bb16616111111                      ',
		'  1bbbb1666188881                      ',
		'  1bbb16661888881                      ',
		' 1bbb166618888811                      ',
		' 1bbb1111888811a1                      ',
		'  1b122218811  1                       ',
		'   122221811                            ',
		'   1222211611                          ',
		'    12211111                            ',
		'    111199191                           ',
		'      1999191',
		'      1999191',
		'       199191',
		'       11111',
		'      17771',
		'      177111',
		'     1777111',
		'     17771',
		'     177771',
		'      11111'
                ]);
            
        },
        width:200,
        height:200},//122 //walk 3
    {
        draw: function() {
            imageCode("link",[
        '',
        '',
        '',
        '',
        '',
        '     111111                             ',
		'    1551555111                          ',
		'   155121553331                         ',
		'  1515121533331                         ',
		'  111512133221                       ',
		'    15122324211                      ',
		'     13223242221                     ',
		'    11332222221                      ',
		'     113222211                       ',
		'   16661122221                       ',
		'  16bbb612111',
		' 16bbbb6611  111',
		' 1bbbbbb61   111',
		'16bbbbb661 118881',
		'16bbbb661 1888881',
		'1bbb111161888881',
		'1bb1222218888111',
		'16b12222188811a1',
		'16611222181111a1',
		'11191111111111a1',
		'   19991119911a1',
		'  119991 19991a1',
		'  17191   1111a1',
		' 117771   177711',
		' 17771    1771',
		' 177771  177771',
		'  11111  1111111'
            ]);
            
        },
        width:200,
        height:200},//123 //crouch/fair 1
    {
        draw: function() {
            imageCode("link",[
        '',
        '',
        '',
        '',
        '',
        '',
        '           111111                             ',
		'          1551555111                          ',
		'         155121553331                         ',
		'        1515121533331                         ',
		'        111512133221                       ',
		'          15122324211                      ',
		'           13223242221                     ',
		'          11332222221                      ',
		'           113322211                       ',
		'         11666112221                       ',
		'        1666111111 11',
		'       16661bbbb1  1a1',
		'      166661bbbbb111a1 1',
		'      16666611bbbbb111 1',
		'     1116666661bbbbb2211111111',
		'     161166661111bb222218888881',
		'    1166111611 1a111222188888881',
		'    166666611111a1 111111111111',
		'     1116666611a1      1',
		'      1911111111',
		'      199911199111',
		'    111999111117771',
		' 111719991    17771',
		'177777111      17771',
		'1777111        177771',
		' 1111           111111'
            ]);
            
        },
        width:200,
        height:200},//124 //fair 2
    {
        draw: function() {
            imageCode("link",[
        '         111',
        '        18811111                             ',
		'       188811555111                          ',
		'       1888121553331                         ',
		'      18888121533331                         ',
		'      1888112133221                       ',
		'    1 18811122324211  11         ',
		'     1881 112232422211aa1          ',
		'    1111 111122222211aaa1              ',
		'    12211  11222211 1aaa1              ',
		'    1221  166122221  1aaa1             ',
		'    121  1bb6121116111aaa1',
		'     1b11bbb6611666bb21aa1',
		'     1bbbbbb661166bbbb1aa1',
		'      1bb11b666666bbbb1aaa1',
		'       11  16666666b11 1aa1',
		'            16666661   1aa1',
		'            16666661    1a1',
		'            116666111    1',
		'             11111161',
		'             166666611',
		'            1666611161',
		'            1111111111',
		'            1199111991',
		'            1991  1991',
		'            1991  19991',
		'            1911   1991',
		'             1771  17771',
		'             1771   177711',
		'             17771   177771',
		'            177771    17771',
		'            111111    1111'
        ]);
            
        },
        width:200,
        height:200},//125 //nair 1
    {
        draw: function() {
            imageCode("link",[
        '',
        '',
        '          111111                             ',
		'         1551555111                          ',
		'        155121553331                         ',
		'       1515121533331                         ',
		'       111512133221 11                      ',
		'         15122324211a1                      ',
		'        11132232422211                      ',
		'         11332222211a11                     ',
		'         1611111111111111111111      ',
		'        161bbbbbbb12221888888881         ',
		'       1661bbbbbb11222188888881',
		'       1666111111a112211111111',
		'      1666666661a1 1111',
		'      166666661a1',
		'     166666661a1',
		'     1666666611',
		'    161116661',
		'    16666111',
		'   1666666661',
		'   16666666661',
		'    11111666661',
		'    199111111111',
		'    199991199991',
		'  1199991  19991',
		' 1771991    1111',
		'1777711    17771',
		'177711     1771 ',
		'1771      17771',
		'171       177771',
		' 111      111111'
        ]);
            
        },
        width:200,
        height:200},//126 //nair 2
    {
        draw: function() {
            imageCode("link",[
        '',
        '',
        '       1',
        '      151',
        '     15551',
        '    1555551',
        '    15555551',
        '  1155555551',
        '  11555555551',
        '  12335555531',
        '  12333333331',
        '  12333333331',
        '   11223333361',
        '  1612223321bb1',
        ' 166612222161b1',
        ' 16bb6112161bb1',
        ' 11bb6661222b1',
        '  1bb66612221',
        '  1bbb61122211',
        '  1bbbb22121991',
        ' 1611bb22219911',
        ' 16661222211171',
        ' 111161222 1771',
        ' 19911111111771',
        '199991 188117771',
        '199991 188117711',
        '11991  1881111',
        '1711   1881',
        '111    1881',
        '       1881',
        '        181',
        '         1'
            ]);
            
        },
        width:200,
        height:200},//127 //dair
    {
        draw: function() {
            imageCode("link",[
        '            81',
        '            881',
        '            881',
        '            881',
        '      11    881',
        '   111331   881',
        '  155131    881',
        ' 15551331   8811',
        '1555133221 1111',
        '11151224221 1221',
        '1221112222112221',
        '1122212221bb2221',
        '151222221bbb121',
        '15112211bbb1',
        '11 111bbbb1',
        '   16bbbb111',
        '  166bbbb6161',
        '  166bbbb6161',
        '  1666bb611191',
        '  1666666619991',
        '   166666119991',
        '   166661519911',
        '   166115199171',
        '    11661911771',
        '   1666611 17771',
        '   166661  17771',
        '11 16611   17771',
        '17111191   1111',
        '17719991',
        '17771991',
        '11777191',
        '1 11111'
            ]);
            
        },
        width:200,
        height:200},//128 //up air
    {
        draw: function() {
            imageCode("link",[
        '',
        '',
        '     111111',
        '    155555511',
        '    1115155551',
        '     1512155551',
        '     3122155551',
        '    33321555551',
        '   1132213333331',
        '  16612222233131',
        ' 1bb661222421 1',
        ' 1bbb6612221',
        '1bbbb661111',
        '1bbb666661',
        '1bbbb11161',
        ' 11bb22111',
        ' 61b22218888881',
        ' 111222188888881',
        '166612211111111',
        '1666611991',
        ' 1661991991',
        ' 1119999191',
        '    1999911',
        '     191111',
        '    171771',
        '   17717771',
        '   17717771',
        '   171 17771',
        '    1  1777771',
        '        177111',
        '         11'
            ]);
            
        },
        width:200,
        height:200},//129 //ouch owie
                    //portal gun
    {
        draw: function() {
            imageCode("sonic",[
		    '    1111111     11',
		    '  118888881    1  1' ,
		    ' 1888888811111111',
		    '18888888817777711',
		    '18888888177711711',
		    ' 1188888111188111',
		    '   111111   11 1  1',
		    '        11111   11'
		    ]);
        },
        width:100,
        height:100},//130 //item
                    //link again
    {
        draw: function() {
            imageCode("link",[
        '       11111',
        '     115577711',
        '    15557333331',
        '   155573333331',
        '  15556333733331',
        '  15556337773731',
        ' 155563322222231',
        ' 157773777722771',
        ' 157223729a72a71',
        '155572277912211',
        '155517777222221',
        '15511667222221',
        '151  16772221',
        '11    111111'
        ]);
            
        },
        width:200,
        height:200},//131 //portait
    {
        draw: function() {
            imageCode("link",[
        '    111111                             ',
		'   1551555111                          ',
		'  155121553331                         ',
		' 1515121533331                         ',
		' 111512133221                       ',
		'   15122324211                      ',
		'    13223242221                      ',
		'   11332222221 dddd                    ',
		'    113222211 e   dd                   ',
		'    111122221e     dd             ',
		'   116612111e      dd               ',
		'  1bbb66116e11111111dd1     ',
		' 1bb1b1666e1bbbbbbb2d21         ',
		'1bbbb1611e61bbbbbbb2d21       ',
		'1bbbbb12216111111111dd1             ',
		'11bbbbb221e1        dd                 ',
		'  111bb2216e        dd                    ',
		'   161111661e      dd                ',
		'   166666661 e     dd              ',
		'   166666661  e   dd              ',
		'    166666661  dddd                 ',
		'   1111111111                           ',
		'    199911991',
		'    1999199991',
		'    19991199991',
		'    1191  19111',
		'   17711   1771',
		'   17771   17771',
		'  17771    17771',
		'  1771     17771',
		'  11771    177771',
		'    1111   111111',
                ]);
            
        },
        width:200,
        height:200},//132 //bow 1
    {
        draw: function() {
            imageCode("link",[
        '    111111                             ',
		'   1551555111                          ',
		'  155121553331                         ',
		' 1515121533331                         ',
		' 111512133221                       ',
		'   15122324211                      ',
		'    13223242221                      ',
		'   11332222221 dddd                    ',
		'    113222211  e  dd                   ',
		'    111122221  e   dd             ',
		'   116612111   e   dd               ',
		'   1b1661161111e1111dd1     ',
		'   1bb166161bbbebbb2d21         ',
		'  1bbbb16661bbbebbb2d21       ',
		'  1bbb166661111e1111dd1             ',
		' 1bbb1666661   e    dd                 ',
		' 1bbb1116661   e    dd            ',
		'  1b12221661   e   dd                ',
		'   122221661   e   dd              ',
		'   122221661   e  dd               ',
		'    122116661  dddd                 ',
		'   1111111111                 ',
		'    199911991 ',
		'    1999199991',
		'    19991199991',
		'    1191  19111',
		'   17711   1771',
		'   17771   17771',
		'  17771    17771',
		'  1771     17771',
		'  11771    177771',
		'    1111   111111',
                ]);
            
        },
        width:200,
        height:200},//133 //bow 2
    {
        draw: function() {
            imageCode("link",[
        
		'5 5        ',
		' 5 5     cc ',
		' ddddddddccc ',
		' 5 5     cc',
		'5 5         ',
                ]);
            
        },
        width:200,
        height:200},//134 //arrow
    {
        draw: function() {
            imageCode("link",[
        '    111111                             ',
		'   1551555111                          ',
		'  155121553331                         ',
		' 1515121533331                         ',
		' 111512133221                       ',
		'   15122324211                      ',
		'    13223242221                      ',
		'   11332222221                     ',
		'    113222211                     ',
		'    111122221           ',
		'   116612111                ',
		'   1b16611611      ',
		'   1bb166161b1        ',
		'  1bbbb16661bb1111  ff',
		'  1bbb166661bbbcff11fff             ',
		' 1bbb1666661bbbfff88ffff  ',
		' 1bbb111666111bfrf11fff',
		'  1b12221661  1111  ff',
		'   122221661 ',
		'   122221661               ',
		'    122116661               ',
		'   1111111111                 ',
		'    199911991 ',
		'    1999199991',
		'    19991199991',
		'    1191  19111',
		'   17711   1771',
		'   17771   17771',
		'  17771    17771',
		'  1771     17771',
		'  11771    177771',
		'    1111   111111',
                ]);
            
        },
        width:200,
        height:200},//135 //hookshot1 
    {
        draw: function() {
            imageCode("link",[
        '    111111                             ',
		'   1551555111                          ',
		'  155121553331                         ',
		' 1515121533331                         ',
		' 111512133221                       ',
		'   15122324211                      ',
		'    13223242221                      ',
		'   11332222221                     ',
		'    113222211                     ',
		'    111122221           ',
		'   116612111                ',
		'   1b16611611      ',
		'   1bb166161b1        ',
		'  1bbbb16661bb1111             ff',
		'  1bbb166661bbbcff1111111111111fff             ',
		' 1bbb1666661bbbfff8f8f8f8f8f8f8ffff  ',
		' 1bbb111666111bfrf1111111111111fff',
		'  1b12221661  1111             ff',
		'   122221661 ',
		'   122221661               ',
		'    122116661               ',
		'   1111111111                 ',
		'    199911991 ',
		'    1999199991',
		'    19991199991',
		'    1191  19111',
		'   17711   1771',
		'   17771   17771',
		'  17771    17771',
		'  1771     17771',
		'  11771    177771',
		'    1111   111111',
                ]);
            
        },
        width:400,
        height:200},//136 //hookshot2 
    {
        draw: function() {
            imageCode("link",[
        '    111111                             ',
		'   1551555111                          ',
		'  155121553331                         ',
		' 1515121533331                         ',
		' 111512133221                       ',
		'   15122324211                      ',
		'    13223242221                      ',
		'   11332222221                     ',
		'    113222211                     ',
		'    111122221           ',
		'   116612111                ',
		'   1b16611611      ',
		'   1bb166161b1        ',
		'  1bbbb16661bb1111                         ff',
		'  1bbb166661bbbcff1111111111111111111111111fff             ',
		' 1bbb1666661bbbfff8f8f8f8f8f8f8f8f8f8f8f8f8ffff  ',
		' 1bbb111666111bfrf1111111111111111111111111fff',
		'  1b12221661  1111                         ff',
		'   122221661 ',
		'   122221661               ',
		'    122116661               ',
		'   1111111111                 ',
		'    199911991 ',
		'    1999199991',
		'    19991199991',
		'    1191  19111',
		'   17711   1771',
		'   17771   17771',
		'  17771    17771',
		'  1771     17771',
		'  11771    177771',
		'    1111   111111',
                ]);
            
        },
        width:400,
        height:200},//137 //hookshot3 
                    //Green Hill Zone
    {
        draw: function() {
            imageCode("sonic_stage",[
		"6666666466646645",
		"6464664566456655",
		"6465465346534635",
		"6465465346534635",
		"6565465346534635",
		"4343343334333435",
		"4343343334333435",
		"5353353335333435",
		' 333 333 333 333',
		' 333 333 333 333',
		' 3 3  3   3   33',
		' 3 3  3   3   3'
		]);
        },
        width:160,
        height:160},//138 //grass
    {
        draw: function() {
            imageCode("sonic_stage",[
		    '               88',
		    '             887788',
		    '        8 8 8 877778',
		    '       87878 878778    88',
		    '     8 87777878778  8 8778',
		    '    88887787887877888887778 88',
		    ' 8 887788778787777778 87778878',
		    '8787877777777777777778777887778',
		    ' 8777777777777777777777778777788',
		    '8787777777777777777778878887788',
		    ' 877777778777777777777788 8778',
		    '  88777788877777777877878  888',
		    '   8787778777877777788 8    8',
		    '  8777878 878777877778',
		    '   878 8   8 878788878',
		    '    8         8 8   8'
		    ]);
        },
        width:320,
        height:160},//139 //cloud
    {
        draw: function() {
            imageCode("sonic_stage",[
		    '                       55555555',
		    '                      4455555555559',
		    '                     44445555599',
		    '                    444444599',
		    '                   46444445',
		    '                  46464445',
		    '       4         46464645',
		    '      454       67766645  44',
		    '     45454      4545776444479',
		    '    4545454     54545455444559',
		    '   454545454    454545494475559',
		    '  45454545454   5454545944455559',
		    ' 5545455555555   545459444555669',
		    ' 49955546464646  4545494449966777',
		    ' 49   9646464699 545557544946666677',
		    '499  96464646999955567675946466666677',
		    '49  96464646499999666664596464666666677',
		    '4   94646464999966666444494646466666999',
		    '   946464649999956644444456464646999999',
		    '   46464646  99994444444444646    99999',
		    '  96464646 5595994444444445        9999',
		    '  7764646  4559599444444444        5999',
		    '  4477464 454559594444444445       9595',
		    '  444474  545455959444444444       5959',
		    '  44444  54545445994444444445      959',
		    '  44445  45444444333444444444      595',
		    '  44449 454544444233444444455      95',
		    '  4445  545444442223344445555      59',
		    '  4449 4454444452222344555555      9',
		    '  445  45444444 2122255555555      5',
		    '  449 44444444563126355555555',
		    '  45  44444444  212333555555',
		    '  49 444444445  112223555555',
		    '  9  44444444   112223355555',
		    '     97444445  6212633355555',
		    '      974444    112333335555',
		    '      957445    11222333555',
		    '       9574     11222333 55',
		    '        957    621263333 55',
		    '        955     11233333  5',
		    '         95     22333333  5',
		    '         95      223333',
		    '          95      2233',
		    '                   123',
		    '                   423',
		    '                   423',
		    '                   423',
		    '                  1122'
		    ]);
        },
        width:480,
        height:480},//140 //tree
    {
        draw: function() {
            imageCode("sonic_stage",[
		    '0123',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '1123',
		    '0123',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '1123',
		    '0123',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '1123',
		    '0123',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '1123',
		    '0123',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '1123',
		    '0123',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '0423',
		    '1123',
		    ]);
        },
        width:160,
        height:480},//141 //tree trunk
    {
        draw: function() {
            imageCode("sonic_stage",[
		    '00000004',
		    '00000006 ',
		    '000000465 ',
		    '0000006655',
		    '0000046655',
		    '06500446550045',
		    '0655 446550465',
		    '04650946590465',
		    '04655946594655',
		    '0046594659465',
		    '0046594659655',
		    '000465949455',
		    ' 4594594945946',
		    '664594554596655',
		    ' 4645945596555',
		    '    4555445'
		    ]);
        },
        width:160,
        height:160},//142 //tall grass
    {
        draw: function() {
            imageCode("sonic_stage",[
		    '         16666111122222',
		    '        2622211222233332',
		    '        2244421222245532',
		    '        24bbb422224bbb52',
		    'aaaaaaaa24bbbb4224bbbb52aaaaaaaa',
		    'a1777777224bbb4224bbb5327777771a',
		    ' a1177772124bb4224bb5332777711a',
		    '  aa117721624422224433327711aa',
		    '    aa11216622122223333211aa',
		    '      aa2166111222233332aa',
		    '        2166222222233332',
		    '  aaaaaa2162444444453332aaaaaa',
		    '   a17772124bbbbbbbb53327771a',
		    '    aa112124bb4444bb533211aa',
		    '      aa2262442222453332aa',
		    '        322222222222222',
		    '         16666111122222',
		    '        2166221222233332',
		    '        2162442222453332',
		    '        2124bb4224bb5332',
		    '        2124bb4224bb5332',
		    '        2124bb4224bb5332',
		    '        2164bb4224bb5332',
		    '        2162442222453332',
		    '        2166222222233332',
		    '        2166124444233332',
		    '        216624bbbb433332',
		    '        216644bbbb443332',
		    '        216624bbbb433332',
		    '        2166124444233332',
		    '        2266112222233332',
		    '        322222222223333',
		    '         16666111122222',
		    '        2622211222233332',
		    '        2244421222245532',
		    '        24bbb422224bbb52',
		    '        24bbbb4224bbbb52',
		    '        224bbb4224bbb532',
		    '        2124bb4224bb5332',
		    '        2162442222443332',
		    '        2166221222233332',
		    '        2166111222233332',
		    '        2166222222233332',
		    '        2162444444453332',
		    '        2124bbbbbbbb5332',
		    '        2124bb4444bb5332',
		    '        2262442222453332',
		    '        322222222222222',
		    ]);
        },
        width:320,
        height:480},//143 //head pillar thing
                    //Samus
    {
        draw: function() {
            imageCode("samus",[
    "",
    "",
    "",
    "",
    "000000000000000011111",
    "0000000000000001232221",
    "00000000000000111122221",
    "000000000000015555122421",
    "000000000000155533512441",
    "000000000000155555312141",
    "000000000000155555551211",
    '000000000000111111551121',
    '00000000000001555166131',
    "00000000000001111111223",
    '00000000000001151541123 1',
    '00000000000001414554121131',
    '00000000000001411555111773111',
    '0000000000000014115163117717111',
    '0000000000000014541131711113171',
    '0000000000000001455161717717171',
    '0000000000000001444417131717111',
    '00000000000000141144111111111',
    '0000000000000014551451',
    '00000000000000115515541',
    '000000000000001555515441',
    '000000000000000155515441',
    '0000000000000001555144441',
    '0000000000000001455114441',
    '00000000000000001441011411',
    '000000000000001151110151131',
    '00000000000001331513151531',
    '00000000000013551331555131',
    '0000000000001551531115151',
    '000000000001511511015151',
    '00000000000155510001551',
    '0000000003155110001551',
    '00000000151110000011511',
    '000000015151330001311131',
    '000000001513110001151311',
    '0000000001515310015551531',
    '00000000001555510111155551',
    '00000000000111110000011111'
        ]);
            
        },
        width:250,
        height:250},//144 //idle 
    {
        draw: function() {
            imageCode("samus",[
    "",
    "",
    "",
    "00000000000000001111",
    '000000000000001132221',
    '0000000000000123222221',
    '00000000000012211112421',
    '00000000000012155551441',
    '00000000000011555355141',
    '00000000000011355555121',
    '0000000000015135555111',
    '0000000000015113511351 111',
    '000000000013131151551117771',
    '0000000000115151115115311771',
    '0000000001511411111155513171',
    '000000000135144541155551511',
    '00000000001315545411151511',
    '000000000001144555410111',
    '0000000000000114411',
    '0000000000000144541',
    '00000000000014114451',
    '000000000000145514551',
    '0000000000001155155441',
    '00000000000015554154441',
    '000000000000015551544441',
    '0000000000000155511144411',
    '000000000000014551 115113',
    '0000000000001114411551531',
    '000000000001335113155151',
    '00000000001355553151151',
    '0000000001551553115551',
    '000000001511551111111',
    '00000000155511115133',
    '000000115551  15531',
    '000001315111   1151',
    '000011311335   15151',
    '000015153111    1551',
    '00000151151      111',
    '000000151131',
    '000000015551',
    '0000000015551',
    '0000000001111'
        ]);
            
        },
        width:250,
        height:250},//145 //walk 1
    {
        draw: function() {
            imageCode("samus",[
        '',
        '',
        '',
        '',
        '',
        '00000000000000001111',
        '000000000000001132221',
        '0000000000000123222221',
        '00000000000001111122421',
        '00000000000015555512441',
        '00000000000015555312141',
        '00000000000155555532111',
        '00000000000151111532151',
        '0000000000011153511111',
        '00000000000015111177171',
        '000000000000111731717171',
        '000000000000017717717171',
        '00000000000001177177171',
        '0000000000000011111111',
        '00000000000014454541',
        '0000000000000114411',
        '0000110000000144541',
        '0001551000001411441',
        '00151533    1155141',
        '01515111    15551551',
        '015511551100155515451',
        '151531155511555514445',
        '1551135551515553144441',
        '1531131551513551 54441',
        '151  1 155113551 15444131',
        '11      1531131   1111131',
        '00000000015311    1511351',
        '000000000013      155111',
        '0000000000003     115151',
        '000000000000000000 11551',
        '0000000000000000000155511',
        '00000000000000000001155131',
        '00000000000000000001151315111',
        '00000000000000000013111311555',
        '00000000000000000001511515511',
        '000000000000000000015555111',
        '000000000000000000001111'
    ]);
            
        },
        width:250,
        height:250},//146 //walk 2
    {
        draw: function() {
            imageCode("samus",[
        '',
        '',
        '',
        '00000000000000001111',
        '000000000000001132221',
        '0000000000000123222221',
        '00000000000001111122421',
        '00000000000015555512441',
        '00000000000011155351141',
        '00000000000055155535121',
        '00000000011355515535121 111',
        '0000000013151111155511 13531',
        '0000000137713131155151115551',
        '0000000177177177111511315551',
        '0000000017171771415151551551',
        '000000000117177714151555111',
        '000000000001711114411111',
        '00000000000014454541',
        '0000000000000114411',
        '0000000000000144541',
        '0000000000001411441',
        '0000000000001455141',
        '0000000000001155141',
        '0000000000000155511',
        '0000000000000155531',
        '0000000000000155551',
        '00000000000000155511',
        '00000000000000133113',
        '00000000000000111131',
        '00000000000000151531',
        '0000000000000133151',
        '0000000000001355151',
        '000000000000135551',
        '00000000000015151',
        '0000000000015551',
        '0000000000131513',
        '0000000001531131',
        '00000000011151311',
        '000000000155111551',
        '0000000000115551551',
        '0000000000001111111'
    ]);
            
        },
        width:250,
        height:250},//147 //walk 3
    {
        draw: function() {
            imageCode("samus",[
        '','','','',
        '000000000000000011111',
        '0000000000000001232221',
        '00000000000000111122221',
        '000000000000015555122421',
        '000000000000155533512441',
        '000000000000155555312141',
        '000000000000155555551211',
        '000000000000111111551121',
        '00000000000001555166141',
        '00000000000001111111554',
        '00000000000001151531154 1',
        '00000000000001413553151131',
        '00000000000001411555111773111',
        '0000000000000014115163117717111',
        '0000000000000014515131711113171',
        '0000000000000144451161717717171',
        '0000000000000141145117131717111',
        '00000000001111155145111111111',
        '000000000155115551415333153',
        '000000000151531555513311531',
        '000000001515111555515151111',
        '00000000113315115551151551',
        '0000000151531551155515151',
        '0000000155111515135515511',
        '0000000151   115513511131',
        '000000011    13515151331',
        '000000000000001155111111',
        '0000000000000001535115151',
        '00000000000000001135115551',
        '00000000000000000011001111'
        ]);
            
        },
        width:250,
        height:250},//148 //jump
    {
        draw: function() {
            imageCode("samus",[
    "",
    "",
    "",
    "00000000000000001111",
    '000000000000001132221',
    '0000000000000123222221',
    '00000000000012211112421',
    '00000000000012155551441',
    '00000000000011555355141',
    '00000000000011355555121',
    '00000000000151355551121',
    '0000000000015113511351',
    '00000000001313115155111  111111',
    '000000000011515111511531117717111',
    '000000000151141111113151517713171',
    '000000000135144541155515111117171',
    '000000000013155454111155317117111',
    '0000000000011445554101111111111',
    '0000000000000114411',
    '0000000000000144541',
    '00000000000014114451',
    '000000000000145514551',
    '0000000000001155155441',
    '00000000000015554154441',
    '000000000000015551544441',
    '0000000000000155511144411',
    '000000000000014551 115113',
    '0000000000001114411551531',
    '000000000001335113155151',
    '00000000001355553151151',
    '0000000001551553115551',
    '000000001511551111111',
    '00000000155511115133',
    '000000115551  15531',
    '000001315111   1151',
    '000011311335   15151',
    '000015153111    1551',
    '00000151151      111',
    '000000151131',
    '000000015551',
    '0000000015551',
    '0000000001111'
        ]);
            
        },
        width:250,
        height:250},//149 //shoot forward
    {
        draw: function() {
            imageCode("samus",[
        '00000000000000000001111',
        '00000000000000000001771',
        '000000000000000000111111',
        '000000000000000000173771',
        '000000000000000011111111',
        '000000000000001122177771',
        '000000000000012223111171',
        '000000000000131113171311',
        '000000000000113551111771',
        '000000000001155111351171',
        '00000000000135151351311',
        '0000000000015151555151',
        '00000000000151515555111',
        '00000000000015151551131',
        '000000000000011111115511',
        '0000000000000145111515151',
        '00000000000001445441511551',
        '00000000000000144554111511',
        '000000000000001444451  1',
        '000000000000001444541',
        '000000000000000154411',
        '000000000000000144451',
        '000000000000001411441',
        '0000000000000014551451',
        '00000000000000115514551',
        '000000000000001555515451',
        '000000000000000155514441',
        '0000000000000001555144441',
        '0000000000000001455114441',
        '00000000000000001441 11411',
        '00000000000000115111 151131',
        '00000000000001331513151531',
        '00000000000013551331555131',
        '0000000000001551531115151',
        '000000000001511511 15151',
        '0000000000015551   1551',
        '000000000315511   1551',
        '0000000015111     11511',
        '00000001515133   1311131',
        '00000000151311   1151311',
        '000000000151531  15551531',
        '0000000000155551 111155551',
        '0000000000011111     11111'
        ]);
            
        },
        width:250,
        height:250},//150 //shoot upward
    {
        draw: function() {
            imageCode("samus",[
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '0000000000000000111',
            '000000000000001132211',
            '0000000000000132222221',
            '0000000000001111112221',
            '00000000000151555512221',
            '00000000001415553351421',
            '00000000001415555531441',
            '00000000014515555555141',
            '0000000001511111115511',
            '0000000001511155511111',
            '00000000014411111511151',
            '00000000001441555115411',
            '00000000001441551511141',
            '00000000014455115115141',
            '0000000001411414515551',
            '0000001101155141515551',
            '000001551155514111151',
            '000001515315555131111',
            '000015151115555117771',
            '000011331511555111111',
            '000151531551155513771',
            '000155111515135511111',
            '0001510001155135177131',
            '00011    135151511111',
            '00000000001155111111',
            '000000000 01535115151',
            '0000000000001130115551',
            '0000000000000010001111'
            ]);
            
        },
        width:250,
        height:250},//151 //shoot downward
                    //Items
    {
        draw: function() {
            imageCode("link",[
    '00000111111',
    '000011555511',
    '0001551111551',
    '00155155551551',
    '00151555555151',
    '015155555555151',
    '011515555551511',
    '1155515555155511',
    '1555551111555551',
    '1115515555155111',
    '9911155555511199',
    '1999155555519991',
    '011991111119911',
    '0001999999991',
    '000011999911',
    '0000001111'
        ]);
            
        },
        width:200,
        height:200},//152 //shell
    {
        draw: function() {
            imageCode("samus",[
                '000003130031',
                '0000031333313',
                '133333133331333331',
                '01333313333133331',
                '0133333133133331',
                '0013333133133331',
                '000133313313331',
                '00001331331331',
                '0000133133131',
                '0000013133131',
                '000000131311',
                '00000001111',
                '00000001111',
                '0000000011',
                '0000000022',
                '0000000022',
                '0000000022',
                '0000000052',
                '0000000052',
                '0000000055'
                ]);
            
        },
        width:200,
        height:200},//153 //fan
    {
        draw: function() {
            imageCode("kirby",[
        '0001111111',
        '001w1111111   11',
        '01ww11111111 111',
        '01w112www2111111',
        '11112wwwww21121',
        '1111w11w11w11111',
        '1111w11w11w112w1',
        '1111w1www1w11111',
        '11112wwwww21121',
        ' 1111w1w1w111111',
        ' 11111111111 111',
        '  111111111   11',
        '   1111111',
        '    111121',
        '   12122221',
        '   11111111'
        ]);
            
        },
        width:200,
        height:200},//154 //bomber
                    //Samus 2
    {
        draw: function() {
            imageCode("samus",[
    "",
    "",
    "",
    "",
    "000000000000000011111",
    "0000000000000001232221",
    "00000000000000111122221",
    "000000000000015555122421",
    "000000000000155533512441",
    "000000000000155555312141",
    "000000000000155555551211",
    '000000000000111111551121',
    '00000000000001555166131',
    "00000000000001111111223",
    '00000000000001151541123 1',
    '00000000000001414554121131 33',
    '00000000000001411555111773111',
    '0000000000000014115163117711',
    '00000000000000145411317111333',
    '00000000000000014551617177133',
    '0000000000000001444417131717',
    '00000000000000141144111111311',
    '0000000000000014551451     33',
    '00000000000000115515541',
    '000000000000001555515441',
    '000000000000000155515441',
    '0000000000000001555144441',
    '0000000000000001455114441',
    '00000000000000001441011411',
    '000000000000001151110151131',
    '00000000000001331513151531',
    '00000000000013551331555131',
    '0000000000001551531115151',
    '000000000001511511015151',
    '00000000000155510001551',
    '0000000003155110001551',
    '00000000151110000011511',
    '000000015151330001311131',
    '000000001513110001151311',
    '0000000001515310015551531',
    '00000000001555510111155551',
    '00000000000111110000011111'
        ]);
            
        },
        width:250,
        height:250},//155 //speical shoot
    {
        draw: function() {
            imageCode("samus",[
    '11',
    '88111',
    ' 888881',
    '13333131',
    ' 888881',
    '88111',
    '11'
    ]);
            
        },
        width:125,
        height:125},//156 //missle
    {
        draw: function() {
            imageCode("samus",[
    '          9',
    '          9a9',
    '       9 99a9 9 9',
    '  9  9a99999999 9a9  9',
    '   991999919999999199',
    '   a9999991b99999999a',
    '  99a9919b9b9b99199a99',
    '   99999bb9bbbbb99999',
    '   9999b        b9999',
    ' 99999bb        bb99999',
    ' aa9999          9999aa',
    '99999bb          bb99999',
    '  99999          99999',
    ' 99999bb        bb99999',
    '  a9999b        b9999a',
    '   9991b        b1999',
    '   99999bb9bbbbb99999',
    '  99a9919b9b9b99199a99',
    '   a9999991b99999999a',
    '   991999919999999199',
    '  9  9a9999999919a9  9',
    '       9 99a9 9 9',
    '          9a9',
    '          9'
    ]);
            
        },
        width:250,
        height:250},//157 //explosion
    {
        draw: function() {
            imageCode("samus",[
    '     11111',
    '   112212211',
    '  12321112221',
    ' 1232122212221',
    ' 1222122212221',
    '122142222241221',
    '122144444441221',
    '122214444412221',
    '121121141121121',
    ' 1131221221311',
    ' 1113121213111',
    '    1112111',
    '      111'
    ]);
            
        },
        width:250,
        height:250},//158 //portrait
                    //Norfair
    {
        draw: function() {
            imageCode("samus_stage",[
    '    qqqqqqqq',
    '  qq        qq',
    ' q  999       q',
    ' q 9          q',
    'q              q',
    'q 9            q',
    'q 9            q',
    'q              q',
    'q              q',
    'q              q',
    'q              q',
    'q              q',
    ' q            q',
    ' q            q',
    '  qq        qq',
    '    qqqqqqqq'
    ]);
        },
        width:160,
        height:160},//159 //big bubble ground
    {
        draw: function() {
            imageCode("samus_stage",[
    '  qqqq    qqqq',
    ' q 9  q  q 9  q',
    'q 9    qq 9    q',
    'q 9    qq 9    q',
    'q      qq      q',
    'q 9    qq 9    q',
    ' q    q  q    q',
    '  qqqq    qqqq',
    '  qqqq    qqqq',
    ' q 9  q  q 9  q',
    'q 9    qq 9    q',
    'q 9    qq 9    q',
    'q      qq      q',
    'q 9    qq 9    q',
    ' q    q  q    q',
    '  qqqq    qqqq'
    ]);
        },
        width:160,
        height:160},//160 //small bubble ground
    {
        draw: function() {
            imageCode("samus_stage",[
    '    qww',
    '  qqqqwww qqww',
    '  q9qqqq2  9qqw',
    ' qq9qqqqqw qqqw',
    ' qqqqqqqqw qqqw',
    ' qqqqqqqww qqww',
    ' qqqqqqqww www',
    '  qqqqqww',
    '     wwww  qqww',
    ' qqw  w   q9qqqw',
    'q9qq2     qqqqqw',
    'q9qqw  qw  qqqqw',
    'qqqqw q9qw qqqqw',
    'qqqww qqqw qqqww',
    ' qww  qqqw wwww',
    '       qw'
    ]);
        },
        width:160,
        height:160},//161 //weird bubble ground
    {
        draw: function() {
            imageCode("samus_stage",[
    "b    b b b   b b",
    "bb b bbbbb b bbb",
    'bbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbb',
    'bbbbbbqbbbbbbbqb',
    'bbbbbbbbbbbbbbbb',
    'bqbbbbbbbqbbbbbb',
    'bbbbbqbbbbbbbqbb',
    'bbbbbbbbbbbbbbbb',
    'bqbbbqbbbqbbbqbb',
    'bbbbbbbbbbbbbbbb',
    'bbbbbbbbbbbbbbbb',
    'bbbqbbbbbbbqbbbb',
    'bbbbbbbbbbbbbbbb',
    'qbbbbbbbqbbbbbbb',
    'bbbbbbqbbbbbbbqb'
        ]);
        },
        width:160,
        height:160},//162 //lava
                    //item
    {
        draw: function() {
            imageCode("samus_stage",[
                ' 2222  4',
                '22  22 444',
                '22     44444',
                ' 2222  4444444',
                '    22 44444',
                '22  22 444',
                ' 2222  4',
                '       4',
                '      444',
                '      444'
                ]);
            
        },
        width:250,
        height:250},//163 //speical flag
                    //megaman x
    {
        draw: function() {
            imageCode("x",[
                '00000000000000000111',
                '0000000000000001132211',
                '00000000000000177513231',
                '000000000000017754516261',
                '000000000000017557751221',
                '00000000000017751337frrf1',
                '000000000000171133337fwf1',
                '000000000000111d131137r71',
                '00000000000011r11s9w13731',
                '00000000000001r11s8w1131',
                '00000000001775116s88181',
                '0000000001l174511s8889',
                '000000001l3215417181881',
                '00000011l322155157s891000111',
                '00000174771l1717447711001g1g1',
                '0000017547711177545123111d1gg1',
                '0000017757ggg137777322157d1dg1',
                '000000177dggd132311l32747dg1d1',
                '000000017dggg1777101l75557dd1',
                '000000001dggd754510011777111',
                '0000000001dd1754721000111',
                '0000000001112l773221',
                '0000000001l22l1l332311',
                '0000000017713101l331571',
                '00000001775511001l17541',
                '000000177544100001774471',
                '000001777444100001774451',
                '000001775445100001774441',
                '000017775441000001775441',
                '0001111154510000017775111',
                '00177775151000000177715451',
                '017775445110000017111544451',
                '1777544445100000177777544451',
                '1111111111100000111111111111',
    ]);
        },
        width:200,
        height:200},//164 //idle
    {
        draw: function() {
            imageCode("x",[
    '000000000000111',
    '00000000001132211',
    '000000000177513231',
    '0000000017754516261',
    '0000000017557751221',
    '000000017751337frrf1',
    '0000000171133337fwf1',
    '0000000111d131137r71',
    '000000011r11s9w13731',
    '000000001r11s8w1131',
    '00000017541ss88181',
    '000001111541s8889',
    '000001l3l141s81881',
    '00001l3231511s891',
    '00017772l1141111',
    '00017447111411',
    '000175457dw17411',
    '00001757dwww11dd1',
    '00001677dwww1d11d1',
    '00001317dwww1d1dd1',
    '000013211dd101dd1',
    '00011l22l1110011',
    '001771323131',
    '0177716111361',
    '0177177541771',
    '1771754441771',
    '1717544441771',
    '171754444111',
    '0117544451',
    '0017544511',
    '00177551451',
    '017111144451',
    '0177754444451',
    '0111111111111',
    ]);
        },
        width:200,
        height:200},//165 //run 1
    {
        draw: function() {
            imageCode("x",[
    '000000000000000111',
    '00000000000001132211',
    '000000000000177513231',
    '0000000000017754415251',
    '0000000000017547751221',
    '000000000017751337frrf1',
    '0000000000171133337fwf1',
    '0000000000111d131137r71',
    '000000000011r11s9w13731',
    '000000000001r11s8w1131',
    '000000000011111s88181',
    '000000000175451s8889',
    '000000000111145181881',
    '0000000011l23141s891',
    '0000000171322117111',
    '000000017132215411',
    '00000000113231151dd1',
    '0000000171l37441dggd1',
    '0000000154176441dggd1',
    '0000000177511777dggd1',
    '00000001327711111dd1',
    '0000001l2231l33l111',
    '0000001322l11111771',
    '0000011l23177777571',
    '000017711117555571',
    '00017754417155711',
    '000175444177111',
    '001774444177551',
    '011754445177551',
    '171754441017551',
    '171755111017751',
    '177111545101771',
    '01775444451011',
    '00117544441',
    '00001111111',
    ]);
        },
        width:200,
        height:200},//166 //run 2
    {
        draw: function() {
            imageCode("x",[
    '0000000000000000000111',
    '000000000000000001132211',
    '0000000000000000177511231',
    '00000000000000017754451261',
    '00000000000000017544775121',
    '00000000000000177557337frr1',
    '000000000000001711133337fw1',
    '000000000000001111d111337r1',
    '0000000000000011fr11s9w1371',
    '0000000001111111fr11s8w1l1',
    '000000001777ccc11111s881111',
    '00000000177133151541s8891dd1',
    '000000017771cc1174151991dggg1',
    '0000000177711111713211171dgg1',
    '0000001ddd7100151532217557gg1',
    '0000001d1dd100122153274447dd1',
    '0000001dd1d10176221575555111',
    '00000001dd101757667177711',
    '00000000110167544711111',
    '00000000001c327471333171',
    '0000000001c322771c33c1571',
    '000001111c3223111111175571',
    '0111177771323100000177555111111',
    '17177754451110000001775551755571',
    '17175444445100000000177571555711',
    '1515444445100000000017771555711',
    '141544445100000000000177175711',
    '14411551100000000000011177711',
    '1544511000000000000000177711',
    '014445100000000000000017711',
    '0144451000000000000000011',
    '001441',
    '001451',
    '00011',
    ]);
        },
        width:200,
        height:200},//167 //run 3
    {
        draw: function() {
            imageCode("x",[
    '000000000000000000000111',
    '00000000000000000001132211',
    '000000000000000000177511231',
    '0000000000000000017754451261',
    '0000000000000000017547755121',
    '0000000000001110177513377frr1',
    '00000000000175711771133337fw1',
    '000000000017557c1111d111337r1',
    '0000000011175573111r11s9w137111',
    '000000011dd771c3c11r11s8w1211gd1',
    '00000001d1dd1013171111118191dggd1',
    '00000011111d1001174451451811dggg1',
    '00001177771100001744154119147dgd1',
    '000154451111000017541512214447d1',
    '0015445177710001c21517l32274571',
    '01544417557710177327711l327571',
    '15444415445711777773c101ll771',
    '1544451444411cc7756710001111',
    '011111154441c322766131',
    '00000001544122227513331',
    '000000001541223111cc33c1',
    '0000000001551110001cc3171',
    '00000000001110000001c17571',
    '000000000000000000001775571',
    '0000000000000000000017755571',
    '0000000000000000000017755551111',
    '000000000000000000001775557175711',
    '0000000000000000000001775715555571',
    '000000000000000000000177715555711',
    '00000000000000000000001117557111',
    '000000000000000000000017771111',
    '0000000000000000000000177111',
    '00000000000000000000000111',
    ]);
        },
        width:200,
        height:200},//168 //run 4
    {
        draw: function() {
            imageCode("x",[
    '00000000000000000111',
    '0000000000000001132211',
    '00000000000000177513231',
    '000000000000017754415261',
    '000000000000017547751221',
    '00000000000017751337frrf1',
    '000000000000171133337fwf1',
    '000000000000111d131137r71',
    '00000000000011r11s9w13731',
    '00000000000001r11s8w1131',
    '00000000001117541s88181',
    '00000000017717774188811',
    '000000001757113271811dd1',
    '0000000015571l2231s1dggg1',
    '000000017777113221557dgg1',
    '000000111dd171l3754457gd1',
    '000011777117551l744457g1',
    '00017771111754417557111',
    '00154517771777451111',
    '0154415457132371l1',
    '01444144451222133l1',
    '15444144416222133l1',
    '144441444162231ll171',
    '1444515444132l111551',
    '145110115441111775571',
    '011000001154511775551',
    '000000000011101775551',
    '00000000000000177755111',
    '0000000000000017777175711',
    '00000000000000177717555571',
    '00000000000000011175555551',
    '0000000000000001777557111',
    '0000000000000001111111',
    ]);
        },
        width:200,
        height:200},//169 //run 5
    {
        draw: function() {
            imageCode("x",[
    '00000000000000111',
    '0000000000001132211',
    '00000000000177513231',
    '000000000017754415261',
    '000000000017547751221',
    '00000000017751337frrf1',
    '000000000171133337rwr1',
    '000000000111g131137r71',
    '00000000011r11s9w13731',
    '00000000001r11s8w1131',
    '00000000011111s88181',
    '0000000017545118889',
    '00000000111145181881',
    '000000011l23141s891',
    '000000171322117111',
    '00000017l32215411',
    '00000001l3231151dd1',
    '000000171l37441dggd1',
    '000011155175441dggd1',
    '000177157111777dggd1',
    '0017711713711111dd1',
    '01751711c323100111',
    '01541551c3221',
    '1744144513221',
    '15441544512271',
    '14445144451151',
    '14444111544411',
    '14445101111151',
    '14451017755551',
    '14510017755111',
    '011000177717571',
    '0000017111755571',
    '00000177755555571',
    '00000111111111111',
    ]);
        },
        width:200,
        height:200},//170 //run 6
    {
        draw: function() {
            imageCode("x",[
    '0000000000000000111',
    '000000000000001132211',
    '0000000000000177513231',
    '00000000000017754416261',
    '00000000000017547751221',
    '0000000000017751337frrf1',
    '00000000000171133337fwf1',
    '00000000000111d131137r71',
    '0000000000011r11s9w13731',
    '0000000000111r11s8w1131',
    '0000000001775115s88181',
    '000000001l174511s8889',
    '00000001l3214417181881',
    '0000011l322154157s891',
    '0000144772l171545711',
    '00001544771117544100011',
    '000017547ggg127710001dd1',
    '00000177dggd1l166111d1d11',
    '00000017dggg11666177d11d1',
    '00000001ddg123161777d1dd1',
    '0000011111l3223177771dd1',
    '00001771771l32311111111',
    '00001717545111151',
    '00001515444444451',
    '0000141444444451',
    '000114154444511',
    '0017145154511',
    '01771545111',
    '11755144441',
    '17175154441',
    '17711114441',
    '01775571451',
    '0017555711',
    '0001175571',
    '0000011111',
    ]);
        },
        width:200,
        height:200},//171 //run 7
    {
        draw: function() {
            imageCode("x",[
    '00000000000000000111',
    '0000000000000001132211',
    '00000000000000175732271',
    '000000000000017544732271',
    '000000000000017417572231',
    '0000000000001771337ffrr11',
    '00000000000011133337fwr11',
    '00000011100011d131137r731',
    '0000017771111r11s9w137311',
    '000017757l3l1111s8w11311',
    '0001775472221415s8818s1',
    '001d754472231417s888881',
    '01dww74711114517789189100011',
    '01dwww10001771775s88s10001dd1',
    '01dwww1000011775457710001d1dd1',
    '001dd1000001317544416101711dd1',
    '00011000001l2317545166177dd1d1',
    '00000000001111111716667771dd1',
    '000000000017l3223110161777111',
    '000000000017222214510177711',
    '000000000117323l144410111',
    '000001111l311111744441',
    '011117771l33l101744445111111',
    '17177777713l10017544451444441',
    '17177775571100017744415444511',
    '1717755555710000175441444511',
    '177175555710000017755144511',
    '17571757110000000177154511',
    '1755711100000000001177511',
    '015557100000000000017711',
    '01755710000000000001771',
    '0015510000000000000011',
    '001571',
    '00011',
    ]);
        },
        width:200,
        height:200},//172 //run 8
    {
        draw: function() {
            imageCode("x",[
    '00000000000000000000111',
    '0000000000000000001132211',
    '00000000000000000175732271',
    '000000000000000017544732271',
    '000000000111000017417572231',
    '0000000017551101771337ffrr11',
    '0000000175457l111133337fwr11',
    '00000017744723l11d131137r731',
    '0000001774412231511s9w137311',
    '000001dd77101331411s8w1131100011',
    '000001dwww100115411s8818910011dd1',
    '000001dwww100174177s88888101dd1dd1',
    '0000111dw1000011754789189101d11dd1',
    '00017771171000117444s88s11017dd1d1',
    '0017577711100163754447113l1757dd1',
    '01755571777115122755571333155571',
    '17555517577714512277111l33155771',
    '1755551555771513131100011l17771',
    '011111155571112221000000017771',
    '00000017551311322210000000111',
    '00000001751331l32311',
    '00000000177l111l31451',
    '0000000001110001154451',
    '00000000000000017444451',
    '0000000000000001754444111',
    '0000000000000000175444155111',
    '00000000000000001775415444441',
    '00000000000000000177714444511',
    '0000000000000000017715445111',
    '000000000000000000117551111',
    '00000000000000000017771111',
    '000000000000000000177111',
    '0000000000000000000111',
    ]);
        },
        width:200,
        height:200},//173 //run 9
    {
        draw: function() {
            imageCode("x",[
    '000000000000000000111',
    '00000000000000001132211',
    '000000000000000177513231',
    '0000000000000017754416261',
    '0000000000000017547751221',
    '000000000000017751337frrf1',
    '0000000000000171133337fwf1',
    '0000000011100111d131137rf1',
    '000000017771111r11s9w13731',
    '00000017757l3l1111s8w1131',
    '000001775472221415s88181',
    '00001d754473231411s8889',
    '0001dww74711115411s81881',
    '0001dwww10011641741s8910011',
    '0001dwww10013117445111001dd1',
    '00001dd1001732154451l101d1dd1',
    '000011100177722155133l11d1dd1',
    '000177710177712l111l33175d1d1',
    '00177117117732110001l17555d11',
    '00171777711l2231000011555711',
    '01751777771l322l1000017771',
    '0155175571l1l32151',
    '1755517551l31l31451',
    '155557175513l115441',
    '15557101151l11744451',
    '15711000011101744441',
    '01100000000001744441',
    '000000000000017544111',
    '00000000000001775154511',
    '000000000000017715444451',
    '0000000000000011744444451',
    '0000000000000017754445711',
    '00000000000000011111111',
    ]);
        },
        width:200,
        height:200},//174 //run 10
    {
        draw: function() {
            imageCode("x",[
    '0000000000111',
    '000000001132211',
    '0000000177513231',
    '00000017754516261',
    '0000001755775122100111',
    '00000177511115rrf11dgg1',
    '0000017111ddg1fwf11gggd1',
    '000001111ddggg1r71g1ggg1',
    '0000011r177ggg17311d11d1',
    '000000117777gd131g71gd1',
    '0000001177547181gw77111',
    '00000117754418961175441',
    '00001317744518812275451',
    '0000121774518911323141',
    '0000133175117141lll151',
    '000001ll1175451111111',
    '000000111775441',
    '000000177777751',
    '00000001l32231',
    '0000000777771',
    '00000017775411',
    '0000001l31541311',
    '00000013221133331',
    '000000132211l33311',
    '0000001l7771111751',
    '000001775451177551',
    '000017754451775571',
    '00017754445175551',
    '00117744441775571',
    '0171774445177571',
    '0177175451711111',
    '17755111117555571',
    '17544445101755551',
    '154444451001755571',
    '154444510000117571',
    '17545110000000111',
    '01111',
    ]);
        },
        width:200,
        height:200},//175 //jump 1
    {
        draw: function() {
            imageCode("x",[
    '000111100111',
    '001gggd11dgd1',
    '01dgggd131gg1',
    '01dd1115rr1551',
    '01d144511rw141',
    '1717544151r1451',
    '177174441411441',
    '175175441141541',
    '175717551811111',
    '015131119881231',
    '011l2231888121',
    '1512221181911',
    '14122311981',
    '141l313111',
    '015113l151',
    '00111114451',
    '00177754451',
    '00017777751',
    '0000132221',
    '0001577771',
    '0001373311',
    '000173222l1',
    '000113223151',
    '00001ll11541',
    '000011175441',
    '001177744451',
    '017177544411',
    '0171774445171',
    '0177175451751',
    '0177511117551',
    '0017444515551',
    '0017444415571',
    '000144441551',
    '000154441751',
    '000015441171',
    '00000154151',
    '00000111551',
    '00000015551',
    '00000017551',
    '00000001751',
    '0000000011',
    ]);
        },
        width:200,
        height:200},//176 //jump 2
    {
        draw: function() {
            imageCode("x",[
    '0011100111',
    '01dgg10dgg1',
    '1dgggg1dggd1',
    '1dgggg1dggd1',
    '1d111d111111',
    '1175471754411',
    '01744515411rr1',
    '017444151331rw1',
    '0174441133331r1',
    '0015451l311l311',
    '0017111119w1131',
    '0001l23118w181',
    '0001l22l1888881',
    '0001l223198ss81',
    '00001323118sk1',
    '00001l33141881',
    '000011ll14111',
    '00001511141451',
    '000001515154451',
    '000000111754451',
    '00000001777777101',
    '000000001l22311141',
    '000000001l311331451',
    '0000000177732231441',
    '0000000157322215441',
    '0000000157322154451',
    '000000001573174441',
    '000000012111774451',
    '00000001317511111',
    '00000001317544451',
    '000000011175444451',
    '000000017717544441',
    '0000001775511544451',
    '0000001755571117551',
    '000001775557100111',
    '000011775551',
    '000171775571',
    '00017177571',
    '00011517711',
    '00001751171',
    '00001155551',
    '00000175551',
    '00000117551',
    '00000011551',
    '00000001151',
    '0000000011',
    ]);
        },
        width:200,
        height:200},//177 //jump 3
    {
        draw: function() {
            imageCode("x",[
    '001100000000111000011',
    '01gg100000113221101dd1',
    '1gggg1000177513231ddgg1',
    '1gggg100177545162617dg1',
    '1dggd1101755775122117d1',
    '01dd14517751337frrf151',
    '0011544171133337fwf11',
    '0017754111g131137r71',
    '00017712lr11s9w13731',
    '00001l322111s8w1131',
    '000001l32311s88181',
    '0000001l3311s8889',
    '00000011ll14181881',
    '0000001411117s891',
    '00000001175447711',
    '00000000175444441',
    '00000000177577741',
    '000000000177l321',
    '00000000001l3221',
    '0000000000177771',
    '0000000001777741',
    '0000000001l22311',
    '0000000001l327711',
    '00000000001l775511',
    '0000000000117544121',
    '00000000017754441171',
    '00000000117744451771',
    '00000001717744417571',
    '0000000171774451551',
    '0000000177175417571',
    '000000017771111551',
    '000000001775451571',
    '00000000177444171',
    '00000000017444111',
    '00000000015444151',
    '00000000001544151',
    '0000000000154151',
    '0000000000011751',
    '0000000000017551',
    '0000000000001751',
    '000000000000011',
    ]);
        },
        width:200,
        height:200},//178 //jump 4
    {
        draw: function() {
            imageCode("x",[
    '000000000000000111',
    '00000000000001132211',
    '000000000000177513231',
    '0000000000017754516261',
    '0000000000017557751221',
    '000000000017751337frrf1',
    '0000000000171133337fwf1',
    '0000000000111g131137r71',
    '001111110011r11s9w1373111',
    '01ddd1541114511s8w113157g1',
    '1dgggd145121451s88181557gg1',
    '1ggggg145123141s88897777dg1',
    '1dgg1d171l3l14118188111dd1',
    '0111d11101111157s89100011',
    '00011000001775447771',
    '00000000001775444441',
    '00000000000177777751',
    '00000000000017l3231',
    '0000000000001l32231',
    '0000000000001777711',
    '00000000000177544511111',
    '000000000001l37541222151',
    '000000000001l23751223151',
    '000000000001l221133l1551',
    '000000000001l22111115551',
    '000000000001l3217775551',
    '000000000001l1117755551',
    '0000000000011741775551',
    '0000000000017545171111',
    '0000000000015444115551',
    '0000000000175444175551',
    '0000000000175444175551',
    '0000000001775444115551',
    '0000000001777545101551',
    '000000001177711110011',
    '00000000171117551',
    '00000000177744441',
    '000000000177444451',
    '000000000017544451',
    '000000000001754451',
    '000000000000115451',
    '00000000000000111',
    ]);
        },
        width:200,
        height:200},//179 //fall
    {
        draw: function() {
            imageCode("x",[
        '00000113311',
        '0001151221511',
        '00175412214571',
        '00154412214451',
        '017544111144571',
        '0177755ww157771',
        '0174471rr174471',
        '1141145115411411',
        '1w41w145541w14w1',
        '1d41wd1441dw14d1',
        '1141wd1111dw1411',
        '01718w1881w8171',
        '00118888888811',
        '000118w11w811',
        '000011s88s11',
        '0000001111',
    ]);
        },
        width:200,
        height:200},//180 //portrait
    {
        draw: function() {
            imageCode("x",[
    '0000000000000111',
    '000000000001132211',
    '0000000000177773231',
    '00000000017755576261',
    '00000000017557757221',
    '0000000017751337frrf1',
    '00000000171133337fwf1',
    '00000000111d131137r71',
    '0000000011r11s9w13731',
    '0000000001r11s8w1131',
    '0000000017115s88181',
    '0000000175451s88890111',
    '0000000174511181881ggg11111',
    '00000001751221s891ggd15444511',
    '0000000011l3221111dg154ww411f1',
    '00000000011l3154457d17544411r1',
    '000000000131l155557177777711f1',
    '00000000001311777110117777711',
    '000000000017751111000011111',
    '000000000017754451',
    '00000000001l3745731',
    '0000000001l323773221',
    '000000000112231l332311',
    '0000000017713101l331751',
    '00000001775511001l17541',
    '000000177544100001774451',
    '000001777444100001774441',
    '0000017754451000017754451',
    '0000177754410000017774451',
    '00011111545100000017754111',
    '001777551710000000177715451',
    '0177754451100000017111544451',
    '17775444451000000177775444451',
    '11111111111000000111111111111',
    ]);
        },
        width:200,
        height:200},//181 //shoot
    {
        draw: function() {
            imageCode("x",[
    '00uuuu',
    '0uoooou',
    'uoooiiou',
    'uooooiou',
    '0uoooou',
    '00uuuu',
    ]);
        },
        width:200,
        height:200},//182 //bullet
    {
        draw: function() {
            imageCode("x",[
    '000000000000111',
    '00000000001132211',
    '000000000177513231',
    '0000000017754516261',
    '0000000017557751221',
    '000000017751337frrf1',
    '0000000171133337fwf1',
    '0000000111d131137r71',
    '000000011r11s9w13731',
    '000000001r11s8w1131',
    '00000017541ss8818100011111',
    '000001111541s888911115444511',
    '000001l3l141s818812154ww411f1',
    '00001l3231511s8912217544411r1',
    '00017772l114111133317777711f1',
    '0001744711141111111117777711',
    '000175457dw170000000011111',
    '00001757dwww1',
    '00001677dwww1',
    '00001317dwww1',
    '000013211dd1',
    '00011l22l111',
    '001771323131',
    '0177716111361',
    '0177177541771',
    '1771754441771',
    '1717544441771',
    '171754444111',
    '0117544451',
    '0017544511',
    '00177551451',
    '017111144451',
    '0177754444451',
    '0111111111111',
    ]);
        },
        width:200,
        height:200},//183 //shoot run1
    {
        draw: function() {
            imageCode("x",[
    '000000000000000111',
    '00000000000001132211',
    '000000000000177513231',
    '0000000000017754415251',
    '0000000000017547751221',
    '000000000017751337frrf1',
    '0000000000171133337fwf1',
    '0000000000111d131137r71',
    '000000000011r11s9w13731',
    '000000000001r11s8w1131',
    '000000000011111s8818100011111',
    '000000000175451s888911115444511',
    '0000000001111451818812154ww411f1',
    '0000000011l23141s8912217544411r1',
    '000000017132211711133377777711f1',
    '0000000171322154111111117777711',
    '00000000113231151dd1000011111',
    '0000000171l37441dggd1',
    '0000000154176441dggd1',
    '0000000177511777dggd1',
    '00000001327711111dd1',
    '0000001l2231l33l111',
    '0000001322l11111771',
    '0000011l23177777571',
    '000017711117555571',
    '00017754417155711',
    '000175444177111',
    '001774444177551',
    '011754445177551',
    '171754441017551',
    '171755111017751',
    '177111545101771',
    '01775444451011',
    '00117544441',
    '00001111111',
    ]);
        },
        width:200,
        height:200},//184 //shoot run2
    {
        draw: function() {
            imageCode("x",[
    '000000000000000000111',
    '00000000000000001132211',
    '000000000000000177773231',
    '0000000000000017754476261',
    '0000000000000017547757331',
    '000000000000017751337frrf1',
    '0000000000000171133337fwf1',
    '0000000000000111d131137r71',
    '000000000000011r11s9w13731',
    '000000000000011r11s8w1131',
    '0000000000000011111s818111111111',
    '0000000000000151541s8891dd15444511',
    '00000000000001174151991dggg1ww411f1',
    '000000000000011713211171dgg144411r1',
    '0000000000000151532217557gg177711f1',
    '0000000000000122153274447dd1777711',
    '00000000000017622157555511111111',
    '000000000001757667177711',
    '00000000000167544711111',
    '00000000001c327471333171',
    '0000000001c322771c33c1571',
    '000001111c3223111111175571',
    '0111177771323100000177555111111',
    '17177754451110000001775551755571',
    '17175444445100000000177571555711',
    '1515444445100000000017771555711',
    '141544445100000000000177175711',
    '14411551100000000000011177711',
    '1544511000000000000000177711',
    '014445100000000000000017711',
    '0144451000000000000000011',
    '001441',
    '001451',
    '00011',
    ]);
        },
        width:200,
        height:200},//185 //shoot run3
    {
        draw: function() {
            imageCode("x",[
    '000000000000000000000111',
    '00000000000000000001132211',
    '000000000000000000177773231',
    '0000000000000000017754476261',
    '0000000000000000017547757221',
    '000000000000000017751337frrf1',
    '0000000000000000171133337fwf1',
    '0000000000000000111d131137r71',
    '000000000000000011r11s9w1373111',
    '000000000000000001r11s8w11311gd1',
    '0000000000000000171111119811dggd111',
    '0000001111100000174451451911dggg14511',
    '00001177771100001744154119147dgd1411f1',
    '000154451111000017541512214447d15411r1',
    '0015445177710001c21517l3227457177711f1',
    '01544417557710177327711l3275717777711',
    '15444415445711777773c101ll771011111',
    '1544451444411cc7756710001111',
    '011111154441c322766131',
    '00000001544122227513331',
    '000000001541223111cc33c1',
    '0000000001551110001cc3171',
    '00000000001110000001c17571',
    '000000000000000000001775571',
    '0000000000000000000017755571',
    '0000000000000000000017755551111',
    '000000000000000000001775557175711',
    '0000000000000000000001775715555571',
    '000000000000000000000177715555711',
    '00000000000000000000001117557111',
    '000000000000000000000017771111',
    '0000000000000000000000177111',
    '00000000000000000000000111',
    ]);
        },
        width:200,
        height:200},//186 //shoot run4
    {
        draw: function() {
            imageCode("x",[
    '00000000000000000111',
    '0000000000000001132211',
    '00000000000000177513231',
    '000000000000017754415261',
    '000000000000017547751221',
    '00000000000017751337frrf1',
    '000000000000171133337fwf1',
    '000000000000111d131137r71',
    '00000000000011r11s9w13731',
    '00000000000001r11s8w1131',
    '00000000000017541s8818100011111',
    '000000000000177741888111115444511',
    '000000000000113271811dd1154ww411f1',
    '0000000000001l2231s1dggg17544411r1',
    '000000000000113221557dgg17777711f1',
    '00000011100171l3754457gd117777711',
    '000011777117551l744457g10011111',
    '00017771111754417557111',
    '00154517771777451111',
    '0154415457132371l1',
    '01444144451222133l1',
    '15444144416222133l1',
    '144441444162231ll171',
    '1444515444132l111551',
    '145110115441111775571',
    '011000001154511775551',
    '000000000011101775551',
    '00000000000000177755111',
    '0000000000000017777175711',
    '00000000000000177717555571',
    '00000000000000011175555551',
    '0000000000000001777557111',
    '0000000000000001111111',
    ]);
        },
        width:200,
        height:200},//187 //shoot run5
    {
        draw: function() {
            imageCode("x",[
    '00000001111',
    '000001122rr11',
    '000017557ssr11',
    '000174711111141',
    '000157133333311',
    '00175133l11s81',
    '00171l33s888881',
    '001711l3s881181',
    '001111131881ks1',
    '0011r111198kss1',
    '000175451198891',
    '00011114517771',
    '0001l32141744511',
    '001l3221517444451',
    '001772111775777511001111',
    '017547117777323123117ggg1',
    '0175441011l332213757gd1gg1',
    '0177771001177771l75ggdd1g1',
    '017dgg1001777445177771dd1',
    '01dgggg10177744511111011',
    '01dgg1g101337547221',
    '0011g1101l3237733231',
    '000110001l32211l33211',
    '000000001l322101l3151',
    '000000001l113100117451',
    '0000000117551000175441',
    '0000001775441001774441',
    '0000017774441001774441',
    '0000177754451001774441',
    '0001717744410001775451',
    '00177717545100171771151',
    '017775511110001771154451',
    '017754444510001777754441',
    '1775444451000001177754451',
    '1775445110000000011775441',
    '011111100000000000011111',
    ]);
        },
        width:200,
        height:200},//188 //owch
    {
        draw: function() {
            imageCode("x",[
    '0000xxxx',
    '000xxyyxx',
    '00xxyxxxxx',
    'xxxxxxxxyx',
    'xxyyxxyyxx',
    '0xxxyyyxx',
    '0000xxxx',
]);
        },
        width:200,
        height:200},//189 //fire 1
    {
        draw: function() {
            imageCode("x",[
    '000000x',
    '000000x0000x',
    '00x0000000xx',
    '0000000x000xx',
    '000x000x0xxxx',
    '000xx0xxxxxxyx',
    '000xxxxyxyxyyxx',
    '000xxxxyxxxyzyxx',
    '00xxxxyzyxxxyxxxx',
    'xxxxxxyzyxxyyxxxx',
    'xxyyxxyxyyyyxxxx',
    '0xxxyyxyxyyxxxxx',
    '0000xxxxxxx00xx',
    ]);
        },
        width:200,
        height:200},//190 //fire 2
    {
        draw: function() {
            imageCode("x",[
    '00000000000x00x',
    '00000000000x0xx0x',
    '0000000000000xx',
    '0000000000000xxx',
    '00000000000x00xxx0x',
    '00000000000x0xxyx0x',
    '0000000000xyxxyyxx',
    '0000000x00xyxxyzxx',
    '0000000xx0xzyxxyxxx',
    '0000000xxxyzzyxyxyx',
    '00000x00xxyzzyxyyzyx',
    '000000x0xyyyyxyzyzyx',
    '00xx00xxxxxxxyzzyxxx',
    'xxxxxxxxyyyyyzzzyxxx',
    'xxyyxxyyyxxxyyyyxxxx',
    '0xxxyyyyxxxxxxyxxxx',
    '000xxxxxx00xxxxxx',
    '00x',
    ]);
        },
        width:200,
        height:200},//191 //fire 3
    {
        draw: function() {
            imageCode("x",[
    '000000000x',
    '00000000xx00xx',
    '0000000xxx00xyx',
    '00000000xxx00xy',
    '000x000xyxyx0xx',
    '000x000xzxyyxxx',
    '00000x0xxxxyxyx0x',
    '00000xxyxxxyxzxxx',
    '000x0yxxyxyyxzyxx',
    '000xyyxxxyyzxyyy',
    '000xyzxyxyzyyyyyx',
    '000xyzyyyyyzzyyyx',
    'xxxxyyzzzzzzzzzyx',
    'xyyxxyyzzzzzzzyx',
    '0xxyxxyyzyzzyyyx',
    '000xxxxyyyyyxxxx',
    '00000xxxxxxxx',
    ]);
        },
        width:200,
        height:200},//192 //fire 4
    {
        draw: function() {
            imageCode("x",[
    '0000000000000000000111',
    '000000000000000001132211',
    '0000000000000000177513231',
    '00000000000000017754516261',
    '000000000001110175577512211',
    '0000011111155517751337frrf1',
    '00001551l33144511133337fwf1',
    '00017545122144511d131137r71',
    '0001754413214451r11s9w13731',
    '0001754411115511r11s8w1131',
    '0001711110011175115s88181',
    '00001ddg11111754511s8889l1',
    '0001ddggd1513744441s8188141',
    '0001ddggd1412754444198914451',
    '00001ddg15441274445111151151',
    '000001111115451111100011dd11',
    '00000001l3215111000001gdggd1',
    '00000001l3231l31000001gdggg1',
    '00000001l32l13221000001dggg1',
    '000000111111132231100001dd1',
    '0000117754451l321551',
    '00017775444511115451',
    '01177754444111754451',
    '1771754444517754441',
    '1777174445177544451',
    '017751555117754451',
    '017544111177775571',
    '0017544451777711111',
    '00017544451111544451',
    '000017544417754444451',
    '000001111111111111111',
    ]);
        },
        width:200,
        height:200},//193 //dash 1
    {
        draw: function() {
            imageCode("x",[
    '000000000000000000000000000000111',
    '00000000000000000111000000001132211',
    '000000000000000015441100000177513231',
    '000000000000000154441l10001775451l2l1',
    '00000000000000155445133110175577512211',
    '00000000000001d15441322l117751337frrf1',
    '00000000000001gd111132231171133337fwf1',
    '00000000000001gggd10133l1511d131137r71',
    '00000000000001dggg100111541r11s9w13731',
    '000000000000001gg1000175441r11s8w1131',
    '000000000000000110000117511116s88181',
    '000000000000000000111131177711s8889',
    '000000000000000011755121777551s81881',
    '0000000000001111l155112177544519891',
    '000000111111771331513312174445111121',
    '0000117177777771ll1l22212154511l32311',
    '0001771777777771111l322311111011114451',
    '00177717777755171771l322100001dgg15441',
    '0177551775544177177711l3l10001dggg1451',
    '017754177444177717755711151001ddgg151',
    '1775445174411775154444444510001ddd11',
    '1754444515517754154444445100000111',
    '1544451101117544414445511',
    '15451100001754444515511',
    '011100000017444511011',
    '0000000000011111',
    ]);
        },
        width:200,
        height:200},//194 //dash 2
    {
        draw: function() {
            imageCode("x",[
    '00000000111',
    '00000001dgg1',
    '0000001dgggg1',
    '0000001dgggd1',
    '0000001ddggd1',
    '0000001d1111',
    '0000000175471',
    '000000017545101111',
    '00000001754511132311',
    '000000017547145132371',
    '000000017541517153271',
    '0000000017511337frrr71',
    '000000001111l3337fwf31',
    '000000001323111l37f311',
    '00000000132219w1133111',
    '00000000132218w1w91811',
    '0000000013231881w8181',
    '000000001l3l198888991',
    '0000000011l1418119891',
    '000000000111419sks81',
    '000000000115411sk91',
    '000000000114174577111',
    '0000000000117544445141',
    '0000000000017554444141',
    '0000000000001751115110011',
    '00000000000011132212111gg1',
    '0000000000001l32221141g11g1',
    '0000000000017132231541g1gg1',
    '0000000000017711111751ddgd1',
    '0000000000017754451111dgg1',
    '0000000000012154413100111',
    '000000000013231451221',
    '0000000001l222141322211',
    '00000000013223141l322151',
    '000000001773310001l31541',
    '000000017547100000115441',
    '000000175444100000174441',
    '000001774444100001774441',
    '000001754445100001774441',
    '000017754441000001775451',
    '0001111154510000017775111',
    '00177544151000000177715451',
    '017754444110000017111544451',
    '1775444445100000177777544451',
    '1111111111100000111111111111',]);
        },
        width:200,
        height:300},//195 //up punch
    {
        draw: function() {
            imageCode("x",[
    '000000000000ppipp',
    '000000000pppimimip',
    '00000pppppmmiiiiimp',
    '0pppppiiiiiiiiiiiimp',
    'iiiiiiiiiiiiiiiiiimp',
    '000pppppmmiiiiiiimp',
    '00000000ppppimimip',
    '000000000000ppipp',
    ]);
        },
        width:200,
        height:200},//196 //charged bullet
                    //final destination
    {
        draw: function() {
            imageCode("final",[
		"1111111111111111",
		"2222222222222222",
		"1111111111111111",
		"2322322323223223",
		" 2231322 2231322",
		"   232     232",
		"   212     212",
		"  21132   21132",
		"  21112   21112",
		"  21112   21112",
		"  23132   23132",
		"   212     212",
		"  23132   23132",
		"2232223222322232",
		"1111111111111111"
		]);
        },
        width:160,
        height:160},//197 //platform    
    {
        draw: function() {
            imageCode("final",[
		"   22",
		"  211222",
		" 2211112",
		"2111112",
		" 211112",
		"  211112",
		"  212222",
		"  22"
		]);
        },
        width:80,
        height:80},//198 //star 
    {
        draw: function() {
            imageCode("final",[
		"  3",
		"  2",
		"32123",
		"  2",
		"  3"
		]);
        },
        width:80,
        height:80},//199 //star smol 
    {
        draw: function() {
            imageCode("final",[
		"     31111",
		"       11111",
		"       3111111",
		"        111111",
		"        1111111",
		"3      31111111",
		"1      111111111",
		"113  31111111111",
		"1111111111111111",
		"1111111111111111",
		" 11111111111111",
		" 11111111111111",
		"  111111111111",
		"  111111111111",
		"    11111111",
		"      1111"
		]);
        },
        width:160,
        height:160},//200 //moon
    {
        draw: function() {
            imageCode("final",[
		"5555555555555555",
		"5555555555555555",
		"3333333333333333",
		"4444444444444444",
		"4434333333343444",
		"4343333333434444",
		"3433333334344444",
		"4333333343444443",
		"3333333434444434",
		"3333334344444343",
		"3333343444443433",
		"3333434444434333",
		"3334344444343333",
		"4444444444444444",
		"4444444444444444",
		"5555555555555555"
		]);
        },
        width:160,
        height:160},//201 //base
    {
        draw: function() {
            imageCode("final",[
		"0555555555555555",
		"5555555555555555",
		"5333333333333333",
		"5444444444444444",
		"5434333333343444",
		"5443333333434444",
		"5433333334344444",
		"5433333343444443",
		"5433333434444434",
		"5433334344444343",
		"5433343444443433",
		"5433434444434333",
		"5434344444343333",
		"5444444444444444",
		"5444444444444444",
		"0555555555555555"
		]);
        },
        width:160,
        height:160},//202 //base l
    {
        draw: function() {
            imageCode("final",[
		"5555555555555550",
		"5555555555555555",
		"3333333333333335",
		"4444444444444445",
		"4434333333343445",
		"4343333333434445",
		"3433333334344445",
		"4333333343444445",
		"3333333434444445",
		"3333334344444345",
		"3333343444443445",
		"3333434444434345",
		"3334344444343345",
		"4444444444444445",
		"4444444444444445",
		"5555555555555550"
		]);
        },
        width:160,
        height:160},//203 //base r
                    //pikachu
    {
        draw: function() {
            imageCode("pikachu",[
        '      qq         qq',
        '      qwqq       qwq',
        '      qqwwq      qqwq',
        '       qqwwq     qqqq',
        '       qqqqqq    q4314',
        '       qqq4114    4114',
        '   32   q431114   41114',
        '  3212  q22211223332114',
        ' 322112  q2221121111133',
        '32222112  32221111111112',
        '332222112 321111111111112',
        ' 332222112311111111111113',
        '  32222213211111zx1111zx12',
        '   32222231111114z11114z12',
        '    322223111aa111111z1112',
        '     32343111aa1121121112',
        '    323403211111112313112',
        '   322233432211111111112',
        '    3222455211111111112',
        '     3254211231141122221',
        '    455442112311231112413',
        '    454 45111241231112424',
        '     4544511112442111124',
        '      4542111112211111223',
        '       z52211111111112223',
        '        z322111111122223',
        '          34124222222243',
        '         3112224333332223',
        '         4444444    44444'
        ]);
            
        },
        width:200,
        height:200},//204 idle
    {
        draw: function() {
            imageCode("pikachu",[
        '   32',
        '  3212',
        ' 322112',
        '32222112',
        '332222112    qq       qq',
        ' 332222112   qwqq     qwq',
        '  322222112  qqwwq    qqwq',
        '   32222223   qqwwq   qqqq ',
        '    322223    qqqqqq  q4314',
        '     3223     qqq4114  4114',
        '    3223       q421114 41114',
        '   322223      q222113332114',
        '    322223      q22211111133',
        '     3253        322111111112',
        '    4554  3243  32111111111112',
        '    45443522244321111111111114',
        '     4542411124311111zx1111zx12',
        '      4z21111132111114z11114z12',
        '       41111114211aa111111z1112',
        '       41111111211aa1121121112',
        '      211111111111111112313112',
        '      22111111111131111111112',
        '      32111111111113211123233',
        '     2111121111122111233113112',
        '     3132131122223211111121123',
        '    2112332222333 33211113112',
        '    3133133333      332223223',
        '    33 313            333 33',
        '        3'
        ]);
            
        },
        width:200,
        height:200},//205 walk 1
    {
        draw: function() {
            imageCode("pikachu",[
        '   32',
        '  3212',
        ' 322112',
        '32222112',
        '332222112    qq       qq',
        ' 332222112   qwqq     qwq',
        '  322222112  qqwwq    qqwq',
        '   32222223   qqwwq   qqqq ',
        '    322223    qqqqqq  q4314',
        '     3223     qqq4114  4114',
        '    3223       q421114 41114',
        '   322223      q222113332114',
        '    322223      q22211111133',
        '     3253        322111111112',
        '    4554  3243  32111111111112',
        '    45443522244321111111111114',
        '     4542411124311111zx1111zx12',
        '      4z21111132111114z11114z12',
        '       41111114211aa111111z1112',
        '       41111111211aa1121121112',
        '      211111111111111112313112',
        '      21113211311111111111112',
        '      3113211113111111111112',
        '       23311111311232222232',
        '       421111123411143333',
        '       421133332411132244',
        '        421131134211321132',
        '         321121133231333132',
        '          442 344 3443 3333'
        ]);
            
        },
        width:200,
        height:200},//206 walk 2
    {
        draw: function() {
            imageCode("pikachu",[
        '',
        '   32',
        '  3212',
        ' 322112',
        '32222112     qq        qq',
        '332222112    qwqq      qwq',
        ' 332222112   qqwwq     qqwq',
        '  322222112   qqwwq    qqqq',
        '   32222223   qqqqqq   q434',
        '    322223    qqq4114  4114',
        '     3223      q421114 41114',
        '    3223       q22211qq32114',
        '   322223       q22211211133',
        '    322223       322111111112',
        '     3253       32111111111112',
        '    4554  33444321111111111114',
        '    45443422244311111zx1111zx12',
        '     45424111132111114z11114z12',
        '      4z1111114111aa111111z1112',
        '       21111111111aa1121121112',
        '       21111111111111112313112',
        '       2111111111111111111112',
        '       211111311111111111112',
        '        2211113111232222232',
        '         3321132234433333',
        '         321132114224',
        '         311444144444',
        '         4221113133133',
        '          44444444 44'
        ]);
            
        },
        width:200,
        height:200},//207 walk 3
    {
        draw: function() {
            imageCode("pikachu",[
        '                 qq',
        '                 qwq',
        '                 qqwq',
        '      qq         qqqq',
        '      qwqqq      q4314',
        '      qqwwqqq     4114',
        '   32  qqwwq244   41114',
        '  3212  qqq411222332114',
        ' 322112  qq221111111133',
        '32222112  q2211111111112',
        '332222112  q1111111111112',
        ' 332222112 31111zx1111zx3',
        '  322222112211114z11114z12',
        '   322222231111111111z1112',
        '    322223311aa11211211112',
        '     3233 311aa11123131123',
        '    3233  42111134111111323',
        '   322233 22211322311113123',
        '    32222342114112311123124',
        '     325321111111241112324',
        '    45544211111124111123z',
        '    4544 511111211111124',
        '     45445111111111111242',
        '      45421111111111113112',
        '       z522111111111141114',
        '         3221111111221113',
        '          421123333331114',
        '         421124      444',
        '         32113',
        '          3214',
        '           44'
        ]);
            
        },
        width:200,
        height:200},//208 jump
    {
        draw: function() {
            imageCode("pikachu",[
        '',
        '',
        '',
        '   32',
        '  3212',
        ' 322112',
        '32222112',
        '332222112',
        ' 332222112',
        '  322222112',
        '   32222223          qqqqqqqqqqq4qqqqqq',
        '    322223       111wwwwwwwwwwqqqqqwwqqq',
        '     3233     11111111111111qqwwqq1qqwwqq',
        '    3233        1111111111112qqq1112qqq',
        '   322233     111111111112223qq11223qq',
        '    322223  11111111111123331111333',
        '     3253  11  111111112311111223',
        '    4553     1111111111111111112',
        '    454411111111111111111111112',
        '     4545111111111aa1zx11111zx3',
        '      455321111112aa14z111114z',
        '       4351111211224411111z13',
        '        45111132111122422333',
        '        42111112221114241112',
        '        22111113224114344112',
        '        3221111114214234212',
        '         34124222333244342',
        '        2112224333322223',
        '        4444444    44444'
        ]);
            
        },
        width:200,
        height:200},//209 attack 1
    {
        draw: function() {
            imageCode("pikachu",[
        '                       qq     qq',
        '                     qqwq   qqwq',
        '                    qwwwq  qwwqq',
        '   32              qwwwq4 qwwqq',
        '  3212            qqqwwq4qqqqqq',
        ' 322112          4113qqq3114qqq',
        '32222112        411123qq11123q',
        '332222112      2211112q111222q',
        ' 332222112    221111232112223',
        '  322222112  221111231112223',
        '   32222223  21111111111113',
        '    322223   311111111111113',
        '     3233   2211111111111112',
        '    3233    3111111111111112',
        '   322233  2212aa1zx11111zx3',
        '    32222322221aa14z111114z3',
        '     3253355211311111111113',
        '    4554 32111113211111z12',
        '    454442111133112222333',
        '     4544511111142111334',
        '      454511111114111114',
        '       442111142241114114',
        '        52211123321112424',
        '         422111111122243',
        '         44124222222244',
        '        3112223333332223',
        '        4444444    44444'
        ]);
            
        },
        width:200,
        height:200},//210 attack 2
    {
        draw: function() {
            imageCode("pikachu",[
    '                              qq',
    '                              qwq',
    '                              qqwq',
    '                     qq        qqqq',
    '                     qwqqq     q2214',
    '                     qqwwqqq   42114',
    '      23              qqww1211  42114',
    '     2123              qqq411223332114',
    '    211223 3            qq221111211133',
    '   2112223323 44         q2221111111112',
    '  211222223223554         41111111111112',
    ' 21122222322225454  44444421111111121112',
    '211222223 3225444544225523211111111121122',
    '32222223   324  5542111512111111111221112',
    ' 322223     3  425511115121111aa111111z12',
    '  3223       22321333111121111aa11211212',
    '   33     42221213111111112111111112313',
    '          4211123111211111111111111112',
    '           43332311243211111111111233',
    '               3333422111111112332',
    '                32221111111333',
    '                 3111111333',
    '                  333333'
    ]);
            
        },
        width:200,
        height:200},//211 f atk
    {
        draw: function() {
            imageCode("pikachu",[
    '         qq         qq',
    '         qwqq       qwq',
    '   32    qqwwq      qqwq',
    '  3212    qqwwq     qqqq',
    ' 322112   qqqqqq    q4314',
    '32222112  qqq4114    4114',
    '332222112  q421114   41114',
    ' 332222112 q22211223332114',
    '  322222112 q2221121111133',
    '   32222223  32221111111112',
    '    322223   341112111111112',
    '     3234    411111221212123',
    '    3234    3211111zx21112x12',
    '   322233   31111114z11114z12',
    '    322223 44111aa111111z1112',
    '     3253  55111aa1121121112',
    '    4554  452211111112313112',
    '    45444 41122211111111112',
    '     4545421111122331122343',
    '      4554511111142241124222',
    '       444511111111141121112',
    '         421111111142112212',
    '         32211111332112243',
    '          322111111122223',
    '           34124222222243',
    '          3112224333332223',
    '          444444      4444'
    ]);
            
        },
        width:200,
        height:200},//212 charging up
    {
        draw: function() {
            imageCode("pikachu",[
        '   32',
        '  3212',
        ' 322112',
        '32222112    qq        qq',
        '332222112   qwqq      qwq',
        ' 332222112  qqwwq     qqwq',
        '  32222223   qqwwq    qqqq',
        '   322223    qqqqqq   q434',
        '    3233     qqq4114  4114',
        '   3233       q421114 41114',
        '  322233      q222112232114',
        '   322223      q22211211133',
        '    3253        q22211111112',
        '   4554  42544 31112111111112',
        '   45444322254311111221212123',
        '    4545511124311111zx21112x12',
        '     4551111132111114z11114z12',
        '      44111115111aa111111z1112',
        '      31111111111aa1121121112',
        '     3111111112111111a23a3112',
        '     3111211112221111aaa1112',
        '     3211321123211111111112',
        '      31132223111322222222',
        '     3112232311122333333',
        '    33122344311223322222',
        '     4444 3313233  213233',
        '           44444    44444'
        ]);
            
        },
        width:200,
        height:200},//213 zap
    {
        draw: function() {
            imageCode("pikachu",[
        'qq               qq',
        'qwq             qwq',
        'qqwq           qwqq',
        'qqqq           qqqq',
        ' 4214         4124',
        ' 41114       41114',
        ' 411114zzzzz411114',
        '  411z2111112z114',
        '  z1111111111111z',
        '  341111111111143',
        '  z2111111111112z',
        '  z21zx11111xz12z',
        '  z224z11111z422z',
        ' zaa12212221221aaz',
        ' zaa11111z11111aaz',
        '  z2112112112112z',
        '   422123a321224',
        '    4421aaa1244',
        '       22222'
        ]);
            
        },
        width:200,
        height:200},//214 portrait
                        //LUCAS
    {
        draw: function() {
            imageCode("lucas",[
"000000000011",
"0000000111ll1",
"0000111llggll1",
"0001llllllggl1",
"001llllllllll1",
"01lllllll22y1",
"1llllll222221",
"1glll2l222121",
"01gl2222221221",
"01ggl2aaa2221",
"001aa2aaa2251",
"0001a2aaa151",
"00001a22221",
"0000011cc1",
        '    144661                                ',
		'   1441jj1                               ',
		'  122166661                               ',
		'  1221mmmm1                               ',
		'   11mmmmm1                               ',
		'    11ddd1                                ',
		'     13331                                ',
		'     1eebb1                               ',
		'      1111                                ',
    

        ]);
        },
        width:180,
        height:180},//215 //idle
    {
        draw: function() {
            imageCode("lucas",[
        '         11',
        '      111gl1',
        '    11llggll1',
        '   1llllgglg1',
        '  1llllllllll1',
        ' 1lllllll222l1',
        ' 1llll222222l1',
        '1ggl2225222551', 
        '1g2g2221222151',
        ' 1252221222151',
        ' 152aaa222221',
        '  1aaaa2222a1',
        '   1aaa21121',
        '    1a22221',
		'    1119111                            ',
		'   144444141                           ',
		'  14416666141                          ',
		'  1441jjjj1421                         ',
		' 1521666666121                         ',
		' 1221mmmmmm11                          ',
		'  11mmmm1mm1                           ',
		'   1mmm1mm1                            ',
		'    1331f31                            ',
		'   01eeb1eb1                           ',
		'    0111 11                            ',

        ]);
        },
        width:180,
        height:180},//216
    {
        draw: function() {
            imageCode("lucas",[
"000000000011",
"0000000111ll1",
"0000111llggll1",
"0001llllllggl1",
"001llllllllll1",
"01lllllll22y1",
"1llllll222221",
"1glll2l222121",
"01gl2222221221",
"01ggl2aaa2221",
"001aa2aaa2251",
"0001a2aaa151",
"00001a22221",
"0000011cc1",


		'    146661                             ',
		'    144111                            ',
		'   16144251                            ',
		'   11144221                           ',
		'  1mmm111m11 1                         ',
		'1131mmmmm1d31b1                        ',
		'1ee311111f3eeb1                        ',
		'1b111    1eeb1                         ',
		' 1b1      1b1                          ',
		'  11       1                           ',
	  

]);
        },
        width:180,
        height:180},//217 //walk
    {
        draw: function() {
            imageCode("lucas",[
	'                                       ',
        '          11',
        '       111gl1',
        '     11llggll1',
        '    1llllgglg1',
        '   1llllllllll1',
        '  1llll111222l1',
        '  1l1l1uuu122l1',
        ' 1g1v1111112551', 
        ' 1g21v1hhh12151',
        '  12511hhh12151',
        '  152a1hhh1221',
        '   1aa1hhh12a1',
        '    1a1hhh121',
        '     1a1hh11',
		'     1119h11                            ',
		'     1611h111                           ',
		'    14441h1641                          ',
		'    1444111141                          ',
		'    1442b12211                        ',
		'    111221121f1                       ',
		'   13mm111m13ef1                       ',
		'   1b3mmmmm2eff1                       ',
		'   1eb311111ef1                        ',
		'    1ee1   1ff1                        ',
		'     11     11                         '
		]);
        },
        width:180,
        height:180},//218 //side attacc
    {
        draw: function() {
            imageCode("lucas",[
		'          11',
		'       111ll1',
		'    111llggll1',
		'   1llllllggl1',
		'  1llllllllll1',   
		' 1lllllll22ll1',                       
		'1llllll222221     111                 ',
		'1lllll2222221    1uuu1                ',
		'1gll2l2222121    11uuu1                ',
		' 1gl2222221221  1hh1uu1                ',
		' 1ggl2aaa2221  1hhhh11                  ',
		'  1552aaa2291 1hhhh1                  ',
		'   152aaa191 1hhhi1 111                    ',
		'    1522291 1hhii111vv1                   ',
		'     11911 1hhi11   11                   ',
		'    14461 1hi1                        ',
		'    1444111hi1                         ',
		'   1614j25111                          ',
		'   111422261                           ',
		'  1mmm111m11 1                         ',
		'1191mmmmm1h9181                        ',
		'153911111fg3351                        ',
		'15111    19351                         ',
		' 181      151                          ',
		'  11       1                           ',
]);
        },
        width:180,
        height:180},//219 
    {
        draw: function() {
            imageCode("lucas",[
		'                                       ',
		'                                       ',
		'           111                         ',
		'          1lll1                        ',
		'      1111gllll1                       ',
		'    11llllggllll1                      ',
		'   1llllllllglll1                      ',
		'  1llllllllllllll1                     ',
		'  1gllllggllllggl1                     ',
		'  1glllllll2222ll1                     ',
		' 111llaa2a2222a21                      ',
		' 1a1l222212222121                      ',
		' 1a2g222212222121                      ',
		' 1222222212222121                      ',
		'  12aa22222222221                      ',
		'   1aaa222222221                       ',
		'   1aaaa221112a1                       ',
		'    1aaa22222a1                        ',
		'     112222221                         ',
		'       111111                          ',
		        ]);
        },
        width:180,
        height:180},//220 face
    {
        draw: function() {
            imageCode("lucas",[
		'    11',    
		'   1ll111',
		'  1llglgl11',      
		'  1lgggglll1',
		' 1llllllllll1',
		' 1ll2222lllll1',
		' 1ll2222222ll1',
        '11l225222522l11',
		'121221222122121                        ',
		'122221222122221                        ',
		' 11aa22222aa511                        ',
		'1521a21112aa1521                       ',
		'1221a21t12a14221                       ',
		' 14415222514441                        ',
		' 1444115114441                         ',
		'  16644444661                          ',
		'  1jj66666jj1                          ',
		'   1jjjjjjj1                           ',
		'   166666661                           ',
		'  1mmmmmmmmm1                          ',
		'  1mmmmmmmmm1                          ',
		'113mmm111mmm311                        ',
		'18e311   113e81                        ',
		' 1ee1     1ee1                         ',
		'  11       11                          ',
		]);
        },
        width:180,
        height:180},//221 knocboack / down attack
    {
        draw: function() {
            imageCode("lucas",[
        '           11',
        '        111gl1',
        '      11llggll1',
        '     1llllgglg1',
        '    1llllllllll1',
        '   1lllllll222l1',
        '   1llll222222l1',
        '  1ggl2225222551', 
        '  1g2g2221222151',
        '   1252221222151',
        '   152aaa222221',
        '    1aaaa2222a1',
        '     1aaa21121',
        '      1a22221',
		'       11911                             ',
		'      1466641                          ',
		'     14411jj1                          ',
		'     1422216611                        ',
		'    1112221j1bf1                       ',
		'   13mm111md3ef1                       ',
		'   1b3mmmmmdeff1                       ',
		'   1eb311111ef1                        ',
		'    1ee1   1ff1                        ',
		'     11     11                         '
		]);
        },
        width:180,
        height:180},//222 //neutral attacc
    {
        draw: function() {
            imageCode("lucas",[
		'        11',
        '      11gl1',
        '    11gggll1',
        '   1lllllglg1',
        '  1lllllllll1 ',
        ' 1lllllllllll1',
		' 1lllllllllll1                        ',
		'1llllllllllll1                        ',
		'1lllllllllll21                        ',
		' 1llllllllll21                        ',
		' 15llllllll21                         ',
		'  15lllllg2a1                          ',
		'   1222222a1  111                      ',
		'    1222211  1221                   ',
		'    1111166111221                   ',
		'   14j6664441421                   ',
		'  141jjjj144441                    ',
		'  121666661111                        ',
		'  121444444f                           ',
		'   1mmmmmmm1                           ',
		'    1mm1mm1                           ',
		'    133133311                          ',
		'    1ff1f88f1                          ',
		'     11 1111                           ',
		            
		  ]);
        },
        width:180,
        height:180},//223 
    {
        draw: function() {
            imageCode("lucas",[
		  '                                       ',
		'                                       ',
"000000 000011",
"00000 00111ll1",
"0000 111llggll1",
"000 1llllllggl1",
"00 1llllllllll1",
"0 1lllllll22y1",
" 1llllll222221",
" 1glll2l222121",
"0 1gl2222221221",
"0 1ggl2aaa2221",
"00 1aa2aaa2251",
"00 01a2aaa151",
"00 001a22221",
"00 00011cc1",
		
		'     1jj6641                          ',
		'     1666444111                        ',
		'     1jj14444251                       ',
		'    1j6661112221                       ',
		'    1jjjj1mm111                        ',
		'    11111mm11                          ',
		'     1mmmm1221                         ',
		'      11113331                         ',
		'         13eeb1                        ',
		'         1eeebb1                       ',
		'         111111                        ',
		    ]);
        },
        width:180,
        height:180},//224 up attack
    {
        draw: function() {
            imageCode("lucas",[
        '           11',
        '        111gl1',
        '      11llggll1',
        '     1llllgglg1',
        '    1llllllllll1',
        '   1lllllll222l1',
        '   1llll222222l1',
        '  1ggl2225222551', 
        '  1g2g2221222151',
        '   1252221222151',
        '   152aaa222221',
        '    1aaaa2222a1',
        '     1aaa21121',
        '      1a22221',
		'       11911  11                            ',
		'      14666411221                       ',
		'     14411j414221                      ',
		'     14222166111                        ',
		'    1112221j1bf1                       ',
		'   13mm111md3ef1                       ',
		'   1b3mmmmmdeff1                       ',
		'   1eb311111ef1                        ',
		'    1ee1   1ff1                        ',
		'     11     11                         '
		            ]);
        },
        width:180,
        height:180},//225 PK FIRE!!!
                        //SNAKE
    {
        draw: function() {
            imageCode("snake",[
        '    111',
        '   1qww1',
        '   126613',
        '   14461 3',
        '   14311 3',
        '    11qq1 ',
        '    131131',
        '   1313211',
        '   1212331',
        '   131www1',
        '   1311441',
        '   51114q1',
        '   1q1q4q1',
        '   313441',
        '   1133331',
        '   3133331',
        '   311231',
        '   113221',
        '   313321',
        '    11231',
        '    31331',
        '    312331',
        '    113231',
        '    111331',
        '    1q1w11',
        '   1qw1ww1',
        '   1111qw1',
        '     1qww1',
        '     11111'
        ]);
        },
        width:160,
        height:160},//226 idle/walk 1
    {
        draw: function() {
            imageCode("snake",[
        '    111',
        '   1qww133',
        '   12661  3',
        '   14461   ',
        '   14311   ',
        '    11qq1',
        '    131321',
        ' 1 12312331',
        '141133113331',
        '144133311131',
        ' 1q11111q41',
        '  111qq14q1',
        '    1114431',
        '    133331',
        '    123231',
        '   123331',
        '   122311',
        '  13331131',
        '  12311331',
        '  123113331',
        '  1333113331',
        '   1331 11ww1',
        '   1311   1ww1',
        '   1ww1  1ww1',
        '   1qw1  111',
        '  1qw1',
        '  111'
        ]);
        },
        width:160,
        height:160},//227 walk 2
    {
        draw: function() {
            imageCode("snake",[
        '    111',
        '   1qww13',
        '   12661 3',
        '   14461  3 ',
        '   143111  ',
        '    11qq1',
        '    311231',
        ' 15 1231331',
        '14113331311',
        '14443313341',
        ' 1q4q11111',
        '  11wqqw15',
        '   1113113',
        '   1333231',
        '  12133331',
        ' 133113231',
        ' 133313221',
        ' 123113321',
        ' 123312331',
        ' 1331 13231',
        '  131  133311',
        '  131   111ww1',
        '  111     11w1',
        ' 1ww1      1q1',
        '1ww1       11',
        '111'
        ]);
        },
        width:160,
        height:160},//228 walk 3
    {
        draw: function() {
            imageCode("snake",[
        '        111',
        '       1qww133',
        '     3112661  3',
        ' 311133144111',
        '14444131431331',
        '141443131113131',
        ' 313111211321331',
        '      1131ww1331',
        '       131441111',
        '       133144431',
        '       31331www3',
        '        1wqw111',
        '        113331',
        '       1122331',
        '      322331',
        '     5133311',
        '     32231131',
        '     13311331',
        '     12331331',
        '     133311331',
        '     1331111ww1',
        '     1331   1w1',
        '      131  1ww1',
        '     1ww1  1111',
        '     1qw1',
        '     1qw1',
        '    1qw1',
        '    111'
        ]);
        },
        width:160,
        height:160},//229 punch
    {
        draw: function() {
            imageCode("snake",[
        '',
        '    111',
        '   1qww111',
        '   1266133113',
        '   14411111333111  111',
        '   1431331131113311ww11',
        '11111333313113323111111',
        '44113333311113231111111111',
        '144412212212123331111111ww11',
        '11ww1333111111121221121wwww1',
        ' 111111111111113331333311141',
        '   111111    111132231111111',
        '               111111'
        ]);
        },
        width:160,
        height:160},//230 crawl 1
    {
        draw: function() {
            imageCode("snake",[
        '   111',
        '  1qww111',
        '  1266133113',
        ' 3144111113331113 1111',
        '11143133113111331331ww1',
        '14111333331133231111111',
        '111112211231323111111111',
        '111133331131133311111ww11',
        '13113223111121222121wwww1',
        '1q444qq111111333333311141',
        '111qqq111  11132311111111',
        ' 1111111    11131111',
        '              111'
        ]);
        },
        width:160,
        height:160},//231 crawl 2
    {
        draw: function() {
            imageCode("snake",[
        '     111',
        '    1qww1',
        '    1266133',
        '   1144111 3',
        '  1q14q1qq11',
        '  12111113221',
        '  122113133331',
        ' 1212133112121',
        ' 1111332131321',
        ' 1221111111ww1',
        ' 1333113131441',
        ' 1221212211441',
        ' 1333133314411',
        '  13313331ww1',
        '   11322311111',
        '   113331331w1',
        '  1w1333331ww1',
        '  1w1133311111',
        '   1111111'
        ]);
        },
        width:160,
        height:160},//232 crouch
    {
        draw: function() {
            imageCode("snake",[
    '',
    '',
    '',
    '       1111',
    '      1qqww1',
    '      122331',
    '      114441',
    '     1313441',
    '   1wqq111111',
    '  13333311331',
    ' 132312231321  15',
    ' 13331111111111111',
    ' 13331171777711771',
    '  1444445111111111',
    '  144444514441',
    '   51111114445',
    '    113231111',
    '     13233331',
    '     133333321',
    '     1323111331',
    '     1223113331',
    '     1233111121',
    '     1332313321',
    '   113231 11331',
    ' 1133331   131',
    '1www111    131',
    '1ww1       111',
    '1qw1       1ww1',
    ' 11         1ww1'
    ]);
        },
        width:160,
        height:160},//233 gun
    {
        draw: function() {
            imageCode("snake",[
    '     9999',
    '   99www999',
    '  9wwwqqwwq9',
    ' 99ww9wwwww99',
    '11919ww9ww91w9',
    '511555559w919',
    '111155555951',
    '9w9494111111',
    '9944w4854451',
    ' 944w44444q',
    '9qqw9w4w4qq',
    ' 9w999wqqq9'
    ]);
        },
        width:160,
        height:160},//234 portrait
                        //Cut man stage
    {
        draw: function() {
            imageCode("sonic_stage",[
		    '77777777777w3777',
		    'qqqqqqqqqqqw37qq',
		    '77wqqqqqqqqw37qq',
		    'qqwqqqqqqqqw37qq',
		    'qqwqqqqqqqqw37qq',
		    'qqwqqqqqqqqw37qq',
		    'qqwwwwwwwwww3www',
		    '777777777w333333',
		    'qqqqqqqqqw777777',
		    'qqqqqqqqqw7qqqqq',
		    'qqqqqqqqqw7qqqqq',
		    'qqqqqqqqqw7qqqqq',
		    'qqqqqqqqqw7qqqqq',
		    'qqqqqqqqqw7qqqqq',
		    'wwwwwwwwww7qqqqq',
		    '3333333333wwwwww',
		    ]);
        },
        width:160,
        height:160},//235 //ground
    {
        draw: function() {
            imageCode("sonic_stage",[
		    '77777777777w3777',
		    'qqqqqqqqqqqw37qq',
		    'qqqw777777777777',
		    'qqqw7qqqqqqqqqqq',
		    'qqqw7qqqqqqqqqqq',
		    'qqqw7qqqqqqqqqqq',
		    'wwww7qqqqqqqqqqq',
		    '33337qqqqqqqqq77',
		    '777777777wqqqq7q',
		    'qqqqqqqqqwwwww7q',
		    'qqqqqqqqqwqqqq7q',
		    'qqqqqqqqqwqqqq7q',
		    'qqqqqqqqqwqqqq7q',
		    'qqqqqqqqqwwwww7q',
		    'qqqqqqqqqw3333ww',
		    'wwwwwwwwww333333'
		    ]);
        },
        width:160,
        height:160},//236 //ground 2
    {
        draw: function() {
            imageCode("sonic_stage",[
		    '7777777777777777',
		    'qqqqqqqqqqqqqqqq',
		    'qq7wqqqqqqqqq7wq',
		    'qqwwqqqqqqqqqwwq',
		    'wwwwwwwwwwwwwwww',
		    '3333333333333333',
		    '33wwwwwwwwwwww33',
		    '337qqqqqqqqqqw33',
		    '337qqqqqqqqqqw33',
		    '33wwwwwwwwwwww33',
		    '7777777777777777',
		    'qqqqqqqqqqqqqqqq',
		    'qq7wqqqqqqqqq7wq',
		    'qqwwqqqqqqqqqwwq',
		    'wwwwwwwwwwwwwwww',
		    '3333333333333333'
		    ]);
        },
        width:160,
        height:160},//237 //platform
    {
        draw: function() {
            imageCode("sonic_stage",[
		    '',
		    '',
		    '  ffffffffffff',
		    '  f          7',
		    '  f          7',
		    '  f          7',
		    '  f          7',
		    '  f          7',
		    '  f          7',
		    '  f          7',
		    '  f          7',
		    '  f          7',
		    '  f          7',
		    '  f77777777777',
		    ]);
        },
        width:160,
        height:160},//238 //back
                        //Mario 3
    {
        draw: function() {
            imageCode("final",[
		    ' 55555555555555',
		    '55wwwwqqqqwwww55',
		    '5wwwwwwwwqqqwww5',
		    '5qq555qqqqq55qw5',
		    '5wwqq5555qqq5qq5',
		    '5wwqqqqq5qqq55q5',
		    '5qq55qqq55qqq5q5',
		    '5wwq55qqq5qqq5q5',
		    '5wwqq55qq5qqq5q5',
		    '5wwqq55qq5qqq5q5',
		    '5ww555qq55qqq5q5',
		    '5qq5qqqq5qqq55q5',
		    '5wwqqqqq5qqq5qq5',
		    '5wwqqq55qqq55qq5',
		    '55wwq55qq555qq55',
		    ' 55555555555555'
		    ]);
        },
        width:160,
        height:160},//239 //bloc 
    {
        draw: function() {
            imageCode("final",[
		    '',
		    '   555     555',
		    ' 553335  553335',
		    '5335553553355535',
		    '3553335335533353',
		    '5333333553333335'
		        ]);
        },
        width:160,
        height:160},//240 //wet 
    {
        draw: function() {
            imageCode("final",[
		    ' 555555555555555',
		    '55wwwwqqqqwwwwqq',
		    '5wwqqqqqq5555qqq',
		    '5qq555qqqqqq555q',
		    '5wwqq5555qqqqq55',
		    '5wwqqqqq55qqqqqq',
		    '5qq55qqqq55qqqqq',
		    '5wwq55qqqq55qqqq',
		    '5wwqq55qqqq5qqqq',
		    '5wwqq55qqqq5qqqq',
		    '5ww555qqqq55qqqq',
		    '5qq5qqqqqq5qqqqq',
		    '5wwqqqqq555qqqqq',
		    '5wwqqq555qqqq555',
		    '55wwq55qqqq5555q',
		    ' 555555555555555'
		    ]);
        },
        width:160,
        height:160},//241 //wide bloc 1 
    {
        draw: function() {
            imageCode("final",[
		    '5555555555555555',
		    'qqwwwwqqqqwwwwqq',
		    'q5555qqqq5555qqq',
		    'qqqq555qqqqq555q',
		    '5qqqqq555qqqqq55',
		    '55qqqqqq55qqqqqq',
		    'q55qqqqqq55qqqqq',
		    'qq55qqqqqq55qqqq',
		    'qqq5qqqqqqq5qqqq',
		    'qqq5qqqqqqq5qqqq',
		    'qq55qqqqqq55qqqq',
		    'qq5qqqqqqq5qqqqq',
		    '555qqqqq555qqqqq',
		    '5qqqq5555qqqq555',
		    'qqq5555qqqq5555q',
		    '5555555555555555'
		    ]);
        },
        width:160,
        height:160},//242 //wide bloc 2 
    {
        draw: function() {
            imageCode("final",[
		    '555555555555555',
		    'qqwwwwqqqqqwww55',
		    'q5555qqqqq55qqw5',
		    'qqqq555qqqq55qq5',
		    '5qqqqq555qqq5qq5',
		    '55qqqqqq5qqq55q5',
		    'q55qqqqq55qqq5q5',
		    'qq55qqqqq5qqq5q5',
		    'qqq5qqqqq5qqq5q5',
		    'qqq5qqqqq5qqq5q5',
		    'qq55qqqq55qqq5q5',
		    'qq5qqqqq5qqq55q5',
		    '555qqqqq5qqq5qq5',
		    '5qqqq555qqq55qq5',
		    'qqq5555qq555qq55',
		    '555555555555555'
		    ]);
        },
        width:160,
        height:160},//243 //wide bloc 3
    {
        draw: function() {
            imageCode("final",[
		    '             555555',
		    '           5511111155',
		    '          511111111115',
		    '         51111111111115',
		    '         51111511511e15',
		    '        5111115115111e15',
		    '        5111115115111e15',
		    '       511111111111111115555',
		    '     5551111111111111111111155',
		    '   5511111111111111111111111115',
		    '  5111111111111111111111111e115',
		    ' 511111111111111111111111111e115',
		    ' 511111111111111111111111111e115',
		    '511111111111111111111111111ee115',
		    '511111111111111111111111eeee115',
		    ' 5111111e1111111111111111ee155',
		    ' 51e111ee111111ee11111111ee15',
		    '  511eee1111111ee1111111ee115',
		    '   551111111111ee111e1111115',
		    '     55511e111ee155111ee155',
		    '        511eeee115 551115',
		    '         55111155    555',
		    '           5555'
		    ]);
        },
        width:320,
        height:320},//244 //cloud
                        //marth
    {
        draw: function() {
            imageCode("marth",[
        '              111111',
        '             11322211',
        '             14322221',
        '             132z2221',
        '             11z1zz21',
        '              1z1z22111',
        '             11zzz216511',
        '             1z1111z1651',
        '             11wwq11161111',
        '             1w111qq111ad11',
        '             1wwwqqq11aadd1',
        '            111w11q111assd1',
        '            1z11wq1z11assd1',
        '           11z11111111assd1',
        '           1zz11wqq1111ad11',
        '          11x111wqq1w1111111',
        '          1xz11wwqq1w1zx1151',
        '         11zz11wq11qz1111551',
        '        11c11111111zzx155511',
        '        1cc1  1zz111zz15551',
        '       11c11  1zz1 1zz11511',
        '      11c11   1zz1 1zz1111',
        '     11c11   11r11 11rz1',
        '    11c11    1zr1   1zr1',
        '   11c11     1rz1   1rz11',
        '  11c11      1zr1   11rr1',
        ' 11c11       1r11    1zr1',
        '11c11        1z11    11z11',
        '1c11         1111     11e1',
        '111          1re1     1re1',
        '           111ee1    11ee1',
        '           1zzre1    1zz11',
        '           111111    1111',
        ]);
        },
        width:240,
        height:240},//245 //standin
    {
        draw: function() {
            imageCode("marth",[
            '',
        '                   1111',
        '      111111     111661',
        '     11322211   1166511',
        '     14322221111166511',
        '    1132z222151165551',
        '    151z1zz2155561111',
        '    161z1z21156611',
        '    161zzz1165511111',
        '    11z1111z1611sss11',
        '     111wwq111z11sss11',
        '      1w111qq1zzx11ss1',
        '      11wwwqq111zzx111',
        '       1111111q111xzx1',
        '      11x11qqq1q111zz1',
        '     11x1w1wqq11q11111',
        '    11xzz1wwq1qq11',
        '   11xzzx1wq11qxx11',
        '  11xzzx1111111zzx11',
        ' 11c11rrrrrer111zzz111',
        '11c1111111ree1111zrrz11',
        '1c11     1111z1 111zrr111',
        '111         111   111z1e11',
        '                    11ere1',
        '                     11ee1',
        '                      1zz1',
        '                      1111'
        ]);
        },
        width:240,
        height:240},//246 //walk 1
    {
        draw: function() {
            imageCode("marth",[
            '',
        '               ',
        '      111111   1111    ',
        '     1132221111165111  ',
        '     1432222151665551111',
        '    1132z222116655556661',
        '    151z1zz2166556665111',
        '    161z1z216666666111',
        '    161zzz1165555111',
        '    11z1111z161111111',
        '     111wwq111z11sss11',
        '      1w111qq1zzx1sss1',
        '      11wwwqq111zx1ss1',
        '       1111111q11zx111',
        '      11c11qqq1q11xzx1',
        '     11c111wqq11q11zz1',
        '    11c11 1wqq1q111111',
        '   11c11 1wqq1zx1',
        '  11c11  11111zx11111',
        ' 11c11    1x1zxx11er1',
        '11c11     1z1zx1zxee11',
        '1c11      111zxxxr11z1',
        '111         1zxx111111',
        '            1xx11',
        '            1111',
        ]);
        },
        width:240,
        height:240},//247 //walk 2
    {
        draw: function() {
            imageCode("marth",[
            '',
        '              11111',
        '      1111111116661',
        '     113222116655511',
        '     143222216555551',
        '    1132z2221551111111',
        '    151z1zz215116666611',
        '    161z1z2111165555561',
        '    161zzz1165511111111',
        '    11z1111z1611sss11',
        '     111wwq111z11sss11',
        '      1w111qq1zzx11ss1',
        '      11wwwqq111zzx111',
        '       1111111q111xzx1',
        '      11c11qqq1q111zz1',
        '     11c111wq111q11111',
        '    11c111ww1zq111',
        '   11c11 1w1zzqq1',
        '  11c11  11zzxq111',
        ' 11c11  11zzx111111',
        '11c11   1zzx11111111',
        '1c11    11zzx111111111',
        '111      111zzer11z1e11',
        '           111ee111ere1',
        '             11z1 11ee1',
        '              111  1zz1',
        '                   1111'
        ]);
        },
        width:240,
        height:240},//248 //walk 3
    {
        draw: function() {
            imageCode("marth",[
            '111',
            '1c11',
            '11c11',
            ' 11c11',
            '  11c11',
            '   11c11',
            '    11c11',
            '     11c11',
            '      11c11                     1111',
            '       11c1111     111111     111661',    
            '        111zz1    113222111  1166511',
            '          1zz11   14322221111165511',
            '          111z1111132z222151165551',
            '            11zz11q1z1zz2155561111',
            '             11zz1w1z1z21156611',
            '              1111w1zzz1165511111',
            '                 11z1111z1611sss11',
            '                  111wwq111z11sss11',
            '                   1w111qq1zzx11ss1',
            '                   11wwwqq111zzx111',
            '                    1111111q111xzx1',
            '                     111qqq1q111zz1',
            '                   111w1wqq11q11111',
            '                 111zz1wwq1qq11',
            '                 1zxzx1wq11qww11',
            '                 1xz11111111zzw11',
            '                 1zx1      11zzz111',
            '                 1x11       11zxxz11',
            '                 1z1         11xzxx111',
            '                1111          1111z1e11',
            '                1re1             11ere1',
            '               11ee1              11ee1',
            '               1zre1               1zz1',
            '               11111               1111'
            ]);
        },
        width:240,
        height:240},//249 //slice
    {
        draw: function() {
            imageCode("marth",[
        '                               111',
        '                              11c1',
        '                             11c11',
        '                            11c11',
        '                           11c11',
        '                          11c11',
        '              111111     11c11',
        '             11322211   11c11',
        '             14322221  11c11',
        '             132z2221111111',
        '             11z1zz21zz111',
        '              1z1z211zz1',
        '             11zz11zz111',
        '            11z11zzzz151',
        '          11161zzzz1161111',
        '     1111116611zz111511ad11',
        '     166666655111wqqq1aadd1',
        '     11555555511w111q1assd1',
        '      11555555111wqq11assd1',
        '       155555551111111assd1',
        '       155555551wqq1111ad11',
        '       116555511wqq1w11111',
        '        11155511wqq1w1zx1',
        '          1115111wq1z1111',
        '             11z111zz1',
        '              1zz11zz1',
        '              1zz11zz11',
        '              1zz11zzx1',
        '              11x111xz1',
        '               1zx11zx1',
        '               1xz11xz11',
        '               1zx111x11',
        '               1x11 1zx1',
        '               1z1  1zx1',
        '               1111 1111',
        '               1re1 1rr1',
        '              11ee1 1ee11',
        '              1zre1 11zz1',
        '              11111  1111',
        ]);
        },
        width:240,
        height:240},//250 //northeast sword
    {
        draw: function() {
            imageCode("marth",[
        '   111',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1c1 ',
        '   1111  111111',
        '   1zx1 11322211',
        '   1xx1 14322221',
        '   11z11132z2221',
        '    1zx111z1zz21',
        '    1zz111z1z22111',
        '    11zx111zz216511',
        '     11z1z1111z16511',
        '      11q1wwq11161111',
        '111111111w111qq111ad11',
        '166666111wwwqqq11aadd1',
        '1155555511w11q111assd1',
        ' 1155555511wq1z11assd1',
        '  155555551111111assd1',
        '  155555551wqq1111ad11',
        '  116555511wqq1w11111',
        '   11155511wqq1w1651',
        '     1115111q11z1111',
        '       111z111zz1',
        '         1zz11zz1',
        '         1zz11zz11',
        '         1zz11zzx1',
        '         11x111xz1',
        '          1zx11zx1',
        '          1xz11xz1',
        '          1zx111x11',
        '          1z1  1zx1',
        '          1111 1111',
        '          1re1 1rr1',
        '         11ee1 1ee11',
        '         1zre1 11zz1',
        '         11111  1111'
    ]);
        },
        width:240,
        height:240},//251 //north sword
    {
        draw: function() {
            imageCode("marth",[
            '',
        '                         11111',
        '                 1111111116661',
        '                113222116655511',
        '                143222216555551',
        '               1132z2221551111111',
        '               151z1zz215116666611',
        '               161z1z2111165555561',
        '               161zzz1165511111111',
        '               11z1111z1611sss11',
        '                111wwq111z11sss11',
        '                 1w111qq1zzx11ss1',
        '                 11wwwqq111zzx111',
        '                 11111111q111xzx1',
        '                11zz11qqq1q111zz1',
        '                1zz111wq111q11111',
        '               11zz11ww1zq111',
        '              11zz111w1zzqq1',
        '           1111zzz1  11zzxq111',
        '       1111ccc1zz1  11zzx111111',
        '   1111ccccc11111  1zzx11111111',
        '111ccccc1111       11zzx111111111',
        '1ccc1111            11zzer11z1e11',
        '1111                 111ee111ere1',
        '                       11z1 11ee1',
        '                        111  1zz1',
        '                             1111'
        ]);
        },
        width:240,
        height:240},//252 //down slice
    {
        draw: function() {
            imageCode("marth",[
        
        '111',
        '1c11',
        '11c11',
        ' 11c11',
        '  11c11',
        '   11c11',
        '    11c11',
        '     11c11      111111',
        '      11c11    11322211',
        '       11c11   14322221',
        '        11c11  132z2221',
        '         1zz11 11z1zz21',
        '         1zzz11 1z1z22111',
        '          11zz111zzz216511',
        '           11zz1z1111z1651',
        '            11x11wwq11161111',
        '             111w111qq111ad11',
        '               1wwwqqq11aadd1',
        '                1w11q111assd1',
        '                11wq1z11assd1',
        '                 1111111assd1',
        '                11wqq1111ad11',
        '                11wqq1w1111111',
        '                1wwqq1w1zx1151',
        '                1wq11qz1111551',
        '                11111zzx155511',
        '                1zz111zz15551',
        '                1zz1 1zz11511',
        '                1zz1 1zz1111',
        '               11r11 11rz1',
        '               1zr1   1zr1',
        '               1rz1   1rz11',
        '               1zr1   11rr1',
        '               1r11    1zr1',
        '               1z11    11z11',
        '               1111     11e1',
        '               1re1     1re1',
        '             111ee1    11ee1',
        '             1zzre1    1zz11',
        '             111111    1111',
        ]);
        },
        width:240,
        height:240},//253 //standin cut
    {
        draw: function() {
            imageCode("marth",[
    '              111111111',
    '           111222222222111',
    '         112222222229292221',
    '        129222222992992222211',
    '       12222222222999922222221',
    '      1222222222222292222222221',
    '     122222222xxx22222222x2xx221',
    '    19222999922222xx22222xx22x21',
    '    19999111111122x22x2xx22x22221',
    '    199911111111122222xx222222221',
    '   199911111111111122222222222221',
    '  1999119999999911111222222222221',
    '  19991999222222999111222222222221',
    ' 199999992222222222221222222222221',
    ' 199999922222222222222112222222921',
    '1991999922922222222222222222222921',
    '1991999999222222222292222222222921',
    '1919999999222222222192222222222921',
    '1119999912222212221x12222222222921',
    '1x1999911222221211xxx1222222229921',
    '1x199911122221211xx111122222229921',
    ' 1 1911x12222111111xxx192292229921',
    '   1191912221911xxxxxxx1229929991',
    '   1111111221111111xxxx1929999921',
    '    191x912111zx1z111xz1929999921',
    '    191xx121xxx41144xzz192199921',
    '     11zxx11zxxxxxxzzzz121119921',
    '      1zzxx1zxxzzzzzzz121xx1921',
    '      1zzzzxzzz44zzzzx121xx191',
    '      1zzzzzzzzzz44zzx121x1121',
    '      1zzzzzzzzzzz4zzx12111121',
    '      1zzzz11zzzz4zzzxx112921',
    '      1zzzzz11zzzzzzxxxx19921',
    '       1zzzzzzzzzzzx1xxx19921',
    '       1zzzz1zzzzzx1xxxx19991',
    '        1zzzzzzzzx11zzzz19991',
    '         1zzzzzzz11zzzzzz1921',
    '          1zzzz1111zzzzzz1921',
    '           11111111zzzzzzz111',
    '            11111zzzzzzzzz1',
    '             111zzzzzzzz11',
    '              1111111111'
    ]);
        },
        width:240,
        height:240},//254 //portrait
                        //item
    {
        draw: function() {
            imageCode("marth",[
    '  11111111111111',
    ' 1333333333333331',
    '132222222222222231',
    '132222222222222231',
    '111111111111111111',
    '144441114411414141',
    '144114144141414141',
    '144114144141414141',
    '144114144141414141',
    '144114144141414141',
    '144441144141414141',
    '144111144141444441',
    '144111114411441441',
    '111111111111111111',
    '132222222222222231',
    '132222222222222231',
    ' 1333333333333331',
    '  11111111111111'
    ]);
        },
        width:120,
        height:120},//255 //pow block
                        //sans
    {
        draw: function() {
            imageCode("sans",[
        '       111111111',
        '     11qqqqqqqqq11',
        '    1qqqqqqqqqqqqq1',
        'wwww1qqqqqqqqqqqqq1',
        '   12222222222222221',
        '   12221112222222221',
        '   12221112222222221',
        '   11221112222222211',
        '    112222222112211',
        '   1222222212221121',
        '   1111111111221221',
        '   112121212222121',
        '    11111122221111',
        '    122222222114441',
        '    1111111114444441',
        '      11211444111111',
        '     14111441133311',
        '     11ee1411333331',
        '     11f111331333331',
        '     11eee1313133331',
        '     111111313333331',
        '     111ff131333331',
        '      111113311111',
        '      155511333331',
        '       1555111111',
        '       155555111',
        '       1111111',
        '      111666661',
        '      166661111',
        '       11111'
        ]);
        },
        width:240,
        height:240},//256 //standin
    {
        draw: function() {
            imageCode("sans",[
        '       111111111',
        '     11qqqqqqqqq11',
        '    1qqqqqqqqqqqqq1',
        'wwww1qqqqqqqqqqqqq1',
        '   12222222222222221',
        '   12221112222222221',
        '   12221112222222221',
        '   11221112222222211',
        '    112222222112211',
        '   1222222212221121',
        '   1111111111221221',
        '   112121212222121',
        '    11111122221111',
        '    122222222114441',
        '    1111111114444441',
        '      11211444111111',
        '     14111441133311',
        '     11ee1411333331',
        '     11f111331333331',
        '     11eee1313133331',
        '     111111313333331',
        '     111ff131333331',
        '      111113311111',
        '    11155551333331',
        '    16615555111111',
        '    16661551151661',
        '     116611  11661',
        '       1661 16611',
        '        11  1111'
        ]);
        },
        width:240,
        height:240},//257 //walk
    {
        draw: function() {
            imageCode("sans",[
        '         111111111',
        '       11qqqqqqqqq11',
        '      1qqqqqqqqqqqqq1',
        '   www1qqqqqqqqqqqqq1',
        '     12222222222222221',
        '     12112222211122221',
        '     12112222211122221',
        '     12112212211122221',
        '      122211122222121',
        '     1122222222212211',
        '     121111111111221',
        '     121212121212221',
        '      121111111222111',
        '      1122222222211441',
        '     141111111111144141',
        '     144122212214441311',
        '    1314411121114413331',
        '   1333111eeeee11133331',
        '   1311331fffff133133331',
        '   13331311eee1131313331',
        '   1331331fffff131333331',
        '    1313311111113133331',
        '     11331555551331111',
        '      1115555555133331',
        '      155555155551111',
        '       1555551555551',
        '       1111111511151',
        '      1166661116661',
        '     1666661 1666661',
        '      11111   11111'
    ]);
        },
        width:240,
        height:240},//258 //diagon ally
    {
        draw: function() {
            imageCode("sans",[
        '          111111111',
        '        11qqqqqqqqq11',
        '       1qqqqqqqqqqqqq1',
        '   wwww1qqqqqqqqqqqqq1',
        '      12222222222222221',
        '      12221112222222221',
        '      12221112222222221',
        '      11221112222222211',
        '       112222222112211',
        '      1222222212221121',
        '      1111111111221221',
        '      112121212222121',
        '       11111122221111',
        '       122222222114441',
        '       1111111114444441',
        '        11211444111111',
        '       14111441133311',
        '      111ee1411333331',
        '    11311f111331333331',
        '  1133311eee1313133331',
        '1121333111111313333331',
        '1222131111ff131333331',
        '122111  111113311111',
        ' 11     155511333331',
        '         1555111111',
        '         155555111',
        '         1111111',
        '        111666661',
        '        166661111',
        '         11111'
        ]);
        },
        width:240,
        height:240},//259 //hand out
    {
        draw: function() {
            imageCode("sans",[
        '      111111111',
        '    11qqqqqqqqq11',
        '   1qqqqqqqqqqqqq1',
        'www1qqqqqqqqqqqqq1',
        '  12222222222222221',
        '  12221112222222221',
        '  12221112222222221',
        '  11221111222222211',
        '   112212212112211',
        '  1222212212221121',
        '  1111112221221221',
        '  112121211122121',
        '   11111133311111',
        '   122221333314411',
        '   1111111333314441',
        '      1111333331111',
        '     1121113333131',
        '    14111413333131',
        '    11ee1413111331',
        '    11f11133333331',
        '    11eee133333331',
        '    1111113333331',
        '    111ff13333331',
        '     111113333331',
        '     155511333331',
        '      1555511111',
        '      155555511',
        '      1111111',
        '     111666661',
        '     166661111',
        '      11111',
    ]);
        },
        width:240,
        height:240},//260 //hand up
    {
        draw: function() {
            imageCode("sans",[
        '      111111111',
        '    11qqqqqqqqq11',
        '   1qqqqqqqqqqqqq1',
        'www1qqqqqqqqqqqqq1',
        '  12222222222222221',
        '  12221112222222221',
        '  12221112222222221',
        '  11221112222222211',
        '   112222222112211',
        '  1222222212221121',
        '  1111111111221221',
        '  112121212222121',
        '   11111122211111',
        '   122222221444411',
        '   1111111144444441',
        '    11111444411111',
        '    11211441133331',
        '   141114413333131',
        '   11ee14133333131',
        '   11f111113331331',
        '    11eee13333131',
        '    1111133331331',
        '    11f1333313331',
        '    1112133133331',
        '     12221133311',
        '    122215511151',
        '    12115555551',
        '     1 1511111',
        '      111222221',
        '      122221111',
        '       11111'
        ]);
        },
        width:240,
        height:240},//261 //hand down
    {
        draw: function() {
            imageCode("sans",[
        '       111111111',
        '     11qqqqqqqqq11',
        '    1qqqqqqqqqqqqq1',
        ' wwwwqqqqqqqqqqqqq1',
        '   12222222222222221',
        '   12112222211122221',
        '   12112222211122221',
        '   12112212211122221',
        '    122211122222121',
        '   1122222222212211',
        '   121111111111221',
        '   121212121212221',
        '    121111111222111',
        '    1122222222211441',
        '   141111111111144111',
        '   1441122212144413331',
        '    1441111214441333331',
        '     1111ee1e1411333331',
        '     1331fffff1333333331',
        '    111311eee11333133331',
        '   122111511fff131313331',
        '   121555555111131331111',
        '    11555555555133131221',
        '     1555155555513331221',
        '     155551155555111111',
        '      15111115555551',
        '     1112221 1555511',
        '     1222111  1111221',
        '     1111    12222211',
        '              11111 ',
        ]);
        },
        width:240,
        height:240},//262 //jumpin
    {
        draw: function() {
            imageCode("sans",[
        '          1 1',
        '         12 21',
        '    11   12 21   11',
        '   1221 122 221 1221',
        '  1221  122 221  1221',
        '  121  1222 2221  121',
        ' 1221112222 2222111221',
        ' 1221222221 1222221221',
        '12222222221 12222222221',
        '12222222221 12222222221',
        '12222212221 12221222221',
        ' 1222122221 1222212221',
        '  122111221 122111221',
        '  12211m121 121m11221',
        '   1211m221 122m1121',
        ' 1 12121221 12212121 1',
        '121 111221   122111 121',
        ' 121121221   122121121',
        '  12121221   12212121',
        '  122211221 122112221',
        '   12211222 22211221',
        '    1221122 2211221',
        '     121121 121121',
        '     11211   11211',
        '     1221     1221',
        '     1221     1221',
        '      111     111',
        ]);
        },
        width:240,
        height:240},//263 //gaster blaster
    {
        draw: function() {
            imageCode("sans",[
        '           111111111',
        '         11qqqqqqqqq11',
        '        1qqqqqqqqqqqqq1',
        '      ww1wqqqqqqqqqqqq1',
        '       12222222222222221',
        '       12211122222111221',
        '       12211122222111221',
        '       12212122122121221',
        '        122222111222221',
        '       11212222222221211',
        '       12211111111111221',
        '       12221212121212221',
        '       11122111111122111',
        '      1311112222222111131',
        '  111 1334411111111144331 111',
        '1122211331412221222141331122211',
        '1221133333141112111413333311221',
        '1113333313111ee1ee1113133333111',
        '  11333313331fffff13331333311',
        '    1111333311eee1133331111',
        '        13331fffff13331',
        '        113311111113311',
        '        111111111111111',
        '       11111111111111111',
        '       11111111 11111111',
        '        111111   111111',
        '      11122221   12222111',
        '      12222211   11222221',
        '       11111       11111'
        ]);
        },
        width:240,
        height:240},//264 //shrug
    {
        draw: function() {
            imageCode("sans",[
        '          111111111111',
        '       111qqqqqqqqqqqq111',
        '     11qqqqqqqqqqqqqqqqqq11',
        '    1qqqqqqqqqqqqqqqqqqqqqq1',
        '   1qqqqqqqqqqqqqqqqqqqqqqqq1',
        '  1qqqqqqqqqqqqqqqqqqqqqqqqqq1',
        ' 1wwwwwwwqqqqqqqqqqqqqqqqqqqq1',
        'w1wwwwwwwwqqqqqqqqqqqqqqqqqqqq1',
        '1wwwwwwww2222222222222222222221',
        '12wwwww2222222222222222222222221',
        '12222211111122222222111111222221',
        '12221111111112222221111111112221',
        '12211111111112222221111111111221',
        '12211111221112222221112211111221',
        '12211111221112222221112211111221',
        ' 122111111112221122211111111221',
        ' 122221111112221122211111122221',
        '  1222222212221111222122222221',
        '  1222221122221111222211222221',
        ' 122221222222211112222222122221',
        ' 122221122222222222222222112221',
        ' 122111211222222222222211111221',
        ' 122221212111111111111121122221',
        '  1222211222122122212212122221',
        '  1222221122122122212211222221',
        '   12222221112212221211222221',
        '    122222221111111112222221',
        '     1122222222222222222211',
        '       111222222222222111',
        '          111111111111',
    ]);
        },
        width:240,
        height:240},//265 //portrait
    {
        draw: function() {
            imageCode("sans",[
        ' 11 11',
        '1221221',
        '1222221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        '1222221',
        '1221221',
        ' 11 11'
        ]);
        },
        width:240,
        height:240},//266 //bone short
    {
        draw: function() {
            imageCode("sans",[
        ' 11 11',
        '1221221',
        '1222221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        ' 12221',
        '1222221',
        '1221221',
        ' 11 11'
        ]);
        },
        width:240,
        height:240},//267 //bone long
    {
        draw: function() {
            imageCode("sans",[
        ' 11 11',
        '1331331',
        '1333331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        ' 13331',
        '1333331',
        '1331331',
        ' 11 11'
        ]);
        },
        width:240,
        height:240},//268 //bone blue
];

var player1Loaded = false;
var player2Loaded = false;
var player3Loaded = false;
var player4Loaded = false;
var itemsLoaded = false;
var loadlist = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16];
var loadlist2 = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16];
var loadlist3 = [];
var loadlist4 = [];
var loadlistI = [];
var loadlistS = [];
var loaded = [];
var loaded2 = [];
var loaded3 = [];
var loaded4 = [];
var loadedI = [];
var loadedS = [];
var curIndex = 0;
var hasLoaded =true;
var gotonext = "cSelect";

var loadImages = function() {
    if(player1Loaded===false&&curIndex===0){
        loaded=[];
        loaded2=[];
        loaded3=[];
        loaded4=[];
        loadedS=[];
    }
    round(curIndex);
    //if the current index is less than the length of the loaded array, draw the picture then get the image and store it to the loaded array
    if(player1Loaded===false){
        if(p[0].c===2){
            isLuigi=true;
        }else{
            isLuigi=false;
        }
        p1.palette=p[0].palette;
        if(gotonext==="cSelect"){
            p1.palette=curIndex-floor(curIndex/10)*10;
            if(curIndex>19&&curIndex<30){
                isLuigi=true;
            }else{
                isLuigi=false;
            }
        }else if(gotonext==="game"){
        
        }else if(gotonext==="classic_win"){
            if(curIndex>1&&curIndex<3){
                isLuigi=true;   
            }else{
                isLuigi=false;   
            }
        }else if(gotonext==="trophies"){
            if(curIndex===2){
                isLuigi=true;
            }else{
                isLuigi=false;   
            }
        }
    if (curIndex < loadlist.length) {
        
        thingsToLoad[loadlist[curIndex]].draw(); //call the draw function of the object at the current index
        
        loaded.push(get(0, 0, thingsToLoad[loadlist[curIndex]].width, thingsToLoad[loadlist[curIndex]].height)); //Here we add the image that we get to the loaded array. If you don't know what get is, it basically "gets" a section of the canvas and turns it into an image check out this link if you want more info: https://www.khanacademy.org/computer-programming/getx-y-width-height/6151664256286720
        
    }
    
    //if the current index is greater than the largest index (or equals the array's length), assign images that are in loaded array to variables
    if (curIndex === loadlist.length) {
        
        player1Loaded = true; //the loading process is complete
        curIndex=0;
        
        
    } else { 
        
        curIndex +=1; //if the current index is still less than the thingsToLoad array, go to the next drawing 
        
    }
    textAlign(CENTER,CENTER);
    fill(255);
    background(0);
    textSize(20);//hide the images being loaded, remove this to see what I mean
    text("Loading Player 1", width / 2, height*0.7); //write the loaded percentage
    fill(255, 255, 255);
    rect(150,300,300,40);
    fill(40, 217, 0);
    noStroke();
    rect(150,300,round(curIndex / loadlist.length*300),40);
    }else if(player2Loaded===false){
        if(p[1].c===2){
            isLuigi=true;
        }else{
            isLuigi=false;
        }
        if(gotonext==="cSelect"){
            if(curIndex===2){
                isLuigi=true;
            }else{
                isLuigi=false;
            }
        }
        p1.palette=p[1].palette;
    if (curIndex < loadlist2.length) {
        
        thingsToLoad[loadlist2[curIndex]].draw(); //call the draw function of the object at the current index
        
        loaded2.push(get(0, 0, thingsToLoad[loadlist2[curIndex]].width, thingsToLoad[loadlist2[curIndex]].height)); //Here we add the image that we get to the loaded array. If you don't know what get is, it basically "gets" a section of the canvas and turns it into an image check out this link if you want more info: https://www.khanacademy.org/computer-programming/getx-y-width-height/6151664256286720
        
    }
    //if the current index is greater than the largest index (or equals the array's length), assign images that are in loaded array to variables
    if (curIndex === loadlist2.length) {
        
        player2Loaded = true; //the loading process is complete
        curIndex=0;
        gameState=gotonext;
        
    } else { 
        
        curIndex +=1; //if the current index is still less than the thingsToLoad array, go to the next drawing 
        
    }
    textAlign(CENTER,CENTER);
    fill(255);
    background(0);
    textSize(20);//hide the images being loaded, remove this to see what I mean
    text("Loading Player 2", width / 2, height*0.7); //write the loaded percentage
    fill(255, 255, 255);
    rect(150,300,300,40);
    fill(40, 217, 0);
    noStroke();
    rect(150,300,round(curIndex / loadlist2.length*300),40);
    
    }else if(player3Loaded===false){
        if(p[2].c===2){
            isLuigi=true;
        }else{
            isLuigi=false;
        }
        if(gotonext==="cSelect"){
            if(curIndex===2){
                isLuigi=true;
            }else{
                isLuigi=false;
            }
        }
        p1.palette=p[2].palette;
    if (curIndex < loadlist3.length) {
        
        thingsToLoad[loadlist3[curIndex]].draw(); //call the draw function of the object at the current index
        
        loaded3.push(get(0, 0, thingsToLoad[loadlist3[curIndex]].width, thingsToLoad[loadlist3[curIndex]].height)); //Here we add the image that we get to the loaded array. If you don't know what get is, it basically "gets" a section of the canvas and turns it into an image check out this link if you want more info: https://www.khanacademy.org/computer-programming/getx-y-width-height/6151664256286720
        
    }
    //if the current index is greater than the largest index (or equals the array's length), assign images that are in loaded array to variables
    if (curIndex === loadlist3.length) {
        
        player3Loaded = true; //the loading process is complete
        curIndex=0;
        gameState=gotonext;
        
    } else { 
        
        curIndex +=1; //if the current index is still less than the thingsToLoad array, go to the next drawing 
        
    }
    textAlign(CENTER,CENTER);
    fill(255);
    background(0);
    textSize(20);//hide the images being loaded, remove this to see what I mean
    text("Loading Player 3", width / 2, height*0.7); //write the loaded percentage
    fill(255, 255, 255);
    rect(150,300,300,40);
    fill(40, 217, 0);
    noStroke();
    rect(150,300,round(curIndex / loadlist3.length*300),40);
    
    }else if(player4Loaded===false){
        if(p[3].c===2){
            isLuigi=true;
        }else{
            isLuigi=false;
        }
        if(gotonext==="cSelect"){
            if(curIndex===2){
                isLuigi=true;
            }else{
                isLuigi=false;
            }
        }
        p1.palette=p[3].palette;
    if (curIndex < loadlist4.length) {
        
        thingsToLoad[loadlist4[curIndex]].draw(); //call the draw function of the object at the current index
        
        loaded4.push(get(0, 0, thingsToLoad[loadlist4[curIndex]].width, thingsToLoad[loadlist4[curIndex]].height)); //Here we add the image that we get to the loaded array. If you don't know what get is, it basically "gets" a section of the canvas and turns it into an image check out this link if you want more info: https://www.khanacademy.org/computer-programming/getx-y-width-height/6151664256286720
        
    }
    //if the current index is greater than the largest index (or equals the array's length), assign images that are in loaded array to variables
    if (curIndex === loadlist4.length) {
        
        player4Loaded = true; //the loading process is complete
        curIndex=0;
        //gameState=gotonext;
        
    } else { 
        
        curIndex +=1; //if the current index is still less than the thingsToLoad array, go to the next drawing 
        
    }
    textAlign(CENTER,CENTER);
    fill(255);
    background(0);
    textSize(20);//hide the images being loaded, remove this to see what I mean
    text("Loading Player 4", width / 2, height*0.7); //write the loaded percentage
    fill(255, 255, 255);
    rect(150,300,300,40);
    fill(40, 217, 0);
    noStroke();
    rect(150,300,round(curIndex / loadlist4.length*300),40);
    
    }else if(itemsLoaded===false){
        p1.palette=0;
        isLuigi=false;
        if (curIndex < loadlistI.length) {
        
        thingsToLoad[loadlistI[curIndex]].draw(); //call the draw function of the object at the current index
        
        loadedI.push(get(0, 0, thingsToLoad[loadlistI[curIndex]].width, thingsToLoad[loadlistI[curIndex]].height)); //Here we add the image that we get to the loaded array. If you don't know what get is, it basically "gets" a section of the canvas and turns it into an image check out this link if you want more info: https://www.khanacademy.org/computer-programming/getx-y-width-height/6151664256286720
        
    }
    //if the current index is greater than the largest index (or equals the array's length), assign images that are in loaded array to variables
    if (curIndex === loadlistI.length) {
        
       curIndex=0;
       
       itemsLoaded=true;
        
    } else { 
        
        curIndex +=1; //if the current index is still less than the thingsToLoad array, go to the next drawing 
        
    }
    textAlign(CENTER,CENTER);
    fill(255);
    background(0);
    textSize(20);//hide the images being loaded, remove this to see what I mean
    text("Loading Items", width / 2, height*0.7); //write the loaded percentage
    fill(255, 255, 255);
    rect(150,300,300,40);
    fill(40, 217, 0);
    noStroke();
    rect(150,300,round(curIndex / loadlist4.length*300),40);
    
    }else{
    if (curIndex < loadlistS.length) {
        
        thingsToLoad[loadlistS[curIndex]].draw(); //call the draw function of the object at the current index
        
        loadedS.push(get(0, 0, thingsToLoad[loadlistS[curIndex]].width, thingsToLoad[loadlistS[curIndex]].height)); //Here we add the image that we get to the loaded array. If you don't know what get is, it basically "gets" a section of the canvas and turns it into an image check out this link if you want more info: https://www.khanacademy.org/computer-programming/getx-y-width-height/6151664256286720
        
    }
    
    //if the current index is greater than the largest index (or equals the array's length), assign images that are in loaded array to variables
    if (curIndex === loadlistS.length) {
        
        hasLoaded=true;
        
        gameState=gotonext;
        
        
    } else { 
        
        curIndex +=1; //if the current index is still less than the thingsToLoad array, go to the next drawing 
        
    }
    textAlign(CENTER,CENTER);
    fill(255);
    background(0);
    textSize(20);//hide the images being loaded, remove this to see what I mean
    text("Loading Stages", width / 2, height*0.7); //write the loaded percentage
    fill(255, 255, 255);
    rect(150,300,300,40);
    fill(40, 217, 0);
    noStroke();
    rect(150,300,round(curIndex / loadlistS.length*300),40);
    }
    

};

/**
 * 0=idle1
 * 1=idle2
 * 2=moving
 * 3=moving2
 * 4=moving3
 * 5=falling
 * 6=jump1
 * 7=jump2
 * 8=ledgeGrabbing
 * a(+frame)=neatral attack
 * b(+frame)=side attack
 * c(+frame)=down attack
 * d(+frame)=up attack
**/

var selectLoad = function(value,who){
    switch(who){
        case 0:
            return loaded[value];
        
        case 1:
            return loaded2[value];
        
        case 2:
            return loaded3[value];
        
        case 3:
            return loaded4[value];
    }
};

var drawWinston = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
            switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 1:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 2:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 3:
                image(selectLoad(3,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 4:
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 5:
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 6:
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 7:
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 8:
                image(selectLoad(8,pn),0-w/2.5,0-h/3,w*1.1,h*1.1);
                break;
            case "a0":
                image(selectLoad(7,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "a1":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b0":
                image(selectLoad(9,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b1":
                image(selectLoad(9,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "c0":
                image(selectLoad(10,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "c1":
                image(selectLoad(11,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "c2":
                image(selectLoad(12,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "c3":
                image(selectLoad(13,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "d0":
                image(selectLoad(14,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "d1":
                image(selectLoad(15,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "d2":
                image(selectLoad(16,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "e0":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f0":
                image(selectLoad(19,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "ow":
                image(selectLoad(20,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "dodge":
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
        }
    
    popMatrix();
};
var drawNess = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
            switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 1:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 2:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 3:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 4:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 5:
                image(selectLoad(0,pn),0-w/4,05,w*1.1,h*1.1);
                break;
            case 6:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 7:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 8:
                image(selectLoad(8,pn),0-w/4,-40,w*1.1,h*1.1);
                break;
            case "a0":
                image(selectLoad(7,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "a1":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b0":
                image(selectLoad(3,pn),0-w/4,-4,w*1.1,h*1.1);
                break;
            case "b1":
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "c0":
                image(selectLoad(9,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "c1":
                image(selectLoad(6,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "d0":
                rotate(-45);
                image(selectLoad(9,pn),0-w/2,0-h/3.5,w*1.1,h*1.1);
                break;
            case "d1":
                image(selectLoad(9,pn),0-w/2.5,0-h/8,w*1.1,h*1.1);
                break;
            case "d2":
                rotate(45);
                image(selectLoad(9,pn),0,0,w*1.1,h*1.1);
                break;
            case "e0":
                rotate(15);
                image(selectLoad(10,pn),0-w/6,-10,w*1.1,h*1.1);
                break;
            case "f0":
                image(selectLoad(9,pn),0-w/4,-10,w*1.1,h*1.1);
                break;
            case "f1":
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "ow":
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "dodge":
                image(selectLoad(10,pn),0-w/4,0,w*1.1,h*1.1);
                break;
        }
    popMatrix();
};
var drawLuigi = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
            switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,0-5,w*1,h*1.2);
                break;
            case 1:
                image(selectLoad(1,pn),0-w/4,0-5,w*1,h*1.2);
                break;
            case 2:
                image(selectLoad(2,pn),0-w/4,0-5,w*1,h*1.2);
                break;
            case 3:
                image(selectLoad(3,pn),0-w/4,0-5,w*1,h*1.2);
                break;
            case 4:
                image(selectLoad(4,pn),0-w/4,-5,w*1,h*1.2);
                break;
            case 5:
                image(selectLoad(5,pn),0-w/4,-5,w*1,h*1.2);
                break;
            case 6:
                image(selectLoad(5,pn),0-w/4,0-5,w*1,h*1.2);
                break;
            case 7:
                image(selectLoad(5,pn),0-w/4,0-5,w*1,h*1.2);
                break;
            case 8:
                image(selectLoad(8,pn),0-w/2.5,5-h/2.5,w*1,h*1.2);
                break;
            case "a0":
                image(selectLoad(7,pn),0-w/4,0-5,w,h*1.2);
                break;
            case "a1":
                image(selectLoad(8,pn),0-w/4,0-5,w*1,h*1.2);
                break;
            case "b0":
                image(selectLoad(9,pn),0-w/4,0-5,w*1,h*1.2);
                break;
            case "b1":
                image(selectLoad(9,pn),0-w/4,0-5,w*1,h*1.2);
                break;
            case "c0":
                image(selectLoad(10,pn),0-w/2.5,0-5,w*1,h*1.2);
                break;
            case "c1":
                image(selectLoad(11,pn),0-w/2.5,0-5,w*1,h*1.2);
                break;
            case "c2":
                image(selectLoad(12,pn),0-w/2.5,0-5,w*1,h*1.2);
                break;
            case "c3":
                image(selectLoad(13,pn),0-w/2.5,0-5,w*1,h*1.2);
                break;
            case "d0":
                image(selectLoad(14,pn),0-w/2.5,0-5,w*1,h*1.2);
                break;
            case "d1":
                image(selectLoad(15,pn),0-w/2.5,0-5,w*1,h*1.2);
                break;
            case "d2":
                image(selectLoad(16,pn),0-w/2.5,0-5,w*1,h*1.2);
                break;
            case "e0":
                image(selectLoad(8,pn),0-w/4,0-5,w*1,h*1.2);
                break;
            case "f0":
                image(selectLoad(19,pn),0-w/4,0-5,w*1,h*1.2);
                break;
            case "ow":
                image(selectLoad(20,pn),0-w/4,0-5,w*1,h*1.2);
                break;
            case "dodge":
                image(selectLoad(4,pn),0-w/4,0-5,w*1,h*1.2);
                break;
        }
    
    popMatrix();
};
var drawQuote = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
            switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 1:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 2:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 3:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 4:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 5:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 6:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 7:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 8:
                image(selectLoad(7,pn),0-w/3,6-h/4,w*1.1,h*1.1);
                break;
            case "a0":
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b0":
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "c0":
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "d0":
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "d1":
                image(selectLoad(3,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "e0":
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f0":
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "ow":
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "dodge":
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
        }
    popMatrix();
};
var drawKirby = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
            switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 1:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 2:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 3:
                image(selectLoad(3,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 4:
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 5:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 6:
                image(selectLoad(12,pn),-20-w/4,-30,w*1.1,h*1.1);
                break;
            case 7:
                image(selectLoad(13,pn),-20-w/4,-30,w*1.1,h*1.1);
                break;
            case 8:
                image(selectLoad(2,pn),0-w/3,0-h/4,w*1.1,h*1.1);
                break;
            case "a0":
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "a1":
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b0":
                image(selectLoad(9,pn),0-w*0.5,0,w*1.1,h*1.1);
                break;
            case "b1":
                image(selectLoad(10,pn),0-w*0.5,0,w*1.1,h*1.1);
                break;
            case "b2":
                image(selectLoad(9,pn),0-w*0.5,0,w*1.1,h*1.1);
                break;
            case "b3":
                image(selectLoad(10,pn),0-w*0.5,0,w*1.1,h*1.1);
                break;
            case "c0":
                image(selectLoad(7,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "c1":
                image(selectLoad(8,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "c2":
                image(selectLoad(8,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "d0":
                image(selectLoad(14,pn),0-w/2.5,-60,w*1.1,h*1.65);
                break;
            case "d1":
                image(selectLoad(15,pn),0-w/2.5,-60,w*1.1,h*1.65);
                break;
            case "d2":
                image(selectLoad(16,pn),0-w/2.5,-60,w*1.1,h*1.65);
                break;
            case "d3":
                image(selectLoad(16,pn),0-w/2.5,-60,w*1.1,h*1.65);
                break;
            case "e0":
                image(selectLoad(19,pn),0-w/4,-30,w*1.1,h*1.1);
                break;
            case "f0":
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                image(selectLoad(18,pn),0-w/1.5,0-h/2.2,w*1.1,h*1.1);
                break;
            case "f1":
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                pushMatrix();
                rotate(90);
                image(selectLoad(18,pn),-5,-105,w*1.1,h*1.1);
                popMatrix();
                break;
            case "ow":
                image(selectLoad(17,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "dodge":
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
        }
    popMatrix();
};
var drawSonic = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
            switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 1:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 2:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 3:
                image(selectLoad(3,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 4:
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 5:
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 6:
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 7:
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 8:
                image(selectLoad(5,pn),0-w/2.5,0-h/3,w*1.1,h*1.1);
                break;
            case "a0":
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "a1":
                image(selectLoad(7,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b0":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b1":
                image(selectLoad(9,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "c0":
                image(selectLoad(12,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "d0":
                image(selectLoad(10,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "d1":
                image(selectLoad(11,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "e0":
                image(selectLoad(13,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "e1":
                image(selectLoad(14,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "e2":
                image(selectLoad(13,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "e3":
                image(selectLoad(14,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "e4":
                image(selectLoad(13,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "e5":
                image(selectLoad(14,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "e6":
                image(selectLoad(13,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "e7":
                image(selectLoad(14,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f0":
                image(selectLoad(13,pn),0-w/4,25,w*1.1,h*1.1);
                break;
            case "f1":
                image(selectLoad(14,pn),0-w/4,25,w*1.1,h*1.1);
                break;
            case "f2":
                image(selectLoad(13,pn),0-w/4,25,w*1.1,h*1.1);
                break;
            case "f3":
                image(selectLoad(14,pn),0-w/4,25,w*1.1,h*1.1);
                break;
            case "f4":
                image(selectLoad(13,pn),0-w/4,25,w*1.1,h*1.1);
                break;
            case "f5":
                image(selectLoad(14,pn),0-w/4,25,w*1.1,h*1.1);
                break;
            case "f6":
                image(selectLoad(13,pn),0-w/4,25,w*1.1,h*1.1);
                break;
            case "f7":
                image(selectLoad(14,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "ow":
                image(selectLoad(9,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "dodge":
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
        }
    popMatrix();
};
var drawLink = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
            switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 1:
                image(selectLoad(2,pn),0-w/5,0,w*1.1,h*1.1);
                break;
            case 2:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 3:
                image(selectLoad(3,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 4:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 5:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 6:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 7:
                image(selectLoad(3,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 8:
                image(selectLoad(7,pn),0-w/3,0-h/4,w*1.1,h*1.1);
                break;
            case "a0":
                image(selectLoad(6,pn),0-w/2,0,w*1.1,h*1.1);
                break;
            case "a1":
                image(selectLoad(7,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b0":
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b1":
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "c0":
                image(selectLoad(8,pn),0-w/6,0,w*1.1,h*1.1);
                break;
            case "d0":
                image(selectLoad(9,pn),0-w/6,0,w*1.1,h*1.1);
                break;
            case "e0":
                image(selectLoad(12,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "e1":
                image(selectLoad(13,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f0":
                image(selectLoad(15,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f1":
                image(selectLoad(15,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f2":
                image(selectLoad(16,pn),0-w/4,0,w*2.2,h*1.1);
                break;
            case "f3":
                image(selectLoad(17,pn),0-w/4,0,w*2.2,h*1.1);
                break;
            case "f4":
                image(selectLoad(16,pn),0-w/4,0,w*2.2,h*1.1);
                break;
            case "f5":
                image(selectLoad(15,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "ow":
                image(selectLoad(10,pn),0-w/3,0,w*1.1,h*1.1);
                break;
            case "dodge":
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
        }
    popMatrix();
};
var drawSamus = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
            switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 1:
                image(selectLoad(0,pn),0-w/4,0+h/24,w*1.1,h*1.08);
                break;
            case 2:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 3:
                image(selectLoad(3,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 4:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 5:
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 6:
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 7:
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 8:
                image(selectLoad(5,pn),0-w/3.5,0-h/6,w*1.1,h*1.1);
                break;
            case "a0":
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b0":
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "c0":
                image(selectLoad(7,pn),0-w/4,0-h/3,w*1.1,h*1.1);
                break;
            case "d0":
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "e0":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f0":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f1":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f2":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f3":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f4":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f5":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "ow":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "dodge":
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
        }
    popMatrix();
};
var drawX = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
    switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "r1":
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "r2":
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "r3":
                image(selectLoad(3,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "r4":
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "r5":
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "r6":
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "r7":
                image(selectLoad(7,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "r8":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "r9":
                image(selectLoad(9,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "r10":
                image(selectLoad(10,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 1:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 2:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 3:
                image(selectLoad(3,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 4:
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 5:
                image(selectLoad(15,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 6:
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "j1":
                image(selectLoad(11,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "j2":
                image(selectLoad(12,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "j3":
                image(selectLoad(13,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "j4":
                image(selectLoad(14,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 8:
                image(selectLoad(8,pn),0-w/2.5,0-h/3,w*1.1,h*1.1);
                break;
            case "a0":
                image(selectLoad(17,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b0":
                image(selectLoad(19,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b1":
                image(selectLoad(20,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b2":
                image(selectLoad(21,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b3":
                image(selectLoad(22,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b4":
                image(selectLoad(23,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "c0":
                image(selectLoad(29,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "c1":
                image(selectLoad(30,pn),0-w/2.5,0,w*1.1,h*1.1);
                break; 
            case "c2":
                image(selectLoad(30,pn),0-w/2.5,0,w*1.1,h*1.1);
                break; 
            case "d0":
                image(selectLoad(11,pn),0-w/2.5,0,w*1.1,h*1.1);
                break;
            case "d1":
                image(selectLoad(31,pn),0-w/2.5,0-h/2,w*1.1,h*1.65);
                break;
            case "e0":
                image(selectLoad(17,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "f0":
                image(selectLoad(17,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "ow":
                image(selectLoad(24,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "dodge":
                image(selectLoad(11,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            }
    popMatrix();
};
var drawPikachu = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
            switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 1:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 2:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 3:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 4:
                image(selectLoad(3,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 5:
                image(selectLoad(0,pn),0-w/4,05,w*1.1,h*1.1);
                break;
            case 6:
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 7:
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 8:
                image(selectLoad(8,pn),0-w/4,-40,w*1.1,h*1.1);
                break;
            case "a0":
                image(selectLoad(5,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "a1":
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b0":
                image(selectLoad(7,pn),0-w/4,10,w*1.1,h*1.1);
                break;
            case "c0":
                image(selectLoad(8,pn),10-w/2.5,5,w*1.1,h*1.1);
                break;
            case "d0":
                rotate(-45);
                image(selectLoad(1,pn),0-w/2,0-h/3.5,w*1.1,h*1.1);
                break;
            case "d1":
                image(selectLoad(1,pn),0-w/2.5,-15-h/8,w*1.1,h*1.1);
                break;
            case "d2":
                rotate(45);
                image(selectLoad(1,pn),-40,-40,w*1.1,h*1.1);
                break;
            case "e0":
                image(selectLoad(9,pn),7-w/6,5,w*1.1,h*1.1);
                break;
            case "f0":
                image(selectLoad(8,pn),10-w/2.5,5,w*1.1,h*1.1);
                break;
            case "f1":
                image(selectLoad(8,pn),10-w/2.5,5,w*1.1,h*1.1);
                break;
            case "f2":
                image(selectLoad(7,pn),0-w/4,-4,w*1.1,h*1.1);
                break;
            case "f3":
                scale(1,-1);
                image(selectLoad(7,pn),0-w/4,-70,w*1.1,h*1.1);
                break;
            case "f4":
                image(selectLoad(7,pn),0-w/4,-4,w*1.1,h*1.1);
                break;
            case "f5":
                scale(1,-1);
                image(selectLoad(7,pn),0-w/4,-70,w*1.1,h*1.1);
                break;
            case "ow":
                image(selectLoad(9,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "dodge":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
        }
    popMatrix();
};
var drawSnake = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
            switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,2,w*1.1,h*1.1);
                break;
            case 1:
                image(selectLoad(0,pn),0-w/4,4,w*1.1,h*1.1);
                break;
            case 2:
                image(selectLoad(1,pn),0-w/4,4,w*1.1,h*1.1);
                break;
            case 3:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 4:
                image(selectLoad(2,pn),0-w/4,4,w*1.1,h*1.1);
                break;
            case 5:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 6:
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 7:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 8:
                image(selectLoad(3,pn),23-w/2.5,50-h/3,w*1.1,h*1.1);
                break;
            case "a0":
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "a1":
                image(selectLoad(3,pn),-22-w/4,0,w*1.1,h*1.1);
                break;
            case "b0":
                rotate(-30);
                image(selectLoad(3,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b1":
                rotate(-60);
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b2":
                image(selectLoad(5,pn),0-w/4,52,w*1.1,h*1.1);
                break;
            case "c0":
                image(selectLoad(4,pn),40-w/2.5,52,w*1.1,h*1.1);
                break;
            case "c1":
                image(selectLoad(5,pn),-20-w/2.5,52,w*1.1,h*1.1);
                break;
            case "d0":
                rotate(-90);
                image(selectLoad(4,pn),-10-w/2.5,-40,w*1.1,h*1.1);
                break;
            case "e0":
                image(selectLoad(6,pn),0-w/4,30,w*1.1,h*1.1);
                break;
            case "f0":
                scale(-1,1);
                image(selectLoad(7,pn),20-w/4,0,w*1.1,h*1.1);
                break;
            case "ow":
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "dodge":
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
        }
    
    popMatrix();
};
var drawMarth = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
            switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,2,w*1.1,h*1.1);
                break;
            case 1:
                image(selectLoad(0,pn),0-w/4,2,w*1.1,h*1.1);
                break;
            case 2:
                image(selectLoad(1,pn),0-w/4,20,w*1.1,h*1.1);
                break;
            case 3:
                image(selectLoad(2,pn),0-w/4,20,w*1.1,h*1.1);
                break;
            case 4:
                image(selectLoad(3,pn),0-w/4,20,w*1.1,h*1.1);
                break;
            case 5:
                image(selectLoad(3,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 6:
                image(selectLoad(1,pn),0-w/4,10,w*1.1,h*1.1);
                break;
            case 7:
                image(selectLoad(1,pn),0-w/4,10,w*1.1,h*1.1);
                break;
            case 8:
                image(selectLoad(4,pn),10-w/2.5,25-h/3,w*1.1,h*1.1);
                break;
            case "a0":
                image(selectLoad(0,pn),0-w/4,2,w*1.1,h*1.1);
                break;
            case "a1":
                image(selectLoad(8,pn),-6-w/4,-19,w*1.1,h*1.1);
                break;
            case "b0":
                image(selectLoad(1,pn),5-w/4,10,w*1.1,h*1.1);
                break;
            case "b1":
                image(selectLoad(4,pn),-25-w/4,0,w*1.1,h*1.1);
                break;
            case "c0":
                image(selectLoad(0,pn),15-w/2.5,0,w*1.1,h*1.1);
                break;
            case "c1":
                image(selectLoad(7,pn),-2-w/2.5,15,w*1.1,h*1.1);
                break;
            case "d0":
                image(selectLoad(5,pn),20-w/2.5,-15,w*1.1,h*1.1);
                break;
            case "d1":
                image(selectLoad(6,pn),30-w/2.5,-46,w*1.1,h*1.1);
                break;
            case "e0":
                image(selectLoad(6,pn),30-w/2.5,-46,w*1.1,h*1.1);
                break;
            case "f0":
                image(selectLoad(1,pn),10-w/4,19,w*1.1,h*1.1);
                break;
            case "ow":
                rotate(90);
                image(selectLoad(3,pn),50-w/4,-50,w*1.1,h*1.1);
                break;
            case "dodge":
                image(selectLoad(7,pn),-2-w/2.5,15,w*1.1,h*1.1);
                break;
        }
    
    popMatrix();
};
var drawSans = function(x,y,w,h,r,colors,po,pn,game){
    pushMatrix();
    translate(x,y);
            switch(po){
            case 0:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 1:
                image(selectLoad(2,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 2:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 3:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 4:
                image(selectLoad(0,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 5:
                image(selectLoad(1,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 6:
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 7:
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case 8:
                image(selectLoad(4,pn),10-w/2.5,0-h/3,w*1.1,h*1.1);
                break;
            case "a0":
                image(selectLoad(3,pn),-5-w/4,0,w*1.1,h*1.1);
                pushMatrix();
                translate(5-w/4,50);
                rotate(50+p[pn].poopA*3);
                image(selectLoad(10,pn),0,0,w*1.1,h*1.1);
                popMatrix();
                break;
            case "a1":
                image(selectLoad(8,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "b0":
                image(selectLoad(3,pn),12-w/2.5,0,w*1.1,h*1.1);
                rotate(90);
                image(selectLoad(11,pn),95-w/2.5,32,w*1,h*1);
                break;
            case "c0":
                image(selectLoad(4,pn),15-w/2.5,0,w*1.1,h*1.1);
                break;
            case "c1":
                image(selectLoad(5,pn),15-w/2.5,0,w*1.1,h*1.1);
                image(selectLoad(10,pn),-5-w/2.5,48,w*1,h*1);
                image(selectLoad(10,pn),-20-w/2.5,48,w*1,h*1);
                image(selectLoad(10,pn),-35-w/2.5,48,w*1,h*1);
                image(selectLoad(10,pn),-50-w/2.5,48,w*1,h*1);
                break;
            case "d0":
                image(selectLoad(3,pn),12-w/2.5,0,w*1.1,h*1.1);
                image(selectLoad(11,pn),7-w/2.5,-27,w*1,h*1.5);
                break;
            case "e0":
                image(selectLoad(4,pn),15-w/2.5,0,w*1.1,h*1.1);
                break;
            case "e1":
                image(selectLoad(5,pn),15-w/2.5,0,w*1.1,h*1.1);
                image(selectLoad(12,pn),-10-w/2.5,15,w*1,h*1);
                image(selectLoad(12,pn),-30-w/2.5,15,w*1,h*1);
                image(selectLoad(12,pn),-50-w/2.5,15,w*1,h*1);
                image(selectLoad(12,pn),-70-w/2.5,15,w*1,h*1);
                break;
            case "f0":
                image(selectLoad(4,pn),15-w/2.5,0,w*1.1,h*1.1);
                pushMatrix();
                rotate(90);
                image(selectLoad(7,pn),40-w/2.5,48,w*1,h*1);
                popMatrix();
                break;
            case "f1":
                image(selectLoad(5,pn),15-w/2.5,0,w*1.1,h*1.1);
                pushMatrix();
                rotate(90);
                image(selectLoad(7,pn),40-w/2.5,48,w*1,h*1);
                
                fill(0, 0, 0);
                rect(45-w/2.5,110,50,600,30);
                fill(255, 255, 255);
                rect(50-w/2.5,115,40,600,30);
                popMatrix();
                break;
            case "ow":
                image(selectLoad(6,pn),0-w/4,0,w*1.1,h*1.1);
                break;
            case "dodge":
                image(selectLoad(4,pn),0-w/4,0,w*1.1,h*1.1);
                break;
        }
    
    popMatrix();
};

var stats = {
    c_width: [16,18,18,18,24,24,22,22,30,25,25,18,18,19],
    c_walkFrames: [3,2,3,4,4,4,4,3,3,10,4,4,4,2],
    c_walkSpeed: [4,3.6,3.4,3,3.5,8,3.4,4.5,3,3.5,3.3,2.5,5,2.5],
    c_jumps: [2,2,2,2,6,2,2,2,2,2,2,2,2,2],
    c_gravity: [0.2,0.14,0.18,0.11,0.15,0.3,0.4,0.37,0.35,0.3,0.22,0.27,0.35,0.25],
    c_jumpHeight: [7,5.2,7.5,4.5,4,8,10,11,10,9,6.8,7,9,8],
    c_maxys: [10,8,10,6,5,15,16,17,18,12,9,17,12,13],
    c_height: [85,70,95,65,65,95,100,100,200,80,60,80,80,80],
    c_name: ["MARIO","NESS","LUIGI","QUOTE","KIRBY","SONIC","LINK","SAMUS","GIGA MARIO","MEGAMAN X","PIKACHU","SNAKE","MARTH","SANS"],
    // 0=netral attack
    // 1=side
    // 2=up
    // 3=down
    // 4=neatral speicalw
    // 5=side spiecal
    // 6=shield
    c_lag: [
    [10,10,8,8,7,15,0],
    [10,0,15,5,5,12,0],
    [10,12,18,12,5,2,0],
    [2,0,0,0,25,14,0],
    [10,18,6,6,20,16,0],
    [5,18,12,20,15,20,0],
    [5,14,12,12,6,3,0],
    [2,2,6,6,20,3,0],
    [20,20,16,16,10,30,15],
    [4,10,20,10,10,10,10,0],
    [7,19,8,15,18,5,0],
    [3,24,7,22,7,1,0],
    [25,15,17,12,5,15,0],
    [30,25,20,20,20,40,0]
    ],
    c_atkspd: [
    [10,15,8,8,40,60,40],
    [12,25,6,20,60,100,40],
    [8,13,8,6,60,20,40],
    [30,30,15,30,55,20,40],
    [16,6,5,5,60,35,40],
    [9,10,12,25,5,5,40],
    [16,10,30,36,30,10,40],
    [18,18,18,18,70,10,40],
    [20,30,16,16,80,60,40],
    [35,6,12,12,40,150,40],//240
    [8,18,8,24,70,10,40],
    [12,12,28,16,32,40,40],
    [10,10,15,12,60,60,40],
    [23,20,30,17,40,50,40]
    ],
    c_atkframes: [
    [2,2,3,4,1,1,1],
    [2,2,3,2,1,2,1],
    [2,2,3,4,1,1,1],
    [1,1,2,1,1,1,1],
    [2,4,4,3,1,2,1],
    [2,2,2,1,8,8,1],
    [2,2,1,1,2,6,1],
    [1,1,1,1,1,6,1],
    [2,2,3,4,1,1,1],
    [1,5,2,3,1,1,1],
    [2,1,3,1,1,6,1],
    [2,3,1,2,1,1,1],
    [2,2,2,2,1,1,1],
    [1,1,1,2,2,2,1]
    ],
    c_hitdelay: [
    [10,5,8,5,3,10,0],
    [12,25,5,20,5,100,0],
    [10,5,8,5,5,0,0],
    [2,2,2,2,2,2,0],
    [18,3,5,5,0,35,0],
    [9,10,10,5,28,28,0],
    [16,10,8,5,3,30,0],
    [1,1,1,1,8,30,0],
    [20,10,16,16,6,10,0],
    [2,2,6,12,16,100,0],
    [8,8,8,8,8,19,0],
    [12,2,3,16,14,3,0],
    [10,10,15,12,50,50,0],
    [0,8,4,16,40,50,0]
    ],
    c_hitboxX: [
    [25,40,0,0,40,25,0],
    [30,30,0,-20,40,0,0],
    [20,40,0,0,40,25,0],
    [35,35,5,5,0,35,0],
    [25,0,5,25,80,60,0],
    [40,35,10,10,0,0,0],
    [50,50,10,0,40,25,0],
    [40,40,25,15,35,25,0],
    [60,40,0,0,40,25,0],
    [40,40,-20,30,30,40,0],
    [30,40,-20,50,30,45,0],
    [27,-10,-10,60,1,0,15,0],
    [35,45,0,35,0,35,0],
    [45,60,35,60,10,100,0]
    ],
    c_hitboxY: [
    [-52,-15,-71,-50,-40,-55,0],
    [-30,-40,-61,-10,-25,-60,0],
    [-55,-10,-71,-35,-40,-20,0],
    [-23,-23,-75,10,0,0,0],
    [-40,-38,-100,-10,-15,-40,0],
    [-55,-35,-41,-10,-40,-25,0],
    [-55,-35,-80,-25,-60,-50,0],
    [-70,-70,-110,-20,-70,-50,0],
    [-100,-30,-130,-100,-80,-55,0],
    [-50,-55,-80,-60,-55,-55,0],
    [-50,-40,-80,-5,-60,-40,0],
    [-73,-50,-90,-1,0,-38,0],
    [-40,-40,-100,-20,-40,-40,0],
    [-25,-20,-80,-10,-30,-60,0]
    ],
    c_hitboxS: [
    [45,40,70,80,30,55,0],
    [30,50,60,50,40,70,0],
    [55,40,70,60,30,55,0],
    [25,25,25,25,25,30,0],
    [40,60,60,50,60,55,0],
    [65,60,110,60,80,70,0],
    [55,50,65,65,40,30,0],
    [25,25,25,25,50,30,0],
    [70,90,140,150,30,65,0],
    [30,30,60,70,60,50,0],
    [50,60,55,40,20,45,0],
    [35,45,45,45,95,10,0],
    [55,55,65,50,120,35,0],
    [40,60,50,60,10,60,0]
    ],
    c_hitboxlast: [
    [8,15,8,20,30,55,0],
    [10,10,8,10,54,10,0],
    [8,15,8,30,55,10,0],
    [30,30,30,30,30,30,0],
    [8,20,8,8,50,8,0],
    [8,12,8,25,30,30,0],
    [6,8,20,20,60,55,0],
    [20,20,20,20,50,55,0],
    [8,15,8,20,70,55,0],
    [35,35,7,18,36,60,0],
    [10,7,10,20,60,60,0],
    [10,22,15,15,30,50,0],
    [6,6,10,7,10,30,0],
    [16,8,15,10,1,50,0]
    ],
    c_hitboxdmg: [
    [6,4,5,2,2,1,0],
    [9,15,6,8,1,25,0],
    [7,4,9,1,3,3,0],
    [3,4,4,4,3,3,0],
    [8,4,5,5,1,13,0],
    [5,4,3,3,2,2,0],
    [4,6,2,2,2,1,0],
    [2,3,3,3,3,1,0],
    [12,8,10,4,4,2,0],
    [3,3,8,7,2,15,0],
    [4,7,6,5,2,4,0],
    [6,1,1,7,11,3,0],
    [8,5,9,7,12,12,0],
    [7,3,4,3,1,1,0]
    ],
    c_hitbackX: [
    [6,4,2,1,2,1,0],
    [4,8,1,0.5,0.5,6,0],
    [4,3,2,1.5,2,1,0],
    [6,8,4,4,10,10,0],
    [1,3.5,1,2.5,-6,7,0,0],
    [4,5,3,4,2,1,0],
    [5,2,5,2,1,0,0],
    [3,3,3,3,3,0,0],
    [7,5,3,2,3,2,0],
    [3,1,3,1,4,5,0],
    [2,6,5,3,1,3,0],
    [4,-1,1,3,0,-6,0],
    [5,3,1,4,5,5,0],
    [1,4,2,3,1,1,0]
    ],
    c_hitbackY: [
    [-2,-4,-5,1,1,1,0],
    [-1,-2,-5,3,0.5,4,0],
    [-1,-4,-5,0.5,-4,1,0],
    [-2,-3,-7,5,1,-6,1],
    [-5.5,-4.5,-5.5,-2,-0.5,-3.5,0,0],
    [-2,-4,-5,1,5,-7,0],
    [-2,-3,-6,4,-3,0,0],
    [2,3,3,3,3,0,0],
    [-3,-5,-6,2,2,2,0],
    [-3,-6,-2,-4,-1,-4,0],//-8X
    [-3,-4,-4,1,-5,-6,0],
    [-1,-4,-1,-2,-9,-4,0],
    [-2,-3,-6,2,-6,-3,0],
    [-7,-2,2,-4,1,1,0]
    ],
    c_momX: [
    [0,3.5,false,false,0,false,0],
    [0,0,false,false,0,0,0],
    [0,4.5,false,0,0,false,0],
    [0,false,false,false,false,false,0],
    [2,4,false,0,0,0.5,0],
    [0,3.5,false,4,7,7,0],
    [0,2,false,false,0,0,0],
    [false,false,false,false,false,0,0],
    [0,3.5,false,false,0,false,0],
    [0,3,false,5,0,0,0],
    [0,1,false,false,0,6,0],
    [0,3,0,0.5,0,0,0],
    [0,3,false,0,0,10,0],
    [0,0,false,0,0,0,0]
    ],
    c_momY: [
    [false,false,false,0.5,false,false,false],
    [false,false,0,false,false,0.3,false],
    [false,0,0,false,false,false,false],
    [false,false,false,false,false,false,false,false],
    [2,0,0,false,false,false,false],
    [false,false,-1,4,-3,false,false],
    [false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false],
    [false,false,false,0.5,false,false,false],
    [false,false,-1,0,false,false,false],
    [false,false,false,false,false,0,false],
    [false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false],
    [false,false,false,false,false,0,0]
    ],
};

var itemStats = {
    
        //test
        
        image: [0,2,3,4,6,7,8,9,10,11],
        uses: [4,1,1,6,2,1,15,1,1,1],
        
        c_lag: [10,7,4,2,10,10,1,20,30,5],
        c_atkspd: [50,30,60,20,5,60,5,120,240,30],
        c_atkframes: [1,1,1,1,1,1,1,1,1,1],
        c_hitdelay: [10,100,5,6,0,4,1,110,0,20],
        c_hitboxX: [20,0,20,20,0,0,30,0,0,0],
        c_hitboxY: [-40,0,-40,-40,0,-40,-30,-40,0,0],
        c_hitboxS: [25,0,40,30,0,50,60,300,0,1200],
        c_hitboxlast: [40,0,50,15,0,60,5,5,0,5],
        c_hitboxdmg: [3,0,2,3,0,6,2,45,0,5],
        c_hitbackX: [1,0,-2,1.5,0,1.5,0.2,6,0,0],
        c_hitbackY: [1,0,-6,-1,0,1.5,0.3,4,0,-5],
        c_momX: [false,false,1,0.5,false,1,0.3,0,0,0],
        c_momY: [false,false,false,1,false,false,false,false,false,false],
        
    };
    
var itemTimer = 300;
var items = [];
// x, y, id, timer, exist

var portals = [[0,-200],[0,-200],0,0];
//bluePos, orangePos, timertilldie, reload
var portalGun = function(){
    strokeWeight(5);
    fill(0);
    if(portals[0][1]>0){
        stroke(41, 102, 255);
        if(portals[3]>6){
            fill(82, 128, 255);
        }
        ellipse(portals[0][0],portals[0][1],60,120);
    }
    if(portals[1][1]>0){
        stroke(255, 174, 0);
        if(portals[3]>6){
            fill(255, 209, 59);
        }
        ellipse(portals[1][0],portals[1][1],60,120);
    }
    if(portals[3]<1){
    
        if(portals[0][1]>0&&portals[1][1]>0){
            for(var a = 0; a<css.playerCount; a++){
                if(dist(portals[0][0],portals[0][1],p[a].x,p[a].y-stats.c_height[p[a].c]/2)<stats.c_width[p[a].c]*2){
                portals[3]=60;
                p[a].x=portals[1][0];
                p[a].y=portals[1][1]+30;
                }else if(dist(portals[1][0],portals[1][1],p[a].x,p[a].y-stats.c_height[p[a].c]/2)<stats.c_width[p[a].c]*2){
                portals[3]=60;
                p[a].x=portals[0][0];
                p[a].y=portals[0][1]+30;
                }
            }
        }
    }
    if(portals[3]>0){
        portals[3]--;   
    }
    if(portals[2]>0){
        portals[2]--;
    }
    if(portals[2]<1){
        portals[0][1]=-200;
        portals[1][1]=-200;
    }
};

var item = function(id){
    if(items[id][4]===true){
        image(loadedI[itemStats.image[items[id][2]]],items[id][0],items[id][1],100,100);
        
        for(var a=0; a<css.playerCount; a++){
            if(dist(p[a].x,p[a].y,items[id][0]+30,items[id][1]+50)<70&&p[a].attacking===true&&p[a].atax[0]===0&&p[a].item===false){
                p[a].item=true;
                p[a].uses=itemStats.uses[items[id][2]];
                p[a].itemId=items[id][2];
                items[id][4]=false;
            }
        }
        
    }
};

var platforms = [];

var leaf = function(x,y,s){
    smooth();
    pushMatrix();
    translate(x,y);
    pushMatrix();
    scale(-1,1);
    popMatrix();
    
    beginShape();
    vertex(3,0);
    bezierVertex(3,1,6,-2,28,6);
    vertex(28,35);
    vertex(3,35);
    bezierVertex(0,26,0,10,3,0);
    endShape();
    
    beginShape();
    vertex(41,9);
    bezierVertex(56,14,66,24,72,35);
    vertex(41,35);
    endShape(CLOSE);
    
    beginShape();
    vertex(5,43);
    bezierVertex(10,55,9,60,28,75);
    vertex(28,43);
    endShape(CLOSE);
    
    beginShape();
    vertex(41,43);
    vertex(75,43);
    bezierVertex(85,58,78,78,76,78);
    bezierVertex(45,40,40,50,69,86);
    bezierVertex(58,86,47,85,41,82);
    endShape(CLOSE);
    popMatrix();
};
var cross = function(x,y,s){
    smooth();
    pushMatrix();
    translate(x,y);
    pushMatrix();
    scale(-1,1);
    popMatrix();
    
    quad(10,5,5,10,60,75,75,60);
    quad(65,5,2,60,15,75,70,10);
    popMatrix();
};
var disc = function(x,y,s){
    smooth();
    pushMatrix();
    translate(x,y);
    
    beginShape();
    vertex(0,0);
    vertex(0,40);
    vertex(40,40);
    vertex(40,5);
    vertex(35,0);
    vertex(30,0);
    vertex(30,14);
    vertex(10,14);
    vertex(10,0);
    endShape();
    
    rect(19,0,8,10);
    popMatrix();
};
var wall = function(x,y,h,side){
    line(x,y,x,y+h);
    if(side==="l"){
        for(var a = 0; a<css.playerCount; a++){
            if(p[a].xs>0&&p[a].x+stats.c_width[p[a].c]>x&&p[a].x+stats.c_width[p[a].c]<x+20&&p[a].y>y&&p[a].y-stats.c_height[p[a].c]<y+h){
                p[a].x-=p[a].xs;
            }
        }
        
    }else if(side==="r"){
        
        for(var a = 0; a<css.playerCount; a++){
            if(p[a].xs<0&&p[a].x-stats.c_width[p[a].c]<x&&p[a].x-stats.c_width[p[a].c]>x-20&&p[a].y>y&&p[a].y-stats.c_height[p[a].c]<y+h){
                p[a].x-=p[a].xs;
            }
        }
        
    }
};
var ceiling = function(x,y,w){
    line(x,y,x+w,y);
    
    for(var a = 0; a<css.playerCount; a++){
        if(p[a].ys<0&&p[a].y-stats.c_height[p[a].c]<y&&p[a].y-stats.c_height[p[a].c]>y-20&&p[a].x+stats.c_width[p[a].c]>x&&p[a].x-stats.c_width[p[a].c]<x+w){
                p[a].y-=p[a].ys;
                p[a].ys=stats.c_gravity[p[a].c]*2;
        }
    }
    
};
var platform = function(x,y,w,soft,h,grab){
    //noStroke();
    //switch(soft){
        //case true:
            line(x,y,x+w,y);
        for(var a = 0; a<css.playerCount; a++){
            if(p[a].x+stats.c_width[p[a].c]>x&&p[a].x-stats.c_width[p[a].c]<x+w&&dist(0,y,0,p[a].y)<10&&p[a].ys>0){
                p[a].y=y;
                p[a].grounded=true;
                p[a].ys=0;
                p[a].jumps=stats.c_jumps[p[a].c];
            }
            
            if(p[a].c===11){
                if(p[a].atax[1]+6>x&&p[a].atax[1]-6<x+w&&p[a].atax[2]>y&&p[a].atax[2]<y+5){
                    p[a].atax[2]-=3;   
                }
            }
            
        }
            if(soft===false){
                wall(x,y,h,"l");
                wall(x+w,y,h,"r");
                ceiling(x,y+h,w);
            }
                //break;
        //case false:
            //noFill();
            //rect(x,y,w,h);
            //break;
    //}
    if(grab===true){
        for(var a = 0; a<css.playerCount; a++){
            
            if(p[a].x+stats.c_width[p[a].c]>x-40&&p[a].x-stats.c_width[p[a].c]<x+40&&p[a].y-stats.c_height[p[a].c]/2>y&&p[a].y+stats.c_width[p[a].c]<y+60+stats.c_height[p[a].c]&&p[a].ys<0&&p[a].xs>-1&&p[a].canLedge[0]===true&&p[a].grounded===false){
            p[a].x=x-stats.c_width[p[a].c];
            p[a].y=y+stats.c_height[p[a].c];
            p[a].xs=0;
            p[a].ys=0;
            p[a].ledge=true;
            p[a].jumps=stats.c_jumps[p[a].c];
            p[a].left=false;
            p[a].poop=0;
            }

            if(p[a].x+stats.c_width[p[a].c]>x+w-40&&p[a].x-stats.c_width[p[a].c]<x+w+40&&p[a].y-stats.c_height[p[a].c]/2>y&&p[a].y+stats.c_width[p[a].c]<y+60+stats.c_height[p[a].c]&&p[a].ys<0&&p[a].canLedge[0]===true&&p[a].grounded===false){
            p[a].x=x+w+stats.c_width[p[a].c];
            p[a].y=y+stats.c_height[p[a].c];
            p[a].xs=0;
            p[a].ys=0;
            p[a].ledge=true;
            p[a].jumps=stats.c_jumps[p[a].c];
            p[a].left=true;
            p[a].poop=0;
            }
        
        }
        
    }
};

var keys = [];
keyPressed = function(){
    keys[keyCode]=true;
};
keyReleased = function(){
    keys[keyCode]=false;
};

var hit = function(x,y,r,xx,yy,playerFace){
    if(bloodMode===false){
        noFill();
        stroke(0, 168, 11);
        strokeWeight(5);
        strokeCap(SQUARE);
        arc(x,y,100,100,r,r+20);
        arc(x,y,80,80,-r,-r-20);
        noStroke();
        fill(0,0,0,50);
        arc(x,y,300,300,r,r+10);
        arc(x,y,300,300,-r,-r-10);
        if(playerFace===true){
        particles.push(new Particle(new PVector(x, y),true,-random(xx*0.7,xx*1.3),random(yy*0.7,yy*1.3)));
        }else{
        particles.push(new Particle(new PVector(x, y),true,random(xx*0.7,xx*1.3),random(yy*0.7,yy*1.3)));    
        }
        //particles.push(new Particle(new PVector(x, y),true));
    }else{
        if(playerFace===true){
        particles.push(new Particle(new PVector(x, y),random(xx*0.7,xx*1.3),-random(yy*0.7,yy*1.3)));
        particles.push(new Particle(new PVector(x, y),random(xx*0.7,xx*1.3),-random(yy*0.7,yy*1.3)));
        }else{
        particles.push(new Particle(new PVector(x, y),random(xx*0.7,xx*1.3),random(yy*0.7,yy*1.3)));
        particles.push(new Particle(new PVector(x, y),random(xx*0.7,xx*1.3),random(yy*0.7,yy*1.3)));  
        }
    }
};
var hitbox = function(x,y,s,players,dmg,kbx,kby,t,playerFacing){
    if(debug_hitboxes===true){
    stroke(0);
    fill(255, 0, 0,150);
    ellipse(x,y,s,s);
    text(players,20,20+(players*20));
    }
    for(var a = 0; a<hurtboxes.length; a++){
        if(dist(x,y,hurtboxes[a][0],hurtboxes[a][1])<(s/2+hurtboxes[a][2]/2)&&hurtboxes[a][3]!==players){
            hit(x,y,random(0,360),kbx,kby,playerFacing);

                    if(p[a].launch[1]<1){
                    if(p[a].atax[0]===7&&p[a].attacking===true){
                    p[a].uses--;
                    if(p[a].uses<2){
                    p[a].item=false;   
                    }
                    }
                    if(p[a].jumps<1){
                        p[a].jumps=1;
                        p[a].canJump=true;
                    }
                    p[a].launch[0]=true;
                    p[a].launch[1]=t;
                    p[a].ys=kby*(p[a].damage/kbm);
                    p[a].damage+=dmg;
                    count.damage+=dmg;
                    p[a].pose="ow";
                    p[a].attacking=false;
                    p[a].poopA=0;
                    p[a].hbx=0;
                    p[a].hby=0;
                    p[a].ledge=false;
                        if(p[players].left===false){
                            p[a].xs=kbx*(p[a].damage/kbm);
                            p[a].left=true;
                        }else{
                            p[a].xs=-kbx*(p[a].damage/kbm);
                            p[a].left=false;
                        }
            }
        }
    }
};

var portrait=function(x,y,img,imageO,imageS,character,txt){
    strokeCap(SQUARE);
    strokeWeight(3);
    if(saveFile[0][character]===true){
    fill(240, 247, 102);
    stroke(0);
    rect(x,y,75,80);
    image(loadedS[img],x+imageO[0],y+imageO[1],imageS,imageS);
    fill(0, 0, 0);
    textSize(11);
    textFont(createFont("sans-serif"));
    text(txt,x+37.5,y+71);
    }else{
        fill(201, 201, 201);
        rect(x,y,75,80);
        stroke(176, 176, 176);
        line(x+2,y+2,x+73,y+78);
        line(x+2,y+78,x+73,y+2);
        fill(0, 0, 0);
        textFont(createFont("sans-serif"));
        text("LOCKED",x+37.5,y+72);
    }
    if(css.p1i[0]>x&&css.p1i[0]<x+75&&css.p1i[1]>y&&css.p1i[1]<y+80&&p[0].c!==character){
        if(saveFile[0][character]===true){
        loaded=[];
        css.index[0]=0;
        p[0].c=character;
        }else{
        p[0].c=null;   
        }
    }
    if(css.p2i[0]>x&&css.p2i[0]<x+75&&css.p2i[1]>y&&css.p2i[1]<y+80&&p[1].c!==character){
        if(saveFile[0][character]===true){
        loaded2=[];
        css.index[1]=0;
        p[1].c=character;
        }else{
        p[1].c=null;   
        }
    }
    if(css.p3i[0]>x&&css.p3i[0]<x+75&&css.p3i[1]>y&&css.p3i[1]<y+80&&p[2].c!==character){
        if(saveFile[0][character]===true){
        loaded3=[];
        css.index[2]=0;
        p[2].c=character;
        }else{
        p[2].c=null;   
        }
    }
    if(css.p4i[0]>x&&css.p4i[0]<x+75&&css.p4i[1]>y&&css.p4i[1]<y+80&&p[3].c!==character){
        if(saveFile[0][character]===true){
        loaded4=[];
        css.index[3]=0;
        p[3].c=character;
        }else{
        p[3].c=null;   
        }
    }
};

var player_speicals = function(pl,ch){
    /*
    switch(player){
        case 1:
        */
    
            switch(ch){
                case 0:
                    p[pl].hbx+=5;
                    p[pl].hby=p[pl].hby+sin(p[pl].hbx*5)*7;
                    p[pl].hby-=p[pl].ys;
                    pushMatrix();
                    if(p[pl].left===false){
                        translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }else{
                        translate(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }
                    rotate(p[pl].hbx*4);
                    if(p[pl].c!==4){
                    image(selectLoad(18,pl),-10,-10,80,80);
                    }else{
                    image(selectLoad(20,pl),-10,-10,80,80);
                    }
                    popMatrix();
                    break;
                case 1:
                    if(p[pl].poopA<25){
                    if(p[pl].jumps<2){
                        p[pl].hby+=3.5;
                        p[pl].hbx+=3.5;
                    }else{
                        p[pl].hbx+=5;
                    }
                    }
                    p[pl].hby-=p[pl].ys;
                    pushMatrix();
                    if(p[pl].left===false){
                        translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }else{
                        translate(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }
                    if(p[pl].poopA<25){
                    if(p[pl].c!==4){
                    image(selectLoad(11,pl),-15,-10,80,80);
                    }else{
                    image(selectLoad(21,pl),-15,-10,80,80);
                    }
                    }else{
                        if(sin(p[pl].poopA*35)>0){
                        scale(-1,1);
                        }
                        if(p[pl].c!==4){
                        image(selectLoad(12,pl),-15,-80,100,100);
                        }else{
                        image(selectLoad(22,pl),-15,-80,100,100); 
                        }
                    }
                    popMatrix();
                    break;
                case 2:
                    p[pl].hbx+=3+sin(p[pl].hby*5)*4;
                    p[pl].hby=p[pl].hby+sin(p[pl].hbx*5)*4;
                    p[pl].hby-=p[pl].ys;
                    pushMatrix();
                    if(p[pl].left===false){
                        translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }else{
                        translate(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p1.atax[0]]+p[pl].hby);
                    }
                    rotate(p[pl].hbx*4);
                    if(p[pl].c!==4){
                    image(selectLoad(18,pl),-10,-10,80,80);
                    }else{
                    image(selectLoad(20,pl),-10,-10,80,80);
                    }
                    popMatrix();
                    break;
                case 3:
                    noFill();
                    strokeWeight(6);
                    stroke(191, 191, 191);
                    if(keys[con.u[pl]]){
                        p[pl].y-=p[pl].ys+5;
                        ellipse(p[pl].x+random(-2,2),p[pl].y+30+random(-2,2),30,30);
                        ellipse(p[pl].x+random(-2,2),p[pl].y+50+random(-2,2),25,25);
                        ellipse(p[pl].x+random(-2,2),p[pl].y+70+random(-2,2),20,20);
                    }else if(keys[con.d[pl]]){
                        p[pl].y-=p[pl].ys-5;
                        ellipse(p[pl].x+random(-2,2),p[pl].y-100+random(-2,2),30,30);
                        ellipse(p[pl].x+random(-2,2),p[pl].y-120+random(-2,2),25,25);
                        ellipse(p[pl].x+random(-2,2),p[pl].y-140+random(-2,2),20,20);
                    }else if(keys[con.l[pl]]){
                        p[pl].x-=p[pl].xs+5;
                        p[pl].left=true;
                        ellipse(p[pl].x+50+random(-2,2),p[pl].y-30+random(-2,2),30,30);
                        ellipse(p[pl].x+70+random(-2,2),p[pl].y-30+random(-2,2),25,25);
                        ellipse(p[pl].x+90+random(-2,2),p[pl].y-30+random(-2,2),20,20);
                    }else if(keys[con.r[pl]]){
                        p[pl].x-=p[pl].xs-5;
                        p[pl].left=false;
                        ellipse(p[pl].x-50+random(-2,2),p[pl].y-30+random(-2,2),30,30);
                        ellipse(p[pl].x-70+random(-2,2),p[pl].y-30+random(-2,2),25,25);
                        ellipse(p[pl].x-90+random(-2,2),p[pl].y-30+random(-2,2),20,20);
                    }
                    if(p[pl].grounded===true){
                        p[pl].poopA=50;
                    }
                    break;
                case 4:
                    noFill();
                    strokeWeight(3);
                    stroke(111, 138, 179);
                    if(p[pl].left===false){
                    ellipse(p[pl].x+random(30,140),p[pl].y-random(30,60),10,10);
                    }else{
                     ellipse(p[pl].x-random(30,140),p[pl].y-random(30,60),10,10);
                    }
                    
                    for(var a = 0; a<css.playerCount; a++){
                        if(a!==pl){
                            if(dist(p[pl].x,p[pl].y,p[a].x,p[a].y)<35){
                                p[a].ys=-7;
                                p[pl].ability=p[a].c;
                            }
                        }
                    }
                    break;
                case 5:
                    if(p[pl].poopA<25){
                        p[pl].x-=p[pl].xs;
                    }
                    break;
                case 6:
                    if(p[pl].poopA>20){
                        p[pl].hbx+=10;
                        p[pl].hbx-=p[pl].xs;
                        p[pl].hby-=p[pl].ys;
                    }
                    pushMatrix();
                    if(p[pl].left===false){
                        if(p[pl].c!==6){
                        image(selectLoad(24,pl),p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx-40,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby-14,140,140); 
                        }else{
                        image(selectLoad(14,pl),p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx-40,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby-14,140,140);   
                        }
                    }else{
                    scale(-1,1);
                        if(p[pl].c!==6){
                        image(selectLoad(24,pl),-p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx+40,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby-14,140,140); 
                        }else{
                        image(selectLoad(14,pl),-p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx+40,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby-14,140,140);   
                        }
                    }
                    popMatrix();
                    break;
                case 7:
                    if(p[pl].poopA<40){
                    p[pl].hbx+=6;
                    }
                    p[pl].hby-=p[pl].ys;
                    if(p[pl].left===false){
                        if(p[pl].poopA<40){
                        image(selectLoad(9,pl),p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx-15,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby-15,100,100);
                        }else{
                        image(selectLoad(10,pl),p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx-15-p[pl].poopA/2,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby-15-p[pl].poopA/2,50+p[pl].poopA*2,50+p[pl].poopA*2); 
                        }
                    }else{
                        pushMatrix();
                        scale(-1,1);
                        if(p[pl].poopA<40){
                        image(selectLoad(9,pl),-p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx-15,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby-15,100,100);
                        }else{
                        image(selectLoad(10,pl),-p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx-15-p[pl].poopA/2,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby-15-p[pl].poopA/2,50+p[pl].poopA*2,50+p[pl].poopA*2); 
                        }
                        popMatrix();
                    }
                    break;
                case 8:
                    p[pl].hbx+=6;
                    p[pl].hby=p[pl].hby+cos(p[pl].hbx*6)*15;
                    p[pl].hby-=p[pl].ys;
                    pushMatrix();
                    if(p[pl].left===false){
                        translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }else{
                        translate(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }
                    rotate(p[pl].hbx*4);
                    if(p[pl].c!==4){
                    image(selectLoad(18,pl),-10,-10,80,80);
                    }else{
                    image(selectLoad(20,pl),-10,-10,80,80);    
                    }
                    popMatrix();
                    break;
                case 9:
                    p[pl].hbx+=10-p[pl].poopA/4;
                    p[pl].hby+=4-p[pl].poopA/6;
                    p[pl].hbx-=p[pl].xs;
                    p[pl].hby-=p[pl].ys;
                    pushMatrix();
                    if(p[pl].left===false){
                        translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }else{
                        scale(-1,1);
                        translate(-p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }
                    if(p[pl].c!==4){
                        if(p[pl].poopA<10){
                        image(selectLoad(25,pl),-10,-10,100,100);
                        }else if(p[pl].poopA<20){
                        image(selectLoad(26,pl),-10,-10,100,100);
                        }else if(p[pl].poopA<30){
                        image(selectLoad(28,pl),-10,-10,100,100);
                        }else{
                        image(selectLoad(27,pl),-10,-10,100,100);
                        }
                    }else{
                        if(p[pl].poopA<10){
                        image(selectLoad(25,pl),-10,-10,100,100);
                        }else if(p[pl].poopA<20){
                        image(selectLoad(26,pl),-10,-10,100,100);
                        }else if(p[pl].poopA<30){
                        image(selectLoad(27,pl),-10,-10,100,100);
                        }else{
                        image(selectLoad(28,pl),-10,-10,100,100);
                        }    
                    }
                    popMatrix();
                    break;
                case 10:
                    p[pl].hbx+=5;
                    p[pl].hby=p[pl].hby+sin(p[pl].hbx*2)*5;
                    p[pl].hby-=p[pl].ys;
                    pushMatrix();
                    if(p[pl].left===false){
                        translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }else{
                        translate(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }
                    
                    noFill();
                    strokeWeight(random(3,8));
                    stroke(random(0,100), random(100,200), random(150,255));
                    line(random(-18,18),random(-18,18),0,0);
                    line(random(-18,18),random(-18,18),0,0);
                    
                    ellipse(0,0,17,17);
                    popMatrix();
                    
                    break;
                case 11:
                    if(p[pl].atax[2]>0){
                        if(p[pl].poopA>12&&p[pl].poopA<31&&p[pl].atax[3]===false){
                        fill(255, 0, 0);
                        ellipse(p[pl].atax[1],p[pl].atax[2],random(90,100),random(90,100));
                        fill(255, 183, 0);
                        ellipse(p[pl].atax[1],p[pl].atax[2],random(50,60),random(50,60));
                        
                        if(p[pl].x<p[pl].atax[1]){
                        if(p[pl].left===false){
                        p[pl].hbx=dist(p[pl].atax[1],0,p[pl].x,0);
                        }
                        if(p[pl].left===true){
                        p[pl].hbx=-dist(p[pl].atax[1],0,p[pl].x,0);
                        }
                        }else{
                        if(p[pl].left===false){
                        p[pl].hbx=-dist(p[pl].atax[1],0,p[pl].x,0);
                        }
                        if(p[pl].left===true){
                        p[pl].hbx=dist(p[pl].atax[1],0,p[pl].x,0);
                        }   
                        }
                        
                        if(p[pl].y<p[pl].atax[2]){
                        p[pl].hby=dist(p[pl].atax[2],0,p[pl].y,0); 
                        }else{
                        p[pl].hby=-dist(p[pl].atax[2],0,p[pl].y,0); 
                        }
                        
                        p[pl].hby-=p[pl].ys;
                        
                        if(p[pl].poopA===30){
                        p[pl].atax[2]=-100;
                        }
                        }
                    }else{
                        if(round(p[pl].poopA)===12){
                        p[pl].atax[1] = p[pl].x;
                        p[pl].atax[2] = p[pl].y;
                        p[pl].atax[3]=true;
                        p[pl].hbx=1000;
                        p[pl].hby=1000;
                        }
                    }
                    if(p[pl].poopA===31){
                        p[pl].atax[3]=false;
                    }
                    break;
                case 12:
                    p[pl].x-=p[pl].xs;
                    if(p[pl].poopA>20&&p[pl].poopA<30){
                        fill(255);
                        ellipse(p[pl].x+random(-50,50),p[pl].y-random(0,90),20,20);
                        ellipse(p[pl].x+random(-50,50),p[pl].y-random(0,90),20,20);
                    }
                    if(p[pl].poopA>50){
                        fill(255, 255, 255,100);
                        rect(p[pl].x-20,p[pl].y-1200,40,1120);
                        ellipse(p[pl].x,p[pl].y-40,random(110,130),random(110,130));
                    }
                    break;
                case 13:
                    fill(255,0,0);
                if(p[pl].poopA>40&&p[pl].poopA<55){
                    for(var bb = 0; bb < 3; bb++){
                    if(pl!==bb){
                        if(dist(p[pl].x+80,p[pl].y-30,p[bb].x,p[bb].y-30) < 60){
                            if(dist(p[bb].xs,p[bb].ys,0,0)>0){
                            p[bb].damage+=2;
                            }
                        }
                    }
                    }
                }
                    break;
            }
};

var player_sides = function(pl){
    switch(p[pl].c){
                case 0:
                    if(sin(p[pl].poopA*35)>0){
                        p[pl].left=false;
                    }else{
                        p[pl].left=true;
                    }
                    
                    for(var a = 0; a<css.playerCount; a++){
                        if(a!==pl){
                            if(dist(p[pl].x,p[pl].y,p[a].x,p[a].y)<60){
                                if(p[a].left===false){
                                    p[a].left=true;
                                }else{
                                    p[a].left=false;
                                }
                            }
                        }
                    }
                    break;
                case 1:
                    if(p[pl].poopA<50){
                    p[pl].hbx+=-p[pl].xs+1.5;
                    p[pl].hby+=-p[pl].ys-3;
                    }else if(p[pl].poopA<100){
                    p[pl].hbx+=-p[pl].xs+2.5;
                    p[pl].hby+=-p[pl].ys+3;
                    }
                    if(keys[con.spl[pl]]&&p[pl].poopA>45&&p[pl].poopA<100&&cpu[pl]===false){
                        p[pl].poopA=100;
                    }
                    if(cpu[pl]===true&&dist(p[pl].x,p[pl].y,cpu[pl].tx,cpu[pl].ty)<100&&p[pl].poopA>45){
                        p[pl].poopA=100;
                    }
                    p[pl].hby-=p[pl].ys;
                    pushMatrix();
                    if(p[pl].left===false){
                        translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }else{
                        translate(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }
                    if(p[pl].poopA<100){
                    rotate(p[pl].hbx*2);
                    image(selectLoad(13,pl),-10,-10,100,100);
                    }else{
                        rotate(0);
                    image(selectLoad(14,pl),-p[pl].poopA/2,-p[pl].poopA/2,p[pl].poopA+50,p[pl].poopA+50);
                    }
                    popMatrix();
                    if(p[pl].poopA>130){
                        p[pl].poopA=300;
                    }
                    break;
                case 2:
                    if(p[pl].poopA<10){
                        p[pl].left=false;
                    }else{
                        p[pl].left=true;
                    }
                    for(var a = 0; a<css.playerCount; a++){
                        if(a!==pl){
                            if(dist(p[pl].x,p[pl].y,p[a].x,p[a].y)<60){
                                if(p[a].left===false){
                                    p[a].left=true;
                                }else{
                                    p[a].left=false;
                                }
                            }
                        }
                    }
                    break;
                case 3:
                    p[pl].hbx+=5;
                    p[pl].hby+=dist(0,p[pl].hbx,0,p[pl].x)/80;
                    p[pl].hby-=p[pl].ys;
                    pushMatrix();
                    if(p[pl].left===false){
                        translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                        p[pl].hbx-=p[pl].xs;
                    }else{
                        translate(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                        p[pl].hbx+=p[pl].xs;
                    }
                    rotate(p[pl].hbx*4);
                    fill(235, 133, 0);
                    rect(-20,-20,40,40);
                    popMatrix();
                    break;
                case 5:
                    if(p[pl].poopA<25){
                        p[pl].x-=p[pl].xs;
                    }
                    break;
                case 6:
                    if(p[pl].poopA>30){
                        if(p[pl].left===false){
                            
            for(var a = 0; a<css.playerCount; a++){
                if(a!==pl){
                    if(dist(p[pl].x+p[pl].hbx,p[pl].y,p[a].x,p[a].y)<60){
                        p[a].x=p[pl].x+p[pl].hbx;
                        p[a].y=p[pl].y;
                        p[a].xs=0;
                        p[a].ys=0;
                    }
                }
            }
                    
                        }else{
                        
            for(var a = 0; a<css.playerCount; a++){
                if(a!==pl){
                    if(dist(p[pl].x-p[pl].hbx,p[pl].y,p[a].x,p[a].y)<60){
                        p[a].x=p[pl].x-p[pl].hbx;
                        p[a].y=p[pl].y;
                        p[a].xs=0;
                        p[a].ys=0;
                    }
                }
            }            
                        
                        }
                        if(p[pl].poopA<40){
                        p[pl].hbx=80;
                        }else if(p[pl].poopA<50){
                            p[pl].hbx=40;
                        }else if(p[pl].poopA<60){
                            p[pl].hbx=20;
                        }
                    }
                    break;
                case 7:
                    if(p[pl].poopA>30){
                        if(p[pl].left===false){
                            
            for(var a = 0; a<css.playerCount; a++){
                if(a!==pl){
                    if(dist(p[pl].x+p[pl].hbx,p[pl].y,p[a].x,p[a].y)<60){
                        p[a].x=p[pl].x+p[pl].hbx;
                        p[a].y=p[pl].y;
                        p[a].xs=0;
                        p[a].ys=0;
                    }
                }
            }
                    
                        }else{
                        
            for(var a = 0; a<css.playerCount; a++){
                if(a!==pl){
                    if(dist(p[pl].x-p[pl].hbx,p[pl].y,p[a].x,p[a].y)<60){
                        p[a].x=p[pl].x-p[pl].hbx;
                        p[a].y=p[pl].y;
                        p[a].xs=0;
                        p[a].ys=0;
                    }
                }
            }            
                        
                        }
                        if(p[pl].poopA<40){
                        p[pl].hbx=80;
                        }else if(p[pl].poopA<50){
                            p[pl].hbx=40;
                        }else if(p[pl].poopA<60){
                            p[pl].hbx=20;
                        }
                        fill(0, random(0,150), random(150,255));
                        if(p[pl].left===false){
                        rect(p[pl].x+40,p[pl].y-80,p[pl].hbx,12);
                        ellipse(p[pl].x+p[pl].hbx+40,p[pl].y-70,30,30);
                        }else{
                        rect(p[pl].x-40-p[pl].hbx,p[pl].y-80,p[pl].hbx,12);
                        ellipse(p[pl].x-p[pl].hbx-40,p[pl].y-70,30,30);  
                        }
                        
                    }
                    break;
                case 9:
                    fill(200,255,50);
                    if(p[pl].poopA<60){
                        if(p[pl].left===false){
                        ellipse(random(p[pl].x+25,p[pl].x+65),random(p[pl].y-35,p[pl].y-65),10,10);
                        }else{
                        ellipse(random(p[pl].x-25,p[pl].x-65),random(p[pl].y-35,p[pl].y-65),10,10);
                        }
                    }else if(p[pl].poopA<120){
                        if(p[pl].left===false){
                        ellipse(p[pl].x+50,p[pl].y-53,random(24,26),random(24,26));
                        }else{
                        ellipse(p[pl].x-50,p[pl].y-53,random(24,26),random(24,26));   
                        }
                    }else{
                    p[pl].hbx+=10;
                    p[pl].hby-=p[pl].ys;
                    pushMatrix();
                    if(p[pl].left===false){
                        translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby); 
                    }else{
                        scale(-1,1);
                        translate(-p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }
                    image(selectLoad(32,pl),-30,-7,120,120);
                    popMatrix();
                    }
                    break;
                case 10:
                    if(p[pl].poopA<17){
                       p[pl].x-=p[pl].xs;
                       p[pl].y-=p[pl].ys;
                    }else{
                        pushMatrix();
                    if(p[pl].left===false){
                        translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }else{
                        translate(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                    }
                    
                    noFill();
                    strokeWeight(random(3,8));
                    stroke(random(0,100), random(100,200), random(150,255));
                    line(random(-24,24),random(-24,24),0,0);
                    line(random(-24,24),random(-24,24),0,0);
                    
                    ellipse(0,0,30,30);
                    popMatrix();   
                    }
                    break;
                case 11:
                    p[pl].hbx+=8;
                    p[pl].hby-=p[pl].ys;
                    fill(0);
                    if(p[pl].left===false){
                        ellipse(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx-15,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby-15,10,8);
                    }else{
                        pushMatrix();
                        scale(-1,1);
                        ellipse(-p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx-15,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby-15,10,8);
                        popMatrix();
                    }
                    break;
                case 12:
                    if(p[pl].poopA<50){
                        p[pl].x-=p[pl].xs;   
                    }else{
                        strokeWeight(5);
                        stroke(random(100,160), 3, random(200,255));
                        if(p[pl].left===false){
                        line(p[pl].x+20,p[pl].y-40,p[pl].x+80,p[pl].y-random(70,30));
                        line(p[pl].x+20,p[pl].y-40,p[pl].x+80,p[pl].y-random(70,30));
                        line(p[pl].x+20,p[pl].y-40,p[pl].x+80,p[pl].y-random(70,30));
                        }else{
                        line(p[pl].x-20,p[pl].y-40,p[pl].x-80,p[pl].y-random(70,30));  
                        line(p[pl].x-20,p[pl].y-40,p[pl].x-80,p[pl].y-random(70,30));  
                        line(p[pl].x-20,p[pl].y-40,p[pl].x-80,p[pl].y-random(70,30));  
                        }
                    }
                    if(p[pl].poopA>60){
                        p[pl].x-=p[pl].xs;
                    }
                    break;
                case 13:
                    p[pl].y-=p[pl].ys;
                    if(p[pl].poopA>50){
                        p[pl].hbx=random(0,400);
                    }
                    break;
            }
};

var player_normals = function(pl){
            if(p[pl].c===3){
                if(p[pl].atax[0]<2){
                    if(p[pl].c===3){
                        if(p[pl].poopA<25){
                        p[pl].hbx+=6;
                        }
                        p[pl].hby-=p[pl].ys;
                        fill(48, 141, 255);
                        if(p[pl].left===false){
                            p[pl].hbx-=p[pl].xs;
                            if(p[pl].poopA<25){
                            rect(p[pl].x+-15+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,30,4);
                            }else{
                            rect(p[pl].x+-5+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y-5+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,10,10,-20); 
                            }
                        }else{
                            p[pl].hbx+=p[pl].xs;
                        if(p[pl].poopA<25){
                            rect(p[pl].x-15-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,30,4);
                            }else{
                            rect(p[pl].x-5-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y-5+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,10,10,-20); 
                            }
                        }
                    }
                }else if(p[pl].atax[0]<4){
                    if(p[pl].c===3){
                        if(p[pl].poopA<25&&p[pl].atax[0]===2){
                        p[pl].hby-=6;
                        }
                        if(p[pl].poopA<25&&p[pl].atax[0]===3){
                        p[pl].hby+=6;
                        }
                        p[pl].hbx-=p[pl].xs;
                        p[pl].hby-=p[pl].ys;
                        fill(48, 141, 255);
                        if(p[pl].left===false){
                            if(p[pl].poopA<25){
                            rect(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y-15+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,4,30);
                            }else{
                            rect(p[pl].x+-5+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y-5+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,10,10,-20); 
                            }
                        }else{
                            if(p[pl].poopA<25){
                            rect(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y-15+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,4,30);
                            }else{
                            rect(p[pl].x-5-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y-5+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,10,10,-20); 
                            }
                        }
                    }
                }
            }
            
            if(p[pl].c===4){
                if(p[pl].atax[0]===0&&p[pl].poopA<18){
                    p[pl].x-=p[pl].xs;
                    p[pl].y-=p[pl].ys;
                }
                if(p[pl].atax[0]===0&&p[pl].poopA>36){
                    p[pl].x-=p[pl].xs;
                }
            }
            
            if(p[pl].c===7){
                if(p[pl].atax[0]<2){
                    if(p[pl].c===7){
                        p[pl].hbx+=8;
                        p[pl].hby-=p[pl].ys;
                        strokeWeight(3);
                        stroke(255, 242, 0,255-p[pl].poopA*5);
                        fill(255, 153, 0,255-p[pl].poopA*5);
                        if(p[pl].left===false){
                            p[pl].hbx-=p[pl].xs;
                            ellipse(p[pl].x+5+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,16,16);
                            }else{
                            p[pl].hbx+=p[pl].xs;
                            ellipse(p[pl].x-5-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,16,16);
                        
                    }
                        }
                }else if(p[pl].atax[0]<4){
                    if(p[pl].c===7){
                        if(p[pl].poopA<25&&p[pl].atax[0]===2){
                        p[pl].hby-=8;
                        }
                        if(p[pl].poopA<25&&p[pl].atax[0]===3){
                        p[pl].hby+=8;
                        }
                        p[pl].hbx-=p[pl].xs;
                        p[pl].hby-=p[pl].ys;
                        strokeWeight(3);
                        stroke(255, 242, 0,255-p[pl].poopA*5);
                        fill(255, 153, 0,255-p[pl].poopA*5);
                        if(p[pl].left===false){
                            ellipse(p[pl].x-10+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y-15+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,20,20);
                            }else{
                            ellipse(p[pl].x+-35+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y-5+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,20,20); 
                        }
                    }
                }
            }
            
            if(p[pl].c===9){
                if(p[pl].atax[0]<2){
                    if(p[pl].c===9){
                        p[pl].hbx+=5;
                        p[pl].hby-=p[pl].ys;
                        strokeWeight(3);
                        stroke(255, 242, 0,255-p[pl].poopA*5);
                        fill(255, 153, 0,255-p[pl].poopA*5);
                        if(p[pl].left===false){
                            p[pl].hbx-=p[pl].xs;
                            image(selectLoad(18,pl),p[pl].x-5+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y-10+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,120,120);
                            }else{
                            p[pl].hbx+=p[pl].xs;
                            image(selectLoad(18,pl),p[pl].x+5-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby,100,100);
                        
                    }
                        }
                }else if(p[pl].atax[0]===3){
                    if(p[pl].poopA<13){
                    p[pl].x-=p[pl].xs;
                    }
                    if(p[pl].poopA<36){
                    p[pl].y-=p[pl].ys;
                    }
                }
            }
            
            if(p[pl].c===10){
                switch(p[pl].atax[0]){
                    case 1:
                        if(p[pl].poopA>16){
                            p[pl].xs=0;
                            p[pl].y-=1;
                        }
                    break;
                    case 3:
                        if(p[pl].poopA<24){
                        noFill();
                        strokeWeight(random(3,10));
                        stroke(random(0,100), random(100,200), random(150,255));
                        if(p[pl].left===false){
                            line(p[pl].x+20,p[pl].y-random(30,0),p[pl].x+50,p[pl].y);
                            line(random(p[pl].x+30,p[pl].x+70),random(p[pl].y-20,p[pl].y+20),p[pl].x+50,p[pl].y);
                        }else{
                            line(p[pl].x-20,p[pl].y-random(30,0),p[pl].x-50,p[pl].y);
                            line(random(p[pl].x-30,p[pl].x-70),random(p[pl].y-20,p[pl].y+20),p[pl].x-50,p[pl].y);
                        }
                        }
                    break;
                }
            }
            
            if(p[pl].c===11){
                if(p[pl].atax[0]===1&&p[pl].poopA>24){
                    p[pl].xs=0;
                }
            }
            
            if(p[pl].c===12){
                if(p[pl].atax[0]===1&&p[pl].poopA>24){
                    p[pl].xs=0;
                }
            }
};

var ledgeLeft = function(pl){
            p[pl].ledge=false;
            p[pl].xs=-50;
            p[pl].ys=-5;
            p[pl].left=true;
            p[pl].canLedge=[false,40];
            
};
var ledgeRight = function(pl){
            p[pl].ledge=false;
            p[pl].xs=50;
            p[pl].ys=-5;
            p[pl].left=true;
            p[pl].canLedge=[false,40];
};
var ledgeUp = function(pl){
    p[pl].ledge=false;
    p[pl].canLedge=[false,40];
};
var moveRight = function(pl){
    
            p[pl].xs=stats.c_walkSpeed[p[pl].c];
            count.distanceWalked+=p[pl].xs;
            if(p[pl].grounded===true){
            p[pl].left=false;
            }
            if(stats.c_walkFrames[p[pl].c]===4){
                if(p[pl].c===4&&p[pl].ys<0&&p[pl].pose!==6){
                    p[pl].pose=7;
                }else{
                if(p[pl].poop<8){
                    p[pl].pose=2;
                }else if(p[pl].poop<15){
                    p[pl].pose=3;
                }else if(p[pl].poop<22){
                    p[pl].pose=4;
                }else{
                    p[pl].pose=3;
                }
                }
            }else if(stats.c_walkFrames[p[pl].c]===3){
                if(p[pl].poop<10){
                    p[pl].pose=2;
                }else if(p[pl].poop>20){
                    p[pl].pose=3;
                }else{
                    p[pl].pose=4;   
                }
            }else if(stats.c_walkFrames[p[pl].c]===2){
                if(p[pl].poop<15){
                    p[pl].pose=3;
                }else {
                    p[pl].pose=4;
                }
            }
            if(stats.c_walkFrames[p[pl].c]===10){
                p[pl].pose="r"+(floor(p[pl].poop/6)+1);
                if(p[pl].poop>59){
                    p[pl].poop=0;
                }
            }else{
                if(p[pl].poop>29){
                    p[pl].poop=0;
                }
            }
            if(p[pl].c===11){
                p[pl].poop+=0.7;
            }else{
                p[pl].poop++;  
            }
            
};
var moveLeft = function(pl){
    
            p[pl].xs=-stats.c_walkSpeed[p[pl].c];
            count.distanceWalked+=p[pl].xs;
            if(p[pl].grounded===true){
            p[pl].left=true;
            }
            if(stats.c_walkFrames[p[pl].c]===4){
                if(p[pl].c===4&&p[pl].ys<0&&p[pl].pose!==6){
                    p[pl].pose=7;
                }else{
                if(p[pl].poop<8){
                    p[pl].pose=2;
                }else if(p[pl].poop<15){
                    p[pl].pose=3;
                }else if(p[pl].poop<22){
                    p[pl].pose=4;
                }else{
                    p[pl].pose=3;
                }
                }
            }else 
            if(stats.c_walkFrames[p[pl].c]===3){
                if(p[pl].poop<10){
                    p[pl].pose=2;
                }else if(p[pl].poop>20){
                    p[pl].pose=3;
                }else{
                    p[pl].pose=4;   
                }
            }else if(stats.c_walkFrames[p[pl].c]===2){
                if(p[pl].poop<15){
                    p[pl].pose=3;
                }else {
                    p[pl].pose=4;
                }
            }
            if(stats.c_walkFrames[p[pl].c]===10){
                p[pl].pose="r"+(floor(p[pl].poop/6)+1);
                if(p[pl].poop>59){
                    p[pl].poop=0;
                }
            }else{
                if(p[pl].poop>29){
                    p[pl].poop=0;
                }
            }
            if(p[pl].c===11){
                p[pl].poop+=0.7;
            }else{
                p[pl].poop++;  
            }
            
};
var nAir = function(pl){
    
            p[pl].attacking=true;
            p[pl].poopA=0;
            p[pl].atax[0]=0;
};
var fAir = function(pl){
    p[pl].attacking=true;
    p[pl].poopA=0;
    p[pl].atax[0]=1;
};
var uAir = function(pl){
    p[pl].attacking=true;
    p[pl].poopA=0;
    p[pl].atax[0]=2;
};
var dAir = function(pl){
        p[pl].attacking=true;
        p[pl].poopA=0;
        p[pl].atax[0]=3;
};
var nSpeical = function(pl){
    
            p[pl].attacking=true;
            p[pl].poopA=0;
            p[pl].atax[0]=4;
};
var fSpeical = function(pl){
        p[pl].attacking=true;
        p[pl].poopA=0;
        p[pl].atax[0]=5;
};
var shield = function(pl){
        p[pl].attacking=true;
        p[pl].poopA=0;
        p[pl].atax[0]=6;
};
var jump = function(pl){
    p[pl].ys=-stats.c_jumpHeight[p[pl].c];
    p[pl].grounded=false;
    p[pl].jumping=true;
    p[pl].canJump=false;
    p[pl].jumps--;
    p[pl].pose=6;
    p[pl].poop=5;
};
var p_item = function(pl){
        p[pl].uses-=1;
        p[pl].attacking=true;
        p[pl].poopA=0;
        p[pl].atax[0]=7;
};

var kirb = function(pl){

        stats.c_lag[p[pl].c][4]=stats.c_lag[p[pl].ability][4];
            stats.c_atkspd[p[pl].c][4]=stats.c_atkspd[p[pl].ability][4];
            stats.c_atkframes[p[pl].c][4]=stats.c_atkframes[p[pl].ability][4];
            stats.c_hitdelay[p[pl].c][4]=stats.c_hitdelay[p[pl].ability][4];
            stats.c_hitboxX[p[pl].c][4]=stats.c_hitboxX[p[pl].ability][4];
            stats.c_hitboxY[p[pl].c][4]=stats.c_hitboxY[p[pl].ability][4];
            stats.c_hitboxS[p[pl].c][4]=stats.c_hitboxS[p[pl].ability][4];
            stats.c_hitboxlast[p[pl].c][4]=stats.c_hitboxlast[p[pl].ability][4];
            stats.c_hitboxdmg[p[pl].c][4]=stats.c_hitboxdmg[p[pl].ability][4];
            stats.c_hitbackX[p[pl].c][4]=stats.c_hitbackX[p[pl].ability][4];
            stats.c_hitbackY[p[pl].c][4]=stats.c_hitbackY[p[pl].ability][4];
            stats.c_momX[p[pl].c][4]=stats.c_momX[p[pl].ability][4];
            stats.c_momY[p[pl].c][4]=stats.c_momY[p[pl].ability][4];
        
};

var die = function(){
    for(var a=0; a<css.playerCount; a++){
    if(p[a].x<-200){
        fill(255, 0, 0);
        ellipse(0,p[a].y,500,100);
        p[a].lives--;
        p[a].x=300;
        p[a].y=0;
        p[a].xs=0;
        p[a].ys=0;
        p[a].damage=0;
        p[a].death=50;
        count.deaths++;
    }
    if(p[a].x>800){
        fill(255, 0, 0);
        ellipse(600,p[a].y,500,100);
        p[a].lives--;
        p[a].x=300;
        p[a].y=0;
        p[a].xs=0;
        p[a].ys=0;
        p[a].damage=0;
        p[a].death=50;
        count.deaths++;
    }
    if(p[a].y<-300){
        fill(255, 0, 0);
        ellipse(p[a].x,0,100,500);
        p[a].lives--;
        p[a].x=300;
        p[a].y=0;
        p[a].xs=0;
        p[a].ys=0;
        p[a].damage=0;
        p[a].death=50;
        count.deaths++;
    }
    if(p[a].y>700){
        fill(255, 0, 0);
        ellipse(p[a].x,600,100,500);
        p[a].lives--;
        p[a].x=300;
        p[a].y=0;
        p[a].xs=0;
        p[a].ys=0;
        p[a].damage=0;
        p[a].death=50;
        count.deaths++;
    }
    if(p[a].death>0&&p[a].lives>0){
        p[a].ability=null;
        p[a].x=300;
        p[a].pose=0;
        p[a].attacking=false;
        p[a].xs-=p[a].xs;
        p[a].ys=0;
        p[a].y=0+(50-p[a].death)*3;
        fill(138, 138, 138);
        arc(300,-10+(50-p[a].death)*3,100,40,0,180);
        fill(255, 0, 0);
        arc(300,-10+(50-p[a].death)*3,40,60,0,180);
        p[a].death--;
    }
    }
};

var useItem = function(pl){
    
    stats.c_lag[p[pl].c][7]=itemStats.c_lag[p[pl].itemId];
    stats.c_atkspd[p[pl].c][7]=itemStats.c_atkspd[p[pl].itemId];
            stats.c_atkframes[p[pl].c][7]=itemStats.c_atkframes[p[pl].itemId];
            stats.c_hitdelay[p[pl].c][7]=itemStats.c_hitdelay[p[pl].itemId];
            stats.c_hitboxX[p[pl].c][7]=itemStats.c_hitboxX[p[pl].itemId];
            stats.c_hitboxY[p[pl].c][7]=itemStats.c_hitboxY[p[pl].itemId];
            stats.c_hitboxS[p[pl].c][7]=itemStats.c_hitboxS[p[pl].itemId];
            stats.c_hitboxlast[p[pl].c][7]=itemStats.c_hitboxlast[p[pl].itemId];
            stats.c_hitboxdmg[p[pl].c][7]=itemStats.c_hitboxdmg[p[pl].itemId];
            stats.c_hitbackX[p[pl].c][7]=itemStats.c_hitbackX[p[pl].itemId];
            stats.c_hitbackY[p[pl].c][7]=itemStats.c_hitbackY[p[pl].itemId];
            stats.c_momX[p[pl].c][7]=itemStats.c_momX[p[pl].itemId];
            stats.c_momY[p[pl].c][7]=itemStats.c_momY[p[pl].itemId];
};
var itemEffects = function(id,pl){
    switch(id){
        case 0:
        
                        p[pl].hbx=random(0,100);
                        p[pl].hby=random(-30,30);
                        pushMatrix();
                        if(p[pl].left===false){
                            translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                        }else{
                            translate(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                        }
                        rotate(p[pl].hbx*4);
                        image(loadedI[1],-10,-10,60,60);
                        popMatrix();
                        
            break;
        case 1:
                        if(p[pl].poopA===20){
                            if(p[pl].damage>15){
                            p[pl].damage-=25;
                            }else{
                            p[pl].damage=0;  
                            }
                        }
            break;
        case 2:
                        p[pl].hbx+=4;
                        p[pl].hby+=sin(p[pl].hbx*5);
                        if(p[pl].poopA<20){
                            p[pl].hby-=2;
                        }else if(p[pl].poopA>40){
                            p[pl].hby+=2;
                        }
                        pushMatrix();
                        if(p[pl].left===false){
                            translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                        }else{
                            translate(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                        }
                        rotate(p[pl].hbx*4);
                        image(loadedI[3],-30,-30,100,100);
                        popMatrix();
            
            break;
        case 3:
                        p[pl].hbx+=10;
                        p[pl].hby-=p[pl].ys;
                        pushMatrix();
                        if(p[pl].left===false){
                            translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                        }else{
                            translate(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                        }
                        rotate(p[pl].hbx*4);
                        image(loadedI[5],-30,-30,100,100);
                        popMatrix();
                        
            break;
        case 4:
                        if(p[pl].uses===1){
                            portals[3]=20;
                            portals[0][0]=p[pl].x;
                            portals[0][1]=p[pl].y-stats.c_height[p[pl].c]/2;
                            portals[2]=1600;
                        }
                        if(p[pl].uses===0){
                            portals[3]=20;
                            portals[1][0]=p[pl].x;
                            portals[1][1]=p[pl].y-stats.c_height[p[pl].c]/2;
                            portals[2]=1600;
                        }
                    
            break;
        case 5:
                        p[pl].hbx+=7;
                        p[pl].hby+=sin(p[pl].hbx*5);
                        if(p[pl].poopA<20){
                            p[pl].hby-=2;
                        }else if(p[pl].poopA>40){
                            p[pl].hby+=2;
                        }
                        pushMatrix();
                        if(p[pl].left===false){
                            translate(p[pl].x+stats.c_hitboxX[p[pl].c][p[pl].atax[0]]+p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                        }else{
                            translate(p[pl].x-stats.c_hitboxX[p[pl].c][p[pl].atax[0]]-p[pl].hbx,p[pl].y+stats.c_hitboxY[p[pl].c][p[pl].atax[0]]+p[pl].hby);
                        }
                        //rotate(p1.hbx*4);
                        image(loadedI[7],-30,-30,100,100);
                        popMatrix();
                        
            break;
        case 7:
                        if(p[pl].poopA>100){
                            fill(255, random(100,255), 0);
                            ellipse(p[pl].x,p[pl].y-40,300,300);
                        }
            break;
        case 8:
                        fill(247, 255, 0);
                        ellipse(random(p[pl].x-30,p[pl].x+30),random(p[pl].y-60,p[pl].y),20,20);
                        if(round(p[pl].poopA)===231){
                            p[pl].lives++;
                        }
                        if(p[pl].poopA>230){
                            textSize(30);
                            text("+1",p[pl].x,p[pl].y-stats.c_height[p[pl].c]-35);
                        }
                        
            break;
        case 9:
            if(p[pl].poopA>90&&p[pl].poopA<16){
                fill(255, 255, 255);
                ellipse(random(50,550),random(50,550),100,100);
            }
            break;
    }
};

var cpucode = function(player){
    for(var a = 0; a<css.playerCount; a++){
    if(cpu[a]===true&&p[a].lives>0){
        p[a].grounded = false;
        p[a].x+=p[a].xs;
        p[a].y+=p[a].ys;
        cp[a].timer--;
        cp[a].timer2--;
        
        if(cp[a].ty<1){
            switch(css.playerCount){
                case 2:
                    cp[a].target=round(random(0,1));
                    break;
                case 3:
                    cp[a].target=round(random(0,2));
                    break;
                case 4:
                    cp[a].target=round(random(0,3));
                    break;
            }
        }
        
        if(cp[a].timer2<0){
            if(cp[a].offense===true){
                cp[a].timer2=random(20,50);
                cp[a].offense=false;
            }else{
                cp[a].timer2=random(20,180);
                cp[a].offense=true;
            }
        }
        
        if(cp[a].timer<10){
            switch(a){
                case 0:
                    switch(cp[0].target){
                case 1:
                    cp[0].tx=round(p[1].x);
                    cp[0].ty=round(p[1].y);
                    break;
                case 2:
                    cp[0].tx=p[2].x;
                    cp[0].ty=p[2].y;
                    break;
                case 3:
                    cp[0].tx=p[3].x;
                    cp[0].ty=p[3].y;
                    break;
                }
                break;
                case 1:
                    switch(cp[1].target){
                case 1:
                    cp[1].tx=round(p[0].x);
                    cp[1].ty=round(p[0].y);
                    break;
                case 2:
                    cp[1].tx=p[2].x;
                    cp[1].ty=p[2].y;
                    break;
                case 3:
                    cp[1].tx=p[3].x;
                    cp[1].ty=p[3].y;
                    break;
                }
                break;
                case 2:
                    switch(cp[2].target){
                case 1:
                    cp[2].tx=round(p[0].x);
                    cp[2].ty=round(p[0].y);
                    break;
                case 2:
                    cp[2].tx=p[1].x;
                    cp[2].ty=p[1].y;
                    break;
                case 3:
                    cp[2].tx=p[3].x;
                    cp[2].ty=p[3].y;
                    break;
                }
                break;
                case 3:
                    switch(cp[3].target){
                case 1:
                    cp[3].tx=round(p[0].x);
                    cp[3].ty=round(p[0].y);
                    break;
                case 2:
                    cp[3].tx=p[1].x;
                    cp[3].ty=p[1].y;
                    break;
                case 3:
                    cp[3].tx=p[2].x;
                    cp[3].ty=p[2].y;
                    break;
                }
                break;
            }
        }
        
        if(cp[a].timer<0&&p[a].ledge===true){
            cp[a].timer=random(40,80);
            cp[a].selected=random(0,120);
            if(cp[a].selected<40){
                ledgeRight(a);
            }else if(cp[a].selected>80){
                ledgeLeft(a);
            }else{
                ledgeUp(a);
            }
            switch(css.playerCount){
                case 2:
                    cp[a].target=1;
                    break;
                case 3:
                    cp[a].target=round(random(1,2));
                    break;
                case 4:
                    cp[a].target=round(random(1,2));
                    break;
            }
        }
        
        
        if(cp[a].timer<0&&cp[a].offense===true&&p[a].attacking===false&&p[a].launch[0]===false&&p[a].ledge===false){
            cp[a].timer=random(20,80);
            cp[a].selected=random(0,120);
            //nAir(1);
            if(dist(p[a].x,p[a].x,cp[a].tx,cp[a].ty)<100){
                if(p[a].y-30>cp[a].ty){
                            if(cp[a].selected<50){
                                uAir(a);
                            }else if(cp[a].selected<70){
                                if(p[a].item===false){
                                nAir(a);
                                }else{
                                p_item(a);
                                useItem(a);
                                }
                            }else if(cp[a].selected<85){
                                dAir(a);
                            }else if(cp[a].selected<100){
                                fAir(a);
                            }else{
                                shield(a);
                            }
                }else if(p[a].y+30<cp[a].ty){
                            if(cp[a].selected<50){
                                dAir(a);
                            
}else if(cp[a].selected<75){
                                fAir(a);
                            }else if(cp[a].selected<90){
                                if(p[a].item===false){
                                nAir(a);
                                }else{
                                p_item(a);
                                useItem(a);
                                }
                            }else if(cp[a].selected<100){
                                uAir(a);
                            }else{
                                shield(a);
                            }
                }else{
                            if(cp[a].selected<35){
                                if(p[a].item===false){
                                nAir(a);
                                }else{
                                p_item(a);
                                useItem(a);
                                }
                            }else if(cp[a].selected<70){
                                fAir(a);
                            }else if(cp[a].selected<80){
                                dAir(a);
                            }else if(cp[a].selected<90){
                                nSpeical(a);
                                if(p[a].c===4&&p[a].ability!==null){
                                    kirb(a);
                                }
                            }else if(cp[a].selected<100){
                                fSpeical(a);
                            }else{
                                shield(a);
                            }
                        }
            }else if(dist(p[a].x,p[a].y,cp[a].tx,cp[a].ty)<180){
                        if(p[a].y-35>cp[a].ty){
                                if(cp[a].selected<80){
                                    uAir(a);
                                    jump(a);
                                }else if(cp[a].selected<95){
                                    nSpeical(a);
                                    if(p[a].c===4&&p[a].ability!==null){
                    kirb(a);
                }
                                }else if(cp[a].selected<110){
                                    fSpeical(a);
                                }else{
                                    shield(a);
                                }
                            }else if(p[a].y+35<cp[a].ty){
                                if(cp[a].selected<60){
                                    dAir(a);
                                }else if(cp[a].selected<75){
                                    nSpeical(a);
                                    if(p[a].c===4&&p[a].ability!==null){
                    kirb(a);
                }
                                }else if(cp[a].selected<90){
                                    fSpeical(a);
                                }else{
                                    shield(a);
                                }
                            }else{
                                if(cp[a].selected<60){
                                    fAir(a);
                                }else if(cp[a].selected<80){
                                    fSpeical(a);
                                }else if(cp[a].selected<100){
                                    nSpeical(a);
                                    if(p[a].c===4&&p[a].ability!==null){
                    kirb(a);
                }
                                }else{
                                    shield(a);
                                }
                        }
                }
        }
        
        if(cp[a].offense===true){
            if(p[a].ledge===false&&p[a].launch[0]===false&&game.countdown<1){
                if(p[a].x<cp[a].tx-40){
                    moveRight(a);
                    p[a].left=false;
                }else if(p[a].x>cp[a].tx+40){
                    moveLeft(a);
                    p[a].left=true;
                }
                if(p[a].y>cp[a].ty+50&&p[a].jumps>1){
                    jump(a);
                }
            }
        }
        
        if(cp[a].offense===false){
            if(p[a].ledge===false&&p[a].launch[0]===false&&game.countdown<1){
                if(p[a].x<cp[a].tx){
                    moveLeft(a);
                    p[a].left=true;
                }else if(p[a].x>cp[a].tx){
                    moveRight(a);
                    p[a].left=false;
                }
                if(dist(p[a].x,p[a].y,cp[a].tx,cp[a].ty)<80){
                    if(p[a].y>cp[a].ty-10&&p[a].jumps>0){
                        jump(a);
                    }
                    if(cp[a].timer<0&&cp[a].attacking===false){
                    cp[a].timer=random(20,80);
                    cp[a].selected=random(0,120);
                            if(cp[a].selected<50){
                                shield(1);
                            }else if(cp[a].selected<70){
                                nAir(a);
                            }else if(cp[a].selected<85){
                                dAir(a);
                            }else if(cp[a].selected<100){
                                fAir(a);
                            }else{
                                uAir(a);
                            }
                    }
                }
            }
        }
        
        if(p[a].y>450){
            cp[a].offense=true;
            cp[a].tx=300;
            cp[a].ty=200;
            cp[a].timer2=random(90,200);
            if(p[a].jumps>0&&p[a].launch[0]<1){
            jump(a);
            }
        }
        if(p[a].x<50){
            cp[a].offense=true;
            cp[a].tx=400;
            cp[a].ty=p[a].y-60;
            cp[a].timer2=random(90,200);
            if(p[a].jumps>0&&p[a].launch[0]<1&&p[a].y>300){
            jump(a);
            }
        }
        if(p[a].x>550){
            cp[a].offense=true;
            cp[a].tx=200;
            cp[a].ty=p[a].y-60;
            cp[a].timer2=random(90,200);
            if(p[a].jumps>0&&p[a].launch[0]<1&&p[a].y>300){
            jump(a);
            }
        }
        
        
        //text(cpu1.actions+"\n"+round(cpu1.selected)+"\n"+cpu1.timer+"\n"+p1.jumps+"   "+cpu1.tx+"    "+cpu1.ty,300,100);
        
        if(p[a].grounded===false&&p[a].ys<stats.c_maxys[p[a].c]&&p[a].ledge===false){
        p[a].ys+=stats.c_gravity[p[a].c];
        }
        if(p[a].grounded===true&&p[a].attacking===false){
        p[a].ys=0;
        p[a].jumps=stats.c_jumps[p[a].c];
        }
        if(p[a].canLedge[0]===false){
        p[a].canLedge[1]--;
        }
        if(p[a].canLedge[1]<1){
            p[a].canLedge=[true,60];
        }
        if(p[a].ys<0){
        p[a].poop--;
        if(p[a].poop<1){
        p[a].pose=7;
        }
        if(p[a].c===9){
            if(p[a].ys>-3){
            p[a].pose="j4";
            p[a].poop=0;
            }else if(p[a].ys>-5){
            p[a].pose="j3";
            }else if(p[a].ys>-7){
            p[a].pose="j2";   
            }else{
            p[a].pose="j1";
            }
        }
        }
        /*if(p1.launch[0]===false&&p1.ledge===false&&p1.attacking===false){
        if(p1.ys===0){
            if(p1.poop<25){
            p1.pose=0;
            }else{
            p1.pose=1;   
            }
            if(p1.poop>49){
                p1.poop=1;
            }
            p1.poop++;
        }else if(p1.ys>5){
            p1.pose=5;
        }
        
    }*/
        if(p[a].attacking===true){
            player_normals(a);
        for(var aa = 0; aa<stats.c_atkframes[p[a].c][p[a].atax[0]]; aa++){
        if(p[a].poopA<stats.c_atkspd[p[a].c][p[a].atax[0]]*(aa+1)&&p[a].poopA>stats.c_atkspd[p[a].c][p[a].atax[0]]*(aa)){
            switch(p[a].atax[0]){
                case 0:
                    p[a].pose="a"+aa;
                    break;
                case 1:
                    p[a].pose="b"+aa;
                    break;
                case 2:
                    p[a].pose="d"+aa;
                    break;
                case 3:
                    p[a].pose="c"+aa;
                    break;
                case 4:
                    p[a].pose="e"+aa;
                    if(p[a].c===4&&p[a].ability!==null){
                        player_speicals(a,p[a].ability);
                    }else{
                        player_speicals(a,p[a].c);
                    }
                    break;
                case 5:
                    p[a].pose="f"+aa;
                    player_sides(a);
                    break;
                case 6:
                    p[a].pose="dodge";
                    strokeWeight(4);
                    stroke(255, 0, 0);
                    fill(255,0,0,150);
                    if(p[a].poopA<30){
                    ellipse(p[a].x,p[a].y-50,60,60);
                    }
                    strokeWeight(1);
                    stroke(0);
                    break;
                case 7:
                    p[a].pose=0;
                    itemEffects(p[a].itemId,1);
                    break;
            }
        }
        }
        p[a].poopA++;
        
        if(p[a].poopA>stats.c_hitdelay[p[a].c][p[a].atax[0]]&&p[a].poopA<stats.c_hitdelay[p[a].c][p[a].atax[0]]+stats.c_hitboxlast[p[a].c][p[a].atax[0]]){
            if(p[a].left===false){
                hitbox(p[a].x+stats.c_hitboxX[p[a].c][p[a].atax[0]]+p[a].hbx,p[a].y+stats.c_hitboxY[p[a].c][p[a].atax[0]]+p[a].hby,stats.c_hitboxS[p[a].c][p[a].atax[0]],a,stats.c_hitboxdmg[p[a].c][p[a].atax[0]],stats.c_hitbackX[p[a].c][p[a].atax[0]],stats.c_hitbackY[p[a].c][p[a].atax[0]],10,false);
            }else{
                hitbox(p[a].x-stats.c_hitboxX[p[a].c][p[a].atax[0]]-p[a].hbx,p[a].y+stats.c_hitboxY[p[a].c][p[a].atax[0]]+p[a].hby,stats.c_hitboxS[p[a].c][p[a].atax[0]],1,stats.c_hitboxdmg[p[a].c][p[a].atax[0]],stats.c_hitbackX[p[a].c][p[a].atax[0]],stats.c_hitbackY[p[a].c][p[a].atax[0]],10,true);
            }
        }
        
        if(p[a].poopA<stats.c_atkspd[p[a].c][p[a].atax[0]]*stats.c_atkframes[p[a].c][p[a].atax[0]]){
        if(stats.c_momX[p[a].c][p[a].atax[0]]!==false){
            if(p[a].left===false){
                p[a].xs=stats.c_momX[p[a].c][p[a].atax[0]];
            }else{
                p[a].xs=-stats.c_momX[p[a].c][p[a].atax[0]];
            }
        }
        if(stats.c_momY[p[a].c][p[a].atax[0]]!==false){
            p[a].ys=stats.c_momY[p[a].c][p[a].atax[0]];
        }
        }
    }
    if(p[a].poopA>stats.c_atkspd[p[a].c][p[a].atax[0]]*stats.c_atkframes[p[a].c][p[a].atax[0]]&&p[a].poopA<stats.c_atkspd[p[a].c][p[a].atax[0]]*stats.c_atkframes[p[a].c][p[a].atax[0]]+stats.c_lag[p[a].c][p[a].atax[0]]&&p[a].attacking===true){
        p[a].pose=0;
    }
    if(p[a].poopA>stats.c_atkspd[p[a].c][p[a].atax[0]]*stats.c_atkframes[p[a].c][p[a].atax[0]]+stats.c_lag[p[a].c][p[a].atax[0]]&&p[a].attacking===true){
        
            p[a].attacking=false;
            p[a].pose=0;
            p[a].poopA=0;
            p[a].attackingPressed=false;
            p[a].hbx=0;
            p[a].hby=0;
            if(p[a].uses<1){
                p[a].item=false;   
            }
            
    }
        if(p[a].launch[1]>0){
        p[a].launch[1]--;
        }
        if(p[a].launch[1]<1&&p[a].launch[0]===true){
        p[a].launch[0]=false;
        p[a].launch[1]=0;
            if(p[a].ys<0){
                p[a].ys=0;
                p[a].pose="ow";
            }
        }
    }
    }
};

var playercode = function(){
    //var a = 0;
    for(var a = 0; a<css.playerCount; a++){
        if(cpu[a]===false&&p[a].lives>0){
    if(p[a].grounded===false&&p[a].ys<stats.c_maxys[p[a].c]&&p[a].ledge===false){
        p[a].ys+=stats.c_gravity[p[a].c];
    }
    p[a].x+=p[a].xs;
    p[a].y+=p[a].ys;
    if(p[a].grounded===true&&p[a].attacking===false){
        p[a].ys=0;
        p[a].jumps=stats.c_jumps[p[a].c];
    }
    if(p[a].ledge===true){
        p[a].attacking=false;
        if(keyIsPressed){
        if(keys[con.l[a]]&&p[a].x<300){
            ledgeLeft(a);
        }
        if(keys[con.r[a]]&&p[a].x>300){
            ledgeRight(a);
        }
        if(keys[con.u[a]]&&p[a].poop>20){
            ledgeUp(a);
        }
        }
        p[a].poop++;
        p[a].pose=8;
    }
    if(p[a].canLedge[0]===false){
        p[a].canLedge[1]--;
        if(p[a].canLedge[1]<1){
            p[a].canLedge=[true,60];
        }
    }
    if(keyIsPressed&&p[a].ledge===false&&p[a].launch[0]===false&&game.countdown<1){
        if(keys[con.r[a]]&&p[a].attacking===false){
            moveRight(a);
        }
        if(keys[con.l[a]]&&p[a].attacking===false){
            moveLeft(a);
        }
        if(keys[con.atk[a]]&&p[a].attacking===false){
            count.attacks++;
            if(keys[con.r[a]]||keys[con.l[a]]){
                fAir(a);  
            }else if(keys[con.u[a]]){
                uAir(a);
            }else if(keys[con.d[a]]){
                dAir(a);
            }else{
                if(p[a].item===false){
                    nAir(a);
                }else{
                    p_item(a);
                    useItem(a);
                }
            }
        }else if(keys[con.spl[a]]&&p[a].attacking===false){
            count.speicals++;
            if(keys[con.r[a]]||keys[con.l[a]]){
                fSpeical(a);
            }else if(keys[con.d[a]]){
                shield(a);
            }else{
                nSpeical(a);
                if(p[a].c===4&&p[a].ability!==null){
                    kirb(a);
                }
            }
        }
    }else if(p[a].launch[0]===false&&p[a].ledge===false&&p[a].attacking===false){
        p[a].xs=0;
        if(p[a].ys===0){
            if(p[a].poop<25){
            p[a].pose=0;
            }else{
            p[a].pose=1;   
            }
            if(p[a].poop>49){
                p[a].poop=1;
            }
            p[a].poop++;
        }else if(p[a].ys>5){
            p[a].pose=5;
        }
    }
    if(keyIsPressed&&keys[con.u[a]]&&p[a].ledge===false&&p[a].launch[0]===false&&game.countdown<1&&p[a].attacking===false){
        if(p[a].jumps>0&&p[a].canJump===true){
            jump(a);
            count.jumps++;
            if(keys[RIGHT]){
                p[a].left=false;
            }else if(keys[LEFT]){
               p[a].left=true; 
            }
        }
    }else if(p[a].grounded===false){
       p[a].canJump=true;
    }
    if(p[a].ys<0){
        p[a].poop--;
        if(p[a].poop<1){
        p[a].pose=7;
        }
        if(p[a].c===9){
            if(p[a].ys>-3){
            p[a].pose="j4";
            p[a].poop=0;
            }else if(p[a].ys>-5){
            p[a].pose="j3";
            }else if(p[a].ys>-7){
            p[a].pose="j2";   
            }else{
            p[a].pose="j1";
            }
        }
    }
    if(p[a].attacking===true){
        player_normals(a);
        
        for(var aa = 0; aa<stats.c_atkframes[p[a].c][p[a].atax[0]]; aa++){
        if(p[a].poopA<stats.c_atkspd[p[a].c][p[a].atax[0]]*(aa+1)&&p[a].poopA>stats.c_atkspd[p[a].c][p[a].atax[0]]*(aa)){
            switch(p[a].atax[0]){
                case 0:
                    p[a].pose="a"+aa;
                    break;
                case 1:
                    p[a].pose="b"+aa;
                    break;
                case 2:
                    p[a].pose="d"+aa;
                    break;
                case 3:
                    p[a].pose="c"+aa;
                    break;
                case 4:
                    p[a].pose="e"+aa;
                    if(p[a].c===4&&p[a].ability!==null){
                        player_speicals(a,p[a].ability);
                    }else{
                        player_speicals(a,p[a].c);
                    }
                    break;
                case 5:
                    p[a].pose="f"+aa;
                    player_sides(a);
                    break;
                case 6:
                    p[a].pose="dodge";
                    strokeWeight(4);
                    switch(a){
                        case 0:
                    stroke(255, 0, 0);
                    fill(255,0,0,150);
                    break;
                        case 2:
                    stroke(0, 0, 255);
                    fill(0,0,255,150);
                    break;
                        case 3:
                    stroke(0, 255, 0);
                    fill(0,255,0,150);
                    break;
                        case 4:
                    stroke(255, 255, 0);
                    fill(255, 255, 0,150);
                    break;
                    }
                    if(p[a].poopA<30){
                    ellipse(p[a].x,p[a].y-50,60,60);
                    }
                    strokeWeight(1);
                    stroke(0);
                    break;
                case 7:
                    p[a].pose=0;
                    itemEffects(p[a].itemId,a);
                    break;
            }
        }
        }
        
        p[a].poopA++;
        
        if(p[a].poopA>stats.c_hitdelay[p[a].c][p[a].atax[0]]&&p[a].poopA<stats.c_hitdelay[p[a].c][p[a].atax[0]]+stats.c_hitboxlast[p[a].c][p[a].atax[0]]){
            if(p[a].left===false){
                hitbox(p[a].x+stats.c_hitboxX[p[a].c][p[a].atax[0]]+p[a].hbx,p[a].y+stats.c_hitboxY[p[a].c][p[a].atax[0]]+p[a].hby,stats.c_hitboxS[p[a].c][p[a].atax[0]],a,stats.c_hitboxdmg[p[a].c][p[a].atax[0]],stats.c_hitbackX[p[a].c][p[a].atax[0]],stats.c_hitbackY[p[a].c][p[a].atax[0]],10,false);
            }else{
                hitbox(p[a].x-stats.c_hitboxX[p[a].c][p[a].atax[0]]-p[a].hbx,p[a].y+stats.c_hitboxY[p[a].c][p[a].atax[0]]+p[a].hby,stats.c_hitboxS[p[a].c][p[a].atax[0]],a,stats.c_hitboxdmg[p[a].c][p[a].atax[0]],stats.c_hitbackX[p[a].c][p[a].atax[0]],stats.c_hitbackY[p[a].c][p[a].atax[0]],10,true);
            }
        }
        if(p[a].poopA<stats.c_atkspd[p[a].c][p[a].atax[0]]*stats.c_atkframes[p[a].c][p[a].atax[0]]){
        if(stats.c_momX[p[a].c][p[a].atax[0]]!==false){
            if(p[a].left===false){
                p[a].xs=stats.c_momX[p[a].c][p[a].atax[0]];
            }else{
                p[a].xs=-stats.c_momX[p[a].c][p[a].atax[0]];
            }
        }
        if(stats.c_momY[p[a].c][p[a].atax[0]]!==false){
            p[a].ys=stats.c_momY[p[a].c][p[a].atax[0]];
        }
        }
    }
    if(p[a].poopA>stats.c_atkspd[p[a].c][p[a].atax[0]]*stats.c_atkframes[p[a].c][p[a].atax[0]]&&p[a].poopA<stats.c_atkspd[p[a].c][p[a].atax[0]]*stats.c_atkframes[p[a].c][p[a].atax[0]]+stats.c_lag[p[a].c][p[a].atax[0]]&&p[a].attacking===true){
        p[a].pose=0;
    }
    if(p[a].poopA>stats.c_atkspd[p[a].c][p[a].atax[0]]*stats.c_atkframes[p[a].c][p[a].atax[0]]+stats.c_lag[p[a].c][p[a].atax[0]]&&p[a].attacking===true){
        
            p[a].attacking=false;
            p[a].pose=0;
            p[a].poopA=0;
            p[a].attackingPressed=false;
            p[a].hbx=0;
            p[a].hby=0;
            if(p[a].uses<1){
                p[a].item=false;
            }
            
            
    }
    if(p[a].launch[0]===true){
        //p1.grounded=true;
        //p1.launch[0]=false;
        /*
        if(p1.xs<0){
            p1.xs+=0.5;
        }
        if(p1.xs>0){
            p1.xs-=0.5;   
        }
        if(p1.ys<0){
            p1.ys+=0.5;
        }
        if(p1.ys>0){
            p1.ys-=0.5;   
        }
        */
    }
    if(p[a].launch[1]>0){
        p[a].launch[1]--;
    }
    if(p[a].launch[1]<1&&p[a].launch[0]===true){
        p[a].launch[0]=false;
        p[a].launch[1]=0;
        if(p[a].ys<0){
        p[a].ys=0;
        p[a].pose="ow";
        }
    }
    
    }
    }
};

var battleUi = function(){
    //player 1
    for(var a = 0; a<css.playerCount; a++){
    switch(a){
        case 0:
    fill(255, 0, 0);
    break;
        case 1:
    fill(0, 0, 255);
    break;
        case 2:
    fill(255, 255, 0);   
    break;
        case 3:
    fill(0, 255, 0);
    break;
    }
    rect(css.positions[css.playerCount][a]-40,526,80,60);
    textSize(40);
    switch(p[a].c){
        case 0:    
        image(selectLoad(17,a),css.positions[css.playerCount][a]-50,510,60,60);
        break;
        case 1:    
        image(selectLoad(5,a),css.positions[css.playerCount][a]-60,500,80,80);
        break;
        case 2:    
        image(selectLoad(17,a),css.positions[css.playerCount][a]-50,515,50,50);
        break;
        case 3:    
        image(selectLoad(8,a),css.positions[css.playerCount][a]-55,510,50,50);
        break;
        case 4:
        image(selectLoad(23,a),css.positions[css.playerCount][a]-55,510,50,50);
        break;
        case 5:
        image(selectLoad(15,a),css.positions[css.playerCount][a]-52,515,90,90);
        break;
        case 6:    
        image(selectLoad(11,a),css.positions[css.playerCount][a]-52,515,100,100);
        break;
        case 7:    
        image(selectLoad(11,a),css.positions[css.playerCount][a]-50,515,150,150);
        break;
        case 8:    
        image(selectLoad(17,a),css.positions[css.playerCount][a]-50,510,60,60);
        break;
        case 9:    
        image(selectLoad(16,a),css.positions[css.playerCount][a]-50,515,110,110);
        break;
        case 10:    
        image(selectLoad(10,a),css.positions[css.playerCount][a]-53,508,100,100);
        break;
        case 11:    
        image(selectLoad(8,a),css.positions[css.playerCount][a]-50,512,180,180);
        break;
        case 12:    
        image(selectLoad(9,a),css.positions[css.playerCount][a]-52,510,60,60);
        break;
    }
    fill(255, 255, 255);
    textSize(30);
    text("x"+p[a].lives,css.positions[css.playerCount][a]+23,515);
    fill(0, 0, 0);
    text("x"+p[a].lives,css.positions[css.playerCount][a]+25,515);
    textSize(39);
    text(p[a].damage+"%",css.positions[css.playerCount][a]+23,572);
    text(p[a].damage+"%",css.positions[css.playerCount][a]+27,568);
    fill(255, 255, 255);
    textSize(39);
    text(p[a].damage+"%",css.positions[css.playerCount][a]+25,570);
    fill(0, 0, 0);
    textSize(13);
    if(css.alt[a]===false){
    text(cNames[p[a].c],css.positions[css.playerCount][a]-15,594);
    }else{
    text(aNames[p[a].c],css.positions[css.playerCount][a]-15,594);   
    }
    if(p[a].c===4&&p[a].ability!==null){
        text("["+stats.c_name[p[a].ability]+"]",css.positions[css.playerCount][a]+20,540);
    }
    
    }
};
    
var stageBack = function(id){
    switch(id){
        case 0:
            background(242, 242, 242);
            
            noStroke();
            platform(260,250,80,true);
            platform(360,325,80,true);
            platform(160,325,80,true);
            platform(120,400,360,false,30,true);
            platform(190,430,220,false,140,false);
            fill(105, 102, 102);
            strokeWeight(1);
            stroke(125, 125, 125);
            triangle(157,430,439,430,326,579);
            triangle(168,430,465,416,248,579);
            triangle(200,430,400,430,296,600);
            triangle(200,430,400,430,326,511);
            triangle(295,430,400,430,326,510);
            fill(171, 171, 171);
            noStroke();
            quad(260,250,340,250,333,245,267,245);
            quad(358,331,440,325,431,320,358,320);
            quad(240,329,157,326,166,320,242,320);
            fill(128, 148, 191);
            arc(300,400,364,100,0,180);
            arc(300,400,364,50,180,360);
            break;
        case 1:
            
            noStroke();
            background(110, 224, 255);
            //stroke(255, 0, 0);
            strokeWeight(4);
            platform(210,220,60,true);
            platform(90,280,60,true);
            platform(90,400,420,false,60,true);
            platform(390,220,60,false,60);
            platform(150,460,300,false,60);
            
            image(loadedS[3],60,70,120,120);
            image(loadedS[3],380,40,120,120);
            image(loadedS[5],120,330,180,180);
            image(loadedS[4],360,348,120,120);
            for( var a =0; a<7; a++){
            image(loadedS[0],90+a*60,400,60,60);
            if(a!==0&&a!==6){
            image(loadedS[0],90+a*60,460,60,60);
            }
            }
            image(loadedS[2],90,280,60,60);
            image(loadedS[2],210,220,60,60);
            image(loadedS[1],390,220,60,60);
            break;
        case 2:
            noStroke();
            
            background(0,200,255);
            //strokeWeight(5);
            //stroke(255,0,0);
            platform(90,420,420,false,400,true);
            platform(90,120,120,false,60,true);
            platform(390,120,120,false,60,true);
            platform(240,270,120,true,60,false);
            
            image(loadedS[5],25,200,120,60);
            image(loadedS[5],300,20,120,60);
            image(loadedS[5],500,270,120,60);
            
            for( var a =0; a<7; a++){
            image(loadedS[1],90+a*60,420,60,60);
            image(loadedS[0],90+a*60,480,60,60);
            image(loadedS[0],90+a*60,540,60,60);
            if(a<2||a>4){
            image(loadedS[1],90+a*60,120,60,60);
            }
            }
            
            image(loadedS[4],120,180,60,60);
            image(loadedS[4],420,180,60,60);
            for(var a =0; a<3; a++){
            image(loadedS[3],120,240+a*60,60,60);
            image(loadedS[3],420,240+a*60,60,60);
            }
            
            image(loadedS[2],240,270,60,60);
            image(loadedS[2],300,270,60,60);
            break;
        case 3:
            noStroke();
            
            background(245, 216, 130);
            platform(0,335,600,false);
            platform(0,307,125,false);
            wall(480,0,400,"l");
            wall(125,307,50,"r");
            
            image(loadedS[0],116,285,200,200);
            
            fill(237, 174, 0);
            rect(0,0,140,320);
            image(loadedS[2],100,288,200,200);
            fill(0);
            rect(138,0,3,317);
            pushMatrix();
            scale(-1,1);
            image(loadedS[0],-600,400,200,200);
            image(loadedS[0],-550,350,200,200);
            image(loadedS[0],-500,300,200,200);
            image(loadedS[0],-485,285,200,200);
            popMatrix();
            
            fill(0, 0, 0);
            rect(163,285,275,12);
            rect(163,0,3,288);
            rect(435,0,3,288);
            fill(245, 216, 130);
            rect(166,288,269,6);
            
            fill(0, 0, 0);
            rect(190,225,48,72);
            fill(133, 99, 13);
            rect(196,228,39,63);
            fill(0);
            rect(199,264,6,6);
            fill(168, 238, 255);
            rect(199,264,3,3);
            break;
        case 4:
            background(22, 20, 125);
            noStroke();
            platform(120,480,300,false,60);
            platform(420,420,120,false,120);
            platform(240,300,60,false,60);
            platform(420,120,120,false,60);
            
            fill(250, 255, 181);
            ellipse(525,75,100,100);
            
            for(var a = 0; a<menu.backr.length; a++){
                fill(173, 173, 173);
                rect(menu.backr[a]-60,370,260,400,100);  
                menu.backr[a]+=10;
                if(menu.backr[a]>640){
                    menu.backr[a]=-50;        
                
                }
            }
            rect(0,440,600,400);
            
            image(loadedS[2],120,300,60,60);
            image(loadedS[2],180,120,60,60);
            image(loadedS[3],240,120,60,60);
            image(loadedS[3],300,120,60,60);
            pushMatrix();
            scale(-1,1);
            image(loadedS[2],-240,300,60,60);
            image(loadedS[2],-420,120,60,60);
            popMatrix();
            
            image(loadedS[4],240,300,60,60);
            image(loadedS[4],420,120,60,60);
            image(loadedS[4],480,120,60,60);
            image(loadedS[0],120,480,60,60);
            image(loadedS[0],180,480,60,60);
            image(loadedS[0],240,480,60,60);
            image(loadedS[0],300,480,60,60);
            image(loadedS[0],360,480,60,60);
            
            image(loadedS[1],420,420,120,120);
            image(loadedS[1],0,300,120,120);
            image(loadedS[1],0,420,120,120);
            image(loadedS[1],0,540,120,120);
            image(loadedS[1],0,180,120,120);
            image(loadedS[1],-60,60,120,120);
            image(loadedS[1],-60,-60,120,120);
            image(loadedS[1],60,60,120,120);
            image(loadedS[1],60,-60,120,120);
            
            wall(180,-100,280,"r");
            wall(120,120,600,"r");
            ceiling(120,180,60);
            break;
        case 5:
            background(94, 175, 255);
            //stroke(255, 0, 0);
            noStroke();
            platform(-400,400,1800,false);
            platform(300,220,180,false);
            
            noStroke();
            fill(230, 165, 0);
            rect(0,400,600,300);
            rect(300,220,180,300);
            for(var a =0; a< 600; a+=60){
                fill(158, 68, 0);
                rect(a+30,430,30,30);
                rect(a+30,490,30,30);
                rect(a+30,550,30,30);
                
                rect(a,460,30,30);
                rect(a,520,30,30);
                rect(a,580,30,30);
                if(a>240&&a<450){
                    rect(a+30,250,30,30);
                    rect(a+30,310,30,30);
                    rect(a+30,370,30,30);
                    rect(a,280,30,30);
                    rect(a,340,30,30);
                    image(loadedS[0],a,220,60,60);
                }
                image(loadedS[0],a,400,60,60);
            }
            
            image(loadedS[1],40,80,120,60);
            image(loadedS[1],400,20,120,60);
            
            image(loadedS[2],163,40,180,180);
            image(loadedS[3],230,220,60,180);
            
            image(loadedS[4],510,340,60,60);
            image(loadedS[4],330,160,60,60);
            
            image(loadedS[5],30,220,120,180);
            break;
        case 6:
            noStroke();
            background(26, 26, 26);
            platform(70,360,180,false,60,false);
            platform(350,360,180,false,60,false);
            
            platform(130,200,60,true);
            platform(410,200,60,true);
            
            image(loadedS[0],130,360,60,60);
            image(loadedS[1],70,360,60,60);
            image(loadedS[2],190,360,60,60);
            //image(loadedS[1],280,360,60,60);
            image(loadedS[1],350,360,60,60);
            image(loadedS[0],410,360,60,60);
            image(loadedS[2],470,360,60,60);
            
            image(loadedS[1],130,200,60,60);
            image(loadedS[1],410,200,60,60);
            fill(26);
            rect(0,230,600,40);
            
            break;
        case 7:
            background(26);
            noStroke();
            platform(120,350,360,false,60,true);
            platform(180,350,240,false,120,true);
            platform(240,350,120,false,180,true);
            
            image(loadedS[1],110,100,30,30);
            image(loadedS[1],350,130,30,30);
            image(loadedS[1],40,260,30,30);
            image(loadedS[1],480,180,30,30);
            image(loadedS[2],60,170,30,30);
            image(loadedS[2],300,30,30,30);
            image(loadedS[2],280,190,30,30);
            image(loadedS[2],550,230,30,30);
            image(loadedS[3],420,60,60,60);
            
            image(loadedS[5],120,350,60,60);
            image(loadedS[4],180,350,60,60);
            image(loadedS[4],240,350,60,60);
            image(loadedS[4],300,350,60,60);
            image(loadedS[4],360,350,60,60);
            image(loadedS[6],420,350,60,60);
            
            image(loadedS[0],180,410,60,60);
            image(loadedS[0],240,410,60,60);
            image(loadedS[0],300,410,60,60);
            image(loadedS[0],360,410,60,60);
            
            image(loadedS[5],240,470,60,60);
            image(loadedS[6],300,470,60,60);
            
            break;
        case 8:
            background(0, 255, 234);
            noStroke();
            platform(90,400,380,false,200,true);
            platform(90,160,120,false,60,true);
            platform(330,280,180,false,400,false);
            platform(430,280,80,false,400,true);
            
            fill(163, 163, 163);
            rect(90,220,120,300);
            rect(90,280,180,300);
            
            image(loadedS[2],90,400,60,60);
            image(loadedS[2],150,400,60,60);
            image(loadedS[2],210,400,60,60);
            image(loadedS[2],270,400,60,60);
            image(loadedS[2],330,280,60,60);
            image(loadedS[2],390,280,60,60);
            image(loadedS[2],450,280,60,60);
            image(loadedS[2],90,160,60,60);
            image(loadedS[2],150,160,60,60);
            
            image(loadedS[0],90,460,60,60);
            image(loadedS[1],150,460,60,60);
            image(loadedS[0],210,460,60,60);
            image(loadedS[1],270,460,60,60);
            image(loadedS[0],330,460,60,60);
            image(loadedS[1],390,460,60,60);
            image(loadedS[0],450,460,60,60);
            
            image(loadedS[1],90,520,60,60);
            image(loadedS[0],150,520,60,60);
            image(loadedS[1],210,520,60,60);
            image(loadedS[0],270,520,60,60);
            image(loadedS[1],330,520,60,60);
            image(loadedS[0],390,520,60,60);
            image(loadedS[1],450,520,60,60);
            
            image(loadedS[0],90,580,60,60);
            image(loadedS[1],150,580,60,60);
            image(loadedS[0],210,580,60,60);
            image(loadedS[1],270,580,60,60);
            image(loadedS[0],330,580,60,60);
            image(loadedS[1],390,580,60,60);
            image(loadedS[0],450,580,60,60);
            
            image(loadedS[1],330,400,60,60);
            image(loadedS[0],390,400,60,60);
            image(loadedS[1],450,400,60,60);
            
            image(loadedS[0],330,340,60,60);
            image(loadedS[1],390,340,60,60);
            image(loadedS[0],450,340,60,60);
            
            image(loadedS[3],150,220,60,60);
            image(loadedS[3],90,340,60,60);
            image(loadedS[3],210,280,60,60);
            break;
        case 9:
            background(0, 179, 255);
            noStroke();
            platform(80,420,180,false,60,false);
            platform(400,360,120,false,60,false);
            platform(110,180,120,false,60,false);
            platform(430,120,60,false,60,false);
            image(loadedS[5],20,50,120,120);
            image(loadedS[5],240,20,120,120);
            image(loadedS[5],430,190,120,120);
             
            image(loadedS[2],80,420,60,60);
            image(loadedS[3],140,420,60,60);
            image(loadedS[4],200,420,60,60);
            
            image(loadedS[2],400,360,60,60);
            image(loadedS[4],460,360,60,60);
            
            image(loadedS[2],110,180,60,60);
            image(loadedS[4],170,180,60,60);
            
            image(loadedS[0],430,120,60,60);
            break;
    }
};
var stageFront = function(id){
    switch(id){
        case 0:
            fill(171, 171, 171);
            noStroke();
            quad(260,250,340,250,355,262,245,262);
            quad(357,325,440,325,465,340,364,350);
            quad(240,328,160,324,135,340,235,350);
            fill(150, 150, 150);
            rect(245,262,110,10);
            rect(135,340,100,10);
            rect(365,340,100,10);
            break;
        case 3:
            fill(245, 216, 130);
            rect(0,0,100,350);
            image(loadedS[0],0,400,200,200);
            image(loadedS[0],50,350,200,200);
            image(loadedS[1],350,315,100,100);
            image(loadedS[1],295,365,100,100);
            image(loadedS[3],400,405,100,100);
            fill(0);
            rect(100,0,3,360);
            break;
        case 6:
            fill(255, 0, 0);
            rect(-50,550,700,100);
            for(var a = 0; a < 600; a += 60){
                image(loadedS[3],a,520,60,60);
            }
            
            for(var a = 0; a<css.playerCount; a++){
            if(p[a].y>540){
                p[a].y-=p[a].ys/2;
                p[a].damage++;
                p[a].x-=p[a].xs/2;
                p[a].jumps=2;
                p[a].canJump=true;
            }
            }
            break;
        case 9:
            var level = 370+170*(sin(game.svar/4));
            if(dist(0,level,0,550)<15){
                game.svar=420;   
            }
            game.svar++;
            
            fill(7, 90, 214,100);
            rect(-50,level+10,700,600);
            for(var a = 0; a < 600; a += 60){
                image(loadedS[1],a,level,60,60);
            }
            
            for(var a = 0; a<css.playerCount; a++){
            if(p[a].y>level){
                p[a].y-=p[a].ys/2;
                p[a].x-=p[a].xs/2;
                p[a].jumps=2;
                p[a].canJump=true;
            }
            }
            break;
    }
};

var state_game = function(){
    
    p[0].grounded=false;
    p[1].grounded=false;
    p[2].grounded=false;
    p[3].grounded=false;
    
    stageBack(stage);
    portalGun();
    noStroke();
    for(var a = 0; a<css.playerCount; a++){
        
    pushMatrix();
    translate(p[a].x,p[a].y-50);
    if(p[a].left===true){
        scale(-1,1);
    }
    switch(p[a].c){
        case 0:
    drawWinston(0,-50,100,104,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
        case 1:
    drawNess(0,-25,100,104,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
        case 2:
    drawLuigi(0,-54,100,104,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
        case 3:
            scale(-1,1);
    drawQuote(-17,-28,100,104,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
        case 4:
    drawKirby(-12,-21,100,100,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
        case 5:
    drawSonic(-12,-48,140,140,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
        case 6:
    drawLink(0,-56,120,120,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
        case 7:
    drawSamus(-16,-79,140,140,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
        case 8:
    drawWinston(0,-146,200,204,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
        case 9:
    drawX(-10,-47,100,104,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
        case 10:
    drawPikachu(-20,-32,100,104,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
        case 11:
        scale(-1,1);
    drawSnake(15,-45,160,160,0,[],p[a].pose,a,true);
            break;
        case 12:
            scale(-1,1);
    drawMarth(-15,-50,130,130,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
        case 13:
            scale(-1,1);
    drawSans(0,-30,120,120,0,[color(255, 255, 0),color(0),color(255,0,0)],p[a].pose,a,true);
            break;
    }
    if(p[a].item===true){
        image(loadedI[itemStats.image[p[a].itemId]],10,-15,80,80);
        }
    popMatrix();
    
    if(p[a].c===11){
        fill(89, 89, 89);
        rect(p[a].atax[1]-6,p[a].atax[2]-8,12,8);
        if(p[a].atax[2]>0){
          p[a].atax[2]+=3;   
        }
        if(p[a].atax[2]>650){
            p[a].atax[2]=-100;
        }
    }
    
    
    if(p[a].attacking===true&&p[a].atax[0]===6&&p[a].poopA<30){
        hurtboxes[a]=[-100,-100,0,0,1];
    }else{
        switch(p[a].c){
            case 0:
                hurtboxes[a]=[p[a].x,p[a].y-45,64,a];
                break;
            case 1:
                hurtboxes[a]=[p[a].x,p[a].y-40,55,a];
                break;
            case 2:
                hurtboxes[a]=[p[a].x,p[a].y-45,64,a];
                break;
            case 3:
                hurtboxes[a]=[p[a].x,p[a].y-40,60,a];
                break;
            case 4:
                hurtboxes[a]=[p[a].x,p[a].y-40,60,a];
                break;
            case 5:
                hurtboxes[a]=[p[a].x,p[a].y-45,68,a];
                break;
            case 6:
                hurtboxes[a]=[p[a].x,p[a].y-50,64,a];
                break;
            case 7:
                hurtboxes[a]=[p[a].x+7,p[a].y-60,70,a];
                break;
            case 8:
                hurtboxes[a]=[p[a].x,p[a].y-90,130,a];
                break;
            case 9:
                hurtboxes[a]=[p[a].x+7,p[a].y-60,70,a];
                break;
            case 10:
                hurtboxes[a]=[p[a].x,p[a].y-40,55,a];
                break;
            case 11:
                hurtboxes[a]=[p[a].x+5,p[a].y-45,60,a];
                break;
            case 12:
                hurtboxes[a]=[p[a].x-5,p[a].y-45,70,a];
                break;
            case 13:
                hurtboxes[a]=[p[a].x,p[a].y-45,60,a];
                break;
        }
    }
    }
    
    
    stageFront(stage);
    
    battleUi();
    
    /*
    text(stats.c_name[p2.c],200,594);
    //rect(190,526,80,60);
    //rect(330,526,80,60);
    //rect(470,526,80,60);
    fill(255, 0, 0);
    text("attacking: "+p1.attacking,73,200);
    text("grounded: "+p1.grounded+"\n\npose: "+p1.pose+"\n\n"+stats.c_atkframes[p1.c][p1.atax[0]]+"\n\n"+keyCode+"\n\n"+p1.launch+"\n"+loadlist+"\n"+loadlist2,66,329);
    text(stats.c_lag[p1.c]+"\n"+stats.c_hitboxX[p1.c]+"\nuses: "+p1.uses,200,100);
    */
    
    playercode();
    cpucode();
    

    //hitbox(p1.x,p1.y,50,1,20,5,-5,10);
    //hitbox(p2.x,p2.y,50,2,20,5,-5,10);
    strokeWeight(1);
        for(var hb = 0; hb<hurtboxes.length; hb++){
            if(debug_hitboxes===true){
            stroke(0);
    fill(0, 255, 38,150);
    ellipse(hurtboxes[hb][0],hurtboxes[hb][1],hurtboxes[hb][2],hurtboxes[hb][2]);
            }
        }
        
    if(game.countdown>0){
        game.countdown--;
    }
    textSize(100);
    if(game.countdown>120&&game.countdown>0){
        fill(0, 0, 0);
        text("3",290,190);
        text("3",310,210);
        text("3",290,210);
        text("3",310,190);
        text("3",290,200);
        text("3",310,200);
        text("3",300,210);
        text("3",300,190);
        fill(255, 255, 255);
        text("3",300,200);
    }else if(game.countdown<61&&game.countdown>0){
        fill(0, 0, 0);
        text("1",290,190);
        text("1",310,210);
        text("1",290,210);
        text("1",310,190);
        text("1",290,200);
        text("1",310,200);
        text("1",300,210);
        text("1",300,190);
        fill(255, 255, 255);
        text("1",300,200);
        if(round(game.countdown)===2){
            count.gamesPlayed++;
        }
    }else if(game.countdown>0){
        fill(0, 0, 0);
        text("2",290,190);
        text("2",310,210);
        text("2",290,210);
        text("2",310,190);
        text("2",290,200);
        text("2",310,200);
        text("2",300,210);
        text("2",300,190);
        fill(255, 255, 255);
        text("2",300,200);
    }
    
    die();
    
    if(css.playerCount<3){
        if(p[0].lives<1){
            game.winner=1;
            gameState="win";
        }else if(p[1].lives<1){
            game.winner=0;
            gameState="win";
        }
    }else if(css.playerCount===3){
        if(p[0].lives<1){
            if(p[1].lives<1){
            game.winner=2;
            gameState="win";
            }else if(p[2].lives<1){
            game.winner=1;
            gameState="win";
            }
        }else if(p[1].lives<1&&p[2].lives<1){
            game.winner=0;
            gameState="win";
        }
    }else if(css.playerCount===4){
        if(p[0].lives<1&&p[1].lives<1&&p[2].lives<1){
            game.winner=3;
            gameState="win";
        }
        if(p[0].lives<1&&p[1].lives<1&&p[3].lives<1){
            game.winner=2;
            gameState="win";
        }
        if(p[0].lives<1&&p[2].lives<1&&p[3].lives<1){
            game.winner=1;
            gameState="win";
        }
        if(p[1].lives<1&&p[2].lives<1&&p[3].lives<1){
            game.winner=0;
            gameState="win";
        }
    }
    /*
    image(loadedI[0],500,200);
    
    if(dist(p1.x,p1.y,550,250)<50){
                p1.itemId=0;
        p1.uses=3;
        p1.item=true;
    }
    */
    if(itemsOn===true){
        for(var it = 0; it<items.length; it++){
        item(it);
        fill(8, 8, 8);
        textSize(20);
        //text(items[it],items[it][0],items[it][1]-60);
        items[it][3]--;
        if(items[it][3]<1&&items[it][4]===true){
            items[it][4]=false;
            var vibecheck = random(1,100);
            if(vibecheck<11){
                items=[];
            }
        }
        }
        itemTimer--;
        if(itemTimer<1){
            itemTimer=random(350,1600);
            items[items.length]=[random(150,450),random(100,350),round(random(0,itemStats.image.length-1)),round(random(500,700)),true];
        }
    }
    textSize(15);
    //text(items,300,50);
    
    //if(bloodMode===true){
        for (var i = particles.length-1; i >= 0; i--) {
    var p = particles[i];
    p.run();
    if (p.isDead()) {
      particles.splice(i, 1);
    }
  }
   
    if(css.playerCount<3){
        if(itemsOn===false&&stage===7){
            troph[1][4]=true;
        }
    }
};

var state_menu= function(){
    textAlign(CENTER,CENTER);
    textFont(createFont("impact"));
    background(230, 230, 230);
    fill(214, 214, 214,150);
    noStroke();
    for(var a = 0; a<menu.backr.length; a++){
        rect(menu.backr[a],0,10+menu.backr[a]/30,600);  
        rect(0,menu.backr[a],600,10+menu.backr[a]/20); 
        menu.backr[a]++;
        if(menu.backr[a]>600){
            menu.backr[a]=-10;        
        
        }
    }
    fill(0, 0, 0);
    rect(50-menu.ext/2,100-menu.ext/2,270+menu.ext,150+menu.ext);
    ellipse(350,175,160+menu.ext,160+menu.ext);
    fill(255, 255, 255);
    rect(50-menu.ext/4,100-menu.ext/4,270+menu.ext/2,150+menu.ext/2);
    ellipse(350,175,160+menu.ext/2,160+menu.ext/2);
    fill(0, 0, 0);
    rect(50,100,270,150);
    fill(255, 0, 0);
    rect(60,110,270,130);
    fill(0);
    ellipse(350,175,160,160);
    fill(255, 0, 0);
    ellipse(350,175,140,140);
    fill(255);
    if(menu.ext>0){
    leaf(308-menu.ext/3,135-menu.ext/3);
    leaf(308+menu.ext/3,135-menu.ext/3);
    leaf(308+menu.ext/3,135+menu.ext/3);
    leaf(308-menu.ext/3,135+menu.ext/3);
    }
    fill(0);
    leaf(308,135);
    if(menu.ext>0){
    fill(255);
    textSize(100);
    text("S",98,175-menu.ext/12);
    textSize(50);
    text("MASH",180,190-menu.ext/12);
    }
    fill(0);
    textSize(100);
    text("S",98,175+menu.ext/12);
    textSize(50);
    text("MASH",180,190+menu.ext/12);
    if(mouseX>50&&mouseX<390&&mouseY>100&&mouseY<250){
        if(menu.ext<25){
            menu.ext+=2;
        }
        if(mouseIsPressed&&css.buttonDelay<1){
            menu.classic=false;
            p[0].palette=0;
            p[1].palette=0;
            p[2].palette=0;
            p[3].palette=0;
            loaded=[];
            loaded2=[];
            loaded3=[];
            loaded4=[];
            loadedI=[];
            
            loadlist = [];
            loadlist2 = [];
            loadlist3 = [];
            loadlist4 = [];
            loadlistI = [];
            loadlistS = [17,26,36,46,84,113,131,158,180,214,234,254,265];
            hasLoaded=false;
            curIndex=0;
            player1Loaded=false;
            player2Loaded=false;
            player3Loaded=false;
            player4Loaded=false;
            itemsLoaded=false;
            gotonext="cSelect";
        }
    }else if(menu.ext>0){
        menu.ext-=2;
    }
    
    fill(0);
    rect(50-menu.ext2/2,285-menu.ext2/2,200+menu.ext2,260+menu.ext2);
    ellipse(200,500,150+menu.ext2,150+menu.ext2);
    fill(255, 255, 255);
    rect(50-menu.ext2/4,285-menu.ext2/4,200+menu.ext2/2,260+menu.ext2/2);
    ellipse(200,500,150+menu.ext2/2,150+menu.ext2/2);
    fill(0);
    rect(50,285,200,260);
    fill(56, 56, 255);
    rect(60,295,180,240);
    fill(0);
    ellipse(200,500,150,150);
    fill(56, 56, 255);
    ellipse(200,500,130,130);
    if(menu.ext2>0){
     fill(255);
    textSize(70);
    text("C",85,340-menu.ext2/12);
    text("M",120,400-menu.ext2/12);
    textSize(40);
    text("                    LASSIC",90,348-menu.ext2/12);
    text("ODE",175,395-menu.ext2/12);
    }
    if(menu.ext2>0){
        fill(255, 255, 255);
        cross(163-menu.ext2/4.5,460-menu.ext2/4.5);
        cross(163+menu.ext2/4.5,460-menu.ext2/4.5);
        cross(163-menu.ext2/4.5,460+menu.ext2/4.5);
        cross(163+menu.ext2/4.5,460+menu.ext2/4.5);
    }
    fill(0, 0, 0);
    cross(163,460);
    fill(0);
    textSize(70);
    text("C",85,340+menu.ext2/12);
    text("M",120,400+menu.ext2/12);
    textSize(40);
    text("                    LASSIC",90,348+menu.ext2/12);
    text("ODE",175,395+menu.ext2/12);
    if(mouseX>50&&mouseY>285&&mouseX<250&&mouseY<550){
        if(menu.ext2<25){
            menu.ext2+=2;
        }
        if(mouseIsPressed){
            if(mouseIsPressed&&css.buttonDelay<1){
            menu.classic=true;
            p[0].palette=0;
            p[1].palette=0;
            p[2].palette=0;
            p[3].palette=0;
            loaded=[];
            loaded2=[];
            loaded3=[];
            loaded4=[];
            loadedI=[];
            
            loadlist = [];
            loadlist2 = [];
            loadlist3 = [];
            loadlist4 = [];
            loadlistI = [];
            loadlistS = [17,26,36,46,84,113,131,158,180,214,234,254,265];
            hasLoaded=false;
            curIndex=0;
            player1Loaded=false;
            player2Loaded=false;
            player3Loaded=false;
            player4Loaded=false;
            itemsLoaded=false;
            gotonext="cSelect";
        }
        }
    }else if(menu.ext2>0){
        menu.ext2-=2;
    }
    
    fill(0);
    rect(290-menu.ext3/2,285-menu.ext3/2,200+menu.ext3,120+menu.ext3);
    ellipse(495,345,120+menu.ext3,120+menu.ext3);
    fill(255, 255, 255);
    rect(290-menu.ext3/4,285-menu.ext3/4,200+menu.ext3/2,120+menu.ext3/2);
    ellipse(495,345,120+menu.ext3/2,120+menu.ext3/2);
    fill(0);
    rect(290,285,200,120);
    ellipse(495,345,120,120);
    fill(0, 237, 24);
    rect(300,295,190,100);
    ellipse(495,345,100,100);
    fill(0, 0, 0);
    ellipse(495,345,30,30);
    fill(255, 255, 255);
    ellipse(495,345,menu.ext3/2,menu.ext3/2);
    if(menu.ext3>0){
    fill(255);
    textSize(70);
    text("E",320,340-menu.ext3/12);
    textSize(40);
    text("XTRAS",390,350-menu.ext3/12);
    }
    if(menu.ext2>0){
        fill(255, 255, 255);
    }
    fill(0, 0, 0);
    //cross(163,460);
    fill(0);
    textSize(70);
    text("E",320,340+menu.ext3/12);
    textSize(40);
    text("XTRAS",390,350+menu.ext3/12);
    if(mouseX>290&&mouseY>285&&mouseX<510&&mouseY<405){
        if(menu.ext3<25){
            menu.ext3+=2;
        }
        if(mouseIsPressed&&css.buttonDelay<1){
            if(mouseIsPressed){
                gameState="extras";
        }
        }
    }else if(menu.ext3>0){
        menu.ext3-=2;
    }
    
    fill(0);
    rect(290-menu.ext4/2,425-menu.ext4/2,200+menu.ext4,120+menu.ext4);
    ellipse(495,485,120+menu.ext4,120+menu.ext4);
    fill(255, 255, 255);
    rect(290-menu.ext4/4,425-menu.ext4/4,200+menu.ext4/2,120+menu.ext4/2);
    ellipse(495,485,120+menu.ext4/2,120+menu.ext4/2);
    fill(0);
    rect(290,425,200,120);
    ellipse(495,485,120,120);
    fill(255, 240, 0);
    rect(300,435,190,100);
    ellipse(495,485,100,100);
    fill(0, 0, 0);
    ellipse(495,485,30,30);
    fill(255, 255, 255);
    ellipse(495,485,menu.ext4/2,menu.ext4/2);
    if(menu.ext4>0){
    fill(255);
    textSize(70);
    text("T",320,480-menu.ext4/12);
    textSize(40);
    text("ROPHIES",400,490-menu.ext4/12);
    }
    if(menu.ext2>0){
        fill(255, 255, 255);
    }
    fill(0, 0, 0);
    //cross(163,460);
    fill(0);
    textSize(70);
    text("T",320,480+menu.ext4/12);
    textSize(40);
    text("ROPHIES",400,490+menu.ext4/12);
    if(mouseX>290&&mouseY>425&&mouseX<510&&mouseY<545){
        if(menu.ext4<25){
            menu.ext4+=2;
        }
        if(mouseIsPressed&&css.buttonDelay<1){
            if(mouseIsPressed){
                loaded=[];
                loaded2=[];
                loaded3=[];
                loaded4=[];
                loadedI=[];
                loadlist = [5,22,20,40,49,75,100,125,149,181,95,87,154,61,153];
                loadlist2 =[];
                hasLoaded=false;
                curIndex=0;
                player1Loaded=false;
                player2Loaded=false;
                player3Loaded=false;
                player4Loaded=false;
                gotonext="trophies";
        }
        }
    }else if(menu.ext4>0){
        menu.ext4-=2;
    }
    
    fill(0, 0, 0);
    ellipse(500,180,90+menu.ext5,90+menu.ext5);
    fill(255);
    ellipse(500,180,90+menu.ext5/2,90+menu.ext5/2);
    fill(0, 0, 0);
    ellipse(500,180,90,90);
    fill(255, 187, 0);
    ellipse(500,180,70,70);
    if(menu.ext5>0){
        fill(255);
    disc(480-menu.ext5/4,160);
    disc(480+menu.ext5/4,160);
    disc(480,160+menu.ext5/4);
    disc(480,160-menu.ext5/4);
    }
    fill(0);
    disc(480,160);
    if(dist(mouseX,mouseY,500,180)<40){
        if(menu.ext5<25){
            menu.ext5+=2;
        }
        if(mouseIsPressed&&css.buttonDelay<1){
            println("Copy Everything Below The line\nand paste over lines 96-111 to save\n--------------------------------------\nvar saveFile = [[true,true,true,true,true,true,true,true,true,true],[9,9,9,9,9,9,9,9,9,9],[true,true,true,true,true,true,true,true,true,true]];\nvar troph = [["+troph[0]+"],["+troph[1]+"]];\nvar count = {\nchar: 9,\nstage: 7,\n\ngamesPlayed: "+count.gamesPlayed+",\nclassicsWon: "+count.classicsWon+",\nattacks: "+count.attacks+",\nspeicals: "+count.speicals+",\njumps: "+count.jumps+",\ndeaths: "+count.deaths+",\ndistanceWalked: "+round(count.distanceWalked)+",\nclicked: "+count.clicked+",\ndamage: "+count.damage+"\n};");
            css.buttonDelay=60;
        
        }
    }else if(menu.ext5>0){
        menu.ext5-=2;
    }
    
    if(css.buttonDelay>0){
        css.buttonDelay--;
    }
};

var generateBattle = function(){
    css.playerCount = round(random(2,4));
    stage = round(random(0,count.stage-1));
    p[1].c = round(random(0,count.char-1));
    p[1].palette = round(random(0,9));
    if(css.playerCount>2){
        p[2].c = round(random(0,count.char-1));
        p[2].palette = round(random(0,9));
    }
    if(css.playerCount>3){
        p[3].c = round(random(0,count.char-1));
        p[3].palette = round(random(0,9));
    }
    switch(round(random(0,1))){
        case 0:
            itemsOn=true;
            break;
        case 1:
            itemsOn=false;
            break;
    }
    cpu[0]=false;
    cpu[1]=true;
    cpu[2]=false;
    cpu[3]=false;
    if(css.playerCount>2){
       cpu[2]=true;
    }
    if(css.playerCount>3){
        cpu[3]=true;
    }
    p[0].lives=game.lives;
    p[1].lives=1;
    p[2].lives=1;
    p[3].lives=1;
};

var readyToFight = function(){
    noStroke();
        rect(0,325,490,40);
        fill(255, 255, 0);
        rect(0,330,490,30);
        fill(255, 132, 0);
        rect(0,332,490,26);
        fill(255, 0, 0);
        rect(0,334,490,22);
        fill(255, 255, 255);
        textSize(20);
        text("READY TO FIGHT!",100,345);
        textSize(10);
        text("PRESS ENTER OR CLICK HERE",285,350);
        if(mouseX<490&&mouseY>325&&mouseY<365&&mouseIsPressed){
            css.buttonDelay=15;
            if(menu.classic===false){
            gameState="sSelect";
            }else{
            generateBattle();
            gameState="classic";
            }
        }
};
var state_selectC = function(){
    if(menu.classic===true){
        css.playerCount=1;
    }else if(css.playerCount===1){
        css.playerCount=2; 
    }
    
    {
        for(var a = 0; a<css.playerCount; a++){
        if(p[a].c!==null&&css.index[a]!==10){
            p1.palette=css.index[a];   
            
            if(p[a].c===2){
                isLuigi=true;   
            }else{
                isLuigi=false;   
            }
            
            if(css.alt[a]===true&&aLoadList[p[a].c][0]!==false){
            thingsToLoad[aPoses[p[a].c]].draw();
            }else{
            thingsToLoad[cPoses[p[a].c]].draw();  
            }
            
            css.index[a]++;
            switch(a){
                case 0:
            loaded.push(get(0, 0, thingsToLoad[cPoses[p[a].c]].width, thingsToLoad[cPoses[p[a].c]].height)); 
            break;
            case 1:
            loaded2.push(get(0, 0, thingsToLoad[cPoses[p[a].c]].width, thingsToLoad[cPoses[p[a].c]].height)); 
            break;
            case 2:
            loaded3.push(get(0, 0, thingsToLoad[cPoses[p[a].c]].width, thingsToLoad[cPoses[p[a].c]].height)); 
            break;
            case 3:
            loaded4.push(get(0, 0, thingsToLoad[cPoses[p[a].c]].width, thingsToLoad[cPoses[p[a].c]].height)); 
            break;
            //css.index[a]++;
            }
        }
        }
    }//imageLoadingCode
    
    textFont(createFont("impact"));
    background(230, 230, 230);
    fill(214, 214, 214,150);
    noStroke();
    
    for(var a = 0; a<menu.backr.length; a++){
        rect(menu.backr[a],0,10+menu.backr[a]/30,600);  
        rect(0,menu.backr[a],600,10+menu.backr[a]/20); 
        menu.backr[a]++;
        if(menu.backr[a]>600){
            menu.backr[a]=-10;        
        
        }
    }
    
    fill(199, 199, 199);
    rect(0,0,600,50);
    fill(0);
    rect(0,50,600,10);
    rect(-20,-20,140,90,10);
    fill(199);
    if(mouseX<120&&mouseY<70){
        fill(160);
        if(mouseIsPressed&&css.buttonDelay<1){
            gameState = "menu";
            menu.ext=0;
            css.p1[0]=50;
            css.p1[1]=100;
            css.p2[0]=150;
            css.p2[1]=100;
            css.p3[0]=250;
            css.p3[1]=100;
            css.p4[0]=350;
            css.p4[1]=100;
            css.p1i[0]=50;
            css.p1i[1]=100;
            css.p2i[0]=150;
            css.p2i[1]=100;
            css.p3i[0]=250;
            css.p3i[1]=100;
            css.p4i[0]=350;
            css.p4i[1]=100;
            css.grabbed[0]=true;
            css.grabbed[1]=true;
            css.grabbed[2]=true;
            css.grabbed[3]=true;
            css.index[0]=0;
            css.index[1]=0;
            css.index[2]=0;
            css.index[3]=0;
        }
    }
    rect(-20,-20,130,80,5);
    fill(255, 255, 255);
    textSize(30);
    if(menu.classic===false){
    rect(450,5,70,40);
    fill(0);
    text("Stock",300,25);
    }else{
    fill(0);
    text("Classic Mode",300,25); 
    }
    text("Back",50,30);
    
    if(menu.classic===false){
    text(game.lives,485,25);
    fill(130, 130, 130);
    strokeWeight(2);
    stroke(0);
    if(dist(mouseX,mouseY,420,25)<25){
        fill(189, 189, 189);
        if(mouseIsPressed&&game.lives>1&&css.buttonDelay<1){
            css.buttonDelay=10;
            game.lives--;
        }
    }
    triangle(430,8,430,42,410,25);
    fill(130);
    if(dist(mouseX,mouseY,550,25)<25){
        fill(189, 189, 189);
        if(mouseIsPressed&&game.lives<99&&css.buttonDelay<1){
            css.buttonDelay=10;
            game.lives++;
        }
    }
    triangle(540,8,540,42,560,25);
    fill(0, 0, 0);
    rect(140,24,40,16,30);
    textSize(20);
    text("Items",160,10);
    if(itemsOn===true){
        fill(255, 255, 255);
        ellipse(148,32.5,14,14);
        text("ON",200,10);
    }else{
        fill(255, 255, 255);
        ellipse(172,32.5,14,14);
        text("OFF",200,10);
    }
    if(dist(mouseX,mouseY,160,24)<30&&mouseIsPressed&&css.buttonDelay<1){
        css.buttonDelay=20;
        if(itemsOn===true){
            itemsOn=false;
        }else{
            itemsOn=true;
        }
    }
    }else{
        game.lives=5;
    }
    
    portrait(75,130,0,[8,4],70,0,"MARIO");
    portrait(225,130,1,[9,0],105,1,"NESS");
    portrait(150,130,2,[12,4],60,2,"LUIGI");
    portrait(375,130,3,[7,15],60,3,"QUOTE");
    portrait(300,130,9,[15,12],100,10,"PIKACHU");
    portrait(450,130,10,[14,12],190,11,"SNAKE");
    /*
    portrait(190,210,4,[12,8],55,4,"KIRBY");
    portrait(265,210,5,[12,12],100,5,"SONIC");
    portrait(115,210,6,[12,12],120,6,"LINK");
    portrait(340,210,7,[15,12],150,7,"SAMUS");
    portrait(415,210,8,[16,12],110,9,"MEGAMAN X");*/
    
    portrait(115,210,4,[12,8],55,4,"KIRBY");
    portrait(190,210,5,[12,12],100,5,"SONIC");
    portrait(40,210,6,[12,12],120,6,"LINK");
    portrait(265,210,7,[15,12],150,7,"SAMUS");
    portrait(340,210,8,[16,12],110,9,"MEGAMAN X");
    portrait(415,210,11,[16,9],60,12,"MARTH");
    
    portrait(490,210,12,[15,12],70,13,"SANS");
    
    
    //portrait(500,130,0,[4,1],80,8,"GIGA MARIO");
    
    noStroke();
    fill(0);
    rect(css.positions[css.playerCount][0]-70,380,140,250,10);
    fill(255, 0, 0);
    rect(css.positions[css.playerCount][0]-60,400,120,220);
    
    fill(0);
    rect(css.positions[css.playerCount][1]-70,380,140,250,10);
    fill(82, 82, 255);
    rect(css.positions[css.playerCount][1]-60,400,120,220);
    
    if(css.playerCount>2){
    fill(0);
    rect(css.positions[css.playerCount][2]-70,380,140,250,10);
    fill(34, 255, 0);
    rect(css.positions[css.playerCount][2]-60,400,120,220);
    }
    if(css.playerCount>3){
    fill(0);
    rect(css.positions[css.playerCount][3]-70,380,140,250,10);
    fill(255, 234, 0);
    rect(css.positions[css.playerCount][3]-60,400,120,220);
    }
    if(menu.classic===false){
    fill(0);
    rect(490,325,150,40);
    fill(148, 148, 148);
    if(mouseX>500&&mouseX<550&&mouseY>330&&mouseY<360){
        fill(200);
        if(mouseIsPressed&&css.playerCount<4&&css.buttonDelay<1){
            css.playerCount++;
            css.buttonDelay=10;
        }
    }
    rect(500,330,49,30);
    fill(148, 148, 148);
    if(mouseX>550&&mouseY>330&&mouseY<360){
        fill(200);
        if(mouseIsPressed&&css.playerCount>2&&css.buttonDelay<1){
            css.playerCount--;
            css.buttonDelay=10;
        }
    }
    
    rect(551,330,49,30);
    textSize(35);
    fill(0);
    text("+",525,345);
    text("_",575,326);
    textSize(16);
    text("No. of Players",545,315);
    
    }else{
        fill(0);
        rect(490,325,150,40);
    }
    
    if(css.buttonDelay>0){
        css.buttonDelay--;
    }
    
    fill(0);
    switch(css.playerCount){
        case 1:
            if(p[0].c!==null){
                readyToFight();
            }
            break;
        case 2:
            if(p[0].c!==null&&p[1].c!==null){
                readyToFight();
            }
            break;
        case 3:
            if(p[0].c!==null&&p[1].c!==null&&p[2].c!==null){
                readyToFight();
            }
            break;
        case 4:
            if(p[0].c!==null&&p[1].c!==null&&p[2].c!==null&&p[3].c!==null){
                readyToFight();
            }
            break;
    }//make ready to fight bar appear

    fill(255);
    
    for(var a = 0; a<css.playerCount; a++){
    if(p[a].c!==null){
        if(css.index[a]===10){
        if(aLoadList[p[a].c][0]!==false&&saveFile[2][p[a].c]===true){
            stroke(0);
            fill(150, 150, 150);
            rect(css.positions[css.playerCount][a]-60,430,40,20);
            fill(0, 0, 0);
            ellipse(css.positions[css.playerCount][a]-40,440,10,10);
            if(dist(css.p1[0],css.p1[1],css.positions[css.playerCount][a]-50,440)<30&&css.buttonDelay<1&&keys[con.atk[0]]||dist(mouseX,mouseY,css.positions[css.playerCount][a]-50,440)<30&&css.buttonDelay<1&&mouseIsPressed){
                p[a].c=null;
                css.index[a]=0;
                switch(a){
                case 0:
                    loaded=[]; 
                break;
                case 1:
                    loaded2=[]; 
                break;
                case 2:
                    loaded3=[]; 
                break;
                case 3:
                    loaded4=[]; 
                break;
                }
                if(css.alt[a]===true){
                    css.alt[a]=false;
                }else{
                    css.alt[a]=true;
                }
                css.buttonDelay=15;
            }
        }
        fill(255);
        switch(p[a].c){
            case 0:
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-25,450,100,100);
                textSize(25);
        text(cNames[p[a].c],css.positions[css.playerCount][a],550);                break;
            case 1:
                if(css.alt[a]===false){
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-25,450,100,100);
                textSize(25);
        text(cNames[p[a].c],css.positions[css.playerCount][a],550);   
                }else{
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-25,450,100,100);
                textSize(25);
        text("LUCAS",css.positions[css.playerCount][a],550);     
                }
                break;
            case 2:
                pushMatrix();
                scale(1,1.2);
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-25,360,100,100);
                popMatrix();
                textSize(25);
        text(cNames[p[a].c],css.positions[css.playerCount][a],550);
                break;
            case 3:
                textSize(25);
                fill(255, 255, 255);
                if(css.alt[a]===false){
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-35,450,100,100);
                text(cNames[p[a].c],css.positions[css.playerCount][a],550);  
                }else{
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-35,450,100,100);
                text("CURLY",css.positions[css.playerCount][a],550);  
                }
                      break;
            case 4:
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-28,460,100,100);
                textSize(25);
        text(cNames[p[a].c],css.positions[css.playerCount][a],550);                break;
            case 5:
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-30,440,100,100);
                textSize(25);
        text(cNames[p[a].c],css.positions[css.playerCount][a],550);                break;
            case 6:
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-40,440,100,100);
                textSize(25);
        text(cNames[p[a].c],css.positions[css.playerCount][a],550);                break;
            case 7:
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-40,425,120,120);
                textSize(25);
        text(cNames[p[a].c],css.positions[css.playerCount][a],550);                break;
            case 9:
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-28,440,90,90);
                textSize(18);
        text("MEGAMAN X",css.positions[css.playerCount][a],550);                break;
            case 10:
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-38,450,100,100);
                textSize(25);
        text(cNames[p[a].c],css.positions[css.playerCount][a],550);                break;
            case 11:
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-21,440,150,150);
                textSize(25);
        text(cNames[p[a].c],css.positions[css.playerCount][a],550);                break;
            case 12:
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-30,425,110,110);
                textSize(25);
        text(cNames[p[a].c],css.positions[css.playerCount][a],550);  
                break;
            case 13:
                image(selectLoad([p[a].palette],a),css.positions[css.playerCount][a]-38,445,120,120);
                textSize(25);
        text(cNames[p[a].c],css.positions[css.playerCount][a],550);  
                break;
            
        }
        }
    }else{
        text("SELECT\nCHARACTER",css.positions[css.playerCount][a],500);
    }
    textSize(16);
    {
    stroke(0);
    fill(150, 150, 150);
    rect(css.positions[css.playerCount][a]-60,400,20,20);
    rect(css.positions[css.playerCount][a]+40,400,20,20);
    fill(255);
    textSize(15);
    text("PALETTE",css.positions[css.playerCount][a],410);
    text("<",css.positions[css.playerCount][a]-50,410);
    text(">",css.positions[css.playerCount][a]+50,410);
    if(menu.classic===false){
        
        switch(a){
    case 0:
    fill(235, 0, 0);
    break;
    case 1:
    fill(0, 16, 245);
    break;
    case 2:
    fill(0, 225, 0);
    break;
    case 3:
    fill(235, 235, 0);
    break;
        }
    if(css.p1[0]>css.positions[css.playerCount][a]-50&&css.p1[0]<css.positions[css.playerCount][a]+50&&css.p1[1]>570||mouseX>css.positions[css.playerCount][a]-50&&mouseX<css.positions[css.playerCount][a]+50&&mouseY>570){
        switch(a){
        case 0:  
        fill(184, 0, 0);
        break;
        case 1:  
        fill(21, 0, 184);
        break;
        case 2:  
        fill(0, 163, 38);
        break;
        case 3:  
        fill(184, 175, 0);
        break;
        }
        if(keys[con.atk[a]]&&css.buttonDelay<1||mouseIsPressed&&css.buttonDelay<1){
            if(cpu[a]===false){
                cpu[a]=true;
            }else{
                cpu[a]=false;
            }
            css.buttonDelay=15;
        }
    }
    rect(css.positions[css.playerCount][a]-50,570,100,30,10);
    fill(255);
    if(cpu[a]===false){
        text("Player",css.positions[css.playerCount][a],585);
    }else{
        text("Cpu",css.positions[css.playerCount][a],585);
    }
    }
    if(dist(css.p1[0],css.p1[1],css.positions[css.playerCount][a]-50,410)<20&&css.buttonDelay<1&&keys[con.atk[a]]&&p[a].c!==null){
        p[a].palette--;
        css.buttonDelay=15;
    }
    if(dist(css.p1[0],css.p1[1],css.positions[css.playerCount][a]+50,410)<25&&css.buttonDelay<1&&keys[con.atk[a]]&&p[a].c!==null){
        p[a].palette++;
        css.buttonDelay=15;
    }
    if(dist(mouseX,mouseY,css.positions[css.playerCount][a]-50,410)<20&&css.buttonDelay<1&&mouseIsPressed&&p[a].c!==null){
        p[a].palette--;
        css.buttonDelay=20;
    }
    if(dist(mouseX,mouseY,css.positions[css.playerCount][a]+50,410)<20&&css.buttonDelay<1&&mouseIsPressed&&p[a].c!==null){
        p[a].palette++;
        css.buttonDelay=20;
    }
    if(p[a].palette<0){
        p[a].palette=saveFile[1][p[a].c];
    }
    if(p[a].palette>saveFile[1][p[a].c]){
        p[a].palette=0;
    }
    }//player 1  }-=Code for charcater select boxes=-{
    
    }
    
    {
    
    textFont(createFont("impact"));
    stroke(163, 0, 0);
    fill(255, 0, 0);
    if(css.grabbed[0]!==false){
    ellipse(css.p1i[0],css.p1i[1],36,36);
    }else{
    ellipse(css.p1i[0],css.p1i[1],30,30);
    }
    fill(255);
    text("P1",css.p1i[0],css.p1i[1]);
    stroke(0);
    fill(255, 255, 255);
    triangle(css.p1[0],css.p1[1],css.p1[0],css.p1[1]+35,css.p1[0]-25,css.p1[1]+20);
    fill(255, 0, 0);
    text("P1",css.p1[0]-10,css.p1[1]+18);
    
    if(dist(css.p1[0],css.p1[1],css.p1i[0],css.p1i[1])<20&&css.buttonDelay<1&&keys[191]){
        switch(css.grabbed[0]){
            case true:
                css.grabbed[0]=false;
                break;
            case false:
                css.grabbed[0]=true;
                break;
        }
        css.buttonDelay=15;
    }
    if(css.grabbed[0]===true){
        css.p1i[0]=css.p1[0];
        css.p1i[1]=css.p1[1];
    }
    
    if(dist(css.p1i[0],css.p1i[1],mouseX,mouseY)<20&&css.buttonDelay<1&&mouseIsPressed){
        switch(css.grabbed[0]){
            case true:
                css.grabbed[0]="m";
                break;
            case false:
                css.grabbed[0]="m";
                break;
            case "m":
                css.grabbed[0]=false;
                break;
        }
        css.buttonDelay=15;
    }
    if(css.grabbed[0]==="m"){
        css.p1i[0]=mouseX;
        css.p1i[1]=mouseY;
    }
    
    if(keys[UP]&&css.p1[1]>0){
        css.p1[1]-=3;
    }
    if(keys[DOWN]&&css.p1[1]<600){
        css.p1[1]+=3;
    }
    if(keys[LEFT]&&css.p1[0]>0){
        css.p1[0]-=3;
    }
    if(keys[RIGHT]&&css.p1[0]<600){
        css.p1[0]+=3;
    }
    
    }//player 1 }-=Code for player cursor hand things=-{
    
    if(css.playerCount>1){
        
    {
    stroke(23, 0, 196);
    fill(0, 0, 255);
    if(css.grabbed[1]!==false){
    ellipse(css.p2i[0],css.p2i[1],36,36);
    }else{
    ellipse(css.p2i[0],css.p2i[1],30,30);
    }
    fill(255);
    text("P2",css.p2i[0],css.p2i[1]);
    stroke(0);
    fill(255, 255, 255);
    triangle(css.p2[0],css.p2[1],css.p2[0],css.p2[1]+35,css.p2[0]-25,css.p2[1]+20);
    fill(0, 0, 255);
    text("P2",css.p2[0]-10,css.p2[1]+18);
    
    if(dist(css.p2[0],css.p2[1],css.p2i[0],css.p2i[1])<20&&css.buttonDelay<1&&keys[49]){
        switch(css.grabbed[1]){
            case true:
                css.grabbed[1]=false;
                break;
            case false:
                css.grabbed[1]=true;
                break;
        }
        css.buttonDelay=15;
    }
    if(css.grabbed[1]===true){
        css.p2i[0]=css.p2[0];
        css.p2i[1]=css.p2[1];
    }
    
    if(dist(css.p2i[0],css.p2i[1],mouseX,mouseY)<20&&css.buttonDelay<1&&mouseIsPressed){
        switch(css.grabbed[1]){
            case true:
                css.grabbed[1]="m";
                break;
            case false:
                css.grabbed[1]="m";
                break;
            case "m":
                css.grabbed[1]=false;
                break;
        }
        css.buttonDelay=15;
    }
    if(css.grabbed[1]==="m"){
        css.p2i[0]=mouseX;
        css.p2i[1]=mouseY;
    }
    
    if(keys[87]&&css.p2[1]>0){
        css.p2[1]-=3;
    }
    if(keys[83]&&css.p2[1]<600){
        css.p2[1]+=3;
    }
    if(keys[65]&&css.p2[0]>0){
        css.p2[0]-=3;
    }
    if(keys[68]&&css.p2[0]<600){
        css.p2[0]+=3;
    }
    }//player 2
    
    }
    
    if(css.playerCount>2){
        
    {
    
    textFont(createFont("impact"));
    stroke(0, 161, 24);
    fill(0, 255, 0);
    if(css.grabbed[2]!==false){
    ellipse(css.p3i[0],css.p3i[1],36,36);
    }else{
    ellipse(css.p3i[0],css.p3i[1],30,30);
    }
    fill(255, 255, 255);
    text("P3",css.p3i[0],css.p3i[1]);
    stroke(0);
    fill(255, 255, 255);
    triangle(css.p3[0],css.p3[1],css.p3[0],css.p3[1]+35,css.p3[0]-25,css.p3[1]+20);
    fill(0, 255, 0);
    text("P3",css.p3[0]-10,css.p3[1]+18);
    
    if(dist(css.p3[0],css.p3[1],css.p3i[0],css.p3i[1])<20&&css.buttonDelay<1&&keys[53]){
        switch(css.grabbed[2]){
            case true:
                css.grabbed[2]=false;
                break;
            case false:
                css.grabbed[2]=true;
                break;
        }
        css.buttonDelay=15;
    }
    if(css.grabbed[2]===true){
        css.p3i[0]=css.p3[0];
        css.p3i[1]=css.p3[1];
    }
    
    if(dist(css.p3i[0],css.p3i[1],mouseX,mouseY)<20&&css.buttonDelay<1&&mouseIsPressed){
        switch(css.grabbed[2]){
            case true:
                css.grabbed[2]="m";
                break;
            case false:
                css.grabbed[2]="m";
                break;
            case "m":
                css.grabbed[2]=false;
                break;
        }
        css.buttonDelay=15;
    }
    if(css.grabbed[2]==="m"){
        css.p3i[0]=mouseX;
        css.p3i[1]=mouseY;
    }
    
    if(keys[84]&&css.p3[1]>0){
        css.p3[1]-=3;
    }
    if(keys[71]&&css.p3[1]<600){
        css.p3[1]+=3;
    }
    if(keys[70]&&css.p3[0]>0){
        css.p3[0]-=3;
    }
    if(keys[72]&&css.p3[0]<600){
        css.p3[0]+=3;
    }
    
    }//player 3
    
    if(css.playerCount>3){
        
    {
    
    textFont(createFont("impact"));
    stroke(161, 156, 0);
    fill(251, 255, 0);
    if(css.grabbed[3]!==false){
    ellipse(css.p4i[0],css.p4i[1],36,36);
    }else{
    ellipse(css.p4i[0],css.p4i[1],30,30);
    }
    fill(255, 255, 255);
    text("P4",css.p4i[0],css.p4i[1]);
    stroke(0);
    fill(255, 255, 255);
    triangle(css.p4[0],css.p4[1],css.p4[0],css.p4[1]+35,css.p4[0]-25,css.p4[1]+20);
    fill(255, 238, 0);
    text("P4",css.p4[0]-10,css.p4[1]+18);
    
    if(dist(css.p4[0],css.p4[1],css.p4i[0],css.p4i[1])<20&&css.buttonDelay<1&&keys[56]){
        switch(css.grabbed[3]){
            case true:
                css.grabbed[3]=false;
                break;
            case false:
                css.grabbed[3]=true;
                break;
        }
        css.buttonDelay=15;
    }
    if(css.grabbed[3]===true){
        css.p4i[0]=css.p4[0];
        css.p4i[1]=css.p4[1];
    }
    
    if(dist(css.p4i[0],css.p4i[1],mouseX,mouseY)<20&&css.buttonDelay<1&&mouseIsPressed){
        switch(css.grabbed[3]){
            case true:
                css.grabbed[3]="m";
                break;
            case false:
                css.grabbed[3]="m";
                break;
            case "m":
                css.grabbed[3]=false;
                break;
        }
        css.buttonDelay=15;
    }
    if(css.grabbed[3]==="m"){
        css.p4i[0]=mouseX;
        css.p4i[1]=mouseY;
    }
    
    if(keys[73]&&css.p4[1]>0){
        css.p4[1]-=3;
    }
    if(keys[75]&&css.p4[1]<600){
        css.p4[1]+=3;
    }
    if(keys[74]&&css.p4[0]>0){
        css.p4[0]-=3;
    }
    if(keys[76]&&css.p4[0]<600){
        css.p4[0]+=3;
    }
    
    }// player 4
    
    }
    }
};

var stageIcon = function(x,y,id,clr){
    noStroke();
    fill(56, 56, 56);
    rect(x,y,96,80);
    arc(x,y+40,30,80,90,270);
    arc(x+96,y+40,30,80,270,450);
    fill(clr);
    rect(x+5,y+5,86,70);
    
    if(sx>x&&sx<x+96&&sy>y&&sy<y+80){
        stage=id;
    }
    if(mouseX>x&&mouseX<x+96&&mouseY>y&&mouseY<y+80){
        stage=id;
    }
};
var state_selectS = function(){
    textFont(createFont("impact"));
    background(230, 230, 230);
    fill(214, 214, 214,150);
    noStroke();
    
    if(css.buttonDelay>0){
        css.buttonDelay--;
    }
    
    for(var a = 0; a<menu.backr.length; a++){
        rect(menu.backr[a],0,10+menu.backr[a]/30,600);  
        rect(0,menu.backr[a],600,10+menu.backr[a]/20); 
        menu.backr[a]++;
        if(menu.backr[a]>600){
            menu.backr[a]=-10;     
        
        }
    }
    
    stroke(0);
    fill(199, 199, 199);
    rect(0,0,600,50);
    fill(0);
    rect(0,50,600,10);
    rect(-20,-20,140,90,10);
    fill(199);
    if(mouseX<120&&mouseY<70){
        fill(160);
        if(mouseIsPressed&&css.buttonDelay<1){
            gameState = "cSelect";
            menu.ext=0;
            css.buttonDelay=20;
        }
    }
    rect(-20,-20,130,80,5);
    fill(0);
    textSize(30);
    text("Back",50,30);
    text("Select Stage",350,25);
    strokeWeight(2);
    stroke(0);
    
    noFill();
    
    ellipse(100,470,180,120);
    ellipse(100,470,120,180);
    ellipse(100,470,180,180);
    ellipse(100,470,120,120);
    
    textSize(20);
    fill(0, 0, 0);
    text(sGameNames[stage],98,438-sGameNameY[stage]);
    text(sGameNames[stage],102,438-sGameNameY[stage]);
    text(sGameNames[stage],98,442-sGameNameY[stage]);
    text(sGameNames[stage],102,442-sGameNameY[stage]);
    
    fill(255);
    text(sGameNames[stage],100,440-sGameNameY[stage]);
    
    textSize(30);
    fill(0, 0, 0);
    text(sNames[stage],98,468);
    text(sNames[stage],102,468);
    text(sNames[stage],98,472);
    text(sNames[stage],102,472);
    
    fill(255);
    text(sNames[stage],100,470);
    
    fill(66);
    stageIcon(230,80,0,color(222, 237, 255));
    stageIcon(355,130,1,color(64, 153, 255));
    stageIcon(230,180,2,color(129, 198, 235));
    stageIcon(480,280,3,color(240, 227, 139));
    stageIcon(230,280,4,color(0, 20, 107));
    stageIcon(480,180,5,color(69, 227, 255));
    stageIcon(355,230,6,color(82, 82, 82));
    stageIcon(480,80,7,color(22, 22, 22));
    stageIcon(355,330,8,color(0, 255, 234));
    stageIcon(480,380,9,color(0, 187, 255));

    pushMatrix();
    scale(0.8);
    {
        pushMatrix();
        translate(8,-5);
        //battlefield
        fill(125, 125, 125);
        triangle(313,160,367,160,340,190);
        stroke(125);
        line(332,130,347,130);
        line(310,143,325,143);
        line(355,143,370,143);
        noStroke();
        fill(43, 103, 255);
        ellipse(340,160,60,15);
        popMatrix();
        
        //mushroom kingdom
        pushMatrix();
        translate(-10,10);
        fill(255, 153, 0);
        rect(480,210,60,12);
        rect(490,220,40,10);
        fill(156, 122, 20);
        rect(480,190,14,5);
        rect(496,175,14,5);
        fill(245, 233, 0);
        rect(528,184,12,12);
        popMatrix();
        
        //temple
        pushMatrix();
        translate(8,4);
        fill(135, 105, 44);
        rect(310,300,60,15);
        fill(173, 173, 173);
        rect(310,285,60,15);
        rect(310,245,20,12);
        rect(350,245,20,12);
        rect(355,255,10,40);
        rect(315,255,10,40);
        rect(330,265,20,6);
        popMatrix();
        
        //nintens house
        pushMatrix();
        translate(150,70);
        stroke(0);
        strokeWeight(3);
        line(455,375,480,350);
        line(565,375,540,350);
        noFill();
        rect(480,285,60,63);
        fill(140, 107, 0);
        noStroke();
        rect(488,325,15,22);
        popMatrix();
        
        //outer wall
        pushMatrix();
        translate(7,12);
        fill(158, 158, 158);
        rect(288,395,57,40,0,10,0,0);
        rect(287,400,107,35,0,0,0,0);
        fill(87, 108, 158);
        rect(285,345,30,30);
        rect(285,345,20,90);
        rect(305,417,60,8);
        rect(315,390,18,8);
        rect(360,409,16,16);
        rect(360,359,16,8);
        popMatrix();
        
        //green hill zone
        pushMatrix();
        translate(12,-24);
        fill(237, 170, 0);
        rect(594,313,108,30);
        rect(645,285,35,30);
        fill(0, 255, 0);
        rect(594,313,108,5);
        rect(645,285,35,5);
        popMatrix();
        
        //norfair
        fill(255, 0, 0);
        rect(451,366,106,15);
        fill(186, 24, 181);
        rect(465,345,30,10);
        rect(515,345,30,10);
        rect(475,328,10,5);
        rect(525,328,10,5);
        
        //final destination
        fill(170, 0, 255);
        rect(640,155,40,11);
        fill(0, 64, 255);
        rect(635,150,50,10);
        rect(645,166,30,8);
        
        fill(250, 250, 250);
        arc(687,125,15,15,250,550);
        
        //cut man stage
        fill(194, 194, 194);
        rect(470,436,20,50);
        fill(0, 222, 111);
        rect(470,481,50,25);
        rect(470,436,20,8);
        rect(510,461,30,46);
        
        //water world
        fill(240, 148, 0);
        rect(620,540,30,10);
        rect(675,530,20,10);
        rect(625,510,20,10);
        rect(680,500,10,10);
        fill(0, 102, 255,100);
        rect(606,526,108,43);
    }
    popMatrix();
    
    stroke(0);
    strokeWeight(3);
    noFill();
    line(sx,sy-25,sx,sy+25);
    line(sx-25,sy,sx+25,sy);
    ellipse(sx,sy,40,40);
    strokeWeight(2);
    ellipse(sx,sy,30,30);
    
    if(keys[UP]&&sy>5){
        sy-=8;
    }
    if(keys[DOWN]&&sy<595){
        sy+=8;
    }
    if(keys[RIGHT]&&sx<595){
        sx+=8;
    }
    if(keys[LEFT]&&sx>5){
        sx-=8;
    }
    if(stage!==null){
    if(keys[191]||keys[32]||keys[13]||keys[50]||mouseIsPressed&&css.buttonDelay<1){
        //loaded=[];
            //loaded2=[];
            if(css.alt[0]===false){
                loadlist = cLoadlist[p[0].c];
            }else{
                loadlist = aLoadList[p[0].c]; 
            }
            if(css.alt[1]===false){
                loadlist2 = cLoadlist[p[1].c];
            }else{
                loadlist2 = aLoadList[p[1].c]; 
            }
            if(css.playerCount>2){
                if(css.alt[2]===false){
                loadlist3 = cLoadlist[p[2].c];
            }else{
                loadlist3 = aLoadList[p[2].c]; 
            }
                if(css.playerCount>3){
                    if(css.alt[3]===false){
                loadlist4 = cLoadlist[p[3].c];
            }else{
                loadlist4 = aLoadList[p[3].c]; 
            }
                }
            }
            loadlistS=sLoadList[stage];
            
                if(itemsOn===true){
                loadlistI=iLoadList;
                }else{
                loadlistI=[0]; 
                }
            hasLoaded=false;
            curIndex=0;
            player1Loaded=false;
            player2Loaded=false;
            player3Loaded=false;
            player4Loaded=false;
            itemsLoaded=false;
            gotonext="game";
            fill(255, 0, 0);
            text(frameCount+"\n"+loadlist,200,200);
            p[0].lives=game.lives;
            p[1].lives=game.lives;
            p[2].lives=game.lives;
            p[3].lives=game.lives;
    }
    }
};

var selectColor = function(character,color){
    switch(character){
    case 0:
        {
        return 0*10+color;
        }
    break;
    case 1:
        if(css.alt[0]===false){
        {
        return 1*10+color;
        }
        }else{
        return 11*10+color;  
        }
    break;
    case 2:
    {
        return 2*10+color;
        }
    break;
    case 3:
    if(css.alt[0]===false){
    {
        return 3*10+color;
        }
    }else{
    {
        return 4*10+color;
        } 
    }
    break;
    case 4:
    {
        return 5*10+color;
        }
    break;
    case 5:
    {
        return 6*10+color;
        }
    break;
    case 6:
    {
        return 7*10+color;
        }
    break;
    case 7:
    {
        return 8*10+color;
        }
    break;
    case 8:
    {
        return 0*10+color;
        }
    break;
    case 9:
    {
        return 9*10+color;
        }
    break;
    case 10:
    {
        return 10*10+color;
        }
    break;
    }
};

var state_classic = function(){
    game.countdown=180;
    textFont(createFont("impact"));
    background(230, 230, 230);
    fill(214, 214, 214,150);
    noStroke();
    
    for(var a = 0; a<menu.backr.length; a++){
        rect(menu.backr[a],0,10+menu.backr[a]/30,600);  
        rect(0,menu.backr[a],600,10+menu.backr[a]/20); 
        menu.backr[a]++;
        if(menu.backr[a]>600){
            menu.backr[a]=-10;     
        
        }
    }
    
    /*if(game.progress<4){
    game.progress=4;
    }*/
    
    fill(0, 0, 0);
    rect(0,0,600,110);
    rect(0,540,600,60);
    fill(199, 199, 199);
    rect(0,0,600,100);
    rect(0,550,600,50);
    fill(0);
    rect(50,68,500,4);
    fill(255, 255, 255);
    rect(50,68,game.progress*125,4);
    for(var a = 0; a<5; a+=1){
        if(game.progress>a-1){
            fill(255, 255, 255);
        }else{
            fill(0);
        }
        ellipse((a*125)+50,70,40,12);
    }
    //image(loaded[selectColor(p[0].c,p[0].palette)],35+game.progress*125,20,50,50);
    fill(255, 0, 0);
    ellipse(50+game.progress*125,44,25,25);
    
    if(game.progress<4){
        fill(255, 242, 0);
        triangle(535,50,565,50,550,30);
        triangle(535,50,565,50,530,30);
        triangle(535,50,565,50,570,30);
    }
    
    fill(0);
    
    //image(loaded[selectColor(p[0].c,p[0].palette)],60,200,150,150);
    
    pushMatrix();
    scale(-1,1);
    if(p[1].c!==8){
    //image(loaded[selectColor(p[1].c,p[1].palette)],-525,200,150,150);
    }else{
    //image(loaded[selectColor(p[1].c,p[1].palette)],-554,169,250,250);   
    }
    if(css.playerCount>2){
        //image(loaded[selectColor(p[2].c,p[2].palette)],-600,200,150,150);
    }
    if(css.playerCount>3){
        //image(loaded[selectColor(p[3].c,p[3].palette)],-450,200,150,150);
    }
    popMatrix();
    
    textSize(30);
    text("PRESS SPACE/ENTER",300,575);
    
    text(cNames[p[0].c],100,450);
    
    text(cNames[p[1].c],500,450);
    
    if(css.playerCount>2){
        text(cNames[p[2].c],500,420);
    }
    if(css.playerCount>3){
        text(cNames[p[3].c],500,480);
    }
    
    textSize(60);
    text("VS.",300,450);
    
    textSize(20);
    text("STAGE: "+sNames[stage],300,135);
    
    if(itemsOn===true){
    text("ITEMS: ON",540,135);
    }else{
    text("ITEMS: OFF",540,135);  
    }
    
    if(keys[32]||mouseIsPressed&&mouseY>550){
            loaded=[];
            loaded2=[];
            loaded3=[];
            loaded4=[];
            loadedS=[];
            loadedI=[];
            if(css.alt[0]===false){
                loadlist = cLoadlist[p[0].c];
            }else{
                loadlist = aLoadList[p[0].c]; 
            }
            if(css.alt[1]===false){
                loadlist2 = cLoadlist[p[1].c];
            }else{
                loadlist2 = aLoadList[p[1].c]; 
            }
            if(css.playerCount>2){
                if(css.alt[2]===false){
                loadlist3 = cLoadlist[p[2].c];
            }else{
                loadlist3 = aLoadList[p[2].c]; 
            }
                if(css.playerCount>3){
                    if(css.alt[3]===false){
                loadlist4 = cLoadlist[p[3].c];
            }else{
                loadlist4 = aLoadList[p[3].c]; 
            }
                }else{
                loadlist4=[];
                }
            }else{
            loadlist3=[];
            }
            loadlistS=sLoadList[stage];
            
                if(itemsOn===true){
                loadlistI=iLoadList;
                }else{
                loadlistI=[0]; 
                }
            hasLoaded=false;
            curIndex=0;
            player1Loaded=false;
            player2Loaded=false;
            player3Loaded=false;
            player4Loaded=false;
            itemsLoaded=false;
            gotonext="game";
            fill(255, 0, 0);
            text(frameCount+"\n"+loadlist,200,200);
            p[0].lives=game.lives;
            p[1].lives=1;
            p[2].lives=1;
            p[3].lives=1;
    }
    if(game.progress>3){
        p[1].c=8;
        css.playerCount = 2;
        cpu[2]=false;
        cpu[3]=false;
    }else{
        if(p[1].c===8){
            p[1].c = round(random(0,count.char-1));
        }
        if(p[2].c===8){
            p[2].c = round(random(0,count.char-1));
        }
        if(p[3].c===8){
            p[3].c = round(random(0,count.char-1));
        }
    }
    if(game.progress>4){
            p[0].palette=0;
            loaded=[];
            loaded2=[];
            loaded3=[];
            loaded4=[];
            loadedI=[];
            loadlist = [5,22,20,40,49,75,100,125,149,181,213,227,251,264];
            loadlist2 =[];
            loadlist3 =[];
            loadlist4 =[];
            loadlistS =[];
            hasLoaded=false;
            curIndex=0;
            player1Loaded=false;
            player2Loaded=false;
            player3Loaded=false;
            player4Loaded=false;
            gotonext="classic_win";
            count.classicsWon++;
        
    }
};
var state_classic_win = function(){
    //p[0].c=13;
    var posi = {
        p: [0,1,2,3,5,6,7,8,0,9,10,11,12,13],
        
        x: [265,270,265,255,250,245,240,250,235,250,250,270,260,240],
        
        y: [416,440,405,452,445,425,420,408,293,415,440,415,390,420],
        
        w: [150,150,150,130,150,180,150,160,300,150,150,250,150,200],
        
        h: [150,150,180,130,150,180,150,160,300,150,150,250,150,200],
        
        alt: [0,1,2,3,4,5,6,7,8,0,9,10,11,12,13]
    };
    
    textFont(createFont("impact"));
    background(130, 130, 130);
    fill(114, 114, 114,150);
    noStroke();
    
    for(var a = 0; a<menu.backr.length; a++){
        rect(menu.backr[a],0,10+menu.backr[a]/30,600);  
        rect(0,menu.backr[a],600,10+menu.backr[a]/20); 
        menu.backr[a]++;
        if(menu.backr[a]>600){
            menu.backr[a]=-10;     
            game.progress=0;
        }
    }
    
    fill(0);
    rect(-20,-20,140,90,10);
    fill(199);
    if(mouseX<120&&mouseY<70){
        fill(160);
        if(mouseIsPressed){
            p[0].palette=0;
            gameState = "menu";
            menu.ext2=0;

        }
    }
    rect(-20,-20,130,80,10);
    fill(0);
    textSize(25);
    text("BACK",50,30);
    
    css.buttonDelay--;
    if(css.buttonDelay<1){
    css.buttonDelay=4;
    particles.push(new Particle(new PVector(100, 600),true,random(-4,4),random(-5,-15)));
    particles.push(new Particle(new PVector(500, 600),true,random(-4,4),random(-5,-15)));
    }
    
    for (var i = particles.length-1; i >= 0; i--) {
    var pa = particles[i];
    pa.run();
    if (pa.isDead()) {
      particles.splice(i, 1);
    }
    }
    
    fill(40);
    rect(180,570,240,40);
    rect(230,540,140,40);
    
    //p[0].c=12;
    
    if(p[0].c===3&&css.alt[0]===true){
    image(loaded[posi.alt[p[0].c]],posi.x[p[0].c],posi.y[p[0].c],posi.w[p[0].c],posi.h[p[0].c]); 
    }else{
    image(loaded[posi.p[p[0].c]],posi.x[p[0].c],posi.y[p[0].c],posi.w[p[0].c],posi.h[p[0].c]);
    }
    
    fill(255);
    textSize(35);
    text(cNames[p[0].c]+" WINS!",300,50);
    
    switch(p[0].c){
        case 0:
            troph[0][0]=true;
            break;
        case 2:
            troph[0][1]=true;
            break;
        case 1:
            troph[0][2]=true;
            break;
        case 3:
            troph[0][3]=true;
            break;
        case 4:
            troph[0][4]=true;
            break;
        case 5:
            troph[0][5]=true;
            break;
        case 6:
            troph[0][6]=true;
            break;
        case 7:
            troph[0][7]=true;
            break;
        case 9:
            troph[0][8]=true;
            break;
    
    }
};

var state_win = function(){
    game.countdown=180;
    background(230, 230, 230);
    fill(214, 214, 214,150);
    noStroke();
    for(var a = 0; a<menu.backr.length; a++){
        rect(menu.backr[a],0,10+menu.backr[a]/30,600);  
        rect(0,menu.backr[a],600,10+menu.backr[a]/20); 
        menu.backr[a]++;
        if(menu.backr[a]>600){
            menu.backr[a]=-10;
        }
    }
    fill(0);
    textSize(40);
    switch(game.winner){
        case 0:
            if(css.alt[0]===false){
            text(cNames[p[0].c]+" WINS!",150,50);
            }else{
            text(aNames[p[0].c]+" WINS!",150,50);  
            }
            pushMatrix();
            if(p[0].c===2){
                scale(1,1.2);
                translate(0,-50);
            }
            image(loaded[menu.freakout],100,140);
            popMatrix();
            menu.freakout_time++;
            if(menu.freakout_time>5){
            menu.freakout=round(random(0,cLoadlist[p[0].c].length-1));
            menu.freakout_time=0;
            }
            pushMatrix();
            scale(-1,1);
            image(loaded2[0],-450,50,100,100);
            if(css.playerCount>2){
                image(loaded3[0],-450,200,100,100);
            }
            if(css.playerCount>3){
                image(loaded4[0],-450,350,100,100);
            }
            popMatrix();
            break;
        case 1:
            if(css.alt[1]===false){
            text(cNames[p[1].c]+" WINS!",150,50);
            }else{
            text(aNames[p[1].c]+" WINS!",150,50);  
            }
            pushMatrix();
            if(p[1].c===2){
                scale(1,1.2);
                translate(0,-50);
            }
            image(loaded2[menu.freakout],100,140);
            popMatrix();
            menu.freakout_time++;
            if(menu.freakout_time>5){
            menu.freakout=round(random(0,cLoadlist[p[1].c].length-1));
            menu.freakout_time=0;
            }
            pushMatrix();
            scale(-1,1);
            image(loaded[0],-450,50,100,100);
            if(css.playerCount>2){
                image(loaded3[0],-450,200,100,100);
            }
            if(css.playerCount>3){
                image(loaded4[0],-450,350,100,100);
            }
            popMatrix();
            break;
        case 2:
            if(css.alt[2]===false){
            text(cNames[p[2].c]+" WINS!",150,50);
            }else{
            text(aNames[p[2].c]+" WINS!",150,50);  
            }
            pushMatrix();
            if(p[2].c===2){
                scale(1,1.2);
                translate(0,-50);
            }
            image(loaded3[menu.freakout],100,180);
            popMatrix();
            menu.freakout_time++;
            if(menu.freakout_time>5){
            menu.freakout=round(random(0,cLoadlist[p[2].c].length-1));
            menu.freakout_time=0;
            }
            pushMatrix();
            scale(-1,1);
            image(loaded[0],-450,50,100,100);
            image(loaded2[0],-450,200,100,100);
            if(css.playerCount>3){
                image(loaded4[0],-450,350,100,100);
            }
            popMatrix();
            break;
        case 3:
            if(css.alt[3]===false){
            text(cNames[p[3].c]+" WINS!",150,50);
            }else{
            text(aNames[p[3].c]+" WINS!",150,50);  
            }
            pushMatrix();
            if(p[3].c===2){
                scale(1,1.2);
                translate(0,-50);
            }
            image(loaded4[menu.freakout],100,180);
            popMatrix();
            menu.freakout_time++;
            if(menu.freakout_time>5){
            menu.freakout=round(random(0,cLoadlist[p[3].c].length-1));
            menu.freakout_time=0;
            }
            pushMatrix();
            scale(-1,1);
            image(loaded[0],-450,50,100,100);
            image(loaded2[0],-450,200,100,100);
            image(loaded3[0],-450,350,100,100);
            popMatrix();
            break;
    }
    fill(0, 0, 0);
    rect(0,540,600,100,20);
    fill(171, 171, 171);
    if(mouseY>545){
        fill(150);
        if(mouseIsPressed){
            p[0].palette=0;
            p[1].palette=0;
            p[2].palette=0;
            p[3].palette=0;
            loaded=[];
            loaded2=[];
            loaded3=[];
            loaded4=[];
            loadedI=[];
            loadlist = [];
            loadlist2 = [];
            loadlist3 = [];
            loadlist4 = [];
            loadlistI = [];
            loadlistS = [17,26,36,46,84,113,131,158,180,214,234,254,265];
            hasLoaded=false;
            curIndex=0;
            player1Loaded=false;
            player2Loaded=false;
            player3Loaded=false;
            player4Loaded=false;
            itemsLoaded=false;
            items=[];
            portals = [[0,-200],[0,-200],0,0];
            
            if(menu.classic===false){
            p[0] = {
    c: null,
    x: 150,
    y: 50,
    pose: 0,
    left: false,
    xs: 0,
    ys: -5,
    launch: [false,0],
    grounded: false,
    damage: 0,
    jumping: false,
    jumps: 2,
    canJump: 0,
    poop: 5,
    ledge: false,
    canLedge: [true,60],
    atax: [0,0],
    attacking: false,
    attackingPressed: false,
    poopA: 0,
    palette: 0,
    hbx: 0,
    hby: 0,
    lives: 3,
    death: 0,
    item: false,
    itemId: 0,
    uses: 0,
    ability: null,
};
            gotonext="cSelect";
            }else if(p[0].lives>0){
            gotonext="classic";
            p[0].x=150;
            p[0].y=200;
            p[0].damage=0;
            p[0].ability=null;
            p[0].item=false;
            game.progress++;
            game.lives=p[0].lives;
            }else{
            gotonext="menu";
            p[0].x=150;
            p[0].y=200;
            p[0].damage=0;
            p[0].ability=null;
            p[0].item=false;
            game.progress++;
            game.lives=p[0].lives;
            game.progress=4;
            }
            p[1] = {
    c: null,
    x: 450,
    y: 50,
    pose: 0,
    left: true,
    xs: 0,
    ys: -5,
    launch: [false,0],
    grounded: false,
    damage: 0,
    jumping: false,
    jumps: 2,
    canJump: 0,
    poop: 5,
    ledge: false,
    canLedge: [true,60],
    atax: [0,0],
    attacking: false,
    attackingPressed: false,
    poopA: 0,
    palette: 0,
    hbx: 0,
    hby: 0,
    lives: 3,
    death: 0,
    item: false,
    itemId: 0,
    uses: 0,
    ability: null,
};
            p[2] = {
    c: null,
    x: 225,
    y: 50,
    pose: 0,
    left: false,
    xs: 0,
    ys: -5,
    launch: [false,0],
    grounded: false,
    damage: 0,
    jumping: false,
    jumps: 2,
    canJump: 0,
    poop: 5,
    ledge: false,
    canLedge: [true,60],
    atax: [0,0],
    attacking: false,
    attackingPressed: false,
    poopA: 0,
    palette: 0,
    hbx: 0,
    hby: 0,
    lives: 3,
    death: 0,
    item: false,
    itemId: 0,
    uses: 3,
    ability: null,
};
            p[3] = {
    c: null,
    x: 375,
    y: 50,
    pose: 0,
    left: true,
    xs: 0,
    ys: -5,
    launch: [false,0],
    grounded: false,
    damage: 0,
    jumping: false,
    jumps: 2,
    canJump: 0,
    poop: 5,
    ledge: false,
    canLedge: [true,60],
    atax: [0,0],
    attacking: false,
    attackingPressed: false,
    poopA: 0,
    palette: 0,
    hbx: 0,
    hby: 0,
    lives: 3,
    death: 0,
    item: false,
    itemId: 0,
    uses: 3,
    ability: null,
};
            cp[0] = {
    actions: [50,50,50,50,50,50,50],
    timer: 60,
    target: 0,
    select: 0,
    offense: true,
    tx: 0,
    ty: 0,
    timer2: 200,
};
            cp[1] = {
    actions: [50,50,50,50,50,50,50],
    timer: 60,
    target: 0,
    select: 0,
    offense: true,
    tx: 0,
    ty: 0,
    timer2: 200,
};
            cp[2] = {
    actions: [50,50,50,50,50,50,50],
    timer: 60,
    target: 0,
    select: 0,
    offense: true,
    tx: 0,
    ty: 0,
    timer2: 200,
};
            cp[3] = {
    actions: [50,50,50,50,50,50,50],
    timer: 60,
    target: 0,
    select: 0,
    offense: true,
    tx: 0,
    ty: 0,
    timer2: 200,
};
            if(menu.classic===true){
            generateBattle();
            }
        }
        game.countdown=180;
    }
    rect(10,550,580,100,10);
    fill(0, 0, 0);
    textSize(30);
    text("CONTINUE",300,575);
    text(game.classic,50,450);
};

var state_extras = function(){
    textSize(27);
    textAlign(CENTER,CENTER);
    textFont(createFont("impact"));
    background(230, 230, 230);
    fill(214, 214, 214,150);
    noStroke();
    for(var a = 0; a<menu.backr.length; a++){
        rect(menu.backr[a],0,10+menu.backr[a]/30,600);  
        rect(0,menu.backr[a],600,10+menu.backr[a]/20); 
        menu.backr[a]++;
        if(menu.backr[a]>600){
            menu.backr[a]=-10;        
        }
    }
    
    if(menu.extra!==0){
    fill(0, 0, 0);
    if(mouseX>5&&mouseX<155&&mouseY>20&&mouseY<80){
        fill(100);
        if(mouseIsPressed){
            menu.extra=0;
        }
    }
    rect(5,20,150,60);
    fill(184, 184, 184);
    rect(15,25,135,50);
    fill(0);
    text("CREDITS",80,50);
    }else{
    fill(0, 0, 0);
    rect(5,20,145,60);
    fill(184, 184, 184);
    rect(10,25,135,50); 
    fill(0);
    text("CREDITS",75,50);
    }
    
    if(menu.extra!==1){
    fill(0, 0, 0);
    if(mouseX>5&&mouseX<155&&mouseY>90&&mouseY<150){
        fill(100);
        if(mouseIsPressed){
            menu.extra=1;
        }
    }
    rect(5,90,150,60);
    fill(184, 184, 184);
    rect(15,95,135,50);
    fill(0);
    text("STATS",80,120);
    }else{
    fill(0, 0, 0);
    rect(5,90,145,60);
    fill(184, 184, 184);
    rect(10,95,135,50); 
    fill(0);
    text("STATS",75,120);
    }
    
    if(menu.extra!==2){
    fill(0, 0, 0);
    if(mouseX>5&&mouseX<155&&mouseY>160&&mouseY<210){
        fill(100);
        if(mouseIsPressed){
            menu.extra=2;
        }
    }
    rect(5,160,150,60);
    fill(184, 184, 184);
    rect(15,165,135,50);
    fill(0);
    text("OPTIONS",80,190);
    }else{
    fill(0, 0, 0);
    rect(5,160,145,60);
    fill(184, 184, 184);
    rect(10,165,135,50); 
    fill(0);
    text("OPTIONS",75,190);
    }
    
    fill(255, 255, 255);
    rect(175,20,400,500);
    fill(0);
    rect(185,25,385,490);
    
    fill(255);
    if(menu.extra===0){
        textSize(30);
        text("CREDITS",370,60);
        
        textSize(18);
        text("Game by Meme_Lord",370,120);
        
        text("Extra Sprites by Bunny Grap",370,160);
        
        text("Megaman X Sprites by (Fallen)",370,240);
        
        text("Yoshi Sprites by DogToon64",370,200);
        
        text("Original Game by Nintendo",370,480);
        
    }
    if(menu.extra===1){
        textSize(30);
        text("STATS",370,60);
        
        textSize(18);
        text("You have fought "+count.gamesPlayed+" matches",370,120);
        
        text("You have won classic mode "+count.classicsWon+" times",370,160);
        
        text("You have done "+count.attacks+" normal attacks",370,200);
        text("You have done "+count.speicals+" speical attacks",370,240);
        text("You have done "+(count.attacks+count.speicals)+" attacks in total",370,280);
        text("You have jumped "+count.jumps+" times",370,320);
        text("You have died "+count.deaths+" times",370,360);
        text("You have walked "+round(count.distanceWalked)+" pixels",370,400);
        text("You have clicked "+count.clicked+" times",370,440);
        text("You have taken "+count.damage+" damage",370,480);
    }
    if(menu.extra===2){
        textSize(30);
        text("OPTIONS",370,60);
        
        textSize(18);
        text("Hitboxes",370,120);
        text("Blood Mode",370,240);
        text("Knockback",370,360);
        textSize(15);
        text("Lower = More Knockback (Default: 30)",370,460);
        textSize(18);
        
        fill(255, 255, 255);
        if(dist(370,180,mouseX,mouseY)<40){
            fill(150);
            if(mouseIsPressed&&css.buttonDelay<1){
                css.buttonDelay=15;
                if(debug_hitboxes===true){
                    debug_hitboxes=false;
                }else{
                    debug_hitboxes=true;
                }
            }
        }
        rect(330,160,80,40);
        
        fill(0);
        if(debug_hitboxes===true){
            text("ON",370,180);
        }else{
            text("OFF",370,180);
        }
    
        
        fill(255, 255, 255);
        if(dist(370,300,mouseX,mouseY)<40){
            fill(150);
            if(mouseIsPressed&&css.buttonDelay<1){
                css.buttonDelay=15;
                if(bloodMode===true){
                    bloodMode=false;
                }else{
                    bloodMode=true;
                }
            }
        }
        rect(330,280,80,40);
        
        fill(0);
        if(bloodMode===true){
            text("ON",370,300);
        }else{
            text("OFF",370,300);
        }
        
        fill(255);
        rect(330,405,80,30);
        fill(0);
        text(kbm,370,420);
        fill(255);
        if(mouseX>300&&mouseX<320&&mouseY>400&&mouseY<440){
            fill(150);
            if(mouseIsPressed&&kbm>1&&css.buttonDelay<1){
                kbm--;
                css.buttonDelay=3;
            }
        }
        rect(300,400,20,40);
        fill(0);
        text("<",310,420);
        
        fill(255);
        if(mouseX>420&&mouseX<440&&mouseY>400&&mouseY<440){
            fill(150);
            if(mouseIsPressed&&kbm<100&&css.buttonDelay<1){
                kbm++;
                css.buttonDelay=3;
            }
        }
        rect(420,400,20,40);
        fill(0);
        text(">",430,420);
        
    }
    
    if(css.buttonDelay>0){
        css.buttonDelay--;
    }
    
    fill(0, 0, 0);
    if(mouseX>5&&mouseX<155&&mouseY>520&&mouseY<580){
        fill(100);
        if(mouseIsPressed){
            gameState="menu";
            css.buttonDelay=20;
        }
    }
    rect(5,520,150,60);
    fill(184, 184, 184);
    rect(15,525,135,50);
    fill(0);
    textSize(27);
    text("BACK",80,550);
};

var autoUnlock = true;
var trophy = function(x,y,name,description,tf,img,ims){
    if(tf===true||autoUnlock===true){
        fill(0, 207, 41,210);
    }else{
        fill(209, 0, 0,210);
    }
    
    rect(x,y,100,100,10);
    
    textSize(11);
    if(tf===true||autoUnlock===true){
        image(loaded[img], x+ims[0],y+ims[1],ims[2],ims[3]);
        
        fill(250);
        text(name,x+50,y+88);
    }else{
        fill(176, 176, 176,200);
        rect(x+25,y+30,50,40);
        rect(x+30,y+7,40,10);
        rect(x+30,y+17,10,10);
        rect(x+60,y+17,10,10);
        
        fill(209, 0, 0,210);
        ellipse(x+50,y+45,13,13);
        rect(x+45,y+48,10,15);
        
        fill(250);
        text("LOCKED",x+50,y+88);
    }
    
    if(mouseX>x&&mouseY>y&&mouseX<x+100&&mouseY<y+100){
        textSize(20);
        if(tf===true||autoUnlock===true){
        fill(0, 181, 33);
        text(name,350,12);
        }else{
        fill(255, 89, 89);
        text("[Locked]",350,12);
        }
        fill(0);
        text(description,350,35);
    }
};
var state_trophies = function(){
    background(230, 230, 230);
    fill(214, 214, 214,150);
    noStroke();
    for(var a = 0; a<menu.backr.length; a++){
        rect(menu.backr[a],0,10+menu.backr[a]/30,600);  
        rect(0,menu.backr[a],600,10+menu.backr[a]/20); 
        menu.backr[a]++;
        if(menu.backr[a]>600){
            menu.backr[a]=-10;        
        
        }
    }
    
    fill(199, 199, 199);
    rect(0,0,600,50);
    fill(0);
    rect(0,50,600,10);
    rect(-20,-20,140,90,10);
    fill(199);
    if(mouseX<120&&mouseY<70){
        fill(160);
        if(mouseIsPressed&&css.buttonDelay<1){
            gameState = "menu";
            menu.ext=0;
        }
    }
    rect(-20,-20,130,80,5);
    fill(0);
    textSize(30);
    text("Back",50,30);
    
    textAlign(CENTER,CENTER);
    
    trophy(10,100,"Its-A-Me","Beat Classic mode as Mario",troph[0][0],0,[33,18,60,60]);
    trophy(130,100,"Weegee","Beat Classic mode as Luigi",troph[0][1],2,[30,12,70,85]);
    trophy(250,100,"Sans","Beat Classic mode as Ness",troph[0][2],1,[33,18,80,80]);
    trophy(370,100,"I Beat Ballos","Beat Classic mode as Quote",troph[0][3],3,[26,15,70,70]);
    trophy(490,100,"Poyo","Beat Classic mode as Kirby",troph[0][4],5,[28,20,70,70]);
    
    trophy(10,220,"Still Gotta Go Faster","Beat Classic mode as Sonic",troph[0][5],6,[28,18,75,75]);
    trophy(130,220,"Hero of Courage","Beat Classic mode as Link",troph[0][6],7,[28,12,70,70]);
    trophy(250,220,"Federation Force","Beat Classic mode as Samus",troph[0][7],8,[28,12,80,80]);
    trophy(370,220,"Super Fighting Robot","Beat Classic mode as Megaman X",troph[0][8],9,[26,15,70,70]);
    trophy(490,220,"Gym Leader","Beat Classic mode as Pikachu",troph[0][8],9,[26,15,70,70]);
    
    trophy(10,340,"Why Are We Here","Beat Classic mode as Snake",troph[0][9],9,[26,15,70,70]);
    trophy(130,340,"Anime Swordfighter","Beat Classic mode as Marth",troph[0][10],9,[26,15,70,70]);
    trophy(250,340,"Get Dunked On","Beat Classic mode as Sans",troph[0][11],9,[26,15,70,70]);
    
    trophy(10,460,"Smashing Your Bro","Play 10 Matches",troph[1][0],10,[28,22,90,90]);
    trophy(130,460,"Clicktasic","Click 200 Times",troph[1][1],11,[28,18,75,75]);
    trophy(250,460,"Owch Owie","Deal 1500 Damage",troph[1][2],12,[28,17,80,80]);
    trophy(370,460,"Sky High","Jump 300 Times",troph[1][3],13,[18,16,65,65]);
    trophy(490,460,"Melee God","No Items, 1 on 1, Final Destination",troph[1][4],14,[33,23,80,80]);
};

mouseClicked = function(){
    count.clicked++;
};

var state_logo = function(){
    noStroke();
    textFont(createFont("impact"));
    textAlign(CENTER,CENTER);
    background(230);
    
    fill(214, 214, 214,150);
    noStroke();
    
    for(var a = 0; a<menu.backr.length; a++){
        fill(214);
        rect(menu.backr[a],0,10+menu.backr[a]/30,600);  
        rect(0,menu.backr[a],600,10+menu.backr[a]/20); 
        menu.backr[a]++;
        
        fill(255);
        textSize(20);
        text("Press any key",0+menu.backr[a]/30,440);
        
        if(menu.backr[a]>600){
            menu.backr[a]=-10;     
        
        }
    }
    
    if(keys[RIGHT]===true&&keys[LEFT]===true){
       loaded=[];
                loaded2=[];
                loaded3=[];
                loaded4=[];
                loadedI=[];
                loadlist = [5,25,20,40,49,75,100,125,149,178,95,87,154,61,153,58,36];
                loadlist2 =[];
                hasLoaded=false;
                curIndex=0;
                player1Loaded=false;
                player2Loaded=false;
                player3Loaded=false;
                player4Loaded=false;
                gotonext="thumbnail";
    }
    
    pushMatrix();
    translate(-100,-50);
    fill(0, 0, 0);
    textSize(80);
    text("S",350,255-menu.logo);
    text("S",235-menu.logo,322);
    text("S",584+menu.logo,322);
    textSize(70);
    text("UPER",440,260-menu.logo);
    text("MASH",335-menu.logo,325);
    text("BRO",508+menu.logo,325);
    leaf(245-menu.logo,202-menu.logo);
    rect(275-16,365+menu.logo,300,4);
    popMatrix();
    
    if(menu.logo>0){
        menu.logo-=dist(menu.logo,0,0,0)/40;   
    }
    if(menu.logo<0.1){
        menu.logo=0;
    }
    
        fill( 0);
        rect(-100,430,800,200);
        fill(255, 0, 0);
        rect(-100,430,800,20);
    for(var a = 0; a<menu.backr.length; a++){
        if(a===0||a===4||a===3){
        
        fill(255);
        textSize(20);
        text("Press any key",-300+menu.backr[a]*2,440);
        
        }
    }
        fill(255, 255, 255);
        textAlign(LEFT,CENTER);
        text("Game by Meme Lord\n\nAdditional Sprites by Bunny Grap, DogToon64, and (Fallen)",80,520);

    if(frameCount>180){
    if(keyIsPressed||mouseIsPressed){
        gameState="menu";
        css.buttonDelay=20;
    }
    }
};

var draw = function() {
    if(hasLoaded===false){
    loadImages();
    }else{
        switch(gameState){
            case "game":
                state_game();
                break;
            case "menu":
                state_menu();
                fill(0);
                textSize(15);
                textAlign(LEFT,BOTTOM);
                text(game_version,5,595);
                break;
            case "cSelect":
                state_selectC();
                break;
            case "sSelect":
                state_selectS();
                break;
            case "win":
                state_win();
                break;
            case "classic":
                state_classic();
                break;
            case "classic_win":
                state_classic_win();
                break;
            case "extras":
                state_extras();
                break;
            case "logo":
                state_logo();
                break;
            case "trophies":
                state_trophies();
                break;
            case "thumbnail":
                background(135, 227, 255);
                
                
                image(loaded[13],50,70,120,120);
                image(loaded[13],350,20,120,120);
                
                image(loaded[0],70,120);
                image(loaded[1],180,380);
                image(loaded[3],450,260,90,90);
                
                pushMatrix();
                scale(-1,1);
                image(loaded[5],-420,385,180,180);
                image(loaded[6],-590,100);
                image(loaded[7],-580,340);
                pushMatrix();
                rotate(200);
                image(loaded[8],120,-230);
                popMatrix();
                image(loaded[9],-440,240,120,120);
                popMatrix();
                
                image(loaded[15],50,500,100,100);
                image(loaded[15],150,500,100,100);
                image(loaded[15],250,500,100,100);
                image(loaded[15],350,500,100,100);
                image(loaded[15],450,500,100,100);
                
                image(loaded[16],-15,380,240,240);
                
                fill(0);
                pushMatrix();
                scale(1.4);
                leaf(155,140,160);
                popMatrix();
                break;
        }
    }
    fill(163, 163, 163);
    //text(p[0].palette+"\n"+p[1].palette+"\n"+p[2].palette+"\n"+p[3].palette+"\n\n"+p1.palette,50,100);
    if(count.gamesPlayed>9){
        troph[1][0]=true;
    }
    if(count.clicked>199){
        troph[1][1]=true;
    }
    if(count.damage>1499){
        troph[1][2]=true;
    }
    if(count.jumps>299){
        troph[1][3]=true;
    }
};
