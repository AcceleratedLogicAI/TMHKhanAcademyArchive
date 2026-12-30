var mobile = !true; //Change to true for mobile
/**
@Presenting - evolv.io

I worked hard (hardly worked) for about 2 weeks (of procrastination) to bring you guys this masterpiece. The gameplay and graphics are good (passable) and definetely (not) better than Pacifica. 

On an unrelated side note, I will not add your name to this program as a bot, so don't even ask. You're either in there already, or not at all. I tried to do that with KhanRoyale, but it just got too chaotic. 

Apparently, Frostine's are very very agressive. I think it has something to do with the fact that someone spilled too much hot sauce on them while they were sleeping. (*cough cough* Vortan). If confronted with a grown Frostine, you should probably run (oh shoot did I just give actual advice?!?) Anyways, have fun battling it out and dying a lot. (more of the latter). 

Oh, and y'all should sub to me

            |
            |
            V

@Subscribe {
    https://www.khanacademy.org/computer-programming/liam-ks-sub-page/6652809926492160
}

@Instructions {
    For y'all that are too lazy to go to the how section
    
    Use the mouse to move around. Press the mouse to speed up. Press space to shoot. You can only damage stages that are your level or lower. Eat food to level up. Try to get as big as possible before you die. Dont let your water run out. Good luck!
    
}

@Judges {
    While this game is finished, I have decided that late on a Friday would be a horrible release time. The official release will be on Monday. This means any and all feedback would be welcome.
}


**/
var keys = {};
var click = false;
var scene = 'load';

size(600,600,1);

var fonts = [
    createFont('Roboto'),createFont('Roboto Bold')
];
textAlign(CENTER,CENTER);
randomSeed(~~random(43,45.99));

var scores = [
    ['williamz54321',7244],  
    ['Ayden Miguel',197483],  
    ['TheDoughSmith',25748],  
    ['TheGenuineGenius',210976],  
    ['Tolle Studios',30324],  
    ['I AM AWESOME!!!!!',34392],
    ['F4stB01',16098],
    ['TheMoneyLord',171229],
    ['The Plague', 99999],
    ['SergioL', 217189],
    ['PanzerSchnitter',93300 ],
    ['Red Monster',160490],
    ['Diver',124000],
    ['Cygnus',379164],
    [':/',271368],
    
].sort(function (a, b) {
  return b[1] - a[1];
});
var highscore =0;

var Name = '';
var names = [
    'Green Ghost','Corin Fist','Liam TCD','Leviathan','Gray Wolf','xacer','mango','JP','JentGent','Cubic Coding','Daniel T','Timothy','Agent X','Mushy Avocado','Phi','Akbaba','Zushah','Isaac Emerald','ScusX','AquA217','KWC','Vortex'];

var ponds = [];

