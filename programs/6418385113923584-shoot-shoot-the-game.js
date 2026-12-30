//Sub to get notified when "shoot shoot the game 2" (If it does) or just because you liked this program https://www.khanacademy.org/computer-programming/paperwads-sub-page/4895972967153664

//hold mouse to shoot and arrow keys to move cannon
//Yes I know this isn't exactly balanced ._.

//to judges: I'm level 3
var mc = false;
var keys = [];
frameRate(30);

var mouse = {
    //t*j9bTzfJ4uSC&L
    position: new PVector(0, 0)
};

var gun, badGuys, closestBadGuy, bulletStats;
var wave = 0;
var cs = "game";

var BadGuy = function(pos, type) {
    this.type = type;
    this.pos = pos;
    this.id = random(-99999, 99999);

    switch (this.type) {
        case "n":
            this.health = 2;
            this.radius = 30;
            this.speed = 2;
            break;
        case "r":
            this.health = 4;
            this.radius = 35;
            this.speed = 2;
            break;

        case "t":
            this.health = 3;
            this.radius = 70;
            this.defaultRadius = this.radius;
            this.speed = 0;
            break;
        case "s":
            this.health = 3;
            this.radius = 30;
            this.speed = 1;
            this.defaultX = this.pos.x;
            break;
        case ".":
            this.health = 5;
            this.radius = 60;
            this.speed = 0.5;
            break;

        case "o":
            this.health = 15;
            this.radius = 100;
            this.speed = 0.5;
            break;
        case "O":
            this.health = 50;
            this.radius = 160;
            this.speed = 0.5;
            break;
        case "v":
            this.health = 0;
            this.radius = 20;
            this.speed = 5;
            break;
        case "w":
            this.health = 0;
            this.radius = 30;
            this.speed = 10;
            break;
        case "B":
            this.health = 1000;
            this.radius = 300;
            this.speed = 0.2;
            break;
    }
    if (wave >= 2) {
        this.health += wave / 2;
    }
    //position
    this.pos = pos;

    this.maxHealth = this.health;




    //how fast the bullet moves


    this.velocity = new PVector(0, this.speed);
    this.acceleration = new PVector(0, 0);

    this.shocked = false;

    this.col = color(255, 255, 255);

    this.id = random(-999999, 999999);
    
    this.slowAmount = 1;
    this.slowTime = 0;
};
BadGuy.prototype.display = function() {
    noStroke();
    fill(this.col);
    if(this.slowAmount > 1){
        fill(0, 200, 255);
    }
    ellipse(this.pos.x, this.pos.y, this.radius, this.radius);
    fill(0, 255 * this.health / this.maxHealth);
    textSize(this.radius);

    textAlign(CENTER, CENTER);
    text(this.type, this.pos.x, this.pos.y - this.radius / 8);
};
BadGuy.prototype.move = function() {
    if(this.slowAmount > 1){
        this.slowTime --;
        if(this.slowTime <= 0){
            this.slowTime = 0;
            this.slowAmount = 1;
        }
    }
    this.velocity.add(this.acceleration);
    if (this.type !== "t") {
        if(this.slowTime > 0){
            this.velocity.limit(this.speed/this.slowAmount);
        }else{
            this.velocity.limit(this.speed);
            
        }
    }
    
    this.pos.add(this.velocity);

    if (this.pos.y > height + this.radius) {
        this.health = null;
        gun.health--;
        if (this.type === "B") {
            cs = "lose";
        }
    }


    if (this.type === "s") {
        this.pos.x = this.defaultX + sin(frameCount * 5) * 30;
    } else if (this.velocity.y === 0 && this.type === "t") {
        this.radius -= 0.8;
        if (this.radius <= 0) {
            this.pos.y += height / 10;
            this.pos.x = random(20, width - 20);
            this.radius = this.defaultRadius;
            if (this.pos.y >= 500) {

                this.velocity.y = 1;
            }
        }
    } else if (this.type === "r" && this.health < this.maxHealth && this.health !== null) {
        this.health += 0.03;
    }
};

