/**
    Comedies Episode 5
    LOLOLOL!! XD
    subpage: https://www.khanacademy.org/computer-programming/uranium-coders-subpage/4892205980270592
*/

//left click to go forward a scene, right to go back. 

//jshint asi:true

noStroke()
var scene = 1
var guy = function(x,y,w,h,r){
    noStroke()
    fill(255,255,0)
    rect(x,y,w,h,r)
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
var UraniumCoder = function(x,y,w,h){
    image(getImage("avatars/duskpin-seed"),x,y,w,h)
}
textSize(20)

draw = function() {
    colorMode(RGB)
    if(scene === 0){
        scene = 32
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
        txt("You know I should\nstop saying that",140,120)
    }
    if(scene === 3){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("Huh... I had a good time\nacting for the main character",140,120)
    }
    if(scene === 4){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,110,200)
        txt("Especially when I get\nsquashed by an anvil 3\ntimes!! The tragety\nwhen I here: LET'S RETAKE",140,80)
    }
    if(scene === 5){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        vline(150,150,390,200)
        txt("Pst!! It's recording!!",140,140)
    }
    if(scene === 6){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        vline(150,150,300,230)
        txt("This show will start\nmomentarily.",140,120)
    }
    if(scene === 7){
        background(0,200,255)
        txt("Order Korey's Krispy Kreamy\nKorn with some Ketchup!!\nOrder now and get a free\nChicken nugget box!!\nOnly at Korey's. Available\nonly after you die.",100,100)
        
    }
    if(scene === 8){
        background(0,200,255)
        txt("Sick? Call Doctor Coder.\nHe will code your body\nback to normal. Visit now\nfor 50% off!! Minimum of\n$1,000,000! See you there!",100,100)
    }
    if(scene === 9){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        vline(150,150,110,200)
        txt("I do not like that!! PLEASE\nDON'T DO THAT",140,120)
    }
    if(scene === 10){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        vline(150,150,300,220)
        txt("Thank you for watching!!\nNow for the advertisements!",120,120)
    }
    if(scene === 11){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
    }
    if(scene === 12){
        background(0,200,255)
        fill(0, 255, 0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        fill(255,0,0);
        rect(100,250,250,10)
        ellipse(350,250,50,50)
        vline(150,150,110,200)
        txt("STOP IT!!",140,140)
    }
    if(scene === 13){
        background(0,200,255)
        fill(0, 255, 0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        fill(255,0,0);
        rect(100,250,250,10)
        ellipse(350,250,50,50)
        ellipse(50,250,100,100)
    }
    if(scene === 14){
        background(0,200,255)
        fill(0, 255, 0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        fill(255,0,0);
        rect(100,250,250,10)
        ellipse(50,250,150,150)
        ellipse(350,250,25,25)
    }
    if(scene === 15){
        background(0,200,255)
        fill(0, 255, 0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        fill(255,0,0);
        rect(100,250,250,10)
        ellipse(50,250,200,200)
    }
    if(scene === 16){
        background(0,200,255)
        fill(0, 255, 0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        fill(255,0,0);
        rect(100,250,250,10)
        ellipse(50,250,250,250)
    }
    if(scene === 17){
        background(0,200,255)
        fill(0, 255, 0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        fill(255,0,0);
        rect(100,250,250,10)
        ellipse(50,250,300,300)
    }
    if(scene === 18){
        background(0,200,255)
        fill(0, 255, 0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        fill(255,0,0);
        rect(100,250,250,10)
        ellipse(50,250,350,350)
    }
    if(scene === 19){
        background(0,200,255)
        fill(0, 255, 0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        fill(255,0,0);
        rect(100,250,250,10)
        ellipse(50,250,600,600)
    }
    if(scene === 20){
        background(0,200,255)
        fill(0, 255, 0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        fill(255,0,0);
        rect(100,250,125,10)
        ellipse(50,250,800,800)
    }
    if(scene === 21){
        background(0,200,255)
        fill(0, 255, 0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        fill(255,0,0);
        ellipse(50,250,900,900)
    }
    if(scene === 22){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100,100)
        UraniumCoder(300,200)
    }
    if(scene === 23){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        vline(150,150,110,200)
        txt("DUDE!! WHY DO YOU\nDO THAT",120,120)
    }
    if(scene === 24){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        vline(150,150,300,230)
        txt("Let's get to the point.\nIn Comedies Episode 5,\npeople said I was breaking\nthe 4th wall. No I put myself\ninto the program.",120,60)
    }
    if(scene === 25){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        vline(150,150,300,230)
        txt("Wait a minute...",120,140)
    }
    if(scene === 26){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        vline(150,150,250,190)
        vline(250,150,250,100)
        vline(200,10,250,290)
        vline(10,10,200,300)
        vline(250,250,300,290)
    }
    if(scene === 27){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        vline(150,150,300,230)
        txt("Yelp there goes the 4th wall",120,140)
    }
    if(scene === 28){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        vline(150,150,300,230)
        txt("UH!! I WAS GREAT FRIENDS\nWITH IT!!",120,120)
    }
    if(scene === 29){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        vline(150,150,110,230)
        txt("I am sorry for your loss",120,140)
    }
    if(scene === 30){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        vline(150,150,110,230)
        txt("NOT!!",120,120)
        fill(100);
        rect(300,200,100,100)
    }
    if(scene === 31){
        background(0,200,255)
        fill(0,255,0)
        rect(0,300,400,100)
        guy(0,200,100,100)
        UraniumCoder(300,200)
        vline(150,150,120,210)
        txt("NOT FAIR!! YOU DON'T HAVE\nA SCAR!!",120,120)
    }
    if(scene === 32){
        background(255)
        txt("THE END\n\n\nOf episode 5\n\nLol thats what breaking the\n4th wall is!!\n\n\nSub to get notified\nwhen the next one\ncomes out!! Link\nin the code!!",100,100)
    }
    if(scene === 33){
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


