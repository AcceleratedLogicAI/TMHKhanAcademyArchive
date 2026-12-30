/**Probably a new sub page
 */
 

//Color Variables (Cause I'm lazy and don't want to copy and paste the color codes over and over)
{
    var black = color(21, 22, 23); //Blackish    
    var coral = color(243, 108, 125); //Coralish pink  
    var greyBlue = color(134, 150, 163); //Grey/blue/teal color 
    var hair = color(112, 78, 67); //brown hair
    var hairII = color(89, 56, 45); //hair shadow  
    var lime = color(177, 217, 165); //Green    
    var peach = color(251, 203, 193); //Peachish color    
    var pinkish = color(177, 57, 129); //Dark purplish pink 
    var pinkishII = color(150, 46, 109); //Darker purplish pink 
    var pinkishIII = color(222, 151, 193); //Pinkish highlight
    var purple = color(188, 152, 198); //Light purple
    var purpleII = color(158, 116, 179); //Darker purple    
    var skin = color(250, 199, 176); //main skin tone
    var skinII = color(255, 172, 153); //darker shadow
    var skinIII = color(242, 126, 100); //darkest shadow
    var white = color(237, 237, 237); //Whitish
    var whitish = color(212, 212, 212);
    
    var pO = color(229, 151, 123);
var lPink = color(240, 180, 173);
var yellow = color(207, 167, 39);
var yellowII = color(179, 141, 29);
var greenish = color(146, 203, 177);
var azul = color(103, 184, 193);
var sage = color(124, 142, 118);
var sageII = color(96, 117, 89);
var sageIII = color(153, 171, 147);
var backCol = color(247, 225, 207);

}

//Font Alphabet Variables (Cause I have PTSD from the KA fonts being wonky so I decided to make my own)
{
    /**
 * h (variations of h) = xPos
 * v (variations of v) = yPos
 * sc (variations of sc) = scale
 * The roman numerals are what # the letter is in the alphabet
 */
var A = function (h, v, sc, colorI) {
      pushMatrix();
    translate (h, v); //
    scale(sc); //

strokeWeight(20);
noFill();
stroke(colorI);
line(214,68, 232,139);
line(214,68, 194,139);
line(228,128, 198,128);
noStroke();
popMatrix();
    
};

var B = function (hII, vII, scII, colorII) {
    pushMatrix();
    translate (hII, vII); //
    scale(scII); //
    
    strokeWeight(20);

noStroke();
fill(colorII);
rect(166,58, 20,91, 25);

noFill();
stroke(colorII);
rect(176,103, 40,35, 40);
rect(176,67, 35,35, 40);

noStroke();
fill(colorII);
rect(177,129, 21,20);
rect(177,58, 21,20);

popMatrix();
};

var C = function (hIII, vIII, scIII, colorIII) {

pushMatrix();
scale(scIII); //
translate(hIII, vIII); //
noFill();
stroke(colorIII);
strokeWeight(20);
arc(200,83, 60,70.5, 45,315);

noStroke();
popMatrix();


};

var E = function (hV, vV, scV, colorV) {
    pushMatrix();
    translate (hV, vV); //
    scale(scV); //
    
noStroke();
fill(colorV);

rect(166,58, 20,91, 25);
rect(166,129, 50,20, 40);
rect(166,93.5, 40,20, 40);
rect(166,58, 50,20, 40);

popMatrix();
};

var H = function (hVIII, vVIII, scVIII, colorVIII) {
    pushMatrix();
    translate (hVIII, vVIII); //
    scale(scVIII); //
    
noStroke();
fill(colorVIII);

rect(184,58, 20,91, 25);
rect(223,58, 20,91, 25);
rect(185,108, 50,20, 40);

popMatrix();
};

var I = function (hIX, vIX, scIX, colorIX) {
    pushMatrix();
    translate (hIX, vIX); //
    scale(scIX); //

noStroke();
fill(colorIX);
rect(166,58, 20,91, 25);

popMatrix();
};

var L = function (hXII, vXII, scXII, colorXII) {
     pushMatrix();
    translate (hXII, vXII); //
    scale(scXII); //
    
noStroke();
fill(colorXII);

rect(166,58, 20,91, 25);
rect(166,129, 50,20, 40);

popMatrix();
};

var O = function (hXV, vXV, scXV, colorXV) {
    
    pushMatrix();
scale(scXV); //
translate(hXV, vXV); //
noFill();
stroke(colorXV);
strokeWeight(20);
ellipse(200,83, 60,70.5);

noStroke();
popMatrix();
    
};

var R = function (hXVIII, vXVIII, scXVIII, colorXVIII) {
        pushMatrix();
    translate (hXVIII, vXVIII); //
    scale(scXVIII); //

strokeWeight(20);

noStroke();
fill(colorXVIII);
rect(166,58, 20,91, 25);
rect(177,58, 21,19);

noFill();
stroke(colorXVIII);
rect(176,67, 40,35, 40);
line(193,103, 216,139);

noStroke();
popMatrix();

};

var S = function (hXIX, vXIX, scXIX, colorXIX) {
pushMatrix();
scale(scXIX);
translate(hXIX, vXIX);
noFill();
stroke(colorXIX);
strokeWeight(20);
arc(200,83, 30,30, 90,331);
arc(200,119, 40,40, -80,154);
noStroke();
popMatrix();

};

var T = function (hXX, vXX, scXX, colorXX) {
    
    pushMatrix();
    translate (hXX, vXX); //
    scale(scXX); //
    
noStroke();
fill(colorXX);

rect(202.5,58, 20,91, 25);
rect(183,57, 60,20, 40);

popMatrix();
    
};

var U = function (hXXI, vXXI, scXXI, colorXXI) {
    pushMatrix();
    translate (hXXI, vXXI);
    scale(scXXI);
noFill();
stroke(colorXXI);
strokeWeight(20);
arc(200,123, 40,40, 0,180);
noStroke();
fill(colorXXI);
rect(169.5,58, 20,71, 25);
rect(210,58, 20,71, 25);
popMatrix();
};

var W = function (hXXIII, vXXIII, scXXIII, colorXXIII) {
        pushMatrix();
    translate (hXXIII, vXXIII); //
    scale(scXXIII); //

strokeWeight(20);
noFill();
stroke(colorXXIII);
line(213,68, 230,139);
line(213,68, 196,139);

line(247,68, 230,139);
line(179,68, 196,139);


noStroke();
popMatrix();
    
};

var X = function (hXXIV, vXXIV, scXXIV, colorXXIV) {
        pushMatrix();
    translate (hXXIV, vXXIV); //
    scale(scXXIV); //

strokeWeight(20);
noFill();
stroke(colorXXIV);
line(194,68, 232,139);
line(232,68, 194,139);

noStroke();
popMatrix();

};

}

