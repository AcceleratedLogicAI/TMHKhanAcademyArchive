/**
8/22 10:35AM Just started on the compilation of all the programs, I picked this project back up after almost a year

8/23 1:40PM Office and monitor programs completely integrated (Rooms are still seperate)

8/23 1:53PM Trying and failing to implement the showstage. Haven't coded in a while, I have no idea what I'm doing...
**/

//Five Nights at Scadley's, my own poorly made FNAF spinoff. Thank you to Jack S. Gilbert, the creator of Five Nights at Winston's, for inspiring me (and for the static in the kitchen). Also thanks to Gray Wolf for the pixel text function.

/** IMPORTANT: The vent between the Kitchen and the Supply Closet does not have a camera. It is not a bug. **/

/** WARNING: The kitchen may be laggy. If it crashes the program, change variable to 3500. **/

var variable = 4500;


//Variables
{
textAlign(CENTER, CENTER);
//Office Variables
var leftDoorClosed = false;
var rightDoorClosed = false;
var ventClosed = false;
var leftLightOn = false;
var rightLightOn = false;
var ventLightOn = false;
var power = 100;
var usage = 1;
var powerOut = false;
var officeSide = 'right';

//Monitor Variables
var monitorUp = false;
var monitorRoom = 'Showstage';
var blink = 255;
var blinkFade = 'fading out';
var staticThing = 0;
var clicked = false;
var sWidth;
var sHeight;
var sX;
var sY;
var sOpacity;
var sColor;
var sColorRandom;
var rhinaRoom;
var scadRoom;
var lizRoom;
}

//Mouse Stuff
{
mouseClicked = function(){
    if(officeSide === 'right'&&mouseX <395&&mouseX>365&& mouseY<220&&mouseY>190&&rightDoorClosed===true){
        rightDoorClosed=false;
    }else if(officeSide === 'right'&&mouseX <395&&mouseX>365&& mouseY<220&&mouseY>190&&rightDoorClosed===false){
        rightDoorClosed=true;
    }else if(officeSide === 'right'&&mouseX <395&&mouseX>365&& mouseY<270&&mouseY>240&&rightLightOn===false){
        rightLightOn = true;
    }else if(officeSide === 'right'&&mouseX <395&&mouseX>365&& mouseY<270&&mouseY>240&&rightLightOn===true){
        rightLightOn = false;
    }else if(officeSide === 'left'&&mouseX <35&&mouseX>5&& mouseY<270&&mouseY>240&&leftLightOn===false){
        leftLightOn = true;
    }else if(officeSide === 'left'&&mouseX <35&&mouseX>5&& mouseY<270&&mouseY>240&&leftLightOn===true){
        leftLightOn = false;
    }else if(officeSide === 'left'&&mouseX <35&&mouseX>5&& mouseY<220&&mouseY>190&&leftDoorClosed===true){
        leftDoorClosed=false;
    }else if(officeSide === 'left'&&mouseX <35&&mouseX>5&& mouseY<220&&mouseY>190&&leftDoorClosed===false){
        leftDoorClosed=true;
    
    }else if(officeSide === 'right'&&mouseX>20&&mouseX<50&&mouseY>120&&mouseY<150&&ventLightOn===false){
        ventLightOn=true;
    }else if(officeSide === 'right'&&mouseX>20&&mouseX<50&&mouseY>120&&mouseY<150&&ventLightOn===true){
        ventLightOn=false;
    }else if(officeSide === 'right'&&mouseX>70&&mouseX<100&&mouseY>120&&mouseY<150&&ventClosed===false){
        ventClosed=true;
    }else if(officeSide === 'right'&&mouseX>70&&mouseX<100&&mouseY>120&&mouseY<150&&ventClosed===true){
        ventClosed=false;
    }
};
mousePressed = function(){
    clicked = true;
    if(monitorUp === true&&mouseX<300&&mouseX>100&&mouseY>375){
        monitorUp = false;
    }else if(monitorUp === false&&mouseX<300&&mouseX>100&&mouseY>375){
        monitorUp = true;
    }
};
mouseReleased = function(){
    clicked = false;
};
}

