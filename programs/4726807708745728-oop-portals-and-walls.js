//there is another commented out version at the bottom that turns the player into a class
var keys = {
    UP: false,
    DOWN: false,
    LEFT: false,
    RIGHT: false,
};
var VERTICAL ='vertical';
var HORIZONTAL = 'horizontal';
var player = {
    x: 200,
    y: 100,
    prevX: 200,
    prevY: 100,
    width: 25,
    height: 25,
    color: color(255),
    speed: 10
};
function Portal(orientation, width, portal1x, portal1y, portal2x, portal2y) {
    this.portals = [
        {
            x: portal1x,
            y: portal1y,
        },
        {
            x: portal2x,
            y: portal2y,
        }
    ];
    this.width = width;
    this.orientation = orientation;
    
    this.draw = function() {
        strokeWeight(10);
        switch(this.orientation) {
            case VERTICAL: 
                for(var j = 0; j < this.portals.length; j ++) {
                    var portal = this.portals[j];
                    switch(j) {
                        case 0: stroke(255, 0, 0); break;
                        case 1: stroke(0, 0, 255); break;
                    }
                    line(portal.x, portal.y - this.width / 2, portal.x, portal.y + this.width / 2);
                }
                break;
            case HORIZONTAL: 
                for(var j = 0; j < this.portals.length; j ++) {
                    var portal = this.portals[j];
                    switch(j) {
                        case 0: stroke(255, 0, 0); break;
                        case 1: stroke(0, 0, 255); break;
                    }
                    line(portal.x - this.width / 2, portal.y, portal.x + this.width / 2, portal.y );
                }
                break;
        }
    };
    this.teleport = function() {
        switch(this.orientation) {
            case VERTICAL: 
                for(var j = 0; j < this.portals.length; j ++) {
                    var portal = this.portals[j];
                    var otherPortal;
                    if(j === 0) {
                        otherPortal = 1;
                    }else {
                        otherPortal = 0;
                    }
                    if(player.y >= portal.y - this.width / 2 &&
                    player.y <= portal.y + this.width / 2) {
                        var distance = dist(player.x, 0, portal.x, 0);

                        if(player.prevX >= portal.x && player.x < portal.x &&
                        dist(player.prevX, 0, player.x, 0) <= player.speed) {
                            player.y = this.portals[otherPortal].y - (portal.y - player.y);
                            player.x = this.portals[otherPortal].x - distance;
                            
                        }else if(player.prevX <= portal.x && player.x > portal.x &&
                         dist(player.prevX, 0, player.x, 0) <= player.speed) {
                            player.y = this.portals[otherPortal].y - (portal.y - player.y);
                            player.x = this.portals[otherPortal].x + distance;
                        }
                    }
                }
                break;
            case HORIZONTAL: 
                for(var j = 0; j < this.portals.length; j ++) {
                    var portal = this.portals[j];
                    var otherPortal;
                    if(j === 0) {
                        otherPortal = 1;
                    }else {
                        otherPortal = 0;
                    }
                    if(player.x >= portal.x - this.width / 2 &&
                    player.x <= portal.x + this.width / 2) {
                        var distance = dist(0, player.y, 0, portal.y);

                        if(player.prevY >= portal.y && player.y < portal.y &&
                        dist(player.prevY, 0, player.y, 0) <= player.speed) {
                            player.x = this.portals[otherPortal].x - (portal.x - player.x);
                            player.y = this.portals[otherPortal].y - distance;
                            
                        }else if(player.prevY <= portal.y && player.y > portal.y &&
                         dist(player.prevY, 0, player.y, 0) <= player.speed) {
                            player.x = this.portals[otherPortal].x - (portal.x - player.x);
                            player.y = this.portals[otherPortal].y + distance;
                        }
                    }
                }
                break;
        }
    };
}
var portals = [
    //new Portal(VERTICAL, 100, 100, 200, 300, 200),
    //new Portal(HORIZONTAL, 100, 200, 100, 200, 300),
    new Portal(VERTICAL, 200, 400, 100, 0, 300),
    new Portal(VERTICAL, 200, 0, 100, 400, 300),
    new Portal(HORIZONTAL, 200, 100, 0, 300, 400),
    new Portal(HORIZONTAL, 200, 100, 400, 300, 0),
    //new Portal(HORIZONTAL, 200, 200, 100, 200, 200),
    
];

