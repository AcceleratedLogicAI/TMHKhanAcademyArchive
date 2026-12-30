// Put ?height=700 at the end of url if you want the recommended size

// If you notice a mastake please let me know

// You can change the background to the one you want
background(189, 108, 10);

// Don't change the code below unless you don't want a head XD
var head = 0;

// Change the number to make the eyes change. You can change the number through 0-8.
var eyes = 4;

// Change the number to make the mouth change. You can change the number through 0-5.
var mouth = 1;

// Change the number to make the tops change. You can change the number through 0-6.
var tops = 2;

// Change the number to make the body change. You can change the number through 0-8.
var body = 2;

// Change the number to make the arms change. You can change the number through 0-6.
var arms = 1;

// Change the number to make the hands change. You can change the number through 0-5.
var hands = 1;

// Change the number to make the hips change. You can change the number through 0-7.
var hips = 1;

// Change the number to make the legs change. You can change the number through 0-7.
var legs = 1;

// This is the rest of the code

if (head === 0) {
    noStroke();

    // Head
    fill(255, 235, 20);
    rect(242, 97, 122, 114, 16); // Face
    
    fill(240, 219, 26);
    rect(268, 209, 72, 18, 3); // Neck
}

// Eyes
if (eyes === 0) {
    noStroke();
    
    // Eyes
    fill(255, 255, 255);
    ellipse(275, 138, 30, 30); // Right eye
    
    ellipse(329, 138, 30, 30); // Left eye
    
    fill(0, 0, 0);
    ellipse(275, 138, 22, 22); // Right eye
    
    ellipse(329, 138, 22, 22); // Left eye
    
}

if (eyes === 1) {
    noStroke();
    
    // Eyes
    fill(255, 255, 255);
    ellipse(275, 138, 30, 30); // Right eye
    
    ellipse(329, 138, 30, 30); // Left eye
    
    fill(0, 0, 0);
    ellipse(279, 138, 22, 22); // Right eye
    
    ellipse(333, 138, 22, 22); // Left eye
    
}

if (eyes === 2) {
    noStroke();
    
    // Eyes
    fill(255, 255, 255);
    ellipse(275, 138, 30, 30); // Right eye
    
    ellipse(329, 138, 30, 30); // Left eye
    
    fill(0, 0, 0);
    ellipse(271, 138, 22, 22); // Right eye
    
    ellipse(325, 138, 22, 22); // Left eye
    
}

if (eyes === 3) {
    noStroke();
    
    // Eyes
    fill(255, 255, 255);
    ellipse(275, 138, 30, 30); // Right eye
    
    ellipse(329, 138, 30, 30); // Left eye
    
    fill(0, 0, 0);
    ellipse(271, 138, 22, 22); // Right eye
    
    ellipse(333, 138, 22, 22); // Left eye
    
}

if (eyes === 4) {
    noStroke();
    
    // Eyes
    fill(255, 255, 255);
    ellipse(275, 138, 30, 30); // Right eye
    
    ellipse(329, 138, 30, 30); // Left eye
    
    fill(0, 0, 0);
    ellipse(275, 134, 22, 22); // Right eye
    
    ellipse(329, 142, 22, 22); // Left eye
    
}

if (eyes === 5) {
    noStroke();
    
    // Eyes
    fill(255, 255, 255);
    ellipse(275, 138, 30, 30); // Right eye
    
    ellipse(329, 138, 30, 30); // Left eye
    
    fill(0, 0, 0);
    ellipse(275, 138, 6, 6); // Right eye
    
    ellipse(329, 138, 6, 6); // Left eye
    
}

if (eyes === 6) {
    noStroke();
    
    // Eyes
    fill(255, 255, 255);
    ellipse(275, 138, 30, 30); // Right eye
    
    ellipse(329, 138, 30, 30); // Left eye
    
    fill(0, 0, 0);
    ellipse(275, 138, 28, 28); // Right eye
    
    ellipse(329, 138, 28, 28); // Left eye
    
}

if (eyes === 7) {
    noStroke();
    
    // Eyes
    fill(255, 255, 255);
    ellipse(275, 138, 30, 30); // Right eye
    
    ellipse(329, 138, 30, 30); // Left eye
    
    fill(0, 0, 0);
    ellipse(275, 134, 22, 22); // Right eye
    
    ellipse(329, 134, 22, 22); // Left eye
    
}

