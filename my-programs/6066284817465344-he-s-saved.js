// tried a easier version of pixel art :o
// gib me some ideas on what to make next cuz I'm bored
var a = 400;
var a1 = 1;
var t = 0;
draw = function() {
a -= a1;   
a1 += 0.1;
t++;
background(255, 255, 255);
scale(width/400, height/a);
var Art = function (x, y){

var PxlArt=[
"-----------------",
"-----------------",
"-----------------",
"-----------------",
"------yyyyyy-----",
"------yyyyyy-----",
"------ybyyby-----",
"------ybyyby-----",
"------yyooyy-----",
"------yyooyy-----",
"------yyyyyy-----"
];

for (var i = 0; i < PxlArt.length; i++) {
var PxlColors = PxlArt[i];
    for (var c = 0; c < PxlArt[i].length; c += 1){
        
        var PixelSize = 20;
        noStroke();
        var pixel = PxlColors[c];
        switch(pixel) {
            case "-":
                fill(255, 255, 255); // background
                break;
                case "o":
                fill(245, 87, 14); //orange
                break;
                case "y":
                fill(250, 250, 8); //yellow
                break;
                case "b":
                fill(5, 0, 0); //black
        }
                rect((c * PixelSize) + x, (i * PixelSize) + y, PixelSize+1, PixelSize+1);
    }
}
};
Art(20,20);

popMatrix();
if (t > 200){
    
    image(getImage("creatures/Winston"), 100, 100, 150, 150);
}
};