
/** it ain't done yet folks **/

/**  
 * Fully Completed:
 *  -ESRB rating
 *  -Sky
 *  -Junk stoplight
 *  -Sissel's ghost (best I can do)
 * 
 */


smooth();
random();


var mid = {x:width/2, y:height/2};

function graphics(x, y, s, g) {
    pushMatrix();
        translate(x, y);
        scale(s);
        g();
    popMatrix();
}
function createImage(w, h, graphics) {
    background(0);
    background(0, 0, 0, 0);
    graphics();
    return get(0, 0, w, h);
}

function cloud(x, y, w, h, thick, res, start) {
    for (var i = 0; i < 360; i += res) {
        rect(x+i*w, y+sin(i+start)*h, res*w+1, sin(i*0.5)*thick);
    }
}
function circleGradient(x, y, w, h, amount) {
    if (arguments.length === 1) {
        y = x.y;
        w = x.w;
        h = x.h;
        amount = x.amount;
        var x = x.x;
    }
    for (var i = 0; i < amount; i++) { ellipse(x, y, w+i, h+i); }
}

// function created by DBear.
var setTextWidth = function(wid, text, maxsize)
{
    var size = 100;
    textSize(size);
    size *= wid / textWidth(text);
    textSize(maxsize === undefined ? size : min(size, maxsize));
};

// calculates a scaled version of a curve vertex shape
function CurveVertShape() {
    this.verts = [];
}
CurveVertShape.prototype.curveVertex = function(x, y, s) {
    this.verts.push({x:x, y:y, s:s});
};
CurveVertShape.prototype.draw = function(v, s) {
    beginShape();
        for (var i = 0; i < this.verts.length; i++) {
            var p = this.verts[i];
            // get closest offset point
            var c, d = 100;
            for (var j = 0; j < v.length; j++) {
                var distance = dist(p.x, p.y, v[j].x, v[j].y);
                if (d === undefined || distance < d) {
                    c = j;
                    d = distance;
                }
            }
            // draw vertex by closest offset point
            if (p.s !== 0) {
                var angle = atan2(p.y-v[c].y, p.x-v[c].x);
                curveVertex(p.x+cos(angle)*(p.s*s), p.y+sin(angle)*(p.s*s));
            }
            // draw reg vertex
            else { curveVertex(p.x, p.y); }
        }
    endShape();
    // debugs offset points
    /*fill(255, 0, 0);
    noStroke();
    for (var i = 0; i < v.length; i++) {
        ellipse(v[i].x, v[i].y, 20, 20);
    }*/
};