BadGuy.prototype.takeDamage = function(damage) {
    this.health -= damage;

};


var badGuys = [];


var effects = [

];

var bulletStats = {

    speedLevel: 0,
    speed: 9,

    radiusLevel: 0,
    radius: 10,

    lightningLevel: 0,
    lightningCharges: 0,
    lightningRadius: 200,

    damageLevel: 0,
    damage: 1,

    explosionLevel: 0,
    explosionDivision: 2,
    explosionRadius: 150,

    shrapnelLevel: 0,
    shrapnel: 0,

    bounceLevel: 0,
    bounceNum: 0,
    bounceCeiling: false,

    reloadLevel: 0,
    reloadTime: 20,
    
    slowTime:120,
    slowAmount:2,


};
var Bullet = function(pos, dir) {
    //position
    this.pos = pos;

    this.radius = bulletStats.radius;

    //how fast the bullet moves
    this.speed = bulletStats.speed;

    this.velocity = dir;
    this.velocity.mult(this.speed);



    this.gone = false;

    this.alreadyHit = false;

    this.damage = bulletStats.damage;

    this.acceleration = new PVector(0, 0);
    this.lightningCharges = bulletStats.lightningCharges;

    this.explosionRadius = bulletStats.explosionRadius;
    this.drawExplosion = false;

    this.bounced = false;
    this.bounceNum = bulletStats.bounceNum;
};
Bullet.prototype.display = function() {
    fill(255, 255, 255);
    ellipse(this.pos.x, this.pos.y, this.radius, this.radius);
    if (this.draweExplosion) {
        fill(255, 255, 255);
        ellipse(this.pos.x, this.pos.y, this.explosionRadius, this.explosionRadius);
    }
    //fill(255, 0, 0, 60);
    //ellipse(this.pos.x, this.pos.y, bulletStats.lightningRadius, bulletStats.lightningRadius);
};
Bullet.prototype.move = function() {

    this.velocity.add(this.acceleration);
    this.velocity.limit(this.speed);
    this.pos.add(this.velocity);
    if (this.bounced === false && this.bounceNum > 0) {
        if (this.pos.x > width || this.pos.x < 0) {
            this.velocity.x *= -1;
            this.bounced = true;
            this.bounceNum--;
            this.pos.add(this.velocity);
        }
        if (bulletStats.bounceCeiling && this.pos.y < 0) {
            this.velocity.y *= -1;
            this.bounced = true;
            this.bounceNum--;
            this.pos.add(this.velocity);
        }
    } else {
        this.bounced = false;
    }
    if (this.pos.x < -this.radius || this.pos.x > width + this.radius || this.pos.y < -this.radius || this.pos.y > height + this.radius && this.bounceNum <= 0) {
        this.gone = true;
    }
};
Bullet.prototype.collsion = function() {
    for (var i = badGuys.length - 1; i >= 0; i--) {

        if (dist(badGuys[i].pos.x, badGuys[i].pos.y, this.pos.x, this.pos.y) < (this.radius / 2) + (badGuys[i].radius / 2)) {

            badGuys[i].takeDamage(this.damage);
            this.gone = true;
            //lightning
            var enemyNum = i;
            while (this.lightningCharges > 0) {
                badGuys[enemyNum].shocked = true;
                var closestBadGuy = 0;

                while (badGuys[closestBadGuy].shocked === true) {
                    closestBadGuy++;

                    if (closestBadGuy >= badGuys.length) {

                        this.lightningCharges = 0;

                        break;
                    }
                }


                if (this.lightningCharges > 0) {
                    for (var j = badGuys.length - 1; j >= 0; j--) {

                        if (dist(badGuys[enemyNum].pos.x, badGuys[enemyNum].pos.y, badGuys[j].pos.x, badGuys[j].pos.y) < dist(badGuys[closestBadGuy].pos.x, badGuys[closestBadGuy].pos.y, badGuys[enemyNum].pos.x, badGuys[enemyNum].pos.y) && badGuys[j].shocked === false && j !== closestBadGuy) {

                            closestBadGuy = j;
                        }
                    }

                    if (dist(badGuys[closestBadGuy].pos.x, badGuys[closestBadGuy].pos.y, badGuys[enemyNum].pos.x, badGuys[enemyNum].pos.y) < bulletStats.lightningRadius) {

                        badGuys[closestBadGuy].takeDamage(this.damage);
                        effects.push({
                            pos1: new PVector(badGuys[enemyNum].pos.x, badGuys[enemyNum].pos.y),
                            pos2: new PVector(badGuys[closestBadGuy].pos.x, badGuys[closestBadGuy].pos.y),
                            trans: 255,
                            type: "lightning"
                        });
                        this.lightningCharges--;
                        enemyNum = closestBadGuy;


                    } else {
                        this.lightningCharges = 0;
                    }


                }
                this.gone = true;
            }

            if (bulletStats.explosionLevel > 0) {
                this.drawExplosion = true;
                effects.push({
                    pos: {
                        x: this.pos.x,
                        y: this.pos.y
                    },
                    type: "explosion",
                    trans: 255
                });
                for (var j = badGuys.length - 1; j >= 0; j--) {
                    if (dist(badGuys[j].pos.x, badGuys[j].pos.y, this.pos.x, this.pos.y) < this.explosionRadius + (badGuys[j].radius / 2) && i !== j) {
                        badGuys[j].takeDamage(this.damage / bulletStats.explosionDivision);
                    }
                }
            }
        }
        //explosion
        for (var k = badGuys.length - 1; k >= 0; k--) {
            badGuys[k].shocked = false;
        }
    }

};

