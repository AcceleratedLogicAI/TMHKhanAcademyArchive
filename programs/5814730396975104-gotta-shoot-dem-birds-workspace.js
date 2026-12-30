/*
    Make sure to subscribe to be notified when I come out with    
    version 2.0,which will hopefully have different guns and a 
    leaderboard =)
    
    Subscribe here:
    https://www.khanacademy.org/computer-programming/i/6286360651939840
    

    How to Play{
        BASICS (it's very simple):
            1) Use the mouse to aim
            2) Click to shoot.
            3) Get point by earning achievements 
            
        TIPS:
            1) To get more points, shoot multiple birds with one shot
            2) Shooting the eye of a bird gets you the highest
                amount of points you can possible get with a     
                single shot.
            3) Try to get the most achievments possible because 
               they give your points.
            4) That's all for now =D
               Stay tuned for version 2.0.
    }        
            
    Credits{    
        - Victor L for logo (Intro was made by me)
            https://www.khanacademy.org/profile/kaid_1098835842710851360879508
        
        - This program was Inspired* by GrayWolf's bird animation:
        https://www.khanacademy.org/computer-programming/birds-animated/5477772867715072
        *NO CODE WAS TAKEN
    }
*/






/** Setup **/
{
    var mouse_clicked = false;
    var sighted = false;
    var sight = {x: mouseX, y: mouseY};
    var points = {
        highScore: 1,
        tSize: 55,
        num: 0,
    };
    
    var scene = "warning";
    var sceneChange = {
        animation: 255,
        changing: true,
        where: "warning",
    };

    
    var killsPerFrame = 0;
    var awards = {
        "twoShot": {
            about: "kill two birds with one stone... or gun.",
            timetoRead: 250,
            pNum: 3,
        },
        "threeShot": {
            about: "Three at once!\nImpressive.",
            timetoRead: 250,
            pNum: 7,
        },
        "fourOrMoreShot": {
            about: "How is that possible!\nYou shot four or more!",
            timetoRead: 250,
            pNum: 10,
        },
        "headShot": {
            about: "Head shot",
            timetoRead: 250,
            pNum: 1,
        },
        "eyeShot": {
            about: "YOU BLINDED THE BIRD!!!",
            timetoRead: 250,
            pNum: 1,
        },
        "buttShot": {
            about: "bro, why you shoot'n da poor birds butt?",
            timetoRead: 350,
            pNum: 2,
        },
        "deadBird": {
            about: "That bird was already dead!",
            timetoRead: 250,
            pNum: 3,
        },
    };
    var achievements = [
        {
            about: "Welcome To:\nGotta Shoot dem birds.",
            x: 0,
            y: -50,
            time: 0,
            maxTime: 250,
        },
    ];
}    

//background image{
    background(206, 237, 237);
    
    //mountain{
        noStroke();
        fill(128, 128, 128);
        for (var i = 0; i < 15; i++){
            var w = constrain(37+(150+i*57)%350,150,350);
            
            fill(120+(i*15)%35);
            pushMatrix();
            translate(-255+i*50, 475);
            triangle(0, 0, w*2, 0, w, -w);
            
            popMatrix();
        }
    //}
    //light trees{
        noStroke();
        fill(167, 194, 153, 220);
        for (var i = 0; i < 18; i++){
            var w = constrain(75+(150+i*37)%200,50,200);
            
            pushMatrix();
            translate(-40+i*(w/6), 475);
            triangle(0, 0, w/1.5, 0, w/3, -w);
            
            popMatrix();
        }
    //}
    //darker trees{
        noStroke();
        fill(133, 171, 115);
        for (var i = 0; i < 28; i++){
            var w = constrain(37+(31+i*27)%150,50,150);
            
            pushMatrix();
            translate(-40+i*(w/6), 475);
            triangle(0, 0, w/2, 0, w/4, -w);
            
            popMatrix();
        }
    //}
    //ground{
        fill(171, 138, 101);
        rect(0, 475, width, 125);
    //}
    //grass{
        noStroke();
        fill(102, 140, 82);
        rect(0,475,width,35);
        
        for (var i = 0; i < 28; i++){

            rect(i*50, 475, 50, 43, 38);
        }
    //}
    
    var forestBackground = get(0,0,600,600);
//}
// title image{

background(0, 0, 0, 0);

textAlign(CENTER,CENTER);
textFont(createFont("fantasy" || "impact"), 300);

pushMatrix();
translate(300, 35);
scale(0.81, 0.3);
fill(255, 160, 0);
text("GOTTA", -6, 0);
popMatrix();

pushMatrix();
translate(300, 112);
scale(0.77, 0.3);
fill(255, 180, 0);
text("SHOOT", -1, 0);
popMatrix();

pushMatrix();
translate(300, 190);
scale(1.25, 0.3);
fill(255, 200, 0);
text("DEM", 0, 0);
popMatrix();

pushMatrix();
translate(300, 268);
scale(0.837, 0.3);
fill(255, 220, 0);
text("BIRDS", -3.1, 0);
popMatrix();

