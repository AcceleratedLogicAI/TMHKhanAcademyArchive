/****
 
    ARENA.
    Battle your way through enemies in the ultimate ancient roman gladiator fighting simulator!

    Collaboration between LeaferStudios, Agent X, LP, Holly Rebbeck, TDJ, FORBIDDEN101.

    Victory tips:
        1. Use your bow [3] to weaken the enemy and switch to sword [2] to finish them off.
        
        2. Quick switch between bow [3] and med [6] to shoot arrows at the enemy and heal at the same time.
        
        3. If you are low on health and the enemy is close by, switch to fists [1] and run to a safe spot to use med [6] and regenerate your health.
        
        4. Enemy archers have low health so try to get close and attack them with fists [1] or sword [2]. Shields do not work against archers, but you can slowly force them against the colosseum wall and attack them there.
        
        5. Fighting against bosses can be tricky due to their high health and damage, but by using Tip #3 effectively you can drain their health. 
        
        6. Bosses will destroy you in close combat so use bow [3] until they are low on health.
        
        7. You will have to make guerilla attacks with bow [3] when battling Lava Lord. He will deek you out if you get too close so dont think of doing close combat until his health is down quite a bit. Ironically his attacks only do 1 health damage (quick, use a med pack!), if you die battling him. Btw, your shield does not work against Lava Lord!

    (c) Team Aviconazul | Released 2021-06-23
****/
smooth();
size(600, 600, P2D);

/**
Program Log - some smaller parts excluded: 
    Basic Program Structure [LeaferStudios]
    Sword [LP] - Sword Mechanics [LeaferStudios] 
    Enemy Attacking - [LeaferStudios]
    Colloseum [LP]
    Attack mechanics [LeaferStudios]
    Bull [Holly Rebbeck] - improved graphic, added to AI [LeaferStudios]
    Collisions to make sure player doesn't go out of map - [Agent X]
    Weapon swing animation - [Agent X]
    Updated Player/AI prototypes [LeaferStudios]
    Spear [LP] - Spear Mechanics [LeaferStudios]
    Inventory (6 item slots) & Med Pack [LeaferStudios]
    Diamond sword [Agent X]
    Varied health for enemies - [Agent X]
    Improved colosseum graphic - [Agent X]
    Notification System [Holly Rebbeck]
    How & About page [FORBIDDEN001]
    Settings Icon [TDJ]
    Fixed Punching/Attack Motion bug [LeaferStudios]
    Player and AI Bow and Arrow mechanics [Agent X]
    Fixed enemy rotation bug [Agent X]
    Fixed reload bug for enemy [Agent X]
    Fixed enemy going out of map bug [Agent X]
    Particle mouse & Intro [LP]
    Completed enemies [LeaferStudios]
**/

Object.constructor.prototype.create = function() {
  /** Credit: Matthias@MatthiasSaihttam **/
  var obj = Object.create(this.prototype);
  this.apply(obj, arguments);
  return obj;
};

/** VARIABLES **/
//{
var scene = "intro";
var keys = [];
var click = false;
var _loaded = false;
var load = 0;
var cam = {
  x: 0,
  y: 0,
};
var level = 0;
var enemies = [];
var sizes = {
  colosseumInnerCircle: 500,
  playerRad: 40,
};
var bustedEveryone = false;
var fonts = [
  "sans-serif",
  "sans-serif Bold",
  "serif",
  "monospace",
  "segoe ui",
  "sans-serif Bold Italic",
];
var arrows = [];
var tr = false;
var ds = "";
var arrows = [];
var deaths = 0;

var settingsBoxOpen = false;

var sounds = {
  on: true,
  walkSound: getSound("rpg/step-heavy"),
  swingSound: getSound("rpg/battle-swing"),
  damageSound: getSound("retro/hit2"),
  arrowSound: getSound("rpg/battle-swing"),
  arrowHitSound: getSound("retro/boom1"),
};

var devm = false;
//}

var doSound = function(s) {
  if (sounds.on) {
    return playSound(s);
  }
  return false;
};

/** Text Outline/Scale **/
var _text = function(txt, x, y, s1, s2, type, clr, clr2, mx) {
  pushMatrix();
  translate(x, y);
  scale(s1, s2);

  if (type) {
    fill(clr);
    text(txt, mx, 0);
    text(txt, -mx, 0);
    text(txt, 0, mx);
    text(txt, 0, -mx);
    text(txt, mx, mx);
    text(txt, mx, -mx);
    text(txt, -mx, mx);
    text(txt, -mx, -mx);
  }

  fill(clr2);
  text(txt, 0, 0);
  popMatrix();
};

function crystal(x, y, size, rotation, color) {
  noStroke();
  pushMatrix();
  translate(x, y);
  rotate(rotation);
  scale(size);
  fill(color);
  beginShape();
  vertex(-5, -5);
  vertex(5, -5);
  vertex(10, 0);
  vertex(5, 5);
  vertex(-5, 5);
  vertex(-10, 0);
  endShape();
  popMatrix();
}


