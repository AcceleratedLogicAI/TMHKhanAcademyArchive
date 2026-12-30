var initialize;
//vars{

var scene = 'menu';
var keys = [];
var clicked = false;
var pressed = false;

//my projects scene
var scroll = 0;
var searching = false;
var myprojects = [
    
    //search engine
    {
        name: 'Search Engine',
        link: 'https://www.khanacademy.org/cs/i/5403009540866048'
    },
    
    //fast particles
    {
        name: 'Fast Particles',
        link: 'https://www.khanacademy.org/cs/i/4910610647531520'
    },
    
    //infinivive 0.2
    {
        name: 'Infinivive 0.2',
        link: 'https://www.khanacademy.org/cs/i/6312246594158592'
    },
    
    //infinivive beta version 0.1
    {
        name: 'Infinivive Beta Version 0.1',
        link: 'https://www.khanacademy.org/computer-programming/infinivive-beta-version-01/5985232045654016'
    },
    
    //guardians of the galaxy yaka arrow interactive
    {
        name: 'Guardians of the Galaxy Yaka Arrow Interactive',
        link: 'https://www.khanacademy.org/computer-programming/guardians-of-the-galaxy-yaka-arrow-interactive/4586486959357952'
    },
    
    //lights
    {
        name: 'Lights',
        link: 'https://www.khanacademy.org/computer-programming/lights/6043487438553088'
    },
    
    //metashapes
    {
        name: 'Metashapes',
        link: 'https://www.khanacademy.org/computer-programming/metashapes/4799181288554496'
    },
    
    //line to line collision
    {
        name: 'Line to Line Collision',
        link: 'https://www.khanacademy.org/computer-programming/line-to-line-collision-test/4620309033041920'
    },
    
    //random maze generator
    {
        name: 'Random Maze Generator',
        link: 'https://www.khanacademy.org/computer-programming/random-maze-generator/6178717481746432'
    },
    
    //screen recording
    {
        name: 'Screen Recording',
        link: 'https://www.khanacademy.org/computer-programming/screen-recording/6745678196424704'
    },
    
    //3d world
    {
        name: '3D World',
        link: 'https://www.khanacademy.org/computer-programming/3d-world-with-phisicskinda-and-particles/5139478497378304'
    },
    
    //brawl stars
    {
        name: 'Brawl Stars',
        link: 'https://www.khanacademy.org/computer-programming/brawl-stars/4941695775588352'
    },
    
    //west.js 1.1
    {
        name: 'West.js 1.1',
        link: 'https://www.khanacademy.org/computer-programming/westjs-11/4608257159774208'
    },
    
    //bang
    {
        name: 'Bang',
        link: 'https://www.khanacademy.org/computer-programming/bang/6599683521822720'
    },
    
    //fast distortion thingy
    {
        name: 'Fast Distortion Thingy',
        link: 'https://www.khanacademy.org/computer-programming/fast-distortion-thingy/4733879599677440'
    },
    
    //fireworks
    {
        name: 'Fireworks',
        link: 'https://www.khanacademy.org/computer-programming/fireworks/4775264730136576'
    },
    
    //trailblazer
    {
        name: 'Trailblazer',
        link: 'https://www.khanacademy.org/computer-programming/trailblazergame/5247976489533440'
    },
    
    //space is key evolved
    {
        name: 'Space is Key Evolved',
        link: 'https://www.khanacademy.org/computer-programming/space-is-key-evolved/6631477533130752'
    },
    
    //khanstagram
    {
        name: 'Khanstagram',
        link: 'https://www.khanacademy.org/computer-programming/khanstagram/4864397645365248'
    },
    
    //down to earth
    {
        name: 'Down to Earth',
        link: 'https://www.khanacademy.org/computer-programming/down-to-earth/6033775813378048'
    },
    
    //no signal
    {
        name: 'No Signal',
        link: 'https://www.khanacademy.org/computer-programming/no-signal/5256400020357120'
    },
    
    //eat
    {
        name: 'EAT',
        link: 'https://www.khanacademy.org/computer-programming/eat-provember-2023/5815796030554112'
    },
    
    //dodge the tnt
    {
        name: 'Dodge the TNT',
        link: 'https://www.khanacademy.org/computer-programming/dodge-the-tnt/5818117199282176'
    },
    
    //pixel shooter khan
    {
        name: 'Pixel Shooter Khan',
        link: 'https://www.khanacademy.org/computer-programming/pixel-shooter-khan/5683039988793344'
    },
    
    //infinivive 0.3
    {
        name: 'Infinivive 0.3',
        link: 'https://www.khanacademy.org/computer-programming/infinivive-03/5827295680315392'
    },
    
    //Special Dots
    {
        name: 'Special Dots',
        link: 'https://www.khanacademy.org/computer-programming/special-dots/5372443768569856'
    },
    //Special Dots
    {
        name: 'DUNGEON OF DOOM',
        link: 'https://www.khanacademy.org/computer-programming/-/6409295892496384'
    },
];
var myProjNames = [];
for(var i = 0; i < myprojects.length; i ++){
    myProjNames.push(myprojects[i].name.toLowerCase());
}

