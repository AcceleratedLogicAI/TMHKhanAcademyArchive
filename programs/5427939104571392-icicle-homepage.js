
//https://www.khanacademy.org/computer-programming/primavera-2022/6556387095134208?
var click = false;
var got = false;
var scene = 0;
var startT = false;
var transScene = 0;
var newCursor = cursor('auto');
var img;
var Y = 0;
var bottom = -3060;
var top = 0;
var ableScroll = true;
var a;
var moving = false;
var i1;
var i2;
var splitter = false;
var move = false;
var x1 = 0;
var y1 = 0;
var x2 = 0;
var y2 = 0;
var rotation1 = 0;
var rotation2 = 0;
var down = false;
var xVel1 = 5;
var yVel1 = -5;
var xVel2 = 5;
var yVel2 = -5;
var members = [
    {
        "name": "Doctor137",
        "kaid": "kaid_1166193792198469906754627",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/orange-juice-squid.svg",
        "level": 3
    },
    {
        "name": "Ⲧⲏⲉ_Ⲣⲁꞅⲁⲇⲟⲭ",
        "kaid": "kaid_1118387647375615687087981",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/cs-winston-baby.svg",
        "level": 3
    },
    {
        "name": "stuff",
        "kaid": "kaid_1150482214735950166694957",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/cs-ohnoes.svg",
        "level": 0
    },
    {
        "name": "MØÑĶĘŸBØŸ☜(ﾟヮﾟ☜)",
        "kaid": "kaid_258642965939852918438741",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/cs-winston-baby.svg",
        "level": 2
    },
    {
        "name": "Mr. Winston™",
        "kaid": "kaid_291975009102844517362394",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/cs-winston.svg",
        "level": 2
    },
    {
        "name": "Clara",
        "kaid": "kaid_315137898193864138207596",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/area-52-yellow.svg",
        "level": 2
    },
    {
        "name": "VanadiumDev",
        "kaid": "kaid_335279540512177885166674",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/leaf-blue.svg",
        "level": 2
    },
    {
        "name": "ᕹєລՇ_ᕹ𐌀ﮑꚔєґ",
        "kaid": "kaid_3540182857491526381992432",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/boggle-blue.svg",
        "level": 2
    },
    {
        "name": "SkyCloud",
        "kaid": "kaid_3642116685045429829951183",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/stelly-blue.svg",
        "level": 1
    },
    {
        "name": "GamerZ3000",
        "kaid": "kaid_558078960110866425977944",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/primosaur-tree.svg",
        "level": 1
    },
    {
        "name": "∫ŞÃÃČ ŞŴÄŇŢ⊕Ŋ🧊",
        "kaid": "kaid_589190998998344013950109",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/leaf-grey.svg",
        "level": 1
    },
    {
        "name": "TheSerpent§",
        "kaid": "kaid_596027547310293525018296",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/piceratops-ultimate.svg",
        "level": 1
    },
    {
        "name": "ッ Coder ッ",
        "kaid": "kaid_60316406737312096397696",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/cs-hopper-cool.svg",
        "level": 2
    },
    {
        "name": "WinstonWinner000",
        "kaid": "kaid_693763055742960827086832",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/cs-winston.svg",
        "level": 2
    },
    {
        "name": "ΡΙΧΕLBlΘΧ-STשDIOS",
        "kaid": "kaid_8089786880704233867251045",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/aqualine-ultimate.svg",
        "level": 1
    },
    {
        "name": "Sunny Starlight ッ",
        "kaid": "kaid_8345040057281136994412",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/piceratops-ultimate.svg",
        "level": 3
    },
    {
        "name": "aeych",
        "kaid": "kaid_903966361915125576284278",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/mr-pants.svg",
        "level": 1
    },
    {
        "name": "⭐Finn_Pb🔥",
        "kaid": "kaid_919595558905245115204",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/starky-tree.svg",
        "level": 2
    },
    {
        "name": "QuasarBlast",
        "kaid": "kaid_997742609203000277959447",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/primosaur-seed.svg",
        "level": 3
    },
    {
        "name": "Shadow",
        "kaid": "kaid_365356536000805634214621",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/starky-tree.svg",
        "level": 2
    },
    {
        "name": "𝗧𝗵𝗲 𝗟𝗶𝗰𝗵 𝗞𝗶𝗻𝗴",
        "kaid": "kaid_991298191001554933180552",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/robot_male_2.svg",
        "level": 2
    },
    {
        "name": "Candle🕯️Light Studios",
        "kaid": "kaid_932054068160588945196577",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/starky-sapling.svg",
        "level": 1
    },
    {
        "name": "Blaze Programming",
        "kaid": "kaid_734400195783650113649572",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/leaf-blue.svg",
        "level": 4
    },
    {
        "name": "XRWatkins",
        "kaid": "kaid_287255995013641113247464",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/starky-ultimate.svg",
        "level": 3
    },
    {
        "name": "Fade",
        "kaid": "kaid_183396682773276269128769",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/starky-ultimate.svg",
        "level": 0
    },
    {
        "name": "Annabanana07",
        "kaid": "kaid_441689230806964707466345",
        "avatar": "https://cdn.kastatic.org/images/avatars/svg/primosaur-sapling.svg",
        "level": 0
    },
    {
        "name": "meher",
        "kaid": "kaid_1698364844256841647996123",
        "level": 1
    },
    {
        "name": "6ProUp4",
        "kaid": "kaid_652619832726543125878883",
        "level": 2
    },{
        "name": "crewmate",
        "kaid": "kaid_593544968571856603333851",
        "level": 1
        
    },{
        "name": "ΞΠd乇ʀ",
        "kaid": "kaid_2551374668998316968030309",
        "level": 0
    },{
        "name": "🃑♧♣️King Of Clubs♣️♧🃑",
        "kaid": "kaid_213001050410218690794137",
    },{
        "name": "ℍ𝕪𝕡𝕖𝕣",
        "kaid": "kaid_874944755395678105267495",
        "level": 4
    },{
        "name": "TheWriteTale",
        "kaid": "kaid_3217940365306026165172647",
        "level": 1
    },{
        "name": "Raymondarian",
        "kaid": "kaid_506552554538419290213769",
        "level": 2
    },{
        "name": "🃑♧♣️Ace Of Clubs♣️♧🃑",
        "kaid": "kaid_213001050410218690794137",
        "level": 2
    }
];

