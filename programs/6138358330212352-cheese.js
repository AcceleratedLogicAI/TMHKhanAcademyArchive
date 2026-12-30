fill(255, 170, 0);
textSize(50);
text("THE CHEESE", 45, 55);  //name
noStroke();

fill(0,0,0,35);
triangle(20,300,395,314,363,176);

fill(235, 235, 235);
quad(20,200,370,180,370,280,20,300);


fill(255, 223, 168);
triangle(20,200,280,80,370,180);  //upper cheese

fill(255, 205, 140);
quad(20,200,370,180,370,280,20,300);  //lower cheese

fill(255, 187, 84);  //holes
ellipse(200,233,50,50);
ellipse(132,264,30,30);
ellipse(283,254,40,40);
ellipse(64,240,25,25);
ellipse(200,200,0,0);
rotate(-3);  //upper holes
arc(273,200,67,45,0,180);
arc(273,200,67,21,180,360);
rotate(-13);
ellipse(200,186,52,20);
ellipse(72,201,75,27);


rotate(7);
fill(255, 0, 0);
ellipse(265,355,160,160);
fill(0, 0, 0);
textSize(30);
text('BUY NOW',195,365);

rotate(9);

textSize(10);
fill(0, 0, 255);
text('Terms and Conditions',5,395);
stroke(0, 0, 255);
line(5,396,105,396);