//}

//background img{
background(255, 0, 0, 0);
var f = createFont('Comic Sans MS');
textFont(f);
for(var i = 0; i < 600; i += 3){
    for(var j = 0; j < height; j += 3){
        stroke(i/2 + 50, j/2 + 50, 105);
        strokeWeight(5);
        point(i, j);
    }
}
var bkg = get();
var top = get(0, 0, width, 200);
//}

//clicking, keys, and buttons{
//interaction{

mousePressed = function(){
    clicked = true;
    pressed = true;
};
mouseReleased = function(){
    pressed = false;
};

//}

var rectButton = function(x, y, w, h, func, tex, textCol){
    if(mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h){
        w += 10;
        h += 10;
        x -= 5;
        y -= 5;
        cursor('pointer');
        scroll = 0;
        if(clicked){
            initialize();
            func();
        }
    }
    rect(x, y, w, h, 10);
    fill(textCol);
    textAlign(CENTER, CENTER);
    textSize(w/tex.length*1.9);
    text(tex, x + w/2, y + h/2);
};
//}

//typing (credit to bob lyon){
var myString;       /* The editable input string */
var cursorBefore;   /* Where the next input character goes */
var committed;       /* True means no more editing; we're done! */

/*
 * Draw myString with a flushing cursor at the edit
 * insertion/deletion position.
 */
var renderMyString = function() {
    var cursor = (committed) ? "" :
        ((frameCount % 20 < 10) ? "|" : " ");
    var preCursor = myString.substr(0, cursorBefore);
    var postCursor = myString.substr(cursorBefore);
    fill(255, 255, 255);
    textSize(30);
    textAlign(LEFT, TOP);
    text(preCursor + cursor + postCursor, 104, 147, 360, 180);
};

/* The user typed another key. Deal with it. */
var handleKeyStroke = function() {
    var preCursor, postCursor;
    switch (keyCode) {
        case LEFT:  /* char insert/delete position moves left */
            if (cursorBefore > 0) {
                cursorBefore--;
            }
            break;
        case RIGHT:  /* char insert/delete position moves right */
            if (cursorBefore < myString.length) {
                cursorBefore++;
            }
            break;
        case DELETE:
            /* Fall through */
        case BACKSPACE:  /* Remove one character from the string */
            if (cursorBefore > 0) {
                preCursor = myString.substr(0, cursorBefore - 1);
                postCursor = myString.substr(cursorBefore);
                myString = preCursor + postCursor;
                cursorBefore--;
            }
            break;
        case ENTER:
            /* Fall through */
        case RETURN:  /* The string is completed */
            committed = true;
            break;
        case CONTROL:
            /* Fall through */
        case UP:
            /* Fall through */
        case DOWN:
            /* Fall through */
        case SHIFT:
            /* Fall through */
        case 20:    /* Caps Lock */
           break;  /* the key stroke is ignored */
        default:
            /* append another character onto the string */
            preCursor = myString.substr(0, cursorBefore);
            postCursor = myString.substr(cursorBefore);
            myString = preCursor + str(key) + postCursor;
            cursorBefore++;
    }
};

/* Called whenever a keyborad button is released */
var keyReleased = function(e) {
    if (e !== undefined && e.keyCode !== undefined) {
        keyCode = e.keyCode;
        if ((keyCode === 46) || (keyCode === 8) || (e.ctrlKey && keyCode === LEFT)) {
            keyCode = DELETE;
        }
    }
    if (! committed) {
        handleKeyStroke();
    }
    
    keys[keyCode] = false;
};

/* (Re)Set the global variables on (Re)start. */
var initialize = function() {
    myString = "";
    cursorBefore = 0;
    committed = false;
};

initialize();
//}

