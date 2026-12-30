/**
 *   ______
 *  / _____\  ________  ___     ________    ___   ___ ___   ___
 * /\ \  __/_/\   __  \/\  \   /\   __  \  /\  \_/  //\  \_/  /
 * \ \ \ \_  \ \  \_\  \ \  \  \ \  \_\  \ \ \     / \ \     / 
 *  \ \ \__\  | \   __  \ \  \__\ \   __  \ \/  _  \  \ \   /
 *   \ \______/\ \__\ \__\ \_____\ \__\ \__\/__/ \__\  \ |__|   
 *    \/_____/  \/__/\/__/\/_____/\/__/\/__/__/ \/__/  |/__/
 *   _______                           
 * |\   __  \   ________  ____  __    ______  ______  _______ 
 * \ \  \L\  \ /\   __  \|\   \|\ \  / _____\|\  ___\|\   __  \
 *  \ \  ___ /_\ \  \_\  \ \ \_ \\ \/\ \__ /_\ \ ====\ \  \L\  \
 *   \ \ \__\_ \\ \   __  \ \ \\_ \ \ \ \_|_  \ \ ====\ \  __  /
 *    \ \_\ \ \  \ \__\ \__\ \_\ \ \_\ \______/\ \_____\ \__\ \_\
 *     \__/  \/__/\/__/\/__/\/_/  \/_/\/_____/  \/_____/\/__/\/__/
 *
 * 
 * Credit to Victor L for the logo
 * https://www.khanacademy.org/profile/kaid_1098835842710851360879508
 * 
 * 
 * I won a few awards which you can find here:
 * https://www.khanacademy.org/computer-programming/khanacademy-awards-ceremony-2025/5757441687535616
 * 
*/


//text font
textFont(createFont('Impact' || 'fantasy'));

/** Setup **/
{
    //various variables
    var mouse_clicked = false;
    var scene = "main";
    var scene_change_thingy = width;
    
    //color scheme {
        var yellowClr = color(255, 208, 0);
        var blueClr = color(0, 17, 255);
        
        var main_color = color(33, 33, 33);
        var color1 = color(200, 200, 200);
        var color2 = color(0, 75, 255);
        var color3 = color(255, 230, 0);
    //}
    
    //logo{
        var logo = function(x,y,size) {
            
            pushMatrix();
            translate(x,y);
            scale(size);
            
            //planet
            noFill();
            stroke(yellowClr);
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
                arc(0,0,220,30,-62,74.5);
                arc(0,0,220,30,116,244);
                arc(0,-3,120,10,-33,65);
                arc(0,-3,120,10,133,214);
                popMatrix();
            }
            
            //rocket
            stroke(blueClr);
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
    //}
    //brick backgorund {
        noStroke();
        background(48, 31, 1);
        for (var i = 0; i < 9; i++) {
            for (var j = 0; j < 17; j++) {
                pushMatrix();
                translate(-35+i*75+(j%2)*35, 1+j*35);
                
                fill(random(50,70));
                rect(2, 2, 71, 32);
                
                for (var a = 0; a < 16; a+=1) {
                    fill(0, 0, 0, 100);
                    ellipse(random(70), random(30), random(5), random(5));
                }
                
                popMatrix();
            }
        }
        
        var backgroundBrick = get(0,0,width,height);
    //}
    //text{
        var customText = function(message,Mcolor,size,x,y,edgeColor,edgeThinkness,h){
            pushMatrix();
            translate(x,y);
            scale(1,h);
                
            translate(-x,-y);
                textSize(size);
                fill(edgeColor, 6);
                for (var i = 0; i < 360; i+=10) { 
                    for (var j = 0; j < edgeThinkness; j+=2) { 
                    text(message,x+cos(i)*j,y+sin(i)*j);
                    }
                }
                
                fill(Mcolor);
                text(message,x,y);
                
            popMatrix();
        };
    //}

    //particles{
        var Particle = function(x,y,speedx,speedy,fade){
            this.x = x;
            this.y = y;
            this.r = random(360);
            this.speedx = speedx || random(-1,1);
            this.speedy =  speedy || random(-1,1);
            this.fade = fade || 250;
            this.darkness = random(50);
        };
        Particle.prototype.draw = function() {
            pushMatrix();
            translate(this.x,this.y);
            rotate(this.r);
            
            noStroke();
            fill(255-this.darkness , 150-this.darkness, 0, this.fade);
            rect( -2.5, -5, 5, 3,2);
            
            popMatrix();
        };
        Particle.prototype.update = function(){
            this.x += this.speedx;
            this.y += this.speedy;
            this.fade -= 0.5;
            this.r += this.speedy*5;
        };
        
        var particles = [];
    //}
    
    /* button for changing scenes */
    var Button = function(x,y,w,h,tx,txs,where,animation){
        this.x = x;
        this.y = y;
        this.w = w;
        this.h = h;
        this.tx = tx;
        this.txs = txs;
        this.where = where;
        this.animation = animation;
    };
    Button.prototype.draw = function() {
        noFill();
        strokeWeight(3);
        stroke(color1);
        
        if(mouseX > this.x-this.w/2 && mouseX < this.x+this.w/2 && mouseY > this.y && mouseY < this.y+this.h){
            this.animation = lerp(this.animation,25,0.1);
            cursor('pointer');
            
            //button
            fill(color1);
            rect(this.x-this.w/2-this.animation/2, this.y-this.animation/8, this.w+this.animation, this.h+this.animation/4, 5);
            
            //text
            pushMatrix();
            
            translate(this.x, this.y+(this.h/2));
            scale(1+this.animation/50);
            


            fill(main_color);
            textAlign(CENTER,CENTER);
            textSize(this.txs);
            text(this.tx,0,0);   
            fill(color1);
            
            popMatrix();
            if(mouse_clicked){
                scene = this.where;
                scene_change_thingy = width;
            }
        }
        else{
            this.animation = lerp(this.animation,0,0.1);
            //button
            rect(this.x-this.w/2-this.animation/2, this.y-this.animation/8, this.w+this.animation, this.h+this.animation/4, 5);
            
             //text
            pushMatrix();
            
            translate(this.x, this.y+(this.h/2));
            scale(1+this.animation/50);
            


            fill(color1);
            textAlign(CENTER,CENTER);
            textSize(this.txs);
            text(this.tx,0,0);   
            fill(main_color);
            
            popMatrix();
             
        }
        
            
        
           
    };
    var bottons = {
    "back": new Button(300, 530, 500, 50, "BACK", 35, "main",0),
    "about": new Button(300, 390, 500, 50, "ABOUT", 35, "about",0),
    "how": new Button(300, 460, 500, 50, "HOW", 35, "how",0),
    "why": new Button(300, 520, 500, 50, "WHY", 35, "why",0),
    
};

    //scene change thing
    {
    var seen_change = function(){
        
        noStroke();
        //the fading theing inbetween scenes
        fill(main_color,scene_change_thingy*2);
        rect(0,0,width, height);
        
        //fill
        fill(color2);
        
        //swirly thing
        pushMatrix();
        translate(width/2,height/2);
        rotate(scene_change_thingy);
        
        //rect
        rect(-(scene_change_thingy),-(scene_change_thingy), scene_change_thingy*2, scene_change_thingy*2);
        popMatrix();
        
        //movement and constraining anitmation
        scene_change_thingy = lerp(scene_change_thingy,0,0.1);
        scene_change_thingy = constrain(scene_change_thingy,0,width);
    };
    }
}

