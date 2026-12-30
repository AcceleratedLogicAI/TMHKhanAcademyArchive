// Animation
var x=50; //variable
noStroke();
draw= function() //loop
{
    background(0, 5, 30); //refresh
   fill(115, 115, 115);
    rect(0,126,398,108);
   fill(227, 204, 0);
    rect(28,163,46,20);
    rect(96,163,46,20);
    rect(162,163,46,20);
   fill(0, 0, 0);
    ellipse(x, 151, 42, 39);
    ellipse(x+70, 151, 42, 39);
    fill(252, 244, 244);
    ellipse(x, 151, 20, 20);
    ellipse(x+70, 151, 20, 20);
    fill(13, 13, 13);
    rect(x-84,92,189,43,59); //bottom
    rect(x-16,57,96,41,59); //top
    fill(28, 28, 28);
    rect(x-8,62,82,29,59);  //window
    fill(20, 2, 2);
    ellipse(x+50,80,22,27);
  
   
 x++; //increments
    if (x>400) { x=0;} //condition
};