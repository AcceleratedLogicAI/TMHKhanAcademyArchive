
// A custom font based on artwork by Lindsey Vansant (spin off)


// FONT CODE

var glyphs = {
    a:0x0C98DF31,
    b:0x192F463E,
    c:0x0C98422E,
    d:0x1928C65C,
    e:0x1F0E423F,
    f:0x1F1E4210,
    g:0x0C984E2E,
    h:0x031BE631,
    i:0x1E42109F,
    j:0x0EA10A4C,
    k:0x236E4A31,
    l:0x1108420F,
    m:0x0CDAD6B1,
    n:0x239AD671,
    o:0x0C98C62E,
    p:0x1D1CDA10,
    q:0x0C98D64D,
    r:0x1D1CDA31,
    s:0x1D160A2E,
    t:0x1F421084,
    u:0x0318C62E,
    v:0x0318C944,
    w:0x031AD6EC,
    x:0x2316DA31,
    y:0x2314984C,
    z:0x1E13221F,
    '0':0x1D18C62E,
    '1':0x0CA1084F,
    '2':0x1920BA0F,
    '3':0x1D13062E,
    '4':0x0CA97C42,
    '5':0x3D0F062E,
    '6':0x19287A2E,
    '7':0x1F110884,
    '8':0x1D1B262E,
    '9':0x1D19B426,
    ',':0x00001088,
    '.':0x00000008,
    "'":0x08400000,
    '"':0x14A00000,
    ':':0x00401000,
    '*':0x00A22800,
    '!':0x08421004,
    '?':0x0C919004,
    '-':0x00070000,
    '+':0x00471000,
    '=':0x00F07800,
    '/':0x04221108,
    '(':0x04421082,
    ')':0x10421088,
};
    
function drawLetter(ltr, x, y, z){
    // assumes lower case!
    z = z || 2;
    var gl = glyphs[ltr] || 0;
    if (gl>0){
        for (var yy=6; yy--;){
        for (var xx=5; xx--;){
            if (gl & 1){
                rect(x+xx*z, y+yy*z, z, z);
            }
            gl /= 2;
        }
        }
    }
}

function drawText(txt, x, y, z){
    txt = txt.toString().toLowerCase();
    for (var i=0; i<txt.length; i++){
        drawLetter(txt[i], x, y, z);
        x += z*6; 
    }
}




// DEMO CODE

stroke(0, 90, 255);
fill(0, 90, 255);
drawText("a custom font", 40, 50, 4);

noStroke();
fill(110);
drawText("based on artwork by lindsey vansant", 26, 90, 1.6);

fill(15);
drawText("abcdefghij", 20, 140, 6);
drawText("klmnopqrst", 20, 190, 6);
drawText("wxyz 01234", 20, 240, 6);
drawText("!,.? 56789", 20, 290, 6);
drawText('"' + "':+-*/=()", 20, 340, 6);
