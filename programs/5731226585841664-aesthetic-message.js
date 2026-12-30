/*

Write a message and have it display ~aesthetic~

*/
var message = "Hey ,,, the person who sent u this wanted u to know ... you're cute :3 <3333 ";

// ----------------------------------------------------------
var text_array = message.split(" ");

// Settings
textAlign(CENTER, CENTER);
colorMode(HSB);

// Adjustable dials
var step = 0.025;
var N = text_array.length;
var upper = 1.3;
var max_size = 100;
var color_modulus = 3 * Math.PI;

var counter = 0;
draw = function() {

    // Background color
    background(map(counter % color_modulus, 0, color_modulus, 0, 255), 20, 255);
    
    // Display text
    pushMatrix();
    translate(width / 2, height / 2);
    textSize(39);
    
    for(var i = 0; i < N; i ++) {
        fill(0, 0, 0, 0);
        // If counter close in index
        if(i <= counter && counter <= i + upper) {
            // Fill
            fill(0, 0, 0, map(counter - i, 0, upper, 255, 0));
            // Size
            textSize(map(counter - i, 0, upper, 0, max_size));
        }
        // Draw the text centered
        text(text_array[i], 0, 0);
    }
    popMatrix();
    
    // Update counter
    counter = (counter + step) % N;
};

