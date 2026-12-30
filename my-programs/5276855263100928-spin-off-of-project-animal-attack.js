var bodyX = 171;
var bodyY = 220;
var bodyW = 117;
var bodyH = bodyW/3;
noStroke();
draw = function() {
    background(207, 254, 255);
    rotate(10);
    
    fill(230, 209, 0);
    ellipse(bodyX+23, bodyY-60, bodyH+2, 55); // face
    
    ellipse(bodyX+56,bodyY+31,30,23);
    ellipse(bodyX-56,bodyY-33,30,23);
    ellipse(bodyX-54,bodyY+31,30,23);
    ellipse(bodyX+66,bodyY-21,30,23);
    
  
    fill(231, 240, 235);
    ellipse(bodyX, bodyY, bodyW, 131);
    fill(30, 107, 63);
    
    ellipse(bodyX, bodyY, bodyW-10, 121);
    // body
    fill(31, 27, 27);
    ellipse(bodyX+27,bodyY-75,6,6);
   /*bodyX++;
   bodyY--;*/
   
   
};
