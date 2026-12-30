/**
        
                   Contest: Culture
                
         I have completed __% of Khan Academy's 
        'Intro to JS' and have been programming 
                    for __ months.
    
          I would prefer to be placed in the
          [Beginner, Intermediate, Advanced]
                       bracket
                       
    
    TODO:
     - Fill out statements above
     - Save your entry as a spin-off of this program
     - Have fun!
     
**/

textAlign(CENTER, CENTER);
rectMode(CENTER);
imageMode(CENTER);


var n = 12;
var title = "Contest:";
var title2 = "Culture";

function hand(x, y, r, s, col){
    /*
Roughly traced from this image using a tool made by Cavan P:
https://www.shutterstock.com/image-vector/diverse-circle-hands-background-vector-260nw-25464424.jpg

Manually adjusted to smooth things out
    */
    noStroke();
    fill(col);
    pushMatrix();
    scale(s);
    translate(x, y);
    rotate(r);
    pushMatrix();
    translate(-387, 52);
    rotate(-37);
    beginShape();
    curveVertex(66, 556);
    curveVertex(72, 550);
    curveVertex(76, 544);
    curveVertex(84, 538);
    curveVertex(94, 531);
    curveVertex(104, 520);
    curveVertex(118, 506);
    curveVertex(127, 493);
    curveVertex(135, 481);
    curveVertex(146, 464);
    curveVertex(162, 445);
    curveVertex(169, 437);
    curveVertex(177, 424);
    curveVertex(184, 414);
    curveVertex(192, 410);
    curveVertex(195, 410);
    curveVertex(206, 409);
    curveVertex(216, 408);
    curveVertex(225, 404);
    curveVertex(232, 402);
    curveVertex(245, 400);
    curveVertex(243, 393);
    curveVertex(238, 390);
    curveVertex(236, 390);
    curveVertex(230, 389);
    curveVertex(224, 390);
    curveVertex(220, 392);
    curveVertex(216, 394);
    curveVertex(214, 394);
    curveVertex(214, 392);
    curveVertex(215, 388);
    curveVertex(218, 384);
    curveVertex(223, 378);
    curveVertex(227, 375);
    curveVertex(229, 373);
    curveVertex(237, 366);
    curveVertex(241, 362);
    curveVertex(246, 357);
    curveVertex(249, 351);
    curveVertex(249, 348);
    curveVertex(246, 347);
    curveVertex(242, 349);
    curveVertex(239, 351);
    curveVertex(237, 353);
    curveVertex(231, 360);
    curveVertex(225, 365);
    curveVertex(222, 368);
    curveVertex(217, 368);
    curveVertex(217, 365);
    curveVertex(221, 360);
    curveVertex(224, 355);
    curveVertex(227, 352);
    curveVertex(229, 349);
    curveVertex(232, 344);
    curveVertex(235, 340);
    curveVertex(237, 336);
    curveVertex(238, 333);
    curveVertex(237, 330);
    curveVertex(234, 330);
    curveVertex(233, 330);
    curveVertex(229, 334);
    curveVertex(227, 338);
    curveVertex(224, 342);
    curveVertex(222, 346);
    curveVertex(219, 350);
    curveVertex(217, 354);
    curveVertex(213, 360);
    curveVertex(210, 360);
    curveVertex(210, 357);
    curveVertex(212, 353);
    curveVertex(214, 348);
    curveVertex(216, 344);
    curveVertex(218, 340);
    curveVertex(220, 336);
    curveVertex(222, 333);
    curveVertex(224, 329);
    curveVertex(224, 327);
    curveVertex(222, 325);
    curveVertex(219, 325);
    curveVertex(216, 328);
    curveVertex(214, 332);
    curveVertex(211, 337);
    curveVertex(209, 341);
    curveVertex(206, 346);
    curveVertex(205, 348);
    curveVertex(203, 352);
    curveVertex(201, 357);
    curveVertex(198, 359);
    curveVertex(197, 356);
    curveVertex(197, 354);
    curveVertex(197, 350);
    curveVertex(198, 345);
    curveVertex(199, 339);
    curveVertex(200, 334);
    curveVertex(200, 330);
    curveVertex(199, 326);
    curveVertex(196, 326);
    curveVertex(194, 328);
    curveVertex(193, 332);
    curveVertex(192, 337);
    curveVertex(190, 345);
    curveVertex(189, 353);
    curveVertex(188, 358);
    curveVertex(185, 364);
    curveVertex(182, 367);
    curveVertex(179, 371);
    curveVertex(176, 375);
    curveVertex(170, 386);
    curveVertex(166, 392);
    curveVertex(158, 402);
    curveVertex(150, 408);
    curveVertex(143, 412);
    curveVertex(133, 422);
    curveVertex(116, 440);
    curveVertex(107, 448);
    curveVertex(94, 466);
    curveVertex(84, 479);
    curveVertex(75, 493);
    curveVertex(64, 504);
    curveVertex(59, 508);
    curveVertex(56, 513);
    curveVertex(51, 517);
    curveVertex(36, 532);
    curveVertex(21, 547);
    curveVertex(11, 557);
    curveVertex(9, 557);
    endShape();
    popMatrix();
    popMatrix();
}

var colors = [
    color(255, 229, 204),
    color(255, 224, 189),
    color(255, 205, 148),
    color(241, 194, 125),
    color(198, 134, 66),
    color(141, 85, 36)
];

colorMode(HSB);
for(var i = 0; i < width; i++){
    strokeWeight(15);
    stroke(i/3%360, 255, 255);
    line(i, 0, i, height);
}
var bk = get(0, 0, width, height);

colorMode(RGB);

background(0);
fill(255);
textSize(85);
text("Contest:", 200, 250);
var txt = get(0, 0, width, height);

bk.mask(txt);

colorMode(HSB);
for(var i = 0; i < width; i++){
    strokeWeight(15);
    stroke(i/3%360, 255, 255);
    line(i, 0, i, height);
}
var bk2 = get(0, 0, width, height);

colorMode(RGB);

background(0);
fill(255);
textSize(85);
text("Culture", 400, 350);
var txt2 = get(0, 0, width, height);

bk2.mask(txt2);

background(0);

for(var i = 0; i < 360; i += 360 / n){
    hand(300, 300, i, 1, colors[(i / (360 / n)) % colors.length]);
}

image(bk, 400, 300);
image(bk2, 200, 300);

fill(255, 100);
strokeWeight(4);
stroke(115);
rect(300, 530, 525, 100, 15);
fill(0, 0, 0);
textSize(45);
text("Deadline: Aug. 31, 2024", 300, 530);