//searching using my amazing search engine{
var search = function(searchTxt, outputs){
    
    //change everything to lowercase
    searchTxt = searchTxt.toLowerCase();
    
    //the answer to the search
    var output = '';
    
    //how good each possible answer is
    var outputAnsVals = [];
    
    for(var i = 0; i < outputs.length; i ++){
        
        //current index for the search text
        var st = 0;
        
        //get it ready to take a value for the next output
        outputAnsVals.push();
        
        for(var j = 0; j < outputs[i].length; j ++){
            
            //if you search an exact word then it must show that word
            if(searchTxt === outputs[i]){
                outputAnsVals[i] = Infinity;
                break;
            }
            
            //when done, do done stuff
            if(searchTxt[st] === undefined){
                outputAnsVals[i] = st;
                break;
            }
            
            //move along
            if(outputs[i][j] === searchTxt[st]){
                st ++;
            }
            else{
                //if you run out of searchTxt in the current word then stop and do done stuff
                if(st !== 0 || i === outputs[i].length - 1){
                    outputAnsVals[i] = st;
                    break;
                }
            }
            
        }
        
    }
    
    //best index
    var bestInd = 0;
    
    //best value (used to sort)
    var bestVal = 0;
    
    //find best answer using the values for how good each possible answer is
    for(var i = 0; i < outputAnsVals.length; i ++){
        if(outputAnsVals[i] > bestVal){
            bestInd = i;
            bestVal = outputAnsVals[i];
            
            
        }
    }
    
    //me want short vars
    var best = bestInd;
    
    //set the out put to the best output
    output = outputs[best];
    
    if(bestVal === 0){
        return 'No match';
    }
    
    //return it
    return output;
    
};
//}

draw = function() {
    cursor('');
    image(bkg, 0, 0);
    if(scene === 'menu'){
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(50);
        text('Sub 2 Westy', 300, 50);
        fill(255, 0, 149);
        stroke(255, 255, 255);
        rectButton(100, 200, 400, 100, function(){scene = 'how';}, 'how too pley', color(255));
    
        fill(255, 0, 149);
        stroke(255, 255, 255);
        rectButton(100, 331, 400, 100, function(){scene = 'my projects';}, 'things i maeked', color(255));
        
        fill(255, 0, 149);
        stroke(255, 255, 255);
        rectButton(100, 465, 400, 100, function(){println('Redacted do to guardians lol I understand though.');}, 'things i my subs maeked', color(255));
        pushMatrix();
        translate(99, 463);
        rotate(12);
        fill(255, 230, 0);
        noStroke();
        rect(0, 0, 412, 20, 20);
        fill(0);
        translate(65, 10);
        textSize(15);
        text('REDACTED', 0, 0);
        translate(115, 0);
        text('REDACTED', 0, 0);
        translate(115, 0);
        text('REDACTED', 0, 0);
        translate(115, 0);
        text('REDA', -22, 0);
        popMatrix();
        
    }
    else if(scene === 'how'){
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(66);
        text('How too pley', 300, 50);
        textSize(20);
        textAlign(LEFT, TOP);
        text('    Post a period in the sub thread where it says to in the T&T. Then post that you subbed and a program you want featured on my subpage in the sub count thread so I can count my subscribers.', 76, 163, 400, 100000);
        textAlign(CENTER, CENTER);
        fill(0, 191, 255);
        stroke(255, 255, 255);
        rectButton(100, 370, 400, 100, function(){scene = 'menu';}, 'bak too menue', color(255));
    }
    else if(scene === 'my projects'){
        
        var curlink = '';
        var printLink = function(){
            println(curlink);
        };
        if(!searching){
            //scrolling
            if(keys[UP]){
                scroll += 8;
            }
            if(keys[DOWN]){
                scroll -= 8;
            }
            //scroll = constrain(scroll, -5700, 300);
            for(var i = 0; i < myprojects.length; i ++){
                curlink = myprojects[i].link;
                fill(255, 255, 255);
                stroke(251, 255, 0);
                rectButton(100, i*250 + scroll, 400, 200, printLink, myprojects[i].name, color(255, 0, 0));
            }
        }
        image(top, 0, 0);
        fill(255, 255, 255);
        textAlign(CENTER, CENTER);
        textSize(66);
        text('My Projects', 300, 50);
        textSize(30);
        text('(Arrow keys to scroll)', 300, 117);
        //search bar art
        pushMatrix();
        translate(0, 50);
        fill(92, 92, 92);
        stroke(0, 170, 255);
        rect(20, 94, 525, 50);
        strokeWeight(2);
        translate(10, 10);
        ellipse(44, 107, 15, 15);
        line(49, 112, 59, 122);
        strokeWeight(1);
        popMatrix();
        renderMyString();
        if(myString !== ''){
            searching = true;
        }
        else{
            searching = false;
        }
        if(searching){
            var name = search(myString, myProjNames);
            curlink = myprojects[myProjNames.indexOf(name)].link;
            fill(255, 255, 255);
            stroke(251, 255, 0);
            rectButton(100, 250, 400, 200, printLink, myprojects[myProjNames.indexOf(name)].name, color(255, 0, 0));
        }
        fill(255, 255, 255);
        stroke(251, 255, 0);
        rectButton(10, 558, 53, 31, function(){scene = 'menu';}, 'Back', color(255, 0, 0));
    }
    
    clicked = false;
};

keyPressed = function(){
    keys[keyCode] = true;
};


