/**
    
    So there are multiple things you can make using OOP, such as:
    * Buttons,
    * Particles,
    * Player/AI function,
    * Block,
    * etc.
    
    But we'll be making buttons, since that is one of the easiest things to do.
    
    
**/

/** If you are making a rectangle or square button, I'd suggest setting the rect mode to 'CENTER' **/
rectMode(CENTER);
/**
    
    The reason why I have it like this is because it's easier to position. Like if you wanted to put a button in the exact middle of the canvas, with rectMode at 'CORNER', you'll have to put it at the center of the canvas, then subtract half of the width from it. Something goes for the height.
    But with it at 'CENTER', you can just put it in the middle and have it already at the right place.
    When rectMode is at 'CENTER', it's also easier to add designs to the button.
    
    Although there are some times when having it set at 'CORNER' would be better.
I used it at 'CORNER' to make these buttons: https://www.khanacademy.org/computer-programming/aureia-homepage/6384566526984192
    
**/

/** Next, give your function a name. Since we are making buttons, I'm going to name my 'Button'. This is our 'constructor function'. **/
function Button (x, y, w, h, txt, func) {
    /**
        Now in the parentheses put all the arguments that you want to be able to change ever time you add a new button (or whatever you're using this for)
        
        I always want to be able to change: the x position, the y position, the width* of the button, the height* of the button, the text on the button, and what happens after you click the button.
        
        Now I already added them, but you can add/remove any of them to be what you like and you can change all of them if the thing that you want to make requires different things.
        
        * If it's a circle button, then I just use 's' for the size of the button.
    **/
    
    /**
        
        Now we need to actually attach the arguments to the Button object.
        
        We'll be using a keyword called 'this.' And 'this.' will refer to the current object instance.
        
        So add 'this.Something = one of the same arguments above', like so.
        
    **/
    
    // This is for the x position of the button
    this.x = x;
    
    // This is for the y position of the button
    this.y = y;
    
    // This is for the width of the button
    this.w = w;
    
    // This is for the height of the button
    this.h = h;
    
    // This is for the text on the button
    this.txt = txt;
    
    // This is for the function of the button
    this.func = func;
    
    /**
        
        Now we'll add things that we don't need to change for every button (or for whatever you are making).
        
        Like to check if the mouse is over the button.
        
    **/
    
    // This is for checking if the mouse is over the button or not
    this.mouseOver = false;
    
    /**
        
        You can add more than this, like: addedS (to make the buttons bigger when hovered on), colors (for changing the color of the button when hovered on), etc. But we'll keep it simple. :P
        
    **/
    
}
/**
    Now to make a function that activate the function when clicked. For that we'll put the name of the constructor function, then '.prototype.' then the name of the function, which I usually name 'clicked'.
    Look below to see what it should look like when it's done.
**/
Button.prototype.clicked = function () {
    // If the mouse is over and you click, then...
    if (this.mouseOver) {
        this.func(); // ...Activate the function
    }
};

/**
    
    Now we need to make one that draws the button.
    We do it the same way as the function above, just give it a new name. Usually 'draw' or 'display' are the ones that people use.
    
**/
Button.prototype.display = function () {
    
    /**
        Now you can design the button how ever you'd like. But I'm going just make a simple button.
        REMINDER: Make sure to use 'this.' for things. Otherwise it won't be attached to the buttons if you make multiple of them.
    **/
    
    noStroke(); // Makes it so the button doesn't have stroke
    fill(255, 0, 0); // Makes the button red
    rect(this.x, this.y, this.w, this.h); // Makes the button shape
    
    fill(0); // The color of the text
    textSize(20); // The size of the text
    textAlign(CENTER, CENTER); // Align the text to the center of the button
    text(this.txt, this.x, this.y); // The text on the button
    
    /** Now every button has to make the cursor change to a pointer. :P This is how to do it. **/
    if (this.mouseOver) {
        cursor("pointer");
        /** Please go down to the draw function... **/
    }
    
    /** We need to now define the mouseOver **/
    this.mouseOver = mouseX >= this.x - this.w / 2 &&
                     mouseX <= this.x + this.w / 2 &&
                     mouseY >= this.y - this.h / 2 &&
                     mouseY <= this.y + this.h / 2;
    
    /** This makes it so that 'this.mouseOver' is within the button's borders **/
    
};

/**
    
    You can add as many functions like this as needed
    Now to create the button. We need to give it a unique name.
    Then add ' = new Button();'
    Then in the parentheses, add the values.
    
**/

var name = new Button(200, 200, 100, 50, "Hello!", function () {
    _clearLogs(); // Makes the logs clear so it doesn't keep adding the message
    println("It works!"); // Just makes a message in the print line.
});

/** Now to make the button be able to be clicked. **/
mouseClicked = function () {
    /** We need to add the button's name then the clicked function **/
    name.clicked();
};

/** Now to draw everything. **/
draw = function () {
    
    /** ...Now in the draw function we need to change the cursor back to default **/
    cursor("default");
    
    // The background
    background(255);
    
    /** now to display the button **/
    name.display();
    
};





