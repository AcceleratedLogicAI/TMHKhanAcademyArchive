/*
 
 Credit to:
 
 LP and Gray Wolf for buttons
 
 AFpants for the layout and design
 
*/
//Setup
smooth();
noStroke();

//Click variable
var clicked = false;
mousePressed = function() {
    clicked = true;
};
var Button = function(x, y, w, h, txtSize, txt, func, comeFrom) {
    
    //Define button variables
    this.comeFrom = comeFrom;
    
    if(this.comeFrom === 0) {
        this.x = -195;
    }
    else if(this.comeFrom === 1) {
        this.x = width;
    }
    this.realX = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.txtSize = txtSize;
    this.txt = (txt.toUpperCase());
    this.func = func;
    this.b = color(245, 227, 139);
    this.tCol = color(155, 155, 155)/*245, 227, 139*/;
    
};
Button.prototype.draw = function() {
    
    fill(this.b);
    strokeWeight(8);
    stroke(155, 155, 155);
    rect(this.x, this.y, this.w, this.h); 
    pushStyle();
    textSize(this.txtSize);
    textAlign(CENTER, CENTER);
    fill(this.tCol);
    text(this.txt, (this.x + this.w / 2), this.y + 28);
    popStyle();
    
    noStroke();
    
};
Button.prototype.update = function() {
    
    //Change x position to the defined variable
    this.x = lerp(this.x, this.realX, 0.1 / 2);
    
    //Function to check if the mouse if on the button
    function mouseHovered(x, y, w, h) {
        return (mouseX > x && mouseX < (x + w) && mouseY > y && mouseY < (y + h));
    }

    //If clicked and hovered
    if(clicked && mouseHovered(this.x, this.y, this.w, this.h)) {
        this.func();
    }
    
    //If hovered
    if(mouseHovered(this.x, this.y, this.w, this.h)) {
        this.b = lerpColor(this.b, color(2000, 2000, 2000), 0.1);
        this.tCol = lerpColor(this.tCol, color(0, 0, 0), 0.1);
    }
    else {
        this.b = lerpColor(this.b, color(245, 227, 139), 0.1);
        this.tCol = lerpColor(this.tCol, color(2000, 2000, 2000), 0.5);
    }
    
};

//Page Text – Syntax : ['TITLE_HERE', 'PAGE_CONTENT_HERE'],
var pages = [
    //Why Page
    [
        'WHY',
        '\nWhy was this group created? Short answer:\n K-Love radio station. Long answer: I was listening to\nK-Love radio station and a few lines from a couple\nsongs just really stood out to me. The first two\nare from "Mean Girls" by Leanna Crawford\n\nMean girls don\'t remeber what they said\nWell it\'s funny cause I can\'t seem to forget\n\n and four are from Revolutionary by Josh Wilson\n\nWhy does kindness seem revolutionary\nWhen did we let hate get so ordinary\nLet\'s turn it around flip the script\nJudge slow love quick\n\nI think you understand now   : )'
    ],
    
    //Join Page
    [
        'JOIN',
        'Don\'t worry, you don\'t have to fill out a form\nwith a bunch of questions. Joining is very\neasy, just type a comment in tips and thanks\nsaying you would like to join, and we\'ll add\nyou to the members page ASAP! Of course,\nyou will still be expected to follow the\nguidelines and if you repeatedly break the\nguidelines we have the right to ask you to\nleave.\n\nWe sincerely hope that you decide to join!'
    ],
    
    //Members Page
    [
        'MEMBERS',
        [
            'AFpants', 
            'NHBubba#JesusIsKing', 
            'TobyTheCoder', 
            'AlphaSierra', 
            'LP The Code Guy',
            'Challenge',
            'Samwise',
            'leaf ₮he ⋐ool ↁude',
            'NYXisNIGHT12',
            'RavioliBudgie12',
            'Krisha Nayak',
            'arden.shi2012',
            'Neoilluitom',
            '🌽 pudding 🌻',
            'Разведка',
            'legooolas',
            '𝕌𝕛𝕚𝕔𝕠 𝕄.',
            'Electric Dolphin ⚡️🐬 ',
            'PiCeraDragonite ₮he ⋐ool ↁude',
            'RW Holmes',
            'Bubbles #LovedByJesus!',
            'βlank ΣxpressioͶ',
            'քʀօӼɨʍǟ ₮he ⋐ool ↁudette',
            'Andrew Killillay',
            'James ₮he ⋐ool ↁude#vortanFTW',
        
             'ᏣᎥᎡᎡUᏕ',
             '\/\/ |-| /- T ` $ |_| P Y 0 |_|ඞ',
             '☆*: .｡.Ͼŀøυďʏ.｡.:*☆',
             'ᑕake 卂nd Cookies ₮he ⋐ool ᘜirl',
             'Moonshadow🐶',
             '∂яαgσηqυεεη',
             'Pikachu!!',
             'Bertha L.',
             'Zachary K.',
             '✶Aleena!✶ {FROSTINE}',
             '𝕏𝕩𝕊𝕠𝕝𝕠ℕ𝕦𝕘𝕘𝕖𝕥𝕩𝕏',
             'ℤ𝕖𝕍𝕠𝕚𝕚𝕕 [Frostine]',
             'Xavi Guarneros',
             'TechnoBlad',
             'Ram Izach Simbre',
             '【A d i t y a】←',
             'Mila-Ala-Yara Ali🕊✡✝☪🕉☸',
             'DittoGirl {TWL}',
             'Anna ₮he ⋐ool Girl#STCFA',
             'Ultimate #TeamAviconazul',
             'Pippin 24',
             'elizabeth',
             'Crafter #Team Lappa',
             '𝔹𝕠𝕠𝕞𝕤𝕝𝕒𝕟𝕘',
             'Eᴍᴀᴀɴ (BIO)',
             

        ]
    ],
    
    //About Page
    [
        'ABOUT',
        'This is a group of programmers dedicated to\nmaking Khan Academy a better place.\nWhether by just thinking before commenting,\nor doing something big as a massive project\nhighlighting awesome things people on and\noff Khan Academy have been  doing. We\nhope to make Khan Academy a place where\npeople come to be encouraged, a place that\nhighlights the good, but most of all a place\nfor everyone to come together, and enjoy it.'
    ]
];

