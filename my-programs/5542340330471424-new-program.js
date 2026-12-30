/** Thanks to THe Paradox For the buttons
 * https://www.khanacademy.org/profile/kaid_1118387647375615687087981/
**/
var click = false;
var Button = (function(){
    var button = function(x, y, w, h, txt){
        this.x = x;
        this.y = y;
        
        this.w = w;
        this.h = h;
        
        this.txt = txt;
    };
    button.prototype.mouseIn = function(){
        return mouseX > this.x && mouseX < this.x + this.w &&
               mouseY > this.y && mouseY < this.y + this.h;
    };
    button.prototype.draw = function(){
        stroke(0);
        strokeWeight(1);
        noStroke();
        fill(this.mouseIn() ? color(190) : color(200));
        rect(this.x, this.y, this.w, this.h);
        
        fill(0);
        textAlign(CENTER, CENTER);
        text(this.txt, this.x + this.w/2, this.y + this.h/2);
    };
    
    return button;
})();

/*

 Create a button by typing
 
 var myButtonName = new Button(0, 0, 50, 50, "Your text goes here");
 
 the numbers at the beginning of the button are the x, y, width, and height of the button.
 
 Next, in your draw loop, type
 
 myButtonName.draw();
 
 To check if the button has been clicked, type
 
 if(myButton.mouseIn() && click){
     println("I've been clicked!");
 }

 */

var button1 = new Button(0, 0, 50, 50, "Hello");

draw = function() {
// The Background
background(0, 238, 255);
// The Head Piece
fill(68, 0, 255);
noStroke();
beginShape();
vertex(236, 109);
vertex(262, 50);
vertex(240, 89);
vertex(226, 89);
vertex(184, 44);
endShape();
// The Head
rect(172, 115, 118, 20);
triangle(247, 116, 171, 116, 216, 83);
triangle(291, 116, 211, 150, 246, 83);
// The Anntennae
triangle(184, 98, 175, 63, 166, 89);
triangle(284, 98, 291, 63, 298, 89);
    // The Eyes
    fill(255, 0, 0, 200);
    noStroke();
    triangle(210, 121, 227, 104, 177, 105);
    triangle(263, 121, 278, 104, 243, 105);
    // The Mask
    fill(214, 214, 214);
    strokeWeight(1);
    stroke(0, 0, 0);
    quad(239, 165, 239, 122, 183, 135, 183, 154);
    quad(239, 165, 239, 122, 280, 135, 280, 154);
    // The Side Things
rect(172, 134, 10, 20);
rect(279, 134, 10, 20);
// The Neck
    button1.draw();
    
    if(button1.mouseIn() && click){
       
    }
    
    click = false;
};

mouseClicked = function() {
    click = true;
};