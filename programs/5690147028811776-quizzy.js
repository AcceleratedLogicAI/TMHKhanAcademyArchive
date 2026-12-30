var buttonbottom = 11;
/*
No longer excepting scores, sorry :(
On the HL, Thx so much everyone! :D
Please go here to play : https://www.khanacademy.org/computer-programming/quizzy/5690147028811776?width=673&height=525
If you liked this, please subscribe here : https://www.khanacademy.org/computer-programming/subscribe-to-me-updated/6024814136475648
Working on the pause button still
Worked VERY hard on this
1000+ lines of code
Enjoy!
*/

var keys = [];
var xx = 673;
var yy = 333-100+50-25-10-5;
var yes = 4;
var questionNumber = 0;
var questionTotal = 20;
var h = 600;
var h2 = 600;
var op = false;
var answered = false;
var vv = 0;
var place = 6;
var tran = 673;
var tran2 = 673;
//Really Second 
var score1 = 5510;
var yourname = "Enter your name";
var avatar1 = "default";
//Really Second 
var name1 = "Unstopa Coder :" + " " +score1;
//Really First
var score2 = 5900;
var avatar2 = "default";
//Really First 
var name2 = "ChooYumSpecial :" + " " +score2;
var score3 = 5330;
var avatar3 = "default";
var name3 = "whalien 52 :" + " " +score3;
var score4 = 4730;
var avatar4 = "default";
var name4 = "Oromis :" + " " +score4;
var score5 = 3940;
var avatar5 = "default";
var name5 = "E :" + " " +score5;
var youravatar = "1";
var y3 = 488;
var y4 = 444;
var homes2 = false;
var MP = false;
var MPY = false;
var len = 59;
var MPN = false;
var tx = 194;
var y = 488;
var tecs = "|";
var wait = 0;
var cs = "home";
var y2 = 444;
var o = 0;
var score = 0;
var tim = 0;
var streak = 0;
var question = function(tex,x,y,w,h,n){
fill(255, 255, 255);
textFont(createFont("arial black"));
textSize(n);
text(tex,x,y,w,h);
};
var answer1 = function(tex,x,y){
fill(255, 255, 255);
textFont(createFont("arial black"));
textSize(27);
text(tex,x,y,2000,2000);
};
var answer2 = function(tex,x,y){
fill(255, 255, 255);
textFont(createFont("arial black"));
textSize(27);
text(tex,x,y,2000,2000);
};
var answer3 = function(tex,x,y){
fill(255, 255, 255);
textFont(createFont("arial black"));
textSize(27);
text(tex,x,y,2000,2000);
};
var textbox = function(x,y,w,h){
    noFill();
    noStroke();
    rect(x,y,w,h);
    stroke(255);
    strokeWeight(3);
    line(x,y+h,x+w,y+h);
    fill(255);
    textSize(25);
    text(yourname,x+15,y+40,240,50); 
    if(op === true){
text(yourname+ " " +tecs,x+15,y+40,240,50);
}
   // text(tecs,tx+20,y+40,200,200);
  if(mouseX >= x && mouseX <= x+w &&mouseY >= y && mouseY <= y+h){
cursor("text");
if(MP){
  
  //  println(vv);
    op = true;
    yourname = "";
   
   keyTyped = function(){
    yourname += key.toString();
    if(key.code===BACKSPACE||key.code===DELETE){
yourname=yourname.substring(0,yourname.length-2);
}
     };
}
}
};
var button = function(x,y,w,h,f1,f2,f3,wr,c){
noStroke();
 if(answered === true){
      tim = tim + 0.1;
 }
if(mouseX >= x && mouseX <= x+w &&mouseY >= y && mouseY <= y+h && wr === 1){
if(MP === true&&answered===false){
     answered = true;
   MPN = true;
   streak = 0;
  //tim++;
  // questionNumber++;
  //questionNumber = "leaders";

   
}
    } else if(mouseX >= x && mouseX <= x+w &&mouseY >= y && mouseY <= y+h&& wr === 2){
      if(MP === true&&answered === false){  
          answered = true;
         
     MPY = true;   
     score = score + 200 + streak * 10;
     streak++;
  //   if(y4 > 525){
   //  cs = "leaders";
     }
  //    }
    }
if(c === 1){
{if (mouseX >= x && mouseX <= x+w &&
    mouseY >= y && mouseY <= y+h) {
    cursor("pointer");
    f1 = 74;
    f2 = 184;
    f3 = 75;
    fill(f1, f2, f3);
rect(x,y+11,w,h,10);
}else{
 f1 = 29;
 f2 = 181;
 f3 = 34;
 fill(29, 138, 31);
rect(x,y+buttonbottom,w,h,10);
fill(f1, f2, f3);
rect(x,y,w,h,10);
}
}
}else if (c === 2){
if (mouseX >= x && mouseX <= x+w &&
    mouseY >= y && mouseY <= y+h) {
    cursor("pointer");
    f1 = 168;
    f2 = 132;
    f3 = 59;
    fill(f1, f2, f3);
//fill(168, 132, 59);
rect(x,y+11,w,h,10);
}else{
 f1 = 173;
 f2 = 127;
 f3 = 35;
 fill(138, 107, 30);
rect(x,y+buttonbottom,w,h,10);
fill(f1, f2, f3);
//fill(168, 132, 59);
rect(x,y,w,h,10);
}    
    
}else if(c === 3){
  if (mouseX >= x && mouseX <= x+w &&
    mouseY >= y && mouseY <= y+h) {
    cursor("pointer");
    f1 = 62;
    f2 = 132;
    f3 = 173;
    fill(f1, f2, f3);
rect(x,y+11,w,h,10);
}else{
 f1 = 19;
 f2 = 99;
 f3 = 148;
 fill(22, 85, 122);
rect(x,y+buttonbottom,w,h,10);
 fill(f1, f2, f3);
rect(x,y,w,h,10);
}  
    
}
};
var paused = function(){

  
  
};
var pauseButton = function(x,y,w,h,f1,f2,f3){
if (mouseX >= x && mouseX <= x+w &&
    mouseY >= y && mouseY <= y+h) {
   
    cursor("pointer");
    f1 = 30;
    f2 = 161;
    f3 = 150;
    
    }else{

     f1 = 21;
     f2 = 130;
     f3 = 121;
        fill(f1, f2, f3);
rect(x,y,w,h,4);
    }
fill(f1, f2, f3);
rect(x,y,w,h,4);
fill(255, 255, 255);
rect(x+13,y+8,10,30,4);
rect(x+28,y+8,10,30,4);
};
var nextButton = function(x,y,w,h,f1,f2,f3,yu){
if (mouseX >= x && mouseX <= x+w &&
    mouseY >= y && mouseY <= y+h) {
        if(MP){
            if(yu === 1){
                if(questionNumber >= 20){
  // cs = "final"; 
  wait++;
}else{
                yes = 4;
                cs = "countdown";
}
        
            }
            if(yu === 2){
                //homes2 = true;
                cs = "home2";
            }
            if(yu === 3){
         cs = "question";
        }
        }
    cursor("pointer");
    f1 = 30;
    f2 = 161;
    f3 = 150;
    
    }else{

     f1 = 21;
     f2 = 130;
     f3 = 121;
        fill(f1, f2, f3);
rect(x,y,w,h,4);
    }
fill(f1, f2, f3);
rect(x,y,w,h,4);

};
var avatarButton = function(x,y,w,h,f1,f2,f3,yu){
if(dist(mouseX,mouseY,x,y) <= w/2){
        if(MP){
            cs = "countdown";
            if(yu === 1){
             youravatar = "1";   
            }
            if(yu === 2){
             youravatar = "2";   
            }
            if(yu === 3){
             youravatar = "3";   
            }
            if(yu === 4){
             youravatar = "4";   
            }
            if(yu === 5){
             youravatar = "5";   
            }
            if(yu === 6){
             youravatar = "6";   
            }
            if(yu === 7){
             youravatar = "7";   
            }
            if(yu === 8){
             youravatar = "8";   
            }
            if(yu === 9){
             youravatar = "9";   
            }
            if(yu === 10){
             youravatar = "10";   
            }
            if(yu === 11){
             youravatar = "11";   
            }
            if(yu === 12){
             youravatar = "12";   
            }
            if(yu === 13){
             youravatar = "13";   
            }
            if(yu === 14){
             youravatar = "14";   
            }
            if(yu === 15){
             youravatar = "15";   
            }
            if(yu === 16){
             youravatar = "16";   
            }
            if(yu === 17){
             youravatar = "17";   
            }
            if(yu === 18){
             youravatar = "18";   
            }
            if(yu === 19){
             youravatar = "19";   
            }
            if(yu === 20){
             youravatar = "20";   
            }
            if(yu === 21){
             youravatar = "21";   
            }
            if(yu === 22){
             youravatar = "22";   
            }
            if(yu === 23){
             youravatar = "23";   
            }
            if(yu === 24){
             youravatar = "24";   
            }
        }
    cursor("pointer");
    f1 = 30;
    f2 = 161;
    f3 = 150;
    
    }else{

     f1 = 21;
     f2 = 130;
     f3 = 121;
        fill(f1, f2, f3,150);
ellipse(x,y,w,h);
    }
fill(f1, f2, f3);
ellipse(x,y,w,h);
if(yu === 1){
image(getImage("avatars/aqualine-seed"),x-30,y-30,60,60);   
}
if(yu === 2){
image(getImage("avatars/leafers-seed"),x-30,y-30,60,60);   
}
if(yu === 3){
image(getImage("avatars/duskpin-seed"),x-30,y-30,60,60);   
}
if(yu === 4){
image(getImage("avatars/piceratops-seed"),x-30,y-30,60,60);   
}
if(yu === 5){
image(getImage("avatars/primosaur-seed"),x-30,y-30,60,60);   
}
if(yu === 6){
image(getImage("avatars/starky-seed"),x-30,y-30,60,60);   
}
if(yu === 7){
image(getImage("avatars/aqualine-seedling"),x-30,y-30,60,60);   
}
if(yu === 8){
image(getImage("avatars/leafers-seedling"),x-30,y-30,60,60);   
}
if(yu === 9){
image(getImage("avatars/duskpin-seedling"),x-30,y-30,60,60);   
}
if(yu === 10){
image(getImage("avatars/piceratops-seedling"),x-30,y-30,60,60);   
}
if(yu === 11){
image(getImage("avatars/primosaur-seedling"),x-30,y-30,60,60);   
}
if(yu === 12){
image(getImage("avatars/starky-seedling"),x-30,y-30,60,60);   
}
if(yu === 13){
image(getImage("avatars/aqualine-tree"),x-30,y-30,60,60);   
}
if(yu === 14){
image(getImage("avatars/leafers-tree"),x-30,y-30,60,60);   
}
if(yu === 15){
image(getImage("avatars/duskpin-tree"),x-30,y-30,60,60);   
}
if(yu === 16){
image(getImage("avatars/piceratops-tree"),x-30,y-30,60,60);   
}
if(yu === 17){
image(getImage("avatars/primosaur-tree"),x-30,y-30,60,60);   
}
if(yu === 18){
image(getImage("avatars/starky-tree"),x-30,y-30,60,60);   
}
if(yu === 19){
image(getImage("avatars/aqualine-ultimate"),x-30,y-30,60,60);   
}
if(yu === 20){
image(getImage("avatars/leafers-ultimate"),x-30,y-30,60,60);   
}
if(yu === 21){
image(getImage("avatars/duskpin-ultimate"),x-30,y-30,60,60);   
}
if(yu === 22){
image(getImage("avatars/piceratops-ultimate"),x-30,y-30,60,60);   
}
if(yu === 23){
image(getImage("avatars/primosaur-ultimate"),x-30,y-30,60,60);   
}
if(yu === 24){
image(getImage("avatars/starky-ultimate"),x-30,y-30,60,60);   
}
};
var right = function(){
if(MPY === true){
    
 fill(24, 173, 29);
rect(h2,y4,700,200);
fill(255, 255, 255);
    textSize(20);
text("Nice!",h2+337,y3,2000,200);
h2 += (-25 - h2) /20;  
}
if(h < - 24){
 y -= (-25 - y) /40;     
    y2 -= (-25 - y2) /40;  
}
};
var wrong = function(){
if(MPN === true){
    
 fill(255, 0, 0);
rect(h,y2,700,200);
fill(255, 255, 255);
    textSize(20);
text("Sorry , you're wrong ",h+274,y,2000,200);
h += (-25 - h) /20;  }


if(h2 < - 24){
 y3 -= (-25 - y3) /40;     
    y4 -= (-25 - y4) /40;  
}  
};
var final = function(){
background(0);
fill(255);
textSize(60);
textFont(createFont("arial black"));
text("Great Job!",154,67,2000,200);
textSize(25);
text(yourname,154+55,22+400,2000,200);
textSize(25);
text("Score : "+score,256,149,2000,200);
textSize(20-5-2-1);
text("If your score is better than this, please post it , your avatar and your name in the T&T. Score : " +score5+"\n                                                  Be honest and don't cheat!",10,475,2000,200);
noStroke();
xx += (270 - xx) /20;
if(youravatar === "1"){
image(getImage("avatars/aqualine-seed"),xx,yy,100,100);
}
if(youravatar === "2"){
image(getImage("avatars/leafers-seed"),xx,yy,100,100);
}
if(youravatar === "3"){
image(getImage("avatars/duskpin-seed"),xx,yy,100,100);
}
if(youravatar === "4"){
image(getImage("avatars/piceratops-seed"),xx,yy,100,100);
}
if(youravatar === "5"){
image(getImage("avatars/primosaur-seed"),xx,yy,100,100);
}
if(youravatar === "6"){
image(getImage("avatars/starky-seed"),xx,yy,100,100);
}
if(youravatar === "7"){
image(getImage("avatars/aqualine-seedling"),xx,yy,100,100);
}
if(youravatar === "8"){
image(getImage("avatars/leafers-seedling"),xx,yy,100,100);
}
if(youravatar === "9"){
image(getImage("avatars/duskpin-seedling"),xx,yy,100,100);
}
if(youravatar === "10"){
image(getImage("avatars/piceratops-seedling"),xx,yy,100,100);
}
if(youravatar === "11"){
image(getImage("avatars/primosaur-seedling"),xx,yy,100,100);
}
if(youravatar === "12"){
image(getImage("avatars/starky-seedling"),xx,yy,100,100);
}
if(youravatar === "13"){
image(getImage("avatars/aqualine-tree"),xx,yy,100,100);
}
if(youravatar === "14"){
image(getImage("avatars/leafers-tree"),xx,yy,100,100);
}
if(youravatar === "15"){
image(getImage("avatars/duskpin-tree"),xx,yy,100,100);
}
if(youravatar === "16"){
image(getImage("avatars/piceratops-tree"),xx,yy,100,100);
}
if(youravatar === "17"){
image(getImage("avatars/primosaur-tree"),xx,yy,100,100);
}
if(youravatar === "18"){
image(getImage("avatars/starky-tree"),xx,yy,100,100);
}
if(youravatar === "19"){
image(getImage("avatars/aqualine-ultimate"),xx,yy,100,100);
}
if(youravatar === "20"){
image(getImage("avatars/leafers-ultimate"),xx,yy,100,100);
}
if(youravatar === "21"){
image(getImage("avatars/duskpin-ultimate"),xx,yy,100,100);
}
if(youravatar === "22"){
image(getImage("avatars/piceratops-ultimate"),xx,yy,100,100);
}
if(youravatar === "23"){
image(getImage("avatars/primosaur-ultimate"),xx,yy,100,100);
}
if(youravatar === "24"){
image(getImage("avatars/starky-ultimate"),xx,yy,100,100);
}
};
var leaders = function(){
  //  hhh = 0;
translate(tran,0);
// background(0);
fill(0,0,0);
rect(0,0,674,526);
 fill(255);
 textSize(35);
 text("Leader Board",210,23,2000,200);

 fill(23, 107, 90);
 rect(160-45,100,343,40,10);
 rect(160-45,100+65,343,40,10);
 rect(160-45,100+65*2,343,40,10);
 rect(160-45,100+65*3,343,40,10);
 rect(160-45,100+65*4,343,40,10);
 rect(160-45,100+65*5,343,40,10); stroke(255);
 strokeWeight(3);
 ellipse(450+20,118,60,60);
  ellipse(450+20,118+65*2,60,60);
  ellipse(450+20,118+65*3,60,60);
  ellipse(450+20,118+65*4,60,60);
  ellipse(450+20,118+65*5,60,60);
  ellipse(450+20,118+65,60,60);
 
 if(avatar1 === "default"){
image(getImage("avatars/leaf-green"),445,93,50,50);
}
if(avatar2 === "default"){
image(getImage("avatars/leafers-seedling"),448,93+65,50,50);
}
if(avatar3 === "default"){
image(getImage("avatars/aqualine-tree"),445,93+65*2,50,50);
}
if(avatar4 === "default"){
image(getImage("avatars/duskpin-tree"),445,93+65*3,50,50);
}
if(avatar5 === "default"){
image(getImage("avatars/leafers-ultimate"),445,93+65*4,50,50);
}
if(youravatar === "default"){
image(getImage("avatars/leaf-green"),445,93+65*5,50,50);
}

if(youravatar === "1"){
image(getImage("avatars/aqualine-seed"),445,93+65*5,50,50);
}
if(youravatar === "2"){
image(getImage("avatars/leafers-seed"),445,93+65*5,50,50);
}
if(youravatar === "3"){
image(getImage("avatars/duskpin-seed"),445,93+65*5,50,50);
}
if(youravatar === "4"){
image(getImage("avatars/piceratops-seed"),445,93+65*5,50,50);
}
if(youravatar === "5"){
image(getImage("avatars/primosaur-seed"),445,93+65*5,50,50);
}
if(youravatar === "6"){
image(getImage("avatars/starky-seed"),445,93+65*5,50,50);
}
if(youravatar === "7"){
image(getImage("avatars/aqualine-seedling"),445,93+65*5,50,50);
}
if(youravatar === "8"){
image(getImage("avatars/leafers-seedling"),445,93+65*5,50,50);
}
if(youravatar === "9"){
image(getImage("avatars/duskpin-seedling"),445,93+65*5,50,50);
}
if(youravatar === "10"){
image(getImage("avatars/piceratops-seedling"),445,93+65*5,50,50);
}
if(youravatar === "11"){
image(getImage("avatars/primosaur-seedling"),445,93+65*5,50,50);
}
if(youravatar === "12"){
image(getImage("avatars/starky-seedling"),445,93+65*5,50,50);
}
if(youravatar === "13"){
image(getImage("avatars/aqualine-tree"),445,93+65*5,50,50);
}
if(youravatar === "14"){
image(getImage("avatars/leafers-tree"),445,93+65*5,50,50);
}
if(youravatar === "15"){
image(getImage("avatars/duskpin-tree"),445,93+65*5,50,50);
}
if(youravatar === "16"){
image(getImage("avatars/piceratops-tree"),445,93+65*5,50,50);
}
if(youravatar === "17"){
image(getImage("avatars/primosaur-tree"),445,93+65*5,50,50);
}
if(youravatar === "18"){
image(getImage("avatars/starky-tree"),445,93+65*5,50,50);
}
if(youravatar === "19"){
image(getImage("avatars/aqualine-ultimate"),445,93+65*5,50,50);
}
if(youravatar === "20"){
image(getImage("avatars/leafers-ultimate"),445,93+65*5,50,50);
}
if(youravatar === "21"){
image(getImage("avatars/duskpin-ultimate"),445,93+65*5,50,50);
}
if(youravatar === "22"){
image(getImage("avatars/piceratops-ultimate"),445,93+65*5,50,50);
}
if(youravatar === "23"){
image(getImage("avatars/primosaur-ultimate"),445,93+65*5,50,50);
}
if(youravatar === "24"){
image(getImage("avatars/starky-ultimate"),445,93+65*5,50,50);
}
fill(255);
textSize(19);
text(name1,154,178,2000,200);
text(name2,154,178-65,2000,200);
text(name3,154,178+65,2000,200);
text(name4,154,178+65*2,200,200);
text(name5,154,178+65*3,200,200);
text(yourname + " : " + score,154,178+65*4,2000,100/2*4);
textSize(19);
text("1.",122,178-65,200,200);
text("2.",122,178,200,200);
text("3.",122,178+65,200,200);
text("4.",122,178+65*2,200,200);
text("5.",122,178+65*3,200,200);
text("?.",122,178+65*4,200,200);

 noStroke(); 
 
};
var question1 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,1,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,2,2);

