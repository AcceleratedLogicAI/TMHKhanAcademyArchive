//Why are people voting this up? XD
//I think im going to scrap it =(
var scene = "game";
var click = true;
var cirbutton = function(x, y, w, h, action, other) {
	fill(59, 59, 59);
	stroke(31, 31, 31);
	strokeWeight(1);
	ellipse(x, y, w, h);
	if (dist(mouseX, mouseY, x, y) <= w / 2&&mouseIsPressed&&other) {
		action();
	}
	if (dist(mouseX, mouseY, x, y) <= w / 2) {
		fill(0,0,0,100);
		noStroke();
	    ellipse(x, y, w, h);
	}
	stroke(0, 0, 0);
};//circle buttons
//{
var leftpic;
var leftpicX = 0;

var rightpic;
var rightpicX = 70;
//}game vars
mouseClicked = function(){
    click = true;
};
draw= function() {
    switch(scene){
        case "home":
        
        break;
        
        case "how":
        
        break;
        
        case "game":
            background(255, 0, 0);
            image(getImage("cute/GrassBlock"), 0, -200, 1600, 614); 
            triangle(0,100,0,300,600,200);
            var x = 0;
            fill(255, 0, 0);
            while(x<1000){
                text(x, x, 10);
                line(x,0,x,height);
                x+=50;
            }
            image(getImage("avatars/aqualine-seed"),200,100,100,100);
            image(getImage("avatars/aqualine-seed"),300,100,100,100);
            leftpic = get(leftpicX,0,300,400);
            rightpic = get(rightpicX,0,300,400);
            //background(255, 255, 255);
            image(leftpic,190,0,300,height);
            image(rightpic,510,0,300,height);
            
            //{
            fill(31, 31, 31);
            beginShape();
            vertex(452,400);
            vertex(481,314);
            vertex(482,203);
            vertex(471,152);
            vertex(456,78);
            vertex(406,0);
            vertex(557,1);
            vertex(541,32);
            vertex(527,63);
            vertex(530,89);
            vertex(531,116);
            vertex(526,163);
            vertex(522,199);
            vertex(531,241);
            vertex(535,269);
            vertex(545,304);
            vertex(567,364);
            vertex(587,400);
            endShape();
            //}middle pillar
            
            stroke(255, 0, 0);
            line(width/2,0,width/2,400);
            //{
            fill(33, 33, 33);
            beginShape();
                vertex(810,0);
                vertex(815,100);
                vertex(805,200);
                vertex(805,250);
                vertex(815,300);
                vertex(810,320);
                vertex(815,400);
                vertex(1000,400);
                vertex(1000,0);
            endShape();
            cirbutton(970,370,40,40, function(){
                rightpicX += 2;
            },rightpicX<300);//go right
            cirbutton(920,370,40,40, function(){
                rightpicX -= 2;
            },rightpicX>-10);//go left
            //}right side buttons and whatnot
            //{
            fill(33, 33, 33);
            beginShape();
                vertex(190,0);
                vertex(195,50);
                vertex(190,150);
                vertex(195,250);
                vertex(195,300);
                vertex(190,320);
                vertex(190,400);
                vertex(0,400);
                vertex(0,0);
            endShape();
            cirbutton(80,370,40,40, function(){
                leftpicX += 2;
            },leftpicX<310);//go right
            cirbutton(30,370,40,40, function(){
                leftpicX -= 2;
            },leftpicX>0);//go left
            
            //}left side buttons and whatnot
        break;
        
    }
    //println(mouseX);
    click = false;
};
