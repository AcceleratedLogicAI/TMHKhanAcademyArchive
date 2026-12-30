/* 
    
    If you get angry that a 'low quality' program
    is passing yours, don't take it out on the
    creator! Keep working on your projects, and
    you'll soon be the reason people check the HL.
    
*/

// meme {



    // you got memed
    
    
    
// }
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              
// Credit to Levi F.
// if you borrow this format, spin-offs only, please :)

var seed = getImage("avatars/aqualine-seed");
var brain = getImage("cute/GemBlue");

// lower image
noStroke();
fill(0, 44, 110);
rect(200, 200, 200, 200);

imageMode(CENTER);
image(seed, 300, 300);

// etherial glow
fill(0, 238, 255, 12);
for(var i = 0; i < 1; i += 0.03+i*0.2) {
    ellipse(298, 305, 65 + i*70, 65 + i*70);
}

// all-seeing bug eyes
function eye(x, y, n) {
    fill(55, 104, 161);
    ellipse(x, y, 15 - n, 15 + n);
    fill(255);
    ellipse(x+2, y+-2, 5, 5);
}
eye(305, 316, 0);
eye(283, 318, 0);

// powerful brainwaves
fill(0, 255, 255, 130);
randomSeed(5);
(function(r, b, y, s) {
    s = s > 2 ? s : 2;
    translate(98, 95);
    beginShape();
    
    for(var i = 0; i <= 360; i += random(s*0.3, s*1.7)) {
        var rand = (y*0.4) - random(0, y*0.6);
        vertex(width/2 + sin(i)*r, height/2 + cos(i)*r);
        vertex(width/2 + sin(i + s*0.1)*((r - b) + rand), height/2 + cos(i + s*0.1)*((r - b) + rand));
        vertex(width/2 + sin(i + s*0.2)*r, height/2 + cos(i + s*0.2)*r);
    }
    for(var i = 360; i >= 0; i -= 45) {
        vertex(width/2 + sin(i)*r*1.2, height/2 + cos(i)*r*1.2);
    }
    endShape();
    resetMatrix();
})(149, 126, 103, 19);

// enlightening brain thought-lumps
ellipse(238, 281, 15, 15);
ellipse(213, 355, 15, 15);
ellipse(300, 356, 15, 15);
ellipse(373, 325, 15, 15);
ellipse(388, 245, 15, 15);
ellipse(302, 233, 15, 15);
ellipse(241, 221, 15, 15);
ellipse(373, 381, 15, 15);

// upper image
fill(13, 31, 51);
rect(200, 0, 200, 200);
image(seed, 300, 100, 141, 100);

// cavity in the skull
fill(5, 38, 59, 20);
for(var i = 0; i < 1; i += 0.03+i*0.2) {
    ellipse(295, 97, 17 + i*20, 12 + i*20);
}
// smol brain
image(brain, 295, 95, 16, 13);


// white side
fill(255);
rect(0, 0, 200, 400);
fill(0);
rect(0, 198, 400, 4);

// stealing this code -> small brain
// spinning-off and giving credit -> enlightenment
textAlign(CENTER, CENTER);
textFont(createFont("default BOLD"), 25);
text("10k+ lines of\ncomplex game\ncoded over 3\nmonths", 100, 100);
text("low kwality\nmeme\n100 lines", 100, 300);
