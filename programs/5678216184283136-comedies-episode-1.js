/**
    Comedies Episode 1
    
    This is on the first page of the Hot List!! I am glad people like it. Check out episode 2! (It is in a spinoff of this program)
    
    MOST VOTES I HAD ON A PROGRAM!! YAY!!
    
    I think its my first so close on the hot list!! 
*/

//left click to go forward a scene, right to go back. 

//jshint asi:true

noStroke()
var scene = 1
var guy = function(x,y,w,h){
    noStroke()
    fill(255,255,0)
    rect(x,y,w,h)
    stroke(0)
    strokeWeight(w/10)
    line(x+w/3,y+h/3,x+w/3,y+h-h/3)
    line(x+w-w/3,y+h-h/3,x+w-w/3,y+h/3)
    noStroke()
    strokeWeight(1)
}
var vline = function(x1,y1,x2,y2,t){
    stroke(0)
    strokeWeight(t)
    line(x1,y1,x2,y2)
    noStroke()
}
var txt = function(t,x,y){
    fill(0)
    text(t,x,y)
}
textSize(20)

draw = function() {
    if(scene === -4){
        scene = 1
    }
    if(scene === -3){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("You discovered the easter egg!! Post in the\ntip and thanks and end your sentence in a\ndot followed by an exclamation mark and\nanother dot. Do not tell anyone though. ",0,80)
    }
    if(scene === -2){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("Hey!! You aren't going the\nright way!!",140,120)
    }
    if(scene === -1){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("Do you know which one is\nthe left?",140,120)
    }
    if(scene === 0){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("Dude ya going the wrong\nway. Left click instead.",140,120)
    }
    if(scene === 1){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("Welcome to comedies. ",140,140)
    }
    if(scene === 2){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("Today I will be testing the \nstrength of anvils",140,120)
    }
    if(scene === 3){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,280,100,20)
        fill(100)
        rect(0,180,100,100)
        vline(150,150,110,280)
        txt("Very strong!",140,140)
    }
    if(scene === 4){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        fill(255)
        ellipse(50,200,50,50)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("That was a very squary\nanvil",140,120)
    }
    if(scene === 5){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("Is that even a word?",140,140)
    }
    if(scene === 6){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("Next I will be acting in a\nscene where I get hit by a\ncar",140,100)
    }
    if(scene === 7){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        vline(150,150,10,200)
        txt("I hope it isn't rea...YOUCH",140,140)
        ellipse(150,300,50,50)
        ellipse(250,300,50,50)
        fill(255,0,0)
        rect(100,200,200,100)
        
    }
    if(scene === 8){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("Cars are tough",140,140)
        fill(255)
        rect(0,200,100,20)
    }
    if(scene === 9){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("It's kinda funny how I keep\nhealing right away",140,120)
    }
    if(scene === 10){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("But I'm not gonna get into it",140,140)
    }
    if(scene === 11){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(200,200,100,100)
        vline(150,150,180,200)
        txt("'Cause it's biology!!",140,140)
    }
    if(scene === 12){
        background(125,25,0)
        fill(85, 45, 0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("I need to go now",140,140)
    }
    if(scene === 13){
        background(125,25,0)
        fill(85,45,0)
        rect(0,300,400,100)
        vline(150,150,390,200)
        txt("Happy New Year Everyone!!",100,140)
        fill(255)
        rect(100,50,50,50)
        txt("June\n   5",100,70)
    }
    if(scene === 14){
        background(125,25,0)
        fill(85,45,0)
        rect(0,300,400,100)
        fill(255)
        rect(100,50,50,50)
        txt("June\n   5",100,70)
    }
    if(scene === 15){
        background(125,25,0)
        fill(85,45,0)
        rect(0,300,400,100)
        fill(255)
        rect(100,50,50,50)
        txt("June\n   5\n\n...",100,70)
    }
    if(scene === 16){
        background(125,25,0)
        fill(85,45,0)
        rect(0,300,400,100)
        fill(255)
        rect(100,50,50,50)
        txt("June\n   5",100,70)
        txt("DUDE ITS JUNE!!",100,200)
        vline(380,250,250,210)
    }
    if(scene === 17){
        background(255)
        txt("THE END\n\n\nOf episode 1",100,100)
    }
    if(scene === 18){
        scene = 1
    }
}



mouseClicked = function(){
    if(mouseButton === LEFT){
        scene++
    }
    if(mouseButton === RIGHT){
        scene--
    }
}

