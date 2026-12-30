/** it's very bad code, if you would see it as such. I'm not a really good programmer...
 * P.S Credit to CodingChamp01 for helping out! :D
 * 
**/

//STORY (if anyone is interested):
/**
 * Far from the reaches of common travelers, lies a shrouded land so distant, any attempts to reach it are futile. Tales of it has spread across many lands, with many young travelers waiting to try and reach it.
 * Here we have Benjamin. A young boy that lived in the peaceful village of Akun. He was a bookworm, and loved to read all sorts of legends that came from distant places. When the tale of The Farland reached the borders of his town, Benjamin was one of the first to hear about it. 
 * Little Benjamin was very excited about this news, and immediately rushed back home to tell his parents. To his very disapointment, his parents didn't believe in a single word, and forbid little Benjamin from leaving the house ever since.
 * But, Benjamin was one rebelious kid.
 * He packed up every single prized possesion and tools he had, stuffed every single one of his rations into his bag, and left the house. He aimed for the north, for that's where the legends said The Farland lies. 
 * After weeks of fighting through harsh blizzards, climbing towering mountains, and running through plains, little Benjamin finally arrived at his destination: The Farland. How he got there without getting lost remains a mystery. 
 * The gates of the Farland were two towering mountains, their surface smooth and sporting the shade of dark teal. Little Benjamin's eyes widened as he walked between them, his mind filling with what he imagined on the other end. 
 * The sky was a shade of teal, the ground was smooth and made out of some kind of dark teal rock, and there were mountains everywhere. Ranges of them sprawled across the beautiful landscape, single ones towering over the short greenery under, and even some shorter ones that Benjamin could climb on. 
 * Mist was everywhere, but not too thick, or too thin. Just right for little Benjamin to see the landscape through. 
 * Even with all this mystical aura, there was one thing that Benjamin found interesting no matter what: the yellow runes floating around. They came in all shapes and sizes. Some as small as Benjamin's fingers, some as big as he is. They were all very diverse, none of them were the same.
 * Benjamin was admiring a rune shaped like a triangle, when suddenly, something caught his eye. It was another rune, but unlike the others, it seemed lively and was doing some sort of squiggle as if it was waving towards Benjamin.
 * Intrigued, Benjamin ran over to it, just to watch it float around him like a fly. Then, the rune floated away from him, doing a gesture that seemed like it wanted Benjamin to follow it. Little Benjamin followed, and the rune led him deeper into The Farland.
**/

// the worst code ever{
var currentScene = 0;

mouseClicked = function(){
    currentScene ++;
};


function titleScene(){

background(22, 99, 98);

//Mountain in the back{
    var incAmount = 0.01;

    stroke(0, 61, 55);
    for (var t = 0; t < incAmount*width; t += incAmount) {
        var n = noise(t);
        var y = map(n, 0.32, 0.5, 50, height/1);
        rect(t*100, height-y, 1, y);
    }
    
   
   //stroke(0, 28, 25);
//}

//doors {
noStroke();

//center door
fill(0, 48, 43);
rect(153,149,102,177);
arc(204,149,102,116,-180,0);

fill(0, 36, 32);
rect(184,158,40,146);
arc(204,158,40,68,-180,0);


//right door
fill(0, 46, 41);
rect(286,180,90,176);
arc(331,180,90,100,-180,0);

fill(0, 36, 32);
rect(315,186,32,146);
arc(331,187,32,60,-180,0);


//left door
fill(0, 46, 41);
rect(26,180,90,131);
arc(71,180,90,100,-180,0);

fill(0, 36, 32);
rect(54,186,32,146);
arc(70,187,32,60,-180,0);

//}

//lower mountain {
stroke(0, 41, 37);
     for (var v = 0; v < incAmount*width; v += incAmount) {
        var p = noise(v);
        var a = map(p, -1.0, 0.8, -255, height/2);
        rect(v*100, height-a, 1, a);
    }
//}    

//title{
noFill();
stroke(255, 245, 54);
strokeWeight(3);

//T
line(50,144,50,113);
line(76,127,50,127);

//H
line(76,103,50,103);
line(64,103,64,48);
line(76,82,50,82);

//E
line(76,67,50,67);
line(50,67,50,47);
line(76,67,76,47);


//F
line(85,144,85,47);
line(127,47,85,47);
line(106,87,85,87);

//a
arc(129,124,33,40,-335,-29);
arc(157,125,28,40,-245,-120);

//r
line(165,144,165,105);
arc(180,125,30,40,-169,-69);

//l
line(192,32,200,32);
line(200,144,200,32);
line(200,144,208,144);

//a2
arc(235,124,33,40,-335,-29);
arc(264,125,28,40,-245,-120);

//n
line(273,105,273,144);
arc(288,125,28,40,-169,-19);
line(301,118,301,144);

//d
arc(332,124,33,40,-335,-29);
line(347,144,347,32);
//}

//runes{

//main rune
strokeWeight(2);
line(226,191,226,222);
line(219,222,233,222);
line(220,212,232,212);
line(219,203,233,203);
line(233,191,233,203);
line(219,191,219,203);

//secondary rune
line(113,220,113,238);
line(122,216,113,230);
line(105,216,112,230);
line(121,242,113,230);
line(105,242,113,230);

//third rune
line(300,215,300,242);
line(294,237,305,237);
line(294,221,305,221);
line(297,229,302,229);

//}

//that one guy on a mountain{
fill(255, 255, 255);

noStroke();
ellipse(200,243,21,21);

stroke(255, 255, 255);

strokeWeight(3.5);
line(202,267,206,283);
line(200,265,197,283);

line(200,255,210,267);
line(200,255,192,267);

strokeWeight(5);
line(200,243,200,267);


//}
}

