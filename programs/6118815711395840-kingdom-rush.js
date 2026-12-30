var delag = false;
/**september 10 - 4:47 - 2018*//*

Its finally finished, my biggest, best game ever! =D better then
tank attack, and survivalist COMBINED!

with 7500+ lines of code, 12 different levels, 20 different
towers, 3 epic boss fights, and BAISINS galore, I hope you enjoy
defending the kingdom of Lineara!

To battle!

based off of kingdom rush by ironhide studios.

yey 300 votes

\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/
{
 
I put this in here, because its too hard to explain in game.
to control your soldiers from a barrack tower, first click the tower to open it's gui. then, click on the blue dot above the upgrade symbol. tehn, click anywhere within that tower's range, and your troops will rally around that point. remember, if your having trouble beating a level, rally your barracks to a strategic point.
 
}IMPORTANT! how to rally your barrack troops
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
IMPROTANT! each level you advance, you can upgrade your towers more and more
*//**MAY TAKE A WHILE TO LOAD*/
//if the graphics are funky restart the program.
//paste your savecode below
var saveCode = [];
//note: the tree sheep are intentional. =P
/**STRATEGY GUIDE for more info and tips, look below*//*

    1. place your towers in bottlenecks, where the most enemies congregate.
    2. barracks are sometimes not enough to defeat enemies, and ranged towers sometimes can't keep up with the constant flow. try providing backup to your barracks with archer, magic, and bombard towers to get maximum damage.
    3. if you find your arrows are missing some of the enemies, try using more magic, they shoot homing projectiles that never miss.
    4. only use bombard towers in places where there are large amounts of enemies, never count on them to hold back foes without any backup, especially if the enemies are largely scattered.
    5. there are some enemies that spawn or resserect other enemies. to deal with these, try putting good towers near the very front of the path, to take those enemies out early.
    6. here are some example setups that work really well
        
        -a lot of good archer towers, 2-3 barracks, and 1-2 bombards.
        -all of the towers set as maxed out magic towers
        -all of the towers et as maxed out archers
    7. upgrading currently built towers is more ffective than building new towers. sometimes its better to have 2 maxed out towers at the beginning of a level, then a bunch of lvl 1 towers.
    8.to defeat bosses, make sure the path the boss takes has all maxed out towers, so the fire is all on them.
    9. please please please don't say the barracks dont work, you have to rally the troops where you want them to go... instructions for that are above the strategy guide.
    10. don't get discouraged if you lose a level. it took me 5 or 6 tries to beat all of the last 3 levels, and I made this game! harpoon towers, missle silos, and death reapers work really well, just saying...
    11. if you can't seem to beat a level, ask me for more tips. I have plenty to give.
    
    *//** If you have any tips please tell me and I'll add them*//*
    
    ENEMY GUIDE 
    (what towers work best to destroy all of your hated foes)
    
    goblins - archer towers work the best for these buggers. try a good mix of archers, barracks and bombards. magic isn't too good on the forest levels.
    
    spiders - archers are okay, but they'll often miss these enemies. I think magic works better on these guys, but a barracks/bombard combo works pretty good too.
    
    savages - archers and magic both work pretty good with these guys. 
    
    enzolins - the harpoon towers are really effective with these guys, as are maxed out bombards. magic is alright, but not as good as the others. death reaper barracks are good for the crowd control.

    BOSSES:
    
    goB-t3Ch - this annoying guy will probably stump you for a few attempts. I like using crossbow forts to spank his hiney. they work like a charm
    techazuema - I use harpoon towers, and flame casters on this guy, it kills him pretty well.
    mister bean - hehehe heees a tricky one. all towers seem to be equally ineffective on this guy, so just keep at it and don't let him get the last laugh. 
    
    *//** More Tips and Tricks *//*
    
    you can click the button that shows what wave your on to call the next wave early.
    
    RALLY YOUR SOLDIERS!
    
    press save to get your save code. copy-paste that over the current save code, and make a spin-off to save your progress.
    
    it may take up to an hour to beat this game, but keep at it.
    
    if the game is lagging (it shouldn't, I used multiple effective delagging techniques) than try switching browsers, or refreshing the page. I made and play this game on a lenovo thinkpad x230, noooot the fastest computer, so you should be fine
    
and... I think thats all from me! kudos to you for reading all of that. =P enjoy the game, and try not to get discouraged! =P have fffun! 

     __       __
    /  \     /  \
        \_|_/   
       | | | |
       | | | |
       - \_/ -
      \_______/ 
      
     ^ normals ^
*/

/**
TOWER INFO:

@archer_tower:
    shoots fast arrows to harm your enemies.
    avarage reload, poor damage.
@fletcher_tower:
    shoots broad-tipped arrows that pierce into enemies.
    fast reload, poor damage
@marksman_tower:
    shoots barbed arrows in quick succestion that can overtake       most foes.
    fast reload, decent damage.
@crossbow_fort:
    rapidly fires homing arrows to turn your foes to pincusions.
    very fast reload, decent damage, occasionaly fires golden        homing explode arrows.
@harpoon_fort:
    lobs barbed harpoons at enemies, lodging high-damage             projectiles in their evil bodies.
    slow reload, high damage, slows enemies temporarily.
    
@footmen_barracks
    trains basic soldiers to fight your enemies.
    poor health, decent damage.
@soldier_barracks
    trains avarage soldiers to fight your enemies.
    decent health, decent damage.
@knight_barracks
    trains good knights to do battle with your foes.
    good health, good damage.
@solar_warriors
    trains highly skilled warriors that will be only beaten by       the most powerful enemies.
    great health, great damage.
@death_reapers
    necromantic warriors, they battle with the dark arts.
    good health, good damage, summons skeletons from fallen foes.
    
@mage_tower
    fires homing bolts of magic at the enemies.
    poor reload, decent damage.
@arcane_tower
    shoots stronger, more powerful bolts of magic at the beasts.
    poor reload, good damage.
@adept_tower
    fires energy bolts that tear through bone and essence of the     enemies it targets.
    poor reload, great damage.
@flame_caster
    launches volley after volley of magical fireballs, that roast     and tear through enemy lines.
    decent reload, great damage.
@electric_mages
    shoots orbs of pure voltage, stunning and dealing massive        damage to any foe.
    poor reload, amazing damage.
    
@bombard_tower
    pops out bombs, exploding and causing chaos.
    horrible reload, good damage.
@blasting_tower
    lobs explosive charges, blasting the enemies into ashes.
    poor reload, great damage.
@howitzer_tower
    launches missles, exploding and dealing mass damage.
    poor reload, amazing damage.
@missle_silo
    fires homing missiles, blasting your foes to smithereens.
    poor reload, outstanding damage.
@grenade_outpost
    rapidly lobs grenades at individual enemies, dealing high        damage to whatever unfortunate foes cross its path.
    good reload, great damage.
    
        {
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
    }blank 200 lines for coding performance increase

*/

//massive thanks to intermediate coder for fixing the horrendous game breaking due to troop victory bug.
//{
var tree = function(x,y,s,type){
    pushMatrix();
    translate(x,y);
    scale(s/100);
    switch(type){
    case "pine":
        fill(0, 0, 0,20);
        ellipse(0,44,50,20);
        fill(140, 77, 30);
        rect(-5,-5,10,50,5);
        fill(75, 130, 26);
        quad(-25,25,25,25,5,-25,-5,-25);
        arc(0,-24,10,8,180,360);
        fill(88, 148, 33);
        quad(-17,20,23,20,5,-25,-1,-25);
        arc(2,-24,5,8,180,360);
        
    break;
    case "jungle":
        fill(0, 0, 0,20);
        ellipse(0,44,50,20);
        fill(158, 79, 46);
        rect(-5,-5,10,50,5);
        fill(119, 156, 17);
        ellipse(0,0,50,50);
        fill(132, 168, 32);
        ellipse(3,-3,40,40);
    break;
    case "enzograss":
        fill(0, 0, 0,20);
        ellipse(0,44,50,20);
        fill(122, 122, 122);
        rect(-2.5,19,5,20,5);
        rect(-15,30,5,15,5);
        rect(10,30,5,15,5);
        fill(179, 162, 127);
        ellipse(0,18,10,10);
        ellipse(-13,30,10,10);
        ellipse(13,35,10,10);
        fill(255, 255, 255,50);
        ellipse(0,18,15,15);
        ellipse(-13,30,15,15);
        ellipse(13,35,15,15);
        fill(255, 255, 255);
        ellipse(0,18,5,5);
        ellipse(-13,30,5,5);
        ellipse(13,35,5,5);
    break;
    default:
        fill(0, 0, 0,20);
        ellipse(0,44,50,20);
        fill(120, 90, 40);
        rect(-5,-5,10,50,5);
        fill(74, 143, 14);
        ellipse(0,0,50,50);
        fill(90, 150, 30);
        ellipse(3,-3,40,40);
    break;
    }
    popMatrix();
};
var animal = function(x,y,s,right,type){
    pushMatrix();
    translate(x,y);
    scale(right/2.5 || s/100,s/100);
    switch(type){
        case "ram":
            fill(0, 0, 0,30);
            ellipse(0,31,60,20);
            fill(77, 77, 77);
            rect(-18,11,10,20,5);
            rect(11,11,10,20,5);
            fill(184, 176, 145);
            ellipse(0,0,50,40);
            fill(201, 193, 163);
            ellipse(3,-3,40,30);
            fill(77, 77, 77);
            ellipse(-28,-6,25,25);
            fill(201, 193, 163);
            ellipse(-28,-17,25,10);
            fill(196, 196, 196);
            triangle(-38,-15,-50,-17,-40,-9);
            triangle(-18,-15,-8,-17,-16,-9);
        break;
        case "dead":
            fill(255, 0, 0,100);
            ellipse(0,17,66,30);
            ellipse(-35,6,30,20);
            fill(189, 189, 189);
            ellipse(0,0,50,30);
            fill(219, 219, 219);
            ellipse(-2,-3,40,20);
            fill(77, 77, 77);
            ellipse(-28,-2,25,25);
            rotate(-25);
            fill(214, 214, 214);
            ellipse(-25,-24,25,10);
            stroke(77, 77, 77);
            strokeWeight(10);
            line(-9,8,-8,20);
            line(11,16,12,27);
            noStroke();
        break;  
        case "monkey":
            noStroke();
            fill(0, 0, 0,30);
            ellipse(0,0,50,20);
            fill(163, 124, 24);
            ellipse(0,-12,30,30);
            fill(168, 134, 55);
            ellipse(1,-14,25,25);
            fill(163, 124, 24);
            ellipse(0,-31,20,20);
            fill(179, 150, 82);
            ellipse(0,-31,15,15);
            stroke(163, 124, 24);
            strokeWeight(5);
            noFill();
            bezier(14,-8,19,0,38,-18,20,-21);
        break;
        default:
            fill(0, 0, 0,30);
            ellipse(0,31,60,20);
            fill(77, 77, 77);
            rect(-18,11,10,20,5);
            rect(11,11,10,20,5);
            fill(189, 189, 189);
            ellipse(0,0,50,40);
            fill(219, 219, 219);
            ellipse(3,-3,40,30);
            fill(77, 77, 77);
            ellipse(-28,-6,25,25);
            fill(214, 214, 214);
            ellipse(-28,-17,25,10);
        break;    
        }
    
    popMatrix();
};
var debri = function(x,y,type,right){
    pushMatrix();
    translate(x,y);
    scale(right || 1,1);
    switch(type){
        case "column":
            stroke(0, 0, 0,30);
            strokeWeight(30);
            line(-37,22,32,-8);
            stroke(196, 187, 149);
            strokeWeight(25);
            line(-35,15,35,-15);
            noStroke();
            fill(179, 168, 125);
            ellipse(-36,15,20,20);
            fill(196, 187, 149);
            ellipse(-36,15,15,15);
            fill(179, 168, 125);
            ellipse(-36,15,10,10);
            stroke(179, 168, 125);
            strokeWeight(5);
            line(-22,18,40,-9);
            line(-23,10,40,-17);
            line(-28,4,33,-22);
        break;
        case "rubble":
            noStroke();
            fill(0, 0, 0,30);
            ellipse(4,7,30,20);
            ellipse(-17,12,15,10);
            ellipse(20,-1,10,5);
            fill(196, 187, 149);
            ellipse(0,0,20,20);
            fill(179, 168, 125);
            ellipse(9,3,15,15);
            fill(196, 187, 149);
            ellipse(20,-4,5,5);
            fill(179, 168, 125);
            ellipse(-17,8,10,10);
        break;    
        case "rubble2":
            noStroke();
            fill(0, 0, 0,30);
            ellipse(4,7,30,20);
            ellipse(-17,12,15,10);
            ellipse(20,-1,10,5);
            fill(87, 87, 87);
            ellipse(0,0,20,20);
            fill(105, 105, 105);
            ellipse(9,3,15,15);
            fill(84, 83, 80);
            ellipse(20,-4,5,5);
            fill(105, 105, 105);
            ellipse(-17,8,10,10);
        break;    
        case "bone":
            noStroke();
            rotate(-37);
            fill(0, 0, 0,10);
            ellipse(0,1,33,17);
            rotate(37);
            fill(214, 214, 214);
            ellipse(-7,5,5,5);
            ellipse(-4,8,5,5);
            ellipse(9,-3,5,5);
            ellipse(6,-6,5,5);
            rotate(-40);
            rect(-7,-1,17,4);
            rotate(40);
        
            
            
        break;    
        case "skull":
            noStroke();
            fill(0, 0, 0,30);
            ellipse(-3,7,30,20);
            fill(194, 194, 194);
            ellipse(0,0,20,20);
            ellipse(-9,6,10,10);
            fill(209, 209, 209);
            ellipse(1,-1,15,15);
            ellipse(-7,5,7,7);
            fill(122, 122, 122);
            ellipse(-4,-2,5,5);
            ellipse(1,4,5,5);
            
        break;    
        case "rubble3":
            noStroke();
            fill(0, 0, 0,30);
            ellipse(4,7,30,20);
            ellipse(-17,12,15,10);
            ellipse(20,-1,10,5);
            fill(66, 66, 66);
            ellipse(0,0,20,20);
            fill(56, 55, 56);
            ellipse(9,3,15,15);
            fill(66, 66, 66);
            ellipse(20,-4,5,5);
            fill(56, 55, 56);
            ellipse(-17,8,10,10);
        break;    
        case "rubble4":
            noStroke();
            fill(0, 0, 0,30);
            ellipse(4,15,60,40);
            ellipse(41,5,17,10);
            ellipse(-35,23,25,15);
            fill(66, 66, 66);
            ellipse(0,0,40,40);
            fill(56, 55, 56);
            ellipse(16,13,30,30);
            fill(66, 66, 66);
            ellipse(41,1,10,10);
            fill(56, 55, 56);
            ellipse(-33,15,20,20);
        break;    
       
    }
    popMatrix();
};
var leaf = function(x,y,r,type){
                pushMatrix();
                translate(x,y);
                rotate(r);
                
                switch(type){
                    case 1:
                        fill(140, 166, 27);
                        ellipse(0,0,50,20);
                        fill(131, 153, 32);
                        rect(-20,-2,45,4,5);
                    break;
                    case 2:
                        fill(105, 128, 3);
                        ellipse(0,0,100,40);
                        fill(81, 94, 14);
                        rect(-42,-2,91,4,5);
                    break;
                }
                
                popMatrix();
            };
var building = function(x,y,s,type){
    pushMatrix();
    translate(x,y);
    scale(s/100);
    switch(type){
        case "hut":
            fill(0, 0, 0,20);
            ellipse(0,30,100,20);
            fill(0, 0, 0,40);
            rect(-12,0,30,10);
            rect(-12,0,30,15);
            rect(-12,0,30,20);
            rect(-12,0,30,25);
            fill(105, 102, 96);
            rect(-35,-20,21,50);
            rect(-25,-25,50,26);
            rect(15,-20,20,50);
            fill(87, 87, 87);
            rect(-41,16,28,15,25);
            rect(13,16,28,15,25);
            strokeWeight(10);
            noFill();
            stroke(87, 87, 87);
            arc(0,25,34,55,180,360);
            noStroke();
            leaf(30,-34,45,1);
            leaf(-30,-34,133,1);
            leaf(15,-35,60,1);
            leaf(-15,-35,120,1);
            leaf(0,-35,90,1);
        break;
        default:
            fill(0, 0, 0,10);
            ellipse(0,31,60,20);
            fill(173, 154, 106);
            quad(-6,0,8,0,13,26,-13,26);
            fill(191, 168, 115);
            quad(-2,0,8,0,13,26,-7,26);
            fill(173, 154, 106);
            rect(-1,9,5,10,5);
            fill(122, 121, 118);
            rect(-18,26,36,10,5);
            arc(1,0,17,26,180,360);
            fill(217, 203, 147);
            pushMatrix();
            translate(1,-5);
            rotate(frameCount*2);
            rectMode(CENTER);
            rect(0,0,50,5,5);
            rect(0,0,5,50,5);
            rectMode(CORNER);
            popMatrix();
        break;    
    }
    popMatrix();
};
//} graphics for the levels



var hexagon = function(x, y, size) {
    beginShape();
    for(var i = 0;i < 6; ++i) {
        vertex(x+cos(-90+i*360/6)*size,y+sin(-90+i*360/6)*size);
    }
    endShape();
};
var cornerLogo = function(x,y,t){
    pushMatrix();
    translate(x,y);
    noStroke();
    if(t === "light"){
        fill(232, 232, 232);
        hexagon(0,0,50);
        stroke(255, 21, 0);
        strokeWeight(5);
        noFill();
        pushMatrix();
        translate(-66,-200);
        beginShape();
        vertex(50,175);
        vertex(75,200);
        vertex(50,225);
        endShape();
        beginShape();
        vertex(85,176);
        vertex(60,200);
        vertex(85,224);
        endShape();
        popMatrix();
    }
    else{
        fill(255, 47, 0);
        hexagon(0,0,50);
        stroke(212, 212, 212);
        strokeWeight(5);
        noFill();
        pushMatrix();
        translate(-66,-200);
        beginShape();
        vertex(50,175);
        vertex(75,200);
        vertex(50,225);
        endShape();
        beginShape();
        vertex(85,176);
        vertex(60,200);
        vertex(85,224);
        endShape();
        popMatrix();
    }
    popMatrix();
};
var health = 20;


