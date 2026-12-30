// I warned you.


// this is the real project:
// https://www.khanacademy.org/computer-programming/midcraft/4806200588156928


















//I took movement out so ignore everything below.



// wasd to move, arrows to move camera, x to destroy, c to place, z to pick block.



// code is horribly unoptimised because I refuse to look at a tutorial.
// air blocks value changed from 0 to undefined. should hopefully speed up code since doesnt have to set everything within the render distance to zero when the program starts.
var coords = [-3,0,40];
var playerheight = 1.6;
var playerradius = 0.2;
var velocity = 0.08;
var angularvelocity = 2;
var theta = 24;
var phi = -9;
//var fov = 90;
//var t = tan(fov/2);
var zlevel = 0;
var acceleration = -0.005;
var zvelocity = 0;
var inair = true;
var worldradius = 160;
var simulationradius = 150;
var maxheight = 40;
var blocks = [];
var blockradius = 10;
var currentblock = 1;
var fps = 60;
var t1 = 0;
var t2 = 0;
var oddeven = 0;
var frametime = 1000/60;
var fpsfactor = 1;
var h = 10;
var localheight = h;
var hilliness = 0.01;
var tree = [];
var generated = [];
var generatedtree = [];
var blockstodraw = [];
var blockslength = 0;
var currentlycalculatingwhattodraw = false;
var flooroldcoords = [floor(coords[0]),floor(coords[1]),floor(coords[2])];

var position = [0,0,0];
var actualpdotn = 1;
var pdotn = 1;
var normaliseda = 1;
var normalisedb = 1;
var x = 1;
var y = 1;
var blockslengthn = 0;
var blockstodrawn = [];
var increment = 0;
var incrementmax = 10;
// stupid variable for setting things to undefined by making them equal undef[0] (otherwise Id have to rewrite everything);
var undef = [];



var c1 = [];
var c2 = [];
var c3 = [];

/**
    for reference: 
    1:dirt
    2:grass
    3:wood
    4:leaves
 **/


c1[1] = 120;
c2[1] = 76;
c3[1] = 32;
c1[2] = 73;
c2[2] = 156;
c3[2] = 89;
c1[3] = 110;
c2[3] = 67;
c3[3] = 0;
c1[4] = 8;
c2[4] = 112;
c3[4] = 0;



// I stole this keys part from Hokeycat. thanks!
var keys = [];


var generateline = function(a,b) {
    generated[a][b] = 1;
    blocks[a][b] = [];
    localheight = floor(h+30*noise(0.03*a,0.03*b));
    for (var k = 0; k < localheight; k++) {
        blocks[a][b][k] = 1;
    }
        blocks[a][b][localheight] = 2;

};

var generatetree = function(a,b) {
    generatedtree[a][b] = 1;
    localheight = floor(h+30*noise(0.03*a,0.03*b));
    var ran = random(0,1);
    if (ran > 0.99 ) {
        blocks[a][b][localheight+1] = 3;
        blocks[a][b][localheight+2] = 3;
        blocks[a][b][localheight+3] = 3;
        blocks[a][b][localheight+4] = 3;
        blocks[a][b][localheight+5] = 3;
        blocks[a][b][localheight+6] = 4;
        blocks[a][b][localheight+7] = 4;
        blocks[a][b-1][localheight+6] = 4;
        blocks[a][b+1][localheight+6] = 4;
        blocks[a-1][b][localheight+6] = 4;
        blocks[a+1][b][localheight+6] = 4;
         blocks[a][b-1][localheight+5] = 4;
        blocks[a][b+1][localheight+5] = 4;
        blocks[a-1][b][localheight+5] = 4;
        blocks[a+1][b][localheight+5] = 4;
        blocks[a][b-2][localheight+5] = 4;
        blocks[a][b+2][localheight+5] = 4;
        blocks[a-2][b][localheight+5] = 4;
        blocks[a+2][b][localheight+5] = 4;
        blocks[a-1][b-1][localheight+5] = 4;
        blocks[a+1][b+1][localheight+5] = 4;
        blocks[a-1][b+1][localheight+5] = 4;
        blocks[a+1][b-1][localheight+5] = 4;    
        } 
};

