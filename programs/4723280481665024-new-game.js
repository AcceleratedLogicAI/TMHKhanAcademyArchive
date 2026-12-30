
var levelNumber = 0 ;

//mouse
var xDis ;
var yDis ;
var magn ;
var xDir ;
var yDir ;

var playerArr = [] ;
var blockArr = [] ;
var objects = [ playerArr, blockArr ] ;
objects.remove = function () {
    for ( var i = 0 ; i < this.length ; i ++ ) {
        for ( var j = 0 ; j < this [i].length ; j ++ ) {
            this[i].splice( j, this[i].length ) ;
        }
    }
};

var keys = [] ;
keyPressed = function () {
    keys [ keyCode ] = true ;
} ;
keyReleased = function () {
    keys [ keyCode ] = false ;
} ;

var game = function () {
    this.level = [
        [
                "##########",
                "#        #",
                "# @      #",
                "#        #",
                "#        #",
                "#        #",
                "#        #",
                "#        #",
                "#        #",
                "##########",
            ],
        ] ;
} ;

//makes a new function
var g = new game () ;
var startgame = false ;

var player = function ( x, y ) {
    this.x = x ;
    this.y = y ;
    this.xspeed = 0 ;
    this.yspeed = 0 ;
    this.holdmouse = 0 ;
} ;
player.prototype.draw = function() {
    pushMatrix () ;
        translate ( this.x, this.y ) ;
        fill (255, 255, 255) ;
        rect ( 0, 0, 16, 16 ) ;
        
        text ( this.xspeed, 0, -30 ) ;
        
        //mouse
        xDis = ( -( width / 2 ) + mouseX ) ;
        yDis = ( -( height / 2 ) + mouseY ) ;
        magn = sqrt( xDis * xDis + yDis * yDis );
        
        if(this.holdmouse > 3 ) {
            xDir = xDis / magn;
            yDir = yDis / magn;
        } else {
            xDir = 0 ;
            yDir = 0 ;
        }
        this.xspeed = xDir * 2.5 ;
        this.yspeed = yDir * 2.5 ;
        this.x += this.xspeed ;
        this.y += this.yspeed ;
        
        if ( this.holdmouse < -2 ) {
            this.holdmouse = -2 ;
        } else {
            this.holdmouse -- ;
        }
        
        if (mouseIsPressed ) {
            this.holdmouse = 5 ;
        }
    popMatrix () ;
};
playerArr.add = function ( x, y ) {
    this.push ( new player ( ( x * 16 ) , ( y * 16 ) ) ) ;
} ;
playerArr.apply = function () {
    for ( var i = 0 ; i < this.length ; i ++ ) {
        this [i].draw () ;
    }
} ;

var block = function ( x, y, type ) {
    this.x = x ;
    this.y = y ;
    this.type = type ;
} ;
block.prototype.draw = function() {
    pushMatrix () ;
    translate ( this.x, this.y ) ;
        fill (0, 0, 0) ;
        rect ( 0, 0, 16, 16 ) ;
    popMatrix () ;
};
blockArr.add = function ( x, y, type ) {
    this.push ( new block ( ( x * 16 ) , ( y * 16 ), type ) ) ;
} ;
blockArr.apply = function () {
    for ( var i = 0 ; i < this.length ; i ++ ) {
        this [i].draw () ;
    }
} ;

game.prototype.loadmap = function () {//makes a grid and generates the map
    for ( var i = 0 ; i < this.level [ levelNumber ].length ; i ++ ) {//y
        for ( var j = 0 ; j < this.level [ levelNumber ][ i ].length ; j ++ ) {//x
            switch ( this.level [ levelNumber ][ i ][ j ] ) {
                case "#" :
                    blockArr.add (  j, i, 1 ) ;//regular block
                break ;
                case "@" :
                    playerArr.add ( j, i ) ;//regular block
                break ;
            }
        }
    }
} ;
game.prototype.applylevels = function () {//applies the functions
    background (99, 0, 99) ;
    noStroke () ;
    pushMatrix () ;
    
    for (var i = 0 ; i < playerArr.length ; i ++ ) {//puts player in middle
    
    translate ( -playerArr[ i ].x + width / 2 - 8 , -playerArr[ i ].y + height / 2 - 8 ) ;
    
    }
    
    for (var i = 0; i < objects.length; i++) {
        objects[ i ].apply();
    }
    popMatrix () ;
    
    fill (255, 255, 255) ;
    text ( "mX:" + mouseX, 30, 30 ) ;
    text ( "mY:" + mouseY, 30, 48 ) ;
    text ( "xDis" + xDis, 30, 66 ) ;
    text ( "yDis" + yDis, 30, 84 ) ;
} ;

draw = function() {//world function
    
    if ( !startgame ) {
        g.loadmap () ;
        startgame = true ;
    }
    g.applylevels () ;
    
};
