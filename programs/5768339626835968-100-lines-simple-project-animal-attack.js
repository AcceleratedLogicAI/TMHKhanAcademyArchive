var bodyX = 0;
var bodyY = 0;
var scaleT = 1;
var textS = 22;
var timeM = 0;

draw = function() {
    scale(scaleT);
    
    background(166, 236, 255);
    
    fill(0, 0, 0);
    noStroke();
    fill(255, 141, 10);
    
    //feet
    ellipse(bodyX +180,bodyY + 300,50,40);
    ellipse(bodyX + 240,bodyY + 300,50,40);
    
    //feet
    
    //head
    
    fill(0, 0, 0);
    rect(bodyX + 158,bodyY +85,100,90,200);
    
    //head
    
    //body and Whites
    
    fill(0, 0, 0);
    rect(bodyX +155,bodyY +132,105,165,70);
    
    fill(255, 255, 255);
    ellipse(bodyX + 204,bodyY +220,80,120);
    ellipse(bodyX +212,bodyY +220,80,120);
    
    ellipse(bodyX +208,bodyY +126,70,60);
    
    //body
    
    //face
    fill(0, 0, 0);
    ellipse(bodyX +193,bodyY +117,10,15);
    ellipse(bodyX +221,bodyY +117,10,15);
    
    fill(255, 111, 0);
    triangle(bodyX +199,bodyY +131,bodyX +209,bodyY +145,bodyX +218,bodyY +131);
    
    //face
    
    //arms
    fill(0, 0, 0);
    arc(bodyX +138,bodyY +205,54,85,-49,127);
    arc(bodyX +278,bodyY +205,54,85,49,227);
    //arms
    
    mouseClicked = function(){
    
     scaleT =4;
        bodyX = -158;
        bodyY = -90;
        textS = 0;
    
    };
    
    if(scaleT===4){
        
        timeM++;
        
        if(timeM > 400){
            
        bodyX = 0;
        bodyY = 0;
        scaleT = 1;
        textS = 22;
        timeM = 0;
            
            
        }
    }
    
   
    
    fill(0, 0, 0);
    textSize(textS);
    text("Don't Touch Him He Doesn't Like it!", 38, 61);
    

    
};