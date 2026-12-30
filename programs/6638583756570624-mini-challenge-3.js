// A shooter game!
// Made on June 5, 2021
smooth();
frameRate(45);
var part = "menu"; // Scene var
// Center and font adjustments
rectMode(CENTER); 
textFont(createFont("Times New Roman Italic"), 35);
textAlign(CENTER, CENTER);
// Smooth Keys
var keys = {};
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};
var button = function(x, y, w, h, message) {
    if (mouseX < x + w / 2 && mouseX > x - w / 2 && mouseY < y + h / 2 && mouseY > y - h / 2) {
        fill(0, 0, 0);
    } else {
        fill(79, 79, 79);
    }
    textSize(20);
    rect(x, y, w, h, 5);
    fill(255, 255, 255);
    text(message, x, y);
    textSize(35);
}; // Button function. x: x pos, y: y pos, w: width, h: height, message: what to put on button
var buttonclick = function(parts, x, y, w, h) {
    return part === parts && mouseX < x + w / 2 && mouseX > x - w / 2 && mouseY < y + h / 2 && mouseY > y - h / 2;
}; // Easier way for determining clicks
var bullets = [[0, -10, 0]]; // Bullet array 0 - x pos, 1 - y pos, 2 - angle, to determine where to go
var person = function(x, y, r, s, h) {
    pushMatrix();
    translate(x, y);
    rotate(r - 90);
    fill(199, 183, 10);
    ellipse(0, 0, 20, 20);
    fill(0, 0, 0);
    if (s === "n") {
        rect(0, 17, 3, 15);
    } else {
        rect(0, 15, 6, 12);
    }
    popMatrix();
    rectMode(CORNER);
    fill(209, 209, 209);
    rect(x-25, y-20, 50, 5, 5);
    fill(245, 0, 0);
    rect(x-25, y-20, h * 5, 5, 5);
    rectMode(CENTER);
}; // Person function. x: x pos, y: y pos, r: rotation, s: select(as for the person you can switch from normal gun to machine gun), h: health
var px = 200; // Player x pos
var py = 200; // Player y pos
var pr = 0; // Player rotation
var ph = 0; // Player health
var gameover = false; // Is the game over?
var fire = false; // Should the player shoot?
var reload = 0; // Reload time
var collision = function(x1, y1, x2, y2, w, h) {
    if (x1 > x2 - w / 2 && x1 < x2 + w / 2 && y1 > y2 - h / 2 - 5 && y1 < y2 - h / 2 + 5) {
        return 0;
    }
    if (x1 > x2 - w / 2 && x1 < x2 + w / 2 && y1 > y2 + h / 2 - 5 && y1 < y2 + h / 2 + 5) {
        return 1;
    }
    if (y1 > y2 - h / 2 && y1 < y2 + h / 2 && x1 > x2 - w / 2 - 5 && x1 < x2 - w / 2 + 5) {
        return 2;
    }
    if (y1 > y2 - h / 2 && y1 < y2 + h / 2 && x1 > x2 + w / 2 - 5 && x1 < x2 + w / 2 + 5) {
        return 3;
    }
}; // Collisions with objects. x1 & y1: positions of point, x2, y2, w, h, info of square
var state = "n"; // Determining if you are using normal or machine gun
var obullets = [[0, -10, 0]]; // Enemy bullet array 0 - x pos, 1 - y pos, 2 - angle
var opx = 200; // Opponent x pos
var opy = 300; // Opponent y pos
var opr = 0; // Opponent rotation
var oph = 0; // Opponent health
var ofire = false; // Does the opponent fire?
var oreload = 0; // Opponent reload
var operson = function(x, y, r, h) {
    pushMatrix();
    translate(x, y);
    rotate(r - 90);
    fill(41, 130, 219);
    ellipse(0, 0, 20, 20);
    fill(0, 0, 0);
    rect(0, 17, 3, 15);
    popMatrix();
    rectMode(CORNER);
    fill(209, 209, 209);
    rect(x-25, y-20, 50, 5, 5);
    fill(245, 0, 0);
    rect(x-25, y-20, h * 5, 5, 5);
    rectMode(CENTER);
}; // Opponent
var move = "arrow"; // Use WASD or arrow keys?
var auto = false; // Auto-fire?
var menu = function() {
    background(76, 96, 207);
    text("Shooter", 200, 120);
    button(200, 238, 100, 50, "Play");
    button(200, 306, 100, 50, "How");
    mouseClicked = function() {
        if (buttonclick("menu", 200, 238, 100, 50)) {
            part = "play";
            px = 200;
            py = 100;
            pr = 0;
            gameover = false;
            fire = false;
            reload = 0;
            bullets = [[0, -10, 0]];
            state = "n";
        }
        if (buttonclick("menu", 200, 306, 100, 50)) {
            part = "how";
            px = 200;
            py = 200;
            pr = 0;
            fire = false;
            reload = 0;
            bullets = [[0, -10, 0]];
            state = "n";
        }
        if (buttonclick("menu", 43, 252, 40, 60)) {
            move = "wasd";
        }
        if (buttonclick("menu", 103, 252, 40, 60)) {
            move = "arrow";
        }
        if (buttonclick("menu", 286, 252, 40, 60)) {
            auto = true;
        }
        if (buttonclick("menu", 352, 252, 40, 60)) {
            auto = false;
        }
    };
    textSize(25);
    text("Autofire", 322, 200);
    text("Key controls", 72, 200);
    textSize(20);
    text("WASD  Arrow\n            keys", 72, 307);
    text("On        Off", 318, 297);
    button(43, 252, 40, 60);
    button(103, 252, 40, 60);
    button(286, 252, 40, 60);
    button(352, 252, 40, 60);
    if (auto) {
        image(getImage("avatars/leaf-grey"), 261, 225, 50, 60);
    } else {
        image(getImage("avatars/leaf-grey"), 326, 225, 50, 60);
    }
    if (move === "wasd") {
        image(getImage("avatars/leaf-grey"), 19, 225, 50, 60);
    } else {
        image(getImage("avatars/leaf-grey"), 80, 225, 50, 60);
    }
    textSize(30);
}; // Menu
var play = function() {
    background(255, 255, 255);
    fill(143, 143, 143);
    noStroke();
    // Walls
    rect(387.5, 200, 25, 400);
    rect(12.5, 200, 25, 400);
    rect(200, 387.5, 400, 25);
    rect(200, 12.5, 400, 25);
    rect(200, 200, 100, 100);
    stroke(0, 0, 0);
    // Moving
    person(px, py, pr, state, ph);
    operson(opx, opy, opr, oph);
    opr = atan2(opx - px, py - opy) + 90;
    // AI
    if (dist(opx, opy, px, py) > 150) {
        opx += sin(opr + 90) * 0.5;
        opy -= cos(opr + 90) * 0.5;
    } else if (dist(opx, opy, px, py) < 150) {
        opx += sin(opr - 90) * 0.5;
        opy -= cos(opr - 90) * 0.5;
    }
    pr = atan2(mouseX - px, py - mouseY) - 90;
    // Keys
    if (move === "arrow") {
        if (keyIsPressed && keyCode === UP) {
            py--;
        }
        if (keyIsPressed && keyCode === DOWN) {
            py++;
        }
        if (keyIsPressed && keyCode === RIGHT) {
            px++;
        }
        if (keyIsPressed && keyCode === LEFT) {
            px--;
        }
    }
    if (move === "wasd") {
        if (keyIsPressed && key.toString() === "w") {
            py--;
        }
        if (keyIsPressed && key.toString() === "s") {
            py++;
        }
        if (keyIsPressed && key.toString() === "d") {
            px++;
        }
        if (keyIsPressed && key.toString() === "a") {
            px--;
        }
    }
    keyPressed = function() {
        if (key.toString() === "m") {
            state = "m";
        }
        if (key.toString() === "n") {
            state = "n";
        }
    };
    // Bullets
    if (fire) {
        if (state === "n") {
            bullets.push([px + sin(atan2(mouseX - px, py - mouseY)) * 20, py - cos(atan2(mouseX - px, py - mouseY)) * 20, atan2(mouseX - px, py - mouseY) - random(85, 95)]);
        }
        if (state === "m") {
            bullets.push([px + sin(atan2(mouseX - px, py - mouseY)) * 20, py - cos(atan2(mouseX - px, py - mouseY)) * 20, atan2(mouseX - px, py - mouseY) - random(75, 105)]);
        }
        fire = false;
    }
    if (reload !== 0) {
        reload--;
    }
    if (auto && gameover === false && fire === false && reload === 0) {
        fire = true;
        if (state === "n") {
            reload = 50;
        }
        if (state === "m") {
            reload = 15;
        }
    }
    // Enemy bullet
    if (ofire) {
        obullets.push([opx + sin(opr + 90) * 20, opy - cos(opr + 90) * 20, opr + 90 - 90]);
        ofire = false;
    }
    if (oreload !== 0) {
        oreload--;
    }
    if (gameover === false && ofire === false && oreload === 0) {
        ofire = true;
        oreload = 50;
    }
    // Shooting
    mouseClicked = function() {
        if (gameover === false && fire === false && reload === 0 && auto === false) {
            fire = true;
            if (state === "n") {
                reload = 50;
            }
            if (state === "m") {
                reload = 15;
            }
        }
    };
    // Draw bullet
    for (var db = 0; db < bullets.length; db++) {
        fill(0, 0, 0);
        ellipse(bullets[db][0], bullets[db][1], 5, 5);
        bullets[db][0] += sin(bullets[db][2] + 90) * 3;
        bullets[db][1] -= cos(bullets[db][2] + 90) * 3;
        if (collision(bullets[db][0], bullets[db][1], 200, 200, 100, 100) === 0) {
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
        if (collision(bullets[db][0], bullets[db][1], 200, 200, 100, 100) === 1) {
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
        if (collision(bullets[db][0], bullets[db][1], 200, 200, 100, 100) === 2) {
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
        if (collision(bullets[db][0], bullets[db][1], 200, 200, 100, 100) === 3) {
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
        if (collision(bullets[db][0], bullets[db][1], 387.5, 200, 25, 400) === 2) {
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
        if (collision(bullets[db][0], bullets[db][1], 12.5, 200, 25, 400) === 3) {
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
        if (collision(bullets[db][0], bullets[db][1], 200, 387.5, 400, 25) === 0) {
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
        if (collision(bullets[db][0], bullets[db][1], 200, 12.5, 400, 25) === 1) {
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
        if (dist(opx, opy, bullets[db][0], bullets[db][1]) < 5) {
            oph++;
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
    }
    // Draw enemy bullet
    for (var odb = 0; odb < obullets.length; odb++) {
        fill(0, 0, 0);
        ellipse(obullets[odb][0], obullets[odb][1], 5, 5);
        obullets[odb][0] += sin(obullets[odb][2] + 90) * 3;
        obullets[odb][1] -= cos(obullets[odb][2] + 90) * 3;
        if (collision(obullets[odb][0], obullets[odb][1], 200, 200, 100, 100) === 0) {
            obullets[odb][0] = 0;
            obullets[odb][1] = -10;
            obullets[odb][2] = 0;
        }
        if (collision(obullets[odb][0], obullets[odb][1], 200, 200, 100, 100) === 1) {
            obullets[odb][0] = 0;
            obullets[odb][1] = -10;
            obullets[odb][2] = 0;
        }
        if (collision(obullets[odb][0], obullets[odb][1], 200, 200, 100, 100) === 2) {
            obullets[odb][0] = 0;
            obullets[odb][1] = -10;
            obullets[odb][2] = 0;
        }
        if (collision(obullets[odb][0], obullets[odb][1], 200, 200, 100, 100) === 3) {
            obullets[odb][0] = 0;
            obullets[odb][1] = -10;
            obullets[odb][2] = 0;
        }
        if (collision(obullets[odb][0], obullets[odb][1], 387.5, 200, 25, 400) === 2) {
            obullets[odb][0] = 0;
            obullets[odb][1] = -10;
            obullets[odb][2] = 0;
        }
        if (collision(obullets[odb][0], obullets[odb][1], 12.5, 200, 25, 400) === 3) {
            obullets[odb][0] = 0;
            obullets[odb][1] = -10;
            obullets[odb][2] = 0;
        }
        if (collision(obullets[odb][0], obullets[odb][1], 200, 387.5, 400, 25) === 0) {
            obullets[odb][0] = 0;
            obullets[odb][1] = -10;
            obullets[odb][2] = 0;
        }
        if (collision(obullets[odb][0], obullets[odb][1], 200, 12.5, 400, 25) === 1) {
            obullets[odb][0] = 0;
            obullets[odb][1] = -10;
            obullets[odb][2] = 0;
        }
        if (dist(px, py, obullets[odb][0], obullets[odb][1]) < 5) {
            ph++;
            obullets[odb][0] = 0;
            obullets[odb][1] = -10;
            obullets[odb][2] = 0;
        }
    }
    // Wall collision - you
    if (px >= 365) {
        px = 364;
    }
    if (px <= 35) {
        px = 36;
    }
    if (py >= 365) {
        py = 364;
    }
    if (py <= 35) {
        py = 36;
    }
    if (collision(px, py, 200, 200, 100, 100) === 0) {
       py = 144;
    }
    if (collision(px, py, 200, 200, 100, 100) === 1) {
        py = 255;
    }
    if (collision(px, py, 200, 200, 100, 100) === 2) {
        px = 144;
    }
    if (collision(px, py, 200, 200, 100, 100) === 3) {
        px = 255;
    }
    // Walls - opponent
    if (opx >= 365) {
        opx = 364;
    }
    if (opx <= 35) {
        opx = 36;
    }
    if (opy >= 365) {
        opy = 364;
    }
    if (opy <= 35) {
        opy = 36;
    }
    if (collision(opx, opy, 200, 200, 100, 100) === 0) {
       opy = 144;
    }
    if (collision(opx, opy, 200, 200, 100, 100) === 1) {
        opy = 255;
    }
    if (collision(opx, opy, 200, 200, 100, 100) === 2) {
        opx = 144;
    }
    if (collision(opx, opy, 200, 200, 100, 100) === 3) {
        opx = 255;
    }
    if (ph === 10) {
        part = "lose";
        gameover = true;
    }
    if (oph === 10) {
        part = "win";
        gameover = true;
    }
}; // Play
var how = function() {
    background(255, 255, 255);
    fill(143, 143, 143);
    noStroke();
    rect(387.5, 200, 25, 400);
    rect(12.5, 200, 25, 400);
    rect(200, 387.5, 400, 25);
    rect(200, 12.5, 400, 25);
    stroke(0, 0, 0);
    person(px, py, pr, state);
    pr = atan2(mouseX - px, py - mouseY) - 90;
    if (move === "arrow") {
        if (keyIsPressed && keyCode === UP) {
            py--;
        }
        if (keyIsPressed && keyCode === DOWN) {
            py++;
        }
        if (keyIsPressed && keyCode === RIGHT) {
            px++;
        }
        if (keyIsPressed && keyCode === LEFT) {
            px--;
        }
    }
    if (move === "wasd") {
        if (keyIsPressed && key.toString() === "w") {
            py--;
        }
        if (keyIsPressed && key.toString() === "s") {
            py++;
        }
        if (keyIsPressed && key.toString() === "d") {
            px++;
        }
        if (keyIsPressed && key.toString() === "a") {
            px--;
        }
    }
    keyPressed = function() {
        if (key.toString() === "m") {
            state = "m";
        }
        if (key.toString() === "n") {
            state = "n";
        }
    };
    // Bullets
    if (fire) {
        if (state === "n") {
            bullets.push([px + sin(atan2(mouseX - px, py - mouseY)) * 20, py - cos(atan2(mouseX - px, py - mouseY)) * 20, atan2(mouseX - px, py - mouseY) - random(85, 95)]);
        }
        if (state === "m") {
            bullets.push([px + sin(atan2(mouseX - px, py - mouseY)) * 20, py - cos(atan2(mouseX - px, py - mouseY)) * 20, atan2(mouseX - px, py - mouseY) - random(75, 105)]);
        }
        fire = false;
    }
    if (reload !== 0) {
        reload--;
    }
    if (auto && fire === false && reload === 0) {
        fire = true;
        if (state === "n") {
            reload = 50;
        }
        if (state === "m") {
            reload = 15;
        }
    }
    mouseClicked = function() {
        if (fire === false && reload === 0 && auto === false) {
            fire = true;
            if (state === "n") {
                reload = 50;
            }
            if (state === "m") {
                reload = 15;
            }
        }
        if (buttonclick("how", 200, 350, 100, 50)) {
            part = "menu";
        }
    };
    // Draw bullet
    for (var db = 0; db < bullets.length; db++) {
        fill(0, 0, 0);
        ellipse(bullets[db][0], bullets[db][1], 5, 5);
        bullets[db][0] += sin(bullets[db][2] + 90) * 5;
        bullets[db][1] -= cos(bullets[db][2] + 90) * 5;
        if (collision(bullets[db][0], bullets[db][1], 387.5, 200, 25, 400) === 2) {
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
        if (collision(bullets[db][0], bullets[db][1], 12.5, 200, 25, 400) === 3) {
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
        if (collision(bullets[db][0], bullets[db][1], 200, 387.5, 400, 25) === 0) {
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
        if (collision(bullets[db][0], bullets[db][1], 200, 12.5, 400, 25) === 1) {
            bullets[db][0] = 0;
            bullets[db][1] = -10;
            bullets[db][2] = 0;
        }
    }
    // Walls
    if (px >= 375) {
        px = 374;
    }
    if (px <= 25) {
        px = 26;
    }
    if (py >= 375) {
        py = 374;
    }
    if (py <= 25) {
        py = 26;
    }
    textSize(20);
    if (move === "arrow") {
        text("Arrow keys to move. Click to shoot\nPress n for normal gun, m for machine\ngun. Just a basic shooter game, you'll\nfigure out the rest", 200, 200);
    } else {
        text("WASD to move. Click to shoot\nPress n for normal gun, m for machine\ngun. Just a basic shooter game, you'll\nfigure out the rest", 200, 200);
    }
    textSize(30);
    button(200, 350, 100, 50, "Menu");
}; // How
var win = function() {
    background(49, 90, 140);
    text("Congrats! You win\nRestart to play again", 200, 200);
}; // Win
var lose = function() {
    background(235, 91, 91);
    text("You lose....\nRestart to play again", 200, 200);
}; // Lose
draw = function() {
    if (part === "menu") {
        menu();
    } else if (part === "play") {
        play();
    } else if (part === "how") {
        how();
    } else if (part === "win") {
        win();
    } else if (part === "lose") {
        lose();
    }
};