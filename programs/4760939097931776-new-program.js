

background(255, 255, 255);
noStroke();
fill(255, 255, 255);
ellipse(200, 350, 200, 200);

var msk = get();

noStroke();

for(var j = 0; j < 121; j++){
    fill(45, 45, 57);
    ellipse(random(2, 141), random(347, 405), 5, 7);
}

var bush = get();


if(bush){
    bush.mask(msk);
}



background(255, 255, 255);




stroke(0, 0, 0);

for(var i = 0; i > 255; i++){
    pushMatrix();
    translate(200, 200);
    
    rotate(i);
    line(0, 0, 200, 200);
    
    
    
    popMatrix();
}

var test = 1;
/*
pushMatrix();
translate(200, 200);
line(0, 0, 200, 200);
rotate(test);
line(0, 0, 200, 200);
popMatrix();
*/

