//jshint curly: false
//if (true){return;}

var keys = new Array(256).fill(0);
function keyPressed(){
    keys[keyCode]=1;
}
function keyReleased(){
    keys[keyCode]=0;
}

function mod(n, m) {
  return ((n % m) + m) % m;
}

function Body(x, y, w, h, color){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    if (color<0x01000000) color|=0xff000000;
    this.color = color;
}
Body.prototype.display = function(ctx){
    ctx.fill(this.color);
    ctx.rect(this.x-this.w/2, this.y-this.h/2, this.w, this.h);
};
Body.prototype.touches = function(body){
    return 2*Math.abs(this.x-body.x)<this.w+body.w &&
           2*Math.abs(this.y-body.y)<this.h+body.h;
};
Body.prototype.biased_touches = function(bias, body){
    return 2*Math.abs(this.x-body.x)-bias<this.w+body.w &&
           2*Math.abs(this.y-body.y)-bias<this.h+body.h;
};
Body.prototype.contains = function(body){
    return 2*Math.abs(this.x-body.x)<=this.w-body.w &&
           2*Math.abs(this.y-body.y)<=this.h-body.h;
};

function Player(x, y){
    this.speed = 0.15; // pixels per millisec
    this.size = 25;
    this.ix = x;
    this.iy = y;
    
    Body.call(this, x, y, this.size, this.size, 0x48c8e8);
}
Player.prototype = Object.create(Body.prototype);
Player.prototype.update = function(m, dm, dx, dy){
    this.x += dm*this.speed*dx;
    this.y += dm*this.speed*dy;
};
Player.prototype.display = function(ctx){
    ctx.fill(this.color & 0x3fffffff);
    ctx.rect(this.x-this.w/2-5, this.y-this.h/2-5, this.w+10, this.h+10);
    Body.prototype.display.call(this, ctx);
};
Player.prototype.reset = function(){
    this.x = this.ix;
    this.y = this.iy;
};

function Enemy(x, y, vx, vy){
    this.size = 8;
    this.vx = vx;
    this.vy = vy;
    
    Body.call(this, x, y, this.size, this.size, 0xe81848);
}
Enemy.prototype = Object.create(Body.prototype);
Enemy.prototype.update = function(){};
Enemy.prototype.display = function(ctx){
    ctx.fill(this.color & 0x3fffffff);
    ctx.rect(this.x-this.w/2-5, this.y-this.h/2-5, this.w+10, this.h+10);
    Body.prototype.display.call(this, ctx);
};

function EnemyBox(x, y, w, h){
    this.enemies = [];
    Body.call(this, x, y, w, h, 0x3f8f2f2f);
}
EnemyBox.prototype = Object.create(Body.prototype);
EnemyBox.prototype.add = function(enemy){
    enemy.ix = enemy.x;
    enemy.iy = enemy.y;
    this.enemies.push(enemy);
};
EnemyBox.prototype.display = function(ctx){
    //Body.prototype.display.call(this, ctx);
    this.enemies.forEach(function(e){
        e.display(ctx);
    });
};
EnemyBox.prototype.touches = function(body){
    var bias = 30;
    var test = Body.prototype.touches.bind(body);
    return this.biased_touches(bias, body) && this.enemies.some(test);
};
EnemyBox.prototype.update = function(m, dm){
    this.enemies.forEach(function(e){
        e.x = this.x + this.w/2 - Math.abs((mod(e.ix+m*e.vx, 2*this.w))-this.w);
        e.y = this.y + this.h/2 - Math.abs((mod(e.iy+m*e.vy, 2*this.h))-this.h);
    }, this);
};

function Wall(x, y, w, h){
    Body.call(this, x, y, w, h, 0x908888);
}
Wall.prototype = Object.create(Body.prototype);
Wall.prototype.collide = function(body, dx, dy){
    if (!this.touches(body)) return false;
    
    var cx=0, cy=0;
    if (dx>0) cx = this.x-body.x-this.w/2-body.w/2;
    else cx = this.x-body.x+this.w/2+body.w/2;
    if (dy>0) cy = this.y-body.y-this.h/2-body.h/2;
    else cy = this.y-body.y+this.h/2+body.h/2;
    
    if (Math.abs(cx)<Math.abs(cy)) body.x += cx;
    else body.y += cy;
    
    return true;
};

function Goal(x, y, w, h){
    Body.call(this, x, y, w, h, 0x407840);
}
Goal.prototype = Object.create(Body.prototype);