var bullets = [];



var Gun = function() {
    this.pos = new PVector(width / 2, height);
    this.reloadSpeed = 0;

    this.maxReloadTime = bulletStats.reloadTime;
    this.reloadTime = 0;

    this.health = 30;
};
Gun.prototype.draw = function() {
    noStroke();
    pushMatrix();
    translate(this.pos.x, this.pos.y);
    rotate(atan2(mouseY - this.pos.y, mouseX - this.pos.x) + -88);
    fill(255, 255, 255);
    rect(-15, 5, 30, 25);
    fill(43, 43, 43);
    //ellipse(0, 31, 31, 20);
    popMatrix();
    fill(255, 255, 255);
    ellipse(this.pos.x, this.pos.y, 34, 34);

};
Gun.prototype.shoot = function() {
    if (this.health < 0) {
        cs = "lose";
    }
    if (mc && this.reloadTime <= 0) {
        mouse.position.x = mouseX;
        mouse.position.y = mouseY;

        var dir = PVector.sub(this.pos, mouse.position);
        dir.normalize();
        dir.mult(-1);

        bullets.push(new Bullet(new PVector(this.pos.x, this.pos.y), dir));

        this.reloadTime = this.maxReloadTime;
    }
};
Gun.prototype.move = function() {
    if (keys[LEFT]) {
        this.pos.x += -8;
    } else if (keys[RIGHT]) {
        this.pos.x += 8;
    }
    this.pos.x = constrain(this.pos.x, 0, width);
};
Gun.prototype.reloadGun = function() {
    if (this.reloadTime > 0) {
        this.reloadTime--;
    }
};
var heart = function(x, y, Size) {
    for (var v = 0; v < 2; v++) {
        arc((x + ((Size / 1.5) * v)) + Size / 1.94, y, Size, Size, 177, 360);
    }
    beginShape();
    vertex(x, y);
    vertex(x + Size / 0.59, y);
    vertex(x + Size / 1.18, y + Size / 1.2);
    endShape();
};
Gun.prototype.UI = function(x, y) {
    //heart
    noStroke();
    fill(82, 82, 82);
    heart(x - 33, y + 10, 27);

    //reload meter
    noStroke();

    rect(x, y, 78, 21, 3);
    fill(0, 255, 51);
    if (this.reloadTime <= 0) {
        strokeWeight(3);
        stroke(255, 255, 255, 100 - sin(frameCount * 15) * 100);
    }
    rect(x + 2, y + 2, 73 - 73 * (this.reloadTime / this.maxReloadTime), 16, 3);

    //health num
    textAlign(BASELINE);
    textSize(21);
    fill(255);
    pushMatrix();
    if (this.health > 9) {
        translate(-7, 0);
    }
    text(this.health, x - 17, y + 19);

    popMatrix();


};
var gun = new Gun();

