//based off of movie Raya and the Last Dragon

background(0, 255, 255);
//ground{
fill(7, 168, 7);
noStroke();
rect(0, 157, width, 250);
//}
//The Sun{
fill(255, 255, 0);
ellipse(20, 20, 70, 70);
//}
//The Clouds{
fill(255, 255, 255);
ellipse(220, 20, 70, 20);
ellipse(130, 64, 100, 20);
//}
//blade{
fill(156, 156, 156);

//}
//Shadow{
fill(0, 0, 0);
quad(145, 273, 274, 273, 384, 172, 321, 158);
//}
//clothes{

fill(180,0,0);
quad(240, 140, 160, 140, 140, 275, 275, 275);
//}

//hair{
noStroke();
fill(0);
triangle(160, 140, 200, 82, 240, 140);
//}

//head{
noStroke();
fill(190, 115, 30);
ellipse(200, 115, 35, 35);
rect(192, 125, 15, 15);
//}

//hat{
noStroke();
fill(204, 150, 0);
ellipse(200, 100, 100, 25);
triangle(190, 100, 200, 80, 210, 100);
//}

