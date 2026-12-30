// This is a picture made completely out of words. Each object is made by its own name. It is a pretty simple picture you would see kids drawing, but I needed something simple. I'll get better. . . ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------Now 45 votes! Wow. I didn't think it would go that far. --------------------------------------------------------------------------------------------------------------------------------------
for(var x = 0; x < 400; x += 16) {
    fill(62, 118, 214);
    textSize(10);
    text("sky", x, 7);
    
    for(var y = 7; y < 325; y += 8) {
        fill(62, 118, 214);
        text("sky", x, y);
    }
} // The sky

for(var x = 0; x < 400; x += 25) {
    fill(49, 117, 55);
    text("grass", x, 325);
    
    for(var y = 325; y < 404; y += 6) {
        fill(49, 117, 55);
        text("grass", x, y);
    }
} // The grass

for(var x = 178; x < 233; x += 24) {
    fill(82, 48, 48);
    text("trunk", x, 200);
    
    for(var y = 200; y < 390; y += 6) {
        fill(82, 48, 48);
        text("trunk", x, y);
    }
} // The trunk

var leaf = function(x, y) {
    fill(28, 227, 34);
    text("leaves", x, y);
}; // The leaf function

leaf(200, 95); // Detailed leaves
leaf(168, 95);
leaf(235, 95);
leaf(182, 88);
leaf(216, 88);
leaf(267, 95);
leaf(135, 95);
leaf(151, 88);
leaf(249, 88);
leaf(200, 81);
leaf(233, 81);
leaf(166, 81);
leaf(187, 74);
leaf(221, 74);
leaf(246, 206);
leaf(282, 206);
leaf(265, 213);
leaf(152, 206);
leaf(117, 206);
leaf(128, 213);
leaf(310, 170);
leaf(310, 177);
leaf(303, 184);
leaf(297, 191);
leaf(198, 205);
leaf(303, 163);
leaf(300, 156);
leaf(290, 149);
leaf(292, 142);
leaf(296, 135);
leaf(301, 128);
leaf(304, 121);
leaf(312, 114);
leaf(313, 107);
leaf(304, 100);
leaf(300, 93);
leaf(284, 86);
leaf(269, 79);
leaf(250, 72);
leaf(233, 65);
leaf(98, 191);
leaf(94, 184);
leaf(85, 177);
leaf(89, 170);
leaf(92, 163);
leaf(93, 156);
leaf(101, 149);
leaf(105, 142);
leaf(92, 135);
leaf(85, 128);
leaf(79, 121);
leaf(80, 116);
leaf(83, 109);
leaf(87, 102);
leaf(102, 95);
leaf(117, 88);
leaf(132, 81);
leaf(152, 74);
leaf(199, 64);
leaf(162, 64);
leaf(182, 57);
leaf(215, 57);

for(var x = 112; x < 291; x += 33) {
    fill(28, 227, 34);
    text("leaves", x, 102);
    
    for(var y = 102; y < 200; y += 6) {
        fill(28, 227, 34);
        text("leaves", x, y);
    }
} // Leaves in the middle

var sun = function (x, y) {
    fill(255, 225, 0);
    text("sun", x, y);
}; // Sun function

sun(11, 10); // Detailed sun
sun(27, 10);
sun(43, 10);
sun(22, 4);
sun(38, 4);
sun(50, 16);
sun(34, 16);
sun(17, 16);
sun(2, 16);
sun(2, 22);
sun(18, 22);
sun(34, 22);
sun(54, 22);
sun(54, 28);
sun(37, 28);
sun(20, 28);
sun(6, 28);
sun(-9, 28);
sun(53, 34);
sun(34, 34);
sun(15, 34);
sun(-1, 34);
sun(51, 40);
sun(35, 40);
sun(19, 40);
sun(1, 40);
sun(47, 46);
sun(29, 46);
sun(9, 46);
sun(44, 52);
sun(44, 52);
sun(28, 52);
sun(13, 52);
sun(36, 58);
sun(19, 58);

var shadow = function (x, y) {
    fill(38, 27, 27);
    text("shadow", x, y);
}; // Shadow function

shadow(206, 390); // Detailed shadow of tree
shadow(247, 390);
shadow(221, 396);
shadow(258, 396);
shadow(239, 402);
shadow(276, 402);