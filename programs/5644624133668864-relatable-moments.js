//{
/*
    Made by - Addison
    
    Relatable Moments are fun to read, so I just thought, "Why not?" and here we are.
    
    I'm terribly sorry if it seems very low-quality. I meant to do this last Tuesday, but I ran out of time aaand, yeah. Sorry.
    
    Any more ideas would be appreciated!
    
    Hope you like it! - Addison
*/
//} PLEASE READ

//{
fill(0, 0, 0);
textSize(20);
textAlign(CENTER, CENTER);
textFont(createFont("Arial Black"));

var currentScene;

var drawScene1 =function(){
    currentScene = 1;
    background(69, 255, 205);
    textSize(38);
    fill(255, 255, 255);
    text("Funny/relatable\nmoments :)",200,200);
    fill(0, 0, 0);
    text("Funny/relatable\nmoments :)",202,199);
};

var drawScene2 =function() {
    currentScene = 2;
    background(161, 227, 214);
    textSize(19);
    fill(255, 255, 255);
    text("That moment on ur unit test when ur\ndoing so well and then u get one\nquestion wrong for the stupidest\nreason\n\nMe: NOOOOOOOOOOOOOOO!!",200,193);
    fill(0, 0, 0);
    text("That moment on ur unit test when ur\ndoing so well and then u get one\nquestion wrong for the stupidest\nreason\n\nMe: NOOOOOOOOOOOOOOO!!",202,192);
};

var drawScene3 =function() {
    currentScene = 3;
    background(47, 219, 222);
    fill(255, 255, 255);
    text("When u become so done w/ spoilers\nand u just don't care anymore",200,200);
    fill(0, 0, 0);
    text("When u become so done w/ spoilers\nand u just don't care anymore",202,199);
};

var drawScene4 =function() {
    currentScene = 4;
    background(173, 209, 250);
    textSize(19);
    fill(255, 255, 255);
    text("When u realize ur about to finish a\ngame which took you forever to play\n\n*starts thinking about life*",200,200);
    fill(0, 0, 0);
    text("When u realize ur about to finish a\ngame which took you forever to play\n\n*starts thinking about life*",202,199);
};

var drawScene5 =function(){
    currentScene = 5;
    background(84, 238, 255);
    fill(255, 255, 255);
    text("That moment when u were little\nand u thought just knowing the\nnames of some important scientists\nmade u a super genius",200,200);
    fill(0, 0, 0);
    text("That moment when u were little\nand u thought just knowing the\nnames of some important scientists\nmade u a super genius",202,199);
};

var drawScene6 =function(){
    currentScene = 6;
    background(0, 184, 245);
    fill(255, 255, 255);
    text("When u realize ur about to watch the\nfinal episode of ur fave show",200,200);
    fill(0, 0, 0);
    text("When u realize ur about to watch the\nfinal episode of ur fave show",202,199);
};

var drawScene7 =function() {
    currentScene = 7;
    background(79, 204, 202);
    fill(255, 255, 255);
    text("That moment u try to get ur mom\nto watch a movie trailer u saw\nand she says she'll see it just now\nbut then she takes forever\n\n*unhappy arm crossing*\n\n(idk if this is just me)",200,200);
    fill(0, 0, 0);
    text("That moment u try to get ur mom\nto watch a movie trailer u saw\nand she says she'll see it just now\nbut then she takes forever\n\n*unhappy arm crossing*\n\n(idk if this is just me)",202,199);
};

var drawScene8 =function() {
    currentScene = 8;
    background(16, 201, 230);
    fill(255, 255, 255);
    text("When the sequel to a movie/s u really\nlove is gonna be released soon but\nu still have to wait an agonizing week\ntil u get there\n\n\n#SpidermanNWH",200,192);
    fill(0, 0, 0);
    text("When the sequel to a movie/s u really\nlove is gonna be released soon but\nu still have to wait an agonizing week\ntil u get there\n\n\n#SpidermanNWH",202,191);
};

var drawScene9 =function() {
    currentScene = 9;
    background(99, 224, 255);
    fill(255, 255, 255);
    text("That moment when ur fave\nship comes true\n\nMe: OHHHHHHHHHHHH!",200,200);
    fill(0, 0, 0);
    text("That moment when ur fave\nship comes true\n\nMe: OHHHHHHHHHHHH!",202,199);
};