function Wall(x, y, width, height, Wallcolor) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.color = Wallcolor || color(0);
    
    this.draw = function() {
        fill(this.color);
        stroke(0);
        strokeWeight(1);
        rectMode(CENTER);
        rect(this.x, this.y, this.width, this.height);
    };
    
    this.handleCollision = function() {
        if(player.x > this.x - (this.width + player.width) / 2 && 
        player.x < this.x + (this.width + player.width) / 2 &&
        player.y > this.y - (this.height + player.height) / 2 && 
        player.y < this.y + (this.height + player.height) / 2) {
            if(keys.UP) {
                player.y = this.y + (this.height + player.height) / 2;
            }else if(keys.DOWN) {
                player.y = this.y - (this.height + player.height) / 2;
            }else if(keys.LEFT) {
                player.x = this.x + (this.width + player.width) / 2;
            }else if(keys.RIGHT) {
                player.x = this.x - (this.width + player.width) / 2;
            }
        }
    };
}
var walls = [
    new Wall(200, 200, 50, 50, color(0, 0, 255)),
    new Wall(200, 288, 50, 50),
];

function drawPlayer() {
    fill(player.color);
    stroke(0);
    strokeWeight(1);
    rect(player.x, player.y, player.width, player.height);
}

function movePlayer() {
    if(keys.UP) {
        player.prevY = player.y;
        player.y -= player.speed;
    }else if(keys.DOWN) {
        player.prevY = player.y;
        player.y += player.speed;
    }else if(keys.LEFT) {
        player.prevX = player.x;
        player.x -= player.speed;
    }else if(keys.RIGHT) {
        player.prevX = player.x;
        player.x += player.speed;
    }
    //player.x = constrain(player.x, player.width / 2, width - player.width / 2);
    //player.y = constrain(player.y, player.height / 2, height - player.height / 2);
}

draw = function() {
    background(255);
    movePlayer();
    for(var i = 0; i < Math.max(walls.length, portals.length); i ++) {
        if(i < walls.length) {
            walls[i].draw();
            walls[i].handleCollision();
        }
        if(i < portals.length) {
            portals[i].draw();
            portals[i].teleport();
            
        }
    }
    drawPlayer();
};

function keyPressed() {
    switch(keyCode) {
        case UP: keys.UP = true; break;
        case DOWN: keys.DOWN = true; break;
        case LEFT: keys.LEFT = true; break;
        case RIGHT: keys.RIGHT = true; break;
    }
}

function keyReleased() {
    switch(keyCode) {
        case UP: keys.UP = false; break;
        case DOWN: keys.DOWN = false; break;
        case LEFT: keys.LEFT = false; break;
        case RIGHT: keys.RIGHT = false; break;
    }
}

