/***
 * As you might guess, this is the last project I will release on Khan Academy.
 * 
 * I joined Khan Academy around 2017 after a friend of mine showed me the cryptography and coding lessons. By the time I finished all the JS and HTML lessons and saw all the cool projects people were making, I was hooked. I was only very active for a couple of years, but since then I've kept coming back occasionally to work on little projects or to update "the thumbnail script", which I think might be the most replicated code snippet on KA. 
 * 
 * This project was started around 2018 I think after going through Peter Collingridge's 3D lessons. My goal was something like Bob Lyon's 3D engine. (khanacademy.org/cs/-/4592485916508160) My debugging and math skills were not what they are now, so I had never finished it. 
 * 
 * Since then I've learned Python, C, and a few other languages as I've been studying Electrical Engineering, which I'll finish in several months. Being a part of KACP has been a great experience and I am sad that more people won't have the opportunity to learn to code with friends and be motivated and helped by their peers the way I did on KA. Thank you to all, friend or stranger, who has been a part of one of the most encouraging online communities that I have been a part of.
 * 
 * Moving on, you can find me on Github (@birdofblue) and Clovercode.
 * 
 * Farewell, and God Bless!
**/


//Enables JSON.stringify which I used for debugging.
//Load JSON{
var getThis = function(){return this;},thisC = getThis();
/*global printlns*/ 
var lib = {
    printlns: function(){
        for(var i = 0; i < arguments.length; i++ ){
            print(( arguments[i].toString() === "[object Object]" ? JSON.stringify(arguments[i]) : arguments[i].toString()) + (i < arguments.length - 1 ? " ||| " : ""));
            
        }
        println("");
    }, 
    defineJSON: function(){
        this.JSON=(function(){return this.JSON;})();
    },
    
    /*this next comment is for jshint to know that we're defining some vars without the usual process. */
    
    init: function(distVars){
       
        if(!thisC.PJSCodeInjector){
            throw {
                message: "thisC is not the correct scope!"
            };
        }
        
        this.defineJSON.apply(thisC, null);
        if(distVars){
            for(var prop in this){
                if(prop !== "init"){
                    thisC[prop] = this[prop];
                    
                }
            }
        }
    }
};  
lib.init(true);//initialize library with auto defining object properties.
//}

var createFace3D = function(){
    var obj =  {
        fill: arguments[0],
        vertices: []
    };
    for(var i=1;i<arguments.length;i++){
        obj.vertices.push(arguments[i]);
    }
    
    return obj;
};
var drawFace3D = function(face, camera){
pushStyle();
    fill(face.fill);
    noStroke();
    beginShape();
    
    for(var i=0;i<face.vertices.length;i++){
        var m = camera.focalLength / (face.vertices[i].z - camera.pos.z);
        strokeWeight(1);
        vertex(face.vertices[i].x * m,face.vertices[i].y * m );
        strokeWeight(5);
        point(face.vertices[i].x * m,face.vertices[i].y * m );
    }
    strokeWeight(1);
    endShape(CLOSE);
    
popStyle();
};

// Rotates point around vector by angle of form {x:x, y:y, z:z }.
var rotByVec = function(p, angle, aX){
    
    var ov = new PVector(p.x,p.y,p.z);//point(vector) to be rotated

    /**Rodrigues' Rotation Formula**/
    /*
        v = point to be rotated (vector)
        k = axis to rotate v around (vector)
        θ = angle to rotate v around k (scalar)
        
        //Psuedo-code.
        
        rotatedPoint =  v.mult( cos(θ) ) + 
                        cross(k, v).mult( sin(θ) ) + 
                        k.mult( dot(k, v) ).mult( 1 - cos(θ) )
    */
    
    // term 1 ( v.mult(cos(θ)) )
    
    var t1 = {
        x: (p.x*cos(angle)),
        y: (p.y*cos(angle)),
        z: (p.z*cos(angle))
    };
    
    // term 2 ( cross(k,v).mult(sin(θ)) )
    
    var t2 = {
        x: ( (aX.y*p.z) - (aX.z*p.y) ) * sin(angle),
        y: ( (aX.z*p.x) - (aX.x*p.z) ) * sin(angle),
        z: ( (aX.x*p.y) - (aX.y*p.x) ) * sin(angle)
    };
    
    // term 3 ( k.mult(dot(k,v)).mult(1-cos(θ)) )
    
    var dot = (aX.x*p.x) + (aX.y*p.y) + (aX.z*p.z);
    var t3 = {
        x:(aX.x * dot) * (1-cos(angle)),
        y:(aX.y * dot) * (1-cos(angle)),
        z:(aX.z * dot) * (1-cos(angle)),
    };
   
    //add terms  
    t1.x += t3.x; t1.y += t3.y; t1.z += t3.z;
    t1.x += t2.x; t1.y += t2.y; t1.z += t2.z;

    //apply to point.
    p.x = t1.x;
    p.y = t1.y;
    p.z = t1.z;
    
    return p;
};

