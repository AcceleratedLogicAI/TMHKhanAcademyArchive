//Credit to Gray Wolf🐺 for his tutorial on pixel art

var color1 = color(159, 242, 187);
var color2 = color(255, 255, 255);

//background
for (var i = 0; i < height; i++) {
    noStroke(); 
    fill(lerpColor(color2, color1, i / height)); 
    rect(0, i, width, 279); 
}

var x = -27;
var y = 129;

var pixelSize = 7;

var data = [
    "                       bb                     b                ",
    "         bb     b  b  bbbb                   byy               ",
    "        bbbb bbbbbbbbbbcbb              byy  byyb  b           ",
    "        bbcabaaabbbbbbbcbb               byyybyyyb yb          ",
    "        bbcaaaabbaaaaabbb                 byyybyyyyyby         ",
    "         bbaaabbccccccbab                  bbyyyyyyyyyb        ",
    "          bbbacccccccccbb                yyyyyyyyyyyybyyb      ",
    "          baaaccccccccccb               ybbbyyyyyyyyyyyby      ",
    "          baaacccbccbcccbb              b bdddddddyyyyyyb      ",
    "          bbaacccbccbccbddb               bddddddddyyyyby      ",
    "       bbbbdbaccccccccccdb                bdbdbddddyybbyb      ",
    "        bdddccccccbbbbcccdbb              bdbdbdddddbddb       ",
    "      bbbbddcccccbcccbbccddd               bbbdddddddddb       ",
    "        dddddccccbcbbbbccbbbbb            bddddddddddbb        ",
    "        bddddcccccbbbbcccd                bddddddbddbb         ",
    "       bbbbdddccbcccccccddd                bbddbbdddb          ",
    "          bdbddccbbccccbbbb                 bbdddddb           ",
    "           b bdddcccccb                       bbbbb            ",
    "              bbdddddb                                         ",
    "                bbbbb                                          "
                                       
        
        
];
var colors = {
    "a": color(255, 111, 0),//orange
    "b": color(0, 0, 0),//black
    "c": color(255, 255, 255),//white
    "d": color(227, 192, 127),//light brown 
    "y": color(255, 255, 0)//yellow
};


for(var row = 0; row < data.length; row++) {
    
    for(var col = 0; col < data[row].length; col++) {
        
        var character = data[row][col];
        
        if(character !== " ") {
        
            noStroke();
            
            fill(colors[character]);
            
            rect(x + col * pixelSize, y + row * pixelSize, pixelSize, pixelSize);
            
        }
    }
}