for (var i = -worldradius; i < worldradius; i++) {
    blocks[i] = [];
    tree[i] = [];
    generated[i] = [];
    generatedtree[i] = [];
    for (var j = -worldradius; j < worldradius; j++) {
    blocks[i][j] = [];
    generated[i][j] = 1;
    generatedtree[i][j] = 1;
    localheight = min(floor(h+30*noise(0.03*i,0.03*j)),30);
    var ran = random(0,1);
    for (var k = 0; k < localheight; k++) {
        blocks[i][j][k] = 1;
    }
        blocks[i][j][localheight] = 2;
      
            
        if (ran > 0.99 && abs(i) < worldradius-3 && abs(j) < worldradius-3) {
            
            tree[i][j] = [true, localheight];
        } else {
            tree[i][j] = [false, localheight];
        }
    }
}

for (var i = -worldradius; i < worldradius; i++) {
    for (var j = -worldradius; j < worldradius; j++) {
    if(tree[i][j][0]) {
        localheight = tree[i][j][1];
        blocks[i][j][localheight+1] = 3;
        blocks[i][j][localheight+2] = 3;
        blocks[i][j][localheight+3] = 3;
        blocks[i][j][localheight+4] = 3;
        blocks[i][j][localheight+5] = 3;
        blocks[i][j][localheight+6] = 4;
        blocks[i][j][localheight+7] = 4;
        blocks[i][j-1][localheight+6] = 4;
        blocks[i][j+1][localheight+6] = 4;
        blocks[i-1][j][localheight+6] = 4;
        blocks[i+1][j][localheight+6] = 4;
         blocks[i][j-1][localheight+5] = 4;
        blocks[i][j+1][localheight+5] = 4;
        blocks[i-1][j][localheight+5] = 4;
        blocks[i+1][j][localheight+5] = 4;
        blocks[i][j-2][localheight+5] = 4;
        blocks[i][j+2][localheight+5] = 4;
        blocks[i-2][j][localheight+5] = 4;
        blocks[i+2][j][localheight+5] = 4;
        blocks[i-1][j-1][localheight+5] = 4;
        blocks[i+1][j+1][localheight+5] = 4;
        blocks[i-1][j+1][localheight+5] = 4;
        blocks[i+1][j-1][localheight+5] = 4;
    }
    
    }
}




var normalvector = [cos(theta)*cos(phi),sin(theta)*cos(phi),sin(phi)]; 
var u = [sin(theta),-cos(theta),0];
var v = [-cos(theta)*sin(phi), -sin(theta)*sin(phi), cos(phi)];

/**
var drawpoint = function(a,b,c) {
    normalvector = [cos(theta)*cos(phi),sin(theta)*cos(phi),sin(phi)]; 
    u = [sin(theta),-cos(theta),0];
    v = [-cos(theta)*sin(phi), -sin(theta)*sin(phi), cos(phi)];
    var position = [a-coords[0],b-coords[1],c-coords[2]-playerheight];
    var pdotn = position[0]*normalvector[0]+position[1]*normalvector[1]+position[2]*normalvector[2];
    var positionprime = [position[0]/pdotn,position[1]/pdotn,position[2]/pdotn];
    var b = positionprime[0]*v[0]+positionprime[1]*v[1]+positionprime[2]*v[2];
    var a = positionprime[0]*u[0]+positionprime[1]*u[1]+positionprime[2]*u[2];
    var t = tan(fov/2);
    var normaliseda = a/t;
    var normalisedb = b/t;
    var x = 200+200*normaliseda;
    var y = 200-200*normalisedb;
    strokeWeight(10);
    point(x,y);
};
**/

var xpos = function(a,b,c) {
   
   
    var position = [a-coords[0],b-coords[1],c-coords[2]-playerheight];
    var actualpdotn = position[0]*normalvector[0]+position[1]*normalvector[1]+position[2]*normalvector[2];
    var pdotn = max(actualpdotn,0.0001);
    var normaliseda = (position[0]*u[0]+position[1]*u[1]+position[2]*u[2])/(pdotn);
    var x = width/2*(normaliseda+1);
    if (actualpdotn>0) {
    return [x,1];
    } else {
        return [x,0];
    }
};

var ypos = function(a,b,c) {
    
    
var position = [a-coords[0],b-coords[1],c-coords[2]-playerheight];
var actualpdotn = position[0]*normalvector[0]+position[1]*normalvector[1]+position[2]*normalvector[2];
var pdotn = max(actualpdotn,0.0001);
var normalisedb = (position[0]*v[0]+position[1]*v[1]+position[2]*v[2])/(pdotn);
var y = height/2*(1-normalisedb);
if (actualpdotn>0) {
    return [y,1];
    } else {
        return [y,0];
    }
};