var curLoad = 0;
var imgs = {
    frostineSeed:{
        w:400,
        h:400,
        d:function(){
            var seed = function(x, y, s) {
    pushMatrix();
        translate(x, y);
        scale(s);
        
        //shadow
        noStroke();
        fill(121, 148, 166);
        ellipse(4, 13, 69, 60);
        beginShape();
            vertex(0, -26);
            bezierVertex(0, -24, 29, -19, 36, 2);
        endShape();
        
        //seedling
        fill(195, 218, 235);
        beginShape();
            vertex(-28, 0);
            bezierVertex(-16, -19, -4, -23, 1, -35);
            bezierVertex(1, -19, 26, -15, 30, 0);
            bezierVertex(38, 27, 15, 38, 2, 38);
            bezierVertex(-19, 38, -39, 25, -28, 0);
        endShape();
        
        //eyes
        fill(0, 50);
        ellipse(-11, 24, 6, 6);
        ellipse(11, 21, 6, 6);
        
        fill(255);
        ellipse(11, 20, 3, 3);
        ellipse(-11, 23, 3, 3);
    popMatrix();
};
            seed(175, 185, 4);
        },
    },
    frostineSeedling:{
        w:400,
        h:400,
        d:function(){
            var seedling = function(x, y, s) {
    noStroke();
    pushMatrix();
        translate(x, y);
        scale(s);
        
        //shadow
        fill(121, 148, 166);
        beginShape();
            vertex(34, -58);
            bezierVertex(24, -45, 25, -35, 24, -31);
            bezierVertex(29, -1, 15, -1, 5, 5);
            bezierVertex(-4, 9, -7, 8, -10, 14);
            vertex(-9, 17);
            bezierVertex(-1, 17, 13, 20, 15, 38);
            bezierVertex(14, 47, 14, 53, 1, 61);
            bezierVertex(-11, 63, -15, 62, -23, 54);
            vertex(-11, 20);
            vertex(-14, -5);
            vertex(14, -45);
            vertex(34, -58);
        endShape();
        
        
        //shading
        fill(130, 159, 176);
        beginShape();
            vertex(0, -25);
            bezierVertex(20, -45, 22, -35, 23, -33);
            bezierVertex(28, -1, 18, -3, 7, 4);
            bezierVertex(-5, 12, -7, 5, -5, -9);
            bezierVertex(-8, -25, -25, 5, 0, -25);
        endShape();
        
        fill(195, 218, 235);
        //seedling
        beginShape();
            vertex(-12, 15);
            bezierVertex(-31, -11, -4, -35, -3, -35);
            bezierVertex(11, -48, 12, -48, 34, -59);
            bezierVertex(21, -48, -8, -23, -10, 16);
            bezierVertex(-4, 20, -8, 17, 2, 23);
            bezierVertex(16, 37, 7, 54, -3, 58);
            bezierVertex(-14, 62, -20, 58, -25, 51);
            bezierVertex(-31, 39, -21, 25, -19, 23);
            bezierVertex(-11, 15, -13, 20, -12, 15);
        endShape();
        
        
        pushMatrix();
            fill(195, 218, 235);
            rotate(66);
            ellipse(56, 18, 8, 15);
            
            fill(145, 179, 204);
            ellipse(58, 18, 6, 13);
        popMatrix();
        
        pushMatrix();
            fill(195, 218, 235);
            rotate(92);
            ellipse(66, 18, 8, 15);
            
            fill(145, 179, 204);
            ellipse(67, 18, 5, 12);
        popMatrix();
        
        //eyes
        fill(0, 50);
        ellipse(-18, 49, 5, 5);
        ellipse(-4, 46, 5, 5);
        
        fill(255);
        ellipse(-18, 48, 2, 2);
        ellipse(-4, 45, 2, 2);
    popMatrix();
    
};
            seedling(205, 185, 3);
        }
    },
    frostineSapling:{
        w:400,
        h:400,
        d:function(){
            var sapling = function(x, y, s) {
    noStroke();
    pushMatrix();
        translate(x, y);
        scale(s);
        
        //ears
        fill(195, 216, 232);
        beginShape();
            vertex(-24, 31);
            bezierVertex(-32, -2, -11, 24, -11, 19);
        endShape();
        
        fill(175, 175, 209);
        beginShape();
            vertex(-21, 31);
            bezierVertex(-29, 7, -16, 22, -13, 23);
        endShape();
        
        //ears
        pushMatrix();
            translate(-10, 0);
            scale(-1, 1);
            fill(195, 216, 232);
            beginShape();
                vertex(-24, 31);
                bezierVertex(-32, -2, -11, 24, -11, 19);
            endShape();
            
            fill(175, 175, 209);
            beginShape();
                vertex(-21, 31);
                bezierVertex(-29, 7, -16, 22, -13, 23);
            endShape();
        popMatrix();
        
        
        //shadow
        fill(121, 148, 166);
        beginShape();
            vertex(34, -58);
            bezierVertex(24, -45, 25, -35, 24, -31);
            bezierVertex(29, -1, 15, -1, 5, 5);
            bezierVertex(-4, 9, -7, 8, -10, 14);
            vertex(-9, 17);
            bezierVertex(-1, 17, 13, 20, 15, 38);
            bezierVertex(14, 47, 14, 53, 1, 61);
            bezierVertex(-11, 63, -15, 62, -23, 54);
            vertex(-11, 20);
            vertex(-14, -5);
            vertex(14, -45);
            vertex(34, -58);
        endShape();
        
        
        //shading
        fill(143, 170, 186);
        beginShape();
            vertex(0, -25);
            bezierVertex(20, -45, 22, -35, 23, -33);
            bezierVertex(28, -1, 18, -3, 7, 4);
            bezierVertex(-5, 12, -7, 5, -5, -9);
            bezierVertex(-8, -25, -25, 5, 0, -25);
        endShape();
        
        fill(195, 218, 235);
        //seedling
        beginShape();
            vertex(-12, 15);
            bezierVertex(-31, -11, -4, -35, -3, -35);
            bezierVertex(11, -48, 12, -48, 34, -59);
            bezierVertex(21, -48, -8, -23, -10, 16);
            bezierVertex(-4, 20, -8, 17, 2, 23);
            bezierVertex(16, 37, 7, 54, -3, 58);
            bezierVertex(-14, 62, -20, 58, -25, 51);
            bezierVertex(-31, 39, -21, 25, -19, 23);
            bezierVertex(-11, 15, -13, 20, -12, 15);
        endShape();
        
        noFill();
        strokeWeight(2);
        stroke(78, 97, 133);
        bezier(29, -54, -17, -28, -17, -10, -12, 16);

        bezier(25, -48, 2, -20, -8, -25, -7, 16);

        bezier(23, -38, 8, -20, 5, -25, -10, 16);

        bezier(23, -33, 27, -3, 5, -7, -9, 16);
        
        bezier(30, -54, 19, -41, 25, -36, 23.5, -30);
        
        noStroke();
        
        //feet
        pushMatrix();
            translate(12, 3);
            rotate(80);
            fill(195, 218, 235);
            ellipse(56, 18, 8, 15);
            
            fill(145, 179, 204);
            ellipse(58, 18, 6, 13);
        popMatrix();
        
        pushMatrix();
            fill(195, 218, 235);
            rotate(92);
            ellipse(66, 18, 8, 15);
            
            fill(145, 179, 204);
            ellipse(67, 18, 5, 12);
        popMatrix();
        
        //eyes
        fill(0, 50);
        ellipse(-18, 47, 5, 5);
        ellipse(-4, 46, 5, 5);
        
        fill(255);
        ellipse(-19, 47, 2, 2);
        ellipse(-5, 46, 2, 2);
        
        
    popMatrix();
    
};
            sapling(205, 185, 3);
        },
    },
    frostineTree:{
        w:400,
        h:400,
        d:function(){
            var tree = function(x, y, s) {
    noStroke();
    pushMatrix();
        translate(x, y);
        scale(s);
        
        //ears
        fill(195, 216, 232);
        beginShape();
            vertex(-24, 31);
            bezierVertex(-32, -2, -11, 24, -11, 19);
        endShape();
        
        fill(175, 175, 209);
        beginShape();
            vertex(-21, 31);
            bezierVertex(-29, 7, -16, 22, -13, 23);
        endShape();
        
        //ears
        pushMatrix();
            translate(-10, 0);
            scale(-1, 1);
            fill(195, 216, 232);
            beginShape();
                vertex(-24, 31);
                bezierVertex(-32, -2, -11, 24, -11, 19);
            endShape();
            
            fill(175, 175, 209);
            beginShape();
                vertex(-21, 31);
                bezierVertex(-29, 7, -16, 22, -13, 23);
            endShape();
        popMatrix();
        
        
        //shadow
        fill(121, 148, 166);
        beginShape();
            vertex(34, -58);
            bezierVertex(24, -45, 25, -35, 24, -31);
            bezierVertex(29, -1, 15, -1, 5, 5);
            bezierVertex(-4, 9, -7, 8, -10, 14);
            vertex(-9, 17);
            bezierVertex(-1, 17, 13, 20, 15, 38);
            bezierVertex(14, 47, 14, 53, 1, 61);
            bezierVertex(-11, 63, -15, 62, -23, 54);
            vertex(-11, 20);
            vertex(-14, -5);
            vertex(14, -45);
            vertex(34, -58);
        endShape();
        
        
        //shading
        fill(143, 170, 186);
        beginShape();
            vertex(0, -25);
            bezierVertex(20, -45, 22, -35, 23, -33);
            bezierVertex(28, -1, 18, -3, 7, 4);
            bezierVertex(-5, 12, -7, 5, -5, -9);
            bezierVertex(-8, -25, -25, 5, 0, -25);
        endShape();
        
        fill(195, 218, 235);
        //seedling
        beginShape();
            vertex(-12, 15);
            bezierVertex(-31, -11, -4, -35, -3, -35);
            bezierVertex(11, -48, 12, -48, 34, -59);
            bezierVertex(21, -48, -8, -23, -10, 16);
            bezierVertex(-4, 20, -8, 17, 2, 23);
            bezierVertex(16, 37, 7, 54, -3, 58);
            bezierVertex(-14, 62, -20, 58, -25, 51);
            bezierVertex(-31, 39, -21, 25, -19, 23);
            bezierVertex(-11, 15, -13, 20, -12, 15);
        endShape();
        
        noFill();
        strokeWeight(2);
        stroke(78, 97, 133);
        bezier(29, -54, -17, -28, -17, -10, -12, 16);

        bezier(25, -48, 2, -20, -8, -25, -7, 16);

        bezier(23, -38, 8, -20, 5, -25, -10, 16);

        bezier(23, -33, 27, -3, 5, -7, -9, 16);
        
        bezier(30, -54, 19, -41, 25, -36, 23.5, -30);
        
        noStroke();
        
        pushMatrix();
            translate(8, 7);
            rotate(19);
            //leaf
            //shadow
            fill(121, 148, 166);
            beginShape();
                vertex(34, -58);
                bezierVertex(24, -45, 25, -35, 24, -31);
                bezierVertex(29, -1, 15, -1, 5, 5);
                bezierVertex(-4, 9, -7, 8, -6, 14);
                vertex(-14, 17);
                vertex(-5, 13);
                vertex(-14, -5);
                vertex(14, -45);
                vertex(34, -58);
            endShape();
            
            //shading
            fill(130, 159, 176);
            beginShape();
                vertex(0, -25);
                bezierVertex(20, -45, 22, -35, 23, -33);
                bezierVertex(28, -1, 18, -3, 7, 4);
                bezierVertex(-5, 12, -7, 5, -5, -9);
                bezierVertex(-8, -25, -25, 5, 0, -25);
            endShape();
            
            fill(195, 218, 235);
            beginShape();
                vertex(-12, 15);
                bezierVertex(-31, -11, -4, -35, -3, -35);
                bezierVertex(11, -48, 12, -48, 34, -59);
                bezierVertex(21, -48, -8, -23, -10, 16);
            endShape();
            
            
            noFill();
            strokeWeight(2);
            stroke(78, 97, 133);
            bezier(29, -54, -17, -28, -17, -10, -12, 16);
    
            bezier(25, -48, 2, -20, -8, -25, -7, 16);
    
            bezier(23, -38, 8, -20, 5, -25, -10, 16);
    
            bezier(23, -33, 27, -3, 5, -7, -9, 16);
            
            bezier(30, -54, 19, -41, 25, -36, 23.5, -30);
            
            noStroke();
            
        popMatrix();
        
        pushMatrix();
            translate(-10, -2);
            rotate(-41);
            //leaf
            //shadow
            fill(121, 148, 166);
            beginShape();
                vertex(34, -58);
                bezierVertex(24, -45, 25, -35, 24, -31);
                bezierVertex(29, -1, 15, -1, 5, 5);
                bezierVertex(-4, 9, -7, 8, -6, 14);
                vertex(-14, 17);
                vertex(-5, 13);
                vertex(-14, -5);
                vertex(14, -45);
                vertex(34, -58);
            endShape();
            
            //shading
            fill(130, 159, 176);
            beginShape();
                vertex(0, -25);
                bezierVertex(20, -45, 22, -35, 23, -33);
                bezierVertex(28, -1, 18, -3, 7, 4);
                bezierVertex(-5, 12, -7, 5, -5, -9);
                bezierVertex(-8, -25, -25, 5, 0, -25);
            endShape();
            
            fill(195, 218, 235);
            beginShape();
                vertex(-12, 15);
                bezierVertex(-31, -11, -4, -35, -3, -35);
                bezierVertex(11, -48, 12, -48, 34, -59);
                bezierVertex(21, -48, -8, -23, -10, 16);
            endShape();
            
            
            noFill();
            strokeWeight(2);
            stroke(78, 97, 133);
            bezier(29, -54, -17, -28, -17, -10, -12, 16);
    
            bezier(25, -48, 2, -20, -8, -25, -7, 16);
    
            bezier(23, -38, 8, -20, 5, -25, -10, 16);
    
            bezier(23, -33, 27, -3, 5, -7, -9, 16);
            
            bezier(30, -54, 19, -41, 25, -36, 23.5, -30);
            
            noStroke();
        popMatrix();

        
        //feet
        pushMatrix();
            translate(12, 3);
            rotate(80);
            fill(195, 218, 235);
            ellipse(56, 18, 8, 15);
            
            fill(145, 179, 204);
            ellipse(58, 18, 6, 13);
        popMatrix();
        
        pushMatrix();
            fill(195, 218, 235);
            rotate(92);
            ellipse(66, 18, 8, 15);
            
            fill(145, 179, 204);
            ellipse(67, 18, 5, 12);
        popMatrix();
        
        //eyes
        fill(0, 50);
        ellipse(-17, 47, 5, 5);
        ellipse(-4, 47, 5, 5);
        
        fill(255);
        ellipse(-16, 47, 2, 2);
        ellipse(-3, 47, 2, 2);

        
    popMatrix();
    
};
            tree(205, 200, 2.8);
        },
    },
    frostineUltimate:{
        w:400,
        h:400,
        d:function(){
            var ultimate = function(x, y, s) {
    noStroke();
    
    pushMatrix();
        translate(x, y);
        scale(s);
        
        //wings
        fill(240, 240, 240);
        strokeWeight(0.5);
        stroke(145, 145, 145);
        beginShape();
            vertex(-15, 24);
            bezierVertex(-25, 9, -30, 26, -57, 6);
            bezierVertex(-59, 16, -30, 26, -41, 21);
            bezierVertex(-61, 18, -30, 36, -31, 36);
            bezierVertex(-54, 31, -30, 48, -22, 47);
        endShape();
        
        pushMatrix();
            translate(-10, 0);
            scale(-1, 1);
            beginShape();
                vertex(-15, 24);
                bezierVertex(-25, 9, -30, 26, -57, 6);
                bezierVertex(-59, 16, -30, 26, -41, 21);
                bezierVertex(-61, 18, -30, 36, -31, 36);
                bezierVertex(-54, 31, -30, 48, -22, 47);
            endShape();
        popMatrix();
        
        line(-41, 21, -19, 32);
        line(-31, 36, -19, 42);
        
        line(32, 21, -19, 39);
        line(21, 36, -19, 52);
        

        noStroke();
        
        //ears
        fill(195, 216, 232);
        beginShape();
            vertex(-24, 31);
            bezierVertex(-32, -2, -11, 24, -11, 19);
        endShape();
        
        fill(175, 175, 209);
        beginShape();
            vertex(-21, 31);
            bezierVertex(-29, 7, -16, 22, -13, 23);
        endShape();
        
        //ears
        pushMatrix();
            translate(-10, 0);
            scale(-1, 1);
            fill(195, 216, 232);
            beginShape();
                vertex(-24, 31);
                bezierVertex(-32, -2, -11, 24, -11, 19);
            endShape();
            
            fill(175, 175, 209);
            beginShape();
                vertex(-21, 31);
                bezierVertex(-29, 7, -16, 22, -13, 23);
            endShape();
        popMatrix();
        
        
        //shadow
        fill(121, 148, 166);
        beginShape();
            vertex(34, -58);
            bezierVertex(24, -45, 25, -35, 24, -31);
            bezierVertex(29, -1, 15, -1, 5, 5);
            bezierVertex(-4, 9, -7, 8, -10, 14);
            vertex(-9, 17);
            bezierVertex(-1, 17, 13, 20, 15, 38);
            bezierVertex(14, 47, 14, 53, 1, 61);
            bezierVertex(-11, 63, -15, 62, -23, 54);
            vertex(-11, 20);
            vertex(-14, -5);
            vertex(14, -45);
            vertex(34, -58);
        endShape();
        
        
        //shading
        fill(143, 170, 186);
        beginShape();
            vertex(0, -25);
            bezierVertex(20, -45, 22, -35, 23, -33);
            bezierVertex(28, -1, 18, -3, 7, 4);
            bezierVertex(-5, 12, -7, 5, -5, -9);
            bezierVertex(-8, -25, -25, 5, 0, -25);
        endShape();
        
        fill(195, 218, 235);
        //seedling
        beginShape();
            vertex(-12, 15);
            bezierVertex(-31, -11, -4, -35, -3, -35);
            bezierVertex(11, -48, 12, -48, 34, -59);
            bezierVertex(21, -48, -8, -23, -10, 16);
            bezierVertex(-4, 20, -8, 17, 2, 23);
            bezierVertex(16, 37, 7, 54, -3, 58);
            bezierVertex(-14, 62, -20, 58, -25, 51);
            bezierVertex(-31, 39, -21, 25, -19, 23);
            bezierVertex(-11, 15, -13, 20, -12, 15);
        endShape();
        
        noFill();
        strokeWeight(2);
        stroke(78, 97, 133);
        bezier(29, -54, -17, -28, -17, -10, -12, 16);

        bezier(25, -48, 2, -20, -8, -25, -7, 16);

        bezier(23, -38, 8, -20, 5, -25, -10, 16);

        bezier(23, -33, 27, -3, 5, -7, -9, 16);
        
        bezier(30, -54, 19, -41, 25, -36, 23.5, -30);
        
        noStroke();
        
        //{
        pushMatrix();
            translate(8, 7);
            rotate(19);
            //leaf
            //shadow
            fill(121, 148, 166);
            beginShape();
                vertex(34, -58);
                bezierVertex(24, -45, 25, -35, 24, -31);
                bezierVertex(29, -1, 15, -1, 5, 5);
                bezierVertex(-4, 9, -7, 8, -6, 14);
                vertex(-14, 17);
                vertex(-5, 13);
                vertex(-14, -5);
                vertex(14, -45);
                vertex(34, -58);
            endShape();
            
            //shading
            fill(130, 159, 176);
            beginShape();
                vertex(0, -25);
                bezierVertex(20, -45, 22, -35, 23, -33);
                bezierVertex(28, -1, 18, -3, 7, 4);
                bezierVertex(-5, 12, -7, 5, -5, -9);
                bezierVertex(-8, -25, -25, 5, 0, -25);
            endShape();
            
            fill(195, 218, 235);
            beginShape();
                vertex(-12, 15);
                bezierVertex(-31, -11, -4, -35, -3, -35);
                bezierVertex(11, -48, 12, -48, 34, -59);
                bezierVertex(21, -48, -8, -23, -10, 16);
            endShape();
            
            
            noFill();
            strokeWeight(2);
            stroke(78, 97, 133);
            bezier(29, -54, -17, -28, -17, -10, -12, 16);
    
            bezier(25, -48, 2, -20, -8, -25, -7, 16);
    
            bezier(23, -38, 8, -20, 5, -25, -10, 16);
    
            bezier(23, -33, 27, -3, 5, -7, -9, 16);
            
            bezier(30, -54, 19, -41, 25, -36, 23.5, -30);
            
            noStroke();
            
        popMatrix();
        //}
        
        //{
        pushMatrix();
            translate(-10, -2);
            rotate(-41);
            //leaf
            //shadow
            fill(121, 148, 166);
            beginShape();
                vertex(34, -58);
                bezierVertex(24, -45, 25, -35, 24, -31);
                bezierVertex(29, -1, 15, -1, 5, 5);
                bezierVertex(-4, 9, -7, 8, -6, 14);
                vertex(-14, 17);
                vertex(-5, 13);
                vertex(-14, -5);
                vertex(14, -45);
                vertex(34, -58);
            endShape();
            
            //shading
            fill(130, 159, 176);
            beginShape();
                vertex(0, -25);
                bezierVertex(20, -45, 22, -35, 23, -33);
                bezierVertex(28, -1, 18, -3, 7, 4);
                bezierVertex(-5, 12, -7, 5, -5, -9);
                bezierVertex(-8, -25, -25, 5, 0, -25);
            endShape();
            
            fill(195, 218, 235);
            beginShape();
                vertex(-12, 15);
                bezierVertex(-31, -11, -4, -35, -3, -35);
                bezierVertex(11, -48, 12, -48, 34, -59);
                bezierVertex(21, -48, -8, -23, -10, 16);
            endShape();
            
            
            noFill();
            strokeWeight(2);
            stroke(78, 97, 133);
            bezier(29, -54, -17, -28, -17, -10, -12, 16);
    
            bezier(25, -48, 2, -20, -8, -25, -7, 16);
    
            bezier(23, -38, 8, -20, 5, -25, -10, 16);
    
            bezier(23, -33, 27, -3, 5, -7, -9, 16);
            
            bezier(30, -54, 19, -41, 25, -36, 23.5, -30);
            
            noStroke();
        popMatrix();
        //}
        
        //unicorn horn kinda sotra thing
        
        
        fill(255, 255, 255);
        beginShape();
            vertex(-10, 20);
            bezierVertex(-6, 10, -5, 6, -2, 3);
            bezierVertex(2, 5, -5, 24, -2, 22);
        endShape();
        
        stroke(191, 110, 245);
        strokeWeight(2);
        line(-5, 10, -2, 10);
        line(-6, 13, -2, 14);
        line(-8, 16, -2, 18);
        line(-9, 19, -3, 21);
        
        noFill();
        strokeWeight(0.4);
        stroke(80);
        beginShape();
            vertex(-10, 20);
            bezierVertex(-6, 10, -5, 6, -2, 3);
            bezierVertex(2, 5, -5, 24, -2, 22);
        endShape(CLOSE);
        
        noStroke();
        
        
        //feet
        pushMatrix();
            translate(12, 4);
            rotate(80);
            fill(195, 218, 235);
            ellipse(56, 18, 8, 15);
            
            fill(145, 179, 204);
            ellipse(58, 18, 6, 13);
        popMatrix();
        
        pushMatrix();
            fill(195, 218, 235);
            rotate(92);
            ellipse(63, 14, 8, 15);
            
            fill(145, 179, 204);
            ellipse(64, 14, 5, 12);
        popMatrix();
        
        //eyes
        fill(0, 50);
        ellipse(-18, 47, 5, 5);
        ellipse(-4, 47, 5, 5);
        
        fill(255);
        ellipse(-19, 46, 2, 2);
        ellipse(-5, 46, 2, 2);

    popMatrix();
    
};
            ultimate(205, 200, 2.8);
        },
    },
    backdrop:{
        w:600,
        h:600,
        d:function(){
            for(var i = 0; i < 600; i += 60){
                for(var j = 0; j < 600; j += 60){
                    stroke(220);
                    strokeWeight(2);
                    fill(235);
                    rect(i,j,60,60);
                }
            }   
        }
    },
    berryBush:{
        w:120,
        h:120,
        d:function(){
            pushMatrix();
            translate(-40,-40);
            noStroke();
            fill(37, 156, 89);
            beginShape();
            for(var i = -360; i < 360; i += 45){
                curveVertex(100+cos(i)*50,100+sin(i)*50);
                curveVertex(100+cos(i+15)*60,100+sin(i+15)*60);
                curveVertex(100+cos(i+30)*50,100+sin(i+30)*50);
            }
            endShape(CLOSE);
            fill(200,255,200,20);
            beginShape();
            for(var i = -375; i < 360; i += 45){
                curveVertex(100+cos(i)*35,100+sin(i)*35);
                curveVertex(100+cos(i+15)*42,100+sin(i+15)*42);
                curveVertex(100+cos(i+30)*35,100+sin(i+30)*35);
            }
            endShape(CLOSE);
            beginShape();
            for(var i = -390; i < 360; i += 45){
                curveVertex(100+cos(i)*20,100+sin(i)*20);
                curveVertex(100+cos(i+15)*25,100+sin(i+15)*25);
                curveVertex(100+cos(i+30)*20,100+sin(i+30)*20);
            }
            endShape(CLOSE);
            popMatrix();
        }
    },
    berryBushTransparent:{
        w:120,
        h:120,
        d:function(){
            pushMatrix();
            translate(-40,-40);
            noStroke();
            fill(37, 156, 89,80);
            beginShape();
            for(var i = -360; i < 360; i += 45){
                curveVertex(100+cos(i)*50,100+sin(i)*50);
                curveVertex(100+cos(i+15)*60,100+sin(i+15)*60);
                curveVertex(100+cos(i+30)*50,100+sin(i+30)*50);
            }
            endShape(CLOSE);
            fill(71, 186, 121,40);
            beginShape();
            for(var i = -375; i < 360; i += 45){
                curveVertex(100+cos(i)*35,100+sin(i)*35);
                curveVertex(100+cos(i+15)*42,100+sin(i+15)*42);
                curveVertex(100+cos(i+30)*35,100+sin(i+30)*35);
            }
            endShape(CLOSE);
             fill(64, 189, 118,30);
            beginShape();
            for(var i = -390; i < 360; i += 45){
                curveVertex(100+cos(i)*20,100+sin(i)*20);
                curveVertex(100+cos(i+15)*25,100+sin(i+15)*25);
                curveVertex(100+cos(i+30)*20,100+sin(i+30)*20);
            }
            endShape(CLOSE);
            popMatrix();
        }
    },
    rock:{
        w:200,
        h:200,
        d:function() {
            stroke(130);
            strokeWeight(5);
            fill(150);
            beginShape();
            for(var i = -360; i < 360; i += 72){
                curveVertex(100+cos(i)*50,100+sin(i)*50);
            }
            endShape(CLOSE);
            fill(255,30);
            noStroke();
            beginShape();
            for(var i = -307; i < 360; i += 72){
                curveVertex(114+cos(i)*25,105+sin(i)*25);
            }
            endShape(CLOSE);
        }
    },
    berry:{
        w:60,
        h:60,
        d:function() {
            stroke(207, 0, 0);
            strokeWeight(4);
            fill(224, 0, 0);
            ellipse(30,30,50,50);
            noStroke();
            fill(255,60);
            ellipse(28,28,40,40);
            fill(255,30);
            ellipse(25,25,30,30);   
        }
    },  
    lilypad:{
        w:120,
        h:120,
        d:function(){
            stroke(62, 173, 108);
            strokeWeight(5);
            fill(37, 156, 89);
            arc(60,60,100,100,0,300);
            line(60,60,85,20);
            line(60,60,106,60);   
        }
    },
    mushroom:{
        w:45,
        h:45,
        d:function(){
            noStroke();
            fill(227, 219, 179);
            arc(23,25,40,40,180,360);
            fill(199, 189, 144);
            rect(18,25,10,20);   
        }
    },
    largeMushroom:{
        w:45,
        h:45,
        d:function(){
            noStroke();
            fill(200,0,0);
            arc(23,25,40,40,180,360);
            fill(230, 211, 129);
            rect(16,25,14,20);      
        }
    },  
    pond:{
        w:200,
        h:200,
        d:function(){
            noStroke();
            fill(224, 213, 192);
            ellipse(100,100,200,200);
            fill(0,20);
            for(var i = 0; i < 10; i++){
                ellipse(100,100,i*20,i*20);
            }
            fill(0, 145, 255);
            ellipse(100,100,150,150);
            ellipse(57,100,100,100);
            ellipse(134,86,100,100);
            ellipse(119,132,100,100);
            ellipse(79,125,100,100);   
        }
    },
    bush:{
        w:130,
        h:130,
        d:function(){
            noStroke();
            fill(100,50);
            arc(35,35,50,50,126,328);
            arc(85,85,50,50,-37,132);
            arc(85,40,70,70,213,418);
            arc(40,85,70,70,33,238);
            beginShape();
            vertex(69,103);
            vertex(40,85);
            vertex(21,55);
            vertex(35,35);
            vertex(56,22);
            vertex(85,40);
            vertex(104,70);
            vertex(85,85);
            endShape();   
        }
    },
    bullet:{
        w:50,
        h:20,
        d:function(){
            noStroke();
            fill(140, 166, 184);
            triangle(0,0,0,10,50,5);
            fill(0,30);
            triangle(0,0,0,5,50,5);   
        }
    },
    
};          
var load = function(){
    if(curLoad < Object.keys(imgs).length ){
        background(255,0);
        var img = imgs[Object.keys(imgs)[curLoad]];
        img.d();
        imgs[Object.keys(imgs)[curLoad]] = get(0,0,img.w,img.h);
        background(0,0,0,0);
        curLoad++;
        if(curLoad === Object.keys(imgs).length ){
            scene = 'menu';
        }
    }
    background(0);
    fill(255);
    textFont(fonts[1],35);
    text("Loading...    Please Wait\n"+~~(curLoad / +Object.keys(imgs).length*100)+'%',300,300);
};