/************************
 * Scene3D Notes:
 * Z increases from front to back.
 * 
 *************************/
// Scene3D{
var Scene3D = function(config){
    for(var key in config){
        this[key] = config[key];
    }
    
    if(!this.camera){
        this.camera = {
            pos: {x: 0, y: 0, z: -500},
            focalLength: 500
        };
    }
    if(!this.origin){
        this.origin = { x: width/2, y: height/2 };
    }
    if(!this.width){
        this.width = width;
    }
    
    this.axes = {
        x: new PVector(1,0,0),
        y: new PVector(0,1,0),
        z: new PVector(0,0,1),
    };
    this.objects = [];
    // this.origin.z = 0; // Is this needed?
    
};
Scene3D.prototype.add = function(){ 
    var t = this;
    Object.values(arguments).forEach(function(object){
        if(!object.faces){
            return null;
        }
        t.objects.push(object);
    });
};
Scene3D.prototype.render = function(camera){
    var camera = camera || this.camera;
    
    //Generate and sort alllFaces.
    this.allFaces = [];
    for(var i=0;i<this.objects.length;i++){
        for(var j=0;j<this.objects[i].faces.length;j++){
            this.allFaces.push(this.objects[i].faces[j]);
        }
    }
    this.allFaces.sort(function(a,b){
        var getAverage = function(array){
            var sum = 0;
            for(var i=0;i<array.length;i++){
            sum+=array[i];
        }
            return sum/array.length;
        };
        var aArray = [];
        var bArray = [];
        for(var i=0;i<a.vertices.length;i++){
          aArray.push(dist(camera.pos.x, camera.pos.y, camera.pos.z, a.vertices[i].x, a.vertices[i].y, a.vertices[i].z));
        }
        for(var i=0;i<b.vertices.length;i++){
          bArray.push(dist(camera.pos.x, camera.pos.y, camera.pos.z, b.vertices[i].x, b.vertices[i].y, b.vertices[i].z));
        }
        var aN = getAverage(aArray);
        var bN = getAverage(bArray);
        return bN-aN;
    });
   
    var back = get();
    
    //Draw faces.
    pushMatrix();
    
        translate(this.origin.x, this.origin.y);
        background(0);
        fill(255);
        rect(0,0,this.width,this.width);
        var msk = get();
        background(this.backColor);
        scale(this.width/width);
        for(var i=0;i<this.allFaces.length;i++){
            drawFace3D(this.allFaces[i], camera);
        }
        var img = get();
        
    popMatrix();
    rectMode(CENTER);
    img.mask(msk);
    image(back, 0,0);
    image(img,0,0);
};
Scene3D.prototype.rotByVec = function(angle,aX){
    for(var i = 0; i < this.objects.length; i++){
        for(var j = 0; j < this.objects[i].faces.length; j++){
            for(var k = 0; k < this.objects[i].faces[j].vertices.length; k++){
                this.objects[i].faces[j].vertices[k] = rotByVec(this.objects[i].faces[j].vertices[k], angle, aX);
            }    
        }
    }
    this.axes.x = rotByVec(this.axes.x, angle, aX);
    this.axes.y = rotByVec(this.axes.y, angle, aX);
    this.axes.z = rotByVec(this.axes.z, angle, aX);
};
// }

//Rotates{
var rotX = function(angle,x,y,z){
    var sinA = sin(angle);
    var cosA = cos(angle);
    
    var yp = y * cosA - z * sinA;
    var zp = z * cosA + y * sinA;

return [x,yp,zp];
};
var rotY = function(angle,x,y,z){
    var sinA = sin(angle);
    var cosA = cos(angle);
    
    var xp = x * cosA - z * sinA;
    var zp = z * cosA + x * sinA;

return [xp,y,zp];
};
var rotZ = function(angle,x,y,z){
    var sinA = sin(angle);
    var cosA = cos(angle);
    
    var xp = x * cosA - y * sinA;
    var yp = y * cosA + x * sinA;

return [xp,yp,z];
};
//}

