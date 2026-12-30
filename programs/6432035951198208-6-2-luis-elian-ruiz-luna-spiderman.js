var ojos =179;
var piernas =150;
var botas = 120;
background(180, 220, 255);


// Piernas
fill(20, 50, 180);
rect(piernas + 5, 260, 35, 110);
rect(piernas + 60, 260, 35, 110);

// Botas

fill(200, 20, 30);
rect(botas + 30, 350, 45, 25);
rect(205, 350, 45, 25);

// Cuerpo
fill(200, 20, 30);
rect(botas + 30, 150, 100, 120);


// Brazos
fill(200, 20, 30);
rect(115, 165, 35, 90);
rect(250, 165, 35, 90);
fill(20, 50, 180);
quad(175, 211, 183, 257, 152, 257, 151, 149);
quad(249, 147, 249, 259, 217, 259, 228, 206);


// Cabeza
fill(200, 20, 30);
ellipse(200, 105, 100, 115);


// Telaraña
stroke(20);
strokeWeight(2);
line(200, 50, 200, 155);
line(160, 75, 240, 75);
line(155, 100, 245, 100);
line(165, 130, 235, 130);
line(ojos + 9, 60, 200, 100);
line(230, 60, 200, 100);
line(230, 60, 200, 100);
fill(0, 0, 0);
ellipse(200, 202, 25, 25);
line(209, 193, 218, 193);
line(211, 202, 220, 202);
line(219, 212, 215, 212);

line(ojos, 193, 218, 193);
line(ojos, 202, 220, 202);
line(ojos, 212, 215, 212);



// Ojos
fill(255);
triangle(160, 90, 190, 100, 180, 120);
triangle(240, 90, 210, 100, 220, 120);

