
var It_Can_Fly=false;//I dare ya to try it.


var wings=color(255, 200, 0);
var body=color(227, 201, 0);
var f=createFont("Arial Black");


function arms(){
pushMatrix();
translate(200,200);
rotate(random(0,12));
fill(wings);
rect(0,0,90,17,11);
popMatrix();

pushMatrix();
translate(200,200);
rotate(random(0,-12));
fill(wings);
rect(-90,0,90,17,11);
popMatrix();
}

function chicky(){
    arms();
    fill(body);
    rect(150,random(156,160),100,100,10);
    
    pushMatrix();
    translate(0,random(2,-2));
    fill(0);
    textSize(39);
    text("> <",200,200);
    fill(255, 68, 0);
    ellipse(200,219,79,26);
    ellipse(172,260,40,11);
    ellipse(224,260,40,11);
    fill(0);
    textFont(f,28);
    text("⌢",193,219);
    
    popMatrix();
    
}

function ground(){
    fill(17, 255, 0);
    rect(0,263,400,30);
    fill(222, 118, 0);
    rect(0,293,400,200);
}

draw= function() {
    background(0, 165, 235);
    ground();
    noStroke();
    textAlign(CENTER,CENTER);
    textFont(f);
    chicky();
    fill(0);
    textSize(32);
    text("I BELIEVE I CAN FLY",200,64);
    if(It_Can_Fly===true){
        background(0, 0, 0);
        fill(255);
        textSize(19);
        text("NEVER GONNA GIVE YOU UP\nNEVER GONNA LET YOU DOWN",200,200);
    }
};