//Generic shape. Custom shapes should inherit Shape3D.
var Shape3D = function(){
    this.x = 0;
    this.y = 0;
    this.z = 0;
    this.faces = [];
};
Shape3D.prototype.rotByVec = function(angle, aX){
    for(var i = 0; i < this.faces.length; i++){
            for(var j = 0; j < this.faces[i].vertices.length; j++){
                this.faces[i].vertices[j] = rotByVec(this.faces[i].vertices[j], angle, aX);
            }    
        }
};

//Cuboid for Scene3D
var Cuboid3D = function(x,y,z,width,height,depth,cols){
    Shape3D.call(this);
    
    this.x = x;
    this.y = y;
    this.z = z;
    if(typeof cols === "object"){
       this.faceCols = cols;
   }
    else if(typeof cols === "number"){
       this.faceCols = [];
       for(var i=0;i<6;i++){
           this.faceCols.push(cols);
       }
   }
    else {
       this.faceCols = [];
       for(var i=0;i<6;i++){
           this.faceCols.push(color(random(0,255),random(0,255),random(0,255)));
       }
   }
    // this.faceCols = cols;

    this.faces = [
        createFace3D(this.faceCols[0], {x: this.x, y: this.y, z: this.z}, {x: this.x + width, y: this.y, z: this.z}, {x: this.x + width, y: this.y, z: this.z + depth}, {x: this.x, y: this.y, z: this.z + depth} ),
        createFace3D(this.faceCols[1], {x: this.x, y: this.y, z: this.z}, {x: this.x + width, y: this.y, z: this.z}, {x: this.x + width, y: this.y + height, z: this.z}, {x: this.x, y: this.y + height, z: this.z} ),
        createFace3D(this.faceCols[2], {x: this.x + width, y: this.y, z: this.z}, {x: this.x + width, y: this.y, z: this.z + depth}, {x: this.x + width, y: this.y + height, z: this.z + depth}, {x: this.x + width, y: this.y + height, z: this.z} ),
        createFace3D(this.faceCols[3], {x: this.x, y: this.y, z: this.z}, {x: this.x, y: this.y, z: this.z + depth}, {x: this.x, y: this.y + height, z: this.z + depth}, {x: this.x, y: this.y + height, z: this.z} ),
        createFace3D(this.faceCols[4], {x: this.x, y: this.y, z: this.z + depth}, {x: this.x + width, y: this.y, z: this.z + depth}, {x: this.x + width, y: this.y + height, z: this.z + depth}, {x: this.x, y: this.y + height, z: this.z + depth} ),
        createFace3D(this.faceCols[5], {x: this.x, y: this.y  + height, z: this.z + depth}, {x: this.x + width, y: this.y  + height, z: this.z + depth}, {x: this.x + width, y: this.y + height, z: this.z}, {x: this.x, y: this.y + height, z: this.z} ),
        ];
};
Cuboid3D.prototype = Object.create(Shape3D.prototype);


/***
 * 2x2 Rubiks Cube
***/
//Initialize Scene.
var d3 = new Scene3D();

var WHITE = color(255), RED = color(255, 0, 0), 
    GREEN = color(0, 255, 0), BLUE = color(0, 0, 255), 
    YELLOW = color(255, 255, 0), ORANGE = color(255, 162, 0), 
    BLACK = color(0),
    
    SIZE = 80, 
    SPACE = 4;
    
    