var pos = function(a,b,c) {
var    position = [a-coords[0],b-coords[1],c-coords[2]-playerheight];
var    actualpdotn = position[0]*normalvector[0]+position[1]*normalvector[1]+position[2]*normalvector[2];
var    pdotn = max(actualpdotn,0.0001);
var    normalisedb = (position[0]*v[0]+position[1]*v[1]+position[2]*v[2])/(pdotn);
 var   y = height/2*(1-normalisedb);
 var   normaliseda = (position[0]*u[0]+position[1]*u[1]+position[2]*u[2])/(pdotn);
 // all division by pdotn should also be division by t.
 var   x = width/2*(normaliseda+1);
    if (actualpdotn>0) {
    return [x,y,true];
    } else {
        return [x,y,false];
    }
};

var drawline = function(a,b,c,d,e,f) {
    
    if ((xpos(a,b,c)[1] | ypos(a,b,c)[1] | xpos(d,e,f)[1] | ypos(d,e,f)[1])) {
    line(xpos(a,b,c)[0],ypos(a,b,c)[0],xpos(d,e,f)[0],ypos(d,e,f)[0]);
    }
};

var drawwireframe = function(a,b,c) {
    stroke(207, 207, 207);
    strokeWeight(2);
    drawline(a,b,c,a,b,c+1);
    drawline(a,b,c,a,b+1,c);
    drawline(a,b,c,a+1,b,c);
    drawline(a+1,b,c,a+1,b,c+1);
    drawline(a+1,b,c,a+1,b+1,c);
    drawline(a,b,c+1,a+1,b,c+1);
    drawline(a,b+1,c,a+1,b+1,c);
    drawline(a+1,b+1,c+1,a+1,b+1,c);
    drawline(a+1,b+1,c+1,a+1,b,c+1);
    drawline(a+1,b+1,c+1,a,b+1,c+1);
    drawline(a,b,c+1,a,b+1,c+1);
    drawline(a,b+1,c,a,b+1,c+1);
};

var drawcube = function(a,b,c) {
    fill(c1[blocks[a][b][c]],c2[blocks[a][b][c]],c3[blocks[a][b][c]]);
    strokeWeight(10/(abs(a-coords[0])+abs(b-coords[1])+abs(c-coords[2])));
    var T = 0;
    var gofirsta = 0;
    var gofirstb = 0;
    var gofirstc = 0;
    if (abs(a-coords[0]+0.25) <= 0.25) {
        gofirsta = 1;
    } else if (abs(a-coords[0]+0.75) <= 0.25) {
        gofirsta = 1;
    }
    if (abs(b-coords[1]+0.25) <= 0.25) {
        gofirstb = 1;
    } else if (abs(b-coords[1]+0.75) <= 0.25) {
        gofirstb = 1;
    }
    if (abs(c-coords[2]-playerheight+0.25) <= 0.25) {
        gofirstc = 1;
    } else if (abs(c-coords[2]-playerheight +0.75) <=0.25) {
        gofirstc = 1;
    }
    var p0 = pos(a,b,c);
    var p1 = pos(a+1,b,c);
    var p2 = pos(a+1,b+1,c);
    var p3 = pos(a,b+1,c);
    var p4 = pos(a,b,c+1);
    var p5 = pos(a+1,b,c+1);
    var p6 = pos(a+1,b+1,c+1);
    var p7 = pos(a,b+1,c+1);
while (T !== 3) {    

if (gofirsta) {  
        if (a-coords[0] >-0.5) {
            if (p0[2] | p4[2] | p7[2] | p3[2]) {
                if (blocks[a-1][b][c]) {
                } else {
            quad(p0[0],p0[1],p4[0],p4[1],p7[0],p7[1],p3[0],p3[1]);
                }
            }
        } else {
            if (p1[2] | p5[2] | p6[2] | p2[2]) {
                if (blocks[a+1][b][c]) {
                } else {
            quad(p1[0],p1[1],p5[0],p5[1],p6[0],p6[1],p2[0],p2[1]);
           }
            }
        }
    
        T++;
}
    
if (gofirstb) { 
    
        if (b-coords[1]>-0.5 ) {
           if (p0[2] | p1[2] | p5[2] | p4[2]) {
               if (blocks[a][b-1][c]) {
               } else {
            quad(p0[0],p0[1],p1[0],p1[1],p5[0],p5[1],p4[0],p4[1]);
           }
           }
        } else {
            if (p3[2] | p2[2] | p6[2] | p7[2]) {
                if (blocks[a][b+1][c]) {
                } else {
           quad(p3[0],p3[1],p2[0],p2[1],p6[0],p6[1],p7[0],p7[1]); 
                }   
        }
        }
        T++;
}
    
 if (gofirstc) {  
     
        if (c-coords[2]-playerheight > -0.5) {
           if (p0[2] | p1[2] | p2[2] | p3[2]) { 
               if (blocks[a][b][c-1] | c===0) {
               } else {
           quad(p0[0],p0[1],p1[0],p1[1],p2[0],p2[1],p3[0],p3[1]);
           }
           }
        } else {
        if (p4[2] | p5[2] | p6[2] | p7[2]) {
            if (blocks[a][b][c+1]) {
            } else {
          quad(p4[0],p4[1],p5[0],p5[1],p6[0],p6[1],p7[0],p7[1]); 
        }
        }
        }
        T++;
 }
gofirsta = 1-gofirsta;
gofirstb = 1-gofirstb;
gofirstc = 1-gofirstc;
}  
  
  
  
    
};
var decidewhattodraw = function() {
    blockstodraw = [];
    blockslength = 0;
    for (var i = floor(coords[0])-simulationradius; i < floor(coords[0])+simulationradius; i++) {

    for (var j = floor(coords[1])-simulationradius; j < simulationradius+floor(coords[1]); j++) {

    for (var k = 0; k < maxheight; k++) {
    if(blocks[i][j][k]) {
        // no longer using distance, instead distance^2 as it is much more efficient to calculate since no square roots, but still preserves ordering.
        // now using sum of absolute values.
        if (blocks[i+1][j][k] && blocks[i-1][j][k] && blocks[i][j+1][k] && blocks[i][j-1][k] && blocks[i][j][k+1] && (blocks[i][j][k-1] | k === 0)) {
        } else {
        var distance2 = abs(i+0.5-coords[0])+abs(j+0.5-coords[1])+abs(k+0.5-coords[2]-playerheight);
        blockstodraw[blockslength] = [distance2,i,j,k];
        blockslength++;
        }
    }

    }
    }
    }
    
    blockstodraw.sort(function(a, b) {
  return b[0] - a[0];
});
};









