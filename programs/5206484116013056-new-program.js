
//Making text to mask on
//background(0, 0, 0, 0);
//fill(255, 255, 255);
//textSize(50);

//text("Fiery Text!", 25, 50);
//ellipse(159,46,20,20);
//var textToMaskOn = get(0, 0, 400, 100);

//Making a second image using noise to mask on the text image
//background(0, 0, 0, 0);
//Don't know how noise works? Click here to learn how.
//var xoff = 0.0;
//for (var x = 0; x < 400; x++) {
//    var yoff = 0.0;
 //   for (var y = 0; y < 200; y++) {
 //       //We're using map to map out how bright the color is going to be
  //      var bright = map(noise(xoff, yoff), 0, 1, 0, 255);
   //     stroke(bright * 1.5, 0, 0);
  //      point(x, y);
  //      yoff += 0.05;
  //  }
  //  xoff += 0.05;
//}
//var Fire = get(0, 0, 400, 100);
background(0, 0, 0);
 ellipse(167,153,100,100);
    var textToMaskOn = get(114, 100, 105, 103);
var x1 = 116;
var x2 = 163;
var x3 = 133;
var x4 = 184;
var x5 = 264;
draw = function() {
    
    noStroke();
    background(255, 255, 255);
    fill(0, 153, 255);
    ellipse(167,153,100,100);
    
    fill(52, 209, 0);
    rect(x1,126,62,22,100);
    rect(x2,160,48,19,100);
    rect(x3,90,62,22,100);
    rect(x4,183,47,22,100);
    
    rect(x5,138,47,22,100);
    if(x1 < 0){
        x1 = 200;
    }
    if(x2 < 0){
        x2 = 200;
    }
 if(x3 < 0){
        x3 = 200;
    }
     if(x4 < 0){
        x4 = 200;
    }
    if(x5 < 0){
        x5 = 200;
    }
      x1 = x1 - 0.5;
    x2 = x2 - 0.5;
    x3 = x3 - 0.5;
    x4 = x4 - 0.5;
    x5 = x5 - 0.5;
    
    var Earth = get(114, 100, 105, 103);
    background(255, 255, 255);
    Earth.mask(textToMaskOn);
    image(Earth, 146, 121);
   
    //Mask the Fire image on the text
   // Fire.mask(textToMaskOn);
    //Then draw the fiery text image, giving the imageName of the image that masked onto the other image
   // image(Fire, 0, 0);
};
