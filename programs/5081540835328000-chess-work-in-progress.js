 /*CHESS*/
//By Aarav
background(118, 109, 252);
/*To control the grid space given to the board*/
var gridx = 71;
var gridy = 118;
var gridw = 253;
var gridh = 259;
/*To control the tile sizes of each tile*/
var tilew = gridw/8;
var tileh = gridh/8;

/*To keep track of the positions of the pieces and the type of piece and what side it is*/
var piece = {
    x: [],
    y: [],
    type: [],
    side: []
};
/*A function, when called, that will create the piece onto the board*/
var piecedraw = function(xpos, ypos, side, piece){
    textSize(12);
    stroke(58, 176, 84);
    if(side === 'white'){
        fill(255, 255, 255);
    }
    if(side === 'black'){
        fill(0, 0, 0);
    }
    if(piece === 'pawn'){
        ellipse(xpos + tilew/2, ypos + 10, tilew/2, tileh/2);
        rect(xpos + tilew/2 - 6, ypos + 15, tilew - tilew/3 * 2 , (tileh - tileh/3  * 2)/2);
        rect(xpos + tilew/2 - 6, ypos + 20, tilew - tilew/3 * 2, tileh - tileh/3 * 2 - 4);
        rect(xpos + 3, ypos + 25, tilew - 7, tileh - tileh/3 * 2 - 4, 5);
    }
    if(piece === 'horse'){
        rect(xpos + 3, ypos + 25, tilew - 7, tileh - tileh/3 * 2 - 4, 5);
        rect(xpos + 10, ypos + 6.5, tilew - 20, tileh - tileh/3 * 2  + 7.5);
        rect(xpos, ypos + 7.5, tilew - 10, tileh - tileh/3 * 2 - 3);
        rect(xpos + 5, ypos + 3.5, tilew - 15, tileh - tileh/3 * 2 - 5);
        rect(xpos + 5, ypos + 2, tilew/4, tileh - tileh/3 * 2 - 7);
        rect(xpos + 14, ypos + 2, tilew/4, tileh - tileh/3 * 2 - 7);
    }
    if(piece === 'bishop'){
        ellipse(xpos + tilew/2, ypos + 10, tilew/2, tileh/2);
        rect(xpos + tilew/2 - 6, ypos + 15, tilew - tilew/3 * 2 , (tileh - tileh/3  * 2)/2);
        rect(xpos + tilew/2 - 6, ypos + 20, tilew - tilew/3 * 2, tileh - tileh/3 * 2 - 4);
        rect(xpos + 3, ypos + 25, tilew - 7, tileh - tileh/3 * 2 - 4, 5);
        rect(xpos + 8.5, ypos + 1, tilew - 18, tileh - tileh/3 * 2 - 7);
        ellipse(xpos + tilew/2, ypos + 2, tilew/6, tileh/6);
    }
    if(piece === 'rook'){
        rect(xpos + 3, ypos + 25, tilew - 7, tileh - tileh/3 * 2 - 4, 5);
        rect(xpos + 10, ypos + 6.5, tilew - 20, tileh - tileh/3 * 2  + 7.5);
        rect(xpos + 5, ypos + 5, tilew - 10, tileh - tileh/3 * 2 - 1);
        rect(xpos + 5, ypos , (tilew - 15)/4, tileh - tileh/3 * 2 - 5);
        rect(xpos + 11, ypos, (tilew - 15)/4, tileh - tileh/3 * 2 - 5);
        rect(xpos + 18, ypos, (tilew - 15)/4, tileh - tileh/3 * 2 - 5);
        rect(xpos + 24, ypos, (tilew - 15)/4, tileh - tileh/3 * 2 - 5);
    }
    if(piece === 'queen'){
        rect(xpos + 3, ypos + 25, tilew - 7, tileh - tileh/3 * 2 - 4, 5);
        rect(xpos + 10.5, ypos + 12, tilew - 23, tileh - tileh/3 * 2);
        rect(xpos + 6.5, ypos + 20, tilew - 14, tileh - tileh/3 * 2 - 4, 5);
        rect(xpos + 4, ypos + 4, tilew - 10, tileh - tileh/3 * 2, 3);
        arc(xpos + 7, ypos + 5, (tilew - 10)/4, tileh - tileh/3 * 2, 1, 180);
        arc(xpos + 12, ypos + 5, (tilew - 10)/4, tileh - tileh/3 * 2, 1, 180);
        arc(xpos + 17, ypos + 5, (tilew - 10)/4, tileh - tileh/3 * 2, 1, 180);
        arc(xpos + 22, ypos + 5, (tilew - 10)/4, tileh - tileh/3 * 2, 1, 180);
        ellipse(xpos + 15, ypos + 2, tilew - 25, tileh - tileh/3 * 2 - 4);
    }
    if(piece === 'king'){
        //The structure of the king
        rect(xpos + 3, ypos + 25, tilew - 7, tileh - tileh/3 * 2 - 4, 5);
        rect(xpos + 10.5, ypos + 12, tilew - 23, tileh - tileh/3 * 2);
        rect(xpos + 6.5, ypos + 20, tilew - 14, tileh - tileh/3 * 2 - 4, 5);
        rect(xpos + 4, ypos + 4, tilew - 10, tileh - tileh/3 * 2, 3);
        
        //The curves of the king
        arc(xpos + 7, ypos + 5, (tilew - 10)/4, tileh - tileh/3 * 2, 1, 180);
        arc(xpos + 12, ypos + 5, (tilew - 10)/4, tileh - tileh/3 * 2, 1, 180);
        arc(xpos + 17, ypos + 5, (tilew - 10)/4, tileh - tileh/3 * 2, 1, 180);
        arc(xpos + 22, ypos + 5, (tilew - 10)/4, tileh - tileh/3 * 2, 1, 180);
        
        //The cross of the king
        //The colour of the cross
        if(side === 'white'){
            stroke(255, 255, 255);
        }
        else if(side === 'black'){
            stroke(0, 0, 0);
        }
        //The code that actual make the lines of the cross
        line(xpos + 13, ypos, xpos + 13, ypos + 5);
        line(xpos + 8, ypos + 1.75, xpos + 19, ypos + 1.75);
    }
    
};

/*Ways to get the positions of the tiles on the board*/
var tilegridposwhite = {
    x: [],
    y: []
};
var tilegridposblack = {
    x: [],
    y: []
};
//To get the canvas coordinates of the requested tile e.g. a1 ==> 40px or smth
var tileposco = function(letter, number){
    //To store the letter coordinates in the chess board
    var alpha = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    //To store the x position
    var x;
    //To store the y position
    var y;
    
    //To calculate where the x position of the letter is.
    for(var item = 0; item < alpha.length; item++){
        if(letter === alpha[item]){
            x = tilew * item;
        }
    }
    
    //To calculate where the y position of the number is.
    for(var num = 0; num < 9; num++){
        if(number - 1  === num){
            y = tileh * num;
        }
    }
    
    var position = {
        x: x + gridx,
        y: y + gridy
    };
    
    return [position.x, position.y];
};

/*To create the grid's tiles*/
var chessalpha = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
var chessnum = [1, 2, 3, 4, 5, 6, 7, 8];

/*Function to draw the tiles*/
var tiledraw = function(x, y){
    var xpos;
    var ypos;
    var xcolor;
    var ycolor;
    var colore = color(174, 230, 85);
    var coloro = color(58, 176, 84);
    //To get the COORDINATES of the x given
    for(var item = 0; item < chessalpha.length; item++){
        if(tileposco(chessalpha[item], chessnum[1])[0] === x){
            xpos = chessalpha[item];
        }
    }
    //To get the COORDINATES of the y given
    for(var item = 0; item < chessnum.length; item++){
        if(tileposco(chessalpha[0], chessnum[item])[1] === y){
            ypos = chessnum[item];
        }
    }
    for(var odd = 0; odd < chessalpha.length; odd += 2){
        if(xpos === chessalpha[odd]){
            xcolor = 'odd';
        }
    }
    for(var even = 1; even < chessalpha.length; even += 2){
        if(xpos === chessalpha[even]){
            xcolor = 'even';
        }
    }
    for(var odd = 0; odd < chessnum.length; odd += 2){
        if(ypos === chessnum[odd]){
            ycolor = 'odd';
        }
    }
    for(var even = 1; even < chessnum.length; even += 2){
        if(ypos === chessnum[even]){
            ycolor = 'even';
        }
    }
    if(xcolor === 'odd' && ycolor === 'odd'){
        fill(colore);
        stroke(colore);
    }
    else if(xcolor === 'odd' || ycolor === 'odd'){
        fill(coloro);
        stroke(coloro);
    }
    else if(xcolor === 'even' && ycolor === 'even'){
        fill(colore);
        stroke(colore);
    }
    rect(x, y, tilew, tileh);
};

var tilegriddraw = function(side){
    //Creating the grid co-ordinates
    var numbers = 0;
    var ind = -2; 
    var cofont = createFont('serif');
    textFont(cofont);
    textSize(17);
    var alphay  = [gridy - 6, gridy + gridh + 13];
    var numx = [gridx - tilew/2, gridx + gridw + 10];
    //Alphabet
    for(var index = 0; index < alphay.length; index++){
        if(index === 1){
            ind = -2;
        }
        for(var x = gridx - tilew/2; x < gridx + gridw; x += tilew){
            ind = ind + 1;
            fill(255, 255, 255);
            text(chessalpha[ind], x, alphay[index]);
        }
    }
    
    //Numbers
    for(var index = 0; index < numx.length; index++){
        if(index === 1){
            numbers = 0;
        }
    for(var y = gridy + tilew/2 + 8; y < gridy + gridh; y += tileh + 0){
        fill(255, 255, 255);
        numbers = numbers + 1;
        text(numbers, numx[index], y);
    }
    }
    //Creating the grid tiles 
    var startposx;
    var startposy;
    if(side === 'white'){
        startposx = gridx;
        startposy = gridy;

        //Creation of actual tiles
        for(var i = startposx; i < gridx + gridw; i += tilew * 2){
            fill(174, 230, 85);
            stroke(174, 230, 85);
            for(var j = startposy; j < gridy + gridh; j += tileh * 2){
                tilegridposwhite.x.push(i);
                tilegridposwhite.y.push(j);
                rect(i, j, tilew, tileh);
            }
        }
        for(var j = startposy + tileh; j < gridy + gridh; j += tileh * 2){
            for(var i = startposx + tilew; i < gridx + gridw; i += tilew * 2){
                tilegridposwhite.x.push(i);
                tilegridposwhite.y.push(j);
                rect(i, j, tilew, tileh);
            }
        }
    }
    //Black
    if(side === 'black'){
        //Variables
        startposx = gridx;
        startposy = gridy + gridh;
        
        //Creation of actual tiles
        for(var x = startposx; x < gridw + gridx; x += tilew * 2){
            for(var y = startposy - tileh; y > gridy; y -= tileh * 2){
                fill(58, 176, 84);
                stroke(58, 176, 84);
                tilegridposblack.x.push(x);
                tilegridposblack.y.push(y);
                rect(x, y, tilew, tileh);
            }
        }
        for(var x = startposx + tilew; x < gridw + gridx; x += tilew * 2){
            for(var y = startposy  - tileh * 2; y > gridy - tileh; y -= tileh * 2){
                tilegridposblack.x.push(x);
                tilegridposblack.y.push(y);
                rect(x, y, tilew, tileh);
            }
        }
    }
    
};

