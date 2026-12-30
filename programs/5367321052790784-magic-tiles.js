//{
var tile=[];var n=120;var p=-10;var score=0;var scene="MENU";var nn=color(255, 238, 0); var ii = color(255, 0, 0); var cc = color(255, 0, 0);
var d=color(255, 0, 0);
var h=0; var mode=""; var sound=0;
var speed=1;var record=0;var newrecord=false; var boom=0;
draw= function() {
background(255, 0, 0);
frameRate(0);
for(var b=0;b<700;b++){
    stroke(lerpColor(d,nn,b/700));
    line(0,b,700,b);} if(sound===1){playSound(getSound("rpg/coin-jingle")); sound=0;
    }if(sound===2){playSound(getSound("rpg/coin-jingle"));
    sound=0;}if(sound===3){playSound(getSound("rpg/coin-jingle"));
    sound=0;}if(sound===4){playSound(getSound("rpg/coin-jingle"));
    sound=0;}if(sound===5){playSound(getSound("rpg/coin-jingle"));
    sound=0;}
frameRate(0);if(scene==="MENU"){fill(255, 255, 255);textFont(createFont("Inpact Italic",80));text("MAGIC TILES",117,200);textFont(createFont("Inpact Italic",50));text("PLAY",279,458);if(mouseIsPressed&&mouseX>281&&mouseX<281+125&&mouseY>416&&mouseY<416+46){scene="HARDY";}}if(scene==="HARDY"){fill(0, 255, 94);rect(154,200,150,50);
fill(251, 255, 0);rect(299,200,150,50);
fill(255, 0, 0);rect(449,200,150,50);
    fill(255, 255, 255);
    text("PICK YOUR DIFFICULTY LEVEL!", 152, 397);
  
    textFont(createFont("Inpact Italic",30));
    text("   EASY      MEDIUM  EXTREME",163,237);
    if(mouseIsPressed&&mouseX>154&&mouseX<154+150&&mouseY>200&mouseY<200+50){
    mode="EASY";
    speed=4;
    scene="GAME";
    boom=2;
    }
    if(mouseIsPressed&&mouseX>304&&mouseX<304+150&&mouseY>200&mouseY<200+50){mode="MEDIUM";
    speed=6;
    scene="GAME";
    boom=4;
    }
    if(mouseIsPressed&&mouseX>452&&mouseX<452+150&&mouseY>200&mouseY<200+50){mode="EXTREME";
    speed=10;
    scene="GAME";
    boom=5;
    }
    }
    if(scene==="GAME"){
    if(mode==="EASY"){
    speed+=0.01;
    }
    if(mode==="MEDIUM"){
    speed+=0.05;
    }
    if(mode==="EXTREME"){
    speed+=0.07;
    }
    p+=boom;
    textSize(40);
    text("SCORE: "+score,30,88);
    if(p%n===0){
    tile.push(
        {
        x:random(0,610),
        y:0,
        }
        
        );
        n = constrain(n - 1, 10, 80);
        if(n<0){n=30;}
    }for(var t = tile.length-1; t>=0; t--){var tiles=tile[t];fill(255, 255, 255);rect(tiles.x,tiles.y,90,130);tiles.y+=speed;if(mouseIsPressed&&mouseX>+tiles.x&&mouseX<+tiles.x+90&&mouseY>+tiles.y&&mouseY<+tiles.y+130){tile.splice(t,1);score+=5;sound=floor(random(1,5));}if(tiles.y>700){scene="SCORE";tile.splice(t,1);}}   }if(scene==="SCORE"){
    fill(255, 255, 255);
    text("SCORE: "+score,200,200);
    text("HIGHSOCRE: "+record,164,256);
    if(score>record){
    newrecord=true;
    }
    if(newrecord===true){
    record=score;
    fill(255, 0, 0);
    text("NEW RECORD",202,346);
    }
    fill(255, 255, 255);
    text("MENU",279,458);
    if(mouseIsPressed&&mouseX>281&&mouseX<281+125&&mouseY>416&&mouseY<416+46){
    scene="MENU";
    n=100;
    score=0;
    speed=1;
    newrecord=false;
    tile=[];
    }
    }
};

if(height<699){
    throw{
    message:"\"Make the screen bigger with:\" ?height=700&width=700&editor=no"
    };
}
//}
