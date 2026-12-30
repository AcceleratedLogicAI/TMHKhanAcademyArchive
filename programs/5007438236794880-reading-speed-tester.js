

var readingSpeed = 3;
// 1 - impossible, 2 - very hard, 3 - kinda hard, 4 - medium, 5 - easy, 6+ - very easy




// {
var message;

message = "p Sixty degrees that come in threes, watches from within birch trees. Saw his own dimension burn, misses home and can't return. Says he's happy, He's a liar. Blame the arson for the fire. God of mischief, God of thrills. God we're all so sick of Bill!".split(" ");

message.push('Did you catch everything?\nIf not, worry not! You can make the reading speed variable in the code higher to give you more time.');

message[0] = "Ready? This will test your reading speed! Good Luck!";



var word = 0;
var letter = 0;
fill(0, 0, 0);
textFont(createFont('monospace'), 30);
textAlign(CENTER, CENTER);

draw = function() {
    background(255, 255, 255);
    letter ++;
    
    if (letter > message[word].length * readingSpeed) {
        letter = 0;
        word ++;
    }
    
    text(message[word], 0, 0, 400, 400);
};
// }