var cam = {
    x:0,
    y:0,
    sx:0,
    sy:0,
    toX:random(0,-1800),
    toY:random(0,-1800),
    time:0,
};  
cam.follow =function(obj){
    if(scene === 'play'){
        cam.x = lerp(cam.x,-obj.x+300,0.2);
        cam.y = lerp(cam.y,-obj.y+300,0.2);
    }
    else{
        cam.x = map(cam.time,0,1,cam.sx,cam.toX);
        cam.y = map(cam.time,0,1,cam.sy,cam.toY);
        cam.time += 0.001;
        if(cam.time >= 1){
            cam.time = 0;   
            cam.toX=random(0,-1800);
            cam.toY =random(0,-1800);
            cam.sx = cam.x;
            cam.sy = cam.y;
        }
    }
    cam.x = constrain(cam.x,-1800,0);
    cam.y = constrain(cam.y,-1800,0);
    pushMatrix();
    translate(cam.x,cam.y);
    
};

var trans = {
    x:-1200,
    running:false,
    to:null,
};
trans.run = function(){
    if(trans.running){
        noStroke();
        fill(0,170,0);
        rect(trans.x+600,0,600,600);
        trans.x += 12;
        if(trans.x >= -600 && scene!==trans.to){
            scene = trans.to;   
        }
        if(trans.x >= 0){
            trans.running = false; 
            trans.x = 0;
        }
        
    }
};