question("What is my pet bearded dragon's name?",45,140,2000,200,27);
answer1("Fuzzy",75,371);
answer2("Bert",516,371);
answer3("Bob",303,371);



};
var question2 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,2,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question("Originally, Amazon only sold what kind of product?",16,146,2000,200,23);
answer1("Books",72,371);
answer2("Movies",501,371);
answer3("Games",287,371);

};
var question3 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,2,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question("What language does the word robot come from?",30,146,2000,200,23);
answer1("Czech",72,371);
answer2("Spanish",496,371);
answer3("Greek",287,371);

};
var question4 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,1,3);
button(238,300,200,200,29,181,34,2,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question("What was eBay originally called?",123,146,2000,200,23);
answer1("eMarket",58,371);
answer2("webBay",493,371);
answer3("Auction\n   Web",280,371);

};
var question5 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,2,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question("How many people have walked on the moon?",46,146,2000,200,23);
answer1("12",100,371);
answer2("7",543,371);
answer3("5",326,371);

};
var question6 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,2,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question("What are three consecutive strikes in bowling called?",13,146,2000,200,22);
answer1("A turkey",56,371);
answer2("A triple",496,371);
answer3("A spare",271,371);

};
var question7 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,1,3);
button(238,300,200,200,29,181,34,2,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question("What is the national dish of Spain?",128,146,2000,200,22);
answer1("Gazpacho",43,371);
answer2("Fideuà",502,371);
answer3("Paella",286,371);

};
var question8 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,1,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,2,2);
//textSize();
question("What is the world's biggest island?",115,146,2000,200,22);
answer1("Hawaii",69,371);
answer2("Greenland",478,371);
answer3("Iceland",282,371);

};
var question9 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,2,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question("Which country sees the most international tourists annually?",21,146,2000,200,20-1);
answer1("France",63,371);
answer2("Italy",519,371);
answer3("Germany",268,371);

};
var question10 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,1,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,2,2);
//textSize();
question("What is the hardest substance in the human body?",32,146,2000,200,22);
answer1("  Bone\nMarrow",60,362);
answer2(" Tooth\nenamel",501,362);
answer3("Fingernails",256,371);

};
var question11 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,2,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question("Dolly was the first cloned animal. What type of animal was she?",18,146,2000,200,18);
answer1("A sheep",56,371);
answer2("A dog",502,371);
answer3("A cow",286,371);

};
var question12 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,1,3);
button(238,300,200,200,29,181,34,2,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question("In what year were the Academy Awards first presented?",13,146,2000,200,21);
answer1("   1947",52,371);
answer2("  1918",496,371);
answer3("  1929",282,371);

};
var question13 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,1,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,2,2);
//textSize();
question("What is the name of Princess Leia's home planet in Star Wars?",13,146,2000,200,19);
answer1("Corellia",58,371);
answer2("Alderaan",489,371);
answer3("Dagobah",273,371);

};
var question14 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,1,3);
button(238,300,200,200,29,181,34,2,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question("        What year did Facebook launch?",13,146,2000,200,27);
answer1("   2002",52,371);
answer2("  2007",496,371);
answer3("  2004",282,371);

};
var question15 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,2,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question(" How many characters did Twitter originally restrict tweets to?",5,146,2000,200,19);
answer1("    140",52,371);
answer2("   220",496,371);
answer3("   100",282,371);

};
var question16 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,2,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question(" Which team scored the most points ever in a single Super Bowl?",13,146,2000,200,18);
answer1("The 49ers",46,371);
answer2("The Patriots",464,371);
answer3("The Steelers",244,371);

};
var question17 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,1,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,2,2);
//textSize();
question("       How many countries are in Africa?",13,146,2000,200,27);
answer1("     59",52,371);
answer2("    54",496,371);
answer3("    37",282,371);

};
var question18 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,2,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question(" What color do bananas glow under black light?",6,146,2000,200,25);
answer1("   Blue",52,371);
answer2(" Black",496,371);
answer3(" Green",282,371);

};
var question19 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,2,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,1,2);
//textSize();
question("After how many personal fouls is a player ejected from an NBA game?",13,146,2000,200,17);
answer1("   Six",66,371);
answer2(" Three",499,371);
answer3("  Four",282,371);

};
var question20 = function(){
cs = "question";
background(0, 0, 0);
button(20,300,200,200,19,99,148,1,3);
button(238,300,200,200,29,181,34,1,1);
button(455,300,200,200,173,127,35,2,2);
//textSize();
question("What year was the first iPhone released?",93,146,2000,200,21);
answer1("   2000",52,371);
answer2("  2007",496,371);
answer3("  2003",282,371);

};
var home = function(){
pushMatrix();
translate(-28,0);
background(0);
fill(255);
textSize(60);
textFont(createFont("arial black Italics"));
text("Q",238,13,200,200);
fill(29, 181, 24);
text("u",291,13,200,200);
fill(173, 127, 35);
text("i",336,13,200,200);
fill(19,99,148);
text("z",364,13,200,200);
fill(255);
text("z",405,13,200,200);
text("y",444,13,200,200);
popMatrix();
textSize(15);

text("(Click textbox to clear/Enter to proceed)",164,318,2000,2000);

textbox(194,221,275,75);
if(keys[10]){
cs = "home2";   
}
if(vv >= 1){
        tecs = "|"; 
}
 if(vv >= 2){
     tecs = ""; 
}
 if(vv >= 3){
 vv = 0;    
}
noStroke();
textSize(24);
//nextButton(503,401,140,50,21,130,121,2);
//fill(255);
//text("Next",538,415,200,200);
};
var countdown = function(){
     tim = 0;
pushMatrix();
translate(-28,0);
background(0);
fill(255);
textSize(60);
textFont(createFont("arial black Italics"));
text("Q",238,13,200,200);
fill(29, 181, 24);
text("u",291,13,200,200);
fill(173, 127, 35);
text("i",336,13,200,200);
fill(19,99,148);
text("z",364,13,200,200);
fill(255);
text("z",405,13,200,200);
text("y",444,13,200,200);
popMatrix();
frameRate(0.7);
yes--;
textSize(100);
fill(255);
text(yes,258+30,209+25,2000,2000);
if(yes < 0){
    frameRate(70);
 cs = "question";
 questionNumber++;
}
};
var home2 = function(){
//translate(tran2,0);
fill(0);
rect(0,0,674,526);
//if(tran2>= 650){
 background( 0);  fill(255);
textSize(45);
textFont(createFont("arial black Italics"));
text("Choose your Avatar",101,21,514,200);
stroke(255);
strokeWeight(3);
avatarButton(130,200,80,80,21,130,121,1);
avatarButton(130+85,200,80,80,21,130,121,2);
avatarButton(130+85*2,200,80,80,21,130,121,3);
avatarButton(130+85*3,200,80,80,21,130,121,4);
avatarButton(130+85*4,200,80,80,21,130,121,5);
avatarButton(130+85*5,200,80,80,21,130,121,6);
avatarButton(130,200+85,80,80,21,130,121,7);
avatarButton(130+85,200+85,80,80,21,130,121,8);
avatarButton(130+85*2,200+85,80,80,21,130,121,9);
avatarButton(130+85*3,200+85,80,80,21,130,121,10);
avatarButton(130+85*4,200+85,80,80,21,130,121,11);
avatarButton(130+85*5,200+85,80,80,21,130,121,12);
avatarButton(130,200+85*2,80,80,21,130,121,13);
avatarButton(130+85,200+85*2,80,80,21,130,121,14);
avatarButton(130+85*2,200+85*2,80,80,21,130,121,15);
avatarButton(130+85*3,200+85*2,80,80,21,130,121,16);
avatarButton(130+85*4,200+85*2,80,80,21,130,121,17);
avatarButton(130+85*5,200+85*2,80,80,21,130,121,18);
avatarButton(130,200+85*3,80,80,21,130,121,19);
avatarButton(130+85,200+85*3,80,80,21,130,121,20);
avatarButton(130+85*2,200+85*3,80,80,21,130,121,21);
avatarButton(130+85*3,200+85*3,80,80,21,130,121,22);
avatarButton(130+85*4,200+85*3,80,80,21,130,121,23);
avatarButton(130+85*5,200+85*3,80,80,21,130,121,24);
};
draw = function() {
cursor("default");
if(cs === "home"){
home();
if(op === true){
vv = vv + 0.045;
}
}
/*if(homes2 === true){
 cs = "home2";   
}*/
if(cs === "home2"){
 home2();   
 //tran2 += (0 - tran2) /40;
 
}
if(tim > 50){
cs = "leaders";
}
if(cs === "leaders"){
       //tim = 0;
  h2 = 600;
  y3 = 488;
  //hhh = 0.1;
   y2 = 444;
    y = 488;
//    MPN = false;
  //MPY = false;
  //println(MPY+MPN);
  y4 = 444;
  //  answered = false;
   h = 600;
    //yes = 4;
    MPY = false;
    MPN = false;
    answered = false;
leaders();
tran += (0 - tran) /40;
nextButton(513,467,140,50,21,130,121,1);
fill(255);
pushStyle();
textSize(24);
text("Next",546,483,200,200);   
popStyle();
pauseButton(17,8,50,50,21,130,121);
}
if(questionNumber >= 10){
 len = 70;   
}
if(cs === "countdown"){
    
    tran = 673;
 countdown();   
}
if(cs === "paused"){
paused();
}
if(wait >= 1){
 cs = "final";   
}
if(cs === "final"){
 final();   
}
if(cs === "question"){
    if(questionNumber === 1){
    question1();
   
    }else if(questionNumber === 2){
      question2();  
     
    }else if(questionNumber === 3){
      question3();    
    }else if(questionNumber === 4){
      question4();    
    }else if(questionNumber === 5){
      question5();    
    }else if(questionNumber === 6){
      question6();    
    }else if(questionNumber === 7){
      question7();    
    }else if(questionNumber === 8){
      question8();    
    }else if(questionNumber === 9){
      question9();    
    }else if(questionNumber === 10){
      question10();    
    }else if(questionNumber === 11){
      question11();    
    }else if(questionNumber === 12){
      question12();    
    }else if(questionNumber === 13){
      question13();    
    }else if(questionNumber === 14){
      question14();    
    }else if(questionNumber === 15){
      question15();    
    }else if(questionNumber === 16){
      question16();    
    }else if(questionNumber === 17){
      question17();    
    }else if(questionNumber === 18){
      question18();    
    }else if(questionNumber === 19){
      question19();    
    }else if(questionNumber === 20){
      question20();    
    }
    pauseButton(17,8,50,50,21,130,121);
//}
right();
wrong();

textSize(18);
fill(17, 79, 67);
rect(75,9,len,50,5);
fill(17, 79, 67);
rect(436,9,181,50,5);
fill(255, 0, 0);
//text(tim,200,200,200,200);
fill(255, 255, 255);
textFont(createFont("arial black Italics"));
text(questionNumber+"/"+questionTotal,82,26,2000,200);
text("Score : "+score,464,26,2000,200);
questionNumber = constrain(questionNumber,0,questionTotal);}


MP = false;


};if(width < 673){
    println("Pls go here to play : https://www.khanacademy.org/computer-programming/quizzy/5690147028811776?width=673&height=525");
    
 
}
mouseClicked = function(){
  MP = true;   
};
keyPressed = function(){
keys[keyCode] = true;
};
keyReleased = function(){
keys[keyCode] = false;
};