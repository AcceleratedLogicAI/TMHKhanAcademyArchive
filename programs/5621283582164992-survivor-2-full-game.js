/**


░██████╗██╗░░░██╗██████╗░██╗░░░██╗██╗██╗░░░██╗░█████╗░██████╗░  ██████╗░
██╔════╝██║░░░██║██╔══██╗██║░░░██║██║██║░░░██║██╔══██╗██╔══██╗  ╚════██╗
╚█████╗░██║░░░██║██████╔╝╚██╗░██╔╝██║╚██╗░██╔╝██║░░██║██████╔╝  ░░███╔═╝
░╚═══██╗██║░░░██║██╔══██╗░╚████╔╝░██║░╚████╔╝░██║░░██║██╔══██╗  ██╔══╝░░
██████╔╝╚██████╔╝██║░░██║░░╚██╔╝░░██║░░╚██╔╝░░╚█████╔╝██║░░██║  ███████╗
╚═════╝░░╚═════╝░╚═╝░░╚═╝░░░╚═╝░░░╚═╝░░░╚═╝░░░░╚════╝░╚═╝░░╚═╝  ╚══════╝


Hey y'all! 
This is a sequel to my highest voted game, Survivor.

This took me MONTHS never worked this long on a game. I luv it tho. So proud of myself tbh. Hope you enjoy it as much as I do! 

I hope one day this game can surpass 1000 votes. That'd be amazing ;)

How many in game days does it take for you to beat? 

I know what your thinking, "Dude! Where the heck is the saveCode??"
The answer is, I didn't make one, sorry! I figured it's pretty easy to beat the game in a single go, and I'm really bad at saveCodes. If you would like to create a saveCode feature, please let me know, and I'll add it and put you in the credits! Also, don't be afraid to quit to main menu to change settings or read the how page, as long as you don't restart or refresh the program, ALL of your progress will be saved.



2 hrs: - In 4th place on the HL 31 votes


6 hrs: - In 2nd place on the HL 56 votes, i don't think it won't make first cuz of khantober :(


12 hrs: - Still in 2nd, 74 votes, I think I lost my chance for 1st.


Day 2: - 1st!!!! 135 votes.


Day 4: - Lost first, 213 votes







/**** GLOBAL VARS ****\                                                    **/
{

// [
var m = 0;
var speed = 0.004;  

var ex = 250; 
var ey = 307;
var ew = 610;
var eh = 451; 
var t = 0;  
var sun = true; 
var dt = 0.1;
var bright = 0;
var StarX = [];
var StarY = [];
var StarSize = [];
for(var i = 0; i < 200; i ++){
    StarX.push(random(10, 490));
    StarY.push(random(10, 390));
    StarSize.push(random(2, 5));
}
// ] Sky

// [
var scene = 'cozy codes';
var thumbnail = false;
var CursorSize = 2;
// ] Base Variables 

// [
var groundX = 0;

var winScroll = 0;
var winFade = 0;

var AnvilX = 0;
var HovelX = 0;
var FurnaceX = 0;

var enemyRespawn = 0;

var repaired = false;
var info = false;
var infoP = 1;

var dayCount = 1;

var birdY = random(30, 80);
var birdX = 0;
var birdD = round(random(0, 1));

// ] Miscellaneous 

// [
var greetingSizeP = 0.1;
var greetingSize = 15;
var greeting = ["With 99% more fun!", "Hello!", "Any Questions?", "Subscribe!", "Update ideas?", "Extra cheese", "Nice trees!", "Uhm...", "Taxi!", "Get creative!", "Go to settings!", "No fish.", "Woah shrooms!", "Travel.", "Cozy Codes", "jsduywjodo", "What's your name?", "Potatoes gonna potate", "Damage brews are cheap", "Bagels 😋"];
var rGreeting = round(random(0, greeting.length));
// ] Greeting

// [
var click = false;
var keys = [];
var quickKey = [];
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;   
    quickKey[keyCode] = true; 
};
mouseClicked = function(){
    click = true;    
};
// ] Keys and Clicks 

// [
var smkY = [];
var smkX = [];
var smokeSize = [];

var fireIndex = 0;
var fIndexT = 0;

var FadeIn = 230;
var txtX = 560;
var LogoTimer = 0;


for(var i = 0; i < 48; i ++){
    smkY.push(random(68, 119));
    smkX.push(random(78, 102));
    smokeSize.push(random(5, 15));
}
// ] Logo Vars

// [
var player = {
    x : 180,
    y : 227,
    
    health : 5,
    hungerT : 3,
    hunger : 0,
    
    damage : 1,
    fight : false,
    living : true,
    
    potion : '',
    
    speed : -3,
    direction : 1,
    action : 'still',
    
    inHovel : false,
    
    sword : false,
    staff : false,
    megaSword : false,
    club : false,
    armor : '',
    equipped : 'fist',
    
    moving : false,
    index : 0,
    indexT : 0,
    frameCount : 1,
    frameSpeed : 0.6,
    
    respawnT : 7,
    
    hit : false,
    swingCool : 0,
    swingTime : 0.5,
    
};
var fight = {
    x : 250,
    y : 220,
    
    name : '',
    
    attackX : [],
    attackY : [],
    
};
var inventory = {
    open : false,
    itemQuantity : [0, 0, 0, 0, 0, 0, 1], 
    Pcollected : [false, false, false, false],
    pieces : 0,
    craftLvl : [0, 0],
    part : 'icon',
    txt : "",
    heldItem : '',
    hiq : 0,
};
var potion = {
    time : 0, 
    VTime : 0,
};
var Mouse = {
    selected : 'Main Color',
    mainColor : color(255, 0, 0),
    borderColor : color(255, 255, 255)
};
var weapon = {
    swing : false,
    index : 0,
    indexT : 0,
    indexTP : 0,
};
var item = {
    anvil : false, 
    hovel : false,
    furnace : false,
};
var projectile = {
    
    quantity : 0,
    x : [],
    y : [],
    velocity : 5,
    
    reload : 0,
    reloadTime : 5,
    
    ammoAmount : 20,
    ammoAvailable : true,
    
};
var Zombie = {
    x : [],
    
    fightId : -1,
    attackX : 250,
    attackP : 1,
    
    direction : 1,
    randomD : [],
    
    speed : 1,
    
    quantity : 5,
    alive : [],
    
    damage : 1,
    health : 10,
    
    index : 0,
    indexT : 0,
    indexSpeed : 0.3,
};
var Troll = {
    x : [],
    
    direction : 1,
    randomD : [],
    
    fightId : -1,
    attackX : 250,
    attackP : 1,
    
    speed : 0.8,
    
    quantity : 2,
    
    damage : 3,
    health : 20,
    
    index : 0,
    indexT : 0,
    indexSpeed : 0.3,
};
var TreeGod = {
    x : 0,
    live : false,
    killed : false,
    
    speed : 0.8,
    
    fightId : -1,
    attackX : 250,
    attackP : 1.5,
    
    damage : 1,
    health : 50,
    
    index : 0,
    indexT : 0,
    indexS : 0.2,
};
var RockGod = {
    x : 0,
    live : false,
    killed : false,
    
    speed : 1.3,
    
    fightId : -1,
    attackX : 250,
    attackP : 1.5,
    
    damage : 5,
    health : 70,
    
    direction : -1,
    
    attackSpeed : [],
    
    index : 0,
    indexT : 0,
    indexS : 0.3,
};
var Settings = Settings || {
    alwaysDay : false,
    alwaysNight : false,
    hunger : true,
    oneLife : false,
    difficulty : 'Normal',
    sound : true,
    dayLength : 0.02,
    nextV : false,
};
// ] Objects

// [
var Button = function(x, y, txtString, txtSize, s, shape, w, h, color){
    if(mouseX > x - w/2 && mouseX < x + w/2 && mouseY >= y - h/2 && mouseY < y + h/2){
        strokeWeight(3); 
        stroke(0, 0, 0);
    }else{
        strokeWeight(1);
        noStroke();
    }
    textSize(txtSize);
    textAlign(CENTER, CENTER);
    rectMode(CENTER);
    
    fill(color);
    if(shape === "rect"){
        rect(x, y, w, h, 10); 
    }
    if(shape === "ellipse"){
        ellipse(x, y, w, h); 
    }
    fill(255, 255, 255);
    text(txtString, x, y);
    
    if(click && mouseX > x - w/2 && mouseX < x + w/2 && mouseY >= y - h/2 && mouseY < y + h/2){
        scene = s;
        t = -192;
        sun = true;
    }
};

var sword = function(x, y, ps, index) {

    var rX = 0;
    var rY = 0;
    var drawing = [];
    var colors = {
        // brown:
        b : color(199, 93, 0),
        B : color(143, 67, 0),
        d : color(97, 45, 0),
        
        // gray:
        g : color(166, 166, 166),
        G : color(138, 138, 138),
        Q : color(87, 87, 87),
        
        // gold:
        o : color(255, 183, 0),
        
       
    };
        
    
    switch(index){
        case 0:
            drawing = [

                " gg",
                " gGg",
                "  gGg",
                "   gGg",
                "    gGg",
                "     gGg",
                "      gGg o",
                "       gGgo",
                "        goo",
                "       oooB",
                "           b ",
            
            
            
            
            
            ];
        break;
        case 1:
            drawing = [
                
                "     g",
                "    gG",
                "    gGg",
                "    gGg",
                "     gGg",
                "     gGg",
                "      gGg o",
                "       gGgo",
                "        goo",
                "       oooB",
            
            
            
            
            
            ];
        break;
        case 2:
            drawing = [
                
                "      g",
                "     gG",
                "     gGg",
                "     gGg",
                "      gGg",
                "      gGg",
                "      gGg o",
                "       gGgo",
                "        goo",
                "       oooB",
            
            
            
            
            
            ];
        break;
        case 3:
            rX = -17;
            rY = -2;
            drawing = [

                 "    ggggggggg          ",
                "  ggggGGGGggggg",
                " ggGGGGGGGGGgg",
                "gGGGGGGGGGGgg",
                "  gGGGGGGGgg",
                "    gGGGGGgg",
                "      gGGGGgg",
                "        gGGGgg  o",
                "          gGgggoo",
                "             GoB  ",
                "             oo b",
            
            
            
            
            
            ];
        break;
        case 4:
            rX = -31;
            rY = 1;
            drawing = [

                "     ggggggggg          ",
                "   ggggGGGGggggg",
                "  ggGGGGGGGGGgg",
                " gGGGGGGGGGGgg",
                " gGGGGGGGGGGgg",
                "  gGGGGGGGGGGgg",
                "    gGGGGGGGGGgg ",
                "       gGGGGGGGggg o  ",
                "           gGGGGGgggo ",
                "                  GoBb ",
                "                    o  ",
                "                   o  ",
            
            
            
            
            
            ];
        break;
        case 5:
            rX = -31;
            rY = 4;
            drawing = [

                "     ggggggggg          ",
                "  ggGGGGGGGGGgg",
                " gGGGGGGGGGGgg",
                " gGGGGGGGGGGgg",
                " ggGGGGGGGGGGgg",
                "  ggGGGGGGGGGGgg ",
                "  gggGGGGGGGGGGggg o  ",
                "   ggggGGGGGGGGGGgggo ",
                "     gggggGGGGGGGGGoBb ",
                "       gggggggggggggo  ",
                "                   o  ",
            
            
            
            
            
            ];
        break;
        case 6:
            rX = -35;
            rY = 13;
            drawing = [

                "    ggggggggg          ",
                "  ggGGGGGGGg",
                " ggGGGGGGGGgg",
                "  gggGGGGGGGGggg   o  ",
                "   ggggGGGGGGGGggg  o ",
                "     gggggGGGGGGGGGoBb ",
                "       gggggggggggggo  ",
                "                   o  ",
            
            
            
            
            
            ];
        break;
        case 7:
            rX = -40;
            rY = 22;
            drawing = [

                
                "   ggggggggggg     o  ",
                "    ggGGGGGGGgggggggo ",
                "     gggggGGGGGGGGGoBb ",
                "       gggggggggggggo  ",
                "                   o  ",
            
            
            
            
            
            ];
        break;
        case 8:
            rX = -40;
            rY = 22;
            drawing = [

                
                "                   o  ",
                "        ggggggggggggo ",
                "      ggGGGGGGGGGGGoBb ",
                "        ggggggggggggo  ",
                "                   o  ",
            
            
            
            
            
            ];
        break;
        case 9:
            rX = -38;
            rY = 16;
            drawing = [

                "       gggg        ",
                "       gGGGggg    ",
                "        gggGGGggg  o  ",
                "           gggGGGgggo ",
                "              gggGGoBb ",
                "                 gggo  ",
                "                   o  ",
            
            
            
            
            
            ];
        break;
        case 10:
            rX = -28;
            rY = 16;
            drawing = [

                "       ggg        ",
                "       gGGgg    ",
                "        ggGGgg  o  ",
                "          ggGGgggo ",
                "            ggGGoBb ",
                "              gggo  ",
                "                o  ",
            
            
            
            
            
            ];
        break;
    }
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps + rX, y + row * ps + rY, ps, ps);
                
                
            }
        }
    }

};
var staff = function(x, y, ps, index) {

    var drawing = [];
    var colors = {
        // red
        p : color(57, 107, 0),
        r : color(255, 0, 0),
        
        // brown:
        b : color(133, 73, 0),
        y : color(102, 54, 0),
        d : color(97, 45, 0),
        
        // gray:
        n : color(166, 166, 166),
        G : color(255, 124, 48),
        q : color(176, 79, 0),
        Q : color(87, 87, 87),
        
        // gold:
        g : color(255, 183, 0),
        
       
    };
        
    
    switch(index){
        case 0:
            drawing = [

            "                y          ",
            "               y GGGg      ",
            "               y GGgG      ",
            "                yygGG",
            "               yyyyGG",
            "              bbbyy  y",
            "              ybby yy",
            "             ybyb ",
            "            yby",
            "           yby",
            "          yby",
            "         yby",
            "        yby",
            "       yby",
            "      yby      ",
            "     yby   ",
            "    yby    ",
            "   yby     ",
            "  yby      ",
            "  by   ",
            
            ];
        break;
    }
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var GolemsZeal = function(x, y, ps, index) {

    var drawing = [];
    var colors = {
        // red
        p : color(242, 0, 0),
        r : color(255, 0, 0),
        
        // brown:
        b : color(0, 0, 0),
        y : color(120, 54, 0),
        d : color(97, 45, 0),
        z : color(26, 133, 7),
        u : color(16, 105, 0),
        f : color(35, 122, 17),
        F : color(34, 117, 17),
        // gray:
        g : color(166, 166, 166),
        G : color(138, 138, 138),
        q : color(201, 0, 201),
        Q : color(0, 98, 255),
        
        // gold:
        o : color(255, 183, 0),
        
       
    };
        
    
    switch(index){
        case 0:
            drawing = [

            "                      gg",
            "                     gog",
            "                    gog",
            "                   gog",
            "                  gog",
            "                 gog",
            "               ggog",
            "              ggog",
            "             ggogg",
            "            ggogg",
            "           ggogg",
            "         gggogg",
            "        gggogg",
            "       gggogg",
            "   ooogggoggg  ",
            "   oqgggoggg",
            "    opoQggg",
            "     dyogg",
            "    dydpgo",    
            "   dyd oqo",
            "  dyd   oo",
            " dyd",
            " yd",
            
            ];
        break;
    }
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var fist = function(x, y, ps) {


    var colors = {
        T : color(250, 183, 95), // very dark skin
        F : color(255, 200, 122), // dark skin
        f : color(255, 210, 143), // skin
        t : color(255, 216, 166), // light skin
        
    };
        
    var drawing = [
        "     tf",
        "    tfTf",
        "   tfTfTf",
        "   tffTfTf",
        "   tfFfTff",
        "   tfFffF",
        "  ttFFfF",
        " ttFFf",
        "tfFFf",
    ];
    
    
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};

var ruin = function(x, y, ps) {
    pushMatrix();
    
    var colors = {
        b : color(74, 74, 74),
        B : color(0, 0, 0),
        
        p : color(222, 222, 222),
        g : color(199, 195, 199),
        G : color(176, 176, 176),
        P : color(153, 150, 153)
        
    };
    var drawing = [
        "           PPPPPPP",
        "         PP   g   PP", 
        "        P     g     P",
        "       P g    g    g P",
        "       P  g   g   g  P", 
        "    BBPbbbg   g   g   P",
        "   BBBPBBBbgb g  g    P",
        "   BBBPBBBBBGbG G     P",
        "  BBBBPBBBBBBGGGGgggggP",
        "  BBBBPgggggGGGGb     P",
        "  BBBBPBBBBBGBgbGb    P",
        " BBBBBPBBBBgBBgBbgb   P",
        " BBBBBPBBBgBBBgBBbgb  P",
        " BBBBBBPBBgBBBgBbbgbbP",
        " BBBBBBPBgBBBBgBbbbgbP ",
        " BBBBBBBPBBBBBgbbbbbPbb ",
        " BBBBBBBBPPBBBgbbbPPbbbb",
        " BBBBBBBBBBPPPPPPPbbbbbbb",
        "     BBBBBBbb",
        " BBB    bb   bb",
        "  Bbb       BB",
        "   Bbb",
    ]; 
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, -1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }
    popMatrix();

};

var smoke = function(x, y, ps, index) {
    pushMatrix();
    var repoX = 0;
    var repoY = 0;

    var colors = {
        w : color(237, 237, 237),
        p : color(222, 222, 222),
        g : color(199, 195, 199),
        G : color(176, 176, 176),
        P : color(153, 150, 153)
        
    };
    var drawing = []; 
    
    switch(index){
        case 0:
            drawing = [
                "     G",
                "    GpG",
                "   GpG",
                "  GpgG",
                " GgppgG",
                "GgpggG",
                "GggppgG",
                " GggpppG",
                " GggpppgG",
                "GggpppgG",
                "GggpppgG",
                " GgppgG",
                "  GgpgG",
                " GgpgG",
                " GpgG",
                " GG",
            ];
        break;
        case 1:
            drawing = [
                "    G",
                "   GpG",
                "    GpG",
                "   GpgG",
                "  GgppgG",
                " GgpggG",
                "  GggppgG",
                " GggpppG",
                " GggpppgG",
                " GgppgG",
                "  GgppgG",
                "   GgpgG",
                "   GpgG",
                "  GpgG",
                "   GpG",
                "    GG",
            ];
        break;
        case 2:
            drawing = [
                "    ",
                "    p ",
                "    gp",
                "    pg",
                "   gpgg ",
                "    pgg",
                "   ggp",
                "   pgg",
                "  Ggpg",
                "   gpgG",
                "   Ggpp",
                "   gpg",
                "    pg",
                "    gG",
                "    p",
                "    ",
            ];
        break;
        case 3:
            drawing = [
                "    ",
                "    p ",
                "    gp",
                "    pg",
                "   gpgg ",
                "    pgg",
                "   gpg",
                "    pg",
                "    gG",
                "    p",
                "    ",
                "    ",
                "    ",
                "    ",
                "    ",
                "    ",
            ];
        break;
        case 4:
            drawing = [
                ""
            ];
        break;
        case 5:
            drawing = [
                ""
            ];
        break;
        
    }
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, -1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps + repoX, y + row * ps + repoY, ps, ps);
                
                
            }
        }
    }
    popMatrix();

};
var fire = function(x, y, ps, index, type) {
    
    var colors = {
        O : color(255, 60, 0),
        o : color(255, 85, 33),
        i : color(255, 114, 43),
        I : color(255, 162, 0),
    };
        
    var drawing = [
    ];
    
    switch(index){
        case 0:
            drawing = [
                "    O ",  
                "   Oo    O",  
                "  Oo ",
                "  Ooo  Oo",  
                "  OoooooooO ",  
                " OoooiiioooO ", 
                " OooiiIiiooO ", 
                "OooIIIIiioooO ", 
                
            ];    
        break;
        case 1:
            drawing = [
                "        O",  
                "   O  O  ",  
                "    O     O" ,
                "   Oo    Oo",  
                "  OoooooooO ",  
                " OoooiiooO ", 
                " OoiIiiiooO ", 
                "OoiiIIIIiioO ", 
                
            ];    
        break;
        case 2:
            drawing = [
                "      O",  
                "   O  ",  
                "  Oo     O" ,
                " Oooo  Oo",  
                "  OioooO ",  
                "  OoiiioO ", 
                "  OoiiIiooO ", 
                " OooIIIIiiioO ", 
                
            ];    
        break;
    }
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};

strokeWeight(1);
var anvil = function(x, y, ps) {
    
    var colors = {
        q : color(171, 171, 171),
        g : color(156, 156, 156),
        G : color(130, 130, 130),
        Q : color(107, 107, 107),
        
        o : color(0, 0, 0),
        b : color(135, 79, 2),
        B : color(110, 63, 2),
    };
    
    var drawing = [
        "            ",
        "            ",
        "           ",
        "QGG        b",
        " QQQG     Bb  ",
        "   QQQGGGBbgggggggqqqq ",
        "    QQGGBbggggggggqqqq ",
        "     QGBbgggggggqqqq  ",
        "      QBbGggggqqqq ",
        "      BbGGggggqqqq ",
        "     BbQQGGgggqqq ",
        "   oooooQGGgggqqq ",
        "  oooooooGGgggqqq ",
        "  oooooooGggggqqqqq  ",
        "   oooooggggggqqqqq  ",
        
    ];
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }
    
    if(mouseX > x - 30 + player.x && mouseX < x + 50 + player.x && mouseY > 260 && mouseY < 320 && item.anvil && !player.fight){
        noFill();
        stroke(0, 0, 0);
        rect(x - 40, 250, 100, 80, 2); 
        
        if(click){
            inventory.open = true;
            inventory.part = 'anvil';
        }
    }

};
var furnace = function(x, y, ps) {


    var colors = {
        q : color(156, 156, 156),
        g : color(145, 143, 145),
        G : color(133, 133, 133),
        Q : color(117, 117, 117),
        O : color(38, 38, 38)
    
    };
        
    var drawing = [
        "         qqggggggggggGG ",
        "          qqggggggggGG ",
        "           qqggggggGG ",
        "           qqggggggGG ",
        "           qqggggggGG ",
        "           qqggggggGG ",
        "    qqgggggggggggggggggggGG ",
        " qqqqqgggggggggggggggggggGGQQQ ",
        "qqqqqgggggggggggggggggggGGGQQQQ",
        "qqqqgggggggggggggggggggGGGGQQQQ",
        "qqqqgggggggggggggggggggGGGGQQQQ",
        "qqqgggggggggggggggggggGGGGGQQQQ",
        "qqqgggggggggggggggggggGGGGGQQQQ",
        "qqqgggggggggggggggggggGGGGGQQQQ",
        "qqqgggggggggggggggggggGGGGGQQQQ",
        "qqqgggggggggggggggggggGGGGGQQQQ",
        "qqqggggggggggggggggggGGGGGQQQQQ",
        "qqqggggggggggggggggggGGGGGQQQQQ",
        "qqqggggggggggggggggggGGGGGQQQQQ",
        "qqqgggggggggggOOOggggGGGGGQQQQQ",
        "qqqggggggggOOOOOOOOOgGGGGGQQQQQ",
        "qqqggggggOOOOOOOOOOOOOGGGGQQQQQ",
        "qqqggggggOOOOOOOOOOOOOGGGQQQQQQ",
        "qqqggggggOOOOOOOOOOOOOGGGQQQQQQ",
        "qqqggggggOOOOOOOOOOOOOGGGQQQQQQ",
        "qqqggggggOOOOOOOOOOOOOGGGQQQQQQ",
        "qqqggggggOOOOOOOOOOOOOGGGQQQQQQ",
        "qqqggggggOOOOOOOOOOOOOGGGQQQQQQ",
        "qqqggggggOOOOOOOOOOOOOGGQQQQQQQ",
        "qqqggggggOOOOOOOOOOOOOGQQQQQQQQ",
    ];
    
    
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

    if(mouseX > x - 50 + player.x && mouseX < x + 50 + player.x && mouseY > 220 && mouseY < 320 && item.furnace && !player.fight){
        noFill();
        stroke(0, 0, 0);
        rect(x - 63, 210, 130, 120, 2); 
        
        if(click){
            inventory.open = true;
            inventory.part = 'furnace';
        }
    }
};
var hovel = function(x, y, ps) {


    var colors = {
        o : color(94, 13, 0),
        
        B : color(112, 56, 0),
        D : color(110, 57, 3),
        b : color(128, 66, 0),
        C : color(135, 70, 0),
        c : color(150, 80, 0),
        
        i : color(189, 189, 189),
        q : color(176, 176, 176),
        p : color(145, 145, 145),
        g : color(161, 161, 161),
        G : color(130, 130, 130),
        
        W : color(201, 237, 255, 60),
       
        
    };
        
    var drawing = [
        "                  oooooooooooooo             ",  
        "          oooooooooooooooooooooooooooooo         ",  
        "      oooooooooooooooooooooooooooooooooooooo       ", 
        "     oooooooooooooooooooooooooooooooooooooooo       ", 
        "    oooooooooooooooooooooooooooooooooooooooooo       ", 
        "    oooooooooooooooooooooooooooooooooooooooooo       ", 
        "    oooooooooooooooooooooooooooooooooooooooooo       ", 
        "        obbbbbcbbBbDbbbbbbDbbbDbbbbDbbbbbo       ",
        "        obbbbbbbbBbbbbbbbbDbbbcbbbbDbDbbbo       ",
        "        obbbDbbbbBbbbbbcbbBbbbbDDbbBbbbbDo       ",
        "        obbDbbbbcBbbWWWWWWWWWWbbbbbBbbbbbo       ",
        "        obbbDbbbbBbWWWWWWWWWWWWbbbbBbcbbbo       ",
        "        obbbDbbbbBbWWWWWWWWWWWWbbbbBbbbbbo       ",
        "        obbbbbbbbBbWWWWWWWWWWWWbbbbBbbbbbo       ",
        "        obbbbcbbbBbWWWWWWWWWWWWbbbbBbbDbbo       ",
        "        obbDbbbbbBbWWWWWWWWWWWWDbbbBbbDbbo       ",
        "        obbbbbbDbBbWWWWWWWWWWWWDbcbBbbbcbo       ",
        "        obbbbbbbbBbWWWWWWWWWWWWbDbbBbDbbbo       ",
        "        obbbbbbbbBbWWWWWWWWWWWWbbbbBbbbbbo       ",
        "        obbbDbbbbBbbWWWWWWWWWWbbbbbBbbDbbo       ",
        "        obbbbbbbbBbbDbbbbbBbbbDbbbbBbbbbbo       ",
        "        obbbbbcbbBbbbbbbDbBbbbbbbbbBDcbbbo       ",
        "        obbbbbbbbBbDbbbbbbBbbcbbbbbBbbbGGo       ",
        "        obbGGGGGbBbbbbbbbbBbGGbGGGbBGGGigG       ",
        "        oGGiigggGGbbbGGGGiggppGgggGGgggggG       ",
        "        GgiggqqppGGGGggiggqqqppGgggGgggggG       ",
        "        GigqqqqqppGgggigqqqqggpGggGgggpGGG       ",
        "        GigggqqqpGgGGGgggggqgGGgiiggqqppgG       ",
        "        GgiggggGGgggggGGgggggggigggqqppggG       ",
        "        GgggpGggiggqqpppGggggGGggggqqqgppG       ",
        "        GgqqppGggqqqqqpGgggggggGGggggqqgGG       ",
        "        GggqppGgggqqqpgGgggqqqqggGgggggGGG       ",
        "        GgipGGgiggggggGgGGgggqqqgGggggGggG       ",
        "        GiggggiggGGgiipppgGggqqgggGggggggG       ",
        "        GigggggggggGgggpppgGgggggGgggggggG       ",
    ];
    
    
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }
    
    if(mouseX > x - 40 && mouseX < x + 90 && mouseY > 210 && mouseY < 320 && item.hovel && !player.fight){
        noFill();
        stroke(0, 0, 0);
        rect(x - 52, 200, 148, 125, 2); 
        
        if(click){
            inventory.open = true;
            inventory.part = 'hovel';
        }
    }

};