var decidewhattodrawslower = function(n,m) {
    if (m===0) {
    blockstodrawn = [];
    blockslengthn = 0;
    }
    for (var i = floor(coords[0])-simulationradius; i < floor(coords[0])+simulationradius; i++) {

    for (var j = floor(coords[1])-simulationradius; j < simulationradius+floor(coords[1]); j++) {

    for (var k = floor(m/n*maxheight); k < ((m+1)/n*maxheight); k++) {
    if(blocks[i][j][k]) {
        // no longer using distance, instead distance^2 as it is much more efficient to calculate since no square roots, but still preserves ordering.
        // now using sum of absolute values.
        if (blocks[i+1][j][k] && blocks[i-1][j][k] && blocks[i][j+1][k] && blocks[i][j-1][k] && blocks[i][j][k+1] && (blocks[i][j][k-1] | k === 0)) {
        } else {
        var distance2 = abs(i+0.5-coords[0])+abs(j+0.5-coords[1])+abs(k+0.5-coords[2]-playerheight);
        blockstodrawn[blockslengthn] = [distance2,i,j,k];
        blockslengthn++;
        }
    }

    }
    }
    }
    
    blockstodraw.sort(function(a, b) {
  return b[0] - a[0];
});
};



















var draweverything = function() {
for (var t = 0; t < blockslength; t++) {
    strokeWeight(1);
    stroke(0, 0, 0);
    drawcube(blockstodraw[t][1],blockstodraw[t][2],blockstodraw[t][3]);
}
};

var selectedblock = function() {
    var lambda = -0.1;
    var blockfound = false;
    var blockexists = false;
    var block = [0,0,0,false];
    while (blockfound === false) {
        lambda+=0.1;
        if (blocks[floor(coords[0]+lambda*normalvector[0])][floor(coords[1]+lambda*normalvector[1])][floor(coords[2]+playerheight+lambda*normalvector[2])] | floor(coords[2]+playerheight+lambda*normalvector[2]) === -1) {
            blockfound = true;
            blockexists = true;
            
        }
        if (lambda> blockradius) {
            blockfound = true;
            blockexists = false;
        }
    }
    return [floor(coords[0]+lambda*normalvector[0]),floor(coords[1]+lambda*normalvector[1]),floor(coords[2]+playerheight+lambda*normalvector[2]),blockexists];
};

