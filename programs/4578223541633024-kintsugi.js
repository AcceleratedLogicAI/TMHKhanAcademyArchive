/**
------------------------------------------------------        
                   Contest: Culture
                
         I have completed 40% of Khan Academy's 
        'Intro to JS' and have been programming 
                    for 7 months.
    
           I would prefer to be placed in the
                      [Beginner]
                       bracket
------------------------------------------------------
 
Kintsugi is a part of Japanese history, art and even philosophy. 

Link to a blog talking about kintsugi:

https://kokorocares.com/blogs/blog/kintsugi-the-japanese-tradition-of-finding-beauty-in-imperfections?srsltid=AfmBOoq_mPHQnV2X9X13qtsxKFUAT_p6vcEGOO1O5wc06sq5S-2SWfkA
                      
    
                Begun: August 20          Ended: 28
                       
    
                              - -CREDITS- -

Thank you Susan Pevensie for this Super helpful font program:
link to her program:

  https://www.khanacademy.org/computer-programming/fonts/1414158329


Credit to bluelionpizza! Looking at her program helped me figure out the scene changes and 'if' statments (:D)
link to her program:

    https://www.khanacademy.org/computer-programming/dolly-adventure-comics-short/6676544136986624    
    
**/

/*                              +JMJ+

//Sub Page
//https://www.khanacademy.org/computer-programming/ilkclanpjs-subpage/4570095666446336




I had an idea for a kintsugi program, perhaps explaining it and maybe a graphic.

reference image: 

https://miroku-369.com/cdn/shop/articles/kanazawa_street_a_ceramic_bowl_its_surface_glazed_in_a_deep_ear_3f854512-439c-498f-b152-4be0a5c43ce3.png?v=1689662605

*/


var scene = 0;