var piece = function(x, y, ps){
    var colors = {
        b : color(74, 74, 74),
        B : color(0, 0, 0),
        
        p : color(222, 222, 222),
        g : color(199, 195, 199),
        G : color(176, 176, 176),
        P : color(153, 150, 153)
        
    };
    var drawing = [
        "   BBBB",
        "  BBB       ",
        "       BBBB",
        "      BBBBBBbb",
        " BBB    bb   bb",
        "  Bbb       BB",
        "   Bbb",
    ];
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, -1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }
};

var fruit = function(x, y, ps, type) {

    var drawing = [];
    var colors = {
        // Red:
        i : color(255, 0, 0),
        r : color(232, 0, 0),
        R : color(219, 4, 4),
        I : color(207, 6, 6),
        
        
        // stem:
        s : color(150, 114, 88),
    };
        
    
    switch(type){
        case 0:
            drawing = [
                "",  
                "      s", 
                "     s", 
                "   RrsRr", 
                "  RRrrrii", 
                " IRRrrrrii", 
                " IRRrrrrii", 
                " IRRrrrrii", 
                " IRRrrrrii", 
                "  RRrrrii", 
                "   RRrri", 
                
            ];
        break;
        case 1:
            colors = {
                // Yellow:
                i : color(255, 250, 112),
                r : color(255, 247, 0),
                R : color(240, 232, 5),
                I : color(224, 213, 9),
                
                
                // stem:
                s : color(150, 114, 88),
            };
            drawing = [
                "     s", 
                "    s", 
                "   Rr", 
                "  Rri",
                "  Rr",
                " Rri",
                " Rri",
                " Rri",
                " Rrri",
                "  Rrri",
                "   Rris",
                
            ];
        break;
        case 2:
            colors = {
                // Yellow:
                i : color(255, 168, 54),
                r : color(255, 145, 0),
                R : color(240, 138, 5),
                I : color(227, 127, 4),
                
                
                // stem:
                s : color(11, 171, 5),
            };
            drawing = [
                "",  
                "       ", 
                "      ", 
                "   RrsRr", 
                "  RRrrrii", 
                " IRRrrrrii", 
                " IRRrrrrii", 
                " IRRrrrrii", 
                " IRRrrrrii", 
                "  RRrrrii", 
                "   RRrri", 
                
            ];
        break;
        case 3:
            colors = {
                // Yellow:
                i : color(252, 104, 104),
                r : color(255, 0, 0),
                R : color(17, 138, 23),
                I : color(16, 125, 23),
                
                
                // stem:
                s : color(66, 45, 0),
            };
            drawing = [
                "", 
                "", 
                "",  
                "", 
                "IRrrsrrrrrrrrsrRI", 
                "IRirrrrrrrsrrriRI", 
                " IRirrrrrrrrriRI", 
                " IRirsrrrrrrriRI",  
                "  IRiiiiiiiiiRI", 
                "   IRRRRRRRRRI",
                "    IIIIIIIII",
                
            ];
        break;
    }
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};

var heart = function(x, y, ps) {


    var colors = {
        // Red:
        i : color(255, 69, 69),
        r : color(255, 0, 0),
        R : color(230, 5, 5),
        I : color(209, 0, 0),
    
    };
        
    var drawing = [
        "  ii    ii",
        " Irri  Rrri",
        " Irrriirrri",
        " Irrrrrrrri",
        " Irrrrrrrri",
        "  Irrrrrri",
        "  Irrrrrri",
        "   Rrrrri",
        "    Rrri",
        "     ii",
    ];
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var backPack = function(x, y, ps) {

    var colors = {
        c : color(168, 77, 7),
        b : color(143, 64, 0),
        B : color(125, 56, 4),
        C : color(105, 46, 3),
        
        g : color(173, 173, 173),
        q : color(207, 207, 207)
    };
        
    var drawing = [
        "  Cbbbbbbbb",
        " CCbbbccbcbb",
        " CCCbbbbbbbb",
        " CCCbbbbbbbb",
        " CCCbbbbgqbb",
        " CCCCcccggc",
        " CCCbccccccc",
        " CCCbccccccc",
        " CCCbccccccc",
        " CCCbccccccb",
        "  CCCbbbbbb",
    ];
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var Derron = function(x, y, ps, action, index, d, itemHeld) {
    pushMatrix();
    var repoX = 0;
    var repoY = 0;

    var colors = {
        b : color(0, 0, 0), // black
        w : color(255, 255, 255), // white
        W : color(237, 237, 237), // darker white
        
        N : color(125, 69, 12), // very dark hair
        H : color(135, 76, 16), // dark hair
        h : color(143, 82, 20), // hair
        n : color(153, 91, 29), // light hair
        
        T : color(250, 183, 95), // very dark skin
        F : color(255, 200, 122), // dark skin
        f : color(255, 210, 143), // skin
        t : color(255, 216, 166), // light skin
        
        e : color(130, 87, 35), // edge of shirt
        C : color(161, 114, 56), // dark shirt
        S : color(173, 125, 66), // light shadowed shirt
        s : color(179, 132, 72), // main shirt color
        c : color(189, 139, 78), // bright shirt
        
        G : color(245, 180, 27), // dark pants
        P : color(250, 193, 60), // light shadowed pants
        p : color(255, 207, 87), // main pants color
        g : color(252, 220, 146), // bright pants
    };
    var drawing = []; 
    
    if(!itemHeld){
        if (action === "still") {

            if(d === 2){
                switch(index){
                    
                    case 0:
                        repoX = 26;
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eCeeSssce",
                            "   eeCCSssce",
                            "   eCCCSssce",
                            "  eCCCSSssce",
                            " TCCCeSSssce",
                            "  TeeCSSssce",
                            "   eCCSSssce",
                            "    eGPppge",
                            "    eGPppge",
                            "    eGPppge",
                            "     eGPpe",
                            "     bbbbbb",
                            "      bbbbb",
                
                        ]; 
            
                    break;
                    
                    case 1:
                        
                        repoX = -ps / 2 + 26;
                        repoY = ps;
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eCeeSssce",
                            "   eeCCSssce",
                            "   eCCCSssce",
                            "  eCCCSSssce",
                            " TCCCeSSssce",
                            "  TeeCSSssce",
                            "    eGPppge",
                            "    eGPppge",
                            "    eGPppge",
                            "     eGPpe",
                            "     bbbbbb",
                            "      bbbbb",
                
                        ]; 
            
            
                    break;
            
                }
                
            }
            
        
        }
        
        if (action === "walking") {
          
            if(d === 2){
                switch(index){
                    
                    case 0:
                        repoX = 26;
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eCeeSssce",
                            "   eeCCSssce",
                            "   eCCCSssce",
                            "  eCCCSSssce",
                            " TCCCeSSssce",
                            "  TeeCSSssce",
                            "   eCCSSssce",
                            "    eGPppge",
                            "    eGPppge",
                            "    eGPppge",
                            "     eGPpe",
                            "     bbbbbb",
                            "      bbbbb",
                
                        ]; 
            
                    break;
                    
                    case 1:
                        
                        repoX = 26;
                        
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eCeeSssce",
                            "   eeCCSssce",
                            "   eCCCSssce",
                            "  eCCCSSssce",
                            " TCCCeSSssce",
                            "  TeeCSSssce",
                            "   eCCSSssce",
                            "     ePppge",
                            "    eGPpge",
                            "    bPpgege",
                            "   bbbpeppge",
                            "    bbbbbbbbb",
                            "     bbb bbbb",
                
                        ]; 
            
                    break;
                    
                    case 2:
                        
                        repoX = 26;
                        
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eCeeSssce",
                            "   eeCCSssce",
                            "   eCCCSssce",
                            "  eCCCSSssce",
                            " TCCCeSSssce",
                            "  TeeCSSssce",
                            "   eCCSSssce",
                            "    ePppge",
                            "   eGPpgege",
                            "  bbPpgepgge",
                            "  bbbbpeeppge",
                            "   bbbb  bbbbb",
                            "          bbbb",
                
                        ]; 
            
                    break;
                    
                    case 3:
                        
                        repoX = 26;
                        
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eCeeSssce",
                            "   eeCCSssce",
                            "   eCCCSssce",
                            "  eCCCSSssce",
                            " TCCCeSSssce",
                            "  TeeCSSssce",
                            "   eCCSSssce",
                            "     ePppge",
                            "    eGPpge",
                            "    bPpgege",
                            "   bbbpeppge",
                            "    bbbbbbbbb",
                            "     bbb bbbb",
                
                        ]; 
            
                    break;
                    
                    case 4:
                        repoX = 26;
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eCeeSssce",
                            "   eeCCSssce",
                            "   eCCCSssce",
                            "  eCCCSSssce",
                            " TCCCeSSssce",
                            "  TeeCSSssce",
                            "   eCCSSssce",
                            "    eGPppge",
                            "    eGPppge",
                            "    eGPppge",
                            "     eGPpe",
                            "     bbbbbb",
                            "      bbbbb",
                
                        ]; 
            
                    break;
                    
                    case 5:
                        
                        repoX = 26;
                        
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eCeeSssce",
                            "   eeCCSssce",
                            "   eCCCSssce",
                            "  eCCCSSssce",
                            " TCCCeSSssce",
                            "  TeeCSSssce",
                            "   eCCSSssce",
                            "    ePppgee",
                            "    eePpge",
                            "    bPeppge",
                            "   bbbpeGpge",
                            "    bbbbbbbbb",
                            "     bbb bbbb",
                
                        ]; 
            
                    break;
                    
                    case 6:
                        
                        repoX = 26;
                        
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eCeeSssce",
                            "   eeCCSssce",
                            "   eCCCSssce",
                            "  eCCCSSssce",
                            " TCCCeSSssce",
                            "  TeeCSSssce",
                            "   eCCSSssce",
                            "    eeppge",
                            "   eGPeGpge",
                            "  bbPpgepgge",
                            "  bbbbpeeppge",
                            "   bbbb  bbbbb",
                            "          bbbb",
                
                        ]; 
            
                    break;
                    
                    case 7:
                        
                        repoX = 26;
                        
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eCeeSssce",
                            "   eeCCSssce",
                            "   eCCCSssce",
                            "  eCCCSSssce",
                            " TCCCeSSssce",
                            "  TeeCSSssce",
                            "   eCCSSssce",
                            "    ePppgee",
                            "    eePpge",
                            "    bPeppge",
                            "   bbbpeGpge",
                            "    bbbbbbbbb",
                            "     bbb bbbb",
                
                        ]; 
            
                    break;
                    
                    
                    
            
                }
                
            }
        
        }
    }else{
        if (action === "still") {
            if(d === 2){
                switch(index){
                    
                    case 0:
                        repoX = 26;
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eeCSessce",
                            "   eeCCSesce",
                            "   eCeCSsece",
                            "   eCCeessTFf",
                            "   eCCCSeeTt",
                            "   eCCSSssce",
                            "   eCCSSssce",
                            "    eGPppge",
                            "    eGPppge",
                            "    eGPppge",
                            "     eGPpe",
                            "     bbbbbb",
                            "      bbbbb",
                
                        ]; 
            
                    break;
                    
                    case 1:
                        
                        repoX = -ps / 2 + 26;
                        repoY = ps;
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eeCSessce",
                            "   eeCCSesce",
                            "   eCeCSsece",
                            "   eCCeessTFf",
                            "   eCCCSeeTt",
                            "   eCCSSssce",
                            "    eGPppge",
                            "    eGPppge",
                            "    eGPppge",
                            "     eGPpe",
                            "     bbbbbb",
                            "      bbbbb",
                
                        ]; 
            
            
                    break;
            
                }
                
            }
            
        
        }
        
        if (action === "walking") {
            
            if(d === 2){
                switch(index){
                    
                    case 0:
                        repoX = 26;
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eeCSessce",
                            "   eeCCSesce",
                            "   eCeCSsece",
                            "   eCCeessTFf",
                            "   eCCCSeeTt",
                            "   eCCSSssce",
                            "   eCCSSssce",
                            "    eGPppge",
                            "    eGPppge",
                            "    eGPppge",
                            "     eGPpe",
                            "     bbbbbb",
                            "      bbbbb",
                
                        ]; 
            
                    break;
                    
                    case 1:
                        
                        repoX = 26;
                        
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eeCSessce",
                            "   eeCCSesce",
                            "   eCeCSsece",
                            "   eCCeessTFf",
                            "   eCCCSeeTt",
                            "   eCCSSssce",
                            "   eCCSSssce",
                            "     ePppge",
                            "    eGPpge",
                            "    bPpgege",
                            "   bbbpeppge",
                            "    bbbbbbbbb",
                            "     bbb bbbb",
                
                        ]; 
            
                    break;
                    
                    case 2:
                        
                        repoX = 26;
                        
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eeCSessce",
                            "   eeCCSesce",
                            "   eCeCSsece",
                            "   eCCeessTFf",
                            "   eCCCSeeTt",
                            "   eCCSSssce",
                            "   eCCSSssce",
                            "    ePppge",
                            "   eGPpgege",
                            "  bbPpgepgge",
                            "  bbbbpeeppge",
                            "   bbbb  bbbbb",
                            "          bbbb",
                
                        ]; 
            
                    break;
                    
                    case 3:
                        
                        repoX = 26;
                        
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eeCSessce",
                            "   eeCCSesce",
                            "   eCeCSsece",
                            "   eCCeessTFf",
                            "   eCCCSeeTt",
                            "   eCCSSssce",
                            "   eCCSSssce",
                            "     ePppge",
                            "    eGPpge",
                            "    bPpgege",
                            "   bbbpeppge",
                            "    bbbbbbbbb",
                            "     bbb bbbb",
                
                        ]; 
            
                    break;
                    
                    case 4:
                        repoX = 26;
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eeCSessce",
                            "   eeCCSesce",
                            "   eCeCSsece",
                            "   eCCeessTFf",
                            "   eCCCSeeTt",
                            "   eCCSSssce",
                            "   eCCSSssce",
                            "    eGPppge",
                            "    eGPppge",
                            "    eGPppge",
                            "     eGPpe",
                            "     bbbbbb",
                            "      bbbbb",
                
                        ]; 
            
                    break;
                    
                    case 5:
                        
                        repoX = 26;
                        
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eeCSessce",
                            "   eeCCSesce",
                            "   eCeCSsece",
                            "   eCCeessTFf",
                            "   eCCCSeeTt",
                            "   eCCSSssce",
                            "   eCCSSssce",
                            "    ePppgee",
                            "    eePpge",
                            "    bPeppge",
                            "   bbbpeGpge",
                            "    bbbbbbbbb",
                            "     bbb bbbb",
                
                        ]; 
            
                    break;
                    
                    case 6:
                        
                        repoX = 26;
                        
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eeCSessce",
                            "   eeCCSesce",
                            "   eCeCSsece",
                            "   eCCeessTFf",
                            "   eCCCSeeTt",
                            "   eCCSSssce",
                            "   eCCSSssce",
                            "    eeppge",
                            "   eGPeGpge",
                            "  bbPpgepgge",
                            "  bbbbpeeppge",
                            "   bbbb  bbbbb",
                            "          bbbb",
                
                        ]; 
            
                    break;
                    
                    case 7:
                        
                        repoX = 26;
                        
                        drawing = [
                            "    NNHHhhh",
                            "   NNHHHHhhh",
                            "  NNHHHHhhhhh",
                            "  NNHHHHFFFhh",
                            "  NNHHHTFFFbf",
                            "  NNHHTTFFfbf ",
                            "  NNTTTTFFffft",
                            "  TTTTTFFFffft",
                            "  TTTTTFFFfff",
                            "   TTTFFFfff",
                            "     TFFff",
                            "    eeeeeee",
                            "   eCCSSssce",
                            "   eeCSessce",
                            "   eeCCSesce",
                            "   eCeCSsece",
                            "   eCCeessTFf",
                            "   eCCCSeeTt",
                            "   eCCSSssce",
                            "   eCCSSssce",
                            "    ePppgee",
                            "    eePpge",
                            "    bPeppge",
                            "   bbbpeGpge",
                            "    bbbbbbbbb",
                            "     bbb bbbb",
                
                        ]; 
            
                    break;
                    
                    
                    
            
                }
                
            }
        
        }    
    }
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, -1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps + repoX, y + row * ps + repoY, ps, ps);
                
                
            }
        }
    }
    popMatrix();

};

var club = function(x, y, ps) {

    var drawing = [];
    var colors = {
        // red
        R : color(148, 74, 0),
        r : color(219, 0, 0),
        
        // brown:
        b : color(133, 67, 0),
        y : color(122, 61, 0),
        d : color(117, 53, 0),
        
        // gray:
        v : color(161, 81, 0),
        G : color(138, 138, 138),
        q : color(87, 87, 87),
        Q : color(87, 87, 87),
        
        // gold:
        g : color(255, 183, 0),
        
       
    };
    
    drawing = [

           
            "    Rbbbyy",
            "   RRRbbyyd",
            "  RRRbbbyydd",
            "  RRRbbbbydd",
            "  RRRbbbbydd",
            "  RRRbbbbydd",
            "  RRRRbbyydd",
            "  RRRRbbyydd",
            "  RRRbbbyyd",
            "   RRbbbbyd",
            "   RRbbbbydd",
            "   RRbbbyydy",
            "    Rbbbyyy",
            "    Rbbbyy",
            "    Rbbbyy",
            "     Rbby",
            "     bbby",
            "     Rbby",
            "     Rbb",
            "     Rbb",
            "      bb",
            "      bb",
            "      bb",
            "      bb",
            
            ];
        
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var zombie = function(x, y, ps, index) {


    var colors = {
        q : color(34, 161, 20),
        g : color(25, 140, 13),
        G : color(22, 122, 11),
        Q : color(19, 107, 10),
        
        r : color(176, 16, 16),
        R : color(135, 10, 10),
        
        b : color(0, 0, 0),
        
    };
        
    var drawing = [
        
    ];
    
    switch(index){
        case 0:
            drawing = [
        "         qqggGGQ         ",    
        "        qqggggGGQ        ",    
        "       qqqgggggGGQ       ",    
        "       qqrgggggGGG       ",    
        "       qqRggggggGGQ      ",    
        "      qqggggggggGGQ      ",    
        "      qqgggggggGGG      ",    
        "       qqggggggGG       ",    
        "        qqgggGGQ        ",
        "         qqggGb        ",
        "        bqgrbbGb        ",
        "       qrbgbbbbGb        ",
        "    qRqrgbbbbbgbbb        ",
        "  qqqgGggbggbbbbrb        ",
        " qggG  gbbbbgbrbQ        ",
        " rg r   bbbbbbbbb        ",
        "    R   bgbbbbbbb        ",
        "         rgbbbbb        ",
        "         bbbbbrb        ",
        "         bbbbbbb        ",
        "          bbgbb        ",
        "           ggg       ",
        "         ggggg       ",
        "        gggggg       ",
        
    ];    
        break;
        case 1:
            drawing = [
        "         qqggGGQ         ",    
        "        qqggggGGQ        ",    
        "       qqqgggggGGQ       ",    
        "       qqrgggggGGG       ",    
        "       qqRggggggGGQ      ",    
        "      qqggggggggGGQ      ",    
        "      qqgggggggGGG      ",    
        "       qqggggggGG       ",    
        "        qqgggGGQ        ",
        "         qqggGb        ",
        "        bqgrbbGb        ",
        "       qrbgbbbbGb        ",
        "    qRqrgbbbbbgbbb        ",
        "  qqqgGggbggbbbbrb        ",
        " qggG  gbbbbgbrbQ        ",
        " rg r   bbbbbbbbb        ",
        "    R   bgbbbbbbb        ",
        "         rgbbbbb        ",
        "          bbbbbr        ",
        "         bbbbbbbb        ",
        "    ggg bbbgbbgbbg        ",
        "    ggggbbb   gggg      ",
        "     ggggb   gggg        ",
        "      ggg   gggg       ",
        
    ];    
        break;
    }
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var troll = function(x, y, ps, index) {


    var colors = {
        q : color(34, 161, 20),
        g : color(25, 140, 13),
        G : color(22, 122, 11),
        Q : color(19, 107, 10),
        
        r : color(176, 16, 16),
        R : color(135, 10, 10),
        
        b : color(0, 0, 0),
        
    };
        
    var drawing = [
        
    ];
    
    switch(index){
        case 0:
            drawing = [
                "                     qggggGGQ",
                "                    qqqggggGGQ",
                "                   qqqggggggGGQ",
                "                   qqqggggggGGGQ",
                "                   qqqggggggGGGQ",
                "                   qqrRgggggGGGQ",
                "                  qqqRgggggggGGQ",
                "                  qqqggggggggGGQ",
                "                  qqqggggggggGGQ",
                "                  qqqggggggggGGQ",
                "                   qqqggggggGGQ",
                "                    qqgggggGGQ",
                "                      qqgggGQ",
                "                     qqgggGGGQ",
                "                  qqqqggggggGGGGQ",
                "                 qqqqggggggggGGGGQ",
                "               qqqqqggggggggGQqgGQQ",
                "            qqqqgggggggggggggQqgGGQQ",
                "        qqqqgggggggggggggggggGQqgGQQ",
                "      qqggggggggggggggggggggggGQqgGQQ",
                "     qqggggggggggggggggggggggGGQggGQQ",
                "     qqgggggG     qggggggggggGGGQgGQQ",
                "     qggg          qgggggggggGGGQgGQQ",
                "                   qggggggggGGGGQgGQQ",
                "                   qggggggggGGGGQgGQQ",
                "                   qggggggggGGGQgGQQ",
                "                   qggggggggGGQgGQQ",
                "                   qggggggggGQgGQQ",
                "                   qgggggggGGGQQQ",
                "                   qbbgggggGGGGG",
                "                   bbbbbbGbbbbbg",
                "                   bbbbbbbbbbbbb",
                "                   bbrbbbbbGbbbb",
                "                    bbbbbbbbGbr",
                "                    bbbbbbbbbb",
                "                    bggbrgbbGb",
                "                     gggbggbGQ",
                "                     gggggGGQ",
                "                      ggggGGQ",
                "                       ggGGQ",
                "                       ggGGQ",
                "                       ggGGQ",
                "                      gggGGQ",
                "                    gggggGGQ",
                "                   ggggggGG",
                
                
        
            ];    
        break;
        case 1:
            drawing = [
                "                     qggggGGQ",
                "                    qqqggggGGQ",
                "                   qqqggggggGGQ",
                "                   qqqggggggGGGQ",
                "                   qqqggggggGGGQ",
                "                   qqrRgggggGGGQ",
                "                  qqqRgggggggGGQ",
                "                  qqqggggggggGGQ",
                "                  qqqggggggggGGQ",
                "                  qqqggggggggGGQ",
                "                   qqqggggggGGQ",
                "                    qqgggggGGQ",
                "                      qqgggGQ",
                "                     qqgggGGGQ",
                "                  qqqqggggggGGGGQ",
                "                 qqqqggggggggGGGGQ",
                "               qqqqqggggggggGQqgGQQ",
                "            qqqqgggggggggggggQqgGGQQ",
                "        qqqqgggggggggggggggggGQqgGQQ",
                "      qqggggggggggggggggggggggGQqgGQQ",
                "     qqggggggggggggggggggggggGGQggGQQ",
                "     qqgggggG     qggggggggggGGGQgGQQ",
                "     qggg          qgggggggggGGGQgGQQ",
                "                   qggggggggGGGGQgGQQ",
                "                   qggggggggGGGGQgGQQ",
                "                   qggggggggGGGQgGQQ",
                "                   qggggggggGGQgGQQ",
                "                   qggggggggGQgGQQ",
                "                   qgggggggGGGQQQ",
                "                   qbbgggggGGGGG",
                "                   bbbbbbGbbbbbg",
                "                   bbbbbbbbbbbbb",
                "                   bbrbbbbbGbbbb",
                "                    bbbbbbbbGbr",
                "                     bbbbbbbbbb",
                "                      bggbrgbbGb",
                "                      bqgbgbGQ",
                "                     ggbqggGGQ",
                "                    GqgggqggGGQ",
                "                   GqgggggggGGQ",
                "             gggg Gqggggg  GGGQGgG",
                "             gggggqgggQ     GGGQggG",
                "              gggggggQG      gggggG",
                "               ggggggG      gggggg",
                "                ggggg     qggggg",
                "                  ggg    qqqqq",
                
                
        
            ];      
        break;
    }
    
    club(x - 36, y + 11, 2);
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }
    
    

};
var bloodDrop = function(x, y, ps) {

    var drawing = [];
    var colors = {
        // red
        R : color(176, 0, 0),
        r : color(219, 0, 0),
        
        // brown:
        b : color(255, 0, 0),
        y : color(255, 220, 20),
        d : color(97, 45, 0),
        
        // gray:
        v : color(255, 150, 150),
        G : color(138, 138, 138),
        q : color(87, 87, 87),
        Q : color(87, 87, 87),
        
        // gold:
        g : color(255, 183, 0),
        
       
    };
        
    
    
    drawing = [

            "  r",
            " rrR ",
            " rrR ",
            "brRRR ",
            "bvrRR ",
            " rvR",
            
            ];
       
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var leaf = function(x, y, ps) {

    var colors = {
        q : color(4, 181, 30),
        g : color(5, 163, 29),
        G : color(6, 148, 27),
        Q : color(5, 145, 26),
        
    };
        
    var drawing = [
        "            qq",
        "          qggg",
        "        qqgggQ",
        "      qqggGggQ",
        "    qqggGGggQ",
        "   qqggGgggQQ",
        "  qqggGggggQ",
        "  qggGgggQQ",
        " qqgGggQQ",
        " qqggQQ",
        "  qqg ",
    ];    
        
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }
};
var boulder = function(x, y, ps) {

    var colors = {
        q : color(196, 196, 196),
        g : color(186, 186, 186),
        G : color(176, 176, 176),
        Q : color(163, 163, 163),
        
        r : color(176, 16, 16),
        R : color(135, 10, 10),
        
        b : color(0, 0, 0),
        
    };
        
    var drawing = [
        "     qggG",
        "   qqgqgGG",
        "  qqgggGgGG",
        " qqgqqgGgGGG",
        "qqggggggggGG",
        "qqgqggGgGgGG",
        "qqqgggggGGgGG",
        " qqggqgggGGG",
        "  qqqgggGG",
        "    qggGG",
    ];    
        
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }
};

