{ellipse(500,500,1,1);
var displayArt = function(bitmap, palette, pixelSize) {
    var char = "";
    var amt = 1;
    var len = 0;
    var x = 0;
    noStroke();
    for (var i = 0; i < bitmap.length; i++) {
        x = 0;
        for (var j = 0; j < bitmap[i].length; j++) {
            amt = 1;
            char = bitmap[i].charAt(j);
            fill(palette[char]);
            if (j === bitmap[i].length - 1 || !Number(bitmap[i].charAt(j + 1))) {
                rect(j * pixelSize + x * pixelSize, i * pixelSize, pixelSize, pixelSize);
            } else {
                amt = "";
                while (!!Number(bitmap[i].charAt(j + 1)) || bitmap[i].charAt(j + 1) === "0") {
                    amt += bitmap[i].charAt(j + 1);
                    j ++;
                }
                len = amt.length;
                amt = Number(amt);
                x += amt - len - 1;
            }
        } 
    }
};
{
{
var SS = 18;
var pixelSize = 9.67;
var palette = {
    " " : color(255, 255, 255),
    "a" : color(255, 0, 0),
    "e" : color(0, 0, 0),
    "i" : color(255, 187, 0),
    "o" : color(0, 0, 0),
    "u" : color(204, 160, 0),
    "z" : color(0, 0, 0),
    "x" : color(255, 255, 255),
    "w" : color(255, 217, 0),
    "q" : color(255, 179, 0),
    "t" : color(255, 208, 0),
};
} // Palette & Size
var bitmap = [
    '                              qq',
    '                              qwq',
    '                              qqwq',
    '                     qq        qqqq',
    '                     qwqqq     qiiit',
    '                     qqwwqqq   tuiit',
    '      eo              qqwwiuii  tuiit',
    '     eieo              qqqtiuueoooeiit',
    '    eiieeo o            qqiuiiiiiiiioo',
    '   eiieeeooeo tt         qiiiiiiiiiiiie',
    '  eiieeeeeoeeouut         tiiiiiiiiiiiie',
    ' eiieeeeeoeeeeutut  tttttteiiiiiiieeeiie',
    'eiieeeeeo oeeutttutteeuueoeuqiiiiiiexiiee',
    'oeeeeeeo   oet  uuteiiiuieiiuqiiiiieeiiie',
    ' oeeeeo     o  teuuiiiiuieiiiiaaiiiiiiiie',
    '  oeeo       eeoeioooiiiieiiiiaaiiiiiiie',
    '   oo     teeeieioiiiiiiiieiiiiiiiiiiio',
    '          teiiieoiiieiiiiiiiiiiiiiiiie',
    '           toooeoiieteiiiiiiiiiiiiiio',
    '               ooooteeiiiiiiiiiieooe',
    '                oeeeiiiiiiiooo',
    '                 oiiiiiiooo',
    '                  oooooo'
        ];
{var num = SS;
draw = function() {
background(255, 255, 255);
pushMatrix();
translate(1, 63);
if(num === 1){
displayArt(bitmap, palette, pixelSize);
popMatrix();
}
if(frameCount % 0 === 0){
        num++;
    }
if(num > 1){
        num = 1;
    }
};} // FPS
} // Code
}

// Thx to Willi Boi and The Multiverse Hero [TMH] for their comments. Very motivating!