// graphics for Sissel (main character)
var sissel = {
    ghost: function(x, y, s) {
        graphics(x, y, s, function() {
            var pallete = {
                face: color(202, 233, 237),
                mouth: color(28, 134, 138),
                faceshadow: color(255, 0, 0),
                hair: color(50, 151, 171),
                hairshadow: color(39, 135, 150),
                glasses: color(0),
                glassesreflection: color(255),
                outerjacket: color(44, 143, 176),
                outerjacketshadow: color(7, 64, 71),
                tie: color(163, 225, 240),
                undershirt: color(22, 82, 62),
                undershirtshadow: color(12, 30, 94),
                beltbuckle: color(135, 133, 133),
            };
            // pants
            fill(pallete.outerjacket);
            noStroke();
            pushMatrix();
                translate(13, 177);
                beginShape();
                    vertex(0, 0);
                    vertex(-7, 75);
                    vertex(-13, 100);
                    vertex(-19, 120);
                    vertex(1, 120);
                    vertex(12, 75);
                    vertex(22, 20);
                    vertex(21, 75);
                    vertex(15, 120);
                    vertex(25, 120);
                    vertex(40, 75);
                    vertex(50, 10);
                    vertex(45, -16);
                endShape();
                // pant shadow
                fill(pallete.outerjacketshadow);
                beginShape();
                    vertex(10+2, -5);
                    vertex(9+2, 10);
                    vertex(7, 11);
                    vertex(1, 105);
                    vertex(-19, 120);
                    vertex(-13, 100);
                    vertex(-7, 75);
                    vertex(0, 0);
                endShape();
                beginShape();
                    vertex(22, 20);
                    vertex(24, 15);
                    vertex(27, 13);
                    vertex(35, 13);
                    vertex(37, 18);
                    vertex(32, 75);
                    vertex(24, 110);
                    vertex(15, 120);
                    vertex(21, 75);
                endShape();
                stroke(pallete.outerjacketshadow);
                noFill();
                strokeCap(SQUARE);
                strokeWeight(2);
                arc(30, 3, 30, 20, 33, 130);
                strokeWeight(1.5);
                arc(33, 5, 35, 20, 70, 130);
                // belt
                fill(pallete.tie);
                noStroke();
                pushMatrix();
                    translate(1, 1);
                    rotate(-10);
                    rect(0, 0, 46, 4);
                    fill(pallete.beltbuckle);
                    rect(24, -2, 12, 8);
                    fill(pallete.outerjacket);
                    rect(12, -1, 4, 6);
                popMatrix();
            popMatrix();
            // outer jacket (right)
            fill(pallete.outerjacket);
            noStroke();
            pushMatrix();
                translate(33, 94);
                beginShape();
                    vertex(0, 0);
                    vertex(20, 5);
                    vertex(19, 10);
                    vertex(20, 13);
                    vertex(20, 40);
                endShape();
            popMatrix();
            // undershirt
            fill(pallete.undershirt);
            stroke(pallete.outerjacket);
            strokeWeight(2);
            pushMatrix();
                translate(11, 88);
                beginShape();
                    vertex(5, -5);
                    vertex(1, 0);
                    vertex(-1, 20);
                    vertex(2, 88);
                    vertex(50-2, 80);
                    vertex(50-2, 70);
                    vertex(45-2, 50);
                    vertex(40-2, 30);
                    vertex(40-2-5/2-2, 20);
                    vertex(30-3, 10);
                    vertex(18, 0);
                endShape(CLOSE);
            popMatrix();
            // face
            fill(pallete.face);
            noStroke();
            pushMatrix();
                translate(6, 65);
                beginShape();
                    vertex(0, 0);
                    vertex(-0.6, 4);
                    vertex(7, 15);
                    vertex(6, 23);
                    vertex(20, 25);
                    vertex(30, 28);
                    vertex(28, 19);
                    vertex(30, 14);
                    vertex(34, 16);
                    vertex(31, 5);
                    vertex(33, 5);
                    vertex(33, 0);
                    vertex(33, -4);
                    vertex(20, -10);
                endShape();
                // mouth line
                stroke(pallete.mouth);
                strokeWeight(1);
                line(28, 19, 23, 18);
                line(23, 18, 18, 16);
            popMatrix();
            // hair
            fill(pallete.hair);
            noStroke();
            pushMatrix();
                scale(1.1, 1.4);
                beginShape();
                    vertex(-4, 0);
                    vertex(11, 6);
                    vertex(7, 12);
                    vertex(17, 12);
                    vertex(30, 30);
                    vertex(35, 40);
                    vertex(36, 44);
                    vertex(29, 42);
                    vertex(30, 43);
                    vertex(20, 42);
                    vertex(21, 45);
                    vertex(15, 46);
                    vertex(16, 52);
                    vertex(14, 52);
                    vertex(13, 46);
                    vertex(6, 47);
                    vertex(6, 38);
                    vertex(6, 30);
                    vertex(4, 19);
                    vertex(-2, 16);
                    vertex(3, 10);
                endShape();
                // hair shadow
                fill(pallete.hairshadow);
                beginShape();
                    vertex(10, 20);
                    vertex(14, 30);
                    vertex(15, 45);
                    vertex(6, 47);
                    vertex(6, 38);
                    vertex(6, 30);
                    vertex(4, 19);
                    vertex(-2, 16);
                    vertex(2, 13);
                endShape();
            popMatrix();
            pushMatrix();
                translate(6, 65);
                // glasses
                fill(pallete.glasses);
                noStroke();
                beginShape();
                    vertex(33, 5);
                    vertex(25, 10);
                    vertex(21, 8);
                    vertex(17, 4);
                    vertex(5, 0);
                    vertex(8, -1);
                    vertex(34, 3);
                    vertex(34, 10);
                endShape();
                // glasses reflection
                fill(pallete.glassesreflection);
                noStroke();
                beginShape();
                    vertex(32, 4);
                    vertex(25, 8);
                    vertex(21, 6);
                    vertex(25, 7);
                    vertex(28, 4);
                endShape();
                stroke(pallete.glassesreflection);
                strokeWeight(0.5);
                line(33, 4, 34, 7);
                // ear
                noStroke();
                fill(pallete.face);
                beginShape();
                    vertex(4, -3);
                    vertex(9, 3);
                    vertex(9, 8);
                    vertex(6, 9);
                    vertex(2, 5);
                    vertex(2, 2);
                endShape();
            popMatrix();
            // outer jacket (left)
            fill(pallete.outerjacket);
            noStroke();
            pushMatrix();
                translate(10, 89);
                beginShape();
                    vertex(0, 0);
                    vertex(-10, 10);
                    vertex(-20, 11);
                    vertex(-22, 8);
                    vertex(-32, 9);
                    vertex(-38, 12);
                    vertex(-40, 60);
                    vertex(-10, 90);
                    vertex(1, 79);
                    vertex(-17, 60);
                    vertex(-11, 41);
                    vertex(13, 30);
                    vertex(6, 10);
                endShape();
                beginShape();
                    vertex(13, 29);
                    vertex(-11, 40);
                    vertex(4, 71);
                    vertex(-25, 87);
                    vertex(-27, 97);
                    vertex(-26, 107);
                    vertex(20, 80);
                endShape();
                // outer jacket shadow (left)
                fill(pallete.outerjacketshadow);
                beginShape();
                    vertex(-11, 41);
                    vertex(-17, 60);
                    vertex(-23, 55);
                    vertex(-35, 56);
                    vertex(-35, 54);
                    vertex(-23, 53);
                    vertex(-22, 50);
                    vertex(-21, 50);
                    vertex(-20, 32);
                    vertex(-21, 30);
                    vertex(-19, 26);
                    vertex(-32, 28);
                    vertex(-33, 23);
                    vertex(-31, 25);
                    vertex(-17, 23);
                    vertex(-15, 20);
                    vertex(-12, 20);
                    vertex(-13, 25);
                    vertex(-11, 25);
                    vertex(-12, 27);
                    vertex(-10, 27);
                    vertex(-10, 29);
                    vertex(5, 60);
                    vertex(5, 65);
                    vertex(8, 70);
                    vertex(-1, 73);
                endShape();
                beginShape();
                    vertex(-40, 60);
                    vertex(-34, 28);
                    vertex(-36, 20);
                    vertex(-30, 21);
                    vertex(-32, 9);
                    vertex(-38, 12);
                endShape();
                beginShape();
                    vertex(0, 77);
                    vertex(6, 72);
                    vertex(-2, 75);
                endShape();
                // jacket fold (left)
                stroke(pallete.outerjacketshadow);
                strokeWeight(0.5);
                noFill();
                beginShape();
                    vertex(0, 0);
                    vertex(-7, 13);
                    vertex(1, 15);
                    vertex(-6, 20);
                    vertex(18, 70);
                endShape();
                // tie
                noStroke();
                fill(pallete.tie);
                pushMatrix();
                    translate(2, 2);
                    beginShape();
                        vertex(15, 1);
                        vertex(11, 7);
                        vertex(16, 10);
                        vertex(19, 20);
                        vertex(21, 39);
                        vertex(23, 50);
                        vertex(24, 70);
                        vertex(33, 76);
                        vertex(38, 68);
                        vertex(35, 50);
                        vertex(30, 30);
                        vertex(22, 10);
                        vertex(22, 5);
                    endShape();
                popMatrix();
                // hand
                fill(pallete.undershirt);
                noStroke();
                pushMatrix();
                    translate(-14, 84);
                    rotate(-40);
                    rect(0, 0, 12, 10);
                    pushMatrix();
                        translate(5, 25);
                        rotate(-30);
                        ellipse(0, 0, 17, 5);
                    popMatrix();
                    fill(pallete.face);
                    beginShape();
                        vertex(11, 10);
                        vertex(0, 10);
                        vertex(-2, 28);
                        vertex(10, 23);
                    endShape();
                popMatrix();
            popMatrix();
            // fade out towards legs
            pushMatrix();
                translate(0, 200);
                for (var i = 0; i < 100; i++) {
                    fill(0, 0, 0, 255*(i/70));
                    rect(-10, i, 80, 2);
                }
            popMatrix();
        });
        return get(0, 0, width, height);
    },
    dead: function(x, y, s) {
        graphics(x, y, s, function() {
            background(0);
            background(0, 0, 0, 0);
            var pallete = {
                jacket: color(196, 19, 19),
                shoe: color(185),
                undershirt: color(94, 94, 94),
                face: color(217, 204, 154),
                hair: color(214, 208, 45),
                hairshadow: color(181, 163, 31),
                haircrease: color(239, 240, 201),
            };
            // left shoe
            fill(pallete.shoe);
            noStroke();
            pushMatrix();
                translate(-54, 38);
                rotate(-5);
                scale(1, 0.75);
                beginShape();
                    vertex(0, 0);
                    vertex(-3, 0);
                    vertex(-10, 3);
                    vertex(-15, 7);
                    vertex(-20, 7);
                    vertex(-27, 11);
                    vertex(-35, 19);
                    vertex(-31, 26);
                    vertex(-7, 25);
                    vertex(5, 21);
                    vertex(6, 12);
                endShape();
            popMatrix();
            // right shoe
            pushMatrix();
                translate(-8, 40);
                beginShape();
                    vertex(0, 0);
                    vertex(-5, -8);
                    vertex(-7, -8);
                    vertex(-13, -4);
                    vertex(-17, 5);
                    vertex(0, 5);
                endShape();
            popMatrix();
            // back of head
            fill(pallete.face);
            pushMatrix();
                translate(80, 57);
                beginShape();
                    vertex(0, 0);
                    vertex(25, 5);
                    vertex(40, 3);
                    vertex(43, -15);
                    vertex(5, -20);
                endShape();
            popMatrix();
            // hair
            fill(pallete.hair);
            pushMatrix();
                translate(108, 62);
                scale(0.9, 1.1);
                beginShape();
                    vertex(0, 0);
                    vertex(30, -3);
                    vertex(60, -13);
                    vertex(60, -22);
                    vertex(67, -15);
                    vertex(75, -32);
                    vertex(67, -25);
                    vertex(58, -30);
                    vertex(52, -22);
                    vertex(35, -22);
                    vertex(5, -27);
                    vertex(3, -29);
                    vertex(-1, -25);
                    vertex(-4, -20);
                endShape();
                // hair shadow
                fill(pallete.hairshadow);
                beginShape();
                    vertex(10, -1);
                    vertex(30, -3);
                    vertex(60, -13);
                    vertex(60, -22);
                    vertex(67, -15);
                    vertex(75, -32);
                    vertex(66, -20);
                    vertex(60, -22);
                    vertex(57, -15);
                endShape();
                // hair crease
                fill(pallete.haircrease);
                pushMatrix();
                    translate(-27, -35);
                    rotate(-7);
                    scale(0.17);
                    beginShape();
                        vertex(182,74);
                        bezierVertex(220,70,244,178,185,202); 
                        bezierVertex(204,166,202,102,182,74); 
                    endShape();
                popMatrix();
            popMatrix();
            // undershirt
            fill(pallete.undershirt);
            pushMatrix();
                translate(70, 55);
                rotate(-54);
                rect(0, 0, 30, 12);
            popMatrix();
            // jacket and upper right leg (same color)
            fill(pallete.jacket);
            noStroke();
            beginShape();
                vertex(0, 0);
                vertex(10, -25);
                vertex(30, -37);
                vertex(40, -23);
                vertex(38, -43);
                vertex(51, -47);
                vertex(63, -33);
                vertex(67, -18);
                vertex(71, -17);
                vertex(69, -13);
                vertex(69, -7);
                vertex(85, 10);
                vertex(89, 11);
                vertex(97, 17);
                vertex(97, 28);
                vertex(95, 29);
                vertex(97, 35);
                vertex(75, 60);
                vertex(70, 62);
                vertex(50, 62);
                vertex(47, 56);
                vertex(44, 63);
                vertex(10, 57);
                vertex(10, 40);
                vertex(30, 42);
                vertex(31, 12);
            endShape();
            // left and lower right leg
            pushMatrix();
                translate(-1, 5);
                beginShape();
                    vertex(11, -3);
                    vertex(0, 33);
                    vertex(-7, 33);
                    vertex(-10, 37);
                    vertex(-55+7, 37);
                    vertex(-60+7, 45);
                    vertex(-60+7, 54);
                    vertex(-15, 53);
                    vertex(5+3, 54);
                    vertex(8+3, 52);
                    vertex(9+3, 49);
                    vertex(33, 0);
                endShape();
            popMatrix();
        });
        return get(0, 0, width, height);
    },
    halo: function(x, y, sx, sy) {
        background(0);
        background(0, 0, 0, 0);
        var pallete = {
            main: color(41, 147, 171),
        };
        // calculates shape points
        function base() {
            /* Created with https://www.khanacademy.org/cs/curvevertexxy/4922655547326464 by Troy Cook */
            var s = new CurveVertShape();
            // 3rd parameter provides basic offset
            s.curveVertex(-62, 92, -10);
            s.curveVertex(-96, -26, 0.5);
            s.curveVertex(-57, -84, 5);
            s.curveVertex(-75, -116, 0);
            s.curveVertex(-46, -166, 5);
            s.curveVertex(-60, -196, 0);
            s.curveVertex(-17, -177, 0);
            s.curveVertex(-41, -135, 5);
            s.curveVertex(34, -110, 1);
            s.curveVertex(7, -37, 7);
            s.curveVertex(67, -3, 0);
            s.curveVertex(16, 49, 6);
            s.curveVertex(42, 154, 3);
            s.curveVertex(-18, 180, 2);
            s.curveVertex(-80, 163, 2);
            s.curveVertex(-70, 92, 5);
            s.curveVertex(-96, -26, 1);
            s.curveVertex(-59, -84, -1);
            return s;
        }
        // draw halo
        var shape = base();
        noFill();
        stroke(pallete.main);
        strokeWeight(1);
        pushMatrix();
            translate(x, y);
            scale(sx, sy);
            for (var i = 0; i < 10; i++) {
                shape.draw([{x:-30, y:0}, {x:-30, y:-100}, {x:-30, y:109}, {x:-53, y:-129}, {x:-36, y:-172}], i);
                if (i === 2) {
                    fill(color(pallete.main, 17));
                    noStroke();
                }
                else { stroke(pallete.main, 150-i*50); }
            }
            fill(0);
            noStroke();
            pushMatrix();
                scale(0.99);
                shape.draw([{x:-30, y:0}, {x:-30, y:-100}, {x:-30, y:109}, {x:-53, y:-129}, {x:-36, y:-172}], 1);
            popMatrix();
            // gradients in middle
            fill(pallete.main, 5);
            //circleGradient(18, 0, 60, 30, 30);
        popMatrix();
        // blur post processer
        filter(BLUR, 2);
        // return image
        return get(0, 0, width, height);
    },
    postgradients: function(x, y, s) {
        // clear canvas
        background(0);
        background(0, 0, 0, 0);
        var data = [
            {x:-41,y:-51,w:35,h:85,amount:33},
            {x:-63,y:51,w:29,h:44,amount:41},
            {x:-58,y:109,w:37,h:61,amount:32},
            {x:-97,y:-48,w:63,h:75,amount:27},
            {x:15,y:89,w:20,h:76,amount:49},
            {x:-6,y:86,w:44,h:42,amount:41},
            {x:2,y:14,w:64,h:33,amount:48},
            {x:48,y:-5,w:70,h:97,amount:40},
            {x:-10,y:-97,w:71,h:80,amount:29},
            {x:-45,y:0,w:80,h:20,amount:47},
        ];
        // draw gradients
        fill(41, 147, 171, 3);
        pushMatrix();
            translate(x, y);
            scale(s);
            
            for (var i = 0; i < (data.length > 0 ? data.length : 10); i++) {
                // draw random gradients
                if (data.length === 0) {
                    var x = random(-100, 50);
                    var y = random(-100, 150);
                    var w = random(20, 100);
                    var h = random(20, 100);
                    var amount = random(20, 50);
                    // print out random gradient values in order to find a good looking pattern
                    println("{x:"+floor(x)+",y:"+floor(y)+",w:"+floor(w)+",h:"+floor(h)+",amount:"+floor(amount)+"},");
                    // draw
                    circleGradient(x, y, w, h, amount);
                }
                // draw predefined gradients
                else { circleGradient(data[i]); }
            }
            fill(41, 171, 171, 5);
            circleGradient(-70, -10, 40, 100, 30);
        popMatrix();
        // apply post processor bluring
        filter(BLUR, 4);
        // return image
        return get(0, 0, width, height);
    },
};

