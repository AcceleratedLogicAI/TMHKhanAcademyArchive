var image1 = getImage("avatars/mr-pants-with-hat");
var image2 = getImage("creatures/Hopper-Cool");
var n=3; 
var side = 400/n; 
var images = []; 
var probability = random(0.2, 0.8);
var image1count = 0; 
var startTime = millis(); 

strokeWeight(2);

//setup
mouseClicked = function() {
    var mouseColumn = floor(mouseX/side); 
    var mouseRow = floor(mouseY/side);
    
    if (images[mouseRow][mouseColumn] === image1) {
        images[mouseRow][mouseColumn] = image2;
        image1count--; 
    } else {
        images[mouseRow][mouseColumn] = image1;
        image1count++;  
    }
    
    rect(mouseColumn*side, mouseRow*side, side, side);
    image(images[mouseRow][mouseColumn], mouseColumn*side, mouseRow*side, side, side);
    
    if (image1count === 0 || image1count === n*n) {
        println(((millis()-startTime)/1000)+" seconds"); 
    }
};

for(var row=0; row<n; row++) {
    var oneRow = [];
    for(var column=0; column<n; column++) {
        if (random(1) < probability) {
            oneRow[column] = image1;
            image1count++; 
        } else {
            oneRow[column] = image2;
        }
        rect(column*side, row*side, side, side);
        image(oneRow[column], column*side, row*side, side, side);
    }
    images.push(oneRow); 
}