var titleImage = get(0,0,600,600);

//}

//ketchup particles{
    var Particle = function(x,y,speedx,speedy,fade){
        this.x = x;
        this.y = y;
        this.r = random(360);
        this.speedx = constrain(speedx,-5,5) || random(-1,1);
        this.speedy =  constrain(speedy,-5,5) || random(-1,1);
        this.fade = fade || random(200,300);
        this.darkness = random(50);
    };
    Particle.prototype.draw = function() {
        pushMatrix();
        translate(this.x,this.y);
        rotate(this.r);
        
        noStroke();
        fill(225-this.darkness , 25-this.darkness, 0, this.fade);
        rect( -2.5, -5, 5+this.fade/20, this.fade/20, 5);
        
        popMatrix();
    };
    Particle.prototype.update = function(){
        this.x += this.speedx;
        this.y += this.speedy;
        this.fade -= 5;
        this.r += this.speedy*2;
    };
    
    var particles = [];
//}
//feather particles{
    var Feather = function(x,y,s,speedx,speedy,Fcolor){
        this.x = x;
        this.y = y;
        this.s  = s || random(0.03,0.08);
        this.r = random(360);
        this.speedx = speedx;
        this.speedy =  speedy;
        this.fade = random(150,450);
        this.Fcolor = Fcolor || color(140, 140, 140);
    };
    Feather.prototype.draw = function() {
        pushMatrix();
        translate(this.x,this.y);
        rotate(this.r);
        scale(this.s);

            strokeWeight(7);
            stroke(0, 0, 0, this.fade/3);
            fill(this.Fcolor, this.fade);
            beginShape();
            vertex(65,-191);
            vertex(32,-183);
            vertex(8,-166);
            vertex(16,-150);
            vertex(-4,-157);
            vertex(-15,-145);
            vertex(-22,-129);
            vertex(-5,-116);
            vertex(-28,-114);
            vertex(-35,-103);
            vertex(-41,-89);
            vertex(-14,-80);
            vertex(-47,-71);
            vertex(-53,-61);
            vertex(-57,-48);
            vertex(-63,-25);
            vertex(-31,-19);
            vertex(-69,-7);
            vertex(-76,17);
            vertex(-78,38);
            vertex(-50,51);
            vertex(-79,63);
            vertex(-74,94);
            vertex(-67,102);
            vertex(-57,105);
            vertex(-72,111);
            vertex(-53,115);
            vertex(-74,123);
            vertex(-47,126);
            vertex(-65,137);
            vertex(-39,136);
            vertex(-36,161);
            vertex(-27,173);
            vertex(-18,180);
            vertex(-14,177);
            vertex(-24,161);
            vertex(-26,140);
            vertex(-7,147);
            vertex(-14,133);
            vertex(9,141);
            vertex(-7,121);
            vertex(16,123);
            vertex(-4,110);
            vertex(30,111);
            vertex(36,97);
            vertex(44,79);
            vertex(25,66);
            vertex(46,67);
            vertex(50,55);
            vertex(53,37);
            vertex(26,29);
            vertex(55,27);
            vertex(59,-17);
            vertex(35,-25);
            vertex(61,-26);
            vertex(65,-48);
            vertex(72,-72);
            vertex(52,-81);
            vertex(74,-86);
            vertex(76,-99);
            vertex(77,-120);
            vertex(56,-132);
            vertex(73,-137);
            vertex(68,-166);
            vertex(67,-191);
            endShape();
            
            noFill();
        bezier(52, -172, 11, -114, -58, 138, -23, 174);

        
        popMatrix();
    };
    Feather.prototype.update = function(){
        this.x += this.speedx;
        this.y += this.speedy;
        
        this.fade -= 2;
        this.r += this.speedx*2;
        
        this.speedx += cos(this.r+180)/10;
        this.speedy += 0.1;
        
    };
    
    var feathers = [];
//}
//bird function/prototype{

