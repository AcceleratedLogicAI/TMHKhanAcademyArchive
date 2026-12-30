var i;
var j;
var k;

var i2;
var j2;
var k2;

var i_f;
var j_f;
var k_f;

var magA;
var magB;

var comA;
var comB;

var dot;

var theta;
var theta2;

var draw = function() {
    background(255, 255, 255);
    fill(0, 0, 0);
    
    textAlign(LEFT,LEFT);
    
    i = 2;
    j = -2;
    k = 5;
    
    i2 = -6;
    j2 = 7;
    k2 = -2;
    
    i_f = i * i2;
    j_f = j * j2;
    k_f = k * k2;
    
    magA = sqrt(pow(i,2) + pow(j,2) + pow(k,2));
    magB = sqrt(pow(i2,2) + pow(j2,2) + pow(k2,2));
    
    dot = i_f + j_f + k_f;
    
    angleMode = "degrees";
    theta = acos(dot/(magA*magB));
    angleMode = "radians";
    theta2 = acos(dot/(magA*magB));
    
    text("i: "+i, 10,10);
    text("j: "+j, 10,30);
    text("k: "+k, 10,50);
    
    text("i2: "+i2, 60,10);
    text("j2: "+j2, 60,30);
    text("k2: "+k2, 60,50);
    
    text("magA: "+magA, 10,100);
    text("magB: "+magB, 10,120);
    
    textAlign(CENTER,CENTER);
    
    text("< "+i+", "+j+", "+k+" > ᛫ < "+i2+", "+j2+", "+k2+" >",100,150);
    line(10,160,190,160);
    text("√( "+i+"², "+j+"², "+k+"² ) * √( "+i2+"², "+j2+"², "+k2+"² )",100,170);
    text("=",200,160);
    text(dot,250,150);
    line(210,160,290,160);
    text("√("+((pow(i,2) + pow(j,2) + pow(k,2))*(pow(i2,2) + pow(j2,2) + pow(k2,2)))+")",250,170);
    text("=",300,160);
    text("cosθ ",350,160);
    
    textAlign(LEFT,CENTER);
    text("θ ",10,230);
    text("=",20,230);
    text("acos("+(dot/(magA*magB))+")",30,230);
    
    text("θ = " + theta + "°", 10,270);
    text("θ = " + theta2 + " radians", 10,290);
};