var Rewards = function() {
    this.upgradeLevels = [0, 0, 0, 0, 0, 0, 0, 0];
    this.maxUpgradeLevels = [1, 1, 3, 3, 3, 3, 2, 3];
    this.choices = [];
    this.rewardChosen = false;

};
Rewards.prototype.chooseRewards = function() {
    this.choices = [];
    for (var i = 0; i < 3; i++) {

        var upgrade = floor(random(0, this.upgradeLevels.length));

        if (i === 0) {
            while (this.upgradeLevels[upgrade] === null) {
                upgrade = floor(random(0, this.upgradeLevels.length));

            }
        } else if (i === 1) {
            while (upgrade === this.choices[0].upgradeNum || this.upgradeLevels[upgrade] === null) {
                upgrade = floor(random(0, this.upgradeLevels.length));

            }
        } else if (i === 2) {
            while (upgrade === this.choices[0].upgradeNum || upgrade === this.choices[1].upgradeNum || this.upgradeLevels[upgrade] === null) {
                upgrade = floor(random(0, this.upgradeLevels.length));

            }
        }

        this.choices.push({
            upgradeLevel: this.upgradeLevels[upgrade],
            upgradeNum: upgrade,
            title: "",
            description: ""
        });

        switch (this.choices[i].upgradeNum) {
            case 0:
                this.choices[i].title = "Speed";
                this.choices[i].description = "Increases the speed at which your bullets move. Great for hitting fast moving enemies";
                break;
            case 1:
                this.choices[i].title = "Bullet Size";
                this.choices[i].description = "Increases the size of your bullets. The perfect upgrade if your having trouble hitting things.";
                break;
            case 2:
                switch (this.choices[i].upgradeLevel) {
                    case 0:
                        this.choices[i].title = "Lightning";
                        this.choices[i].description = "After your bullet hits an enemy it will arc to a nearby target.";
                        break;
                    case 1:
                        this.choices[i].title = " Extreme Lightning";
                        this.choices[i].description = "Your lightning can jump even father and to more enemies.";
                        break;
                    case 2:
                        this.choices[i].title = "Ultimate Lightning";
                        this.choices[i].description = "Your lightning can jump any where on the screen and hit up to 5 enemies. Shocking, isn't it.";
                        break;
                }
                break;
            case 3:
                switch (this.choices[i].upgradeLevel) {
                    case 0:
                        this.choices[i].title = "Damage";
                        this.choices[i].description = "Your bullets will do 2 damage instead of 1.";
                        break;
                    case 1:
                        this.choices[i].title = " Extreme Damage";
                        this.choices[i].description = "Your bullets will do 4 damage instead of 2";
                        break;
                    case 2:
                        this.choices[i].title = "Ultimate Damage";
                        this.choices[i].description = "Your bullets will do a staggering 10 damage! I hope you like short fights";
                        break;
                }
                break;
            case 4:
                switch (this.choices[i].upgradeLevel) {
                    case 0:
                        this.choices[i].title = "Explosion";
                        this.choices[i].description = "After your bullets hit an enemy the bullet will explode. Doing half damage to all near by enemies.";
                        break;
                    case 1:
                        this.choices[i].title = " Extreme Explosion";
                        this.choices[i].description = "The Explosion is bigger and does full damage.";
                        break;
                    case 2:
                        this.choices[i].title = "Ultimate Explosion";
                        this.choices[i].description = "The Explosion becomes HUGE. KABOOM baby!";
                        break;
                }
                break;
            case 5:
                switch (this.choices[i].upgradeLevel) {
                    case 0:
                        this.choices[i].title = "Shrapnel";
                        this.choices[i].description = "After you destroy an enemy you shoot two bullets out of it in random directions.";
                        break;
                    case 1:
                        this.choices[i].title = " Extreme Shrapnel";
                        this.choices[i].description = "After you destroy an enemy you shoot 5 bullets instead of 2.";
                        break;
                    case 2:
                        this.choices[i].title = "Ultimate Shrapnel";
                        this.choices[i].description = "You shoot out 12 bullets when you kill an enemy! 'O'";
                        break;
                }
                break;
            case 6:
                switch (this.choices[i].upgradeLevel) {
                    case 0:
                        this.choices[i].title = "Bounce";
                        this.choices[i].description = "Each of your bullets can bounce off a wall three times.";
                        break;
                    case 1:
                        this.choices[i].title = "Ultimate Bounce";
                        this.choices[i].description = "Each of your bullets can bounce off the walls and ceiling ten times.";
                        break;
                }
                break;
            case 7:
                switch (this.choices[i].upgradeLevel) {
                    case 0:
                        this.choices[i].title = "Reload";
                        this.choices[i].description = "Your gun reloads twice as fast as it did.";
                        break;
                    case 1:
                        this.choices[i].title = " Extreme Reload";
                        this.choices[i].description = "Your gun reloads twice as fast as it did. ";
                        break;
                    case 2:
                        this.choices[i].title = "Ultimate Reload";
                        this.choices[i].description = "Your gun reloads twice as fast as it did. That's a lot of bullets!";
                        break;
                }
                break;
        }
    }

};
Rewards.prototype.upgradeGun = function(choiceNum) {

    this.upgradeLevels[this.choices[choiceNum].upgradeNum]++;

    for (var p = 0; p < this.upgradeLevels.length; p++) {
        if (this.upgradeLevels[p] !== null) {
            switch (p) {
                case 0:
                    bulletStats.speedLevel = this.upgradeLevels[p];
                    if (bulletStats.speedLevel === 1) {
                        bulletStats.speed = 30;
                    }
                    break;
                case 1:

                    bulletStats.radiusLevel = this.upgradeLevels[p];

                    if (bulletStats.radiusLevel === 1) {
                        bulletStats.radius = 90;

                    }
                    break;
                case 2:
                    bulletStats.lightningLevel = this.upgradeLevels[p];
                    if (bulletStats.lightningLevel === 1) {
                        bulletStats.lightningCharges = 1;
                        bulletStats.lightningRadius = 200;
                    } else if (bulletStats.lightningLevel === 2) {
                        bulletStats.lightningCharges = 3;
                        bulletStats.lightningRadius = 400;
                    } else if (bulletStats.lightningLevel === 1) {
                        bulletStats.lightningCharges = 5;
                        bulletStats.lightningRadius = 20000;
                    }
                    break;
                case 3:
                    bulletStats.damageLevel = this.upgradeLevels[p];
                    if (bulletStats.damageLevel === 1) {
                        bulletStats.damage = 2;
                    }
                    if (bulletStats.damageLevel === 2) {
                        bulletStats.damage = 4;
                    } else if (bulletStats.damageLevel === 3) {
                        bulletStats.damage = 10;
                    }

                    break;
                case 4:
                    bulletStats.explosionLevel = this.upgradeLevels[p];
                    if (bulletStats.explosionLevel === 1) {
                        bulletStats.explosionRadius = 100;
                        bulletStats.explosionDivision = 2;
                    } else if (bulletStats.explosionLevel === 2) {
                        bulletStats.explosionRadius = 140;
                        bulletStats.explosionDivision = 1;
                    } else if (bulletStats.explosionLevel === 3) {
                        bulletStats.explosionRadius = 250;
                        bulletStats.explosionDivision = 2;
                    }

                    break;
                case 5:
                    bulletStats.shrapnelLevel = this.upgradeLevels[p];
                    if (bulletStats.shrapnelLevel === 1) {
                        bulletStats.shrapnel = 2;
                    } else if (bulletStats.shrapnelLevel === 2) {
                        bulletStats.shrapnel = 5;
                    } else if (bulletStats.shrapnelLevel === 3) {
                        bulletStats.shrapnel = 12;
                    }
                    break;
                case 6:
                    bulletStats.bounceLevel = this.upgradeLevels[p];
                    if (bulletStats.bounceLevel === 1) {
                        bulletStats.bounceNum = 3;
                    } else if (bulletStats.bounceLevel === 2) {
                        bulletStats.bounceNum = 10;
                        bulletStats.bounceCeiling = true;
                    }
                    break;
                case 7:
                    bulletStats.reloadLevel = this.upgradeLevels[p];
                    if (bulletStats.reloadLevel === 1) {
                        bulletStats.reloadTime = 10;
                    } else if (bulletStats.reloadLevel === 2) {
                        bulletStats.reloadTime = 5;
                    } else if (bulletStats.reloadLevel === 3) {
                        bulletStats.reloadTime = 2;
                    }
                    gun.maxReloadTime = bulletStats.reloadTime;
                    break;
            }
            if (this.upgradeLevels[p] >= this.maxUpgradeLevels[p]) {
                this.upgradeLevels[p] = null;
            }
        }
    }
    cs = "game";
};
Rewards.prototype.display = function() {
    background(0);
    textAlign(CENTER);
    textSize(43);
    fill(255);
    text("Choose an upgrade", width / 2, 52);
    for (var i = 0; i < this.choices.length; i++) {
        if (mouseX > 20 && mouseX < 380 && mouseY > (i * 170) + 93 && mouseY < (i * 170) + 93 + 150) {
            strokeWeight(1);
            if (mc) {
                this.upgradeGun(i);
                mc = false;
            }
        } else {
            strokeWeight(4);
        }
        pushMatrix();
        translate(20, (i * 170) + 93);
        stroke(0);
        fill(255);
        rect(0, 0, 360, 150, 10);
        strokeWeight(1);
        rect(0, 45, 360, 1);
        fill(0);
        textSize(40);
        text(this.choices[i].title, 180, 35);
        textSize(20);
        text(this.choices[i].description, 13, 58, 340, 800);
        popMatrix();
    }
};
var rewards = new Rewards();
rewards.chooseRewards();