var drawScene10 =function(){
    currentScene = 10;
    background(122, 226, 255);
    fill(255, 255, 255);
    text("When you get a new toothbrush and\nyou brush your teeth for the first\ntime with it and the bristles are hard",200,200);
    fill(0, 0, 0);
    text("When you get a new toothbrush and\nyou brush your teeth for the first\ntime with it and the bristles are hard",202,199);
};

var drawScene11 =function(){
    currentScene = 11;
    background(175, 197, 199);
    fill(255, 255, 255);
    text("That moment when u wake up but ur\nstill tired but u know u have to get up",200,200);
    fill(0, 0, 0);
    text("That moment when u wake up but ur\nstill tired but u know u have to get up",202,199);
};

var drawScene12 =function() {
    currentScene = 12;
    background(79, 181, 204);
    fill(255, 255, 255);
    text("The sun at 5 AM: *nonexistent*\n\nThe sun at 5:15: hELLOOOOOOO",200,200);
    fill(0, 0, 0);
    text("The sun at 5 AM: *nonexistent*\n\nThe sun at 5:15: hELLOOOOOOO",202,199);
};

var drawScene13 =function() {
    currentScene = 13;
    background(79, 226, 255);
    fill(255, 255, 255);
    text("That moment u remember the name\nof one of ur favourite childhood\nTV shows\n\n*nostalgia x100000*",200,200);
    fill(0, 0, 0);
    text("That moment u remember the name\nof one of ur favourite childhood\nTV shows\n\n*nostalgia x100000*",202,199);
};

var drawScene14 =function() {
    currentScene = 14;
    background(136, 218, 240);
    fill(255, 255, 255);
    text("When u start sympathizing\nw/ the villain",200,200);
    fill(0, 0, 0);
    text("When u start sympathizing\nw/ the villain",202,199);
};

/**
var drawScene15 =function(){
    currentScene = 15;
    background(113, 172, 201);
    text("",200,200);
};

var drawScene16 =function(){
    currentScene = 16;
    background(127, 219, 240);
    fill(0, 0, 0);
    text("",200,200);
};

var drawScene17 =function() {
    currentScene = 17;
    background(79, 187, 204);
    text("",200,200);
};

var drawScene18 =function() {
    currentScene = 18;
    background(23, 152, 181);
    fill(255, 255, 255);
    text("",200,200);
};

var drawScene19 =function() {
    currentScene = 19;
    background(2, 161, 158);
    text("",200,200);
};

var drawScene20 =function(){
    currentScene = 20;
    background(9, 146, 161);
    fill(0, 0, 0);
    text("",200,200);
};

var drawScene21 =function(){
    currentScene = 21;
    background(42, 178, 199);
    text("",200,200);
};

var drawScene22 =function(){
    currentScene = 21;
    background(65, 221, 224);
    text("",200,200);
};
**///Just in case

drawScene1();

mouseClicked=function(){
    if (currentScene === 1) {
        drawScene2();
    }
    
    else if(currentScene === 2) {
        drawScene3();
    }
    
    else if(currentScene === 3) {
        drawScene4();
    }
    
    else if(currentScene === 4) {
        drawScene5();
    }
    
    else if(currentScene === 5) {
        drawScene6();
    }
    else if (currentScene === 6) {
        drawScene7();
    }
    
    else if(currentScene === 7) {
        drawScene8();
    }
    
    else if(currentScene === 8) {
        drawScene9();
    }
    
    else if(currentScene === 9) {
        drawScene10();
    }
    
    else if(currentScene === 10) {
        drawScene11();
    }
    
    if (currentScene === 11) {
        drawScene12();
    }
    
    else if(currentScene === 12) {
        drawScene13();
    }
    
    
    else if(currentScene === 13) {
        drawScene14();
    }
    /**
    else if(currentScene === 14) {
        drawScene15();
    }
    
    else if(currentScene === 15) {
        drawScene16();
    }
    else if (currentScene === 16) {
        drawScene17();
    }
    
    else if(currentScene === 17) {
        drawScene18();
    }
    
    else if(currentScene === 18) {
        drawScene19();
    }
    
    else if(currentScene === 19) {
        drawScene20();
    }
    
    else if(currentScene === 20) {
        drawScene21();
    }
    
    else if(currentScene === 21) {
        drawScene22();
    }
    
    else if(currentScene === 22) {
        drawScene1();
    }
    **///Precautions, precautions
};
//} THE EXTREMELY SHORT CODE (FOR ME AT LEAST)