if (eyes === 8) {
    noStroke();
    
    // Eyes
    fill(255, 255, 255);
    ellipse(275, 138, 30, 30); // Right eye
    
    ellipse(329, 138, 30, 30); // Left eye
    
    fill(0, 0, 0);
    ellipse(275, 142, 22, 22); // Right eye
    
    ellipse(329, 143, 22, 22); // Left eye
    
}

// Mouth
if (mouth === 0) {
    noStroke();
    
    // Mouth
    fill(0, 0, 0);
    arc(303, 174, 40, 42, 1, 179);
    
    fill(255, 255, 255);
    rect(294, 173, 8, 10); // Tooth
    
    rect(304, 173, 8, 10); // Tooth
    
    
    
}

if (mouth === 1) {
    noStroke();
    
    // Mouth
    fill(0, 0, 0);
    arc(303, 180, 40, 22, 1, 179);
    
    // Tongue
    fill(252, 5, 13);
    arc(312, 188, 16, 26, -8, 173);
}

if (mouth === 2) {
    noStroke();
    
    // Mouth
    fill(0, 0, 0);
    arc(303, 182, 40, 40, -88, 271);
}

if (mouth === 3) {
    noStroke();
    
    // Mouth
    fill(0, 0, 0);
    arc(303, 174, 40, 13, 1, 179);
    
    fill(255, 255, 255);
    rect(294, 173, 8, 10); // Tooth
    
    rect(304, 173, 8, 10); // Tooth
    
    
    
}

if (mouth === 4) {
    noStroke();
    
    // Mouth
    noFill();
    strokeWeight(5);
    stroke(0, 0, 0);
    arc(303, 174, 70, 42, 26, 95);
}

if (mouth === 5) {
    noStroke();
    
    // Mouth
    fill(255, 8, 24);
    arc(303, 182, 40, 12, 1, 179);
    
    arc(303, 182, 40, -7, 1, 179);
    
    noFill();
    strokeWeight(1);
    stroke(0, 0, 0);
    arc(303, 182, 38, 4, 23, 156);
    
}

// Tops
if (tops === 0) {
    noStroke();
    
    fill(255, 235, 20);
    rect(274, 82, 58, 18, 3);
}

if (tops === 1) {
    noStroke();
    
    fill(0, 0, 0);
    arc(303, 107, 119, 72, 183, 360);
    
    arc(303, 107, 119, -22, 163, 360);
    
    noFill();
    strokeWeight(4);
    stroke(10, 10, 10);
    arc(292, 65, 191, 77, 56, 111);
    
    arc(292, 59, 149, 69, 56, 111);
}

if (tops === 2) {
    noStroke();
    
    fill(0, 0, 0);
    rect(223, 89, 158, 18, 3);
    
    rect(241, 8, 123, 88, 3);
    
    fill(255, 0, 0);
    rect(241, 71, 123, 18, 0);
    
}

if (tops === 3) {
    noStroke();
    
    fill(255, 165, 20);
    rect(242, 101, 122, 23, 3);
    
    fill(255, 235, 20);
    rect(274, 82, 58, 18, 3);
}

if (tops === 4) {
    noStroke();
    
    fill(207, 181, 12);
    arc(303, 107, 119, 72, 183, 360);
    
    arc(303, 107, 119, -22, 163, 360);
    
    rect(248, 210, 21, 50);
    
    rect(338, 210, 16, 50);
    
    noFill();
    strokeWeight(4);
    stroke(199, 175, 20);
    arc(292, 65, 191, 77, 56, 111);
    
    arc(292, 59, 149, 69, 56, 111);
}

if (tops === 5) {
    noStroke();
    
    fill(92, 80, 3);
    arc(303, 107, 119, 72, 183, 360);
    
    arc(303, 107, 119, -22, 163, 360);
    
    rect(248, 210, 21, 50);
    
    rect(338, 210, 16, 50);
    
    noFill();
    strokeWeight(4);
    stroke(59, 51, 8);
    arc(292, 65, 191, 77, 56, 111);
    
    arc(292, 59, 149, 69, 56, 111);
}

if (tops === 6) {
    noStroke();
    
    fill(0, 0, 0);
    arc(303, 107, 119, 72, 183, 360);
    
    arc(303, 107, 119, 4, 163, 360);
    
    noFill();
    strokeWeight(4);
    stroke(10, 10, 10);
    arc(292, 65, 191, 77, 56, 111);
    
    arc(292, 59, 149, 69, 56, 111);
}

// Body
if (body === 0) {
    noStroke();
    
    fill(0, 60, 255);
    rect(238, 227, 131, 160, 3);
    
    fill(255, 235, 20);
    arc(303, 227, 95, -40, 177, 360);
}