var cube = [
        {
            brick: new Cuboid3D(-SIZE-SPACE,-SIZE-SPACE,SPACE,SIZE,SIZE,SIZE,[WHITE,BLACK,BLACK,ORANGE,GREEN,BLACK]),
        },
        {
            brick: new Cuboid3D(SPACE,-SIZE-SPACE,SPACE,SIZE,SIZE,SIZE,[WHITE,BLACK,RED,BLACK,GREEN,BLACK]),
        },
        {
            brick: new Cuboid3D(-SIZE-SPACE,-SIZE-SPACE,-SIZE-SPACE,SIZE,SIZE,SIZE,[WHITE,BLUE,BLACK,ORANGE,BLACK,BLACK]),
        },
        {
            brick: new Cuboid3D(SPACE,-SIZE-SPACE,-SIZE-SPACE,SIZE,SIZE,SIZE,[WHITE,BLUE,RED,BLACK,BLACK,BLACK]),
        },
        {
            brick: new Cuboid3D(-SIZE-SPACE,SPACE,SPACE,SIZE,SIZE,SIZE,[BLACK,BLACK,BLACK,ORANGE,GREEN,YELLOW]),
        },
        {
            brick: new Cuboid3D(SPACE,SPACE,SPACE,SIZE,SIZE,SIZE,[BLACK,BLACK,RED,BLACK,GREEN,YELLOW]),
        },
        {
            brick: new Cuboid3D(-SIZE-SPACE,SPACE,-SIZE-SPACE,SIZE,SIZE,SIZE,[BLACK,BLUE,BLACK,ORANGE,BLACK,YELLOW]),
        },
        {
            brick: new Cuboid3D(SPACE,SPACE,-SIZE-SPACE,SIZE,SIZE,SIZE,[BLACK,BLUE,RED,BLACK,BLACK,YELLOW]),
        },
    ];
    
/*
    Front is blue side.
    (TOP)
    [[Back Left, Back Right],
    [Front Left, Front Right]]
    (BOTTOM)
    [[Back Left, Back Right],
    [Front Left, Front Right]]
*/
var cubeState = [
    [
        [0,1],
        [2,3]
    ],
    [
        [4,5],
        [6,7]
    ]
];


