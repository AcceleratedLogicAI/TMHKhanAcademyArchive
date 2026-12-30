//I'm still lurking around Khan Academy though y'all forgot me :)
/** 
 * Have some many WIP games I'm hoping to finish in the next month so stay tuned!
 * 
 * This quote is actually an original quote by me :o
**/
draw = function() {
    background(186, 211, 255);
    fill(0, 0, 0);
    textAlign(CENTER,CENTER);
    textFont(createFont("Trebuchet MS"));
    textSize(50);
    text("Forgotten",150,50);
    textSize(35);
    text("but",350,150);
    text("never",50,250);
    textSize(60);
    text("gone.",300,350);
    stroke(0, 0, 0);
    strokeWeight(3);
    line(100,100,300,100);
    line(300,100,300,300);
    line(300,300,100,300);
    line(100,300,100,100);
    //Inside the Box (or so it seems)
    for(var i = 120; i < 300; i += 20){
        stroke(255, 255, 255);
        line(110,i,290,i);
    }
    noStroke();
    //Sun
    fill(255, 183, 0);
    ellipse(200,150,120,120);
    fill(87, 41, 0);
    beginShape();
    vertex(150,300);
    vertex(175,280);
    vertex(200,200);
    vertex(230,150);
    vertex(240,200);
    vertex(230,250);
    vertex(240,275);
    vertex(250,300);
    endShape();
    fill(0, 112, 13);
    ellipse(210,150,50,50);
    ellipse(230,170,60,50);
    ellipse(250,170,50,50);
};