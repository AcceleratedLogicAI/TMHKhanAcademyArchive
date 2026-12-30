/**
Aspect, 2021

Hey guys, sorry this one was a little late. I got busy last night. :P 
Anyways, the explanation in case you dont understand:

@Explanation:
So the kid loves winter. He prefers it when it snows. Because then he get's
to play in it. So today it is snowing. He says
'hey ma, it's snowing!'
she replies
'that's nice sweetie, why dont you go play'
So he does. Then he thinks it is very nice.
'wow this is fun'
but he get's hit by a snowball. 



credits:
look for Anonymous names..


NO point in sub-page linkin..

**/

//jshint ignore:start
var time = 0
var speak = 0
var speed = 1
var titleFade = 0
var a = 0
var b = 0
var c = 1
var d = -360
var e = 251
var f = 0
var g = 0
var h = 0
var y = 0
var clogo = function(x,y,size){
scale(size)
translate(x,y)
noStroke();
fill(255, 255, 255)
ellipse(200,200,100,100);
fill(0, 0, 0);
beginShape();
vertex(170,231);
vertex(196,231);
vertex(191,202);
endShape();
beginShape();
vertex(203,231);
vertex(223,231);
vertex(212,176);
vertex(193,176);
endShape();
strokeWeight(3);
stroke(0, 0, 0);
beginShape();
vertex(191,215);
vertex(213,215);
endShape();
}
var snowb = 300
var snowa = 277
var snow = [Infinity]
for(var i = 0; i < 930; i++) {
    snow.push(
        {
            x: random(width),
            y: random(-height, 0),
            rectWidth: random(2, 7),
            rectHeight: random(80, 500),
            opacity: random(250, 255),
            speed: random(3, 6),
        }
    )
}

function scene1(){
	background(0, 0, 56)
	noStroke()
	resetMatrix()
	pushMatrix()
	for(var i = 0; i < snow.length; i++) {
        fill(255, snow[i].opacity);
        
        snow[i].y+= snow[i].speed;
        noStroke();
        ellipse(snow[i].x, snow[i].y, snow[i].rectWidth, snow[i].rectWidth);
        
        if(snow[i].y - snow[i].rectHeight/2 > height) {
            snow[i].y = random(-snow[i].rectHeight);
        }
    }
	popMatrix()
	translate(0,a)
	fill(255,255,255,titleFade)
	textFont(createFont("Century Gothic Bold"))
	textSize(140)
	text("WINTER",297,265)
	scale(1.00)
	fill(255)
	beginShape()
	vertex(-393,968)
	bezierVertex(65,757,80,755,353,918)
	bezierVertex(556,804,555,878,680,968)
	endShape()
	fill(53, 143, 222)
	rect(65,758,34,45)
	fill(73,163,242)
	triangle(61,758,83,730,103,758)
	fill(255, 194, 194)
	ellipse(89,778,7,7)
	fill(0)
	ellipse(91,777,1,1)
	arc(91,779,2,2+sin(frameCount*18)*0.5,-5,169)
	fill(0, 0, 143)
	rect(86,781,7,12,10,10,2,2)
	fill(0,0,243)
	rect(89,793,3,12,0,0,10,10)
	fill(0, 0, 201)
	rect(87,793,3,12,0,0,10,10)
	
	titleFade+=2
	if(titleFade>280){
		a-=3
	}
	if(a<-365){
		a=-365
	}
}

function scene2(){
	background(0, 0, 56)
	noStroke()
	resetMatrix()
	pushMatrix()
	for(var i = 0; i < snow.length; i++) {
        fill(255, snow[i].opacity);
        
        snow[i].y+= snow[i].speed;
        noStroke();
        ellipse(snow[i].x, snow[i].y, snow[i].rectWidth, snow[i].rectWidth);
        
        if(snow[i].y - snow[i].rectHeight/2 > height) {
            snow[i].y = random(-snow[i].rectHeight);
        }
    }
	popMatrix()
	translate(0,d)
	scale(c)
	fill(255)
	beginShape()
	vertex(-393,968)
	bezierVertex(65,757,80,755,353,918)
	bezierVertex(556,804,555,878,680,968)
	endShape()
	fill(53, 143, 222)
	rect(65,758,34,45)
	fill(73,163,242)
	triangle(61,758,83,730,103,758)
	fill(255, 194, 194)
	ellipse(89,778,7,7)
	fill(0)
	ellipse(91,777,1,1)
	arc(91,779,2,2+sin(frameCount*18)*0.5,-5,169)
	fill(0, 0, 143)
	rect(86,781,7,12,10,10,2,2)
	fill(0,0,243)
	rect(89,793,3,12,0,0,10,10)
	fill(0, 0, 201)
	rect(87,793,3,12,0,0,10,10)
	fill(255,b)
	textSize(15)
	textFont(createFont("Century Gothic Italics"))
	text("Once upon a time, there was a little house.\nin that house there was a little kid with a wish.\nLittle did he know, that on Christmas Time his very\nwondrous wish would come true!",193,640)
	textSize(5)
	speak++
	if(speak>205){
	fill(255)
	text("HEY MA, IT'S SNOWING!",91,767)}
	if(speak>305) {
	fill(255)
	text("THAT'S NICE SWEETIE\nWHY DON'T YOU PLAY OUT\nFOR A BIT",33,753)}
	b+=4
	if(b>300){
		d+=-304
		c+=0.43
		d/=1.1
		c/=1.1
	}
}

