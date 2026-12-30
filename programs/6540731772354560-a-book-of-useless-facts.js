/**A totally random program I made for fun*/
/**It only took 15mins to finish it.*/
//THERE ARE LOUD SOUNDS! 
var currentScene;
var drawScene1 = function(){
    currentScene=1;
    background(24, 143, 139);
    fill(51, 99, 171);
    rect(80,50,430,100);
    textSize(30);
    fill(255, 255, 255);
    text("BOOK OF USELESS FACTS!",100,100);
    playSound(getSound("retro/boom1"));
};
var drawScene2 = function(){
    currentScene=2;
    background(24,143,139);
    text("A dragonfly has a lifespan of 1 day \nto a few months",50,100);
    playSound(getSound("retro/laser1"));
};
var drawScene3=function(){
    currentScene=3;
    background(24,143,139);
    text("Only one person in about one hundred \n million will live to be 116 or older.",40,100);
    playSound(getSound("retro/laser2"));
};
var drawScene4=function(){
    currentScene=4;
    background(24,143,139);
    text("Slinkies are about 82 feet long.",100,100);
};
var drawScene5=function(){
    currentScene=5;
    background(24,143,139);
    text("Your eyes blink around 20 times a \n minute.",50,100);
    playSound(getSound("retro/laser3"));
};
var drawScene6=function(){
    currentScene=6;
    background(24,143,139);
    text("A shrimp's heart is in its head.",100,100);
    playSound(getSound("retro/laser4"));
};
var drawScene7=function(){
    currentScene=7;
    background(24,143,139);
    text("Now that you know some random facts,\nit is the end of this random program!",50,50);
    playSound(getSound("rpg/metal-clink"));
};
var drawScene8=function(){
    currentScene=8;
    background(0, 0, 0);
    textSize(50);
    text("THE END",190,300);
    playSound(getSound("rpg/metal-clink"));
};
drawScene1();
mousePressed = function(){
    if(currentScene===1){
        drawScene2();
    }
    else if(currentScene===2){ 
        drawScene3();
    }
    else if(currentScene===3){
        drawScene4();
    }
    else if(currentScene===4){
        drawScene5();
    }
    else if (currentScene===5){
        drawScene6();
    }
    else if(currentScene===6){
        drawScene7();
    }
    else if(currentScene===7){
        drawScene8();
    }
    else if(currentScene===8){
        drawScene1();
    }
};