//Cursive Letters Variables
{
    var t = function (xPos, yPos, col) {
     pushMatrix();
translate(xPos, yPos);
//t
noFill();
stroke(col);
strokeWeight(5);
rect(287,50, 1,50, 10);
rect(277,70, 20,1, 20);
arc(296,102, 16,12, 20,180);

noStroke();
popMatrix();   
        
    };
    
    var o = function (xPosII, yPosII, colII) {
        
        pushMatrix();
translate(xPosII, yPosII);
noFill();
stroke(colII);
strokeWeight(5);
//o
ellipse(313,93,20,30);
arc(320,83, 20,12, -2,180);

noStroke();

popMatrix();
    };
    
}

background(backCol);

noStroke();

fill(pO);
ellipse(160,380,300,300);
rect(10,380, 300,300);
//Me
{
//Hair behind the head
{
fill(hair);
rect(87,260, 126,356, 100);

fill(hairII);
rect(95,292, 110,225);
rect(195,292, 10,225);
}

//Ears
{
fill(skinII);
rect(83,335, 134,25, 100);
fill(skinIII);
rect(89,342.5, 122,10, 100);
}

//Neck
{
fill(skinIII);
rect(130,383, 40,55);
fill(skinII);
rect(130,424, 40,70,40);
}

//Head shape (middle is at x=150)
{
fill(skinII);
rect(100,270, 100,150, 100);
fill(skin);
rect(100,297, 100,115, 100);
}

//Eyes
{
fill(black);
rect(125,335, 10,15, 10);
rect(165,335, 10,15, 10);
fill(white);
ellipse(129,340, 5,5);
ellipse(169,340, 5,5);
}

//Nose
{
fill(skinIII);
rect(138,357, 22,10, 30);
fill(skinIII);
rect(142,340, 14,30, 30);

fill(skinII);
rect(138,357, 22,8, 30);
fill(skinII);
rect(142,340, 14,27, 30);
}

//Mouth
{
fill(black);
arc(150,382, 34,34, 0,180);
fill(white);

rect(139,382, 23,5);
arc(140,382, 10,10, 90,180);
arc(160,382, 10,10, 0,90);
}

//Eyebrows
{
noFill();
strokeWeight(5);
stroke(hair);
arc(130,335, 20,20,235,295);
arc(170,335, 20,20,235,295);
}

noStroke();

//Hair in front of the face
{
fill(hair);
arc(125,284, 60,25, -35,145);
arc(175,284, 60,25, 40,220);
arc(150,291, 100,46, 180,360);
rect(100,292, 10,225);
rect(190,292, 10,225);
}

//Arms
{
fill(skinII);
rect(63,512, 30,111);
fill(skin);
rect(63,525, 30,111, 100);

pushMatrix();
popMatrix();


//Sleeves
{
fill(yellowII);
//arc(174,497, 125,100, 180,360);
arc(124,497, 125,100, 180,360);
rect(61.3,497, 108,17);

}

//Back part of the arm
{
fill(skinIII);
pushMatrix();
translate(-169,99);
rotate(-20);
rect(210,468, 30,120,100);


fill(skinII);
translate(0,56);

rect(210,468, 30,64,100);


popMatrix();
}

//Sleeve
{
fill(yellowII);

arc(174,497, 125,100, 125,325);

pushMatrix();
translate(-247,125);
rotate(-30);
rect(172,532, 65,30);
popMatrix();
}

//Front part of the arm
{
pushMatrix();
translate(229,-48);
rotate(20);
fill(skin);

rect(210,468, 25,120,100);

popMatrix();
}

//Hand 
{
//Fingers
{
pushMatrix();
fill(skin);

rotate(20);
translate(137, -118);
rect(279,417, 10,30, 20); //Middle

translate(-10, 3);
rect(279,417, 10,30, 20); //Index

translate(19, 3);
rect(279,417, 10,30, 20); //The one next to the pinky

translate(48, -13);
rotate(5);
rect(279,417, 7,30, 20); //pinky

rotate(-25);

translate(-243, 72);
rect(279,417, 12,30, 20); //Thumb

popMatrix();
}

//Hand
{
fill(skinII);
ellipse(280,465, 35,35);

fill(skin);
ellipse(281,461, 35,35);
}
}
}

//Shirt
{
fill(yellow);
rect(95,440, 110,200, 55);

//Shirt collar
fill(yellowII);
arc(150,443, 50,70, 0,180);
triangle(130,464, 150,498, 170,464);
//Neck over the shirt
fill(skinII);
arc(150,440, 40,60, 0,180);

}
}