var choice = function(array){
    return(array[~~random(0,array.length-0.001)]);
};
var padK = function(num){
    if(num >= 1000){
        return(~~(num/100)/10 + 'K');
    }
    return(num);
    
}; 
var ptorect = function(px,py,x,y,w,h){
    return(px > x&& px < x + w &&py > y &&py < y+h);   
};

var particles = [];
var particle = function(config){
    this.x = config.x;
    this.y = config.y;
    this.xv = config.xv;
    this.yv = config.yv;
    this.clr = config.clr;
    this.fadeSpeed = config.fadeSpeed;
    this.d = config.d;
    this.opacity = config.opacity;
    this.splicing = false;
    this.dist = 0;
};
particle.prototype.draw = function() {
    fill(this.clr,this.opacity);
    ellipse(this.x,this.y,this.d,this.d);
    
    this.x += this.xv;
    this.y += this.yv;
    this.opacity -= this.fadeSpeed;
    
    if(this.opacity < 0){
        this.splicing = true;   
    }
};

var bullets = [];
var Bullet = function(x,y,r,from){
    this.x = x;
    this.y = y;
    this.r = r;
    this.from = from;
    this.distTravelled = 0;
    this.splicing = false;
};
Bullet.prototype.draw = function() {
    pushMatrix();
    translate(this.x,this.y);
    rotate(this.r);
    imageMode(CENTER);
    image(imgs.bullet,0,0);
    imageMode(CORNER);
    popMatrix();
    
    if(this.from === undefined){
        this.splicing = true;   
    }
};
Bullet.prototype.move = function() {
    this.x += cos(this.r)*9;
    this.y += sin(this.r)*9;
    this.distTravelled += 9;
    if(this.distTravelled > 300){
        this.splicing = true;
    }
}; 

