//Hey guys! Even if you're not a TFP fan, I hope you'll still enjoy it :) I know the wings are a bit flat-looking, but I think this is pretty high-quality for me, and I'll try to make more programs like these.(Like, not just putting a couple circles on a canvas and saying it's "aesthetic".) Have a great day/night, my lovely fruit baskets!

//ATTENTION FLAGGERS. THE PURPLE STUFF IS NOT BLOOD. IF YOU WANT PROOF, LOOK AT THE CODE.

background(76, 52, 94);
//Floor
stroke(61, 42, 74);
strokeWeight(2);
line(-6,258,223,176);


//Broken wall light fixture
fill(255, 255, 255,180);
noStroke();
pushMatrix();
rotate(-16);
fill(101, 83, 120);
rect(106,178,71,8,11);
rect(108,201,69,8,11);
popMatrix();


//Lighting
fill(242, 217, 255,100);
pushMatrix();
rotate(-21);
rect(-20,175,61,32,11);
rect(-20,201,62,30,11);
popMatrix();


//Working wall light fixture
pushMatrix();
fill(226, 203, 250);
rotate(-21);
rect(-21,185,52,8,11);
rect(-18,212,52,8,11);
popMatrix();


//Front wall
strokeWeight(1);
stroke(61, 42, 74);
fill(107, 71, 135);
rect(224,0,176,403);



//Dark energon on the floor
fill(234, 41, 255,100);
noStroke();
ellipse(187,244,60,22);
rect(151,274,65,10,11);
rect(169,294,28,-10,11);
rect(163,294,58,10,11);
ellipse(207,207,32,7);
ellipse(146,221,6,5);


//Back wall's ridges
stroke(61,42,74);
strokeWeight(2);
line(166,202,125,116);
line(123,-1,125,115);
line(95,119,90,2);
line(139,208,95,119);
line(129,116,175,201);
line(129,116,127,0);
line(28,2,29,135);
line(72,238,29,135);
line(22,134,23,1);
line(64,241,22,135);
line(13,251,-3,215);
line(15,250,74,239);
line(138,208,176,202);



//Some shapes to cover the mistakes in the wall ridges lol
fill(76, 52, 94);
noStroke();
rect(164,190,7,8,4);
ellipse(150,199,25,13);
ellipse(142,203,8,8);
ellipse(65,232,6,10);
ellipse(40,236,43,9);
ellipse(35,239,24,13);
ellipse(24,243,26,9);

//More weird angles on da back wall
stroke(61, 42, 74);
line(95,120,31,134);
line(224,100,131,116);


//Shading, I guess
fill(48, 40, 48,100);
noStroke();
rect(124,1,6,116);
rect(22,0,7,138);
rect(212,1,13,180);
triangle(64,129,92,0,30,-4);
triangle(182,107,216,0,131,-4);
triangle(224,-2,405,1,307,404);


//Suspicious scrapes on the broken light
stroke(54, 48, 48);
strokeWeight(1);
line(197,164,157,146);
line(214,159,167,139);
line(214,145,174,129);


//Some dark energon dripping from the wall
noStroke();
fill(187, 58, 201);
rect(185,134,2,45,11);
rect(197,152,2,16,11);
ellipse(170,175,3,3);
ellipse(197,140,3,3);


//Starscream's wings silhouete(he's hiding from terrorcons)
//Left back wing
fill(0, 0, 0);
pushMatrix();
rotate(-12);
rect(345,181,23,85);
popMatrix();
triangle(375,107,445,122,485,62);
//Left front wing
fill(33, 30, 33);
pushMatrix();
rotate(-19);
rect(206,183,111,275);
popMatrix();
triangle(361,72,253,107,396,25);