//Functions
{
var PixelText = function(config) {
    //parameters
    this.text = config.text || "";
    this.x = config.x || 0;
    this.y = config.y || 0;
    this.fill = config.fill || color(0, 0, 0);
    this.stroke = config.stroke || undefined;
    this.strokeWeight = config.strokeWeight || 1;
    this.cornerRadius = config.cornerRadius || 0;
    this.textSpacing = config.textSpacing || 1;
    this.blockSize = config.blockSize || 10;
    this.horizontalAlign = config.horizontalAlign || "LEFT"; //LEFT, CENTER, RIGHT
    this.verticalAlign = config.verticalAlign || "TOP"; //TOP, MIDDLE, BOTTOM
    this.rotate = config.rotate || 0;
    
    //internals
    this.text = this.text.toUpperCase();
    this.spacer = "-".repeat(this.textSpacing);
    this.output = undefined;
    this.chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ 1234567890-#!&?$+_:=()<>";
    this.characters = [
        [
            "-XXXX-",
            "XX--XX",
            "XX--XX",
            "XXXXXX",
            "XX--XX",
            "XX--XX"], //A
        [
            "XXXXX-",
            "XX--XX",
            "XXXXX-",
            "XX--XX",
            "XX--XX",
            "XXXXX-"], //B
        [
            "-XXXX-",
            "XX--XX",
            "X-----",
            "X-----",
            "XX--XX",
            "-XXXX-"], //C
        [
            "XXXXX-",
            "XX--XX",
            "XX--XX",
            "XX--XX",
            "XX--XX",
            "XXXXX-"], //D
        [
            "XXXXXX",
            "XX----",
            "XX----",
            "XXXX--",
            "XX----",
            "XXXXXX"], //E
        [
            "XXXXXX",
            "XX----",
            "XX----",
            "XXXX--",
            "XX----",
            "XX----"], //F
        [
            "-XXXX-",
            "XX--XX",
            "X-----",
            "X---XX",
            "XX---X",
            "-XXXXX"], //G
        [
            "XX--XX",
            "XX--XX",
            "XX--XX",
            "XXXXXX",
            "XX--XX",
            "XX--XX"], //H
        [
            "XXXXXX",
            "--XX--",
            "--XX--",
            "--XX--",
            "--XX--",
            "XXXXXX"], //I
        [
            "----XX",
            "----XX",
            "----XX",
            "----XX",
            "XX--XX",
            "-XXXX-"], //J
        [
            "XX---X",
            "XX--XX",
            "XXXXXX",
            "XXXXX-",
            "XX--XX",
            "XX---X"], //K
        [
            "XX----",
            "XX----",
            "XX----",
            "XX----",
            "XX----",
            "XXXXXX"], //L
        [
            "X----X",
            "XX--XX",
            "XXXXXX",
            "XXXXXX",
            "XX--XX",
            "XX--XX"], //M
        [
            "X---XX",
            "XX--XX",
            "XXX-XX",
            "XXXXXX",
            "XX--XX",
            "XX---X"], //N
        [
            "-XXXX-",
            "XX--XX",
            "XX--XX",
            "XX--XX",
            "XX--XX",
            "-XXXX-"], //O
        [
            "XXXXX-",
            "XX--XX",
            "XX--XX",
            "XXXXX-",
            "XX----",
            "XX----"], //P
        [
            "-XXXX-",
            "XX--XX",
            "XX--XX",
            "XX--XX",
            "XX-XXX",
            "-XXXXX"], //Q
        [
            "XXXXX-",
            "XX--XX",
            "XX--XX",
            "XXXXX-",
            "XX--X-",
            "XX--XX"], //R
        [
            "-XXXXX",
            "XX----",
            "--XXX-",
            "----XX",
            "----XX",
            "XXXXX-"], //S
        [
            "XXXXXX",
            "--XX--",
            "--XX--",
            "--XX--",
            "--XX--",
            "--XX--"], //T
        [
            "XX--XX",
            "XX--XX",
            "XX--XX",
            "XX--XX",
            "XXXXXX",
            "-XXXX-"], //U
        [
            "XX--XX",
            "XX--XX",
            "XX--XX",
            "-XXXX-",
            "--XX--",
            "--XX--"], //V
        [
            "XX--XX",
            "XX--XX",
            "XXXXXX",
            "XXXXXX",
            "XX--XX",
            "-X--X-"], //W
        [
            "XX--XX",
            "-XXXX-",
            "--XX--",
            "--XX--",
            "-XXXX-",
            "XX--XX"], //X
        [
            "XX--XX",
            "-XXXX-",
            "--XX--",
            "--XX--",
            "--XX--",
            "--XX--"], //Y
        [
            "XXXXXX",
            "----XX",
            "---XXX",
            "--XXX-",
            "-XXX--",
            "XXXXXX"], //Z
        [
            "-",
            "-",
            "-",
            "-",
            "-",
            "-"], //space
        [
            "--XX--",
            "XXXX--",
            "--XX--",
            "--XX--",
            "--XX--",
            "XXXXXX"], //1
        [
            "-XXXX-",
            "XX--XX",
            "----XX",
            "--XXX-",
            "-X----",
            "XXXXXX"], //2
        [
            "-XXXX-",
            "XX--XX",
            "--XXX-",
            "----XX",
            "XX--XX",
            "--XXX-"], //3
        [
            "XX--XX",
            "XX--XX",
            "XX--XX",
            "XXXXXX",
            "----XX",
            "----XX"], //4
        [
            "XXXXXX",
            "XX----",
            "XXXXX-",
            "----XX",
            "XX--XX",
            "-XXXX-"], //5
        [
            "-XXXXX",
            "XX----",
            "XXXXX-",
            "XX--XX",
            "XX--XX",
            "-XXXX-"], //6
        [
            "XXXXXX",
            "----XX",
            "---XXX",
            "--XXX-",
            "--XX--",
            "--XX--"], //7
        [
            "-XXXX-",
            "XX--XX",
            "-XXXX-",
            "XX--XX",
            "XX--XX",
            "-XXXX-"], //8
        [
            "-XXXX-",
            "XX--XX",
            "XX--XX",
            "-XXXXX",
            "----XX",
            "XXXXX-"], //9
        [
            "-XXXX-",
            "XX--XX",
            "XXXXXX",
            "XX-XXX",
            "XX--XX",
            "-XXXX-"], //0
        [
            "------",
            "------",
            "XXXXXX",
            "XXXXXX",
            "------",
            "------"], //hyphen -
        [
            "-X--X-",
            "XXXXXX",
            "XX--XX",
            "-X--X-",
            "XXXXXX",
            "-X--X-"], //hash #
        [
            "--XX--",
            "--XX--",
            "--XX--",
            "------",
            "--XX--",
            "--XX--"], //exclamation !
        [
            "--XXX-",
            "--X-XX",
            "-XXX--",
            "XX----",
            "XX--XX",
            "-XXXX-"], //ampersand &
        [
            "-XXXX-",
            "XX--XX",
            "----XX",
            "--XXX-",
            "------",
            "--XX--"], //question mark ?
        [
            "-XXXXX",
            "XXX---",
            "XXXXX-",
            "--X-XX",
            "--X-XX",
            "XXXXX-"], //dollar $
        [
            "--XX--",
            "--XX--",
            "XXXXXX",
            "XXXXXX",
            "--XX--",
            "--XX--"], //plus +
        [
            "------",
            "------",
            "------",
            "------",
            "XXXXXX",
            "XXXXXX"], //underscore _
        [
            "------",
            "--XX--",
            "------",
            "------",
            "--XX--",
            "------"], //colon :
        [
            "------",
            "XXXXXX",
            "------",
            "------",
            "XXXXXX",
            "------"], //equals =
        [
            "-XXX--",
            "XXX---",
            "XX----",
            "XX----",
            "XXX---",
            "-XXX--"], //bracket open (
        [
            "--XXX-",
            "---XXX",
            "----XX",
            "----XX",
            "---XXX",
            "--XXX-"],  //bracket closed )
        [
            "---XX-",
            "-XXX--",
            "XX----",
            "XX----",
            "-XXX--",
            "---XX-"],  //less than <
        [
            "-XX---",
            "--XXX-",
            "----XX",
            "----XX",
            "--XXX-",
            "-XX---"]  //greater than >
    ];
    this.textLength = 0;
    this.width = 0;
    this.height = 0;
    
    this.convert = function() {
        this.output = undefined;
        this.textLength = 0;
        
        var character, index = -1;

        for(var i = 0; i < this.text.length; i++) {
            index = this.chars.indexOf(this.text[i]);

            if(index === -1) {
                println("Invalid character!");
                return;
            }
            
            this.textLength+= this.text[i] === " " ? 1 : 6;
            
            //get the character array for the current character
            character = this.characters[index];
            
            if(this.output === undefined) { //set initial character
                this.output = character.slice(0);
            }
            else { //add additional character
                for(var j = 0; j < this.output.length; j++) {
                    this.output[j] = this.output[j] + this.spacer + character[j];
                }
            }
        }
        
        this.textLength+= (this.text.length - 1) * this.spacer.length;
        this.width = this.textLength * this.blockSize;
        this.height = 6 * this.blockSize;
    };
    this.convert();
    this.draw = function() {
        if(this.stroke) {
            stroke(this.stroke);
            strokeWeight(this.strokeWeight);
        }
        else {
            noStroke();
        }
        fill(this.fill);
        
        pushMatrix();
            translate(this.x, this.y);

            if(this.horizontalAlign === "RIGHT") {
                translate(-this.width, 0);
            }
            else if(this.horizontalAlign === "CENTER") {
                translate(-this.width / 2, 0);
            }
            
            if(this.verticalAlign === "MIDDLE") {
                translate(0, -this.height / 2);
            }
            else if(this.verticalAlign === "BOTTOM") {
                translate(0, -this.height);
            }
            
            if(this.rotate !== 0) {
                translate(this.width / 2, this.height / 2);
                rotate(this.rotate);
                translate(-this.width / 2, -this.height / 2);
            }
        
            for(var row = 0; row < this.output.length; row++) {
                for(var col = 0; col < this.output[row].length; col++) {
                    if(this.output[row][col] !== "-") {
                        rect(col * this.blockSize, row * this.blockSize, this.blockSize, this.blockSize, this.cornerRadius);
                    }
                }
            }
        popMatrix();
    };
    this.getImage = function() {
        background(0, 0, 0, 0);
        
        var x = this.x;
        var y = this.y;
        var horizontalAlign = this.horizontalAlign;
        var verticalAlign = this.verticalAlign;
        
        this.x = 0;
        this.y = 0;
        this.horizontalAlign = "LEFT";
        this.verticalAlign = "TOP";
        
        this.draw();
        
        this.x = 0;
        this.y = 0;
        this.horizontalAlign = horizontalAlign;
        this.verticalAlign = verticalAlign;
        
        return get(this.x, this.y, this.width, this.height);
    };
};

var office = function(side){
    if(officeSide==='left'&&mouseX>370){
        officeSide = 'right';
    }else if(officeSide==='right'&&mouseX<30){
        officeSide = 'left';
    }
    
    background(0, 0, 0);
    
    if(side==='right'){
        fill(125, 125, 125);
        strokeWeight(0.25);
        quad(400, 0, 130, 50, 130, 375, 400, 400);
        quad(0, 385, 130, 375, 400, 400, 0, 400);
        quad(0, 25, 0, 385, 130, 375, 130, 50);
        quad(0, 0, 0, 25, 130, 50, 400, 0);
        fill(85, 0, 0);
        quad(0, 270, 0, 330, 145, 325, 145, 275);
        rect(110, 325, 35, 65);
        
        if(ventLightOn){
            fill(25, 25, 25);
        }else{
            fill(0, 0, 0);
        }
        quad(15, 40, 10, 100, 90, 110, 95, 55);
        rect(20, 120, 30, 30);
        text("LIGHT", 35, 160);
        if(ventClosed){
            fill(100, 100, 100);
            quad(15, 40, 10, 100, 90, 110, 95, 55);
            fill(255, 0, 0);
        }else{
            fill(200, 0, 0);
        }
        rect(70, 120, 30, 30);
        text("VENT", 85, 160);
        
        if(rightLightOn){
            fill(25, 25, 25);
        }else{
            fill(0, 0, 0);
        }
        quad(360, 53, 350, 395, 210, 383, 220, 53);
        rect(365, 240, 30, 30);
        text('LIGHT', 380, 280);
        if(rightDoorClosed){
            fill(100, 100, 100);
            quad(360, 53, 350, 395, 210, 383, 220, 53);
            fill(255, 0, 0);
        }else{
            fill(200, 0, 0);
        }
        rect(365, 190, 30, 30);
        text("DOOR", 380, 230);
    }else if(side==='left'){
        fill(125, 125, 125);
        quad(0, 0, 270, 50, 270, 375, 0, 400);
        quad(400, 385, 270, 375, 0, 400, 400, 400);
        quad(400, 25, 400, 385, 270, 375, 270, 50);
        quad(400, 0, 400, 25, 270, 50, 0, 0);
        fill(85, 0, 0);
        quad(400, 270, 400, 330, 255, 325, 255, 275);
        rect(255, 325, 35, 65);
        if(leftLightOn===false){
            fill(0, 0, 0);
        }else{
            fill(25, 25, 25);
        }
        quad(40, 53, 50, 395, 190, 383, 180, 53);
        rect(5, 240, 30, 30);
        text('LIGHT', 20, 280);
        if(leftDoorClosed){
            fill(100, 100, 100);
            quad(40, 53, 50, 395, 190, 383, 180, 53);
            fill(255, 0, 0);
        }else{
            fill(200, 0, 0);
        }
        rect(5, 190, 30, 30);
        text("DOOR", 20, 230);
    }
    
    if(leftLightOn===true&&officeSide==='right'){
        leftLightOn=false;
    }
    if(rightLightOn===true&&officeSide==='left'){
        rightLightOn=false;
    }
};

var button = function (x, y, width, height, room){
    strokeWeight(1.5);
    stroke(255, 255, 255);
    noFill();
    if(clicked === true && mouseX > x && mouseY > y && mouseX < x + width && mouseY < y + height){
        monitorRoom = room;
    }
    rect(x, y, width, height);
};

var showstage = function(){
    background(50, 50, 50);
    fill(65, 0, 0);
    rect(0, 370, 400, 30);
    
    if(rhinaRoom==='showstage'){
        pushMatrix();
        translate(150, 0);
        strokeWeight(0.25);
        fill(175, 175, 175);
        ellipse(175, 55, 20, 20);
        ellipse(225, 55, 20, 20);
        ellipse(200, 200, 110, 225);
        ellipse(200, 75, 75, 75);
        fill(165, 165, 165);
        ellipse(200, 85, 40, 40);
        fill(255, 255, 255);
        ellipse(180, 65, 15, 15);
        ellipse(220, 65, 15, 15);
        fill(0, 0, 0);
        ellipse(220, 65, 5, 5);
        ellipse(180, 65, 5, 5);
        fill(235, 235, 235);
        triangle(185, 90, 215, 90, 200, 15);
        pushMatrix();
        fill(175, 175, 175);
        rotate(-30);
        ellipse(45, 200, 75, 35);
        rotate(-35);
        ellipse(-140, 170, 75, 35);
        popMatrix();
        pushMatrix();
        rotate(30);
        ellipse(305, 0, 75, 35);
        rotate(35);
        ellipse(305, -190, 75, 35);
        popMatrix();
        ellipse(175, 340, 40, 100);
        ellipse(225, 340, 40, 100);
        popMatrix();
    }
    if(lizRoom==='showstage'){
        pushMatrix();
        translate(-150, 0);
        strokeWeight(0.25);
        fill(30, 190, 0);
        pushMatrix();
        rotate(315);
        rect(-70, 330, 35, 125, 10);
        popMatrix();
        ellipse(200, 200, 110, 225);
        arc(200, 45, 100, 25, 180, 360);
        noStroke();
        quad(170, 110, 230, 110, 250, 45, 150, 45);
        stroke(0, 0, 0);
        line(230, 110, 250, 45);
        line(170, 110, 230, 110);
        line(170, 110, 150, 45);
        pushMatrix();
        rotate(-30);
        ellipse(45, 200, 75, 35);
        rotate(-35);
        ellipse(-140, 170, 75, 35);
        popMatrix();
        pushMatrix();
        rotate(30);
        ellipse(305, 0, 75, 35);
        rotate(35);
        ellipse(305, -190, 75, 35);
        popMatrix();
        ellipse(175, 340, 40, 100);
        ellipse(225, 340, 40, 100);
        fill(255, 255, 255);
        ellipse(180, 60, 15, 15);
        ellipse(220, 60, 15, 15);
        fill(0, 0, 0);
        ellipse(220, 60, 5, 5);
        ellipse(180, 60, 5, 5);
        fill(0, 150, 0);
        strokeWeight(5);
        stroke(255, 255, 255);
        arc(200, 90, 40, 15, 220, 320);
        arc(200, 90, 40, 15, 40, 140);
        noStroke();
        ellipse(200, 90, 40, 15);
        popMatrix();
    }
    if(scadRoom==='showstage'){
        fill(195, 115, 10);
        strokeWeight(0.25);
        pushMatrix();
        rotate(315);
        rect(-70, 330, 35, 125, 10);
        popMatrix();
        ellipse(200, 200, 110, 225);
        ellipse(170, 45, 20, 20);
        ellipse(230, 45, 20, 20);
        ellipse(200, 75, 75, 75);
        pushMatrix();
        rotate(-30);
        ellipse(45, 200, 75, 35);
        rotate(-35);
        ellipse(-135, 170, 75, 35);
        fill(0, 0, 0);
        rect(-180, 155, 10, 35);
        fill(25, 25, 25);
        ellipse(-175, 190, 15, 15);
        popMatrix();
        pushMatrix();
        fill(195, 115, 10);
        rotate(30);
        ellipse(305, 0, 75, 35);
        rotate(35);
        ellipse(295, -190, 75, 35);
        popMatrix();
        fill(255, 255, 255);
        ellipse(185, 65, 15, 15);
        ellipse(215, 65, 15, 15);
        fill(0, 0, 0);
        ellipse(215, 65, 5, 5);
        ellipse(185, 65, 5, 5);
        fill(195, 115, 10);
        ellipse(175, 340, 40, 100);
        ellipse(225, 340, 40, 100);
        fill(155, 75, 0);
        strokeWeight(5);
        stroke(255, 255, 255);
        arc(200, 90, 40, 15, 220, 320);
        arc(200, 90, 40, 15, 40, 140);
        noStroke();
        ellipse(200, 90, 40, 15);
    }
    
    fill(0, 0, 0, 215);
    rect(0, 0, 400, 400);
};

var monitor = function(room){
    noFill();
    stroke(100, 100, 100);
    strokeWeight(25);
    rect(0,0,400,400);
    strokeWeight(1.5);
    stroke(255, 255, 255);
    button(200, 175, 45, 10, 'Showstage');
    button(200, 160, 30, 15, 'Backstage');
    button(200, 185, 45, 45, 'Dining Area 1');
    button(200, 230, 45, 50, 'Dining Area 2');
    button(175, 190, 25, 25, 'Bathrooms');
    button(245, 185, 35, 10, 'North Hall 1');
    button(280, 185, 45, 10, 'North Hall 2');
    button(315, 195, 10, 20, 'North Hall 3');
    button(315, 215, 10, 25, 'North Hall 4');
    button(300, 240, 40, 30, 'Private Party Room');
    button(315, 270, 10, 35, 'East Hall 1');
    button(315, 305, 10, 35, 'East Hall 2');
    button(280, 340, 45, 10, 'East Hall 3');
    rect(255, 335, 25, 25);
    button(210, 280, 10, 35, 'West Hall 1 ');
    button(210, 315, 10, 25, 'West Hall 2');
    button(210, 340, 45, 10, 'West Hall 3');
    button(235, 280, 35, 25, 'Kitchen');
    button(265, 305, 5, 30, 'Kitchen-Office Vent');
    button(245, 245, 30, 25, "The Swamp");
    rect(245, 305, 5, 15);
    button(220, 320, 30, 15, 'Supply Closet');
    button(245, 210, 50, 25, 'Laser Tag Arena');
    button(295, 225, 20, 10, 'Laser Tag Prep Room');
    button(275, 255, 25, 5, "The Swamp-PPR Vent");
    
    fill(blink, 0, 0);
    noStroke();
    textSize(13);
    ellipse(267.5, 347.5, 25, 25);
    text('YOU', 254, 372);
    if(blinkFade === 'fading out'){
        if(blink>0){
            blink-=5;
        }else{
            blinkFade = 'fading in';
        }
    }else{
        if(blink<230){
            blink+=5;
        }else{
            blinkFade = 'fading out';
        }
        
    }
    var pixel = new PixelText({
        text: monitorRoom,
        x: 140,
        y: 140,
        fill: color(255, 255, 255),
        strokeWeight: 1,
        cornerRadius: 0,
        blockSize: 1.5,
        horizontalAlign: "LEFT",
        verticalAlign: "CENTER",
        textSpacing: 3,
        rotate: 0
    });
    pixel.draw();
    
    if(monitorRoom!=='Kitchen'){
        for(var i=0;i<2500;i++) {
            (fill)(255, random(20, 40));
            var w = random(20, 23);
            var h = random(1.5, 3);
            ellipse(random(20, 380), random(10, 390), w, h);
        }
    }else{
        for(var i=0;i<variable;i++) {
            (fill)(255, random(20, 50));
            var w = random(20, 23);
            var h = random(1.5, 3);
            ellipse(random(20, 380), random(10, 390), w, h);
        }
    }
};
}

//Drawing
draw = function() {
    background(0, 0, 0);
    if(monitorUp===true){
        monitor(monitorRoom);
    }else{
        office(officeSide);
        fill(255, 255, 255);
        stroke(0, 0, 0);
        line(125, 395, 200, 380);
        line(200, 380, 275, 395);
        line(125, 398, 200, 383);
        line(200, 383, 275, 398);
        line(125, 392, 200, 377);
        line(200, 377, 275, 392);
    }
};