function Task(goals, walls, enemies, player){
    this.enemies = enemies;
    this.goals = goals;
    this.walls = walls;
    this.player = player;
    this.complete = false;
}
Task.prototype.update = function(m, dm, keys){
    var dx = keys[RIGHT]-keys[LEFT];
    var dy = keys[DOWN]-keys[UP];
    
    this.player.update(m, dm, dx, 0);
    this.walls.some(function(w){
        return w.collide(this.player, dx, 0);
    }, this);
    
    this.player.update(m, dm, 0, dy);
    this.walls.some(function(w){
        return w.collide(this.player, 0, dy);
    }, this);
    
    this.goals.forEach(function(g){
        if (g.contains(this.player)) this.complete = true;
    }, this);
    
    this.enemies.forEach(function(e){
        if (e.touches(this.player)) this.player.reset();
        e.update(m, dm);
    }, this);
};
Task.prototype.display = function(ctx){
    this.enemies.forEach(function(e){
        e.display(ctx);
    });
    
    this.goals.forEach(function(g){
        g.display(ctx);
    });
    
    this.walls.forEach(function(w){
        w.display(ctx);
    });
    
    this.player.display(ctx);
};
Task.fromArray = function(array){
    var goals = array[0].map(function(g){
        var cx = g[0]+g[2]/2;
        var cy = g[1]+g[3]/2;
        return new Goal(cx*30, cy*30, g[2]*30, g[3]*30);
    });
    
    var walls = array[1].map(function(w){
        var cx = w[0]+w[2]/2;
        var cy = w[1]+w[3]/2;
        return new Wall(cx*30, cy*30, w[2]*30, w[3]*30);
    });
    
    var lones = array[2].map(function(e){
        return new Enemy(e[0]*30, e[1]*30, 0, 0);
    });
    
    var boxes = array[3].map(function(e){
        var b = e.pop();
        var cx = b[0]+b[2]/2;
        var cy = b[1]+b[3]/2;
        var box = new EnemyBox(cx*30, cy*30, b[2]*30-30, b[3]*30-30);
        e.forEach(function(f){
            box.add(new Enemy(f[0]*30, f[1]*30, f[2], f[3]));
        });
        return box;
    });
    
    var player = new Player(array[4][0]*30-15, array[4][1]*30-15);
    
    var enemies = lones.concat(boxes);
    
    return new Task(goals, walls, enemies, player);
};

var assessment = [
[
    [[15, 15, 3, 3]], // goals
    [[3, 5, 15, 2],
     [2, 13, 15, 2],
     [5, 2, 13, 3],
     [2, 15, 13, 3],
     [0, 0, 20, 2],
     [0, 0, 2, 20],
     [18, 0, 2, 20],
     [0, 18, 20, 2]], // walls
    [], // lones
    [[
        [7.5, 0, 0.25, 0],
        [7.5, 1, -0.25, 0],
        [7.5, 2, 0.25, 0],
        [7.5, 3, -0.25, 0],
        [7.5, 4, 0.25, 0],
        [7.5, 5, -0.25, 0],
        [2, 7, 16, 6]
    ]], // boxes
    [4, 4] // player
],
[
    [[16, 7, 2, 6]], // goals
    [[0, 0, 20, 7],
     [0, 0, 2, 20],
     [18, 0, 2, 20],
     [0, 13, 20, 7]], // walls
    [], // lones
    [[
        [0, 2.5, 0, 0.2],
        [1, 2.5, 0, -0.2],
        [2, 2.5, 0, 0.2],
        [3, 2.5, 0, -0.2],
        [4, 2.5, 0, 0.2],
        [5, 2.5, 0, -0.2],
        [6, 2.5, 0, 0.2],
        [7, 2.5, 0, -0.2],
        [8, 2.5, 0, 0.2],
        [9, 2.5, 0, -0.2],
        [10, 2.5, 0, 0.2],
        [5, 7, 10, 6]
    ]], // boxes
    [4, 10.5] // player
],
[
    [[2, 15, 3, 3]], // goals
    [[0, 0, 20, 2],
     [0, 0, 2, 20],
     [18, 0, 2, 20],
     [0, 18, 20, 2],
     [2, 5, 7, 10],
     [9, 8, 6, 4],
     [10, 2, 8, 3],
     [10, 15, 8, 3],
     //[16, 4, 2, 2],
     //[16, 14, 2, 2]
    ], // walls
    [], // lones
    [[
     [0, 1, 0, 0.1],
     [1, 1, 0, -0.1],
     [2, 1, 0, 0.1],
     [3, 1, 0, -0.1],
     [4, 1, 0, 0.1],
     [5, 2, 5, 3]
    ],[
     [0, 1, 0, 0.1],
     [1, 1, 0, -0.1],
     [2, 1, 0, 0.1],
     [3, 1, 0, -0.1],
     [4, 1, 0, 0.1],
     [5, 1, 0, -0.1],
     [9, 5, 6, 3]
    ],[
     [0, 1, 0, 0.1],
     [1, 1, 0, -0.1],
     [2, 1, 0, 0.1],
     [3, 1, 0, -0.1],
     [4, 1, 0, 0.1],
     [5, 15, 5, 3]
    ],[
     [0, 1, 0, 0.1],
     [1, 1, 0, -0.1],
     [2, 1, 0, 0.1],
     [3, 1, 0, -0.1],
     [4, 1, 0, 0.1],
     [5, 1, 0, -0.1],
     [9, 12, 6, 3]
    ],[
     [1, 0, 0.1, 0],
     [1, 1, -0.1, 0],
     [1, 2, 0.1, 0],
     [1, 3, -0.1, 0],
     [1, 4, 0.1, 0],
     [1, 5, -0.1, 0],
     [1, 6, 0.1, 0],
     [1, 7, -0.1, 0],
     [1, 8, 0.1, 0],
     [1, 9, -0.1, 0],
     [15, 5, 3, 10]
    ]], // boxes
    [4, 4] // player
]
];

var taskn = 2;
var task = Task.fromArray(assessment[taskn]);

var m,im,pm;
im=millis();
m=pm=0;

var draw = function() {
    pm=m; m=millis()-im;
    var dm=m-pm;
    
    noStroke();
    background(40);
    fill(48);
    for (var x = 0; x < width/30; x++){
        for (var y = 0; y < width/30; y++){
            if ((x+y)&1) continue;
            rect(x*30, y*30, 30, 30);
        }
    }
    
    task.display(this);
    task.update(m, dm, keys);

    //text(task.complete, 5, 15);
    
    if (task.complete){
        taskn++;
        if (taskn >= assessment.length){
            println("You win!");
            noLoop();
            return;
        }
        task = Task.fromArray(assessment[taskn]);
    }
};





