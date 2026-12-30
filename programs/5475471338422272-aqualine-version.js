var name = "" || "Starky";
//         ^^ put your pet's name in there.

// VARS {

var TVtime = 0;
var rival = getImage("avatars/piceratops-seed");
var eaten = false;
var level = 1;
var keyGotten = false;
var px = 34,py=288;
var rx = 90, ry = 90;
var hungry = 0;
var state = 1;
var keys = [];
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;
};
var o = 900;
var playery = 340, rivaly = 340;
var sleepyness = 0;
var pet = getImage("avatars/aqualine-seed");
var energy = 0;
var x = 188,y = 274,w = 128,h = 39;
var n = 53,ny = 344,nw = 128,nh = 33;
var x0 = 53,y0 = 303,w0 = 66,h0 = 30;
var x2 = 188,y2 = 330,w2 = 128,h2 = 39;
var x5 = 53,y5 = 185,w5 = 65,h5 = 33;
var x6 = 53,y6 = 225,w6 = 65,h6 = 33;
var x7 = 53,y7 = 265,w7 = 65,h7 = 33;
var x8 = 58,y8 = 50,w8 = 96,h8 = 37;
var x9 = 358,y9 = 26,w9 = 99,h9 = 37;
var bx = 282,by = 25,bw = 68,bh = 40;
var w3 = 67,w4 = 126;
var sleeping = false;
var scene = "home";
var tvScreen = 3;
var sleep = 0;
var sleep_ = constrain(sleep,0,168);

// }

function starkyIsAsleep(){
    rectMode(LEFT);
    fill(255);
    rect(5,203,240,114);
    fill(255, 0, 0);
    rect(50,203,195,114);
    fill(0, 104, 156);
    
    pushMatrix();  
        translate(12,56);
        fill(255, 255, 255);
        rect(90,90,169,14);
        fill(0, 255, 0);
        rect(91,90,sleep_,14);
        fill(0);
        text("Sleep",275,101);
    popMatrix();
    
    pushMatrix();
        translate(-129,366);
        rotate(-76);
        image(pet,90,90);
        noStroke();
        if(state === 1){
            fill(112, 222, 255);
            ellipse(157,165,27,20);
            ellipse(136,169,27,20);
            rect(157,161,30,8);
            rect(117,162,30,8);
            fill(0);
            ellipse(149,183,6,6);
        }else if(state === 2){
            fill(132, 0, 255);
            ellipse(140,193,27,20);
            rect(150,191,15,8);
            rect(125,188,30,8);
            fill(0);
            ellipse(142,203,6,6);
        }else if(state === 3){
            fill(0, 255, 4);
            ellipse(158,171,22,17);
            ellipse(141,171,21,17);
            rect(126,166,15,8);
            rect(141,167,30,8);
            fill(0);
            ellipse(147,184,6,6);
        }
        fill(0, 0, 0);
        text("ZZZ",180,131);
        stroke(0);
        noFill();
    popMatrix();
    sleep_ = constrain(sleep_,0,168);
    
    sleep_+=0.6;
    
    if(sleep_ > 168){
        fill(0);
        text("Sleep meter full!",130,364);
        energy+=15;
    }
    
}

