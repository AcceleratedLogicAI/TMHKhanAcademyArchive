// Menu functionality
var scene = 0;

// Stores button and scene title positions
var positions = {
    x: 300,
    y: {
        title: 30,
        button: 250,
        backButton: 570, // formerly "sceneButton"
    }
};

// Stores fonts and font sizes
var fonts = {
    type: {
        standard: createFont("Times New Roman"),
        title: createFont("Impact")
    },
    size: {
        body: 17,
        title: 30
    }
};

// Stores color palette
var colors = {
    background: color(0),
    lightsaber: {
        handle: color(122, 115, 115), // Dark gray
        blade: color(0, 204, 255), // Light blue
        glow: color(67, 135, 217, 140) // Dark blue
    }
    
};

// Settings
textAlign(CENTER, TOP);



function button (x, y, buttonText, buttonWidth, sceneChange) {
    
    fill(255);
    strokeWeight(2);
    stroke(68, 104, 212);
    rect(x, y, buttonWidth, 30, 7);
    fill(0, 98, 255);
    textFont(fonts.type.standard, fonts.size.body);
    text(buttonText, x, y-10);
    
    if (mouseX > x-buttonWidth/2 && mouseX < x+buttonWidth/2 & mouseY > y-15 && mouseY < y+15) {
        cursor("pointer");
        fill(0, 94, 255);
        strokeWeight(3);
        stroke(255, 255, 255);
        rect(x, y, buttonWidth, 30, 7);
        fill(255);
        text(buttonText, x, y-10);
        }
    
    if (mouseIsPressed && mouseX > x-buttonWidth/2 && mouseX < x+buttonWidth/2 & mouseY > y-15 && mouseY < y+15) {
        scene = sceneChange;
    }
    
    
    
    
}
function lightSaber() {
    
    var saberX = 120;
    var saberY = 80;
    
    var handle = {
        width: 80,
        height: 6
    };
    
    var blade = {
        width: 271,
        height: 7
    };
    
    var glow = {
        width: 275,
        height: 19
    };
    
    rectMode(CORNER);
    noStroke();
    
    // Handle
    fill(colors.lightsaber.handle);
    rect(saberX, saberY+2, handle.width, handle.height, 2);
    fill(colors.lightsaber.handle);
    arc(saberX+77, saberY+6, 10, handle.height*2.5, 80, 280);
    rect(saberX, saberY-1, 5, handle.height*2, 3);
    fill(64, 63, 64);
    rect(saberX+13, saberY+2, handle.width/4, handle.height, 2);
    // Rounds end of handle
    fill(0);
    ellipse(saberX+78, saberY+6, 5, handle.height*2.5);
    // Button
    fill(0);
    rect(saberX+40, saberY+3.5, handle.width/6, handle.height/2);
    // Blade glow
    fill(colors.lightsaber.glow);
    rect(saberX+76, saberY-3, glow.width, glow.height, 8);
    // Blade
    fill(colors.lightsaber.blade);
    rect(saberX+75.5, saberY+2, blade.width, blade.height, 3);
    
    rectMode(CENTER);
    
}

// Scenes
function menu() {
    
    cursor("default");
    rectMode(CENTER);
    background(colors.background);
    fill(0, 98, 255);
    textFont(fonts.type.title, fonts.size.title);
    text("StrikingJedi's Subscription Page", positions.x, positions.y.title);
    
    button(positions.x, positions.y.button, "About", 250, 1);
    button(positions.x, positions.y.button+50, "Subscribe", 250, 2);
    button(positions.x, positions.y.button+100, "Programs", 250, 3);
    button(positions.x, positions.y.button+150, "Updates", 250, 4);
    
    // Notification
    fill(62, 142, 240);
    noStroke();
    /*
    ellipse(positions.x+123, positions.y.button+140, 15, 15);
    */
    
    lightSaber();
    
}
function about() {
    
    cursor("default");
    rectMode(CENTER);
    background(colors.background);
    lightSaber();
    
    fill(251, 255, 0);
    textFont(fonts.type.title, fonts.size.title);
    text("About", positions.x, positions.y.title);
    textFont(fonts.type.standard, fonts.size.body);
    text("I started programming in late 2016 and went inactive around 2019, but I\ncame back in June 2024 to finish some old projects and learn more coding. I\nhave the most experience with Processing.js, but have also had some contact with\nHTML, CSS, Python, and SQL.\n\nAs of August 2024, I am pursuing a physics degree and will be mostly inactive.\n I am shifting to Python from Processing.js, as that is the language I am currently\nusing for computational physics problems.", positions.x, 200);
    
    button(positions.x, positions.y.backButton, "Menu", 250, 0);
    
}
function subscribe() {
    
    cursor("default");
    background(colors.background);
    rectMode(CENTER);
    lightSaber();
    
    fill(251, 255, 0);
    textFont(fonts.type.title, fonts.size.title);
    text("Subscribe", positions.x, positions.y.title);
    textFont(fonts.type.standard, fonts.size.body);
    text("Subcribe by posting a comment of three or less characters in the\nsubscription thread in the Tips and Thanks. ", positions.x, 270);
    
    
    button(positions.x, positions.y.backButton, "Menu", 250, 0);
    
}
function programs() {
    
    cursor("default");
    background(colors.background);
    rectMode(CENTER);
    lightSaber();
    
    fill(251, 255, 0);
    textFont(fonts.type.title, fonts.size.title);
    text("Programs", positions.x, positions.y.title);
    
    textFont(fonts.type.standard, fonts.size.body);
    fill(251, 255, 0);
    text("Imperial Attack\nCracks of Doom\nImperial Attack II\nCroatia", positions.x, 200);
    
    button(positions.x, positions.y.backButton, "Menu", 250, 0);
    
}
function updates() {
    
    cursor("default");
    background(colors.background);
    rectMode(CENTER);
    lightSaber();
    
    fill(251, 255, 0);
    textFont(fonts.type.title, fonts.size.title);
    text("Updates", positions.x, positions.y.title);
    textFont(fonts.type.standard, fonts.size.body);
    fill(251, 255, 0);
    text("08-27-25: I have started Computational Physics, a course that uses Python\nto model and solve physical problems. ", positions.x, 200);
    
    button(positions.x, positions.y.backButton, "Menu", 250, 0);
    
}

draw = function() {
    
    
    if (scene === 0) {
        menu();
    } else if (scene === 1) {
        about();
    } else if (scene === 2) {
        subscribe();
    } else if (scene === 3) {
        programs();
    } else if (scene === 4) {
        updates();
    }
    
};