var treeGod = function(x, y, ps, index) {

    
    var drawing = [];
    var colors = {
            p : color(87, 45, 1),
            B : color(112, 56, 0),
            D : color(110, 57, 3),
            b : color(128, 66, 0),
            C : color(135, 70, 0),
            c : color(150, 80, 0),
            g : color(26, 133, 7),
            G : color(16, 105, 0),
            f : color(35, 122, 17),
            F : color(34, 117, 17),
            o : color(255, 106, 0),
            O : color(255, 133, 51),
            h : color(0, 0, 0),
            z : color(255, 165, 105),
            r : color(255, 0, 0)
    };   
        
    
    switch(index){
        case 0:
            drawing = [

            "                    ffffff   FFFFF",
            "                 ggfffGG    FFFFF   FFF",
            "                     ggfffGGGGFFFFFFF",
            "                fffgggffffGGGGGFFFFF",
            "              gggffffGGGGGFFFFF  F",
            "                gggffffGGGGGFFFFF FFFFF ", 
            "                  gggfffffGGGGGFFFFFF    ",
            "                ggggfffffGGGffffffF   ",
            "                 gggggfffgGGgGGGGFFFFFF ",
            "                gg g gggfffffGGgGGFF FFF",
            "               ff    GbbbBBBBppG  fff fff",
            "                     bhbbBBBBphp",
            "                    bbbhhBBBhhppp ",
            "                   CbbbbbbBBBBpppp",
            "                   CbbrbbbBBBBrppp",
            "                   CbbbbbbBBBBpppp",
            "                    CbhbbBBBBBhpp",
            "                    Cbbhvhhhvhppp",
            "                     CCbhhhhhppp",
            "                       bbbBppp",
            "   c C C              CbbbBBppp",
            "  c zzz c            CCbbbBBBppp",
            " c zOOOz c         CCCbbbBBBGGpppp",
            " c zOoOz c       gCCCCbGbBBBBpGppGp",
            "  czOOOzc      CCCgbbbGbBBBBpppGpGpppp",
            "  c zzzcccccCCCCCCCgCGbGbbbbBBBBGBBBBBBBpppppppp",
            "   ccccccccccccccCCCgCCbGbbBBBBFfBBBBBBBBppppp",
            "       ccccccccccccCCgbbbGBBBBFbBGGGpppppppppp",
            "           ccccccccccbggbbGBBGBBBBBBppp",
            "             cccccccccCCgbGBGBBpppppp",
            "                cccccccCCgbGBBBBpp",
            "                 ccccccCbbGBBBBppp",
            "                 ccccccCbbGBBBBpp",
            "                  cccccCGGbbFFppp",
            "                   cccGGGbbbFFppp",
            "                   ccccCGCbffBBpp",
            "                   cccccGGBBBpppp",
            "                   ccccccGBBBBpp",
            "                    ccCgbbBBBpFp                        ",
            "                    ccgCbBbBBGpp                       ",
            "                     ggCbbbBGpDp                      ",
            "                     ccgGbGGpppp                       ",
            "                      cCbGbBpDp                        ",
            "                      cCgbBBppp                         ",
            "                     ccgbbBBBpp                         ",
            "                cC  ccGBbbBBBp                         ",
            "              ccCcccCGCGbbBBDpBpDpp                     ",
            "             cCc CccGCCGbbBBppDpp pD                   ",
            "            cC   bfG   bfB     p   pp",
            "          Cc   BB       bf      p   Dp",
          
            
            
            ];
        break;
        case 1:
            drawing = [

            "                    ffffff   FFFFF",
            "                 ggfffGG    FFFFF   FFF",
            "                     ggfffGGGGFFFFFFF",
            "                fffgggffffGGGGGFFFFF",
            "              gggffffGGGGGFFFFF  F",
            "                gggffffGGGGGFFFFF FFFFF ", 
            "                  gggfffffGGGGGFFFFFF    ",
            "                ggggfffffGGGffffffF   ",
            "                 gggggfffgGGgGGGGFFFFFF ",
            "                gg g gggfffffGGgGGFF FFF",
            "               ff    GbbbBBBBppG  fff fff",
            "                     bhbbBBBBphp",
            "                    bbbhhBBBhhppp ",
            "                   CbbbbbbBBBBpppp",
            "                   CbbrbbbBBBBrppp",
            "                   CbbbbbbBBBBpppp",
            "                    CbhbbBBBBBhpp",
            "                    Cbbhvhhhvhppp",
            "                     CCbhhhhhppp",
            "                       bbbBppp",
            "   c C C              CbbbBBppp",
            "  c zzz c            CCbbbBBBppp",
            " c zOOOz c         CCCbbbBBBGGpppp",
            " c zOoOz c       gCCCCbGbBBBBpGppGp",
            "  czOOOzc      CCCgbbbGbBBBBpppGpGpppp",
            "  c zzzcccccCCCCCCCgCGbGbbbbBBBBGBBBBBBBpppppppp",
            "   ccccccccccccccCCCgCCbGbbBBBBFfBBBBBBBBppppp",
            "       ccccccccccccCCgbbbGBBBBFbBGGGpppppppppp",
            "           ccccccccccbggbbGBBGBBBBBBppp",
            "             cccccccccCCgbGBGBBpppppp",
            "                cccccccCCgbGBBBBpp",
            "                 ccccccCbbGBBBBppp",
            "                 ccccccCbbGBBBBpp",
            "                  cccccCGGbbFFppp",
            "                   cccGGGbbbFFppp",
            "                   ccccCGCbffBBpp",
            "                   cccccGGBBBpppp",
            "                   ccccccGBBBBpp",
            "                    ccCgbbBBBpFp                        ",
            "                    ccgCbBbBBGpp                       ",
            "                     ggCbbbBGpDp                      ",
            "                     ccgGbGGpppp                       ",
            "                      cCbGbBpDp                        ",
            "                      cCgbBBppp                         ",
            "                     ccgbbBBBpp                         ",
            "                cC  ccGBbbBBBp                         ",
            "              ccCcccCGCGbbBBDpBpDpp                     ",
            "            cCc  CccGCCGbbBBppDpp pD                   ",
            "          cC     bfG   bfB     p   pp",
            "           Cc   BB      bf    p      Dp",
          
            
            
            ];
        break;
        case 2:
            drawing = [

            "                    ffffff   FFFFF",
            "                 ggfffGG    FFFFF   FFF",
            "                     ggfffGGGGFFFFFFF",
            "                fffgggffffGGGGGFFFFF",
            "              gggffffGGGGGFFFFF  F",
            "                gggffffGGGGGFFFFF FFFFF ", 
            "                  gggfffffGGGGGFFFFFF    ",
            "                ggggfffffGGGffffffF   ",
            "                 gggggfffgGGgGGGGFFFFFF ",
            "                gg g gggfffffGGgGGFF FFF",
            "               ff    GbbbBBBBppG  fff fff",
            "                     bhbbBBBBphp",
            "                    bbbhhBBBhhppp ",
            "                   CbbbbbbBBBBpppp",
            "                   CbbrbbbBBBBrppp",
            "                   CbbbbbbBBBBpppp",
            "                    CbhbbBBBBBhpp",
            "                    Cbbhvhhhvhppp",
            "                     CCbhhhhhppp",
            "                       bbbBppp",
            "   c C C              CbbbBBppp",
            "  c zzz c            CCbbbBBBppp",
            " c zOOOz c         CCCbbbBBBGGpppp",
            " c zOoOz c       gCCCCbGbBBBBpGppGp",
            "  czOOOzc      CCCgbbbGbBBBBpppGpGpppp",
            "  c zzzcccccCCCCCCCgCGbGbbbbBBBBGBBBBBBBpppppppp",
            "   ccccccccccccccCCCgCCbGbbBBBBFfBBBBBBBBppppp",
            "       ccccccccccccCCgbbbGBBBBFbBGGGpppppppppp",
            "           ccccccccccbggbbGBBGBBBBBBppp",
            "             cccccccccCCgbGBGBBpppppp",
            "                cccccccCCgbGBBBBpp",
            "                 ccccccCbbGBBBBppp",
            "                 ccccccCbbGBBBBpp",
            "                  cccccCGGbbFFppp",
            "                   cccGGGbbbFFppp",
            "                   ccccCGCbffBBpp",
            "                   cccccGGBBBpppp",
            "                   ccccccGBBBBpp",
            "                    ccCgbbBBBpFp                        ",
            "                    ccgCbBbBBGpp                       ",
            "                     ggCbbbBGpDp                      ",
            "                     ccgGbGGpppp                       ",
            "                      cCbGbBpDp                        ",
            "                      cCgbBBppp                         ",
            "                     ccgbbBBBpp                         ",
            "            Cc  cC  ccGBbbBBBp                         ",
            "          cc  ccCcccCGCGbbBBDpBpDpp                     ",
            "         cc    C CccGCCGbbBBppDpp  pD  p                   ",
            "        c   ccC  bfG   bfB     p     pp p",
            "       c   cC   BB        bf    p        Dp",
          
            
            
            ];
        break;
    }
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }
    
    staff(x + ps * 22, y + ps * 15, ps, 0);
};
var rockGod = function(x, y, ps, index) {

    var colors = {
        q : color(196, 196, 196),
        g : color(186, 186, 186),
        G : color(176, 176, 176),
        Q : color(163, 163, 163),
        
        r : color(176, 16, 16),
        R : color(135, 10, 10),
        
        b : color(0, 0, 0),
        
    };
        
    var drawing = [
        
    ];
    
    switch(index){
        case 0:
            drawing = [
                "         qqgGGQQ", 
                "       qqqgggGGQQ",    
                "      qqqqgggGGQQQ ",
                "      qqggqgggGGQQ ",
                "     qqgrRgggGGGQGQ",
                "     qqqRgggggGQGQQ",
                "     qqqggggGgGGGGQ",
                "     qgqgggggggGGQQ",
                "     qqggqggggGgGQQ",
                "     qqqqggggGGGQQ",
                "      qqggggGgGQQ",
                "       gqgggGGGQQ",
                "        qqggGGQQ",
                "       qqggGGGGQQ",
                "      qqgggggGGGQQ",
                "     qqgqggGGgGGGGQ",
                "     qqgggGGGGGGQggQ",
                "    qqggqgGgGGGQqggGQ",
                "   QqqqggggGGGQqgggGGQ",
                "  QgqqggggGGGGQqggGgGGQ",
                " QqqqggggGGGGQqgqgggGGQ",
                "QqgqqgggGgGGGQqqgggGGGGQ",
                "QggqqqgggGGGGQqqgggGGGGQ",
                "QgGqqgqgGGGGGGQqqggGGGQ",
                "QggqqggggGGGGGQqqggGGGQ",
                " QgqqggggGGGGGQqqggGGQ",
                " QggqqggggGGGGGQqgggGQ",
                " QggqqgqggGGGGGQqgggGQ",
                " QggqqggggGGgGGQqgggGQ",
                "  QggqqgqgggGGGGQqgGQ",
                "  QggqqqgggGGGGGQqgGQ",
                "  QggqggggGGGGGQqggGQ",
                "   QgqqgggGGGGGQqggGQ",
                "   QgqqggggGGGGQqgGQ ",
                "    QqggggGgGGGQggQ ",
                "     qgggggggGgQQQG ",
                "     qgqggggGGGGGG ",
                "      qggggGGGGGG ",
                "      qgqggGGGGGG ",
                "      qqgggGGGGGG ",
                "      qggggGgGGGG ",
                "       qggggGGGG ",
                "       qgqggggGG ",
                "        qggggGGG ",
                "        qgggGGG ",
                "        qgggGGG ",
                "         qggGG ",
                "         qqgGG ",
                "         qggGG ",
                "        qgqqgGG ",
                "     qqqgggggGGG ",
                "    qqqgqgggGgGG ",
                "    qqqgggggGGGGG ",
                
                
                
            ];    
        break;
        case 1:
            drawing = [
                "         qqgGGQQ", 
                "       qqqgggGGQQ",    
                "      qqqqgggGGQQQ ",
                "      qqggqgggGGQQ ",
                "     qqgrRgggGGGQGQ",
                "     qqqRgggggGQGQQ",
                "     qqqggggGgGGGGQ",
                "     qgqgggggggGGQQ",
                "     qqggqggggGgGQQ",
                "     qqqqggggGGGQQ",
                "      qqggggGgGQQ",
                "       gqgggGGGQQ",
                "        qqggGGQQ",
                "       qqggGGGGQQ",
                "      qqgggggGGGQQ",
                "     qqgqggGGgGGGGQ",
                "     qqgggGGGGGGQggQ",
                "    qqggqgGgGGGQqggGQ",
                "   QqqqggggGGGQqgggGGQ",
                "  QgqqggggGGGGQqggGgGGQ",
                " QqqqggggGGGGQqgqgggGGQ",
                "QqgqqgggGgGGGQqqgggGGGGQ",
                "QggqqqgggGGGGQqqgggGGGGQ",
                "QgGqqgqgGGGGGGQqqggGGGQ",
                "QggqqggggGGGGGQqqggGGGQ",
                " QgqqggggGGGGGQqqggGGQ",
                " QggqqggggGGGGGQqgggGQ",
                " QggqqgqggGGGGGQqgggGQ",
                " QggqqggggGGgGGQqgggGQ",
                "  QggqqgqgggGGGGQqgGQ",
                "  QggqqqgggGGGGGQqgGQ",
                "  QggqggggGGGGGQqggGQ",
                "   QgqqgggGGGGGQqggGQ",
                "   QgqqggggGGGGQqgGQ ",
                "    QqggggGgGGGQggQ ",
                "     qgggggggGgQQQG ",
                "     qgqggggGGGGGG ",
                "     qqggggGGGGG ",
                "     qgqgqggGGGGG ",
                "    qgggqqgggGGGG ",
                "    qggGqggggGgGGG ",
                "    qgGgGqggggGGGG ",
                "    qggGGqgqggggGG ",
                "    qggGGGqggggGGG ",
                "   qgGGgGQqgggggGGG ",
                "   qgGGGQ  qggggGGG ",
                "   qgGGGQ    qgggGG ",
                "  qgGGgQ      qqgGGGGG ",
                "  qggGGQ       qggGGGGG ",
                "  qgGgQ       gqqgGGGGG ",
                " qgGGQ      qqgggggGG  ",
                "qggGgGQ     qgqgggGg  ",
                "qqggGQQQ     ggggG   ",
                
                
                
            ];      
        break;
    }
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }
};

var bird = function(x, y, ps) {

    var colors = {
        b : color(92, 92, 92),
        y : color(255, 217, 0),
        q : color(0, 163, 199),
        g : color(4, 151, 181),
        G : color(3, 132, 158),
        Q : color(0, 121, 145),
        P : color(4, 107, 128),
        B : color(0, 0, 0),
        l : color(255, 255, 255)
        
    };
        
    var drawing = [
        "       QQQ",
        "      GggGQ",
        "   yyqgBlGQ          PP",
        "    yqqggGGQ        PqgP",
        "      qggggGGG     PqgP",
        "       qgggggGGG  Pggggggg",
        "        qggggggPPGggGGGGGQQQQQQQQ",
        "         qggggPqqggGGPGGGGQQQQQQQQ",
        "          qggPqggGGPPQQQQQQQQQQ",
        "           gPqggGPPQQQQQQQQQ",
        "            PggGPQQbbQQbQQ",
        "           PqgbPBbBbbbB",
        "           PqgP  bbBbBy",
        "          PqgP      bbyy",
        "           PP       ",
    ];    
        
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }
};