tilegriddraw('white');
tilegriddraw('black');

/*SETUP OF PIECES*/
/*To keep track of where each piece is and what piece is it.*/
var tracker = {
    //The xposition of the piece
    x: [],
    //The yposition of the piece
    y: [],
    //The positionposition of the piece(actual position)
    pos: [],
    //The type of piece the piece is
    piece: [],
    //Check if the piece is moveable (whether it is dead or not)
    alive: [],
    //Check what side the piece is on
    side: []
};

/*Pawns*/
for(var x = 0; x < chessalpha.length; x++){
    /*White*/
    piecedraw(tileposco(chessalpha[x], chessnum[1])[0], tileposco(chessalpha[x], chessnum[1])[1], 'white', 'pawn');
    tracker.x.push(chessalpha[x]);
    tracker.y.push(chessnum[1]);
    tracker.pos.push([chessalpha[x], chessnum[1]]);
    tracker.piece.push('pawn');
    tracker.alive.push(true);
    tracker.side.push('white');
    
    /*Black*/
    piecedraw(tileposco(chessalpha[x], chessnum[6])[0], tileposco(chessalpha[x], chessnum[6])[1], 'black', 'pawn');
    tracker.x.push(chessalpha[x]);
    tracker.y.push(chessnum[6]);
    tracker.pos.push([chessalpha[x], chessnum[6]]);
    tracker.piece.push('pawn');
    tracker.alive.push(true);
    tracker.side.push('black');
}

var piecealpha = [];

/*Horse*/
piecealpha.push('b', 'g');
for(var pieces = 0; pieces < piecealpha.length; pieces++){
    /*White*/
    piecedraw(tileposco(piecealpha[pieces], chessnum[0])[0], tileposco(piecealpha[pieces], chessnum[0])[1], 'white', 'horse');
    tracker.x.push(piecealpha[pieces]);
    tracker.y.push(chessnum[0]);
    tracker.pos.push([piecealpha[pieces], chessnum[0]]);
    tracker.piece.push('horse');
    tracker.alive.push(true);
    tracker.side.push('white');
    
    /*Black*/
    piecedraw(tileposco(piecealpha[pieces], chessnum[7])[0], tileposco(piecealpha[pieces], chessnum[7])[1], 'black', 'horse');
    tracker.x.push(piecealpha[pieces]);
    tracker.y.push(chessnum[7]);
    tracker.pos.push([piecealpha[pieces], chessnum[7]]);
    tracker.piece.push('horse');
    tracker.alive.push(true);
    tracker.side.push('black');
}
piecealpha = [];

/*Bishop*/
piecealpha.push('c', 'f');
for(var pieces = 0; pieces < piecealpha.length; pieces++){
    /*White*/
    piecedraw(tileposco(piecealpha[pieces], chessnum[0])[0], tileposco(piecealpha[pieces], 1)[1], 'white', 'bishop');
    tracker.x.push(piecealpha[pieces]);
    tracker.y.push(chessnum[0]);
    tracker.pos.push([piecealpha[pieces], chessnum[0]]);
    tracker.piece.push('bishop');
    tracker.alive.push(true);
    tracker.side.push('white');
    
    piecedraw(tileposco(piecealpha[pieces], chessnum[7])[0], tileposco(piecealpha[pieces], chessnum[7])[1], 'black', 'bishop');
    tracker.x.push(piecealpha[pieces]);
    tracker.y.push(chessnum[7]);
    tracker.pos.push([piecealpha[pieces], chessnum[7]]);
    tracker.piece.push('bishop');
    tracker.alive.push(true);
    tracker.side.push('black');
}
piecealpha = [];

/*Rook*/
piecealpha.push('a', 'h');
for(var pieces = 0; pieces < piecealpha.length; pieces++){
    /*White*/
    piecedraw(tileposco(piecealpha[pieces], chessnum[0])[0], tileposco(piecealpha[pieces], chessnum[0])[1], 'white', 'rook');
    tracker.x.push(piecealpha[pieces]);
    tracker.y.push(chessnum[0]);
    tracker.pos.push([piecealpha[pieces], chessnum[0]]);
    tracker.piece.push('rook');
    tracker.alive.push(true);
    tracker.side.push('white');
    
    /*Black*/
    piecedraw(tileposco(piecealpha[pieces], chessnum[7])[0], tileposco(piecealpha[pieces], chessnum[7])[1], 'black', 'rook');
    tracker.x.push(piecealpha[pieces]);
    tracker.y.push(chessnum[7]);
    tracker.pos.push([piecealpha[pieces], chessnum[7]]);
    tracker.piece.push('rook');
    tracker.alive.push(true);
    tracker.side.push('black');
}
piecealpha = [];

/*Queen*/
piecealpha.push('d');
for(var pieces = 0; pieces < piecealpha.length; pieces++){
    /*White*/
    piecedraw(tileposco(piecealpha[pieces], chessnum[0])[0], tileposco(piecealpha[pieces], chessnum[0])[1], 'white', 'queen');
    tracker.x.push(piecealpha[pieces]);
    tracker.y.push(chessnum[0]);
    tracker.pos.push([piecealpha[pieces], chessnum[0]]);
    tracker.piece.push('queen');
    tracker.alive.push(true);
    tracker.side.push('white');
    
    /*Black*/
    piecedraw(tileposco(piecealpha[pieces], chessnum[7])[0], tileposco(piecealpha[pieces], chessnum[7])[1], 'black', 'queen');
    tracker.x.push(piecealpha[pieces]);
    tracker.y.push(chessnum[7]);
    tracker.pos.push([piecealpha[pieces], chessnum[7]]);
    tracker.piece.push('queen');
    tracker.alive.push(true);
    tracker.side.push('black');
    
}
piecealpha = [];

/*King*/
piecealpha.push('e');
for(var pieces = 0; pieces < piecealpha.length; pieces++){
    //White
    piecedraw(tileposco(piecealpha[pieces], chessnum[0])[0], tileposco(piecealpha[pieces], chessnum[0])[1], 'white', 'king');
    tracker.x.push(piecealpha[pieces]);
    tracker.y.push(chessnum[0]);
    tracker.pos.push([piecealpha[pieces], chessnum[0]]);
    tracker.piece.push('king');
    tracker.alive.push(true);
    tracker.side.push('white');
    
    //Black
    piecedraw(tileposco(piecealpha[pieces], chessnum[7])[0], tileposco(piecealpha[pieces], chessnum[7])[1], 'black', 'king');
    tracker.x.push(piecealpha[pieces]);
    tracker.y.push(chessnum[7]);
    tracker.pos.push([piecealpha[pieces], chessnum[7]]);
    tracker.piece.push('king');
    tracker.alive.push(true);
    tracker.side.push('black');
}
piecealpha = [];

//Testing white piece

var xindex = 2;
var yindex = 4;
piecedraw(tileposco(chessalpha[xindex], chessnum[yindex])[0], tileposco(chessalpha[xindex], chessnum[yindex])[1], 'white', 'king');
tracker.x.push(chessalpha[xindex]);
tracker.y.push(chessnum[yindex]);
tracker.pos.push([chessalpha[xindex], chessnum[yindex]]);
tracker.side.push('white');
tracker.piece.push('king');
tracker.alive.push(true);

//Testing black rook
piecedraw(tileposco(chessalpha[xindex + 2], chessnum[yindex - 1])[0], tileposco(chessalpha[5], chessnum[yindex - 1])[1], 'black', 'king');
tracker.x.push(chessalpha[xindex + 2]);
tracker.y.push(chessnum[yindex - 1]);
tracker.pos.push([chessalpha[xindex + 2], chessnum[yindex - 1]]);
tracker.side.push('black');
tracker.piece.push('king');
tracker.alive.push(true);

/*USER INTERACTION*/
/*How user's options are drawn out*/
var optionsdraw = function(x, y){
    fill(92, 92, 92);
    stroke(92, 92, 92);
    ellipse(x + tilew/2, y + tileh/2, tilew/2, tileh/2);
};
var optionsdrawkill = function(x, y){
    //BOOKMARK
    //First identify the piece this is going on top of, record this.
    //Then draw the killing rectangle
    //Then draw the piece back on top
    
    //VARIABLES
    //To record the x, y, and the type of piece
    var index;
    
    //ACTIONS
    //Identifying the piece and its x, y
    for(var item = 0; item < tracker.pos.length; item++){
        if(tileposco(tracker.pos[item][0], tracker.pos[item][1])[0] === x && tileposco(tracker.pos[item][0], tracker.pos[item][1])[1] === y){
            index = item;
        }
    }
    
    //Drawing the killing rectangle
    fill(255, 0, 0);
    rect(x, y, tilew, tileh);
    
    //Drawing the piece back on top of the kill drawing
    piecedraw(tileposco(tracker.pos[index][0], tracker.pos[index][1])[0], tileposco(tracker.pos[index][0], tracker.pos[index][1])[1], tracker.side[index], tracker.piece[index]);
};

/*Stores the mouse cordinates in relation to the board*/
var mousecord = {
    x: 'a',
    y: 0
};
/*Calculates the coordinates in relation to the board using user's actual mouse coords*/
var mouseco = function(){
    if(mouseX > gridx && mouseX < gridx + gridw && mouseY > gridy && mouseY < gridy + gridh){
        var mouse = {
            x: 'a',
            y: 1
        };
        for(var holder = 0; holder < chessalpha.length; holder++){
            if(mouseX > tileposco(chessalpha[holder], 1)[0] && mouseX < tileposco(chessalpha[holder], 1)[0] + tilew){
                mouse.x = chessalpha[holder];
            }
        }
        for(var holder = 0; holder < chessnum.length; holder++){
            if(mouseY > tileposco(chessalpha[0], chessnum[holder])[1] && mouseY < tileposco(chessalpha[0], chessnum[holder])[1] + tileh){
                mouse.y = chessnum[holder];
            }
        }
        mousecord.x = mouse.x;
        mousecord.y = mouse.y;
    }
    
};