/** Images **/
var images = {
  menu1: function() {
    background(124, 196, 102);

    return get();
  },

  colosseum: function() {
    background(0, 0, 0, 0);

    pushMatrix();
    translate(300, 300);
    scale(0.99);
    pushMatrix();
    translate(-300, -300);

    var g = createGraphics(width, height, JAVA2D);
    g.background(0);
    g.noStroke();
    g.fill(0, 0, 255);
    g.ellipse(300, 300, sizes.colosseumInnerCircle, sizes.colosseumInnerCircle);
    var inCirc = g.get();

    var g = createGraphics(width, height, JAVA2D);

    g.background(0xffFFF59D);
    for (var i = 0; i < 1e3; i++) {
      var s = random(20, 50);
      g.fill(lerpColor(
        color(0xffFFF59D),
        color(0),
        random(0.05, 0.8)
      ), 3);
      g.noStroke();
      g.fill(235, 217, 124, random(20, 50));
      g.ellipse(random((300 - sizes.colosseumInnerCircle / 2), 600), random((300 - sizes.colosseumInnerCircle / 2), 600), s, s);

      g.stroke(lerpColor(
        color(0xffFFF59D),
        color(0),
        random(0.05, 0.15)
      ));
      g.strokeWeight(2);
      g.point(random((300 - sizes.colosseumInnerCircle / 2), 600), random((300 - sizes.colosseumInnerCircle / 2), 600));
    }

    g.filter(BLUR, 2);

    var circMask = g.get();
    circMask.mask(inCirc);

    image(circMask, 0, 0);

    noFill();
    stroke(0, 0, 0, 30);
    strokeWeight(55);
    ellipse(300, 305, sizes.colosseumInnerCircle + 50, sizes.colosseumInnerCircle + 50);

    stroke(240, 226, 153);
    strokeWeight(55);
    ellipse(300, 300, sizes.colosseumInnerCircle + 50, sizes.colosseumInnerCircle + 50);

    noStroke();
    for (var pillars = 0; pillars < 200; pillars += 10) {
      rectMode(CENTER);
      fill(212, 199, 136);
      rect(300 + sin(pillars * 2) * 270, 300 + cos(pillars * 2) * 270, 50, 60, 30);
      rectMode(CORNER);
    }

    noFill();
    stroke(0, 0, 0, 30);
    strokeWeight(20);
    ellipse(300, 302, sizes.colosseumInnerCircle + 50, sizes.colosseumInnerCircle + 50);

    for (var i = 75; i < 138; i++) {
      stroke(lerpColor(color(222, 209, 142), color(255), (i - 78) / 138));
      strokeWeight(1);
      ellipse(300, 300, sizes.colosseumInnerCircle + i - (65 / 2), sizes.colosseumInnerCircle + i - (65 / 2));
    }


    noStroke();
    for (var t = 0; t < 200; t += 10) {
      fill(0, 0, 0, random(50, 20));
      ellipse(300 + sin(t * 5) * 290, 300 + cos(t * 5) * 290, 10, 10);
    }


    noFill();
    popMatrix();
    popMatrix();

    return get();
  },

  mace: function() {
    background(0, 0, 0, 0);
    pushMatrix();
    translate(200, 200);
    scale(0.8, 1.3);
    noStroke();
    fill(82, 59, 2);
    rect(2.5, 0, 20, 140, 5, 5, 15, 15);

    fill(107, 80, 16);
    rect(2.5, 0, 20 / 2, 140, 5, 5, 15, 15);

    fill(94, 94, 94);
    for (var i = 0; i < 4; i++) {
      pushMatrix();
      translate(46, 0 + i * 10);
      scale(0.6);
      triangle(2, 10, -19, 1, -20, 20);
      popMatrix();

      pushMatrix();
      translate(-20, 13 + i * 10);
      scale(-0.6);
      triangle(2, 10, -19, 1, -20, 20);
      popMatrix();
    }

    fill(33, 24, 0);
    rect(-10, -5, 45, 55, 5);

    fill(66, 49, 7);
    rect(-10, -5, 45 / 2, 55, 5);
    popMatrix();
    return get();
  },

  sword: function() {
    background(0, 0, 0, 0);

    pushMatrix();
    translate(141, 248);
    //rotate(0);

    noStroke();
    fill(133, 58, 0);
    rect(0, 0, 13, 75, 0, 0, 8, 8);

    fill(117, 51, 0);
    rect(6.5, 0, 6, 75, 0, 0, 30, 0);

    stroke(0, 0, 0, 30);
    strokeWeight(2);
    line(5, 7, 12, 9);
    for (var swordh = 0; swordh < 22; swordh += 6) {
      line(1, 10 + swordh, 12, 13 + swordh);
    }

    stroke(38, 38, 38, 50);
    strokeWeight(3);
    fill(102, 41, 0);
    rect(-9.21, 0, 32, 7, 8);
    fill(84, 31, 0);
    rect(7, 0, 16, 7, 0, 8, 8, 0);

    fill(219, 219, 219);
    beginShape();
    vertex(-2, 0);
    vertex(-8, -116);
    vertex(5, -133);
    vertex(5, 0);
    endShape();

    fill(186, 186, 186);
    beginShape();
    vertex(14, 0);
    vertex(20, -116);
    vertex(5, -133);
    vertex(5, 0);
    endShape();
    popMatrix();

    return get();
  },

  sword_diamond: function() {
    background(0, 0, 0, 0);

    var g = createGraphics(width, height, JAVA2D);

    //blade
    g.background(0);
    g.noStroke();
    g.fill(0, 0, 255);
    g.pushMatrix();
    g.translate(-290, -201);
    g.beginShape();
    g.vertex(300, 200);
    g.vertex(290, 230);
    g.vertex(290, 260);
    g.vertex(293, 265);
    g.vertex(290, 270);
    g.vertex(290, 370);
    g.vertex(310, 370);
    g.vertex(310, 230);
    g.endShape(CLOSE);
    g.popMatrix();


    var blade = g.get();



    var g = createGraphics(width, height, JAVA2D);

    g.angleMode = "degrees";

    //shine
    g.background(225);
    g.fill(245);
    g.noStroke();

    g.pushMatrix();
    g.translate(0, 90);
    g.rotate(45);
    g.rect(0, 0, 100, 15);
    g.popMatrix();

    g.pushMatrix();
    g.translate(0, 75);
    g.rotate(45);
    g.rect(0, 0, 100, 5);
    g.popMatrix();
    g.popMatrix();

    var shineMask = g.get();


    shineMask.mask(blade);



    //origin of sword is the center of the guard jsyk
    pushMatrix();
    translate(280, 320);
    scale(-1, 1);

    pushMatrix();
    translate(-300, -375);

    //blade
    image(shineMask, 290, 201);


    //shine
    noStroke();
    fill(240);
    beginShape();
    vertex(300, 200);
    vertex(310, 230);
    vertex(310, 370);
    vertex(306, 370);
    vertex(306, 230);
    endShape();

    //little shine on chipped part (honestly not needed)
    beginShape();
    vertex(294, 265);
    vertex(290, 270);
    vertex(290, 275);
    endShape();


    //guard
    noStroke();
    fill(lerpColor(lerpColor(
      color(184, 0, 194),
      color(158, 87, 0),
      0.7), color(0), 0.03));
    rectMode(CENTER);
    rect(300, 375, 65, 10);


    //left
    stroke(56, 232, 255);
    strokeJoin(ROUND);
    strokeWeight(6);
    pushMatrix();
    translate(270, 365 + (10 / 2));
    triangle(0, 0, 0, 10, -5, 5);
    popMatrix();

    //right
    pushMatrix();
    translate(62, 0);
    pushMatrix();
    translate(270, 365 + (10 / 2));
    scale(-1, 1);
    triangle(0, 0, 0, 10, -5, 5);
    popMatrix();
    popMatrix();


    //bottom
    noStroke();
    fill(56, 232, 255);
    pushMatrix();
    translate(300, 430);
    rotate(45);
    rect(0, 0, 18, 18, 5);
    popMatrix();


    //handle
    fill(lerpColor(
      color(184, 0, 194),
      color(158, 87, 0),
      0.7));
    noStroke();
    rect(300, 405, 16, 51, 0, 0, 5, 5);

    //grip
    fill(lerpColor(
      color(184, 0, 194),
      color(181, 100, 0),
      0.9));
    stroke(lerpColor(
      color(184, 0, 194),
      color(181, 100, 0),
      0.5));
    strokeWeight(3);

    for (var i = 0; i < 3; i++) {
      pushMatrix();
      translate(300, 389 + i * 14);
      pushMatrix();
      scale(0.65, 0.40);
      translate(-300, -405);
      pushMatrix();
      translate(0, -10);
      beginShape();
      vertex(288, 400);
      vertex(288, 410);
      vertex(312, 430);
      vertex(312, 420);
      endShape(CLOSE);
      popMatrix();

      pushMatrix();
      translate(300, -10);
      scale(-1, 1);
      pushMatrix();
      translate(-300, 0);
      beginShape();
      vertex(288, 400);
      vertex(288, 410);
      vertex(312, 430);
      vertex(312, 420);
      endShape(CLOSE);
      popMatrix();
      popMatrix();
      popMatrix();
      popMatrix();
    }
    popMatrix();
    popMatrix(); //no matrices were abused in the making of this sword
    return get();
  },

  spear: function() {
    background(0, 0, 0, 0);
    pushMatrix();
    translate(141, 248);
    rotate(0);
    rectMode(CORNER);

    noStroke();
    fill(102, 61, 0);
    rect(-5, -44, 10, 187, 3);

    fill(87, 51, 0);
    rect(0, -44, 5, 187, 12);

    fill(199, 199, 199);
    beginShape();
    vertex(-5, -40);
    vertex(-10, -86);
    vertex(0, -101);
    vertex(0, -40);
    endShape();

    fill(179, 179, 179);
    beginShape();
    vertex(5, -40);
    vertex(11, -86);
    vertex(0, -101);
    vertex(0, -40);
    endShape();

    fill(255, 187, 0);
    rect(-7, -42, 14, 6);

    fill(214, 158, 3);
    rect(0, -42, 7, 6);

    popMatrix();

    return get();
  },

  spear_diamond: function() {
    background(0, 0, 0, 0);

    pushMatrix();
    translate(-50, 20);
    scale(0.7);
    rectMode(CORNER);
    //handle
    noStroke();
    fill(105, 28, 0);
    rectMode(CENTER);
    rect(300, 382, 13, 200, 5);

    //grip
    for (var i = 0; i < 5; i++) {
      var mult = 15;
      fill(184, 131, 39);
      quad(307, 350 + i * mult, 307, 360 + i * mult, 294, 340 + i * mult, 294, 330 + i * mult);
    }


    //circle
    noFill();
    stroke(107, 220, 255);
    strokeWeight(5);
    ellipse(300, 270, 30, 30);


    //The tip
    pushMatrix();
    translate(300, 0);
    scale(0.8, 1);
    pushMatrix();
    translate(-300, 0);
    fill(215);
    noStroke();
    beginShape(); //right
    vertex(300, 200);
    vertex(330, 270);
    vertex(300, 260);
    endShape();

    fill(230);
    beginShape(); //left
    vertex(300, 260);
    vertex(270, 270);
    vertex(276, 255);
    vertex(286, 241);
    vertex(280, 245);
    vertex(291, 225);
    vertex(285, 230);
    vertex(300, 200);
    endShape();
    popMatrix();
    popMatrix();


    //jade
    fill(107, 220, 255);
    beginShape();
    vertex(300, 450);
    vertex(312, 470);
    vertex(300, 505);
    vertex(288, 470);
    endShape();
    popMatrix();
    rectMode(CORNER);
    return get();
  },

  bow_diamond: function() {
    background(0, 0, 0, 0);
    //string
    stroke(224, 224, 224);
    strokeWeight(2);
    line(255, 288, 369, 288);

    //main bow
    fill(179, 49, 29);
    noStroke();
    beginShape();
    vertex(250, 290);
    bezierVertex(280, 270, 300, 270, 300, 275);
    vertex(325, 275);
    bezierVertex(335, 268, 360, 280, 375, 290);
    vertex(335, 280);
    vertex(290, 280);
    vertex(250, 290);
    endShape();

    //grip
    for (var i = 0; i < 4; i++) {
      fill(255, 190, 125);
      pushMatrix();
      translate(299 + i * 6, 275);
      quad(5, 0, 8, 0, 3, 5, 0, 5);
      popMatrix();
    }

    //diamond thingys
    noFill();
    stroke(0, 238, 255);
    strokeWeight(2);
    arc(285, 273, 10, 10, 7, 148);
    arc(340, 273, 10, 10, 34, 170);
    return get();
  },

  bull: function() {
    background(0, 0, 0, 0);
    pushMatrix();
    strokeWeight(3);
    translate(50, 50);
    // Body
    fill(158, 96, 54);
    ellipse(0, 13, 71, 100);
    // Head
    fill(128, 79, 55);
    ellipse(0, 50, 50, 50);
    // Horns
    fill(255, 220, 168);
    beginShape();
    vertex(-15, 30);
    bezierVertex(-50, 40, -50, 48, -7, 40);
    endShape();
    beginShape();
    vertex(15, 30);
    bezierVertex(50, 40, 50, 48, 7, 40);
    endShape();
    noStroke();
    fill(125, 72, 48);
    ellipse(0, 33, 16, 10);
    // Face
    noStroke();
    fill(0, 0, 0);
    ellipse(-15, 55, 10, 10);
    fill(0, 0, 0);
    ellipse(15, 55, 10, 10);
    fill(255, 130, 147);
    ellipse(-13, 57, 3, 3);
    ellipse(17, 57, 3, 3);
    stroke(10, 10, 10);
    strokeWeight(4);

    fill(140, 140, 140);
    ellipse(0, 68, 30, 15);

    stroke(222, 185, 0);
    strokeWeight(4);
    noFill();
    arc(0, 69, 10, 5, 0, 180);
    stroke(10, 10, 10);
    strokeWeight(4);
    popMatrix();

    return get();
  },

  med: function() {
    background(0, 0, 0, 0);
    pushMatrix();
    translate(40, 40);
    scale(4);

    stroke(0, 0, 0);
    strokeWeight(3);

    fill(232, 232, 232);
    rect(0, 0, 50, 25, 3);

    noStroke();

    fill(255, 255, 255);
    rect(2.5, 2.5, 45, 20, 3);

    fill(255, 0, 64);
    rect(16, 1.5, 15, 22);

    textFont(createFont("sans-serif Bold"), 20);
    textAlign(CENTER, CENTER);
    fill(255);
    text("+", 23.5, 13);
    popMatrix();

    return get();
  },

  bow: function() {
    background(0, 0, 0, 0);
    pushMatrix();
    translate(309, 280);
    rotate(0); // this is just a placeholder
    scale(1.1); // Tamper with this
    // Wood
    noFill();
    stroke(100, 50, 25);
    strokeWeight(5);
    arc(0, 0, 80, 30, 180, 360);
    // String
    noFill();
    stroke(0);
    strokeWeight(4);
    line(-40, 0, 0, 20);
    line(40, 0, 0, 20);
    // Crystals
    crystal(-42.5, 0, 1, -45, color(145, 71, 14));
    crystal(42.5, 0, 1, 45, color(145, 71, 14));
    crystal(0, -15, 1.1, 0, color(255, 200, 0));
    popMatrix();
    return get();
  },

  arrow: function() {
    background(0, 0, 0, 0);

    pushMatrix();
    translate(-499, -230);
    //feathers
    fill(240);
    noStroke();
    pushMatrix();
    translate(0, 20);
    quad(491, 290, 498, 280, 498, 300, 491, 310);
    popMatrix();

    pushMatrix();
    translate(500, 20);
    scale(-1, 1);
    pushMatrix();
    translate(-500, 0);
    quad(491, 290, 498, 280, 498, 300, 491, 310);
    popMatrix();
    popMatrix();


    //stick thingy that connects tail and tip
    stroke(181, 77, 63);
    strokeWeight(4);
    line(500, 240, 500, 315);

    //The tip salvaged from spear
    pushMatrix();
    translate(500, 240);
    scale(0.3, 0.4);
    pushMatrix();
    translate(-300, -240);
    fill(215);
    noStroke();
    beginShape(); //right
    vertex(300, 200);
    vertex(330, 270);
    vertex(300, 260);
    endShape();

    fill(230);
    beginShape(); //left
    vertex(300, 260);
    vertex(270, 270);
    vertex(276, 255);
    vertex(286, 241);
    vertex(280, 245);
    vertex(291, 225);
    vertex(285, 230);
    vertex(300, 200);
    endShape();
    popMatrix();
    popMatrix();
    popMatrix();
    return get();
  },
};

