/**
I'm back, maybe to contribute regularly but as of right now this was a "I wonder if I can still do that".

It's nothing new or revolutionary, I combined some of my previous projects with slightly optimized operations. 

(a long time ago someone tried to explain recursive algorithms to me on my previous maze generator, but I couldn't wrap my head around it. So alas, it's not technically any faster but simply uses less lines of code to accomplish more data pushing)

The way this differs from the previous maze algorithm is that extra data gets pushed into nested sets of arrays. Right now the only data that is stored is whether a certain cell is a dead end, or is the longest path from the start. Might be useful for a dungeon crawler in the future (the was the original dream).

Apologies in advance for mid-tier clarity comments, might need a PhD to decipher them idk.


**/



//Defines maze size. Border walls are included in the count so actual size is two less
var mapSize = 15;

//Reference for the block creation function to render a certain color based on a single letter found within the maze array
var ref = {
    "0": color(0, 0, 0),
    "C": color(255, 255, 255),
    "P": color(255, 255, 255),
    "D": color(255, 255, 255),
    "W": color(0, 0, 0),
    "S": color(255, 150, 0),
    "E": color(0, 255, 0)
    
};

//Stack of arrays to save (a. the distance from the start, (b. the index of unused squares within the maze array (e.g. when the algorithm 'moves' in a direction, it pushes the alternate unused directions to the stack to return to later to create 'branches' of the maze)
var stack = [];

/**
    Maze storage;
    It's an array that is currently empty, but later a _for_ loop pushes a series of brackets ([]) into the array based on the mapSize variable. This first set of brackets represents a container for the rows of the maze.
    The _for_ loop the pushes more brackets into each row container, one for each block in a row. This array within an array within an array can then be used to store as much data as needed for the individual blocks.
**/
var maze = [];
//A variable to control where the algorithm starts, in the order "[y, x]"
var currentSquare = [1, 1];
//A stack to store deadends as their distance from start
var deadends = [];
//Not really sure why I put this in here, might've had to do with the 'max' function not wanting to cycle through an array
var maximum = max;
//A toggle for whether the maze has finished generating or not
var finished = false;
//A distance-from-start gauge for determining where to place the end point. Occasionally places two end points
var d = 0;
//Originally in a variable to let me change the message while waiting for it to generate, but then I just never got rid of it
var stat = "Generating...";
//A variable that bounces back and forth between 255 and 0, to make the fill for the 'Generating...' text flash white-to-black
var l = 255;
//Toggles between true and false. If true 'l' variable decreases to 0, at which point it toggles to false and 'l' rises again to 255, rinse and repeat
var check = true;

//For statement that pushes brackets into 'maze' array
for(var i = 0; i < mapSize; i++) {
    //Initial brackets representing rows
    maze.push([]);
    for(var j = 0; j < mapSize; j++) {
        
        //Array full of data to be used to give individual squares unique properties
        //Full Type, Distance from Start, Special, Path, Wall, Dead End, Spawn, Current
        maze[i].push(["", 0, "", false, false, false, false, false]);
        
    }
}

//Key control, for possible player movement
var keys = [];
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};

//Another reference for block color, also creates the block
var block = function(x, y, s, type) {
    if(type === "W") {
        fill(0, 0, 0);
    }
    if(type === "P") {
        fill(255, 255, 255);
    }
    if(type === "S") {
        fill(255, 150, 0);
    }
    if(type === "E") {
        fill(0, 255, 0);
    }
    if(type === "D") {
        fill(255, 105, 105);
    }
    
    noStroke();
    rect(x, y, s, s);
    
    
};

//The actual algorithm, prepare yourself because it gets messy
var sM = function(square) {
    //Basically a set of if parameters that find "currentSquare", and then check all directions for any squares that have their [][][3] parameter set to 'true' ([][][3] is the value that sets wall to true/false for any one square
    var sX = square[0];
    var sY = square[1];
    var s = [];
    
    if(sY === 1) {
        s[0] = false;
    } else if(maze[sY-2][sX-1][3] === true || maze[sY-2][sX][3] === true || maze[sY-2][sX+1][3] === true || maze[sY-1][sX-1][3] === true || maze[sY-1][sX][3] === true || maze[sY-1][sX+1][3] === true) {
            
            s[0] = false;
            
        } else {
            
            s[0] = "Up";

        }
                
    if(sX === mapSize-2) {
        s[1] = false;
    } else if(maze[sY-1][sX+2][3] === true || maze[sY][sX+2][3] === true || maze[sY+1][sX+2][3] === true || maze[sY-1][sX+1][3] === true || maze[sY][sX+1][3] === true || maze[sY+1][sX+1][3] === true) {
                    s[1] = false;
        } else {
                    s[1] = "Right";
                }
                
    if(sY === mapSize-2) {
        s[2] = false;
    } else if(maze[sY+2][sX-1][3] === true || maze[sY+2][sX][3] === true || maze[sY+2][sX+1][3] === true || maze[sY+1][sX-1][3] === true || maze[sY+1][sX][3] === true || maze[sY+1][sX+1][3] === true) {
                    s[2] = false;
        } else {
                    s[2] = "Down";
                }
                
    if(sX === 1) {
        s[3] = false;
    } else if(maze[sY-1][sX-2][3] === true || maze[sY][sX-2][3] === true || maze[sY+1][sX-2][3] === true || maze[sY-1][sX-1][3] === true || maze[sY][sX-1][3] === true || maze[sY+1][sX-1][3] === true) {
                    s[3] = false;
        } else {
                    s[3] = "Left";
                }
    
    //Returns the results if the depth search for walls as an array that follows the pattern [1, 2, 3, 4], where 1 is the square to the left, and the array proceeds counterclockwise around the current square
    return s;
};