var foods = [];
var Food = function(x,y,type,needXp,giveXp){
    this.x = x;
    this.y = y;
    this.type = type;
    this.needXp = needXp;
    this.splicing = false;
    switch(this.type){
        case 'berry': this.clr = color(255,0,0);this.d = 30; this.giveXp=1;break;
        case 'lilypad': this.clr = color(55, 176, 71);this.d = 120;this.giveXp = 8;break;
        case 'mushroom':this.clr = color(227, 219, 179);this.d = 45; this.giveXp = 5;break;
        case 'largeMushroom':this.clr = color(200,0,0);this.d = 60; this.giveXp = 10;this.needXp = 1250;break;
    }
    this.r = random(0,360);
    this.time = random(0,-360);
};
Food.prototype.draw = function() {
    this.x = constrain(this.x,0,2400);
    this.y = constrain(this.y,0,2400);
    pushMatrix();
    translate(this.x,this.y);
    if(this.type=== 'lilypad'){
        rotate(this.r);
    }
    scale(1+cos(this.time*3)/10);
    imageMode(CENTER);
    image(imgs[this.type],0,0,this.d,this.d);
    imageMode(CORNER);
    popMatrix();
    this.time ++;
    if(this.time > 2000){
        this.splicing = true;   
    }
    this.targeted = false;
    
};

var Player = function(x,y){
    this.x = x;
    this.y = y;

    this.name = '';
    
    this.d = 50;
    
    this.stage = 1;
    this.speed = 3;
    this.drag = 0;
    
    this.startXp = 0;
    this.xp = 0;
    this.needXp = 50;
    
    this.water = 100;
    this.targeted = false;
    
    this.health = 100;
    this.attackTime = 0;
    this.type = 'player';
    this.Image = get();
};
Player.prototype.draw = function() {
    switch(this.stage){
        case 1:
            this.img = 'frostineSeed';
        break;
        case 2:
            this.img = 'frostineSeedling';
        break;
        case 3:
            this.img = 'frostineSapling';
        break;
        case 4:
            this.img = 'frostineTree';
        break;
        case 5:
            this.img = 'frostineUltimate';
        break;
    }
    this.targeted = false;
    if(scene=== 'play'){
    this.a = atan2(mouseY - (cam.y + this.y),mouseX-(cam.x+this.x));
    }
    imageMode(CENTER);
    pushMatrix();
    translate(this.x,this.y);
    rotate(this.a-90);
    image(imgs[this.img],0,0,100,100);
    popMatrix();
    imageMode(CORNER);
    noStroke();
    if(this.water < 10){
        fill(0, 145, 255);
        ellipse(this.x,this.y-50,15+cos(frameCount*4)*3,15+cos(frameCount*4)*3);
    }
    if(this.health < 100){
        fill(0,50);
        rect(this.x-20,this.y - 40,40,10);
        fill(0,255,0);
        rect(this.x-20,this.y-40,this.health*0.4,10);
        this.health += 0.05;
    }
    if(this.xp >= this.needXp&&this.stage < 5){
        this.levelUp();   
    }
    this.water -= 0.005;
    this.targeted = false;
    fill(0);
    textFont(fonts[0],20);
    text(this.name,this.x,this.y-50);
};
Player.prototype.move = function(){
    if(scene === 'play'){
    this.x += cos(this.a)*(this.speed - this.drag);
    this.y += sin(this.a)*(this.speed - this.drag);
    this.drag = 0;
    this.x = constrain(this.x,30,2370);
    this.y = constrain(this.y,30,2370);
    if(mouseIsPressed){
        this.drag -= 1; 
        this.water -= 0.005;
    }
    }
    
};  
Player.prototype.levelUp = function() {
    if(!trans.running&&this.stage < 5){
        this.startXp = this.xp;
        this.needXp *= 5;
        this.stage ++;
    }
};
Player.prototype.circColl = function(obj){
    var distance  = dist(this.x,this.y,obj.x,obj.y);
    if(distance <= 20 + obj.d/2){
        var a = atan2(this.y - obj.y,this.x-obj.x);
        var s = (obj.d/2 + 20)-distance;
        this.x += cos(a)*s/2;
        this.y += sin(a)*s/2;
        obj.x -= cos(a)*s/2;
        obj.y -= sin(a)*s/2;
    }
};
Player.prototype.frozen = function() {
    //Do you wanna build a snowman?
    if(this.freezeTime > 0){
    this.drag +=2;
    fill(0,50);
    noStroke();
    for(var i = 0; i < 360; i += 90){
        pushMatrix();
        translate(this.x,this.y);
        rotate(frameCount*2);
        ellipse(cos(i)*25,sin(i)*25,15,15);
        popMatrix();
    }
    this.freezeTime --;
    }
};
Player.prototype.attack = function(){
    if(keys[32]&&this.attackTime <= 0||mobile &&this.attackTime <= 0){
        bullets.push(new Bullet(this.x,this.y,this.a,this));
        this.attackTime = 50;
    }
    this.attackTime --;
};  
var p = new Player(300,300);