/* Load image in images array */
var loadImages = function() {
  if (load < Object.keys(images).length) {
    images[Object.keys(images)[load]] = images[Object.keys(images)[load]]();
    load++;
  } else {
    _loaded = false;
  }
};

/**
    Taken from https://www.khanacademy.org/computer-programming/physics-the-speedbump/6480424991670272, created originally by LP@Quatro11
**/
var Cursor = (function() {
  Cursor = function(x, y, s, ss) {
    this.x = x;
    this.y = y;
    this.s = s;
    this.ss = ss;
  };
  Cursor.prototype = {
    display: function() {
      fill(194, 163, 170, 150);
      ellipse(this.x, this.y, this.s, this.s);
    },
    update: function() {
      this.s -= this.ss;
    },
    go: function() {
      this.display();
      this.update();
    }
  };

  return Cursor;
})();
var _cursor = [];
var displayCursor = function() {
  for (var e in _cursor) {
    _cursor[e].go();

    if (_cursor.length > 100) {
      _cursor.splice(e, 2);
    }
  }
};

/** Introduction Animation **/
var Intro = (function() {
  Intro = function(data) {
    this.c = data.c;
    this.s = data.speed;
    this.ny2 = height + 30;
    this.ny = -30;
    this.change = false;
    this.d = true;
    this.mainOpacity = 255;
  };
  Intro.prototype = {
    display: function() {
      switch (this.d) {
        case true:
          background(0, 0, 0, constrain(this.mainOpacity, 0, 255));

          textAlign(CENTER, CENTER);
          textFont(createFont(fonts[2], 50));
          fill(this.c, constrain(this.mainOpacity, 0, 255));
          text('Team Aviconazul', width / 2, this.ny);

          textFont(createFont(fonts[2] + ' Bold Italic', 40));
          fill(this.c, constrain(this.mainOpacity, 0, 100));
          text('P r e s e n t s  . . .', width / 2, this.ny2);
          break;
        case false:

          break;
      }
    },
    update: function() {
      this.ny = lerp(this.ny, height / 2, this.s);
      this.ny2 = lerp(this.ny2, height / 2, this.s / 3);

      if (this.ny2 <= (height / 2) + 2) {
        this.mainOpacity = lerp(this.mainOpacity, 0, 0.1);
      }
      if (this.mainOpacity <= 1) {
        this.d = false;
        scene = "menu";
      }
      if (this.ny >= (height / 2) - 1) {
        this.change = true;
      }
      if (this.change) {
        this.ny = lerp(this.ny, (height / 2) - 80, this.s);
      }
    },
    run: function() {
      this.display();
      this.update();
    },
  };

  return Intro;
})();
var intro = new Intro({
  c: color(110, 180, 255),
  speed: 0.1 / 2
});

/** Basic Transition - @LS **/
var Transition = (function() {
  Transition = function() {
    this.t = 0;
    this.c = 255;
  };
  Transition.prototype = {
    run: function() {

      fill(0, 0, 0, this.c);
      rect(0, 0, width, height);

      if (this.t === 1) {
        scene = ds;
      }
      if (this.t < 20) {
        this.c -= 10;
      }
      if (this.t > 20) {
        this.c = 255;
        this.t = 0;
        tr = false;
        ds = "";
      }
      this.t++;
    },
  };
  return Transition;
})();
var _t = new Transition();

/** Notif Function by @HollyRebbeck **/
var notif = function(head, message, life) {
  this.head = head;
  this.message = message;
  this.opacity = 222;
  this.x = -300;
  this.time = 0;
  this.life = life;
  this.draw = function() {
    pushStyle();
    noStroke();
    this.x = lerp(this.x, 20, 0.1);
    pushMatrix();
    textAlign(LEFT, TOP);
    translate(this.x, 20);
    fill(122, 49, 6, this.opacity);
    rect(0, 0, 250, 120);
    fill(255, 255, 255, this.opacity);
    textFont(createFont(fonts[1]));
    textSize(20);
    text(this.head, 8, 15);
    textFont(createFont(fonts[4]));
    textSize(15);
    text(this.message, 8, 50);
    popMatrix();
    if (this.time >= this.life) {
      this.opacity -= 5;
    }
    this.time++;
    popStyle();
  };
};

/** Settings by @TDJ **/
var r1 = 0;
var settings = function(x, y, r, sz) {
  pushStyle();
  rectMode(CORNER);
  noFill();
  strokeWeight(10);
  stroke(56, 56, 56);
  if (mouseX > x - sz && mouseX < x + sz && mouseY > y - sz && mouseY < y + sz) {
    r1 = lerp(r, 60, 0.1);

    if (click) {
      settingsBoxOpen = true;
    }
  } else {
    r1 = lerp(r, 0, 0.1);
  }

  ellipse(x, y, 30, 30);

  for (var i = 0; i <= 360; i += 60) {
    pushMatrix();
    translate(x, y);
    rotate(i + r);

    noStroke();
    fill(56, 56, 56);
    rect(0, 0 - sz + 2, 10, 10, 0);
    popMatrix();
  }
  popStyle();
};

