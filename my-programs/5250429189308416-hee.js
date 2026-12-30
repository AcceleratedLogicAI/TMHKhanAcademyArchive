<!DOCTYPE html>
<!-- Started 7:55 PM August 10, 2021-->
<html> 
  <head>
    <title>hee</title> 
  </head>
  <body>

    <canvas id="mycanvas"></canvas> 
  </body>
 
  <script src="https://cdn.jsdelivr.net/processing.js/1.4.8/processing.min.js"></script> 
  <script>
  var program = function(processingInstance) {
    with (processingInstance) {
      size(300, 300); 
      /**https://www.khanacademy.org/computer-programming/subpage-for-the-multiverse-hero/4953095865843712**/
// The Variables
var x = 0;
draw = function() {
// Background
background(0, 217, 255);
pushMatrix();
scale(2, 2);
translate(-173, -115);
// The Hilt
fill(128, 0, 0);
noStroke();
rect(190, 190, 15, 30);
rect(170, 197.5, 20, 15);
// The Sword
fill(161, 161, 161);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
// The Text
textSize(7);
fill(0, 0, 0);
text("The Multiverse\n Programmers", 241, 206);

// The Hilt
fill(128, 0, 0);
pushMatrix();
translate(x, 0);
beginShape();
vertex(205, 200);
vertex(205, 215);
vertex(300, 215);
vertex(310, 210);
vertex(300, 200);
endShape();
popMatrix();
x++;
popMatrix();
};
    }};

  // Get the canvas that ProcessingJS will use
  var canvas = document.getElementById("mycanvas"); 
  // Pass the function to ProcessingJS constructor
  var processingInstance = new Processing(canvas, program); 
  </script>
</html>