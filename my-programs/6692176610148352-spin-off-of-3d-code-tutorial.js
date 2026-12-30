
var g = createGraphics(width/2, height/2, 2);
var move = 0;

draw = function() {
    g.background(255, 255, 255);
    g.camera(0, 0, 0, 0, 0, -1, 0, 1, 0);
    

    g.translate(0, 0, -80);
   
    g.rotateX(-0.4);

    g.rotateY(move/20);

    g.fill(255, 0, 255);
    g.stroke(0, 255, 191);

    g.beginShape();
    g.vertex(33, -25, 0);
    g.vertex(0, -20, 5);
    g.vertex(5, -20, 0);
    g.vertex(0, -25, 0);
    g.vertex(0, -20, -5);
    g.vertex(-5, -20, 0);
    g.vertex(0, -25, 0);
    g.vertex(0, -20, 5);
    g.vertex(-5, -20, 0);
    g.vertex(0, -25, 0);
    g.vertex(0, -20, -5);
    g.vertex(5, -20, 0);
    g.endShape(CLOSE);
    //g.box(width, height, depth)
    g.fill(255);
    g.box(-18, -18, 43);
    g.translate(14, 0, 10);
    g.noStroke();
    //g.sphere(radius)
    g.sphere(5);
    
    //this puts the 3d image onto the screen
    imageMode(CENTER);
    image(g, width/2, height/2, width, height);
    
    move++;
    move = false;
};