var players = [p];
var Enemy = function(x,y,stage,xp){
    this.x = x;
    this.y = y;
    this.d = 50;
    this.a = 0;
    
    this.name = choice(names);
    
    this.stage =stage;
    this.speed = 3;
    this.drag = 0;
    
    this.startXp = xp;
    this.xp = xp+random(0,xp/2);
    this.needXp = max(xp * 5,50);
    
    this.water = 100;
    this.health = 100;
    this.type = 'player';
    
    this.attackTime = 0;
    this.targeted = false;
    this.splicing = false;
    this.toTarg = true;
    this.freezeTime = 0;
    

};
Enemy.prototype.pickTarget = function(){
    
    if(this.water < 10){
        this.ptarg = this.target;
        this.target = void 0;
        var closest = Infinity;
        var tempTarg = void 0;
        for(var i = 0; i < ponds.length; i ++){
            var d = dist(ponds[i].x,ponds[i].y,this.x,this.y);
            if(d < closest){
                closest = d;
                tempTarg = ponds[i];
            }
            this.target = tempTarg;
        }   
    }
    else if(this.toTarg){
        this.ptarg = this.target;
        this.target = void 0;
        var closest = Infinity;
        var tempTarg = void 0;
        for(var i = 0; i < players.length; i ++){
            if(players[i]!== this&&players[i].stage <= this.stage&&!this.targeted&&!players[i].targeted){
                var d = dist(this.x,this.y,players[i].x,players[i].y);
                if(d < closest){
                    closest = d;
                    tempTarg = players[i];
                }
            }
        }
        if(closest <300){
            if(closest > 50){
                this.target = tempTarg;
                this.target.targeted = true;
            }
            else{
                this.toTarg = false; 
                this.target = {
                    x:constrain(this.x + random(-150,150),50,2350),
                    y:constrain(this.y + random(-150,150),50,2350)
                };
            }
        }
        else {
            var closest = Infinity;
            var temptarg = void 0;
            for(var i = 0; i < foods.length; i ++){
                if(!foods[i].targeted){
                    var d = dist(this.x,this.y,foods[i].x,foods[i].y);
                    if(d < closest){
                        closest = d;
                        temptarg = foods[i];
                    }   
                }
            }   
            this.target = temptarg;
            if(this.target){
                this.target.targeted = true;
            }
        }
    
    }
    else if(!this.toTarg){
        if(dist(this.x,this.y,this.target.x,this.target.y) < 10){
            this.toTarg = true;   
        }
    }
};
Enemy.prototype.attack = function(){
    if(this.toTarg && this.target.type === 'player'&&this.attackTime <= 0&&this.freezeTime <= 0){
        bullets.push(new Bullet(this.x,this.y,this.a,this));
        this.attackTime = 50;
    }
    this.attackTime --;
};
Enemy.prototype.frozen = function() {
    //Do you wanna build a snowman?
    if(this.freezeTime > 0){
    this.drag +=2;
    fill(0,50);
    noStroke();
    for(var i = 0; i < 360; i += 90){
        pushMatrix();
        translate(this.x,this.y);
        rotate(frameCount*2);
        ellipse(cos(i)*25,sin(i)*25,15,15);
        popMatrix();
    }
    this.freezeTime --;
    }
};
Enemy.prototype.draw = function() {
    switch(this.stage){
        case 1:
            this.img = 'frostineSeed';
        break;
        case 2:
            this.img = 'frostineSeedling';
        break;
        case 3:
            this.img = 'frostineSapling';
        break;
        case 4:
            this.img = 'frostineTree';
        break;
        case 5:
            this.img = 'frostineUltimate';
        break;
    }
    this.pickTarget();
    this.a = atan2(this.target.y - this.y,this.target.x - this.x);
    imageMode(CENTER);
    pushMatrix();
    translate(this.x,this.y);
    rotate(this.a-90);
    image(imgs[this.img],0,0,100,100);
    popMatrix();
    imageMode(CORNER);
    if(this.water < 10){
        noStroke();
        fill(0, 145, 255);
        ellipse(this.x,this.y-50,15+cos(frameCount*4)*3,15+cos(frameCount*4)*3);
    }
    if(this.health < 100){
        noStroke();
        fill(0,50);
        rect(this.x-20,this.y - 40,40,10);
        fill(0,255,0);
        rect(this.x-20,this.y-40,this.health*0.4,10);
        this.health += 0.05;
    }
    if(this.xp >= this.needXp){
        this.levelUp();   
    }
    this.water -= 0.005;
    
    fill(0);
    textFont(fonts[0],20);
    text(this.name,this.x,this.y-50);
};
Enemy.prototype.move = function() {
    if(this.targeted){
        this.drag -= 1;
        this.water -= 0.005;
        this.targeted = false;
    }
    this.x += cos(this.a)*(this.speed - this.drag);
    this.y += sin(this.a)*(this.speed - this.drag);
    this.drag = 0;
    this.x = constrain(this.x,30,2370);
    this.y = constrain(this.y,30,2370);
    
};
Enemy.prototype.levelUp = function() {
    if(this.stage < 5){
        this.startXp = this.xp;
        this.needXp *= 5;
        this.stage ++;
    }
};
Enemy.prototype.circColl = function(obj){
    var distance  = dist(this.x,this.y,obj.x,obj.y);
    if(distance <= 20 + obj.d/2){
        var a = atan2(this.y - obj.y,this.x-obj.x);
        var s = (obj.d/2 + 20)-distance;
        this.x += cos(a)*s/2;
        this.y += sin(a)*s/2;
        obj.x -= cos(a)*s/2;
        obj.y -= sin(a)*s/2;
    }
};

var obstacles = [];
var Rock = function(x,y,d){
    this.x = x;
    this.y = y;
    this.d = d;
    this.splicing = false;
    this.time = 0;
};
Rock.prototype.draw = function() {
    imageMode(CENTER);
    image(imgs.rock,this.x,this.y,this.d+50,this.d+50);
    imageMode(CORNER);
    this.time++;
};

var bushes = [];
var BerryBush = function(x,y,d){
    this.x = x;
    this.y = y;
    this.d = d;
    this.time = ~~random(0,500);
    foods.push(new Food(random(this.x-this.d/2,this.x+this.d/2),random(this.y-this.d/2,this.y+this.d/2),'berry',0));  
};
BerryBush.prototype.draw = function() {
    imageMode(CENTER);
    if(dist(this.x,this.y,p.x,p.y) > this.d/1.5){
        image(imgs.berryBush,this.x,this.y,this.d,this.d);
    }
    else{
        image(imgs.berryBushTransparent,this.x,this.y,this.d,this.d);
    }
    imageMode(CORNER);
    if(this.time%200 === 0){
        foods.push(new Food(random(this.x-this.d/2,this.x+this.d/2),random(this.y-this.d/2,this.y+this.d/2),'berry',0));    }
    this.time++;
};

var Bush = function(x,y,type){
    this.x = x;
    this.y = y;
    this.d = 150;
    this.type = type;
    this.time = ~~random(0,500);
    this.need = 1250;
    if(this.type === 'mushroom'){
        this.need = 50;   
    }
    foods.push(new Food(this.x+random(-30,30),this.y+random(-30,30),this.type,50));
};
Bush.prototype.draw = function() {
    imageMode(CENTER);
    image(imgs.bush,this.x,this.y,this.d,this.d);
    imageMode(CORNER);
    
    if(this.time%200 === 0){
        foods.push(new Food(this.x+random(-30,30),this.y+random(-30,30),this.type,this.need));    
    }
    this.time++;
};
for(var i = 0;i < 20; i  ++){
    bushes.push(new BerryBush(random(0,2400),random(0,2400),choice([150,175])));
    bushes.push(new Bush(random(0,2400),random(0,2400),choice(['mushroom','largeMushroom'])));
}   

