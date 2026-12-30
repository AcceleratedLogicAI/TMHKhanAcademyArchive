//cs/pro/5733417664643072

// what art style do i do?
// ok i've decided to use all arcs (and text for the snek)
var swiftie = true; // just trust  me on this
var tattoo = function()
{
    textSize(30);
    text("♡",145,144);
    textSize(10);
    text("13",149,135);
};
// fun fact: arcs can be ellipses if you try really hard
var flamingo = function(x,y,w,h)
{
    pushMatrix();
    translate(x,y);
    scale(w,h);
    
    noStroke();
    // hidden eye
    fill(0);
    arc(131,81,10,10,168,375);
    
    // body
    fill(255, 161, 195);
    arc(228,200,150,122,0,194);
    // wing
    stroke(255, 79, 79);
    arc(242,200,100,100,-20,167);
    // neck
    noStroke();
    arc(178,193,50,102,90,271);
    arc(178,128,50,100,-90,90);
    // head
    arc(161,100,74,74,180,360);
    
    // beak
    fill(255, 201, 94);
    arc(136,95,52,14,74,256);
    // legs
    arc(200,256,5,235,0,180);
    arc(246,259,5,67,0,180);
    pushMatrix();
    rotate(63);
    arc(370,-87,5,147,0,180);
    popMatrix();
    
    // other eye
    fill(0);
    arc(164,80,10,10,168,375);
    
    // blush
    fill(255, 196, 196);
    arc(166,82,15,15,0,180);
    
    popMatrix();
};

// lets goooo i got to do the snake #reptv
var python = function(x,y,w,h)
{
    pushMatrix();
    translate(x,y);
    scale(w,h);
    fill(177, 194, 155);
    stroke(83, 150, 75);
    
    // body
    arc(241,165,48,100,-45,68);
    arc(200,200,148,50,-26,207);
    arc(200,183,134,40,-26,207);
    arc(200,169,122,33,-150,212);
    arc(200,169,91,12,0,350);
    
    // neck
    arc(167,122,50,100,68,284);
    arc(183,79,59,31,0,360);
    noFill();
    arc(188,122,42,90,116,217);
    
    // eyes
    fill(0);
    arc(177,74,15,15,0,180);
    arc(206,74,15,15,0,180);
    
    if (swiftie === true){
        tattoo();
    }

    popMatrix();
};

flamingo(-81,-45,1,1);
python(100,100,1,1);