// Inventory Icons
{
var woodIcon = function(x, y, ps) {

    var drawing = [];
    var colors = {
        // red
        R : color(120, 194, 0),
        r : color(255, 0, 0),
        g : color(26, 133, 7),
            G : color(16, 105, 0),
        // brown:
        
         p : color(87, 45, 1),
            B : color(112, 56, 0),
            D : color(110, 57, 3),
            b : color(128, 66, 0),
            C : color(135, 70, 0),
            c : color(150, 80, 0),
        // gray:
         i: color(166, 166, 166),
        l : color(138, 138, 138),
        q : color(87, 87, 87),
        Q : color(87, 87, 87),
        
        // gold:
        o : color(255, 183, 0),
        
       
    };
        
    
    
    drawing = [
            "      bgbb",
            "     bgcccb",
            "    bgbcCcb",
            "   bbgbcccb",
            "  GbGbGgbb",
            " bbGggbbgbbGGb",
            "bcccBcgccGGcccb",
            "bcCcbbbGbbgbgbb",
            "bcccbcGcccggGBb",
            " bbbGbGbbgbbbG",
            ];
        
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var plantIcon = function(x, y, ps) {

    var drawing = [];
    var colors = {
        // red
        R : color(196, 0, 0),
        r : color(255, 0, 0),
        
        // brown:
        b : color(199, 93, 0),
        B : color(143, 67, 0),
        d : color(97, 45, 0),
        g : color(26, 133, 7),
            G : color(16, 105, 0),
        // gray:
        p : color(237, 237, 237),
        f : color(138, 138, 138),
        q : color(87, 87, 87),
        Q : color(87, 87, 87),
        
        // gold:
        o : color(255, 183, 0),
        
       
    };
        
    

    drawing = [

           
            
            
            
            
            " ", 
            " ", 
            "         g",
            "        ggg    ",
            "        ggg    ",
            "       ggggg   ",
            "       ggggg      gg",
            "        ggg     gggg",
            "         g     gggg",
            "     BBBBB     gggg",
            "    BB   BBBBBBggg" ,
            "BBBBB       ",
            "     B      gg ",
            "     BB    ggggg",
            "       BBBggggggg",
            "           ggggg",
            "            gg",
            
            
            ];
        
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var stoneIcon = function(x, y, ps) {


    var colors = {
        // Grey:
        q : color(212, 212, 212),
        g : color(189, 189, 189),
        G : color(168, 168, 168),
        Q : color(145, 145, 145),
        
        p : color(196, 196, 196),
        d : color(173, 170, 173),
    
    };
        
    var drawing = [
        "   qqgG    ",
        "  qqgggG   ",
        " qpdggGGQ   ggG ",
        " ppdddQQ   qgdGQ ",
        "  ppdQQ     qdQ",
        "        qd",
    ];
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var ironIcon = function(x, y, ps) {


    var colors = {
        q : color(255, 241, 212),
        g : color(252, 226, 179),
        G : color(247, 214, 153),
        Q : color(224, 202, 163),
    
    };
        
    var drawing = [
        "          qq  GGQ",
        "         qqggGGQQQ",
        "   qG    qgggGGQQQ",
        " qggGGQ qqGGGQQQQ",
        " qgggGQ  qqGGGQQ",
        "  gGGQ     qqGG",
        "        gG",
        
    ];
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var fruitBrew = function(x, y, ps) {


    var colors = {
        q : color(196, 243, 255),
        g : color(84, 227, 110),
        G : color(94, 210, 242),
        Q : color(56, 194, 79),
    
    };
        
    var drawing = [
        "   GgggggG",
        "    GQggG",
        "    GgggG",
        "    GgggG",
        "   GgqgggG",
        "  GgqgggQgG",
        " GgggggggggG",
        " GgqgggggggG",
        " GggQQgggggG",
        "  GgggggggG",
        "   GGGGGGG",
    ];
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var speedBrew = function(x, y, ps) {


    var colors = {
        q : color(196, 243, 255),
        g : color(86, 112, 227),
        G : color(94, 210, 242),
        Q : color(56, 59, 194),
    
    };
        
    var drawing = [
        "   GgggggG",
        "    GQggG",
        "    GgggG",
        "    GgggG",
        "   GgqgggG",
        "  GgqgggQgG",
        " GgggggggggG",
        " GgqgggggggG",
        " GggQQgggggG",
        "  GgggggggG",
        "   GGGGGGG",
    ];
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var plentyBrew = function(x, y, ps) {


    var colors = {
        q : color(196, 243, 255),
        g : color(199, 119, 62),
        G : color(94, 210, 242),
        Q : color(140, 75, 32),
    
    };
        
    var drawing = [
        "   GgggggG",
        "    GQggG",
        "    GgggG",
        "    GgggG",
        "   GgqgggG",
        "  GgqgggQgG",
        " GgggggggggG",
        " GgqgggggggG",
        " GggQQgggggG",
        "  GgggggggG",
        "   GGGGGGG",
    ];
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var damageBrew = function(x, y, ps) {


    var colors = {
        q : color(196, 243, 255),
        g : color(255, 102, 0),
        G : color(94, 210, 242),
        Q : color(255, 0, 0),
    
    };
        
    var drawing = [
        "   GgggggG",
        "    GQggG",
        "    GgggG",
        "    GgggG",
        "   GgqgggG",
        "  GgqgggQgG",
        " GgggggggggG",
        " GgqgggggggG",
        " GggQQgggggG",
        "  GgggggggG",
        "   GGGGGGG",
    ];
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var bottle = function(x, y, ps) {


    var colors = {
        q : color(196, 243, 255),
        g : color(143, 226, 247),
        G : color(94, 210, 242),
        Q : color(83, 221, 252),
    
    };
        
    var drawing = [
        "   GgggggG",
        "    GQggG",
        "    GgggG",
        "    GgggG",
        "   GgqgggG",
        "  GgqgggQgG",
        " GgggggggggG",
        " GgqgggggggG",
        " GggQQgggggG",
        "  GgggggggG",
        "   GGGGGGG",
    ];
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var spookyScript = function(x, y, ps) {


    var colors = {
        b : color(0, 0, 0),
        P : color(150, 80, 6),
        B : color(209, 167, 0),
        
    };
        
    var drawing = [
        "  PPPPPPPPP",
        " PBBBBBBBBBP",
        "  PBbBBBBbBBP",
        "  PBBBBBBBBBP",
        "  PBBBbBBBBBP",
        "  PBBBBBBBBBP",
        "  PBBBBBBBBBP",
        "  PBbBBBBBBBP",
        "  PBBBBBBBbBP",
        "  PBBBBBBBBBP",
        "   PBBBBBBbBBP",
        "    PPPPPPPPP",
    ];
    
    
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};
var oddPearl = function(x, y, ps) {


    var colors = {
        p : color(84, 160, 247),
        b : color(5, 118, 255),
        B : color(11, 110, 222),
        P : color(4, 93, 194),
        
    };
        
    var drawing = [
        "    bbBB",
        "   bpbbBP",
        "  bpbbbbBP",
        "  bpbbbbBP",
        "  bbbbbbBP",
        "  bbbbbbBP",
        "   bbbbBP",
        "    bbBP",
    ];
    
    
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(ps < 0){
                    scale(ps, 1);    
                }
                rect(x - (drawing.length * ps) / 2 + col * ps, y + row * ps, ps, ps);
                
                
            }
        }
    }

};

}
// ] Functions

// [
var DarkRockX = [round(random(5, 91))];
var DarkRockY = [round(random(0, 16))];
var LightRockX = [round(random(5, 91))];
var LightRockY = [round(random(0, 16))];

for(var i = 0; i < 170; i ++){
    DarkRockX.push(round(random(5, 91)));    
    DarkRockY.push(round(random(0, 16)));   
    LightRockX.push(round(random(5, 91)));    
    LightRockY.push(round(random(0, 16)));   
}

var Survivor = function(x, y, s){
    rectMode(LEFT);
    translate(x, y);
    noStroke();
    fill(158, 158, 158);
    rect(1 * s * 5, 1 * s * 0, s * 87, s * 17);
    
    for(var i = 0; i < 150; i ++){
        fill(128, 128, 128);
        rect(1 * s * DarkRockX[i], 1 * s * DarkRockY[i], s, s); 
        fill(143, 143, 143);
        rect(1 * s * LightRockX[i], 1 * s * LightRockY[i], s, s); 
    }
    
    // S {
    fill(117, 69, 17);
    rect(1 * s * 8, 1 * s * 2, s, s * 7); 
    rect(1 * s * 10, 1 * s * 2, s, s * 6); 
    rect(1 * s * 10, 1 * s * 4, s * 5, s);
    rect(1 * s * 10, 1 * s * 7, s * 5, s);
    rect(1 * s * 8, 1 * s * 13, s * 6, s);
    rect(1 * s * 8, 1 * s * 11, s * 5, s);
    rect(1 * s * 8, 1 * s * 9, s * 5, s);
    rect(1 * s * 14, 1 * s * 8, s, s * 6); 
    rect(1 * s * 8, 1 * s * 11, s, s * 3);
    rect(1 * s * 12, 1 * s * 9, s, s * 3);
    rect(1 * s * 9, 1 * s * 2, s * 6, s);
    rect(1 * s * 14, 1 * s * 3, s, s);
    fill(143, 94, 41);
    rect(1 * s * 9, 1 * s * 4, s, s * 4); 
    rect(1 * s * 13, 1 * s * 8, s, s * 5); 
    rect(1 * s * 9, 1 * s * 3, s * 5, s); 
    rect(1 * s * 9, 1 * s * 8, s * 5, s);
    rect(1 * s * 9, 1 * s * 12, s * 5, s);
    // }
    
    // U {
    fill(117, 69, 17);
    rect(1 * s * 16, 1 * s * 2, s, s * 12); 
    rect(1 * s * 18, 1 * s * 2, s, s * 10); 
    rect(1 * s * 23, 1 * s * 2, s, s * 12); 
    rect(1 * s * 21, 1 * s * 2, s, s * 10); 
    rect(1 * s * 17, 1 * s * 13, s * 6, s);
    rect(1 * s * 19, 1 * s * 11, s * 3, s);
    rect(1 * s * 16, 1 * s * 2, s * 3, s);
    rect(1 * s * 21, 1 * s * 2, s * 3, s);
    fill(143, 94, 41);
    rect(1 * s * 17, 1 * s * 3, s, s * 10); 
    rect(1 * s * 22, 1 * s * 3, s, s * 10); 
    rect(1 * s * 18, 1 * s * 12, s * 5, s);
    // }
    
    // R {
    fill(117, 69, 17);
    rect(1 * s * 31, 1 * s * 2, s, s * 6); 
    rect(1 * s * 25, 1 * s * 2, s, s * 12); 
    rect(1 * s * 26, 1 * s * 13, s * 2, s);
    rect(1 * s * 26, 1 * s * 2, s * 5, s);
    rect(1 * s * 27, 1 * s * 7, s * 4, s);
    rect(1 * s * 27, 1 * s * 8, s * 2, s);
    rect(1 * s * 29, 1 * s * 9, s, s);
    rect(1 * s * 30, 1 * s * 10, s, s);
    rect(1 * s * 30, 1 * s * 13, s, s);
    rect(1 * s * 29, 1 * s * 12, s, s);
    rect(1 * s * 28, 1 * s * 11, s, s * 1);
    rect(1 * s * 27, 1 * s * 10, s, s * 4);
    rect(1 * s * 31, 1 * s * 11, s, s * 3);
    rect(1 * s * 27, 1 * s * 4, s * 3, s * 2);
    fill(143, 94, 41);
    rect(1 * s * 26, 1 * s * 3, s, s * 10); 
    rect(1 * s * 22, 1 * s * 3, s, s * 1); 
    rect(1 * s * 26, 1 * s * 3, s * 5, s);
    rect(1 * s * 26, 1 * s * 6, s * 5, s);
    rect(1 * s * 30, 1 * s * 4, s * 1, s * 3);
    rect(1 * s * 27, 1 * s * 9, s * 2, s * 1);
    rect(1 * s * 28, 1 * s * 10, s * 2, s * 1);
    rect(1 * s * 29, 1 * s * 11, s * 2, s * 1);
    rect(1 * s * 30, 1 * s * 12, s * 1, s * 1);
    // }
    
    // V {
    fill(117, 69, 17);
    rect(1 * s * 33, 1 * s * 2, s, s * 7); 
    rect(1 * s * 34, 1 * s * 9, s, s * 2); 
    rect(1 * s * 35, 1 * s * 11, s, s * 2); 
    rect(1 * s * 36, 1 * s * 13, s * 3, s * 1); 
    rect(1 * s * 39, 1 * s * 11, s, s * 2);
    rect(1 * s * 40, 1 * s * 9, s, s * 2);
    rect(1 * s * 41, 1 * s * 2, s, s * 7);
    rect(1 * s * 35, 1 * s * 2, s, s * 6);
    rect(1 * s * 36, 1 * s * 8, s, s * 2);
    rect(1 * s * 37, 1 * s * 10, s, s * 2);
    rect(1 * s * 38, 1 * s * 8, s, s * 2);
    rect(1 * s * 39, 1 * s * 2, s, s * 6);
    rect(1 * s * 40, 1 * s * 2, s, s );
    rect(1 * s * 34, 1 * s * 2, s, s );
    fill(143, 94, 41);
    rect(1 * s * 34, 1 * s * 3, s, s * 6); 
    rect(1 * s * 35, 1 * s * 8, s, s * 3); 
    rect(1 * s * 36, 1 * s * 10, s, s * 3);
    rect(1 * s * 39, 1 * s * 8, s, s * 3); 
    rect(1 * s * 38, 1 * s * 10, s, s * 3); 
    rect(1 * s * 40, 1 * s * 3, s, s * 6); 
    rect(1 * s * 37, 1 * s * 12, s, s); 
    
    // }
    
    // I {
    fill(117, 69, 17);
    rect(1 * s * 43, 1 * s * 2, s * 3, s * 12); 
    fill(143, 94, 41);
    rect(1 * s * 44, 1 * s * 3, s, s * 10); 
    // }
    
    // V {
    fill(117, 69, 17);
    rect(1 * s * 47, 1 * s * 2, s, s * 7); 
    rect(1 * s * 48, 1 * s * 9, s, s * 2); 
    rect(1 * s * 49, 1 * s * 11, s, s * 2); 
    rect(1 * s * 50, 1 * s * 13, s * 3, s * 1); 
    rect(1 * s * 53, 1 * s * 11, s, s * 2);
    rect(1 * s * 54, 1 * s * 9, s, s * 2);
    rect(1 * s * 55, 1 * s * 2, s, s * 7);
    rect(1 * s * 49, 1 * s * 2, s, s * 6);
    rect(1 * s * 50, 1 * s * 8, s, s * 2);
    rect(1 * s * 51, 1 * s * 10, s, s * 2);
    rect(1 * s * 52, 1 * s * 8, s, s * 2);
    rect(1 * s * 53, 1 * s * 2, s, s * 6);
    rect(1 * s * 48, 1 * s * 2, s, s );
    rect(1 * s * 54, 1 * s * 2, s, s );
    fill(143, 94, 41);
    rect(1 * s * 48, 1 * s * 3, s, s * 6); 
    rect(1 * s * 49, 1 * s * 8, s, s * 3); 
    rect(1 * s * 50, 1 * s * 10, s, s * 3);
    rect(1 * s * 53, 1 * s * 8, s, s * 3); 
    rect(1 * s * 52, 1 * s * 10, s, s * 3); 
    rect(1 * s * 54, 1 * s * 3, s, s * 6); 
    rect(1 * s * 51, 1 * s * 12, s, s); 
    
    // }
    
    // O {
    fill(117, 69, 17);
    rect(1 * s * 57, 1 * s * 2, s, s * 12); 
    rect(1 * s * 59, 1 * s * 4, s, s * 8); 
    rect(1 * s * 64, 1 * s * 2, s, s * 12); 
    rect(1 * s * 62, 1 * s * 4, s, s * 8); 
    rect(1 * s * 58, 1 * s * 13, s * 6, s);
    rect(1 * s * 60, 1 * s * 11, s * 3, s);
    rect(1 * s * 58, 1 * s * 2, s * 6, s);
    rect(1 * s * 60, 1 * s * 4, s * 3, s);
    fill(143, 94, 41);
    rect(1 * s * 58, 1 * s * 3, s, s * 10); 
    rect(1 * s * 63, 1 * s * 3, s, s * 10); 
    rect(1 * s * 59, 1 * s * 12, s * 4, s);
    rect(1 * s * 58, 1 * s * 3, s * 6, s);
    // }
    
    // R {
    fill(117, 69, 17);
    rect(1 * s * 72, 1 * s * 2, s, s * 6); 
    rect(1 * s * 66, 1 * s * 2, s, s * 12); 
    rect(1 * s * 67, 1 * s * 13, s * 2, s);
    rect(1 * s * 67, 1 * s * 2, s * 5, s);
    rect(1 * s * 68, 1 * s * 7, s * 4, s);
    rect(1 * s * 68, 1 * s * 8, s * 2, s);
    rect(1 * s * 70, 1 * s * 9, s, s);
    rect(1 * s * 71, 1 * s * 10, s, s);
    rect(1 * s * 71, 1 * s * 13, s, s);
    rect(1 * s * 70, 1 * s * 12, s, s);
    rect(1 * s * 69, 1 * s * 11, s, s * 1);
    rect(1 * s * 68, 1 * s * 10, s, s * 4);
    rect(1 * s * 72, 1 * s * 11, s, s * 3);
    rect(1 * s * 68, 1 * s * 4, s * 3, s * 2);
    fill(143, 94, 41);
    rect(1 * s * 67, 1 * s * 3, s, s * 10); 
    rect(1 * s * 68, 1 * s * 3, s, s * 1); 
    rect(1 * s * 67, 1 * s * 3, s * 5, s);
    rect(1 * s * 67, 1 * s * 6, s * 5, s);
    rect(1 * s * 71, 1 * s * 4, s * 1, s * 3);
    rect(1 * s * 68, 1 * s * 9, s * 2, s * 1);
    rect(1 * s * 69, 1 * s * 10, s * 2, s * 1);
    rect(1 * s * 70, 1 * s * 11, s * 2, s * 1);
    rect(1 * s * 71, 1 * s * 12, s * 1, s * 1);
    // }
    
    // 2 {
    fill(117, 69, 17);
    rect(1 * s * 80, 1 * s * 2, s * 9, s * 3); 
    rect(1 * s * 86, 1 * s * 2, s * 3, s * 8); 
    rect(1 * s * 80, 1 * s * 7, s * 9, s * 3); 
    rect(1 * s * 80, 1 * s * 7, s * 3, s * 7);
    rect(1 * s * 80, 1 * s * 11, s * 9, s * 3); 
    fill(143, 94, 41);
    rect(1 * s * 87, 1 * s * 3, s, s * 6); 
    rect(1 * s * 81, 1 * s * 3, s * 6, s * 1); 
    rect(1 * s * 81, 1 * s * 8, s * 6, s * 1); 
    rect(1 * s * 81, 1 * s * 8, s, s * 5); 
    rect(1 * s * 81, 1 * s * 12, s * 7, s * 1); 
    
    // }
    
    resetMatrix();
};
// ] Title

// [
var fruitX = [];
var rFruit = [];
var fruitNum = 15;

for(var i = 0; i < fruitNum; i ++){
    fruitX.push(random(200, 4632));
    rFruit.push(round(random(0, 5)));   
}
// ] Fruit

// [
var SIndex = 0;
var smokeX = [random(0, 100), random(0, 100), random(0, 100), random(0, 100)];
var smokeY = [random(0, 100), random(0, 100), random(0, 100), random(0, 100)];
var smokeI = [0, 0, 0, 0];
// ] Smoke

}

/**** IMAGES ****\                                                         **/
{
    
// {
var treeX = [];
var rTree = [];
var treeDrawn = [];
var treeNum = 25;
var treeRegrow = [round(random(0, treeNum)), round(random(0, treeNum)), round(random(0, treeNum))];
var regrowT = 0;
var growthLength = 30;

for(var i = 0; i < treeNum; i ++){
    rTree.push(round(random(0, 19)));
    treeDrawn.push(true);
    for(var f = 0; f < 240 * 20; f += 190){
        treeX.push(random(f, f + 180)); 
    }
}

// Tree 1 [

var colors = {
            p : color(87, 45, 1),
            B : color(112, 56, 0),
            D : color(110, 57, 3),
            b : color(128, 66, 0),
            C : color(135, 70, 0),
            c : color(150, 80, 0),
            g : color(26, 133, 7),
            G : color(16, 105, 0),
            f : color(35, 122, 17),
            F : color(34, 117, 17)
        };
var drawing = [
            "           gggggg     ggggg    gg    ",
            "         gggggggggg  gggggggg  Ggg GG ",
            "       ggggggggggggFFFFgggggFGGGGGGgGG gGG ",
            "    gggggggggggggggggFGGGGGGGGGGGGGGGGGFGGGG ",
            "  ggggggggggfgggggggFFFFGGGGGGGGGGGGGGGGGGG",
            "  ggggggggggggggggggFFFGGGGFFGGGGGGGGGGFFGGG",
            "  gggggfgggggffgggggFFFFGGGGGGGGFGGGGGGGGGG",
            "   gggggggggggggggFFFfGGGGGGGGGGGGGGGGGGfGG",
            "  ggggggggfggggggFFFFFfGGGGGFFGGGGGGGGGGGGGG",
            "  gggfgggggggggggggFFFGGGGGGGGGGGGGGGGGGGGG",
            " gggggggggggggggFFFFFFFGGGGGGGGGGGGGGGGfGG",
            " gggggggggfggggggggFfFGGGGGGFGGGGGfGGGGGGGG",
            "  gggggggfggggggggFfFFFGGGGGGGGGGGGGGGGGGGGG",
            "   gggfgggggggggggggFGFGGGGGGGGGGGGGGGGGfGGG",
            "   ggggggfgggggggggggFGFGGGGGGGGGGFFGGGGGGG",
            "  gggggfggggggfggggggFFFFFGGGGGGGGGGGGGGGGGG",
            "  ggggfgggggggggggggFGGGGGFFGGGGGGGGGGGGG",
            "   fggccCCbGggg cbBGFFggfGGGGGGGGGcCbBB ",
            "     gccccBGg  cCbBBgg  ggGG  GGGcCCbBBB ",
            "    ggccCcB    cCbbBg    gG    gGcCCbBBB ",
            "     gcCccCB ggcCbbBB           GcCbbbBB ",
            "      ccccCB  gcCbDbBg           cCbDbBB ",
            "      ccccCB   cCbbBBgg          cCbbBBB ",
            "       cCccbB cCbbBBg g       G cCbbbBB  ",
            "       ccccCbBCCbbBBg         GGcCBbBBB  ",
            "       cCccCbBCbbbBBGGG        GcCbpBBB  ",
            "       ccccCbBbbDbBBgGFG       cCbpBpB   ",
            "       ccccCcbBbbbBBGGGFG      cCBBBBB   ",
            "        cCccCbBbbDbBB gG      ccbBpBBB   ",
            "        ccccCbBbbbbBpB        ccbBBBBBg  ",
            "        ccCcCbBbbDDBpB  gg    cbbBpBBgg  ",
            "         ccccCbBBbbbBpBggg    cbbBpBBg   ",
            "         ccccccbBbbbBBBgg    ccCBpBBB    ",
            "          ccCcggbBDbbBpB    ccCbBpBBB    ",
            "           cccgccbBbbbBBB  cCbbbBpBB     ",
            "            ccccCcCbbDbbDbccbpbBBBBB     ",
            "            ccCcccCbbbbbDbbBbpBBBBBG     ",
            "             ccCccCbbDbbDbbBBpBBBGGGG    ",
            "              ccCcccCbbbbbDbbBBpBGGG     ",
            "              ccccCcCbbDbbDbbBBpBBBB     ",
            "               ccCcccCbbbbbDbbBBpBBBB    ",
            "                cccCccCbbbbbDbbBBpBBB    ",
            "                ccccccCbbgDbbbBBpBBB     ",
            "                ccccccCDbbgbDbbBBpBBB    ",
            "                 ccCcccCbbGbbbbbBBpBBB   ",
            "                 ccccCcCbbGbbDbbBBpBBB   ",
            "                 ccccccCbbbDbbbbBBpBBB   ",
            "                 ccCccCCbbbDbbbbBBBBBB   ",
            "                 cccccCCbbbDbbbbBBBBpB   ",
            "                  cccccCbbDbbbbDbBpBB    ",
            "                   cCccCCbbbDbbbbBpBB    ",
            "                  cccCccCCbbDbbbBBBBBB   ",
            "                  ccCccccCCbbDbBpBBpBB   ",
            "                  ccccCcCCCbbbbBBBBpBB   ",
            "                  ccccCccCCbDbbBBBpBBBB  ",
            "                  ccccCcCCbbbDBBpBBBBBB  ",
            "                  cccCcCCCbDbbBpBBpBBBB  ",
            "                 cccccccCCbbbbbBBBBppBB  ",
            "                 ccccccCbbDbbbDbBBBBBBB  ",
            "                 ccccCCbDbbbbDbbBBppBB   ",
            "                 cccCCbbbbbbbbbbBBBppB   ",
            "                 ccccCCbbbbDbbbbBBpBBBB  ",
            "                  cccCCbbbbbDbbbbpBBpBB  ",
            "                  ccCCbbbbbbDbbbBBpBBpB  ",
            "                   ccCbbDbbDbbbBBBBpBpB  ",
            "                   cccCbbDbbbbbbBpBpBB   ",
            "                  ccccCbbbbbDbbbBBBpB    ",
            "                  ccCccCbbbDbbbbbBBBB    ",
            "                 cccCccCbbbDbbbbBBpBBB   ",
            "                 ccccCcCbbbbbbDBBpBBBB   ",
            "                ccccCcCbbDDbbbbbBBpBBBB   ",
            "              ccCcCbbbbbbbbbbbDbBBpBBBBBB   ",
            "             ccCcCbbbbbbbbbbbDbBBpBBBpBBBB   ",
            
        ]; 
        
        
// transparent background
background(255, 255, 255, 0);

// draw image [
noStroke();
for (var y=drawing.length; y--;){
for (var x=drawing[y].length; x--;){
    if (drawing[y][x] !== ' '){
        fill(colors[drawing[y][x]]);
        rect(x*3, y*3, 3, 3);
    }
}}

// ]

// capture sprite
var tree1 = get(0, 0, 178, 301);

// ]
// Tree 2 [

colors = {
            p : color(87, 45, 1),
            B : color(112, 56, 0),
            D : color(110, 57, 3),
            b : color(128, 66, 0),
            C : color(135, 70, 0),
            c : color(150, 80, 0),
            g : color(26, 133, 7),
            G : color(16, 105, 0),
            f : color(35, 122, 17),
            F : color(34, 117, 17)
        };
drawing = [
            "           gggggg     ggggg    gg    ",
            "         gggggggggg  gggggggg  Ggg GG ",
            "       ggggggggggggFFFFgggggFGGGGGGgGG gGG ",
            "    gggggggggggggggggFGGGGGGGGGGGGGGGGGFGGGG ",
            "  ggggggggggfgggggggFFFFGGGGGGGGGGGGGGGGGGG",
            "  ggggggggggggggggggFFFGGGGFFGGGGGGGGGGFFGGG",
            "  gggggfgggggffgggggFFFFGGGGGGGGFGGGGGGGGGG",
            "   gggggggggggggggFFFfGGGGGGGGGGGGGGGGGGfGG",
            "  ggggggggfggggggFFFFFfGGGGGFFGGGGGGGGGGGGGG",
            "  gggfgggggggggggggFFFGGGGGGGGGGGGGGGGGGGGG",
            " gggggggggggggggFFFFFFFGGGGGGGGGGGGGGGGfGG",
            " gggggggggfggggggggFfFGGGGGGFGGGGGfGGGGGGGG",
            "  gggggggfggggggggFfFFFGGGGGGGGGGGGGGGGGGGGG",
            "   gggfgggggggggggggFGFGGGGGGGGGGGGGGGGGfGGG",
            "   ggggggfgggggggggggFGFGGGGGGGGGGFFGGGGGGG",
            "  gggggfggggggfggggggFFFFFGGGGGGGGGGGGGGGGGG",
            "  ggggfgggggggggggggFGGGGGFFGGGGGGGGGGGGG",
            "   fggccCCbGggg cbBGFFggfGGGGGGGGGcCbBB ",
            "     gccccBGg      cCbBBggggGG  GbbcCCbBBB ",
            "    ggccB          cCbbBg    gDDDD  gGcCC",
            "     gccCB         bggcCbbBBbbDD     GcCbb ",
            "      ccCB       bbBBb gcCbDbBg      cCbDb ",
            "      ccCB      bbBB      CcbDD     cCbbB ",
            "       ccbB    bBBBB       cCbbBBg cbbD ",
            "       ccCbB  bbBBg          bbcCBbBBB  ",
            "       ccCbB  bbBB             GcCbpBB  ",
            "        cCbBb DbBBgG           cCbpBpB   ",
            "        cCcbB bbBBGGGF          CBBBB   ",
            "        ccCbB  DbBB gG           BpBB   ",
            "         cCbB  bbBpB             BBBg  ",
            "         cCbBb DDBpB            bBpgg  ",
            "         ccCbBB bbBpBgG        bbBpg   ",
            "          cccbBb bBBBggG     ccCBpB   ",
            "          ccggbBDbbBpBgg    ccCbBB   ",
            "           cgccbBbbbBBB    cCbbBB     ",
            "            ccCcCbbDbbDbccbBbBBB       ",
            "            ccccCbbbbbDbbBbBBBBB      ",
            "             ccCccCbbDbbDbbBBpggG    ",
            "              cccccCbbbbbBBpBGGB    ",
            "              cccCcCbbDbbBBBBBBB     ",
            "               cccccCbbbbbBBBBBB    ",
            "               cccCccCbbDbpBBpB    ",
            "                cccccCbbbDBBBBBB    ",
            "                ccccccCDbDbbBpBBB    ",
            "                cccCccCbbbbbBpBBB   ",
            "                 ccccCcCbbbDbBBpBB   ",
            "                 cccccCbbbbbBBpBBB  ",
            "                 ccCcCCbDbbbpBBBBB   ",
            "                 cccccCCbbbbbBBBpB   ",
            "                  ccccCbbbDbbBBBB   ",
            "                 ccccCcCCbbbbbBBB    ",
            "                 ccccccCCDbbBBBBB   ",
            "                 ccgGcccCbbBpBpBB   ",
            "                  cCgGccCCCbBBBBBB   ",
            "                  ccgCccCCbBBBBBBB  ",
            "                  ccccccCDbBBBpBBBB  ",
            "                  ccccCCCbBBBBBBBBB ",
            "                 ccCcccCCbbBBBBBpBB",
            "                 ccCccCbbDbbBpBBBB  ",
            "                 cccCCbDbbbbBBBBBB   ",
            "                  ccCbbbDbbbBpBBB   ",
            "                  CcCCbbbbDbBBpBBB  ",
            "                  CcCCbbbbbbbBBBBB  ",
            "                  ccCbbbbDDbBpBBBB  ",
            "                   ccCbbDbbbBBBBBpB  ",
            "                   cccCbbDbbbBBBBBB  ",
            "                  cCccCbbbbbbBBBpBB   ",
            "                 ccccCcCbbbbbbBgBB    ",
            "                 cCccccCbbbbbBBGBBB   ",
            "                 ccccccCbbbDBBBBGBB   ",
            "                cCccCcCbbDbbbBBBBBBB   ",
            "              ccccCbbbbbbbbbbbDBBBBBBB   ",
            "             ccCcCbbbbbbbbbbbDbBBBBBBBB   ",
            
        ];            
        
// transparent background
background(0, 0);

// draw image [
noStroke();
for (var y=drawing.length; y--;){
for (var x=drawing[y].length; x--;){
    if (drawing[y][x] !== ' '){
        fill(colors[drawing[y][x]]);
        rect(x*3, y*3, 3, 3);
    }
}}

// ]

// capture sprite
var tree2 = get(0, 0, 178, 301);

// ]
// Tree 3 [

colors = {
            p : color(105, 55, 4),
            B : color(128, 64, 0),
            D : color(120, 62, 5),
            b : color(143, 72, 0),
            C : color(145, 79, 9),
            c : color(163, 90, 6),
            g : color(26, 133, 7),
            G : color(16, 105, 0),
            f : color(35, 122, 17),
            F : color(34, 117, 17)
        };
drawing = [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "             gggggg     ggggg    gg    ",
            "           gggggggggg  gggggggg  Ggg GG ",
            "         ggggggggggggFFFFgggggFGGGGGGgGG gGG ",
            "      gggggggggggggggggFGGGGGGGGGGGGGGGGGFGGGG ",
            "    ggggggggggfgggggggFFFFGGGGGGGGGGGGGGGGGGG",
            "    ggggggggggggggggggFFFGGGGFFGGGGGGGGGGFFGGG",
            "    gggggfgggggffgggggFFFFGGGGGGGGFGGGGGGGGGG",
            "     gggggggggggggggFFFfGGGGGGGGGGGGGGGGGGfGG",
            "    ggggggggfggggggFFFFFfGGGGGFFGGGGGGGGGGGGGG",
            "    gggfgggggggggggggFFFGGGGGGGGGGGGGGGGGGGGG",
            "   gggggggggggggggFFFFFFFGGGGGGGGGGGGGGGGfGG",
            "   gggggggggfggggggggFfFGGGGGGFGGGGGfGGGGGGGG",
            "    gggggggfggggggggFfFFFGGGGGGGGGGGGGGGGGGGGG",
            "     gggfgggggggggggggFGFGGGGGGGGGGGGGGGGGfGGG",
            "     ggggggfgggggggggggFGFGGGGGGGGGGFFGGGGGGG",
            "    gggggfggggggfggggggFFFFFGGGGGGGGGGGGGGGGGG",
            "    ggggfgggggggggggggFGGGGGFFGGGGGGGGGGGGG",
            "     fggccCCbGggg cbBGFFggfGGGGGGGGGcCbBB ",
            "       ccCCbG      cbbBGFFggfG cDB  CbbB ",
            "      ccbBGg      cCbBGF   CbB  bB CbbBB ",
            "      cbBGggg    cCbB     CbB   cBCbbBB ",
            "      ccbB       ccCbB   CbBB    cCbbB ",
            "      ccCbB       cCbBB  CbB      CbbB ",
            "       ccCbB     cCbBB  CbBB     CbbB ",
            "        ccbB   cCbbBB  cCbbB   ccCbbB ",
            "        cCcbB cCbBB   cCbbB   cCbbBB ",
            "         ccccCCbbbDbbbbbbbDbBpBBBBp",
            "          ccccCCbbbbbbDbbbbBBBBpBB",
            "            ccccCCbDbbbbbBBpBBBB",
            "              ccCCCbbbbbbbBpBB",
            "                ccCCCCbDbbBB   ",
            "                  ccCCbbbbbB",
            "                   cCCbbbbB",
            
            
            
        ];            
        
// transparent background
background(0, 0);

// draw image [
noStroke();
for (var y=drawing.length; y--;){
for (var x=drawing[y].length; x--;){
    if (drawing[y][x] !== ' '){
        fill(colors[drawing[y][x]]);
        rect(x*3, y*3, 3, 3);
    }
}}

// ]

// capture sprite
var tree3 = get(0, 0, 188, 294);

// ]
// Tree 4 [

colors = {
            p : color(87, 45, 1),
            B : color(112, 56, 0),
            D : color(110, 57, 3),
            b : color(128, 66, 0),
            C : color(135, 70, 0),
            c : color(150, 80, 0),
            g : color(26, 133, 7),
            G : color(16, 105, 0),
            f : color(35, 122, 17),
            F : color(34, 117, 17)
        };
drawing = [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "          gggg     gggg       ",
            "        gggggggg  ggggggGgg  ",
            "      ggggggggggFFFFggGGgGG gGG ",
            "   gggggggggggggFGGGGGGGGGGFGGGG ",
            " ggggggggggfggggFFFFGGGGGGGGGGGGGGG",
            " ggggggggggggggggggFFFGGGGFFGGGFFGGG",
            " gggggfgggggffgggggFFFFGGGGGGGGFGGGGG",
            "  gggggggggggggggFFFfGGGGGGGGGGGGGfGG",
            " ggggggggfggggggFFFFFfGGGGGFFGGGGGGGGG",
            " gggfgggggggggggggFFFGGGGGGGGGGGGGGGGG",
            "   gggggggggggggggFFFFFFFGGGGGGGGGGGGGGGG",
            "   gggggggggggggFfFGGGGGGFGGGGGfGGGGGGfGGG",
            "    gggggggfgggFfFFFGGGGGGGGGGGGGGGGGfGGGG",
            "     gggfggggggggFGFGGGGGGGGGGGGGGGGGfGGG",
            "      ggggggfggggggFGFGGGGGGGGGGFFGGGGGGG",
            "        ggfggggfgggFFFFFGGGGGGGGGGGGGGG",
            "          ggggggFGGGGGFFGGGGGGGGGGGGG",
            "           bbb  cbBGFFggfGGGGGGGG ",
            "           bbb    cCb   pp    pB                        ",
            "            bBB    Cb    pp  pp                        ",
            "             bBb    cCb  pB  pB                        ",
            "              BBB    cCbb bB  pB                        ",
            "               bBBB  cCbbBBppBpB                      ",
            "                bbbbb cCCbbBBppB                        ",
            "                  bbbbcCbbbBBBDp                         ",
            "                    bcCCbbbBBpp                          ",
            "                     cCCbCBBBDp                         ",
            "                     ccCbbBBpp                          ",
            "                     cCCbbbBpp                         ",
            "                      cCBbBBpp                         ",
            "                      cCbCBBpp                         ",
            "                      cCbbBBppp                         ",
            "                      cCbbBBppD                         ",
            "                     ccCCbbBBpp                         ",
            "                     ccCbbbBBBDp                         ",
            "                    ccCCbbbBBppp                         ",
            "                     cCCbCBBBDp                         ",
            "                     ccCbbBBppp                         ",
            "                     cCCbbbBpp                         ",
            "                      cCBbBBpp                         ",
            "                      cCbbBBpp                         ",
            "                     ccCbbDBpp                         ",
            "                    ccCCbbBBBpp                        ",
            "                    ccCCbBbBBppp                       ",
            "                     ccCbbbBDpDp                       ",
            "                     ccCbbbBpppp                       ",
            "                      cCbBbBpDp                        ",
            "                      cCbbBBppp                         ",
            "                     ccCbbBBBpp                         ",
            "                cC  ccCBbbBBBp                         ",
            "              ccCcccCCCCbbBBDpBpDp                     ",
            "             cCc CccCCCCbbBBppDpp pD                   ",
            "            cC   bBD   bDB        ",
            "          Cc   BB       bb      ",
        ];      
        
// transparent background
background(0, 0);

// draw image [
noStroke();
for (var y=drawing.length; y--;){
for (var x=drawing[y].length; x--;){
    if (drawing[y][x] !== ' '){
        fill(colors[drawing[y][x]]);
        rect(x*3, y*3, 3, 3);
    }
}}

// ]

// capture sprite
var tree4 = get(0, 0, 178, 301);

// ]
// Shroom [

    background(0, 0);
    var colors = {
        q : color(255, 0, 0),
        g : color(255, 255, 255),
        G : color(255, 237, 171),
        Q : color(252, 228, 143),
    
    };
        
    var drawing = [
        "             qqqgqq",
        "            gqqqqqqq",
        "           qqqqgqqqgq",
        "               QGG",
        "               QG",
        "               QG",
        "               QG",
        "               QG",
    ];
    
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                if(3 < 0){
                    scale(3, 1);    
                }
                rect(x - (drawing.length * 3) / 2 + col * 3, y + row * 3, 3, 3);
                
                
            }
        }
    }

    var shroom = get(0, 0, 67, 80);

// ]
// } Trees

// {
    // transparent background
    background(0, 0);

    // Ground
    fill(0, 180, 16);
    rect(0, 304, width, 10);
    fill(0, 166, 14);
    rect(0, 314, width, 18);
    fill(0, 135, 11);
    rect(0, 332, width, 10);
    fill(148, 109, 0);
    rect(0, 342, width, 77);
        
        
    image(tree1, 183, 35, 236, 371);
    image(tree4, -4, 35, 236, 375);
    image(tree2, 399, 35, 236, 375);
        
    pushMatrix();
    translate(-44, 6);
        
    pushMatrix();
    translate(261, 208);
    scale(-1, 1);
    sword(0, 0, 5, 3);
    popMatrix();
        
    Derron(200, 173, 5, "walking", 1, 2, true);
    
    popMatrix();
    
    zombie(310, 193, 5, 1);
        
    Survivor(10, 8, 5);
        
        
    var thumbNail = get(0, 0, 500, 400);
    
    background(0, 0);
// } Thumbnail

// {
    var cloudX = [];
    var cloudY = [];
    
    for(var i = 0; i < 5; i ++){
        cloudX.push(random(520, 800));
        cloudY.push(random(-15, 250));
    }
    
    background(0, 0);
    var cloudColors = {
        '1' : color(255),
        '2' : color(230),
        '3' : color(200),
        '4' : color(255, 0)
    };
    
    var cloudMap = [
                    '4444411444111444',
                    '4444111114111144',
                    '4442121121121111',
                    '4221211211121111',
                    '2222213331222111',
                    '4433334433344434',
    ];
    for(var i = 0; i < cloudMap.length; i++){
        for(var j = 0; j < cloudMap[i].length; j++){
            noStroke();
            fill(cloudColors[cloudMap[i][j]]);
            rect(j*5, i*5, 5, 5);
        }
    }
    
    var cloud = get(0, 0, 120, 70);
    
// } Cloud

// {

var rockX = [];
var rRock = [];
var rockNum = 10;

for(var i = 0; i < rockNum; i ++){
    rockX.push(random(200, 4632));  
    rRock.push(round(random(1, 2)));
}
    
    // Stone1 {
    background(0, 0);
    var drawing = [];
    var colors = {
        // red
        R : color(196, 0, 0),
        r : color(255, 0, 0),
        
        // brown:
        b : color(199, 93, 0),
        B : color(143, 67, 0),
        d : color(97, 45, 0),
        
        // gray:
        g : color(166, 166, 166),
        G : color(153, 153, 153),
        q : color(130, 130, 130),
        Q : color(133, 133, 133),
        e : color(140, 140, 140),
        // gold:
        o : color(255, 183, 0),
        
       
    };
        
    drawing = [

            "                 eee",
            "               eegGe",
            "               egGGqe",
            "               egGGqe",
            "              eegGGqe",
            "              egGGGGqe",
            "           QQQeGGGGGGe",
            "          QgGGeqqGGGGe",
            "         QgGGqqeqqqqqqe",
            "         Qeeeeeeeeeeeee",
            ];
    
    for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                rect(x - (drawing.length * 3) / 2 + col * 3, y + row * 3, 3, 3);
                
                
            }
        }
    }
    
    var stone1 = get(0, 0, 151, 80);
    // }

    // Stone2 {
    background(0, 0);
        var drawing = [];
        var colors = {
        // red
        R : color(196, 0, 0),
        r : color(255, 0, 0),
        
        // brown:
        b : color(199, 93, 0),
        B : color(143, 67, 0),
        d : color(97, 45, 0),
        
        // gray:
        g : color(166, 166, 166),
        G : color(153, 153, 153),
        q : color(130, 130, 130),
        Q : color(133, 133, 133),
        e : color(140, 140, 140),
        // gold:
        o : color(255, 183, 0),
        
       
    };
    
        drawing = [

            "        ee        ee",
            "       eGgGe     eegGe",
            "       egGGGe  eegGGGe",
            "       egGGGqeeggGGGe",
            "      qgGGGGGqeqGGGe",
            "      qgGGGGGqeqqGe",
            "      qqGGGGGGGeee",
            "      qGGGGeeeeee",
            "       qeeeeeee",
            ];
            
        for(var row = 0; row < drawing.length; row++) {
        
        for(var col = 0; col < drawing[row].length; col++) {
            
            var character = drawing[row][col];
            
            if(character !== " ") {
                noStroke();
                fill(colors[character]);
                rect(x - (drawing.length * 3) / 2 + col * 3, y + row * 3, 3, 3);
                
                
            }
        }
    }
    
    var stone2 = get(0, 0, 140, 100);
    // }

    