var optco = [];
var alloptco = [];
var killopt = [];
var optcooccupy = {
    one: true,
    two: true
};
var piece;
var piecemove1;
var piecemove2 = true;
var optionscheck = function(xpos, ypos){
    //To be able to change the option's coordinates after the option has been drawn
    //BOOKMARK
    //Find out the piece type using the xpos and ypos in the tracker
    //If the xpos is the same as the position x AND ypos is the same as the position y then store the item number and use it to get the type
    // Need to insert x level in chessalpha to find the actual coordinate
    var xlevel;
    var piecetype;
    var index;
    var pieceside;
    for(var item = 0; item < tracker.pos.length; item++){
        //If the xpos and ypos matches then store the item number in a variable
        if(xpos === tracker.pos[item][0] && ypos === tracker.pos[item][1]){
            index = item;
        }
        //Using the index to get the type in tracker
        piecetype = tracker.piece[index];
    }
    piece = piecetype;
    for(var chessaholder = 0; chessaholder < chessalpha.length; chessaholder++){
        if(xpos === chessalpha[chessaholder]){
            xlevel = chessaholder;
        }
    }
    
    //BOOKMARK 
    //Find out the side the piece is on using the index given
    pieceside = tracker.side[index];
    
    //BOOKMARK
    //Use the piecetype, to check the available moves
    // Still have to solve en passent for pawns
    if(piecetype === 'pawn'){
        //SUBHEADING
        //Pawn
        //Moving
        //BOOKMARK
        //If the pawn is on the baseline
        //Using the x position given check if there is any piece on the same x axis AND if that piece is 1 space down or up, depending on the side the pawn is on, on the y axis
            //If there is no piece then check if there is a piece 2 spaces infront of the pawn
                //If there is a piece 2 spaces ahead of the pawn then only draw the option 1 space infront of the pawn
                //If there is no piece 2 spaces ahead of the pawn then draw the options 2 spaces infront of the pawn
            //If there is a piece then do not draw any options
        //If the pawn is not on its baseline then check if there is a piece 1 space infront of it
            //If there is a pawn infront of it then don't draw any options infront of the pawn
            //If there is not a piece infront of it then draw an option infront of the piece
        
        //Calculate the baseline, based on the pawn's side
        var baseline = [];
        var direction;
        var onbase;
        piecemove2 = true;
        if(pieceside === 'white'){
            for(var item = 0; item < chessalpha.length; item++){
                baseline.push([chessalpha[item], chessnum[1]]);
            }
            direction = 1;
        }
        if(pieceside === 'black'){
            for(var item = 0; item < chessalpha.length; item++){
                baseline.push([chessalpha[item], chessnum[6]]);
            }
            direction = -1;
        }
        
        //Check if the piece is on the baseline
        for(var item = 0; item < baseline.length; item++){
            if(ypos === baseline[item][1]){
                onbase = true;
            }
            else if(ypos !== baseline[item][1]){
                onbase = false;
            }
        }
        
        //Variable to ensure that when a piece is found infront of the pawn we exit the loop immediately or does nothing until it finshes (when the pawn is NOT on the baseline)
        var found = true;
        
        //If on base is equal to true
        if(onbase === true){
            for(var item = 0; item < tracker.pos.length; item++){
                if(tracker.alive[item] === true){
                    //Check if there is a piece on the same x axis
                    if(xpos === tracker.pos[item][0]){
                        //If that piece is up or down 1 space (according to the pawn's color)
                        if(tracker.pos[item][1] === ypos + direction){
                            piecemove1 = false;
                            optcooccupy.one = true;
                        }
                        //If that piece is not 1 space up or down
                        else if(tracker.pos[item][1] !== ypos + direction){
                            piecemove1 = true;
                            optcooccupy.one = false;
                            //Check if the piece is 2 spaces up or down
                            if(tracker.pos[item][1] === ypos + direction * 2){
                                piecemove2 = false;
                                optcooccupy.two = true;
                            }
                        }
                    }
                }
            }
        }
        //If the pawn is not on the baseline
        else if(onbase === false){
            //Check if there is a piece infront of the pawn
            for(var positem = 0; positem < tracker.pos.length; positem++){
                if(tracker.alive[positem] === true){
                    if(found === true){
                        //Check if there is a piece on the same x axis
                        if(tracker.pos[positem][0] === xpos){
                            //Check if there is a piece infront of the pawn
                            if(tracker.pos[positem][1] === ypos + direction){
                                piecemove1 = false;
                                found = false;
                            }
                        }
                        else{
                            piecemove1 = true;
                        }
                    }
                }
            }
            piecemove2 = false;
        }
        
        //Drawing the option on the grid
        //If piecemove1 is equal to true
        if(piecemove1 === true){
            optionsdraw(tileposco(xpos, ypos + direction)[0], tileposco(xpos, ypos + direction)[1]);
            //If piecemove2 is equal to true
            if(piecemove2 === true){
                optionsdraw(tileposco(xpos, ypos + direction)[0], tileposco(xpos, ypos + direction * 2)[1]);
            }
        }
        if(piecemove1 === true){
            //For the first option coordinates
            optco.push([tileposco(xpos, ypos + direction)[0], tileposco(xpos, ypos + direction)[1]]);
        }
        if(piecemove2 === true){
            //For the second option coordinates
            optco.push([tileposco(xpos, ypos + direction * 2)[0], tileposco(xpos, ypos + direction * 2)[1]]);
        }
        //For the first option coordinates
        alloptco.push([tileposco(xpos, ypos + direction)[0], tileposco(xpos, ypos + direction)[1]]);
        //For the second option coordinates
        alloptco.push([tileposco(xpos, ypos + direction * 2)[0], tileposco(xpos, ypos + direction * 2)[1]]);
        
        //BOOKMARK
        //Killing
        //Pawn
        //Check on the right diagonal if there is any piece 
            //If there is a piece on the diagonal check if its side is opposite of the piece selected
                //If the diagonal piece is opposite of the piece selected then draw the optionsdrawkill on the diagonal piece
        //Do the same with the left diagonal
        
        //VARIABLES
        
        
        //ACTIONS
        for(var trackercheck = 0; trackercheck < tracker.pos.length; trackercheck++){
            if(tracker.alive[trackercheck] === true){
                //Check on the right diagonal if there is any piece on that tile by checking if any of the pieces in the tracker.pos is equal to the tile being checked
                if(tracker.pos[trackercheck][0] === chessalpha[xlevel + 1] && tracker.pos[trackercheck][1] === ypos + direction){
                    //If the trackerside index does not equal to the pieceside
                    if(tracker.side[trackercheck] !== pieceside){
                        //Draw the optionsdrawkill
                        optionsdrawkill(tileposco(chessalpha[xlevel + 1], ypos + direction)[0], tileposco(chessalpha[xlevel + 1], ypos + direction)[1]);
                        //Record the position of the KILLING X AND Y in killopt
                        killopt.push([chessalpha[xlevel + 1], ypos + direction]);
                    }
                }
                //Check on the left diagonal if there is any piece on that tile by checking if any of the pieces in the tracker.pos is equal to the tile being checked
                if(tracker.pos[trackercheck][0] === chessalpha[xlevel - 1] && tracker.pos[trackercheck][1] === ypos + direction){
                    //If the trackerside index does not equal to the pieceside
                    if(tracker.side[trackercheck] !== pieceside){
                        //Draw the options draw kill
                        optionsdrawkill(tileposco(chessalpha[xlevel - 1], ypos + direction)[0], tileposco(chessalpha[xlevel - 1], ypos + direction)[1]);
                        //Record the position of the KILLING X AND Y in killopt
                        killopt.push([chessalpha[xlevel - 1], ypos + direction]);
                    }
                }
            }
        }
        
    }
    else if(piecetype === 'horse'){
        //APPROACH
        /*
        Make a list of the areas where the horse can go 
        
        Get a for loop to get rid of the undefined moves e.g. if the horse is at the corner then some of the horse moves become invalid moves...
        
        Then make a for loop to check if there is any piece at the place where the horse could go 
            If there is a piece check if it is opposing the horse 
                If it is then take note of its coordinates and put it into a killing coordinates index***(Not killopt)***
            If there is not a piece then add one to the count and check if the count is equal to the length of the tracker positioning system
                If the count is equal to the tracker positioning system's pair coordinate length then add the checking coordinate into the moving option index
        
        Once all positions have been checked then draw all the moving options and store the coordinate into optco***Use tileposco***
        
        Then draw all the killing option(if any) using the killing coordinates index and store the coordintate into killopt***Do NOT use tileposco***
        */
        //Make a list of the areas where the horse can go
        var moves = [[xlevel + 1, ypos - 2], [xlevel - 1, ypos - 2], [xlevel + 2, ypos - 1], [xlevel + 2, ypos + 1], [xlevel + 1, ypos + 2], [xlevel - 1, ypos + 2], [xlevel - 2, ypos + 1], [xlevel - 2, ypos - 1]];
        
        //To keep track of how many positions in the tracker have been checked
        var piecenum = 0;
        
        //The positions which the horse could move
        var movingoptions = [];
        
        //The positions which the horse could kill
        var movingkills = [];
        
        //Get a for loop to get rid of the invalid moves 
        for(var rid = 0; rid < moves.length; rid++){
            if(chessalpha[moves[rid][0]] === undefined || moves[rid][1] > 8 || moves[rid][1] < 1){
                //At position rid in the moves index remove 1 element
                moves.splice(rid, 1);
                
                //Make rid one less as there is 1 less element
                rid -= 1;
            }
        }
        
        //Get a for loop to check if there is a piece in the position of where the horse could move
        for(var next = 0; next < moves.length; next++){
            //To make the tracking of how many pieces have been checked equal to 0
            piecenum = 0;
            //A for loop for all the tracker.pos items
            for(var item = 0; item < tracker.pos.length; item++){
                //If there is a item in the tracker pos that does equal to the moves index then remove the index from moves and make next one less and restart the item
                if(tracker.pos[item][0] === chessalpha[moves[next][0]] && tracker.pos[item][1] === moves[next][1]){
                    if(tracker.side[item] === pieceside){
                        //Remove the index from moves
                        moves.splice(next, 1);
                        
                        //Make next one less, restart the item and make piece num equal to 0
                        next -= 1;
                        item = 0;
                        piecenum = 0;
                    }
                    //If the side of the piece is not the same side as the selected horse
                    else if(tracker.side[item] !== pieceside){
                        //Add the option into the movingkills
                        movingkills.push([moves[next][0], moves[next][1]]);
                        
                        //Add the option into the killopt without using the tileposco
                        killopt.push([chessalpha[moves[next][0]], moves[next][1]]);
                    }
                }
                //If the item in the tracker.pos does not match moves position then add one to the piecenum then check if piecenum is equal to the length of the tracker.pos then add the position of the moves into a moving list and continue the checking process
                else if(tracker.pos[item][0] !== chessalpha[moves[next][0]] || tracker.pos[item][1] !== moves[next][1]){
                    //Adds one to piecenum
                    piecenum += 1;
                    
                    //Checks if piecenum is equal to the length of the tracker.pos (once all of the pieces in the tracker have been checked and all of them do not match with the moving position being checked)
                    if(piecenum === tracker.pos.length){
                        //Record the moving options index
                        optco.push([tileposco(chessalpha[moves[next][0]], moves[next][1])[0], tileposco(chessalpha[moves[next][0]], moves[next][1])[1]]);
                        
                        //Record the option's coordinates into a list
                        movingoptions.push([tileposco(chessalpha[moves[next][0]], moves[next][1])[0], tileposco(chessalpha[moves[next][0]], moves[next][1])[1]]);
                    }
                }
            }
        }
        
        //A for loop to draw all the moving option onto the board
        for(var drawing = 0; drawing < movingoptions.length; drawing++){
            //Draw the moving option onto the board using the coordinates in the moving options list
            optionsdraw(movingoptions[drawing][0], movingoptions[drawing][1]);
        }
        
        //A for loop to draw all the killing options onto the board
        for(var draw = 0; draw < movingkills.length; draw++){
            //Draw the killing option onto the board 
            optionsdrawkill(tileposco(chessalpha[movingkills[draw][0]], movingkills[draw][1])[0], tileposco(chessalpha[movingkills[draw][0]], movingkills[draw][1])[1]);
        }
    }
    else if(piecetype === 'bishop'){
        //APPROACH
        /*
        Start at the tile infront of the bishop and check if it matches one of the positions in the tracker.pos index.
            If it does matches the index stop the checking process and, using the value check the side of the piece the checking hit
            If it does NOT match the ENTIRE index then add the coordinates into the moving options' positioning index
        If the checking process hits the 'a' file/ 'h' file/ 1 row/ 8 row then stop the checking process and add the coordinates to the moving options' positioning index
        Once the checking process is finished then draw the moving options on all of the coordinates in the moving options' positioning index 
        If there is a killing option coordinate draw the killing option
        */
        
        //Going in the northeast direction
        //The coordinates of the checkingtile
        var checkingtile = {
            x: xlevel,
            y: ypos
        };
        
        //To take note of the killing piece's options
        var note = {
            x: ['nothing', 'nothing', 'nothing', 'nothing'],
            y: ['nothing', 'nothing', 'nothing', 'nothing']
        };
        
        //Checks if a piece is found and if the code that follows its calling should be implemented
        var found = false;
        
        //If the checking tile has been checked with all the items in the tracker.pos index then allow code to continue
        var continuing = false;
        
        //To count how many times the tracker.pos doesn't equal to the checkingtile's position
        var trackercount = 0;
        
        //The index positions of the moving options
        var movingoptionsindex = [[], [], [], []];
        
        //A for loop to do the checking process
        for(var i = 0; i < 9; i++){
            //To change the checkingtile's position each time
            checkingtile.x += 1;
            checkingtile.y -= 1;
            //To make sure that the trackercount is equal to 0
            trackercount = 0;
            
            //For every item in the tracker.pos index check if it is equal to the checkingtile's position
            for(var item = 0; item < tracker.pos.length; item++){
                //To make sure that defualt value of the continuing code is false
                continuing = false;
                
                //If the tracker.pos is equal to the checkingtile's positions then check if the piece is on the same side as the bishop selected, after checking stop the checking process
                if(chessalpha[checkingtile.x] === tracker.pos[item][0] && checkingtile.y === tracker.pos[item][1]){
                    //If the piece being checked is NOT equal to the side the bishop is selected then take note of the piece's coordinates and index number in the tracker system.
                    if(pieceside !== tracker.side[item]){
                        note.x[0] = chessalpha[checkingtile.x];
                        note.y[0] = checkingtile.y;
                    }
                    //Stopping the checking process
                    i = 10; 
                    item = tracker.pos.length;
                    found = true;
                }
                //If there is no piece found...
                if(found === false){
                    //If the tracker.pos is NOT equal to the checkingtile's positions then increase the trackercount
                    if(checkingtile.x >= 0 && checkingtile.y <= 8 && checkingtile.y >= 1 && checkingtile.x <= 7){
                        if(chessalpha[checkingtile.x] !== tracker.pos[item][0] || checkingtile.y !== tracker.pos[item][1] && checkingtile.x <= 7){
                            //Increase the trackercount
                            trackercount += 1;
                            
                            //If the trackercount is equal to the tracker.pos.length then add the checkingtile's position into the movingoptionsindex
                            if(trackercount === tracker.pos.length){
                                movingoptionsindex[0].push([chessalpha[checkingtile.x], checkingtile.y]);
                                continuing = true;
                            }
                        }
                        //If the checking tile's position has been checked with ALL the items in the tracker.pos index
                        if(continuing === true){
                            //If the checking tile is on one of the terminal files-'a', 'h', 1, 8- then  exit the checking process
                            if(chessalpha[checkingtile.x] === 'a' || chessalpha[checkingtile.x] === 'h' || checkingtile.y === 1 || checkingtile.y === 8){
                                //Exit the checking process
                                i = 10; 
                                item = tracker.pos.length;
                            }
                        }
                    }
                }
            }
        }
        
        //The Northeast direction
        //Reseting the variables to its 'normal' state
        checkingtile.x = xlevel;
        checkingtile.y = ypos;
        trackercount = 0;
        continuing = false;
        found = false;
        
        //A for loop to do the checking process
        for(var i = 0; i < 9; i++){
            //To change the checkingtile's position each time
            checkingtile.x -= 1;
            checkingtile.y -= 1;
            //To make sure that the trackercount is equal to 0
            trackercount = 0;
            
            //For every item in the tracker.pos index check if it is equal to the checkingtile's position
            for(var item = 0; item < tracker.pos.length; item++){
                //To make sure that defualt value of the continuing code is false
                continuing = false;
                
                //If the tracker.pos is equal to the checkingtile's positions then check if the piece is on the same side as the bishop selected, after checking stop the checking process
                if(chessalpha[checkingtile.x] === tracker.pos[item][0] && checkingtile.y === tracker.pos[item][1]){
                    //If the piece being checked is NOT equal to the side the bishop is selected then take note of the piece's coordinates and index number in the tracker system.
                    if(pieceside !== tracker.side[item]){
                        note.x[1] = chessalpha[checkingtile.x];
                        note.y[1] = checkingtile.y;
                    }
                    //Stopping the checking process
                    i = 10; 
                    item = tracker.pos.length;
                    found = true;
                }
                //If there is no piece found...
                if(found === false){
                    //If the tracker.pos is NOT equal to the checkingtile's positions then increase the trackercount
                    if(checkingtile.x >= 0 && checkingtile.y <= 8 && checkingtile.y >= 1 && checkingtile.x <= 7){
                        if(chessalpha[checkingtile.x] !== tracker.pos[item][0] || checkingtile.y !== tracker.pos[item][1] && checkingtile.x <= 7){
                            //Increase the trackercount
                            trackercount += 1;
                            
                            //If the trackercount is equal to the tracker.pos.length then add the checkingtile's position into the movingoptionsindex
                            if(trackercount === tracker.pos.length){
                                movingoptionsindex[1].push([chessalpha[checkingtile.x], checkingtile.y]);
                                continuing = true;
                            }
                        }
                        //If the checking tile's position has been checked with ALL the items in the tracker.pos index
                        if(continuing === true){
                            //If the checking tile is on one of the terminal files-'a', 'h', 1, 8- then  exit the checking process
                            if(chessalpha[checkingtile.x] === 'a' || chessalpha[checkingtile.x] === 'h' || checkingtile.y === 1 || checkingtile.y === 8){
                                //Exit the checking process
                                i = 10; 
                                item = tracker.pos.length;
                            }
                        }
                    }
                }
            }
        }
        
        //The Southwest direction
        //Reseting the variables to its 'normal' state
        checkingtile.x = xlevel;
        checkingtile.y = ypos;
        trackercount = 0;
        continuing = false;
        found = false;
        
        //A for loop to do the checking process
        for(var i = 0; i < 9; i++){
            //To change the checkingtile's position each time
            checkingtile.x -= 1;
            checkingtile.y += 1;
            //To make sure that the trackercount is equal to 0
            trackercount = 0;
            
            //For every item in the tracker.pos index check if it is equal to the checkingtile's position
            for(var item = 0; item < tracker.pos.length; item++){
                //To make sure that defualt value of the continuing code is false
                continuing = false;
                
                //If the tracker.pos is equal to the checkingtile's positions then check if the piece is on the same side as the bishop selected, after checking stop the checking process
                if(chessalpha[checkingtile.x] === tracker.pos[item][0] && checkingtile.y === tracker.pos[item][1]){
                    //If the piece being checked is NOT equal to the side the bishop is selected then take note of the piece's coordinates and index number in the tracker system.
                    if(pieceside !== tracker.side[item]){
                        note.x[2] = chessalpha[checkingtile.x];
                        note.y[2] = checkingtile.y;
                    }
                    //Stopping the checking process
                    i = 10; 
                    item = tracker.pos.length;
                    found = true;
                }
                //If there is no piece found...
                if(found === false){
                    //If the tracker.pos is NOT equal to the checkingtile's positions then increase the trackercount
                    if(checkingtile.x >= 0 && checkingtile.y <= 8 && checkingtile.y >= 1 && checkingtile.x <= 7){
                        if(chessalpha[checkingtile.x] !== tracker.pos[item][0] || checkingtile.y !== tracker.pos[item][1] && checkingtile.x <= 7){
                            //Increase the trackercount
                            trackercount += 1;
                            
                            //If the trackercount is equal to the tracker.pos.length then add the checkingtile's position into the movingoptionsindex
                            if(trackercount === tracker.pos.length){
                                movingoptionsindex[2].push([chessalpha[checkingtile.x], checkingtile.y]);
                                continuing = true;
                            }
                        }
                        //If the checking tile's position has been checked with ALL the items in the tracker.pos index
                        if(continuing === true){
                            //If the checking tile is on one of the terminal files-'a', 'h', 1, 8- then  exit the checking process
                            if(chessalpha[checkingtile.x] === 'a' || chessalpha[checkingtile.x] === 'h' || checkingtile.y === 1 || checkingtile.y === 8){
                                //Exit the checking process
                                i = 10; 
                                item = tracker.pos.length;
                            }
                        }
                    }
                }
            }
        }
        
        //The Southeast direction
        //Reseting the variables to its 'normal' state
        checkingtile.x = xlevel;
        checkingtile.y = ypos;
        trackercount = 0;
        continuing = false;
        found = false;
        
        //A for loop to do the checking process
        for(var i = 0; i < 9; i++){
            //To change the checkingtile's position each time
            checkingtile.x += 1;
            checkingtile.y += 1;
            //To make sure that the trackercount is equal to 0
            trackercount = 0;
            
            //For every item in the tracker.pos index check if it is equal to the checkingtile's position
            for(var item = 0; item < tracker.pos.length; item++){
                //To make sure that defualt value of the continuing code is false
                continuing = false;
                
                //If the tracker.pos is equal to the checkingtile's positions then check if the piece is on the same side as the bishop selected, after checking stop the checking process
                if(chessalpha[checkingtile.x] === tracker.pos[item][0] && checkingtile.y === tracker.pos[item][1]){
                    //If the piece being checked is NOT equal to the side the bishop is selected then take note of the piece's coordinates and index number in the tracker system.
                    if(pieceside !== tracker.side[item]){
                        note.x[3] = chessalpha[checkingtile.x];
                        note.y[3] = checkingtile.y;
                    }
                    //Stopping the checking process
                    i = 10; 
                    item = tracker.pos.length;
                    found = true;
                }
                //If there is no piece found...
                if(found === false){
                    //If the tracker.pos is NOT equal to the checkingtile's positions then increase the trackercount
                    if(checkingtile.x >= 0 && checkingtile.y <= 8 && checkingtile.y >= 1 && checkingtile.x <= 7){
                        if(chessalpha[checkingtile.x] !== tracker.pos[item][0] || checkingtile.y !== tracker.pos[item][1] && checkingtile.x <= 7){
                            //Increase the trackercount
                            trackercount += 1;
                            
                            //If the trackercount is equal to the tracker.pos.length then add the checkingtile's position into the movingoptionsindex
                            if(trackercount === tracker.pos.length){
                                movingoptionsindex[3].push([chessalpha[checkingtile.x], checkingtile.y]);
                                continuing = true;
                            }
                        }
                        //If the checking tile's position has been checked with ALL the items in the tracker.pos index
                        if(continuing === true){
                            //If the checking tile is on one of the terminal files-'a', 'h', 1, 8- then  exit the checking process
                            if(chessalpha[checkingtile.x] === 'a' || chessalpha[checkingtile.x] === 'h' || checkingtile.y === 1 || checkingtile.y === 8){
                                //Exit the checking process
                                i = 10; 
                                item = tracker.pos.length;
                            }
                        }
                    }
                }
            }
        }
        
        //Drawing the moving options and the killing option(if there is any)
        //For every item in the movingoptionsindex draw a moving option and record into the optco(remeber to use tileposco)
        for(var moi = 0; moi < movingoptionsindex.length; moi++){
            for(var j = 0; j < movingoptionsindex[moi].length; j++){
                //Recording the coordinates into the optco
                optco.push([tileposco(movingoptionsindex[moi][j][0], movingoptionsindex[moi][j][1])[0], tileposco(movingoptionsindex[moi][j][0], movingoptionsindex[moi][j][1])[1]]);
                
                //Drawing the moving options onto the grid
                optionsdraw(tileposco(movingoptionsindex[moi][j][0], movingoptionsindex[moi][j][1])[0], tileposco(movingoptionsindex[moi][j][0], movingoptionsindex[moi][j][1])[1]);
            }
        }
        
        //Drawing the killing option
        for(var i = 0; i < note.x.length; i++){
            if(note.x[i] !== 'nothing'){
                //Recording the position into the killopt-DO NOT USE TILEPOSCO
                killopt.push([note.x[i], note.y[i]]);
                
                //Drawing the killing option-use the tileposco
                optionsdrawkill(tileposco(note.x[i], note.y[i])[0], tileposco(note.x[i], note.y[i])[1]);
            }
        }
    }
    else if(piecetype === 'rook'){
        //Upward
        //To set the changer for the spaces between the rook and the piece
        var changer = ypos - 2;
        //Setting the xpos and ypos to be checked 
        var checkingtile = {
            x: chessalpha[xlevel],
            y: 1
        };
        //To get the tracking tile to equal to the position of the tiles needing to be checked
        for(var y = ypos - 2; y > 0; y += -1){
            checkingtile.y = chessnum[y];
            //For every piece in the tracking check if it equals to the checking tile position
            for(var tracking = 0; tracking < tracker.pos.length; tracking++){
                if(tracker.pos[tracking][0] === checkingtile.x && tracker.pos[tracking][1] === checkingtile.y){
                    if(tracker.side[tracking] !== pieceside){
                        //Storing the position values into killopt
                        killopt.push([checkingtile.x, checkingtile.y]);
                        
                        //Drawing the kill option on the piece
                        optionsdrawkill(tileposco(checkingtile.x, checkingtile.y)[0], tileposco(checkingtile.x, checkingtile.y)[1]);
                    }
                    //To exit the loop 
                    y = 0;
                    tracking = tracker.pos.length;
                }
            }
        }
        
        //Between the rook and the piece 
        for(var thing = 1; thing < ypos - checkingtile.y; thing++){
            
            //Storing the values for the options move
            optco.push([tileposco(checkingtile.x, chessnum[changer])[0], tileposco(checkingtile.x, chessnum[changer])[1]]);
            
            //Drawing the options
            optionsdraw(tileposco(checkingtile.x, chessnum[changer])[0], tileposco(checkingtile.x, chessnum[changer])[1]);
            
            //Changing the changer(this changes the position of each option)
            changer = changer - 1;
        }
        
        //Downwards
        //To change the values of the options to move in between the rook and the piece
        changer = ypos;
        //The spot being checked
        checkingtile.x = chessalpha[xlevel];
        checkingtile.y = 0;
        
        //To get the checking tile to equal to the tiles underneath the rook
        for(var y = ypos; y < 9; y++){
            checkingtile.y = chessnum[y];
            //To check if any of the tracker's position is equal to the checking spot
            for(var item = 0; item < tracker.pos.length; item++){
                //If the tracker's position is equal to the checking spot's position
                if(tracker.pos[item][0] === checkingtile.x && tracker.pos[item][1] === checkingtile.y){
                    //If the piece doesn't equal to the side the rook selected is on
                    if(tracker.side[item] !== pieceside){
                        //Storing the position into killopt
                        killopt.push([checkingtile.x, checkingtile.y]);
                        
                        //Drawing the kill option on the piece found
                        optionsdrawkill(tileposco(checkingtile.x, checkingtile.y)[0], tileposco(checkingtile.x, checkingtile.y)[1]);
                    }
                    
                    //Exiting the loop immediately
                    y = 9;
                    item = tracker.pos.length;
                }
            }
        }
        
        //For the difference between the rook and the pawn
        for(var times = 1; times < checkingtile.y - ypos; times++){
            //Storing the position values of the moving options
            optco.push([tileposco(checkingtile.x, chessnum[changer])[0], tileposco(checkingtile.x, chessnum[changer])[1]]);
            
            //Drawing the options on to the screen
            optionsdraw(tileposco(checkingtile.x, chessnum[changer])[0], tileposco(checkingtile.x, chessnum[changer])[1]);
            
            //Changing the changer
            changer = changer + 1;
        }
        
        
        //RIGHTWAYS
        //BOOKMARK
        //To get the index of x of the piece infront of the rook
        var xindex = 8;
        //To set the starting of the changing positions for the options
        changer = xlevel + 1;
        //To set the coordinates for the spot being checked
        checkingtile.y = ypos;
        checkingtile.x = xlevel;
        
        //To change the position of the spot being checked
        for(var x = xlevel + 1; x < 9; x++){
            //To change the x position of the checking spot
            checkingtile.x = chessalpha[x];
            
            //For every item in the tracker.pos check if any of them have the same ypos and the same x as the checking spot
            for(var item = 0; item < tracker.pos.length; item++){
                //If any of the items in the tracker.pos have the same coordinates as the checking tile spot
                if(tracker.pos[item][0] === checkingtile.x && tracker.pos[item][1] === checkingtile.y){
                    //If the piece is not the same side as the rook selected
                    if(tracker.side[item] !== pieceside){
                        //Storing the position of the kill option
                        killopt.push([checkingtile.x, checkingtile.y]);
                        
                        //Drawing the killing option
                        optionsdrawkill(tileposco(checkingtile.x, checkingtile.y)[0], tileposco(checkingtile.x, checkingtile.y)[1]);
                    }
                    
                    //Setting the xindex value
                    xindex = x;
                    
                    //Exiting the loop immediately
                    x = 9;
                    item = tracker.pos.length;
                }
            }
        }
        
        //For the difference between the rook and the piece infront
        for(var times = 1; times < xindex - xlevel; times++){
            //Storing the positions of the moving options
            optco.push([tileposco(chessalpha[changer], checkingtile.y)[0], tileposco(chessalpha[changer], checkingtile.y)[1]]);
            
            //Drawing the positions of the moving options
            optionsdraw(tileposco(chessalpha[changer], checkingtile.y)[0], tileposco(chessalpha[changer], checkingtile.y)[1]);
            
            //Changing the changer
            changer = changer + 1;
        }
        
        //LEFTWAYS
        //To check the difference between the rook and the piece infront(default is the end of the grid)
        var xindex = -1;
        //To change the position of the options between the rook and the piece
        changer = xlevel - 1;
        //The position of the checking spot
        checkingtile.x = xlevel;
        checkingtile.y = ypos;
        
        //To change the checkingtile.x
        for(var x = xlevel - 1; x > 0; x--){
            //Changing the checkingtile.x
            checkingtile.x = chessalpha[x];
            //For every item in the tracker
            for(var item = 0; item < tracker.pos.length; item++){
                //If any of the position in the tracker is equal to the checkingtile
                if(tracker.pos[item][0] === checkingtile.x && tracker.pos[item][1] === checkingtile.y){
                    //If the piece does not equal to the rook's side
                    if(tracker.side[item] !== pieceside){
                        //Store the position value of the kill option into killopt
                        killopt.push([checkingtile.x, checkingtile.y]);
                        
                        //Drawing the killing option
                        optionsdrawkill(tileposco(checkingtile.x, checkingtile.y)[0], tileposco(checkingtile.x, checkingtile.y)[1]);
                    }
                    //Making the xindex equal to piece's index
                    xindex = x;
                    
                    //Exit the loop immediately
                    item = tracker.pos.length;
                    x = 0;
                }
            }
        }
        
        //For the difference between the rook and the piece infront
        for(var times = 1; times < xlevel - xindex; times++){
            //Store the moving options into optco
            optco.push([tileposco(chessalpha[changer], checkingtile.y)[0], tileposco(chessalpha[changer], checkingtile.y)[1]]);
            
            //Drawing the moving option
            optionsdraw(tileposco(chessalpha[changer], checkingtile.y)[0], tileposco(chessalpha[changer], checkingtile.y)[1]);
            
            //Changing the changer
            changer = changer - 1;
        }
    }
    else if(piecetype === 'queen'){
        //Copy the bishop and rook
        //BISHOP
        //APPROACH
        /*
        Start at the tile infront of the bishop and check if it matches one of the positions in the tracker.pos index.
            If it does matches the index stop the checking process and, using the value check the side of the piece the checking hit
            If it does NOT match the ENTIRE index then add the coordinates into the moving options' positioning index
        If the checking process hits the 'a' file/ 'h' file/ 1 row/ 8 row then stop the checking process and add the coordinates to the moving options' positioning index
        Once the checking process is finished then draw the moving options on all of the coordinates in the moving options' positioning index 
        If there is a killing option coordinate draw the killing option
        */
        
        //Going in the northeast direction
        //The coordinates of the checkingtile
        var checkingtile = {
            x: xlevel,
            y: ypos
        };
        
        //To take note of the killing piece's options
        var note = {
            x: ['nothing', 'nothing', 'nothing', 'nothing'],
            y: ['nothing', 'nothing', 'nothing', 'nothing']
        };
        
        //Checks if a piece is found and if the code that follows its calling should be implemented
        var found = false;
        
        //If the checking tile has been checked with all the items in the tracker.pos index then allow code to continue
        var continuing = false;
        
        //To count how many times the tracker.pos doesn't equal to the checkingtile's position
        var trackercount = 0;
        
        //The index positions of the moving options
        var movingoptionsindex = [[], [], [], []];
        
        //A for loop to do the checking process
        for(var i = 0; i < 9; i++){
            //To change the checkingtile's position each time
            checkingtile.x += 1;
            checkingtile.y -= 1;
            //To make sure that the trackercount is equal to 0
            trackercount = 0;
            
            //For every item in the tracker.pos index check if it is equal to the checkingtile's position
            for(var item = 0; item < tracker.pos.length; item++){
                //To make sure that defualt value of the continuing code is false
                continuing = false;
                
                //If the tracker.pos is equal to the checkingtile's positions then check if the piece is on the same side as the bishop selected, after checking stop the checking process
                if(chessalpha[checkingtile.x] === tracker.pos[item][0] && checkingtile.y === tracker.pos[item][1]){
                    //If the piece being checked is NOT equal to the side the bishop is selected then take note of the piece's coordinates and index number in the tracker system.
                    if(pieceside !== tracker.side[item]){
                        note.x[0] = chessalpha[checkingtile.x];
                        note.y[0] = checkingtile.y;
                    }
                    //Stopping the checking process
                    i = 10; 
                    item = tracker.pos.length;
                    found = true;
                }
                //If there is no piece found...
                if(found === false){
                    //If the tracker.pos is NOT equal to the checkingtile's positions then increase the trackercount
                    if(checkingtile.x >= 0 && checkingtile.y <= 8 && checkingtile.y >= 1 && checkingtile.x <= 7){
                        if(chessalpha[checkingtile.x] !== tracker.pos[item][0] || checkingtile.y !== tracker.pos[item][1] && checkingtile.x <= 7){
                            //Increase the trackercount
                            trackercount += 1;
                            
                            //If the trackercount is equal to the tracker.pos.length then add the checkingtile's position into the movingoptionsindex
                            if(trackercount === tracker.pos.length){
                                movingoptionsindex[0].push([chessalpha[checkingtile.x], checkingtile.y]);
                                continuing = true;
                            }
                        }
                        //If the checking tile's position has been checked with ALL the items in the tracker.pos index
                        if(continuing === true){
                            //If the checking tile is on one of the terminal files-'a', 'h', 1, 8- then  exit the checking process
                            if(chessalpha[checkingtile.x] === 'a' || chessalpha[checkingtile.x] === 'h' || checkingtile.y === 1 || checkingtile.y === 8){
                                //Exit the checking process
                                i = 10; 
                                item = tracker.pos.length;
                            }
                        }
                    }
                }
            }
        }
        
        //The Northeast direction
        //Reseting the variables to its 'normal' state
        checkingtile.x = xlevel;
        checkingtile.y = ypos;
        trackercount = 0;
        continuing = false;
        found = false;
        
        //A for loop to do the checking process
        for(var i = 0; i < 9; i++){
            //To change the checkingtile's position each time
            checkingtile.x -= 1;
            checkingtile.y -= 1;
            //To make sure that the trackercount is equal to 0
            trackercount = 0;
            
            //For every item in the tracker.pos index check if it is equal to the checkingtile's position
            for(var item = 0; item < tracker.pos.length; item++){
                //To make sure that defualt value of the continuing code is false
                continuing = false;
                
                //If the tracker.pos is equal to the checkingtile's positions then check if the piece is on the same side as the bishop selected, after checking stop the checking process
                if(chessalpha[checkingtile.x] === tracker.pos[item][0] && checkingtile.y === tracker.pos[item][1]){
                    //If the piece being checked is NOT equal to the side the bishop is selected then take note of the piece's coordinates and index number in the tracker system.
                    if(pieceside !== tracker.side[item]){
                        note.x[1] = chessalpha[checkingtile.x];
                        note.y[1] = checkingtile.y;
                    }
                    //Stopping the checking process
                    i = 10; 
                    item = tracker.pos.length;
                    found = true;
                }
                //If there is no piece found...
                if(found === false){
                    //If the tracker.pos is NOT equal to the checkingtile's positions then increase the trackercount
                    if(checkingtile.x >= 0 && checkingtile.y <= 8 && checkingtile.y >= 1 && checkingtile.x <= 7){
                        if(chessalpha[checkingtile.x] !== tracker.pos[item][0] || checkingtile.y !== tracker.pos[item][1] && checkingtile.x <= 7){
                            //Increase the trackercount
                            trackercount += 1;
                            
                            //If the trackercount is equal to the tracker.pos.length then add the checkingtile's position into the movingoptionsindex
                            if(trackercount === tracker.pos.length){
                                movingoptionsindex[1].push([chessalpha[checkingtile.x], checkingtile.y]);
                                continuing = true;
                            }
                        }
                        //If the checking tile's position has been checked with ALL the items in the tracker.pos index
                        if(continuing === true){
                            //If the checking tile is on one of the terminal files-'a', 'h', 1, 8- then  exit the checking process
                            if(chessalpha[checkingtile.x] === 'a' || chessalpha[checkingtile.x] === 'h' || checkingtile.y === 1 || checkingtile.y === 8){
                                //Exit the checking process
                                i = 10; 
                                item = tracker.pos.length;
                            }
                        }
                    }
                }
            }
        }
        
        //The Southwest direction
        //Reseting the variables to its 'normal' state
        checkingtile.x = xlevel;
        checkingtile.y = ypos;
        trackercount = 0;
        continuing = false;
        found = false;
        
        //A for loop to do the checking process
        for(var i = 0; i < 9; i++){
            //To change the checkingtile's position each time
            checkingtile.x -= 1;
            checkingtile.y += 1;
            //To make sure that the trackercount is equal to 0
            trackercount = 0;
            
            //For every item in the tracker.pos index check if it is equal to the checkingtile's position
            for(var item = 0; item < tracker.pos.length; item++){
                //To make sure that defualt value of the continuing code is false
                continuing = false;
                
                //If the tracker.pos is equal to the checkingtile's positions then check if the piece is on the same side as the bishop selected, after checking stop the checking process
                if(chessalpha[checkingtile.x] === tracker.pos[item][0] && checkingtile.y === tracker.pos[item][1]){
                    //If the piece being checked is NOT equal to the side the bishop is selected then take note of the piece's coordinates and index number in the tracker system.
                    if(pieceside !== tracker.side[item]){
                        note.x[2] = chessalpha[checkingtile.x];
                        note.y[2] = checkingtile.y;
                    }
                    //Stopping the checking process
                    i = 10; 
                    item = tracker.pos.length;
                    found = true;
                }
                //If there is no piece found...
                if(found === false){
                    //If the tracker.pos is NOT equal to the checkingtile's positions then increase the trackercount
                    if(checkingtile.x >= 0 && checkingtile.y <= 8 && checkingtile.y >= 1 && checkingtile.x <= 7){
                        if(chessalpha[checkingtile.x] !== tracker.pos[item][0] || checkingtile.y !== tracker.pos[item][1] && checkingtile.x <= 7){
                            //Increase the trackercount
                            trackercount += 1;
                            
                            //If the trackercount is equal to the tracker.pos.length then add the checkingtile's position into the movingoptionsindex
                            if(trackercount === tracker.pos.length){
                                movingoptionsindex[2].push([chessalpha[checkingtile.x], checkingtile.y]);
                                continuing = true;
                            }
                        }
                        //If the checking tile's position has been checked with ALL the items in the tracker.pos index
                        if(continuing === true){
                            //If the checking tile is on one of the terminal files-'a', 'h', 1, 8- then  exit the checking process
                            if(chessalpha[checkingtile.x] === 'a' || chessalpha[checkingtile.x] === 'h' || checkingtile.y === 1 || checkingtile.y === 8){
                                //Exit the checking process
                                i = 10; 
                                item = tracker.pos.length;
                            }
                        }
                    }
                }
            }
        }
        
        //The Southeast direction
        //Reseting the variables to its 'normal' state
        checkingtile.x = xlevel;
        checkingtile.y = ypos;
        trackercount = 0;
        continuing = false;
        found = false;
        
        //A for loop to do the checking process
        for(var i = 0; i < 9; i++){
            //To change the checkingtile's position each time
            checkingtile.x += 1;
            checkingtile.y += 1;
            //To make sure that the trackercount is equal to 0
            trackercount = 0;
            
            //For every item in the tracker.pos index check if it is equal to the checkingtile's position
            for(var item = 0; item < tracker.pos.length; item++){
                //To make sure that defualt value of the continuing code is false
                continuing = false;
                
                //If the tracker.pos is equal to the checkingtile's positions then check if the piece is on the same side as the bishop selected, after checking stop the checking process
                if(chessalpha[checkingtile.x] === tracker.pos[item][0] && checkingtile.y === tracker.pos[item][1]){
                    //If the piece being checked is NOT equal to the side the bishop is selected then take note of the piece's coordinates and index number in the tracker system.
                    if(pieceside !== tracker.side[item]){
                        note.x[3] = chessalpha[checkingtile.x];
                        note.y[3] = checkingtile.y;
                    }
                    //Stopping the checking process
                    i = 10; 
                    item = tracker.pos.length;
                    found = true;
                }
                //If there is no piece found...
                if(found === false){
                    //If the tracker.pos is NOT equal to the checkingtile's positions then increase the trackercount
                    if(checkingtile.x >= 0 && checkingtile.y <= 8 && checkingtile.y >= 1 && checkingtile.x <= 7){
                        if(chessalpha[checkingtile.x] !== tracker.pos[item][0] || checkingtile.y !== tracker.pos[item][1] && checkingtile.x <= 7){
                            //Increase the trackercount
                            trackercount += 1;
                            
                            //If the trackercount is equal to the tracker.pos.length then add the checkingtile's position into the movingoptionsindex
                            if(trackercount === tracker.pos.length){
                                movingoptionsindex[3].push([chessalpha[checkingtile.x], checkingtile.y]);
                                continuing = true;
                            }
                        }
                        //If the checking tile's position has been checked with ALL the items in the tracker.pos index
                        if(continuing === true){
                            //If the checking tile is on one of the terminal files-'a', 'h', 1, 8- then  exit the checking process
                            if(chessalpha[checkingtile.x] === 'a' || chessalpha[checkingtile.x] === 'h' || checkingtile.y === 1 || checkingtile.y === 8){
                                //Exit the checking process
                                i = 10; 
                                item = tracker.pos.length;
                            }
                        }
                    }
                }
            }
        }
        
        //Drawing the moving options
        //For every item in the movingoptionsindex draw a moving option and record into the optco(remeber to use tileposco)
        for(var moi = 0; moi < movingoptionsindex.length; moi++){
            for(var j = 0; j < movingoptionsindex[moi].length; j++){
                //Recording the coordinates into the optco
                optco.push([tileposco(movingoptionsindex[moi][j][0], movingoptionsindex[moi][j][1])[0], tileposco(movingoptionsindex[moi][j][0], movingoptionsindex[moi][j][1])[1]]);
                
                //Drawing the moving options onto the grid
                optionsdraw(tileposco(movingoptionsindex[moi][j][0], movingoptionsindex[moi][j][1])[0], tileposco(movingoptionsindex[moi][j][0], movingoptionsindex[moi][j][1])[1]);
            }
        }
        
        //Drawing the killing option
        for(var i = 0; i < note.x.length; i++){
            if(note.x[i] !== 'nothing'){
                //Recording the position into the killopt-DO NOT USE TILEPOSCO
                killopt.push([note.x[i], note.y[i]]);
                
                //Drawing the killing option-use the tileposco
                optionsdrawkill(tileposco(note.x[i], note.y[i])[0], tileposco(note.x[i], note.y[i])[1]);
            }
        }
        
        //ROOK
        //Upward
        //To set the changer for the spaces between the rook and the piece
        var changer = ypos - 2;
        //Setting the xpos and ypos to be checked 
        var checkingtile = {
            x: chessalpha[xlevel],
            y: 1
        };
        //To get the tracking tile to equal to the position of the tiles needing to be checked
        for(var y = ypos - 2; y > 0; y += -1){
            checkingtile.y = chessnum[y];
            //For every piece in the tracking check if it equals to the checking tile position
            for(var tracking = 0; tracking < tracker.pos.length; tracking++){
                if(tracker.pos[tracking][0] === checkingtile.x && tracker.pos[tracking][1] === checkingtile.y){
                    if(tracker.side[tracking] !== pieceside){
                        //Storing the position values into killopt
                        killopt.push([checkingtile.x, checkingtile.y]);
                        
                        //Drawing the kill option on the piece
                        optionsdrawkill(tileposco(checkingtile.x, checkingtile.y)[0], tileposco(checkingtile.x, checkingtile.y)[1]);
                    }
                    //To exit the loop 
                    y = 0;
                    tracking = tracker.pos.length;
                }
            }
        }
        
        //Between the rook and the piece 
        for(var thing = 1; thing < ypos - checkingtile.y; thing++){
            
            //Storing the values for the options move
            optco.push([tileposco(checkingtile.x, chessnum[changer])[0], tileposco(checkingtile.x, chessnum[changer])[1]]);
            
            //Drawing the options
            optionsdraw(tileposco(checkingtile.x, chessnum[changer])[0], tileposco(checkingtile.x, chessnum[changer])[1]);
            
            //Changing the changer(this changes the position of each option)
            changer = changer - 1;
        }
        
        //Downwards
        //To change the values of the options to move in between the rook and the piece
        changer = ypos;
        //The spot being checked
        checkingtile.x = chessalpha[xlevel];
        checkingtile.y = 0;
        
        //To get the checking tile to equal to the tiles underneath the rook
        for(var y = ypos; y < 9; y++){
            checkingtile.y = chessnum[y];
            //To check if any of the tracker's position is equal to the checking spot
            for(var item = 0; item < tracker.pos.length; item++){
                //If the tracker's position is equal to the checking spot's position
                if(tracker.pos[item][0] === checkingtile.x && tracker.pos[item][1] === checkingtile.y){
                    //If the piece doesn't equal to the side the rook selected is on
                    if(tracker.side[item] !== pieceside){
                        //Storing the position into killopt
                        killopt.push([checkingtile.x, checkingtile.y]);
                        
                        //Drawing the kill option on the piece found
                        optionsdrawkill(tileposco(checkingtile.x, checkingtile.y)[0], tileposco(checkingtile.x, checkingtile.y)[1]);
                    }
                    
                    //Exiting the loop immediately
                    y = 9;
                    item = tracker.pos.length;
                }
            }
        }
        
        //For the difference between the rook and the pawn
        for(var times = 1; times < checkingtile.y - ypos; times++){
            //Storing the position values of the moving options
            optco.push([tileposco(checkingtile.x, chessnum[changer])[0], tileposco(checkingtile.x, chessnum[changer])[1]]);
            
            //Drawing the options on to the screen
            optionsdraw(tileposco(checkingtile.x, chessnum[changer])[0], tileposco(checkingtile.x, chessnum[changer])[1]);
            
            //Changing the changer
            changer = changer + 1;
        }
        
        
        //RIGHTWAYS
        //BOOKMARK
        //To get the index of x of the piece infront of the rook
        var xindex = 8;
        //To set the starting of the changing positions for the options
        changer = xlevel + 1;
        //To set the coordinates for the spot being checked
        checkingtile.y = ypos;
        checkingtile.x = xlevel;
        
        //To change the position of the spot being checked
        for(var x = xlevel + 1; x < 9; x++){
            //To change the x position of the checking spot
            checkingtile.x = chessalpha[x];
            
            //For every item in the tracker.pos check if any of them have the same ypos and the same x as the checking spot
            for(var item = 0; item < tracker.pos.length; item++){
                //If any of the items in the tracker.pos have the same coordinates as the checking tile spot
                if(tracker.pos[item][0] === checkingtile.x && tracker.pos[item][1] === checkingtile.y){
                    //If the piece is not the same side as the rook selected
                    if(tracker.side[item] !== pieceside){
                        //Storing the position of the kill option
                        killopt.push([checkingtile.x, checkingtile.y]);
                        
                        //Drawing the killing option
                        optionsdrawkill(tileposco(checkingtile.x, checkingtile.y)[0], tileposco(checkingtile.x, checkingtile.y)[1]);
                    }
                    
                    //Setting the xindex value
                    xindex = x;
                    
                    //Exiting the loop immediately
                    x = 9;
                    item = tracker.pos.length;
                }
            }
        }
        
        //For the difference between the rook and the piece infront
        for(var times = 1; times < xindex - xlevel; times++){
            //Storing the positions of the moving options
            optco.push([tileposco(chessalpha[changer], checkingtile.y)[0], tileposco(chessalpha[changer], checkingtile.y)[1]]);
            
            //Drawing the positions of the moving options
            optionsdraw(tileposco(chessalpha[changer], checkingtile.y)[0], tileposco(chessalpha[changer], checkingtile.y)[1]);
            
            //Changing the changer
            changer = changer + 1;
        }
        
        //LEFTWAYS
        //To check the difference between the rook and the piece infront(default is the end of the grid)
        var xindex = -1;
        //To change the position of the options between the rook and the piece
        changer = xlevel - 1;
        //The position of the checking spot
        checkingtile.x = xlevel;
        checkingtile.y = ypos;
        
        //To change the checkingtile.x
        for(var x = xlevel - 1; x > 0; x--){
            //Changing the checkingtile.x
            checkingtile.x = chessalpha[x];
            //For every item in the tracker
            for(var item = 0; item < tracker.pos.length; item++){
                //If any of the position in the tracker is equal to the checkingtile
                if(tracker.pos[item][0] === checkingtile.x && tracker.pos[item][1] === checkingtile.y){
                    //If the piece does not equal to the rook's side
                    if(tracker.side[item] !== pieceside){
                        //Store the position value of the kill option into killopt
                        killopt.push([checkingtile.x, checkingtile.y]);
                        
                        //Drawing the killing option
                        optionsdrawkill(tileposco(checkingtile.x, checkingtile.y)[0], tileposco(checkingtile.x, checkingtile.y)[1]);
                    }
                    //Making the xindex equal to piece's index
                    xindex = x;
                    
                    //Exit the loop immediately
                    item = tracker.pos.length;
                    x = 0;
                }
            }
        }
        
        //For the difference between the rook and the piece infront
        for(var times = 1; times < xlevel - xindex; times++){
            //Store the moving options into optco
            optco.push([tileposco(chessalpha[changer], checkingtile.y)[0], tileposco(chessalpha[changer], checkingtile.y)[1]]);
            
            //Drawing the moving option
            optionsdraw(tileposco(chessalpha[changer], checkingtile.y)[0], tileposco(chessalpha[changer], checkingtile.y)[1]);
            
            //Changing the changer
            changer = changer - 1;
        }
    }
    else if(piecetype === 'king'){
        //Check the positions around the king to scan if the king can kill or move, regardless of getting checked
        //Then for each position scan for enemy pieces using the horse, bishop and rook moves.
        //If the position has been scanned using the horse and the enemy piece that was found was a horse remove the position as a place where the king can move
        //If the position has been scanned using the rook and the enemy piece found is either a rook or queen or (king that is 1 squares away) remove the position as a place the king can move to
        //If the position has been scanned using the bishop and the enemy piece that was found was bishop or queen or pawn that is 1 squares away or king that is 1 squares away remove the position as a place the king can move to
        // In any of the cases if the position is removed immediately move on to the next square
        //Output the remaining moving options and/or killing options as a list with chess coordinates
        
        //Make a list of the areas where the king can go
        var moves = [[xlevel, ypos - 1], [xlevel + 1, ypos - 1], [xlevel + 1, ypos], [xlevel + 1, ypos + 1], [xlevel, ypos + 1], [xlevel - 1, ypos + 1], [xlevel - 1, ypos], [xlevel - 1, ypos - 1]];
        
        //To keep track of how many positions in the tracker have been checked
        var piecenum = 0;
        
        //The positions which the king could move
        var movingoptions = [];
        
        //The positions which the king could kill
        var movingkills = [];
        
        //Get a for loop to get rid of the invalid moves 
        for(var rid = 0; rid < moves.length; rid++){
            if(chessalpha[moves[rid][0]] === undefined || moves[rid][1] > 8 || moves[rid][1] < 1){
                //At position rid in the moves index remove 1 element
                moves.splice(rid, 1);
                
                //Make rid one less as there is 1 less element
                rid -= 1;
            }
        }
        
        //Get a for loop to check if there is a piece in the position of where the king could move
        for(var next = 0; next < moves.length; next++){
            //To make the tracking of how many trackers have been checked equal to 0
            piecenum = 0;
            //A for loop for all the tracker.pos items
            for(var item = 0; item < tracker.pos.length; item++){
                //If there is a item in the tracker pos that does equal to the moves index then remove the index from moves and make next one less and restart the item
                if(tracker.pos[item][0] === chessalpha[moves[next][0]] && tracker.pos[item][1] === moves[next][1]){
                    // If the piece found is on the same side as the selected king
                    if(tracker.side[item] === pieceside){
                        //Remove the index from moves
                        moves.splice(next, 1);
                        
                        // Breaks out of the loop and goes to the next square to be checked
                        next -= 1;
                        break;
                    }
                    // If the side of the piece is not the same side as the selected king
                    else if(tracker.side[item] !== pieceside){
                        //Add the option into the movingkills
                        movingkills.push([moves[next][0], moves[next][1]]);
                        
                        //Add the option into the killopt without using the tileposco
                        killopt.push([chessalpha[moves[next][0]], moves[next][1]]);
                    }
                }
                //If the item in the tracker.pos does not match moves position then add one to the piecenum then check if piecenum is equal to the length of the tracker.pos then add the position of the moves into a moving list and continue the checking process
                else if(tracker.pos[item][0] !== chessalpha[moves[next][0]] || tracker.pos[item][1] !== moves[next][1]){
                    //Adds one to piecenum
                    piecenum += 1;
                    
                    //Checks if piecenum is equal to the length of the tracker.pos
                    if(piecenum === tracker.pos.length){
                        //Record the moving options index
                        optco.push([tileposco(chessalpha[moves[next][0]], moves[next][1])[0], tileposco(chessalpha[moves[next][0]], moves[next][1])[1]]);
                        
                        //Record the option's coordinates into a list
                        movingoptions.push([moves[next][0], moves[next][1]]);
                    }
                }
            }
        }
        
        //Now scan the moving options for any checks that would happen if the king were to move there
        //Scanning for all moving options
        for (var scan = 0; scan < movingoptions.length; scan++) {
            // Controls when to go to the next square
            var skip = false;
            
            // Checking the horse moves
            if (skip === false) {
                //Scanning using the horse moves based on the potential square the king can move to
                var scanningmoves = [[movingoptions[scan][0] + 1, movingoptions[scan][1] - 2], [movingoptions[scan][0] - 1, movingoptions[scan][1] - 2], [movingoptions[scan][0] + 2, movingoptions[scan][1] - 1], [movingoptions[scan][0] + 2, movingoptions[scan][1] + 1], [movingoptions[scan][0] + 1, movingoptions[scan][1] + 2], [movingoptions[scan][0] - 1, movingoptions[scan][1] + 2], [movingoptions[scan][0] - 2, movingoptions[scan][1] + 1], [movingoptions[scan][0] - 2, movingoptions[scan][1] - 1]];
                
                //Gets rid of any invalid scanning moves for the horse
                for(var rid = 0; rid < scanningmoves.length; rid++){
                    if(chessalpha[scanningmoves[rid][0]] === undefined || scanningmoves[rid][1] > 8 || scanningmoves[rid][1] < 1){
                        //At position rid in the moves index remove 1 element
                        scanningmoves.splice(rid, 1);
                        
                        //Make rid one less as there is 1 less element
                        rid -= 1;
                    }
                }
                
                /*
                For all the squares that need to be scanned using the horse moves check if they match with any of the piece's position, if there is a match check if the piece is on the opposite side horse, if all of these conditions are true then remove the position as a place for the king to move to
                */
                for (var check = 0; check < scanningmoves.length; check++) {
                    for (var item = 0; item < tracker.pos.length; item++) {
                        if ((chessalpha[scanningmoves[check][0]] === tracker.pos[item][0]) && (scanningmoves[check][1] === tracker.pos[item][1])) {
                            // Checks if the piece found is part of the opposition's pieces and is a horse
                            if (tracker.side[item] !== pieceside && tracker.piece[item] === 'horse') {
                                // Remove the position as a place the king can move to and go to the next square
                                movingoptions.splice(scan, 1);
                                skip = true;
                            }
                        }
                    }
                }
            }
            
            // Checking the rook move (UP)
            if (skip === false) {
                // Scanning using the rook moves based on potential squares for the king
                // Scanning the upwards direction
                for (var ycheck = movingoptions[scan][1] - 1; ycheck > 0; ycheck -= 1) {
                    // For every piece check if it's in the way
                    for (var item = 0; item < tracker.pos.length; item++) {
                        // Check if there is a piece on the way 
                        if (ycheck === tracker.pos[item][1] && chessalpha[movingoptions[scan][0]] === tracker.pos[item][0]) {
                            // If the piece is the selected king then just choose the next piece in the tracker
                            if (tracker.piece[item] === 'king' && tracker.side[item] === pieceside) {
                                // Goes to the next piece in the tracker
                                item += 1;
                            }
                            
                            // If the piece is an opposing rook or queen remove the potential square as a place for the king to move
                            if (((tracker.piece[item] === 'rook' || tracker.piece[item] === 'queen') && tracker.side[item] !== pieceside) || (tracker.piece[item] === 'king' && tracker.side[item] !== pieceside && ycheck === movingoptions[scan][1] - 1)) {
                                // Remove the square as a place to move
                                movingoptions.splice(scan, 1);
                                    
                                // Do the process again with the next square
                                scan -= 1;
                                skip = true;
                                ycheck = 0;
                            }
                            // If the piece is anything else move on to checking left, right or down
                            else {
                                ycheck = 0;
                            }
                        }
                    }
                }
            }
            
            // Checking the rook move (RIGHT)
            if (skip === false) {    
                // Scan the right side
                for (var xcheck = movingoptions[scan][0] + 1; xcheck < chessalpha.length; xcheck++) {
                    // Check if there is any piece in the way
                    for (var item = 0; item < tracker.pos.length; item++) {
                        // If it's in the way
                        if (chessalpha[xcheck] === tracker.pos[item][0] && movingoptions[scan][1] === tracker.pos[item][1]) {
                            // If the piece is the selected king then just choose the next piece in the tracker
                            if (tracker.piece[item] === 'king' && tracker.side[item] === pieceside) {
                                // Goes to the next piece in the tracker
                                item += 1;
                            }
                            
                            // If the piece is an opposing rook or queen remove the potential square as a place for the king to move
                            if (((tracker.piece[item] === 'rook' || tracker.piece[item] === 'queen') && tracker.side[item] !== pieceside) || (tracker.piece[item] === 'king' && tracker.side[item] !== pieceside && xcheck === movingoptions[scan][0] + 1)) {
                                // Remove the square as a place to move
                                movingoptions.splice(scan, 1);
                                    
                                // Repeat the process with the next square
                                scan -= 1;
                                skip = true;
                                xcheck = chessalpha.length;
                            }
                            // If the piece is anything else move on to checking left, right or down
                            else {
                                xcheck = chessalpha.length;
                            }
                        }
                    }
                }
            }
            
            // Checking the rook move (DOWN)
            if (skip === false) {    
                // Scan the down side
                for (var ycheck = movingoptions[scan][1] + 1; ycheck < 9; ycheck++) {
                    // Check if there is any piece in the way
                    for (var item = 0; item < tracker.pos.length; item++) {
                        // If it's in the way
                        if (chessalpha[ycheck] === tracker.pos[item][0] && movingoptions[scan][1] === tracker.pos[item][1]) {
                            // If the piece is the selected king then just choose the next piece in the tracker
                            if (tracker.piece[item] === 'king' && tracker.side[item] === pieceside) {
                                // Goes to the next piece in the tracker
                                item += 1;
                            }
                            
                            // If the piece is an opposing rook or queen remove the potential square as a place for the king to move
                            if (((tracker.piece[item] === 'rook' || tracker.piece[item] === 'queen') && tracker.side[item] !== pieceside) || (tracker.piece[item] === 'king' && tracker.side[item] !== pieceside && ycheck === movingoptions[scan][1] + 1)) {
                                // Remove the square as a place to move
                                movingoptions.splice(scan, 1);
                                    
                                // Repeat the process with the next square
                                scan -= 1;
                                skip = true;
                                ycheck = 9;
                            }
                            // If the piece is anything else move on to checking left, right or down
                            else {
                                ycheck = 9;
                            }
                        }
                    }
                }
            }
            
            // Checking the rook move (LEFT)
            if (skip === false) {    
                // Scan the right side
                for (var xcheck = movingoptions[scan][0] - 1; xcheck > -1; xcheck--) {
                    // Check if there is any piece in the way
                    for (var item = 0; item < tracker.pos.length; item++) {
                        // If it's in the way
                        if (chessalpha[xcheck] === tracker.pos[item][0] && movingoptions[scan][1] === tracker.pos[item][1]) {
                            // If the piece is the selected king then just choose the next piece in the tracker
                            if (tracker.piece[item] === 'king' && tracker.side[item] === pieceside) {
                                // Goes to the next piece in the tracker
                                item += 1;
                            }
                            
                            // If the piece is an opposing rook or queen remove the potential square as a place for the king to move
                            if (((tracker.piece[item] === 'rook' || tracker.piece[item] === 'queen') && tracker.side[item] !== pieceside) || (tracker.piece[item] === 'king' && tracker.side[item] !== pieceside && xcheck === movingoptions[scan][0] - 1)) {
                                // Remove the square as a place to move
                                movingoptions.splice(scan, 1);
                                    
                                // Repeat the process with the next square
                                scan -= 1;
                                skip = true;
                                xcheck = -1;
                            }
                            // If the piece is anything else move on to checking the bishop moves
                            else {
                                xcheck = -1;
                            }
                        }
                    }
                }
            }
        }
        
        for (var q = 0; q < movingoptions.length; q++) {
            println([chessalpha[movingoptions[q][0]], movingoptions[q][1]]);
        }
    }
};