//A function to be called later to render the grid of squares as an image (sorta)
var pixelArt = function(x, y, s, reference) {
    for(var i = 0; i < maze.length; i++) {
        for(var j = 0; j < maze[i].length; j++) {
            block(x+j*s, y+i*s, s, reference[i][j][0]);
        }
    }
};

//Draw loop
draw = function() {
    background(0, 0, 0);
    
    //Render image
    pixelArt(0, 0, width/mapSize-0.1, maze);
    
    //This set of _for_ loops assists with turning the booleans (Path, Wall, Dead End, Spawn) into a set of rules for defining "m[0]" (Full Type). m[0] is then used by the image function to set colors for each square.
    for(var i = 0; i < maze.length; i++) {
        for(var j = 0; j < maze[i].length; j++) {
            
            var m = maze[i][j];
            //Full Type, Distance from Start, Special, Path, Wall, Dead End, Spawn, Current
            
            if(currentSquare[0] === j && currentSquare[1] === i) {
                
                m[7] = true;
                m[3] = true;
            } else {
                m[7] = false;
            }
            
            if(m[3] === true) {
                if(m[7] === true) {
                    m[0] = "C";
                } else if(m[5] === true) {
                    m[0] = "D";
                } else {
                    m[0] = "P";
                }
            }
            
            if(m[4] === true) {
                m[0] = "W";
            }
            
            if(finished === true) {
                
                
                if(m[0] === "D") {
                    m[0] = "P";
                }else if(m[0] === "P") {
                    m[0] = "D";
                }
                
                if(!m[3]) {
                    m[4] = true;
                }
                if(m[0] === "C") {
                    m[0] = "S";
                }
                
                //This rule roughly states that if a deadend is the last deadend to be created, it becomes the 'finish'
                if(m[1] === maximum(deadends) && m[0] === "D") {
                    m[0] = "E";
                }
            }
        }
    }
    
    //The maze generator
    if(finished === false) {
        
        //Sets a new variable equal the return of function sM (depth search algorithm)
        var choices = sM(currentSquare);
        
        //Selects a random index of 'choices'
        var rand = choices[floor(random(0, choices.length))];
        
        //The sM function returns a value as false if there is a neighboring wall/path, so onl run the code if the selected value is not false
        if(rand !== false) {
            //If the algorithm can proceed (!false) add one to the distance from start value
            d++;
            
            if(typeof sM(currentSquare)[0] === "string" || typeof sM(currentSquare)[1] === "string" || typeof sM(currentSquare)[2] === "string" || typeof sM(currentSquare)[3] === "string") {
                //If any of the neighboring squares are available, add the current one to the stack and select a new square
                stack.push([currentSquare[0], currentSquare[1], d]);
            }
        }
        
        if(typeof sM(currentSquare)[0] === "boolean" && typeof sM(currentSquare)[1] === "boolean" && typeof sM(currentSquare)[2] === "boolean" && typeof sM(currentSquare)[3] === "boolean") {
            //If there are no squares available to move to, push the square to the stack of deadends and set it's distance value inside the maze array to the 'd' variable, then choose a square from the 'stack' (because the stack is a set of all squares that still have available neighbors) and move to that new square
            if(stack.length > 1) {
                deadends.push(d);
                maze[currentSquare[1]][currentSquare[0]][1] = d;
                d = stack[1][2];
                currentSquare = [stack[1][0], stack[1][1]];
                maze[currentSquare[1]][currentSquare[0]][5] = true;
                stack.splice(1, 1);
            } else {
                //If there are no more new squares in the stack, move to start and set finished to true
                currentSquare = [stack[0][0], stack[0][1]];
                finished = true;
            }
        }
        
        //Movement base on the selection of 'rand'
        if(rand === "Up") {
            currentSquare[1]-=1;
            //currentSquare[1]-=1;
        } else if(rand === "Right") {
            currentSquare[0]+=1;
            //currentSquare[0]+=1;
        } else if(rand === "Down") {
            currentSquare[1]+=1;
            //currentSquare[1]+=1;
        } else if(rand === "Left") {
            currentSquare[0]-=1;
            //currentSquare[0]-=1;
        }
        
        //Adds a background while the maze is generating and the flashing 'Generating...' text
        background(0, 0, 0);
        
        fill(255, 255, 255, l);
        textAlign(CENTER, CENTER);
        textSize(30);
        textFont(createFont("Consolas"));
        text(stat, 200, 200);
        
        if(check === true) {
            l-=5;
        } else {
            l+=5;
        }
        
        if(l < 0 || l > 255) {
            check = !check;
        }
        
    }
    
};
