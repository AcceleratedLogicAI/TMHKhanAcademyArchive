// By: GLADIATOR STUDIOS

/** guys a quick note to this project, it went through so many BETA testing. The project is still a bit laggy

• If the code stops press restart 

• uhm… guys some credit to my school coding teacher :P for helping my delagg this project

• guys this was first a school project but I changed a littel bit to post it on my sub-page 

- IDK this is some QR code scaner lol or its a red lazer scaner 

                      NEW PROJECT UPDATE
- Guys I have found a way to debug and project without that extra code, well I used FPS to make the red line move smoothly then added that code. Also from now on fourth I will not be using sound in my projects, because its make it wierd and lol that sound is really bad. and most of all it adds unwanted gliches, lag, wierd bugs, and if I like comment BTS on YT then its copywrite. 


*/


// All code start here

//{


background(0, 0, 0);
 var crunch = function(input){
     var dec = round(random(0,1));
     var output=0;
     if(dec){
         output=input*0.618;
     }
     else{
         output=input*(1-0.618);
     }
     return output;
 };

var draw = function() {
    frameRate(100000);
    noStroke();
    fill(0, 0, 0,5);
     rect(0,0,400,400);

   //text(crunch(frameCount),200,200);
   for(var x=0;x<=width;x+=1){
       fill(255, 0, 0,100);
       ellipse(x*3,sin(frameCount)*124+crunch(cos(frameCount)*PI)+200,3,3);
   }
};
//}

// All code end here


