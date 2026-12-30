var pressed = [];
keyPressed = function () {
    pressed[keyCode] = pressed[key.toString().toLowerCase()] = true;
};
keyReleased = function () {
    pressed[keyCode] = pressed[key.toString().toLowerCase()] = false;
};
var x = 1443;
var y = 1178;
var cam = {
    x: 0,
    y: 0,
};
var px = 200,
    py = 200;
var locations = [[165, -361], [87, -921], [90, -600]];
var goto = round(random(0, locations.length - 1));
var Bean = (function () {
    background(0, 0);
    fill(255, 0, 0);
    pushMatrix();
    translate(10, 10);
    scale(83 / 400);
    stroke(0, 0, 0);
    strokeWeight(10);
    fill(128, 11, 41);
    rect(73, 113, 55, 82, 10); //leg
    rect(3, 106, 53, 82, 10); //leg
    rect(112, 35, 53, 90, 33); //tank
    rect(0, 0, 129, 152, 50); //body shading/base
    fill(195, 16, 17);
    arc(66, 34, 123, 120, 180, 386); //head
    noStroke();
    ellipse(66, 63, 115, 148); //body light
    stroke(0, 0, 0);
    strokeWeight(10);
    fill(153, 203, 203);
    rect(-5, 24, 89, 49, 40); //window in suit
    noStroke();
    fill(255, 255, 255);
    rect(8, 36, 38, 10, 10); //light on window
    fill(195, 16, 17);
    rect(135, 42, 19, 18, 10);
    fill(128, 11, 41);
    rect(77, 135, 47, 57, 10); //leg
    rect(113, 107, 11, 57, 10); //leg
    rect(6, 141, 47, 44, 10); //leg
    rect(6, 108, 17, 44, 10); //leg
    popMatrix();
    return get();
}());
var song = [
    {
        t: 0,
        sound: "retro/thruster-short"
    },
    {
        t: 40,
        sound: "rpg/hit-splat"
    },
    {
        t: 0,
        sound: "rpg/hit-clop"
    },
    {
        t: 0,
        sound: "rpg/metal-chime"
    },
    {
        t: 0,
        sound: "retro/hit2"
    },
    {
        t: 20,
        sound: "retro/coin"
    },
    {
        t: 80,
        sound: "retro/boom1"
    },
    {
        t: 40,
        sound: "rpg/metal-chime"
    },
    {
        t: 40,
        sound: "retro/hit2"
    },
    {
        t: 80,
        sound: "retro/jump2"
    },
    {
        t: 60,
        sound: "retro/laser2"
    },
    {
        t: 20,
        sound: "rpg/battle-swing"
    },
    {
        t: 60,
        sound: "retro/laser2"
    },
    {
        t: 40,
        sound: "retro/whistle2"
    },
    {
        t: 20,
        sound: "retro/laser1"
    },
    {
        t: 60,
        sound: "rpg/hit-clop"
    },
    {
        t: 100,
        sound: "rpg/hit-thud"
    },
    {
        t: 100,
        sound: "rpg/metal-chime"
    },
    {
        t: 80,
        sound: "retro/coin"
    },
    {
        t: 80,
        sound: "retro/hit1"
    },
    {
        t: 40,
        sound: "retro/coin"
    },
    {
        t: 60,
        sound: "retro/boom2"
    },
    {
        t: 60,
        sound: "rpg/hit-thud"
    },
    {
        t: 100,
        sound: "retro/whistle2"
    },
    {
        t: 120,
        sound: "retro/jump1"
    },
    {
        t: 140,
        sound: "retro/laser3"
    },
    {
        t: 120,
        sound: "rpg/battle-swing"
    },
    {
        t: 100,
        sound: "retro/jump2"
    },
    {
        t: 120,
        sound: "rpg/hit-whack"
    },
    {
        t: 180,
        sound: "retro/hit2"
    },
    {
        t: 120,
        sound: "retro/boom1"
    },
    {
        t: 120,
        sound: "retro/coin"
    },
    {
        t: 180,
        sound: "retro/coin"
    },
    {
        t: 140,
        sound: "rpg/step-heavy"
    },
    {
        t: 180,
        sound: "rpg/hit-splat"
    },
    {
        t: 140,
        sound: "retro/jump2"
    },
    {
        t: 140,
        sound: "rpg/hit-clop"
    },
    {
        t: 120,
        sound: "rpg/hit-splat"
    },
    {
        t: 220,
        sound: "rpg/battle-swing"
    },
    {
        t: 180,
        sound: "rpg/battle-swing"
    },
    {
        t: 180,
        sound: "retro/laser1"
    },
    {
        t: 160,
        sound: "retro/jump2"
    },
    {
        t: 160,
        sound: "retro/whistle2"
    },
    {
        t: 240,
        sound: "rpg/hit-thud"
    },
    {
        t: 180,
        sound: "rpg/metal-chime"
    },
    {
        t: 140,
        sound: "rpg/hit-whack"
    },
    {
        t: 140,
        sound: "rpg/hit-thud"
    },
    {
        t: 140,
        sound: "rpg/metal-chime"
    },
    {
        t: 180,
        sound: "rpg/step-heavy"
    },
    {
        t: 200,
        sound: "rpg/step-heavy"
    },
    {
        t: 140,
        sound: "retro/coin"
    },
    {
        t: 220,
        sound: "retro/laser2"
    },
    {
        t: 240,
        sound: "retro/jump2"
    },
    {
        t: 200,
        sound: "rpg/hit-clop"
    },
    {
        t: 200,
        sound: "retro/jump2"
    },
    {
        t: 240,
        sound: "rpg/metal-clink"
    },
    {
        t: 200,
        sound: "rpg/metal-chime"
    },
    {
        t: 180,
        sound: "rpg/hit-thud"
    },
    {
        t: 200,
        sound: "rpg/hit-thud"
    },
    {
        t: 240,
        sound: "retro/boom1"
    },
    {
        t: 220,
        sound: "retro/hit1"
    },
    {
        t: 220,
        sound: "retro/coin"
    },
    {
        t: 200,
        sound: "retro/hit2"
    },
    {
        t: 200,
        sound: "retro/boom2"
    },
    {
        t: 240,
        sound: "retro/thruster-short"
    },
    {
        t: 260,
        sound: "rpg/battle-swing"
    },
    {
        t: 280,
        sound: "retro/laser2"
    },
    {
        t: 260,
        sound: "retro/laser1"
    },
    {
        t: 240,
        sound: "retro/laser2"
    },
    {
        t: 300,
        sound: "rpg/step-heavy"
    },
    {
        t: 240,
        sound: "rpg/hit-clop"
    },
    {
        t: 300,
        sound: "rpg/hit-thud"
    },
    {
        t: 280,
        sound: "rpg/step-heavy"
    },
    {
        t: 260,
        sound: "retro/coin"
    },
    {
        t: 280,
        sound: "retro/hit1"
    },
    {
        t: 240,
        sound: "rpg/step-heavy"
    },
    {
        t: 300,
        sound: "rpg/hit-thud"
    },
    {
        t: 280,
        sound: "rpg/hit-clop"
    },
    {
        t: 260,
        sound: "rpg/metal-chime"
    },
    {
        t: 300,
        sound: "retro/whistle2"
    },
    {
        t: 320,
        sound: "retro/whistle2"
    },
    {
        t: 280,
        sound: "retro/thruster-short"
    },
    {
        t: 340,
        sound: "retro/laser1"
    },
    {
        t: 300,
        sound: "retro/laser1"
    },
    {
        t: 300,
        sound: "retro/laser3"
    },
    {
        t: 320,
        sound: "retro/laser2"
    },
    {
        t: 320,
        sound: "rpg/hit-splat"
    },
    {
        t: 300,
        sound: "retro/jump2"
    },
    {
        t: 340,
        sound: "retro/jump1"
    },
    {
        t: 340,
        sound: "rpg/metal-chime"
    },
    {
        t: 300,
        sound: "rpg/metal-clink"
    },
    {
        t: 340,
        sound: "retro/hit2"
    },
    {
        t: 300,
        sound: "retro/boom2"
    },
    {
        t: 300,
        sound: "retro/boom2"
    },
    {
        t: 340,
        sound: "retro/hit1"
    },
    {
        t: 340,
        sound: "retro/boom1"
    },
    {
        t: 300,
        sound: "retro/hit2"
    },
    {
        t: 300,
        sound: "retro/hit1"
    },
    {
        t: 360,
        sound: "retro/whistle2"
    },
    {
        t: 400,
        sound: "retro/laser3"
    },
    {
        t: 360,
        sound: "retro/laser2"
    },
    {
        t: 360,
        sound: "retro/laser3"
    },
    {
        t: 400,
        sound: "rpg/hit-clop"
    },
    {
        t: 360,
        sound: "rpg/hit-splat"
    },
    {
        t: 380,
        sound: "rpg/hit-splat"
    },
    {
        t: 360,
        sound: "retro/jump1"
    },
    {
        t: 360,
        sound: "rpg/hit-thud"
    },
    {
        t: 360,
        sound: "rpg/metal-chime"
    },
    {
        t: 400,
        sound: "retro/hit2"
    },
    {
        t: 340,
        sound: "retro/boom1"
    },
    {
        t: 380,
        sound: "retro/boom2"
    },
    {
        t: 380,
        sound: "retro/hit1"
    },
    {
        t: 340,
        sound: "retro/coin"
    },
    {
        t: 380,
        sound: "rpg/step-heavy"
    },
    {
        t: 380,
        sound: "rpg/hit-whack"
    },
    {
        t: 420,
        sound: "rpg/hit-thud"
    },
    {
        t: 380,
        sound: "retro/laser1"
    },
    {
        t: 400,
        sound: "retro/jump2"
    },
    {
        t: 400,
        sound: "retro/whistle2"
    },
    {
        t: 380,
        sound: "retro/thruster-short"
    },
    {
        t: 440,
        sound: "retro/thruster-short"
    },
    {
        t: 420,
        sound: "retro/laser2"
    },
    {
        t: 440,
        sound: "rpg/hit-clop"
    },
    {
        t: 440,
        sound: "rpg/hit-whack"
    },
    {
        t: 420,
        sound: "rpg/step-heavy"
    },
    {
        t: 420,
        sound: "retro/boom1"
    },
    {
        t: 440,
        sound: "retro/boom2"
    },
    {
        t: 460,
        sound: "retro/hit1"
    },
    {
        t: 400,
        sound: "retro/coin"
    },
    {
        t: 420,
        sound: "retro/coin"
    },
    {
        t: 460,
        sound: "rpg/hit-whack"
    },
    {
        t: 460,
        sound: "retro/jump1"
    },
    {
        t: 480,
        sound: "rpg/battle-swing"
    },
    {
        t: 440,
        sound: "retro/laser3"
    },
    {
        t: 420,
        sound: "retro/jump2"
    },
    {
        t: 420,
        sound: "retro/thruster-short"
    },
    {
        t: 420,
        sound: "retro/thruster-short"
    },
    {
        t: 440,
        sound: "rpg/battle-swing"
    },
    {
        t: 480,
        sound: "retro/jump2"
    },
    {
        t: 480,
        sound: "rpg/hit-thud"
    },
    {
        t: 480,
        sound: "rpg/metal-clink"
    },
    {
        t: 460,
        sound: "rpg/metal-clink"
    },
    {
        t: 420,
        sound: "rpg/metal-clink"
    },
    {
        t: 460,
        sound: "retro/boom1"
    },
    {
        t: 480,
        sound: "retro/boom2"
    },
    {
        t: 480,
        sound: "retro/hit1"
    },
    {
        t: 360,
        sound: "rpg/step-heavy"
    },
    {
        t: 460,
        sound: "retro/laser2"
    },
    {
        t: 440,
        sound: "retro/laser2"
    },
    {
        t: 440,
        sound: "retro/jump2"
    },
    {
        t: 460,
        sound: "retro/whistle2"
    },
    {
        t: 520,
        sound: "retro/thruster-short"
    },
    {
        t: 480,
        sound: "retro/whistle2"
    },
    {
        t: 500,
        sound: "retro/whistle2"
    },
    {
        t: 520,
        sound: "retro/laser3"
    },
    {
        t: 560,
        sound: "retro/laser3"
    },
    {
        t: 540,
        sound: "retro/whistle2"
    },
    {
        t: 500,
        sound: "retro/laser2"
    },
    {
        t: 520,
        sound: "retro/jump2"
    },
    {
        t: 560,
        sound: "retro/laser1"
    },
    {
        t: 520,
        sound: "retro/laser2"
    },
    {
        t: 500,
        sound: "retro/jump1"
    },
    {
        t: 520,
        sound: "rpg/hit-clop"
    },
    {
        t: 540,
        sound: "rpg/hit-clop"
    },
    {
        t: 560,
        sound: "rpg/hit-thud"
    },
    {
        t: 520,
        sound: "rpg/hit-splat"
    },
    {
        t: 460,
        sound: "rpg/hit-clop"
    },
    {
        t: 480,
        sound: "rpg/hit-clop"
    },
    {
        t: 540,
        sound: "rpg/metal-chime"
    },
    {
        t: 540,
        sound: "rpg/step-heavy"
    },
    {
        t: 500,
        sound: "rpg/metal-clink"
    },
    {
        t: 540,
        sound: "rpg/step-heavy"
    },
    {
        t: 540,
        sound: "rpg/step-heavy"
    },
    {
        t: 480,
        sound: "retro/hit2"
    },
    {
        t: 500,
        sound: "rpg/hit-whack"
    },
    {
        t: 500,
        sound: "retro/boom1"
    },
    {
        t: 540,
        sound: "retro/boom1"
    },
    {
        t: 520,
        sound: "retro/hit2"
    },
    {
        t: 500,
        sound: "rpg/step-heavy"
    },
    {
        t: 520,
        sound: "retro/coin"
    },
    {
        t: 560,
        sound: "retro/coin"
    },
    {
        t: 540,
        sound: "retro/boom1"
    },
    {
        t: 500,
        sound: "retro/boom2"
    },
    {
        t: 540,
        sound: "retro/boom2"
    },
    {
        t: 580,
        sound: "rpg/metal-clink"
    },
    {
        t: 560,
        sound: "retro/boom1"
    },
    {
        t: 580,
        sound: "retro/boom1"
    },
    {
        t: 600,
        sound: "retro/thruster-short"
    },
    {
        t: 580,
        sound: "retro/whistle2"
    },
    {
        t: 600,
        sound: "retro/laser3"
    },
    {
        t: 580,
        sound: "retro/laser1"
    },
    {
        t: 580,
        sound: "retro/jump1"
    },
    {
        t: 540,
        sound: "retro/jump1"
    },
    {
        t: 540,
        sound: "retro/laser2"
    },
    {
        t: 620,
        sound: "retro/jump1"
    },
    {
        t: 580,
        sound: "rpg/hit-splat"
    },
    {
        t: 600,
        sound: "rpg/hit-splat"
    },
    {
        t: 560,
        sound: "rpg/hit-clop"
    },
    {
        t: 620,
        sound: "rpg/metal-chime"
    },
    {
        t: 580,
        sound: "rpg/hit-thud"
    },
    {
        t: 580,
        sound: "rpg/hit-whack"
    },
    {
        t: 600,
        sound: "retro/hit2"
    },
    {
        t: 580,
        sound: "retro/hit2"
    },
    {
        t: 540,
        sound: "rpg/step-heavy"
    },
    {
        t: 560,
        sound: "rpg/metal-chime"
    },
    {
        t: 560,
        sound: "retro/boom2"
    },
    {
        t: 600,
        sound: "retro/boom2"
    },
    {
        t: 540,
        sound: "retro/hit1"
    },
    {
        t: 580,
        sound: "retro/hit1"
    },
    {
        t: 640,
        sound: "rpg/hit-thud"
    },
    {
        t: 620,
        sound: "rpg/hit-thud"
    },
    {
        t: 620,
        sound: "retro/laser1"
    },
    {
        t: 620,
        sound: "retro/laser3"
    },
    {
        t: 660,
        sound: "retro/thruster-short"
    },
    {
        t: 660,
        sound: "retro/whistle2"
    },
    {
        t: 640,
        sound: "rpg/battle-swing"
    },
    {
        t: 640,
        sound: "retro/laser3"
    },
    {
        t: 660,
        sound: "retro/jump1"
    },
    {
        t: 640,
        sound: "rpg/hit-clop"
    },
    {
        t: 660,
        sound: "retro/jump2"
    },
    {
        t: 660,
        sound: "retro/laser2"
    },
    {
        t: 660,
        sound: "rpg/hit-whack"
    },
    {
        t: 660,
        sound: "rpg/metal-clink"
    },
    {
        t: 620,
        sound: "rpg/step-heavy"
    },
    {
        t: 640,
        sound: "rpg/step-heavy"
    },
    {
        t: 660,
        sound: "retro/boom1"
    },
    {
        t: 680,
        sound: "rpg/metal-chime"
    },
    {
        t: 660,
        sound: "retro/coin"
    },
    {
        t: 740,
        sound: "rpg/metal-chime"
    },
    {
        t: 680,
        sound: "retro/hit2"
    },
    {
        t: 640,
        sound: "retro/hit2"
    },
    {
        t: 620,
        sound: "retro/boom1"
    },
    {
        t: 640,
        sound: "retro/coin"
    },
    {
        t: 600,
        sound: "retro/coin"
    },
    {
        t: 700,
        sound: "retro/laser2"
    },
    {
        t: 680,
        sound: "retro/whistle2"
    },
    {
        t: 680,
        sound: "retro/laser3"
    },
    {
        t: 700,
        sound: "retro/jump2"
    },
    {
        t: 720,
        sound: "rpg/hit-clop"
    },
    {
        t: 740,
        sound: "retro/laser1"
    },
    {
        t: 720,
        sound: "retro/jump2"
    },
    {
        t: 660,
        sound: "rpg/hit-splat"
    },
    {
        t: 680,
        sound: "rpg/hit-whack"
    },
    {
        t: 720,
        sound: "rpg/hit-whack"
    },
    {
        t: 740,
        sound: "rpg/hit-whack"
    },
    {
        t: 720,
        sound: "rpg/hit-splat"
    },
    {
        t: 660,
        sound: "rpg/hit-splat"
    },
    {
        t: 700,
        sound: "rpg/hit-thud"
    },
    {
        t: 720,
        sound: "rpg/step-heavy"
    },
    {
        t: 720,
        sound: "retro/hit2"
    },
    {
        t: 680,
        sound: "retro/hit2"
    },
    {
        t: 700,
        sound: "retro/boom2"
    },
    {
        t: 640,
        sound: "retro/boom1"
    },
    {
        t: 680,
        sound: "retro/boom1"
    },
    {
        t: 760,
        sound: "retro/boom2"
    },
    {
        t: 680,
        sound: "retro/coin"
    },
    {
        t: 720,
        sound: "retro/hit1"
    },
    {
        t: 760,
        sound: "retro/coin"
    },
    {
        t: 700,
        sound: "retro/boom2"
    },
    {
        t: 740,
        sound: "retro/boom2"
    },
    {
        t: 700,
        sound: "retro/thruster-short"
    },
    {
        t: 720,
        sound: "retro/whistle2"
    },
    {
        t: 720,
        sound: "rpg/battle-swing"
    },
    {
        t: 700,
        sound: "rpg/battle-swing"
    },
    {
        t: 740,
        sound: "retro/laser2"
    },
    {
        t: 720,
        sound: "retro/laser2"
    },
    {
        t: 780,
        sound: "retro/laser2"
    },
    {
        t: 780,
        sound: "retro/whistle2"
    },
    {
        t: 760,
        sound: "retro/thruster-short"
    },
    {
        t: 780,
        sound: "retro/laser3"
    },
    {
        t: 780,
        sound: "retro/jump2"
    },
    {
        t: 740,
        sound: "retro/jump2"
    },
    {
        t: 760,
        sound: "retro/jump2"
    },
    {
        t: 760,
        sound: "rpg/hit-splat"
    },
    {
        t: 740,
        sound: "rpg/hit-splat"
    },
    {
        t: 780,
        sound: "retro/hit2"
    },
    {
        t: 740,
        sound: "retro/hit2"
    },
    {
        t: 780,
        sound: "retro/coin"
    },
    {
        t: 780,
        sound: "retro/hit1"
    },
    {
        t: 800,
        sound: "retro/thruster-short"
    },
    {
        t: 800,
        sound: "rpg/battle-swing"
    },
    {
        t: 800,
        sound: "retro/jump2"
    },
    {
        t: 780,
        sound: "rpg/hit-splat"
    },
    {
        t: 800,
        sound: "rpg/metal-chime"
    },
    {
        t: 800,
        sound: "retro/hit2"
    },
    {
        t: 800,
        sound: "retro/coin"
    },
    {
        t: 800,
        sound: "rpg/hit-clop"
    },
    {
        t: 760,
        sound: "rpg/metal-chime"
    },
    {
        t: 820,
        sound: "retro/whistle2"
    },
    {
        t: 820,
        sound: "retro/thruster-short"
    },
    {
        t: 840,
        sound: "retro/laser3"
    },
    {
        t: 820,
        sound: "rpg/hit-clop"
    },
    {
        t: 820,
        sound: "retro/laser1"
    },
    {
        t: 820,
        sound: "rpg/step-heavy"
    },
    {
        t: 820,
        sound: "retro/boom1"
    },
    {
        t: 820,
        sound: "retro/coin"
    },
    {
        t: 820,
        sound: "rpg/hit-splat"
    },
    {
        t: 840,
        sound: "rpg/hit-splat"
    },
    {
        t: 820,
        sound: "rpg/metal-chime"
    },
    {
        t: 860,
        sound: "retro/laser2"
    },
    {
        t: 860,
        sound: "retro/jump2"
    },
    {
        t: 860,
        sound: "rpg/hit-splat"
    },
    {
        t: 840,
        sound: "rpg/metal-clink"
    },
    {
        t: 860,
        sound: "retro/boom1"
    },
    {
        t: 880,
        sound: "retro/hit1"
    },
    {
        t: 840,
        sound: "retro/boom2"
    },
    {
        t: 840,
        sound: "retro/hit1"
    },
    {
        t: 860,
        sound: "retro/hit1"
    },
    {
        t: 840,
        sound: "rpg/hit-splat"
    },
    {
        t: 860,
        sound: "rpg/hit-splat"
    },
    {
        t: 840,
        sound: "rpg/hit-whack"
    },
    {
        t: 820,
        sound: "rpg/hit-whack"
    },
    {
        t: 800,
        sound: "rpg/hit-thud"
    },
    {
        t: 840,
        sound: "retro/jump1"
    },
    {
        t: 880,
        sound: "rpg/hit-clop"
    },
    {
        t: 860,
        sound: "retro/whistle2"
    },
    {
        t: 880,
        sound: "retro/thruster-short"
    },
    {
        t: 880,
        sound: "rpg/battle-swing"
    },
    {
        t: 840,
        sound: "rpg/battle-swing"
    },
    {
        t: 880,
        sound: "retro/jump2"
    },
    {
        t: 880,
        sound: "rpg/hit-whack"
    },
    {
        t: 880,
        sound: "rpg/metal-chime"
    },
    {
        t: 880,
        sound: "retro/boom1"
    },
    {
        t: 880,
        sound: "rpg/step-heavy"
    },
    {
        t: 840,
        sound: "retro/hit2"
    },
    {
        t: 840,
        sound: "retro/coin"
    },
    {
        t: 880,
        sound: "retro/coin"
    },
    {
        t: 660,
        sound: "retro/hit1"
    },
    {
        t: 640,
        sound: "retro/boom2"
    },
    {
        t: 800,
        sound: "retro/jump2"
    },
];
var left = false;
noStroke();
draw = function () {
    background(105, 143, 150);
    if (pressed[LEFT] || pressed[65]) {
        cam.x += 3;
        left = true;
    }
    if (pressed[DOWN] || pressed[83]) {
        cam.y -= 3;
    }
    if (pressed[UP] || pressed[87]) {
        cam.y += 3;
    }
    if (pressed[RIGHT] || pressed[68]) {
        cam.x -= 3;
        left = false;
    }
    pushMatrix();
    translate(cam.x, cam.y);
    //Put other stuff here
    //cafe
    noStroke();
    background(66, 66, 66);
   fill(255, 0, 0);
    
    fill(123, 137, 209);
    ellipse(299,288,171,171);
fill(66, 66, 66);
    ellipse(296,288,135,135);
    rect(292,266,98,42);
    rect(212,266,98,42);
    rect(275,329,51,52);
        rect(275,198,51,52);
                   fill(123, 128, 126);
    ellipse(297,292,124,102);
        fill(123, 137, 209);
        ellipse(297, 284, 123, 105);

        
/**    rect(372, 242, 21, 104, 85);
    rect(214, 248, 21, 83, 90);
    rect(214, 310, 21, 25, 90);
    rect(245, 196, 109, 25, 90);
    rect(245, 360, 109, 25, 90);
    quad(252, 360, 233, 327, 214, 328, 250, 384);
    quad(258, 213, 248, 199, 215, 253, 235, 255);
    quad(340, 213, 350, 197, 393, 249, 373, 255);
    quad(348, 360, 380, 332, 392, 341, 349, 384);
    */
    //table 2
        ellipse(120, 120, 123, 105);
    rect(202, 67, 21, 104, 85);
    rect(28, 70, 21, 104, 90);

    rect(70, 191, 109, 25, 90);
    rect(66, 26, 109, 25, 90);
    quad(28, 169, 50, 167, 88, 201, 72, 213);

    //tha button
    fill(255, 213, 0);
    rect(282, 270, 31, 31);
    fill(255, 255, 255);
    rect(289, 276, 16, 16);
    fill(255, 102, 0);
    rect(282, 276, 7, 6);
    rect(282, 287, 7, 6);
    rect(305, 276, 7, 6);
    rect(305, 286, 7, 6);
    rect(288, 293, 6, 7);
    rect(301, 293, 6, 7);
    rect(300, 270, 6, 7);
    rect(290, 270, 6, 7);
    fill(255, 0, 0);
    ellipse(297, 285, 10, 10);
    //naigation
    fill(161, 8, 8);
    rect(750, 300, 20, 40);
    rect(750, 339, 58, 18);
    stroke(0, 0, 0);
    strokeWeight(13);
    rect(775, 363, 1, 12);
    rect(759, 387, 31, 1);
    noStroke();
    fill(48, 150, 32);
    rect(864, 267, 75, 75);
    stroke(0, 0, 0);
    strokeWeight(6);
    line(817, 338, 813, 315);
    line(816, 338, 825, 354);
    line(825, 356, 827, 332);
    line(820, 348, 820, 381);
    noStroke();
    fill(158, 6, 6);
    ellipse(812, 309, 18, 18);
    ellipse(825, 332, 18, 18);
    fill(92, 82, 82);
    rect(-35, -32, 306, 56);
    rect(-35, -32, 56, 286);
    rect(-35, 309, 56, 286);
    rect(578, -32, 56, 286);
    rect(580, 309, 56, 286);
    rect(323, -32, 306, 56);
    rect(-35, 578, 329, 56);
    rect(347, 578, 290, 56);
    //  engine rooms
    pushMatrix();
    translate(0, 800);
    scale(1);
    translate(-9, -21);
    stroke(0, 0, 0);
    strokeWeight(2);
    rectMode(LEFT);
    fill(155, 100, 90);
    rect(10, 57, 267, 193);
    noStroke();
    fill(0, 0, 0);
    ellipse(273, 153, 105, 194);
    fill(155, 100, 90);
    ellipse(271, 153, 105, 193);
    noFill();
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(0, 0, 0);
    arc(267, 153, 12, 190, 90, 270);
    strokeWeight(4);
    stroke(40, 200, 200);
    arc(267, 153, 12, 190, 90, 270);
    strokeWeight(1.5);
    stroke(0, 0, 0);
    arc(275, 153, 12, 190, 90, 270);
    strokeWeight(2);
    stroke(15, 95, 140);
    fill(20, 215, 215);
    ellipse(321, 158, 12, 66);
    noStroke();
    strokeWeight(2);
    stroke(15, 95, 140);
    fill(20, 215, 215);
    translate(10, -75);
    rect(0, 180, 250, 10);
    rect(0, 230, 158, 10);
    rect(0, 280, 250, 10);
    popMatrix();
    // engine room 2
    pushMatrix();
    translate(0, 800);
    scale(1);
    translate(-9, -21);
    stroke(0, 0, 0);
    strokeWeight(2);
    rectMode(LEFT);
    fill(155, 100, 90);
    rect(5, -1496, 267, 193);
    noStroke();
    fill(0, 0, 0);
    ellipse(273, -1400, 105, 194);
    fill(155, 100, 90);
    ellipse(271, -1400, 105, 193);
    noFill();
    strokeCap(SQUARE);
    strokeWeight(6);
    stroke(0, 0, 0);
    arc(267, -1400, 12, 190, 90, 270);
    strokeWeight(4);
    stroke(40, 200, 200);
    arc(267, -1400, 12, 190, 90, 270);
    strokeWeight(1.5);
    stroke(0, 0, 0);
    arc(275, -1400, 12, 190, 90, 270);
    strokeWeight(2);
    stroke(15, 95, 140);
    fill(20, 215, 215);
    ellipse(321, -1406, 12, 66);
    noStroke();
    strokeWeight(2);
    stroke(15, 95, 140);
    fill(20, 215, 215);
    translate(10, -75);
    rect(0, -1396, 250, 10);
    rect(0, -1336, 158, 10);
    rect(0, -1280, 250, 10);
    popMatrix();
    // the bed,{
    var bed = function (x, y) {
        pushMatrix();
        translate(x, y);
        scale(1);
        strokeWeight(3);
        stroke(74, 108, 145);
        fill(169, 169, 169);
        rect(-182, -102, 96, 65, 3);
        stroke(0, 98, 255);
        fill(0, 98, 255);
        rect(-180, -97, 95, 57, 3);
        fill(48, 169, 255);
        noStroke();
        rect(-177, -101, 95, 53, 3);
        fill(255, 0, 0);
        fill(74, 108, 145);
        stroke(153, 153, 153);
        fill(245, 245, 245);
        rect(-176, -99, 33, 46, 6);
        popMatrix();
    };
    //}
    //medbay{
    fill(0, 136, 255);
    bed(180, -50);
    bed(180, -150);
    bed(180, -250);
    bed(345, -50);
    bed(345, -150);
    bed(345, -250);
    pushMatrix();
    translate(250, 50);
    scale(1);
    stroke(0, 0, 0);
    strokeWeight(2);
    fill(179, 179, 179);
    ellipse(229, -162, 25, 31);
    fill(201, 201, 201);
    fill(179, 179, 179);
    ellipse(231, -139, 74, 36);
    fill(201, 201, 201);
    ellipse(232, -150, 74, 39);
    fill(99, 219, 151);
    ellipse(232, -153, 60, 28);
    fill(81, 179, 123);
    noStroke();
    stroke(0, 0, 0);
    noStroke();
    fill(179, 179, 179);
    rotate(20);
    ellipse(129, -202, 21, 35);
    rotate(-20);
    fill(179, 179, 179);
    rotate(-20);
    ellipse(303, -43, 21, 35);
    rotate(20);
    ellipse(231, -126, 27, 39);
    popMatrix();
    //}
    //{
    pushMatrix();
    translate(600, 800);
    var comp = function (x, y) {
        fill(92, 92, 92);
        rect(x + 140, y + 20, 70, 90);
        fill(19, 176, 10);
        stroke(0, 0, 0);
        strokeWeight(5);
        rect(x + 150, y + 20, 50, 50, 20);
        fill(209, 198, 198);
        rect(x + 155, y + 76, 40, 15);
        noStroke();
    };
    fill(115, 16, 10);
    rect(0, 0, 600, 600);
    noStroke();
    fill(87, 85, 85);
    rect(158, 397, 309, -154);
    fill(19, 176, 10);
    stroke(0, 0, 0);
    strokeWeight(5);
    rect(168, 258, 290, 119);
    noStroke();
    comp(20, 20);
    comp(90, 20);
    comp(155, 20);
    popMatrix();
    //}
    //{
    pushMatrix();
    translate(-420, 60);
    pushMatrix();
    strokeWeight(3);
    noStroke();
    fill(17, 94, 75);
    rect(20, 42, 350, 252, 100);
    fill(85, 132, 110);
    fill(78, 89, 90);
    stroke(24, 36, 40);
    translate(0, 50);
    stroke(47, 56, 50);
    noStroke();
    stroke(24, 36, 40);
    popMatrix();
    pushMatrix();
    translate(0, 0);
    scale(1);
    strokeWeight(3);
    fill(179, 204, 197);
    translate(-10, 0);
    rect(107, 23, 138, 78);
    translate(20, 0);
    strokeWeight(3);
    quad(225, 23, 338, 105, 333, 183, 225, 102);
    translate(-10, 0);
    quad(98, 23, 47, 105, 45, 183, 106, 102);
    popMatrix();
    strokeWeight(2);
    fill(107, 128, 125);
    quad(233, 30, 222, 84, 128, 84, 116, 30);
    fill(210, 250, 239);
    quad(226, 39, 218, 79, 132, 79, 122, 38);
    fill(207, 185, 166);
    strokeWeight(1);
    rect(125, 85, 100, 25, 50);
    strokeWeight(2);
    fill(107, 128, 125);
    translate(-10, 10);
    quad(250, 38, 308, 67, 320, 133, 258, 94);
    quad(114, 87, 70, 121, 73, 72, 105, 42);
    fill(210, 250, 239);
    quad(255, 46, 302, 70, 314, 125, 263, 93);
    quad(110, 86, 73, 117, 77, 74, 104, 53);
    stroke(53, 59, 64);
    strokeWeight(5);
    popMatrix();
    //}
    //{
    pushMatrix();
    translate(-450, 450);
    scale(0.6);
    fill(128, 179, 124);
    strokeWeight(3);
    rect(18, 140, 209, 169, 1);
    strokeWeight(1);
    strokeWeight(2);
    fill(255, 255, 255);
    textSize(8);
    fill(82, 128, 82);
    rect(18, 57, 210, 83);
    stroke(0, 0, 0);
    pushMatrix();
    translate(160, 210);
    strokeWeight(3);
    fill(97, 135, 94);
    quad(14, 74, 15, 6, 69, 41, 69, 114);
    fill(42, 92, 44);
    quad(122, 74, 126, 6, 69, 41, 69, 114);
    fill(77, 110, 60);
    quad(15, 6, 70, -21, 127, 6, 68, 40);
    strokeWeight(1);
    popMatrix();
    popMatrix();
    //}
    noStroke();
    fill(89, 89, 89);
    //vents{
    fill(143, 143, 128);
    rect(509, 552, 37, 19, 20);
    fill(0, 0, 0);
    rect(512, 553, 31, 17, 20);
    fill(110, 110, 102);
    rect(512, 564, 30, 3);
    rect(512, 556, 30, 3);
    fill(143, 143, 128);
    rect(100, 799, 37, 19, 20);
    fill(0, 0, 0);
    rect(103, 800, 31, 17, 20);
    fill(110, 110, 102);
    rect(103, 810, 30, 3);
    rect(103, 803, 30, 3);
    //}
    //walls
    rect(-36, -401, 28, 369);
    rect(606, -401, 28, 369);
    rect(-435, 7, 28, 369);
    rect(-410, 7, 375, 26);
    rect(-35, 632, 28, 442);
    rect(449, 632, 28, 315);
    rect(448, 1012, 27, 63);
    rect(-410, 350, 158, 26);
    rect(-176, 350, 141, 26);
    rect(-435, 349, -20, 369);
    rect(-445, 692, 410, 26);
    rect(-36, -428, 410, 26);
    rect(471, -428, 164, 26);
    rect(-35, -775, 330, 26);
    rect(370, -775, 261, 26);
    rect(-35, -749, 20, 322);
    rect(615, -751, 20, 322);
    rect(-35, -1226, 20, 458);
    rect(615, -1226, 20, 458);
    rect(-35, -1246, 670, 26);
    rect(-35, 1049, 505, 26);
    rect(475, 1012, 128, 20);
    rect(475, 926, 128, 20);
    rect(588, 1025, 15, 374);
    rect(588, 800, 15, 145);
    rect(588, 800, 210, 18);
    rect(862, 800, 338, 18);
    rect(449, 631, 349, 26);
    rect(858, 631, 116, 26);
    rect(588, 1397, 612, 12);
    rect(1185, 800, 15, 600);
    rect(759, 657, 39, 143);
    rect(858, 657, 39, 143);
    rect(633, -23, 160, 23);
    rect(856, -23, 160, 23);
    rect(985, -410, 25, 322);
    rect(723, -420, 287, 25);
    rect(985, -774, 25, 288);
    rect(631, -774, 355, 25);
    rect(986, -510, 301, 25);
    rect(986, -23, 301, 23);
    rect(1263, -509, 24, 507);
    rect(973, 0, 42, 657);
    var comp = function (x, y) {
        fill(92, 92, 92);
        rect(x + 140, y + 20, 70, 90);
        fill(19, 176, 10);
        stroke(0, 0, 0);
        strokeWeight(5);
        rect(x + 150, y + 20, 50, 50, 20);
        fill(209, 198, 198);
        rect(x + 155, y + 76, 40, 15);
        noStroke();
    };
    // The Computers  
    comp(494, -770);
    comp(564, -770);
    comp(630, -770);
    comp(700, -770);
    comp(771, -770);
    var pod = function (x, y) {
        // The Glass
        fill(0, 255, 213, 100);
        rect(x + 119, y + 197, 83, 150, 20);
        // The Base
        fill(128, 128, 128);
        quad(x + 221, y + 388, x + 197, y + 344, x + 128, y + 344, x + 107, y + 388);
    };
    // The Pods
    pod(521, -835);
    pod(762, -835);
    pod(645, -835);
    //}
    //elictric room
    // Put this in the top of the code
    var elec = function (x, y, r, g, b) {
        // 
        // The Body
        pushMatrix();
        translate(x, y);
        fill(r, g, b);
        rect(349, -908, 250, 100);
        rect(349, -966, 250, 59);
        // The Warning Sign
        fill(204, 255, 0);
        pushMatrix();
        translate(492, 293);
        scale(1.4);
        triangle(20, -832, 37, -804, 3, -804);
        popMatrix();
        fill(0, 0, 0);
        textSize(20);
        text("!", 518, -839);
        // The Divider
        line(470, -904, 470, -808);
        /// Outlet
        fill(0, 0, 0);
        rect(364, -893, 20, 75, 20);
        rect(429, -893, 20, 75, 20);
        popMatrix();
    };
    // The Wires
    line(422, -846, 600, -934);
    line(391, -234, 600, -800);
    line(383, 302, 600, 58);
    line(459, 264, 600, 90);
    line(411, 361, 600, 12);
    line(454, 234, 600, 8);
    line(372, 264, 600, 20);
    line(376, 264, 600, 90);
    stroke(255, 0, 0);
    line(523, -972, 612, -1093);
    line(521, -1006, 613, -1074);
    line(578, -1006, 613, -1062);
    line(391, -882, 613, -1114);
    stroke(0, 0, 0);
    line(545, -967, 612, -1077);
    line(485, -1007, 613, -1086);
    line(556, -1006, 613, -1101);
    line(391, -882, 613, -1114);
    stroke(0, 0, 0);
    // Wire
    noFill();
    beginShape();
    vertex(407, -869);
    bezierVertex(273, -1692, 120, -496, 113, -1192);
    endShape();
    strokeWeight(1);
    // The Electric things
    elec(0, -42, 177, 184, 201);
    elec(-278, -234, 212, 214, 210);
    if (px > locations[goto][0]) {
        px -= 3;
    }
    if (px < locations[goto][0]) {
        px += 3;
    }
    if (py > locations[goto][1]) {
        py -= 3;
    }
    if (py < locations[goto][1]) {
        py += 3;
    }
    if (px > locations[goto][0]) {
        image(Bean, px, py);
    } else {
        pushMatrix();
        translate(px + 48, py);
        scale(-1, 1);
        image(Bean, 0, 0);
        popMatrix();
    }
    if (dist(px, py, locations[goto][0], locations[goto][1]) <= 3) {
        goto = round(random(0, locations.length - 1));
    }
    ellipse(locations[goto][0], locations[goto][1], 5, 5);
    popMatrix();
    if (left) {
        image(Bean, 280, 280);
    }
    else {
        pushMatrix();
        translate(330, 280);
        scale(-1, 1);
        image(Bean, 0, 0);
        popMatrix();
    }
    // The Impostor Mode
    if (x >= px - 100){
        px = false;
    }
};