//Scene
var scene = "Home";
var homeButtons = [
    new Button(50, 235, 130, 60, 25, 'Join', function() {
        scene = 'Join';
    }, 0),
    new Button(211, 235, 130, 60, 25, 'Why', function() {
        scene = 'Why';
    }, 0),
    new Button(50, 323, 130, 60, 25, 'About', function() {
        scene = 'About';
    }, 1),
    new Button(211, 323, 130, 60, 21, 'Members', function() {
        scene = 'Members';
    }, 1)
];
var backButton = new Button(10, 10, 108, 60, 25, '<––', function() {
    scene = 'Home';
}, 0);

//Scenes
var Home = function() {

    background(245, 227, 139);
    fill(155, 155, 155);
    textSize(55);
    textAlign(CENTER, TOP);
    text("KA's\nPositive People", 200, 30);
    
    for(var h = 0; h < homeButtons.length; h++) {
        homeButtons[h].draw();
        homeButtons[h].update();
    }
    
};
{
var whyScroll = 5;
var upSpeedTransition = false;
var downSpeedTransition = false;
var scrollingSpeed = 0;
}//Variables for why page
var Why = function() {
    
    background(245, 237, 139);
    
    textSize(17);
    fill(155, 155, 155);
    text(pages[0][1], 200, 100 + whyScroll);
    
    
    fill(245, 237, 139);
    rect(-1, -1, width + 1, 124);
    
    textAlign(CENTER, TOP);
    
    textSize(55);
    
    fill(155, 155, 155);
    text(pages[0][0], 200, -3);
    
    //Increasing & Decreasing speed for scroll
    if(keyIsPressed && keyCode === UP) {
        upSpeedTransition = true;
        downSpeedTransition = false;
    }
    else if(keyIsPressed && keyCode === DOWN) {
        upSpeedTransition = false;
        downSpeedTransition = true;
    }
    else {
        upSpeedTransition = false;
        downSpeedTransition = false;
        scrollingSpeed = lerp(scrollingSpeed, 0, 0.1 / 2);
    }
    
    if(upSpeedTransition) {
        scrollingSpeed = lerp(scrollingSpeed, -5, 0.1);
    }
    else if(downSpeedTransition) {
        scrollingSpeed = lerp(scrollingSpeed, 5, 0.1);
    }
    
    if(whyScroll >= 38) {
        whyScroll = 38;
    }
    else if(whyScroll <= -108) {
        whyScroll = -108;
    }
    
};
var Join = function() {
    
    background(245, 237, 139);

    fill(155, 155, 155);
    
    textAlign(CENTER, TOP);
    
    textSize(55);
    
    fill(155, 155, 155);
    text(pages[1][0], 200, 3);
    
    textSize(20);
    
    text(pages[1][1], 200, 100);

    
};

{
var mScroll = 0;
var mupSpeedTransition = false;
var mdownSpeedTransition = false;
var mscrollingSpeed = 0;
}//Variables for members page
var Members = function() {
    
    background(245, 237, 139);
    
    fill(155, 155, 155);
    textSize(20);
    
    textAlign(LEFT, TOP);
    for(var m = 0; m < pages[2][1].length; m++) {
        text('• ' + pages[2][1][m], 37, mScroll + 120 + m * 27);
    }
    
    fill(245, 237, 139);
    rect(-1, -21, width + 1, 142);
    
    fill(155, 155, 155);
    textAlign(CENTER, TOP);
    textSize(55);
    text("Members", 200, 14);
    
    
    //Increasing & Decreasing speed for scroll
    if(keyIsPressed && keyCode === UP) {
        mupSpeedTransition = true;
        mdownSpeedTransition = false;
    }
    else if(keyIsPressed && keyCode === DOWN) {
        mupSpeedTransition = false;
        mdownSpeedTransition = true;
    }
    else {
        mupSpeedTransition = false;
        mdownSpeedTransition = false;
        mscrollingSpeed = lerp(mscrollingSpeed, 0, 0.1 / 2);
    }
    
    if(mupSpeedTransition) {
        mscrollingSpeed = lerp(mscrollingSpeed, -5, 0.1);
    }
    else if(mdownSpeedTransition) {
        mscrollingSpeed = lerp(mscrollingSpeed, 5, 0.1);
    }
    
    if(mScroll >= 38) {
        mScroll = 38;
    }
    
};
var About = function() {
    background(245, 237, 139);
    
    fill(155, 155, 155);
    
    textAlign(CENTER, TOP);
    
    textSize(55);
    
    text(pages[3][0], 230, 3);
    
    textSize(20);
    
    text(pages[3][1], 200, 100);
};

draw = function() {
    
    whyScroll += scrollingSpeed;
    mScroll += mscrollingSpeed;
    
    switch(scene) {
        
        case "Home" :
        Home();
        break;
        
        case "Why" :
        Why();
        break;
        
        case "Join" :
        Join();
        break;
        
        case "Members" :
        Members();
        break;
        
        case "About" :
        About();
        break;
        
    }
    
    if(scene !== 'Home') {
        backButton.draw();
        backButton.update();
    }
    
    clicked = false;
    
};