var blocktoplace = function() {
    var lambda = -0.1;
    var blockfound = false;
    var blockexists = false;
    var block = [0,0,0,false];
    while (blockfound === false) {
        lambda+=0.1;
        if (blocks[floor(coords[0]+lambda*normalvector[0])][floor(coords[1]+lambda*normalvector[1])][floor(coords[2]+playerheight+lambda*normalvector[2])] | floor(coords[2]+playerheight+lambda*normalvector[2]) === -1) {
            blockfound = true;
            blockexists = true;
            
        }
        if (lambda> blockradius) {
            blockfound = true;
            blockexists = false;
        }
    }
    return [floor(coords[0]+(lambda-0.1)*normalvector[0]),floor(coords[1]+(lambda-0.1)*normalvector[1]),floor(coords[2]+playerheight+(lambda-0.1)*normalvector[2]),blockexists];
};
keyPressed = function() {
    keys[keyCode] = true;
    if (key.toString() === "x") {
        var sel = selectedblock();
        if (sel[3] && blocks[sel[0]][sel[1]][sel[2]]) {
            blocks[sel[0]][sel[1]][sel[2]] = undef[0];
            decidewhattodraw();
        }
    }
    if (key.toString() === "c") {
        var sel = selectedblock();
        var place = blocktoplace();
        if (sel[3]) {
            if (blocks[place[0]][place[1]][place[2]]===undefined && place[2] <maxheight){
               blocks[place[0]][place[1]][place[2]] = currentblock;
               decidewhattodraw();
            }
        }
    }
    if (key.toString() === "z") {
        var sel = selectedblock();
        if (sel[3]) {
            currentblock = blocks[sel[0]][sel[1]][sel[2]];
        }
        
        
    }
};
keyReleased = function() {
    keys[keyCode] = false;
};
decidewhattodraw();

    oddeven++;
    if (oddeven % 2 === 0) {
    t1= millis();
    } else {
        t2 = millis();
    }
    if (keyIsPressed) {
    
    if (keys[65]) {
        if (blocks[round(coords[0]-(velocity+playerradius)*sin(theta)-0.5)][round(coords[1]+(velocity+playerradius)*cos(theta)-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]-(velocity+playerradius)*sin(theta)-0.5)][round(coords[1]+(velocity+playerradius)*cos(theta)-0.5)][floor(coords[2]+1)] === undefined && blocks[round(coords[0]-(velocity)*sin(theta)-0.5)][round(coords[1]+(velocity)*cos(theta)-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]-(velocity)*sin(theta)-0.5)][round(coords[1]+(velocity)*cos(theta)-0.5)][floor(coords[2]+1)] === undefined) {
        coords[0]-=velocity*sin(theta)*fpsfactor;
        coords[1]+=velocity*cos(theta)*fpsfactor;
        } else if (blocks[round(coords[0]-0.5)][round(coords[1]+(velocity+playerradius)*cos(theta)-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]-0.5)][round(coords[1]+(velocity+playerradius)*cos(theta)-0.5)][floor(coords[2]+1)] === undefined ) {
            coords[1]+=velocity*cos(theta)*fpsfactor;
        } else if (blocks[round(coords[0]-(velocity+playerradius)*sin(theta)-0.5)][round(coords[1]-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]-(velocity+playerradius)*sin(theta)-0.5)][round(coords[1]-0.5)][floor(coords[2]+1)] === undefined) {
        coords[0]-=velocity*sin(theta)*fpsfactor;
        }
    }
    if (keys[87]) {
        if (blocks[round(coords[0]+(velocity+playerradius)*cos(theta)-0.5)][round(coords[1]+(velocity+playerradius)*sin(theta)-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]+(velocity+playerradius)*cos(theta)-0.5)][round(coords[1]+(velocity+playerradius)*sin(theta)-0.5)][floor(coords[2]+1)] === undefined && blocks[round(coords[0]+(velocity)*cos(theta)-0.5)][round(coords[1]+(velocity)*sin(theta)-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]+(velocity)*cos(theta)-0.5)][round(coords[1]+(velocity)*sin(theta)-0.5)][floor(coords[2]+1)] === undefined) {
        coords[0]+=velocity*cos(theta)*fpsfactor;
        coords[1]+=velocity*sin(theta)*fpsfactor;
        } else if (blocks[round(coords[0]-0.5)][round(coords[1]+(velocity+playerradius)*sin(theta)-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]-0.5)][round(coords[1]+(velocity+playerradius)*sin(theta)-0.5)][floor(coords[2]+1)] === undefined) {
        coords[1]+=velocity*sin(theta)*fpsfactor;
        } else if (blocks[round(coords[0]+(velocity+playerradius)*cos(theta)-0.5)][round(coords[1]-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]+(velocity+playerradius)*cos(theta)-0.5)][round(coords[1]-0.5)][floor(coords[2]+1)] === undefined) {
        coords[0]+=velocity*cos(theta)*fpsfactor;
        }
    }
    if (keys[68]) {
        if (blocks[round(coords[0]+(velocity+playerradius)*sin(theta)-0.5)][round(coords[1]-(velocity+playerradius)*cos(theta)-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]+(velocity+playerradius)*sin(theta)-0.5)][round(coords[1]-(velocity+playerradius)*cos(theta)-0.5)][floor(coords[2]+1)] === undefined && blocks[round(coords[0]+(velocity)*sin(theta)-0.5)][round(coords[1]-(velocity)*cos(theta)-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]+(velocity)*sin(theta)-0.5)][round(coords[1]-(velocity)*cos(theta)-0.5)][floor(coords[2]+1)] === undefined) {
        coords[0]+=velocity*sin(theta)*fpsfactor;
        coords[1]-=velocity*cos(theta)*fpsfactor;
        } else if (blocks[round(coords[0]-0.5)][round(coords[1]-(velocity+playerradius)*cos(theta)-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]-0.5)][round(coords[1]-(velocity+playerradius)*cos(theta)-0.5)][floor(coords[2]+1)] === undefined) {
        coords[1]-=velocity*cos(theta)*fpsfactor;
        } else if (blocks[round(coords[0]+(velocity+playerradius)*sin(theta)-0.5)][round(coords[1]-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]+(velocity+playerradius)*sin(theta)-0.5)][round(coords[1]-0.5)][floor(coords[2]+1)] === undefined) {
        coords[0]+=velocity*sin(theta)*fpsfactor;
        }
    }
    if (keys[83]) {
        if (blocks[round(coords[0]-(velocity+playerradius)*cos(theta)-0.5)][round(coords[1]-(velocity+playerradius)*sin(theta)-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]-(velocity+playerradius)*cos(theta)-0.5)][round(coords[1]-(velocity+playerradius)*sin(theta)-0.5)][floor(coords[2]+1)] === undefined && blocks[round(coords[0]-(velocity)*cos(theta)-0.5)][round(coords[1]-(velocity)*sin(theta)-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]-(velocity)*cos(theta)-0.5)][round(coords[1]-(velocity)*sin(theta)-0.5)][floor(coords[2]+1)] === undefined) {
        coords[0]-=velocity*cos(theta)*fpsfactor;
        coords[1]-=velocity*sin(theta)*fpsfactor;
        } else  if (blocks[round(coords[0]-0.5)][round(coords[1]-(velocity+playerradius)*sin(theta)-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]-0.5)][round(coords[1]-(velocity+playerradius)*sin(theta)-0.5)][floor(coords[2]+1)] === undefined) {
        coords[1]-=velocity*sin(theta)*fpsfactor;
        } else if (blocks[round(coords[0]-(velocity+playerradius)*cos(theta)-0.5)][round(coords[1]-0.5)][floor(coords[2])] === undefined && blocks[round(coords[0]-(velocity+playerradius)*cos(theta)-0.5)][round(coords[1]-0.5)][floor(coords[2]+1)] === undefined) {
        coords[0]-=velocity*cos(theta)*fpsfactor;
        } 
    }
    if (keys[LEFT]) {
        theta+=angularvelocity*fpsfactor;
        normalvector = [cos(theta)*cos(phi),sin(theta)*cos(phi),sin(phi)];
         u = [sin(theta),-cos(theta),0];
    v = [-cos(theta)*sin(phi), -sin(theta)*sin(phi), cos(phi)];
    }
    if (keys[RIGHT]) {
        theta-=angularvelocity*fpsfactor;
        normalvector = [cos(theta)*cos(phi),sin(theta)*cos(phi),sin(phi)];
         u = [sin(theta),-cos(theta),0];
    v = [-cos(theta)*sin(phi), -sin(theta)*sin(phi), cos(phi)];
    }
    if (keys[UP] && phi <=90) {
        phi+=angularvelocity*fpsfactor;
        normalvector = [cos(theta)*cos(phi),sin(theta)*cos(phi),sin(phi)];
         u = [sin(theta),-cos(theta),0];
    v = [-cos(theta)*sin(phi), -sin(theta)*sin(phi), cos(phi)];
         
    }
    if (keys[DOWN]&& phi >=-90) {
        phi-=angularvelocity*fpsfactor;
        normalvector = [cos(theta)*cos(phi),sin(theta)*cos(phi),sin(phi)];
         u = [sin(theta),-cos(theta),0];
    v = [-cos(theta)*sin(phi), -sin(theta)*sin(phi), cos(phi)];
        
    }
    if (keys[32] && coords[2] === zlevel) {
        zvelocity = 0.12;
        inair = true;
    }
}
    if (inair) {
        if(coords[2] >=zlevel) {
            coords[2]+=zvelocity*fpsfactor;
            zvelocity+=acceleration*fpsfactor;
        } else {
            inair = false;
            coords[2] = zlevel;
        }
    }
    if (coords[2] < zlevel) {
        coords[2]=zlevel;
        inair = false;
    }
    
   if (inair === false && coords[2]) {
        if ((blocks[floor(coords[0]+playerradius)][floor(coords[1]+playerradius)][floor(coords[2]-1)]===undefined | blocks[floor(coords[0]+playerradius)][floor(coords[1]+playerradius)][floor(coords[2])])&&(blocks[floor(coords[0]-playerradius)][floor(coords[1]+playerradius)][floor(coords[2]-1)]===undefined | blocks[floor(coords[0]-playerradius)][floor(coords[1]+playerradius)][floor(coords[2])])&&(blocks[floor(coords[0]+playerradius)][floor(coords[1]-playerradius)][floor(coords[2]-1)]===undefined | blocks[floor(coords[0]+playerradius)][floor(coords[1]-playerradius)][floor(coords[2])])&&(blocks[floor(coords[0]-playerradius)][floor(coords[1]-playerradius)][floor(coords[2]-1)]===undefined | blocks[floor(coords[0]-playerradius)][floor(coords[1]-playerradius)][floor(coords[2])])) {
            inair = true;
        }
    }