var buttonImg;


// Icicle character coords
var ix = 300;
var iy = 350;
var irot = 0;
var it = 0; // Intro time
var texttime = 0; // Intro text time
var texttimep = 0; // Also Intro text time
var intros = 0.00; // Intro scale back
var fog = 0; // Fog enabler
var pgcoor = [[590, 50], [590, 550]]; // Page coordinates

var icicle = function(x, y, w, h, growth) {
        noStroke();
        pushMatrix();
        translate(x, y);
        scale(w, h);
        switch (growth) {
            case 0:
                //{
                pushMatrix();
                fill(0, 242, 255);
                ellipse(0, 0, 66, 65);
                fill(255, 255, 255);
                ellipse(-4, 0, 62, 60);
                beginShape();
                vertex(-11, -25);
                vertex(-22, -23);
                vertex(-11, -37);
                vertex(-6, -47);
                vertex(0, -37);
                vertex(12, -26);
                endShape(CLOSE);
                fill(0, 0, 0);
                ellipse(5, 9, 5, 5);
                ellipse(-16, 12, 5, 5);
                fill(255, 255, 255);
                ellipse(5.5, 8.5, 2.5, 2.5);
                ellipse(-15.5, 11.5, 2.5, 2.5);
                popMatrix();
                //}
                break;
            case 1:
                // {
                pushMatrix();
                translate(0, 0);
                fill(0, 242, 255);
                ellipse(0, 0, 46, 45); //190, 235
                fill(255, 255, 255);
                ellipse(-2, -2, 42, 40);
                pushMatrix();
                translate(15, 17);
                rotate(-35);
                fill(255, 255, 255);
                ellipse(0, 0, 15, 9);
                fill(0, 242, 255);
                ellipse(-1, 1, 12, 8);
                popMatrix();
                pushMatrix();
                translate(-10, 22);
                rotate(5);
                fill(255, 255, 255);
                ellipse(0, 0, 16, 9);
                fill(0, 242, 255);
                ellipse(-1, 1, 15, 6);
                popMatrix();
                
                fill(0, 242, 255);
                beginShape();
                curveVertex(-1, -41);
                curveVertex(-2, -52);
                curveVertex(4, -60);
                curveVertex(6, -68);
                curveVertex(10, -72);
                curveVertex(14, -75);
                curveVertex(20, -80);
                curveVertex(20, -82);
                curveVertex(29, -89);
                curveVertex(39, -96);
                curveVertex(32, -82);
                curveVertex(31, -70);
                curveVertex(30, -55);
                curveVertex(26, -44);
                curveVertex(14, -34);
                curveVertex(3, -26);
                endShape(CLOSE);
                fill(148, 247, 252);
                
                pushMatrix();
                translate(-215, -215);
                scale(0.75, 0.9);
                beginShape();
                curveVertex(311, 195);
                curveVertex(298, 199);
                curveVertex(291, 192);
                curveVertex(293, 171);
                curveVertex(304, 162);
                curveVertex(311, 157);
                curveVertex(318, 156);
                curveVertex(322, 164);
                curveVertex(323, 176);
                curveVertex(320, 187);
                endShape(CLOSE);
                popMatrix();
    
                fill(255, 255, 255);
                beginShape();
                curveVertex(0, -27);
                curveVertex(4, -14);
                curveVertex(-8, -14);
                curveVertex(-4, -23);
                curveVertex(-7, -32);
                curveVertex(-10, -47);
                curveVertex(-6, -62);
                curveVertex(6, -77);
                curveVertex(20, -88);
                curveVertex(37, -95);
                curveVertex(30, -88);
                curveVertex(26, -82);
                curveVertex(19, -75);
                curveVertex(13, -67);
                curveVertex(6, -54);
                curveVertex(2, -45);
                endShape(CLOSE);
                fill(0, 0, 0);
                ellipse(5, 5, 5, 5);
                ellipse(-10, 8, 5, 5);
                fill(255);
                ellipse(5.5, 4.5, 2.7, 2.7);
                ellipse(-9.7, 7.5, 2.7, 2.7);
                popMatrix();
                //}
                break;
            case 2:
                // {
                pushMatrix();
                translate(-199, -216);
                fill(255, 255, 255);
                translate(20, -10);
                triangle(161, 216, 187, 204, 176, 176);
                fill(0, 242, 255);
                triangle(161, 231, 187, 225, 176, 176);
                ellipse(180, 240, 26, 35);
                ellipse(180, 254, 25, 15);
                ellipse(180, 225, 46, 45);
                fill(255, 255, 255);
                ellipse(178, 223, 42, 40);
    
                pushMatrix();
                translate(80, -50);
                rotate(20);
    
                popMatrix();
    
                pushMatrix();
                translate(190, 255);
                rotate(-35);
                fill(255, 255, 255);
                ellipse(0, 0, 15, 9);
                fill(0, 242, 255);
                ellipse(-1, 1, 12, 8);
                popMatrix();
    
                pushMatrix();
                translate(170, 256);
                rotate(35);
                fill(255, 255, 255);
                ellipse(0, 0, 16, 9);
                fill(0, 242, 255);
                ellipse(1, 0, 12, 7);
                popMatrix();
    
    
                fill(0, 0, 0, 180);
                ellipse(185, 233, 6, 6);
                ellipse(170, 233, 6, 6);
                fill(255);
                ellipse(186, 232, 3, 3);
                ellipse(171, 232, 3, 3);
                popMatrix();
                //}
                break;
            case 3:
                // {    
                pushMatrix();
                translate(-199, -215);
                fill(255, 255, 255);
                translate(20, -10);
                triangle(160, 215, 181, 207, 167, 178);
                fill(0, 242, 255);
                triangle(161, 231, 187, 225, 168, 177);
                fill(255, 255, 255);
                triangle(181, 206, 198, 216, 186, 177);
                fill(0, 242, 255);
                triangle(181, 206, 198, 235, 186, 177);
                ellipse(180, 240, 26, 35);
                ellipse(180, 254, 25, 15);
                ellipse(180, 225, 46, 45);
                fill(255, 255, 255);
                ellipse(178, 223, 42, 40);
    
                pushMatrix();
                translate(80, -50);
                rotate(20);
    
                popMatrix();
    
                pushMatrix();
                translate(190, 255);
                rotate(-35);
                fill(255, 255, 255);
                ellipse(0, 0, 15, 9);
                fill(0, 242, 255);
                ellipse(-1, 1, 12, 8);
                popMatrix();
    
                pushMatrix();
                translate(170, 256);
                rotate(35);
                fill(255, 255, 255);
                ellipse(0, 0, 16, 9);
                fill(0, 242, 255);
                ellipse(1, 0, 12, 7);
                popMatrix();
    
    
                fill(0, 0, 0, 180);
                ellipse(185, 233, 6, 6);
                ellipse(170, 233, 6, 6);
                fill(255);
                ellipse(186, 232, 3, 3);
                ellipse(171, 232, 3, 3);
                popMatrix();
                //}
                break;
            case 4:
                // {
                pushMatrix();
                translate(0, 0);
                    pushMatrix();
                    fill(255, 255, 255);
                    rotate(irot);
                    triangle(21, 0, -21, 0, 0, -77);
                    triangle(-16, 13, 16, -13, -51, -58);
                    triangle(16, 13, -16, -13, 51, -58);
                    triangle(0, -21, 0, 21, -76.95, 3);
                    triangle(0, -21, 0, 21, 76.95, 3);
                    triangle(-13, -17, 13, 17, -46, 61);
                    triangle(13, -17, -13, 17, 46, 61);
                    fill(0, 242, 255);
                    triangle(0, -77, 0, 0, 12, -33);
                    triangle(-26, 15, 0, 0, -46, 61);
                    triangle(28, 15, 0, 0, 77, 3);
                    triangle(-28, -12, 0, 0, -77, 3);
                    triangle(29, -13, 0, 0, 51, -58);
                    triangle(-12, -32, 0, 0, -51, -58);
                    triangle(0, 27, 0, 0, 46, 61);
                    popMatrix();
                    pushMatrix();
                        fill(0, 242, 255);
                        ellipse(2, 0, 26, 35);
                        ellipse(2, -2, 30, 35);
                        ellipse(2, 14, 23, 15);
                        ellipse(2, -15, 46, 45);
                        fill(255, 255, 255);
                        ellipse(0, -17, 42, 40);
                        triangle(0, 9, -11, 0, 11, 0);
                        fill(0, 0, 0);
                        noStroke();
                        arc(-9, -10, 7, 10, 20, 210);
                        arc(7, -10, 7, 10, -20, 150);
                        fill(255, 255, 255);
                        ellipse(-7, -7, 1.5, 1.5);
                        ellipse(6, -7, 1.5, 1.5);
                        fill(148, 247, 252);
                        for (var i = 0; i < 10; i += 2) {
                            ellipse(1.5, 14, 9 + i, 5 + i);
                        }
                    popMatrix();
                popMatrix();
                //}
                break;
        }
        popMatrix();
    };