/** Player Weapon Inventory - @LS **/
var inv = {
  slots: ["fists", "sword", "bow", "spear", "shield", "med"],
  index: 0,

  use: function(i) {
    this.index = i;
  },

  upgrade_tier: function(tier) {
    switch (tier) {
      case 0:
        this.slots = ["fists", "sword", "bow", "spear", "shield", "med"];
        break;

      case 1:
        this.slots = ["fists", "sword_gold", "bow_gold", "spear_gold", "shield_gold", "med"];
        break;

      case 2:
        this.slots = ["fists", "sword_diamond", "bow_diamond", "spear_diamond", "shield_diamond", "med"];
        break;
    }
  },
};

/** Button Prototype - @LS **/
var Button = (function() {
  Button = function(d) {
    this.x = d.x;
    this.y = d.y;
    this.type = d.type;
    this.c = color(0);
    this.w = d.w;
    this.h = d.h;
    this.oc = d.oc;
    this.txt = d.txt;
    this.s = 1;
    this.r = 0;
  };

  Button.prototype = {
    display: function() {
      pushMatrix();
      pushStyle();
      translate(this.x, this.y);
      scale(this.s);
      rotate(this.r);
      rectMode(CORNER);
      switch (this.type) {
        case "menu-rect":
          rectMode(CENTER);
          fill(this.c);
          rect(0, 0, this.w, this.h);

          textFont(createFont(fonts[1]), 20);
          fill(255, 255, 255);
          text(this.txt, 0, 0);

          if (mouseX > this.x - this.w / 2 && mouseX < this.x + this.w / 2 && mouseY > this.y - this.h / 2 && mouseY < this.y + this.h / 2) {
            this.c = color(0xffB71C1C);
            this.s += (1.1 - this.s) / 4;
            this.r += (-3 - this.r) / 9;

            if (scene === "play") {
              cursor("POINTER");
            }

            if (click) {
              this.oc();
              tr = true;
              ds = scene;
            } else {
              tr = false;
              ds = "";
            }
          } else {
            this.c = color(0xffD50000);
            this.s += (1 - this.s) / 3;
            this.r += (0 - this.r) / 6;
          }
          break;

        case "circle":
          fill(this.c);
          ellipse(0, 0, this.w, this.h);

          textFont(createFont(fonts[0]), 20);
          fill(0, 0, 0);
          _text(this.txt, 0, 0, 1, 1.2, false);
          pushStyle();
          rectMode(CENTER);
          scale(0.4);
          rect(-15, 20, 20, 20);
          rect(0, 1, 50, 25);
          rect(15, 20, 20, 20);
          triangle(-35, -10, 35, -10, 0, -30);
          popStyle();

          if (dist(this.x, this.y, mouseX, mouseY) <= this.h / 2) {
            this.c = color(0xffB71C1C);
            if (scene === "play") {
              cursor("POINTER");
            }
            this.s += (1.15 - this.s) / 4;
            this.r += (-30 - this.r) / 9;
            if (click) {
              this.oc();
              tr = true;
              ds = scene;
            } else {
              tr = false;
              ds = "";
            }
          } else {
            this.s += (1 - this.s) / 4;
            this.r += (0 - this.r) / 9;
            this.c = color(0xffB71C1C);
          }
          break;

        case "transparent":
          textFont(createFont(fonts[1]), 30);
          fill(0, 0, 0);
          text(this.txt, 0, 0);

          if (dist(this.x, this.y, mouseX, mouseY) <= 30) {
            cursor("POINTER");
            if (click) {
              this.oc();
            }
          } else {

          }
          break;
      }

      popStyle();
      popMatrix();
    },

    run: function() {
      this.display();
    },
  };
  return Button;
})();

/** Game Buttons **/
//{
var _playBtn = new Button({
  x: 300,
  y: 329,
  type: "menu-rect",
  w: 100,
  h: 200,
  txt: "PLAY",
  oc: function() {
    scene = "play";
  },
});

var _howBtn = new Button({
  x: 150,
  y: 339,
  type: "menu-rect",
  w: 100,
  h: 200,
  txt: "HOW",
  oc: function() {
    scene = "how";
  },
});

var _aboutBtn = new Button({
  x: 450,
  y: 339,
  type: "menu-rect",
  w: 100,
  h: 200,
  txt: "ABOUT",
  oc: function() {
    scene = "about";
  },
});

var closeSettingsBtn = new Button({
  x: width - 100,
  y: 190,
  type: "transparent",
  txt: "x",
  oc: function() {
    settingsBoxOpen = false;
  },
});

//}

/** Weapon Generator - @LS **/
var Weapon = (function() {
  Weapon = function(data) {
    this.x = data.x;
    this.y = data.y;
    this.what = data.what;

  };
  Weapon.prototype = {
    display: function(what) {
      pushMatrix();
      translate(this.x, this.y);
      rotate(-90);

      switch (this.what) {
        case "fists":
          /*ree*/
          break;

        case "sword":
          image(images.sword, -124, -167, 400, 350);
          break;
        case "sword_diamond":
          image(images.sword_diamond, -210, -199, 400, 350);
          break;

        case "spear":
          rectMode(CORNER);
          image(images.spear, -121, -201, 400, 360);
          break;
        case "spear_diamond":
          image(images.spear_diamond, -132, -210, 400, 410);
          break;

        case "bow_diamond":
          rotate(-90);
          image(images.bow_diamond, -205, -219, 400, 400);
          break;

        case "bow":
          rotate(-90);
          image(images.bow, -205, -219, 400, 400);
          break;

        case "shield":
          rotate(90);
          for (var i = 0; i < 10; i++) {
            fill(76, 255, 48, 5);
            ellipse(0, 0, 120 + i*5, 120 + i* 5);
            ellipse(0, 0, 75 + sin(frameCount * 1) * 5, 75 + sin(frameCount * 1) * 5);
          }
          break;

        case "med":
          rotate(90);
          image(images.med, -31, 11 + sin(frameCount * 3) * 1, 133, 120);
          fill(255, 63, 46, 15);
          ellipse(0, 0, 120 + sin(frameCount * 1) * 5, 120 + sin(frameCount * 1) * 5);
          ellipse(0, 0, 75 + sin(frameCount * 1) * 5, 75 + sin(frameCount * 1) * 5);
          break;

        case "mace":
          image(images.mace, -90, -160, 200, 310);
          break;
      }

      popMatrix();
    },

    run: function() {},
  };

  return Weapon;
})();

var playerWeapon = new Weapon({
  x: 0,
  y: 0,
  what: "sword",
});

var enemyWeapon = new Weapon({
  x: 0,
  y: 0,
  what: "sword",
});

/** Arrow Prototype by @AgentX **/
var Arrow = (function() {
  Arrow = function(d) {
    this.x = d.x;
    this.y = d.y;
    this.sx = d.x;
    this.sy = d.y; //spawn coords

    this.type = d.type; //good or bad guy arrow
    this.range = d.range;
    this.size = d.size;
    this.angle = d.angle;
    this.damage = d.damage;

    this.speed = 14;
    this.dead = false;

    this.gr = d.gr;
  };
  Arrow.prototype = {
    display: function() {
      pushMatrix();
      translate(this.x, this.y);

      //fill(0);
      //ellipse(0, 0, 30, 30);

      switch (this.gr) {
        case "arrow":
          rotate(180 + this.angle);
          image(images.arrow, 0, -70, 600, 600);
          break;
        case "fireball":
          this.speed = 3;
          rotate(180 + this.angle);
          for (var i = 0; i < 10; i++) {
            noStroke();
            fill(148, 2, 148, 30);
            ellipse(30, 0, 30 + i * 2, 30 + i * 2);
          }
          break;
      }
      popMatrix();
    },

    mech: function() {
      this.x += this.speed * sin(this.angle + 180);
      this.y -= this.speed * cos(this.angle + 180);

      if (dist(this.sx, this.sy, this.x, this.y) > this.range) {
        this.dead = true;
      }
    },



    collide: function(t, b) {
      if (dist(this.x, this.y, t.x, t.y) <= b) {
        doSound(sounds.arrowHitSound);
        return true;
      }
      return false;
    },

    run: function() {
      this.display();
      this.mech();
    },
  };
  return Arrow;
})();

