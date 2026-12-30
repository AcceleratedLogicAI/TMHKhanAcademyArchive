background(0,0,0);


function Rectangle(x,y,w,h,r,scales){
    pushMatrix();
        translate(x,y);
        rotate(r);
        scale(scales);
        rect(0,0,w,h);
    popMatrix();
}

function arrow(x,y,r,scales){
    pushMatrix();
        translate(x,y);
        rotate(r);
        scale(scales);
        rect(0,-1,100,3);
        quad(0,0,5,7,-20,0,5,-7);
        quad(94,0,104,6,133,5,122,-2);
        quad(94,0,104,-6,133,-5,122,2);
    popMatrix();
}

  

fill(255, 255, 255);
noStroke();



//Ground
rect(0,450,600,5);
for(var i = 0;i<600;i++){
    var grass = random(-1,3);
    rect(i*5,450,5,5+grass*5);    
}

rect(0,100,100,5);
for(var i = 0;i<20;i++){
    var grass = random(-1,3);
    rect(i*5,100,5,5+grass*5);    
}


//player
Rectangle(100,251,60,60,0,1);
Rectangle(109,315,40,86,-11,1);
Rectangle(134,367,29,86,66,1);
Rectangle(134,389,30,86,-41,1);
Rectangle(59,355,21,86,-97,1);
Rectangle(132,353,30,-86,-85,1);

//Chicken
pushMatrix();
    translate(104,74);
    rotate(26);
    scale(-1,1);
    Rectangle(0,0,50,20,0,1);    
    Rectangle(-21,-22,30,30,0,1);   
    Rectangle(-31,-12,30,12,0,1);  
    rotate(24);
    translate(0,-14);
    Rectangle(15,18,4,26,0,1);   
    Rectangle(28,18,4,26,0,1);   
popMatrix();


pushMatrix();
    translate(315,297);
    Rectangle(-17,-69,70,70,-4,1);  
    Rectangle(0,0,50,120,0,1);  
    Rectangle(-31,98,40,50,34,1);  
    Rectangle(-25,88,40,50,49,1);  

    Rectangle(47,119,40,50,-34,1);  
    Rectangle(49,119,40,50,-49,1);  
popMatrix();



pushMatrix();
    translate(522,302);
    Rectangle(-41,-66,70,70,-4,1);  
    Rectangle(-8,0,50,100,8,1);  
    Rectangle(-14,70,33,77,44,1);  
    Rectangle(0,102,33,77,-44,1);  
    Rectangle(-59,7,69,21,7,1);  
    Rectangle(-56,18,69,21,-2,1);  
popMatrix();


arrow(200,200,-18,0.6);
arrow(364,115,-41,0.6);
arrow(232,447,-66,0.6);
arrow(405,227,-29,0.6);
arrow(261,109,-29,0.6);
arrow(26,443,-61,0.6);
arrow(130,259,-61,0.6);
arrow(153,328,-9,0.6);