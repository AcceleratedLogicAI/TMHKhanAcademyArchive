/**
This is a sub-page sample. Feel free to use it as your own subpage. Just make a spin off and give me credit; it will all be enough! And also, feel free to view my profile anytime.

**/

/* Project links -
 1) https://www.khanacademy.org/computer-programming/btc-2-background-contest-oil-orchestra/4752136050753536
 2) https://www.khanacademy.org/computer-programming/best-ka-games-list-1/5955904436092928
 3) https://www.khanacademy.org/computer-programming/a-burger-interactive/4979695501885440
 4) https://www.khanacademy.org/computer-programming/target-practice/4923256235409408
*/


// Junk Codes
/*Button.prototype.handleMouseClick = function() {
    if (this.mouseIn()) {
        this.onClick();
    }
};*/

/*var ABOUT = new Button({
    x: 180,
    y: 250,
    label: "ABOUT",
    onClick: function(){
    }
});
    
var PROJECTS = new Button({
    x: 180,
    y: 320,
    label: "PROJECTS"
    });
    
var SUBS = new Button({
    x: 180,
    y: 390,
    label: "SUBBED"
    });*/


var gradientBG = function(col1, col2){
    var version = 'lerp gradient';
    noStroke();
    
    for(var y = 0; y<height; y++){
        fill(lerpColor(col1, col2, y/height));
        rect(0, y, width, 1);
    }
};

var buttonEffect = function(){
    color(255, 0, 0);
};

var button = function(x, y, w, h, m, goto, col){
    stroke(buttonEffect);
    strokeWeight(4);
    fill(255, 255, 255, 20);
    rect(x, y, w, h);
    
    fill(255, 255, 255);
    var f2 = createFont("serif");
    textFont(f2, 35);
    textSize(25);
    text(m, x, y, w, h);
};

var goto;
var scene = 1;

var x = 180;
var y = 250;
var w = 150;
var h = 50;

var homePage = function(){
    
    // draw the home page
    gradientBG(color(8, 0, 150), color(169, 128, 184));
    var f = createFont("serif");
    textFont(f, 35);
    fill(0, 0, 0);
    text("Subscribe to MARYAM", 87, 103);
    fill(191, 123, 242);
    text("Subscribe to MARYAM", 83, 100);
    text("Subscribe to MARYAM", 84, 100);
    text("Subscribe to MARYAM", 85, 100);
    text("____________________", 82, 115);
    image(getImage("avatars/duskpin-sapling"), 220, 142, 80, 80);
    
    // the buttons
    button(x, y, w, h);
    text("ABOUT", x+30, y+15, w, h);
    
    button(x, y+70, w, h);
    text("PROJECTS", x+15, y+85, w, h);
    
    button(x, y+70*2, w, h);
    text("SUBBED", x+25, y+78*2, w, h);
    
};

var aboutPage = function(){
    scene = 2;
    gradientBG(color(8, 0, 150), color(169, 128, 184));
    
    button(x-150, y-220, w-50, h-10);
    text("BACK", x-135, y-210, w-50, h-10);
    
    textSize(50);
    fill(0, 0, 0);
    text("ABOUT", 167, 133);
    fill(97, 102, 176);
    text("ABOUT", 164, 130);
    text("ABOUT", 164, 130);
    text("ABOUT", 165, 130);
    
    textSize(20);
    fill(255, 255, 255);
    text("My name is Labeeba Maryam. I am a 16 years old Muslim \ngirl. I love studying especially any kinds of science. I am \nfrom Bangladesh. I am homeschooled. I have four brothers. \nAmong them, Ajwad Ibraaheem and Anas Abdullaah use \nKA. I speak three languages apart from my native language \nBengali. They are English, Arabic and German. The funny\nfact is that sometimes I am better in English than Bengali!! \nMy biggest hobby is writing stories and poems in English.\nI am also a fairly good gamer. Not too good or not too bad.\n\nI use KA to learn math and coding. I am a beginner but I \nstill enjoy coding. I am better in graphics than animations \nand interactions. Feel free to spin-off this sup-page as yours. \nJust give me credit and that will be all!", 15, 173);
};