var rotU = function(clock){
    if(clock){
        //time to grind the numbers....
        var temp = cubeState[0][0][0];
        cubeState[0][0][0] = cubeState[0][1][0];
        cubeState[0][1][0] = cubeState[0][1][1];
        cubeState[0][1][1] = cubeState[0][0][1];
        cubeState[0][0][1] = temp;
        
        cube[cubeState[0][0][0]].brick.rotByVec(90, d3.axes.y);
        cube[cubeState[0][0][1]].brick.rotByVec(90, d3.axes.y);
        cube[cubeState[0][1][0]].brick.rotByVec(90, d3.axes.y);
        cube[cubeState[0][1][1]].brick.rotByVec(90, d3.axes.y);
        
    }
    else{
        var temp = cubeState[0][0][0];
        
        cubeState[0][0][0] = cubeState[0][0][1];
        cubeState[0][0][1] = cubeState[0][1][1];
        cubeState[0][1][1] = cubeState[0][1][0];
        cubeState[0][1][0] = temp;
        
        cube[cubeState[0][0][0]].brick.rotByVec(-90, d3.axes.y);
        cube[cubeState[0][0][1]].brick.rotByVec(-90, d3.axes.y);
        cube[cubeState[0][1][0]].brick.rotByVec(-90, d3.axes.y);
        cube[cubeState[0][1][1]].brick.rotByVec(-90, d3.axes.y);
        
    }
};
var rotR = function(clock){
    if(clock){
        var temp = cubeState[0][0][1];
        cubeState[0][0][1] = cubeState[0][1][1];
        cubeState[0][1][1] = cubeState[1][1][1];
        cubeState[1][1][1] = cubeState[1][0][1];
        cubeState[1][0][1] = temp;
        
        cube[cubeState[0][0][1]].brick.rotByVec(-90, d3.axes.x);
        cube[cubeState[0][1][1]].brick.rotByVec(-90, d3.axes.x);
        cube[cubeState[1][0][1]].brick.rotByVec(-90, d3.axes.x);
        cube[cubeState[1][1][1]].brick.rotByVec(-90, d3.axes.x);
        
    }
    else{
        var temp = cubeState[0][1][1];
        cubeState[0][1][1] = cubeState[0][0][1];
        cubeState[0][0][1] = cubeState[1][0][1];
        cubeState[1][0][1] = cubeState[1][1][1];
        cubeState[1][1][1] = temp;
        
        cube[cubeState[0][0][1]].brick.rotByVec(90, d3.axes.x);
        cube[cubeState[0][1][1]].brick.rotByVec(90, d3.axes.x);
        cube[cubeState[1][0][1]].brick.rotByVec(90, d3.axes.x);
        cube[cubeState[1][1][1]].brick.rotByVec(90, d3.axes.x);
        
    }
};
var rotF = function(clock){
    if(clock){
        var temp = cubeState[0][1][0];
        cubeState[0][1][0] = cubeState[1][1][0];
        cubeState[1][1][0] = cubeState[1][1][1];
        cubeState[1][1][1] = cubeState[0][1][1];
        cubeState[0][1][1] = temp;
        
        cube[cubeState[0][1][0]].brick.rotByVec(90, d3.axes.z);
        cube[cubeState[0][1][1]].brick.rotByVec(90, d3.axes.z);
        cube[cubeState[1][1][0]].brick.rotByVec(90, d3.axes.z);
        cube[cubeState[1][1][1]].brick.rotByVec(90, d3.axes.z);
        
    }
    else{
        var temp = cubeState[0][1][1];
        cubeState[0][1][1] = cubeState[1][1][1];
        cubeState[1][1][1] = cubeState[1][1][0];
        cubeState[1][1][0] = cubeState[0][1][0];
        cubeState[0][1][0] = temp;
        
        cube[cubeState[0][1][0]].brick.rotByVec(-90, d3.axes.z);
        cube[cubeState[0][1][1]].brick.rotByVec(-90, d3.axes.z);
        cube[cubeState[1][1][0]].brick.rotByVec(-90, d3.axes.z);
        cube[cubeState[1][1][1]].brick.rotByVec(-90, d3.axes.z);
        
    }
};
var rotL = function(clock){
    if(clock){
        
        var temp = cubeState[0][0][0];
        cubeState[0][0][0] = cubeState[1][0][0];
        cubeState[1][0][0] = cubeState[1][1][0];
        cubeState[1][1][0] = cubeState[0][1][0];
        cubeState[0][1][0] = temp;
        cube[cubeState[0][0][0]].brick.rotByVec(90, d3.axes.x);
        cube[cubeState[0][1][0]].brick.rotByVec(90, d3.axes.x);
        cube[cubeState[1][0][0]].brick.rotByVec(90, d3.axes.x);
        cube[cubeState[1][1][0]].brick.rotByVec(90, d3.axes.x);
    }
    else{
        var temp = cubeState[1][0][0];
        cubeState[1][0][0] = cubeState[0][0][0];
        cubeState[0][0][0] = cubeState[0][1][0];
        cubeState[0][1][0] = cubeState[1][1][0];
        cubeState[1][1][0] = temp;
        cube[cubeState[0][0][0]].brick.rotByVec(-90, d3.axes.x);
        cube[cubeState[0][1][0]].brick.rotByVec(-90, d3.axes.x);
        cube[cubeState[1][0][0]].brick.rotByVec(-90, d3.axes.x);
        cube[cubeState[1][1][0]].brick.rotByVec(-90, d3.axes.x);
    }
};
var rotD = function(clock){
    if(clock){
        var temp = cubeState[1][0][0];
        cubeState[1][0][0] = cubeState[1][0][1];
        cubeState[1][0][1] = cubeState[1][1][1];
        cubeState[1][1][1] = cubeState[1][1][0];
        cubeState[1][1][0] = temp;
        
        cube[cubeState[1][0][0]].brick.rotByVec(-90, d3.axes.y);
        cube[cubeState[1][0][1]].brick.rotByVec(-90, d3.axes.y);
        cube[cubeState[1][1][0]].brick.rotByVec(-90, d3.axes.y);
        cube[cubeState[1][1][1]].brick.rotByVec(-90, d3.axes.y);
    }
    else{
        var temp = cubeState[1][0][1];
        cubeState[1][0][1] = cubeState[1][0][0];
        cubeState[1][0][0] = cubeState[1][1][0];
        cubeState[1][1][0] = cubeState[1][1][1];
        cubeState[1][1][1] = temp;
        
        cube[cubeState[1][0][0]].brick.rotByVec(90, d3.axes.y);
        cube[cubeState[1][0][1]].brick.rotByVec(90, d3.axes.y);
        cube[cubeState[1][1][0]].brick.rotByVec(90, d3.axes.y);
        cube[cubeState[1][1][1]].brick.rotByVec(90, d3.axes.y);
    }
    
};
var rotB = function(clock){
    if(clock){
        var temp = cubeState[0][0][1];
        cubeState[0][0][1] = cubeState[1][0][1];
        cubeState[1][0][1] = cubeState[1][0][0];
        cubeState[1][0][0] = cubeState[0][0][0];
        cubeState[0][0][0] = temp;
        
        cube[cubeState[0][0][0]].brick.rotByVec(-90, d3.axes.z);
        cube[cubeState[0][0][1]].brick.rotByVec(-90, d3.axes.z);
        cube[cubeState[1][0][0]].brick.rotByVec(-90, d3.axes.z);
        cube[cubeState[1][0][1]].brick.rotByVec(-90, d3.axes.z);
        
    }
    else{
        var temp = cubeState[0][0][0];
        cubeState[0][0][0] = cubeState[1][0][0];
        cubeState[1][0][0] = cubeState[1][0][1];
        cubeState[1][0][1] = cubeState[0][0][1];
        cubeState[0][0][1] = temp;
        
        cube[cubeState[0][0][0]].brick.rotByVec(90, d3.axes.z);
        cube[cubeState[0][0][1]].brick.rotByVec(90, d3.axes.z);
        cube[cubeState[1][0][0]].brick.rotByVec(90, d3.axes.z);
        cube[cubeState[1][0][1]].brick.rotByVec(90, d3.axes.z);
    }
};

