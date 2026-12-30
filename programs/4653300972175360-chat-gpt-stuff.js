// Simple 2-Player Fighting Game

// Player constructor function
function Player(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.size = 50;
    this.health = 100;
    this.speed = 5;
}

Player.prototype.display = function() {
    fill(this.color);
    rect(this.x, this.y, this.size, this.size);
    fill(255, 0, 0);
    rect(this.x, this.y - 10, this.size * (this.health / 100), 5);
};

Player.prototype.move = function(dirX, dirY) {
    if (keyCode === LEFT) {
        this.x -= this.speed;
    } else if (keyCode === RIGHT) {
        this.x += this.speed;
    } else if (keyCode === UP) {
        this.y -= this.speed;
    } else if (keyCode === DOWN) {
        this.y += this.speed;
    }
};

Player.prototype.attack = function(opponent) {
    if (dist(this.x, this.y, opponent.x, opponent.y) < this.size) {
        opponent.health -= 1;
    }
};

Player.prototype.handleBoundaries = function() {
    if (this.x < 0) {
        this.x = 0;
    }
    if (this.x > width - this.size) {
        this.x = width - this.size;
    }
    if (this.y < 0) {
        this.y = 0;
    }
    if (this.y > height - this.size) {
        this.y = height - this.size;
    }
};

// Create players
var player1 = new Player(50, height / 2, color(0, 0, 255));
var player2 = new Player(width - 100, height / 2, color(255, 0, 0));


function draw() {
    background(200);
    
    // Display players
    player1.display();
    player2.display();
    
    // Handle movement
    player1.move();
    player2.move();
    
    // Handle boundaries
    player1.handleBoundaries();
    player2.handleBoundaries();
    
    // Handle attacks
    if (key === ' ') {
        player1.attack(player2);
    }
    if (key === 'ENTER') {
        player2.attack(player1);
    }
    
    // Check for game over
    if (player1.health <= 0 || player2.health <= 0) {
        noLoop();
        fill(0);
        textSize(32);
        textAlign(CENTER, CENTER);
        var winner = player1.health > player2.health ? "Player 1" : "Player 2";
        text(winner + " wins!", width / 2, height / 2);
    }
}
