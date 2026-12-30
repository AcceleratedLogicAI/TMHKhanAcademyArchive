/**
 * I was trying to find a way to get an image for dyed leather armor in Minecraft, but I couldn't find one anywhere that allowed colors that you can't get in survival. So, I made my own.
 * To use this, adjust the values below. You can then right click the item to copy or save it! The println also gives you the number to use for the dyed_color component, so using commands you can bring the color into the game.
**/


var item = "helmet"; // helmet, chestplate, leggings, boots, or horse
var dyeColor = color(160, 101, 64);


size(160, 160, P2D);
noStroke();

var imgBitmaps = {
    helmet: [
        "",
        "",
        "",
        "     aa  aa",
        "    ad    fb",
        "   aec    efb",
        "   adc    eeb",
        "   adda  bfeb",
        "   ada    beb",
        "   ada    bfb",
        "   aeb    bfb",
        "    ab    bb"
    ],
    
    chestplate: [
        "",
        "",
        " aaaaa    aaaaa",
        " accda    accda",
        " acddea  aecdda",
        " adddceaaedddda",
        " afedccecdddefa",
        " bbfccceddddfbb",
        "   bccdfedddb",
        "   bdcdedddeb",
        "   bdddfeddeb",
        "   beddeddeeb",
        "   bfeefeeefb",
        "    bfefeefb",
        "     bbbbbb"
    ],
    
    leggings: [
        "",
        "",
        "    aaaaaaab",
        "   acccccddfb",
        "   accdddddeb",
        "   acddeeddeb",
        "   acdebbfcdb",
        "   a  b  b  b",
        "",
        "",
        "   a  b  b  b",
        "   aefb  befb",
        "   bffb  bffb",
        "   bbbb  bbbb"
    ],
    
    boots: [
        "",
        "",
        "",
        "    aaa  aaa",
        "   accb  accb",
        "   accb  acdb",
        "   acdb  addb",
        "   addb  addb",
        "   adeb  addb",
        "   dd      de"
    ],
    
    horse: [
        "",
        "",
        "",
        "           A",
        "           AAB",
        "          AC AB",
        "         ACCACB",
        "         AABZZZ",
        "  DDAYXXYABZ",
        " DEEBYWXVZZZ",
        " AEBZVXWYZEAE",
        " EBZZVXXUZBEB",
        " BBBBUTTUZBBE",
        " ZZZZZZZZZZZZ"
    ]
};
var overlayBitmaps = {
    helmet: [
        "",
        "",
        "",
        "       aa",
        "      acca",
        "      acda",
        "      adea",
        "       aa",
        "      0000",
        "      0000",
        "      0000"
    ],
    
    chestplate: [],
    
    leggings: [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "    aa    aa",
        "   acdb  acdb",
        "   addb  addb",
        "    aa    aa"
    ],
    
    boots: [
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "  a  db  ad  b",
        " accdeb  aedcdb",
        " addebb  bbddeb",
        " abbb      bbbb"
    ],
    
    horse: []
};
var palette = {
    a: color(83),
    b: color(53),
    c: color(207),
    d: color(179),
    e: color(150),
    f: color(115),
    
    A: color(206),
    B: color(154),
    C: color(233),
    D: color(217),
    E: color(197),
    
    T: color(64, 24, 0),
    U: color(115, 66, 19),
    V: color(128, 74, 21),
    W: color(112, 41, 0),
    X: color(128, 49, 0),
    Y: color(149, 101, 43),
    Z: color(52, 34, 22)
};
var overlayPalette = {
    a: color(52, 33, 21),
    b: color(33, 21, 13),
    c: color(149, 94, 59),
    d: color(114, 72, 46),
    e: color(85, 53, 33),
    0: color(7, 4, 3)
};

background(0, 0);
var arr = imgBitmaps[item];
var overlayArr = overlayBitmaps[item];
for (var i = 0; i < arr.length; i ++) {
    for (var j = 0; j < arr[i].length; j ++) {
        if (palette[arr[i][j]]) {
            fill(blendColor(palette[arr[i][j]], dyeColor, MULTIPLY));
            // fill(palette[arr[i][j]]);
            rect(j*10, i*10, 10, 10);
        }
    }
}
for (var i = 0; i < overlayArr.length; i ++) {
    for (var j = 0; j < overlayArr[i].length; j ++) {
        if (overlayPalette[overlayArr[i][j]]) {
            fill(overlayPalette[overlayArr[i][j]]);
            // fill(blendColor(palette[overlayArr[i][j]], dyeColor, MULTIPLY));
            rect(j*10, i*10, 10, 10);
        }
    }
}

enableContextMenu();

function padZero(val, minLength) {
    if (val.toString().length < minLength) {
        var newStr = "";
        for (var i = val.toString().length; i < minLength; i ++) {
            newStr += "0";
        }
        newStr += val;
        return newStr;
    }
    return val;
}

var colorHex = "#" + padZero(red(dyeColor).toString(16), 2).toUpperCase() + padZero(green(dyeColor).toString(16), 2).toUpperCase() + padZero(blue(dyeColor).toString(16), 2).toUpperCase();
var colorNum = red(dyeColor) * 256 * 256 + green(dyeColor) * 256 + blue(dyeColor);
println("RGB: (" + red(dyeColor) + ", " + green(dyeColor) + ", " + blue(dyeColor) + ")");
println("HEX: " + colorHex);
println("dyed_color component: " + colorNum);