//Subscribe 
{
S(-160, 0, 1, sageII);
S(-155, 0, 1, sage);

U(-90, 0, 1, sageII);
U(-85, 0, 1, sage);

B(-15, 0, 1, sageII);
B(-10, 0, 1, sage);

S(47, 0, 1,sageII);
S(52, 0, 1, sage);

C(125, 20.5, 1, sageII);
C(130, 20.5, 1, sage);

R(200, 0, 1, sageII);
R(205, 0, 1, sage);

I(270, 0, 1, sageII);
I(275, 0, 1, sage);

B(300, 0, 1, sageII);
B(305, 0, 1, sage);

E(370, 0, 1, sageII);
E(375, 0, 1, sage);
}

//to
{
o(-160, 96, lPink);
o(-155, 96, pO);
t(-160, 96, lPink);
t(-155, 96, pO);
}

//Lexi C.
{
L(90, 112, 0.9, sageII);
L(95, 110, 0.9, sage);

E(145, 110, 0.9, sageII);
E(150, 110, 0.9, sage);

X(185, 110, 0.9, sageII);
X(190, 110, 0.9, sage);

I(270, 110, 0.9, sageII);
I(275, 110, 0.9, sage);

C(373, 143, 0.9, sageII);
C(378, 143, 0.9, sage);

fill(sageII);
ellipse(564,236, 20,20);
fill(sage);
ellipse(566.5,236, 15,15);
}


//About
{
fill(sage);
arc(405,350, 120,120, 91,270);
rect(405,290, 200,120);

fill(sageIII);
arc(405,350, 110,110, 91,270);
rect(405,295, 200,110);

A(254, 290, 0.6, backCol);
B(308, 290, 0.6, backCol);
O(593, 505, 0.6, backCol);
U(406, 290, 0.6, backCol);
T(443, 290, 0.6, backCol);

A(257, 290, 0.6, sageIII);
B(311, 290, 0.6, sageIII);
O(597, 505, 0.6, sageIII);
U(409, 290, 0.6, sageIII);
T(446, 290, 0.6, sageIII);

A(260, 290, 0.6, backCol);
B(314, 290, 0.6, backCol);
O(602, 505, 0.6, backCol);
U(412, 290, 0.6, backCol);
T(449, 290, 0.6, backCol);
}

//How
{
fill(sage);
arc(405,495, 120,120, 91,270);
rect(405,435, 200,120);

fill(sageIII);
arc(405,495, 110,110, 91,270);
rect(405,440, 200,110);

H(297, 437, 0.6, backCol);
O(592, 750, 0.6, backCol);
W(402, 437, 0.6, backCol);

H(300, 437, 0.6, sageIII);
O(597, 750, 0.6, sageIII);
W(405, 437, 0.6, sageIII);

H(303, 437, 0.6, backCol);
O(602, 750, 0.6, backCol);
W(408, 437, 0.6, backCol);
}

//Daisy
fill(pO);
ellipse(415,580, 35,35);
ellipse(465,580, 35,35);
ellipse(515,580, 35,35);
ellipse(565,580, 35,35);

rect(397.5, 580, 35,60);
rect(447.5, 580, 35,60);
rect(497.5, 580, 35,60);
rect(547.5, 580, 35,60);

var daisy = function (lR, uD) {
    pushMatrix();
    translate(lR, uD);
fill(whitish);
ellipse(100,100,10,30);
ellipse(100,100,30,10);


fill(white);
pushMatrix();
rotate(45);
ellipse(142,0,10,30);
popMatrix();

pushMatrix();
rotate(-45);
ellipse(0,142,10,30);
popMatrix();


fill(yellow);
ellipse(100,100,10,10);
popMatrix();
};
daisy (315,480);
daisy (365,480);
daisy (415,480);
daisy (465,480);




//Lines of symmetry
fill(0, 0, 0);
//rect(299.5,0, 1,600);
//rect(0,299.5, 600,1);



















