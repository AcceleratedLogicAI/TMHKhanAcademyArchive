noStroke();


//new keyword replacement thanks to 404 name not found for finding it and KWC for building it
Object.constructor.prototype.new = function() {
    var obj = Object.create(this.prototype);
    this.apply(obj, arguments);
    return obj;
};

//circle collision function
function cc(thing1,thing2){
    var dx = thing2.x-thing1.x;
    var dy = thing2.y-thing1.y;
    var d = sqrt(dx*dx+dy*dy);
    dx /= d;
    dy /= d;

    var a = thing1.radi+thing2.radi;

    if(d < a){
        var ad = a-d;
        thing1.x -= dx*ad;
        thing1.y -= dy*ad;
        return true;

    }

}

var keys = [];
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;
};
function square(x,y,w,h){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.d = {
        x: 0,
        y: 0,
        radi: 0
    };
}

var squares = [];

var rooms = [
    function(){
    background(0, 0, 0);
    fill(212, 210, 212);
    squares.push(square.new(0,0,20,150));
    squares.push(square.new(0,0,150,20));
    squares.push(square.new(380,0,20,150));
    squares.push(square.new(250,0,150,20));
    squares.push(square.new(0,250,20,150));
    squares.push(square.new(0,380,150,20));
    squares.push(square.new(380,250,20,150));
    squares.push(square.new(250,380,150,20));
    },
    function(){

    squares.push(square.new(212, 210, 212));
    squares.push(square.new(0,0,150,150));
    squares.push(square.new(0,250,400,150));
    squares.push(square.new(250,0,150,400));
    },
    function(){

    fill(212, 210, 212);
    squares.push(square.new(250,0,150,150));
    squares.push(square.new(0,250,400,150));
    squares.push(square.new(0,0,150,400));
    },
    function(){

    fill(212, 210, 212);
    squares.push(square.new(250,250,150,150));
    squares.push(square.new(0,0,400,150));
    squares.push(square.new(0,0,150,400));
    },
    function(){
    fill(212, 210, 212);
    squares.push(square.new(0,250,150,150));
    squares.push(square.new(0,0,400,150));
    squares.push(square.new(250,0,150,400));
    },
    function(){

    fill(212, 210, 212);
    squares.push(square.new(250,0,150,150));
    squares.push(square.new(0,0,150,150));
    squares.push(square.new(0,250,400,150));

    },
    function(){

    fill(212, 210, 212);
    squares.push(square.new(250,250,150,150));
    squares.push(square.new(0,250,150,150));
    squares.push(square.new(0,0,400,150));
    },
    function(){

    fill(212, 210, 212);
    squares.push(square.new(0,0,150,150));
    squares.push(square.new(0,250,150,150));
    squares.push(square.new(250,0,150,400));
    },
    function(){

    fill(212, 210, 212);
    squares.push(square.new(250,0,150,150));
    squares.push(square.new(250,250,150,150));
    squares.push(square.new(0,0,150,400));
    }, 
    function(){

    fill(212, 210, 212);

    squares.push(square.new(250,0,150,400));
    squares.push(square.new(0,0,150,400));
    }, 
    function(){
    fill(212, 210, 212);

    squares.push(square.new(0,0,400,150));
    squares.push(square.new(0,250,400,150));
    }, 
    function(){
    fill(212, 210, 212);
    //walls
    squares.push(square.new(0,0,20,400));
    squares.push(square.new(0,0,150,20));
    squares.push(square.new(0,400,400,20));
    squares.push(square.new(250,0,150,20));
    squares.push(square.new(380,0,20,400));
    //small obstacles
    squares.push(square.new(50,100,40,10));
    squares.push(square.new(150,125,40,10));
    squares.push(square.new(250,75,40,10));
    squares.push(square.new(335,150,40,10));
    squares.push(square.new(175,200,40,10));
    squares.push(square.new(25,225,40,10));
    squares.push(square.new(125,275,40,10));
    squares.push(square.new(300,250,40,10));
    
    },
    ];
/**0 starter, 1 elbowL, 2 elbowR, 3 downElbowR, 4 downElbowL, 5 upT, 6 downT, 7 leftT, 8 rightT 9 Vstraight, 10 Hstraight, 11 boss1*/
var MAP = [
    [3,10,10,10,10,6,10,10,10,10,4],
    [9,3,6,6,6,0,6,6,6,4,9],
    [9,8,0,0,0,0,0,0,0,7,9],
    [9,8,0,0,0,0,0,0,0,7,9],
    [9,8,0,0,0,0,0,0,0,7,9],
    [8,0,0,0,0,0,0,0,0,0,7],
    [9,8,0,0,0,0,0,0,0,7,9],
    [9,8,0,0,0,0,0,0,0,7,9],
    [9,8,0,0,0,0,0,0,0,7,9],
    [9,2,5,5,5,0,5,5,5,1,9],
    [2,10,10,10,10,5,10,10,10,10,1],
    ];
var room = [5,5];
var start = true;



function player(x,y,weapon,health,speed){
    this.x = x;
    this.y = y;
    this.w = weapon;
    this.h = health;
    this.s = speed;
    this.radi = 10;
    
}
var player1 = player.new(200,200,1,1,1);

player.prototype.draw = function() {
    fill(0, 0, 0);
    ellipse(this.x,this.y,20,20);
};
player.prototype.update = function(){
    if(keys[87]){
        this.y -= 5;
    }
    if(keys[83]){
        this.y += 5;
    }
    if(keys[68]){
        this.x += 5;
    }
    if(keys[65]){
        this.x -= 5;
    }
        if(this.x < 0){
        room[0] -= 1;
        this.x = 380;
        start = true;

    }
    else if(this.x > 400){
        room[0] += 1;
        this.x = 20;
        start = true;

    }
    else if(this.y < 0){
        room[1] -= 1;
        this.y = 380;
        start = true;

    }
    else if(this.y > 400){
        room[1] += 1;
        this.y = 20;
        start = true;

    }
    
};


square.prototype.draw = function() {
    fill(212,210,212);
    rect(this.x,this.y,this.w,this.h);
};
square.prototype.update = function(){
        //runs the collisions for player to rect
        this.d.x = constrain(player1.x,this.x,this.x+this.w);
        this.d.y = constrain(player1.y,this.y,this.y+this.h);
        cc(player1,this.d);
    
    
};

var curroom = 0;

draw = function() {
    background(92, 0, 0);
    player1.update();
    if(start === true){
        squares.splice(0,squares.length);
        rooms[MAP[room[1]][room[0]]]();

        start = false;
        
    }
    



    
    for(var i = squares.length; i --;){
        squares[i].draw();
        squares[i].update();
    }
    player1.draw();
    fill(255);
    text(room[0]+"  "+ room[1],20,20);
};