var Waves = function() {
    /** 
    n =  normal
    . = tough
    o = strong
    O very strong
    r = regenerate
    v = fast
    w = very fast
    t = teleiport
    **/
    this.timeTillNextEnemies = 0;
    this.waves = [
        [
            '`n',
            '3',
            "`````n````"
        ],
        [
            "``n``.`n``",
            "4",
            "`n```````n",
            "```n```n",
            "`````n````"
        ],
        [
            "`````v",
            "2",
            "`````v",
            "2",
            "`````v",
            "1",
            "``.`````.`",
            "``v`````v`",
            "`n```````n",
            "``v```````",
            "``````````",
            "````````v`",
            "``````````",
            "`````v````"
        ],
        [
            "``v`v`v",
            "```v`v",
            "3",
            "````n",
            "````v",
            "````v",
            "``n`v`n```",
            "````v`````",
            "``n`o`n```",
            "``.```.```",
            "``nv.vn```",
            "``nvvvn```",
            "``nvvvn```",
        ],
        [
            '`````v',
            "````vov",
            "`.`o```o`.",
            "3",
            "``v`n`n`v",
            "1",
            "```vvvvv",
            "```t`n`t",
            "`t```n```t",
            "`.`.`.`.`.",
            "4",
            "`````t",
            "``n`n`n`n`",
            "`n`n`n`n`n",
            "``n`ntn`n",
            "`n`n`n`n`n",
        ],
        [
            "`o`.`o`.`o",
            "`n.nnnnn.n",
            "`tvrrorrvt",
            "`vvtvtvtvv",
            "`r`r`r`r`r",
            "``r`rvr`r`",
            "`v`v`v`v`v",
            "``r``r``r",
            "`r`r`r`r`r",
            "20",
            "``v``v``v`",
            "``t`````t`",
            "``nvnvnvn`",
            "```tvvt```",
            "````tt````",
            "``ottttto`",
        ],
        [
            "`twowowowot",
            "`t........t",
            "`trrnrnrrt",
            "`tvovovovt",
            "`t`w.n`n`t",
            "`t`n`n`w`t",
            "`trw`n.nrt",
            "`t`n`n`w`t",
            "`t`w.n`n`t",
            "`trn`n`wrt",
            "`t`w`n`n`t",
            "`tr`.n.`rt",
            "10",
            '``trrrrrt`',
            "`t`o`o`o`t",
            "`tw`.v.`wt",
            "`t`owvwo`t",
            "`t`o`w`o`t",
        ],
        [
            "`n.wnOnw.n",
            "2",
            "`.w.w.w.w.",
            "2",
            "`rrOrrrOrr",
            "5",
            "`.t.tt.tt.",
            "3",
            "`ovvnvnvov",
            "5",
            "`nwtvwvtwn",
            "`.`o`O`o`.",
            "4",
            "`wwwwwwwww",
            "`wwwwwwwww",
            "`wrw.wrw`w",
            "``w``w``w`",
            "`r`t`r`t`r",
            "`.nr`O`rn."
        ],
        [
            "``w``w`w``",
            "``v`````w`",
            "`wr`t`trvt",
            "`O```O```O",
            "``v``w``w`",
            "``w``v``w`",
            "``w``w``v`",
            "`t``r``t`r",
            "`r``t``r`t",
            "`t`t`t`t`t",
            "`nvwnvwnvw",
            "`wrrwr``wr",
            "``.``.``.`",
            "`w```w```w",
            "`o`w`o`w`o",
            "`n`t`n`t`n",
            "`nvwvnvwvn",
            "`w```````w",
            "`nnnnnnnnn",
            "``o`t`o`t`",
            "`wttwttwt`",
            "`nn``n``nn",
            "`rvvrrvvrw",
            "`w`w`w`w`w",
            "`w`t`w`t`w",
            "`v`v`r`v`v",
            "``OwwOwwO`",
            "`t``t`t``t",
            "`n.n.n.n.n",
            "``w``w`w``",
            "``v`````w`",
            "`wr`t`trvt",
            "`O```O```O",
            "``v``w``w`",
            "``w``v``w`",
            "``w``w``v`",
            "`t``r``t`r",
            "`r``t``r`t",
            "`t`t`t`t`t",
            "`nvwnvwnvw",
            "`wrrwr``wr",
            "``.``.``.`",
            "`w```w```w",
            "`o`w`o`w`o",
            "`n`t`n`t`n",
            "`nvwvnvwvn",
            "`w```````w",
            "`nnnnnnnnn",
            "``o`t`o`t`",
            "`wttwttwt`",
            "`nn``n``nn",
            "`rvvrrvvrw",
            "`w`w`w`w`w",
            "`w`t`w`t`w",
            "`v`v`r`v`v",
            "``OwwOwwO`",
            "`t``t`t``t",
            "`n.n.n.n.n",
            "`````B````",
            "``````````",
        ],

    ];
    this.waveNum = 0;
    this.enemyNum = this.waves[this.waveNum].length - 1;
    this.endOfWave = false;
    this.victory = false;
    this.victoryTime = 0;
};