var enemyG = function(x,y,t){
    pushMatrix();
    translate(x,y);
    noStroke();
    switch(t){
        case 0://goblin charger
            {
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(133, 101, 53);
                ellipse(37.2,63,20,17);
                fill(145, 112, 63);
                ellipse(38.8,62,17,14);
                
                fill(123, 158, 54);
                ellipse(37.2,48,25,20);
                arc(29.5,45,10,20,90,270);
                
                ellipse(23,59,5,5);
                ellipse(52,59,5,5);
                
                fill(136, 171, 66);
                ellipse(39.6,47,20,16);
                arc(45,45,10,20,-90,90);
                
                fill(56, 56, 56);
                rect(31,46,2,5,4);
                rect(41,46,2,5,4);
                
                strokeWeight(2);
                stroke(88, 115, 29);
                fill(136, 171, 66);
                line(35,47,30,46);
                line(40,47,44,46);
                
                
            }
        break;    
        case 1://goblin clubber
            {
                translate(-14,-29);
                scale(1.4);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(92, 75, 50);
                ellipse(37.2,63,20,17);
                fill(102, 85, 60);
                ellipse(38.8,62,17,14);
                
                fill(116, 143, 63);
                ellipse(37.2,48,25,20);
                arc(29.5,45,10,20,90,270);
                
                ellipse(23,64,5,5);
                ellipse(54,62,5,5);
                
                fill(128, 156, 73);
                ellipse(39.6,47,20,16);
                arc(45,45,10,20,-90,90);
                
                fill(56, 56, 56);
                rect(31,46,2,5,4);
                rect(41,46,2,5,4);
                
                strokeWeight(2);
                stroke(88, 115, 29);
                fill(136, 171, 66);
                line(35,47,30,46);
                line(40,47,44,46);
                
                noStroke();
                fill(89, 89, 89);
                arc(37.5,41,17,8,180,360);
                triangle(37.5,45,29,41,46,41);
                
                fill(138, 118, 77);
                ellipse(54,49,7,20);
                ellipse(54,57,4,11);
                
                
                
            }
        break;  
        case 2://goblin slicer
            {
                translate(-14,-29);
                scale(1.4);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(153, 153, 153);
                ellipse(37.2,63,20,17);
                fill(173, 173, 173);
                ellipse(38.8,62,17,14);
                
                fill(112, 133, 70);
                ellipse(37.2,48,25,20);
                arc(29.5,45,10,20,90,270);
                
                ellipse(23,64,5,5);
                ellipse(54,62,5,5);
                
                fill(131, 145, 103);
                ellipse(39.6,47,20,16);
                arc(45,45,10,20,-90,90);
                
                fill(51, 51, 51);
                rect(31,46,2,5,4);
                rect(41,46,2,5,4);
                
                strokeWeight(2);
                stroke(171, 171, 171);
                fill(136, 171, 66);
                line(35,47,30,46);
                line(40,47,44,46);
                
                noStroke();
                fill(194, 194, 194);
                arc(37.5,41,17,8,180,360);
                triangle(37.5,45,29,40.8,46,40.8);
                
                fill(189, 189, 189);
                triangle(54,41,56,60,52,60);
                
                fill(207, 207, 207);
                triangle(43,64,24,62,24,66);
                
            }
        break;  
        case 3://goblin engineer
            {
                translate(-14,-29);
                scale(1.4);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(148, 131, 108);
                ellipse(37.2,63,20,17);
                fill(163, 145, 121);
                ellipse(38.8,62,17,14);
                
                fill(120, 153, 53);
                ellipse(37.2,48,25,20);
                arc(29.5,41,10,20,90,270);
                
                stroke(144, 219, 199);
                strokeWeight(3);
                line(23,50,37,66);
                stroke(255, 255, 255);
                strokeWeight(1);
                line(23,50,37,66);
                noStroke();
                
                ellipse(33,64,5,5);
                ellipse(37,62,5,5);
                
                
                fill(146, 171, 96);
                ellipse(39.6,47,20,16);
                arc(45,41,10,20,-90,90);
                
                fill(156, 240, 240);
                ellipse(32,48,5,5);
                ellipse(42,48,5,5);
                fill(255, 255, 255);
                ellipse(32,48,3,3);
                ellipse(42,48,3,3);
                
                strokeWeight(2);
                stroke(88, 115, 29);
                fill(136, 171, 66);
                line(35,45,30,43);
                line(40,45,44,43);
                
                noStroke();
                fill(133, 123, 102);
                arc(37.5,41,17,8,180,360);
                triangle(37.5,45,29,41,46,41);
                
                stroke(94, 115, 48);
                arc(37,52,16,3,0,180);
                
                
                
                
                
            }
        break;  
        case 4://goblin automoton
            {
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(140, 207, 195,30);
                ellipse(37.5,53,40,40);
                ellipse(37.5,53,45,45);
                ellipse(37.5,53,50,50);
                
                fill(139, 188, 196);
                ellipse(37.2,63,20,17);
                fill(140, 212, 207);
                ellipse(38.8,62,17,14);
                
                fill(122, 194, 182);
                ellipse(37.2,48,25,20);
                arc(29.5,45,10,20,90,270);
                
                ellipse(23,59,5,5);
                ellipse(52,59,5,5);
                
                fill(134, 212, 200);
                ellipse(39.6,47,20,16);
                arc(45,45,10,20,-90,90);
                
                fill(176, 255, 239);
                rect(31,46,2,5,4);
                rect(41,46,2,5,4);
                
                strokeWeight(2);
                stroke(196, 242, 238);
                line(35,47,30,46);
                line(40,47,44,46);
                
                
            }
        break;  
        case 5://spirit ripper
            {
                translate(-14,-29);
                scale(1.4);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(101, 140, 168);
                ellipse(37.2,63,20,17);
                fill(64, 125, 140);
                ellipse(38.8,62,17,14);
                
                fill(135, 57, 57);
                ellipse(37.2,48,25,20);
                arc(29.5,45,10,20,90,270);
                arc(25.2,45,10,10,90,270);
                arc(22.6,42,5,10,90,270);
                
                ellipse(23,64,5,5);
                ellipse(54,62,5,5);
                
                fill(161, 66, 66);
                ellipse(39.6,47,20,16);
                arc(45,45,10,20,-90,90);
                arc(49,45,10,12,-90,90);
                arc(52,42,5,10,-90,90);
                
                fill(252, 81, 81);
                rect(31,46,2,11,34);
                rect(41,46,2,11,4);
                
                strokeWeight(2);
                stroke(64, 64, 64);
                line(35,47,30,46);
                line(40,47,44,46);
                
                noStroke();
                fill(77, 129, 148);
                arc(37.5,41,17,8,180,360);
                triangle(37.5,45,29,40.8,46,40.8);
                
                fill(199, 0, 0,40);
                ellipse(54,62,7,7);
                ellipse(54,62,10,10);
                
                fill(255, 74, 74);
                triangle(43,64,24,62,24,66);
                
            }
        break;  
        case 6://raviged soul
            {
                translate(-14,-29);
                scale(1.4);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(214, 43, 43);
                ellipse(37.2,48,25,20);
                arc(29.5,45,10,20,90,270);
                arc(25.2,45,10,10,90,270);
                arc(22.6,42,5,10,90,270);
                
                
                fill(240, 51, 51);
                ellipse(39.6,47,20,16);
                arc(45,45,10,20,-90,90);
                arc(49,45,10,12,-90,90);
                arc(52,42,5,10,-90,90);
                
                fill(181, 255, 255);
                rect(31,46,2,11,34);
                rect(41,46,2,11,4);
                fill(224, 13, 13);
                rect(31,61,2,2,34);
                rect(41,61,2,2,4);
                
                
                strokeWeight(2);
                stroke(255, 255, 255);
                line(35,47,30,46);
                line(40,47,44,46);
                
                noStroke();
                fill(171, 252, 255);
                arc(37.5,41,17,8,180,360);
                triangle(37.5,45,29,40.8,46,40.8);
                fill(255, 255, 255);
                arc(37.5,41,12,5,180,360);
                triangle(37.5,43,32,40.8,43,40.8);
                
            }
        break;  
        case 7://jungle savage
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(56, 56, 56);
                ellipse(37.2,63,20,17);
                fill(77, 77, 77);
                ellipse(38.8,62,17,14);
                
                fill(56, 56, 56);
                ellipse(37.2,48,25,20);
                triangle(30,40,25,45,23,37);
                triangle(35,40,25,45,30,32);
                triangle(32,40,38,45,38,32);
                
                ellipse(23,59,5,5);
                ellipse(52,59,5,5);
                
                fill(71, 71, 71);
                ellipse(39.6,47,20,16);
                
                triangle(42,40,38,45,38,32);
                triangle(47,42,36,45,45,34);
                triangle(49,49,36,45,52,37);
                
                fill(158, 137, 86);
                rect(27,43,20,20,4);
                fill(181, 159, 105);
                rect(29,43,18,18,4);
                
                fill(48, 48, 48);
                rect(30,50,4,7,4);
                rect(40,50,4,7,4);
                
                strokeWeight(2);
                stroke(61, 61, 61);
                fill(136, 171, 66);
                line(35,47,30,46);
                line(40,47,44,46);
                
                
            }
        break;
        case 8://savage darter
            {
                translate(-14,-29);
                scale(1.4);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(41, 68, 89);
                ellipse(37.2,63,20,17);
                fill(53, 84, 107);
                ellipse(38.8,62,17,14);
                
                fill(41, 68, 89);
                ellipse(37.2,48,25,20);
                triangle(30,40,25,45,23,37);
                triangle(35,40,25,45,30,32);
                triangle(32,40,38,45,38,32);
                
                ellipse(23,59,5,5);
                ellipse(52,59,5,5);
                
                fill(53, 84, 107);
                ellipse(39.6,47,20,16);
                
                triangle(42,40,38,45,38,32);
                triangle(47,42,36,45,45,34);
                triangle(49,49,36,45,52,37);
                
                fill(166, 151, 115);
                rect(27,43,20,20,4);
                rect(34,29,6,20,4);
                fill(194, 182, 153);
                rect(29,43,18,18,4);
                rect(36,29,4,20,4);
                
                fill(38, 69, 102);
                rect(35,30,4,4,2);
                
                fill(31, 64, 92);
                rect(30,50,4,7,4);
                rect(40,50,4,7,4);
                
                strokeWeight(2);
                stroke(36, 74, 92);
                fill(136, 171, 66);
                line(35,47,30,46);
                line(40,47,44,46);
                
                
            }
        break;
        case 9://tiki savage
            {
                translate(-14,-29);
                scale(1.4);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(173, 19, 19);
                ellipse(37.2,63,20,17);
                fill(209, 19, 19);
                ellipse(38.8,62,17,14);
                
                fill(173, 19, 19);
                ellipse(37.2,48,25,20);
                triangle(30,40,25,45,23,37);
                triangle(35,40,25,45,30,32);
                triangle(32,40,38,45,38,32);
                
                ellipse(23,59,5,5);
                ellipse(52,59,5,5);
                
                fill(214, 0, 0);
                ellipse(39.6,47,20,16);
                
                triangle(42,40,38,45,38,32);
                triangle(47,42,36,45,45,34);
                triangle(49,49,36,45,52,37);
                
                fill(46, 46, 46);
                rect(27,43,20,20,4);
                fill(59, 59, 59);
                rect(29,43,18,18,4);
                
                fill(255, 68, 0);
                rect(35,53,4,4,2);
                
                rect(30,58,14,2,2);
                rect(30,44,14,2,2);
                
                
                rect(30,50,4,7,4);
                rect(40,50,4,7,4);
                
                strokeWeight(2);
                stroke(255, 102, 0);
                line(35,47,30,46);
                line(40,47,44,46);
                
                
            }
        break;
        case 10://arachnid spawn
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(43, 43, 43);
                ellipse(37.2,63,20,17);
                fill(64, 64, 64);
                ellipse(38.8,62,17,14);
                
                stroke(43, 43, 43);
                strokeWeight(2);
                line(29,65,24,60);
                line(22,70,24,60);
                line(29,63,26,58);
                line(25,68,26,58);
                line(47,62,49,59);
                line(51,68,49,59);
                stroke(64, 64, 64);
                line(47,64,52,61);
                line(54,70,52,61);
                
                stroke(51, 179, 0);
                line(34,70,35,73);
                line(40,70,39,73);
                
                fill(51,179,0);
                ellipse(32,67,1,1);
                ellipse(42,67,1,1);
                ellipse(35,65,0.5,0.5);
                ellipse(39,65,0.5,0.5);
                
            }
        break;
        case 11://arachnid matriarch
            {
                translate(-36,-72);
                scale(2);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(18, 66, 44);
                ellipse(37.2,63,20,17);
                fill(20, 79, 52);
                ellipse(38.8,62,17,14);
                
                stroke(18, 66, 44);
                strokeWeight(2);
                line(29,65,24,60);
                line(22,70,24,60);
                line(29,63,26,58);
                line(25,68,26,58);
                line(47,62,49,59);
                line(51,68,49,59);
                stroke(20, 79, 52);
                line(47,64,52,61);
                line(54,70,52,61);
                
                stroke(71, 71, 71);
                line(34,70,35,73);
                line(40,70,39,73);
                
                noStroke();
                fill(0, 255, 140);
                ellipse(32,67,3,3);
                ellipse(42,67,3,3);
                ellipse(35,65,2,2);
                ellipse(39,65,2,2);
                
            }
        break;
        case 12://arachnomancer
            {
                translate(-36,-72);
                scale(2);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(64, 18, 18);
                ellipse(37.2,63,20,17);
                fill(77, 20, 20);
                ellipse(38.8,62,17,14);
                
                stroke(64, 18, 18);
                strokeWeight(2);
                line(29,65,24,60);
                line(22,70,24,60);
                line(29,63,26,58);
                line(25,68,26,58);
                line(47,62,49,59);
                line(51,68,49,59);
                stroke(77, 20, 20);
                line(47,64,52,61);
                line(54,70,52,61);
                
                stroke(255, 81, 0);
                line(34,70,35,73);
                line(41,70,40,73);
                
                translate(0.5,0);
                noStroke();
                fill(255, 89, 0);
                ellipse(37,68,3,3);
                ellipse(32,67,3,3);
                ellipse(42,67,3,3);
                ellipse(35,65,2,2);
                ellipse(39,65,2,2);
                ellipse(45,65,2,2);
                ellipse(29,65,2,2);
                ellipse(32,63,3,3);
                ellipse(42,63,3,3);
                ellipse(37,62,3,3);
                ellipse(34,60,2,2);
                ellipse(40,60,2,2);
                ellipse(37,58,3,3);
                
            }
        break;
        case 13://sacreficial deity
            {
                translate(-72,-142);
                scale(3);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                // 
                
                fill(173, 150, 88);
                rect(29,46,15,20,5);
                fill(194, 173, 109);
                rect(31,46,13,18,5);
                
                fill(171, 151, 91);
                rect(32,48,5,5,5);
                rect(38,48,5,5,5);
                
                fill(144, 240, 0);
                rect(33,49,3,3,5);
                rect(39,49,3,3,5);
                
                fill(171, 151, 91);
            
                rect(33,54,2,8,5);
                rect(33,60,9,2,5);
                rect(40,54,2,8,5);
                rect(36,54,6,2,5);
                rect(36,54,2,5,5);
                
                stroke(171, 151, 91);
                strokeWeight(2);
                line(30,56,25,51);
                line(21,58,25,51);
                
                line(34,49,36,50);
                line(41,49,39,50);
                
                stroke(194, 174, 113);
                line(43,56,48,51);
                line(52,58,48,51);
                
                
                
                
            }
        break;
        case 14://enzoland citizen
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(232, 232, 232);
                ellipse(37.2,52,25,25);
                
                fill(242, 242, 242);
                ellipse(38.5,51,21,21);
                
                fill(130, 130, 130);
                rect(31,48,2,7,4);
                rect(41,48,2,7,4);
                
                strokeWeight(2);
                stroke(214, 214, 214);
                fill(136, 171, 66);
                line(35,47,30,46);
                line(40,47,44,46);
                
                strokeWeight(5);
                stroke(232, 232, 232);
                line(30,61,26,66);
                line(27,70,26,66);
                line(46,61,50,66);
                line(49,70,50,66);
                
                
                
            }
        break;   
        case 15://enzoland champion
            {
                translate(-14,-29);
                scale(1.4);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(235, 235, 235);
                ellipse(37.2,52,25,25);
                
                fill(245, 245, 245);
                ellipse(38.5,51,21,21);
                
                fill(130, 130, 130);
                rect(30,48,2,7,4);
                rect(42,48,2,7,4);
                
                strokeWeight(2);
                stroke(214, 214, 214);
                fill(136, 171, 66);
                line(37,47,29,46);
                line(38,47,45,46);
                
                strokeWeight(6);
                stroke(232, 232, 232);
                line(32,64,31,66);
                line(31,70,31,66);
                line(44,64,45,66);
                line(45,70,45,66);
                
                strokeWeight(3);
                stroke(237, 237, 237);
                line(49,51,52,54);
                line(51,61,52,54);
                line(25,51,22,54);
                line(24,61,22,54);
                
                noFill();
                strokeWeight(2);
                stroke(133, 133, 133);
                arc(37,53,19,13,0,180);
                
                fill(242, 242, 242);
                strokeWeight(2);
                stroke(201, 201, 201);
                arc(37,51,5,20,0,180);
                
                
                
            }
        break;   
        case 16://baisin cultist
            {
                translate(-25,-51);
                scale(1.7);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(71, 71, 71);
                ellipse(37.2,52,25,25);
                
                fill(89, 89, 89);
                ellipse(38.5,51,21,21);
                
                fill(255, 255, 255);
                rect(30,48,2,7,4);
                rect(42,48,2,7,4);
                
                strokeWeight(2);
                stroke(122, 122, 122);
                fill(136, 171, 66);
                line(37,47,29,46);
                line(38,47,45,46);
                
                strokeWeight(6);
                stroke(66, 66, 66);
                line(32,64,31,66);
                line(31,70,31,66);
                line(44,64,45,66);
                line(45,70,45,66);
                
                strokeWeight(3);
                stroke(74, 73, 74);
                line(49,51,52,54);
                line(51,61,52,54);
                line(25,51,22,54);
                line(24,61,22,54);
                
                noFill();
                strokeWeight(2);
                stroke(255, 255, 255);
                arc(37,53,19,13,0,180);
                
                fill(87, 87, 87);
                strokeWeight(2);
                stroke(112, 112, 112);
                arc(37,51,5,20,0,180);
                
                noStroke();
                fill(255, 255, 255);
                ellipse(24,61,3,3);
                ellipse(51,61,3,3);
                
                fill(255, 255, 255,50);
                ellipse(24,61,5,5);
                ellipse(51,61,5,5);
                ellipse(24,61,7,7);
                ellipse(51,61,7,7);
                
            }
        break; 
        case 17://daddy
            {
                translate(-36,-71);
                scale(2);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(235, 235, 235);
                ellipse(37.2,52,25,25);
                
                fill(245, 245, 245);
                ellipse(38.5,51,21,21);
                
                fill(130, 130, 130);
                arc(32,48,7,7,45,325);
                arc(42,48,7,7,45,325);
                
                noFill();
                strokeWeight(2);
                stroke(128, 128, 128);
                bezier(24,42,26,36,30,43,36,43);
                bezier(49,42,47,36,41,44,36,43);
                
                strokeWeight(6);
                stroke(232, 232, 232);
                line(32,64,31,66);
                line(31,70,31,66);
                line(44,64,45,66);
                line(45,70,45,66);
                
                strokeWeight(3);
                stroke(237, 237, 237);
                line(49,51,52,54);
                line(51,61,52,54);
                line(25,51,22,54);
                line(24,61,22,54);
                
                fill(128, 128, 128);
                strokeWeight(2);
                stroke(128, 128, 128);
                arc(37,53,19,13,0,180);
                
                noStroke();
                fill(245, 245, 245);
                arc(37,53,18,5,0,180);
                
                fill(242, 242, 242);
                strokeWeight(2);
                stroke(201, 201, 201);
                arc(37,52,5,20,14,168);
                
                
                
            }
        break;   
        case 18://unkie
            {
                translate(-36,-73);
                scale(2);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                 
                
                fill(71, 71, 71);
                ellipse(37.2,52,25,25);
                
                fill(89, 89, 89);
                ellipse(38.5,51,21,21);
                
                fill(255, 255, 255);
                rect(30,45,2,7,4);
                rect(42,45,2,7,4);
                
                noFill();
                strokeWeight(2);
                stroke(128, 128, 128);
                bezier(24,42,26,36,30,43,36,43);
                bezier(49,42,47,36,41,44,36,43);
                
                strokeWeight(6);
                stroke(115, 115, 115);
                line(32,64,31,66);
                line(31,70,31,66);
                line(44,64,45,66);
                line(45,70,45,66);
                
                noStroke();
                fill(74, 74, 74);
                triangle(28,60,47,60,37.5,70);
                
                strokeWeight(3);
                stroke(74, 73, 74);
                line(49,51,52,54);
                line(51,61,52,54);
                line(25,51,22,54);
                line(24,61,22,54);
                
                noFill();
                strokeWeight(2);
                stroke(255, 255, 255);
                arc(37,53,19,13,0,180);
                
                fill(92, 92, 92);
                strokeWeight(2);
                stroke(140, 140, 140);
                arc(37,47,5,33,0,180);
                
                }
        break; 
        case 19://gob-T3CH
            {
                translate(11,-13);
                scale(1);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                //rect(18,36,37.5,37.5);//small enemy
                
                fill(87, 87, 87);
                ellipse(37.2,63,20,17);
                fill(112, 112, 112);
                ellipse(38.8,62,17,14);
                
                fill(141, 156, 54);
                ellipse(37.2,48,25,20);
                arc(29.5,45,10,20,90,270);
                
                ellipse(23,59,5,5);
                ellipse(52,59,5,5);
                
                fill(159, 171, 66);
                ellipse(39.6,47,20,16);
                arc(45,45,10,20,-90,90);
                
                fill(255, 255, 255);
                rect(30,46,5,5,4);
                rect(40,46,5,5,4);
                
                strokeWeight(2);
                stroke(88, 115, 29);
                fill(136, 171, 66);
                line(35,47,30,46);
                line(40,47,44,46);
                arc(37,53,15,5,0,180);
                
                noStroke();
                
                fill(101, 189, 0);
                ellipse(37,101,40,40);
                
                stroke(196, 196, 196);
                strokeWeight(10);
                
                line(53,116,58,127);
                line(59,144,58,127);
                line(26,116,20,127);
                line(19,145,20,127);
                
                line(57,76,73,71);
                line(71,105,73,71);
                
                noStroke();
                fill(101, 189, 0);
                triangle(-2,52,8,53,8,17);
                
                stroke(201, 201, 201);
                line(16,76,0,71);
                line(3,52,0,71);
                
                stroke(101, 189, 0);
                strokeWeight(3);
                line(16,76,0,71);
                line(3,52,0,71);
                ellipse(71,104,3,3);
                ellipse(73,71,3,3);
                ellipse(72,88,3,3);
                
                
                stroke(101, 189, 0);
                strokeWeight(3);
                
                line(53,116,58,127);
                line(59,144,58,127);
                line(26,116,20,127);
                line(19,145,20,127);
                
                noStroke();
                
                fill(179, 179, 179);
                rect(12,60,50,50,20);
                fill(214, 214, 214);
                rect(17,60,45,45,20);
                fill(117, 117, 117);
                //rect(22,61,40,40,20);
                
                fill(101, 189, 0);
                ellipse(38,83,20,20);
                
                ellipse(54,83,5,5);
                ellipse(22,83,5,5);
                ellipse(38,67,5,5);
                ellipse(38,99,5,5);
                
                fill(88, 219, 0);
                ellipse(39,81,15,15);
            }
        break; 
        case 20://King goltezula
            {
                translate(-43,-40);
                scale(2.5);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                //rect(18,36,37.5,37.5);//small enemy
                
                fill(209, 0, 0);
                ellipse(37.2,63,20,17);
                fill(237, 0, 0);
                ellipse(38.8,62,17,14);
                
                fill(240, 172, 0);
                ellipse(37.2,48,25,20);
                triangle(30,40,25,45,23,37);
                triangle(35,40,25,45,30,32);
                triangle(32,40,38,45,38,32);
                
                ellipse(23,59,5,5);
                ellipse(52,59,5,5);
                
                fill(255, 204, 0);
                ellipse(39.6,47,20,16);
                
                triangle(42,40,38,45,38,32);
                triangle(47,42,36,45,45,34);
                triangle(49,49,36,45,52,37);
                
                fill(245, 172, 0);
                rect(27,43,20,20,4);
                fill(255, 204, 0);
                rect(29,42,18,18,4);

                
                
                fill(247, 0, 0);
                rect(30,50,4,7,4);
                rect(40,50,4,7,4);
                
                strokeWeight(2);
                stroke(235, 0, 0);
                fill(136, 171, 66);
                line(35,47,30,46);
                line(40,47,44,46);
                
                
            }
        break;
        case 21://mister bean
            {
                translate(-43,-45);
                scale(2.5);
                noStroke();
                fill(0, 0, 0,10);
                //rect(0,0,75,75);//big enemy
                //rect(12,26,50,50);//medium enemy
                //rect(18,36,37.5,37.5);//small enemy
                
                fill(235, 235, 235);
                ellipse(37.2,45,25,40);
                
                fill(245, 245, 245);
                ellipse(38.5,42,21,31);
                
                fill(130, 130, 130);
                rect(30,34,2,10,4);
                rect(42,34,2,10,4);
                
                pushMatrix();
                noFill();
                strokeWeight(2);
                stroke(128, 128, 128);
                translate(1,-10);
                bezier(24,42,26,36,30,43,36,43);
                bezier(49,42,47,36,41,44,36,43);
                popMatrix();
                
                strokeWeight(6);
                stroke(232, 232, 232);
                line(32,64,31,66);
                line(31,70,31,66);
                line(44,64,45,66);
                line(45,70,45,66);
                
                strokeWeight(3);
                stroke(237, 237, 237);
                line(49,51,52,54);
                line(51,61,52,54);
                line(25,51,22,54);
                line(24,61,22,54);
                
                noFill();
                strokeWeight(2);
                stroke(133, 133, 133);
                arc(37,45,17,33,0,180);
                
                fill(242, 242, 242);
                strokeWeight(2);
                stroke(128, 128, 128);
                arc(37,36,5,36,0,180);
                
                
                
            }
        break; 
    }
    
    popMatrix();
};
var towerG = function(x,y,t){
    pushMatrix();
    translate(x,y);
    noStroke();
    fill(0, 0, 0,10);
    //rect(0,0,75,75);
    switch(t){
        case 0://fletcher tower
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(133, 102, 56);
                rect(12,25,50,50,10);
                fill(153, 116, 64);
                rect(17,25,45,50,10);
                fill(168, 130, 76);
                rect(56,25,6,50);
                
                fill(133, 102, 56);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(107, 82, 48);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(133, 102, 56);
                rect(10,23,54,15,10);
                fill(107, 82, 48);
                rect(17,26,40,8,10);
                fill(133, 102, 56);
                arc(37,37,22,22,0,180);
                
                fill(153, 41, 41);
                ellipse(37,37,15,15);
                fill(189, 100, 100);
                ellipse(37,37,10,10);
                fill(153, 41, 41);
                ellipse(37,37,5,5);
            }
        break;    
        case 1://marksmen tower
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(133, 102, 56);
                rect(12,25,50,50,10);
                triangle(12,40,12,50,4,45);
                fill(153, 116, 64);
                rect(17,25,45,50,10);
                fill(168, 130, 76);
                rect(57,25,5,50);
                triangle(62,40,62,50,70,45);
                
                fill(120, 91, 49);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(89, 68, 40);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(120, 91, 49);
                rect(10,23,54,15,10);
                fill(94, 72, 44);
                rect(17,26,40,8,10);
                fill(120, 91, 49);
                arc(37,37,22,22,0,180);
                
                
                fill(153, 41, 41);
                ellipse(37,37,15,15);
                fill(189, 100, 100);
                ellipse(37,37,10,10);
                fill(153, 41, 41);
                ellipse(37,37,5,5);
            }
        break;    
        case 2://sharpshooter tower
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(133, 102, 56);
                rect(12,25,50,50,10);
                triangle(12,40,12,50,4,45);
                triangle(12,50,12,60,4,55);
                fill(153, 116, 64);
                rect(17,25,45,50,10);
                fill(168, 130, 76);
                rect(57,25,5,50);
                triangle(62,40,62,50,70,45);
                triangle(62,50,62,60,70,55);
                
                fill(120, 91, 49);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(89, 68, 40);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(120, 91, 49);
                rect(10,23,54,15,10);
                fill(94, 72, 44);
                rect(17,26,40,8,10);
                fill(120, 91, 49);
                arc(37,37,22,22,0,180);
                
                fill(133, 102, 56);
                triangle(17,40,17,50,25,45);
                fill(168, 130, 76);
                triangle(57,40,57,50,49,45);
                
                fill(120, 91, 49);
                triangle(15,23,12,36,4,30);
                triangle(59,23,62,36,70,30);
                
                fill(153, 41, 41);
                ellipse(37,37,15,15);
                fill(189, 100, 100);
                ellipse(37,37,10,10);
                fill(153, 41, 41);
                ellipse(37,37,5,5);
            }
        break;  
        case 3://crossbow tower
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(79, 58, 84);
                rect(12,25,50,50,10);
                triangle(12,40,12,50,4,45);
                triangle(12,50,12,60,4,55);
                fill(99, 75, 105);
                rect(17,25,45,50,10);
                fill(118, 89, 125);
                rect(57,25,5,50);
                triangle(62,40,62,50,70,45);
                triangle(62,50,62,60,70,55);
                
                fill(117, 117, 117);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(102, 102, 102);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(107, 107, 107);
                rect(10,23,54,15,10);
                fill(82, 82, 82);
                rect(17,26,40,8,10);
                fill(107, 107, 107);
                arc(37,37,22,22,0,180);
                
                fill(84, 55, 87);
                triangle(17,40,17,50,25,45);
                fill(119, 89, 122);
                triangle(57,40,57,50,49,45);
                
                fill(102, 75, 105);
                triangle(15,23,12,36,4,30);
                triangle(59,23,62,36,70,30);
                
                triangle(31,23,21,23,26,16);
                triangle(31,23,43,23,37,11);
                triangle(43,23,53,23,48,16);
                
                fill(98, 26, 122);
                ellipse(37,37,15,15);
                fill(129, 44, 158);
                ellipse(37,37,10,10);
                fill(98, 26, 122);
                ellipse(37,37,5,5);
            }
        break;  
        case 4://harpoon tower
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(27, 122, 98);
                rect(12,25,50,50,10);
                triangle(12,40,12,50,4,45);
                triangle(12,50,12,60,4,55);
                fill(33, 133, 108);
                rect(17,25,45,50,10);
                fill(41, 148, 121);
                rect(57,25,5,50);
                triangle(62,40,62,50,70,45);
                triangle(62,50,62,60,70,55);
                
                fill(156, 132, 92);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(112, 94, 65);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(156, 132, 92);
                rect(10,23,54,15,10);
                fill(122, 102, 69);
                rect(17,26,40,8,10);
                fill(156, 132, 92);
                arc(37,37,22,22,0,180);
                
                fill(33, 133, 108);
                triangle(17,40,17,50,25,45);
                fill(33, 133, 108);
                triangle(57,40,57,50,49,45);
                
                fill(33, 133, 108);
                triangle(15,23,12,36,4,30);
                triangle(59,23,62,36,70,30);
                
                triangle(31,23,21,23,26,16);
                triangle(31,23,43,23,37,11);
                triangle(43,23,53,23,48,16);
                
                stroke(96, 168, 158);
                strokeWeight(2);
                line(12,39,27,50);
                line(12,60,27,50);
                line(12,50,25,39);
                line(12,50,25,60);
                line(48,50,62,40);
                line(48,50,62,60);
                line(50,60,62,50);
                line(48,40,62,50);
                noStroke();
                
                fill(33, 133, 108);
                ellipse(37,37,15,15);
                fill(43, 168, 137);
                ellipse(37,37,10,10);
                fill(33, 133, 108);
                ellipse(37,37,5,5);
            }
        break;
        case 5://footmen barracks
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(128, 127, 125);
                rect(12,25,50,50,10);
                fill(143, 143, 143);
                rect(17,25,45,50,10);
                fill(156, 156, 156);
                rect(56,25,6,50);
                
                fill(128, 128, 128);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(97, 97, 97);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(125, 125, 125);
                rect(10,23,54,15,10);
                fill(135, 135, 135);
                rect(17,26,40,8,10);
                fill(122, 122, 122);
                arc(37,37,22,22,0,180);
                
                fill(31, 93, 135);
                arc(37,34,14,20,0,180);
                (rect)(30,31,14,3,10,10,0,0);
                fill(114, 146, 161);
                arc(37,34,10,15,0,180);
                (rect)(32,33,10,1,10,10,0,0);
                fill(31, 93, 135);
                arc(37,35,6,8,0,180);
            }
        break;   
        case 6://soldier barracks
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(135, 135, 135);
                rect(12,25,50,50,10);
                fill(143, 143, 143);
                rect(17,25,45,50,10);
                fill(156, 156, 156);
                rect(57,25,5,50);
                
                fill(128, 128, 128);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(97, 97, 97);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(125, 125, 125);
                rect(10,23,54,15,10);
                
                rect(17,20,9,19,3);
                rect(32,20,9,19,3);
                rect(48,20,9,19,3);
                
                fill(135, 135, 135);
                rect(17,26,40,8,10);
                fill(122, 122, 122);
                arc(37,37,22,22,0,180);
                
                fill(31, 93, 135);
                arc(37,34,14,20,0,180);
                (rect)(30,31,14,3,10,10,0,0);
                fill(114, 146, 161);
                arc(37,34,10,15,0,180);
                (rect)(32,33,10,1,10,10,0,0);
                fill(31, 93, 135);
                arc(37,35,6,8,0,180);
            }
        break;   
        case 7://knight barracks
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(135, 135, 135);
                rect(12,25,50,50,10);
                fill(143, 143, 143);
                rect(17,25,45,50,10);
                fill(156, 156, 156);
                rect(57,25,5,50);
                
                fill(128, 128, 128);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(97, 97, 97);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(125, 125, 125);
                rect(10,23,54,15,10);
                
                rect(17,18,9,19,3);
                rect(32,15,9,19,3);
                rect(48,18,9,19,3);
                
                fill(135, 135, 135);
                rect(17,26,40,8,10);
                fill(122, 122, 122);
                arc(37,37,22,22,0,180);
                rect(19,40,4,11,5);
                rect(51,40,4,11,5);
                
                fill(31, 93, 135);
                arc(37,34,14,20,0,180);
                (rect)(30,31,14,3,10,10,0,0);
                fill(114, 146, 161);
                arc(37,34,10,15,0,180);
                (rect)(32,33,10,1,10,10,0,0);
                fill(31, 93, 135);
                arc(37,35,6,8,0,180);
            }
        break;  
        case 8://solar warriers
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(194, 139, 0);
                rect(12,25,50,50,10);
                fill(222, 155, 0);
                rect(17,25,45,50,10);
                fill(255, 174, 0);
                rect(57,25,5,50);
                
                fill(179, 59, 59);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(130, 43, 43);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(158, 49, 49);
                (rect)(13,19,48,5,5,5,0,0);
                
                fill(179, 59, 59);
                rect(10,23,54,15,10);
                
                fill(222, 155, 0);
                (rect)(17,16,9,7,5,5,0,0);
                (rect)(32,13,9,10,5,5,0,0);
                (rect)(48,16,9,7,5,5,0,0);
                
                fill(194, 75, 75);
                rect(17,26,40,8,10);
                fill(179, 59, 59);
                arc(37,37,22,22,0,180);
                rect(19,40,4,11,5);
                rect(51,40,4,11,5);
                rect(50,58,4,11,5);
                rect(21,58,4,11,5);
                
                fill(222, 155, 0);
                arc(37,34,14,20,0,180);
                (rect)(30,31,14,3,10,10,0,0);
                fill(250, 199, 90);
                arc(37,34,10,15,0,180);
                (rect)(32,33,10,1,10,10,0,0);
                fill(222, 155, 0);
                arc(37,35,6,8,0,180);
            }
        break;  
        case 9://death reapers
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(64, 64, 64);
                rect(12,25,50,50,10);
                fill(74, 74, 74);
                rect(17,25,45,50,10);
                fill(89, 89, 89);
                rect(57,25,5,50);
                
                fill(46, 46, 46);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(26, 26, 26);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(51, 51, 51);
                rect(10,23,54,15,10);
                
                fill(78, 161, 23);
                triangle(17,23,58,23,37,11);
                
                fill(51, 51, 51);
                
                rect(17,18,9,19);
                triangle(17,18,26,18,22,13);
                
                ellipse(37,23,9,19);
                arc(37,11,10,19,0,180);
                triangle(32,11,42,11,37,6);
                
                rect(48,18,9,19);
                triangle(48,18,57,18,52,13);
                
                fill(59, 59, 59);
                rect(17,26,40,8,10);
                fill(48, 48, 48);
                arc(37,37,22,22,0,180);
                fill(106, 209, 38);
                rect(19,40,4,11,5);
                rect(51,40,4,11,5);
                
                ellipse(37,13,5,5);
                ellipse(22,30,5,5);
                ellipse(52,30,5,5);
                ellipse(15,70,5,5);
                ellipse(59,70,5,5);
                ellipse(21,61,4,4);
                ellipse(53,61,4,4);
                
                
                fill(63, 158, 25);
                arc(37,34,14,20,0,180);
                (rect)(30,31,14,3,10,10,0,0);
                fill(132, 209, 98);
                arc(37,34,10,15,0,180);
                (rect)(32,33,10,1,10,10,0,0);
                fill(63, 158, 25);
                arc(37,35,6,8,0,180);
            }
        break;  
        case 10://mage tower
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(128, 119, 101);
                rect(12,25,50,50,10);
                fill(138, 129, 112);
                rect(17,25,45,50,10);
                fill(150, 139, 118);
                rect(57,25,5,50);
                
                fill(117, 110, 95);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(97, 91, 79);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(117, 110, 95);
                rect(10,23,54,15,10);
                fill(133, 126, 111);
                rect(17,26,40,8,10);
                fill(117, 110, 95);
                arc(37,37,22,22,0,180);
                
                noFill();
                strokeWeight(2);
                stroke(41, 180, 255);
                arc(37,40,10,10,40,143);
                arc(34,40,5,5,138,366);
                point(43,40);
                
                fill(41, 180, 255);
                noStroke();
                
                ellipse(15,70,5,5);
                ellipse(59,70,5,5);
    
            }
        break;   
        case 11://mystic tower
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(128, 119, 101);
                rect(12,25,50,50,10);
                fill(138, 129, 112);
                rect(17,25,45,50,10);
                fill(150, 139, 118);
                rect(57,25,5,50);
                
                fill(117, 110, 95);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(97, 91, 79);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(117, 110, 95);
                rect(10,23,54,15,10);
                fill(133, 126, 111);
                rect(17,26,40,8,10);
                fill(117, 110, 95);
                arc(37,37,22,22,0,180);
                
                noFill();
                strokeWeight(2);
                stroke(41, 180, 255);
                arc(37,40,10,10,40,143);
                arc(34,40,5,5,138,366);
                point(43,40);
                
                fill(41, 180, 255);
                noStroke();
                
                ellipse(15,70,5,5);
                ellipse(59,70,5,5);
                
                rect(19,53,4,10,5);
                rect(52,53,4,10,5);
                rect(27,28,20,4,5);
    
            }
        break;   
        case 12://sorcerer tower
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(128, 119, 101);
                rect(12,25,50,50,10);
                fill(138, 129, 112);
                rect(17,25,45,50,10);
                fill(150, 139, 118);
                rect(57,25,5,50);
                
                fill(117, 110, 95);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(97, 91, 79);
                (rect)(30,53,15,22,10,10,0,0);
                
                noFill();
                stroke(41, 180, 255);
                strokeWeight(4);
                arc(37,53,34,23,180,360);
                
                noStroke();
                
                fill(117, 110, 95);
                rect(10,23,54,15,10);
                fill(133, 126, 111);
                rect(17,26,40,8,10);
                fill(117, 110, 95);
                arc(37,37,22,22,0,180);
                
                noFill();
                strokeWeight(2);
                stroke(41, 180, 255);
                arc(37,40,10,10,40,143);
                arc(34,40,5,5,138,366);
                point(43,40);
            
                
                fill(41, 180, 255);
                noStroke();
                
                ellipse(15,70,5,5);
                ellipse(59,70,5,5);
                
                rect(18,53,4,10,5);
                rect(52,53,4,10,5);
                
                ellipse(22,30,5,5);
                ellipse(52,30,5,5);
                
                rect(27,28,20,4,5);
    
            }
        break; 
        case 13://flame caster
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(88, 103, 112);
                rect(12,25,50,50,10);
                fill(101, 119, 130);
                rect(17,25,45,50,10);
                fill(114, 132, 143);
                rect(57,25,5,50);
                
                fill(80, 93, 102);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(59, 70, 77);
                (rect)(30,53,15,22,10,10,0,0);
                
                noFill();
                stroke(255, 68, 0);
                strokeWeight(4);
                arc(37,53,34,23,180,360);
                
                noStroke();
                
                fill(80, 93, 102);
                rect(10,23,54,15,10);
                fill(100, 112, 120);
                rect(17,26,40,8,10);
                fill(80, 93, 102);
                arc(37,37,22,22,0,180);
                
                noFill();
                strokeWeight(2);
                stroke(255, 68, 0);
                arc(37,40,10,10,40,143);
                arc(34,40,5,5,138,366);
                point(43,40);
            
                
                fill(255, 68, 0);
                noStroke();
                
                ellipse(15,70,5,5);
                ellipse(59,70,5,5);
                
                rect(18,53,4,10,5);
                rect(52,53,4,10,5);
                
                rect(27,17,5,15,5);
                rect(42,17,5,15,5);
                rect(35,12,4,18,5);
                
                rect(19,17,5,15,5);
                rect(50,17,5,15,5);
                
                rect(27,28,20,4,5);
    
            }
        break; 
        case 14://electromancer
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(124, 161, 152);
                rect(12,25,50,50,10);
                fill(136, 179, 168);
                rect(17,25,45,50,10);
                fill(159, 207, 194);
                rect(57,25,5,50);
                
                fill(100, 143, 131);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(58, 87, 79);
                (rect)(30,53,15,22,10,10,0,0);
                
                noFill();
                stroke(185, 227, 0);
                strokeWeight(4);
                arc(37,53,34,23,180,360);
                
                noStroke();
                
                fill(100, 143, 131);
                rect(10,23,54,15,10);
                fill(130, 171, 159);
                rect(17,26,40,8,10);
                fill(100, 143, 131);
                arc(37,37,22,22,0,180);
                
                noFill();
                strokeWeight(2);
                stroke(185, 227, 0);
                arc(37,40,10,10,40,143);
                arc(34,40,5,5,138,366);
                point(43,40);
            
                
                fill(185, 227, 0);
                noStroke();
                
                ellipse(15,70,5,5);
                ellipse(59,70,5,5);
                
                rect(18,53,4,10,5);
                rect(52,53,4,10,5);
                
                rect(27,25,5,10,5);
                rect(42,25,5,10,5);
                rect(33,25,8,10,5);
                
                rect(19,17,5,15,5);
                rect(50,17,5,15,5);
                
                rect(17,9,9,10,5);
                rect(48,9,9,10,5);
                
                rect(27,28,20,4,5);
                
                fill(232, 255, 99);
                rect(19,11,5,6,5);
                rect(50,11,5,6,5);
                rect(34,27,6,6,5);
    
            }
        break; 
        case 15://dwarven cannon
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(107, 84, 37);
                rect(12,25,50,50,10);
                fill(117, 93, 49);
                rect(17,25,45,50,10);
                fill(135, 105, 54);
                rect(57,25,5,50);
                
                fill(150, 150, 150);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(128, 128, 128);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(150, 150, 150);
                rect(10,23,54,15,10);
                fill(117, 93, 49);
                (rect)(24,16,26,17,0,0,10,10);
                fill(150, 150, 150);
                arc(37,37,22,22,0,180);
                rect(22,11,30,10,10);
                fill(115, 115, 115);
                rect(29,14,16,4,10);
                
                fill(46, 46, 46);
                ellipse(37,37,15,15);
                fill(61, 61, 61);
                ellipse(38,35,10,10);
                fill(77, 77, 77);
                ellipse(39,33,5,5);
    
            }
        break; 
        case 16://dwarven bombard
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(107, 84, 37);
                rect(12,25,50,50,10);
                fill(117, 93, 49);
                rect(17,25,45,50,10);
                fill(135, 105, 54);
                rect(57,25,5,50);
                
                fill(150, 150, 150);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(128, 128, 128);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(150, 150, 150);
                rect(10,23,54,15,10);
                fill(117, 93, 49);
                (rect)(24,16,26,17,0,0,10,10);
                fill(150, 150, 150);
                arc(37,37,22,22,0,180);
                rect(22,11,30,10,10);
                rect(33,21,8,10);
                rect(17,38,4,27);
                rect(53,38,4,27);
                fill(115, 115, 115);
                rect(29,14,16,4,10);
                
                
                fill(112, 112, 112);
                ellipse(17,30,6,6);
                ellipse(57,30,6,6);
                ellipse(58,70,6,6);
                ellipse(16,70,6,6);
                
                fill(46, 46, 46);
                ellipse(37,37,15,15);
                fill(61, 61, 61);
                ellipse(38,35,10,10);
                fill(77, 77, 77);
                ellipse(39,33,5,5);
    
            }
        break;  
        case 17://dwarven howitzer
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(97, 97, 97);
                rect(12,25,50,50,10);
                fill(110, 110, 110);
                rect(17,25,45,50,10);
                fill(125, 125, 125);
                rect(57,25,5,50);
                
                fill(179, 179, 179);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(105, 105, 105);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(173, 173, 173);
                rect(10,23,54,15,10);
                fill(105, 105, 105);
                (rect)(24,16,26,17,0,0,10,10);
                fill(173, 173, 173);
                arc(37,37,22,22,0,180);
                rect(22,11,30,10,10);
                fill(82, 82, 82);
                rect(33,21,8,10);
                rect(17,38,4,27);
                rect(53,38,4,27);
                fill(66, 66, 66);
                rect(29,14,16,4,10);
                
                
                fill(79, 79, 79);
                ellipse(17,30,6,6);
                ellipse(57,30,6,6);
                ellipse(58,70,6,6);
                ellipse(16,70,6,6);
                
                fill(46, 46, 46);
                ellipse(37,37,15,15);
                fill(61, 61, 61);
                ellipse(38,35,10,10);
                fill(77, 77, 77);
                ellipse(39,33,5,5);
    
            }
        break;  
        case 18://wasp missle silo
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(97, 97, 97);
                rect(12,25,50,50,10);
                fill(110, 110, 110);
                rect(17,25,45,50,10);
                fill(125, 125, 125);
                rect(57,25,5,50);
                
                fill(179, 179, 179);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(105, 105, 105);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(56, 56, 56);
                rect(10,23,54,15,10);
                fill(105, 105, 105);
                (rect)(24,16,26,17,0,0,10,10);
                fill(56, 56, 56);
                arc(37,37,22,22,0,180);
                rect(22,11,30,10,10);
                fill(82, 80, 82);
                rect(30,21,14,13);
                rect(15,38,8,27);
                rect(51,38,8,27);
                fill(61, 61, 61);
                rect(33,21,8,10);
                rect(17,38,4,27);
                rect(53,38,4,27);
                fill(189, 167, 21);
                rect(33,21,8,3);
                rect(33,28,8,3);
                rect(17,38,4,5);
                rect(17,49,4,5);
                rect(17,60,4,5);
                rect(53,38,4,5);
                rect(53,49,4,5);
                rect(53,60,4,5);
                
                fill(38, 38, 38);
                rect(29,14,16,4,10);
                
                
                fill(102, 102, 102);
                ellipse(17,30,6,6);
                ellipse(57,30,6,6);
                ellipse(58,70,6,6);
                ellipse(16,70,6,6);
                fill(255, 69, 69);
                ellipse(17,30,3,3);
                ellipse(57,30,3,3);
                ellipse(58,70,3,3);
                ellipse(16,70,3,3);
                
                fill(46, 46, 46);
                ellipse(37,37,15,15);
                fill(61, 61, 61);
                ellipse(38,35,10,10);
                fill(77, 77, 77);
                ellipse(39,33,5,5);
    
            }
        break; 
        case 19://grenade post
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                  
                
                fill(46, 46, 46);
                rect(12,25,50,50,10);
                fill(64, 64, 64);
                rect(17,25,45,50,10);
                fill(89, 89, 89);
                rect(57,25,5,50);
                
                fill(150, 150, 150);
                rect(10,65,54,10,10);
                rect(25,49,25,26,10);
                fill(128, 128, 128);
                (rect)(30,53,15,22,10,10,0,0);
                
                fill(150, 150, 150);
                rect(10,23,54,15,10);
                fill(46, 45, 46);
                (rect)(12,16,51,17,10,10,10,10);
                fill(82, 82, 82);
                (rect)(18,16,45,17,0,10,10,10);
                fill(54, 54, 54);
                (rect)(18,16,39,17,0,0,0,0);
                fill(150, 150, 150);
                arc(37,37,22,22,0,360);
                fill(67, 128, 46);
                rect(18,11,39,10,10);
                fill(47, 92, 32);
                rect(22,14,31,4,10);
                
                fill(33, 133, 45);
                ellipse(15,70,5,5);
                ellipse(59,70,5,5);
                ellipse(52,70,5,5);
                ellipse(22,70,5,5);
                
                fill(33, 133, 33);
                ellipse(37,37,15,15);
                fill(59, 166, 43);
                ellipse(37,37,10,10);
                fill(33, 133, 45);
                ellipse(37,37,5,5);
    
            }
        break; 
    }
    
    popMatrix();
};
var troopG = function(x,y,t,right){
    pushMatrix();
    translate(x,y);
    scale(-right || 1,1);
    noStroke();
    fill(0, 0, 0,10);
    //rect(0,0,75,75);
    switch(t){
        case 0://footman
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                 
                
                fill(112, 78, 28);
                rect(12,24,5,10);
                rect(19,24,5,10);
                fill(138, 98, 38);
                ellipse(18,23,13,15);
                (rect)(19,34,7,3,0,5,0,0);
                (rect)(10,34,7,3,5,0,0,0);
                
                fill(189, 189, 189);
                triangle(8,21,12,18,0,13);
                fill(138, 138, 138);
                ellipse(15,22,3,3);
                
                fill(212, 167, 96);
                ellipse(18,10,15,15);
                fill(227, 181, 102);
                ellipse(19,9,12,12);
                
                ellipse(11,20,5,5);
                ellipse(13,21,5,5);
            
                
            }
        break;    
        case 1://soldier
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                 
                
                fill(97, 97, 97);
                rect(12,24,5,10);
                rect(19,24,5,10);
                fill(130, 130, 130);
                ellipse(18,23,13,15);
                (rect)(19,34,7,3,0,5,0,0);
                (rect)(10,34,7,3,5,0,0,0);
                
                stroke(204, 204, 204);
                strokeWeight(4);
                line(4,15,9,19);
                noStroke();
                
                fill(199, 199, 199);
                triangle(2,16,5,13,1,12);
                fill(92, 92, 92);
                ellipse(15,22,3,3);
                
                fill(212, 167, 96);
                ellipse(18,10,15,15);
                fill(227, 181, 102);
                ellipse(19,9,12,12);
                
                ellipse(11,20,5,5);
                ellipse(13,21,5,5);
                
                fill(105, 105, 105);
                (rect)(10,1,16,7,5,5,0,0);
                fill(117, 117, 117);
                (rect)(15,1,11,7,5,5,0,0);
            
                
            }
        break;
        case 2://knight
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                 
                
                fill(125, 125, 125);
                rect(12,24,5,10);
                rect(19,24,5,10);
                fill(153, 153, 153);
                ellipse(18,23,13,15);
                (rect)(19,34,7,3,0,5,0,0);
                (rect)(10,34,7,3,5,0,0,0);
                
                stroke(204, 204, 204);
                strokeWeight(4);
                line(4,15,9,19);
                noStroke();
                
                fill(201, 201, 201);
                triangle(2,16,5,13,1,12);
                fill(92, 92, 92);
                ellipse(15,22,3,3);
                
                fill(212, 167, 96);
                ellipse(18,10,15,15);
                fill(227, 181, 102);
                ellipse(19,9,12,12);
                
                ellipse(11,20,5,5);
                ellipse(13,21,5,5);
                
                fill(130, 130, 130);
                (rect)(10,1,16,7,5,5,0,0);
                fill(143, 143, 143);
                (rect)(15,1,11,7,5,5,0,0);
                rect(16,7,4,5,5);
                
                stroke(173, 12, 12);
                noFill();
                strokeWeight(2);
                bezier(18,0,14,-1,18,-5,23,-2);
            
                
            }
        break;
        case 3://solar warrier
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                 
                
                fill(181, 60, 60);
                rect(12,-1,11,10,5);
                
                fill(222, 155, 0);
                rect(12,-2,4,10,5);
                rect(20,-2,4,10,5);
                
                fill(222, 155, 0);
                rect(12,24,5,10);
                rect(19,24,5,10);
                fill(156, 53, 53);
                ellipse(18,23,13,15);
                (rect)(19,34,7,3,0,5,0,0);
                (rect)(10,34,7,3,5,0,0,0);
                
                stroke(222, 155, 0);
                strokeWeight(4);
                line(4,15,9,19);
                noStroke();
                
                fill(222, 155, 0);
                triangle(2,16,5,13,1,12);
                fill(232, 149, 25);
                ellipse(15,22,3,3);
                
                fill(222, 155, 0);
                ellipse(18,10,15,15);
                fill(242, 167, 5);
                ellipse(19,9,12,12);
                
                fill(179, 59, 59);
                ellipse(11,20,5,5);
                ellipse(13,21,5,5);
                
                fill(161, 56, 56);
                (rect)(10,1,16,7,5,5,0,0);
                fill(179, 59, 59);
                (rect)(15,1,11,7,5,5,0,0);
                rect(16,7,4,5,5);
                
            
                
            }
        break;
        case 4://death reaper
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                 
                
                fill(66, 66, 66);
                rect(6,3,24,3);
                
                fill(43, 43, 43);
                rect(12,24,5,10);
                rect(19,24,5,10);
                fill(64, 64, 64);
                ellipse(18,23,13,15);
                (rect)(19,34,7,3,0,5,0,0);
                (rect)(10,34,7,3,5,0,0,0);
                
                stroke(74, 74, 74);
                strokeWeight(2);
                line(-1,13,9,19);
                noStroke();
                
                fill(154, 171, 144);
                triangle(-2,14,1,15,-2,25);
                fill(48, 48, 48);
                ellipse(15,22,3,3);
                
                fill(139, 161, 137);
                ellipse(18,10,15,15);
                fill(168, 184, 165);
                ellipse(19,9,12,12);
                
                fill(82, 82, 82);
                ellipse(11,20,5,5);
                ellipse(13,21,5,5);
                
                fill(56, 55, 56);
                (rect)(10,1,16,7,5,5,0,0);
                fill(74, 74, 74);
                (rect)(15,1,11,7,5,5,0,0);
                rect(16,7,4,5,5);
                
            
                
            }
        break;
        case 5://skeleton soldier
            {
                scale(1);
                noStroke();
                fill(0, 0, 0,20);
                 
                
                fill(214, 214, 214);
                rect(14,24,2,10);
                rect(20,24,2,10);
                rect(13,20,10,2);
                rect(13,17,10,2);
                fill(189, 189, 189);
                rect(16,14,4,15);
                (rect)(19,34,7,3,0,5,0,0);
                (rect)(10,34,7,3,5,0,0,0);
                
                fill(122, 122, 122);
                triangle(8,21,12,18,0,13);
                fill(138, 138, 138);
                ellipse(15,22,3,3);
                
                fill(207, 207, 207);
                ellipse(18,10,15,15);
                fill(219, 219, 219);
                ellipse(19,9,12,12);
                
                ellipse(11,20,5,5);
                ellipse(13,21,5,5);
                
                fill(156, 156, 156);
                rect(13,6,3,5,5);
                rect(20,6,3,5,5);
                
            }
        break; 
        
    }
    
    popMatrix();
};
var iconG = function(x,y,t){
    pushMatrix();
    translate(x,y);
    fill(87, 87, 87);
    noStroke();
    ellipse(0,0,25,25);
    switch(t){
        case 0:
            fill(199, 199, 199);
            triangle(-2,-3,5,-5,3,2);
            stroke(194, 165, 126);
            strokeWeight(2);
            line(0,0,-5,5);
        break;    
        case 1:
            fill(199, 199, 199);
            triangle(-4,-6,5,2,-1,6);
            stroke(194, 165, 126);
            strokeWeight(2);
            line(2,4,4,7);
        break;    
        case 2:
            fill(155, 198, 235);
            ellipse(0,0,10,10);
            fill(74, 154, 224,100);
            ellipse(0,0,15,15);
        break;    
        case 3:
            fill(255, 81, 0,200);
            ellipse(-2,0,10,10);
            fill(255, 38, 0,200);
            ellipse(4,4,8,8);
            fill(255, 132, 0,150);
            ellipse(2,-2,12,12);
            
        break;    
    }
    popMatrix();
};
var enemies = [];

