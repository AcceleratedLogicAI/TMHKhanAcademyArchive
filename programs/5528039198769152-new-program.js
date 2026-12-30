

smooth();
var a = 0;
var up=0;
var speed=5;
var Size=10;
var up2=0;
var t = 0;
var p = 0;
var di1=0;
var di2=0;
var program = function(){
    background(153, 153, 153);
    text("Program Here",111,181);
    noStroke();
    rect(0-di2/2,0-di2/2,400+di2,400+di2);
    di2=lerp(di2,-400,0.08);

};
var logo = function(){
    background(0, 0, 0);
    fill(255, 255, 255);
    textSize(50);
    text("ℂ𝕙𝕣𝕚𝕤 𝘚tudios",54,215+up2);

    
    var g = get();
    background(255, 255, 255);
    a+=speed;
    for(var i = 0; i < Size-t; i++){
    if(a<90){
    fill(74+i*2-Size/2+a, 74+i*2-Size/3+a, 74+i*2-Size/3+a*2);
    } else {
        fill(168, 168, 168);
    }
    noStroke();
    rect(a+i,90,i,136);}
    if(a>350){
        speed=-5;
    }
    if(a<-1){
        Size+=50;
    }
    var g2=get();
    if(g2){
        g2.mask(g);
    }
    if(Size>1000){
        t=600;
        
    }
    if(Size > 3000){
        up-=10;
    }
    if(Size > 4500){
        Size+=-50;
    }
    if(up<-213){
        up=-213;
        up2=lerp(up2,-15,0.08);
    }
    if(up2<-13){
        p+=20;

    }
    if(p>800){
        di1+=20;
    }
    background(255, 255, 255);
    stroke(0, 0, 0);
    line(0,200,p,200);
    fill(0, 0, 0);
    textSize(30);
    text("Presents...",141,449+up-up2);
    image(g2,0,0);
    fill(0, 0, 0);
    ellipse(200,200,di1,di1);
};
draw = function() {
    if(di1<800){
   logo();
     }else {program();}
};