draw = function() {
    
    mouseClicked = function() {
        scene ++;
    };
    
if (scene === 0)  {

        {
        
        background(31, 31, 31);
        
        {
        image(getImage("cute/WoodBlock"), -26, 208, 445, 70);
        image(getImage("cute/WoodBlock"), -26, 242, 446, 70);
        image(getImage("cute/WoodBlock"), -26, 277, 446, 70);
        image(getImage("cute/WoodBlock"), -26, 311, 446, 70);
        image(getImage("cute/WoodBlock"), -26, 334, 446, 70);
        image(getImage("cute/WoodBlock"), -26, 367, 446, 70);
        
        image(getImage("cute/ShadowSideWest"), -1531, -495, 100097, 946);//shading on the plakes
        }//wood 
        
        {
        image(getImage("cute/ShadowNorthEast"), -1569, 175, 1761, 371);
        image(getImage("cute/ShadowNorthEast"), -1571, 175, 1761, 371);
        image(getImage("cute/ShadowNorthWest"), 188, 180, 287, 355);
        image(getImage("cute/ShadowNorthWest"), 188, 180, 287, 355);
        }//bowl's shadow
        
        {
        var bowlY = 212; //bowl Y axis 
            
        stroke(138, 100, 40);//gold stroke
        strokeWeight(3);
        
        
        fill(171, 115, 31);//bowl foot gold colour
            ellipse(200, bowlY + 125, 110, 35);// bowl...foot?
        
        fill(41, 72, 74);
        noStroke();
            arc(200, bowlY, 281, 281, 1, 180);//outside bowl
        
        noFill();
        stroke(37, 63, 64);
        strokeWeight(20);
            arc(211, bowlY+-5, 284, 283, 124, 176);// outside bowl shading 
        
        
        
        strokeWeight(3);
        fill(24, 37, 38);
        stroke(166, 125, 58);
            ellipse(200, bowlY, 281, 88);// bowl mouth
        
        
            strokeWeight(24);//right side light arc
            stroke(29, 42, 43);
                arc(185, bowlY+0, 282, 60, -61, 7);// light arc: mouth
            strokeWeight(22);//left side light arc    
                arc(167, bowlY+1, 192, 49, 182, 221);// light arc: mouth    
            fill(20, 31, 30, 150);//dark iner bowl
            noStroke();
                ellipse(200, bowlY+21, 216, 42);//dark part of iner bowl
                //double indent is shading lines  
            
        strokeWeight(5);    
        noFill();
        strokeWeight(1);
        stroke(255, 203, 125);
            arc(200, bowlY, 281, 88, 1, 76);// shiny rim mouth
            arc(200, bowlY, 281, 88, 176, 256);// shiny rim  mouth
        
        
        
        
        }//basic bowl shape
        
        {
            
        strokeWeight(2);
        noFill();
        stroke(20, 31, 30, 150);//Dark iner-bowl lines
            line(286, 182, 293, 241);
            line(323, 192, 286, 193);
            line(323, 192, 320, 229);
            line(319, 220, 291, 211);
            line(304, 236, 298, 216);
            line(263, 191, 291, 211);
            line(263, 191, 291, 193);
            line(263, 176, 258, 237);
            line(214, 172, 210, 247);
            line(154, 207, 251, 250);
            line(154, 207, 127, 177);
            line(127, 229, 115, 182);
            line(102, 211, 109, 182);
            line(102, 211, 119, 212);
            line(148, 174, 119, 212);    
            line(199, 181, 145, 198);
            line(203, 172, 184, 223);    
            line(263, 176, 119, 212);    
            line(241, 183, 216, 234);     
            line(87, 190, 91, 235);  
            line(263, 229, 123, 245);     
            line(151, 214, 123, 245);    
            line(105, 203, 123, 245);       
            line(105, 234, 102, 212); 
            line(76, 210, 106, 183);
            line(70, 198, 82, 230);    
        }//dark iner laqure lines
        
        {
        strokeWeight(2);
        noFill();
        stroke(199, 156, 87);//light gold
            line(312, 271, 293, 311);
            line(315, 239, 312, 271);
            line(300, 268, 312, 252);
            line(278, 267, 312, 271);
            line(331, 262, 306, 284);
        
        stroke(166, 125, 58);//mediam light gold
            line(186, 352, 227, 255);
            line(260, 299, 213, 288);
            line(288, 247, 248, 322);
            line(268, 252, 275, 269);  
            line(139, 300, 207, 299);   
            line(302, 309, 193, 336);
            line(189, 345, 174, 329);
            
        
        stroke(140, 104, 46);//mediam gold
            line(143, 318, 138, 299);
            line(149, 255, 138, 299);
            line(126, 330, 138, 299);
            line(135, 337, 143, 318);
            line(173, 322, 143, 318);
            line(174, 329, 171, 299);
            line(199, 257, 171, 300);
            line(150, 256, 189, 268);  
        
        stroke(110, 84, 42);//dark gold
            line(91, 283, 96, 244);    
            line(77, 278, 138, 299);
            line(80, 237, 92, 259);    
            line(138, 288, 92, 259);
            line(113, 292, 115, 324);    
            line(88, 255, 70, 262);     
        }//Gold laqure lines
        
        {
        var textY = 37; //KINTSUGI Y CORDS
        var TextX = 306;
        
        var f1 = createFont("viner hand itc", 41);
        textFont(f1, 53);
        textAlign(RIGHT, CENTER);
        fill(230, 193, 124);//light
        
            text("Kintsugi", TextX, textY); //light under text
        fill(204, 164, 90);
            text("Kintsugi", TextX+2, textY+0.9);//darker text
        textSize(23);
            text("The Japanese Art          \nof Mending Broken Pottery", TextX+33, 121);//darker text
        textSize(22);
            text("Click to see information tab", TextX+39, 371);    
            
            
        }//Text

        }//bowl

  
  }//kintsugi bowl
  
if (scene === 1)  { 
 
        {
        
        background(31, 31, 31);
        
        {
        image(getImage("cute/WoodBlock"), -26, 208, 445, 70);
        image(getImage("cute/WoodBlock"), -26, 242, 446, 70);
        image(getImage("cute/WoodBlock"), -26, 277, 446, 70);
        image(getImage("cute/WoodBlock"), -26, 311, 446, 70);
        image(getImage("cute/WoodBlock"), -26, 334, 446, 70);
        image(getImage("cute/WoodBlock"), -26, 367, 446, 70);
        
        image(getImage("cute/ShadowSideWest"), -1531, -495, 100097, 946);//shadi     g on the plakes
        }//wood 
        
        {
        image(getImage("cute/ShadowNorthEast"), -1569, 175, 1761, 371);
        image(getImage("cute/ShadowNorthEast"), -1571, 175, 1761, 371);
        image(getImage("cute/ShadowNorthWest"), 188, 180, 287, 355);
        image(getImage("cute/ShadowNorthWest"), 188, 180, 287, 355);
        }//bowl's shadow
        
        {
        var bowlY = 212; //bowl Y axis 
            
        stroke(138, 100, 40);//gold stroke
        strokeWeight(3);
        
        
        fill(171, 115, 31);//bowl foot gold colour
            ellipse(200, bowlY + 125, 110, 35);// bowl...foot?
        
        fill(41, 72, 74);
        noStroke();
            arc(200, bowlY, 281, 281, 1, 180);//outside bowl
        
        noFill();
        stroke(37, 63, 64);
        strokeWeight(20);
            arc(211, bowlY+-5, 284, 283, 124, 176);// outside bowl shading 
        
        
        
        strokeWeight(3);
        fill(24, 37, 38);
        stroke(166, 125, 58);
            ellipse(200, bowlY, 281, 88);// bowl mouth
        
        
            strokeWeight(24);//right side light arc
            stroke(29, 42, 43);
                arc(185, bowlY+0, 282, 60, -61, 7);// light arc: mouth
            strokeWeight(22);//left side light arc    
                arc(167, bowlY+1, 192, 49, 182, 221);// light arc: mouth    
            fill(20, 31, 30, 150);//dark iner bowl
            noStroke();
                ellipse(200, bowlY+21, 216, 42);//dark part of iner bowl
                //double indent is shading lines  
            
        strokeWeight(5);    
        noFill();
        strokeWeight(1);
        stroke(255, 203, 125);
            arc(200, bowlY, 281, 88, 1, 76);// shiny rim mouth
            arc(200, bowlY, 281, 88, 176, 256);// shiny rim  mouth
        
        
        
        
        }//basic bowl shape
        
        {
            
        strokeWeight(2);
        noFill();
        stroke(20, 31, 30, 150);//Dark iner-bowl lines
            line(286, 182, 293, 241);
            line(323, 192, 286, 193);
            line(323, 192, 320, 229);
            line(319, 220, 291, 211);
            line(304, 236, 298, 216);
            line(263, 191, 291, 211);
            line(263, 191, 291, 193);
            line(263, 176, 258, 237);
            line(214, 172, 210, 247);
            line(154, 207, 251, 250);
            line(154, 207, 127, 177);
            line(127, 229, 115, 182);
            line(102, 211, 109, 182);
            line(102, 211, 119, 212);
            line(148, 174, 119, 212);    
            line(199, 181, 145, 198);
            line(203, 172, 184, 223);    
            line(263, 176, 119, 212);    
            line(241, 183, 216, 234);     
            line(87, 190, 91, 235);  
            line(263, 229, 123, 245);     
            line(151, 214, 123, 245);    
            line(105, 203, 123, 245);       
            line(105, 234, 102, 212); 
            line(76, 210, 106, 183);
            line(70, 198, 82, 230);    
    }//dark iner laqure lines
        
        {
        strokeWeight(2);
        noFill();
        stroke(199, 156, 87);//light gold
            line(312, 271, 293, 311);
            line(315, 239, 312, 271);
            line(300, 268, 312, 252);
            line(278, 267, 312, 271);
            line(331, 262, 306, 284);
        
        stroke(166, 125, 58);//mediam light gold
            line(186, 352, 227, 255);
            line(260, 299, 213, 288);
            line(288, 247, 248, 322);
            line(268, 252, 275, 269);  
            line(139, 300, 207, 299);   
            line(302, 309, 193, 336);
            line(189, 345, 174, 329);
            
        
        stroke(140, 104, 46);//mediam gold
            line(143, 318, 138, 299);
            line(149, 255, 138, 299);
            line(126, 330, 138, 299);
            line(135, 337, 143, 318);
            line(173, 322, 143, 318);
            line(174, 329, 171, 299);
            line(199, 257, 171, 300);
            line(150, 256, 189, 268);  
        
        stroke(110, 84, 42);//dark gold
            line(91, 283, 96, 244);    
            line(77, 278, 138, 299);
            line(80, 237, 92, 259);    
            line(138, 288, 92, 259);
            line(113, 292, 115, 324);    
            line(88, 255, 70, 262);     
        }//Gold laqure lines
        enableContextMenu();
        
        
        {


    fill(60, 89, 80, 220);
    stroke(237, 209, 150);
    strokeWeight(4);
    
    var X = 15;
    var Y = X;
    var WH = 375;
    
    rect(X + 17, Y + 5, WH-35, WH - 12, 40); //info tab background
    
    var f1 = createFont("Segoe print", 41);
    textFont(f1, 16.5);
    fill(230, 193, 124);//light
    textAlign(CENTER);
    textSize(16);
        text('Kintsugi is the Japanese art of fixing broken pottery by gluing pieces back together with a "urushi lacquer [a substance derived from tree resin and wax] dusted or mixed with powdered gold, silver, or platinum."* Often when valuable ceramics break, we discard them as useless. But with a kintsugi repaired dish, value increases, and the breakline is seen as beautiful. ', 48, 38, 308, 400); //light under text
      
    textSize(11);  
        text('In code line 416 there is a footnote and a link to a lovely video demonstrating a modern kintsugi repair. ', 50, 346, 308, 400);
    
    }//info tab    


        }
 

}//kintsugi info page over first page
 
if (scene === 2)  {
     scene = 0;
     
 }//loop 

                    }; //draw function end wiggly bracket



/* 
Footnote symbol Used: *,


* Wikipedia page on Kintsugi from which a qoute was taken

https://en.wikipedia.org/wiki/Kintsugi#:~:text=Kintsugi%20(Japanese%3A%20%E9%87%91%E7%B6%99%E3%81%8E%2C,gold%2C%20silver%2C%20or%20platinum.

An excelent and soothing video demonstrating a modern kintsugi project.

https://www.youtube.com/watch?v=QEJ23t940UY

*/