// } Stone

// {
    background(0, 0);
    pushMatrix();
    fill(145, 145, 145, 100);
    rect(0, 0, 50, 50);
    rotate(-45);
    club(12, 15, 2);
    popMatrix();   
    
    var rClub = get(0, 0, 50, 50);
// } Rotated Club

// { 
    
    background(0, 0);
    rockGod(115, 15, 4, 0);
    
    var rockGod1 = get(0, 0, 110, 235);
    
    
    background(0, 0);
    rockGod(115, 15, 4, 1);
    
    var rockGod2 = get(0, 0, 110, 235);

// } RockGod 

}

/**** DRAW FUNCTION ****\                                                  **/
{
draw = function() {
    cursor("none");
    rectMode(LEFT);
    
    // SKY {
                    var a = ew/2; // X radius
                    var b = eh/2; // Y radius
                    var Sx = ex + a*cos(t);
                    var Sy = ey + b*sin(t);
        
                    t = t + dt;
                    bright += 0.2;
                    
                    // dt = 0.05;
                    dt = 0.2;
                    
                    if(t > 7 && !sun){
                        t = -192;
                        sun = true;
                        bright = 0;
                        if(scene === 'game'){
                            dayCount ++;
                        }
                    }
                    
                    if(t > 7 && sun){
                        t = -192;
                        sun = false; 
                        bright = 0;
                    }
        
                    
                    if(sun){
                        background(130, 199, 255);
                        
                        for(var w = 140; w > -16; w += -1){
                            rectMode(LEFT);
                            fill(178, 229, 255, w * 2);
                            rect(0, w + 187, 600, 2);
                            fill(178, 229, 255, 100);
                            rect(0, 329, 692, 75);
                        }
                        
                        for(var i = 135; i > 10; i -= 1.2){
                            fill(255, 255, 168, 10);
                            ellipse(Sx, Sy, i, i);    
                        }
                    }
                    if(!sun){
                        background(47, 52, 105); 
                        strokeWeight(1.5);
                        noStroke();
                        fill(255, 255, 255);
                        for(var i = 0; i < 200; i ++){
                            ellipse(StarX[i], StarY[i], StarSize[i], StarSize[i]);
                        } 
                        noStroke();
                        
                        // Moon
                        {
                        fill(128, 128, 128);
                        ellipse(Sx, Sy, 100, 100);
                        fill(0, 0, 0);
                        ellipse(Sx + -31, Sy + 0, 10, 10);
                        ellipse(Sx + 30, Sy + -18, 10, 10);
                        ellipse(Sx + 12, Sy + 30, 12, 12);
                        ellipse(Sx + -18, Sy + -28, 12, 12);
                        ellipse(Sx + -18, Sy + 20, 5, 5);
                        ellipse(Sx + 3, Sy + -7, 10, 10);
                        }

                        for(var i = 135; i > 10; i -= 1.2){
                            noStroke();
                            fill(255, 255, 255, 5);
                            ellipse(Sx, Sy, i, i);    
                        }
                        noStroke();
                    }
                    
                // }
    
    // Scenes 
    switch(scene){
        
        case 'cozy codes':
            {
                rectMode(LEFT);
                background(0, 174, 255);
                
                // Drawing
                {
                    noStroke();
                    
                    for(var y = 116; y < 200; y += 16){
                        fill(255, 204, 0, 40);
                        rect(0, y, 503, 200 - y);
                    }
                    
                    fill(53, 150, 24);
                    rect(-2, 200, 510, 280);
                    
                    fill(44, 138, 15);
                    bezier(0, 200, 20, 180, 50, 200, 55, 201);
                    translate(204, 0);
                    bezier(116, 202, 99, 166, 50, 200, 59, 201);
                    bezier(191, 200, 156, 180, 50, 200, 132, 201);
                    resetMatrix();
                    
                    fill(255, 255, 255, 120);
                    
                    for(var i = 0; i < 48; i ++){
                        ellipse(smkX[i], smkY[i], smokeSize[i], smokeSize[i]);
                        
                        smkY[i] += -1;
                        
                        if(smkY[i] < 0){
                            smkY[i] = random(68, 119);
                            smkX[i] = random(78, 102);
                            smokeSize[i] = random(5, 15);
                        }
                    }
                    
                    translate(-50, -197);
                    // House
                    {
                    noStroke();
                    fill(107, 84, 39);
                    quad(213, 350, 125, 380, 315, 396, 256, 346);
                    
                    fill(140, 82, 2);
                    quad(80, 394, 80, 500, 200, 510, 200, 380);
                    fill(161, 94, 0);
                    quad(292, 391, 291, 501, 200, 510, 200, 395);
                    triangle(200, 397, 293, 392, 249, 354);
                    fill(163, 141, 96);
                    quad(132, 345, 59, 407, 202, 408, 255, 346);
                    fill(0, 0, 0, 60);
                    quad(140, 349, 111, 373, 131, 373, 131, 372);
                    fill(153, 143, 122);
                    quad(139, 312, 139, 373, 167, 346, 167, 312);
                    fill(135, 130, 119);
                    quad(118, 312, 118, 373, 140, 373, 140, 312);
                    fill(0, 0, 0, 60);
                    quad(140, 373, 111, 373, 63, 407, 98, 408);
                    quad(200, 408, 81, 408, 80, 420, 200, 421);
                    quad(292, 391, 292, 412, 250, 375, 250, 355);
                    quad(200, 510, 81, 500, -23, 506, 87, 518);
                    
                    
                    fill(227, 176, 7);
                    quad(270, 433, 224, 436, 224, 507, 260, 503);
                    fill(227, 176, 7);
                    quad(95, 433, 132, 434, 132, 475, 95, 473);
                    fill(112, 63, 24);
                    quad(270, 502, 258, 503, 258, 434, 270, 433);
                    quad(95, 433, 102, 433, 102, 473, 95, 473);
                    quad(100, 469, 133, 471, 134, 475, 96, 473);
                    
                    fill(227, 176, 7, 80);
                    quad(84, 510, 60, 507, 87, 505, 115, 507);
                    quad(318, 507, 282, 513, 224, 508, 260, 503);
                    
                    stroke(0, 0, 0);
                    strokeWeight(0.3);
                    line(89, 408, 89, 500);
                    line(96, 408, 96, 500);
                    line(103, 408, 103, 433);
                    line(103, 473, 103, 501);
                    line(110, 408, 110, 433);
                    line(110, 473, 110, 501);
                    line(117, 408, 117, 433);
                    line(117, 473, 117, 501);
                    strokeWeight(0.33);
                    line(124, 408, 124, 433);
                    line(124, 473, 124, 503);
                    line(131, 408, 131, 433);
                    line(131, 473, 131, 504);
                    strokeWeight(0.36);
                    line(138, 408, 138, 505);
                    line(145, 408, 145, 505);
                    line(152, 408, 152, 506);
                    line(159, 408, 159, 506);
                    strokeWeight(0.39);
                    line(166, 408, 166, 507);
                    line(173, 409, 173, 507);
                    line(180, 409, 180, 507);
                    line(187, 408, 187, 508);
                    line(194, 408, 194, 509);
                    
                    
                    strokeWeight(0.39);
                    line(207, 403, 207, 509);
                    line(214, 395, 214, 508);
                    line(221, 386, 221, 507);
                    line(228, 380, 228, 435);
                    line(235, 369, 235, 434);
                    line(242, 362, 242, 434);
                    line(249, 354, 249, 434);
                    line(256, 360, 256, 434);
                    line(263, 367, 263, 434);
                    line(270, 371, 270, 503);
                    line(277, 377, 277, 502);
                    line(284, 383, 284, 501);
                    }
                    resetMatrix();
                    
                    noStroke();
                
                }
                
                fill(255, 255, 255, FadeIn);
                rect(-1, -1, 501, 501);
                
                
                FadeIn -= 1;
                
                if(FadeIn < 5){
                    fill(0, 0, 0);
                    textAlign(CENTER);
                    textSize(53);
                    text("𝓒𝓸𝔃𝔂 𝓒𝓸𝓭𝓮𝓼", txtX, 338);    
                    textSize(28);
                    text("𝓟𝓻𝓮𝓼𝓮𝓷𝓽𝓼:", txtX, 380);
                    if(txtX > 250){
                        txtX += -8;    
                    }
                    
                    LogoTimer += 0.01666;
                    
                    if(LogoTimer > 5){
                        scene = 'menu';    
                    }
                
                }
                
                rectMode(CENTER);
            }
        break;
        
        case 'menu':
            {
                // Scenery
                {
                // Ground
                fill(0, 180, 16);
                rect(0, 304, width, 10);
                fill(0, 166, 14);
                rect(0, 314, width, 18);
                fill(0, 135, 11);
                rect(0, 332, width, 10);
                fill(148, 109, 0);
                rect(0, 342, width, 77);
                
                // Trees
                image(tree1, -18, 88);
                image(tree2, 281, 88);
                image(tree4, 158, 88);
                image(tree3, 415, 88);
                }
                
                Button(250, 200, "Begin", 25, 'game', "rect", 120, 40, color(230, 230, 230, 80));
                Button(250, 265, "How", 25, 'how', "rect", 120, 40, color(230, 230, 230, 80));
                Button(250, 335, "Options", 25, 'options', "rect", 120, 40, color(230, 230, 230, 80));
                Button(30, 370, "Credits", 14, 'credits', "ellipse", 50, 50, color(230, 230, 230, 80));
                
                Survivor(5, 15, 5);
                
                pushMatrix();
                fill(255, 217, 0);
                textSize(greetingSize);
                translate(384, 76);
                rotate(-40);
                text(greeting[rGreeting], 0, 0, 100, 100);
                popMatrix();
                
                greetingSize += greetingSizeP;
                
                if(greetingSize > 19){
                    greetingSizeP = -0.1;    
                }else if(greetingSize < 15){
                    greetingSizeP = 0.1; 
                }
                
                textSize(17);
                fill(255, 255, 255);
                text("Subscribe", 250, 385);
                if(mouseX > 210 && mouseX < 290 && mouseY > 375){
                    stroke(255, 255, 255);
                    line(210, 392, 290, 392);
                    if(click){
                        println("Would you like to subscribe? I would love that! Learn more here: https://www.khanacademy.org/computer-programming/epronys-sub-page/6228165831737344");    
                    }
                }
                
                textSize(10);
                fill(255, 255, 255);
                text("@Cozy Codes   v.1.0.2", 446, 393);
                
                if(keys[222]){
                    thumbnail = true;    
                }
                
                if(thumbnail){
                    background(47, 52, 105); 
                    strokeWeight(1.5);
                    noStroke();
                    fill(255, 255, 255);
                    for(var i = 0; i < 200; i ++){
                        ellipse(StarX[i], StarY[i], StarSize[i], StarSize[i]);
                    } 
                    
                    image(thumbNail, 0, 0, 500, 400);
                    
                    
                    furnace(30, 163, 5);
                    fire(18, 273, 5, 0);
                    
                    image(stone1, 373, 275, 270 / 1.3, 165 / 1.3);
                    
                }
                
                // Difficulty
                {
                    if(Settings.difficulty === 'Normal'){
                        Zombie.quantity = 5;
                        Zombie.damage = 2;
                        Zombie.health = 10;
                        
                        Troll.quantity = 2;
                        Troll.damage = 3;
                        Troll.health = 25;
                        
                        TreeGod.health = 50;
                        TreeGod.damage = 1;
                        
                        RockGod.health = 80;
                        RockGod.damage = 5;
                    }else if(Settings.difficulty === 'Hard'){
                        Zombie.quantity = 8;
                        Zombie.damage = 2;
                        Zombie.health = 18;
                        
                        Troll.quantity = 4;
                        Troll.damage = 4;
                        Troll.health = 30;
                        
                        TreeGod.health = 70;
                        TreeGod.damage = 2;
                        
                        RockGod.health = 100;
                        RockGod.damage = 5;
                    }else if(Settings.difficulty === 'Easy'){
                        Zombie.quantity = 3;
                        Zombie.damage = 1;
                        Zombie.health = 5;
                        
                        Troll.quantity = 1;
                        Troll.damage = 2;
                        Troll.health = 20;
                        
                        TreeGod.health = 40;
                        TreeGod.damage = 0.5;
                        
                        RockGod.health = 60;
                        RockGod.damage = 3;
                    }
                }
                
                winScroll = 0;
                
                
            }
        break;
        
        case 'how':
            {
      
                // Ground
                fill(0, 180, 16);
                rect(0, 304, width, 10);
                fill(0, 166, 14);
                rect(0, 314, width, 18);
                fill(0, 135, 11);
                rect(0, 332, width, 10);
                fill(148, 109, 0);
                rect(0, 342, width, 77);
                
                // Trees
                image(tree1, -18, 88);
                image(tree2, 281, 88);
                image(tree4, 158, 88);
                image(tree3, 415, 88);
                
                rectMode(CENTER);
                fill(255, 255, 255, 200);
                rect(250, 173, 522, 332, 10);
                rectMode(LEFT);
                
                textSize(40);
                fill(0, 0, 0);
                text("Help/Story", 250, 35);
                
                textSize(16);
                fill(0, 0, 0);
                text("Gameplay:\nS and D to move left and right, click on objects to craft with them, and click to swing weapons, space bar to chop down trees, Q to pick up rocks. P to drink potions. Fruits will be picked up automatically. If you break a rock with a sword, you can harvest iron from it. If extra help is needed, check the info box in your inventory.\n\nObjective/Story:\nAfter crashing your magic chariot in the middle of the forest, you're stranded! To escape, you must repair your chariot. 4 pieces are needed. Two can be crafted, two have been stolen by the tree and rock gods. Destroy the gods, repair you chariot, and get home!", 10, -10, 485, 400);
                
                Button(430, 370, "Back", 25, 'menu', "rect", 122, 42, color(230, 230, 230, 80));
            }
        break;
        
        case 'game':
            {
                if(repaired){
                    
                    translate(random(-5, 5), random(-5, 5));   
                    
                }
                
                // World
                {
                    
                    for(var i = 0; i < 5; i ++){
                        image(cloud, cloudX[i], cloudY[i]);
                        
                        cloudX[i] += -0.5;
                        
                        if(cloudX[i] < -100){
                            cloudX[i] = random(520, 700);   
                            cloudY[i] = random(20, 300);   
                        }
                    }
                    
                    for(var i = 0; i < 3; i ++){
                        smoke(-46 + player.x + smokeX[i], 287 + smokeY[i], 4, smokeI[i]);
                        
                        SIndex += 0.01666;
                    
                        if(SIndex > 0.5){
                            smokeI[i] ++; 
                            SIndex = 0;
                        }
                        
                        smokeY[i] += -0.8;
                        
                        if(smokeY[i] < -100){
                            smokeY[i] = 0; 
                            smokeI[i] = 0;
                            smokeX[i] = random(0, 100);
                        }
                    }
                    
                    
                    // Ground
                    fill(0, 180, 16);
                    rect(0, 304, width, 10);
                    fill(0, 166, 14);
                    rect(0, 314, width, 18);
                    fill(0, 135, 11);
                    rect(0, 332, width, 10);
                    fill(148, 109, 0);
                    rect(0, 342, width, 77);
                    
                    
                    pushMatrix();
                    
            
                    translate(player.x, 0);
                    
                    // Trees
                    {
                    for(var i = 0; i < treeNum; i ++){
                        if(treeDrawn[i]){
                        if(rTree[i] === 0){
                            image(tree1, treeX[i], 88);  
                        }else if(rTree[i] === 1){
                            image(tree2, treeX[i], 88);  
                        }else if(rTree[i] === 2){
                            image(tree3, treeX[i], 88);  
                        }else if(rTree[i] === 3){
                            image(tree4, treeX[i], 88);  
                        }else if(rTree[i] === 4){
                            image(tree1, treeX[i], 88);  
                        }else if(rTree[i] === 5){
                            image(tree2, treeX[i], 88);  
                        }else if(rTree[i] === 6){
                            image(tree3, treeX[i], 88);  
                        }else if(rTree[i] === 7){
                            image(tree4, treeX[i], 88);  
                        }else if(rTree[i] === 8){
                            image(tree1, treeX[i], 88);  
                        }else if(rTree[i] === 9){
                            image(tree2, treeX[i], 88);  
                        }else if(rTree[i] === 10){
                            image(tree3, treeX[i], 88);  
                        }else if(rTree[i] === 11){
                            image(tree4, treeX[i], 88);  
                        }else if(rTree[i] === 12){
                            image(tree2, treeX[i], 88);  
                        }else if(rTree[i] === 13){
                            image(tree3, treeX[i], 88);  
                        }else if(rTree[i] === 14){
                            image(tree4, treeX[i], 88);  
                        }else if(rTree[i] === 15){
                            image(tree2, treeX[i], 88);  
                        }else if(rTree[i] === 16){
                            image(tree3, treeX[i], 88); 
                        }else if(rTree[i] === 17){
                            image(tree4, treeX[i], 88);  
                        }else if(rTree[i] === 18){
                            image(shroom, treeX[i] + 30, 283);
                        }
                        }
                        
                        
                        if(treeX[i] + player.x < 230 && treeX[i] + player.x > 110 && quickKey[32] && treeDrawn[i]){
                            if(player.potion === 'Plenty Brew'){
                                if(rTree[i] === 18){
                                    inventory.itemQuantity[5] += round(random(1, 2));
                                }else if(rTree[i] <= 17){
                                    inventory.itemQuantity[0] += round(random(5, 20));
                                    inventory.itemQuantity[1] += round(random(10, 20));
                                    
                                }
                            }else{
                                if(rTree[i] === 18){
                                    inventory.itemQuantity[5] ++;
                                }else{
                                    inventory.itemQuantity[0] += round(random(5, 15));
                                    inventory.itemQuantity[1] += round(random(5, 15));
                                }
                            }
                            
                            treeDrawn[i] = false;
                            treeX[i] = random(190 * i, 190 * i + 180);
                            rTree[i] = round(random(0, 18));
                        
                        }
                        
                        
                    }
                    regrowT += 0.01666;
                    
                    if(regrowT >= growthLength){
                        treeDrawn[treeRegrow[0]] = true; 
                        treeDrawn[treeRegrow[1]] = true; 
                        treeDrawn[treeRegrow[2]] = true;
                        treeRegrow = [round(random(0, treeNum)), round(random(0, treeNum)), round(random(0, treeNum))];
                        regrowT = 0;
                    }
                    
                    }
                    
                    // Rock
                    for(var i = 0; i < rockNum; i ++){
                        if(rRock[i] === 1){
                            image(stone1, rockX[i], 285); 
                        }
                        if(rRock[i] === 2){
                            image(stone2, rockX[i], 288); 
                        }
                        
                        if(player.x + rockX[i] + 20 > 205 && player.x + rockX[i] - 20 < 262 && keys[81]){
                                rockX[i] = random(200, 4632);
                                rRock[i] = round(random(1, 2));
                                
                                if(player.potion === 'Plenty Brew'){
                                inventory.itemQuantity[3] += round(random(2, 6));
                                }else{
                                inventory.itemQuantity[3] += round(random(2, 4));    
                                }
                        }
                        
                        if(player.x + rockX[i] + 20 > 205 && player.x + rockX[i] - 20 < 262 && click && player.sword){
                                rockX[i] = random(200, 4632);
                                rRock[i] = round(random(1, 2));
                                if(player.potion === 'Plenty Brew'){
                                    inventory.itemQuantity[3] += round(random(3, 7));
                                    inventory.itemQuantity[4] += round(random(2, 4));
                                }else{
                                inventory.itemQuantity[3] += round(random(2, 6));
                                inventory.itemQuantity[4] += round(random(1, 3));
                                }
                        }
                    }
                    
                    // Hill
                    {
                    fill(0, 180, 16);
                    bezier(4842, 307, 4908, 71, 5270, -15, 5200, 305); 
                    fill(0, 166, 14);
                    bezier(4865, 315, 4912, 80, 5309, 68, 5200, 313); 
                    fill(0, 135, 11);
                    bezier(4925, 333, 4980, 80, 5463, 68, 5200, 338); 
                    
                    }
                
                    // Items [
                        
                        ruin(-19, 250, 4);
                        
                    // ]
                    
                    // Fruit
                    {
                        for(var i = 0; i < fruitNum; i ++){
                            fruit(fruitX[i], 278, 3, rFruit[i]); 
                            
                            if(player.x + fruitX[i] + 20 > 250 && player.x + fruitX[i] - 20 < 250){
                                fruitX[i] = random(200, 4632);
                                rFruit[i] = round(random(0, 4));
                                inventory.itemQuantity[2] ++;
                            }
                        }
                    }
                    
                    dt = Settings.dayLength;
                    
                    popMatrix();
                    
                
                }
                
                // v.1.1
                {
                    if(Settings.nextV){
                        
                        // Bird (functional) {
                        if(birdD === 0){
                            bird(birdX + player.x, birdY, 2);  
                            
                            birdX += -4.5;
                        }else{
                            pushMatrix();
                            translate(birdX + player.x, birdY);
                            scale(-1, 1);
                            bird(0, 0, 2);  
                            popMatrix();
                            
                            birdX += 4.5;    
                        }
                        
                        if(birdX > 5280){
                            birdY = random(30, 80);
                            birdX = random(200, 4632); 
                            birdD = round(random(0, 1));
                        }
                        if(birdX < -280){
                            birdY = random(30, 80);
                            birdX = random(200, 4632);    
                            birdD = round(random(0, 1));
                        }
                        // }
                        
                        
                    }
                }
                
                // Placeables 
                {
                    pushMatrix();
                    translate(player.x, 0);
                    
                    if(item.furnace){
                    smoke(FurnaceX + 12, smokeY[0] + 178, 3, smokeI[0]);
                    furnace(FurnaceX, 224, 3);
                    fire(FurnaceX - 6, 290, 3, fireIndex, 0);
                    }
                    
                    if(item.anvil){
                        AnvilX = AnvilX;
                        anvil(293 + AnvilX, 268, 3);
                    }
                    
                    if(item.hovel){
                        noStroke();
                        fill(94, 50, 0);
                        rect(HovelX + 290, 241, 53, 31);
                        
                        if(HovelX + player.x < -32 && HovelX + player.x > -100){
                            dt = 0.2;  
                            player.inHovel = true;
                        }else{
                            player.inHovel = false;   
                        }
                    }
                    
                    popMatrix();
                }
                
                // Player
                {
                    if(player.living){
                    
                    // Player sprite animation
                    {
                        player.indexT += 0.01666;
                        
                        if(player.indexT > player.frameSpeed){
                            player.index ++; 
                            player.indexT = 0;
                        }
                        
                        if(player.index > player.frameCount){
                            player.index = 0;    
                        }
                    }
                
                    pushMatrix();
                    translate(250, player.y);
                    scale(player.direction, 1);
                    
                    
                    // Controls
                    {
                        if(!player.fight){
                    if(keys[68] && player.x > -4582){
                        player.direction = 1; 
                        
                        player.action = "walking";
                        player.frameCount = 7;
                        player.frameSpeed = 0.1;
                        
                        player.x += player.speed;
                        m += -player.speed / 6686;
                    }else if(keys[65] && player.x < 200){
                        player.direction = -1;  
                        
                        player.action = "walking";
                        player.frameCount = 7;
                        player.frameSpeed = 0.1;
                        
                        player.x += -player.speed;
                        m += player.speed / 6686;
                        
                        
                        
                    }else{
                        player.action = "still";   
                        player.frameCount = 1;
                        player.frameSpeed = 0.6;
                        
                    }
                    
                    
                    
                    if(quickKey[80] && inventory.heldItem !== 'Spooky Script' && inventory.heldItem !== 'Odd Pearl'){
                        player.potion = inventory.heldItem; 
                        inventory.heldItem = '';
                        
                        if(Settings.sound){
                            playSound(getSound("rpg/water-slosh"));
                        }
                    }
                        }
                    
                    
                    }
                    
                    
                    
                    // Player and weapon Draw
                    {
                    
                    scale(-1, 1);
                    
                    if(player.sword){
                        sword(-33, 30, 3, weapon.index);
                    }
                    
                    scale(-1, 1);
                    Derron(-10, 10, 3, player.action, player.index, 2, player.sword);
                    popMatrix();
                    
                    weapon.indexT += weapon.indexTP;
                    
                    if(weapon.swing){
                        weapon.indexTP = 0.01666;    
                    }
                    
                    if(weapon.indexT > 0.049){
                        weapon.index ++;
                        weapon.indexT = 0;
                    }
                    
                    if(click && !inventory.open && !player.fight){
                        weapon.swing = true;
                        if(Settings.sound && player.sword){
                        playSound(getSound("rpg/battle-swing"));
                        }
                    }else if(player.hit && !inventory.open && player.fight){
                        weapon.swing = true;
                        if(Settings.sound && player.sword && player.equipped === 'sword'){
                        playSound(getSound("rpg/battle-swing"));
                        }
                    }
                    
                    if(weapon.index > 10){
                        weapon.index = 0;
                        weapon.indexTP = 0;
                        weapon.swing = false;
                    }
                    }
    
                    }
                
                }
                
                if(item.hovel){
                    HovelX = HovelX;
                    hovel(293 + HovelX + player.x, 211, 3);
                }
                
                // Enemy
                {
                    noStroke();
                    if(TreeGod.live){
                        treeGod(TreeGod.x + player.x, 120, 4, TreeGod.index);
                        
                        if(TreeGod.x + player.x > 250){
                            TreeGod.x += -TreeGod.speed;    
                        }
                        if(TreeGod.x + player.x < 250){
                            TreeGod.x += TreeGod.speed;    
                        }
                        
                        if(TreeGod.x + player.x < 300 && TreeGod.x + player.x > 200){
                            player.fight = true;
                            fight.name = 'Tree God';
                        }
                        
                        if(TreeGod.x + player.x > 600){
                            pushMatrix();
                            translate(255, 0);
                            fill(232, 232, 232);
                            ellipse(190, 200, 70, 70);
                            triangle(200, 170, 200, 230, 245, 200);
                            treeGod(188, 174, 1, TreeGod.index);
                            popMatrix();
                        }
                        if(TreeGod.x + player.x < -120){
                            pushMatrix();
                            translate(-135, 0);
                            fill(232, 232, 232);
                            ellipse(190, 200, 70, 70);
                            triangle(190, 170, 190, 230, 136, 200);
                            treeGod(188, 174, 1, TreeGod.index);
                            popMatrix();
                        }
                    }
                    
                    // Tree God sprite Index {
                        TreeGod.indexT += 0.01666;
                        
                        if(TreeGod.indexT > TreeGod.indexS){
                            TreeGod.index ++;
                            TreeGod.indexT = 0;
                        }
                        
                        if(TreeGod.index >= 3){
                            TreeGod.index = 0;    
                        }
                    // }
                    
                    if(RockGod.live){
                        pushMatrix();
                        translate(RockGod.x + player.x, 110);
                        scale(RockGod.direction, 1);
                        if(RockGod.index === 0){
                            image(rockGod1, -60, -20);
                        }else if(RockGod.index === 1){
                            image(rockGod2, -60, -20); 
                        }
                        popMatrix();
                        
                        if(RockGod.x + player.x > 250){
                            RockGod.x += -RockGod.speed; 
                            RockGod.direction = 1;
                        }
                        if(RockGod.x + player.x < 250){
                            RockGod.x += RockGod.speed;  
                            RockGod.direction = -1;
                        }
                        
                        if(RockGod.x + player.x < 300 && RockGod.x + player.x > 200){
                            player.fight = true;
                            fight.name = 'Rock God';
                        }
                        
                        if(RockGod.x + player.x > 600){
                            pushMatrix();
                            translate(255, 0);
                            fill(232, 232, 232);
                            ellipse(190, 200, 70, 70);
                            triangle(200, 170, 200, 230, 245, 200);
                            rockGod(188 + 15, 174, 1, RockGod.index);
                            popMatrix();
                        }
                        if(RockGod.x + player.x < -120){
                            pushMatrix();
                            translate(-135, 0);
                            fill(232, 232, 232);
                            ellipse(190, 200, 70, 70);
                            triangle(190, 170, 190, 230, 136, 200);
                            pushMatrix();
                            translate(175, 174);
                            scale(-1, 1);
                            rockGod(0, 0, 1, RockGod.index);
                            popMatrix();
                            popMatrix();
                        }
                    }
                    
                    // Rock God sprite Index {
                        RockGod.indexT += 0.01666;
                        
                        if(RockGod.indexT > RockGod.indexS){
                            RockGod.index ++;
                            RockGod.indexT = 0;
                        }
                        
                        if(RockGod.index >= 2){
                            RockGod.index = 0;    
                        }
                    // }
                    
                    if(!sun){
                        // Zombie Spawn
                        {
                        for(var i = 0; i < Zombie.quantity; i ++){
                            Zombie.x.push(random(200, 4632));
                            Zombie.alive.push(true);
                            Zombie.randomD.push(round(random(0, 1)));
                            
                            if(Zombie.randomD[i] === 0 && Zombie.alive[i]){
                                if(Zombie.alive[i]){
                            zombie(Zombie.x[i] + player.x, 243, 3, Zombie.index);  
                                }
                                Zombie.x[i] += -Zombie.speed;
                            }
                            
                            if(Zombie.randomD[i] === 1){
                                pushMatrix();
                                translate(Zombie.x[i] + player.x, 243);
                                scale(-1, 1);
                                if(Zombie.alive[i]){
                                zombie(0, 0, 3, Zombie.index);  
                                }
                                
                                popMatrix();
                                Zombie.x[i] += Zombie.speed;
                            }
                            
                            if(Zombie.x[i] + player.x < 300 && Zombie.x[i] + player.x > 200 && !player.fight && player.living && Zombie.alive[i] && !player.inHovel){
                                player.fight = true;
                                Zombie.fightId = i;
                                fight.name = 'Zombie';
                            }
                            
                            if(Zombie.x[i] < 0){
                                Zombie.randomD[i] = 1;    
                            }
                            
                            if(Zombie.x[i] > 4900){
                                Zombie.randomD[i] = 0;    
                            }
                        }
                        
                        Zombie.indexT += 0.01666;
                        
                        if(Zombie.indexT > Zombie.indexSpeed){
                            Zombie.index ++;
                            Zombie.indexT = 0;
                        }
                        
                        if(Zombie.index >= 2){
                            Zombie.index = 0;    
                        }
                        }
                        
                        // Troll Spawn
                        {
                        for(var i = 0; i < Troll.quantity; i ++){
                            Troll.x.push(random(200, 4632));
                            Troll.randomD.push(round(random(0, 1)));
                            
                            if(Troll.randomD[i] === 0){
                            troll(Troll.x[i] + player.x, 180, 3, Troll.index);  
                            Troll.x[i] += -Troll.speed;
                            }
                            
                            if(Troll.randomD[i] === 1){
                                pushMatrix();
                                translate(Troll.x[i] + player.x, 180);
                                scale(-1, 1);
                                troll(0, 0, 3, Troll.index);  
                                
                                popMatrix();
                                Troll.x[i] += Troll.speed;
                            }
                            
                            if(Troll.x[i] + player.x < 300 && Troll.x[i] + player.x > 200 && !player.fight && player.living && !player.inHovel){
                                player.fight = true;
                                fight.name = 'Troll';
                            }
                            
                            if(Troll.x[i] < 80){
                                Troll.randomD[i] = 1;    
                            }
                            
                            if(Troll.x[i] > 4800){
                                Troll.randomD[i] = 0;    
                            }
                        }
                        
                        Troll.indexT += 0.01666;
                        
                        if(Troll.indexT > Troll.indexSpeed){
                            Troll.index ++;
                            Troll.indexT = 0;
                        }
                        
                        if(Troll.index >= 2){
                            Troll.index = 0;    
                        }
                        }
                        
                        enemyRespawn += 0.01666;
                        
                        if(enemyRespawn > 100){
                            Zombie.x = [];
                            Zombie.alive = [];
                            Zombie.randomD = [];
                              
                            Troll.x = [];
                            Troll.alive = [];
                            Troll.randomD = [];
                            
                            enemyRespawn = 0;
                              
                        }
                        
                    }
                    if(sun){
                        
                        Zombie.x = [];
                            
                        Zombie.fightId = -1;
                        Zombie.attackX = 250;
                        Zombie.attackP = 1;
                            
                        Zombie.direction = 1;
                        Zombie.randomD = [];
                            
                        Zombie.alive = [];
                        
                        Zombie.speed = 1;
                            
                        Troll.x = [];
                            
                        Troll.fightId = -1;
                        Troll.attackX = 250;
                            
                        Troll.direction = 1;
                        Troll.randomD = [];
                            
                        Troll.alive = [];
                        
                        Troll.speed = 0.8;
                    
                    }
                    
                    if(player.fight){
                        Zombie.speed = 0;
                        Troll.speed = 0;
                        Zombie.index = 0;
                        Troll.index = 0;
                        player.hungerT = 3;
                        
                        fill(0, 0, 0);
                        rect(0, 0, 600, 500);
                        
                        if(fight.name === 'Zombie'){
                            
                            pushMatrix();
                            translate(Zombie.attackX, 50);
                            if(Zombie.attackP === 1){
                                scale(-1, 1);    
                            }
                            fill(255, 255, 255, 80);
                            rect(-37, -2, 63, 79);
                            zombie(0, 0, 3, 1);
                            popMatrix();
                            
                            Zombie.attackX += Zombie.attackP;
                            
                            if(Zombie.attackX > 450){
                                Zombie.attackP = -1;    
                            }
                            if(Zombie.attackX < 50){
                                Zombie.attackP = 1;    
                            }
                            for(var i = 0; i < 30; i ++){
                                fight.attackX.push(random(10, 490));
                                fight.attackY.push(random(-10, -500));
                                
                                fight.attackY[i] += 1;
                                if(fight.attackY[i] > 510){
                                    fight.attackY[i] = random(-10, -500);
                                    fight.attackX[i] = random(10, 490);
                                }
                                
                                bloodDrop(fight.attackX[i], fight.attackY[i], 2);
                                if(fight.attackX[i] > fight.x - 22 && fight.attackX[i] < fight.x + 26 && fight.attackY[i] + 0 < fight.y + 35 && fight.attackY[i] + 10 > fight.y - 5){
                                    player.health -= Zombie.damage;
                                    fight.attackY[i] = random(-10, -500);
                                    fight.attackX[i] = random(10, 490);
                                    
                                }
                               
                            }
                            
                            if(Zombie.health <= 0){
                                player.fight = false; 
                                
                                Zombie.alive[Zombie.fightId] = false; 
                                
                                if(Settings.difficulty === 'Normal'){
                                    Zombie.health = 10;
                                }else if(Settings.difficulty === 'Hard'){
                                    Zombie.health = 18;
                                }else if(Settings.difficulty === 'Easy'){
                                    Zombie.health = 5;
                                }
                                Zombie.quantity -= 1;
                                
                                Zombie.speed = 1;
                                Troll.speed = 0.8;
                                
                            }
                            
                            
                            fill(255, 255, 255);
                            textSize(20);
                            text(fight.name + ": " + Zombie.health, 250, 330);
                            
                            if(fight.x + 57 > Zombie.attackX && fight.x < Zombie.attackX + 53 && fight.y < 131 && fight.y > 13 && fight.name === 'Zombie' && player.hit){
                                Zombie.health += -player.damage;    
                            }
                        }
                        
                        if(fight.name === 'Troll'){
                            pushMatrix();
                            translate(Troll.attackX, 50);
                            if(Troll.attackP === 1){
                                scale(-1, 1);
                            }
                            fill(255, 255, 255, 80);
                            rect(-59, -4, 107, 143);
                            troll(0, 0, 3, 1);
                            popMatrix();
                            
                            
                            Troll.attackX += Troll.attackP;
                            
                            if(Troll.attackX > 450){
                                Troll.attackP = -1;    
                            }else if(Troll.attackX < 70){
                                Troll.attackP = 1;    
                            }
                            
                            for(var i = 0; i < 25; i ++){
                                fight.attackX.push(random(10, 440));
                                fight.attackY.push(random(-10, -500));
                                
                                fight.attackY[i] += 0.5;
                                if(fight.attackY[i] > 510){
                                    fight.attackY[i] = random(-10, -500);
                                    fight.attackX[i] = random(10, 440);
                                }
                                
                                pushMatrix();
                                translate(fight.attackX[i], fight.attackY[i]);
                                image(rClub, 0, 0);
                                popMatrix();
                                
                                if(fight.attackX[i] > fight.x - 70 && fight.attackX[i] < fight.x + 19.5 && fight.attackY[i] + 0 < fight.y + 35 && fight.attackY[i] + 50 > fight.y - 5){
                                    player.health -= Troll.damage;
                                    fight.attackY[i] = random(-10, -500);
                                    fight.attackX[i] = random(10, 440);
                                    
                                }
                               
                            }
                            
                            if(Troll.health <= 0){
                                player.fight = false; 
                                
                                Troll.alive[Zombie.fightId] = false; 
                                
                                if(Settings.difficulty === 'Normal'){
                                    Troll.health = 25;
                                }else if(Settings.difficulty === 'Hard'){
                                    Troll.health = 30;
                                }else if(Settings.difficulty === 'Easy'){
                                    Troll.health = 20;
                                }
                                Troll.quantity -= 1;
                                
                                Zombie.speed = 1;
                                Troll.speed = 0.8;
                                
                                player.club = true;
                                
                            }
                            
                            
                            fill(255, 255, 255);
                            textSize(20);
                            text(fight.name + ": " + Troll.health, 250, 330);
                            
                            if(fight.x > Troll.attackX - 79 && fight.x < Troll.attackX + 66 && fight.y < 193 && fight.y > 11 && fight.name === 'Troll' && player.hit){
                                Troll.health += -player.damage;    
                            }  
                        }
                        
                        if(fight.name === 'Tree God'){
                            pushMatrix();
                            translate(TreeGod.attackX, 50);
                            fill(255, 255, 255, 80);
                            rect(-59, -4, 107, 143 + 15);
                            treeGod(-7, 0, 3, 1);
                            popMatrix();
                            
                            
                            TreeGod.attackX += TreeGod.attackP;
                            
                            if(TreeGod.attackX > 420){
                                TreeGod.attackP = -1.5;    
                            }else if(TreeGod.attackX < 90){
                                TreeGod.attackP = 1.5;    
                            }
                            
                            for(var i = 0; i < 40; i ++){
                                fight.attackX.push(random(10, 440));
                                fight.attackY.push(random(-10, -500));
                                
                                fight.attackY[i] += 0.5;
                                fight.attackX[i] += random(-5, 5);
                                if(fight.attackY[i] > 510){
                                    fight.attackY[i] = random(-10, -500);
                                    fight.attackX[i] = random(10, 440);
                                }
                                
                                pushMatrix();
                                fill(255, 255, 255, 100);
                                rect(fight.attackX[i], fight.attackY[i], 35, 35);
                                leaf(fight.attackX[i] + 13, fight.attackY[i] + 6, 2);
                                popMatrix();
                                
                                if(fight.attackX[i] < fight.x + 20 && fight.attackX[i] + 35 > fight.x - 20 && fight.attackY[i] + 0 < fight.y + 35 && fight.attackY[i] + 34 > fight.y - 5){
                                    player.health -= TreeGod.damage;
                                    fight.attackY[i] = random(-10, -500);
                                    fight.attackX[i] = random(10, 440);
                                    
                                }
                               
                            }
                            if(TreeGod.health <= 0){
                                player.fight = false; 
                                
                                TreeGod.live = false;
                                if(Settings.difficulty === 'Normal'){
                                    TreeGod.health = 50;
                                }else if(Settings.difficulty === 'Hard'){
                                    TreeGod.health = 70;
                                }else if(Settings.difficulty === 'Easy'){
                                    TreeGod.health = 40;
                                }
                                
                                if(!inventory.Pcollected[2]){
                                    inventory.Pcollected[2] = true;
                                    inventory.pieces ++;
                                }
                                
                                
                               
                                Zombie.speed = 1;
                                Troll.speed = 0.8;
                                
                            }
                            
                            
                            fill(255, 255, 255);
                            textSize(20);
                            text(fight.name + ": " + TreeGod.health, 250, 330);
                            
                            if(fight.x > TreeGod.attackX - 66 && fight.x < TreeGod.attackX + 76 && fight.y < 193 + 15 && fight.y > 11 && fight.name === 'Tree God' && player.hit && player.living){
                                TreeGod.health += -player.damage; 
                            }  
                        }
                        
                        if(fight.name === 'Rock God'){
                            pushMatrix();
                            translate(RockGod.attackX, 10);
                            if(RockGod.attackP === 1.2){ 
                                scale(-1, 1);
                            }
                            rectMode(CENTER);
                            fill(255, 255, 255, 80);
                            rect(-5, 98, 107, 158 + 15);
                            rectMode(LEFT);
                            rockGod(40, 20, 3, 1);
                            popMatrix();
                            
                            RockGod.attackX += RockGod.attackP;
                            
                            if(RockGod.attackX > 420){
                                RockGod.attackP = -1.2;
                                
                            }else if(RockGod.attackX < 90){
                                RockGod.attackP = 1.2; 
                                
                            }
                            
                            for(var i = 0; i < 3; i ++){
                                fight.attackX.push(random(10, 440));
                                fight.attackY.push(random(-10, -500));
                                RockGod.attackSpeed.push(1);
                                
                                fight.attackY[i] += RockGod.attackSpeed[i];
                                
                                RockGod.attackSpeed[i] += 0.09;
                                
                                if(fight.attackY[i] > 510){
                                    fight.attackY[i] = random(-10, -30);
                                    fight.attackX[i] = random(10, 440);
                                    RockGod.attackSpeed[i] = 0;
                                }
                                
                                pushMatrix();
                                fill(255, 255, 255, 100);
                                rect(fight.attackX[i], fight.attackY[i], 60, 60);
                                boulder(fight.attackX[i] + 25, fight.attackY[i] + 6, 4);
                                popMatrix();
                                
                                if(fight.attackX[i] < fight.x + 20 && fight.attackX[i] + 60 > fight.x - 20 && fight.attackY[i] + 0 < fight.y + 35 && fight.attackY[i] + 60 > fight.y - 5){
                                    player.health -= RockGod.damage;
                                    fight.attackY[i] = random(-10, -30);
                                    fight.attackX[i] = random(10, 440);
                                    
                                }
                               
                            }
                            if(RockGod.health <= 0){
                                player.fight = false; 
                                
                                RockGod.live = false;
                                if(Settings.difficulty === 'Normal'){
                                    RockGod.health = 50;
                                }else if(Settings.difficulty === 'Hard'){
                                    RockGod.health = 70;
                                }else if(Settings.difficulty === 'Easy'){
                                    RockGod.health = 40;
                                }
                                
                                if(!inventory.Pcollected[3]){
                                    inventory.Pcollected[3] = true;
                                    inventory.pieces ++;
                                }
                                
                                
                               
                                Zombie.speed = 1;
                                Troll.speed = 0.8;
                                
                            }
                            
                            
                            fill(255, 255, 255);
                            textSize(20);
                            text(fight.name + ": " + RockGod.health, 250, 330);
                            
                            if(fight.x > RockGod.attackX - 80 && fight.x < RockGod.attackX + 69 && fight.y < 200 && fight.name === 'Rock God' && player.hit && player.living){
                                RockGod.health += -player.damage; 
                            }  
                        }
                        
                        // Weapons
                        {
                            if(player.hit){
                                fill(255, 0, 0);
                                
                            }else{
                                fill(255, 255, 255, 100);
                            }
                            if(player.equipped !== 'megaSword'){
                                rect(fight.x - 20, fight.y - 5, 40, 40);
                            }else{
                                rect(fight.x - 40, fight.y - 24, 80, 80);
                            }
                        
                            if(player.sword){
                                fill(255, 255, 255);
                                rect(20, 300, 60, 60, 10);  
                                pushMatrix();
                                translate(54, 312);
                                scale(-1, 1);
                                sword(0, 0, 3, 0);
                                popMatrix();
                                
                                if(click && mouseX > 20 && mouseX < 80 && mouseY > 300 && mouseY < 360){
                                    player.equipped = 'sword'; 
                                    player.swingTime = 1;
                                }
                                
                                if(player.equipped === 'sword'){
                                    fill(255, 255, 255);
                                    text("V", 50, 295);    
                                }
                            }
                            if(player.club){
                                /*
                                fill(255, 255, 255);
                                rect(105, 300, 60, 60, 10);    
                                staff(131, 311, 2, 0);
                                */
                                fill(255, 255, 255);
                                rect(105, 300, 60, 60, 10);    
                                club(145, 307, 2, 0);
                                
                                if(click && mouseX > 105 && mouseX < 165 && mouseY > 300 && mouseY < 360){
                                    player.equipped = 'club';  
                                    player.swingTime = 1.5;
                                }
                                    
                                if(player.equipped === 'club'){
                                    fill(255, 255, 255);
                                    text("V", 135, 295);    
                                }
                            }
                            if(player.megaSword){
                                fill(255, 255, 255);
                                rect(335, 300, 60, 60, 10);    
                                GolemsZeal(418, 298, 2, 0);
                                
                                if(click && mouseX > 335 && mouseX < 395 && mouseY > 300 && mouseY < 360){
                                    player.equipped = 'megaSword';    
                                }
                                    
                                if(player.equipped === 'megaSword'){
                                    fill(255, 255, 255);
                                    text("V", 364, 295);    
                                }
                            }
                            
                            // Default Fist
                            {
                            fill(255, 255, 255);
                            rect(420, 300, 60, 60, 10);    
                            fist(449, 313, 4);
                            
                            if(click && mouseX > 420 && mouseX < 480 && mouseY > 300 && mouseY < 360){
                                player.equipped = 'fist';    
                            }
                            
                            if(player.equipped === 'fist'){
                                fill(255, 255, 255);
                                text("V", 450, 295);    
                            
                            }
                            }
                         
                        } 
                        
                        if(click && player.swingCool >= player.swingTime){
                            player.hit = true;
                            player.swingCool = 0;
                        }else{
                            player.hit = false;    
                        }
                        player.swingCool += 0.01666;
                        
                        noStroke();
                        fill(255, 255, 255);
                        stroke(255, 255, 255);
                        rect(200, 284, 100, 20, 20);
                        fill(186, 186, 186);
                        textAlign(CENTER, LEFT);
                        if(player.swingTime === 0.5){
                            if(player.swingCool < player.swingTime){
                                rect(201, 285, 190 * player.swingCool, 18, 20);
                            }else{
                                rect(201, 285, 98, 18, 20);
                                fill(0, 0, 0);
                                textSize(15);
                                text("HIT!", 249, 299);
                            }
                        }else if(player.swingTime === 1){
                            if(player.swingCool < player.swingTime){
                                rect(201, 285, 90 * player.swingCool, 18, 20);
                            }else{
                                rect(201, 285, 98, 18, 20);
                                fill(0, 0, 0);
                                textSize(15);
                                text("HIT!", 249, 299);
                            }
                        }else if(player.swingTime === 1.5){
                            if(player.swingCool < player.swingTime){
                                rect(201, 285, 66 * player.swingCool, 18, 20);
                            }else{
                                
                                rect(201, 285, 98, 18, 20);
                                fill(0, 0, 0);
                                textSize(15);
                                text("HIT!", 249, 299);
                            }
                        }
                        
                        
                        if(player.equipped === 'sword'){
                            sword(fight.x - 2, fight.y, 3, weapon.index);
                        }else if(player.equipped === 'club'){
                            
                            pushMatrix();
                            /*
                            translate(fight.x - 13, fight.y + 5);
                            rotate(-45);
                            staff(0, 0, 1.5, weapon.index);
                            */
                            translate(fight.x , fight.y);
                            image(rClub, -20, -5, 40, 40);
                            popMatrix();
                        }else if(player.equipped === 'megaSword'){
                            GolemsZeal(fight.x + 79, fight.y - 29, 3, weapon.index);
                        }else if(player.equipped === 'fist'){
                            fist(fight.x, fight.y, 3, weapon.index);
                        }
                        
                        
                        noFill();
                        strokeWeight(4);
                        stroke(255, 255, 255);
                        rect(1, 1, 497, 275);
                        
                        if(player.living){
                        if(keys[68] && fight.x < 475){
                            fight.x += -player.speed / 2;
                           }
                        if(keys[65] && fight.x > 18){
                            fight.x += player.speed / 2;}
                        if(keys[87] && fight.y > 5){
                            fight.y += player.speed / 2;}
                        if(keys[83] && fight.y < 240){
                            fight.y += -player.speed / 2;
                        }
                        }
                        
                        
                    }
                    
                }
                
                // Night Shadow 
                {
                if(!sun && !player.fight){
                    fill(0, 0, 0, 100);
                    rect(0, 0, 500, 400);
                }
                
                if(item.furnace && !sun && !player.fight){
                    noStroke();
                    pushMatrix();
                    translate(player.x, 0);
                    fill(255, 192, 125, 100);
                    ellipse(FurnaceX, 324, 649, 16);
                    fill(255, 192, 125, 100);
                    ellipse(FurnaceX, 324, 525, 16);
                    popMatrix();
                    
                    
                    
                }
                
                }
                
                // Player Info and inventory (All crafting)
                {
                    strokeWeight(1);
                    
                    // Backpack
                    {
                        if(!player.fight && player.living){
                            if(mouseX < 50 && mouseY > 350){
                                backPack(25, 350, 4);
                                
                                if(click && !inventory.open){
                                    inventory.open = true;    
                                }else if(click && inventory.open){
                                    inventory.open = false;    
                                    inventory.part = 'icon';
                                    inventory.txt = '';
                                }
                            }else{
                                backPack(21, 358, 3);     
                            }
                        }
                    
                        if(quickKey[69] && !inventory.open){
                            inventory.open = true;    
                        }else if(quickKey[69] && inventory.open){
                            inventory.open = false;    
                            inventory.part = 'icon';
                            inventory.txt = '';
                        }
                        
                        }
                        
                    // Inventory
                    {
                        if(inventory.open){
                                rectMode(CENTER);
                                fill(255, 255, 255, 230);
                                rect(250, 125, 400, 210, 10);
                            
                                
                                if(inventory.part === 'icon'){
                                    fill(0, 0, 0);
                                    textSize(20);
                                    textAlign(CENTER);
                                    text("Inventory", 250, 40);
                                    // Icons
                                    {
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(90, 75, 60, 60, 10);
                                    woodIcon(85, 60, 3);
                                    
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Wood: " + inventory.itemQuantity[0], 90, 100);
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(170, 75, 60, 60, 10);
                                    plantIcon(167, 52, 2);
                                    
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Plants: " + inventory.itemQuantity[1], 170, 100);
                                    
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(250, 75, 60, 60, 10);
                                    fruit(254, 53, 3, 1);
                                    
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Food: " + inventory.itemQuantity[2], 250, 100);
                                    
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(330, 75, 60, 60, 10);
                                    stoneIcon(312, 62, 3.6);
                                    
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Stone: " + inventory.itemQuantity[3], 330, 100);
                                    
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(410, 75, 60, 60, 10);
                                    ironIcon(393, 61, 3);
                                    
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Iron: " + inventory.itemQuantity[4], 410, 100);
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(90, 150, 60, 60, 10);
                                    image(shroom, 54, 133);
                                    
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Shrooms: " + inventory.itemQuantity[5], 90, 174);
                                    
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(170, 150, 60, 60, 10);
                                    bottle(169, 131, 3);
                                    
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Bottle: " + inventory.itemQuantity[6], 170, 174);
                                    
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(250, 150, 60, 60, 10);
                                    
                                    
                                    
                                    fill(0, 0, 0);
                                    textSize(10);
                                    
                                    if(inventory.heldItem === ''){
                                        text("Item", 250, 174);
                                    }else{
                                        
                                        if(inventory.heldItem === 'Fruit Brew'){
                                            fruitBrew(249, 130, 3);   
                                        }else if(inventory.heldItem === 'Speed Brew'){
                                            speedBrew(249, 130, 3);   
                                        }else if(inventory.heldItem === 'Plenty Brew'){
                                            plentyBrew(249, 130, 3);   
                                        }else if(inventory.heldItem === 'Damage Brew'){
                                            textSize(9);
                                            damageBrew(249, 130, 3);   
                                        }else if(inventory.heldItem === 'Spooky Script'){
                                            spookyScript(248, 130, 3); 
                                            textSize(9);
                                        }else if(inventory.heldItem === 'Odd Pearl'){
                                            oddPearl(245, 135, 3);   
                                        }
                                        
                                        fill(0, 0, 0);
                                        text(inventory.heldItem, 250, 174);
                                        
                                    }
                                
                                
                                }
                                
                                    noFill();
                                    stroke(196, 186, 196);
                                    rect(370, 150, 140, 60, 10);
                                    fill(0, 0, 0);
                                    textSize(30);
                                    text("CRAFT >", 370, 162);
                                    textSize(17);
                                    text("Chariot Pieces: " + inventory.pieces, 250, 206);
                                    textSize(17);
                                    text("Day " + dayCount, 250, 224);
                                    
                                    if(click && mouseX > 300 && mouseX < 440 && mouseY > 120 && mouseY < 180){
                                        inventory.part = 'craft';    
                                    }
                                    
                                }
                                
                                if(inventory.part === 'craft'){
                                    fill(0, 0, 0);
                                    textSize(20);
                                    textAlign(CENTER);
                                    text("Inventory", 250, 40);
                                    
                                    // Options
                                    {
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(90, 75, 60, 60, 10);
                                    
                                    fill(0, 0, 0);
                                    textSize(10);
                                    
                                    if(inventory.craftLvl[0] === 0){
                                        text("Furnace", 90, 100);
                                        furnace(90, 56, 1);
                                    }
                                    if(inventory.craftLvl[0] === 1){
                                        text("Anvil", 90, 100);
                                        anvil(85, 55, 2);
                                    }
                                    if(inventory.craftLvl[0] === 2){
                                        text("Hovel", 90, 100);
                                        fill(171, 235, 255);
                                        rect(89, 74, 20, 20);
                                        hovel(84, 54, 1);
                                    }
                                    if(inventory.craftLvl[0] === 3){
                                        text("2nd Piece", 90, 100);
                                        piece(77, 62, 3);
                                    }
                                   
                                    
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(170, 75, 60, 60, 10);
                                    fruitBrew(168, 55, 3);
                                   
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Fruit Brew", 170, 100);
                                    
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(250, 75, 60, 60, 10);
                                    speedBrew(248, 55, 3);
                                   
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Speed Brew", 250, 100);
                                    
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(330, 75, 60, 60, 10);
                                    plentyBrew(328, 55, 3);
                                   
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Plenty Brew", 330, 100);
                                    
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(410, 75, 60, 60, 10);
                                    damageBrew(408, 55, 3);
                                   
                                    fill(0, 0, 0);
                                    textSize(9);
                                    text("Damage Brew", 410, 100);
                                    }
                                    
                                    if(inventory.craftLvl[0] === 0){
                                        if(mouseX > 60 && mouseX < 120 && mouseY > 43 && mouseY < 105){
                                            inventory.txt = "Furnace: 10 wood, 80 stone. \n Will be placed upon crafting. \nTurns rocks to iron, and makes bottles!"; 
                                            
                                            if(click){
                                                if(inventory.itemQuantity[0] >= 10 && inventory.itemQuantity[3] >= 80){
                                                    FurnaceX = -player.x + 250;
                                                    item.furnace = true; 
                                                    
                                                    inventory.itemQuantity[0] -= 10;
                                                    inventory.itemQuantity[3] -= 80;
                                                    inventory.craftLvl[0] ++;
                                                    if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                                }
                                            }
                                            
                                        }
                                    }else if(inventory.craftLvl[0] === 1){
                                        if(mouseX > 60 && mouseX < 120 && mouseY > 43 && mouseY < 105){
                                            inventory.txt = "Anvil: 20 wood, 40 stone, 5 iron. \n Will be placed upon crafting. \nHelps craft more items!"; 
                                            
                                            if(click){
                                                if(inventory.itemQuantity[0] >= 20 && inventory.itemQuantity[3] >= 40 && inventory.itemQuantity[4] >= 5){
                                                    AnvilX = -player.x - 50;
                                                    item.anvil = true; 
                                                    
                                                    inventory.itemQuantity[0] -= 20;
                                                    inventory.itemQuantity[3] -= 40;
                                                    inventory.itemQuantity[4] -= 5;
                                                    inventory.craftLvl[0] ++;
                                                    if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                                }
                                            }
                                        }
                                    }else if(inventory.craftLvl[0] === 2){
                                        if(mouseX > 60 && mouseX < 120 && mouseY > 43 && mouseY < 105){
                                            inventory.txt = "Hovel: 100 wood, 50 stone, 10 plants. \nWill be placed upon crafting.\n Quickens time when inside \nand helps with crafting!";            
                                            if(click){
                                                if(inventory.itemQuantity[0] >= 100 && inventory.itemQuantity[3] >= 50 && inventory.itemQuantity[1] >= 10){
                                                    HovelX = -player.x - 50;
                                                    item.hovel = true; 
                                                    
                                                    inventory.itemQuantity[0] -= 100;
                                                    inventory.itemQuantity[3] -= 50;
                                                    inventory.itemQuantity[1] -= 10;
                                                    inventory.craftLvl[0] ++;
                                                    if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                                }
                                            }
                                        }    
                                    }else if(inventory.craftLvl[0] === 3){
                                        if(mouseX > 60 && mouseX < 120 && mouseY > 43 && mouseY < 105){
                                            inventory.txt = "2nd Piece: 100 wood, 50 stone \n Helps to repair your chariot wreckage!\n You can do this...";            
                                            if(click){
                                                if(inventory.itemQuantity[0] >= 100 && inventory.itemQuantity[3] >= 50 && inventory.itemQuantity[1] >= 10){
                                                    
                                                    inventory.craftLvl[0] ++;
                                                    inventory.pieces ++;
                                                    inventory.Pcollected[1] = true;
                                                    if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                                }
                                            }
                                        }    
                                    }
                                
                                    if(mouseX > 140 && mouseX < 200 && mouseY > 43 && mouseY < 105){
                                        inventory.txt = "Fruit Brew: 1 bottle, 20 plants, 10 fruit. \n Brings food to full.";
                                        
                                        if(click){
                                            if(inventory.itemQuantity[1] >= 20 && inventory.itemQuantity[2] >= 10 && inventory.itemQuantity[6] >= 1 && inventory.heldItem === '' && player.potion === ''){
                                                inventory.itemQuantity[1] -= 20; 
                                                inventory.itemQuantity[2] -= 10;
                                                inventory.itemQuantity[6] -= 1;
                                                inventory.heldItem = 'Fruit Brew';
                                                if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                            }
                                        }
                                    }
                                    
                                    
                                    if(mouseX > 220 && mouseX < 280 && mouseY > 43 && mouseY < 105){
                                        inventory.txt = "Speed Brew: 1 bottle, 1 shroom, 50 plants. \n Increases movement speed."; 
                                        
                                        if(click){
                                            if(inventory.itemQuantity[5] >= 1 && inventory.itemQuantity[1] >= 50 && inventory.itemQuantity[6] >= 1 && inventory.heldItem === '' && player.potion === ''){
                                                inventory.itemQuantity[5] -= 1; 
                                                inventory.itemQuantity[1] -= 50;
                                                inventory.itemQuantity[6] -= 1;
                                                inventory.heldItem = 'Speed Brew';
                                                if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                            }
                                        }
                                    }
                                    
                                    
                                    if(mouseX > 300 && mouseX < 360 && mouseY > 43 && mouseY < 105){
                                        inventory.txt = "Plenty Brew: 1 bottle, 50 plants, 2 shrooms,\n 30 stone. \nIncreases amount of recources gained."; 
                                        
                                        if(click){
                                            if(inventory.itemQuantity[5] >= 2 && inventory.itemQuantity[1] >= 50 && inventory.itemQuantity[6] >= 1 && inventory.itemQuantity[3] >= 30 && inventory.heldItem === '' && player.potion === ''){
                                                inventory.itemQuantity[5] -= 2; 
                                                inventory.itemQuantity[1] -= 50;
                                                inventory.itemQuantity[6] -= 1;
                                                inventory.itemQuantity[3] -= 30;
                                                inventory.heldItem = 'Plenty Brew';
                                                if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                            }
                                        }
                                        
                                    }
                                    
                                    
                                    if(mouseX > 380 && mouseX < 440 && mouseY > 43 && mouseY < 105){
                                        inventory.txt = "Damage Brew: 60 plants, 20 fruits,\n 2 shrooms, 2 bottles. \nSignificant damage increase.";
                                        
                                        if(click){
                                            if(inventory.itemQuantity[5] >= 2 && inventory.itemQuantity[1] >= 50 && inventory.itemQuantity[6] >= 1 && inventory.heldItem === '' && player.potion === ''){
                                                inventory.itemQuantity[5] -= 2; 
                                                inventory.itemQuantity[1] -= 60;
                                                inventory.itemQuantity[6] -= 2;
                                                inventory.itemQuantity[2] -= 20;
                                                inventory.heldItem = 'Damage Brew';
                                                if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                            }
                                        }
                                    }
                                    
                                    
                                    fill(0, 0, 0);
                                    textSize(20);
                                    text(inventory.txt, 250, 132);
                                    
                                }
                                
                                if(inventory.part === 'furnace'){
                                    fill(0, 0, 0);
                                    textSize(20);
                                    textAlign(CENTER);
                                    text("Furnace", 250, 40);
                                    
                                    // Options
                                    {
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(90, 75, 60, 60, 10);
                                    ironIcon(73, 65, 3);
                                    
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Iron", 90, 100);
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(170, 75, 60, 60, 10);
                                    bottle(168, 55, 3);
                                   
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Bottle", 170, 100);
                                    
                                    
                                    
                                    }
                                    
                                    if(mouseX > 60 && mouseX < 120 && mouseY > 43 && mouseY < 105){
                                            inventory.txt = "Iron: 10 stone, 10 wood"; 
                                            
                                            if(click){
                                                if(inventory.itemQuantity[0] >= 10 && inventory.itemQuantity[3] >= 10){
                                                    inventory.itemQuantity[4] ++;
                                                    inventory.itemQuantity[0] -= 10;
                                                    inventory.itemQuantity[3] -= 10;
                                                    if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                                }
                                            }
                                        }
                                        
                                    if(mouseX > 140 && mouseX < 200 && mouseY > 43 && mouseY < 105){
                                        inventory.txt = "Bottle: 20 stone, 1 iron, 10 wood";
                                        
                                        if(click){
                                            if(inventory.itemQuantity[3] >= 20 && inventory.itemQuantity[0] >= 10 && inventory.itemQuantity[4] >= 1){
                                                inventory.itemQuantity[3] -= 20; 
                                                inventory.itemQuantity[0] -= 10;
                                                inventory.itemQuantity[4] -= 1;
                                                inventory.itemQuantity[6] ++;
                                                if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                            }
                                        }
                                    }
                                    
                                    
                                    fill(0, 0, 0);
                                    textSize(20);
                                    text(inventory.txt, 250, 132);
                                    
                                }
                                
                                if(inventory.part === 'anvil'){
                                    fill(0, 0, 0);
                                    textSize(20);
                                    textAlign(CENTER);
                                    text("Anvil", 250, 40);
                                    
                                    // Options
                                    {
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(90, 75, 60, 60, 10);
                                    sword(85, 55, 3, 0);
                                    
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Sword", 90, 100);
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(170, 75, 60, 60, 10);
                                    piece(157, 63, 3);
                                   
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("First Piece", 170, 100);
                                    
                                    
                                    
                                    }
                                    
                                    if(mouseX > 60 && mouseX < 120 && mouseY > 43 && mouseY < 105){
                                            inventory.txt = "Sword: 10 iron, 20 stone, 30 wood."; 
                                            
                                            if(click){
                                                if(inventory.itemQuantity[0] >= 30 && inventory.itemQuantity[3] >= 20 && inventory.itemQuantity[4] >= 10){
                                                    inventory.itemQuantity[4] -= 10;
                                                    inventory.itemQuantity[0] -= 30;
                                                    inventory.itemQuantity[3] -= 20;
                                                    player.sword = true;
                                                    
                                                    if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                        
                                                    
                                                    
                                                }
                                            }
                                        }
                                        
                                    if(mouseX > 140 && mouseX < 200 && mouseY > 43 && mouseY < 105){
                                        inventory.txt = "First Piece: 20 iron \n This begins repairs on your chariot\n wreckage! Hope sparks inside you!";
                                        
                                        if(click){
                                            if(inventory.itemQuantity[4] >= 20 && !inventory.Pcollected[0]){
                                                inventory.itemQuantity[4] -= 20;
                                                inventory.pieces ++;
                                                inventory.Pcollected[0] = true;
                                                if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                            }
                                        }
                                    }
                                    
                                    
                                    fill(0, 0, 0);
                                    textSize(20);
                                    text(inventory.txt, 250, 132);
                                    
                                }
                                
                                if(inventory.part === 'hovel'){
                                    fill(0, 0, 0);
                                    textSize(20);
                                    textAlign(CENTER);
                                    text("Hovel", 250, 40);
                                    
                                    // Options
                                    {
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(90, 75, 60, 60, 10);
                                    spookyScript(85, 55, 3, 0);
                                    
                                    fill(0, 0, 0);
                                    textSize(9);
                                    text("Spooky Script", 90, 100);
                                    
                                    stroke(196, 186, 196);
                                    noFill();
                                    rect(170, 75, 60, 60, 10);
                                    oddPearl(165, 60, 3);
                                   
                                    fill(0, 0, 0);
                                    textSize(10);
                                    text("Odd Pearl", 170, 100);
                                    
                                    
                                    
                                    }
                                    
                                    if(mouseX > 60 && mouseX < 120 && mouseY > 43 && mouseY < 105){
                                            inventory.txt = "Spooky Script: 30 wood, 10 stone.\nIt seems to breathe..."; 
                                            
                                            if(click){
                                                if(inventory.itemQuantity[0] >= 30 && inventory.itemQuantity[3] >= 10){
                                                    
                                                    inventory.itemQuantity[0] -= 30;
                                                    inventory.itemQuantity[3] -= 10;
                                                    inventory.heldItem = 'Spooky Script';
                                                    if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                                }
                                            }
                                        }
                                        
                                    if(mouseX > 140 && mouseX < 200 && mouseY > 43 && mouseY < 105){
                                        inventory.txt = "Odd Pearl: 10 iron, 50 stone.\nIt has a heart beat...";
                                        
                                        if(click){
                                            if(inventory.itemQuantity[4] >= 5 && inventory.itemQuantity[3] >= 50){
                                                inventory.itemQuantity[4] -= 10; 
                                                inventory.itemQuantity[3] -= 50;
                                                inventory.heldItem = 'Odd Pearl';
                                                if(Settings.sound){
                                                    playSound(getSound("rpg/metal-clink"));
                                                    }
                                            }
                                        }
                                    }
                                    
                                    
                                    fill(0, 0, 0);
                                    textSize(20);
                                    text(inventory.txt, 250, 132);
                                    
                                }
                                
                                textSize(20);
                                text("Quit to menu", 250, 390);
                                
                                
                                if(mouseY > 368 && mouseX > 180 && mouseX < 310 && click){
                                    scene = 'menu';    
                                }
                                
                                backPack(444, 8, 3);
                                
                                rectMode(LEFT);
                                
                                fill(255, 255, 255);
                                ellipse(20, 20, 25, 25);
                                fill(140, 140, 140);
                                text("ｉ", 20, 27);
                                
                                if(click && mouseX > 8 && mouseX < 31 && mouseY < 31 && mouseY > 6){
                                    info = true;  
                                }
                            }
                    }
                        
                    // Health & Food
                    {
                            
                        if(Settings.hunger){
                                if(!player.fight){
                                    for(var i = 0; i < player.health; i ++){
                                        heart(i * 25 + 370, 345, 2);    
                                    }
                                    
                                    pushMatrix();
                                    textAlign(CENTER);
                                    translate(280, 370);
                                    stroke(0, 0, 0);
                                    strokeWeight(1);
                                    fill(45, 207, 0, 60);
                                    rect(119, 2, 81, 18, 2);
                                    noStroke();
                                    fill(45, 207, 0);
                                    rect(120, 3, 80 - player.hunger, 17, 2);
                                    fill(255, 255, 255);
                                    textSize(15);
                                    text("Food", 160, 17);
                                    popMatrix();
                                    
                                    player.hungerT -= 0.01666; 
                                }else{
                                    stroke(255, 255, 255);
                                    strokeWeight(1);
                                    fill(161, 161, 161);
                                    rect(-2, 368, 205 - 20, 23);
                                    rect(296 + 20, 368, 222, 23);
                                    for(var i = 0; i < player.health; i ++){
                                        heart(i * 25 + 199, 370, 2);    
                                    }   
                                }
                                
                                if(player.hunger < 0){
                                    player.hunger = 0;    
                                }
                                
                                if(player.hungerT <= 0 && player.hunger < 80){
                                    player.hunger += 1;
                                    player.hungerT = 3;
                                }else if(player.hungerT <= 0 && player.hunger >= 80){
                                    player.health -= 1;
                                    player.hungerT = 5;
                                }
                        }else{
                                if(!player.fight){
                                    for(var i = 0; i < player.health; i ++){
                                        heart(i * 25 + 370, 345, 2);    
                                    }
                                }    
                            }
                            
                        if(quickKey[70] && inventory.itemQuantity[2] > 0 && player.living){
                                player.hunger += -2;
                                inventory.itemQuantity[2] += -1;
                            }
                            
                        if(player.hunger <= 10 && player.health < 5 && !player.fight && player.living){
                                player.health += 0.01;    
                            }
                            
                        if(player.health > 5){
                                player.health = 5; 
                            }
                            
                        if(player.health <= 0){
                                player.living = false;    
                            }
                            
                            
                    }
                            
                    if(!player.living){
                        if(!Settings.oneLife){
                            player.fight = false;
                            Zombie.speed = 1;
                            
                            fill(255, 0, 0);
                            textSize(40);
                            text("𝐘𝐨𝐮 𝐝𝐢𝐝𝐧'𝐭 𝐬𝐮𝐫𝐯𝐢𝐯𝐞", 250, 200);
                            fill(166, 166, 166);
                            textSize(14);
                            text("Respawning...", 250, 230);
                            
                            player.respawnT -= 0.01666;
                            
                            if(player.respawnT < 0){
                                player.respawnT = 7;
                                player.living = true;
                                
                                if(!item.hovel){
                                    player.x = 180;
                                }else{
                                    player.x = -HovelX - 65;    
                                }
                                
                                player.health = 5;
                                player.hunger = 0;
                                player.potion = '';
                                // Enemies
                                {
                                
                                Zombie.fightId = -1;
                                Zombie.attackX = 250;
                                Zombie.attackP = 1;
                                
                                Zombie.speed = 1;
                                   
                                Troll.fightId = -1;
                                Troll.attackX = 250;
                                Troll.attackP = 1;
                                
                                Troll.speed = 0.8;
                                
                                RockGod.live = false;
                                TreeGod.live = false;
                                if(Settings.difficulty === 'Normal'){
                                    TreeGod.health = 50;
                                }else if(Settings.difficulty === 'Hard'){
                                    TreeGod.health = 70;
                                }else if(Settings.difficulty === 'Easy'){
                                    TreeGod.health = 40;
                                }
                                }
                            }
                        }else{
                            player.fight = false;
                            Zombie.speed = 1;
                            
                            fill(255, 0, 0);
                            textSize(40);
                            text("𝐘𝐨𝐮 𝐝𝐢𝐝𝐧'𝐭 𝐬𝐮𝐫𝐯𝐢𝐯𝐞", 250, 200);
                            fill(166, 166, 166);
                            textSize(14);
                            text("Quitting...", 250, 230); 
                            
                            
                            player.respawnT -= 0.01666;
                            
                            if(player.respawnT < 0){
                                scene = 'menu';
                                
                                item = {
                                    anvil : false, 
                                    hovel : false,
                                    furnace : false,
                                };
                                player = {
                                    x : 180,
                                    y : 227,
                                    
                                    health : 5,
                                    hungerT : 3,
                                    hunger : 0,
                                    
                                    damage : 1,
                                    fight : false,
                                    living : true,
                                    
                                    potion : '',
                                    
                                    speed : -3,
                                    direction : 1,
                                    action : 'still',
                                    
                                    sword : false,
                                    staff : false,
                                    megaSword : false,
                                    armor : '',
                                    equipped : 'fist',
                                    
                                    moving : false,
                                    index : 0,
                                    indexT : 0,
                                    frameCount : 1,
                                    frameSpeed : 0.6,
                                    
                                    respawnT : 7,
                                    
                                };
                                fight = {
                                    x : 250,
                                    y : 220,
                                    
                                    name : '',
                                    
                                    attackX : [],
                                    attackY : [],
                                    
                                };
                                inventory = {
                                    open : false,
                                    itemQuantity : [0, 0, 0, 0, 0, 0, 1], 
                                    Pcollected : [false, false, false, false],
                                    pieces : 0,
                                    craftLvl : [0, 0, 0, 0, 0],
                                    part : 'icon',
                                    txt : "",
                                    heldItem : '',
                                    hiq : 0,
                                };
                                weapon = {
                                    swing : false,
                                    index : 0,
                                    indexT : 0,
                                    indexTP : 0,
                                };
                                // Enemies
                                {
                                Zombie.x = [];
                                    
                                Zombie.fightId = -1;
                                Zombie.attackX = 250;
                                Zombie.attackP = 1;
                                    
                                Zombie.direction = 1;
                                Zombie.randomD = [];
                                    
                                Zombie.alive = [];
                                
                                Zombie.speed = 1;
                                    
                                Troll.x = [];
                                    
                                Troll.fightId = -1;
                                Troll.attackX = 250;
                                    
                                Troll.direction = 1;
                                Troll.randomD = [];
                                    
                                Troll.alive = [];
                                
                                Troll.speed = 0.8;
                                
                                
                                RockGod.live = false;
                                TreeGod.live = false;
                                }
                            }
                        }
                            
                    
                    }
                }
                
                // Potion effects
                {
                    switch(player.potion){
                        case 'Speed Brew':
                            {
                                player.speed = -7; 
                            }
                        break;
                        case 'Fruit Brew':
                            {
                                player.hunger = 0;   
                                player.potion = '';
                            }
                        break;
                        case 'Damage Brew':
                            {
                                if(!player.sword && !player.club){
                                    player.damage = 3; 
                                }else if(player.sword){
                                    player.damage = 5; 
                                }else if(player.staff){
                                    player.damage = 6; 
                                }else if(player.club){
                                    player.damage = 6; 
                                }
                                
                                
                            }
                        break;
                        
                    }
                    
                    switch(inventory.heldItem){
                        case 'Speed Brew':
                            {
                                potion.time = 45; 
                            }
                        break;
                        case 'Damage Brew':
                            {
                                potion.time = 120; 
                            }
                        break;
                        case 'Plenty Brew':
                            {
                                potion.time = 60; 
                            }
                        break;
                        
                    }
                    
                    if(player.potion !== ''){
                        potion.time -= 0.01666;
                        potion.VTime += -potion.time;
                        
                        if(potion.time <= 0){
                            player.potion = ''; 
                        }
                        
                        fill(255, 255, 255);
                        text(player.potion + ": " + round(potion.time) + "s", 250, 385);
                    }
                    
                    if(player.potion === ''){
                        if(player.sword && !player.club){
                            player.damage = 3; 
                        }else if(player.staff){
                            player.damage = 4; 
                        }else if(player.megaSword){
                            player.damage = 6; 
                        }else if(player.club){
                            player.damage = 4; 
                        }else{
                            player.damage = 1;    
                        }
                        
                        player.speed = -3;
                        
                    }
                    
                    
                }
                
                // Fire movement 
                {
                    fIndexT += 0.01666;
                    
                    if(fIndexT > 0.1){
                        fireIndex ++;
                        fIndexT = 0;
                    }
                    
                    if(fireIndex >= 3){
                        fireIndex = 0;
                    }
                }
                
                // Settings 
                {
                    if(Settings.alwaysDay){
                        sun = true;
                        t = -90;
                    }
                    
                    if(Settings.alwaysNight){
                        sun = false;
                        t = -90;    
                    }
                }
                
                // In Game Info
                {
                    if(quickKey[73] && !info){
                        info = true;    
                    }else if(quickKey[73] && info){
                        info = false;    
                    }
                    if(info){
                        inventory.open = false;
                        
                        textSize(20);
                        fill(255, 255, 255);
                        ellipse(20 + 458, 20, 25, 25);
                        fill(140, 140, 140);
                        text("X", 20 + 458, 27);
                                
                        if(click && mouseX > 8 + 458 && mouseX < 31 + 458 && mouseY < 31 && mouseY > 6){
                            info = false;  
                            infoP = 1;
                        }
                        
                        
                        fill(242, 242, 242);
                        rect(29, 28, 440, 290, 20);
                        
                        for(var i = 0; i < 3; i ++){
                            fill(255, 255, 255);
                            rect(57 + i * 135, 50, 115, 245, 20);
                            fill(222, 218, 222);
                            rect(60 + i * 135, 52, 108, 241, 20);
                        }
                        
                        stroke(0, 0, 0);
                        strokeWeight(3);
                        line(35, 180, 40, 160);
                        line(35, 180, 40, 200);
                        stroke(0, 0, 0);
                        strokeWeight(3);
                        line(460, 180, 455, 160);
                        line(460, 180, 455, 200);
                        
                        fill(0, 0, 0);
                        textSize(14);
                        text("Page: " + infoP + "/2", 250, 43);
                                
                        switch(infoP){
                            case 1:
                                fill(0, 0, 0);
                                textSize(11);
                                text("Combat:\nThis games combat is quite unique. Each enemy has its own attack, which you must dodge. Approach the enemy's box with your weapon, clicking to strike. If your box is in the enemy's box, you hit! Watch out for the enemy's projectiles!", 62, 60, 100, 300);    
                                textSize(12);
                                text("Crafting:\nWhen crafting, a sucsessful craft will produce a ding sound, if you have sound enabled. (Recommended) If you're having trouble getting materials, maybe try and make a plenty brew.", 198, 60, 100, 300);    
                                
                                textSize(12);
                                text("Potions:\nEach potion has an explanation of its use when your cursor is hovered above it. You may only hold one potion at a time, so make sure to craft them wisely. Potions last for 20-60 seconds depending on the brew.", 336, 60, 100, 300);  
                                
                                if(click && mouseX > 450 && mouseX < 465 && mouseY > 155 && mouseY < 205){
                                    infoP ++;    
                                }
                            break;
                            
                            case 2:
                                fill(0, 0, 0);
                                textSize(12);
                                text("Bosses:\nOne way to summon a boss is to press s while a boss spawner is in your inventory. Another way to spawn the Gods is to break all the trees, or store 200 stone in your inventory.", 62, 60, 100, 300);    
                                textSize(12);
                                text("Pieces:\nYou can see how many pieces you have at the bottom of your inventory. Once all the pieces have been collected, head to the chariot at the far side of the map and press e to repair.", 198, 60, 100, 300);    
                                textSize(12);
                                text("Questions:\nIf you have a question make sure to ask me. Whether it's important or just a question about how settings work, I'll get back to you ASAP and try to make your experience the best it can be!", 336, 60, 100, 300);  
                                
                                if(click && mouseX > 30 && mouseX < 45 && mouseY > 155 && mouseY < 205){
                                    infoP --;    
                                }   
                            break;
                        }
                    }
                }
                
                // Boss Spawning
                {
                    if(inventory.heldItem === "Spooky Script" && quickKey[83] && !player.fight){
                        TreeGod.live = true;
                        TreeGod.x = random(200, 4632);
                        inventory.heldItem = '';
                    }
                    
                    if(treeDrawn[0] === false && treeDrawn[1] === false && treeDrawn[2] === false && treeDrawn[3] === false && treeDrawn[4] === false && treeDrawn[5] === false && treeDrawn[6] === false && treeDrawn[7] === false && treeDrawn[8] === false && treeDrawn[9] === false && treeDrawn[10] === false && treeDrawn[11] === false && treeDrawn[12] === false && treeDrawn[13] === false && treeDrawn[14] === false && treeDrawn[15] === false && treeDrawn[16] === false && treeDrawn[17] === false && treeDrawn[18] === false && treeDrawn[19] === false && treeDrawn[20] === false && treeDrawn[21] === false && treeDrawn[22] === false && treeDrawn[23] === false && treeDrawn[24] === false && !TreeGod.killed){
                        TreeGod.live = true;   
                        TreeGod.x = random(200, 4632);
                        treeDrawn[0] = true;
                    }
                    
                    if(inventory.heldItem === 'Odd Pearl' && keys[83] && !player.fight && !RockGod.killed){
                        RockGod.live = true;
                        RockGod.x = random(200, 4632);
                        inventory.heldItem = '';
                        
                    }
                    
                    if(inventory.itemQuantity[3] >= 200){
                        RockGod.live = true;
                        RockGod.x = random(200, 4632);
                        inventory.itemQuantity[3] = 180;
                    }
                    
                    
                    
                }
                
                // Winning 
                {
                if(inventory.pieces >= 4 && player.x >= 184){
                    fill(255, 255, 255);
                    textSize(23);
                    text("Click to repair!!", 0 + player.x, 227);   
                    
                    if(click){
                        repaired = true;    
                    }
                }
                
                if(repaired){
                    fill(255, 255, 255, winFade);
                    rect(-100, -100, 800, 600);
                    
                    winFade += 1;
                    
                    if(winFade > 200){
                        scene = 'win';    
                    }
                }
                
                }
                
            }
        break;
        
        case 'options':
            {
                noStroke();
                rectMode(LEFT);
                
                // Ground
                fill(0, 180, 16);
                rect(0, 304, width, 10);
                fill(0, 166, 14);
                rect(0, 314, width, 18);
                fill(0, 135, 11);
                rect(0, 332, width, 10);
                fill(148, 109, 0);
                rect(0, 342, width, 77);
                
                // Trees
                image(tree1, -18, 88);
                image(tree2, 281, 88);
                image(tree4, 158, 88);
                image(tree3, 415, 88);
                
                
                fill(255, 255, 255, 200);
                rect(0, 40, 500, 290);
                
                pushMatrix();
                translate(0, 60);
                textAlign(LEFT);
                strokeWeight(1);
                // Difficulty [
                    noFill();
                    stroke(120, 116, 116);
                    rect(-1, 0, 518, 65);
                    
                    noStroke();
                    fill(0, 0, 0);
                    textSize(18);
                    textAlign(CENTER);
                    text("Difficulty", 250, 21);
                    fill(140, 138, 140);
                    textSize(14);
                    text(Settings.difficulty, 250, 37);
                    textAlign(LEFT);
                    
                    rect(150, 42, 200, 20, 5);
                    fill(97, 97, 97);
                    rect(160, 44, 50, 16, 5);
                    rect(225, 44, 50, 16, 5);
                    rect(291, 44, 50, 16, 5);
                   
                    
                    if(Settings.difficulty === 'Normal'){
                        fill(186, 186, 186);
                        rect(225, 44, 50, 16, 5);  
                        
                        if(click && mouseY > 60 && mouseY < 125){
                            Settings.difficulty = 'Hard';  
                        }
                    }else if(Settings.difficulty === 'Hard'){
                        fill(186, 186, 186);
                        rect(291, 44, 50, 16, 5);  
                        
                        if(click && mouseY > 60 && mouseY < 125){
                            Settings.difficulty = 'Easy';  
                        }
                    }else if(Settings.difficulty === 'Easy'){
                        fill(186, 186, 186);
                        rect(160, 44, 50, 16, 5);  
                        
                        if(click && mouseY > 60 && mouseY < 125){
                            Settings.difficulty = 'Normal';  
                        }
                    }
                // ]
                
                // Always Day [
                    noFill();
                    stroke(120, 116, 116);
                    rect(-1, 80, 250, 50);
                    
                    noStroke();
                    fill(0, 0, 0);
                    textSize(18);
                    text("Always Day:", 15, 100);
                    fill(140, 138, 140);
                    textSize(14);
                    text("When enabled, night will never fall!", 15, 120);
                    
                    textSize(14);
                    text(Settings.alwaysDay? "On" : "Off", 205, 100);
                    
                    rect(135, 85, 45, 20, 5);
                    fill(97, 97, 97);
                    rect(137, 87, 41, 16, 5);
                    
                    if(!Settings.alwaysDay){
                        fill(186, 186, 186);
                        rect(137, 87, 20, 16, 5);  
                        
                        if(click && mouseX < 250 && mouseY > 140 && mouseY < 190){
                            Settings.alwaysDay = true; 
                            Settings.alwaysNight = false;
                        }
                    }else{
                        fill(186, 186, 186);
                        rect(158, 87, 20, 16, 5);  
                        
                        if(click && mouseX < 250 && mouseY > 140 && mouseY < 190){
                            Settings.alwaysDay = false;    
                        }
                    }
                // ]
                
                // Sound [
                    noFill();
                    stroke(120, 116, 116);
                    rect(250, 80, 250, 50);
                    
                    noStroke();
                    fill(0, 0, 0);
                    textSize(18);
                    text("Sound:", 265, 100);
                    fill(140, 138, 140);
                    textSize(14);
                    text("Disables noises.", 265, 120);
                    
                    textSize(14);
                    text(Settings.sound? "On" : "Off", 455, 100);
                    
                    rect(385, 85, 45, 20, 5);
                    fill(97, 97, 97);
                    rect(387, 87, 41, 16, 5);
                    
                    if(!Settings.sound){
                        fill(186, 186, 186);
                        rect(387, 87, 20, 16, 5);  
                        
                        if(click && mouseX > 250 && mouseY > 140 && mouseY < 190){
                            Settings.sound = true; 
                        }
                    }else{
                        fill(186, 186, 186);
                        rect(408, 87, 20, 16, 5);  
                        
                        if(click && mouseX > 250 && mouseY > 140 && mouseY < 190){
                            Settings.sound = false;    
                        }
                    }
                // ]
                
                // Hunger [
                    noFill();
                    stroke(120, 116, 116);
                    rect(-1, 140, 250, 50);
                    
                    noStroke();
                    fill(0, 0, 0);
                    textSize(18);
                    text("Hunger:", 15, 160);
                    fill(140, 138, 140);
                    textSize(13);
                    text("When disabled, you'll never go hungry!", 15, 180);
                    
                    textSize(14);
                    text(Settings.hunger? "On" : "Off", 205, 160);
                    
                    rect(135, 145, 45, 20, 5);
                    fill(97, 97, 97);
                    rect(137, 147, 41, 16, 5);
                    
                    if(!Settings.hunger){
                        fill(186, 186, 186);
                        rect(137, 147, 20, 16, 5);  
                        
                        if(click && mouseX < 250 && mouseY > 200 && mouseY < 250){
                            Settings.hunger = true;    
                        }
                    }else{
                        fill(186, 186, 186);
                        rect(158, 147, 20, 16, 5);  
                        
                        if(click && mouseX < 250 && mouseY > 200 && mouseY < 250){
                            Settings.hunger = false;    
                        }
                    }
                // ]
                
                // Day Lenth [
                    noFill();
                    stroke(120, 116, 116);
                    rect(250, 140, 250, 50);
                    
                    noStroke();
                    fill(0, 0, 0);
                    textSize(18);
                    text("Day Length:", 264, 160);
                    fill(140, 138, 140);
                    textSize(12);
                    text("Changes the time of a day and night cycle", 264, 180);
                    
                    rect(385 + 15, 145, 95, 20, 5);
                    fill(97, 97, 97);
                    rect(388 + 15, 147, 25, 16, 5);
                    rect(453 + 15, 147, 25, 16, 5);
                    rect(420 + 15, 147, 25, 16, 5);
                    
                    if(Settings.dayLength === 0.02){
                        fill(186, 186, 186);
                        rect(420 + 15, 147, 25, 16, 5); 
                        
                        fill(140, 138, 140);
                        textSize(14);
                        text("Med", 367, 160);
                        
                        if(click && mouseX > 250 && mouseY > 200 && mouseY < 250){
                            Settings.dayLength = 0.005;   
                        }
                    }else if(Settings.dayLength === 0.005){
                        fill(186, 186, 186);
                        rect(453 + 15, 147, 25, 16, 5);
                        
                        fill(140, 138, 140);
                        textSize(14);
                        text("Long", 365, 160);
                        
                        if(click && mouseX > 250 && mouseY > 200 && mouseY < 250){
                            Settings.dayLength = 0.06;    
                        }
                    }else if(Settings.dayLength === 0.06){
                        fill(186, 186, 186);
                        rect(388 + 15, 147, 25, 16, 5);
                        
                        fill(140, 138, 140);
                        textSize(14);
                        text("Short", 364, 160);
                        
                        if(click && mouseX > 250 && mouseY > 200 && mouseY < 250){
                            Settings.dayLength = 0.02; 
                        }
                    }
                // ]
                
                // One Life [
                    noFill();
                    stroke(120, 116, 116);
                    rect(-1, 200, 250, 50);
                    
                    noStroke();
                    fill(0, 0, 0);
                    textSize(18);
                    text("One Life:", 15, 220);
                    fill(140, 138, 140);
                    textSize(13);
                    text("When enabled, you will not respawn.", 15, 240);
                    
                    textSize(14);
                    text(Settings.oneLife? "On" : "Off", 205, 220);
                    
                    rect(135, 205, 45, 20, 5);
                    fill(97, 97, 97);
                    rect(137, 207, 41, 16, 5);
                    
                    if(!Settings.oneLife){
                        fill(186, 186, 186);
                        rect(137, 207, 20, 16, 5);  
                        
                        if(click && mouseX < 250 && mouseY > 260 && mouseY < 310){
                            Settings.oneLife = true;    
                        }
                    }else{
                        fill(186, 186, 186);
                        rect(158, 207, 20, 16, 5);  
                        
                        if(click && mouseX < 250 && mouseY > 260 && mouseY < 310){
                            Settings.oneLife = false;    
                        }
                    }
                // ]
                
                // Next Update Preview [
                    noFill();
                    pushMatrix();
                    translate(251, 0);
                    stroke(120, 116, 116);
                    rect(-1, 200, 250, 50);
                    
                    noStroke();
                    fill(0, 0, 0);
                    textSize(18);
                    text("v.1.1 Enabled:", 15, 220);
                    fill(140, 138, 140);
                    textSize(13);
                    text("This version is a WIP. Enable at risk.", 15, 240);
                    
                    textSize(14);
                    text(Settings.nextV? "On" : "Off", 205, 220);
                    
                    rect(135, 205, 45, 20, 5);
                    fill(97, 97, 97);
                    rect(137, 207, 41, 16, 5);
                    popMatrix();
                    
                    if(!Settings.nextV){
                        fill(186, 186, 186);
                        rect(388, 207, 20, 16, 5);  
                        
                        if(click && mouseX > 250 && mouseY > 260 && mouseY < 310){
                            Settings.nextV = true;    
                        }
                    }else{
                        fill(186, 186, 186);
                        rect(409, 207, 20, 16, 5);  
                        
                        if(click && mouseX > 250 && mouseY > 260 && mouseY < 310){
                            Settings.nextV = false;    
                        }
                    }
                // ]
                
                
                textAlign(CENTER);
                
                popMatrix();
                
                Button(430, 370, "Back", 25, 'menu', "rect", 122, 42, color(230, 230, 230, 80));
                
                
            }
        break;
        
        case 'win':
            {
                noStroke();
                rectMode(LEFT);
                
                winScroll += -0.8;
                  
                pushMatrix();
                translate(0, winScroll);
                
                textSize(50);
                fill(255, 255, 255);
                text("You Did it...", 250, 200);
                
                textSize(32);
                text("You repaired your chariot...", 250, 410);
                
                textSize(32);
                text("In " + dayCount + " days!", 250, 443);
                
                text("Now you can go home :)", 250, 548);
                
                text("But first", 250, 700);
                
                text("Subscribe and read these credits!", 250, 851);
                
                textSize(20);
                text("A Cozy Codes Production, by Eprony.\n\nInspired by mfre6427, who asked me to make a sequel.\n\nAll game Design and Mechanics by Eprony.\n\nAll game graphics designed or supervised by Eprony.\n\nThe following graphics designed by my bro, TheLastPanda#950:\nRocks\nSword\nStaff\nLarge Sword\nTroll Club\nZombie Blood Drop\nWood Icon\nPlant Icon\n\nClouds by FifthStateOfMatter\n\nA special thanks to:\nSynapse,\n who taught me how to use bitmaps. Couldn't have made this without you my friend :)\n\nLarry Serflaten,\nwho showed me how to create my pixel art to an image, without him, this game could barely run!\n\nThank you for playing!\n\nIf you enjoyed the game, subscribe for more.\n\nAny game ideas can be posted on my subscription page. A link is provided in the comments.\n\nI wish thou a fabulous day ;) \n-Eprony My Dear Sir", 50, 956, 400, 1277);
                
                Survivor(60, 2266, 4);
                
                popMatrix();
                
                
                
                Button(430, 370, "Quit", 25, 'menu', "rect", 122, 42, color(230, 230, 230, 80));
                
            }
        break;
        
        case 'credits':
            {
                noStroke();
                rectMode(LEFT);
                
                winScroll += -0.8;
                  
                pushMatrix();
                translate(0, winScroll - 500);
                
                fill(255, 255, 255);
                textSize(32);
                text("Please Subscribe!", 250, 851);
                
                textSize(20);
                text("A Cozy Codes Production, by Eprony.\n\nInspired by mfre6427, who asked me to make a sequel.\n\nAll game Design and Mechanics by Eprony.\n\nAll game graphics designed or supervised by Eprony.\n\nThe following graphics designed by my bro, TheLastPanda#950:\nRocks\nSword\nStaff\nLarge Sword\nTroll Club\nZombie Blood Drop\nWood Icon\nPlant Icon\n\nClouds by FifthStateOfMatter\n\nA special thanks to:\nSynapse,\n who taught me how to use bitmaps. Couldn't have made this without you my friend :)\n\nLarry Serflaten,\nwho showed me how to create my pixel art to an image, without him, this game could barely run!\n\nThank you for reading!\n\nIf you enjoyed the game, subscribe for more.\n\nAny game ideas can be posted on my subscription page. A link is provided in the comments.\n\nI wish thou a fabulous day ;) \n-Eprony My Dear Sir", 50, 956, 400, 1277);
                
                Survivor(60, 2266, 4);
                
                popMatrix();
                
                
                
                Button(430, 370, "Quit", 25, 'menu', "rect", 122, 42, color(230, 230, 230, 80));
                
            }
        break;
    
    }
    
    // Frame Rate {
    resetMatrix();
    textSize(13);
    if(!player.fight){
        fill(0, 0, 0);
    }else{
        fill(255, 255, 255);   
    }
    if(!info){
    text(round(this.__frameRate), 475, 15);
    }
    // }
    
    // Cursor {
    noStroke();
    rectMode(LEFT);
    fill(Mouse.borderColor);
    rect(1 * CursorSize * 3 + mouseX, 1 * CursorSize * 6 + mouseY, CursorSize * 3, CursorSize * 3);
    rect(1 * CursorSize * 2 + mouseX, 1 * CursorSize * 4 + mouseY, CursorSize * 1, CursorSize * 4);
    rect(1 * CursorSize * 1 + mouseX, 1 * CursorSize * 2 + mouseY, CursorSize * 1, CursorSize * 3);
    rect(1 * CursorSize * 0 + mouseX, 1 * CursorSize * 2 + mouseY, CursorSize * 2, CursorSize * 1);
    rect(1 * CursorSize * 0 + mouseX, 1 * CursorSize * 0 + mouseY, CursorSize * 2, CursorSize * 2);
    rect(1 * CursorSize * 1 + mouseX, 1 * CursorSize * 0 + mouseY, CursorSize * 2, CursorSize);
    rect(1 * CursorSize * 2 + mouseX, 1 * CursorSize + mouseY, CursorSize * 3, CursorSize);
    rect(1 * CursorSize * 4 + mouseX, 1 * CursorSize * 2 + mouseY, CursorSize * 4, CursorSize);
    rect(1 * CursorSize * 6 + mouseX, 1 * CursorSize * 3 + mouseY, CursorSize * 3, CursorSize * 3);
    rect(1 * CursorSize * 6 + mouseX, 1 * CursorSize * 6 + mouseY, CursorSize, CursorSize);
    fill(Mouse.mainColor);
    rect(1 * CursorSize + mouseX, 1 * CursorSize + mouseY, CursorSize, CursorSize);
    rect(1 * CursorSize * 2 + mouseX, 1 * CursorSize * 2 + mouseY, CursorSize * 2, CursorSize);
    rect(1 * CursorSize * 2 + mouseX, 1 * CursorSize * 3 + mouseY, CursorSize * 1, CursorSize);
    rect(1 * CursorSize * 3 + mouseX, 1 * CursorSize * 4 + mouseY, CursorSize * 1, CursorSize * 3);
    rect(1 * CursorSize * 4 + mouseX, 1 * CursorSize * 5 + mouseY, CursorSize * 1, CursorSize * 3);
    rect(1 * CursorSize * 3 + mouseX, 1 * CursorSize * 3 + mouseY, CursorSize * 4, CursorSize);
    rect(1 * CursorSize * 4 + mouseX, 1 * CursorSize * 4 + mouseY, CursorSize * 4, CursorSize);
    rect(1 * CursorSize * 5 + mouseX, 1 * CursorSize * 5 + mouseY, CursorSize , CursorSize);
    fill(255, 255, 255, 80);
    rect(1 * CursorSize * 4 + mouseX, 1 * CursorSize * 5 + mouseY, CursorSize , CursorSize);
    rect(1 * CursorSize * 3 + mouseX, 1 * CursorSize * 3 + mouseY, CursorSize , CursorSize);
    rect(1 * CursorSize * 4 + mouseX, 1 * CursorSize * 4 + mouseY, CursorSize * 2, CursorSize);
    // }
    
    // Keys & Clicks {
    click = false;
    quickKey[keyCode] = false;
    // }
    
    
};

if(inventory.Pcollected[0] !== true && inventory.Pcollected[1] !== true && inventory.Pcollected[2] !== true && inventory.Pcollected[3] !== true && inventory.pieces >= 4){
    background(255, 0, 0);
    throw {message: "NO CHEATING! Cmon really? :P"};    
}
}  