var birds = [];
var Bird = function(x,y,s,Fcolor){
    this.x = x;
    this.y = y;
    this.r = 0;
    this.s = s;
    this.Fcolor = Fcolor;
    this.offSetFlap = random(360);

    this.destination = {x: random(50,width-50), y:random(50,width-50), s: random(0.4,1),};
    
    this.dead = false;
    this.speed = 10;
    this.speedx = 0;
    this.speedy = 0;
};
Bird.prototype.draw = function() {
    pushMatrix();
    translate(this.x,this.y+sin(frameCount*this.speed)*10);
    rotate(this.r);
    scale(this.s);
    
    fill(255, 98, 0, 50);
    //ellipse(0,0,252,99);
    
    //beak{
        noStroke();
        pushMatrix();
        translate(-60,-5);
        rotate(sin(frameCount*this.speed+this.offSetFlap)*10+10);
        
        fill(255, 166, 0);
        bezier(-61, 1, -62, -32, 42, -30, 16, -3);
        popMatrix();
        pushMatrix();
        translate(-60,-5);
        rotate(sin(frameCount*this.speed+180+this.offSetFlap)*10-10);
        
        fill(232, 181, 86);
        bezier(-42, 0, -44, 7, 12, 16, 16, -3);
        popMatrix();
    //}
    
    //tail{
        pushMatrix();
        translate(55,-5);
        for (var i = 0; i < 3; i++){
            pushMatrix();
            
            fill(this.Fcolor);
            rotate(i*(sin(frameCount*this.speed+this.offSetFlap)*5+30)-35+sin(frameCount*this.speed+this.offSetFlap)*2);
            bezier(0, 0, 60, 17, 60, -17, 0, 0);
            
            fill(100, 100, 100, 20+i*50);
            bezier(0, 0, 60, 17, 60, -17, 0, 0);
            
            popMatrix();
        }
        popMatrix();
    //}
    
    //right wing {
        pushMatrix();
        translate(18,-10);
        scale(1,sin(frameCount*this.speed+this.offSetFlap)*1);
        
        fill(this.Fcolor);
        beginShape();
        vertex(0,0);
        vertex(-3,18);
        vertex(-7,36);
        vertex(-13,52);
        vertex(-20,66);
        vertex(-15,68);
        vertex(-4,69);
        vertex(9,66);
        vertex(19,62);
        vertex(25,58);
        vertex(17,50);
        vertex(27,50);
        vertex(29,42);
        vertex(28,31);
        vertex(20,29);
        vertex(30,24);
        vertex(29,17);
        vertex(26,8);
        vertex(21,0);
        endShape();
        if(sin(frameCount*this.speed+this.offSetFlap)*1 > 0){
            fill(0, 0, 0, 50);
        }
        else{
            fill(255, 255, 255, 50);
        }
        beginShape();
        vertex(0,0);
        vertex(-3,18);
        vertex(-7,36);
        vertex(-13,52);
        vertex(-20,66);
        vertex(-15,68);
        vertex(-4,69);
        vertex(9,66);
        vertex(19,62);
        vertex(25,58);
        vertex(17,50);
        vertex(27,50);
        vertex(29,42);
        vertex(28,31);
        vertex(20,29);
        vertex(30,24);
        vertex(29,17);
        vertex(26,8);
        vertex(21,0);
        endShape();
        popMatrix();
    //}
    
    //body{
        noStroke();
        fill(this.Fcolor);
        ellipse(25,0,75,65);
    //}
    
    //head{
        ellipse(-35,-16,75,75);
    //}
    
    //left wing {
        pushMatrix();
        translate(4,-10);
        scale(1,sin(frameCount*this.speed+this.offSetFlap)*1);
        
        fill(this.Fcolor);
        beginShape();
        vertex(0,0);
        vertex(-3,18);
        vertex(-7,36);
        vertex(-13,52);
        vertex(-20,66);
        vertex(-15,68);
        vertex(-4,69);
        vertex(9,66);
        vertex(19,62);
        vertex(25,58);
        vertex(17,50);
        vertex(27,50);
        vertex(29,42);
        vertex(28,31);
        vertex(20,29);
        vertex(30,24);
        vertex(29,17);
        vertex(26,8);
        vertex(21,0);
        endShape();
        if(sin(frameCount*this.speed+this.offSetFlap)*1 < 0){
            fill(0, 0, 0, 50);
        }
        else{
            fill(255, 255, 255, 50);
        }
        beginShape();
        vertex(0,0);
        vertex(-3,18);
        vertex(-7,36);
        vertex(-13,52);
        vertex(-20,66);
        vertex(-15,68);
        vertex(-4,69);
        vertex(9,66);
        vertex(19,62);
        vertex(25,58);
        vertex(17,50);
        vertex(27,50);
        vertex(29,42);
        vertex(28,31);
        vertex(20,29);
        vertex(30,24);
        vertex(29,17);
        vertex(26,8);
        vertex(21,0);
        endShape();
        popMatrix();
    //}
    
    //eye{
        if(!this.dead){
            fill(255, 255, 255);
            ellipse(-50,-17,35,35);
            fill(0, 0, 0);
            ellipse(-56,-13,15,15);
            fill(255, 255, 255);
            ellipse(-52,-17,10,10);
            noStroke();
            fill(this.Fcolor);
            triangle(-71, -23, -56, -47, -26, -34); 
        }
        else {
            stroke(0, 0, 0);
            strokeWeight(5);
            line(-60, -25, -42, -8);
            line(-42, -25, -60, -8);
        }
        
        
    //}
    
    
    popMatrix();
};
Bird.prototype.update = function() {
    if(dist(this.x-(35*this.s), this.y-(20*this.s), mouseX, mouseY) <= this.s*35 || dist(this.x-(-25*this.s), this.y-(-5*this.s), mouseX, mouseY) <= this.s*50){
        sighted = true;
        
        if(mouse_clicked){
            if(!this.dead){
                this.dead = true;
                this.speedy = -15*this.s;
                killsPerFrame +=1;
                points.num += 1;
            }
            else{
                achievements.push({
                            about: awards.deadBird.about,
                            x: 0,
                            y: -50,
                            time: 0,
                            maxTime: awards.deadBird.timetoRead,
                        });
                points.num += awards.deadBird.pNum;
            }
            
            for (var  i = 0; i < this.s*100; i ++){
                var x = random(0, 360);
                particles.push(new Particle(this.x,this.y,cos(x)*random(5),sin(x)*random(5)));
            }
            for (var  i = 0; i < 25; i ++){
                var x = random(0, 360);
                feathers.push(new Feather(mouseX, mouseY, this.s*random(0.05,0.12), cos(x)*random(5), sin(x)*random(5), this.Fcolor));
            }
            
            //if head shot {
                if(dist(this.x-(35*this.s), this.y-(20*this.s), mouseX, mouseY) <= this.s*35){
                    achievements.push({
                            about: awards.headShot.about,
                            x: 0,
                            y: -50,
                            time: 0,
                            maxTime: awards.headShot.timetoRead,
                        });
                    points.num += awards.headShot.pNum;
                }
            //}
            //if eye shot {
            if(dist(this.x-(50*this.s), this.y-(18*this.s)+sin(this.r)*20*this.s, mouseX, mouseY) <= this.s*20){
                    achievements.push({
                            about: awards.eyeShot.about,
                            x: 0,
                            y: -50,
                            time: 0,
                            maxTime: awards.eyeShot.timetoRead,
                        });
                    points.num += awards.eyeShot.pNum;
                }
            //}
            //if butt shot {
                if(dist(this.x-(-60*this.s), this.y-(20*this.s)+sin(this.r)*68, mouseX, mouseY) <= this.s*20){
                    achievements.push({
                            about: awards.buttShot.about,
                            x: 0,
                            y: -50,
                            time: 0,
                            maxTime: awards.buttShot.timetoRead,
                        });
                    points.num += awards.buttShot.pNum;
                }
            //}
        }
        
        
    }
    
    fill(255, 0, 0, 100);
    //ellipse(this.x-(35*this.s),this.y-(20*this.s)-sin(this.r)*35,this.s*70,this.s*70);
    //ellipse(this.x-(-25*this.s),this.y-(-5*this.s)+sin(this.r)*35,this.s*100,this.s*100);
    //ellipse(this.x-(-60*this.s),this.y-(-5*this.s)+sin(this.r)*68,this.s*40,this.s*40);
    //ellipse(this.x-(50*this.s),this.y-(18*this.s)+sin(this.r)*20*this.s,this.s*40,this.s*40);
    if(!this.dead){
        this.r = sin(frameCount*this.speed+270)*5;
        
        //create new path
        if(round(this.x/50) === round(this.destination.x/50) && round(this.y/50) === round(this.destination.y/50) && frameCount%round(this.s*200) === 1){
            this.destination = {x: random(20,width-20), y:random(20,height-20), s: random(0.4,1),};
        }
        
        this.x = lerp(this.x, this.destination.x, 0.02);
        this.y = lerp(this.y, this.destination.y, 0.02);
        this.s = lerp(this.s, this.destination.s, 0.02);
    }
    else{
        this.r += 10;
        this.speedy += 0.2;
        
        this.y += this.speedy;
        this.x += this.speedx;
    }
};