var main_scene = function(){    

    //logo
    {
        logo(width/2,height/2,1.5);    
    }
    
    //Galaxy Ranger
    {
            
        textAlign(CENTER,CENTER);
        customText("GALAXY",color(30, 30, 30),142, width/2, 80,color(yellowClr), 12, 0.4);
        customText("RANGER",color(30, 30, 30),158, width/2, 150,color(blueClr), 12, 0.5);
        
    }
    
    
    //button
    bottons.about.draw();
    bottons.how.draw();
    bottons.why.draw();
};
var about_scene = function(){    
    
    //text
    {
        strokeWeight(5);
        stroke(0, 0, 0, 100);
        fill(0, 0, 0, 100);
        rect(80, 50, 440, 400, 25);
        fill(color1);
        textSize(42);
        textAlign(CENTER,CENTER);
        text("WHO IS GALAXY RANGER?",300,100);
        
        textSize(20);
        text("Galaxy ranger is a homeschooled boy who grew up somewhere in the world. He likes programming (obviously) and has learned JavaScript, HTML, CSS, and a little Python. He likes creating various gadgets and gismos including flame throwers, tazers, and a soda dispensing machine. He enjoys writing books in a humorous style as a hobby. He also finds it weird to write about himself in third person…\n\nHe's worth subbing to. =)",100, 120, 400, 320);
    }
    
    //buttons
    bottons.back.draw();
};
var how_scene = function(){    

    
    //text
    {
        strokeWeight(5);
        stroke(0, 0, 0, 100);
        fill(0, 0, 0, 100);
        rect(80, 50, 440, 400, 25);
        fill(color1);
        textAlign(CENTER,CENTER);
        textSize(95);
        text("HOW?",300,100);
        
        textSize(27);
        text("Just comment a period in the Sub Thread. \nThe next time I release a program you will be notified. =)",100, 150, 400,250);
    }
    
    //buttons
    bottons.back.draw();
};
var why_scene = function(){    
    
    //text
    {
        strokeWeight(5);
        stroke(0, 0, 0, 100);
        fill(0, 0, 0, 100);
        rect(80, 50, 440, 400, 25);
        fill(color1);
        textAlign(CENTER,CENTER);
        textSize(95);
        text("WHY?",300,100);
        
        textSize(27);
        text("Because I'm Galaxy Ranger...\n\nAnd I make out-of-this-world level Games and Graphics... \nBesides, it's free!",80,150,440,250);
    }
    
    //buttons
    bottons.back.draw();
};

/** loop **/
draw = function() {
    //background image
    image(backgroundBrick,0,0,600,600);
    
    //particles
    {
        for (var i = 0; i < particles.length; i++){
            particles[i].draw();
            particles[i].update();
        }
        
        if(frameCount%round(sin(frameCount*5)*2+3) === 0){
            var a = random(90,190);
            particles.push(new Particle(300+cos(a)*450,300+sin(a)*450,random(1,3),random(-3,1)));
        }
    }
    
    
    
    //switches between scenes
    this[scene+"_scene"]();
    
    //the scene changing animation
    seen_change();
    
    /* for debugging */
    //println(scene);
    
    /* re-sets the mouse_clicked every frame */
    if(mouse_clicked){
        mouse_clicked = false;
    }
    
    //cursor('default');
    cursor('none');
    strokeWeight(3);
    stroke(255, 255, 255);
    line(pmouseX, pmouseY, mouseX, mouseY);
};


/* Advents*/
mouseClicked = function(){
    
    //set mouse_clicked to true
    mouse_clicked = true;

};