//the particle systems
var Part = function(x,y,s,col,fadeCol,life){
    this.x = x;
    this.y = y;
    this.sz = 0;
    this.s = s;
    this.col = col;
    this.fadeCol = fadeCol;
    this.life = life;
    this.o = 255;
    this.t = 0;
    this.ded = false;
    this.smk = 0;
};
Part.prototype.draw = function() {
    this.t++;
    fill(lerpColor(this.col,this.fadeCol,this.smk),this.o);
    ellipse(this.x,this.y,this.sz,this.sz);
    this.sz+=dist(this.sz,0,this.s,0)/10;
    this.o-=this.life;
    if(this.o <= 50){
        this.smk+=dist(this.smk,0,1,0)/10;
        this.life = 1;
    }
    if(this.o <= 0 && this.t > 254/this.life){
        this.ded = true;
    }
};
var Psystem = function(x,y,num,s1,s2,col1,col2,fadeCol,life,boom){
    this.x = x;
    this.y = y;
    this.num = num;
    this.s1 = s1;
    this.s2 = s2;
    this.col1 = col1;
    this.col2 = col2;
    this.fadeCol = fadeCol;
    this.life = life;
    this.parts = [];
    this.t = 0;
    this.ded = false;
    for(var i = 0; i < num; i++){
        if(!delag){
        this.parts.push(new Part(this.x+random(-s2,s2),this.y+random(-s2,s2),random(s1,s2),lerpColor(col1,col2,random(0,1)),fadeCol,life));
        }
    }
    this.boom = boom;
};
Psystem.prototype.draw = function() {
    for(var i = this.parts.length-1; i >= 0; i--){
        var part = this.parts[i];
        part.draw();
        if(part.ded){
            this.parts.splice(i,1);
        }
    
    }
    if(this.t > 5 && this.parts.length <= 0){
        this.ded = true;
    }
};
var Psystems = [];

var scene = saveCode[1] || "titleScreen";

var clickT = 0;
var mouseIsReleased = function(){
    if(mouseIsPressed){
        clickT = 2;
    }
    else if(clickT >= 1){
        return true;
    }
    if(clickT < 0 || clickT >= 1){
        return false;
    }
    
};

var levels = [
    {
        scene: function(){
            background(108, 168, 59);
            stroke(158, 128, 38);
            strokeWeight(75);
            line(400,0,400,117);
            line(200,175,400,117);
            line(200,175,216,327);
            line(421,394,216,327);
            line(421,395,443,500);
            noStroke();
            tree(219,-13,100);
            tree(181,-2,100);
            tree(7,15,100);
            tree(46,4,100);
            tree(111,9,100);
            tree(147,15,100);
            tree(75,15,100);
            tree(-3,32,100);
            tree(37,36,100);
            tree(129,31,100);
            tree(14,58,100);
            tree(100,41,100);
            tree(65,52,100);
            tree(79,66,100);
            tree(44,77,100);
            tree(11,100,100);
            tree(112,71,100);
            tree(86,95,100);
            tree(54,116,100);
            tree(21,138,100);
            tree(77,138,100);
            tree(52,161,100);
            tree(8,161,100);
            tree(30,182,100);
            tree(7,207,100);
            tree(-6,244,100);
            tree(-6,280,100);
            tree(4,309,100);
            tree(19,349,100);
            tree(4,374,100);
            tree(32,390,100);
            tree(4,420,100);
            tree(66,420,100);
            tree(30,431,100);
            tree(2,455,100);
            tree(38,462,100);
            tree(74,458,100);
            tree(50,493,100);
            tree(2,493,100);
            tree(97,493,100);
            tree(139,507,100);
            
            tree(599,145,100);
            tree(579,174,100);
            tree(589,211,100);
            tree(556,214,100);
            tree(577,244,100);
            tree(535,252,100);
            tree(595,274,100);
            tree(561,278,100);
            tree(582,309,100);
            tree(601,332,100);
            
            animal(116,200,35);
            animal(138,218,35);
            animal(105,232,35,-1);
            animal(320,405,35,-1);
            animal(337,428,35,-1);
            animal(302,432,35);
            animal(22,331,43,-1);
            animal(379,209,45);
            animal(412,235,35,-1);
            
            building(515,53,100);
            building(553,78,100);
            building(154,368,100);
            
            
            
            fill(255, 255, 255,20);
            ellipse(437,479,50,20);
            
            
            
            
        },
        track: [
            [
                [400,0],
                [400,117],
                [200,175],
                [216,327],
                [421,394],
                [443,500],
                [443,600],
            ]
        ],
        waves: [
              
        ],
        
        
    },//1) windmill valley
    {
        scene: function(){
            background(103, 179, 41);
            stroke(158, 128, 38);
            strokeWeight(75);
            line(500,0,500,117);
            line(233,162,500,117);
            line(215,108,282,306);
            line(-10,401,282,306);
            noStroke();
            tree(306,-15,100);
            tree(285,2,100);
            tree(236,-2,100);
            tree(197,-2,100);
            tree(157,4,100);
            tree(120,12,100);
            tree(21,16,100);
            tree(54,16,100);
            tree(84,24,100);
            tree(5,44,100);
            tree(115,35,100);
            tree(47,49,100);
            tree(88,53,100);
            tree(150,35,100);
            tree(128,66,100);
            tree(259,11,100);
            tree(186,25,100);
            tree(227,31,100);
            tree(214,48,100);
            tree(249,58,100);
            tree(183,69,100);
            tree(154,78,100);            
            tree(103,78,100);  
            tree(54,78,100);  
            tree(7,78,100);  
            tree(24,100,100);  
            tree(73,108,100);  
            tree(126,104,100);  
            tree(101,115,100);  
            tree(7,126,100); 
            tree(43,128,100);  
            tree(76,144,100);  
            tree(25,157,100);  
            tree(52,162,100);  
            tree(3,184,100);  
            tree(35,197,100);  
            tree(13,227,100);  
            tree(4,261,100); 
            tree(4,301,100); 
            tree(0,435,100); 
            tree(17,464,100); 
            tree(4,494,100); 
            tree(46,494,100); 
            tree(450,-8,100);
            tree(548,-8,100);
            tree(584,11,100);
            tree(558,29,100);
            tree(585,52,100);
            tree(577,83,100);
            tree(598,104,100);
            tree(591,145,100);
            tree(582,182,100);
            tree(596,221,100);
            tree(584,256,100);
            tree(584,286,100);
            tree(564,317,100);
            tree(594,325,100);
            tree(535,329,100);
            tree(503,336,100);
            tree(466,349,100);
            tree(559,361,100);
            tree(590,366,100);
            tree(519,373,100);
            tree(482,380,100);
            tree(427,366,100);
            tree(405,385,100);
            tree(450,391,100);
            tree(562,391,100);
            tree(514,398,100);
            tree(478,402,100);
            tree(436,412,100);
            tree(602,410,100);
            tree(552,419,100);
            tree(504,428,100);
            tree(468,439,100);
            tree(586,439,100);
            tree(535,451,100);
            tree(502,462,100);
            tree(564,467,100);
            tree(603,474,100);
            tree(531,493,100);
            tree(576,503,100);
            
            tree(272,490,100);
            tree(242,504,100);
            tree(303,504,100);
            tree(275,518,100);
            
            building(383,431,150);
            
            animal(297,191,35);
            animal(308,221,35,-1);
            animal(392,288,35);
            animal(404,309,35,-1);
            animal(369,318,35,-1);
            animal(404,482,35);
            animal(327,457,35,-1);
            animal(71,435,35,-1);
            animal(251,33,45);
            
           
            
            fill(255, 255, 255,20);
            ellipse(35,387,50,20);
            
            
            
        },
        track: [
                [
                [500,0],
                [500,117],
                [233,162],
                [282,306],
                [-10,401],
            ],
            [
                [215,108],
                [282,306],
                [-10,401],    
            ],
        ],
        waves: [
            
            ],
        
        
    },//2) ironwood forest
    {
        scene: function(){
            background(112, 189, 45);
            
            noStroke();
            
            stroke(158, 128, 38);
            strokeWeight(75);
            line(424,98,376,133);
            line(243,134,376,133);
            line(252,134,213,133);
            line(153,187,213,133);
            line(126,148,213,287);
            line(286,288,213,287);
            line(487,288,411,287);
            line(487,288,495,381);
            line(379,426,592,423);
            
            stroke(62, 123, 199);
            line(239,91,239,-32);
            line(239,91,340,185);
            line(349,289,340,185);
            line(349,289,340,499);
            
            noFill();
            strokeWeight(61);
            stroke(143, 115, 59);
            arc(348,293,107,50,180,360);
            strokeWeight(20);
            stroke(128, 103, 54);
            arc(348,310,129,63,180,360);
            arc(348,270,129,63,197,339);
            
            
            noStroke();
            
            fill(110, 110, 110);
            ellipse(303,104,15,15);
            ellipse(322,117,15,15);
            ellipse(340,133,15,15);
            ellipse(362,151,15,15);
            ellipse(360,137,10,10);
            ellipse(319,103,10,10);
            ellipse(324,134,10,10);
            ellipse(342,155,15,15);
            ellipse(325,151,15,15);
            ellipse(303,127,15,15);
            ellipse(306,145,10,10);
            ellipse(289,155,15,15);
            ellipse(285,116,15,15);
            ellipse(285,132,10,10);
            ellipse(294,140,10,10);
            ellipse(266,140,15,15);
            ellipse(266,107,15,15);
            ellipse(248,122,15,15);
            ellipse(266,123,10,10);
            ellipse(247,141,10,10);
            ellipse(269,157,10,10);
            ellipse(221,125,15,15);
            ellipse(251,156,15,15);
            ellipse(229,147,10,10);
            
            pushMatrix();
            translate(491,91);
            rotate(93);
            
            ellipse(303,104,15,15);
            ellipse(339,104,15,15);
            ellipse(359,118,15,15);
            ellipse(359,94,15,15);
            ellipse(327,90,15,15);
            ellipse(345,85,10,10);
            ellipse(322,117,15,15);
            ellipse(340,133,15,15);
            ellipse(362,151,15,15);
            ellipse(360,137,10,10);
            ellipse(319,103,10,10);
            ellipse(324,134,10,10);
            ellipse(342,155,15,15);
            ellipse(325,151,15,15);
            ellipse(303,127,15,15);
            ellipse(306,145,10,10);
            ellipse(289,155,15,15);
            ellipse(285,116,15,15);
            ellipse(285,132,10,10);
            ellipse(294,140,10,10);
            ellipse(266,140,15,15);
            ellipse(266,107,15,15);
            ellipse(248,122,15,15);
            ellipse(266,123,10,10);
            ellipse(247,141,10,10);
            ellipse(269,157,10,10);
            ellipse(221,125,15,15);
            ellipse(251,156,15,15);
            ellipse(229,147,10,10);
            
            popMatrix();
            
            fill(255, 255, 255,50);
            ellipse(200,100,50,50);
            ellipse(240,92,50,50);
            ellipse(283,96,50,50);
            ellipse(268,73,50,50);
            ellipse(218,74,50,50);
            
            tree(67,39,100);
            tree(22,39,100);
            tree(138,52,100);
            tree(106,52,100);
            tree(20,68,100);
            tree(57,68,100);
            tree(100,68,100);
            tree(131,78,100);
            tree(180,67,100);
            tree(160,85,100);
            tree(-4,85,100);
            tree(40,88,100);
            tree(84,94,100);
            tree(103,112,100);
            tree(12,112,100);
            tree(59,122,100);
            tree(24,138,100);
            tree(59,153,100);
            tree(16,164,100);
            tree(48,192,100);
            tree(9,201,100);
            tree(41,220,100);
            tree(59,241,100);
            tree(14,241,100);
            tree(33,270,100);
            tree(78,281,100);
            tree(-1,281,100);
            tree(41,305,100);
            tree(3,321,100);
            tree(72,321,100);
            tree(42,341,100);
            tree(10,355,100);
            tree(78,355,100);
            tree(47,378,100);
            tree(6,392,100);
            tree(90,392,100);
            tree(127,407,100);
            tree(40,407,100);
            tree(80,416,100);
            tree(106,430,100);
            tree(11,430,100);
            tree(47,445,100);
            tree(75,459,100);
            tree(143,442,100);
            tree(120,459,100);
            tree(20,459,100);
            tree(43,480,100);
            tree(170,480,100);
            tree(140,483,100);
            tree(98,491,100);
            tree(5,491,100);
            tree(70,491,100);
            tree(211,491,100);
            tree(251,499,100);
            tree(293,510,100);
            
            tree(588,-6,100);
            tree(549,-6,100);
            tree(510,-6,100);
            tree(474,2,100);
            tree(436,2,100);
            tree(397,2,100);
            tree(294,-5,100);
            tree(319,7,100);
            tree(353,10,100);
            tree(567,27,100);
            tree(524,34,100);
            tree(490,34,100);
            tree(456,41,100);
            tree(417,41,100);
            tree(375,41,100);
            tree(601,41,100);
            tree(568,62,100);
            tree(536,65,100);
            tree(497,70,100);
            tree(456,70,100);
            tree(613,70,100);
            tree(596,86,100);
            tree(560,93,100);
            tree(523,101,100);
            tree(484,101,100);
            tree(581,116,100);
            tree(538,130,100);
            tree(501,130,100);
            tree(580,151,100);
            tree(545,161,100);
            tree(584,180,100);
            
            tree(597,312,100);
            tree(579,334,100);
            tree(601,349,100);
            
            tree(393,303,100);
            tree(431,314,100);
            tree(414,329,100);
            tree(294,317,100);
            tree(259,326,100);
            
            animal(217,193,35);
            animal(131,279,35);
            animal(113,254,35);
            animal(144,257,35,-1);
            animal(182,12,35,-1);
            animal(368,227,35);
            
            
            
            fill(255, 255, 255,20);
            ellipse(561,425,50,20);
            
            
            
        },
        track: [
            [
                [424,98],
                [376,133],
                [350,120],
                [318,135],
                [290,120],
                [265,138],
                [243,134],
                [153,187],
                [200,270],
                [250,280],
                [275,280],
                [330,260],
                [370,260],
                [425,280],
                [475,280],
                [495,425],
                [650,425],
                
                
                
            ],
            [
                [133,147],
                [200,270],
                [250,280],
                [275,280],
                [330,260],
                [370,260],
                [425,280],
                [475,280],
                [495,425],
                [650,425],
                
            ],
            [
                [350,320],
                [330,340],
                [370,360],
                [330,380],
                [370,400],
                [350,425],
                [650,425],
                
            ],
            
        ],
        waves: [],
    
        
    },//3) pebblestone river
    {
        scene: function(){
            background(113, 171, 63);
            noStroke();
            
            noFill();
            stroke(140, 116, 43);
            strokeWeight(75);
            line(300,0,300,100);
            ellipse(300,250,400,300);
            line(300,400,300,500);
            
            noStroke();
            
            
            
            
            fill(255, 255, 255,20);
            ellipse(300,480,50,20);
            
            tree(300,159,150,"pine");
            tree(338,178,150,"pine");
            tree(247,181,150,"pine");
            tree(293,208,150,"pine");
            tree(381,208,150,"pine");
            tree(213,215,150,"pine");
            tree(250,233,150,"pine");
            tree(337,227,150,"pine");
            tree(388,245,150,"pine");
            tree(293,263,150,"pine");
            tree(214,263,150,"pine");
            tree(337,269,150,"pine");
            tree(256,282,150,"pine");
            tree(367,281,150,"pine");
            tree(311,293,150,"pine");
            
            tree(521,3,100,"pine");
            tree(486,-4,100,"pine");
            tree(562,5,100,"pine");
            tree(536,9,100,"pine");
            tree(505,16,100,"pine");
            tree(587,13,100,"pine");
            tree(561,34,100,"pine");
            tree(535,43,100,"pine");
            tree(590,43,100,"pine");
            tree(567,58,100,"pine");
            tree(598,76,100,"pine");
            
            tree(33,11,100,"pine");
            tree(-2,11,100,"pine");
            tree(109,-9,100,"pine");
            tree(180,-12,100,"pine");
            tree(152,-16,100,"pine");
            tree(165,-5,100,"pine");
            tree(128,-1,100,"pine");
            tree(93,4,100,"pine");
            tree(67,10,100,"pine");
            tree(44,10,100,"pine");
            tree(14,18,100,"pine");
            tree(58,33,100,"pine");
            tree(24,44,100,"pine");
            tree(39,53,100,"pine");
            tree(7,65,100,"pine");
            
            tree(7,395,100,"pine");
            tree(32,409,100,"pine");
            tree(61,430,100,"pine");
            tree(8,433,100,"pine");
            tree(34,444,100,"pine");
            tree(85,451,100,"pine");
            tree(34,473,100,"pine");
            tree(61,475,100,"pine");
            tree(8,479,100,"pine");
            tree(85,479,100,"pine");
            tree(113,479,100,"pine");
            tree(38,510,100,"pine");
            
            tree(591,425,100,"pine");
            tree(571,437,100,"pine");
            tree(587,454,100,"pine");
            tree(544,464,100,"pine");
            tree(563,485,100,"pine");
            tree(523,485,100,"pine");
            tree(588,485,100,"pine");
            tree(542,506,100,"pine");
            
            tree(552,206,100,"pine");
            tree(559,236,100,"pine");
            tree(448,226,100,"pine");
            tree(148,226,100,"pine");
            tree(159,255,100,"pine");
            tree(53,255,100,"pine");
            tree(23,148,100,"pine");
            tree(251,19,100,"pine");
            tree(356,-6,100,"pine");
            //tree(351,407,100,"pine");
            
            animal(177,199,45,1,"ram");
            animal(424,296,45,-1,"ram");
            animal(455,459,45,1,"ram");
            animal(35,303,45,-1,"ram");
            
        },
        track: [
        
            [
               [300,0], 
               [300,80], 
               [140,150], 
               [100,250],
               [140,350], 
               [300,420], 
               [300,600],
            ],
            [
               [300,0], 
               [300,80], 
               [460,150], 
               [500,250],
               [460,350], 
               [300,420], 
               [300,600],
            ],
            [
               [430,0], 
               [390,80], 
               [460,150], 
               [500,250],
               [460,350], 
               [300,420], 
               [300,600],
            ],
            [
               [80,70], 
               [80,90], 
               [134,110], 
               [140,150], 
               [100,250],
               [140,350], 
               [300,420], 
               [300,600],
            ],
            
        ],
        waves:[],
        
        
    },//4) grove of giants
    {
        scene: function(){
            background(113, 171, 63);
            noStroke();
            
            noFill();
            stroke(140, 116, 43);
            strokeWeight(100);
            line(300,0,300,96);
            strokeWeight(75);
            line(300,0,300,500);
            line(300,200,100,200);
            line(4,200,100,200);
            strokeCap(SQUARE);
            arc(300,200,400,400,90,180);
            strokeCap(ROUND);
            line(300,200,600,200);
            
            noStroke();
            
            
            
            fill(255, 255, 255,20);
            ellipse(300,480,50,20);
            
            fill(0, 0, 0,50);
            rect(262,31,76,20);
            rect(250,31,91,35);
            rect(250,31,111,50);
            rect(250,31,111,65);
            
            fill(196, 187, 149);
            rect(-21,0,273,64);
            rect(342,0,171,64);
            
            fill(179, 168, 125);
            rect(-21,62,267,50);
            rect(353,62,186,50,50);
            
            rect(-15,-15,75,50,20);
            rect(90,-15,75,50,20);
            rect(405,-15,75,50,20);
            
            stroke(179, 168, 125);
            strokeWeight(50);
            noFill();
            strokeCap(SQUARE);
            arc(300,112,146,212,181,360);
            noStroke();
            strokeCap(ROUND);
            
            
            tree(536,79,100,"pine");
            tree(567,90,100,"pine");
            tree(155,207,100,"pine");
            tree(175,386,100,"pine");
            tree(150,397,100,"pine");
            tree(56,427,100,"pine");
            tree(463,313,100,"pine");
            tree(488,327,100,"pine");
            tree(464,346,100,"pine");
            tree(537,439,100,"pine");
            
            animal(238,146,45,-1,"dead");
            animal(546,145,45,1,"dead");
            animal(385,337,45,-1,"dead");
            
            debri(300,200,"column");
            debri(72,122,"column",-1);
            debri(452,494,"column");
            debri(408,117,"rubble");
            debri(233,319,"rubble",-1);
            debri(511,389,"rubble",-1);
            debri(599,319,"rubble");
            debri(559,27,"rubble",-1);
            
            
            animal(65,134,45,1,"dead");
            
        },
        track: [
            [
                [300,50],
                [300,160],
                [220,200],
                [100,200],
                [130,300],
                [160,330],
                [160,330],
                [260,390],
                [300,390],
                [300,550],
            ],    
            [
                [0,200],
                [100,200],
                [130,300],
                [160,330],
                [160,330],
                [260,390],
                [300,390],
                [300,550],
            ],    
            [
                [600,200],
                [380,200],
                [300,240],
                [300,550],
            ],    
            [
                [300,50],
                [300,550],
            ],    
        ],
        waves:[],
        
        
    },//5) ruins of caltaria
    {
        scene: function(){
            background(130, 186, 58);
            noStroke();
            
            noFill();
            stroke(163, 107, 47);
            strokeWeight(75);
            line(0,130,153,130);
            line(222,206,153,130);
            line(222,206,324,206);
            line(392,273,324,206);
            line(392,273,466,273);
            line(533,332,466,273);
            line(533,332,600,332);
            line(442,101,324,206);
            line(442,101,600,101);
            
            noStroke();
            
            
            
            fill(255, 255, 255,20);
            ellipse(567,332,50,20);
            
           
            tree(263,-10,150,"jungle");
            tree(76,-22,150,"jungle");
            tree(184,-9,150,"jungle");
            tree(125,-2,150,"jungle");
            tree(224,19,150,"jungle");
            tree(442,-19,150,"jungle");
            tree(501,-19,150,"jungle");
            tree(560,-11,150,"jungle");
            tree(385,-9,150,"jungle");
            tree(326,4,150,"jungle");
            tree(278,34,150,"jungle");
            
            tree(122,218,150,"jungle");
            tree(150,249,150,"jungle");
            tree(89,249,150,"jungle");
            tree(41,258,150,"jungle");
            tree(197,287,150,"jungle");
            tree(123,287,150,"jungle");
            tree(62,296,150,"jungle");
            tree(4,296,150,"jungle");
            tree(158,317,150,"jungle");
            tree(237,317,150,"jungle");
            tree(105,329,150,"jungle");
            tree(35,338,150,"jungle");
            tree(196,344,150,"jungle");
            tree(290,344,150,"jungle");
            tree(-14,344,150,"jungle");
            tree(78,371,150,"jungle");
            tree(142,382,150,"jungle");
            tree(242,382,150,"jungle");
            tree(18,382,150,"jungle");
            tree(198,396,150,"jungle");
            tree(306,396,150,"jungle");
            tree(363,412,150,"jungle");
            tree(468,391,150,"jungle");
            tree(71,414,150,"jungle");
            tree(26,439,150,"jungle");
            tree(117,433,150,"jungle");
            tree(74,473,150,"jungle");
            tree(11,489,150,"jungle");
            
            
            animal(332,308,60,1.5,"monkey");
            animal(545,452,60,-1.5,"monkey");
            animal(530,54,60,-1.5,"monkey");
            animal(201,372,60,-1.5,"monkey");
            animal(125,263,60,1.5,"monkey");
            
            debri(430,210,"rubble2",1);
            debri(371,352,"rubble2",-1);
            debri(260,480,"rubble2",1);
            debri(222,108,"rubble2",-1);
            debri(28,14,"rubble2",1);
            
            fill(255, 255, 255,20);
            rect(-25,0,219,50,50);
            rect(-70,19,219,50,50);
            rect(-25,290,219,50,50);
            rect(-62,317,219,50,50);
            rect(-105,256,219,50,50);
            rect(405,474,219,50,50);
            rect(449,442,219,50,50);
            
            
        },
        track: [
            [
                [0,130],
                [150,130],
                [210,200],
                [320,200],
                [390,270],
                [470,270],
                [540,330],
                [660,330],
            ],
            [
                [600,100],
                [440,100],
                [330,200],
                [390,270],
                [470,270],
                [540,330],
                [660,330],    
            ],
        ],
        waves:[],
    
        
    },//6) creepvine jungle
    {
        scene: function(){
            background(130, 186, 58);
            noStroke();
            
            noFill();
            stroke(163, 107, 47);
            strokeWeight(75);
            line(300,0,300,100);
            line(100,200,300,100);
            line(100,200,100,300);
            line(200,400,100,300);
            line(200,400,200,500);
            line(200,400,400,400);
            line(500,300,400,400);
            line(500,300,600,300);
            noStroke();
            
            fill(0, 0, 0,20);
            ellipse(545,240,75,25);
            ellipse(545,369,75,25);
            ellipse(476,438,75,25);
            ellipse(373,464,75,25);
            ellipse(283,464,75,25);
            ellipse(252,340,75,25);
            ellipse(389,106,75,25);
            ellipse(106,117,75,25);
            ellipse(48,363,75,25);
            ellipse(116,464,75,25);
            
            fill(255, 255, 255,20);
            ellipse(200,479,50,20);
            
            debri(290,60,"bone",-1);
            debri(302,38,"bone",1);
           
            fill(0, 0, 0,30);
            rect(258,0,75,30);
            rect(258,0,75,40);
            rect(258,0,75,50);
            rect(258,0,75,60);
            rect(258,0,75,70);
            
            tree(256,-31,150,"jungle");
            tree(215,2,150,"jungle");
            tree(330,7,150,"jungle");
            tree(361,13,150,"jungle");
            tree(258,13,150,"jungle");
            tree(160,13,150,"jungle");
            tree(108,13,150,"jungle");
            tree(67,23,150,"jungle");
            tree(21,30,150,"jungle");
            tree(2,72,150,"jungle");
            tree(420,14,150,"jungle");
            tree(476,27,150,"jungle");
            tree(529,27,150,"jungle");
            tree(571,33,150,"jungle");
            tree(513,67,150,"jungle");
            tree(562,78,150,"jungle");
            tree(608,93,150,"jungle");
            tree(585,134,150,"jungle");
            
            tree(192,44,150,"jungle");
            tree(19,112,150,"jungle");
            tree(19,163,150,"jungle");
            tree(4,218,150,"jungle");
            tree(-3,269,150,"jungle");
            tree(4,419,150,"jungle");
            tree(36,452,150,"jungle");
            tree(25,491,150,"jungle");
            tree(81,521,150,"jungle");
            
            building(404,245,100,"hut");
            building(269,210,100,"hut");
            building(478,146,100,"hut");
            building(583,499,100,"hut");
            
            animal(174,300,60,1.5,"monkey");
            animal(112,413,60,-1.5,"monkey");
            animal(456,487,60,1.5,"monkey");
            animal(478,99,60,1.5,"monkey");

            debri(369,276,"skull",1);
            debri(220,261,"skull",-1);
            debri(452,178,"skull",-1);
            debri(340,78,"skull",1);
            debri(561,427,"skull",1);
            
            debri(406,238,"bone",-1);
            debri(404,238,"bone",1);
            debri(294,268,"bone",-1);
            debri(385,149,"bone",1);
            debri(516,480,"bone",-1);
            
            debri(333,209,"rubble2",1);
            debri(359,339,"rubble2",-1);
            debri(176,228,"rubble2",1);
            debri(328,486,"rubble2",1);
            
            
            
        },
        track: [
            [
                [300,40],   
                [300,100],
                [100,200],
                [100,300],
                [200,400],
                [200,660],
            ],
            [
                [600,300],    
                [500,300],  
                [400,400],
                [200,400],
                [200,660],
            ],
            [
                [480,170],    
                [500,300],  
                [400,400],
                [200,400],
                [200,660],   
            ],
            [
                [405,270],  
                [400,400],
                [200,400],
                [200,660],    
            ],
            [
                [270,240],  
                [150,350],
                [200,400],
                [200,660],        
            ],
            [
                [50,200],
                [100,200],
                [100,300],
                [200,400],
                [200,660],    
            ],
            
        ],
        waves:[],
    
        
    },//7) mak'qua village
    {
        scene: function(){
            background(79, 79, 79);
            noStroke();
            
            fill(97, 97, 97);
            rect(0,70,200,600);
            fill(97, 97, 97);
            rect(400,8,249,600);
            fill(115, 115, 115);
            rect(450,250,249,600);
            fill(115, 115, 115);
            rect(176,261,249,600);
            
            fill(130, 186, 58);
            ellipse(0,70,400,400);
            ellipse(0,500,300,300);
            ellipse(300,250,250,250);
            ellipse(600,500,400,400);
            ellipse(600,250,300,300);
            ellipse(600,0,400,400);
            
            noFill();
            stroke(163, 107, 47);
            strokeWeight(75);
            line(50,0,50,100);
            line(100,150,50,100);
            line(243,289,300,274);
            line(372,203,300,274);
            line(507,77,459,121);
            line(507,77,550,77);
            line(550,77,550,502);
            strokeCap(SQUARE);
            stroke(196, 131, 61);
            line(100,150,234,274);
            line(372,203,459,121);
            strokeCap(ROUND);
            
            noStroke();
            
            
            
            
            fill(255, 255, 255,20);
            ellipse(550,479,50,20);
            
            
            tree(6,0,150,"jungle");
            tree(95,-19,150,"jungle");
            tree(144,-2,150,"jungle");
            tree(17,111,150,"jungle");
            tree(17,331,150,"jungle");
            tree(66,349,150,"jungle");
            tree(20,397,150,"jungle");
            tree(122,447,150,"jungle");
            tree(494,149,150,"jungle");
            tree(509,199,150,"jungle");
            tree(497,295,150,"jungle");
            tree(456,10,150,"jungle");
            tree(561,-4,150,"jungle");
            
            debri(25,248,"rubble2");
            debri(67,479,"rubble2",-1);
            debri(269,209,"rubble2",-1);
            debri(478,238,"rubble2",-1);
            debri(478,437,"rubble2",1);
            
        },
        track: [
            [
                [50,0],
                [50,100],
                [250,280],
                [300,270],
                [500,70],
                [550,90],
                [550,560],
            ],
            [
                [210,490],
                [210,330],
                [250,280],
                [300,270],
                [500,70],
                [550,90],
                [550,560],    
            ],
            [
                [510,0],
                [510,70],
                [550,90],
                [550,560],
            ],
        ],
        waves:[],
    
        
    },//8) crimson chasms
    {
        scene: function(){
            background(130, 186, 58);
            noStroke();
            fill(79, 79, 79);
            rect(0,0,600,224);
            fill(130, 186, 58);
            ellipse(600,250,330,300);
            ellipse(0,250,422,400);
            
            noFill();
            stroke(163, 107, 47);
            strokeWeight(75);
            line(0,130,100,130);
            line(150,200,100,130);
            line(150,200,150,350);
            line(200,400,150,350);
            line(200,400,200,500);
            line(200,400,350,400);
            line(350,400,400,350);
            line(400,200,400,350);
            line(600,350,400,350);
            line(400,350,400,350);
            
            noStroke();
            
            debri(396,203,"bone",-1);
        
            for(var i = 0; i < 50; i+=10){
                fill(0, 0, 0,50);
                rect(363,159,75,20+i);
            }
            
            fill(224, 156, 9);
            rect(259,78,100,146,25);
            rect(334,78,127,87);
            rect(437,78,100,146,25);
            
            stroke(184, 131, 7);
            strokeWeight(30);
            noFill();
            arc(400,217,100,128,180,360);
            
            noStroke();
            
            fill(184, 131, 7);
            rect(247,203,116,30,50);
            rect(436,203,116,30,50);
            
            leaf(520,78,54,2);
            leaf(489,80,69,2);
            leaf(458,80,81,2);
            leaf(273,83,114,2);
            leaf(304,80,110,2);
            leaf(339,80,96,2);
            leaf(371,80,90,2);
            leaf(429,80,90,2);
            leaf(400,80,90,2);
            
            
            
            
            
            fill(255, 255, 255,20);
            ellipse(200,480,50,20);
            
           
            tree(228,199,150,"jungle");
            tree(291,204,150,"jungle");
            tree(261,226,150,"jungle");
            tree(577,154,150,"jungle");
            tree(532,183,150,"jungle");
            tree(583,203,150,"jungle");
            tree(583,406,150,"jungle");
            tree(577,471,150,"jungle");
            tree(360,448,150,"jungle");
            tree(404,469,150,"jungle");
            
            building(491,496,100,"hut");
            building(399,36,100,"hut");
            building(-15,324,100,"hut");
            building(25,450,100,"hut");
            
            debri(354,247,"rubble2");
            debri(470,234,"rubble2",-1);
            debri(562,286,"rubble2",1);
            debri(329,43,"rubble2",-1);
            debri(149,134,"rubble2",-1);
            debri(63,235,"rubble2",1);
            debri(24,484,"rubble2",-1);
            
            debri(101,484,"skull",1);
            debri(132,407,"skull",-1);
            debri(276,348,"skull",1);
            debri(426,415,"skull",-1);
            debri(284,289,"bone",1);
            debri(235,276,"bone",1);
            debri(481,264,"bone",-1);
            debri(461,57,"bone",1);
            debri(97,89,"bone",1);
            debri(70,329,"bone",-1);
        },
        track: [
            [
                [0,130],   
                [100,130],
                [150,200],
                [150,350],
                [200,400],
                [200,560],
            ],
            [
                [600,350],
                [400,350],
                [350,400],
                [200,400],
                [200,560],    
            ],
            [
                [400,190],
                [400,350],
                [350,400],
                [200,400],
                [200,560],        
            ],
        ],
        waves:[],
    
        
    },//9) golden city
    {
        scene: function(){
            background(92, 92, 92);
            stroke(77, 77, 77);
            strokeWeight(75);
            line(300,0,300,100);
            line(100,200,300,100);
            line(460,200,460,0);
            line(100,200,300,400);
            line(460,200,300,400);
            line(300,500,300,400);
            noStroke();
            
            
            
            fill(255, 255, 255,20);
            ellipse(300,479,50,20);
            
            tree(294,260,100,"enzograss");
            tree(221,15,100,"enzograss");
            tree(169,0,100,"enzograss");
            tree(175,38,100,"enzograss");
            tree(533,2,100,"enzograss");
            tree(591,35,100,"enzograss");
            tree(551,259,100,"enzograss");
            tree(570,302,100,"enzograss");
            tree(519,287,100,"enzograss");
            tree(538,324,100,"enzograss");
            tree(570,361,100,"enzograss");
            tree(518,370,100,"enzograss");
            tree(544,411,100,"enzograss");
            tree(224,437,100,"enzograss");
            tree(37,270,100,"enzograss");
            tree(5,233,100,"enzograss");
            tree(17,89,100,"enzograss");
            
            debri(403,125,"rubble3",1);
            debri(383,58,"rubble3",-1);
            debri(534,78,"rubble3",1);
            debri(556,189,"rubble3",-1);
            debri(556,478,"rubble3",-1);
            debri(78,442,"rubble4",1);
            debri(14,356,"rubble4",-1);
            debri(72,42,"rubble4",-1);
            
            
            
            
        },
        track: [
            [
                [300,0],    
                [300,100],  
                [100,200],  
                [300,400],  
                [300,550],  
            ],
            [
                [450,0],    
                [450,200],  
                [300,400],  
                [300,550],  
            ],
            [
                [600,350],    
                [400,270],  
                [300,400],  
                [300,550],      
            ],
            [
                [0,200],  
                [100,200],  
                [300,400],  
                [300,550],     
            ],
        ],
        waves: [],
        
    },//10) the wastes
    {
        scene: function(){
            background(92, 92, 92);
            stroke(77, 77, 77);
            strokeWeight(75);
            line(0,100,300,100);
            line(400,200,300,100);
            line(400,200,400,300);
            line(300,400,400,300);
            line(300,400,300,500);
            line(400,250,530,250);
            line(530,0,530,250);
            
            noStroke();
            
            

            fill(255, 255, 255,20);
            ellipse(300,479,50,20);
            
            tree(466,155,100,"enzograss");
            tree(436,13,100,"enzograss");
            tree(302,-7,100,"enzograss");
            tree(166,4,100,"enzograss");
            tree(232,149,100,"enzograss");
            tree(288,281,100,"enzograss");
            tree(127,251,100,"enzograss");
            tree(92,374,100,"enzograss");
            tree(449,374,100,"enzograss");
            tree(586,244,100,"enzograss");
            tree(547,336,100,"enzograss");
            tree(522,446,100,"enzograss");
            
            debri(394,84,"rubble3",1);
            debri(367,30,"rubble3",-1);
            debri(74,41,"rubble3",-1);
            debri(104,205,"rubble3",1);
            debri(45,341,"rubble3",-1);
            debri(485,356,"rubble3",-1);
            debri(564,428,"rubble3",1);
            
            debri(78,464,"rubble4",1);
            debri(211,264,"rubble4",-1);
            debri(625,107,"rubble4",1);
            
            
            
            
            
        },
        track: [
            [
                [0,100],    
                [300,100], 
                [400,200], 
                [400,300], 
                [300,400],
                [300,550],
            ],
            [
                [530,0],
                [530,250],
                [400,250], 
                [400,300], 
                [300,400],
                [300,550],    
            ],
            [
                [0,400],
                [20,400],
                [100,320],
                [70,240],
                [200,200],
                [300,250],
                [400,250], 
                [400,300], 
                [300,400],
                [300,550],        
            ],
            
        ],
        waves: [],
        
    },//11) rift of cinders
    {
        scene: function(){
            background(92, 92, 92);
            stroke(77, 77, 77);
            strokeWeight(75);
            line(0,200,100,200);
            line(200,300,100,200);
            line(200,300,400,300);
            line(500,200,400,300);
            line(500,200,600,200);
            line(300,200,300,500);
            line(0,50,600,50);
            
            noStroke();
            
            fill(56, 56, 56);
            ellipse(221,44,100,100);
            fill(69, 69, 69);
            ellipse(384,44,100,100);
            fill(61, 61, 61);
            ellipse(300,80,200,200);
            fill(69, 69, 69);
            ellipse(384,149,50,50);
            fill(56, 56, 56);
            ellipse(245,129,100,100);
            
            fill(66, 66, 66);
            ellipse(300,168,150,150);
            rect(225,142,150,103,40);
            fill(36, 36, 36);
            ellipse(300,176,100,100);
            
            fill(77, 77, 77);
            rect(263,213,75,32);
            fill(54, 54, 54);
            rect(263,196,75,17);
            fill(41, 41, 41);
            rect(263,180,75,17);
            for(var i = 0; i < 140; i+=20){
                fill(15, 15, 15,50);
                ellipse(300,176,i,i);
            }
    
            
            fill(46, 46, 46);
            textFont(createFont(" Bold"));
            textAlign(CENTER,CENTER);
            textSize(40);
            text("BAISINS",300,52);
            
            

            fill(255, 255, 255,20);
            ellipse(300,479,50,20);
            
            tree(512,106,100,"enzograss");
            tree(105,56,100,"enzograss");
            tree(172,138,100,"enzograss");
            tree(150,317,100,"enzograss");
            tree(481,257,100,"enzograss");
            tree(368,358,100,"enzograss");
            tree(533,336,100,"enzograss");
            tree(236,411,100,"enzograss");
            tree(47,398,100,"enzograss");
            
            debri(426,185,"rubble3",1);
            debri(442,378,"rubble3",-1);
            debri(566,305,"rubble3",1);
            debri(46,284,"rubble3",-1);
            debri(97,141,"rubble3",1);
            
            debri(109,464,"rubble4",1);
            debri(26,351,"rubble4",-1);
            debri(467,437,"rubble4",1);
            debri(600,407,"rubble4",-1);
            
            
            
            
        },
        track: [
            [
                [150,0],
                [150,50],
                [25,50],
                [25,200],
                [100,200],
                [200,300],
                [300,300],
                [300,550],
            ],
            [
                [450,0],
                [450,50],
                [575,50],
                [575,200],
                [500,200],
                [400,300],
                [300,300],
                [300,550],    
            ],
            [
                [300,200],
                [300,550],
            ],
        ],
        waves: [],
        
    },//12) bean mountain
];