birds.push(new Bird(random(50,width-50),random(50,height-50),random(0.5,1),color(random(255), random(255), random(255))));

    
//}

//button{
    var Button  = function(x,y,size,text,where){
        this.x = x;
        this.y = y;
        this.size = size;
        this.text = text;
        this.animation = 0;
        this.where = where;
    };
    Button.prototype.draw = function() {
        pushMatrix();
        translate(this.x, this.y);
        
        //button
        {
        fill(255, 255, 255,this.animation);
        strokeWeight(this.size/17);
        stroke(252, 252, 252);
        arc(0,0,this.size+this.animation/30,this.size+this.animation/30,90+this.animation/5,270-this.animation/5);
        arc(0,0,this.size+this.animation/30,this.size+this.animation/30,270+this.animation/5,450-this.animation/5);
        noStroke();
        rect(-this.size/2,-this.animation/14,this.size,this.animation/7,this.size/20);
        
        //text
        fill(255-this.animation/2);
        textSize(this.size/2.2+this.animation/50-this.text.length*3);
        textFont(createFont("fantasy" || "impact"));
        textAlign(CENTER,CENTER);
        rotate(-this.animation);
        text(this.text, 0, 0);
        }
        
        //if mouse is withen button circle
        if(dist(this.x,this.y,mouseX,mouseY) <= this.size/2){
            this.animation = lerp(this.animation, 360,0.2);
            if(mouse_clicked && killsPerFrame === 0){
                sceneChange.where = this.where;
                sceneChange.changing  = true;
            }
        }
        else{
            this.animation = lerp(this.animation, 0, 0.1);
        }
        
        popMatrix();
    };
    var buttons = {
        "play": new Button(300, 400, 150, 'PLAY', "game"),
        "story": new Button(300, 540, 100, 'STORY', "story"),
        "how": new Button(150, 450, 120, 'HOW', "how"),
        "lead": new Button(450, 450, 120, 'LEAD', "lead"),
        "back": new Button(45, 45, 50, 'BACK', "menu"),
    };