Waves.prototype.addBadGuys = function() {
    this.timeTillNextEnemies--;
    if (badGuys.length <= 0 && this.timeTillNextEnemies > 60) {
        this.timeTillNextEnemies = 60;
    }
    if (this.timeTillNextEnemies <= 0 && this.enemyNum >= 0) {

        if (this.waves[this.waveNum][this.enemyNum] > 0) {


            this.timeTillNextEnemies = 30 * this.waves[this.waveNum][this.enemyNum];

            this.enemyNum--;
        } else {

            for (var i = 0; i < this.waves[this.waveNum][this.enemyNum].length; i++) {

                if (this.waves[this.waveNum][this.enemyNum][i] !== "`") {
                    var referenceBadGuy = new BadGuy(new PVector(0, 0), this.waves[this.waveNum][this.enemyNum][i]);
                    badGuys.push(new BadGuy(new PVector(((i * 40) + 0), -referenceBadGuy.radius / 2), this.waves[this.waveNum][this.enemyNum][i]));

                }
            }
            this.enemyNum--;
            this.timeTillNextEnemies = 39;
        }
    }

};
Waves.prototype.update = function() {
    if (badGuys.length <= 0 && this.enemyNum < 0) {
        this.victory = true;

    }
    if (this.victory) {
        fill(255);
        textSize(80);
        textAlign(CENTER);
        text("VICTORY", width / 2, (height / 2) + sin(frameCount * 10) * 20);
        fill(255, this.victoryTime);
        rect(0, 0, width, height);
        this.victoryTime += 5;
    }
    if (this.victoryTime > 255) {
        this.waveNum++;
        if (this.waveNum >= this.waves.length) {
            cs = "win";
        } else {
            wave++;
            this.victoryTime = 0;
            this.victory = false;
            this.enemyNum = this.waves[this.waveNum].length - 1;
            mc = false;
            rewards.chooseRewards();
            cs = "reward";
            bullets = [];
        }

    }

};