var g = {
    levels: [],
    enemies: [],
    towers: [],
    troops: [],
    icons: [],
};

if(g.levels.length === 0 ){
    
    for(var i = 0; i < levels.length; i++){
        levels[i].scene();
        g.levels.push(get(0,0,600,500));
        
    }
    for(var i = 0; i < 22; i++){
        background(0,0,0,0);
        enemyG(20,10,i);
        g.enemies.push(get(0,0,110,155));
    }
    
    for(var i = 0; i < 20; i++){
        background(0,0,0,0);
        towerG(20,10,i);
        g.towers.push(get(0,0,110,85));
    }
    for(var i = 0; i < 6; i++){
        background(0,0,0,0);
        troopG(20,10,i);
        g.troops.push(get(0,0,60,60));
    }
    for(var i = 0; i < 4; i++){
        background(0,0,0,0);
        iconG(25/2,25/2,i);
        g.icons.push(get(0,0,25,25));
    }
    
}
var level = saveCode[0] || 0;

var trackColors = [
    color(201, 38, 38),
    color(37, 124, 199),
    color(59, 199, 37),
    color(199, 145, 37),
];

/**  
   


var buttonPause = 0;
var trans = -100;

var orange1 = color(245, 245, 245);
var orange2 = color(56, 39, 7); // these colors are for easy refrence, so that colors can be exactly the same. ;)

var particles = []; //particle array

var Particle = function(x, y, s, o, t){
    this.x = x;
    this.y = y;
    this.o = 255;
    this.t = random(-100, 100);
    this.xv = random(-1, 1);
    this.yv = random(-1, 1);
    this.c = [0,0,0];

};

Particle.prototype.display = function() {
    pushMatrix();

    translate(this.x, this.y);
    rotate(this.t);

    noStroke();
    fill(this.c[0],this.c[1],this.c[2],this.o);
    rect(-5, -5, 5, 5, 20);
    
    popMatrix();

    this.t += 1;
    this.o -= 5;
    
    this.x += this.xv;
    this.y += this.yv;
};

Particle.prototype.dead = function(){
    if(this.o < 0){
        return true;
    }
};

var things = [];

var Thing = function(x,y) {
   
   this.x = x;
   this.y = y;
   
   this.xx = random(-1,1);
   this.yy = random(-1,1);
   
   this.s = random(5,25);

   this.c = [0,0,0];
   this.o = 0;
   
   this.r = random(-200,200);
   
   this.t = 0;
   
    this.shape = [rect,ellipse];
    this.shapeR = random(-1,1);
    this.shapeFloor = ceil(this.shapeR); //just to be savage I didn't use floor. :P
   
};

Thing.prototype.draw = function() {
    pushMatrix();
    
    translate(this.x,this.y);
    rotate(this.r);
    
    noStroke();
    fill(this.c[0],this.c[1],this.c[2],this.o);
    this.shape[this.shapeFloor](0,0,this.s,this.s);
    
    popMatrix();
    
    this.r+=random(1);
    this.o++;
    this.t++;
    
    this.x+=this.xx;
    this.y+=this.yy;
    
    if(this.t > 100) {
    this.o-=2;
}
    
};

Thing.prototype.dead = function() {
    if(this.o < 0) {
    return true; //savagery
    }
};

var buttonz = {};
var arcVertex = function(x,y,s,st,sp) {
    for(var i = min(st,sp); i < max(st,sp); i ++) {
        vertex(cos(i) * s/2 + x, sin(i) * s/2 + y);
    }
};
var button = function(x,y,s,textsize,tex,nextScene) {
    var name = x + " " + y + " " + s + " " + tex + " " + nextScene;
    if(!buttonz[name]) {buttonz[name] = {ang: 90};}
    rectMode(CENTER);
    noFill();
    strokeWeight(5);
    stroke(orange1);
    ellipse(x,y,s,s);
    textAlign(CENTER,CENTER);
    textSize(textsize);
    textFont(createFont("arial black"));
    fill(orange2);
    text(tex,x,y);
    
    var xx = cos(buttonz[name].ang) * s/2 + x;
    var yy = sin(buttonz[name].ang) * s/2 + y;
    var x2 = -cos(buttonz[name].ang) * s/2 + x;
    fill(0,0,0,map(buttonz[name].ang,-90,90,0,250));
    beginShape();
    vertex(xx,yy);
    vertex(x2,yy);
    arcVertex(x,y,s,buttonz[name].ang,180-buttonz[name].ang);
    endShape();
    if (dist(mouseX, mouseY, x, y) <= s / 2) {
        cursor(HAND);
        buttonz[name].ang += (-90 - buttonz[name].ang)/20;
        if(mouseIsPressed && buttonz[name].ang < 0) {
            buttonPause = 30;
            trans = 250;
            scene = nextScene; 
            buttonz[name].ang = 90;
        }
    } else {
        buttonz[name].ang += (90 - buttonz[name].ang)/20;
    }

rectMode(CORNER);

};

var transition = function() {
    rectMode(CENTER);
    noStroke();
    fill(0,0,0,trans+50);
    rect(300,250,800,800);
    trans-=10;
};

var callParticles = function() {
     for(var i = particles.length - 1; i > 0; i--){
           var particle = particles[i];
           particle.display();
           
           if(particle.dead() || particle.x > 600 || particle.x < 0 || particle.y > 600 || particle.y < 0){
               particles.splice(i,1);
            }
        }
    
};

var TAbackground = function(){
    noStroke();
    textAlign(CENTER,CENTER);
    textFont(createFont(" Bold"));
    background(250, 250, 250);
    fill(255, 255, 255);
    quad(100,0,200,0,500,500,400,500);
    quad(240,0,220,0,520,500,540,500);
    var screw = function(x,y,r){
        pushMatrix();
        translate(x,y);
        rotate(r);
        fill(214, 214, 214);
        ellipse(0,0,25,25);
        fill(184, 184, 184);
        rectMode(CENTER);
        rect(0,0,14,4);
        rect(0,0,4,14);
        rectMode(CORNER);
        popMatrix();
    };
    screw(20,20);
    screw(20,480);
    screw(580,480);
    screw(580,20);
};



// Where the home bases are
var homebases = {
    0: {x: 50, y: 275, hp: 10000},
    1: {x: 550, y: 275, hp: 10000}
};
{
var coins = 100;
}
// Array shuffling (for the wall thing, and cuz why not)
Array.prototype.shuffle = function() {
    var currentIndex = this.length;
    while(currentIndex !== 0) {
        var ran = ~~random(currentIndex);
        currentIndex --;
        var temp = this[currentIndex];
        this[currentIndex] = this[ran];
        this[ran] = temp;
    }
};
// The background colors
var backColor = color(240, 240, 240);
// {
textAlign(CENTER, CENTER);

var tankz = [], Mine;

var goodColor = color(113, 179, 0);
var badColor = color(255, 111, 0);

/*
The current selection for placement

var selection = {
    id: 2,
    cat: "None" // None means no placement
};
/*
mouseIsReleased function to see if user releases the mouse

var clickTimer = 0;
var mouseIsReleased = function() {
    clickTimer = mouseIsPressed ? 1: (clickTimer - 1);
    return clickTimer >= 0 && !mouseIsPressed;
};
/*
The information of each of the stuffs

var tank_info = {
    // The health of each tank
    hp: "150 250 150 300 350 500 750 2500".split(" "),
    // Speed of tank
    sp: "0.7 0.5 1.5 0.5 2.5 0.4 0.75 0.3".split(" "),
    // Damage of each tank
    da: "10 20 10 25 15 50 2 150".split(" "),
    // Reload time of each tank
    re: "50 75 25 100 30 150 0.1 150".split(" "),
    // Accuracy of each tank (spread)
    ac: "0 0 0 0 0 0 10 0".split(" "),
    // Range of each tower
    ra: "150 150 150 175 200 425 200 250".split(" "),
    // Bullet speed
    bs: "5 4 6 5 7 9 4 5".split(" "),
    // Bullet size
    bz: "10 10 7 15 10 15 20 20".split(" "),
    // Cost of each tower
    co: "50 100 100 200 300 500 500 1000".split(" "),
};
var turret_info = {
    //turret's starting health
    hp: "250 500 500 1000 1500".split(" "),
    // Damage of each turret
    da: "10 25 35 1 75".split(" "),
    // Reload time of each turret
    re: "50 75 50 1 50".split(" "),
    // Accuracy of each turret (spread)
    ac: "0 0 0 15 0".split(" "),
    // Range of each turret
    ra: "200 250 300 300 300".split(" "),
    // Bullet speed
    bs: "5 4 6 10 7".split(" "),
    // Bullet size
    bz: "10 10 7 15 10".split(" "),
    // Cost of each turret
    co: "100 150 300 1000 1500".split(" "),

};
var drone_info = {
    //turret's starting health
    hp: "150 250 500".split(" "),
    sp: "2 1 0.5".split(" "),
    // Damage of each turret
    da: "15 50 50".split(" "),
    // Reload time of each turret
    re: "25 50 50".split(" "),
    // Accuracy of each turret (spread)
    ac: "5 0 0".split(" "),
    // Range of each turret
    ra: "200 250 300".split(" "),
    // Bullet speed
    bs: "10 10 12".split(" "),
    // Bullet size
    bz: "12 15 20".split(" "),
    // Cost of each turret
    co: "200 300 1000".split(" "),

};

var mine_info = {
    da: "250 500".split(" "),
    co: "250 500".split(" "),
};
var wall_info = {
    // Health
    hp: "3000 4500 5175 5175 7000".split(" "),
    // Bounce back
    bo: "5 5 5 5 20".split(" "),
    // Damage
    da: "0 1 1 1 10".split(" "),
    //cost
    co: "250 300 450 500 750".split(" "),
    //mortarColor(for cracks)
    mc: [color(77, 77, 77),color(105, 173, 16),color(209, 209, 209),color(77, 77, 77),color(51, 51, 51)],
};

// Infomation recall function
var information = {
    // Get object of info for a specific tank
    getTank: function(id) {
        var info = {};
        // Loops through each attribute and adds it to end result
        for(var attr in tank_info) {
            info[attr] = ceil(tank_info[attr][id]);
        }
        return info;
    },
    getTurret: function(id) {
        var info = {};
        // Loops through each attribute and adds it to end result
        for(var attr in turret_info) {
            info[attr] = ceil(turret_info[attr][id]);
        }
        return info;
    },
    getDrone: function(id) {
        var info = {};
        // Loops through each attribute and adds it to end result
        for(var attr in drone_info) {
            info[attr] = ceil(drone_info[attr][id]);
        }
        return info;
    },
    getMine: function(id) {
        var info = {};
        // Loops through each attribute and adds it to end result
        for(var attr in mine_info) {
            info[attr] = ceil(mine_info[attr][id]);
        }
        return info;
    },
    getWall: function(id) {
        var info = {};
        for(var i in wall_info) {
            info[i] = ceil(wall_info[i][id]);
        }
        return info;
    },
};

// }

// {

/*
x: x position
y: y position
r: rotation
t: which one
tc: color, optional
tc defaults to color(112, 186, 0)

// unit graphics{
var tankG = function(x,y,r,t,tc){
    noStroke();
    rectMode(CENTER);
    pushMatrix();
    translate(x,y);
    rotate(r);
    tc = tc || color(112, 186, 0);
    switch(t){
        case 0:
            fill(92, 92, 92);
            rect(0,0,40,30,10);
            fill(105, 105, 105);
            rect(2,-3,34,24,11);
            fill(red(tc)-50, green(tc)-50, blue(tc)-50);
            rect(0,17,34,7.5,5);
            rect(0,-17,34,7.5,5);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(0,0,30,30);
            fill(red(tc)-10,green(tc)-10,blue(tc)-10);
            ellipse(1,-2,25,25);
            rect(19,0,30,10);
            fill(red(tc)-20,green(tc)-20,blue(tc)-20);
            rect(31,0,5,12,5);
        break;
        case 1:
            fill(red(tc)-50, green(tc)-50, blue(tc)-50);
            rect(0,0,40,30,10);
            fill(red(tc)-70,green(tc)-70,blue(tc)-70);
            rect(0,17,34,10,5);
            rect(0,-17,34,10,5);
            fill(69, 69, 69);
            ellipse(0,0,35,30);
            fill(82, 82, 82);
            ellipse(1,-2,30,25);
            rect(19,0,30,10);
            fill(74, 74, 74);
            rect(31,0,10,15,3);
        break; 
        case 2:
            fill(92, 92, 92);
            rect(0,0,40,30,10);
            fill(105, 105, 105);
            rect(2,-3,34,24,11);
            fill(red(tc)-50, green(tc)-50, blue(tc)-50);
            rect(0,15,34,7,5);
            rect(0,-15,34,7,5);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(0,0,35,25);
            fill(red(tc)-10,green(tc)-10,blue(tc)-10);
            ellipse(1,-2,30,20);
            rect(19,0,30,10);
            fill(red(tc)-20,green(tc)-20,blue(tc)-20);
            rect(31,0,5,12,5);
            fill(94, 94, 94);
            rect(0,0,10,2);
        break;
        case 3:
            fill(92, 92, 92);
            rect(0,0,40,30,10);
            fill(105, 105, 105);
            rect(2,-3,34,24,11);
            fill(red(tc)-70, green(tc)-70, blue(tc)-70);
            rect(0,17,34,10,5);
            rect(0,-17,34,10,5);
            fill(red(tc)-50,green(tc)-50,blue(tc)-50);
            ellipse(0,0,35,35);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(1,-2,30,30);
            rect(19,0,30,10);
            fill(red(tc)-40,green(tc)-40,blue(tc)-40);
            rect(31,0,10,15,3);
            fill(92, 92, 92);
            arc(5,-5,30,25,-90,0);
            arc(5,5,30,25,0,90);
            arc(-5,5,30,25,90,180);
            arc(-5,-5,30,25,180,270);
            
        break; 
        case 4:
            fill(92, 92, 92);
            rect(-4,0,36,30,10);
            fill(105, 105, 105);
            rect(2,-3,34,24,11);
            fill(red(tc)-70, green(tc)-70, blue(tc)-70);
            rect(0,17,34,10,5);
            rect(0,-17,34,10,5);
            fill(red(tc)-50,green(tc)-50,blue(tc)-50);
            ellipse(0,0,35,35);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(1,-2,30,30);
            rect(19,0,30,10);
            fill(red(tc)-40,green(tc)-40,blue(tc)-40);
            rect(31,0,10,15,3);
            fill(163, 163, 163);
            arc(5,-2,30,32,-114,0);
            arc(5,2,30,32,0,114);
            fill(194, 194, 194);
            arc(0,0,35,35,114,180);
            arc(0,0,35,35,180,246);
            
        break; 
        case 5:
            fill(92, 92, 92);
            rect(-4,0,36,30,10);
            fill(red(tc)-70, green(tc)-70, blue(tc)-70);
            rect(0,17,34,10,5);
            rect(0,-17,34,10,5);
            fill(red(tc)-20,green(tc)-20,blue(tc)-20);
            ellipse(0,0,30,30);
            rect(19,0,30,10);
            fill(red(tc)-40,green(tc)-40,blue(tc)-40);
            rect(31,0,10,15,3);
            fill(89, 89, 89);
            arc(5,-2,34,34,-120,0);
            arc(5,2,34,34,0,120);
            arc(1,0,37,37,120,180);
            arc(1,0,37,37,180,240);
            
        break; 
        case 6:
            fill(92, 92, 92);
            rect(-4,0,36,30,10);
            fill(red(tc)-70, green(tc)-70, blue(tc)-70);
            rect(0,17,34,10,5);
            rect(0,-17,34,10,5);
            fill(red(tc)+50,green(tc)+50,blue(tc)+50);
            ellipse(0,0,30,30);
            rect(19,0,30,10);
            fill(102, 102, 102);
            rect(29,0,15,15,3);
            fill(89, 89, 89,150);
            arc(5,-2,34,34,-120,0);
            arc(5,2,34,34,0,120);
            arc(1,0,37,37,120,180);
            arc(1,0,37,37,180,240);
            fill(red(tc)+50,green(tc)+50,blue(tc)+50);
            ellipse(29,0.34,7,7);
            
        break; 
        case 7:
            fill(92, 92, 92);
            rect(0,0,75,50,15);
            fill(red(tc)-70, green(tc)-70, blue(tc)-70);
            rect(0,30,60,15,50);
            rect(0,-30,60,15,50);
            fill(102, 102, 102);
            rect(43,0,50,20);
            fill(94, 94, 94);
            rect(69,0,5,22,5);
            fill(red(tc)-40, green(tc)-40, blue(tc)-40);
            ellipse(0,0,60,60);
            fill(red(tc)-20, green(tc)-20, blue(tc)-20);
            ellipse(3,-3,50,50);
            rect(36,0,30,30);
            fill(red(tc)-30, green(tc)-30, blue(tc)-30);
            rect(50,0,5,33,5);
            fill(94, 94, 94);
            ellipse(5,-10,20,15);
            ellipse(5,10,20,15);
            rect(47,0,3,20,50);
            rect(37,0,3,20,50);
            rect(27,0,3,20,50);
            fill(0, 0, 0,50);
            ellipse(7,-10,25,20);
            ellipse(8,10,25,20);
            fill(red(tc)-20, green(tc)-20, blue(tc)-20);
            ellipse(-7,0,18,36);
        break; 
    }
    popMatrix();
    rectMode(CORNER);
};
var droneG = function(x,y,r,t,tc){
    tc = tc || color(112, 186, 0);
    noStroke();
    rectMode(CENTER);
    pushMatrix();
    translate(x,y);
    rotate(r);
    switch(t){
        case 0:
            stroke(red(tc)-50,green(tc)-50,blue(tc)-50);
            strokeWeight(4);
            line(-20,-20,20,20);
            line(20,-20,-20,20);
            noStroke();
            fill(92, 92, 92);
            rect(0,0,40,20,10);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(0,0,30,30);
            fill(red(tc)-10,green(tc)-10,blue(tc)-10);
            ellipse(1,-2,25,25);
            fill(0, 0, 0);
            stroke(189, 189, 189);
            strokeWeight(2);
            ellipse(0,0,15,15);
            noStroke();
            fill(255, 255, 255,30);
            ellipse(1,-1,10,10);
            ellipse(2,-2,5,5);
            fill(97, 97, 97);
            ellipse(-20,-20,7,7);
            ellipse(20,-20,7,7);
            ellipse(-20,20,7,7);
            ellipse(20,20,7,7);
            fill(255, 255, 255,100+random(0,50));
            ellipse(-20,-20,20,20);
            ellipse(20,-20,20,20);
            ellipse(-20,20,20,20);
            ellipse(20,20,20,20);
        break;
        case 1:
            stroke(red(tc)-50,green(tc)-50,blue(tc)-50);
            strokeWeight(4);
            line(-20,-20,20,20);
            line(20,-20,-20,20);
            noStroke();
            fill(92, 92, 92);
            rect(0,0,40,20,10);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(0,0,30,30);
            fill(red(tc)-10,green(tc)-10,blue(tc)-10);
            ellipse(1,-2,25,25);
            fill(0, 0, 0);
            stroke(189, 189, 189);
            strokeWeight(2);
            ellipse(0,0,15,15);
            noStroke();
            fill(255, 255, 255,30);
            ellipse(1,-1,10,10);
            ellipse(2,-2,5,5);
            fill(97, 97, 97);
            ellipse(-20,-20,7,7);
            ellipse(20,-20,7,7);
            ellipse(-20,20,7,7);
            ellipse(20,20,7,7);
            fill(255, 255, 255,100+random(0,50));
            ellipse(-20,-20,20,20);
            ellipse(20,-20,20,20);
            ellipse(-20,20,20,20);
            ellipse(20,20,20,20);
            fill(255, 255, 255);
            ellipse(0,0,2,2);
            rotate(frameCount*5);
            fill(61, 61, 61);
            rect(0,0,60,5,50);
            rect(0,0,5,60,50);
        break; 
        case 2:
            fill(79, 79, 79);
            rect(-11,0,80,15,5);
            rect(-22,0,80,5,5);
            fill(red(tc)-45,green(tc)-45,blue(tc)-45);
            ellipse(0,0,85,55);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(4,-4,70,45);
            fill(66, 66, 66);
            ellipse(0,0,30,30);
            rect(0,-28,20,10,5);
            rect(0,28,20,10,5);
            rect(-10,-35,20,5,5);
            rect(-10,35,20,5,5);
            fill(255, 255, 255,150+random(0,50));
            ellipse(-20,-35,5,15);
            ellipse(-20,35,5,15);
            ellipse(-60,0,10,20);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            rotate(frameCount);
            rect(0,0,20,5);
        break;
    }
    popMatrix();
    rectMode(CORNER);
};
var turretG = function(x,y,r,t,tc){
    tc = tc || color(112, 186, 0);
    noStroke();
    rectMode(CENTER);
    pushMatrix();
    translate(x,y);
    rotate(r);
    switch(t){
        case 0:
            fill(82, 82, 82);
            ellipse(0,0,50,50);
            fill(115, 115, 115);
            rect(0,0,10,55,5);
            rect(0,0,55,10,5);
            fill(158, 158, 158);
            ellipse(0,-22,5,5);
            ellipse(0,22,5,5);
            ellipse(-22,0,5,5);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(0,0,35,35);
            fill(red(tc)-10,green(tc)-10,blue(tc)-10);
            ellipse(2,-2,30,30);
            rect(19,0,30,10);
            fill(red(tc)-20,green(tc)-20,blue(tc)-20);
            rect(31,0,5,12,5);
        break;
        case 1:
            fill(red(tc)-60,green(tc)-60,blue(tc)-60);
            ellipse(0,0,50,50);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            rect(0,0,10,55,5);
            rect(0,0,55,10,5);
            fill(red(tc)+10,green(tc)+10,blue(tc)+10);
            ellipse(0,-22,5,5);
            ellipse(0,22,5,5);
            ellipse(-22,0,5,5);
            fill(48, 48, 48);
            ellipse(0,0,35,35);
            fill(64, 64, 64);
            ellipse(2,-2,30,30);
            rect(19,0,30,10);
            fill(56, 56, 56);
            rect(31,0,5,12,5);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            ellipse(0,0,15,15);
            fill(54, 54, 54);
            rotate(45);
            rect(0,0,2,10);
            rect(0,0,10,2);
        break; 
        case 2:
            fill(61, 61, 61);
            ellipse(0,0,50,50);
            fill(112, 112, 112);
            rect(0,0,10,55,5);
            rect(0,0,55,10,5);
            fill(168, 168, 168);
            ellipse(0,-22,5,5);
            ellipse(0,22,5,5);
            ellipse(-22,0,5,5);
            fill(163, 163, 163);
            ellipse(0,0,35,35);
            fill(186, 186, 186);
            ellipse(2,-2,30,30);
            rect(19,0,40,10);
            fill(145, 145, 145);
            rect(37,0,5,12,5);
            rect(29,0,5,12,5);
            rect(21,0,5,12,5);
            fill(red(tc)-60,green(tc)-60,blue(tc)-60);
            ellipse(0,0,15,15);
            fill(204, 204, 204);
            rect(0,0,2,10);
            rect(0,0,10,2);
            fill(red(tc)-60,green(tc)-60,blue(tc)-60);
            ellipse(0,0,4,4);
        break;
        case 3:
            fill(red(tc)-60,green(tc)-60,blue(tc)-60);
            ellipse(0,0,50,50);
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            rect(0,0,10,55,5);
            rect(0,0,55,10,5);
            fill(red(tc)+10,green(tc)+10,blue(tc)+10);
            ellipse(0,-22,5,5);
            ellipse(0,22,5,5);
            ellipse(-22,0,5,5);
            fill(48, 48, 48);
            ellipse(0,0,35,35);
            fill(64, 64, 64);
            ellipse(2,-2,30,30);
            rect(19,0,30,10);
            fill(56, 56, 56);
            rect(31,0,5,12,5);
            fill(red(tc)+60,green(tc)+60,blue(tc)+60);
            scale(-0.6);
            rotate(frameCount*5);
            beginShape();
            vertex(-10,3);
            vertex(3,-23);
            vertex(-1,-3);
            vertex(10,-3);
            vertex(-3,23);
            vertex(1,3);
            endShape();
        break; 
        case 4:
            fill(red(tc)-60,green(tc)-60,blue(tc)-60);
            ellipse(0,0,50,50);
            fill(56, 56, 56);
            rect(0,0,10,55,5);
            rect(0,0,55,10,5);
            fill(red(tc)+50,green(tc)+50,blue(tc)+50);
            ellipse(0,-22,5,5);
            ellipse(0,22,5,5);
            ellipse(-22,0,5,5);
            fill(48, 48, 48);
            ellipse(0,0,35,35);
            fill(64, 64, 64);
            ellipse(2,-2,30,30);
            rect(19,0,30,10);
            fill(56, 56, 56);
            rect(31,0,5,12,5);
            fill(red(tc)+60,green(tc)+60,blue(tc)+60);
            rotate(0);
            fill(red(tc)+random(0,40),green(tc)+random(0,40),blue(tc)+random(0,40));
            ellipse(0,0,25,25);
            fill(255, 255, 255,50);
            ellipse(2,-2,20,20);
            ellipse(5,-5,10,10);
        break; 
    }
    popMatrix();
    rectMode(CORNER);
};
var wallG = function(x,y,r,t,tc){
    tc = tc || color(112, 186, 0);
    noStroke();
    rectMode(CENTER);
    pushMatrix();
    translate(x,y);
    rotate(r);
    switch(t){
        case 0:
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            rect(0,-13,50,25);
            rect(0,0,50,50);
            fill(red(tc)-50,green(tc)-50,blue(tc)-50);
            rect(4,-13,5,25);
            rect(0,-5,50,5);
            rect(0,18,50,5);
            stroke(77, 77, 77);
            strokeWeight(4);
            strokeCap(SQUARE);
            noFill();
            line(-25,0,25,0);
            line(-25,23,25,23);
            line(-23,0,-23,25);
            line(0,0,0,-25);
            strokeCap(ROUND);
        break;
        case 1:
            fill(46, 46, 46);
            rect(0,-13,50,25);
            rect(0,0,50,50);
            fill(31, 31, 31);
            rect(4,-13,5,25);
            rect(0,-5,50,5);
            rect(0,18,50,5);
            stroke(red(tc),green(tc),blue(tc));
            strokeWeight(4);
            strokeCap(SQUARE);
            noFill();
            line(-25,0,25,0);
            line(-25,23,25,23);
            line(-23,0,-23,25);
            line(0,0,0,-25);
            strokeCap(ROUND);
        break; 
        case 2:
            fill(61, 61, 61);
            rect(0,-13,50,25);
            rect(0,0,50,50);
            fill(48, 48, 48);
            rect(4,-13,5,25);
            rect(0,-5,50,5);
            rect(0,18,50,5);
            stroke(199, 199, 199);
            strokeWeight(4);
            strokeCap(SQUARE);
            noFill();
            line(-25,0,25,0);
            line(-25,23,25,23);
            line(-23,0,-23,25);
            line(0,0,0,-25);
            strokeCap(ROUND);
            noStroke();
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            rect(0,11,10,5);
            rect(22.5,-15,5,5);
            rect(-22.5,-15,5,5);
            fill(0, 0, 0,50);
            rect(-2,13,10,5);
            rect(20,-12.5,6,5);
            rect(-24.5,-12.5,5,5);
        break;
        case 3:
            fill(196, 196, 196);
            rect(0,-13,50,25);
            rect(0,0,50,50);
            fill(173, 173, 173);
            rect(4,-13,5,25);
            rect(0,-5,50,5);
            rect(0,18,50,5);
            stroke(89, 89, 89);
            strokeWeight(4);
            strokeCap(SQUARE);
            noFill();
            line(-25,0,25,0);
            line(-25,23,25,23);
            line(-23,0,-23,25);
            line(0,0,0,-25);
            strokeCap(ROUND);
            noStroke();
            fill(red(tc)-30,green(tc)-30,blue(tc)-30);
            rect(0,11,20,10,5);
            (rect)(20,-14,10,10,5,0,0,5);
            (rect)(-20,-14,10,10,0,5,5,0);
        break; 
        case 4:
            fill(red(tc)-60,green(tc)-60,blue(tc)-60);
            rect(0,0,50,50);
            fill(red(tc)-40,green(tc)-40,blue(tc)-40);
            rect(3,-3,40,40);
            strokeWeight(3);
            noFill();
            stroke(0, 0, 0,40);
            rect(-1,-1,47,47);
            noStroke();
            fill(48, 48, 48);
            ellipse(0,0,35,35);
            fill(87, 87, 87);
            ellipse(0,0,25,25);
            fill(255, 255, 255,50);
            ellipse(2,-2,20,20);
            ellipse(5,-5,10,10);
        break; 
    }
    popMatrix();
    rectMode(CORNER);
};
var mineG = function(x,y,r,t,tc){
    tc = tc || color(112, 186, 0);
    noStroke();
    rectMode(CENTER);
    pushMatrix();
    translate(x,y);
    rotate(r);
    switch(t){
        case 0:
            rotate(45);
            fill(99, 99, 99);
            arc(2,2,25,25,0,90);
            arc(-2,2,25,25,90,180);
            arc(2,-2,25,25,270,360);
            arc(-2,-2,25,25,180,270);
            rotate(-45);
            fill(0, 0, 0);
            if(frameCount%100 < 10){
                fill(red(tc),green(tc),blue(tc));
            }
            stroke(189, 189, 189);
            strokeWeight(2);
            ellipse(0,0,15,15);
            noStroke();
            fill(255, 255, 255,30);
            ellipse(1,-1,10,10);
            ellipse(2,-2,5,5);
        break;
        case 1:
            rotate(frameCount*2.5);
            fill(red(tc),green(tc),blue(tc));
            arc(2,2,25+cos(frameCount*5)*10,25+sin(frameCount*5)*10,0,90);
         arc(-2,2,25+cos(frameCount*5)*10,25+sin(frameCount*5)*10,90,180);
        arc(2,-2,25+cos(frameCount*5)*10,25+sin(frameCount*5)*10,270,360);
       arc(-2,-2,25+cos(frameCount*5)*10,25+sin(frameCount*5)*10,180,270);
            rotate(-45);
            fill(0, 0, 0);
            if(frameCount%100 < 10){
                fill(red(tc),green(tc),blue(tc));
            }
            stroke(189, 189, 189);
            strokeWeight(2);
            ellipse(0,0,15,15);
            noStroke();
            fill(255, 255, 255,30);
            ellipse(1,-1,10,10);
            ellipse(2,-2,5,5);
            fill(0, 0, 0,10);
            ellipse(0,0,50,50);
            ellipse(0,0,40,40);
            ellipse(0,0,30,30);
            ellipse(0,0,20,20);
            ellipse(0,0,10,10);
        break; 
    }
    popMatrix();
    rectMode(CORNER);
};
var baseG = function(x,y,r,tc){
    noStroke();
    rectMode(CENTER);
    pushMatrix();
    translate(x,y);
    rotate(r);
    fill(171, 171, 171);
    rect(0,-29,5,100,50);
    fill(214, 214, 214);
    rect(2,-29,2,100,50);
    fill(red(tc)-20,green(tc)-20,blue(tc)-20);
    rect(16,-68,30,15);
    fill(0,0,0,30);
    rect(5,-68,10,15);
    fill(100);
    var dif = 5;
    rect(dif,0,75,50);
    rect(-32+dif,-10,10,50,10);
    rect(dif,-10,25,50,5);
    rect(33+dif,-10,10,50,10);
    fill(82, 82, 82);
    rect(0,0,75,50);
    rect(-32,-10,10,50,10);
    rect(0,-10,25,50,5);
    rect(33,-10,10,50,10);
    fill(red(tc)-20,green(tc)-20,blue(tc)-20);
    ellipse(0,0,35,35);
    fill(tc);
    ellipse(1,-2,30,30);
    fill(82, 82, 82);
    arc(0,-10,20,35,0,90);
    arc(0,-10,20,35,90,180);
    fill(tc);
    arc(-7,-10,14,8,0,181);
    arc(7,-10,14,8,0,180);
    fill(71, 71, 71);
    (rect)(-34,-5,5,60,50,0,0,0);
    rect(0,21,75,5);
    popMatrix();
    rectMode(CORNER);
};
//}
// explosions{
var Pow = function(x,y,s,c){
    this.x = x;
    this.y = y;
    this.ms = s;
    this.o = 200;
    this.s = 0;
    this.color = c;
    this.t = 0;
};
Pow.prototype.update = function(){
    this.t++;
    noStroke();
    (fill)(this.color,this.o);
    ellipse(this.x,this.y,this.s,this.s);
    if(this.t < 50){
        this.s+=dist(this.s,0,this.ms,0)/10;
    }
    else{
        this.o-=3;
    }
    
};
Pow.prototype.poof = function(){
    if(this.o < 0){
        return true;
    }
};
var booms = [];
var Boom = function(x,y,s){
    this.x = x;
    this.y = y;
    this.s = s;
    this.pows = [];
    this.t = 0;
};
Boom.prototype.update = function(){
    this.t++;
    if(this.pows.length < 5 && this.t < 5){
        this.pows.push(new Pow(this.x+random(-this.s/2,this.s/2),this.y+random(-this.s/2,this.s/2),this.s+random(this.s/2,0),color(255, random(0,100), 0)));
    }
    for(var i = this.pows.length-1; i >= 0; i--){
        this.pows[i].update();
        if(this.pows[i].poof()){
            this.pows.splice(i,1);
        }
    }
};
Boom.prototype.poof = function(){
    if(this.t > 10 && this.pows.length === 0){
        return true;
    }
};

//}
// crackz{
var crackG = function(x,y,r,t,col){
    pushMatrix();
    translate(x,y);
    rotate(r);
    strokeCap(SQUARE);
    stroke(col);
    strokeWeight(2);
    switch(t){
        case 0:
            line(12,-25,7,-17);
            line(14,-8,7,-17);
            line(-25,18,-15,14);
            line(-8,18,-15,14);
            line(-10,7,-15,14);
        break;    
        case 1:
            line(12,-25,7,-17);
            line(14,-8,7,-17);
            line(-25,18,-15,14);
            line(-8,18,-15,14);
            line(-10,7,-15,14);
            line(24,15,13,14);
            line(13,14,9,7);
            line(-10,-1,-17,-12);
            line(-9,-17,-17,-12);
        break;    
        case 2:
            line(12,-25,7,-17);
            line(14,-8,7,-17);
            line(13,-8,24,-12);
            line(13,-8,8,1);
            line(-25,18,-15,14);
            line(-8,18,-15,14);
            line(-10,7,-15,14);
            line(-10,7,9,7);
            line(15,-2,9,7);
            line(24,15,13,14);
            line(13,14,9,7);
            line(13,14,-3,23);
            line(-10,-1,-17,-12);
            line(-9,-17,-17,-12);
            line(-9,-17,-18,-24);
            line(-9,-17,-2,-16);
        break;    
    }
    popMatrix();
};
//}
/*
x: x position
y: y position
t: which one

var weeIcon = function(x,y,t){
    pushMatrix();
    translate(x,y);
    rectMode(CENTER);
    fill(217, 217, 217);
    noStroke();
    switch(t){
        case 0:
            rect(0,0,30,25,5);
            ellipse(0,0,30,30);
            rect(0,-18,8,15,2);
            fill(168, 168, 168);
            rect(-10,0,2,25);
            rect(10,0,2,25);
            rect(13,-6,5,2);
            rect(13,6,5,2);
            rect(-13,-6,5,2);
            rect(-13,6,5,2);
        break;
        case 1:
            ellipse(0,0,30,30);
            rect(0,-18,8,15,2);
        break;
        case 2:
            ellipse(0,0,25,25);
            rotate(45);
            rect(0,0,40,5);
            rect(0,0,5,40);
            fill(163, 163, 163);
            ellipse(0,0,10,10);
        break;
        case 3:
            rect(-4,-7,15,10,3);
            rect(10,-7,5,10,3);
            rect(5,7,15,10,3);
            rect(-9,7,5,10,3);
        break;
        case 4:
            arc(-2,-2,25,25,180,270);
            arc(2,-2,25,25,270,360);
            arc(-2,2,25,25,90,180);
            arc(2,2,25,25,0,90);
            rect(0,0,16,16);
            fill(158, 158, 158);
            ellipse(0,0,10,10);
        break;
    }
    rectMode(CORNER);
    popMatrix();
};

// }

// {

// The graphics for each of the thingz (shortcut)
var graphics = {
    "Mine": mineG,
    "Wall": wallG,
    "Drone": droneG,
    "Turret": turretG,
    "Tank": tankG,
};
// The number of types for each category
var num_types = {
    "Tank": 8,
    "Turret": 5,
    "Drone" :3,
    "Wall" : 5,
    "Mine" : 2
};

// Updates one row of shop
var updateRow = function(gx, category){
    // Graphics shortcut
    var gr = graphics[category];
    switch(category){
        case "Tank":
            var shopInfo = information.getTank(selection.id);
        break;    
        case "Turret":
            var shopInfo = information.getTurret(selection.id);
        break;
        case "Drone":
            var shopInfo = information.getDrone(selection.id);
        break;
        case "Wall":
            var shopInfo = information.getWall(selection.id);
        break;
        case "Mine":
            var shopInfo = information.getMine(selection.id);
        break;
    }
    for(var i = 0; i < num_types[category]; i ++) {
        // Box coordinates
        var bx = gx - 540 + i * 68.5;
        var by = 415;
        // The type
        var it = i;
        // Very important
        noStroke();
        
        // Draw the selected box thing
        var selectionThickness = 2;
        if(selection.id === i) {
            fill(30, 143, 13);
            if(shopInfo.co > coins){
                fill(230, 60, 60);
            }
            rect(   bx - selectionThickness, 
                    by - selectionThickness, 
                    50 + selectionThickness * 2, 
                    75 + selectionThickness * 2);
            textSize(10);
            text(coins+" / "+shopInfo.co,bx+25,by-8);        
        }
        
        // Draw the box itself
        fill(224);
        rect(bx, by, 50, 75);
        // Draw the icon
        pushMatrix();
        translate(bx + 25, by + 42);
        rotate(-90);
        // If the thing happens to be a big tank
        if(category === "Tank" && i === 7) {
            scale(0.5);
        }
        // Draw it!
        gr(0,0,0,it);
        popMatrix();
        // Is is clicked or hovered over
        if(mouseX > bx && mouseX < bx + 50 && mouseY > by && mouseY < by + 75) {
            fill(255,255,255,100);
            rect(bx,by,50,75);
            if(mouseIsPressed) {
                // Update selection
                selection.id = i;
                selection.cat = category;
            }
        }
    }
};

// The shop object
var sh = {};
var counter = 4;
for(var i in graphics) {
    // Add entry in shop
    sh[i] = { 
        // Is the row open
        open: false,
        // What is the x position
        x: counter * 55,
        // What is the closed x
        cx: counter * 55,
        // What is the open x
        ox: 550,
        // Which one is it
        icon: counter,
        // Something random
        sc: {
            x: 0
        }
    };
    // Plus plus the counter
    counter --;
}

// Updates the menu! Yay!

var updateMenu = function() {
    noStroke();
    fill(125, 125, 125);
    rect(0,400,600,100);
    fill(232, 232, 232);
    textSize(40);
    text("coins: "+coins,433,450);
    for(var i in sh) {
        // Create shortcut for row
        var row = sh[i];
        // Draw dat row!
        fill(166);
        rect(row.x, 400, 50, 100);
        fill(209);
        rect(row.x - 550, 400, 550, 100);
        // Draw the icon
        fill(247);
        weeIcon(row.x + 25, 450, row.icon);
        // Update the position
        if(row.open) {
            // Move the row smoothly to the end
            row.x += (row.ox - row.x) / 10;
            // Make the others closed
            for(var ii in sh) {
                if(i !== ii) {
                    sh[ii].open = false;
                    sh[ii].x += (-175 - sh[ii].x) / 5;
                }
            }
        } else {
            // Return the row to it's start position
            row.x += (row.cx - row.x) / 10;
        }
        // Update the row!
        updateRow(row.x, i);
    
        // Handle mouse events
        if(abs(mouseX - row.x - 25) < 25 && mouseY > 400) {
            
            // If the mouseIsPressed, then reverse if it is open or closed
            row.open = mouseIsPressed ? !row.open : row.open;
            // Draw the light box
            fill(255,255,255,100);
            rect(row.x, 400, 50, 100);
        }
    }
};

// }


// {
var bullets = [], Mine;
var Bullet = function(x,y,theta,id,side,type) {
    // Keep first position
    this.sx = x;
    this.sy = y;
    // Init x and y
    this.x = x;
    this.y = y;
    //the thing the bullet comes out of
    this.shooter = type;
    // Get infomation
    switch(type){
        case "Tank":
            var info = information.getTank(id);
        break;
        case "Turret":
            var info = information.getTurret(id);
        break;
        case "Drone":
            var info = information.getDrone(id);
        break;
    }
    // Keep id
    this.id = id;
    // Keep important stuff
    this.speed = info.bs;
    this.size = info.bz;
    this.range = info.ra;
    this.acc = info.ac;
    this.dam = info.da;
    // Init color
    this.color = side === 0 ? goodColor : badColor;
    // Init velocity
    this.theta = theta + random(-this.acc,this.acc);
    // Is it dead
    this.isDead = false;
    // What side:
    this.side = side;
    //to see if the bullet has inflicted damage yet
    this.damaged = false;
    //shape(for incinerators)
    this.shape = floor(random(0,2));
    //timer
    this.t = 0;
};
Bullet.prototype.update = function() {
    this.t++;
    // Check if the bullet has exceeded the range limit
    if(dist(this.x,this.y,this.sx,this.sy) > this.range) {
        this.isDead = true;
    }
    // Draw the bullet
    if(this.shooter === "Tank" && this.id === 5 && this.t > 0){
        this.t = 0;
        for(var i = 0; i < 1; i++){
        bullets.push(new Bullet(this.x+random(-5,5),this.y+random(-5,5),this.theta,6,this.side,"Tank"));
        }
    }
    if(this.shooter === "Drone" && this.id === 2 && this.t > 0){
        this.t = 0;
        for(var i = 0; i < 1; i++){
        bullets.push(new Bullet(this.x+random(-5,5),this.y+random(-5,5),this.theta,6,this.side,"Tank"));
        }
    }
    fill(this.color);
    if(this.shooter === "Tank" && this.id === 6) {
        if(this.side === 0){
            fill(0+random(100,200), 255, 0,150);
        }
        else{
            fill(255, 150-random(0,50), 0,150);
        }
    }
    if(this.shooter === "Turret" && this.id === 3){
        if(this.side === 0){
            fill(0+random(100,200), 255, 0);
        }
        if(this.side === 1){
            fill(255, 150-random(0,50), 0);
        }
    }
    if(this.shooter === "Drone"){
        if(this.side === 0){
            fill(146, 224, 0);
        }
        else{
            fill(255, 119, 0);
        }
    }
    noStroke();
    if(this.shooter === "Tank" && this.id === 6 && this.shape === 0){
        rectMode(CENTER);
        pushMatrix();
        translate(this.x,this.y);
        rotate(45+frameCount*5);
        rect(0, 0, this.size, this.size);
        rectMode(CORNER);
        popMatrix();
    }
    else if (this.shooter === "Turret" && this.id === 3){
        pushMatrix();
        translate(this.x,this.y);
        scale(-0.5);
        rotate(this.theta+90);
        beginShape();
        vertex(-10,3);
        vertex(3,-23);
        vertex(-1,-3);
        vertex(10,-3);
        vertex(-3,23);
        vertex(1,3);
        endShape();
        popMatrix();
        
    }
    else if(this.shooter === "Drone"){
        pushMatrix();
        translate(this.x,this.y);
        rotate(this.theta);
        rect(0,0,this.size,this.size/3,this.size/5);
        popMatrix();
    }
    else{
        ellipse(this.x, this.y, this.size, this.size);
    }
    // Update it's position
    this.x += cos(this.theta) * this.speed;
    this.y += sin(this.theta) * this.speed;
    
    // Check each tank
    for(var i = tankz.length; i --;) {
        var t = tankz[i];
        if(abs(this.x - t.x) < 25 && abs(this.y - t.y) < 25 && t.side !== this.side && !this.damaged && !(t instanceof Mine)) {
            this.isDead = true;
            t.health -= this.dam;
            this.damaged = true;
        }
    }
    for(var i = 2; i--;) {
        var h = homebases[i];
        if(abs(this.x-h.x)<30 && abs(this.y-h.y)<30 && i !== this.side) {
            h.hp -= this.dam;
            this.damaged = true;
            if(this.side === 0){
                coins+=this.dam/2;
            }
            this.isDead = true;
        }
    }
    
};

var Tank = function(x, y, t, side) {
    // X and Y position
    this.x = x;
    this.y = y;
    // Rotation amount
    this.theta = 0;
    // Id
    this.id = t;
    // Side
    this.side = side;
    // Color
    this.color = side === 0 ? goodColor : badColor;
    // Information
    this.info = information.getTank(t);
    // Health
    this.health = this.info.hp;
    this.maxHealth = this.info.hp;
    // Bounceback (from wallz)
    this.bounce = new PVector();
    //
    this.type = "Tank";
};
Tank.prototype.getTarget = function () {
    // Find a target
    var target = homebases[(this.side+1)%2];
    // Find that target
    for(var i = 0; i < tankz.length; i ++) {
        var t = tankz[i];
        if(t.side !== this.side && t.TYPE !== "Mine") {
            var td = dist(t.x, t.y, this.x, this.y);
            var ot = dist(target.x, target.y, this.x, this.y);
            if(td < ot) {
                target = {
                    x: t.x,
                    y: t.y
                };
            }
        }
    }
    return target;
};
Tank.prototype.updateTarget = function () {
    // Find a target
    var t = this.getTarget();
    // If it is too far away
    if(dist(t.x, t.y, this.x, this.y) > this.info.ra) {
        this.theta = atan2(t.y - this.y, t.x - this.x);
        this.x += cos(this.theta) * this.info.sp;
        this.y += sin(this.theta) * this.info.sp;
    } else if(frameCount % this.info.re === 0){
        this.theta = atan2(t.y - this.y, t.x - this.x);
        bullets.push(new Bullet(this.x, this.y, this.theta, this.id, this.side,this.type));
    }
};
// Update Tankz!
Tank.prototype.update = function() {
    this.updateTarget();
    // Update the bounce
    this.x += this.bounce.x;
    this.y += this.bounce.y;
    this.bounce.div(1.1);
    // Draw that tank
    tankG(this.x,this.y,this.theta,this.id,this.color);
    // Draw the health bar
    fill(184, 43, 43);
    rect(this.x-25,this.y-30,50,5);
    fill(20, 235, 0);
    rect(this.x-25,this.y-30,this.health*50/this.maxHealth,5);
};

var Turret = function(x, y, t, side){
    // X and Y position
    this.x = x;
    this.y = y;
    // Rotation amount
    this.theta = 0;
    // Id
    this.id = t;
    // Side
    this.side = side;
    // Color
    this.color = side === 0 ? goodColor : badColor;
    // Information
    this.info = information.getTurret(t);
    // Health
    this.health = this.info.hp;
    this.maxHealth = this.info.hp;
    //type
    this.TYPE = "Turret";
};
// Update turretz!
Turret.prototype.update = function(){
    // create a target
    var target = null;
    // Find that target
    for(var i = 0; i < tankz.length; i ++) {
        if(tankz[i].side !== this.side && tankz[i].TYPE !== "Mine") {
            if(target && tankz.length > target) {
                var t = tankz[i],
                    u = tankz[target];
                if(dist(t.x, t.y, this.x, this.y) < dist(u.x,u.y,this.x,this.y)) {
                   target = i; 
                }
            } else {
                target = i;
            }
        }
        
    }
    
    // Update based on target
    if(target !== null) {
        // Create shortcut
        var t = tankz[target];
        // If it is too far away
        if(dist(t.x, t.y, this.x, this.y) > this.info.ra) {
            this.theta = atan2(t.y - this.y, t.x - this.x);
        } else if(frameCount % this.info.re === 0){
            this.theta = atan2(t.y - this.y, t.x - this.x);
            bullets.push(new Bullet(this.x, this.y, this.theta, this.id, this.side,"Turret"));
        }
    }
    // Draw that tank
    turretG(this.x,this.y,this.theta,this.id,this.color);
    // Draw the health bar
    fill(184, 43, 43);
    rect(this.x-25,this.y-30,50,5);
    fill(20, 235, 0);
    rect(this.x-25,this.y-30,this.health*50/this.maxHealth,5);
};


var Drone = function(x, y, t, side) {
    // X and Y position
    this.x = x;
    this.y = y;
    // Rotation amount
    this.theta = 0;
    // Id
    this.id = t;
    // Side
    this.side = side;
    // Color
    this.color = side === 0 ? goodColor : badColor;
    // Information
    this.info = information.getDrone(t);
    // Health
    this.health = this.info.hp;
    this.maxHealth = this.info.hp;
    //type
    this.type = "Drone";
    //timer
    this.t = 0;
};
Drone.prototype = Object.create(Tank.prototype);
// Update Tankz!
Drone.prototype.update = function() {
    this.t++;
    this.updateTarget();
    // Draw that tank
    droneG(this.x,this.y,this.theta,this.id,this.color);
    // Draw the health bar
    fill(184, 43, 43);
    rect(this.x-25,this.y-30,50,5);
    fill(20, 235, 0);
    rect(this.x-25,this.y-30,this.health*50/this.maxHealth,5);
    if(this.id === 2){
        if(this.t % 400 === 0){
            if(this.side === 0){
                tankz.push(new Tank(this.x,this.y,3,0));
            }
            if(this.side === 1){
                tankz.push(new Tank(this.x,this.y,3,1));
            }
        }
    }
};

var Mine = function(x, y, t, side){
    // X and Y position
    this.x = x;
    this.y = y;
    // Rotation amount
    // Id
    this.id = t;
    // Side
    this.side = side;
    // Color
    this.color = side === 0 ? goodColor : badColor;
    // Information
    this.info = information.getMine(t);
    //mine blowup damage
    this.dam = this.info.da;
    //type
    this.TYPE = "Mine";
    this.sprayX = this.x;
    this.sprayY = this.y;
    this.kaboom = false;
};
Mine.prototype.update = function(){
    for(var i = tankz.length-1; i >= 0; i--){
        if(dist(tankz[i].x,tankz[i].y,this.x,this.y) < 40 && this.side !== tankz[i].side && tankz[i].TYPE !== "Drone"){
            this.kaboom = true;
            tankz[i].health -= this.dam;
            
        }
    }
    mineG(this.x,this.y,0,this.id,this.color);

};
// Update Minez!

// yaaaah da wallz
var Wall = function(x, y, t, side) {
    this.x = x;
    this.y = y;
    this.id = t;
    this.info = information.getWall(t);
    this.health = this.info.hp;
    this.maxHealth = this.info.hp;
    this.bounce = this.info.bo;
    this.damage = this.info.da;
    this.side = side;
    this.color = side===0?goodColor:badColor;
    this.TYPE = "Wall";
    this.crackStage = -1;
    this.mortarColor = this.info.mc;
};
Wall.prototype.update = function() {
    wallG(this.x, this.y, 0, this.id, this.color);
    for(var i = 0; i < tankz.length; i ++) {
        var t = tankz[i];
        if(t instanceof Tank) {
            if(abs(this.x - t.x)<50 && abs(this.y-t.y)<50 && this.side !== t.side) {
                var tp = new PVector(this.x, this.y);
                var ep = new PVector(t.x, t.y);
                var f = PVector.sub(tp, ep);
                f.normalize();
                f.mult(-this.bounce);
                t.bounce = new PVector() || t.bounce;
                t.bounce.add(f);
                if(t.side !== this.side) {
                    t.health -= this.damage;
                }
            }
        }
    }
    if(this.health <= this.maxHealth*0.75){
        crackG(this.x,this.y,0,0,this.mortarColor);
    }    
    if(this.health <= this.maxHealth*0.5){
        crackG(this.x,this.y,0,1,this.mortarColor);
    }
    if(this.health <= this.maxHealth*0.25){
        crackG(this.x,this.y,0,2,this.mortarColor);
    }
    
};

for(var i = 0; i < 4; i++){
    tankz.push(new Wall(225,25+i*100,0,0));
    tankz.push(new Wall(375,25+i*100,0,1));
    tankz.push(new Turret(225,75+i*100,0,0));
    tankz.push(new Turret(375,75+i*100,0,1));
}
    var aiValues = {
        goodFactor: 0,
        badFactor: 0,
        factor: 0,
        tankDif: 0,
        turretDif: 0,
        droneDif: 0,
        wallDif: 0,
        mineDif: 0,
        spawnRate: 5,
    };
    var calculateAI = function(){
        aiValues.goodFactor = 0;
        aiValues.badFactor = 0;
        for(var i = 0; i < tankz.length; i++){
            if(tankz[i].side === 0 && tankz[i].TYPE !== "Wall" && tankz[i].TYPE !== "Mine"){
                aiValues.goodFactor+=floor((tankz[i].health)/10+((tankz[i].info.da/tankz[i].info.re))*200);
            }
            else if(tankz[i].side === 0 && tankz[i].TYPE === "Wall"){
                 aiValues.goodFactor+=floor((tankz[i].health)/20);
            }
            if(tankz[i].side === 1 && tankz[i].TYPE !== "Wall" && tankz[i].TYPE !== "Mine"){
                aiValues.badFactor+=floor((tankz[i].health)/10+((tankz[i].info.da/tankz[i].info.re))*200);
            }
            else if(tankz[i].side === 1 && tankz[i].TYPE === "Wall"){
                 aiValues.badFactor+=floor((tankz[i].health)/20);
            }
        }
        aiValues.factor = aiValues.goodFactor - aiValues.badFactor;
        if(aiValues.factor > 0){
            var a = aiValues.factor;
            if(a < 75){
                aiValues.tankDif = random(0);
                aiValues.droneDif = "none";
                aiValues.turretDif = "none";
                aiValues.spawnRate = 5;
            }
            else if(a < 125){
                aiValues.tankDif = random(0,1);
                aiValues.droneDif = random(0);
                aiValues.turretDif = random(0);
                aiValues.spawnRate = 5;
            }
            else if(a < 150){
                aiValues.tankDif = random(0,3);
                aiValues.droneDif = random(0);
                aiValues.turretDif = random(0,1);
                aiValues.spawnRate = 5;
            }
            else if(a < 200){
                aiValues.tankDif = random(1,4);
                aiValues.droneDif = random(0,1);
                aiValues.turretDif = random(1,2);
                aiValues.spawnRate = 5;
            }
            else if(a < 250){
                aiValues.tankDif = random(2,5);
                aiValues.droneDif = random(1);
                aiValues.turretDif = random(1,3);
                aiValues.spawnRate = 5;
            }
            else if(a < 350){
                aiValues.tankDif = random(3,6);
                aiValues.droneDif = random(1);
                aiValues.turretDif = random(2,3);
                aiValues.spawnRate = 4;
            }
            else if(a < 400){
                aiValues.tankDif = random(4,7);
                aiValues.droneDif = random(2);
                aiValues.turretDif = random(2,4);
                aiValues.spawnRate = 3.5;
            }
            else if(a < 500){
                aiValues.tankDif = random(5,7);
                aiValues.droneDif = random(2);
                aiValues.turretDif = random(3,4);
                aiValues.spawnRate = 2.5;
            }
            else if(a < 1000){
                aiValues.tankDif = random(5,7);
                aiValues.droneDif = random(2);
                aiValues.turretDif = random(3,4);
                aiValues.spawnRate = 1;
            }
            
        }
    };

var updateBullets = function() {
    // Loop through bullets 
    for(var i = bullets.length; i--;) {
        // Create shortcut
        var b = bullets[i];
        // Update
        b.update();
        // Remove if dead
        if(b.isDead) {
            bullets.splice(i,1);
        }
    }
};



// }


var win = function(){
    TAbackground();
    fill(105, 171, 24);
    textSize(100);
    text("YOU WON",300,100);
    textSize(20);
    text("You valiently defeated the enemy! Good job!",300,200);
    tankG(300,300,0,0);
};

var lose = function(){
    TAbackground();
    fill(189, 70, 15);
    textSize(100);
    text("YOU LOST",300,100);
    textSize(20);
    text("You were decimated the enemy! Try again!",300,200);
    tankG(300,300,0,0,badColor);
};

var game = function(){
 
    calculateAI();
    pushMatrix();
    // Add stuff if necessary
    // Notice how I use "mouseY" now, because it is relative to the canvas (the shop doens't move)
    tankz.forEach(function(t) {
        if(t.x > placeX - 25 && t.x < placeX + 75 && t.y > placeY - 25 && t.y < placeY + 75 && t.side === 0) {
            canPutDown = false;
        }
    });
    var canPutDown = true;
    var placeX = floor(mouseX/50)*50;
    var placeY = floor(mouseY/50)*50;
    tankz.forEach(function(t) {
        if(t.x > placeX - 25 && t.x < placeX + 75 && t.y > placeY - 25 && t.y < placeY + 75) {
            canPutDown = false;
        }
    });
    if(mouseIsReleased() && mouseY < 400 && selection.cat !== "None" && canPutDown && tankz.length < 100) {
        switch(selection.cat) {
            // Tank!
            case "Tank":
                if(information.getTank(selection.id).co <= coins){
                    tankz.push(new Tank(25+placeX,25+placeY, selection.id, 0));
                    coins -= information.getTank(selection.id).co;
                }
                break;
            // Drone (not implemented)
            case "Drone":
                if(information.getDrone(selection.id).co <= coins){
                    tankz.push(new Drone(25+placeX,25+placeY, selection.id, 0));
                    coins -= information.getDrone(selection.id).co;
                }
                break;
            case "Wall":
                if(information.getWall(selection.id).co <= coins){
                    tankz.push(new Wall(25+placeX,25+placeY, selection.id, 0));
                    coins -= information.getWall(selection.id).co;
                }
                break;
            // Mine (not implemented)
            case "Mine":
                if(information.getMine(selection.id).co <= coins){
                    tankz.push(new Mine(25+placeX,25+placeY, selection.id, 0));
                    coins -= information.getMine(selection.id).co;
                }
                break;
            // Turret (not implemented)
            case "Turret":
                if(information.getTurret(selection.id).co <= coins){
                    tankz.push(new Turret(25+placeX,25+placeY, selection.id, 0));
                    coins -= information.getTurret(selection.id).co;
                }
                break;
            
            
        }
    }
    if(enemySpawn === "constant" && tankz.length < 100){
        if(frameCount%(aiValues.spawnRate*150) === 0 && aiValues.factor > 50){
            tankz.push(new Tank(random(400,550),random(50,350),~~(aiValues.tankDif),1));
        }
        if(frameCount%(aiValues.spawnRate*200) === 0 && aiValues.factor > 50 && aiValues.droneDif !== "none"){
            tankz.push(new Drone(random(400,550),random(50,350),~~(aiValues.droneDif),1));
        }
        if(frameCount%(aiValues.spawnRate*300) === 0 && aiValues.factor > 50){
            tankz.push(new Turret(random(400,550),random(50,350),~~(aiValues.turretDif),1));
        }
    }
    // Draw the background
    background(backColor);
    noStroke();
    // Make rect
    fill(0, 0, 0, 10);
    rectMode(CORNER);
    rect(floor(mouseX/50)*50,floor(mouseY/50)*50,50,50);
    // Draw the bulletz
    updateBullets();
    // Update tankz
    for(var i = tankz.length; i--;) {
        var t = tankz[i];
        t.update();
        if(t.health <= 2) {
            tankz.splice(i,1);
            if(t.side === 1 && t.TYPE !== "Mine"){
                coins+=t.info.co;
            }
        }
        if(t.kaboom){
            booms.push(new Boom(tankz[i].x,tankz[i].y,50));
            tankz.splice(i,1);
        } 
    }
    for(var i = booms.length; i--;){
        booms[i].update();
        if(booms[i].poof()){
            booms.splice(i,1);
        }
    }
    for(var i = 2; i --; ) {
        baseG(homebases[i].x, homebases[i].y, 0, (i===0)?goodColor:badColor);
        fill((i===0)?goodColor:badColor);
        rect(homebases[i].x-37.5,homebases[i].y+25,homebases[i].hp/124.5,5);
    }
    popMatrix();
    updateMenu();
    if(frameCount%10 === 0){
        coins++;
    }
    if(homebases[0].hp <= 0){
        scene = "lose";
    }
    if(homebases[1].hp <= 0){
        scene = "win";
    }
};

var home = function(){
    cursor(ARROW);
    TAbackground();
    button(300,325,175,40,"Play","game");
    button(100,325,175,40,"How","how");
    button(500,325,175,35,"Winners","highscores");
    callParticles();
    fill(82, 82, 82);
    textSize(150);
    textFont(createFont(" Bold"));
    text("TANK",300,75);    
    textSize(50);
    text("A T T A C K",300,175);
};

var how = function(){
    TAbackground();
    fill(97, 97, 97);
    textSize(60);
    text("HOW TO PLAY",300,50);
    textSize(25);
    text("Defeat the enemy base, while\ndefending your own. Place down\ntanks, drones, turrets, walls, and mines\nto lead your side into victory!\nclick on a shop tab to open it.\nclick on the unit you want to select it.\nthen, click on the field where you wish to place it.\nclick the tab again to close it.",300,200);
    button(300,400,150,40,"Back","home");
};

var scores = function(){
    TAbackground();
    fill(97, 97, 97);
    textSize(60);
    text("FIRST WINNERS",300,50);
    textSize(30);
    text("1) --- Doctor137\n2) --- Josiah The Calculus Way\n3) Nicholas\n4) BB-8\n5) Absent-Minded Developer\n6) Undecided programming\n(no more winners are being accepted)",300,200);
    button(300,400,150,40,"Back","home");
};

draw = function() {
    switch(scene){
        case "home":
            home();
        break;
        case "win":
            win();
        break;
        case "lose":
            lose();
        break;
        case "game":
            game();
        break; 
        case "how":
            how();
        break;   
        case "highscores":
            scores();
        break;    
    }
    transition();
    
};




    
    */    
    