// graphics for junk
var junk = {
    stoplight: function(x, y, s) {
        graphics(x, y, s, function() {
            rotate(-27);
            var pallete = {
                main: color(50, 71, 53),
                shadow: color(32, 46, 34),
                stroke: color(50),
                weight: 1.5,
            };
            // main frame
            fill(pallete.main);
            stroke(pallete.stroke);
            strokeWeight(pallete.weight);
            rect(0, 0, 35, 90);
            // frame shadow
            fill(pallete.shadow);
            noStroke();
            beginShape();
                vertex(0, 20);
                vertex(25, 20);
                vertex(10, 45);
                vertex(25, 45);
                vertex(10, 70);
                vertex(25, 70);
                vertex(35/2, 90);
                vertex(0, 90);
            endShape();
            beginShape();
                vertex(0, 20);
                vertex(35/2-21/2, 20);
                vertex(8, 8);
                vertex(35/2+2, 6);
                vertex(35/2+2, 8);
                vertex(29, 4);
                vertex(35, 55);
                vertex(35, 0);
                vertex(0, 0);
            endShape();
            // splotch of non-shadow on frame
            fill(pallete.main);
            beginShape();
                vertex(5, 7);
                vertex(35/2, 4);
                vertex(7, 3);
            endShape();
            // forward lights
            fill(pallete.main);
            ellipse(35/2, 20, 21, 21);
            ellipse(35/2, 45, 21, 21);
            ellipse(35/2, 70, 21, 21);
            fill(pallete.shadow);
            stroke(87, 49, 49);
            strokeWeight(2);
            ellipse(35/2, 20, 13, 13);
            ellipse(35/2, 45, 13, 13);
            ellipse(35/2, 70, 13, 13);
            // light cover (side)
            function cover(x, y) {
                var w = 25, h = 20;
                fill(pallete.main);
                stroke(pallete.stroke);
                strokeWeight(pallete.weight);
                pushMatrix();
                    translate(x, y);
                    // main shape
                    beginShape();
                        vertex(0, 0);
                        vertex(w*0.9, 0);
                        vertex(w/2, h/2);
                        vertex(w/2, h);
                        vertex(0, h);
                    endShape(CLOSE);
                    // shadow
                    fill(pallete.shadow);
                    noStroke();
                    beginShape();
                        vertex(0, 0);
                        vertex(w*0.25, 0);
                        vertex(w*0.3, h/2);
                        vertex(w*0.43, h*0.6);
                        vertex(w*0.43, h*0.9);
                        vertex(0, h*0.85);
                    endShape();
                popMatrix();
            }
            cover(36, 10);
            cover(36, 35);
            cover(36, 60);
            // join (frame to post)
            fill(pallete.shadow);
            stroke(pallete.stroke);
            strokeWeight(pallete.weight);
            beginShape();
                vertex(4, 0);
                vertex(4, -7);
                vertex(8, -7);
                vertex(10, -14);
                vertex(35-10, -14);
                vertex(35-8, -7);
                vertex(35-4, -7);
                vertex(35-4, 0);
            endShape(CLOSE);
            // join gradient
            noStroke();
            for (var i = 0; i < 27; i++) {
                fill(lerpColor(pallete.shadow, pallete.main, i/100*2.5));
                rect(i+4, -7, 1, 7);
            }
            // post
            fill(pallete.main);
            stroke(pallete.stroke);
            pushMatrix();
                translate(11, -14);
                beginShape();
                    vertex(0, 0);
                    vertex(0, -10);
                    vertex(-12, -15);
                    vertex(-35, 3);
                    vertex(-35, 127);
                    vertex(-50, 157);
                    vertex(-30, 182);
                    vertex(-30, 190);
                    vertex(-35, 195);
                    vertex(-62, 164);
                    vertex(-62, 150);
                    vertex(-48, 127);
                    vertex(-48, -3);
                    vertex(-12, -28);
                    vertex(13, -13);
                    vertex(12, 0);
                endShape(CLOSE);
                // post shadow
                fill(pallete.shadow, 150);
                noStroke();
                beginShape();
                    vertex(0, 0);
                    vertex(0, -10);
                    vertex(-12, -15);
                    vertex(-35, 3);
                    vertex(-43, 46);
                    vertex(-37, 43);
                    vertex(-39, 55);
                    vertex(-44, 67);
                    vertex(-44, 83);
                    vertex(-36, 115);
                    vertex(-48, 126);
                    vertex(-46, 135);
                    vertex(-50, 150);
                    vertex(-57, 148);
                    vertex(-60, 150);
                    vertex(-58, 155);
                    vertex(-52, 156);
                    vertex(-58, 158);
                    vertex(-59, 160);
                    vertex(-57, 164);
                    vertex(-52, 161);
                    vertex(-53, 169);
                    vertex(-50, 171);
                    vertex(-37, 186);
                    vertex(-36, 180);
                    vertex(-32, 188);
                    vertex(-30, 190);
                    vertex(-35, 195);
                    vertex(-62, 164);
                    vertex(-62, 150);
                    vertex(-48, 127);
                    vertex(-48, -3);
                    vertex(-12, -25);
                    vertex(6, -11);
                    vertex(6, -5);
                    vertex(12, -5);
                    vertex(12, 0);
                endShape(CLOSE);
            popMatrix();
        });
    },
    cardoor: function(x, y, s) {
        graphics(x, y, s, function() {
            
        });
    },
    bentmetalsheet: function(x, y, s) {
        graphics(x, y, s, function() {
            
        });
    },
    slideframe: function(x, y, s) {
        graphics(x, y, s, function() {
            var pallete = {
                main: color(31, 112, 80),
                slide: color(186, 186, 186),
                shadow: color(0), // not decided
            };
            
        });
    },
    mirror: function(x, y, s) {
        graphics(x, y, s, function() {
            
        });
    },
    trafficcone: function(x, y, s) {
        graphics(x, y, s, function() {
            
        });
    },
    parkingmeter: function(x, y, s) {
        graphics(x, y, s, function() {
            var pallete = {
                
            };
        });
    },
};