var waves = new Waves();


draw = function() {
    if (cs === "game") {

        noStroke();
        fill(0, 100);
        //rect(0, 0, width, height);
        background(0, 0, 0);

        waves.addBadGuys();
        waves.update();

        gun.draw();
        gun.move();
        gun.shoot();
        gun.reloadGun();

        //bullets
        for (var i = bullets.length - 1; i >= 0; i--) {
            bullets[i].display();
            if (bullets[i].gone) {
                bullets.splice(i, 1);
            } else {
                bullets[i].move();
                bullets[i].collsion();
            }
        }

        //badguys
        for (var i = badGuys.length - 1; i >= 0; i--) {
            badGuys[i].display();
            if (badGuys[i].health <= 0 || badGuys[i].health === null) {
                if (badGuys[i].type === "B") {
                    cs = "win";
                }
                if (bulletStats.shrapnelLevel > 0 && badGuys[i].health !== null) {
                    for (var j = 0; j < bulletStats.shrapnel; j++) {
                        var dir = PVector.random2D();
                        bullets.push(new Bullet(new PVector(badGuys[i].pos.x, badGuys[i].pos.y), dir));
                    }
                }
                badGuys.splice(i, 1);

            } else {

                badGuys[i].move();
            }
        }


        //lightning
        for (var i = 0; i < effects.length; i++) {
            if (effects[i].type === "lightning") {
                stroke(0, 255, 255, effects[i].trans);
                for (var b = 0; b < 5; b++) {
                    line(effects[i].pos1.x + random(-b, b), effects[i].pos1.y + random(-b, b), effects[i].pos2.x + random(-b, b), effects[i].pos2.y + random(-b, b));

                }
                effects[i].trans -= random(70);


            } else if (effects[i].type === "explosion") {
                noStroke();
                fill(200, 0, 0, effects[i].trans - 10);
                for (var b = 0; b < 12; b += 4) {
                    ellipse(effects[i].pos.x + random(-b * 3, b * 3), effects[i].pos.y + random(-b * 3, b * 3), bulletStats.explosionRadius, bulletStats.explosionRadius);

                }
                effects[i].trans -= random(120);
            }
            if (effects[i].trans < 0) {
                effects.splice(i, 1);
            }
        }
        gun.UI(35, 10);
    } else if (cs === "reward") {
        rewards.display();
    } else if (cs === "win") {
        background(255);
        textAlign(CENTER);
        textSize(200);
        fill(0);
        text("You\nWin", width / 2, 200);

    } else if (cs === "lose") {
        background(255);
        textAlign(CENTER);
        textSize(200);
        fill(0);
        text("You\nLose", width / 2, 200);
    }
    if (mouseIsPressed === false) {
        //mc = false;
    }

};

mousePressed = function() {
    mc = true;
};

keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};