var enemyData = {
    spd:[1,1,1,0.5,2,0.5,2,1,1,1,3,1.5,1,0.5,1.5,0.6,0,0.3,0.3,0.15,0.2,0.1],
    hp:[40,160,400,700,60,1420,210,120,400,1060,80,120,800,2000,240,800,3000,5000,5000,5000,10000,20000],
    dam:[10,15,25,15,10,40,60,10,20,40,5,10,25,50,20,40,40,50,50,100,150,500],
    rew:[5,15,30,60,10,140,30,10,25,130,5,60,210,300,10,30,200,600,600,0,0,0],
};

var enemyAlerts = {
    found:[false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false,false],
    des:[
        "lowly gobins, with no\nprofound abilities.\nno armour, avarage speed.",
        "goblin brutes, and\nharder to kill.\nlow armour, avarage speed.",
        "elite goblin troops,\nduel wielding swords.\nhigh armour, avarage speed.",
        "masters of death,\nthey reanimate fallen\nallies.\nno armour, slow speed.",
        "crooked reanimations.\nbarely alive, and\nout to kill.\nno armour, fast speed.",
        "tearing spirits\nfrom their enemies,\nthey are some of\nthe worst of the goblins.\nmedium armour, slow speed.",
        "the remnants of\nonce good soldiers,\nout to tear the\nsouls from their\nfoes...\nno armour, fast speed.",
        "savage cannibals,\nhungry for the blood\nof your soldiers.\nlow armour, avarage speed.",
        "stealthy hunters,\ntaking down humans\nand beasts alike.\nlow armour, avarage speed.",
        "spiritual shamans,\nchanneling the powers\nof the volcanos.\nmedium armour, avarage speed.",
        "the infested spawn\nof greater arachnids.\nthey swarm their\nfoes to death.\nno armour, fast speed.",
        "massive arachnids,\nstrangling and\nconsuming everything\nin their path.\nno armour, avarage speed.",
        "colossal creatures,\nstarting flames\nto shield their\nevil offspring.\nno armour, avarage speed.",
        "totems of evil\nthe royal guard of\ntechazuema.",
        "the corrupt civillians\nof enzoland, under\nthe control of\nthe BAISINS co.\nno armour, avarage speed.",
        "the grunt force\nof the BAISINS army.\nno armour, avarage speed",
        "insane cultists\ndevoted to the\nsucces of evil.\nno armour, slow speed.",
        "the general of\nthe BAISINS empire\nhe is endless in his strength.\nno armour, slow speed.",
        "the head gaurd of\nmister bean. he\nenjoys spiking soldiers\nwith his chin.\nno armour, slow speed.",
        "the king of goblins,\nhe rides his mechanical\nmonstrosity.\nhigh armour, very slow.",
        "the lord of the jungle\nand obsessed with the\nart of sacrifice.\nhigh armour, very slow.",
        "BAISINS! uleray upremesay!\nonquorcay llaay!\nahay ahay ahay!",
    ],
    name:[
        "lesser goblin",
        "goblin clubber",
        "goblin slicer",
        "twisted engineer",
        "goblin reanimation",
        "spirit ripper",
        "ravaged soul",
        "jungle savage",
        "savage hunter",
        "savage scorcher",
        "arachnid spawn",
        "arachnid matriarch",
        "arachnid blazefang",
        "jungle totem",
        "enzoland citizen",
        "enzoland champion",
        "enzoland cultist",
        "daddy",
        "unkie",
        "goB-T3ch",
        "techazuema",
        "MISTER BEAN",
        
    ],
};
var alerts = [];
var Alert = function(id){
    this.id = id;
    this.ded = false;
};
Alert.prototype.draw = function() {
    fill(66, 66, 66);
    stroke(214, 214, 214);
    strokeWeight(5);
    rect(100,-50,400,750);
    textSize(25);
    fill(219, 219, 219);
    text(enemyAlerts.des[this.id],300,300);
    textSize(35);
    text(enemyAlerts.name[this.id],300,100);
    image(g.enemies[this.id],240,425);
    textSize(20);
    text("(click to close)",300,550);
    if(mouseIsReleased()){
        this.ded = true;
        scene = "game";
    }
    
};
var gold = 0;
var startGold = [170,310,600,1400,1400,600,710,820,920,1460,2010,2460];
var towerData = {
    archer:{
        cost:[70,110,160,230,230],
        des:[],
        dam:[5,10,20,20,95,100,200],
        re:[55,50,45,25,70],
        rng:[300,330,360,410,300],
    },
    barracks:{
        cost:[70,110,160,230,230],
        des:[],
        dam:[10,15,30,60,25,10],
        re:[500,500,500,600,300],
        hp:[100,150,200,300,250,200],
        rng:[200,215,230,250,250],
    },
    magic:{
        cost:[100,160,240,300,300],
        des:[],
        dam:[15,30,60,60,140],
        re:[100,90,80,50,120],
        rng:[300,320,340,330,360],
    },
    bombard:{
        cost:[120,180,270,340,340],
        des:[],
        dam:[50,100,150,200,100],
        re:[300,310,325,250,100],
        rng:[250,325,400,425,250],
    },
};
var rng = [300,330,360,410,300,200,200,215,230,250,350,320,340,330,360,250,325,400,425,250];

