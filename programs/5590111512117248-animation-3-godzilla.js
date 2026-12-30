noStroke();
background(0, 230, 255);

var eyeSize =70;
draw= function() {
//atomic breath
fill(0, 26, 255);
rect(118,190,eyeSize-47,47,14);
//dorsal spines
fill(0, 4, 255);
triangle(81,192,124,196,99,154);
triangle(68,191,109,202,81,160);
triangle(44,203,122,192,58,165);
triangle(-2,186,30,152,103,209);
triangle(-33,201,33,209,2,154);
triangle(1,227,70,209,54,142);
triangle(-37,301,130,194,65,158);
triangle(81,192,-21,223,12,149);
//neck
fill(3, 3, 3);
quad(-34,337,-10,171,101,181,101,218);
//head
fill(13, 8, 8);
arc(138,211,121,81,-304,-43);
//eye
fill(63, 10, 255);
ellipse(139,188,23,13);
eyeSize = eyeSize+2;   
};
