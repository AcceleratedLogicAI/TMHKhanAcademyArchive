/** 
 For Jonathan's Pokemon event
**/
   
   
   var x=128,y=138,pixelSize=5;
  
   var Pokemon=[
    
    "              b  b                 ",
    "              b bb bb              ",
    "          bbb  bb bb               ",
    "         baaabbbbb                 ",
    "        baabbaaaabb                ",
    "       bccbaaaaaaaab               ",
    "       bccdaaaaccaaab              ",
    "       bcdbaaacddcabab             ",
    "        bcdbbadbddbacab            ",
    "        bcbeebbddcbaaab            ",
    "        bbeefeebcccaaaab           ",
    "       bfeeeeeffbcbaaaab           ",
    "       beeeeffbbbbccaab            ",
    "        bffffbcccccccb             ",
    "         bbbbaaacccccbbbb          ",
    "        bbcaaaaaaccccbccb          ",
    "       beebcaaaaccccbccb           ",
    "        beebbcccccbbbbb            ", 
    "         bbccbbbbbfcb              ",
    "           bb bccccb               ",
    "               bbbb                "

   
   //quackboom
   
   
   
   
   
   ];
   var colors = {
  
    "a": color(255, 208, 0),//yellow
    "b": color(0, 0, 0),//black
    "c": color(207, 177, 4),//darker yellow 
    "d": color(255, 255, 255),//white 
    "e": color(207, 186, 93),//light brown
    "f": color(148, 129, 52)//darker brown

    
    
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