if (body === 1) {
    noStroke();
    
    fill(0, 0, 0);
    rect(238, 227, 131, 160, 3);
    
    fill(255, 235, 20);
    arc(303, 227, 95, -40, 177, 360);
}

if (body === 2) {
    noStroke();
    
    fill(0, 0, 0);
    rect(238, 227, 131, 160, 3);
    
    fill(255, 255, 255);
    rect(290, 227, 29, 161, 3);
    
    fill(255, 235, 20);
    arc(303, 227, 95, -8, 177, 360);
}

if (body === 3) {
    noStroke();
    
    fill(255, 162, 0);
    rect(238, 227, 131, 160, 3);
    
    fill(255, 235, 20);
    arc(303, 227, 95, -40, 177, 360);
}

if (body === 4) {
    noStroke();
    
    fill(255, 255, 255);
    rect(238, 227, 131, 160, 3);
    
    fill(255, 235, 20);
    arc(303, 227, 95, -112, 181, 360);
}

if (body === 5) {
    noStroke();
    
    fill(245, 37, 0);
    rect(238, 227, 131, 160, 3);
    
    fill(255, 235, 20);
    arc(303, 227, 95, -40, 177, 360);
}

if (body === 6) {
    noStroke();
    
    fill(11, 181, 175);
    rect(238, 227, 131, 160, 3);
    
    fill(255, 235, 20);
    arc(303, 227, 95, -40, 177, 360);
}

if (body === 7) {
    noStroke();
    
    fill(58, 232, 0);
    rect(238, 227, 131, 160, 3);
    
    fill(255, 235, 20);
    arc(303, 227, 95, -40, 177, 360);
}

if (body === 8) {
    noStroke();
    
    fill(87, 105, 128);
    rect(238, 227, 131, 160, 3);
    
    fill(255, 235, 20);
    arc(303, 227, 2, -67, 181, 360);
}

