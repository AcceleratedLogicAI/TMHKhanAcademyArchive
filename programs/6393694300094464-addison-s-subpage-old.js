/*
/* Original Subpage Template created by ApolloDragon for HusneAra25*/

println("I HAVE A NEW SUBPAGE PLS GO HERE: https://www.khanacademy.org/computer-programming/addisons-s-u-b-p-a-g-e/4512585320022016\n\nTHANKS SO MUCH, HAVE A GREAT DAY!");
var name = "Addison";

var aboutContent = "WHO: A 15 year old fangirl who's always \nfreakin' out about something\nWHAT: a Frozie, and an Iron Legend\nWHERE: South Africa, where else?\nSTATUS: Burdened with glorious purpose\n\n(to make good quality programs :) )";

var whyContent = "''Why?''\n''Oh, cause she's DEAD!''\n(sorry. I saw opportunity, and I seized it xD)\nYou should sub, cause slowly but surely,\nI'm getting better things like graphics.\nYou don't wanna miss that..\ndo you? 🤨"; 

var howContent = "It's simple\nPost a ''.'' in the sub thread..\nCause everybody else will..\n(Unless you're feeling rebellious😈)️";

var projectsContent = "Got an apocalypse story in the works...\nI will finish my FROZEN GUARDIANS :).\n\nI do not recommend checking out my other \nprograms just yet though (Not finished🙄).\n\nBut there are a few you can check out!\nLinks are in the sub thread!";

var page = "home";

var clicked = false;

mouseClicked = function () {
    clicked = true;
};
rectMode (CENTER);

var bkg = function () {
    noStroke();
    var coco = color(255, 79, 208);
    var koko = color(0, 98, 255);
    for (var y = 0; y<height; y++) {
    fill(lerpColor(coco,koko,y/height));
    rect(0,y,width,1);
    } 
};

//{
    textAlign(CENTER,CENTER);
    textFont(createFont("trebuchet MS"));
    function textyBlue (t,x,y) {
        fill(0, 98, 255);
        text(t, x + 2, y + 2);
        text(t, x - 2, y - 2);
        text(t, x + 2, y - 2);
        text(t, x - 2, y + 2);
        fill(255, 255, 255);
        text(t, x, y);
    }
    
    var Button = function (config) {
        this.x = config.x;
        this.y = config.y;
        this.width = config.width;
        this.height = config.height;
        this.content = config.content || "About";
        this.contentSize = 30;
        
        // colors and accents
        this.buttonColor = color (255, 94, 244);
        this.buttonHoverColor = color (32, 163, 250);
        this.borderColor = color (0, 98, 255);
        this.speed = 0.9;
        this.growth = 0;
        this.func = config.func;
    };
    
    Button.prototype.draw = function() {
        pushStyle();
        textAlign(CENTER, CENTER);
        textSize(this.textSize + (this.growth * 0.1));
        noStroke();
        rectMode (CENTER);
        
        if (mouseX >= this.x - this.width / 2 && mouseX <= this.x + this.width / 2 && mouseY >= this.y - this.height / 2 && mouseY <= this.y + this.height / 2) {
            cursor (HAND);
            this.growth = constrain(this.growth + this.speed, 0, 20);
            if (clicked) {
                this.func();
            }
            fill (this.buttonHoverColor);
            stroke(this.borderColor);
            rect (this.x, this.y, this.width + this.growth, this.height, 15);
            textSize (this.contentSize);
            textyBlue (this.content, this.x, this.y);
        } else {
            this.growth = constrain(this.growth - this.speed, 0, 20);
            fill (this.buttonColor);
            stroke(this.borderColor);
            rect (this.x, this.y, this.width + this.growth, this.height, 15);
            textSize (this.contentSize);
            textyBlue (this.content, this.x, this.y);
        }
        popStyle();
    };
    
    var aboutButton = new Button ({
        x: 143,
        y: 280,
        width: 219,
        height: 70,
        content: "About",
        func: function() { 
            page = "about";
        }
    });
    
    var whyButton = new Button ({
        x: 143,
        y: 400,
        width: 219,
        height: 70,
        content: "Why",
        func: function() { 
            page = "why";
        }
    });
    
    var howButton = new Button ({
        x: 458,
        y: 280,
        width: 219,
        height: 70,
        content: "How",
        func: function() {
            page = "how";
        }
    });
    
    var projectsButton = new Button ({
        x: 458,
        y: 400,
        width: 219,
        height: 70,
        content: "Projects",
        func: function() {
            page = "projects";
        }
    });
    
    var backButton = new Button({
        x: 300,
        y: 500,
        width: 219,
        height: 70,
        content: "Back",
        func: function() {
            page = "home";
        }
    });
//} Button Function

//{
    var home = function () {
        textAlign (CENTER);
        textSize(50);
        fill (0, 111, 255);
        text(name + "'s\nSubpage!", width / 2 + 2, 100 + 2);
        fill (255, 255, 255);
        text(name + "'s\nSubpage!", width / 2, 100);
        
        aboutButton.draw();
        howButton.draw();
        whyButton.draw();
        projectsButton.draw();
    };
    
    var about = function () {
        textSize(50);
        fill (0, 111, 255);
        text("About", width / 2 + 2, 100 + 2);
        fill (255, 255, 255);
        text("About", width / 2, 100);
        
        textSize(30);
        text(aboutContent, width / 2, 185);
        
        backButton.draw();
    };
    
    var why = function () {
        textSize(50);
        fill (0, 111, 255);
        text("Why", width / 2 + 2, 100 + 2);
        fill (255, 255, 255);
        text("Why", width / 2, 100);
        
        textSize(30);
        text(whyContent, width / 2, 180);
        
        backButton.draw();
    };
    
    var how = function () {
        textSize(50);
        fill (0, 111, 255);
        text("How", width / 2 + 2, 100 + 2);
        fill (255, 255, 255);
        text("How", width / 2, 100);
        
        textSize(30);
        text(howContent, width / 2, 220);
        
        backButton.draw();
    };
    
    var projects = function () {
        textSize(50);
        fill (0, 111, 255);
        text("Projects", width / 2 + 2, 100 + 2);
        fill (255, 255, 255);
        text("Projects", width / 2, 100);
        
        textSize(30);
        text(projectsContent, width / 2, 150);
        
        backButton.draw();
    };

//} Scenes

//{
    draw = function() {
        bkg();
        switch(page) {
            case "home":
                home();
                break;
            case "about":
                about();
                break;
            case "why":
                why();
                break;
            case "how":
                how();
                break;
            case "projects":
                projects();
                break;
        }   
        clicked = false;
    };

//} Scene Changes
