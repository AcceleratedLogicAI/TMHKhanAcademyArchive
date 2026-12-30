//I assumed that most of our programs will be on a 600X600 canvas, so yeah.

//Credit to The Multiverse Hero for some color adjustment.

//let's get this party start!

var loaded = false;//load images later
var grad;
var digits = [];
var type = 0;
var y = -1000;
var light = [];
var introing = true;

//define digit object
var dig = function(x, sp){
    this.x = x;
    this.y = random(0, 600);
    this.num = round(random(-0.5, 1.4));
    this.siz = random(10, 20);
    this.sp = sp;
};

//do stuff
dig.prototype.exist = function(){
    textSize(this.siz);
    fill(0, 0, 0, 100);
    text(this.num, this.x + 2.5, this.y - 5);
    fill(17, 255, 0, 200);
    text(this.num, this.x, this.y);
    //move
    this.x += this.sp;
    //change number every now and then
    if(random(0, 60) > 59){
        if(this.num === 0){
            this.num = 1;
        }else{
            this.num = 0;
        }
    }
};

//lightning object
var li = function(x, y){
    this.x = x;
    this.y = y;
    this.birth = false;
    this.life = 300;
    if(this.y >= 600){
        this.struck = false;
    }
};

//do stuff
li.prototype.exist = function(){
    stroke(0, 179, 9, this.life);
    strokeWeight(5);
    point(this.x, this.y);
    this.life --;
    if(this.struck === false){
        translate(random(-2, 2), random(-2, 2));
        rotate(random(2,-2));
        scale(random(0.9,1.1));
        this.struck = true;
    }
};


//font, we can change it to regular monospace if we want
var f = createFont('monospace Bold');
textFont(f);
//draw gets function
draw = function() {
    //create the background image because it would be extremely laggy otherwise... and lag is a no no
    if(!loaded){
        noStroke();
        for(var i = 850; i > 0; i --){
           var start = color(59, 59, 59);
           var end = color(0, 0, 0);
           var lerpo = lerpColor(start, end, i / 850);
           fill(lerpo);
           ellipse(300, 300, i, i);
        }
        
        grad = get(0, 0, 600, 600);
        loaded = true;
    }
    if(introing){
        background(0, 0, 0);
        image(grad, 0, 0);
        //make digits exist
        for(var i = 0; i < digits.length; i ++){
            digits[i].exist();
            //no more number
            if(digits[i].x > 630 || digits[i].x < -30){
                digits.splice(i, 1);
            }
        }
        //make a new one
        if(frameCount % 8 === 4){
            digits.push(new dig(-10, random(2, 3)));
            digits.push(new dig(610, random(-3, -2)));
        }
    
        //loop through lightning...
        for(var i = 0; i < light.length; i ++){
            light[i].exist();
        
            if(!light[i].birth && light[i].y < 600){
                light.push(new li(random(light[i].x - 2.5, light[i].x + 2.5), light[i].y + 2.5));
                if(random(0, 250) > 249){
                    light.push(new li(random(light[i].x - 5, light[i].x + 5), light[i].y + 2.5));
                }
            
                light[i].birth = true;
            }
        
            if(light[i].life < 0){
                light.splice(i, 1);
            }
        }
    
        if(frameCount % 50 === 49){
            light.push(new li(random(0, 600), 0));
        }
    
        //hehe
        image(grad, 100, y, 400, 150);
        //the shadow/border thing around the rect that the text is on...
        for(var i = 400; i < 450 + sin(frameCount * 2) * 20; i ++){
            var s = s || 150;
            var str = str || 255;
            rectMode(CENTER);
            noFill();
            var st = color(0, 0, 0, 255);
            var ed = color(0, 0, 0, 10);
            var lepo = lerpColor(st, ed, i / 450 + sin(frameCount * 2) * 20);
            stroke(lepo, str);
            rect(300, y + 75, i, s, 5);
            rectMode(CORNER);
            s ++;
            str -= 15;
        }
        //text stuf
        fill(47, 255, 0);
        textSize(50);
        textAlign(CENTER, CENTER);
        text("Spark Studios".slice(0, type), 300, y + 40);
        textSize(45);
        text("Presents".substring(0, type - 40), 300, y + 90);
        textAlign(BASELINE);
        //frame rate, will remove when done working
        fill(255, 255, 255);
        textSize(20);
        text(this.__frameRate, 10, 20);
        //smooth movement
        y += dist(150, y, 150, 200) / 50;
        //type
        if(y >= 196){
            type += 0.5;
        }
        fill(0, 0, 0, frameCount - 600);
        rect(0, 0, 600, 600);
    }
    if(frameCount > 900){
        introing = false;
    }
    
};






