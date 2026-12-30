//makes the 3d graphics, the worse the graphics are, the faster it runs, the more you divide width and height, the worse the graphics get
var g = createGraphics(width, height, P3D);
var rot = 0;

//adds shading, it's not necessary
g.lights();

draw = function() {
    //the background and camera is necessary to be able to see 3D objects. You can change the background, but if you change the numbers on the camera then it won't work
    g.background(255, 0, 0);
    g.camera(0, 0, 0, 0, 0, -1, 0, 1, 0);
    
    //g.translate is used to move things
    //g.translate(x, y, z)
    g.translate(0, 0, -80);
    //g.rotateX, g.rotateY, and g.rotateZ rotate the objects
    //rotate around the X axis
    g.rotateX(-0.4);
    //rotate around the Y axis
    g.rotateY(rot/20);
    //P3D has many built in functions like fill and stroke
    g.fill(255, 0, 255);
    g.stroke(0, 255, 191);
    //g.beginShape() and g.endShape(CLOSE) are used to make custom shapes, g.beginShape() has different modes but if you leave it empty it works fine most of the time
    g.beginShape();
    //g.vertex is used to plot the points in the shape
    g.vertex(0, -25, 0);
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
    g.box(10, 10, 10);
    g.translate(10, 0, 10);
    g.noStroke();
    //g.sphere(radius)
    g.sphere(5);
    
// Makes Image
    imageMode(CENTER);
    image(g, width/2, height/2, width, height);
    
    rot++;
};