/**if (inair === false && coords[2] !== 0) {
    if (blocks[floor(coords[0])][floor(coords[1])][floor(coords[2])-1] === 0) {
        inair = true;
    }
}**/
if (inair) {
        zlevel = 0;
        for (var i = 1; i < floor(coords[2])+1; i++) {
            if (blocks[floor(coords[0])][floor(coords[1])][i-1]) {
                zlevel = i;
            }
        }
    }
    background(105, 224, 212);
fill(90, 143, 80);
//quad(xpos(-10,-10,0)[0],ypos(-10,-10,0)[0],xpos(-10,10,0)[0],ypos(-10,10,0)[0],xpos(10,10,0)[0],ypos(10,10,0)[0],xpos(10,-10,0)[0],ypos(10,-10,0)[0]);

/**if (currentlycalculatingwhattodraw) {
    if (increment ===incrementmax) {
        increment = 0;
        currentlycalculatingwhattodraw = false;
        blockstodraw = blockstodrawn;
        blockslength = blockslengthn;
    } else {
        decidewhattodrawslower(incrementmax,increment);
    }
    increment++;
}
**/


if (flooroldcoords[0]===floor(coords[0]) && flooroldcoords[1]===floor(coords[1]) && flooroldcoords[2]===floor(coords[2])) {
} else {
  
    for (var w = 1; w < 4; w++) { 
 
 if (generated[floor(coords[0]-simulationradius-w)] === undefined) {
        blocks[floor(coords[0]-simulationradius-w)] = [];
        generated[floor(coords[0]-simulationradius-w)] = [];
        generatedtree[floor(coords[0]-simulationradius-w)] = [];
        }
        
        
        
    if (generated[floor(coords[0]+simulationradius+w)] === undefined) {
        blocks[floor(coords[0]+simulationradius+w)] = [];
        generated[floor(coords[0]+simulationradius+w)] = [];
        generatedtree[floor(coords[0]+simulationradius+w)] = [];
        } 
        
        
    for(var j = floor(coords[1])-simulationradius-(w-1); j < floor(coords[1])+simulationradius+(w-1); j++) {
        if (generated[floor(coords[0]+simulationradius+w)][j]) {
        } else {
            generateline(floor(coords[0]+simulationradius+w),j);
        }
        if (generated[floor(coords[0]-simulationradius-w)][j]) {
        } else {
            generateline(floor(coords[0]-simulationradius-w),j);
        }
    }
    for(var i = floor(coords[0])-simulationradius-(w-1); i < floor(coords[0])+simulationradius+(w-1); i++) {
        if (generated[i][floor(coords[1]+simulationradius+w)]) {
        } else {
            generateline(i,floor(coords[1]+simulationradius+w));
        }
        if (generated[i][floor(coords[1]-simulationradius-w)]) {
        } else {
            generateline(i,floor(coords[1]-simulationradius-w));
        }
    }
    
    
    if (generated[floor(coords[0])-simulationradius-w][floor(coords[1])-simulationradius-w]) {
    } else {
        generateline(floor(coords[0])-simulationradius-w,floor(coords[1])-simulationradius-w);
    }
    
    
    if (generated[floor(coords[0])+simulationradius+w][floor(coords[1])-simulationradius-w]) {
    } else {
        generateline(floor(coords[0])+simulationradius+w,floor(coords[1])-simulationradius-w);
    }
    
    
    if (generated[floor(coords[0])-simulationradius-w][floor(coords[1])+simulationradius+w]) {
    } else {
        generateline(floor(coords[0])-simulationradius-w,floor(coords[1])+simulationradius+w);
    }
    
    
    if (generated[floor(coords[0])+simulationradius+w][floor(coords[1])+simulationradius+w]) {
    } else {
        generateline(floor(coords[0])+simulationradius+w,floor(coords[1])+simulationradius+w);
    }

 
 }
    
      

  

       
    for(var j = floor(coords[1])-simulationradius; j < floor(coords[1])+simulationradius; j++) {
        if (generatedtree[floor(coords[0]+simulationradius+1)][j]) {
        } else {
            generatetree(floor(coords[0]+simulationradius+1),j);
        }
        if (generatedtree[floor(coords[0]-simulationradius-1)][j]) {
        } else {
            generatetree(floor(coords[0]-simulationradius-1),j);
        }
    }
    for(var i = floor(coords[0])-simulationradius; i < floor(coords[0])+simulationradius; i++) {
        if (generatedtree[i][floor(coords[1]+simulationradius+1)]) {
        } else {
            generatetree(i,floor(coords[1]+simulationradius+1));
        }
        if (generatedtree[i][floor(coords[1]-simulationradius-1)]) {
        } else {
            generatetree(i,floor(coords[1]-simulationradius-1));
        }
    }
    
    
    if (generatedtree[floor(coords[0])-simulationradius-1][floor(coords[1])-simulationradius-1]) {
    } else {
        generatetree(floor(coords[0])-simulationradius-1,floor(coords[1])-simulationradius-1);
    }
    
    
    if (generatedtree[floor(coords[0])+simulationradius+1][floor(coords[1])-simulationradius-1]) {
    } else {
        generatetree(floor(coords[0])+simulationradius+1,floor(coords[1])-simulationradius-1);
    }
    
    
    if (generatedtree[floor(coords[0])-simulationradius-1][floor(coords[1])+simulationradius+1]) {
    } else {
        generatetree(floor(coords[0])-simulationradius-1,floor(coords[1])+simulationradius+1);
    }
    
    
    if (generatedtree[floor(coords[0])+simulationradius+1][floor(coords[1])+simulationradius+1]) {
    } else {
        generatetree(floor(coords[0])+simulationradius+1,floor(coords[1])+simulationradius+1);
    }
    
    
 
 

 
    
  
    
    
    
    
  decidewhattodraw();
    
    
    
    
}
flooroldcoords = [floor(coords[0]),floor(coords[1]),floor(coords[2])];
  
  
  

 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
      
  
  
  
  
  
  
draweverything();



var sel = selectedblock();
if (sel[3]) {
    drawwireframe(sel[0],sel[1],sel[2]);
}


//crosshair
stroke(128, 128, 128);
strokeWeight(2);
line(width/2,height/2-10,width/2,height/2+10);
line(width/2-10,height/2,width/2+10,height/2);



fill(0, 0, 0);
text(round(coords[0])+", "+round(coords[1])+", "+round(coords[2]),10,30);
//text(zlevel, 100,200);
//text(inair, 200,100);
//text(height, 200, 200);


if (oddeven > 10) {
var frametime = abs(t2-t1);
var fps = 1000/frametime;
text("FPS: "+round(100*fps)/100, 10,15);
//text(ngenerated, 200,200);
fpsfactor = (62.5/fps);
}