function gateScene(){
    
    background(22, 99, 98);
    
    noStroke();
    
    //the two mountains{
    fill(0, 61, 55);
    triangle(256,400,337,46,416,400);
    triangle(234,400,311,91,416,400);
    triangle(334,400,367,128,416,400);
    triangle(239,400,271,209,333,400);
    
    triangle(-19,400,67,46,146,400);
    triangle(-19,400,46,46,146,400);
    triangle(43,400,103,106,172,400);
    
 //}
 
    fill(0, 41, 37);
    rect(-7,364,413,50);
    
    //tree1{
    noStroke();
    fill(0,41,37);
    rect(263,297,20,74);
    
    //leaves
    ellipse(274,298,60,60);
    ellipse(291,281,60,60);
    ellipse(250,272,60,60);
    ellipse(291,259,60,60);
    //}
    
    //tree2{
    rect(113,297,20,74);
    
    //leaves
    ellipse(102,292,60,60);
    ellipse(140,292,60,60);
    ellipse(107,266,60,60);
    ellipse(132,259,60,60);
    //}
    
    //white guy{
    fill(255, 255, 255);
    ellipse(201,340,15,15);
    
    strokeWeight(4);
    stroke(255, 255, 255);
    line(201,340,201,355);
    
    strokeWeight(2);
    line(202,354,203,368);
    line(200,354,199,368);
    
    line(201,348,207,357);
    line(201,348,195,357);
    //}
}

function spireScene(){
    //white guy wanders to a spire-filled area where a tree is
    //(tree is dark themecolored, with some light themecolor berries/ellipses)

    
    background(22, 99, 98);
    fill(0, 61, 55);
    
    var incAmount = 0.01;
    
    stroke(0, 61, 55);
    for (var q = -15; q < incAmount*width; q += incAmount) {
        var n = noise(q);
        var x = map(n, 0.32, 0.5, 47, height/1.1);
        rect(q*-27, height-x, 1, x);
    }
    
    
    fill(0, 41, 37);
    rect(-6,364,410,50);
    
    //the tree{
    
    //tree trunk
    noStroke();
    beginShape();
    
    noFill();
    stroke(0, 41, 37);
    
    fill(0, 41, 37);
    vertex(165,400);
    noFill();
    arc(150,297,33,200,101,267);
    
    fill(0, 41, 37);
    vertex(150,200);
    
    vertex(100,200);
    vertex(105,384);
    endShape();
    
    //leaves
    noStroke();
    fill(0, 46, 41);
    ellipse(162,169,80,80);
    ellipse(136,220,80,80);
    ellipse(99,146,80,80);
    
    
    fill(0, 41, 37);
    ellipse(127,184,60,60);
    ellipse(63,208,60,60);
    ellipse(163,181,60,60);
    ellipse(140,216,60,60);
    ellipse(104,225,60,60);
    ellipse(62,184,60,60);
    ellipse(79,153,60,60);
    ellipse(122,153,60,60);
    ellipse(88,187,60,60);
    ellipse(175,207,60,60);
    
    fill(0, 46, 41);
    ellipse(88,226,60,60);
    ellipse(101,130,30,30);
    ellipse(133,130,30,30);
    
    fill(0, 41, 37);
    ellipse(76,205,60,60);
    ellipse(123,152,60,60);
    
    
    //berries
    fill(199, 255, 249);
    ellipse(169,244,10,10);
    ellipse(51,231,10,10);
    ellipse(195,221,10,10);
    ellipse(97,251,10,10);
    ellipse(150,194,10,10);
    ellipse(89,138,10,10);
    ellipse(79,203,10,10);
    ellipse(187,154,10,10);
//}    
    
    //white guy{
    fill(255, 255, 255);
    ellipse(228,327,21,21);
    
    stroke(255, 255, 255);
    strokeWeight(5);
    
    line(228,327,228,349);
    
    strokeWeight(3.5);
    line(228,349,227,363);
    line(229,349,232,363);
    
    line(228,338,236,349);
    line(228,338,223,349);
//}
    
}