/*var keys = {
    UP: false,
    DOWN: false,
    LEFT: false,
    RIGHT: false,
};
var VERTICAL ='vertical';
var HORIZONTAL = 'horizontal';
function Player(x, y, width, height, playerColor, speed) {
    this.x = x;
    this.y = y;
    this.prevX = this.x;
    this.prevY = this.y;
    this.width = width;
    this.height = height;
    this.playerColor = playerColor;
    this.speed = speed;
    
    this.draw = function() {
        fill(this.color);
        stroke(0);
        strokeWeight(1);
        rect(this.x, this.y, this.width, this.height);
    };
    this.move = function() {
        if (keys.UP) {
            this.prevY = this.y;
            this.y -= this.speed;
        } else if (keys.DOWN) {
            this.prevY = this.y;
            this.y += this.speed;
        } else if (keys.LEFT) {
            this.prevX = this.x;
            this.x -= this.speed;
        } else if (keys.RIGHT) {
            this.prevX = this.x;
            this.x += this.speed;
        }
        //this.x = constrain(this.x, this.width / 2, width - this.width / 2);
        //this.y = constrain(this.y, this.height / 2, height - this.height / 2);
    };
}
var player = new Player(200, 100, 35, 35, color(255), 4);

function Portal(orientation, width, portal1x, portal1y, portal2x, portal2y) {
    this.portals = [
        {
            x: portal1x,
            y: portal1y,
        },
        {
            x: portal2x,
            y: portal2y,
        }
    ];
    this.width = width;
    this.orientation = orientation;
    
    this.draw = function() {
        strokeWeight(10);
        switch(this.orientation) {
            case VERTICAL: 
                for(var j = 0; j < this.portals.length; j ++) {
                    var portal = this.portals[j];
                    switch(j) {
                        case 0: stroke(255, 0, 0); break;
                        case 1: stroke(0, 0, 255); break;
                    }
                    line(portal.x, portal.y - this.width / 2, portal.x, portal.y + this.width / 2);
                }
                break;
            case HORIZONTAL: 
                for(var j = 0; j < this.portals.length; j ++) {
                    var portal = this.portals[j];
                    switch(j) {
                        case 0: stroke(255, 0, 0); break;
                        case 1: stroke(0, 0, 255); break;
                    }
                    line(portal.x - this.width / 2, portal.y, portal.x + this.width / 2, portal.y );
                }
                break;
        }
    };
    this.teleport = function() {
        switch(this.orientation) {
            case VERTICAL: 
                for(var j = 0; j < this.portals.length; j ++) {
                    var portal = this.portals[j];
                    var otherPortal;
                    if(j === 0) {
                        otherPortal = 1;
                    }else {
                        otherPortal = 0;
                    }
                    if(player.y >= portal.y - this.width / 2 &&
                    player.y <= portal.y + this.width / 2) {
                        var distance = dist(player.x, 0, portal.x, 0);

                        if(player.prevX >= portal.x && player.x < portal.x &&
                        dist(player.prevX, 0, player.x, 0) <= player.speed) {
                            player.y = this.portals[otherPortal].y - (portal.y - player.y);
                            player.x = this.portals[otherPortal].x - distance;
                            
                        }else if(player.prevX <= portal.x && player.x > portal.x &&
                         dist(player.prevX, 0, player.x, 0) <= player.speed) {
                            player.y = this.portals[otherPortal].y - (portal.y - player.y);
                            player.x = this.portals[otherPortal].x + distance;
                        }
                    }
                }
                break;
            case HORIZONTAL: 
                for(var j = 0; j < this.portals.length; j ++) {
                    var portal = this.portals[j];
                    var otherPortal;
                    if(j === 0) {
                        otherPortal = 1;
                    }else {
                        otherPortal = 0;
                    }
                    if(player.x >= portal.x - this.width / 2 &&
                    player.x <= portal.x + this.width / 2) {
                        var distance = dist(0, player.y, 0, portal.y);

                        if(player.prevY >= portal.y && player.y < portal.y &&
                        dist(player.prevY, 0, player.y, 0) <= player.speed) {
                            player.x = this.portals[otherPortal].x - (portal.x - player.x);
                            player.y = this.portals[otherPortal].y - distance;
                            
                        }else if(player.prevY <= portal.y && player.y > portal.y &&
                         dist(player.prevY, 0, player.y, 0) <= player.speed) {
                            player.x = this.portals[otherPortal].x - (portal.x - player.x);
                            player.y = this.portals[otherPortal].y + distance;
                        }
                    }
                }
                break;
        }
    };
}
var portals = [
    //new Portal(VERTICAL, 100, 100, 200, 300, 200),
    //new Portal(HORIZONTAL, 100, 200, 100, 200, 300),
    new Portal(VERTICAL, 200, 400, 100, 0, 300),
    new Portal(VERTICAL, 200, 0, 100, 400, 300),
    new Portal(HORIZONTAL, 200, 100, 0, 300, 400),
    new Portal(HORIZONTAL, 200, 100, 400, 300, 0),
    //new Portal(HORIZONTAL, 200, 200, 100, 200, 200),
    
];

function Wall(x, y, width, height, Wallcolor) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.color = Wallcolor || color(0);
    
    this.draw = function() {
        fill(this.color);
        stroke(0);
        strokeWeight(1);
        rectMode(CENTER);
        rect(this.x, this.y, this.width, this.height);
    };
    
    this.handleCollision = function() {
        if(player.x > this.x - (this.width + player.width) / 2 && 
        player.x < this.x + (this.width + player.width) / 2 &&
        player.y > this.y - (this.height + player.height) / 2 && 
        player.y < this.y + (this.height + player.height) / 2) {
            if(keys.UP) {
                player.y = this.y + (this.height + player.height) / 2;
            }else if(keys.DOWN) {
                player.y = this.y - (this.height + player.height) / 2;
            }else if(keys.LEFT) {
                player.x = this.x + (this.width + player.width) / 2;
            }else if(keys.RIGHT) {
                player.x = this.x - (this.width + player.width) / 2;
            }
        }
    };
}
var walls = [
    new Wall(200, 170, 50, 50, color(0, 0, 255)),
    new Wall(200, 288, 50, 50),
    new Wall(340, 200, 50, 200, color(255, 0, 0))
];

draw = function() {
    background(255);
    player.move();
    for(var i = 0; i < Math.max(walls.length, portals.length); i ++) {
        if(i < walls.length) {
        walls[i].draw();
        walls[i].handleCollision();
        }
        if(i < portals.length) {
            portals[i].draw();
            portals[i].teleport();
        }
    }
    player.draw();
};

function keyPressed() {
    switch(keyCode) {
        case UP: keys.UP = true; break;
        case DOWN: keys.DOWN = true; break;
        case LEFT: keys.LEFT = true; break;
        case RIGHT: keys.RIGHT = true; break;
    }
}

function keyReleased() {
    switch(keyCode) {
        case UP: keys.UP = false; break;
        case DOWN: keys.DOWN = false; break;
        case LEFT: keys.LEFT = false; break;
        case RIGHT: keys.RIGHT = false; break;
    }
}*/