var transition = function(scenenum){
    if(rotation1 === 0){
        splitter = true;
    }
    if(splitter === true){
        i2 = get(200,0,400,400);
        i1 = get(0,0,200,400);
        move = true;

        splitter = false;
    }

    if(move === true){

        y1 += yVel1;
        y2 += yVel2;
        yVel1 += 0.5;
        yVel2 += 0.5;
        scene = scenenum;
        translate(x1,y1+400);
        rotate (rotation1);
        image(i1,0,-400);
        resetMatrix();
        
        translate(x2+400,y2+400);
        rotate(rotation2);
        image(i2,-200,-400);

        if(rotation1 > -90){
        rotation1 -= 2;

        rotation2 += 2;

        }
        else{
            splitter = false;
            rotation1 = 0;
            i2 = 0;
            i1 = 0;
            x1 = 0;
            y1 = 0;
            x2 = 0;
            y2 = 0;
            rotation1 = 0;
            rotation2 = 0;
            startT = false;
            transScene = 0;
            yVel1 = -5;
            yVel2 = -5;
            Y = 0;
        }
        resetMatrix();
    }
};

    for(var i = 0; i < 255; i ++){
        stroke(0,i,i);
        line(0+i,0,0+i,255);
    }
    buttonImg = get(0,0,255,255);