var Pond = function(x,y){
    this.x = x;
    this.y = y;
    this.time = 990;
    this.r = random(0,360);
    this.d = 600;
    for(var i = 0; i < random(0,2); i ++){
        var r = random(0,360);
        var d = random(0,100);
        bushes.push(new BerryBush(this.x + cos(r)*d, this.y + sin(r)*d,choice([150,175])));
    }
    
    for(var i = 0; i < random(0,2); i ++){
        var r = random(0,360);
        var d = random(0,100);
        obstacles.push(new Rock(this.x + cos(r)*d, this.y + sin(r)*d,choice([150,175])));
    }
};
Pond.prototype.draw = function() {
    pushMatrix();
    imageMode(CENTER);
    translate(this.x,this.y);
    rotate(this.r);
    image(imgs.pond,0,0,this.d,this.d);
    imageMode(CORNER);
    popMatrix();
    if(this.time%400 === 0){
        foods.push(new Food(random(this.x-this.d/2,this.x+this.d/2),random(this.y-this.d/2,this.y+this.d/2),'lilypad',250));
        }
    this.time++;
    
};
for(var i = 0; i < 3; i ++){
    ponds.push(new Pond(random(0,2400),random(0,2400)));   
}

var txt = function(txt,x,y,sz){
    fill(3, 168, 3);
    textFont(fonts[1],sz);
    for(var i = 0; i < 360; i +=30){
        text(txt,x+cos(i)*sz/20,y+sin(i)*sz/20);   
    }
    fill(255);
    text(txt,x,y);  
};
function TextBox(x,y,w,h){
    this.txt = "";
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.Input = false;
}
TextBox.prototype.draw = function(){
    rectMode(CENTER);
    strokeWeight(3);
    stroke(0,170,0);
    
    
    fill(255);
    rect(this.x,this.y,this.w,this.h,3);
    
    
    textSize(this.w/10);
    if(this.txt.length<=0){
         fill(199, 199, 199);
        text("Enter Name",this.x,this.y);         
    }
    else{
        fill(82, 82, 82);
        text(this.txt,this.x,this.y);        
    }
    
    if(this.Input){
        noStroke();
        fill(102, 102, 102,100+cos(frameCount*10)*200);
        rect(this.x+textWidth(this.txt)/2,this.y,1,this.h-5);
    }
    noStroke();
    rectMode(CORNER);
};
TextBox.prototype.update = function(){
    this.draw();
    if(ptorect(mouseX,mouseY,this.x-this.w/2,this.y-this.h/2,this.w,this.h) ){
        cursor(TEXT);
        if(click){
            this.Input = true;
        }
    }
    else if(click){
        this.Input = false;
    }
    
    if(this.txt.length>0){p.name = this.txt;}
    else{
        p.name = "Unknown";
    }
    
};
var TextBox = new TextBox(width/2,250,width/2,height/15);

var Btn = function(txt,x,y){
    this.x = x;
    this.y = y;
    this.txt = txt;
    this.to = txt.toLowerCase();
    this.w = 0;
    this.h = 0;
};
Btn.prototype.draw = function() {
    noStroke();
    rectMode(CENTER);
    fill(0,170,0);
    rect(this.x,this.y,300,50);
    fill(0,30);
    rect(this.x,this.y,this.w,this.h);
    fill(255);
    textFont(fonts[1],40);
    fill(255);
    text(this.txt,this.x,this.y);
    
    rectMode(CORNER);
};
Btn.prototype.update = function() {
    if(ptorect(mouseX,mouseY,this.x-150,this.y-25,300,50)){
        cursor('pointer');   
        this.w = lerp(this.w,300,0.2);
        this.h = lerp(this.h,50,0.2);
        if(click&&!trans.running){
            trans.running = true;
            trans.to = this.to;  
            trans.x = -1200;
            p.xp = 0;
            p.health = 100;
            p.stage = 1;
            p.xp = 0;
            p.needXp = 50;
        }
    }
    else{
        this.w/=1.2;
        this.h/=1.2;
    }
};
Btn.prototype.run = function(){
    this.draw();
    this.update();
};
var btns = {
    play:new Btn('Play',300,325),
    play2:new Btn('Play',300,475),
    how:new Btn('How',300,400),
    lead:new Btn('Lead',300,475),
    credit:new Btn('Credit',300,550),
    menu:new Btn('Menu',300,550),
};

var backdrop = function(){
    background(0);
    for(var i = 0; i < 2400;i+=600){
        for(var j = 0; j <2400;j+=600){
            image(imgs.backdrop,i,j,600,600);
        }
    }
};
var displays = function(){
    noStroke();
    fill(0,70);
    rect(30,550,540,25);
    rect(200,520,200,25);
    rect(20,20,190,140,5);
    rect(440,20,140,140,5);
    rect(30,400,100,100,10);
    fill(255);
    textFont(fonts[1],22);
    text('ATTACK',80,440);
    textSize(15);
    text('[Press Space]',80,460);
    fill(0,35);
    rect(30,500,100,min(-p.attackTime*2,0));
    fill(255, 200, 0);
    
    if(p.stage === 5){
        rect(30,550,540,25);
    }
    else{
        rect(30,550,map(p.xp,p.startXp,p.needXp,0,540),25);   
    }
    fill(0, 119, 255);
    rect(200,520,p.water*2,25);
    for(var i = 0; i < ponds.length; i ++){
        ellipse(map(ponds[i].x,0,2400,440,580),map(ponds[i].y,0,2400,20,160),15,15);    
    }
    fill(37, 156, 89);
    for(var i = 0; i < bushes.length; i++){
        if(bushes[i].type === 'mushroom'){
            fill(199, 189, 144);
        }
        else if(bushes[i].type === 'largeMushroom'){
            fill(200,0,0);
        }
        else{
            fill(37, 156, 89);
        }
        ellipse(map(bushes[i].x,0,2400,440,580),map(bushes[i].y,0,2400,20,160),4,4);
    }
    textFont(fonts[0],20);
    if(p.stage < 5){
    fill(255);
    text(~~p.xp+'/'+p.needXp,300,562);
    }
    else{
        fill(255);
        text('MAX - '+~~p.xp,300,562);
    }   
    text('Water',300,532);
    ellipse(map(p.x,0,2400,440,580),map(p.y,0,2400,20,160),5,5);
    text('Leaders',80,40);
    players.sort(function (a, b) {
  return b.xp - a.xp;
});
    textAlign(LEFT,CENTER);
    for(var i = 0; i < 5; i ++){
        textFont(fonts[0],15);
        if(players[i] === p){
            textFont(fonts[1],15);   
        }
        text((i+1)+') '+players[i].name+' - '+padK(players[i].xp),30,60+i*15);
    }
    if(p.xp < players[4].xp){
        textFont(fonts[1],15);
        text((players.indexOf(p)+1)+') '+p.name +' - '+padK(~~p.xp),30,135);   
    }
    
    textAlign(CENTER, CENTER);
    
}; 

