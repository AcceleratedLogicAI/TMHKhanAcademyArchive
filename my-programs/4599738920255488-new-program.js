 var x=200,y=200,pixelSize=5;
  
  var Pokemon = ["        rbr"];
 var colors = {//this is an example feel free to add or delete colors
  
    "g":color(55, 255, 0),
    "e":color(119, 255, 82),
    "b":color(25, 38, 26), //  black
    "r":color(43, 71, 50), // Slightly Lighter
    
};   
for(var ro = 0; ro < Pokemon.length; ro++) {
        
        for(var col = 0; col < Pokemon[ro].length; col++) {
            var character = Pokemon[ro][col];
            
            fill(colors[character]);
            stroke(colors[character]);
            if(character !== "#") {
            
            //noStroke();
            rect(x + col * pixelSize, y + ro * pixelSize, pixelSize, pixelSize);
            
            }
        }
    }