/** Player Prototype - @LS, @AgentX **/
var Player = (function() {
  Player = function(data) {
    this.x = data.x;
    this.y = data.y;
    this.rad = 50;
    this.angle = 0;

    this.health = 100;

    this.xv = 0;
    this.yv = 0;
    this.speed = data.speed;

    this.leftPunch = 0;
    this.rightPunch = 0;
    this.punchTimer = 0;
    this.punchHand = "left";

    this.swing = 0; //for sword swing
    this.lockBack = false; //if sword is going back

    this.tier = 0;

    this.weapon = "spear";
    this.weaponRange = 100;
    this.weaponType = "attack";
    this.damage = 5;

    this.buff = 0;

    this.reload = 0;
    this.reloadTime = 300;

    this.name = data.name;

    this.xp = 0;
    this.xpToUpgrade = (level + 1) * 1000;
    this.xplevel = 1;

    this.dead = false;
  };
  Player.prototype = {
    display: function() {
      pushMatrix();
      pushStyle();
      translate(this.x, this.y);
      rotate(this.angle + this.swing);

      playerWeapon.what = this.weapon;
      playerWeapon.x = 0;
      playerWeapon.y = 0;
      playerWeapon.display();

      //stroke(20, 20, 20);
      //strokeWeight(3.5);
      stroke(20, 20, 20);
      strokeWeight(3.5);
      fill(232, 214, 121);
      ellipse(this.rad - 32, (this.rad - 32) + this.leftPunch, 20, 20);
      ellipse(-(this.rad - 32), (this.rad - 32) + this.rightPunch, 20, 20);
      //image(images.player_frame, -24, -24);
      popStyle();
      popMatrix();

      pushMatrix();
      pushStyle();
      translate(this.x, this.y);
      rotate(this.angle + this.swing / 5);

      //body
      stroke(20, 20, 20);
      strokeWeight(3.5);
      fill(232, 214, 121);
      ellipse(0, 0, this.rad, this.rad);

      //eyes
      strokeWeight(2);
      line(10, 15, 10, 5);
      line(-10, 15, -10, 5);


      popStyle();
      popMatrix();
    },

    mech: function() {
      if (devm) {
        this.health = constrain(this.health, 100, 100);
      } else {

        this.health = constrain(this.health, 0, 100);
      }
      if (!this.dead) {

        this.angle = atan2(mouseY - 300, mouseX - 300) - 180 / 2;

        /** move player **/
        if (keys[UP] || keys[87]) {
          this.yv -= this.speed;
        }
        if (keys[DOWN] || keys[83]) {
          this.yv += this.speed;
        }
        if (keys[LEFT] || keys[65]) {
          this.xv -= this.speed;
        }
        if (keys[RIGHT] || keys[68]) {
          this.xv += this.speed;
        }

        //    doSound(sounds.walkSound);

        // little accel.
        this.yv *= 0.7;
        this.xv *= 0.7;
        this.y += this.yv;
        this.x += this.xv;


        /** switch inventory **/
        if (keys[49]) {
          inv.index = 0;
        }
        if (keys[50]) {
          inv.index = 1;
        }
        if (keys[51]) {
          inv.index = 2;
        }
        if (keys[52]) {
          inv.index = 3;
        }
        if (keys[53]) {
          inv.index = 4;
        }
        if (keys[54]) {
          inv.index = 5;
        }

        this.weapon = inv.slots[inv.index];


        // weapon stats: reloadTime, damage, range, type, speed, etc.
        switch (this.weapon) {

          case "fists":
            if (mouseIsPressed) {
              /*if (this.punchTimer === 0) {
                  this.leftPunch = 0;
                  this.rightPunch = 0;
                  
                  this.punchTimer += 5;
              }*/
              this.punchTimer += 5;
              if (this.punchHand === "left" && this.punchTimer >= 60) {
                this.rightPunch = 0;
                this.leftPunch = 10;
                this.punchHand = "right";
                this.punchTimer = 0;
              } else if (this.punchHand === "right" && this.punchTimer >= 60) {
                this.leftPunch = 0;
                this.rightPunch = 10;
                this.punchHand = "left";
                this.punchTimer = 0;
              }
            } else {
              this.leftPunch = 0;
              this.rightPunch = 0;
            }

            this.reloadTime = 100;
            this.reload += 5;
            this.damage = 5;
            this.weaponRange = 100;
            this.weaponType = "attack";

            this.speed = 2;
            break;

          case "sword":
            this.reloadTime = 300;
            this.reload += 5;
            this.damage = 15;
            this.weaponRange = 100;
            this.weaponType = "attack";

            this.speed = 1.7;
            break;

          case "sword_diamond":
            this.reloadTime = 200;
            this.reload += 5;
            this.damage = 25;
            this.weaponRange = 100;
            this.weaponType = "attack";

            this.speed = 1.7;
            break;

          case "spear":
            this.reloadTime = 1000;
            this.reload += 5;
            this.damage = 30;
            this.weaponRange = 150;
            this.weaponType = "attack";

            this.speed = 1;
            break;

          case "spear_diamond":
            this.reloadTime = 300;
            this.reload += 5;
            this.damage = 35;
            this.weaponRange = 200;
            this.weaponType = "attack";

            this.speed = 1.5;
            break;

          case "bow":
            this.reloadTime = 300;
            this.reload += 5;
            this.damage = 10;
            this.weaponRange = 0;
            this.weaponType = "attack";

            this.speed = 1;
            break;

          case "bow_diamond":
            this.reloadTime = 100;
            this.reload += 5;
            this.damage = 10;
            this.weaponRange = 0;
            this.weaponType = "attack";

            this.speed = 1;
            break;

          case "shield":
            this.weaponType = "defence";

            this.speed = 1;
            break;

          case "med":
            if (this.health > 10) {
              this.health += 0.1;
            }
            this.speed = 0;
            this.reloadTime = 0;
            this.reload += 0;
            this.damage = 0;
            break;
        }

        if (this.weapon !== "fists") {
          this.leftPunch = 0;
          this.rightPunch = 0;
        }

        // attack, enemy damage & reload
        if (mouseIsPressed && this.weaponType === "attack") {
          if (this.weapon !== "fists" && this.weapon !== "med" && !this.weapon.includes("bow")) {


            if (!this.lockBack && this.swing > -90) {
              this.swing -= 15;
              doSound(sounds.swingSound);

              //println(sounds.on);

            } else {
              this.lockBack = true;
            }

            if (this.lockBack && this.swing < 90) {
              this.swing += 5;
            } else {
              this.lockBack = false;
            }
          } else {
            this.swing = 0;
          }

          if (dist(this.x, this.y, enemies[level].x, enemies[level].y) <= this.weaponRange || this.weapon.includes("bow")) {
            if (this.reload >= this.reloadTime) {
              //shoot arrows
              if (this.weapon === "bow_diamond" || this.weapon === "bow") {
                doSound(sounds.arrowSound);
                arrows.push(new Arrow({
                  x: this.x,
                  y: this.y,
                  size: 30,
                  range: 300,
                  angle: this.angle,
                  type: "good",
                  damage: this.damage,
                  gr: "arrow",
                }));
              } else {
                doSound(sounds.damageSound);
                enemies[level].health -= this.damage;
              }
              this.reload = 0;
            } else {
              this.reload += 5;
            }
          }
        } else {

          if (this.weapon !== "fists" && this.weapon !== "med" && this.weapon !== "bow" && this.weapon !== "bow_gold" && this.weapon !== "bow_diamond" && this.weapon !== "shield") {
            //this.reload = 0;
            if (this.swing > 0) {
              this.swing -= 5;
            } else {
              this.swing += 5;
            }
            if (Math.abs(this.swing) < 6) {
              this.swing = 0;
            }
          } else {
            this.swing = 0;
          }
        }

        if (this.health <= 0) {
          this.dead = true;
        }
      } else {
        this.dead = true;
      }

      // Collisions to make sure player doesn't go outside
      // of the map (basically an inverted circle to circle
      // collision)
      if (dist(this.x, this.y, 1000, 1000) - (1620 / 2) + (this.rad / 2) >= 0) {
        var out = dist(this.x, this.y, 1000, 1000) - (1620 / 2) + (this.rad / 2); //distance the player is out of the map
        var pushTowards = -atan2(1000 - this.x, 1000 - this.y); //angle to push the player towards

        this.x = this.x - sin(pushTowards) * out;
        this.y = this.y - (-cos(pushTowards)) * out;
      }

      //println(this.weapon + this.damage);

      inv.upgrade_tier(this.tier);
    },

    run: function() {
      this.display();
      this.mech();
    },
  };

  return Player;
})();

var player = new Player({
  x: 1700,
  y: 1000,
  speed: 1.7,
  name: "Player",
});

var winNotif = new notif("First Blood", "Defeat your first enemy!!", 300);
var upgrade = new notif("Upgrade", "Tier upgraded to Saphire Status", 300);
var wnnr = new notif("Defeat Arbes", "+3500 XP", 300);

var welcome = new notif("Welcome to ARENA", "The top-down gladiator\nfighting simulation created by\nTeam Aviconazul.", 150);

