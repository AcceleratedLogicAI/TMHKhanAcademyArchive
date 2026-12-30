// Vars
var point1x = 0;
var point1y = 10;
var point2x = 10;
var point2y = 20;
// Draw
draw = function() {
    // Background
    background(255, 255, 255);
    // Line
  strokeWeight(5);
  line(point1x, point1y, point2x, point2y);
  // Point2 stuff
  point2y = point2y + 1.1;
  point1y++;
  if (point2y >= 350){
  point2y = 350;

  } 
    if (point1y >= 350){
  point1y = 350;
  point1x++;
  } 
  // Cool stuff
  if (point2x >= point1x){
      
  }
   if (point2x <= point1x){
      point2x--;
  }
  if (point1x >= width){
      fill(0, 0, 0);
      textSize(30);
      text("TMH", width/2 - 20, height/2);
  }
  

};