var projectPage = function(){
    scene = 3;
    gradientBG(color(8, 0, 150), color(169, 128, 184));
    
    button(x-150, y-220, w-50, h-10);
    text("BACK", x-135, y-210, w-50, h-10);
    
    textSize(50);
    fill(0, 0, 0);
    text("PROJECTS", 133, 133);
    fill(138, 87, 148);
    text("PROJECTS", 129, 130);
    text("PROJECTS", 130, 130);
    text("PROJECTS", 131, 130);
    
    textSize(20);
    fill(255, 255, 255);
    text("Below is the list of some of the projects I have made so far. \nMy best one is the sup-page that you are currently seeing =)", 18, 173);
    
    textSize(30);
    text("1) Oil Orchestra - [Contest Entry]\n2) Best KA games - List 1\n3) A Burger [Interactive]\n4) Target Parctice", 18, 263);
    
    textSize(15);
    //text("To get notified of my new programs, just post 'subbed' in the T&T section. The\n first one should post in T&T and the rest in the comments of the first one.", 10, 447);
};

var buddyPage = function(){
    scene = 4;
    gradientBG(color(8, 0, 150), color(169, 128, 184));
    
    button(x-150, y-220, w-50, h-10);
    text("BACK", x-135, y-210, w-50, h-10);
    
    textSize(50);
    fill(0, 0, 0);
    text("SUBBED", 156, 133);
    fill(255, 168, 233);
    text("SUBBED", 152, 130);
    text("SUBBED", 153, 130);
    text("SUBBED", 154, 130);
    
    textSize(25);
    fill(113, 255, 97);
    text("Ajwad Ibraaheem [bro]", 152, 170);
    text("RomanStarCoder", 165, 200);
    text("Chickenfarmer2009", 155, 230);
    text("I need sleep", 195, 260);
    text("The Multiverse Hero", 145, 290);

};

mouseOver = function(){
    if(mouseX > 180 && mouseX < 180 + w && mouseY > 250 && mouseY < 250 + h){
        fill(77, 10, 77);
        rect(180, 250, 150, 50);
    }
    else if(mouseX > 180 && mouseX < 180 + w && mouseY > 320 && mouseY < 320 + h){
        fill(77, 10, 77);
        rect(180, 320, 150, 50);
    }
    else if(mouseX > 180 && mouseX < 180 + w && mouseY > 390 && mouseY < 390 + h){
        fill(77, 10, 77);
        rect(180, 390, 150, 50);
    }
};

mouseClicked = function(){
    
    if(scene === 1 && mouseX > 180 && mouseX < 180 + w && mouseY > 250 && mouseY < 250 + h){
        scene = 2;
    }
    else if(scene === 1 && mouseX > 180 && mouseX < 180 + w && mouseY > 320 && mouseY < 320 + h){
        scene = 3;
    }
    else if(scene === 1 && mouseX > 180 && mouseX < 180 + w && mouseY > 390 && mouseY < 390 + h){
        scene = 4;
    }
    else if(mouseX > 30 && mouseX < 130 && mouseY > 40 && mouseY < 80){
        scene = 1;
    }
    
    
    /*if(scene === 3 && mouseX > 18 && mouseX < 420 && mouseY > 170 && mouseY < 240){
        println("khanacademy.org/computer-programming/btc-2-background-contest-oil-orchestra/4752136050753536");
    }
    else if(scene === 3 && mouseX > 18 && mouseX < 420 && mouseY > 260 && mouseY < 330){
        println("khanacademy.org/computer-programming/best-ka-games-list-1/59559044360929286");
    }
    else if(scene === 3 && mouseX > 18 && mouseX < 420 && mouseY > 340 && mouseY < 410){
        println("khanacademy.org/computer-programming/a-cool-travel-tip-perfect-for-tour-lovers/6503795831521280");
    }*/
};

draw = function() {
    homePage();
    
    if(scene === 2){
        aboutPage();
    }
    else if(scene === 3){
        projectPage();  
    }
    else if(scene === 4){
        buddyPage();  
    }
};






















// The subbed section is actually the Buddies Section.