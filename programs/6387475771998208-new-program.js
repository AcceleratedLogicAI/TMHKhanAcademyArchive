//logo

//[

function Fire(x, y, c, xv, yv, rv, w){
    this.x = x;
    this.y = y;
    this.r = 0;
    this.xv = xv;
    this.yv = yv;
    this.rv = rv;
    this.o = 80;
    this.c = c;
    this.w = w;
    this.craze = false;
    this.speed = random(0.3, 1.2);
    this.ang = random(0, 360);

    this.draw = function() {

        noStroke();
        fill(this.c, this.o);
        rectMode(CENTER);
        pushMatrix();
        translate(this.x, this.y);
        rotate(this.r);
        rect(0, 0, this.w, this.w);
        popMatrix();
        
        this.x+=this.xv;
        this.y+=this.yv;
        this.r+=this.rv;
        this.o-=this.speed;
    
        rectMode(CORNER);
    
    };
}
var fire = [];
var logoTimer = 0;

function firePush(x, y, w){
    fire.push(new Fire(x, y, color(255, 89, 0), random(-0.5, 0.5), random(-1, -4), random(-10, 10), w));
    fire.push(new Fire(x, y, color(255, 9, 0),random(-0.5, 0.5), random(-1, -4), random(-10, 10), w));
    fire.push(new Fire(x, y-10, color(112, 112, 112),random(-0.5, 0.5), random(-1, -4), random(-10, 10), w));
    
}

var Boom = (function(){
    background(0, 0);
    
           background(0, 0);
    
            var msk = createGraphics(width, height, P2D);
            
            msk.background(0);
            msk.noStroke();
            msk.fill(255, 255, 255);
            msk.textSize(50);
            msk.textAlign(CENTER, CENTER);
            msk.textFont(msk.createFont("arial Black"));
            msk.text("SEACLAW", 200, 200);
            
            msk = msk.get();
            
            var bkg = createGraphics(width, height, P2D);
        
            bkg.textSize(50);
            bkg.textAlign(CENTER, CENTER);
            bkg.textFont(bkg.createFont("arial Black"));
            
            bkg.fill(255, 140, 0);
            bkg.text("SEACLAW", 200, 200);
            
            for(var i = 0; i<400; i++){
                bkg.fill(0, 10);
                bkg.noStroke();
                bkg.rect(i, random(0, 400), 50, 50);
            }
        
            bkg = bkg.get();
            bkg.mask(msk);
            
            image(bkg,0,0);
    
    return get();
})();
var Size = 2000, Size2 = 2000;

//]

draw = function() {
    background(0);
    
    logoTimer++;
    
    if(logoTimer<100){
        firePush(random(0, 500), 520, random(20, 53));
        firePush(random(0, 500), 520, random(20, 53));
    }
    else{
        if(Size>450){
            Size-=60;
        }
        else{
            pushMatrix();
                translate(250, 250);
                scale(Size2);
                imageMode(CENTER);
                image(Boom, 0, 0, 1, 1);
            popMatrix();
        }
    }
    
    
    for(var i = fire.length-1; i>0; i--){
        fire[i].draw();
        
        if(fire[i].o<0){
            fire.splice(i, 1);
        }
    }
};