/** Enemy Prototype - @LS, @AgentX **/
var AI = (function() {
  AI = function(data) {
    this.x = data.x;
    this.y = data.y;
    this.rad = 50;
    this.leftPunch = 0;
    this.rightPunch = 0;

    this.angle = 0;
    this.mAngle = 0;
    this.mTime = 0;

    this.followPlayer = !false;
    this.attack = false;
    this.reload = 0;

    this.weapon = "sword";
    this.weaponRange = 100;
    this.weaponDamage = 5;
    this.reloadTime = 300;
    this.speed = 2;

    this.swing = 0; //for sword swing
    this.lockBack = false; //if sword is going back

    this.health = data.h;
    this.maxHealth = this.health;
    this.dead = false;

    this.name = data.name;

    this.who = data.who;

    this.build = true; //Define variables in this.mech()

  };


  AI.prototype = {
    display: function() {
      pushMatrix();
      pushStyle();
      translate(this.x, this.y);

      rotate(this.angle + this.swing);

      enemyWeapon.what = this.weapon;
      enemyWeapon.x = 0;
      enemyWeapon.y = 0;
      enemyWeapon.display();

      switch (this.who) {
        case "human_1":
          pushStyle();
          stroke(0, 0, 0);
          strokeWeight(3.5);
          fill(247, 230, 143);
          ellipse(this.rad - 32, (this.rad - 32) + this.leftPunch, 20, 20);
          ellipse(-(this.rad - 32), (this.rad - 32) + this.rightPunch, 20, 20);
          ellipse(0, 0, this.rad, this.rad);
          popStyle();

          fill(0, 0, 0, 25);
          ellipse(0, 0, this.rad / 2, this.rad);

          //eyes
          strokeWeight(2);
          stroke(56, 56, 56);
          line(10, 15, 10, 5);
          line(-10, 15, -10, 5);

          line(1, 15, 5, -5);
          line(-1, 15, -5, -5);
          break;

        case "human_3":
          pushStyle();
          stroke(38, 38, 38);
          strokeWeight(3.5);
          fill(179, 162, 52);
          ellipse(this.rad - 32, (this.rad - 32) + this.leftPunch, 20, 20);
          ellipse(-(this.rad - 32), (this.rad - 32) + this.rightPunch, 20, 20);
          ellipse(0, 0, this.rad, this.rad);
          popStyle();

          //eyes
          //strokeWeight(2);
          //stroke(255, 0, 0);
          //line(10, 15, 10, 5);
          //line(-10, 15, -10, 5);
          break;

        case "human_4":
          pushMatrix();
          translate(0, 0);

          scale(1);

          stroke(0);
          strokeWeight(2);

          fill(76, 87, 67);
          ellipse(-15, 15, 20, 20);
          ellipse(15, 15, 20, 20);
          ellipse(0, 0, 50, 50);

          fill(255, 38, 0);
          ellipse(-12, 15, 5, 5);
          ellipse(12, 15, 5, 5);

          fill(255, 82, 51, 150);
          //ellipse(0, 10, 10, 30);

          fill(0, 0, 0);
          arc(0, 10, 50, 70, 170, 370);
          popMatrix();
          break;

        case "bull":
          pushStyle();
          noStroke();
          image(images.bull, -50, -50);
          popStyle();
          break;

        case "archer":
          pushStyle();
          stroke(59, 59, 59);
          strokeWeight(3.5);
          stroke(66, 66, 66);
          fill(247, 230, 143);
          ellipse(this.rad - 32, (this.rad - 32) + this.leftPunch, 20, 20);
          ellipse(-(this.rad - 32), (this.rad - 32) + this.rightPunch, 20, 20);
          ellipse(0, 0, this.rad, this.rad);

          fill(232, 79, 33);
          ellipse(0, -10, 30, 40);
          popStyle();
          break;

        case "mini-boss":
          pushMatrix();
          translate(0, 0);
          scale(1);

          stroke(0);
          strokeWeight(4);

          fill(48, 25, 6);
          arc(16, -34, 10, 40, 0, 242);
          arc(-16, -34, 10, 40, 0, 242);

          fill(20, 20, 20);
          ellipse(-20, 17, 20, 20 * 1.2);
          ellipse(20, 17, 20, 20 * 1.2);

          fill(0, 0, 0);
          ellipse(0, 0, 50, 50);


          stroke(0, 0, 0);
          fill(255, 38, 0);
          arc(-10, 0, 10, 20, 0, 180);
          arc(10, 0, 10, 20, 0, 180);
          stroke(255, 60, 0);

          fill(128, 41, 0);
          //arc(0, -4, 10, 20, 0, 180);


          popMatrix();
          break;

        case "big-boss":
          pushMatrix();
          translate(0, 0);

          scale(1);

          stroke(0, 0, 0);
          strokeWeight(3);

          fill(0, 0, 0);
          rect(-62, 15, 90, 10, 5);

          fill(166, 8, 5);
          ellipse(-15, 18, 20, 20);
          ellipse(15, 18, 20, 20);
          ellipse(0, 0, 50, 50);

          ellipse(0, -15, 20, 20);



          fill(255, 0, 0);
          ellipse(-7, 12, 1, 10);
          ellipse(7, 12, 1, 10);

          for (var i = 0; i < 10; i++) {
            noStroke();
            fill(148, 2, 148, 30);
            ellipse(-55, 20, 30 + i * 2, 30 + i * 2);
          }
          popMatrix();
          break;

        default:
          pushStyle();
          stroke(59, 59, 59);
          strokeWeight(3.5);
          stroke(66, 66, 66);
          fill(247, 230, 143);
          ellipse(this.rad - 32, (this.rad - 32) + this.leftPunch, 20, 20);
          ellipse(-(this.rad - 32), (this.rad - 32) + this.rightPunch, 20, 20);
          ellipse(0, 0, this.rad, this.rad);
          popStyle();
          break;
      }
      popStyle();
      popMatrix();
    },
    mech: function() {
      this.health = constrain(this.health, 0, this.maxHealth);

      this.angle = -atan2((-cam.x + 300) - this.x, (-cam.y + 300) - this.y);

      if (this.build) {
        switch (this.who) {
          case "human_1":
            this.weapon = "sword";
            this.weaponRange = 100;
            this.weaponDamage = 15;
            this.reloadTime = 250;
            this.speed = 2;
            break;

          case "human_2":
            this.weapon = "spear";
            this.weaponRange = 150;
            this.weaponDamage = 30;
            this.reloadTime = 1000;
            this.speed = 1;
            break;

          case "human_3":
            this.weapon = "mace";
            this.weaponRange = 120;
            this.weaponDamage = 35;
            this.reloadTime = 500;
            this.speed = 2;
            break;

          case "human_4":
            this.weapon = "mace";
            this.weaponRange = 120;
            this.weaponDamage = 40;
            this.reloadTime = 200;
            this.speed = 2.5;
            break;

          case "human_5":
            this.weapon = "spear";
            this.weaponRange = 150;
            this.weaponDamage = 30;
            this.reloadTime = 250;
            this.speed = 2;
            break;

          case "human_ss":
            this.weapon = "sword_diamond";
            this.weaponRange = 120;
            this.weaponDamage = 30;
            this.reloadTime = 200;
            this.speed = 2;
            break;

          case "archer":
            this.weapon = "bow";
            this.weaponRange = 300;
            this.weaponDamage = 30;
            this.reloadTime = 500;
            this.speed = 2;
            break;

          case "bull":
            this.weapon = "";
            this.weaponRange = 100;
            this.weaponDamage = 10;
            this.reloadTime = 100;
            this.speed = 3;
            break;

          case "mini-boss":
            this.weapon = "spear_diamond";
            this.weaponRange = 160;
            this.weaponDamage = 5;
            this.reloadTime = 50;
            this.speed = 2.5;
            break;

          case "big-boss":
            this.weapon = "bow";
            this.weaponRange = 300;
            this.weaponDamage = 1;
            this.reloadTime = 50;
            this.speed = 2;
            break;

        }

        this.build = false;
      }

      if (player.dead) {
        this.followPlayer = false;
      } else {
        this.followPlayer = true;
      }

      if (this.followPlayer === true) {
        if (((this.weapon === "bow" && !this.attack) || this.weapon !== "bow") && !this.mTime) {
          if (this.x > player.x) {
            this.x -= this.speed;
          }
          if (this.x < player.x) {
            this.x += this.speed;
          }

          if (this.y > player.y) {
            this.y -= this.speed;
          }
          if (this.y < player.y) {
            this.y += this.speed;
          }
        } else {
          if (!this.mTime) {
            this.mTime = random(100) | 0; //Move in dir for time
            this.mAngle = random(360);
          } else {
            //move enemy in random angle
            //only if enemy is archer
            this.mTime -= 1;

            this.x += sin(this.mAngle) * this.speed * 2;
            this.y += cos(this.mAngle) * this.speed * 2;
          }
        }

        if (dist(this.x, this.y, player.x, player.y) <= this.weaponRange) {
          this.attack = true;
        } else {
          this.attack = false;
        }

        if (this.attack === true) {
          this.reload += 5;

          if (this.who !== "bull" && this.who !== "archer") {

            if (!this.lockBack && this.swing > -90) {
              this.swing -= 15;
            } else {
              this.lockBack = true;
            }

            if (this.lockBack && this.swing < 90) {
              this.swing += 5;
            } else {
              this.lockBack = false;
            }
          }

          if (this.reload >= this.reloadTime) {
            if (this.weapon !== "bow") {
              if (player.weaponType !== "defence") {
                player.health -= this.weaponDamage;
              } else {
                player.health -= this.weaponDamage / 5;
              }
            } else if (this.weapon !== "bow" && this.weapon !== "bow_diamond") {
              player.health -= this.weaponDamage;
            } else {
              arrows.push(new Arrow({
                x: this.x,
                y: this.y,
                size: 30,
                range: 300,
                angle: this.angle,
                type: "bad",
                damage: this.weaponDamage,
                gr: "arrow",
              }));
            }

            if (this.who === "big-boss") {
              arrows.push(new Arrow({
                x: this.x,
                y: this.y,
                size: 30,
                range: 700,
                angle: this.angle,
                type: "bad",
                damage: this.weaponDamage,
                gr: "fireball",
              }));
            }

            this.reload = 0;
          }


        } else {

          if (this.who !== "bull" && this.who !== "archer") {
            if (this.swing > 0) {
              this.swing -= 5;
            } else {
              this.swing += 5;
            }
            if (Math.abs(this.swing) < 6) {
              this.swing = 0;
            }
          }
        }

      }

      //collisions to make sure enemy doens't go out of
      //map, imported from player collision
      if (dist(this.x, this.y, 1000, 1000) - (1620 / 2) + (this.rad / 2) >= 0) {
        var out = dist(this.x, this.y, 1000, 1000) - (1620 / 2) + (this.rad / 2); //distance the enemy is out of the map
        var pushTowards = -atan2(1000 - this.x, 1000 - this.y); //angle to push the enemy towards

        this.x = this.x - sin(pushTowards) * out;
        this.y = this.y - (-cos(pushTowards)) * out;
      }

      if (this.health <= 0) {
        this.dead = true;
      }

      if (this.dead === true) {
        if (enemies[level + 1]) {
          level++;
        } else {
          bustedEveryone = true;
        }
      }
    },
    run: function() {
      this.display();
      this.mech();
    },
  };

  return AI;
})();