// create images (used more for stretching text)
var dsImg = createImage(150, 100, function() {
    textFont(createFont("GDBfont Bold"));
    fill(0);
    textAlign(LEFT, TOP);
    setTextWidth(105, "DS", 100);
    text("DS", 0, 0);
});
var teenImg = createImage(100, 100, function() {
    textFont(createFont("GDBfont Bold"));
    fill(255);
    textAlign(LEFT, TOP);
    setTextWidth(87, "TEEN", 50);
    text("TEEN", 0, 0);
});
var contentratedbyImg = createImage(300, 50, function() {
    textFont(createFont("GDBfont Bold"));
    fill(255);
    textAlign(LEFT, TOP);
    setTextWidth(225, "CONTENT RATED BY", 50);
    text("CONTENT RATED BY", 0, 0);
});
var esrbImg = createImage(100, 50, function() {
    textFont(createFont("GDBfont Bold"));
    fill(255);
    textAlign(LEFT, TOP);
    setTextWidth(58, "ESRB", 50);
    text("ESRB", 0, 0);
});


function title(x, y, s) {
    graphics(x, y, s, function() {
        
    });
}
function ds(extent) {
    var bulge = 12;
    var flat = 75;
    var margin = 10;
    // black background
    fill(0);
    stroke(130);
    strokeWeight(1);
    beginShape();
        vertex(0, 0);
        vertex(extent-bulge, 0);
        vertex(extent, mid.x-flat);
        vertex(extent, mid.y+flat);
        vertex(extent-bulge, height);
        vertex(0, height);
    endShape(CLOSE);
    // white main
    fill(220);
    noStroke();
    beginShape();
        vertex(0, 0);
        vertex(extent-bulge-margin, 0);
        vertex(extent-margin, mid.y-flat);
        vertex(extent-margin-bulge, mid.y-flat+20);
        vertex(extent-margin-bulge, mid.y+flat-20);
        vertex(extent-margin, mid.y+flat);
        vertex(extent-bulge-margin, height);
        vertex(0, height);
    endShape(CLOSE);
    // nintendo ds logo
    // all letters drawn sideways
    strokeCap(SQUARE);
    strokeJoin(ROUND);
    function n(x, y, s) {
        pushMatrix();
            translate(x, y);
            beginShape();
                vertex(s+2, s);
                vertex(0, s);
                vertex(s, 0);
                vertex(-2, 0);
            endShape();
        popMatrix();
    }
    function o(x, y, s) {
        pushMatrix();
            translate(x, y);
            beginShape();
                vertex(s/2, 0);
                vertex(s, 0);
                vertex(s, s*1.2);
                vertex(0, s*1.2);
                vertex(0, 0);
            endShape(CLOSE);
        popMatrix();
    }
    var ts = 20;
    stroke(0);
    strokeWeight(4);
    noFill();
    pushMatrix();
        translate(4, 47);
        scale(0.9);
        // 1st N
        n(20, 415, ts);
        // I
        pushMatrix();
            translate(20, 405);
            beginShape();
                vertex(-2, 0);
                vertex(ts+2, 0);
            endShape();
        popMatrix();
        // 2nd N
        n(20, 375, ts);
        // T
        pushMatrix();
            translate(20, 350);
            beginShape();
                vertex(0, 0);
                vertex(0, ts);
            endShape();
            beginShape();
                vertex(0, ts/2);
                vertex(ts, ts/2);
            endShape();
        popMatrix();
        // E
        pushMatrix();
            translate(20, 325);
            beginShape();
                vertex(0, 0);
                vertex(0, ts);
                vertex(ts/2, ts);
                vertex(ts/2, 0);
            endShape();
            beginShape();
                vertex(ts/2, ts);
                vertex(ts, ts);
                vertex(ts, 0);
            endShape();
        popMatrix();
        // 3rd N
        n(20, 300, ts);
        // D
        pushMatrix();
            translate(20, 273);
            beginShape();
                vertex(0, ts);
                vertex(0, ts/3);
                vertex(ts/3, 0);
                vertex((ts/3)*2, 0);
                vertex(ts, ts/3);
                vertex(ts, ts);
                vertex(0, ts);
                vertex(0, ts-2);
            endShape();
        popMatrix();
        // O in word
        strokeJoin(BEVEL);
        o(20, 243, ts);
        stroke(84, 84, 84);
        o(45, 243, ts);
        // DS
        textSize(70);
        fill(0);
        pushMatrix();
            translate(2, 242);
            rotate(-90);
            scale(1.3, 1);
            image(dsImg, 0, 0);
        popMatrix();
        // TM
        textAlign(CENTER, CENTER);
        setTextWidth(14, "TM", 15);
        pushMatrix();
            translate(62, 101);
            rotate(-90);
            text("TM", 0, 0);
        popMatrix();
    popMatrix();
}
function rating(x, y, s) {
    graphics(x, y, s, function() {
        // main area
        strokeJoin(BEVEL);
        stroke(255);
        fill(0);
        rect(0, -1, 70, 112);
        fill(255);
        // teen
        pushMatrix();
            scale(0.7, 0.5);
            image(teenImg, 6, 0);
        popMatrix();
        noStroke();
        // T
        rect(6, 17, 58, 65);
        textSize(75);
        fill(0);
        textAlign(CENTER, CENTER);
        pushMatrix();
            translate(70/2+4, 51);
            rotate(-17);
            text("T", 0, 0);
        popMatrix();
        // content rated by
        pushMatrix();
            translate(6, 79);
            scale(0.26, 0.75);
            image(contentratedbyImg, 0, 0);
        popMatrix();
        // esrb
        pushMatrix();
            translate(6, 92);
            scale(1, 0.7);
            image(esrbImg, 0, 0);
        popMatrix();
    });
}
function company(x, y, s) {
    graphics(x, y, s, function() {
        
    });
}
function ground(extent) {
    // clear canvas
    background(0);
    background(0, 0, 0, 0);
    // draw ground gradient
    noStroke();
    for (var i = 0, res = 2; i < extent; i += res) {
        fill(lerpColor(color(30, 92, 35), color(0), i/extent));
        rect(0, i, width, res);
    }
    // return image
    return get(0, 0, width, extent);
}
function sky() {
    // clear canvas
    background(0);
    background(0, 0, 0, 0);
    // sky gradient
    noStroke();
    for (var i = 0, res = 2; i < 100; i++) {
        fill(lerpColor(color(20), color(33, 77, 50), (i*res)/100));
        noStroke();
        rect(0, i*res, width, res+1);
    }
    // clouds
    fill(26, 77, 47);
    cloud(191, 24, 1.2, 25, 30, 3, 0);
    fill(33, 117, 86);
    cloud(89, 118, 0.67, 15, 15, 3, -180);
    // return image
    return get(0, 0, width, height);
}
function cityscape(x, y, s) {
    // clear canvas
    background(0);
    background(0, 0, 0, 0);
    // draw forward buildings
    fill(0);
    noStroke();
    pushMatrix();
        translate(x, y);
        scale(1, s);
        beginShape();
            vertex(width, height);
            vertex(-50, height);
            vertex(-50, 0);
            vertex(15, 0);
            vertex(15, 30);
            vertex(18, 30);
            vertex(18, -5);
            vertex(22, -5);
            vertex(22, -12);
            vertex(30, -12);
            vertex(30, -60);
            vertex(35, -60);
            vertex(35, -70);
            vertex(45, -70);
            vertex(45, -85);
            vertex(47, -85);
            vertex(47, -70);
            vertex(50, -70);
            vertex(50, -77);
            vertex(55, -77);
            vertex(55, -70);
            vertex(58, -70);
            vertex(60, -74);
            vertex(65, -74);
            vertex(67, -70);
            vertex(67, -62);
            vertex(75, -62);
            vertex(75, -56);
            vertex(80, -56);
            vertex(80, -7);
            vertex(85, -7);
            vertex(85, 10);
            vertex(87, 10);
            vertex(87, -94);
            vertex(100, -94);
            vertex(100, -91);
            vertex(104, -91);
            vertex(104, -100);
            vertex(112, -100);
            vertex(112, -91);
            vertex(115, -91);
            vertex(115, -94);
            vertex(119, -94);
            vertex(119, -110);
            vertex(121, -110);
            vertex(121, -94);
            vertex(135, -94);
            vertex(135, -11);
            vertex(139, -11);
            vertex(139, -70);
            vertex(151, -70);
            vertex(151, -87);
            vertex(189, -87);
            vertex(189, -70);
            vertex(201, -70);
            vertex(201, -130);
            vertex(210, -130);
            vertex(210, -155);
            vertex(235+15, -155);
            vertex(235+15, -143);
            vertex(250+15, -143);
            vertex(250+15, -91);
            vertex(253+15, -91);
            vertex(253+15, -112);
            vertex(268+15, -112);
            vertex(268+15, -86);
            vertex(271+15, -86);
            vertex(271+15, -129);
            vertex(292+15, -129);
            vertex(292+15, -91);
            vertex(295+15, -91);
            vertex(295+15, -109);
            vertex(350+15, -109);
            vertex(350+15, -64);
            vertex(352+15, -64);
            vertex(352+15, -106);
            vertex(354+15, -106);
            vertex(354+15, -120);
            vertex(361+15, -120);
            vertex(361+15, -134);
            vertex(364+15, -134);
            vertex(364+15, -120);
            vertex(366+15, -120);
            vertex(366+15, -128);
            vertex(368+15, -128);
            vertex(368+15, -122);
            vertex(375+15, -122);
            vertex(375+15, -113);
            vertex(381+15, -113);
            vertex(381+15, -152);
            vertex(390+15, -152);
            vertex(390+15, -149);
            vertex(394+15, -149);
            vertex(394+15, -158);
            vertex(401+15, -158);
            vertex(401+15, -149);
            vertex(404+15, -149);
            vertex(404+15, -155);
            vertex(407+15, -155);
            vertex(407+15, -178);
            vertex(409+15, -178);
            vertex(409+15, -155);
            vertex(420+15, -155);
            vertex(420+15, -151);
            vertex(423+15, -151);
            vertex(423+15, -91);
            vertex(428+15, -91);
            vertex(428+15, -132);
            vertex(438+15, -132);
            vertex(438+15, -147);
            vertex(478+15, -147);
            vertex(478+15, -132);
            vertex(491+15, -132);
            vertex(491+15, -94);
        endShape();
        // draw windows
        // wip
    popMatrix();
    // draw farther buildings
    // wip
    
    // return image
    return get(0, 0, width, height);
}


// images
var skyImg = sky();
var cityscapeImg = cityscape(100, mid.y-35, 1);
var groundImg = ground(150);
var sisselhaloImg = sissel.halo(381, 300, 1, 0.9);
var sisselghostImg = sissel.ghost(326, 168, 0.9);
var sisselpostgradientsImg = sissel.postgradients(381, 300, 0.9);
var sisseldeadImg = sissel.dead(320, 415, 0.9);


// main drawing
background(47, 89, 40);
image(skyImg, 0, 0);
image(cityscapeImg, 0, 0);
image(groundImg, 0, height-150);
junk.stoplight(127, 300, 1);
image(sisselhaloImg, 0, 0);
image(sisselghostImg, 0, 0);
image(sisselpostgradientsImg, 0, 0);
image(sisseldeadImg, 0, 0);
ds(100);
rating(128, 482, 0.85);


/** wow, already 1200+ lines of code **/




