//}

//logo vars and things{
    var planetClr = color(255, 208, 0);
    var rocketClr = color(0, 17, 255);
    var logo = function(x,y,size) {
            
            pushMatrix();
            translate(x,y);
            scale(size);
            
            //planet
            noFill();
            stroke(planetClr);
            strokeWeight(4);
            {
                //main
                arc(0,0,100,100,-145,-60);
                arc(0,0,100,100,-15,20);
                arc(0,0,100,100,50,125);
                arc(0,0,100,100,166,185);
                
                //ring
                pushMatrix();
                rotate(27);
                arc(0,0,200,30,-60,74.5);
                arc(0,0,200,30,116,241);
                arc(0,-3,120,10,-33,65);
                arc(0,-3,120,10,133,214);
                popMatrix();
            }
            
            //rocket
            stroke(rocketClr);
            strokeWeight(4);
            pushMatrix();
            translate(12,-10);
            rotate(54);
            {
                //thrusters
                {
                    //base
                    {
                        beginShape();
                        vertex(-6,40);
                        vertex(-8,48);
                        vertex(8,48);
                        vertex(6,40);
                        endShape();
                    }
                    
                    //fire yes
                    {
                        //left side
                        pushMatrix();
                        {
                            beginShape();
                            vertex(-8,48);
                            bezierVertex(-8,48,-20,58,0,88);
                            vertex(0,88);
                            endShape();
                        }
                        popMatrix();
                        
                        //right side
                        pushMatrix();
                        scale(-1,1);
                        {
                            beginShape();
                            vertex(-8,48);
                            bezierVertex(-8,48,-20,58,0,88);
                            vertex(0,88);
                            endShape();
                        }
                        popMatrix();
                    }
                }
                
                //base
                {
                    //left
                    pushMatrix();
                    {
                        beginShape();
                        vertex(0,-40);
                        bezierVertex(0,-40,20,-30,20,-10);
                        bezierVertex(20,-10,20,10,10,40);
                        vertex(10,40);
                        vertex(0,40);
                        endShape();
                    }
                    popMatrix();
                    
                    //right
                    pushMatrix();
                    scale(-1,1);
                    {
                        beginShape();
                        vertex(0,-40);
                        bezierVertex(0,-40,20,-30,20,-10);
                        vertex(20,-10);
                        bezierVertex(20,-10,20,10,10,40);
                        vertex(10,40);
                        vertex(0,40);
                        endShape();
                    }
                    popMatrix();
                }
                
                //fins
                {
                    //left
                    pushMatrix();
                    {
                        beginShape();
                        vertex(20,55);
                        bezierVertex(20,55,30,40,30,27.5);
                        vertex(30,27.5);
                        bezierVertex(30,27.5,27.5,20,17.75,10);
                        vertex(17.75,10);
                        bezierVertex(17.75,10,16.375,20.25,10,40);
                        vertex(10,40);
                        bezierVertex(10,40,20,45,20,55);
                        vertex(20,55);
                        endShape();
                    }
                    popMatrix();
                    
                    //right
                    pushMatrix();
                    scale(-1,1);
                    {
                        beginShape();
                        vertex(20,55);
                        bezierVertex(20,55,30,40,30,27.5);
                        vertex(30,27.5);
                        bezierVertex(30,27.5,27.5,20,17.75,10);
                        vertex(17.75,10);
                        bezierVertex(17.75,10,16.375,20.25,10,40);
                        vertex(10,40);
                        bezierVertex(10,40,20,45,20,55);
                        vertex(20,55);
                        endShape();
                    }
                    popMatrix();
                }
                
                //details
                {
                    //nose cone
                    {
                        arc(0,-50,50,50,59,121);
                    }
                    
                    //window
                    {
                        ellipse(0,-5,20,20);
                    }
                }
            }
            popMatrix();
            
            popMatrix();
        };
    var rectSize = 20;
    var rectangles = [];
    background(0, 0, 0);
    logo(width/2,height/2,1.8);
    textAlign(CENTER,CENTER);
    textSize(50);
    textFont(createFont("sans"));
    fill(255, 255, 255);
    text("GᴀʟᴀxʏRᴀɴɢᴇʀ",width/2,height/1.2);
    for (var i = 0; i < height/rectSize; i ++){
            for (var j = 0; j < width/rectSize; j ++){
                rectangles.push({
                    x: round(random(0, width)),
                    y: round(random(0, height)),
                    x2: j*rectSize,
                    y2: i*rectSize,
                    rot: random(0,360),
                    rectImage: get(j*rectSize, i*rectSize, rectSize, rectSize),
                });
                
            }
        }
    var done = false;  
    
//}