var props = function(x, y, type, rad) {
  pushMatrix();
  fill(0);
  ellipse(x, y, rad, rad);
  popMatrix();
};

/** ENEMIES **/
//{
var levelOne = new AI({
  x: 300,
  y: 200,
  h: 100,
  name: "Sharp Swordsman",
  who: "human_1",
});

var levelTwo = new AI({
  x: 400,
  y: 600,
  h: 150,
  name: "Slow Spearman",
  who: "human_2"
});

var levelThree = new AI({
  x: 600,
  y: 600,
  h: 150,
  name: "Super Swordsman",
  who: "human_ss"
});

var levelFour = new AI({
  x: 400,
  y: 600,
  h: 50,
  name: "Archer",
  who: "archer"
});

var levelFive = new AI({
  x: 400,
  y: 600,
  h: 150,
  name: "Beefy Bull",
  who: "bull"
});

var levelSix = new AI({
  x: 400,
  y: 600,
  h: 110,
  name: "Spike",
  who: "human_3",
});

var levelSeven = new AI({
  x: 400,
  y: 600,
  h: 110,
  name: "Super Spike",
  who: "human_4",
});

var levelEight = new AI({
  x: 400,
  y: 600,
  h: 300,
  name: "Super Spearman",
  who: "human_5",
});

var levelNine = new AI({
  x: 400,
  y: 600,
  h: 300,
  name: "Arges",
  who: "mini-boss"
});

var levelTen = new AI({
  x: 400,
  y: 600,
  h: 500,
  name: "Lava Lord",
  who: "big-boss"
});

//}

enemies.push(levelOne, levelTwo, levelThree, levelFour, levelFive, levelSix, levelSeven, levelEight, levelNine, levelTen);

var gameStats = function() {
  textAlign(LEFT, LEFT);

  pushMatrix();
  translate(10, 560);
  noStroke();

  fill(0, 0, 0, 150);
  rect(0, 0, 200, 30, 3);
  fill(6, 161, 42);
  rect(0, 0, player.health * 2, 30, 3);


  textFont(createFont(fonts[1]), 20);
  fill(0, 0, 0);
  _text(player.name, 0, -11, 1, 1, true, color(0, 0, 0), color(255), 2);

  textSize(15);
  _text(floor(player.health) + "/100", 10, 21, 1, 1, true, color(0, 80), color(255), 1.4);
  popMatrix();



  pushMatrix();
  translate(width - 208, height - 40);


  fill(0, 0, 0, 150);
  rect(0, 0, 200, 30, 3);
  fill(232, 83, 33);
  rect(0, 0, (200 / enemies[level].maxHealth) * enemies[level].health, 30, 3);


  fill(0, 0, 0);
  textSize(20);
  _text(enemies[level].name, 0, -11, 1, 1, true, color(0), color(255), 2);

  textSize(15);
  _text(ceil(enemies[level].health) + "/" + enemies[level].maxHealth, 10, 21, 1, 1, true, color(0), color(255), 1.2);
  popMatrix();

  /*pushMatrix();
      translate(50, 10);
      
      stroke(23, 23, 23);
      strokeWeight(3);
      
      fill(0, 0, 0, 50);
      rect(0, 0, player.xpToUpgrade/2, 40);
      
      fill(255, 234, 0);
      rect(0, 0, player.xp+90, 40);
      
      noStroke();
  popMatrix();*/

  textAlign(RIGHT, RIGHT);
  textFont(createFont(fonts[1]), 30);
  fill(0, 0, 0);
  text("(" + (inv.index + 1) + ")", width - 10, 65);

  textAlign(CENTER, CENTER);
  textFont(createFont(fonts[1]), 34);
  _text("vs.", width / 2, height - 30, 1, 1, true, color(0), color(255), 1.6);
};

var resetStats = function() {
  player.health = 100;
  player.xp = 0;
  player.tier = 0;
  level = 0;
  bustedEveryone = false;
  player.dead = false;
  player.run();
  enemies[level].run();

  enemies[level].x = 300;
  enemies[level].y = 200;

  inv.index = 0;
  player.x = 1700;
  player.y = 1000;
};

var backBtn = new Button({
  x: width / 2,
  y: height - 100,
  type: "circle",
  w: 100,
  h: 100,
  txt: "<",
  oc: function() {
    scene = "menu";
    resetStats();
  },
});

var replayBtn = new Button({
  x: width / 2,
  y: height - 100,
  type: "circle",
  w: 100,
  h: 100,
  txt: "<",
  oc: function() {
    deaths++;
    scene = "menu";
    resetStats();
  },
});

var yesBtn = new Button({
  x: width - 450,
  y: 270,
  type: "transparent",
  txt: "YES",
  oc: function() {
    settingsBoxOpen = false;
    scene = "menu";
    resetStats();
  },
});

var noBtn = new Button({
  x: width - 450,
  y: 340,
  type: "transparent",
  txt: "NO",
  oc: function() {
    settingsBoxOpen = false;
  },
});

var settingsBox = function(x, y) {
  noStroke();
  fill(0, 0, 0, 200);
  rect(0, 0, width, height);

  pushMatrix();
  pushStyle();
  translate(x, y);
  noStroke();
  fill(255, 255, 255);
  rect(0, 0, 500, 300, 2);


  textFont(createFont(fonts[0]), 40);
  fill(0, 0, 0);
  text("Restart Game?", 175, 40);
  popStyle();
  popMatrix();

  closeSettingsBtn.run();

  yesBtn.run();
  noBtn.run();
};