function scene3(){
	background(0,0,56)
	resetMatrix()
	translate(0,e+sin(frameCount*10)*6)
	fill(255, 194, 194)
	ellipse(258,299,56,57)
	fill(0)
	ellipse(249,297,7,7)
	ellipse(269,297,7,7)
	stroke(0)
	noFill()
	arc(262,312,22,22,-5,169)
	strokeWeight(2)
	stroke(194,46,194)
	fill(194, 46, 194)
	arc(258,292,56,48,-185,0)
	ellipse(258,266,10,10)
	noStroke()
	fill(0, 0, 143)
	rect(233,328,50,93,10,10,2,2)
	fill(0,0,243)
	rect(233,418,17,93,10-8,10-2*4,2+16/2,2*4+2)
	rect(265,418,17,93,10-8,10-2*4,2+16/2,2*4+2)
	resetMatrix()
	fill(255)
	beginShape()
	vertex(-100,651)
	bezierVertex(100,438,300,400,600,600)
	endShape()
	e--
	if(e<0){
		e=0
		speak=0
	}
	if(speak===0){
	    textSize(30)
	    textFont(createFont("century gothic Italics"))
	    text("wow, this is fun!",300,219)
	}resetMatrix()
	pushMatrix()
	for(var i = 0; i < snow.length; i++) {
        fill(255, snow[i].opacity);
        
        snow[i].y+= snow[i].speed;
        noStroke();
        ellipse(snow[i].x, snow[i].y, snow[i].rectWidth, snow[i].rectWidth);
        
        if(snow[i].y - snow[i].rectHeight/2 > height) {
            snow[i].y = random(-snow[i].rectHeight);
        }
    }
	popMatrix()
}

function scene4(){
	resetMatrix()
	background(0,0,56)
	pushMatrix()
	for(var i = 0; i < snow.length/2; i++) {
        fill(255, snow[i].opacity);
        
        snow[i].y+= snow[i].speed;
        noStroke();
        ellipse(snow[i].x, snow[i].y, snow[i].rectWidth, snow[i].rectWidth);
        
        if(snow[i].y - snow[i].rectHeight/2 > height) {
            snow[i].y = random(-snow[i].rectHeight);
        }
    }
	popMatrix()
	fill(255)
	ellipse(snowb,snowa,30,30)
	pushMatrix()
	translate(f,g)
	rotate(h)
	fill(255, 194, 194)
	ellipse(258,299,56,57)
	fill(0)
	ellipse(249,297,7,7)
	ellipse(269,297,7,7)
	stroke(0)
	noFill()
	arc(262,320,22,22,168,365)
	strokeWeight(2)
	stroke(194,46,194)
	fill(194, 46, 194)
	arc(258,292,56,48,-185,0)
	ellipse(258,266,10,10)
	noStroke()
	fill(0, 0, 143)
	rect(233,328,50,93,10,10,2,2)
	fill(0,0,243)
	rect(233,418,17,93,10-8,10-2*4,2+16/2,2*4+2)
	rect(265,418,17,93,10-8,10-2*4,2+16/2,2*4+2)
	resetMatrix()
	fill(255)
	beginShape()
	vertex(-100,651)
	bezierVertex(100,438,300,400,600,600)
	snowb+=18.8
	snowb/=1.1
	snowa+=71.9
	snowa/=1.1
	f+=-21.9
	g+=73.2
	h+=-9
	f/=1.1
	g/=1.1
	h/=1.1
	
	endShape()
	if(speak>0){
	    textSize(30)
	    textFont(createFont("century gothic Italics"))
	    text("ARGH, I WANTED\nSNOW, BUT NO SNOWBALLS",300,219)
	}
	resetMatrix()
	pushMatrix()
	for(var i = 0; i < snow.length/12; i++) {
        fill(255, snow[i].opacity);
        
        snow[i].y+= snow[i].speed;
        noStroke();
        ellipse(snow[i].x, snow[i].y, snow[i].rectWidth, snow[i].rectWidth);
        
        if(snow[i].y - snow[i].rectHeight/2 > height) {
            snow[i].y = random(-snow[i].rectHeight);
        }
    }
	popMatrix()
	
}

function scene5(){
	resetMatrix()
	background(0)
	textSize(140)
	translate(0,y)
	text("THE END",300,300)
	fill(42, 98, 181)
	text("THE END",307,300)
	fill(255)
	textFont(createFont("Century Gothic"))
	textSize(30)
	textAlign(3,1)
	text("Directed by\nYu R A Marderar\n\nCinematography\nJoey Ramirez\n\nVFX\nAspect\nAnn Aun Eemuz\nJon E Walker\nSpil Da Beens\n\nSFX\nNone\n\nAnimation\nAspect\nAnn Aun Eemuz\n\nSponsored by\n",300,866)
	clogo(105,1472,1.0,1.0)
	fill(255,255,255)
	text("ASPECT STUDIOS",193,282)
	
}
textAlign(3,3)
draw = function(){
	time+=speed
	speak++
	if(time>0){
		scene1()
	}
	if(time>300){
	scene2()
	}
	if(time>700){
		scene3()
	}
	if(time>1100){
	scene4()}
	if(time>1200){
	scene5()
	}
	if(time>1350){
		y--
	}
}