//scenes
function intro_scene(){
        background(0, 0, 0);
        done = true; 
        
        
        for (var i = 0; i < rectangles.length; i ++){

            
            pushMatrix();
            translate(rectangles[i].x+rectSize/2,rectangles[i].y+rectSize/2);
            rotate(rectangles[i].rot);
            
            image(rectangles[i].rectImage,-rectSize/2,-rectSize/2);
            popMatrix();
            
            rectangles[i].rot = lerp(rectangles[i].rot, 0, 0.07);
            rectangles[i].x = lerp(rectangles[i].x,rectangles[i].x2,0.05);
            rectangles[i].y = lerp(rectangles[i].y,rectangles[i].y2,0.05);
            if(round(rectangles[i].x*55) === round(rectangles[i].x2*55)){}
            else {done = false;}
        }
        
        if(done){
           sceneChange.where = "menu" ;
        }
    }
var warning_scene = function(){
    background(0, 0, 0);

    textFont(createFont("fantasy" || "impact"));
    textAlign(CENTER,CENTER);
    
    fill(255, 0, 0);
    textSize(85);
    text("⚠ WARNING ⚠",300,100);
    fill(255, 255, 255);
    textSize(30);
    text("THE FEATURED PROGRAM CONTAINS KETCHUP, WHICH COULD BE MISTAKEN FOR (OBVIOUSLY FAKE) BLOOD. AND INVOLVES SHOOTING FAKE, EVIL, ROBO, BIRDS. THIS GAME MAY NOT BE SUITABLE FOR KIDS OR EASILY SCARED/DISTURBED PEOPLE.", 50, 150, 500, 300);
    
    textSize(20);
    text("- by clicking you acknowledge what is stated above -", 300, 484);
    textSize(30);
    text("[click to continue]", 300, 524);
    
    if(mouse_clicked){
        sceneChange.where = "intro";
    }
};
var game_scene = function(){
    background(206, 237, 237);
    
    image(forestBackground,0,0);
    
    //create birds{
        if(frameCount%100 === 1 && birds.length < 10){
            var r = random(360);
            birds.push(new Bird(cos(r)*width,sin(r)*height,random(0.5,1),color(random(255), random(255), random(255))));
        }
    //}
    
    
    //draw birds
    for(var i = birds.length - 1; i >= 0; i--){
        birds[i].draw();
        birds[i].update();
        if(birds[i].y > 1000){
            birds.splice(i,1);
        }
    }
    
    //feathers particles
    {
        for (var i = feathers.length-1; i > 0; i--){
            feathers[i].draw();
            feathers[i].update();
            
            if(feathers[i].fade < 0 ){
                feathers.splice(i,1);
            }
        }

    }
    
    //ketchup particles
    {
        for (var i = particles.length-1; i > 0; i--){
            particles[i].draw();
            particles[i].update();
            
            if(particles[i].fade < 0 ){
                particles.splice(i,1);
            }
        }

    }
    
    
    //draw achievements
    pushMatrix();
    
    if(achievements.length > 4){
        translate(300,0);
        scale(1-(achievements.length-4)/10);
        translate(-300,0);
    }    
    
    
    for (var i = 0; i < achievements.length; i ++){
        
        
        strokeWeight(3);
        stroke(70, 50, 20, 200+achievements[i].y);
        fill(130, 90, 50, 200+achievements[i].y);
        rect(200+achievements[i].x, achievements[i].y-100, 150, 125, 10);
        
        fill(70, 50, 20, 200+achievements[i].y);
        textAlign(CENTER,CENTER);
        textFont(createFont("fantasy" || "impact"), 15);
        text(achievements[i].about, 200+achievements[i].x, achievements[i].y-70, 150, 100);

        if(achievements.length > 1){
            var a = achievements.length-(i+achievements.length/2);
            achievements[i].x = lerp(achievements[i].x, -50+a*150, 0.1);
        }
        else{
            achievements[i].x = lerp(achievements[i].x, 0, 0.1);
        }
        
        if(achievements[i].time > achievements[i].maxTime){
            achievements[i].y = lerp(achievements[i].y, -50, 0.1);
            
            if(achievements[i].y < -45){
                achievements.splice(i,1);
            }
        }
        else{
            achievements[i].y = lerp(achievements[i].y, 50, 0.1);
            achievements[i].time += 1;
        }
    }
    
    popMatrix();
    
    buttons.back.draw();
    
    //score{
        textSize(25);
        if(killsPerFrame>=1){
            points.tSize = 65;
        }
        else{
            points.tSize = lerp(points.tSize,45,0.1);
        }
        
        
        if(points.num > points.highScore){
            points.highScore = points.num;
        }
        
        
        fill(70, 50, 20);
        if(points.num === points.highScore){
            textSize(25);
            fill(255, 255, 255);
            text("NEW HIGH SCORE!", width/2-150, height-45);
        }
        
        textSize(points.tSize);
        text(points.num, width/2, height-45);
    //}
    
    //cursor{
        cursor("none");
        
        noFill();
        strokeWeight(3);
        //mouse sight{
            stroke(255, 0, 0);
            if(sighted){
               stroke(0, 255, 55); 
            }
            //ellipse(mouseX, mouseY, 50, 50);
            line(mouseX, mouseY-40, mouseX, mouseY+40);
            line(mouseX-40, mouseY, mouseX+40, mouseY);
        //}
        
        //actual sight{
            
            stroke(255, 0, 0);
            if(sighted){
                stroke(0, 255, 55); 
                sight.x = lerp(sight.x, mouseX, 0.3);
                sight.y = lerp(sight.y, mouseY, 0.3);
            }
            else{
                sight.x = lerp(sight.x, mouseX, 0.2);
                sight.y = lerp(sight.y, mouseY, 0.2);
            }
            
            ellipse(sight.x, sight.y, 50, 50);
            //line(sight.x, sight.y-40, sight.x, sight.y+40);
            //line(sight.x-40, sight.y, sight.x+40, sight.y);
        //}
        
    //}
    
    //reset mouse_clicked
    mouse_clicked = false;
    //reset sighted
    sighted = false;

    if(killsPerFrame >= 4){
        achievements.push({
            about: awards.fourOrMoreShot.about,
            y: -50,
            x: 0,
            time: 0,
            maxTime: awards.fourOrMoreShot.timetoRead,
        });
        points.num += awards.fourOrMoreShot.pNum;
    }
    else if(killsPerFrame >= 3){
        achievements.push({
            about: awards.threeShot.about,
            y: -50,
            x: 0,
            time: 0,
            maxTime: awards.threeShot.timetoRead,
        });
        points.num += awards.threeShot.pNum;
    }
    else if(killsPerFrame >= 2){
        achievements.push({
            about: awards.twoShot.about,
            y: -50,
            x: 0,
            time: 0,
            maxTime: awards.twoShot.timetoRead,
        });
        points.num += awards.twoShot.pNum;
    }
    
    //reset kills per frame
    killsPerFrame = 0;
};
var menu_scene = function(){
    image(forestBackground,0,0);
    image(titleImage,100,15,400,300);
    
    //bird{
        pushMatrix();
        translate(300,259+sin(frameCount*4)*10);
        rotate(sin(-frameCount*4-90)*10);
        scale(1.2);
        
        fill(255, 98, 0, 50);
        //ellipse(0,0,252,99);
        
        //beak{
            noStroke();
            pushMatrix();
            translate(-60,-5);
            rotate(sin(frameCount*4)*10+10);
            
            fill(255, 166, 0);
            bezier(-61, 1, -62, -32, 42, -30, 16, -3);
            popMatrix();
            pushMatrix();
            translate(-60,-5);
            rotate(sin(frameCount*4)*10-10);
            
            fill(232, 181, 86);
            bezier(-42, 0, -44, 7, 12, 16, 16, -3);
            popMatrix();
        //}
        
        //tail{
            pushMatrix();
            translate(55,-5);
            for (var i = 0; i < 3; i++){
                pushMatrix();
                
                fill(245, 0, 0);
                rotate(i*(sin(frameCount*4)*5+30)-35+sin(frameCount*4)*2);
                bezier(0, 0, 60, 17, 60, -17, 0, 0);
                
                fill(100, 100, 100, 20+i*50);
                bezier(0, 0, 60, 17, 60, -17, 0, 0);
                
                popMatrix();
            }
            popMatrix();
        //}
        
        //right wing {
            pushMatrix();
            translate(18,-10);
            scale(1,sin(frameCount*4)*1);
            
            fill(245, 0, 0);
            beginShape();
            vertex(0,0);
            vertex(-3,18);
            vertex(-7,36);
            vertex(-13,52);
            vertex(-20,66);
            vertex(-15,68);
            vertex(-4,69);
            vertex(9,66);
            vertex(19,62);
            vertex(25,58);
            vertex(17,50);
            vertex(27,50);
            vertex(29,42);
            vertex(28,31);
            vertex(20,29);
            vertex(30,24);
            vertex(29,17);
            vertex(26,8);
            vertex(21,0);
            endShape();
            if(sin(frameCount*4)*1 > 0){
                fill(0, 0, 0, 50);
            }
            else{
                fill(255, 255, 255, 50);
            }
            beginShape();
            vertex(0,0);
            vertex(-3,18);
            vertex(-7,36);
            vertex(-13,52);
            vertex(-20,66);
            vertex(-15,68);
            vertex(-4,69);
            vertex(9,66);
            vertex(19,62);
            vertex(25,58);
            vertex(17,50);
            vertex(27,50);
            vertex(29,42);
            vertex(28,31);
            vertex(20,29);
            vertex(30,24);
            vertex(29,17);
            vertex(26,8);
            vertex(21,0);
            endShape();
            popMatrix();
        //}
        
        //body{
            noStroke();
            fill(245, 0, 0);
            ellipse(25,0,75,65);
        //}
        
        //head{
            ellipse(-35,-16,75,75);
        //}
        
        //left wing {
            pushMatrix();
            translate(4,-10);
            scale(1,sin(frameCount*4)*1);
            
            fill(245, 0, 0);
            beginShape();
            vertex(0,0);
            vertex(-3,18);
            vertex(-7,36);
            vertex(-13,52);
            vertex(-20,66);
            vertex(-15,68);
            vertex(-4,69);
            vertex(9,66);
            vertex(19,62);
            vertex(25,58);
            vertex(17,50);
            vertex(27,50);
            vertex(29,42);
            vertex(28,31);
            vertex(20,29);
            vertex(30,24);
            vertex(29,17);
            vertex(26,8);
            vertex(21,0);
            endShape();
            if(sin(frameCount*4)*1 < 0){
                fill(0, 0, 0, 50);
            }
            else{
                fill(255, 255, 255, 50);
            }
            beginShape();
            vertex(0,0);
            vertex(-3,18);
            vertex(-7,36);
            vertex(-13,52);
            vertex(-20,66);
            vertex(-15,68);
            vertex(-4,69);
            vertex(9,66);
            vertex(19,62);
            vertex(25,58);
            vertex(17,50);
            vertex(27,50);
            vertex(29,42);
            vertex(28,31);
            vertex(20,29);
            vertex(30,24);
            vertex(29,17);
            vertex(26,8);
            vertex(21,0);
            endShape();
            popMatrix();
        //}
        
        //eye{
            if(!this.dead){
                fill(255, 255, 255);
                ellipse(-50,-17,35,35);
                fill(0, 0, 0);
                ellipse(-56,-13,15,15);
                fill(255, 255, 255);
                ellipse(-52,-17,10,10);
                noStroke();
                fill(245, 0, 0);
                triangle(-71, -23, -56, -47, -26, -34); 
            }
            else {
                stroke(0, 0, 0);
                strokeWeight(5);
                line(-60, -25, -42, -8);
                line(-42, -25, -60, -8);
            }
            
            
        //}
        
        
        popMatrix();
    //}
    
    buttons.play.draw();
    buttons.story.draw();
    buttons.how.draw();
    buttons.lead.draw();
};
var how_scene = function(){
    image(forestBackground,0,0);
    image(titleImage,100,15,400,300);
    
    textSize(35);
    fill(135, 95, 0);
    text("Use the mouse to aim\nclick to shoot.\nGet points by earning achievements ", 298, 302);
    fill(255, 255, 255);
    text("Use the mouse to aim\nclick to shoot.\nGet points by earning achievements ", 300, 300);
    
    buttons.back.draw();
};
var lead_scene = function(){
    image(forestBackground,0,0);
    image(titleImage,100,15,400,300);
    
    textSize(35);
    fill(135, 95, 0);
    text("I'm to lazy and inactive rn to actually have one.\nsorry =P", 96, 104, 400, 400);
    fill(255, 255, 255);
    text("I'm to lazy and inactive rn to actually have one.\nsorry =P", 100, 100, 400, 400);
    
    buttons.back.draw();
};
var story_scene = function(){
    image(forestBackground,0,0);

    
    textSize(28);
    fill(135, 95, 0);
    text("Help fight the infestation of evil, ketchup filled, robo B.I.R.D.S. (Bad Infestating Really Devestating Sky-dwellers)\n The birds have been distroying the natural wildlife, and must be stopped in order to perserve the future animals.", 98, 102, 400, 400);
    fill(255, 255, 255);
    text("Help fight the infestation of evil, ketchup filled, robo B.I.R.D.S. (Bad Infestating Really Devestating Sky-dwellers)\n The birds have been distroying the natural wildlife, and must be stopped in order to perserve the future animals.", 100, 100, 400, 400);
    
    buttons.back.draw();
};