/** Scenes **/
var play = function() {
  cursor("DEFAULT");
  background(122, 122, 122);

  pushMatrix();
  translate(cam.x, cam.y);

  cam.x = width / 2 - player.x;
  cam.y = height / 2 - player.y;
  
  image(images.colosseum, -7000/2, -7000/2, 7000, 7000);

  image(images.colosseum, 0, 0, 2000, 2000);

  for (var i = 0; i < 30; i++) {
    pushMatrix();
    translate(-50, -50);
    rotate(0 + i * 30);

    fill(255, 255, 255);
    ellipse(0, 0, 300, 300);
    popMatrix();
  }

  //run all arrows
  for (var i = 0; i < arrows.length; i++) {
    var a = arrows[i];

    arrows[i].run();

    if (a.type === "good") {
      if (a.collide(enemies[level], 30)) {
        enemies[level].health -= a.damage;
        arrows[i].dead = true;
      }
    } else {
      if (a.collide(player, 30)) {
        player.health -= a.damage;
        arrows[i].dead = true;
      }
    }

    if (a.dead) {
      arrows.splice(i, 1);
    }
  }

  player.run();

  enemies[level].run();

  popMatrix();

  textFont(createFont(fonts[1]), 15);
  if (player.weapon === "med") {
    _text("Healing...", width / 2, height / 2 + 50, 1, 1, true, color(54, 54, 54), color(255), 1.5);
  } else if (player.weapon === "fists") {
    _text("Punch 'em!", width / 2, height / 2 + 50, 1, 1, true, color(54, 54, 54), color(255), 1.5);
  } else if (player.weaponType === "defence") {
    _text("Shielding...", width / 2, height / 2 + 50, 1, 1, true, color(54, 54, 54), color(255), 1.5);
  } else if (player.reload >= player.reloadTime) {
    _text("Reload Complete", width / 2, height / 2 + 50, 1, 1, true, color(54, 54, 54), color(255), 1.5);
  } else {
    _text("Reloading...", width / 2, height / 2 + 50, 1, 1, true, color(0), color(255), 1.5);
  }

  gameStats();

  settings(50, 50, r1, 25);

  if (settingsBoxOpen && player.dead !== true && bustedEveryone !== true) {
    settingsBox(50, 150);
  }

  if (player.dead === true) {
    cursor("DEFAULT");
    player.speed = 0;
    enemies[level].speed = 0;
    enemies[level].weaponDamage = 0;
    pushMatrix();
    translate(0, 0);

    fill(0, 0, 0, 200);
    rect(0, 0, width, height);

    textFont(createFont(fonts[0]), 60);
    _text("DEFEAT", width / 2, 100, 1, 1, true, color(0), color(255), 4);

    textFont(createFont(fonts[0]), 30);
    text("You did not succeed winning\nyour freedom in the gladiator games.\nLuckily, the emperor was mercifull\nand you are alive. Try again?\nXP: " + player.xp, width / 2, 290);
    popMatrix();

    replayBtn.run();
  }

  if (bustedEveryone) {
    cursor("DEFAULT");
    player.speed = 0;
    enemies[level].speed = 0;
    enemies[level].weaponDamage = 0;
    pushMatrix();
    translate(0, 0);

    fill(0, 0, 0, 200);
    rect(0, 0, width, height);

    textFont(createFont(fonts[0]), 60);
    _text("VICTORY", width / 2, 100, 1, 1, true, color(0), color(255), 4);

    textFont(createFont(fonts[0]), 25);
    text("Congratulations young warrior you have\nfought your way through ten battles, \namasing a large number of fans and\nWINNING YOUR WAY TO FREEDOM.\n\nXP: " + player.xp, width / 2, 290);
    popMatrix();

    replayBtn.run();
  }

  switch (level) {
    case 1:
      winNotif.draw();
      break;

    case 3:
      
      upgrade.draw();

      player.tier = 2;
      break;

    case 8:
      wnnr.draw();
      break;
  }
};

var menu = function() {
  background(189, 95, 23);
  pushMatrix();

  strokeWeight(3);
  stroke(255, 255, 255, 30);
  noFill();
  rect(30, 30, width - 60, height - 60);
  rect(20, 20, width - 40, height - 40);
  rect(10, 10, width - 20, height - 20);
  rect(0, 0, width, height);
  noStroke();
  popMatrix();
  textFont(createFont(fonts[1]), 81);
  fill(255);
  text("ARENA.IO", width / 2, 110);
  textFont(createFont(fonts[1]), 30);
  text("PRIMAVERA - AVICONAZUL", width / 2, 170);

  _playBtn.run();
  _howBtn.run();
  _aboutBtn.run();

  if (mouseX < width / 2 + 90 && mouseX > width / 2 - 90 && mouseY < height - 50 && mouseY > height - 100) {
    //cursor("POINTER");
    if (click) {
      sounds.on = !sounds.on;
    }
  }

  text("SOUND: " + (sounds.on ? "ON" : "OFF"), width / 2, height - 70);


};

var how = function() {
  background(189, 95, 23);

  pushMatrix();

  strokeWeight(3);
  stroke(255, 255, 255, 30);
  noFill();
  rect(30, 30, width - 60, height - 60);
  rect(20, 20, width - 40, height - 40);
  rect(10, 10, width - 20, height - 20);
  rect(0, 0, width, height);
  noStroke();
  popMatrix();
  fill(255);
  textFont(createFont(fonts[1]), 81);
  text("How", width / 2, 130);
  textFont(createFont(fonts[0]), 30);
  textAlign(LEFT, LEFT);
  text("WASD or Arrow Keys | move\nLeft Mouse Button | Attack\n[1-6] keys | Inventory\nInventory order:\nfists, sword, bow, spear, shield, med.\nTip: use fists to run faster", width / 12, height / 2.6);
  textAlign(CENTER, CENTER);
  backBtn.run();
};

var about = function() {
  background(189, 95, 23);

  pushMatrix();

  strokeWeight(3);
  stroke(255, 255, 255, 30);
  noFill();
  rect(30, 30, width - 60, height - 60);
  rect(20, 20, width - 40, height - 40);
  rect(10, 10, width - 20, height - 20);
  rect(0, 0, width, height);
  noStroke();
  popMatrix();
  fill(255);
  textFont(createFont(fonts[1]), 81);
  text("About", width / 2, 130);
  textFont(createFont(fonts[0]), 30);
  textAlign(LEFT, LEFT);
  text("This game was created by LeaferStudios, Agent X, Holly Rebbeck, LP, FORBIDDEN001, and TDJ as a collab for the Primavera 2021 Finale. Subpage links are below in the T&T!", width / 12, height / 2.6, 540, 400);
  textAlign(CENTER, CENTER);
  backBtn.run();
};

var thumb = function() {

  background(189, 95, 23);
  for (var i = 0; i < 30; i++) {
    fill(90 + i * 90, 89, 95, 5);
    ellipse(300, 300, 300 + i * 9, 300 + i * 20);

    fill(234, 100 + i * 20, 45, 4);
    ellipse(300, 300, 30 + i * 40, 90 + i * 9);
  }
  pushMatrix();

  strokeWeight(3);
  stroke(255, 255, 255, 30);
  noFill();
  rect(30, 30, width - 60, height - 60);
  rect(20, 20, width - 40, height - 40);
  rect(10, 10, width - 20, height - 20);
  rect(0, 0, width, height);
  noStroke();
  popMatrix();
  textFont(createFont(fonts[1]), 81);
  fill(255);
  text("ARENA.IO", width / 2, height / 2 - 50);
  textFont(createFont(fonts[1]), 30);
  text("PRIMAVERA - AVICONAZUL", width / 2, height / 2 + 50);
};

// keys
keyPressed = function() {
  keys[keyCode] = true;
};

keyReleased = function() {
  keys[keyCode] = false;
};

// draw
var draw = function() {
  try {
    if (!_loaded) {
      loadImages();
    }

    if (scene !== "play") {
      cursor("NONE");
      resetStats();
    } else {
      cursor("DEFAULT");
    }
    textAlign(CENTER, CENTER);
    noStroke();
    background(0, 0, 0);

    if (scene === "play") {
      play();
    } else if (scene === "menu") {
      resetStats();
      menu();
    } else if (scene === "thumb") {
      thumb();
    } else if (scene === "how") {
      how();
    } else if (scene === "about") {
      about();
    } else if (scene === "intro") {
      intro.run();
    }

    //notif(20, 20, "New Achievement!", 20);

    if (scene !== "thumb" && scene !== "intro") {
      welcome.draw();
    }

    /*for (var i = 0; i < notifs.length; i++) {
        notifs[i].run();
        
        if (notifs[i].dead === true) {
            notifs.splice(i, 1);
        }
        
        //println(notifs[i].txt);
    }*/

    if (ds) {
      _t.run();
    }
    click = false;

    if (scene !== "play") {
      _cursor.push(new Cursor(mouseX, mouseY, random(15, 25), random(1.5, 1)));
      displayCursor();
    }

    if (keys[90]) {
      Program.restart();
    }
    if (keys[192]) {
      scene = "thumb";
    }
  } catch (e) {
    println(e);
  }
};

// click click
mouseClicked = function() {
  click = true;
};

// pause/unpause
mouseOut = function() {
  noLoop();

  background(0, 0, 0, 150);
  textFont(createFont("sans-serif"), 50);
  fill(255);
  text("GAME PAUSED", width / 2, height / 2 - 39);
  textSize(24);
  text("Mouse over program to unpause.", width / 2, height / 2 + 39);
};

mouseOver = function() {
  loop();
};

// :\