//Farlander variables
var pulseSpeed = 0.2;
     var orbSize=15;

function theFarlanderScene (){
    //the white guy meets a cloaked farlander 
    //(dark greyish color, themecolor hood thing that goes down to his feet, carry some sort of staff)

     
    background(22, 99, 98);
    
    //mountains in the back{
    stroke(0, 61, 55);
    var incAmount = 0.01;
    
    for (var v = 0; v < incAmount*width; v += incAmount) {
        var p = noise(v);
        var a = map(p, -0.3, 0.8, -153, height/0.8);
        rect(v*100, height-a, 1, a);
    }
   //}
   
   //tree1{
   noStroke();
    fill(0, 41, 37);
    rect(200,269,20,100);
    
    //leaves
    ellipse(195,267,60,60);
    ellipse(231,271,60,60);
    ellipse(171,239,60,60);
    ellipse(234,233,60,60);
    ellipse(195,217,60,60);
    ellipse(253,252,60,60);
    
    //}
    
    //tree2{
    rect(69,269,20,100);
    
    //leaves
    ellipse(94,247,60,60);
    ellipse(60,249,60,60);
    ellipse(77,208,60,60);
    ellipse(72,263,60,60);
    ellipse(105,212,60,60);
    //}
    
    //tree3{
    rect(300,269,20,100);
    
    //leaves
    ellipse(307,259,60,60);
    ellipse(347,248,60,60);
    ellipse(285,233,60,60);
    ellipse(323,222,60,60);
    ellipse(275,262,60,60);
    ellipse(324,267,60,60);
    ellipse(284,215,60,60);
    //}
    
    fill(0, 41, 37);
    rect(-6,364,410,50);
    
    //the farlander{
    
    //cloak{
    noStroke();
    fill(0, 41, 30);
    
    beginShape();
    vertex(114,306);
    vertex(115,329);
    vertex(119,333);
    vertex(127,364);
    vertex(149,362);
    vertex(150,311);
    
    vertex(143,292);
    vertex(125,290);
    endShape();
    //}
    
    //the staff{
    
    fill(0, 194, 168);
    ellipse(113,312,orbSize,orbSize);
    
    orbSize += pulseSpeed;
    
    if(orbSize > 25 || orbSize < 15){
        pulseSpeed = -pulseSpeed;
    }
   
   
    
    strokeWeight(5);
    stroke(0, 48, 42);
    line(113,315,117,363);
    
    noStroke();
    fill(0, 161, 140);
    ellipse(113,312,10,10);

    //}
    
    //farlander{
    fill(0, 26, 23);
    ellipse(132,310,29,29);
    
    strokeWeight(8);
    stroke(0, 26, 23);
    line(132,315,132,341);
    
    strokeWeight(4);
    line(134,336,136,365);
    line(130,336,131,365);
    
    line(133,324,141,346);
    line(133,324,117,338);
    
    //}
    //}
    
    //White guy{
    noStroke();
    fill(255, 255, 255);
    ellipse(271,321,21,21);
    
    stroke(255, 255, 255);
    strokeWeight(5);
    
    line(271,321,271,347);
    
    strokeWeight(3.5);
    line(272,337,274,365);
    line(271,341,269,365);
    
    line(271,331,279,347);
    line(271,333,265,347);
    //}
    
}

function farlandVillageScene(){
    //farlander leads white guy to the village 
    //(tree/mountainous background, dark themecolor houses, farlander color villagers)
    
    background(22, 99, 98);
    
    noStroke();
    
    //houses{
    
    //house1
    fill(0, 51, 47);
    rect(151,297,120,70);
    
    
    //}
    
    fill(0, 41, 37);
    rect(-6,364,410,50);

}

draw = function() {
    switch(currentScene){
        case 0:
            titleScene();
            break;
        case 1:
            gateScene();
            break;
        case 2:
            spireScene();
            break;
        case 3:
            theFarlanderScene();
            break;
        case 4:
            farlandVillageScene();
            break;
    }
};

titleScene();
//}