function button(x,y,width,height,scener,message){
    image(buttonImg,x,y,width,height);
    textSize(20);
    fill(255, 255, 255);
    text(message,x+5,y+25);
    var i = intersect(mouseX,mouseY-Y,mouseX,mouseY-Y,x,y,x+width,y+height);
    if(i){
        newCursor = 'pointer';
    if(click === true){
        transScene = scener;
        startT = true;
        newCursor = '';
    }
    }
    else{
        newCursor = '';
    }
    
}


mouseScrolled = function() {
if(scene === 1 || scene === 2){
Y += mouseScroll*40;
if(mouseScroll <= -1 && Y <= bottom){
Y = bottom;
}
if(mouseScroll <= 1 && Y >= top){
Y = top;
}
}
};
mouseReleased = function(){
moving = false;
click = true;
};
        
members.sort(function(a,b){
    return b.level-a.level;
    
    
});
draw = function() {
    cursor(newCursor);
    //bob lyons work around for moving the entire screen with scrolling
     if (true) {
        var window = (function(what) { return this[what]; })("window");
        var canvas = window.Processing.instances[0].externals.canvas;
        
        canvas.onwheel = function(event){
            event.preventDefault();
    
        };
    }
    

        

    
    
    if(scene === 0){
    for(var i = 0; i < 255; i ++){
        strokeWeight(2);
            var d1 = lerp(0,0,i/255);
            var d2 = lerp(0,255,i/255);
            var d3 = lerp(150,255,i/255);
            stroke(d1,d2,d3);
        line(0,i*1.6,400,i*1.6);
        strokeWeight(1);
    }
    button(150,150,100,40,1,'members');
    button(170,220,60,40,2,'about');
    }
    //members page
    if(scene === 1){
        for(var i = 0; i< 255; i ++){

            var d1 = lerp(0,0,i/255);
            var d2 = lerp(0,255,i/255);
            var d3 = lerp(150,255,i/255);
            stroke(d1,d2,d3);
            strokeWeight(2);
            line(i*1.6,400,i*1.6,0);
        }
        

        
        strokeWeight(1);
        
        pushMatrix();
        translate(0,Y);
        
        for(var i = 0; i < members.length; i ++){
            textSize(20);
            strokeWeight(2);
            stroke(255);

            button(100,60+i*100,200,80,i+3,members[i].name);
            text('level ' +members[i].level,105,115+i*100);
            
        }
            
            
            
            
        button(150,10,80,40,0,'back');
        button(150,3365,80,40,0,'back');
        popMatrix();
        //scroll wheel
        stroke(0, 0, 0);
        fill(171, 171, 171);
        rect(387,0,12,400);
        stroke(97, 97, 97);
        fill(133, 133, 133);
        rect(388,-Y/8.31,10,30);
        line(388,-Y/8.31+5,396,-Y/8.31+5);
        line(389,-Y/8.31+15,395,-Y/8.31+15);
        line(388,-Y/8.31+25,396,-Y/8.31+25);
        
        
    
    var inter = intersect(mouseX,mouseY,mouseX,mouseY,390,-Y/7.16,400,-Y/7.16+30);
    if(inter && mouseIsPressed){
        moving = true;
    }
    if(moving === true && mouseY < 375 && mouseY > 5){
        Y = -mouseY*7.16+15;
    }
    }
    
    
    if(scene === 2){
    for(var i = 0; i < 255; i ++){
        stroke(0,i-50,i-25);
        strokeWeight(2);
        line(0,400-i*1.6,400,400-i*1.6);
    }
    
    pushMatrix();
    translate(0,Y);
    fill(255);
    text('so you wanna here about us huh? well we are the coldest team at primavera and going to be the winners of it for info on people go here: \n\n\n\n                           now:',10,50,380,5000);
    button(150,145,100,40,1,'members');
    button(150,250,100,40,0,'BEGONE!');
    popMatrix();
    
}


var xded = 0;
for(var i = 0; i < members.length; i ++){
    if(scene === i+3){
        if(members[i].level === 1){
            xded = 10;
        }else{xded = 0;}
        Y = 0;
        for(var j = 0; j < 255; j ++){
            strokeWeight(2);
            stroke(0,j,j);
            line(j*1.6,j*1.6,j*1.6,0);
        }
        for(var j = 0; j < 255; j ++){
            strokeWeight(2);
            stroke(0,255-j,255-j);
            line(j*1.6,400,j*1.6,j*1.6);
        }
        
        textSize(30);
        fill(0, 0, 255);
        rect(0,0,50,50);
        icicle(25,27+xded,0.33,0.33,members[i].level);
        fill(0);

        text(members[i].name,150,40);
        text('level: ' + members[i].level,150,120);
        fill(0,255,255);
        text('p̲r̲o̲f̲i̲l̲e̲',150,200);
        if(click === true && mouseX > 150 && mouseY > 180 && mouseX < 230 && mouseY < 215){
            println('https://www.khanacademy.org/profile/'+members[i].kaid +'/');
        }
        fill(0);
        text('projects:',149,241);
        text(members[i].projects,200,250);
        button(150,350,80,40,1,'back');    
        
        
    }
}

    if(startT === true){
        transition(transScene);
        
    }
    click = false;
};