//Variables
var allow = true;
var piecesind = [];

draw = function() {
    mouseco();
    //CONCEPT
    //The user has to CLICK on the piece in order to see the options they are(the optionscheck handles this)
    //For the user to move the piece they have to press on the piece they are going to move then move their mouse to the final position the piece will go to(the code will do a options check on the piece to check if the piece move is valid and show the valid moves while the user decides what move to do)
    //To get the record the piece's index 
    var pieceindex;
    //To get the options check if the user clicked somewhere
    mousePressed = function(){
        //Pawn killing and clearing options
        if(allow === false){
            //Check if any of the tracker position's is equal to the killopt position
                //If it is then using the index number check in the tracker.piece index check what piece is the piece, do the same in tracker.side
            //Keep doing this until all the killopt position's have been checked
            //Then draw a tile on top of each of the killopt's positions
            //Then draw the piece back ontop of the tile using the recorded tracker.side and piece
            
            var recside = [];
            var recpiece = [];
            
            //For every item in the killopt check if any of the tracker's position is equal to the killopt
            for(var item = 0; item < killopt.length; item++){
                for(var tracking = 0; tracking < tracker.pos.length; tracking++){
                    if(killopt[item][0] === tracker.pos[tracking][0] && killopt[item][1] === tracker.pos[tracking][1]){
                        recside.push(tracker.side[tracking]);
                        recpiece.push(tracker.piece[tracking]);
                    }
                }
            }
            
            //Drawing a tile on top of every killopt's position
            for(var item = 0; item < killopt.length; item++){
                tiledraw(tileposco(killopt[item][0], killopt[item][1])[0], tileposco(killopt[item][0], killopt[item][1])[1]);
            }
            
            //Drawing the piece back ontop of the tile draw
            for(var item = 0; item < killopt.length; item++){
                piecedraw(tileposco(killopt[item][0], killopt[item][1])[0], tileposco(killopt[item][0], killopt[item][1])[1], recside[item], recpiece[item]);
            }
            
            if(piece !== 'pawn'){
                for(var item = 0; item < optco.length; item++){
                    //To draw a tile ontop of the option
                    tiledraw(optco[item][0], optco[item][1]);
                }
            }
            else if(piece === 'pawn'){
                if(piecemove1 === true){
                    tiledraw(optco[0][0], optco[0][1]);
                        if(piecemove2 === true){
                        for(var item = 1; item < optco.length; item++){
                            tiledraw(optco[item][0], optco[item][1]);
                        }
                    }
                }
            }
            allow = true;
        }
        if(allow === true){
            optco = [];
            mouseco();
            optionscheck(mousecord.x, mousecord.y);
            allow = false;
        }
    };
    
};

/*PROGRESS REPORT:
DONE: 
*Created gird
*Recorded the positions of the 'tiles'(uses grid co-ordinates)
*Creating grid co-ordinates
*Intial Board Setup
*Tracker for both player's pieces
*Creating proper pieces (Can be improved later on)

DOING: 
*User Interaction:
    *Piece options
        *Horse
        *Bishop
        *Queen
        *King
    *Piece moving
    *Killing pieces

NEED TO START: 
*Turn indication
*Timer
*Win scene
*Lose scene
*/