//add bricks to scene. 
cube.forEach(function(piece){
    d3.add(piece.brick);
}); 


d3.rotByVec(20, d3.axes.x);
d3.rotByVec(30, d3.axes.y);

var intro = 1;

textFont(createFont("Georgia"));
smooth();
noStroke();
frameRate(60);
textAlign(CENTER,BASELINE);
rectMode(CENTER);

draw = function(){
    background(50);
    d3.render(); 
    if(intro < 4){

        fill(255,220);
        rect(width/2, height/2, 350, 350, 10);
        fill(50);
        text("(click)",width/2, height/2+140);
        fill(0);
        
        switch(intro){
            case 1:
                textSize(24);
                text("CONTROLS",width/2, height/2-110);
                textSize(18);
                text("Face Rotation (CW) :\nL:     Left\nR:  Right\nU:      Up\nD: Down\nF:  Front\nB:   Back\nHold shift for CCW",width/2, height/2-70);
            break;
            case 2:
                textSize(24);
                text("CONTROLS",width/2, height/2-110);
                textSize(18);
                text("Drag to rotate freely\n+ and - for zoom\nArrow keys for X/Y axis rotation \n\n ",width/2, height/2);
            break;
            case 3:
                textSize(24);
                text("CREDITS",width/2, height/2-110);
                textSize(18);
                text("Thank you to Peter Collingridge for\n the 3D lessons on KA, Bob Lyon \nfor answering Help Requests on this\nproject, and thanks to all of you for\n beinga part of this amazing and\nunique community!",width/2, height/2-40);
            break;
        }
    }

    if(keyIsPressed){
        if(key.toString() === "="){
            d3.camera.pos.z += 10;
        }
        else if(key.toString() === "-"){
            d3.camera.pos.z -= 10;
        }
        
        else if(keyCode === UP){
            d3.rotByVec(-5, d3.axes.x);
        }
        else if(keyCode === LEFT){
            d3.rotByVec(5, d3.axes.y);
        }
        else if(keyCode === RIGHT){
            d3.rotByVec(-5, d3.axes.y);
        }
        else if(keyCode === DOWN){
            d3.rotByVec(5, d3.axes.x);
        }
    }
    
};

keyReleased = function(){
    if(key.toString() === "u"){
        rotU(true);
    }
    if(key.toString() === "U"){
        rotU(false);
    }
    if(key.toString() === "r"){
        rotR(true);
    }
    if(key.toString() === "R"){
        rotR(false);
    }
    if(key.toString() === "f"){
        rotF(true);
    }
    if(key.toString() === "F"){
        rotF(false);
    }
    if(key.toString() === "l"){
        rotL(true);
    }
    if(key.toString() === "L"){
        rotL(false);
    }
    if(key.toString() === "d"){
        rotD(true);
    }
    if(key.toString() === "D"){
        rotD(false);
    }
    if(key.toString() === "b"){
        rotB(true);
    }
    if(key.toString() === "B"){
        rotB(false);
    }
};

mouseDragged = function(){
    d3.rotByVec((pmouseX-mouseX)/2, {x:0,y:1,z:0});
    d3.rotByVec((mouseY-pmouseY)/2, {x:1,y:0,z:0});
};

mouseReleased = function(){
    void((intro < 5) && intro++);
};
//////////////////