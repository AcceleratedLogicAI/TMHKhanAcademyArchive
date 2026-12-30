//restart the program if the plane doesn't show up at first

colorMode(HSB);
var h, s, b;
noFill();

//Calculate how many rows and columns of terain there should be
var scl = width/60;
var rows = height/scl;
var cols = width/scl+1;
var yOffset = 15;

var angle = 60;         //Angle of the terrain

var terrain = [];       //Stores the elevation at every point
var elevation = 100;    //Max/min elevation

var noiseScale = 0.1;

var fly = 0;            //Offset to make it look like it's flying

//The points and edges that make up the paper plane model
var nodes = [[0,15,-60],[-5,0,-60],[-30,0,-65],[0,0,0],[30,0,-65],[5,0,-60]];
var edges = [[0,1],[0,3],[0,5],[1,2],[1,3],[2,3],[3,4],[3,5],[4,5]];

var posX, exPosX = 300; //Starting x position of the plane
var posY = 200;         //Starting y position of the plane
var xBoundary = 565;    //Left/right boundary for plane's position

//Angle stuff for rotating the plane
var yAngle = 0;
var pYAngle = 0;
var maxYAngle = 20;
var zAngle = 0;
var pZAngle = 0;
var maxZAngle = 10;

//The three functions that rotate the plane to a certain angle
var rotateX3D = function(theta) {
    for (var i = 0; i < nodes.length; i++) {
        var y = nodes[i][1];
        var z = nodes[i][2];
        nodes[i][1] = y*cos(theta) - z*sin(theta);
        nodes[i][2] = z*cos(theta) + y*sin(theta);
    }
};

var rotateY3D = function(theta) {
    for (var i = 0; i < nodes.length; i++) {
        var x = nodes[i][0];
        var z = nodes[i][2];
        nodes[i][0] = x*cos(theta) - z*sin(theta);
        nodes[i][2] = z*cos(theta) + x*sin(theta);
    }
};

var rotateZ3D = function(theta) {
    for (var i = 0; i < nodes.length; i++) {
        var x = nodes[i][0];
        var y = nodes[i][1];
        nodes[i][0] = x*cos(theta) - y*sin(theta);
        nodes[i][1] = y*cos(theta) + x*sin(theta); 
    }
};

//Draw the plane using the nodes and edges above
var drawPlane = function(x, y, s) {
    stroke(0,0,255);
    strokeWeight(3);
    for (var i = 0; i < edges.length; i++) {
        line(nodes[edges[i][0]][0]*s+x,nodes[edges[i][0]][1]*s+y,
        nodes[edges[i][1]][0]*s+x,nodes[edges[i][1]][1]*s+y);
    }
};

//Make the terrrain array 2D
for (var x = 0; x < cols; x++) {
    terrain.push([]);
    for (var y = 0; y < rows+1; y++) {
        terrain[x].push([]);
    }
}

rotateX3D(25);  //Starting rotation of the plane

var draw = function() {
    fly += 0.5; //Fly forward
    background(0, 0, 0);
    
    //Update elevation values in terrain[] using Perlin noise
    for (var x = 0; x < cols; x++) {
        for (var y = 0; y < rows+1; y++) {
            terrain[x][y]=map(noise(x*noiseScale,
            (y+fly)*noiseScale), 0, 1, -elevation, elevation);
        }
    }
    
    //Draw the terrain
    for (var y = 0; y < rows; y++) {
        //Depending on distance change hue, saturation, brightness
        h = map(y, 0, rows, 120, 0);
        s = map(y, 0, rows, 255, 255);
        b = map(y, 0, rows, 200, 175);
        stroke(h, s, b);
        strokeWeight(1);
        //Draw each row of triangle strips
        beginShape(TRIANGLE_STRIP);
        for (var x = 0; x < cols; x++) {
            vertex(x*scl, height+yOffset-((y*scl)*
            cos(angle)-terrain[x][y]*sin(angle)));
            vertex(x*scl, height+yOffset-(((y+1)*
            scl)*cos(angle)-terrain[x][y+1]*sin(angle)));
        }
        endShape();
    }
    
    //Constrains the plane's rotation based on mouse movement
    if (mouseX < xBoundary && mouseX > width-xBoundary) {
        posX = mouseX;
    }
    yAngle += posX-exPosX;
    zAngle += posX-exPosX;
    if(yAngle > maxYAngle) {
        yAngle = maxYAngle;
    }
    if(yAngle < -maxZAngle) {
        yAngle = -maxZAngle;
    }
    if(zAngle > maxZAngle) {
        zAngle = maxZAngle;
    }
    if(zAngle < -maxZAngle) {
        zAngle = -maxZAngle;
    }
    
    //Actually rotate the plane
    rotateY3D(yAngle-pYAngle);
    rotateZ3D(zAngle-pZAngle);
    
    //Draw the plane
    drawPlane(posX,posY,1.5);
    
    exPosX = posX;
    pYAngle = yAngle;
    pZAngle = zAngle;
};
frameRate(24);