/** Loop **/
draw = function() {
    background(255, 255, 255);
    
    //scene mainly for when working on program
    //{
        fill(255, 0, 0);
        textSize(100);
        text("Oh no!", 300, 100);
    
        textSize(25);
        text("Something went wrong!", 300, 175);
    //}
    
    cursor("pointer");
    this[scene+"_scene"]();
    
    //scene change animation{
        noStroke();
        fill(0, 0, 0, sceneChange.animation);
        rect(0,0, width, height);
        
        //println(scene +" "+ sceneChange.where+" "+ sceneChange.changing +" "+sceneChange.animation);
        
        //detect scene change
        if(scene === sceneChange.where){
            sceneChange.changing = false;
        }
        else{
            sceneChange.changing = true;
        }
        
        //change scene
        if(sceneChange.changing){
            
            if(round(sceneChange.animation) < 255){
            sceneChange.animation = lerp(sceneChange.animation, 255, 0.1);
            }
            else{
                scene = sceneChange.where;
                sceneChange.changing = false;
            }
        }
        else if(round(sceneChange.animation) >= 1){
            sceneChange.animation = lerp(sceneChange.animation, 0, 0.1);
        }
        
    //}
    
    mouse_clicked = false;
};

/** Advents**/
mouseClicked = function(){
    mouse_clicked = true;
};