var play = function(){
    cam.follow(p);
    backdrop();
    while(players.length < 20){
        var xps= [0,50,250,1250,6250];
        var rand = ~~random(1,5.99);
        players.push(new Enemy(random(0,2400),random(0,2400),rand,xps[rand-1]));   
    }
    while(obstacles.length < 20){
        obstacles.push(new Rock(random(0,2400),random(0,2400),choice([150,175])));   
    }
    for(var i = 0; i < ponds.length;i ++){
        ponds[i].draw();   
        for(var j = 0; j <players.length; j ++){
            if(dist(players[j].x,players[j].y,ponds[i].x,ponds[i].y)< 290){
                if(players[j].water < 100){
                    players[j].water += 0.1;
                }
                players[j].drag += 2;
                if(frameCount%30 === 0){
                    particles.push(new particle({
                        x:players[j].x,
                        y:players[j].y,
                        xv:random(-0.2,0.2),
                        yv:random(-0.2,-0.2),
                        fadeSpeed:1.8,
                        clr:color(0, 13, 255),
                        d:15,
                        opacity:100
                    }));   
                }
            }
        }
    }
    for(var i = 0; i < players.length; i ++){
        players[i].draw();
        players[i].move();
        players[i].attack();
        players[i].frozen();
        if(players[i].water < 0){
            players[i].health = 0;    
        }
    }  
    for(var i = 0; i < players.length; i ++){
        if(players[i].splicing&&players[i]!== p){
            players.splice(i,1);   
        }
    }
    for(var i = 0; i < bullets.length; i ++){
        bullets[i].draw();
        bullets[i].move();
        var f = bullets[i].from;
        for(var j = 0; j < players.length; j ++){

            if(f!==players[j]&&f!== undefined&&!trans.running){
                if(dist(bullets[i].x,bullets[i].y,players[j].x,players[j].y) < 45){
                    
                    bullets[i].splicing = true; 
                    if(f.stage >= players[j].stage){
                        players[j].health -= 10;
                        if(players[j].health <= 0){
                            f.xp += ~~players[j].xp/2;
                            players[j].splicing = true;
                        }
                    }
                    else{
                        players[j].freezeTime = 75;   
                    }
                }
            }
        }
    }
    for(var i = 0; i < bullets.length; i ++){
        if(bullets[i].splicing){
            particles.push(new particle({
                x:bullets[i].x,
                y:bullets[i].y,
                xv:0,
                yv:0,
                fadeSpeed:1.8,
                clr:color(140, 166, 184),
                d:15,
                opacity:100
            }));
            bullets.splice(i,1);
        }   
    }
    for(var i = 0; i < foods.length; i++){
        foods[i].draw();
        for(var j = 0; j < players.length; j ++){
            if(dist(foods[i].x,foods[i].y,players[j].x,players[j].y) <= foods[i].d + 30){
                if(players[j].xp >= foods[i].needXp){
                players[j].xp += foods[i].giveXp*players[j].stage;
                foods[i].splicing = true;
                }
                else{
                    players[j].circColl(foods[i]);   
                }
            }
        }
    }
    for(var i = 0; i < foods.length; i++){
        if(foods[i].splicing){
            
            particles.push(new particle({
                x:foods[i].x,
                y:foods[i].y,
                xv:random(-0.2,0.2),
                yv:random(-0.2,-0.2),
                fadeSpeed:1.8,
                clr:foods[i].clr,
                d:15,
                opacity:100
            })); 
            foods.splice(i,1);  
        }
    }
    for(var i = 0; i < obstacles.length; i ++){
        obstacles[i].draw();   
        for(var j = 0; j < players.length; j ++){
            players[j].circColl(obstacles[i]);   
        }
        for(var j = 0; j < obstacles.length; j ++){
            if(obstacles[j]!== obstacles[i]&&dist(obstacles[i].x,obstacles[i].y,obstacles[j].x,obstacles[j].y) <= 100){
                obstacles[j].splicing = true;  
                obstacles[i].splicing = true;
            }
        }
    }
    for(var i = 0; i < obstacles.length; i ++){
        if(obstacles[i].splicing){
            if(obstacles[i].time > 10){
                for(var j = 0; j < ~~random(3,6); j ++){
                    var rand = random(0,360);
                    var o = obstacles[i];
                    if(random(0,100) < 50){
                    foods.push(new Food(o.x+cos(rand)*random(0,o.d/3),o.y+sin(rand)*random(0,o.d/3),'berry',0));
                    }
                    else{
                        foods.push(new Food(o.x+cos(rand)*random(0,o.d/3),o.y+sin(rand)*random(0,o.d/3),'mushroom',50));
                    }
                }
            }
            obstacles.splice(i,1);
        }
    }
    for(var i = 0; i < particles.length; i ++){
        particles[i].draw();
    }
    for(var i = 0; i < particles.length; i ++){
        if(particles[i].splicing){
            particles.splice(i,1);   
        }
    }
    for(var i = 0;i < bushes.length; i ++){
        bushes[i].draw();   
    }
    
    if(p.health <= 0&&scene === 'play'){
        trans.running = true;
        trans.to = 'dead';
        trans.x = -1200;
        p.x = random(0,2400);
        p.y = random(0,2400);
        cam.x = 0;
        cam.y = 0;
        cam.sx = 0;
        cam.sy = 0;
        p.health = 100;
        p.splicing = false;
        p.startXp = 0;
        p.needXp =50;
        p.water = 100;
        p.stage = 1;
        p.Image = get(150,150,300,300);
    
    }
    popMatrix();
    if(scene === 'play'){
        displays();
    }
};
var menu = function(){
    play();
    pushMatrix();
    if(scene=== trans.to){
        translate(trans.x,0);
    }
    txt('evolv.io',300,151,115);
    fill(0,170,0,50);
    rect(100,200,400,600);
    fill(0,170,0);
    rect(100,200,400,5,10);
    TextBox.update();
    btns.play.run();
    btns.how.run();
    btns.lead.run();
    btns.credit.run();
    popMatrix();
};
var how = function(){
    play();
    pushMatrix();
    if(scene=== trans.to){
        translate(trans.x,0);
    }
    txt('How',300,151,115);
    fill(0,170,0,50);
    rect(100,200,400,600);
    fill(0,170,0);
    rect(100,200,400,5,10);
    txt('Use the mouse to move around.\nPress the mouse to speed up. Press\nspace to shoot. You can only damage\nstages that are your level or lower.\nEat food to level up. Try to get as big\nas possible before you die. Dont let\nyour water run out. Good luck!',300,350,20);
    btns.menu.run();
    popMatrix();
};
var lead = function(){
    play();
    pushMatrix();
    if(scene=== trans.to){
        translate(trans.x,0);
    }
    txt('Leaders',300,151,115);
    fill(0,170,0,50);
    rect(100,200,400,600);
    fill(0,170,0);
    rect(100,200,400,5,10);
    for(var i = 0; i < 5; i ++){
        txt((i+1)+') '+scores[i][0]+' - '+scores[i][1],300,300+i*35,30);
    }
    
    btns.menu.run();
    popMatrix();
};
var credits = function(){
    play();
    pushMatrix();
    if(scene=== trans.to){
        translate(trans.x,0);
    }
    txt('Credits',300,151,115);
    fill(0,170,0,50);
    rect(100,200,400,600);
    fill(0,170,0);
    rect(100,200,400,5,10);
    txt('Credit to NitOwl for the awesome avatars.\n\nCredit to OOPS Studios for the loading.\n\nCredit to Corin Fist for the type text box.\n\nCredit to Team Frostine for support.',300,350,20);
    btns.menu.run(); 
    popMatrix();
};
var dead = function() {
    play();
    pushMatrix();
    if(scene=== trans.to){
        translate(trans.x,0);
    }
    txt('You Dead',300,151,115);
    fill(0,170,0,50);
    rect(100,200,400,600);
    fill(0,170,0);
    rect(100,200,400,5,10); 
    textAlign(LEFT,TOP);
    if(p.xp > highscore){
        highscore = p.xp;   
    }
    txt('Your Score - '+~~p.xp,20,20,30);
    textAlign(RIGHT,TOP);
    txt('High Score - '+~~highscore,580,20,30);
    textAlign(CENTER,CENTER);
    image(p.Image,200,225,200,200);
    btns.menu.run();
    btns.play2.run();
    
    popMatrix();
};

draw = function() {
    cursor('default');
    switch(scene){
        case 'load':
            load();
        break;
        case 'play':
            play();
        break;
        case 'menu':
            menu();
        break;
        case 'how':
            how();
        break;
        case 'lead':
            lead();
        break;
        case 'credit':
            credits();
        break;
        case 'dead':
            dead();
        break;
    }
    click = false;
    trans.run();
    
};

keyPressed = function(){
    keys[keyCode] = true;
    if (keyCode !== 8 && keyCode !== 16 && keyCode !== 10 && textWidth(TextBox.txt) < TextBox.w-5 &&  TextBox.Input === true) {
        TextBox.txt += key.toString(TextBox.txt);
    }
    if ( TextBox.Input === true && keyCode === 8 &&  TextBox.Input === true) {
        TextBox.txt = TextBox.txt.substr(0,TextBox.txt.length - 1);
    }
};
keyReleased = function(){
    keys[keyCode] = false;
};

mouseClicked = function(){
    click = true;  
};