var Enemy = function(t,path,x,y,target){
    
    this.x = x || levels[level].track[path][0][0];
    this.y = y || levels[level].track[path][0][1];
    this.r = 0;
    this.t = t;
    this.spd = enemyData.spd[this.t];
    this.path = path;
    this.target = target || 1;
    this.timer = 0;
    this.hp = enemyData.hp[this.t];
    this.dam = enemyData.dam[this.t];
    this.rew = enemyData.rew[this.t];
    this.f = false;
};
Enemy.prototype.draw = function() {
    
    if(!enemyAlerts.found[this.t]){
        alerts.push(new Alert(this.t));
        enemyAlerts.found[this.t] = true;
        scene = "alert";
    }
   
    if(this.t < 19){image(g.enemies[this.t],this.x-57,this.y-70);
    }
    else{image(g.enemies[this.t],this.x-68,this.y-130);
        
    }
    switch(this.t){
        case 0:
            fill(194, 39, 39);
            rect(this.x-12,this.y-30,25,3);
            fill(56, 194, 41);
    rect(this.x-12,this.y-30,(this.hp*50/(enemyData.hp[this.t])/50)*25,3); 
        break;    
        case 7:
            fill(194, 39, 39);
            rect(this.x-12,this.y-30,25,3);
            fill(56, 194, 41);
    rect(this.x-12,this.y-30,(this.hp*50/(enemyData.hp[this.t])/50)*25,3); 
        break;    
        case 8:
            fill(194, 39, 39);
            rect(this.x-12,this.y-60,25,3);
            fill(56, 194, 41);
    rect(this.x-12,this.y-60,(this.hp*50/(enemyData.hp[this.t])/50)*25,3); 
        break;    
        case 9:
            fill(194, 39, 39);
            rect(this.x-12,this.y-60,25,3);
            fill(56, 194, 41);
    rect(this.x-12,this.y-60,(this.hp*50/(enemyData.hp[this.t])/50)*25,3); 
        break;    
        case 10:
            fill(194, 39, 39);
            rect(this.x-12,this.y-30,25,3);
            fill(56, 194, 41);
    rect(this.x-12,this.y-30,(this.hp*50/(enemyData.hp[this.t])/50)*25,3); 
        break;    
        case 13:
            fill(194, 39, 39);
            rect(this.x-12,this.y-90,25,3);
            fill(56, 194, 41);
    rect(this.x-12,this.y-90,(this.hp*50/(enemyData.hp[this.t])/50)*25,3); 
        break;    
        case 17:
            fill(194, 39, 39);
            rect(this.x-12,this.y-90,25,3);
            fill(56, 194, 41);
    rect(this.x-12,this.y-90,(this.hp*50/(enemyData.hp[this.t])/50)*25,3); 
        break;  
        case 18:
            fill(194, 39, 39);
            rect(this.x-12,this.y-90,25,3);
            fill(56, 194, 41);
    rect(this.x-12,this.y-90,(this.hp*50/(enemyData.hp[this.t])/50)*25,3); 
        break;  
        case 19:
            fill(194, 39, 39);
            rect(this.x-12,this.y-110,25,3);
            fill(56, 194, 41);
    rect(this.x-12,this.y-110,(this.hp*50/(enemyData.hp[this.t])/50)*25,3); 
        break;  
        case 20:
            fill(194, 39, 39);
            rect(this.x-12,this.y-100,25,3);
            fill(56, 194, 41);
        rect(this.x-12,this.y-100,(this.hp*50/(enemyData.hp[this.t])/50)*25,3);
        break;
        case 21:
            fill(194, 39, 39);
            rect(this.x-12,this.y-100,25,3);
            fill(56, 194, 41);
            rect(this.x-12,this.y-100,(this.hp*50/(enemyData.hp[this.t])/50)*25,3); 
        break;  
        default:
            fill(194, 39, 39);
            rect(this.x-12,this.y-50,25,3);
            fill(41, 194, 41);
    rect(this.x-12,this.y-50,(this.hp*50/(enemyData.hp[this.t])/50)*25,3); 
        break;    
        
    }//enemy health bars
    
    this.x+=cos(this.r+90)*this.spd;
    this.y+=sin(this.r+90)*this.spd;
    
    this.r = -atan2(this.x-levels[level].track[this.path][this.target][0],this.y-levels[level].track[this.path][this.target][1])+180;
    
    if(this.t === 11){
        if(this.timer%200 === 100){
            this.spd = 0;
            for(var i = 0; i  < 3; i++){
                enemies.push(new Enemy(10,this.path,this.x+random(-40,40),this.y+random(-40,40),this.target));
            }
        }
    }
    if(this.t === 16){
        if(this.timer%600 === 300){
            this.spd = 1.5;
            for(var i = 0; i < 3; i++){
                enemies.push(new Enemy(~~random(14,16),this.path,this.x+random(-40,40),this.y+random(-40,40),this.target));
            }
        }
    }
    if(this.spd < enemyData.spd[this.t]){
        this.spd+=0.01;
    }
    if(this.spd > enemyData.spd[this.t]){
        this.spd-=0.01;
    }
   
    if(dist(this.x,this.y,levels[level].track[this.path][this.target][0],levels[level].track[this.path][this.target][1]) < 5){
        this.target++;
    }
    this.timer++;
    if(this.t === 3){
        for(var i = 0; i < enemies.length; i++){
            var e = enemies[i];
            if(e.t === 0 || e.t === 1 || e.t === 2 || e.t === 3 && dist(e.x,e.y,this.x,this.y) < 200){
                if(e.hp <= 0){
                    enemies.push(new Enemy(4,e.path,e.x+random(-40,40),e.y+random(-40,40),e.target));
                    Psystems.push(new Psystem(this.x,this.y,10,10,20,color(250, 54, 5),color(0, 183, 255),color(112, 82, 38),8));
                }
            }
        }
    }

};

var Troop = function(x,y,t){
    this.x = x;
    this.y = y;
    this.id = t;
    this.hp = towerData.barracks.hp[t];
    this.maxHp = this.hp;
    this.t = 0;
    this.dam = towerData.barracks.dam[t];
    this.fighting = false;
    this.target = null;
};
Troop.prototype.draw = function() {
    image(g.troops[this.id],this.x-35,this.y-30);
    fill(194, 39, 39);
    rect(this.x-12,this.y-30,25,3);
    fill(56, 194, 41);
    rect(this.x-12,this.y-30,(this.hp*50/(this.maxHp)/50)*25,3);
    for(var i = 0; i < enemies.length; i++){
        var e = enemies[i];
        if(dist(this.x,this.y,e.x,e.y) < 40 && !this.fighting){
            this.fighting = true;
            this.target = enemies[i];
            this.x = e.x+15;
            this.y = e.y-5;
        }
    }
    if(this.fighting && this.target !== null){
        var opp = this.target;
        this.x = opp.x+15;
        this.y = opp.y-5;
        opp.spd = 0;
        this.t++;
        if(this.t === 25){
            this.hp -= opp.dam;
        }
        if(this.t === 50){
            this.t = 0;
            opp.hp -= this.dam;
        }
        if(opp.hp <= 0){
            this.fighting = false;
        }
    }
    if(!this.fighting){
        if(this.hp < this.maxHp){
            this.hp+=0.1;
        }
    }
};

var Bullet = function(x,y,t,tx,ty){
    this.x = x;
    this.y = y;
    this.py = y;
    this.px = x;
    this.id = t;
    this.theta = atan2(ty-y,tx-x);
    this.tx = tx;
    this.ty = ty;
    this.t = 0;
    this.ded = false;
    this.boom = false;
    this.dam = 0;
};
Bullet.prototype.draw = function() {
    this.t++;
    switch(this.id){
        //{
            case 0:
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.theta);
                fill(148, 101, 19);
                rect(-5,-1,10,2);
                fill(201, 201, 201);
                triangle(5,-2,5,2,10,0);
                popMatrix();
                
                this.x+=cos(this.theta)*7;
                this.y+=sin(this.theta)*7;
                
            break;
            case 1:
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.theta);
                fill(148, 101, 19);
                rect(-5,-1,10,2);
                fill(79, 77, 79);
                triangle(5,-3,5,3,10,0);
                popMatrix();
                
                this.x+=cos(this.theta)*8;
                this.y+=sin(this.theta)*8;
                
            break;
            case 2:
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.theta);
                fill(120, 120, 120);
                rect(-5,-1,10,2);
                fill(79, 77, 79);
                triangle(5,-3,5,3,10,0);
                triangle(8,-3,8,3,13,0);
                popMatrix();
                
                this.x+=cos(this.theta)*9;
                this.y+=sin(this.theta)*9;
                
            break;
            case 3:
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.theta);
                fill(100, 76, 156);
                rect(-5,-1,10,2);
                fill(106, 53, 179);
                triangle(5,-3,5,3,10,0);
                triangle(8,-3,8,3,13,0);
                popMatrix();
                
                this.x+=cos(this.theta)*10;
                this.y+=sin(this.theta)*10;
                this.theta = atan2(this.ty-this.y,this.tx-this.x);
                
            break;
            case 4:
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.theta);
                fill(76, 135, 156);
                rect(-15,-1,20,2);
                fill(203, 202, 204);
                triangle(5,-4,5,4,15,0);
                triangle(10,-4,10,4,15,0);
                popMatrix();
                
                this.x+=cos(this.theta)*8;
                this.y+=sin(this.theta)*8;
                
            break;
        //} the archery arrows
        //{
        case 10:
            fill(42, 167, 212);
            ellipse(this.x,this.y,10,10);
            fill(42, 167, 212,50);
            ellipse(this.x,this.y,15,15);
            
            this.theta = atan2(this.ty-this.y,this.tx-this.x);
            this.x+=cos(this.theta)*5;
            this.y+=sin(this.theta)*5;
            
        break;    
        case 11:
            fill(42, 167, 212);
            ellipse(this.x,this.y,10,10);
            fill(42, 167, 212,50);
            ellipse(this.x,this.y,15,15);
            
            this.theta = atan2(this.ty-this.y,this.tx-this.x);
            this.x+=cos(this.theta)*5;
            this.y+=sin(this.theta)*5;
            
        break;  
        case 12:
            fill(42, 167, 212);
            ellipse(this.x,this.y,10,10);
            fill(42, 167, 212,50);
            ellipse(this.x,this.y,15,15);
            
            this.theta = atan2(this.ty-this.y,this.tx-this.x);
            this.x+=cos(this.theta)*5;
            this.y+=sin(this.theta)*5;
            
        break; 
        case 13:
            fill(255, 47, 0);
            ellipse(this.x,this.y,10,10);
            fill(255, 47, 0,50);
            ellipse(this.x,this.y,15,15);
            for(var i = 0; i < 10; i++){
                ellipse(this.x+random(-10,10),this.y+random(-10,10),5,5);
            }
            
            this.theta = atan2(this.ty-this.y,this.tx-this.x);
            this.x+=cos(this.theta)*5;
            this.y+=sin(this.theta)*5;
            Psystems.push(new Psystem(this.x,this.y,1,5,10,color(153, 153, 153),color(89, 89, 89),color(247, 49, 0),4));
            
        break;    
        case 14:
            fill(200, 255, 0);
            ellipse(this.x,this.y,10,10);
            fill(200, 255, 0,100);
            ellipse(this.x,this.y,15,15);
            for(var i = 0; i < 10; i++){
                ellipse(this.x+random(-10,10),this.y+random(-10,10),5,5);
            }
            
            this.theta = atan2(this.ty-this.y,this.tx-this.x);
            this.x+=cos(this.theta)*5;
            this.y+=sin(this.theta)*5;
            
        break;  
        //} the magic bullets
        //{
        case 15:
            pushMatrix();
            translate(this.x,this.y);
            rotate(this.t*5);
            fill(184, 172, 131);
            rect(-2,-18,4,10);
            fill(61, 61, 61);
            ellipse(0,0,20,20);
            rect(-4,-12,8,10);
            fill(77, 77, 77);
            ellipse(3,-3,10,10);
            
            popMatrix();
            if(this.t < 20){
                this.y-=dist(this.y,0,this.py-50,0)/10;
                this.theta = atan2(this.ty-this.y,this.tx-this.x);
            }
            else{
                this.x+=cos(this.theta)*6;
                this.y+=sin(this.theta)*6;
            }
            Psystems.push(new Psystem(this.x,this.y,1,10,5,color(255, 98, 0),color(255, 68, 0),color(3, 3, 3),16));
            this.dam = 60;
        break;    
        case 16:
            pushMatrix();
            translate(this.x,this.y);
            rotate(this.t*10);
            fill(184, 172, 131);
            rect(-2,-18,4,10);
            fill(74, 68, 56);
            rect(-10,-10,20,20,5);
            rect(-4,-12,8,10);
            fill(94, 88, 73);
            ellipse(3,-3,10,10);
            
            popMatrix();
            if(this.t < 20){
                this.y-=dist(this.y,0,this.py-50,0)/10;
                this.theta = atan2(this.ty-this.y,this.tx-this.x);
            }
            else{
                this.x+=cos(this.theta)*6;
                this.y+=sin(this.theta)*6;
            }
            Psystems.push(new Psystem(this.x,this.y,1,10,5,color(255, 98, 0),color(255, 68, 0),color(3, 3, 3),16));
            this.dam = 100;
        break;  
        case 17:
            pushMatrix();
            translate(this.x,this.y);
            if(this.t > 20){
                rotate(this.theta+90);
            }
            else{
                rotate(0);
            }
            fill(64, 64, 64);
            (rect)(-10,-10,20,20,0,0,5,5);
            fill(176, 28, 28);
            arc(0,-10,20,20,180,360);
            arc(10,5,15,15,270,380);
            arc(-10,5,15,15,160,270);
            
            popMatrix();
            if(this.t < 20){
                this.y-=dist(this.y,0,this.py-50,0)/10;
                this.theta = atan2(this.ty-this.y,this.tx-this.x);
            }
            else{
                this.x+=cos(this.theta)*8;
                this.y+=sin(this.theta)*8;
            }
            Psystems.push(new Psystem(this.x,this.y,1,10,5,color(255, 98, 0),color(255, 68, 0),color(3, 3, 3),16));
            this.dam = 150;
            
        break; 
        case 18:
            pushMatrix();
            translate(this.x,this.y);
            if(this.t > 20){
                rotate(this.theta+90);
            }
            else{
                rotate(0);
            }
            fill(161, 142, 34);
            (rect)(-5,-10,10,20,0,0,5,5);
            fill(41, 41, 41);
            arc(0,-10,10,20,180,360);
            arc(5,5,10,10,270,380);
            arc(-5,5,10,10,160,270);
            
            this.theta = atan2(this.ty-this.y,this.tx-this.x);
            
            popMatrix();
            if(this.t < 20){
                this.y-=dist(this.y,0,this.py-50,0)/10;
        
            }
            else{
                this.x+=cos(this.theta)*6;
                this.y+=sin(this.theta)*6;
            }
            Psystems.push(new Psystem(this.x,this.y,2,10,5,color(255, 98, 0),color(255, 68, 0),color(3, 3, 3),4));
            this.dam = 200;
            
        break;    
        case 19:
            pushMatrix();
            translate(this.x,this.y);
            rotate(this.t*5);
            fill(51, 130, 42);
            ellipse(0,0,10,10);
            rect(-3,-10,6,10);
            fill(43, 117, 35);
            ellipse(3,-3,5,5);
            
            popMatrix();
            if(this.t < 20){
                this.y-=dist(this.y,0,this.py-50,0)/10;
                this.theta = atan2(this.ty-this.y,this.tx-this.x);
            }
            else{
                this.x+=cos(this.theta)*6;
                this.y+=sin(this.theta)*6;
            }
            Psystems.push(new Psystem(this.x,this.y,1,10,5,color(255, 98, 0),color(255, 68, 0),color(3, 3, 3),16));
            
        break;  
        //} the bombshells
        
        //{
            case "bolt":
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.theta);
                fill(237, 177, 12);
                rect(-5,-1,10,2);
                fill(235, 130, 18);
                triangle(5,-3,5,3,10,0);
                triangle(8,-3,8,3,13,0);
                popMatrix();
                
                this.x+=cos(this.theta)*2;
                this.y+=sin(this.theta)*2;
                this.theta = atan2(this.ty-this.y,this.tx-this.x);
               
                Psystems.push(new Psystem(this.x,this.y,1,10,20,color(255, 174, 0),color(255, 123, 0),color(161, 24, 161),2));
            
                //this.boom = true;
                this.dam = 250;
            break;    
            case "trident":
                pushMatrix();
                translate(this.x,this.y);
                rotate(this.theta);
                fill(22, 122, 85);
                rect(-5,-1,10,2);
                fill(58, 158, 121);
                triangle(5,-3,5,3,10,0);
                triangle(8,-3,8,3,13,0);
                popMatrix();
                
                this.x+=cos(this.theta)*10;
                this.y+=sin(this.theta)*10;
                
               
                Psystems.push(new Psystem(this.x,this.y,1,10,20,color(75, 173, 121),color(217, 217, 217),color(11, 71, 68),2));
            
                this.boom = true;
                this.dam = 80;
            break;    
        //} other projectiles
    }
    
    
    
    if(this.id >= 15 && this.id !== 29 && dist(this.x,this.y,this.px,this.py) > towerData.bombard.rng[this.id-15]/2){
        this.ded = true;
        if(this.id !== 19){
            Psystems.push(new Psystem(this.x,this.y,10,40,20,color(74, 74, 74),color(110, 108, 110),color(245, 82, 12),8));
        }
        else{
            Psystems.push(new Psystem(this.x,this.y,10,20,10,color(74, 74, 74),color(110, 108, 110),color(245, 82, 12),8));
        }
    }
    for(var i = 0; i < enemies.length; i++){
        var e = enemies[i];
        if(this.boom){
            if(dist(e.x,e.y,this.x,this.y) < 100){
                e.hp -= this.dam/2 - dist(e.x,e.y,this.x,this.y)/4;
            }
        }
        if(dist(this.x,this.y,e.x,e.y) < 20){
            
            if(this.id === 0){
                Psystems.push(new Psystem(this.x,this.y,5,2,5,color(133, 133, 133),color(140, 119, 89),color(163, 137, 104),6));
            }
            if(this.id === 1){
                Psystems.push(new Psystem(this.x,this.y,6,3,6,color(133, 133, 133),color(140, 119, 89),color(163, 137, 104),6));
            }
            if(this.id === 2){
                Psystems.push(new Psystem(this.x,this.y,6,4,7,color(133, 133, 133),color(140, 119, 89),color(163, 137, 104),6));
            }
            if(this.id === 3){
                Psystems.push(new Psystem(this.x,this.y,5,4,7,color(166, 81, 166),color(91, 59, 102),color(112, 105, 98),6));
            }
            if(this.id === 4){
                Psystems.push(new Psystem(this.x,this.y,5,6,9,color(81, 158, 166),color(139, 189, 191),color(158, 156, 155),6));
            }
            
            if(this.id === 13){
                Psystems.push(new Psystem(this.x,this.y,10,5,10,color(255, 47, 0),color(255, 85, 0),color(110, 110, 110),2));
            }
            if(this.id === 14){
                Psystems.push(new Psystem(this.x,this.y,10,5,10,color(225, 255, 0),color(203, 232, 123),color(87, 150, 141),2));
                e.spd = e.spd/4;
            }
            
            if(this.id === "bolt"){
                Psystems.push(new Psystem(this.x,this.y,20,20,40,color(255, 174, 0),color(255, 123, 0),color(217, 119, 217),2,true));
                this.boom = true;
            }
            if(this.id === "trident"){
                Psystems.push(new Psystem(this.x,this.y,20,20,40,color(209, 209, 209),color(67, 173, 138),color(71, 71, 71),2,true));
                this.boom = true;
            }
            
            if((this.id >= 15 && this.t > 25)){
                this.ded = true;
                e.hp-=towerData.bombard.dam[this.id-15];
                if(this.id === 19){
                    Psystems.push(new Psystem(this.x,this.y,10,40,20,color(125, 107, 89),color(255, 51, 0),color(41, 40, 41),8,true));
                    
                }
                else{
                    Psystems.push(new Psystem(this.x,this.y,20,20,40,color(255, 132, 0),color(255, 51, 0),color(41, 40, 41),8,true));
                    this.boom = true;
                }
            }
            if(this.id < 15 || this.id === "bolt" || this.id === "trident"){
                this.ded = true;
                if(this.id < 5){
                    e.hp -= towerData.archer.dam[this.id];
                }
                else if(this.id < 15){
                    e.hp -= towerData.magic.dam[this.id-10];
                }
                
            }
        }
    }
};