draw = function() {
    
    if(hungry > 30){
        println("I'm hungry! Feed me!");
    }
    if(hungry < 0){
        hungry = 0;
    }
    if(energy > 500){
        pet = getImage("avatars/aqualine-seedling");
        state = 2;
    }if(energy > 5000){
        pet = getImage("avatars/aqualine-sapling");
        state = 3;
    }
    if(energy > 10000){
        pet = getImage("avatars/aqualine-tree");
        state = 4;
    }
    if(energy > 100000){
        pet = getImage("avatars/aqualine-ultimate");
        state = 5;
    }
    if(sleepyness > 30 || sleepyness > 45){
        println("I'm tired! I wanna go to sleep!");
    }if(sleepyness > 50){
        scene = "sleep";
        rivaly=340;
        playery=340;
    }
    
    if(scene === "tv"){
		TVtime++;
    }else {
		TVtime = 0;
    }
    
    if(TVtime > 300){
		println("Too much TV time");
    }
    
    switch(scene){
        // RACE { 
        case "race":
            background(12, 212, 102);
            for (var i = 11; i < width - 20; i += 40) {
                fill(0, 0, 0);
                rect(i, 20, 20, 20);
                rect(i + 20, 40, 20, 20);
                fill(255, 255, 255);
                rect(i+20, 20, 20, 20);
                rect(i, 40, 20, 20);
            }
            fill(224, 224, 224);
            rect(x8,y8,w8,h8);
             if(playery > 200-402/2 && playery < 200+402/2 && playery > 30-43/2 && playery < 30+43/2){
                scene = "win";
            }else if(rivaly > 200-402/2 && rivaly < 200+402/2 && rivaly > 30-43/2 && rivaly < 30+43/2){
                scene = "lost";
            }
            fill(0);
            text("< BACK >",18,58);
            fill(0,o);
            text("Use arrow keys to move",109,188);
            if(mouseX > x8-w8/2 && mouseX < x8+w8/2 && mouseY > y8-h8/2 && mouseY < y8+h8/2){
                w8 = lerp(w8,107,0.1);
                if(mouseIsPressed){
                    scene = "gamePlay";
                    rivaly=340;
                    playery=340;
                }
            }else{
                w8 = lerp(w8,94,0.1);
            }
            image(pet,213,playery,68,68);
            image(rival,151,rivaly,68,68);
            if(state === 2){
                rival = getImage("avatars/piceratops-seedling");
            }
            if(state === 3){
                rival = getImage("avatars/piceratops-sapling");
            }
            if(state === 4){
                rival = getImage("avatars/piceratops-tree");
            }
            if(state === 5){
                rival = getImage("avatars/piceratops-ultimate");
            }
            o=128;
            rivaly-=0.3;
            if(keys[UP]){
                sleepyness+=0.1/3;
                hungry+=0.1/6;
                playery-=0.5;
            }
            break;
        //}
        // SURFING {
        case "surf":
            background(0, 225, 255);
            stroke(0, 166, 255);
            strokeWeight(2);
            for(var i = 0;i<450;i+=58){
                for(var u = 0;u < 400;u+=52){
                    noFill();
                    arc(i,u,90,90,50,128);
                }
            }
            noStroke();
            pushMatrix();
                scale(0.8);
                fill(200, 255, 0);
                rect(px+59,py+52,102,209,90);
                fill(13, 255, 0);
                rect(px+59,py+52,30,209,90);
                image(pet,px+8,py,90,90);
            popMatrix();

                if(keys[UP]){
                    py-=2;
                    sleepyness+=0.1/3;
                    hungry+=0.1/6;
                }
                if(keys[DOWN]){
                    py+=2;
                    sleepyness+=0.1/3;
                    hungry+=0.1/6;
                }
                if(keys[LEFT]){
                    px-=2;
                    sleepyness+=0.1/3;
                    hungry+=0.1/6;
                }
                if(keys[RIGHT]){
                    px+=2;
                    sleepyness+=0.1/3;
                    hungry+=0.1/6;
                }
                fill(224, 224, 224);
                rect(x8,y8,w8,h8);
                if(mouseX > x8-w8/2 && mouseX < x8+w8/2 && mouseY > y8-h8/2 && mouseY < y8+h8/2){
                    w8 = lerp(w8,107,0.1);
                    if(mouseIsPressed){
                        scene = "gamePlay";
                    }
                }else{
                    w8 = lerp(w8,94,0.1);
                }
                fill(0);
                text("< BACK >",18,58);
                px = constrain(px,0,400);
                py = constrain(py,0,400);
            break;
        //}
        // EATING {
        case "eat":
            background(255, 255, 255);
            
            image(pet,41,9,361,361);
            fill(153, 153, 153);
            ellipse(mouseX,mouseY,83,25);
            rect(mouseX+80,mouseY,90,16,90);
            if(eaten === false){
                fill(230, 165, 0);
                ellipse(mouseX,mouseY,55,12);
                image(getImage("space/planet"),mouseX-9,mouseY-29,40,40);
                image(getImage("space/planet"),mouseX-25,mouseY-20,32,32);
            }
            hungry-=0.1;
            fill(224, 224, 224);
            rect(x8,y8,w8,h8);
            if(mouseX > x8-w8/2 && mouseX < x8+w8/2 && mouseY > y8-h8/2 && mouseY < y8+h8/2){
                w8 = lerp(w8,107,0.1);
                if(mouseIsPressed){
                    scene = "gamePlay";
                }
            }else{
                w8 = lerp(w8,94,0.1);
            }
            if(mouseY > 200 && mouseX > 200){
                eaten = true;
            }
            if(state === 4 && mouseY < 350 && mouseX > 200){
                eaten=true;
            }
            fill(0);
            text("< BACK >",18,58);
            break;
        //}
        // STATS {
        case "stats":
            background(255);
            fill(0);
            text("Sleepyness = " + round(sleepyness) + "\nState:" + state+"\nHunger:"+round(hungry) + "\nEnergy: " + round(energy),143,134);
            fill(224, 224, 224);
            rect(x8,y8,w8,h8);
            if(mouseX > x8-w8/2 && mouseX < x8+w8/2 && mouseY > y8-h8/2 && mouseY < y8+h8/2){
                w8 = lerp(w8,107,0.1);
                if(mouseIsPressed){
                    scene = "gamePlay";
                }
            }else{
                w8 = lerp(w8,94,0.1);
            }
            fill(0);
            text("< BACK >",18,58);
            break;
        //}
        // WINNING AND LOSING IN "PLAY" { 
        case "lost":
            background(255, 255, 255);
            fill(224, 224, 224);
            rect(x8,y8,w8,h8);
            fill(0);
            text("< BACK >",18,58);
            textSize(50);
            text("< YOU LOST >",59,208);
            textSize(20);
            if(mouseX > x8-w8/2 && mouseX < x8+w8/2 && mouseY > y8-h8/2 && mouseY < y8+h8/2){
                w8 = lerp(w8,107,0.1);
                if(mouseIsPressed){
                    scene = "gamePlay";
                    rivaly=340;
                    playery=340;
                }
            }else{
                w8 = lerp(w8,94,0.1);
            }
            break;
        case "win":
            background(0, 204, 255);
            fill(224, 224, 224);
            rect(x8,y8,w8,h8);
            fill(0);
            text("< BACK >",18,58);
            textSize(50);
            text("< YOU WON! >",59,208);
            textSize(20);
            if(mouseX > x8-w8/2 && mouseX < x8+w8/2 && mouseY > y8-h8/2 && mouseY < y8+h8/2){
                w8 = lerp(w8,107,0.1);
                if(mouseIsPressed){
                    scene = "gamePlay";
                    rivaly=340;
                    playery=340;
                }
            }else{
                w8 = lerp(w8,94,0.1);
            }
            break;
        //}
        // SLEEP {
        case "sleep":
            sleepyness = 0;
            background(255);
            starkyIsAsleep();
            fill(224, 224, 224);
            rectMode(CENTER);
            rect(x8,y8,w8,h8);
            fill(0);
            text("< BACK >",18,58);
            if(mouseX > x8-w8/2 && mouseX < x8+w8/2 && mouseY > y8-h8/2 && mouseY < y8+h8/2){
                w8 = lerp(w8,107,0.1);
            if(mouseIsPressed){
                    scene = "gamePlay";
                    sleep_ = 0;
                }
            }else{
                w8 = lerp(w8,94,0.1);
            }
            energy+=1;
            break;
        //}
        // PLAY {
        case "play":
            scene = "race";
            break;
        //}
        // TV { 
        case "tv":
            background(255);
            fill(0);
            rect(199,190,272,153);
            fill(255, 255, 255);
            rect(196,189,224,117);
            fill(0);
            rect(193,291,51,52);
            fill(135, 3, 3);
            rect(width/2,362,403,90);
            fill(255, 0, 0);
            ellipse(90,258,10,10);
            fill(173, 0, 0);
            ellipse(105,258,10,10);
            fill(0);
            if(tvScreen === 1){
                image(getImage("avatars/old-spice-man"),90,155,90,90);
                text("Eat your\nveggies kids!",179,183);
            }else if(tvScreen === 2){
                image(getImage("avatars/robot_male_3"),90,155,90,90);
                text("Autobots, \nroll out",197,183);
            }else if(tvScreen === 3){
                image(getImage("avatars/aqualine-tree"),90,155,90,90);
                text("Learn to code\non Khan \nAcademy!",179,183);
            }
            fill(224, 224, 224);
            rect(x8,y8,w8,h8);
            fill(0);
            text("< BACK >",18,58);
            if(mouseX > x8-w8/2 && mouseX < x8+w8/2 && mouseY > y8-h8/2 && mouseY < y8+h8/2){
                w8 = lerp(w8,107,0.1);
                if(mouseIsPressed){
                    scene = "gamePlay";
                }
            }else{
                w8 = lerp(w8,94,0.1);
            }
            fill(230, 230, 230);
            rect(41,353,29,24);
            rect(86,353,29,24);
            rect(127,353,29,24);
            
            image(getImage("space/1"),35,346,17,17);
            image(getImage("space/2"),80,346,17,18);
            image(getImage("space/3"),121,346,17,18);
            
            if(mouseX > 41-29/2 && mouseX < 41+29/2 && mouseY > 353-24/2 && mouseY < 353+24/2){
                if(mouseIsPressed){
                    tvScreen=1;
                }
                
            }
            
            if(mouseX > 86-29/2 && mouseX < 86+29/2 && mouseY > 353-24/2 && mouseY < 353+24/2){
                if(mouseIsPressed){
                    tvScreen = 2;
                }
            }
            if(mouseX > 127-29/2 && mouseX < 127+29/2 && mouseY > 353-24/2 && mouseY < 353+24/2){
                if(mouseIsPressed){
                    tvScreen = 3;
                }
            }
            
            break;
        //}
        // ABOUT {
        case "about":
            background(255);
            fill(209, 209, 209);
            noStroke();
            rectMode(CENTER);
            rect(width/2,369,w3,43);
            if(mouseX > width/2-89/2 && mouseX < width/2+89/2 && mouseY > 369-43/2 && mouseY < 369+43/2){
                w3 = lerp(w3,90,0.1);
                if(mouseIsPressed){
                    scene = "home";
                }
            }else{
                w3 = lerp(w3,128,0.1);
            }
            fill(0);
            text("< BACK >",160,379);
            text("This is a program made by Marvel456.\nMade on the 11th of December 2020.\n",35,175);
            break;
        // }
        // GAME {
        case "gamePlay":
            noStroke();
            background(255, 255, 255);
            fill(189, 118, 61);
            rect(200,340,400,118);
            fill(0, 140, 255);
            ellipse(253,331,267,36);
            fill(0, 85, 255);
            ellipse(253,331,178,18);
            image(pet,189,237,118,118);
            fill(153, 19, 19);
            rect(90,90,119,91);
            fill(255, 255, 255);
            rect(90,90,99,78);
            image(getImage("creatures/Winston"),61,62,60,60);

            pushMatrix();  
                rotate(18);
                fill(24, 168, 163);
                rect(310,31,203,63);
                fill(0);
                text("HOME SWEET HOME",225,36);
            popMatrix();
            
            noFill();
            strokeWeight(2);
            stroke(158, 0, 0);
            bezier(274,90,290,20,308,84,316,104);
            noStroke();
            fill(0);
            ellipse(290,63,5,5);
            fill(0, 174, 255);
            rect(x9,y9,w9,h9);
            fill(0, 0, 0);
            text("Stats",338,31);
            fill(166, 255, 0);
            rect(x5,y5,w5,h5);
            rect(x6,y6,w6,h6);
            rect(x7,y7,w7,h7);
            rect(x0,y0,w0,h0);
            rect(n,ny,nw,nh);
            fill(255, 242, 0);
            rect(bx,by,bw,bh);
            fill(0);
            text("TV",39,193);
            text("Play",34,231);
            text("Sleep",28,273);
            text("Eat",35,309);
            text("How",262,31);
            text("Surf",32,353);
            if(mouseX > bx-bw/2 && mouseX < bx+bw/2 && mouseY > by-bh/2 && mouseY < by+bh/2){
                bw = lerp(bw,91,0.1);
                if(mouseIsPressed){
                    scene = "game";
                }
            }else{
                bw=lerp(bw,65,0.1);
            }
            if(mouseX > n-nw/2 && mouseX < n+nw/2 && mouseY > ny-nh/2 && mouseY < ny+nh/2){
                nw = lerp(nw,91,0.1);
                if(mouseIsPressed){
                    scene = "surf";
                }
            }else{
                nw=lerp(nw,65,0.1);
            }
            if(mouseX > x9-w9/2 && mouseX < x9+w9/2 && mouseY > y9-h9/2 && mouseY < y9+h9/2){
                w9 = lerp(w9,86,0.1);
                if(mouseIsPressed){
                    scene = "stats";
                }
            }else{
                w9 = lerp(w9,64,0.1);
            }
            
            if(mouseX > x5-w5/2 && mouseX < x5+w5/2 && mouseY > y5-h5/2 && mouseY < y5+h5/2){
                w5 = lerp(w5,86,0.1);
                if(mouseIsPressed){
                    scene = "tv";
                }
            }else{
                w5 = lerp(w5,64,0.1);
            }
            if(mouseX > x6-w6/2 && mouseX < x6+w6/2 && mouseY > y6-h6/2 && mouseY < y6+h6/2){
                w6 = lerp(w6,86,0.1);
                if(mouseIsPressed){
                    scene = "play";
                }
            }else{
                w6 = lerp(w6,64,0.1);
            }
            if(mouseX > x7-w7/2 && mouseX < x7+w7/2 && mouseY > y7-h7/2 && mouseY < y7+h7/2){
                w7 = lerp(w7,86,0.1);
                if(mouseIsPressed){
                    scene = "sleep";
                }
            }else{
                w7 = lerp(w7,64,0.1);
            }
            if(mouseX > x0-w0/2 && mouseX < x0+w0/2 && mouseY > y0-h0/2 && mouseY < y0+h0/2){
                w0 = lerp(w0,86,0.1);
                if(mouseIsPressed){
                    scene = "eat";
                    eaten=false;
                }
            }else{
                w0 = lerp(w0,64,0.1);
            }
            break;
        case "game":
            background(222, 253, 255);
            fill(209, 209, 209);
            noStroke();
            rectMode(CENTER);
            rect(78,369,w3,43);
            rect(330,369,w4,43);
            fill(0);
            text("When you allow "  + name + " to play\nthe sleepyness meter goes up.\nwhen "  + name + " feels really sleepy\nhe'll tell you. Dont allow him\nto watch more than 30 minutes\nof TV.  Playing will also make \n"  + name + " feel hungry, so you'll have\nto feed him soup and broccoli.\nIf "  + name + " is really tired then he'll\ngo straight to sleep, meaning the\nscene will forcefully switch to sleep.",51,90);
            cursor();
            if(mouseX > 78-89/2 && mouseX < 78+89/2 && mouseY > 369-43/2 && mouseY < 369+43/2){
                w3 = lerp(w3,90,0.1);
                if(mouseIsPressed){
                    scene = "home";
                }
            }else{
                w3 = lerp(w3,128,0.1);
            }
            if(mouseX > 330-89/2 && mouseX < 330+89/2 && mouseY > 369-43/2 && mouseY < 369+43/2){
                w4 = lerp(w4,106,0.1);
                if(mouseIsPressed){
                    scene = "gamePlay";
                }
            }else{
                w4 = lerp(w4,128,0.1);
            }
            fill(0);
            text("< BACK >",39,379);
            text("< AHEAD >",285,379);
            break;
        // }
        // HOME {
        case "home":
            noStroke();
            background(242, 242, 242);
            textFont(createFont("trebuchet ms"),33);
            fill(0);
            text("Raise A "  + name + " Cub. ",59,70);
            textSize(20);
            text("< Your Pet.",192,205);
            image(pet,108,149,90,90);
            fill(209, 209, 209);
            rectMode(CENTER);
            rect(x,y,w,h);
            rect(x2,y2,w2,h2);
            fill(0);
            text("< PLAY >",152,283);
            text("< ABOUT >",142,340);
            if(mouseX > x-w/2 && mouseX < x+w/2 && mouseY > y-h/2 && mouseY < y+h/2){
                w = lerp(w,90,0.1);
                if(mouseIsPressed){
                    scene = "game";
                }
            }else{
                w = lerp(w,128,0.1);
            }
            if(mouseX > x2-w2/2 && mouseX < x2+w2/2 && mouseY > y2-h2/2 && mouseY < y2+h2/2){
                w2 = lerp(w2,107,0.1);
                if(mouseIsPressed){
                    scene = "about";
                }
            }else{
                w2 = lerp(w2,128,0.1);
            }
            break;
            // }
    } 
      
};

/** 
@When starky is sleeping, those are nightmasks on his eyes

@how: When you allow Starky to play the sleepyness meter goes up. when starky feels really sleepy he'll tell you. Dont allow him to watch more than 30 minutes of TV. Playing will also make Starky feel hungry, so you'll have to feed him soup and broccoli. If Starky is really tired then he'll go straight to sleep, meaning the scene will forcefully switch to sleep. You technically can't lose and you can't really win...but what you can do is try to have fun. When Starky has enough energy points then he'll evolve-ish. 

@about: Just raise Starky. 

@dont: Please don't spin-off this program, change starky to another avatar, rename it and pass it off as your own. 

copyright Marvel456.

*/