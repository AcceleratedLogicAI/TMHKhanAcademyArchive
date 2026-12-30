//07/06/2024 Programmed By Adin
//Subscribe: https://www.khanacademy.org/computer-programming/my-subpage/6583721725313024

background(70);

var x = -9;

var y = 98;

var pixelSize =  5.5;

var batman = [
    
    
    "---------------------------ga-----------------ga",
    "--------------------------gaea---------------gaea",
    "--------------------------gaea---------------gaea",
    "-------------------------gaeada-------------gaeada",
    "------------------------gaeadaaa-----------gaeadaaa",
    "------------------------gaeadaaa-----------gaeadaaa",
    "-----------------------gaeadaaaaaa-------gaeadaaaaaa",
    "-----------------------gaeadaaaaaaaa---gaeadaaaaaaaa",
    "----------------------gaeadaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "----------------------gaeadaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeadaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeadaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeadaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeadaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeadaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeadaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeadaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeadaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeadaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeadaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeaaddaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "---------------------gaeaabbbjjaaaaaaaaaaaaabbbjjaaaaa",
    "---------------------geaabkbbbjjjaaeaaaaaabbkbbbjjaaaa",
    "---------------------geabbbbbbbbjjaaeaaaabbbbbbbbjjaaa",
    "---------------------geaabbbbbjjjaaeedaaaabbbbbbjjaaaa",
    "---------------------gaeaabbjjjaaaaeeedaaaaabbjjjaaaaa",
    "---------------------gaeaaaaaaaaaaeeeeaaaaaaaaaaaaaaaa",
    "---------------------gaaeadaaaaaaaegeedaaaaaaaaaaaaaaa",
    "----------------------gaeaadaaaaaeegeedaaadaaaaaaaaaa",
    "----------------------gaeeeadaadeegggeaaaaadaaaaaaaaa",
    "----------------------gaeehhhhcceeeegedaaaaiiiiiiaaaa",
    "----------------------gahhhcccccccceeedahiiiihihiiiaa",
    "----------------------gahccccccccccchhhhihhhhhhhhhiaa",
    "-----------------------ghcccccccccccccccchchchchhiia",
    "-----------------------ghccccccccccccccccccccchchhia",
    "-----------------------ghcccccccccccccccccccccchhiia",
    "-----------------------ghccccccccccccccccccccccchhia",
    "-----------------------gccccccccccccccccccccchchhiia",
    "----------------------gacccccccccccccccccccccchchhiaa",
    "---------------------gaeccccccccccccccccccccccchhiiaaa",
    "-------------------ggeadccccccccccccccccccccchchihiaaaaa",
    "---------------ggeadaaaaccccccccccccccccchchchihiiiaaaaaaaaa",
    "---------gggggggadaaaaaaaacccccccccccccchhhhihiiiaaaaaaaaaaaaaaaaa",
    "------gggeadaaaaaaaaaaaaaaaacccccccccchhhhiiiiiaaaaaaaaaaaaaaaaaaaaaaa",
    "---ggeadaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "--geadaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "-geadaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "-geadaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "-geadaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "-geadaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "-geadaaaaaaaaaaaaaaaaaaaaaakaaaaaaakaakaaaaaaakaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "-geadaaaaaaaaaaaaaaaaaaaaaaakkaaaaaakkaaaaaakkaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "-geadaaaaaaaaaaaaaaaaaaaaaakkkkkaaakkkkaaakkkkkaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "-geadaaaaaaaaaaaaaaaaaaaaakkkkkkkkkkkkkkkkkkkkkkaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  
];

var colors = {

    "a": color(0, 0, 0),
    
    "b": color(255, 255, 255),
    
    "c": color(200, 150, 100),
    
    "d": color(50, 50, 50),
    
    "e": color(100, 100, 100),
    
    "f": color(255, 255, 255),
    
    "g": color(140, 140, 140),
    
    "h": color(180, 130, 80),
    
    "i": color(160, 110, 60),
    
    "j": color(200, 200, 200),
    
    "k": color(255, 255, 0)

};

for (var X = 0; X < batman.length; X++) {
        
        for (var Y = 0; Y < batman[X].length; Y++) {
            
            var drawBatman = batman[X][Y];
            
            if (drawBatman !== "-") {
                
                noStroke();
                
                fill(colors[drawBatman]);
                
                rect(x + Y * pixelSize, y + X * pixelSize, pixelSize, pixelSize);
                
            }
            
        }
            
    }
    
fill(0, 0, 0, 150);
//rect(0, 0, 400, 400);

//13th on the hot list!!