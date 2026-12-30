/*
A very simple logo that you can feel free to use. 
*/

var scene = "logo";


//The stuff thats in the logo
var logo = function(){
    
    //The color of the text
    this.fade = 0;
    
    //Gets the width and height of the canvas
    this.width = width;
    this.height = height;
    
    
    //The words to display
    this.words = function(){
        
        //Prevents anything else form getting affected
        pushMatrix();
        pushStyle();
        
        //Color
        fill(this.fade);
        
        //Text should fit into any screen size
        textSize(width / 10);
        textAlign(CENTER, CENTER);
        
        //The words set to be centered
        text("[Name]\nPresents", this.width/2, this.height/2);
        
        popStyle();
        popMatrix();
        
        
    };
    
};

//Draws the logo
logo.prototype.draw = function() {
    
    pushMatrix();
    
    //The background
    background(0, 0, 0);
    
    //Calls the words to the screen
    this.words();
    
    //Starts increasing the color of the word so you can see them
    this.fade++;
    
    popMatrix();
    
    //If the color is greater than a certain amount go to the home screen
    if (this.fade > 200){
        scene = "home";
    }
    
    
};

//Makes a new logo
var l = new logo();

draw = function() {
     
    l.draw();
    
    //What to do if the logo is over
    if (scene === "home"){
        
        background(255,255,255);
        
        fill(0,0,0);
        textAlign(CENTER, CENTER);
        textSize(width/10);
        text("Program here", width/2, height/2);
    }
    
};