var towers = [];
var Tower = function(x,y,t){
    this.x = x;
    this.y = y;
    this.id = t;
    this.t = 0;
    this.gui = false;
    this.guiT = 0;
    this.bullets = [];
    this.ti = 0;
    this.troops = [];
    this.rally = {
        x: this.x,
        y: this.y+25,
        selected: false,
    };
    for(var i = 0; i < 3; i++){
        this.troops.push(new Troop(this.rally.x,this.rally.y,0));
    }
    this.constraints = {
        //level   1  2  3  4  5  6  7  8  9  10 11 12 13
        archers: [0, 1, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4],
        barracks:[5, 6, 7, 7, 8, 8, 8, 8, 9, 9, 9, 9, 9],
        mages:   [10,11,12,12,12,13,13,13,13,14,14,14,14],
        bombards:[15,16,17,17,17,17,18,18,18,18,19,19,19],
    };
    
};
Tower.prototype.draw = function() {
    this.guiT--;
    if(this.id === "blank"){
        fill(0, 0, 0,10);
        ellipse(this.x,this.y,75,25);
        fill(117, 117, 117);
        rect(this.x-2,this.y-15,4,15);
        fill(199, 199, 199);
        rect(this.x-8,this.y-25,16,15);
        fill(135, 132, 132);
        rect(this.x-4,this.y-22,8,6);
        rect(this.x-2,this.y-22,4,9);
        if(dist(mouseX,mouseY,this.x,this.y-10) < 15){
            if(mouseIsReleased()){
                this.gui = true;
                this.guiT = 5;
            }
        }
        else if(dist(mouseX,mouseY,this.x,this.y) > 45){
            this.gui = false;
        }
        if(this.gui){
            image(g.icons[0],this.x-25-12.5,this.y-25-12.5);
            image(g.icons[1],this.x+25-12.5,this.y-25-12.5);
            image(g.icons[2],this.x-25-12.5,this.y+25-12.5);
            image(g.icons[3],this.x+25-12.5,this.y+25-12.5);
            fill(232, 159, 14);
            textSize(15);
            text("70        70\n\n\n100      125",this.x,this.y+25);
            if(dist(mouseX,mouseY,this.x-25,this.y-25) < 25/2 && gold >= towerData.archer.cost[0]){
                if(mouseIsReleased()){
                    this.id = 0;
                    this.gui = false;
                    gold-=towerData.archer.cost[0];
                    this.guiT = 5;
                }
            }
            if(dist(mouseX,mouseY,this.x+25,this.y-25) < 25/2 && gold >= towerData.barracks.cost[0]){
                if(mouseIsReleased()){
                    this.id = 5;
                    this.gui = false;
                    gold-=towerData.barracks.cost[0];
                    this.guiT = 5;
                }
            }
            if(dist(mouseX,mouseY,this.x-25,this.y+25) < 25/2 && gold >= towerData.magic.cost[0]){
                if(mouseIsReleased()){
                    this.id = 10;
                    this.gui = false;
                    gold-=towerData.magic.cost[0];
                    this.guiT = 5;
                }
            }
            if(dist(mouseX,mouseY,this.x+25,this.y+25) < 25/2 && gold >= towerData.bombard.cost[0]){
                if(mouseIsReleased()){
                    this.id = 15;
                    this.gui = false;
                    gold-=towerData.bombard.cost[0];
                    this.guiT = 5;
                }
            }
        }
    }
    else{
        
        image(g.towers[this.id],this.x-57,this.y-80);
        
        //enemy targeting
        var target = null;
        for(var i = enemies.length - 1; i >= 0; i--) {
            if(target && enemies.length > target) {
                var t = enemies[i];
                var u = enemies[target];
                if(dist(this.x,this.y,enemies[0].x,enemies[0].y) < rng[this.id]/2){
                    target = 0;
                }
                else if(dist(t.x, t.y, this.x, this.y) < dist(u.x,u.y,this.x,this.y)) {
                    target = i; 
                }
            } else {
                target = i;
            }
        }
        
        
        
        
        //archers
        if(this.id < 5){
            this.id = constrain(this.id,0,this.constraints.archers[level]);
            //{
            if(dist(mouseX,mouseY,this.x,this.y) < 45 && this.id< this.constraints.archers[level]){
                if(mouseIsReleased() && this.guiT <= 0 && !this.gui){
                    this.gui = true;
                    this.guiT = 5;
                }
            }
            else{
                this.gui = false;
            }
            if(this.id <= 1){
                if(this.gui){
                fill(48, 47, 48);
                ellipse(this.x,this.y-20,50,50);
                fill(209, 147, 39);
                triangle(this.x-15,this.y-15,this.x+15,this.y-15,this.x,this.y-40);
                
                textAlign(CENTER,CENTER);
                textSize(15);
                text(towerData.archer.cost[this.id+1],this.x,this.y-5);
                if(dist(mouseX,mouseY,this.x,this.y-20) < 25 && mouseIsReleased() && this.guiT <= 0 && gold >= towerData.archer.cost[this.id+1]){
                    this.id++;
                    this.gui = false;
                    gold-=towerData.archer.cost[this.id];
                    
                }
            }
            }
            else if(this.id === 2){
                if(this.gui){
                    fill(48, 47, 48);
                    ellipse(this.x-20,this.y-20,30,30);
                    ellipse(this.x+20,this.y-20,30,30);
                    rect(this.x-15,this.y-15,30,20,5);
                    fill(209, 147, 39);
                    triangle(this.x-30,this.y-15,this.x-10,this.y-15,this.x-20,this.y-30);
                    triangle(this.x+30,this.y-15,this.x+10,this.y-15,this.x+20,this.y-30);
                    
                    textAlign(CENTER,CENTER);
                    textSize(15);
                    text(towerData.archer.cost[this.id+1],this.x,this.y-5);
                    if(dist(mouseX,mouseY,this.x-20,this.y-20) < 15 && mouseIsReleased() && this.guiT <= 0  && gold >= towerData.archer.cost[this.id+1]){
                        this.id++;
                        this.gui = false;
                        gold-=towerData.archer.cost[this.id];
                        
                    }
                    if(dist(mouseX,mouseY,this.x+20,this.y-20) < 15 && mouseIsReleased() && this.guiT <= 0 && gold >= towerData.archer.cost[this.id+1]){
                        this.id+=2;
                        this.gui = false;
                        gold-=towerData.archer.cost[this.id];
                        
                    }
                }
            }
            this.guiT--;
            //} upgrade mess
        
            this.t++;
            if(target !== null) {
                var t = enemies[target];
                if(dist(t.x, t.y, this.x, this.y) < towerData.archer.rng[this.id]/2) {
                    this.ti++;
                    this.t++;
                    if(this.t > towerData.archer.re[this.id]){
                        this.bullets.push(new Bullet(this.x,this.y-50,this.id,t.x,t.y));
                        this.t = 0;
                    }
                    if(this.id === 3){
                        if(this.ti > 500){
                            this.bullets.push(new Bullet(this.x,this.y-50,"bolt",t.x,t.y));
                            this.ti = 0;
                        }
                        
                    }
                    if(this.id === 4){
                        if(this.ti > 500){
                            this.bullets.push(new Bullet(this.x,this.y-50,"trident",t.x,t.y));
                            this.ti = 0;
                        }
                        
                    }
                    
                }
                else{
                    this.t = towerData.archer.re[this.id]-1;
                }
            }
            if(dist(mouseX,mouseY,this.x,this.y) < 35){
                fill(0, 0, 0,10);
                ellipse(this.x,this.y,towerData.archer.rng[this.id],towerData.archer.rng[this.id]);
            }
            //bullet displaying
            for(var i = this.bullets.length-1; i >= 0; i--){
                var b = this.bullets[i];
                b.draw();
                if(target !== null){
                    b.tx = enemies[target].x;
                    b.ty = enemies[target].y;
                }
                if(b.ded || dist(this.x,this.y,b.x,b.y) > towerData.archer.rng[this.t-10]/2){
                    this.bullets.splice(i,1);
                }
                
            }
        }
        //barracks
        else if(this.id < 10){
            this.id = constrain(this.id,0,this.constraints.barracks[level]);
            //{
            if(dist(mouseX,mouseY,this.x,this.y) < 65){
                if(mouseIsReleased() && this.guiT <= 0 && !this.gui){
                    this.gui = true;
                    this.guiT = 5;
                }
            }
            else{
                this.gui = false;
            }
            if(this.gui){
                fill(51, 51, 51);
                ellipse(this.x,this.y-55,25,25);
                fill(39, 116, 176);
                ellipse(this.x,this.y-55,15,15);
                if(dist(mouseX,mouseY,this.x,this.y-55) < 25/2){
                    if(mouseIsReleased()){
                        this.rally.selected = true;
                        this.guiT = 5;
                    }
                }
            }
            if(this.id <= 6){
                if(this.gui){
                fill(48, 47, 48);
                ellipse(this.x,this.y-20,50,50);
                fill(209, 147, 39);
                triangle(this.x-15,this.y-15,this.x+15,this.y-15,this.x,this.y-40);
                
                textAlign(CENTER,CENTER);
                textSize(15);
                text(towerData.barracks.cost[this.id-4],this.x,this.y-5);
                if(dist(mouseX,mouseY,this.x,this.y-20) < 25 && mouseIsReleased() && this.guiT <= 0  && this.id< this.constraints.barracks[level] && gold >= towerData.barracks.cost[this.id-4]){
                    this.troops = [];
                    this.id++;
                    gold-=towerData.barracks.cost[this.id-5];
                    this.gui = false;
                    for(var i = 0; i < 3; i++){
                        this.troops.push(new Troop(this.rally.x,this.rally.y,this.id-5));
                    }
                    
                }
            }
            }
            else if(this.id === 7){
                if(this.gui){
                    fill(48, 47, 48);
                    ellipse(this.x-20,this.y-20,30,30);
                    ellipse(this.x+20,this.y-20,30,30);
                    rect(this.x-15,this.y-15,30,20,5);
                    fill(209, 147, 39);
                    triangle(this.x-30,this.y-15,this.x-10,this.y-15,this.x-20,this.y-30);
                    triangle(this.x+30,this.y-15,this.x+10,this.y-15,this.x+20,this.y-30);
                    
                    textAlign(CENTER,CENTER);
                    textSize(15);
                    text(towerData.barracks.cost[this.id-4],this.x,this.y-5);
                    if(dist(mouseX,mouseY,this.x-20,this.y-20) < 15 && mouseIsReleased() && this.guiT <= 0 && this.id< this.constraints.barracks[level] && gold >= towerData.barracks.cost[this.id-4]){
                        
                        this.id++;
                        gold-=towerData.barracks.cost[this.id-5];
                        this.troops = [];
                        this.gui = false;
                        for(var i = 0; i < 3; i++){
                        this.troops.push(new Troop(this.rally.x,this.rally.y,this.id-5));
                    }
                        
                        
                    }
                    if(dist(mouseX,mouseY,this.x+20,this.y-20) < 15 && mouseIsReleased() && this.guiT <= 0 && this.id< this.constraints.barracks[level]){
                        this.id+=2;
                        gold-=towerData.barracks.cost[this.id-5];
                        this.troops = [];
                        this.gui = false;
                        for(var i = 0; i < 3; i++){
                        this.troops.push(new Troop(this.rally.x,this.rally.y,this.id-5));
                    }
                        
                    }
                }
            }
            this.guiT--;
            //} upgrade mess
            if(this.rally.selected){
                fill(0, 149, 255,50);
                ellipse(this.x,this.y,towerData.barracks.rng[this.id-5],towerData.barracks.rng[this.id-5]);
                fill(37, 115, 184);
                ellipse(mouseX,mouseY,5,5);
                if(mouseIsReleased() && this.guiT <= 0 && dist(mouseX,mouseY,this.x,this.y) < towerData.barracks.rng[this.id-5]/2){
                    this.rally.x = mouseX;
                    this.rally.y = mouseY;
                    this.rally.selected = false;
                    for(var i = 0; i < this.troops.length; i++){
                        var t = this.troops[i];
                        t.attacking = false;
                    }
                }
            }
            
            
            for(var i = this.troops.length-1; i >= 0; i--){
                var t = this.troops[i];
                t.draw();
                if(t.hp <= 0){
                    this.troops.splice(i,1);
                }
                if(!t.fighting && t.id !== 5){
                    t.x = (this.rally.x+i*25)-27;
                    t.y = (this.rally.y+sin(i*90)*20);
                }
                if(t.id !== 5){
                    t.id = this.id-5;
                }
            }
            if(this.troops.length < 3){
                this.t++;
                if(this.t > towerData.barracks.re[this.id-5]){
                    this.troops.push(new Troop(this.rally.x,this.rally.y,this.id-5));
                    this.t = 0;
                }
            }
            if(this.id === 9){
                for(var i = 0; i < enemies.length; i++){
                    if(dist(enemies[i].x,enemies[i].y,this.x,this.y) < towerData.barracks.rng[4]/2){
                        if(enemies[i].hp <= 0 && ~~random(0,2) === 0){
                            this.troops.push(new Troop(this.rally.x+random(-25,25),this.rally.y+random(-25,25),5));
                        }
                    }
                }
            }
        }
        //mages
        else if(this.id < 15){
            this.id = constrain(this.id,0,this.constraints.mages[level]);
            //{
            if(dist(mouseX,mouseY,this.x,this.y) < 45 && this.id< this.constraints.mages[level]){
                if(mouseIsReleased() && this.guiT <= 0 && !this.gui){
                    this.gui = true;
                    this.guiT = 5;
                }
            }
            else{
                this.gui = false;
            }
            if(this.id <= 11){
                if(this.gui){
                fill(48, 47, 48);
                ellipse(this.x,this.y-20,50,50);
                fill(209, 147, 39);
                triangle(this.x-15,this.y-15,this.x+15,this.y-15,this.x,this.y-40);
                
                textAlign(CENTER,CENTER);
                textSize(15);
                text(towerData.magic.cost[this.id-9],this.x,this.y-5);
                if(dist(mouseX,mouseY,this.x,this.y-20) < 25 && mouseIsReleased() && this.guiT <= 0 && gold >= towerData.magic.cost[this.id-9]){
                    this.id++;
                    this.gui = false;
                    gold-=towerData.magic.cost[this.id-10];
                    
                    
                }
            }
            }
            else if(this.id === 12){
                if(this.gui){
                    fill(48, 47, 48);
                    ellipse(this.x-20,this.y-20,30,30);
                    ellipse(this.x+20,this.y-20,30,30);
                    rect(this.x-15,this.y-15,30,20,5);
                    fill(209, 147, 39);
                    triangle(this.x-30,this.y-15,this.x-10,this.y-15,this.x-20,this.y-30);
                    triangle(this.x+30,this.y-15,this.x+10,this.y-15,this.x+20,this.y-30);
                    
                    textAlign(CENTER,CENTER);
                    textSize(15);
                    text(towerData.magic.cost[this.id-9],this.x,this.y-5);
                    if(dist(mouseX,mouseY,this.x-20,this.y-20) < 15 && mouseIsReleased() && this.guiT <= 0 && gold >= towerData.magic.cost[this.id-9]){
                        this.id++;
                        this.gui = false;
                        gold-=towerData.magic.cost[this.id-10];
                        
                    }
                    if(dist(mouseX,mouseY,this.x+20,this.y-20) < 15 && mouseIsReleased() && this.guiT <= 0 && gold >= towerData.magic.cost[this.id-9]){
                        this.id+=2;
                        this.gui = false;
                        gold-=towerData.magic.cost[this.id-10];
                        
                    }
                }
            }
            this.guiT--;
            //} upgrade mess
            
            
            this.t++;
            if(target !== null) {
                var t = enemies[target];
                if(dist(t.x, t.y, this.x, this.y) < towerData.magic.rng[this.id-10]/2) {
                    this.t++;
                    if(this.t > towerData.magic.re[this.id-10]){
                        this.bullets.push(new Bullet(this.x,this.y-50,this.id,t.x,t.y));
                        this.t = 0;
                    }
                }
                else{
                    this.t = towerData.magic.re[this.id-10]-1;
                }
            }
            if(dist(mouseX,mouseY,this.x,this.y) < 35){
            fill(0, 0, 0,10);
            ellipse(this.x,this.y,towerData.magic.rng[this.id-10],towerData.magic.rng[this.id-10]);
        }
            //bullet displaying
            for(var i = this.bullets.length-1; i >= 0; i--){
                var b = this.bullets[i];
                b.draw();
                if(target !== null){
                    b.tx = enemies[target].x;
                    b.ty = enemies[target].y;
                }
                if(b.ded || dist(this.x,this.y,b.x,b.y) > towerData.magic.rng[this.t-10]/2){
                    this.bullets.splice(i,1);
                }
            }   
            
            
        }
        //bombards
        else if(this.id < 20){
            this.id = constrain(this.id,0,this.constraints.bombards[level]);
            //{
            if(dist(mouseX,mouseY,this.x,this.y) < 45 && this.id< this.constraints.bombards[level]){
                if(mouseIsReleased() && this.guiT <= 0 && !this.gui){
                    this.gui = true;
                    this.guiT = 5;
                }
            }
            else{
                this.gui = false;
            }
            if(this.id <= 16){
                if(this.gui){
                fill(48, 47, 48);
                ellipse(this.x,this.y-20,50,50);
                fill(209, 147, 39);
                triangle(this.x-15,this.y-15,this.x+15,this.y-15,this.x,this.y-40);
                
                textAlign(CENTER,CENTER);
                textSize(15);
                
                text(towerData.bombard.cost[this.id-14],this.x,this.y-5);
                if(dist(mouseX,mouseY,this.x,this.y-20) < 25 && mouseIsReleased() && this.guiT <= 0 && gold >= towerData.bombard.cost[this.id-14]){
                    this.id++;
                    this.gui = false;
                    gold-=towerData.bombard.cost[this.id-15];
                    
                }
            }
            }
            else if(this.id === 17){
                if(this.gui){
                    fill(48, 47, 48);
                    ellipse(this.x-20,this.y-20,30,30);
                    ellipse(this.x+20,this.y-20,30,30);
                    rect(this.x-15,this.y-15,30,20,5);
                    fill(209, 147, 39);
                    triangle(this.x-30,this.y-15,this.x-10,this.y-15,this.x-20,this.y-30);
                    triangle(this.x+30,this.y-15,this.x+10,this.y-15,this.x+20,this.y-30);
                    
                    textAlign(CENTER,CENTER);
                    textSize(15);
                    text(towerData.bombard.cost[4],this.x,this.y-5);
                    if(dist(mouseX,mouseY,this.x-20,this.y-20) < 15 && mouseIsReleased() && this.guiT <= 0 && gold >= towerData.bombard.cost[this.id-14]){
                        this.id++;
                        this.gui = false;
                        gold-=towerData.bombard.cost[this.id-15];
                        
                    }
                    if(dist(mouseX,mouseY,this.x+20,this.y-20) < 15 && mouseIsReleased() && this.guiT <= 0 && gold >= towerData.bombard.cost[this.id-14]){
                        this.id+=2;
                        this.gui = false;
                        gold-=towerData.bombard.cost[this.id-15];
                        
                    }
                }
            }
            this.guiT--;
            //} upgrade mess
        
            this.t++;
            if(target !== null) {
                var t = enemies[target];
                if(dist(t.x, t.y, this.x, this.y) < towerData.bombard.rng[this.id-15]/2) {
                    this.ti++;
                    this.t++;
                    if(this.t > towerData.bombard.re[this.id-15]){
                        this.bullets.push(new Bullet(this.x,this.y-50,this.id,t.x,t.y));
                        this.t = 0;
                    }
                    
                }
                else{
                    this.t = towerData.bombard.re[this.id-15]-1;
                }
            }
            if(dist(mouseX,mouseY,this.x,this.y) < 35){
                fill(0, 0, 0,10);
                ellipse(this.x,this.y,towerData.bombard.rng[this.id-15],towerData.bombard.rng[this.id-15]);
            }
            //bullet displaying
            for(var i = this.bullets.length-1; i >= 0; i--){
                var b = this.bullets[i];
                b.draw();
                if(target !== null){
                    b.tx = enemies[target].x;
                    b.ty = enemies[target].y;
                }
                if(b.ded || dist(this.x,this.y,b.x,b.y) > towerData.bombard.rng[this.t-10]/2){
                    this.bullets.splice(i,1);
                }
            }
        }
    }
};

var Group = function(path,num,spacing,enemy,wait){
    this.p = path;
    this.num = num;
    this.spc = spacing;
    this.e = enemy;
    this.t = -1;
    this.w = wait || 0;
};
Group.prototype.draw = function() {
    this.t++;
    if(this.t >= this.w){
        if(this.t-this.w < this.spc*this.num){
            if((this.t-this.w)%this.spc === 0){
                enemies.push(new Enemy(this.e,this.p));
                
            }
            
        }
    }
    
    
    
};
var groups = [];

