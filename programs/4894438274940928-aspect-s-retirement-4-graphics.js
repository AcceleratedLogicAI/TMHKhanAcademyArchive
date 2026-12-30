//jshint ignore:start
/**
Aspect, 2020-2021


I just decided to randomly mistify every place around the planet. It really
has no story behind it! :D

Credit to Daniel T and KWC....



No need to link sub-page cuz this is one of the last projects. :(
**/
noiseSeed(0) 


enableContextMenu() 


// Credit to KWC for "setKALoopTimeout"
var setKALoopTimeout = (function () {
  var p = this.Processing.instances[0] 
  var k = "KAInfiniteLoopSetTimeout" 
  return k in p ? function (ms) {
    p[k](p.round(ms)) 
  } : p.round 
}()) 
setKALoopTimeout(10000) 


// Credit to Daniel T for cloud function
var cloud = function(x,y,s,r,c,change,amm){
    var fade = -900 
    var xoff = change 
    var yoff = 0.0 
    scale(s+2,s+3) 
    pushMatrix() 
    translate(x,y) 
    rotate(r) 
    for (var x = 0 ; x < 170 ; x++) {
        fade = -amm 
        var yoff = 0.0 
        for (var y = 0 ; y < 100 ; y++) {
            var bright = map(noise(xoff, yoff), 0, 1, fade, 800) 
            stroke(c, bright) 
            point(x, y) 
            yoff += 0.03 
            fade += 30 
        }
        xoff += 0.02 
    }
    popMatrix() 
    resetMatrix() 
} 


var Background = function(){
	
                background(255) 

                var a = color(33, 14, 33) 
                var b = color(248, 107, 255) 
                var c = color(255, 85, 33) 
                for (var i = 0 ; i < 250 ; i+=1) {
                    strokeWeight(2) 
                    noFill() 
                    stroke(lerpColor(a, b, i/250)) 
                    line(0,i,width,i) 
                    stroke(lerpColor(b, c, i/250)) 
                    line(0,i+250,width,i+250) 
                }
                
                
                
                for (var i = 0 ; i < 150 ; i++) {
                    strokeWeight(random(1,2)) 
                    stroke(255, random(150,200)) 
                    point(random(0,800),random(0,400)) 
                }
                filter(BLUR,0.8) 
                
                
                return get() 
            
}() 

var Planet = function() {
    background(255, 255, 255,0) 
    
    var mask = createGraphics(width,height, P2D) 
    mask.rectMode(CENTER) 
    
    mask.background(0) 
    
    mask.noStroke() 
    mask.fill(255) 
    mask.ellipse(300, 300, 270, 270) 
    
    mask = mask.get() 
    
    var bck = createGraphics(width, height, P2D) 
    
    bck.rectMode(CENTER) 
    
    bck.noStroke() 
    bck.fill(40, 58, 69) 
    bck.rect(389,250,500,500) 
    
    for(var i = 0  ; i < 400 ; i += random(10,20)) {
        for(var j = 0  ; j < 400  ; j += random(5, 5)) {
            bck.noStroke() 
            bck.fill(255, 2) 
            bck.rect(i, j, random(20, 40), random(10, 14)) 
        }
    }

    
    for (var i = 0 ; i < 50 ; i += 1) {
        var c = color(201, 232, 240) 
        bck.strokeWeight(10) 
        bck.stroke(c,i*4) 
        bck.noFill() 
        bck.arc(i+257,-i+271,310,300,-66,-50) 
    }
    
    for(var i = 0 ;  i < 120  ; i += 1){
        var y = 240 
        var y2 = 330 
        var c = color(78, 95, 102) 
        bck.stroke(c,i) 
        bck.strokeWeight(2) 
        bck.line(100,i+y,577,i+y2) 
    }
    
    bck = bck.get() 
    bck.mask(mask) 
    
    image(bck,0,0) 
    
    return get() 
}() 



	
var Mist = function() {
	background(255,0)
	noStroke()
    cloud(-16,66,2,0,color(116, 111, 168),-6.7,1050) 
    filter(BLUR,2.5) 
    
    return get() 
}() 


var FrontMist = function() {
	background(255,0)
	noStroke()
    cloud(-0,75,2,0,color(78, 75, 115),-7,1000) 
    filter(BLUR,2.5) 
    
    return get() 
}() 

	




background(0)

pushMatrix()
image(Background,0,0)
popMatrix()

image(Mist,0,0)

image(Planet,0,0)

image(FrontMist,0,0)