// Arms
if (arms === 0) {
    noStroke();
    
    fill(18, 5, 255);
    arc(239, 324, 68, 192, -179, -91);
    
    fill(0, 21, 214);
    ellipse(223, 324, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(5, 35, 230);
    arc(222, 325, 59, 77, -121, -56);
    
    pushMatrix();
    noStroke();
    scale(-1, 1);
    fill(18, 5, 255);
    arc(-367, 324, 68, 192, -179, -91);
    
    fill(0, 21, 214);
    ellipse(-385, 323, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(5, 35, 230);
    arc(-383, 325, 59, 77, -121, -56);
    popMatrix();
    
}

if (arms === 1) {
    noStroke();
    
    fill(14, 14, 15);
    arc(239, 324, 68, 192, -179, -91);
    
    fill(0, 0, 0);
    ellipse(223, 324, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(0, 0, 0);
    arc(222, 325, 59, 77, -121, -56);
    
    pushMatrix();
    noStroke();
    scale(-1, 1);
    fill(14, 14, 15);
    arc(-367, 324, 68, 192, -179, -91);
    
    fill(0, 0, 0);
    ellipse(-385, 323, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(0, 0, 0);
    arc(-383, 325, 59, 77, -121, -56);
    popMatrix();
    
}

if (arms === 2) {
    noStroke();
    
    fill(255, 235, 20);
    arc(239, 324, 68, 192, -179, -91);
    
    fill(232, 225, 9);
    ellipse(223, 324, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(232, 225, 9);
    arc(222, 325, 59, 77, -121, -56);
    
    pushMatrix();
    noStroke();
    scale(-1, 1);
    fill(255, 235, 20);
    arc(-367, 324, 68, 192, -179, -91);
    
    fill(232, 225, 9);
    ellipse(-385, 323, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(232, 225, 9);
    arc(-383, 325, 59, 77, -121, -56);
    popMatrix();
    
}

if (arms === 3) {
    noStroke();
    
    fill(250, 250, 250);
    arc(239, 324, 68, 192, -179, -91);
    
    fill(240, 242, 255);
    ellipse(223, 324, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(240, 242, 255);
    arc(222, 325, 59, 77, -121, -56);
    
    pushMatrix();
    noStroke();
    scale(-1, 1);
    fill(250, 250, 250);
    arc(-367, 324, 68, 192, -179, -91);
    
    fill(240, 242, 255);
    ellipse(-385, 323, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(240, 242, 255);
    arc(-383, 325, 59, 77, -121, -56);
    popMatrix();
    
}

if (arms === 4) {
    noStroke();
    
    fill(235, 14, 14);
    arc(239, 324, 68, 192, -179, -91);
    
    fill(242, 39, 39);
    ellipse(223, 324, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(242, 39, 39);
    arc(222, 325, 59, 77, -121, -56);
    
    pushMatrix();
    noStroke();
    scale(-1, 1);
    fill(235, 14, 14);
    arc(-367, 324, 68, 192, -179, -91);
    
    fill(242, 39, 39);
    ellipse(-385, 323, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(242, 39, 39);
    arc(-383, 325, 59, 77, -121, -56);
    popMatrix();
    
}

if (arms === 5) {
    noStroke();
    
    fill(250, 56, 8);
    arc(239, 324, 68, 192, -179, -91);
    
    fill(227, 76, 0);
    ellipse(223, 324, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(227, 76, 0);
    arc(222, 325, 59, 77, -121, -56);
    
    pushMatrix();
    noStroke();
    scale(-1, 1);
    fill(250, 56, 8);
    arc(-367, 324, 68, 192, -179, -91);
    
    fill(227, 76, 0);
    ellipse(-385, 323, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(227, 76, 0);
    arc(-383, 325, 59, 77, -121, -56);
    popMatrix();
    
}

if (arms === 6) {
    noStroke();
    
    fill(95, 95, 128);
    arc(239, 324, 68, 192, -179, -91);
    
    fill(105, 106, 115);
    ellipse(223, 324, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(105, 106, 115);
    arc(222, 325, 59, 77, -121, -56);
    
    pushMatrix();
    noStroke();
    scale(-1, 1);
    fill(95, 95, 128);
    arc(-367, 324, 68, 192, -179, -91);
    
    fill(105, 106, 115);
    ellipse(-385, 323, 40, 40);
    
    noFill();
    strokeWeight(1);
    stroke(105, 106, 115);
    arc(-383, 325, 59, 77, -121, -56);
    popMatrix();
    
}

// Hands
if (hands === 0) {
    noStroke();
    
    fill(255, 247, 0);
    rect(226, 305, 13, 40, 5);
    
    rect(206, 305, 13, 40, 5);
    
    fill(222, 200, 0);
    rect(216, 305, 13, 40);
    
    fill(255, 247, 0);
    rect(388, 305, 13, 40, 5);
    
    rect(370, 305, 13, 40, 5);
    
    fill(222, 200, 0);
    rect(379, 305, 13, 40);
}

if (hands === 1) {
    noStroke();
    
    fill(255, 255, 255);
    rect(226, 305, 13, 40, 5);
    
    rect(206, 305, 13, 40, 5);
    
    fill(224, 224, 220);
    rect(216, 305, 13, 40);
    
    fill(255, 255, 255);
    rect(388, 305, 13, 40, 5);
    
    rect(370, 305, 13, 40, 5);
    
    fill(224, 224, 220);
    rect(379, 305, 13, 40);
}

if (hands === 2) {
    noStroke();
    
    fill(0, 0, 0);
    rect(226, 305, 13, 40, 5);
    
    rect(206, 305, 13, 40, 5);
    
    fill(13, 13, 11);
    rect(216, 305, 13, 40);
    
    fill(0, 0, 0);
    rect(388, 305, 13, 40, 5);
    
    rect(370, 305, 13, 40, 5);
    
    fill(13, 13, 11);
    rect(379, 305, 13, 40);
}

if (hands === 3) {
    noStroke();
    
    fill(255, 102, 0);
    rect(226, 305, 13, 40, 5);
    
    rect(206, 305, 13, 40, 5);
    
    fill(222, 96, 0);
    rect(216, 305, 13, 40);
    
    fill(255, 102, 0);
    rect(388, 305, 13, 40, 5);
    
    rect(370, 305, 13, 40, 5);
    
    fill(222, 96, 0);
    rect(379, 305, 13, 40);
}

if (hands === 4) {
    noStroke();
    
    fill(26, 0, 255);
    rect(226, 305, 13, 40, 5);
    
    rect(206, 305, 13, 40, 5);
    
    fill(11, 0, 222);
    rect(216, 305, 13, 40);
    
    fill(26, 0, 255);
    rect(388, 305, 13, 40, 5);
    
    rect(370, 305, 13, 40, 5);
    
    fill(11, 0, 222);
    rect(379, 305, 13, 40);
}

if (hands === 5) {
    noStroke();
    
    fill(255, 0, 0);
    rect(226, 305, 13, 40, 5);
    
    rect(206, 305, 13, 40, 5);
    
    fill(222, 0, 0);
    rect(216, 305, 13, 40);
    
    fill(255, 0, 0);
    rect(388, 305, 13, 40, 5);
    
    rect(370, 305, 13, 40, 5);
    
    fill(222, 0, 0);
    rect(379, 305, 13, 40);
}

// hips
if (hips === 0) {
    noStroke();
    
    fill(21, 0, 184);
    rect(238, 387, 131, 15, 4);
    
    rect(295, 400, 15, 50, 4);
}

if (hips === 1) {
    noStroke();
    
    fill(0, 0, 0);
    rect(238, 387, 131, 15, 4);
    
    rect(295, 400, 15, 50, 4);
}

if (hips === 2) {
    noStroke();
    
    fill(255, 128, 0);
    rect(238, 387, 131, 15, 4);
    
    rect(295, 400, 15, 50, 4);
}

if (hips === 3) {
    noStroke();
    
    fill(243, 242, 255);
    rect(238, 387, 131, 15, 4);
    
    rect(295, 400, 15, 50, 4);
}

if (hips === 4) {
    noStroke();
    
    fill(255, 5, 5);
    rect(238, 387, 131, 15, 4);
    
    rect(295, 400, 15, 50, 4);
}

if (hips === 5) {
    noStroke();
    
    fill(0, 123, 255);
    rect(238, 387, 131, 15, 4);
    
    rect(295, 400, 15, 50, 4);
}

if (hips === 6) {
    noStroke();
    
    fill(0, 184, 0);
    rect(238, 387, 131, 15, 4);
    
    rect(295, 400, 15, 50, 4);
}

if (hips === 7) {
    noStroke();
    
    fill(82, 78, 122);
    rect(238, 387, 131, 15, 4);
    
    rect(295, 400, 15, 50, 4);
}

// Legs
if (legs === 0) {
    noStroke();
    
    fill(23, 9, 173);
    rect(238, 401, 57, 134, 4);
    
    rect(310, 401, 57, 134, 4);
    
    fill(19, 6, 161);
    rect(238, 531, 57, 19, 4);
    
    rect(310, 531, 57, 19, 4);
}

if (legs === 1) {
    noStroke();
    
    fill(0, 0, 0);
    rect(238, 401, 57, 134, 4);
    
    rect(310, 401, 57, 134, 4);
    
    fill(9, 9, 10);
    rect(238, 531, 57, 19, 4);
    
    rect(310, 531, 57, 19, 4);
}

if (legs === 2) {
    noStroke();
    
    fill(255, 140, 0);
    rect(238, 401, 57, 134, 4);
    
    rect(310, 401, 57, 134, 4);
    
    fill(235, 143, 5);
    rect(238, 531, 57, 19, 4);
    
    rect(310, 531, 57, 19, 4);
}

if (legs === 3) {
    noStroke();
    
    fill(255, 255, 255);
    rect(238, 401, 57, 134, 4);
    
    rect(310, 401, 57, 134, 4);
    
    fill(232, 232, 232);
    rect(238, 531, 57, 19, 4);
    
    rect(310, 531, 57, 19, 4);
}

if (legs === 4) {
    noStroke();
    
    fill(245, 10, 10);
    rect(238, 401, 57, 134, 4);
    
    rect(310, 401, 57, 134, 4);
    
    fill(222, 9, 9);
    rect(238, 531, 57, 19, 4);
    
    rect(310, 531, 57, 19, 4);
}

if (legs === 5) {
    noStroke();
    
    fill(8, 182, 201);
    rect(238, 401, 57, 134, 4);
    
    rect(310, 401, 57, 134, 4);
    
    fill(7, 172, 181);
    rect(238, 531, 57, 19, 4);
    
    rect(310, 531, 57, 19, 4);
}

if (legs === 6) {
    noStroke();
    
    fill(0, 219, 33);
    rect(238, 401, 57, 134, 4);
    
    rect(310, 401, 57, 134, 4);
    
    fill(0, 191, 13);
    rect(238, 531, 57, 19, 4);
    
    rect(310, 531, 57, 19, 4);
}

if (legs === 7) {
    noStroke();
    
    fill(84, 81, 117);
    rect(238, 401, 57, 134, 4);
    
    rect(310, 401, 57, 134, 4);
    
    fill(83, 82, 102);
    rect(238, 531, 57, 19, 4);
    
    rect(310, 531, 57, 19, 4);
}

// Lego stoul
fill(255, 5, 5);
rect(197, 550, 211, 151, 4);

var f = createFont("cursive");
textFont(f);
fill(255, 255, 255);
textSize(50);
text("LEGO", 234, 646);