var waves = [
    [
          
        function(){
        //lesser goblin x3
            groups.push(new Group(0,3,50,0));
        },   
        function(){
        //lesser goblin x3
            groups.push(new Group(0,3,50,0));
        },    
        function(){
        //lesser goblin x6
            groups.push(new Group(0,6,50,0));
        },    
        function(){
        //lesser goblin x6
        //goblin clubber x2
            groups.push(new Group(0,3,50,0,60));
            groups.push(new Group(0,2,500,1));
            groups.push(new Group(0,3,50,0,560));
        },    
        function(){
        //goblin clubber x4
            groups.push(new Group(0,4,200,1));
        },    
        function(){
        //lesser goblin x12
            groups.push(new Group(0,4,40,0));
            groups.push(new Group(0,4,40,0,400));
            groups.push(new Group(0,4,40,0,800));
        },    
        function(){
        //lesser goblin x3
            groups.push(new Group(0,2,80,1));
            groups.push(new Group(0,6,40,0,150));
            groups.push(new Group(0,6,40,0,550));
            groups.push(new Group(0,4,80,1,950));
        },    
    ],//level 1
    [   
        function(){
        //lesser goblin x3
            groups.push(new Group(0,3,50,0));
        },  
        function(){
            //lesser goblin x8
            groups.push(new Group(0,4,50,0,0));
            groups.push(new Group(0,4,50,0,500));
        },
        function(){
            //lesser goblin x18
            groups.push(new Group(0,6,50,0,0));
            groups.push(new Group(0,12,100,0,500));
        },
        function(){
            //lesser goblin x6
            //goblin clubber x3
            groups.push(new Group(0,3,400,1,0));
            groups.push(new Group(1,2,50,0,400));
            groups.push(new Group(1,2,50,0,800));
            groups.push(new Group(1,2,50,0,1200));
        },
        function(){
            //lesser goblin x12
            //goblin clubber x2
            groups.push(new Group(0,12,50,0,0));
            groups.push(new Group(1,2,50,1,200));
        },
        function(){
            //lesser goblin x8
            //goblin slicer x2
            groups.push(new Group(0,2,500,2,0));
            groups.push(new Group(1,8,50,0,400));
        },
        function(){
            //lesser goblin x4
            //goblin clubber x4
            //goblin slicer x4
            groups.push(new Group(0,2,800,2,0));
            groups.push(new Group(0,2,800,2,80));
            groups.push(new Group(0,2,800,1,160));
            groups.push(new Group(0,2,800,1,240));
            groups.push(new Group(0,2,800,0,320));
            groups.push(new Group(0,2,800,0,400));
        },
        function(){
            //lesser goblin x48
            //goblin clubber x2
            groups.push(new Group(0,2,1600,1,0));
            groups.push(new Group(0,24,40,0,70));
            groups.push(new Group(0,24,40,0,1670));
        },
        function(){
            //lesser goblin x24
            //goblin clubber x12
            //goblin slicer x2
            groups.push(new Group(0,2,70,2,0));
            groups.push(new Group(0,6,140,1,140));
            groups.push(new Group(0,12,40,0,1000));
            groups.push(new Group(1,6,140,1,1900));
            groups.push(new Group(1,12,40,0,2700));
        },
    ],
    [
        function(){
        //lesser goblin x3
            groups.push(new Group(0,3,50,0));
        },  
        function(){
            //lesser goblin x12
            groups.push(new Group(0,6,50,0,0));
            groups.push(new Group(0,6,50,0,1000));
        },    
        function(){
            //lesser goblin x12
            groups.push(new Group(1,6,50,0,0));
            groups.push(new Group(0,6,50,0,40));
        },    
        function(){
            //lesser goblin x4
            //goblin clubber x4
            groups.push(new Group(0,1,50,1,0));
            groups.push(new Group(1,1,50,1,0));
            groups.push(new Group(0,2,40,0,60));
            groups.push(new Group(1,2,40,0,60));
            groups.push(new Group(2,2,440,1,0));
        },    
        function(){
            //lesser goblin x10
            //goblin slicer x4
            groups.push(new Group(0,2,500,2,40));
            groups.push(new Group(1,2,500,2,40));
            groups.push(new Group(2,4,40,0,0));
            groups.push(new Group(2,6,40,0,1000));
        },    
        function(){
            //lesser goblin x24
            //goblin slicer x1
            groups.push(new Group(0,12,40,0,0));
            groups.push(new Group(1,12,40,0,320));
            groups.push(new Group(2,1,40,2,0));
        },    
        function(){
            //lesser goblin x9
            //goblin engineer x1
            groups.push(new Group(0,3,40,0,300));
            groups.push(new Group(0,1,120,3,0));
            groups.push(new Group(1,3,40,0,600));
            groups.push(new Group(2,3,40,0,1600));
        },    
        function(){
            //lesser goblin x12
            //goblin engineer x1
            groups.push(new Group(0,9,40,0,0));
            groups.push(new Group(1,1,120,3,0));
            groups.push(new Group(2,3,40,0,1200));
        },    
        function(){
            //goblin reanimation x18
            groups.push(new Group(0,6,200,4,0));
            groups.push(new Group(1,6,200,4,0));
            groups.push(new Group(2,6,400,4,0));
        },    
        function(){
            //lesser goblin x10
            //goblin clubber x4
            //goblin slicer x2
            //goblin engineer x2
            groups.push(new Group(0,1,40,3,0));
            groups.push(new Group(0,2,70,2,200));
            groups.push(new Group(0,4,70,1,350));
            groups.push(new Group(0,8,40,0,700));
            groups.push(new Group(1,6,40,0,0));
            groups.push(new Group(2,1,400,3,0));
        }, 
    ],
    [
        function(){
        //lesser goblin x3
            groups.push(new Group(0,3,50,0));
        },  
        function(){
            //lesser goblin x12
            groups.push(new Group(0,6,50,0,0));
            groups.push(new Group(1,6,50,0,300));    
            
        },    
        function(){
            //lesser goblin x12
            //goblin clubber x2
            groups.push(new Group(0,6,40,0,0));
            groups.push(new Group(1,6,40,0,0));    
            groups.push(new Group(2,1,50,1,0));
            groups.push(new Group(3,1,50,1,80)); 
            
        },    
        function(){
            //goblin clubber x4
            //goblin slicer x2
            groups.push(new Group(0,2,60,1,0));
            groups.push(new Group(1,2,60,1,0));    
            groups.push(new Group(2,1,50,2,0));
            groups.push(new Group(3,1,50,2,80)); 
            
        },    
        function(){
            //lesser goblin x24
            //goblin clubber x8
            //goblin slicer x2
            groups.push(new Group(0,6,40,0,0));
            groups.push(new Group(1,6,40,0,0));    
            groups.push(new Group(2,1,50,2,0));
            groups.push(new Group(3,1,50,2,80)); 
            groups.push(new Group(0,4,60,1,500));
            groups.push(new Group(1,4,60,1,500));   
            groups.push(new Group(2,6,40,0,1000));
            groups.push(new Group(3,6,40,0,1000));   
            
        },    
        function(){
            //lesser goblin x16
            //goblin engineer x2
            groups.push(new Group(0,4,40,0,200));
            groups.push(new Group(1,4,40,0,200));    
            groups.push(new Group(2,4,50,0,420));
            groups.push(new Group(3,4,50,0,500)); 
            groups.push(new Group(2,1,60,3,0));
            groups.push(new Group(3,1,60,3,80));   
            
        },    
        function(){
            //goblin reanimation x24
            groups.push(new Group(0,6,100,4,0));
            groups.push(new Group(1,6,100,4,0));    
            groups.push(new Group(2,6,100,4,0));
            groups.push(new Group(3,6,100,4,100)); 
            
        },    
        function(){
            //goblin slicer x8
            //spirit ripper x4
            groups.push(new Group(0,2,1000,5,0));
            groups.push(new Group(1,2,1000,5,0));    
            groups.push(new Group(2,4,500,2,0));
            groups.push(new Group(3,4,500,2,0));  
            
        },    
        function(){
            //lesser goblin x48
            //goblin clubber x12
            //goblin slicer x8
            //spirit ripper x2
            groups.push(new Group(0,1,1000,5,0));
            groups.push(new Group(1,1,1000,5,0));  
            groups.push(new Group(0,4,60,2,200));
            groups.push(new Group(1,4,60,2,200)); 
            groups.push(new Group(0,6,60,1,600));
            groups.push(new Group(1,6,60,1,600)); 
            groups.push(new Group(0,12,40,0,1200));
            groups.push(new Group(1,12,40,0,1200)); 
            groups.push(new Group(2,12,200,0,0));
            groups.push(new Group(3,12,200,0,0));  
            
        },    
        function(){
            //lesser goblin x100
            groups.push(new Group(0,25,40,0,0));
            groups.push(new Group(1,25,40,0,0));  
            groups.push(new Group(2,25,40,0,0));
            groups.push(new Group(3,25,40,0,10)); 
                    
        },    
        function(){
            //lesser goblin x48
            //goblin clubber x16
            //goblin slicer x8
            //goblin reanimation x16
            //spirit ripper x4
            //torn spirit x16
            groups.push(new Group(0,2,140,5,0));
            groups.push(new Group(1,2,140,5,0)); 
            groups.push(new Group(0,4,60,2,400));
            groups.push(new Group(1,4,60,2,400));  
            groups.push(new Group(0,8,60,1,800));
            groups.push(new Group(1,8,60,1,800));  
            groups.push(new Group(0,24,40,0,1500));
            groups.push(new Group(1,24,40,0,1500));  
            groups.push(new Group(2,8,200,4,800));
            groups.push(new Group(3,8,200,4,800));
            groups.push(new Group(2,8,200,6,900));
            groups.push(new Group(3,8,200,6,900)); 
            
        },    
        
    ],
    [
        function(){
        //lesser goblin x3
            groups.push(new Group(0,3,50,0));
        },  
        function(){
            //lesser goblin x8
            //goblin cubber x2
            groups.push(new Group(0,2,70,1,0));
            groups.push(new Group(2,8,40,0,280));
            
        },
        function(){
            //lesser goblin x16
            //goblin clubber x4
            groups.push(new Group(0,2,70,1,0));
            groups.push(new Group(0,8,40,0,140));
            groups.push(new Group(2,2,70,1,660));
            groups.push(new Group(2,8,40,0,800));
            
        },   
        function(){
            //goblin slicer x6
            groups.push(new Group(0,2,140,2,0));
            groups.push(new Group(1,2,140,2,35));
            groups.push(new Group(2,2,140,2,0));
                    
        },   
        function(){
            //arachnid spawn x10
            groups.push(new Group(0,5,40,10,0));
            groups.push(new Group(2,5,40,10,0));
            
        },   
        function(){
            //arachnid spawn x20
            groups.push(new Group(0,5,20,10,0));
            groups.push(new Group(2,5,20,10,0));
            groups.push(new Group(1,5,20,10,200));
            groups.push(new Group(2,5,20,10,200));
            
        },   
        function(){
            //goblin clubber x8
            //goblin slicer x4
            groups.push(new Group(1,2,60,2,0));
            groups.push(new Group(2,2,60,2,0));
            groups.push(new Group(1,4,60,1,120));
            groups.push(new Group(2,4,60,1,120));
            
        },   
        function(){
            //lesser goblin x12
            //goblin engineer x2
            groups.push(new Group(0,6,40,0,0));
            groups.push(new Group(1,1,60,3,100));
            groups.push(new Group(2,1,60,3,0));
            groups.push(new Group(2,6,40,0,200));
            
        },   
        function(){
            //arachnid spawn x20
            //arachnid matriarch x4
            groups.push(new Group(0,2,400,11,0));
            groups.push(new Group(1,5,20,10,10));
            groups.push(new Group(1,5,20,10,410));
            groups.push(new Group(2,2,400,11,100));
            groups.push(new Group(2,5,20,10,0));
            groups.push(new Group(2,5,20,10,400));
            
        },   
        function(){
            //lesser goblin x40
            //goblin clubber x12
            //goblin slicer x8
            //goblin reanimation x20
            //raviged spirit x10
            //arachnid spawn x20
            //arachnid matriarch x4
            //Go.B-t3Ch x1
            groups.push(new Group(3,1,400,19,0));
            groups.push(new Group(3,20,100,4,0));
            groups.push(new Group(3,10,200,6,50));
            groups.push(new Group(0,4,60,2,0));
            groups.push(new Group(0,6,60,1,200));
            groups.push(new Group(0,20,40,0,500));
            groups.push(new Group(2,4,60,2,1000));
            groups.push(new Group(2,6,60,1,1200));
            groups.push(new Group(2,20,40,0,1500));
            groups.push(new Group(1,4,200,11,2000));
            groups.push(new Group(1,20,20,10,2000));
            
        },   
        
          
    ],
    [
        function(){
        //lesser goblin x3
            groups.push(new Group(0,3,50,10));
        },  
        function(){
            //arachinid spawn x4
            groups.push(new Group(0,4,100,10,0));
            
        },     
        function(){
            //arachnid spawn x8
            groups.push(new Group(0,8,50,10,0));       
            
        },     
        function(){
            //jungle savage x4
            groups.push(new Group(1,4,40,7,0));
            
        },     
        function(){
            //jungle savage x10
            groups.push(new Group(1,5,40,7,0));
            groups.push(new Group(1,5,40,7,300));
            
        },     
        function(){
            //arachnid spawn x6
            //arachnid matriarch x3
            groups.push(new Group(0,6,20,10,0));
            groups.push(new Group(0,3,200,11,300));
            
        },     
        function(){
            //jungle savage x18
            groups.push(new Group(1,6,40,7,0));
            groups.push(new Group(1,6,40,7,300));
            groups.push(new Group(1,6,40,7,600));
            
        },     
        function(){
            //arachnid matriarch x6
            groups.push(new Group(0,3,60,11,0));
            groups.push(new Group(0,3,60,11,500));
            
        },     
        function(){
            //arachnid spawn x12
            //arachnid matriarch x5
            //jungle savage x12
            groups.push(new Group(0,12,20,10,0));
            groups.push(new Group(0,5,60,11,500));
            groups.push(new Group(1,6,40,7,200));
            groups.push(new Group(1,6,40,7,700));
            
        },     
    ],
    [
        function(){
        //lesser goblin x3
            groups.push(new Group(0,3,50,10));
        },  
        function(){
            //arachnicd spawn x6
            groups.push(new Group(0,3,20,10,0));
            groups.push(new Group(0,3,20,10,200));
        
        },   
        function(){
            //arachnid spawn x10
            groups.push(new Group(0,5,20,10,0));
            groups.push(new Group(0,5,20,10,200));
        
        },   
        function(){
            //jungle savage x6
            groups.push(new Group(1,3,40,7,0));
            groups.push(new Group(1,3,40,7,300));
        
        },   
        function(){
            //jungle savage x10
            groups.push(new Group(1,5,40,7,0));
            groups.push(new Group(1,5,40,7,400));
        
        },   
        function(){
            //arachnid spawn x8
            //arachnid matriarch x2
            groups.push(new Group(0,8,20,10,0));
            groups.push(new Group(0,2,300,11,300));
        
        },   
        function(){
            //jungle savage x8
            //savage hunter x2
            groups.push(new Group(1,8,40,7,0));
            groups.push(new Group(1,2,100,8,500));
        
        },   
        function(){
            //arachnid spawn x10
            //arachnid matriarch x3
            //jungle savage x10
            //savage hunter x3
            groups.push(new Group(0,6,20,10,0));
            groups.push(new Group(0,2,100,11,300));
            groups.push(new Group(5,4,20,10,0));
            groups.push(new Group(5,1,100,11,300));
            groups.push(new Group(1,6,40,7,0));
            groups.push(new Group(1,2,100,8,800));
            groups.push(new Group(3,4,40,7,600));
            groups.push(new Group(2,1,100,8,800));
        
        },   
        function(){
            //arachnid spawn x28
            //arachnid matriarch x8
            groups.push(new Group(0,8,20,10,0));
            groups.push(new Group(0,2,100,11,300));
            groups.push(new Group(5,6,20,10,0));
            groups.push(new Group(5,2,100,11,300));
            groups.push(new Group(0,8,20,10,600));
            groups.push(new Group(0,2,100,11,900));
            groups.push(new Group(5,6,20,10,600));
            groups.push(new Group(5,2,100,11,900));
        
        },   
        function(){
            //jungle savage x36
            //savage hunter x12
            groups.push(new Group(1,6,40,7,0));
            groups.push(new Group(2,6,40,7,30));
            groups.push(new Group(4,6,40,7,20));
            groups.push(new Group(1,2,60,8,600));
            groups.push(new Group(3,2,60,8,600));
            groups.push(new Group(4,2,60,8,600));
            groups.push(new Group(1,6,40,7,1000));
            groups.push(new Group(2,6,40,7,1030));
            groups.push(new Group(4,6,40,7,1020));
            groups.push(new Group(1,2,60,8,1600));
            groups.push(new Group(3,2,60,8,1600));
            groups.push(new Group(4,2,60,8,1600));
        
        },   
        function(){
            //arachnid spawn x28
            //arachnid matriarch x8
            //jungle savage x36
            //savage hunter x12
            groups.push(new Group(0,8,20,10,0));
            groups.push(new Group(0,2,100,11,300));
            groups.push(new Group(5,6,20,10,0));
            groups.push(new Group(5,2,100,11,300));
            groups.push(new Group(1,6,40,7,600));
            groups.push(new Group(2,6,40,7,630));
            groups.push(new Group(4,6,40,7,620));
            groups.push(new Group(1,2,60,8,1600));
            groups.push(new Group(3,2,60,8,1630));
            groups.push(new Group(4,2,60,8,1620));
            groups.push(new Group(0,8,20,10,2300));
            groups.push(new Group(0,2,100,11,2600));
            groups.push(new Group(5,6,20,10,2300));
            groups.push(new Group(5,2,100,11,2600));
            groups.push(new Group(1,6,40,7,3500));
            groups.push(new Group(2,6,40,7,3530));
            groups.push(new Group(4,6,40,7,3520));
            groups.push(new Group(1,2,60,8,4500));
            groups.push(new Group(3,2,60,8,4500));
            groups.push(new Group(4,2,60,8,4500));
        
        },   
    ],
    [
        function(){
        //lesser goblin x3
            groups.push(new Group(0,3,50,10));
        },  
        function(){
            //jungle savage x8
            groups.push(new Group(0,4,40,7,0));
            groups.push(new Group(0,4,40,7,500));
        
        },   
        function(){
            //jungle savage x8
            //savage hunter x1
            groups.push(new Group(0,8,40,7,0));
            groups.push(new Group(2,1,40,8,100));
        
        },   
        function(){
            //arachnid spawn x10
            groups.push(new Group(0,5,20,10,0));
            groups.push(new Group(0,5,20,10,200));
        
        },   
        function(){
            //arachnid matriarch x2
            groups.push(new Group(0,2,200,11,0));
        
        },   
        function(){
            //jungle savage x12
            //savage hunter x2
            groups.push(new Group(0,2,600,8,0));
            groups.push(new Group(0,6,40,7,60));
            groups.push(new Group(0,6,40,7,660));
        
        },   
        function(){
            //savage hunter x6
            groups.push(new Group(0,4,60,8,0));
            groups.push(new Group(2,2,60,8,0));
        
        },   
        function(){
            //arachnid spawn x16
            //arahnid matriarch x1
            groups.push(new Group(0,8,60,10,60));
            groups.push(new Group(0,1,60,11,0));
            groups.push(new Group(1,8,60,10,0));
        
        },   
        function(){
            //arachnid spawn x8
            //arachnid matriarch x1
            //arachnid blazefang x1
            groups.push(new Group(0,1,60,12,0));
            groups.push(new Group(0,1,60,11,100));
            groups.push(new Group(0,8,40,10,200));
        
        },   
        function(){
            //jungle savage x28
            groups.push(new Group(0,6,40,7,0));
            groups.push(new Group(0,10,40,7,300));
            groups.push(new Group(2,6,80,7,0));
        
        },   
        function(){
            //jungle savage x12
            //savage hunter x4
            //savage scorcher x2
            groups.push(new Group(0,6,40,7,100));
            groups.push(new Group(0,1,40,9,0));
            groups.push(new Group(2,2,80,8,0));
            groups.push(new Group(0,6,40,7,1100));
            groups.push(new Group(0,1,40,9,1000));
            groups.push(new Group(2,2,80,8,1000));
        
        },   
        function(){
            //arachnid spawn x12
            //arachnid matriarch x6
            //arachnid blazefang x1
            groups.push(new Group(0,3,115,11,0));
            groups.push(new Group(1,1,40,12,0));
            groups.push(new Group(1,6,20,10,200));
            groups.push(new Group(0,3,400/3,11,1000));
            groups.push(new Group(1,1,40,12,1000));
            groups.push(new Group(1,6,20,10,1200));
        
        },   
        function(){
            //jungle savage x16
            //savage hunter x8
            //savage scorcher x2
            groups.push(new Group(0,2,1000,9,0));
            groups.push(new Group(0,4,60,8,100));
            groups.push(new Group(0,8,40,7,350));
            groups.push(new Group(0,4,60,8,1100));
            groups.push(new Group(0,8,40,7,1350));
        
        },   
        function(){
            //arachnid spawn x25
            //arachnid matriarch x8
            //arachnid blazfang x4
            //jungle savage x25
            //savage hunter x8
            //savage scorcher x4
            groups.push(new Group(0,2,150,9,0));
            groups.push(new Group(0,2,150,12,75));
            groups.push(new Group(0,4,60,8,300));
            groups.push(new Group(0,4,60,11,550));
            groups.push(new Group(0,2,150,9,1500));
            groups.push(new Group(0,2,150,12,1575));
            groups.push(new Group(0,4,60,8,1800));
            groups.push(new Group(0,4,60,11,2050));
            groups.push(new Group(2,25,100,7,0));
            groups.push(new Group(1,25,100,10,0));    
        
        },   
    ],
    [
        function(){
        //lesser goblin x3
            groups.push(new Group(0,3,50,10));
        },  
        function(){
            //jungle savage x12
            groups.push(new Group(0,6,40,7,0));
            groups.push(new Group(0,6,40,7,600));
        
        },  
        function(){
            //jungle savage x16
            //savage hunter x1
            groups.push(new Group(0,8,40,7,0));
            groups.push(new Group(0,8,40,7,600));
            groups.push(new Group(0,1,40,8,1000));
        
        },  
        function(){
            //jungle savage x8
            //savage hunter x2
            groups.push(new Group(1,2,60,8,0));
            groups.push(new Group(1,8,40,7,120));
        
        },  
        function(){
            //arachnid spawn x8
            //arachnid matriarch x1
            groups.push(new Group(0,8,20,10,0));
            groups.push(new Group(1,1,40,11,100));
        
        },  
        function(){
            //arachnid spawn x18
            //arachnid matriarch x2
            groups.push(new Group(0,6,10,10,0));
            groups.push(new Group(0,6,10,10,150));
            groups.push(new Group(0,6,10,10,300));
            groups.push(new Group(0,2,60,11,450));
        
        },  
        function(){
            //arachnid matriarch x4
            groups.push(new Group(0,2,60,11,0));
            groups.push(new Group(1,1,60,11,0));
            groups.push(new Group(2,1,60,11,0));
        
        },  
        function(){
            //jungle savage x8
            //savage scorcher x2
            groups.push(new Group(0,1,60,9,0));
            groups.push(new Group(1,1,60,9,0));
            groups.push(new Group(0,4,40,7,70));
            groups.push(new Group(1,4,40,7,70));
        
        },  
        function(){
            //jungle savage x20
            //savage hunter x6
            groups.push(new Group(0,3,60,8,0));
            groups.push(new Group(1,3,60,8,0));
            groups.push(new Group(0,10,40,7,200));
            groups.push(new Group(1,10,40,7,200));
        
        },  
        function(){
            //arachnid matriarch x4
            //arachnid blazefang x2
            groups.push(new Group(0,1,60,12,0));
            groups.push(new Group(1,1,60,12,0));
            groups.push(new Group(0,2,40,11,100));
            groups.push(new Group(1,2,40,11,100));
        
        },  
        function(){
            //arachnid matriarch x4
            groups.push(new Group(0,3,60,11,0));
            groups.push(new Group(1,3,60,11,0));
            groups.push(new Group(0,3,60,11,500));
            groups.push(new Group(1,3,60,11,500));
        
        },  
        function(){
            //jungle savage x30
            //savage scorcher x2
            groups.push(new Group(0,2,60,9,0));
            groups.push(new Group(0,30,30,7,100));
        
        },  
        function(){
            //arachnid spawn x30
            //arachnid blazefang x2
            groups.push(new Group(1,2,80,12,0));
            groups.push(new Group(1,30,10,10,100));
        
        },  
        function(){
            //jungle savage x30
            //savage scorcher x2
            groups.push(new Group(0,2,60,9,0));
            groups.push(new Group(0,30,30,7,100));
            //arachnid spawn x30
            //arachnid blazefang x2
            groups.push(new Group(1,2,80,12,0));
            groups.push(new Group(1,30,10,10,100));
            groups.push(new Group(2,1,10,20,20));
        
        },  
    ],
    [
         
        function(){
        //lesser goblin x3
            groups.push(new Group(0,6,50,11,0));
        },    
        function(){
        //enzoland citizen x9
            groups.push(new Group(0,3,50,14,0));
            groups.push(new Group(0,3,50,14,300));
            groups.push(new Group(0,3,50,14,600));
        },    
        function(){
        //enzoland citizen x18
            groups.push(new Group(0,3,50,14,0));
            groups.push(new Group(0,3,50,14,300));
            groups.push(new Group(0,3,50,14,600));
            groups.push(new Group(3,3,50,14,1000));
            groups.push(new Group(3,3,50,14,1300));
            groups.push(new Group(3,3,50,14,1500));
        },    
        function(){
        //enzoland champion x4
            groups.push(new Group(1,1,50,15,0));
            groups.push(new Group(1,1,50,15,300));
            groups.push(new Group(1,2,100,15,600));
        },    
        function(){
        //enzoland champion x8
            groups.push(new Group(1,2,100,15,0));
            groups.push(new Group(2,2,100,15,300));
            groups.push(new Group(1,4,100,15,600));
        }, 
        function(){
        //enzoland citizen x24
            groups.push(new Group(0,4,50,14,0));
            groups.push(new Group(0,4,50,14,300));
            groups.push(new Group(0,4,50,14,600));
            groups.push(new Group(3,4,50,14,1000));
            groups.push(new Group(3,4,50,14,1300));
            groups.push(new Group(3,4,50,14,1500));
        //enzoland champion x4
            groups.push(new Group(0,1,50,15,0));
            groups.push(new Group(0,1,50,15,300));
            groups.push(new Group(3,2,100,15,600));
            groups.push(new Group(0,1,50,15,1000));
            groups.push(new Group(0,1,50,15,1300));
            groups.push(new Group(3,2,100,15,1600));
        },  
        function(){
        //enzoland citizen x24
            groups.push(new Group(1,4,50,14,0));
            groups.push(new Group(1,4,50,14,300));
            groups.push(new Group(1,4,50,14,600));
            groups.push(new Group(2,4,50,14,1000));
            groups.push(new Group(2,4,50,14,1300));
            groups.push(new Group(2,4,50,14,1500));
        //enzoland champion x4
            groups.push(new Group(1,2,50,15,0));
            groups.push(new Group(1,1,50,15,300));
            groups.push(new Group(2,6,100,15,600));
            groups.push(new Group(1,2,50,15,1000));
            groups.push(new Group(1,1,50,15,1300));
            groups.push(new Group(2,6,100,15,1600));
        },  
        function(){
            
        //enzoland citizen x48
            groups.push(new Group(1,4,50,14,0));
            groups.push(new Group(1,4,50,14,300));
            groups.push(new Group(1,4,50,14,600));
            groups.push(new Group(2,4,50,14,1000));
            groups.push(new Group(2,4,50,14,1300));
            groups.push(new Group(2,4,50,14,1500));
            groups.push(new Group(0,4,50,14,0));
            groups.push(new Group(0,4,50,14,300));
            groups.push(new Group(0,4,50,14,600));
            groups.push(new Group(3,4,50,14,1000));
            groups.push(new Group(3,4,50,14,1300));
            groups.push(new Group(3,4,50,14,1500));
        //enzoland champion x48
            groups.push(new Group(1,3,50,15,0));
            groups.push(new Group(1,1,50,15,300));
            groups.push(new Group(2,5,100,15,600));
            groups.push(new Group(1,3,50,15,1000));
            groups.push(new Group(1,1,50,15,1300));
            groups.push(new Group(2,5,100,15,1600));
            groups.push(new Group(0,3,50,15,0));
            groups.push(new Group(0,1,50,15,300));
            groups.push(new Group(3,5,100,15,600));
            groups.push(new Group(0,3,50,15,1000));
            groups.push(new Group(0,1,50,15,1300));
            groups.push(new Group(3,5,100,15,1600));
        },  
    ],
    [
           
        function(){
        //lesser goblin x3
            groups.push(new Group(0,3,50,0));
        },    
        function(){
        //enzoland citizen x6
            groups.push(new Group(0,6,30,14,0));
        },    
        function(){
            
        //enzoland citizen x24
            groups.push(new Group(0,6,30,14,0));
            groups.push(new Group(1,6,30,14,500));
            groups.push(new Group(0,6,30,14,1000));
            groups.push(new Group(1,6,30,14,1500));
        },
        function(){
            
            //enzoland citizen x48
            groups.push(new Group(0,8,30,14,0));
            groups.push(new Group(1,8,30,14,300));
            groups.push(new Group(0,8,30,14,600));
            groups.push(new Group(1,8,30,14,900));
            groups.push(new Group(2,8,30,14,1200));
            groups.push(new Group(1,8,30,14,1500));
        },
        function(){
            
        //enzoland champion x12
            groups.push(new Group(0,4,100,15,0));
            groups.push(new Group(1,4,100,15,0));
            groups.push(new Group(2,4,100,15,0));
        },
        function(){
            
        //enzoland champion x30
            groups.push(new Group(0,5,100,15,0));
            groups.push(new Group(1,5,100,15,0));
            groups.push(new Group(2,5,100,15,0));
            groups.push(new Group(0,5,100,15,1000));
            groups.push(new Group(1,5,100,15,1000));
            groups.push(new Group(2,5,100,15,1000));
        },
        function(){
            
        //enzoland champion x30
            groups.push(new Group(0,4,100,15,0));
            groups.push(new Group(1,4,100,15,0));
            groups.push(new Group(2,4,100,15,0));
            groups.push(new Group(0,4,100,15,1000));
            groups.push(new Group(1,4,100,15,1000));
            groups.push(new Group(2,4,100,15,1000));
        //enzoland citizen x48
            groups.push(new Group(0,6,30,14,0));
            groups.push(new Group(1,6,30,14,300));
            groups.push(new Group(0,6,30,14,600));
            groups.push(new Group(1,6,30,14,900));
            groups.push(new Group(2,6,30,14,1200));
            groups.push(new Group(1,6,30,14,1500));
        },
        function(){
            
        //enzoland cultist x2
            groups.push(new Group(0,1,1000,16,0));
            groups.push(new Group(1,1,1000,16,0));
        
        },   
        function(){
            
        //enzoland cultist x4
            groups.push(new Group(2,2,600,16,0));
            groups.push(new Group(1,2,600,16,0));
        
        },   
        function(){
            
        //enzoland champion x30
            groups.push(new Group(0,4,100,15,0));
            groups.push(new Group(1,4,100,15,0));
            groups.push(new Group(2,4,100,15,0));
            groups.push(new Group(0,4,100,15,1000));
            groups.push(new Group(1,4,100,15,1000));
            groups.push(new Group(2,4,100,15,1000));
        //enzoland citizen x48
            groups.push(new Group(0,6,30,14,0));
            groups.push(new Group(1,6,30,14,300));
            groups.push(new Group(0,6,30,14,600));
            groups.push(new Group(1,6,30,14,900));
            groups.push(new Group(2,6,30,14,1200));
            groups.push(new Group(1,6,30,14,1500));
        //enzoland cultist x2
            groups.push(new Group(0,1,1000,16,0));
            groups.push(new Group(1,1,1000,16,0));
        },    
    ],
    [
           
        function(){
            
        //lesser goblin x3
            groups.push(new Group(0,3,50,14,0));
        },    
        function(){
            
        //enzoland citizen x16
            groups.push(new Group(0,8,30,14,0));
            groups.push(new Group(1,8,30,14,600));
        },    
        function(){
            
        //enzoland citizen x36
            groups.push(new Group(0,8,30,14,0));
            groups.push(new Group(1,8,30,14,0));
            groups.push(new Group(0,10,30,14,600));
            groups.push(new Group(1,10,30,14,600));
        },    
        function(){
            
        //enzoland champion x12
            groups.push(new Group(0,6,100,15,0));
            groups.push(new Group(1,6,100,15,600));
        },    
        function(){
            
        //enzoland champion x16
            groups.push(new Group(0,8,100,15,0));
            groups.push(new Group(1,8,100,15,0));
        //enzoland citizen x24
            groups.push(new Group(0,6,30,14,600));
            groups.push(new Group(1,6,30,14,600));
            groups.push(new Group(0,6,30,14,1200));
            groups.push(new Group(1,6,30,14,1200));
        },    
        function(){
            
        //enzoland cultist x4
            groups.push(new Group(0,2,500,16,0));
            groups.push(new Group(1,2,500,16,600));
        },    
        function(){
            
        //enzoland cultist x2
            groups.push(new Group(0,1,500,16,0));
            groups.push(new Group(1,1,500,16,1000));
        //enzoland champion x20
            groups.push(new Group(0,10,100,15,300));
            groups.push(new Group(1,10,100,15,1300));
        //enzoland citizen x20
            groups.push(new Group(0,10,100,14,300));
            groups.push(new Group(1,10,100,14,1300));
        },
        function(){
            
        //enzoland cultist x2
            groups.push(new Group(0,1,500,16,500));
            groups.push(new Group(1,1,500,16,1500));
        //enzoland champion x20
            groups.push(new Group(0,10,100,15,500));
            groups.push(new Group(1,10,100,15,1500));
        //enzoland citizen x20
            groups.push(new Group(0,10,100,14,500));
            groups.push(new Group(1,10,100,14,1500));
        //daddy x1
            groups.push(new Group(0,1,500,17,0));
        //unkie x1
            groups.push(new Group(1,1,500,18,1000));
        },
        function(){
            
        //enzoland cultist x2
            groups.push(new Group(0,1,500,16,500));
            groups.push(new Group(1,1,500,16,500));
        //enzoland champion x30
            groups.push(new Group(0,15,100,15,500));
            groups.push(new Group(1,15,100,15,500));
        //enzoland citizen x20
            groups.push(new Group(0,10,100,14,500));
            groups.push(new Group(1,10,100,14,500));
        //mister bean x1
            groups.push(new Group(2,1,500,21,0));
        },
    ],
    
];
var lots = [
    function(){
        
        towers.push(new Tower(210,110,"blank"));
        towers.push(new Tower(290,70,"blank"));
        towers.push(new Tower(300,210,"blank"));
        towers.push(new Tower(130,310,"blank"));
        towers.push(new Tower(430,310,"blank"));
    },
    function(){
        
        towers.push(new Tower(350,70,"blank"));
        towers.push(new Tower(370,250,"blank"));
        towers.push(new Tower(470,230,"blank"));
        towers.push(new Tower(160,250,"blank"));
        towers.push(new Tower(160,450,"blank"));
        towers.push(new Tower(300,430,"blank"));
    },
    function(){
        
        towers.push(new Tower(325,80,"blank"));
        towers.push(new Tower(425,225,"blank"));
        towers.push(new Tower(495,195,"blank"));
        towers.push(new Tower(265,225,"blank"));
        towers.push(new Tower(155,350,"blank"));
        towers.push(new Tower(255,420,"blank"));
        towers.push(new Tower(425,480,"blank"));
        towers.push(new Tower(535,480,"blank"));
    },
    function(){
        
        towers.push(new Tower(140,80,"blank"));
        towers.push(new Tower(460,80,"blank"));
        towers.push(new Tower(140,420,"blank"));
        towers.push(new Tower(460,420,"blank"));
        towers.push(new Tower(70,130,"blank"));
        towers.push(new Tower(530,130,"blank"));
        towers.push(new Tower(70,370,"blank"));
        towers.push(new Tower(530,370,"blank"));
        towers.push(new Tower(380,480,"blank"));
        towers.push(new Tower(220,480,"blank"));
    },
    function(){
        
        towers.push(new Tower(200,140,"blank"));
        towers.push(new Tower(470,140,"blank"));
        towers.push(new Tower(470,260,"blank"));
        towers.push(new Tower(385,260,"blank"));
        towers.push(new Tower(555,260,"blank"));
        towers.push(new Tower(215,285,"blank"));
        towers.push(new Tower(40,310,"blank"));
        towers.push(new Tower(110,395,"blank"));
        towers.push(new Tower(215,480,"blank"));
        towers.push(new Tower(385,480,"blank"));
        towers.push(new Tower(385,370,"blank"));
    },
    function(){
        
        towers.push(new Tower(270,150,"blank"));
        towers.push(new Tower(273,270,"blank"));
        towers.push(new Tower(470,170,"blank"));
        towers.push(new Tower(550,250,"blank"));
        towers.push(new Tower(550,400,"blank"));
        towers.push(new Tower(420,340,"blank"));
    },
    function(){
        
        towers.push(new Tower(100,120,"blank"));
        towers.push(new Tower(50,370,"blank"));
        towers.push(new Tower(120,460,"blank"));
        towers.push(new Tower(280,460,"blank"));
        towers.push(new Tower(380,460,"blank"));
        towers.push(new Tower(480,430,"blank"));
        towers.push(new Tower(255,340,"blank"));
    },
    function(){
        
        towers.push(new Tower(150,100,"blank"));
        towers.push(new Tower(70,220,"blank"));
        towers.push(new Tower(245,185,"blank"));
        towers.push(new Tower(320,155,"blank"));
        towers.push(new Tower(360,315,"blank"));
        towers.push(new Tower(270,345,"blank"));
        towers.push(new Tower(475,405,"blank"));
        towers.push(new Tower(465,475,"blank"));
    },
    function(){
        
        towers.push(new Tower(230,330,"blank"));
        towers.push(new Tower(315,330,"blank"));
        towers.push(new Tower(285,480,"blank"));
        towers.push(new Tower(75,380,"blank"));
        towers.push(new Tower(70,280,"blank"));
        towers.push(new Tower(45,190,"blank"));
        towers.push(new Tower(45,75,"blank"));
        towers.push(new Tower(120,480,"blank"));
        towers.push(new Tower(490,410,"blank"));
        towers.push(new Tower(490,290,"blank"));
    },
    function(){
        
        towers.push(new Tower(135,340,"blank"));
        towers.push(new Tower(215,430,"blank"));
        towers.push(new Tower(390,430,"blank"));
        towers.push(new Tower(450,350,"blank"));
        towers.push(new Tower(320,250,"blank"));
        towers.push(new Tower(235,235,"blank"));
        towers.push(new Tower(305,170,"blank"));
        towers.push(new Tower(380,110,"blank"));
        towers.push(new Tower(545,135,"blank"));
        
    },
    function(){
        
        towers.push(new Tower(225,360,"blank"));
        towers.push(new Tower(215,480,"blank"));
        towers.push(new Tower(385,480,"blank"));
        towers.push(new Tower(425,380,"blank"));
        towers.push(new Tower(485,310,"blank"));
        towers.push(new Tower(315,275,"blank"));
        towers.push(new Tower(450,145,"blank"));
        towers.push(new Tower(60,160,"blank"));
        towers.push(new Tower(155,160,"blank"));
        towers.push(new Tower(250,160,"blank"));
    },
    function(){
        
        towers.push(new Tower(220,360,"blank"));
        towers.push(new Tower(380,360,"blank"));
        towers.push(new Tower(220,480,"blank"));
        towers.push(new Tower(380,480,"blank"));
        towers.push(new Tower(125,330,"blank"));
        towers.push(new Tower(475,330,"blank"));
        towers.push(new Tower(550,270,"blank"));
        towers.push(new Tower(50,270,"blank"));
        towers.push(new Tower(150,125,"blank"));
        towers.push(new Tower(450,125,"blank"));
        
    },
];
var w = {
    num: 0,
    t: 5,
    ti: 0,
};
var levelGui = function(){
    
    pushMatrix();
    translate(0,500);
    noStroke();
    fill(61, 61, 61);
    rect(0,0,600,100);
    fill(232, 232, 232);
    rect(0,0,600,10);
    fill(212, 212, 212);
    textAlign(CENTER,CENTER);
    textFont(createFont(" default"));
    textSize(30);
    text("health - "+health,90,35);
    fill(214, 183, 30);
    text("gold - "+gold,90,70);
    fill(77, 77, 77);
    noStroke();
    rect(200,30,150,50);
    fill(156, 156, 156);
    text("wave "+(w.num+1),275,55);
    if(mouseX > 200 && mouseX < 350 && mouseY > 530 && mouseY < 580){
        fill(156, 156, 156);
        noStroke();
        rect(200,30,150,50);
        fill(74, 74, 74);
        text("next wave",275,55);
        if(mouseIsReleased() && w.t > 10 && enemies.length === 0){
            w.t = 0;
            w.ti = 0;
            w.num++;
        }
    }
    fill(179, 4, 4);
    rect(200,80,150,5);
    fill(255, 0, 0);
    rect(200,80,(100-((w.ti)/8))*1.51,5);
    fill(43, 43, 43);
    rect(360,30,100,55);
    fill(34, 153, 26);
    textSize(30);
    text("SAVE",410,57);
    if(mouseX > 360 && mouseX < 460 && mouseY > 530 && mouseY < 585){
        
        fill(37, 168, 16);
        rect(360,30,100,55);
        fill(51, 51, 51);
        textSize(30);
        text("SAVE",410,57);
        if(mouseIsReleased()){
            println('var saveCode = ['+level+','+'"game",'+'0,0,2,1,2,5.3,"combat",7,1,1,8,1,0,0,1,false,true,null,function(i){return i+4.1;},0,false,undefined];');
        }
    }
    cornerLogo(545,25,"light");
    popMatrix();
};
var outcome;
/*mouseReleased = function(){
    // x
            groups.push(new Group(2,1,80,20,0));
            groups.push(new Group(0,25,40,7,100));
            groups.push(new Group(1,75,10,10,100));
            groups.push(new Group(2,12,120,8,200));
            groups.push(new Group(2,3,450,9,200));
            groups.push(new Group(2,3,450,12,425));
};*/

//enemies.push();

lots[level]();

var gold = startGold[level];



var game = function(){
    
    pushMatrix();
    translate(0,0);
    background(240, 240, 240);

    image(g.levels[level],0,0);
    
    for(var i = 0; i < levels[level].track.length; i++){
        beginShape();
        for(var j = 0; j < levels[level].track[i].length; j++){
            noFill();            stroke(trackColors[i]);
            strokeWeight(25);
            //vertex(levels[level].track[i][j][0],levels[level].track[i][j][1]);
            fill(255, 255, 255);
            textSize(25);
            textAlign(CENTER,CENTER);
            //text(j,levels[level].track[i][j][0],levels[level].track[i][j][1]);
            noFill();
            
        }
        endShape();
    }
    noStroke();
            
    
    
            
    for(var i = 0; i < enemies.length; i++){
        
        var e = enemies[i];
        e.draw();
        if(e.y > 500){
            
            health--;
            enemies.splice(i,1);
            if(e.t >= 19){
                health-=20;
            }
        }
        if(e.x > 600){
            
            enemies.splice(i,1);
            health--;
            if(e.t >= 19){
                health-=20;
            }
        }
        if(e.x < 0){
            
            enemies.splice(i,1);
            health--;
            if(e.t >= 19){
                health-=20;
            }
        }
        if(e.hp <= 0){
            
            gold += e.rew;
            enemies.splice(i,1);
            
        }
    }
    
    
    for(var i = 0; i < groups.length; i++){
        
        var g = groups[i];
        g.draw();
        if(g.t > g.n*g.spc){
            
            groups.splice(i,1);
        }
    }
    for(var i = towers.length-1; i >= 0; i--){
        
        var t = towers[i];
        t.draw();
    }
    
    
    for(var i = Psystems.length-1; i >= 0; i--){
        
        var ps = Psystems[i];
        ps.draw();
        if(ps.ded || ps.t > 255){
            Psystems.splice(i,1);
        }
    }
    
    
    if(w.num < waves[level].length){
        
        w.t++;
        if(w.t <= 1){
            
            waves[level][w.num]();
        }
        if(w.t > 10 && enemies.length === 0){
            
            w.ti++;
            if(~~(100-((w.ti)/8)) <= 0){
                
                w.t = 0;
                w.ti = 0;
                w.num++;
            }
        }
        
    }
    
    
    levelGui();
    if(w.num === waves[level].length && level !== 11){
        
        scene = "victory";
    }
    if(w.num === waves[level].length && level === 11){
        
        scene = "winScreen";
    }
    popMatrix();
    for(var i = 0; i < alerts.length; i++){
        
        var a = alerts[i];
        a.draw();
        if(a.ded){
            
            alerts.splice(i,1);
        }
    }
    if(level === 0){
        
        fill(36, 36, 36);
        textSize(20);
        text("click a space to\nbuild a tower.\nyou can build a\narcher, barrack,\nmagic, or bombard\ntower here.",130,430);
        text("stop enemies from\nreaching this point",330,470);
    }
    if(health <= 0){
        
        scene = "loss";
    }
};

var hx = [];
for(var i = 0; i < 40; i++){
    
    hx.push({
        x:random(0,600),
        y:random(0,600),
        s:random(50,150),
        c:~~random(0,2),
        v:{
            x:random(-0.5,0.5), 
            y: random(-0.5,0.5)
            
        }
    });
}
var titleScreen = function(){
    background(186, 186, 186);
    var c1 = color(255, 255, 255, 100);
    var c2 = color(194, 194, 194, 100);
    for(var i = 0; i < hx.length; i++){
        
        noStroke();
        if(hx[i].c === 0){
            
            fill(c1);
        }
        else{
            fill(c2);
        }
        var h = hx[i];
        hexagon(h.x,h.y,h.s);
        h.x += h.v.x;
        h.y += h.v.y;
        
        if(abs(h.x-300) > 300) {
            
        h.v.x -= (h.x - 300)/10000;
        }
        if(abs(h.y-300) > 300) {
            
        h.v.y -= (h.y - 300)/10000;
        }
    }
    
    cornerLogo(530,530,"dark");
    noStroke();
    fill(59, 59, 59);
    textAlign(CENTER,CENTER);
    textSize(100);
    text("KINGDOM",300,100);
    fill(255, 68, 0);
    textSize(174);
    text("RUSH",300,224);
    
    fill(46, 46, 46);
    beginShape();
    vertex(300,350);
    vertex(350,400);
    vertex(350,550);
    vertex(400,550);
    vertex(410,560);
    vertex(400,570);
    vertex(350,570);
    vertex(325,580);
    vertex(325,600);
    vertex(275,600);
    vertex(275,580);
    vertex(250,570);
    vertex(200,570);
    vertex(190,560);
    vertex(200,550);
    vertex(250,550);
    vertex(250,400);
    endShape();
    
    fill(255, 81, 0);
    triangle(275,450,325,475,275,500);
    
    fill(64, 64, 64);
    textSize(35.5);
    text("Can you defend the kingdom?",300,317);
    
    if(mouseX > 275 && mouseX < 325 && mouseY > 450 && mouseY < 500){
        
        fill(201, 201, 201);
        triangle(275,450,325,475,275,500);
        if(mouseIsReleased()){
            
            scene = "intro";
        }
    }

};

var vd = {
    
    name:[
        "windmill valley",
        "ironwood forest",
        "pebblestone creek",
        "grove of giants",
        "ruins of caltaria",
        "creepvine jungle",
        "mak'qua village",
        "crimson crevace",
        "golden empire",
        "the wastes",
        "rift of cinders",
        "bean mountain",
    ],
    des:[
        "General! A small group of goblins\nhave been sighted\nin the countryside\ntown of windvale.\nyou must stop them\nbefore they destroy the town.\nsuspiciously, the capital of lineara has\ngone silent, lets hope nothing\nbefell it...\n\nlvl. 1 towers unlocked",    
        
        "After the victory against the\ngoblins at windvale,\nwe discovered that evil\nruns deeper here. You must\nvanquish the goblinoid hordes\nand chase them back to the mountains.\n\nlvl. 2 towers unlocked",  
        
        "We have pushed the goblin\nforces back across pebblestone creek,\nand found that these goblin masses\nhave been stirred up by\nGrobin the king of goblins.\nwe must stop the menace before\nthey overtake all of lineara.\n\nlvl. 3 towers unlocked",
        
        "The goblin troops have been\nchased into the ancient mountains.\nIt appears that they have\nmassive amounts of reinforcements\nhidden among the trees.\n\nlvl. 4 archer tower unlocked",
        
        "This is the final stand,\nthe last frontier for the\ngoblin armies. They have destroyed\nthe capital of lineara,\nand are hiding in the ruins.\n\nlvl. 4 barracks unlocked",
        
        "The goblins have been succesfully defeated,\nand we chased the remnants over the eastern edge\nof the mountains, into the jungles.\nWhile scouting the area, we discovered\nan entire new evil...\n\nlvl. 4 magic tower unlocked",
        
        "General, taking the tribal mak'qua\nvillage of khaun is a\nstrategic advantage of utmost\nimportance. unfortunately the\nmak'quains have formed an alliance\nwith the arachnid swarms.\n\nlvl. 4 bombard unlocked",
        
        "The Mak'qua tribes have been\npushed back over the\ncrimson chasm, in an appeared retreat.\nunfortunately, they have led us into\na trap, luring us over\nthe spider colonies in the\ncrevace depths.\nfight for your lives, or the\nchasm will run crimson with your blood\n\nllvl. 5 archer tower unlocked",
        
        "We managed to make it\nover the chasm, and before us\nstands the olden palice,\nthe Mak'qua tribe's strongest point,\nand the throne of techazuema the jungle king himself\n\nlvl. 5 barracks unlocked",
        
        "Catastrophy has befallen us general.\na rift in time itsef opened up\ninside the golden palace, consuming\nyour troops into the barren landscape\nof enzoland. Something here isn't right...\n\nlvl. 5 magic tower unlocked",
        
        "We discovered that the only way out\nof enzoland is right through\nbean mountain, which, most\ninconviniently is where mister bean himself,\nlord of BAISINS, waits for you.\n\nlvl. 5 bombards unlocked",
        
        "General, this is it.\nthe last battle for good,\nthe entire fate of the world\nrests in your hands. We must\nbe vicorious against mister bean!\nno doubt he'll have some surprises for us...\nfor freedom, for truth, for Lineara!",
    ],
};

var victory = function(){
    
    textAlign(CENTER,CENTER);
    background(207, 207, 207);
    fill(64, 63, 63);
    textSize(60);
    text(vd.name[level+1],300,50);
    textSize(25);
    text(vd.des[level+1]+"\n\n\n(click to close)",300,350);
    if(mouseIsReleased()){
        
        level++;
        w = {       
            
            num: 0,
            t: 5,
            ti: 0,
        };
        gold = startGold[level];
        health = 20;
        towers = [];
        lots[level]();
        scene = "game";
        enemies = [];
        groups = [];
    }
    
};
var intro = function(){
    
    textAlign(CENTER,CENTER);
    background(207, 207, 207);
    fill(64, 63, 63);
    textSize(80);
    text(vd.name[0],300,50);
    textSize(30);
    text(vd.des[0]+"\n\n\n(click to close)",300,350);
    if(mouseIsReleased()){
        
        scene = "game";
    }

};

var loss = function(){
    
    background(54, 53, 53);
    textSize(70);
    text("DEFEAT!",300,100);
    textSize(30);
    text("(click to try again)",300,350);
    if(mouseIsReleased()){
        w = {       
            num: 0,
            t: 5,
            ti: 0,
        };
        gold = startGold[level];
        
        health = 20;
        
        towers = [];
        
        lots[level]();
        
        scene = "game";
        
        enemies = [];
        
        groups = [];
    }
};

var winScreen = function(){
    background(179, 146, 0);
    var c1 = color(255, 153, 0, 100);
    var c2 = color(255, 213, 0, 100);
    for(var i = 0; i < hx.length; i++){
        
        noStroke();
        if(hx[i].c === 0){
            
            fill(c1);
        }
        else{
            
            fill(c2);
        }
        var h = hx[i];
        
        hexagon(h.x,h.y,h.s);
        h.x += h.v.x;
        h.y += h.v.y;
        
        if(abs(h.x-300) > 300) {
            
        h.v.x -= (h.x - 300)/10000;
        }
        if(abs(h.y-300) > 300) {
            
        h.v.y -= (h.y - 300)/10000;
        }
    }
    
    
    fill(59, 59, 59);
    textAlign(CENTER,CENTER);
    textSize(100);
    text("hurrah! you",300,100);
    fill(230, 230, 230);
    textSize(174);
    text("WON!",300,224);
    
    
    
    fill(64, 64, 64);
    textSize(35.5);
    text("Your courage and strength have\nlead the kingdom of Lineara to\nvictory against the forces of evil!\n\nThree Cheers for the brave general!\nWe have won!!!",300,435);
    
    

};

var alert = function(){
    
    if(mouseIsReleased()){
        
        scene = "game";
    }
};

draw = function() {
    
    clickT--;
    
    switch(scene){
        
        case "winScreen":
            
            winScreen();
            
        break;
        
        case "titleScreen":
            
            titleScreen();
            
        break;
        case "game":
            
            game();
            
        break;    
        case "victory":
            
            victory();
            
        break;
        case "intro":
            
            intro();
            
        break;
        case "alert":
            
            alert();
            
        break;
        case "loss":
            
            loss();
            
        break;    
    }

   
};
