// My fourth time writing this game. I think this version pretty fun, although it does get repetitive after a little while.

// It also works on larger canvasses:
// https://www.khanacademy.org/computer-programming/-/6655590014566400?width=1200&height=800&editor=no

// The code itself is ugly. I made some poor foundational design decisions. It was a good learning experience though. I wrote the large majority of the game 3 years ago.

// Previous version: https://www.khanacademy.org/cs/-/6112572366684160


var LAGGING = !true; // Change to true to run a simplified version.


// TODO
//  - display powerups in use
//  - better visibility of off-screen players and ball
// 
// BUGS
// 


var P1_CONTROLS = "wasd";
var P2_CONTROLS = [UP, LEFT, DOWN, RIGHT];
var P3_CONTROLS = "ijkl";
var P4_CONTROLS = "8456";







(function() { return this; })().LoopProtector.prototype.leave = function() {};


















// If you're curious about making your own team:
//     I would start by tweaking one of the existing teams on line 540.
//     If you do make a team with a unique skin and AI, send me a message and I'll add it with credit of course.
// 
// Same goes for making your own map:
//     Starts on line 1865. There's some functions to help draw 3d shapes. It is a mess though, so good luck reverse engineering it.
//     Again if you do manage to make a unique map, I'll add it and give credit.
// 


var X_SCALE = width/600, Y_SCALE = height/400;
var MIN_POWER = 7.5, MAX_POWER = 75;
var MIN_SPEED = 0.3, MAX_SPEED = 0.8;
var MIN_JUMP = -5, MAX_JUMP = -8;

scale(X_SCALE, Y_SCALE);
smooth();
textFont(createFont("Trebuchet MS Bold"));
var theme = color(237, 208, 59);

var extend = function(obj, sub) {
    return function() {
        var c, s = sub.apply(function() {
            c = obj.apply({}, arguments);
            return c;
        }, arguments);
        for (var prop in s) {
            Object.defineProperty(c, prop, Object.getOwnPropertyDescriptor(s, prop));
        }
        return c;
    };
};
var Smooth = function(target, x, speed) {
    return (target-x) / speed;
};
var project = function(x, y, z) {
    var b = 400 / z;
    return [x*b, y*b, z*b];
};
var mouse = (function() {
    var pressed = false, released = false, selected = null,
        offsetX = 0, offsetY = 0, scaleX = 1, scaleY = 1;
    mousePressed = function() {
        pressed = true;
    };
    mouseOut = mouseReleased = function() {
        pressed = false;
        released = true;
    };
    return {
        get x() {
            return offsetX + mouseX/X_SCALE * scaleX;
        },
        get y() {
            return offsetY + mouseY/Y_SCALE * scaleY;
        },
        get pressed() {
            return pressed;
        },
        get released() {
            return released;
        },
        get selected() {
            return selected;
        },
        set selected(id) {
            selected = id;
        },
        update: function() {
            if (released) {
                released = false;
            }
            offsetX = 0;
            offsetY = 0;
            scaleX = 1;
            scaleY = 1;
        },
        translate: function(x, y) {
            offsetX += x;
            offsetY += y;
        },
        scale: function(x, y) {
            scaleX += x;
            scaleY += y;
        },
    };
})();
var keys = (function() {
    var pressed = {};
    keyPressed = function() {
        pressed[key.toString().toLowerCase()] = pressed[keyCode] = true;
    };
    keyReleased = function() {
        pressed[key.toString().toLowerCase()] = pressed[keyCode] = false;
    };
    return pressed;
})();
var image2 = function(img, x, y, w, h) {
    w = w || img.width;
    h = h || img.height;
    image(img, x, y, w/X_SCALE, h/Y_SCALE);
};
var get2 = function(x, y, w, h) {
    return get(x*X_SCALE, y*Y_SCALE, w*X_SCALE, h*Y_SCALE);
};


var logo = function(x, y, sz, col, i) {
    i = i === undefined ? 1 : i;
    pushMatrix();
    translate(x, y-0.044*sz);
    scale(sz/370);
    
    strokeCap(SQUARE);
    noFill();
    strokeWeight(20);
    stroke(col);
    
    arc(75, 220, 200, 200, 60, lerp(60, 135, min(i*15.5, 1)));// 0
    if (i*15.5 > 1) {
        line(85+cos(135)*lerp(100, 50, min((i*15.5-1)*2, 1)), 224+sin(135)*lerp(100, 50, min((i*15.5-1)*2, 1)), 85+cos(135)*100, 224+sin(135)*100);// 1
    }
    if (i*15.5 > 1.5) {
        arc(75, 220, 100, 100, lerp(135, 0, min(i*15.5-1.5, 1)), 135);// 1.5
    }
    if (i*15.5 > 2.5) {
        line(125, lerp(220, 70, min(i*15.5-2.5, 1)), 125, 221);// 2.5
    }
    if (i*15.5 > 3.5) {
        line(120, 80, lerp(120, 180, min((i*15.5-3.5)*2, 1)), 80);// 3.5
    }
    if (i*15.5 > 4) {
        line(175, 70, 175, lerp(70, 330, min((i*15.5-4)/2, 1)));// 4
    }
    if (i*15.5 > 6) {
        line(170, 320, lerp(170, 235, min((i*15.5-6)*2, 1)), 320);// 6
    }
    if (i*15.5 > 6.5) {
        line(225, lerp(330, 220, min(i*15.5-6.5, 1)), 225, 330);// 6.5
    }
    if (i*15.5 > 7.5) {
        line(220, 230, lerp(220, 310, min(i*15.5-7.5, 1)), 230);// 7.5
    }
    if (i*15.5 > 8.5) {
        line(300, 220, 300, lerp(225, 330, min(i*15.5-8.5, 1)));// 8.5
    }
    if (i*15.5 > 9.5) {
        line(290, 320, lerp(290, 360, min((i*15.5-9.5)*2, 1)), 320);// 9.5
    }
    if (i*15.5 > 10) {
        line(350, lerp(335, 70, min((i*15.5-10)/2, 1)), 350, 325);// 10
    }
    if (i*15.5 > 12) {
        line(lerp(360, 290, min((i*15.5-12)*2, 1)), 80, 360, 80);// 12
    }
    if (i*15.5 > 12.5) {
        line(300, 70, 300, lerp(70, 180, min(i*15.5-12.5, 1)));// 12.5
    }
    if (i*15.5 > 13.5) {
        line(lerp(310, 215, min(i*15.5-13.5, 1)), 170, 310, 170);// 13.5
    }
    if (i*15.5 > 14.5) {
        line(225, lerp(180, 70, min(i*15.5-14.5, 1)), 225, 180);// 14.5
    }
    
    
    popMatrix();
};
var txt = function(t, x, y, a) {
    fill(0, 35);
    text(t, x, y+2);
    fill(255, a || 255);
    text(t, x, y);
};
var Slider = function(x, y, w, onmove) {
    var amount = 0.5, over = 0, id = random(100);
    return {
        get amount() {
            return amount;
        },
        update: function() {
            if (dist(mouse.x, mouse.y, mouse.x, y) < 10 && mouse.x > x && mouse.x < x+w && (!mouse.selected || mouse.selected === id)) {
                if (mouse.x > x+w*amount-10 && mouse.x < x+w*amount+10) {
                    cursor("pointer");
                    over += Smooth(1, over, 10);
                }
                if (mouse.pressed) {
                    mouse.selected = id;
                }
            }
            if (mouse.selected === id) {
                cursor("pointer");
                if (mouse.released) {
                    mouse.selected = null;
                }
                amount = constrain((mouse.x-x)/w, 0, 1);
                amount = onmove(amount);
            } else {
                over += Smooth(0, over, 10);
            }
        },
        display: function() {
            this.update();
            strokeCap(SQUARE);
            strokeWeight(3);
            
            stroke(0, 35);
            line(x-19, y+2, x-11, y+2);
            line(x+w+19, y+2, x+w+11, y+2);
            line(x+w+15, y-2, x+w+15, y+6);
            
            stroke(255);
            line(x-19, y, x-11, y);
            line(x+w+19, y, x+w+11, y);
            line(x+w+15, y-4, x+w+15, y+4);
            line(x+w*amount, y, x+w, y);
            strokeWeight(4);
            stroke(lerpColor(255, theme, 0.4));
            line(x, y+1, x+w*amount, y+1);
            
            noStroke();
            fill(0, 35);
            ellipse(x+w*amount, y+over*1.5+1.5, 15, 15);
            strokeWeight(2);
            stroke(255, lerp(0, 255, over));
            fill(lerpColor(theme, 255, over/3));
            ellipse(x+w*amount, y, 15, 15);
        }
    };
};
var bar = function(amount, x, y, w) {
        strokeCap(SQUARE);
        strokeWeight(4);
        stroke(0, 35);
        line(x, y+2, x+w, y+2);
        stroke(255, 50);
        line(x+w*amount, y, x+w, y);
        stroke(theme);
        line(x, y, x+w*amount, y);
};
var Button = function(onclick) {
    var over = 0, pressed = 0;
    return {
        update: function(x, y, w, h, a) {
            var b = a*lerp(-1, 1, (mouse.y-y)/h);
            if (mouse.x+b > x && mouse.y > y && mouse.x < x+w-b && mouse.y < y+h) {
                cursor("pointer");
                over += Smooth(1, over, 8);
                if (mouse.pressed) {
                    pressed += Smooth(1, pressed, 6);
                } else {
                    pressed += Smooth(0, pressed, 6);
                }
                if (mouse.released) {
                    onclick();
                }
            } else {
                over += Smooth(0, over, 8);
            }
        },
        display: function(x, y, w, h, t, a) {
            this.update(x, y, w, h, a);
            noStroke();
            fill(0, 35);
            pushMatrix();
            translate(x, y);
            
            translate(0, lerp(1.7, 3, over-pressed/2));
            quad(a, 0, w+a, 0, w-a, h, -a, h);
            
            translate(0, -lerp(1.7, 3, over-pressed/2));
            fill(lerpColor(theme, 255, over/3-pressed/6));
            quad(a, 0, w+a, 0, w-a, h, -a, h);
            
            
            strokeWeight(2);
            if (!LAGGING) {
                for (var i = 0; i < w*2+h*2; i ++) {
                    var X, Y;
                    if (i < w) {
                        X = a+i;
                        Y = 0;
                    } else if (i < w+h) {
                        X = w+map(i, w, w+h, a, -a);
                        Y = i-w;
                    } else if (i < w*2+h) {
                        X = i-w-a-h;
                        Y = h;
                    } else {
                        X = map(i, w*2+h, w*2+h*2, a, -a);
                        Y = i-w*2-h;
                    }
                    stroke(255, (75-dist(X, Y, mouse.x-x, mouse.y-y))*2);
                    point(X, Y);
                }
            }
            
            textAlign(CENTER, CENTER);
            textSize(h/2);
            txt(t, w/2, h/2);
            popMatrix();
        }
    };
};
var Arrow = function(onclick) {
    var over = [0, 0];
    return {
        update: function(x, y, w, sz) {
            if (dist(abs(mouse.x-x)-w, mouse.y, 0, y) < sz/2) {
                cursor("pointer");
                var a = mouse.x > x;
                over[a*1] += Smooth(1, over[a*1], 10);
                if (mouse.released) {
                    onclick(a);
                }
            } else {
                over[0] += Smooth(0, over[0], 10);
                over[1] += Smooth(0, over[1], 10);
            }
        },
        display: function(t, x, y, w, sz) {
            this.update(x, y, w, sz);
            textSize(sz);
            textAlign(CENTER, CENTER);
            txt(t, x, y);
            
            var W = sz/5, offset = 7, h = sz/2.75;
            var s = 1.3;
            var Wl = lerp(W, W+s, over[0]), Wr = lerp(W, W+s, over[1]);
            var hl = lerp(h, h+s, over[0]), hr = lerp(h, h+s, over[1]);
            
            noStroke();
            fill(0, 35/2);
            var yl = y+over[0]*1.5+1.5, yr = y+over[1]*1.5+1.5;
            beginShape();
            vertex(x-w          , yl   );
            vertex(x-w+offset   , yl+hl);
            vertex(x-w+offset-Wl, yl+h);
            vertex(x-w       -Wl, yl   );
            vertex(x-w+offset-Wl, yl-hl);
            vertex(x-w+offset   , yl-hl);
            endShape();
            
            beginShape();
            vertex(x+w          , yr   );
            vertex(x+w-offset   , yr+hr);
            vertex(x+w-offset+Wr, yr+hr);
            vertex(x+w       +Wr, yr   );
            vertex(x+w-offset+Wr, yr-hr);
            vertex(x+w-offset   , yr-hr);
            endShape();
            
            strokeWeight(s);
            stroke(255, lerp(0, 255, over[0]));
            fill(lerpColor(theme, 255, over[0]/3));
            beginShape();
            vertex(x-w          , y   );
            vertex(x-w+offset   , y+hl);
            vertex(x-w+offset-Wl, y+hl);
            vertex(x-w       -Wl, y   );
            vertex(x-w+offset-Wl, y-hl);
            vertex(x-w+offset   , y-hl);
            vertex(x-w          , y   );
            endShape();
            
            stroke(255, lerp(0, 255, over[1]));
            fill(lerpColor(theme, 255, over[1]/3));
            beginShape();
            vertex(x+w          , y   );
            vertex(x+w-offset   , y+hr);
            vertex(x+w-offset+Wr, y+hr);
            vertex(x+w       +Wr, y   );
            vertex(x+w-offset+Wr, y-hr);
            vertex(x+w-offset   , y-hr);
            vertex(x+w          , y   );
            endShape();
        }
    };
};
var Particle = function(fadeTime, display) {
    var particles = [],
        update = function(particle, y) {
            particle.fade = (frameCount-particle.frame) / fadeTime;
            particle.vel[0] += particle.grav[0];
            particle.vel[1] += particle.grav[1];
            particle.pos[0] += particle.vel[0];
            particle.pos[1] += particle.vel[1];
            if (particle.pos[1] >= y) {
                particle.pos[1] = y;
                particle.vel[0] /= 1.04;
                particle.vel[1] = 0;
            }
            return particle;
        };
    return {
        add: function(pos, vel, grav, data) {
            particles.push({
                pos: pos,
                vel: vel,
                grav: grav,
                frame: frameCount,
                fade: 1,
                data: data
            });
        },
        display: function(y) {
            for (var i = 0; i < particles.length; i ++) {
                particles[i] = update(particles[i], y);
                display(particles[i]);
                if (particles[i].fade >= 1) {
                    particles.splice(i, 1);
                }
            }
        }
    };
};


var Team = function(team) {
    var img = team.display(),
    skins = [
        color(141, 85, 36),
        color(198, 134, 66),
        color(224, 172, 105),
        color(241, 194, 125),
        color(255, 219, 172),
        color(222, 176, 147),
        color(216, 162, 127),
        color(210, 148, 107),
        color(192, 142, 98),
        color(185, 129, 80),
    ],
    skin = random(skins.length)|0;
    image(img, 0, 0, 50, 50);
    noStroke();
    fill(0, 60);
    beginShape();
    vertex(25-25, 25);
    var s = 400;
    bezierVertex(25+cos(125)*s, 25+sin(125)*s, 25+cos(55)*s, 25+sin(55)*s, 25+25, 25);
    s = 25;
    bezierVertex(25+cos(55)*s, 25+sin(55)*s, 25+cos(125)*s, 25+sin(125)*s, 25-25, 25);
    endShape();
    img = get2(0, 0, 50, 50);
    
    background(0);
    fill(255);
    arc(25, 25, 50, 50, 0, 180);
    
    var maskImg = get2(0, 0, 50, 50);
    if (img) {
        img.mask(maskImg);
    }
    if (team.overlay) {
        team.overlay = team.overlay();
    }
    return {
        name: team.name,
        color: team.theme,
        display: function(x, y, sz, number, skin) {
            if (!sz) {
                return;
            }
            fill(skin);
            arc(x, y, sz*2, sz*2, 179, 361);
            imageMode(CENTER);
            image(img, x, y, sz*2, sz*2);
            textAlign(CENTER, CENTER);
            textSize(16);
            fill(0, 35);
            text(number, x, y+sz/2.5+2);
            fill(team.color);
            text(number, x, y+sz/2.5);
            if (team.overlay) {
                image(team.overlay, x-sz, y-sz, sz*6, sz*6);
            }
        },
        move: team.move
    };
},
Teams = [
    Team({
        name: "Training",
        color: 210,
        theme: 125,
        display: function() {
            noStroke();
            background(75);
            return get2(0, 0, 50, 50);
        },
        move: function(ball, p) {
            var speed, jump;
            return 0.5;
        }
    }),
    Team({
        name: "Birds",
        color: color(255, 200),
        theme: color(50, 70, 220),
        display: function() {
            noStroke();
            fill(40, 60, 180);
            rect(0, 0, 400, 400);
            textAlign(CENTER, CENTER);
            textSize(37);
            fill(0, 65);
            text("𝓑", 25, 35);
            return get2(0, 0, 50, 50);
        },
        move: function(ball, p) {
            var speed, jump;
            if (p.side === 1) {
                if (p.type === "goal") {
                    speed = lerp(MIN_SPEED, MAX_SPEED, 0.3);
                    jump = lerp(MIN_JUMP, MAX_JUMP, 0.4);
                    if (ball.pos[0] > 1050) {
                        if (ball.pos[1] < 310 && ball.pos[1] > 200 && p.canJump) {
                            p.jump(jump);
                        }
                        
                        if (p.pos[0] > ball.pos[0] + 35 && p.pos[0] > 1120) {
                            p.vel[0] -= speed;
                        } else {
                            p.vel[0] += speed;
                        }
                    } else if (p.pos[0] < 1160) {
                        p.vel[0] += speed;
                    } 
                }
                
                if (p.type === "field") {
                    speed = lerp(MIN_SPEED, MAX_SPEED, 0.5);
                    jump = lerp(MIN_JUMP, MAX_JUMP, 0.6);
                    if (p.pos[0]>ball.pos[0]+35) {
                        p.vel[0] -= speed;
                    } else {
                        p.vel[0] += speed;
                    }
                    
                    if (ball.pos[1] < 320 && dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < 180 && ball.pos[0] < p.pos[0] && p.canJump) {
                        p.jump(jump);
                    }
                }
            } else {
                if (p.type === "goal") {
                    speed = lerp(MIN_SPEED, MAX_SPEED, 0.3);
                    jump = lerp(MIN_JUMP, MAX_JUMP, 0.4);
                    if (ball.pos[0] < 150) {
                        if (ball.pos[1] < 310 && p.canJump) {
                            p.jump(jump);
                        }
                        if (p.pos[0] < ball.pos[0] - 35 && p.pos[0] < 80) {
                            p.vel[0] += speed;
                        } else {
                            p.vel[0] -= speed;
                        }
                    } else if (p.pos[0] > 40) {
                        p.vel[0] -= speed;
                    }
                }
            
                if (p.type === "field") {
                    speed = lerp(MIN_SPEED, MAX_SPEED, 0.5);
                    jump = lerp(MIN_JUMP, MAX_JUMP, 0.6);
                    if (p.pos[0] < ball.pos[0] - 35) {
                        p.vel[0] += speed;
                    } else {
                        p.vel[0] -= speed;
                    }
                    
                    if (ball.pos[1] < 320 && dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < 180 && ball.pos[0] > p.pos[0] && p.canJump) {
                        p.jump(jump);
                    }
                }
            }
            return p.type === "goal" ? 0.8 : 0.4;
        }
    }),
    Team({
        name: "Ewoks",
        color: color(160, 130, 110),
        theme: color(80, 60, 10),
        display: function() {
            noStroke();
            background(80, 60, 10);
            return get2(0, 0, 50, 50);
        },
        move: function(ball, p) {
            var jump = lerp(MIN_JUMP, MAX_JUMP, 0.5), speed = lerp(MIN_SPEED, MAX_SPEED, 0.6);
            if (p.side === 1) {
                if (p.type === "goal") {
                    speed = lerp(MIN_SPEED, MAX_SPEED, 0.3);
                    if (p.pos[1] > ball.pos[1] + 20 && ball.pos[1] > 560 && p.canJump) {
                        p.jump(jump);
                    } else if (p.pos[1] > ball.pos[1] && p.pos[0] < ball.pos[0] + 40 && p.canJump) {
                        p.jump(jump);
                    }
                    if (ball.pos[0] > 1085 && ball.pos[0] < p.pos[0] - 40) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] < 1085 || ball.pos[0] > 1085 && ball.pos[0] > p.pos[0] - 40) {
                        p.vel[0] += speed;
                    }
                } else {
                    if (dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < 120 && ball.pos[1] < p.pos[1] - 40 && ball.pos[0] < p.pos[0] && p.canJump) {
                        p.jump(jump);
                    }
                    if (ball.pos[0] < p.pos[0] - 30) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] > p.pos[0] - 30 && p.pos[0] < 1040) {
                        p.vel[0] += speed;
                    }
                }
            } else {
                if (p.type === "goal") {
                    speed = lerp(MIN_SPEED, MAX_SPEED, 0.3);
                    if (dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(90, 150) && ball.pos[0] > p.pos[0] && ball.pos[1] < p.pos[1] - 40 && p.canJump) {
                        p.jump(jump);
                    }
                    if (ball.pos[0] > 115 || ball.pos[0] < 115 && ball.pos[0] < p.pos[0] + 40) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] < 115 && ball.pos[0] > p.pos[0] + 40) {
                        p.vel[0] += speed;
                    }
                } else {
                    if (dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(90, 150) && ball.pos[1] < p.pos[1] - 40 && ball.pos[0] > p.pos[0] && p.canJump) {
                        p.jump(jump);
                    }
                    if (ball.pos[0] < p.pos[0] + 35 && p.pos[0] > 180) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] > p.pos[0] + 35) {
                        p.vel[0] += speed;
                    }
                }
            }
            return p.type === "goal" ? 0.7 : 0.4;
        },
        overlay: function() {
            background(0, 0);
            fill(0, 200);
            ellipse(18, 18, 7, 7);
            ellipse(32, 18, 7, 7);
            return get2(-75, -75, 150, 150);
        }
    }),
    Team({
        name: "x-AI",
        color: color(191, 176, 13),
        theme: color(191, 176, 13),
        display: function() {
            noStroke();
            fill(21, 73, 176);
            rect(0, 0, 50, 50);
            fill(lerpColor(color(21, 73, 176), color(191, 176, 13), 0.3));
            // fill(191, 176, 13);
            for(var i = 0; i < 50; i += 12.5) {
                for(var j = 0; j < 50; j += 12.5) {
                    rect(i, j, 6.25, 6.25);
                    rect(i+6.25, j+6.25, 6.25, 6.25);
                }
            }
            return get2(0, 0, 50, 50);
        },
        move: function(ball, p) {
            var speed, jump, move = 0;
            if (p.type === "goal") {
                speed = lerp(MIN_SPEED, MAX_SPEED, 0);
                jump = lerp(MIN_JUMP, MAX_JUMP, 0.75);
                if (p.side === 1) {
                    if (ball.pos[0] > p.pos[0] - 75 && ball.pos[1] < p.pos[1] - 25 && p.canJump) {
                        p.jump(constrain((ball.pos[1] - p.pos[1])/5,jump,0));
                    }
                    if(ball.pos[0] > 1100) {
                        var targ = ball.pos[0] + 30;
                        move = (targ - p.pos[0])/10;
                    } else {
                        var targ = 1150;
                        move = (targ - p.pos[0])/10;
                    }
                } else {
                    if (ball.pos[0] < p.pos[0] + 75 && ball.pos[1] < p.pos[1] - 25 && p.canJump) {
                        p.jump(constrain((ball.pos[1] - p.pos[1])/5,jump,0));
                    }
                    if (ball.pos[0] < 100) {
                        var targ = ball.pos[0] - 30;
                        move = (targ - p.pos[0])/10;
                    } else {
                        var targ = 50;
                        move = (targ - p.pos[0])/10;
                    }
                }
            } else {
                speed = lerp(MIN_SPEED, MAX_SPEED, 0.6);
                jump = lerp(MIN_JUMP, MAX_JUMP, 0.6);
                var addon = p.side * 25;
                
                if (p.side==="right") {
                    addon = p.pos[0] < 200 ? addon*1.5 : addon;
                } else {
                    addon = p.pos[0] > 1000 ? addon*1.5 : addon;
                }
                move = (ball.pos[0]+addon - p.pos[0]) / 10 / p.speed;
                if (p.side === "right") {
                    if (ball.pos[0]>p.pos[0]-75 && ball.pos[0]<p.pos[0] && ball.pos[1]>p.pos[1]-100 && ball.pos[1]<p.pos[1]-25 && p.canJump) {
                        p.jump(jump);
                    }
                } else if(ball.pos[0]>p.pos[0] && ball.pos[0]<p.pos[0]+75 && ball.pos[1]>p.pos[1]-100 && ball.pos[1]<p.pos[1]-25 && p.canJump) {
                        p.jump(jump);
                }
            }
            p.vel[0] += constrain(move, -speed, speed);
            return p.type === "goal" ? 0.75 : 0.3;
        }
    }),
    Team({
        name: "Symmetry FC",
        color: color(255, 225),
        theme: color(165, 42, 42),
        display: function() {
            noStroke();
            fill(165, 42, 42);
            rect(0, 0, 50, 50);
            return get2(0, 0, 50, 50);
        },
        move: function(ball, p) {
            var speed = lerp(MIN_SPEED, MAX_SPEED, 0.5), jump = lerp(MIN_JUMP, MAX_JUMP, 0.5);
            if (p.side === 1) {
                if (p.type === "goal") {
                    if (dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(90, 150) && ball.pos[0] < p.pos[0] && ball.pos[1] < p.pos[1] - 40 && p.canJump) {
                        p.jump(jump);
                    }
                    if (ball.pos[0] > 1085 && ball.pos[0] < p.pos[0] - 40) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] < 1085 && p.pos[0] > 1085) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] > 1085 && ball.pos[0] > p.pos[0] - 40) {
                        p.vel[0] += speed;
                    }
                } else {
                    if (dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(90, 150) && ball.pos[1] < p.pos[1] - 40 && ball.pos[0] < p.pos[0] && p.canJump) {
                        p.jump(jump);
                    }
                    if (ball.pos[0] < p.pos[0] - 30) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] > p.pos[0] - 30 && p.pos[0] < 1040) {
                        p.vel[0] += speed;
                    }
                }
            } else {
                if (p.type === "goal") {
                    if (dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(90, 150) && ball.pos[0] > p.pos[0] && ball.pos[1] < p.pos[1] - 40 && p.canJump) {
                        p.jump(jump);
                    }
                    if (ball.pos[0] < 115 && ball.pos[0] < p.pos[0] + 40) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] > 115 && p.pos[0] < 115) {
                        p.vel[0] += speed;
                    } else if (ball.pos[0] < 115 && ball.pos[0] > p.pos[0] + 40) {
                        p.vel[0] += speed;
                    }
                } else {
                    if (dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(90, 150) && ball.pos[1] < p.pos[1] - 40 && ball.pos[0] > p.pos[0] && p.canJump) {
                        p.jump(jump);
                    }
                    if (ball.pos[0] < p.pos[0] + 35 && p.pos[0] > 180) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] > p.pos[0] + 35) {
                        p.vel[0] += speed;
                    }
                }
            }
            return 0.5;
        }
    }),
    Team({
        name: "KA Pros",
        color: color(255, 225),
        theme: color(25, 11, 179),
        display: function() {
            noStroke();
            background(25, 11, 179);
            fill(0);
            ellipse(25, 25, 40, 40);
            return get2(0, 0, 50, 50);
        },
        move: function(ball, p) {
            var speed, jump;
            if (p.type === "goal") {
                speed = lerp(MIN_SPEED, MAX_SPEED, 0.3);
                jump = lerp(MIN_JUMP, MAX_JUMP, 0.35);
            } else {
                speed = lerp(MIN_SPEED, MAX_SPEED, 0.55);
                jump = lerp(MIN_JUMP, MAX_JUMP, 0.65);
            }
            if (p.side === 1) {
                if (p.type === "goal") {
                    if (dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(100, 150) && ball.pos[0] < p.pos[0] && ball.pos[1] < p.pos[1] - 60 && p.canJump) {
                        p.jump(jump);
                    }
                    if (ball.pos[0] > 1250 && ball.pos[0] < p.pos[0] - 40) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] < 1095 || ball.pos[0] > 1095 && ball.pos[0] > p.pos[0] - 50) {
                        p.vel[0] += speed;
                    }
                } else {
                    if (dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(90, 150) && ball.pos[1] < p.pos[1] - 30 && ball.pos[0] < p.pos[0] && p.canJump) {
                        p.jump(jump);
                    }
                    if (ball.pos[0] < p.pos[0] - 30) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] > p.pos[0] - 30 && p.pos[0] < 1040) {
                        p.vel[0] += speed;
                    }
                }
            } else {
                if (p.type === "goal") {
                    if (dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(90, 150) && ball.pos[0] > p.pos[0] && ball.pos[1] < p.pos[1] - 60 && p.canJump) {
                        p.jump(jump);
                    }
                    if (ball.pos[0] > 125 || ball.pos[0] < 125 && ball.pos[0] < p.pos[0] + 50) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] < 125 && ball.pos[0] > p.pos[0] + 50) {
                        p.vel[0] += speed;
                    }
                } else {
                    if (dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(90, 150) && ball.pos[1] < p.pos[1] - 40 && ball.pos[0] > p.pos[0] && p.canJump) {
                        p.jump(jump);
                    }
                    if (ball.pos[0] < p.pos[0] + 35 && p.pos[0] > 180) {
                        p.vel[0] -= speed;
                    } else if (ball.pos[0] > p.pos[0] + 35) {
                        p.vel[0] += speed;
                    }
                }
            }
            return p.type === "goal" ? 0.85 : 0.3;
        },
        overlay: function() {
            pushMatrix();
            translate(50, 50);
            scale(50/200);
            rotate(5);
            background(0, 0);
            fill(lerpColor(color(214, 47, 58), 0, 0.2));
            ellipse(0, -146, 12, 12);
            rect(0, -78, 160, 20, 40);
            fill(214, 47, 58);
            rect(-80, -78, 160, 20);
            arc(0, -77, 160, 140, 180, 360);
            fill(70);
            rect(-80, -68, 25, 10);
            fill(0, 60);
            arc(-80, -68, 50, 50, -90, 0);
            popMatrix();
            return get2(-50, -50, 150, 150);
        }
    }),
    Team({
        name: "Rangers",
        color: color(255, 255, 255),
        theme: color(255, 200, 0),
        display: function() {
            noStroke();
            fill(0, 4, 255);
            rect(0, 0, 400, 400);
            
            //logo{
            stroke(255, 200, 0);
            strokeWeight(2);
            ellipse(25, 36, 20, 20);
            
            pushMatrix();
            translate(25,36);
            rotate(15);
            
            noFill();
            arc(0, 0, 40, 10, -60, 240);
            arc(0, 0, 25, 3, -20, 200);
            popMatrix();
            //}
            
            noStroke();
            return get2(0, 0, 50, 50);
        },
        move: function(ball, p) {
            var s, j;
            if (p.type === "goal") {
                s = 0.4;
                j = 0.4;
            } else {
                s = 0.5;
                j = 0.6;
            }
            
            var speed = lerp(MIN_SPEED, MAX_SPEED, s);
            var jump = lerp(MIN_JUMP, MAX_JUMP, j);
            
            //if on right side
            if (p.side === 1) {
                //If goal keeper
                if (p.type === "goal") {
                    //JUMPING and FALLING
                    if(dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(100,175) && ball.pos[0] < p.pos[0]){

                        if(ball.pos[1] > p.pos[1]-25){
                            p.vel[1] += 0.5;
                        }
                        else if(ball.pos[1] < p.pos[1]-35 && p.canJump){
                            p.jump(jump);
                        }

                    }
                    
                    
                    //MOVING
                    if(dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < 100 && ball.pos[0] < p.pos[0]){
                        p.vel[0] -= speed;
                    }
                    else{
                        p.vel[0] += speed;
                    }
                }
                
                //if foward player
                else{
                    //JUMPING
                    if(dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(100, 150) && ball.pos[0]-15 < p.pos[0] && ball.pos[1] > p.pos[1] - 60 && p.canJump){
                        p.jump(jump);
                    }
                    
                    //MOVING
                    if(ball.pos[0]+30 > p.pos[0]){
                        p.vel[0] += speed;
                        
                        if(dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < 50 && p.canJump){
                            p.jump(jump);
                        }
                    }
                    else if(ball.pos[0] < p.pos[0]-20){
                        p.vel[0] -= speed;
                    }
                }
            }
            else{
                //If goal keeper
                if (p.type === "goal") {
                    //JUMPING and FALLING
                    if(dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(100,175) && ball.pos[0] > p.pos[0]){

                        if(ball.pos[1] > p.pos[1]-25){
                            p.vel[1] += 0.5;
                        }
                        else if(ball.pos[1] < p.pos[1]-35 && p.canJump){
                            p.jump(jump);
                        }

                    }
                    
                    
                    //MOVING
                    if(dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < 100 && ball.pos[0] > p.pos[0]){
                        p.vel[0] += speed;
                    }
                    else{
                        p.vel[0] -= speed;
                    }
                }
                
                //if other player
                else{
                    //JUMPING
                    if(dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < random(100, 150) && ball.pos[0]+15 > p.pos[0] && ball.pos[1] > p.pos[1] - 60 && p.canJump){
                        p.jump(jump);
                    }
                    
                    //MOVING
                    if(ball.pos[0]-30 < p.pos[0]){
                        p.vel[0] -= speed;
                        
                        if(dist(p.pos[0], p.pos[1], ball.pos[0], ball.pos[1]) < 50 && p.canJump){
                            p.jump(jump);
                        }
                    }
                    else if(ball.pos[0] > p.pos[0]+20){
                        p.vel[0] += speed;
                    }
                }
            }
            
            // Move with:  p.vel[0] += speed;
            // And jump with: p.jump(jump);
            
            return 1.5 - s - j; // Return the power of the player
        },
        overlay: function() {
            pushMatrix();
            translate(50, 50);


            background(0, 0);
            
            //eyes
            noStroke();
            fill(0, 150);
            ellipse(-8, -8, 5, 12);
            ellipse(8, -8, 5, 12);
            
            //antenna  
            fill(125, 125, 125);
            rect(12, -35, 4, 15, 2);
            
            //visor
            fill(255, 200, 0, 100);
            arc(0, 0, 55, 55, 180, 360);
            
            //side things on helmet
            noFill();
            stroke(125, 125, 125);
            strokeWeight(4);
            arc(0, 0, 52, 52, 170, 190);
            arc(0, 0, 52, 52, 350, 370);
            strokeWeight(2);
            arc(0, 0, 51, 51, 160, 200);
            arc(0, 0, 51, 51, 340, 380);
            
            //highlights
            stroke(255, 255, 255);
            strokeWeight(5);
            arc(0, 0, 40, 40, 270, 300);
            arc(0, 0, 40, 40, 320, 325);
            
            //shading
            stroke(0, 0, 0, 20);
            for (var i = 0; i < 8; i+=1) {
                strokeWeight(2+i*2);
                arc(i, 0, 48, 48, 90+i*15, 250-i*15);
            }
            popMatrix();
            
            return get2(-50, -50, 150, 150);
        }
    }),
    Team({
        name: "JBOTs",
        color: color(137, 180, 250),
        theme: color(137, 180, 250),
        display: function() {
            noStroke();
            fill(49, 50, 68);
            rect(0, 0, 400, 400);
            textAlign(CENTER, CENTER);
            textSize(37);
            fill(0, 65);
            logo(10, 20, 30, color(17, 17, 27));
            strokeWeight(5);
            stroke(30, 30, 46);
            ellipse(25, 25, 50, 50);
            return get2(0, 0, 50, 50);
        },
        move: function(ball, p) {
            var s, j;
            if (p.type === "goal") {
                s = 0.5;
                j = 0.5;
            } else {
                s = 0.5;
                j = 0.5;
            }
            
            var speed = lerp(MIN_SPEED, MAX_SPEED, s);
            var jump = lerp(MIN_JUMP, MAX_JUMP, j);
            
            var bx = ball.pos[0]+ball.vel[0];
            var by = ball.pos[1]+ball.vel[1];
            var px = p.pos[0]+p.vel[0];
            var py = p.pos[1]+p.vel[1];
            
            
            var poty = max(240, ball.pos[1]); // Potential Y
            var timeToReachY = (-ball.vel[1] + sqrt(pow(ball.vel[1], 2) + 2*ball.grav[1]*(poty-ball.pos[1]))) / ball.grav[1];
            var velxNew = ball.vel[0] + ball.grav[0]*timeToReachY;
            var potx = ball.pos[0] + velxNew*timeToReachY; // Potential X
            while (potx < 0 || potx > 1200) {
                if (potx > 1200) {
                    potx = (1200-(potx-1200));
                } else {
                    potx *= -1;
                }
            }
            
            var targ = [600-600*p.side, 350];
            var angle = atan2(targ[1]-poty, targ[0]-potx);
            var distance = dist(targ[0], targ[1], potx, poty);
            var impactDistance = (p.sz+ball.sz)*0.5 +
                dist(bx, by, px, py) / 5;
            var impactX = potx - impactDistance * cos(angle);
            var impactY = poty - impactDistance * sin(angle);
            
            var vy = p.vel[1];
            vy += poty < p.pos[1] ? jump : 0.5;
            var g = p.grav[1];
            var dy = poty - p.pos[1];
            var timeToReachImpactY = abs(dy / (vy + g))+7;
            
            var vx = p.vel[0];
            vx += potx > p.pos[0] ? speed : -speed;
            var dx = potx - p.pos[0];
            var timeToReachImpactX = abs(dx / vx);
            
            var active = false;
            if (p.side > 0) {
                if (p.type === "goal") {
                    if (potx > 900) { // Go for it!
                        active = true;
                    } else { // Let the fielder handle it
                        p.vel[0] += p.pos[0] < 1150 ? speed : -speed;
                    }
                } else if (p.type === "field") {
                    if (random(0, 100) < 1 && p.canJump) {
                        p.jump(jump);
                    }
                    if (potx < 900) { // Go for it!
                        active = true;
                    } else { // Let the goalie handle it
                        p.vel[0] += p.pos[0] < potx-600 ? speed : -speed;
                    }
                }
            } else {
                if (p.type === "goal") {
                    if (potx < 300) { // Go for it!
                        active = true;
                    } else { // Let the fielder handle it
                        p.vel[0] += p.pos[0] < 50 ? speed : -speed;
                    }
                } else if (p.type === "field") {
                    if (random(0, 100) < 1 && p.canJump) {
                        p.jump(jump);
                    } 
                    if (potx > 300) { // Go for it!
                        active = true;
                    } else { // Let the goalie handle it
                        p.vel[0] += p.pos[0] < potx+600 ? speed : -speed;
                    }
                }
            }
            
            if (active) {
                p.vel[0] += p.pos[0] < impactX ? speed : -speed;
            
                if (
                    p.canJump && 
                    poty+ball.sz/2 < p.pos[1]-p.sz/2 &&
                    ball.vel[0]*p.side > -5 &&
                    timeToReachImpactY > abs(timeToReachY) &&
                    timeToReachImpactX < timeToReachImpactY
                ) {
                    p.jump(jump);
                } else if (p.vel[1] > 0) {
                    p.vel[1] += 0.5;
                }
            
                // fill(255, 0, 0, 50);
                // ellipse(potx, poty, 25, 25);
                
                // fill(0, 255, 0, 100);
                // ellipse(impactX, impactY, p.sz*2, p.sz*2);
                
                // fill(0);
                // text(~~timeToReachImpactX+", "+~~timeToReachImpactY, impactX, impactY);
                // text(~~abs(timeToReachY), potx, poty);
            }
            
            return 1.5 - s - j; // Return the power of the player
        }
    }),
];


var shadow = function(x, y, sz, Y) {
    var z = Y-y;
    noStroke();
    (fill)(0, 75 - z/7);
    ellipse(x, Y, sz*2+z/20, sz*2/2.5+z/50);
};
var Eye = function(offset, sz) {
    var x = offset[0], y = offset[1],
        sz2 = sz/2,
        pos = offset,
        vel = [0, 0],
        grav = [0, 0.16],
        bounce = -0.9;
    return {
        update: function(that) {
            x = that.pos[0];
            y = that.pos[1];
            
            vel[0] += grav[0];
            vel[1] += grav[1];
            pos[0] += vel[0];
            pos[1] += vel[1];
            
            var d = sz-sz2;
            if (dist(pos[0], pos[1], x, y) > d) {
                var a = atan2(pos[1]-y, pos[0]-x);
                var target = [cos(a)*d, sin(a)*d];
                vel = [(target[0]-pos[0])/1000, (target[1]-pos[1])/1000];
                vel = [cos(a)*vel[1], sin(a)*vel[0]];
                pos = [x+target[0], y+target[1]];
            }
        },
        display: function(that) {
            noStroke();
            fill(255);
            ellipse(x+offset[0], y+offset[1], sz*2, sz*2);
            fill(0);
            ellipse(pos[0]+offset[0], pos[1]+offset[1], sz2*2, sz2*2);
        }
    };
};
var Ball = function(x, y, sz, mass) {
    var pos = [x, y],
        vel = [0, 0],
        grav = [0, 0.2],
        dot = function(a, b) {
            return a[0]*b[0] + a[1]*b[1];
        },
        mag = function(a) {
            return a[0]*a[0] + a[1]*a[1];
        },
        add = function(a, b) {
            return typeof b === "number" ? [a[0]+b, a[1]+b] : [a[0]+b[0], a[1]+b[1]];
        },
        sub = function(a, b) {
            return typeof b === "number" ? [a[0]-b, a[1]-b] : [a[0]-b[0], a[1]-b[1]];
        },
        mult = function(a, b) {
            return typeof b === "number" ? [a[0]*b, a[1]*b] : [a[0]*b[0], a[1]*b[1]];
        },
    rot = function(v, theta) {
        return [v[0]*cos(theta)-v[1]*sin(theta), v[0]*sin(theta)+v[1]*cos(theta)];
    };
    return {
        get pos() {
            return pos;
        },
        set pos(a) {
            pos = a;
        },
        get vel() {
            return vel;
        },
        set vel(a) {
            vel = a;
        },
        get grav() {
            return grav;
        },
        get sz() {
            return sz;
        },
        set sz(a) {
            sz = a;
        },
        get mass() {
            return mass;
        },
        set mass(a) {
            mass = a;
        },
        collide: function(that) {
            return dist(pos[0], pos[1], that.pos[0], that.pos[1]) <= sz+that.sz;
        },
        bounce: function(that) {
            var a = atan2(that.pos[1]-pos[1], that.pos[0]-pos[0]),
            D = (sz+that.sz-dist(pos[0], pos[1], that.pos[0], that.pos[1]))/2+0.01;
            pos = add(pos, [-D*cos(a), -D*sin(a)]);
            that.pos = add(that.pos, [D*cos(a), D*sin(a)]);
            var res = [vel[0]-that.vel[1], vel[1]-that.vel[1]],
                m1 = mass,
                m2 = that.mass,
                a = -atan2(that.pos[1]-pos[1], that.pos[0]-pos[0]),
                v1 = rot(vel, a),
                v2 = rot(that.vel, a);
            vel = rot([v1[0]*(m1-m2)/(m1+m2) + v2[0]*2*m2/(m1+m2), v1[1]], -a);
            that.vel = rot([v2[0]*(m2-m1)/(m1+m2) + v1[0]*2*m1/(m1+m2), v2[1]], -a);
        },
        updateVectors: function() {
            vel = add(vel, grav);
            pos = add(pos, vel);
        },
    };
};
var ball = (function(x, y, sz) {
    var polygon = function(points, type) {
        beginShape(type);
        for (var i = 0; i < points.length; i += 2) {
            vertex(points[i], points[i+1]);
        }
        endShape(CLOSE);
    },
    self = Ball(x, y, sz, 12),
    bounce = 0.8,
    themes = [
        function(x, y, sz, r) {
            pushMatrix();
            translate(x, y);
            scale(sz/200);
            rotate(r || x);
            translate(-200, -200);
            
            strokeJoin(ROUND);
            strokeWeight(7);
            stroke(30);
            fill(255);
            ellipse(200, 200, 400, 400);
            
            fill(30);
            polygon([127, 17, 126, 71, 209, 81, 255, 38, 204, 2]);
            polygon([74, 130, 101, 206, 60, 270, 12, 232, 23, 149]);
            polygon([230, 154, 309, 182, 300, 269, 218, 290, 176, 215]);
            polygon([327, 68, 341, 65, 379, 116, 395, 184, 352, 144]);
            polygon([96, 330, 182, 343, 224, 394, 150, 393, 95, 366]);
            polygon([338, 303, 382, 272, 362, 310, 337, 340, 299, 369]);
            
            polygon([
                126, 71, 74, 130,
                209, 81, 230, 154,
                255, 38, 327, 68,
                352, 144, 309, 182,
                300, 269, 338, 303,
                218, 290, 182, 343,
                176, 215, 101, 206,
                96, 330, 60, 270,
                23, 149, 14, 138,
                12, 232, 3, 235,
            ], LINES);
            rotate(-12);
            logo(158, 235, 70, 255, 1);
            popMatrix();
        }
    ], theme = 0;
    return Object.assign(self, {
        themes: themes,
        update: function(y, w, goal, addDirt) {
            self.updateVectors();
            var bounced = false;
            if (self.pos[1] >= y-sz) {
                bounced = true;
                addDirt(self);
                self.vel[0] /= 1.04;
                self.vel[1] *= -bounce;
                self.pos[1] = y-sz;
            }
            if (self.pos[0] <= sz && self.pos[1] < goal) {
                self.vel[0] *= -bounce;
                self.pos[0] = sz;
            }
            if (self.pos[0] >= w-sz && self.pos[1] < goal) {
                self.vel[0] *= -bounce;
                self.pos[0] = w-sz;
            }
            return bounced;
        },
        display: function() {
            var x = self.pos[0], y = self.pos[1];
            themes[theme](x, y, sz);
            noStroke();
            fill(0, 60);
            beginShape();
            vertex(x-sz, y);
            var s = sz/0.62;
            bezierVertex(x+cos(125)*s, y+sin(125)*s, x+cos(55)*s, y+sin(55)*s, x+sz, y);
            s = sz;
            bezierVertex(x+cos(55)*s, y+sin(55)*s, x+cos(125)*s, y+sin(125)*s, x-sz, y);
            endShape();
        }
    });
})(300, 200, 16);
var Player = extend(Ball, function(x, y, sz, mass, k, team, number, type, side) {
    var self = this(x, y, sz, mass),
        speed = 0.5, jump = 0.5, power = 0.5,
        jumping = false,
        jumps = 0,
        maxJumps = 2,
        team = team || 0,
        skins = [
            color(141, 85, 36),
            color(198, 134, 66),
            color(224, 172, 105),
            color(241, 194, 125),
            color(255, 219, 172),
            color(222, 176, 147),
            color(216, 162, 127),
            color(210, 148, 107),
            color(192, 142, 98),
            color(185, 129, 80),
        ],
        skin = random(skins.length)|0,
        eyes = [];
        // eyes = [Eye([-sz/2.2, -sz/2.5], sz/4), Eye([sz/2.2, -sz/2.5], sz/4)];
    return {
        get controls() {
            return k;
        },
        get type() {
            return type;
        },
        set type(a) {
            type = a;
        },
        get side() {
            return side;
        },
        set side(a) {
            side = a;
        },
        get team() {
            return team;
        },
        set team(a) {
            team = a;
        },
        get number() {
            return number;
        },
        set number(a) {
            number = a;
        },
        get speed() {
            return speed;
        },
        set speed(a) {
            speed = a;
        },
        get jumpPower() {
            return jump;
        },
        set jumpPower(a) {
            jump = a;
        },
        get power() {
            return power;
        },
        set power(a) {
            power = a;
            self.mass = lerp(MIN_POWER, MAX_POWER, power);
        },
        get canJump() {
            return jumps > 0;
        },
        set canJump(a) {
            jump = a;
        },
        get skins() {
            return skins;
        },
        resetJumps: function() {
            jumps = maxJumps;
        },
        jump: function(vel) {
            self.vel[1] = lerp(MIN_JUMP, MAX_JUMP, jump);
            jumps --;
        },
        move: function(players) {
            if (number === "AI") {
                /*
                old me: This is ugly, but seems like the easiest way
                later me: This is one of the biggest mistakes I made with this project
                newest me: I don't even know what I was talking about here
                */
                this.power = Teams[team].move(ball, this, players);
            }
            if (keys[k[0]] && jumps > 0 && !jumping) {
                this.jump(jump);
                jumping = true;
            }
            if (!keys[k[0]]) {
                jumping = false;
            }
            if (keys[k[1]]) {
                self.vel[0] -= lerp(MIN_SPEED, MAX_SPEED, speed);
            }
            if (keys[k[2]]) {
                self.vel[1] += 0.5;
            }
            if (keys[k[3]]) {
                self.vel[0] += lerp(MIN_SPEED, MAX_SPEED, speed);
            }
            self.vel[0] /= 1.08;
        },
        update: function(x, y, w, addDirt) {
            self.updateVectors();
            if (self.pos[1]+self.sz >= y) {
                addDirt(self);
                jumps = maxJumps;
                self.vel[1] = 0;
                self.pos[1] = y-self.sz;
            }
            if (self.pos[0] >= w-self.sz) {
                self.vel[0] *= -1;
                self.pos[0] = w-self.sz;
            }
            if (self.pos[0] <= x+self.sz) {
                self.vel[0] *= -1;
                self.pos[0] = x+self.sz;
            }
            for (var e = 0; e < eyes.length; e ++) {
                eyes[e].update(this);
            }
        },
        display: function(y) {
            if (dist(mouse.x, mouse.y, self.pos[0], self.pos[1]) < self.sz) {
                _clearLogs();
                // println("mass:\t" +self.mass);
            }
            noStroke();
            Teams[team].display(self.pos[0], self.pos[1], self.sz, number, skins[skin]);
            for (var e = 0; e < eyes.length; e ++) {
                eyes[e].display(this);
            }
        }
    };
});


var title = (function() {
    var img = false;
    return {
        draw: function(txt, x, y, sz, col) {
var ctx = createGraphics(600, 400, P2D);
ctx.textFont(createFont("Trebuchet MS Bold"), sz);
ctx.textAlign(CENTER, CENTER);
ctx.background(col);
var tw = ctx.textWidth(txt);
for (var i = 0; i < 255; i++) {
    ctx.stroke(0, 0, 0, i < 20 ? 50+i*6 : 160);
    ctx.line(x - tw/2-1, y + i + sz/5, x + tw, y + i + sz/5);
    ctx.line(x - tw/2-1, y - i + sz/5-1, x + tw, y - i + sz/5-1);
}
var a = ctx.get(x - tw/2, y - sz, tw, sz*3);

ctx.background(0);
for (var i = 0; i < 360; i+=20) {
    ctx.fill(255);
    ctx.text(txt, x + sin(i)*sz/20, y + cos(i)*sz/20 + sz/25);
    
    ctx.fill(0);
    ctx.text(txt, x + sin(i)*sz/20, y + cos(i)*sz/20);
}
var b = ctx.get(x - tw/2, y - sz, tw, sz*3);
a.mask(b);

ctx.background(0, 0);
ctx.textSize(sz-sz/5);
for (var i = 0; i < 360; i += 20) {
    ctx.fill(0, 30);
    ctx.text(txt, x + sin(i)*sz/10, y + cos(i)*sz/10 + sz/3);
}
ctx.filter(BLUR, 4);
var shadow = ctx.get();
image(shadow, 0, 0, 600, 400);

imageMode(CENTER);
textAlign(CENTER, CENTER);
for (var k = 7; k > 0; k --) {
    textSize(sz-k);
    for(var i = 0; i < 360; i+=20) {
        fill(col);
        text(txt, x + sin(i)*sz/20, y + cos(i)*sz/20 + k);
        
        image(a, x - 1, y - 1 + sz/2 + k, textWidth(txt)-k, sz*3-k);
    }
}
for (var i = 0; i < 360; i += 20) {
    textSize(sz);
    fill(col);
    text(txt, x + sin(i)*sz/20, y + cos(i)*sz/20 + k);
}
fill(0, 0, 0, 40);
text(txt, x, y+sz/25);

fill(255);
text(txt, x, y);
        },
        display: function(x, y) {
            if (!img) {
                background(0, 0);
                this.draw("Head Soccer", 300, 200, 80, color(77, 135, 209));
                img = get();
            } else {
                imageMode(CENTER);
                image(img, x, y, 600, 400);
            }
        }
    };
})();
var back = (function() {
    var img = false;
    return {
        draw: function() {
var d = 102;
// Ball shading
noFill();
background(0, 0);
strokeWeight(1);
for (var y = 0; y < d; y ++) {
    stroke(0, (d/1.5-y)/d*1.5*200);
    arc(300, 290, 150+d+15-y, 92+d+15-y, 0, 180);
}
for (var x = 300-d; x < 300+d; x ++) {
    for (var y = 290-d; y < 290+d; y ++) {
        if (dist(x, y, 300, 290) <= d) {
            stroke(15, 14, 0, 255-cos(dist(x, y, 290, 290-d/1.1)/1.9/d*90)*255);
            point(x-0.5, y-0.5);
            
            stroke(255, 250, 245,
                // max(255-cos(dist(x, y, 310, 430-d/1.1)/1.5/d*90)*255*2, 0)+
                max(255-cos(dist(x, y, 340, 430-d/1.1)/2/d*90)*255*1.5, 0)
            );
            point(x-0.5, y-0.5);
        }
    }
}
// filter(BLUR, 2);
var s = get2(300-d, 290-d, 300+d, 290+d);

// Ball
background(255);
noStroke();
ball.themes[0](300, 290, 100, -1);
image(s, 300-d, 290-d, 300+d, 290+d);
var b = get2(300-d, 290-d, 300+d, 290+d);

// Ball masking
background(0);
noStroke();
fill(255);
ellipse(300, 290, 196, 196);
var m = get2(300-d, 290-d, 300+d, 290+d);
b.mask(m);

// Grass
background(0);
strokeWeight(5);
for (var y = 0; y <= 220; y += 3) {
    for (x = 0; x < 600; x += 3) {
        var z = 100/y;
        stroke(lerpColor(0, color(
            24+noise((x-250)*z/9 , z*12)*12,
            90+noise((x-300)*z/10, z*13)*45,
            38+noise((x-350)*z/11, z*14)*19
        ), y/200+0.5));
        point(x, 220+y);
    }
}
stroke(255, 100);
strokeWeight(1);
for (var i = 0; i <= 220; i += 3) {
    for (var j = 0; j < 250-i; j ++) {
        // point(random(0, 600), 220+i);
    }
}
stroke(0, 100);
for (var i = 0; i <= 220; i += 3) {
    for (var j = 0; j < 250-i; j ++) {
        point(random(0, 600), 220+i);
    }
}

// Stadium
noStroke();
for (var s = 50, i = 0; i <= 610; i += s) {
    fill(random(255), random(255), random(255));
    rect(i, 235, s, 15);
}
for (var s = 50, i = 0; i <= 610; i += s) {
    for (var j = 0; j < 10; j ++) {
        fill(150, 190, 255, (10-j)*5);
        rect(i-j, 40-j, 25+j*2, 10+j*2, j*2);
    }
    fill(255);
    rect(i, 40, 25, 10);
}

// Crowd
for (var i = 0; i <= 500; i ++) {
    fill(random(255), random(255), random(255), 100);
    ellipse(random(0, 610), random(100, 160), 5, 5);
    ellipse(random(0, 610), random(170, 220), 5, 5);
    if (random() < 0.1) {
        fill(255);
        ellipse(random(0, 610), random(170, 200), 5, 5);
        ellipse(random(0, 610), random(100, 130), 5, 5);
    }
}
fill(102, 90, 71, 150);
for (var i = 0; i <= 800; i ++) {
    ellipse(random(0, 610), random(100, 160), 5, 5);
    ellipse(random(0, 610), random(170, 220), 5, 5);
}

// Goal lines
noFill();
stroke(255, 150);
strokeWeight(1);
for (var i = 0; i < 600; i += 10) {
    line(i, 80, i, 275);
    for (var j = 80; j < 275; j += 10) {
        var y = j+sin(i/600*180)*j/7;
        if (y < 275) {
            arc(i+5, y, 10, 3, 35, 145);
        }
    }
}
for (var i = 0; i < 600; i += 10) {
    line(i, 65, i, 80);
    for (var j = 65; j < 80; j += 3) {
        arc(i+5, j, 10, 3, 35, 145);
    }
}

// Goal
stroke(255);
strokeWeight(9);
line(0, 65, 600, 65);
strokeWeight(8);
line(0, 275, 600, 275);
line(0, 80, 600, 80);

stroke(0, 25);
line(0, 285, 600, 285);
line(12, 315, 600, 315);
line(-15, 285, 5, 316);
strokeWeight(1);
for (var i = 0; i < 600; i += 10) {
    line(i, 285, i+20, 315);
    for (var j = 285; j < 315; j += 3) {
        arc(i+5, j, 10, 3, 35, 145);
    }
}


strokeWeight(2);
for (var i = 0; i < 9; i ++) {
    (stroke)(0, i*3);
    line(0, 61+i, 600, 61+i);
    line(0, 271+i, 600, 271+i);
    line(0, 75+i, 600, 75+i);
}
filter(BLUR);

// Fog
strokeWeight(2);
for (var x = 0; x < 600; x += 2) {
    for (var y = 0; y < 300; y += 2) {
        stroke(150, 190, 255, (300-y)/900/noise(x/100, y/100) * 255);
        point(x, y);
        stroke(200, 220, 255, (300-y)/300 * sin(x/2-70)*255);
        point(x, y);
    }
}

// Field lines
strokeWeight(2);
stroke(255);
line(0, 290, 600, 290);

line(0, 310, 600, 310);


filter(BLUR);
noStroke();
fill(220);
ellipse(400, 385, 180, 40);

// Shadow
strokeWeight(2);
for (var s = 100, x = -s; x < s; x += 2) {
    for (var y = -s; y < s; y += 2) {
        stroke(0, 255-sqrt(
            pow(x*2, 2)+
            pow(y*4, 2)
        )/d/1.5*255);
        point(400+x, 385+y);
        point(400+x, 385+y);
    }
}
noStroke();
fill(0, 130);
pushMatrix();
translate(450, 400);
rotate(10);
ellipse(0, 0, 200, 80);
popMatrix();
filter(BLUR, 1.5);
fill(0, 25);
rect(0, 0, 600, 400);
image2(b, 400-d, 290-d);
        },
        display: function() {
            if (LAGGING) {
                background(33, 130, 42);
            } else if (!img) {
                this.draw();
                img = get();
            } else {
                imageMode(CORNER);
                image(img, 0, 0, 600, 400);
            }
        }
    };
})();
var Field = (function(fieldY, w) {
    var h = (400-fieldY)*2, x,
    _arc = function(X, Y, W, H, start, stop) {
        var ax = cos(start)*W, ay = sin(start)*H,
            bx = cos(stop)*W, by = sin(stop)*H,
            q1 = ax * ax + ay * ay, q2 = q1 + ax * bx + ay * by,
            k2 = (4/3) * (sqrt(2 * q1 * q2) - q2) / (ax * by - ay * bx),
            
            x2 = X + ax - k2 * ay,
            y2 = Y + ay + k2 * ax,
            x3 = X + bx + k2 * by,
            y3 = Y + by - k2 * bx,
            
            p1 = project((X+ax)/120*w-x, fieldY, fieldY+(Y+ay)/75*h),
            p2 = project(x2/120*w-x, fieldY, fieldY+y2/75*h),
            p3 = project(x3/120*w-x, fieldY, fieldY+y3/75*h),
            p4 = project((X+bx)/120*w-x, fieldY, fieldY+(Y+by)/75*h);
        bezier(p1[0]+x, p1[1], p2[0]+x, p2[1], p3[0]+x, p3[1], p4[0]+x, p4[1]);
    },
    _ellipse = function(X, Y, W, H) {
        _arc(X, Y, W, H, 0, 90);
        _arc(X, Y, W, H, 90, 180);
        _arc(X, Y, W, H, 180, 270);
        _arc(X, Y, W, H, 270, 360);
    },
    _shape = function() {
        var a = arguments;
        beginShape();
        for (var i = 0; i < a.length; i += 2) {
            var p = project(a[i]/120*w-x, fieldY, fieldY+a[i+1]/75*h);
            vertex(p[0]+x, p[1]);
        }
        endShape(CLOSE);
    },
    _rect = function(X, Y, W, H) {
        _shape(X, Y, X+W, Y, X+W, Y+H, X, Y+H);
    },
    _polygon = function() {
        var a = arguments;
        beginShape();
        for (var i = 0; i < a.length; i += 3) {
            var p = project(a[i]-x, a[i+1], a[i+2]);
            vertex(p[0]+x, p[1]);
        }
        endShape(CLOSE);
    },
    drawLines = function(X, c, c2) {
        x = X;
        
        fill(c);
        noStroke();
        for (var i = 0, s = 120/17*2; i < 120; i += s) {
            _shape(i, 0, i+s/2, 0, i+s/2, 75, i, 75);
        }
        
        stroke(c2);
        strokeWeight(2);
        noFill();
        
        _rect(0, 0, 60, 75);
        _ellipse(60, 37, 10, 10);
        _ellipse(60, 37.5, 0.5, 0.5);
        _rect(60, 0, 60, 75);
        _rect(0, 15.5, 18, 44);
        _rect(0, 31.5, 6, 12);
        _ellipse(12, 37.5, 0.5, 0.5);
        _arc(12, 37.5, 12, 12, -60, 60);
        _rect(102, 15.5, 18, 44);
        _rect(114, 31.5, 6, 12);
        _ellipse(108, 37.5, 0.5, 0.5);
        _arc(108, 37.5, 12, 12, 120, 240);
    },
    fields = [
        {
            name: "Stadium",
            display: function(X) {
                var y = Field().y;
                background(150, 200, 250);
                noStroke();
                fill(36, 135, 56);
                rect(0, project(-x, 400-h/2-10, 400+h/2)[1], w, h*2);
                
                noStroke();
                fill(210);
                _polygon(
                    -500, y-10, 430,
                    -500, y-290, 690,
                    w+500, y-290, 690,
                    w+500, y-10, 430
                );
                fill(106, 154, 216);
                for (var s = 300, i = -s*4; i < w+s*4; i += s) {
                    _polygon(
                        i, y-10, 430,
                        i+s/1.1, y-10, 430,
                        i+s/1.1, y-90, 510,
                        i, y-90, 510
                    );
                    _polygon(
                        i+s/2, y-110, 510,
                        i+s/2+s/1.1, y-110, 510,
                        i+s/2+s/1.1, y-190, 590,
                        i+s/2, y-190, 590
                    );
                    _polygon(
                        i, y-200, 600,
                        i+s/1.1, y-200, 600,
                        i+s/1.1, y-280, 680,
                        i, y-280, 680
                    );
                }
                fill(35);
                _polygon(
                    -500, y-90, 510,
                    w+500, y-90, 510,
                    w+500, y-110, 510,
                    -500, y-110, 510
                );
                fill(77, 103, 136);
                _polygon(
                    -500, y-10, 430,
                    w+500, y-10, 430,
                    w+500, y-40, 430,
                    -500, y-40, 430
                );
                _polygon(
                    -500, y-110, 505,
                    w+500, y-110, 505,
                    w+500, y-140, 505,
                    -500, y-140, 505
                );
                _polygon(
                    -500, y-290, 685,
                    w+500, y-290, 685,
                    w+500, y-320, 685,
                    -500, y-320, 685
                );
                fill(0, 45);
                _polygon(
                    w+500, y-85, 505,
                    -500, y-85, 505,
                    -500, y-90, 510,
                    w+500, y-90, 510
                );
                _polygon(
                    w+500, y-230, 630,
                    -500, y-230, 630,
                    -500, y-290, 680,
                    w+500, y-290, 680
                );
                for (var s = 250, i = -s*4; i < w+s*4; i += s) {
                    _polygon(
                        i, y-40, 430,
                        i+s/2, y-40, 430,
                        i+s/2, y-10, 430,
                        i, y-10, 430
                    );
                    _polygon(
                        i, y-140, 505,
                        i+s/2, y-140, 505,
                        i+s/2, y-110, 505,
                        i, y-110, 505
                    );
                    _polygon(
                        i, y-320, 685,
                        i+s/2, y-320, 685,
                        i+s/2, y-290, 685,
                        i, y-290, 685
                    );
                }
                drawLines(X, color(0, 255, 100, 25), 255);
            }
        },
        {
            name: "Night",
            display: function(X) {
                var y = Field().y;
                background(0, 5, 45);
                noStroke();
                fill(13, 36, 0);
                rect(0, project(-x, 400-h/2-10, 400+h/2)[1], w, h*2);
                
                // Benches
                strokeWeight(3);
                stroke(215, 235, 255);
                fill(10);
                _polygon(
                    -500, y-90, 510,
                    w+500, y-90, 510,
                    w+500, y-300, 590,
                    -500, y-300, 590
                );
                for (var s = 300, i = -s*4; i < w+s*4; i += s) {
                    _polygon(
                        i, y-12, 430,
                        i+s, y-12, 430,
                        i+s, y-90, 510,
                        i, y-90, 510
                    );
                }
                
                // Framing
                strokeJoin(ROUND);
                noFill();
                strokeWeight(3);
                stroke(75);
                _polygon(
                    -500, y-270, 510,
                    w+500, y-270, 510,
                    w+500, y-300, 590,
                    -500, y-300, 590
                );
                for (var s = 100, i = -s*4; i < w+s*4; i += s) {
                    _polygon(
                        i, y-270, 510,
                        i, y-170, 590,
                        i, y-300, 590,
                        i, y-320, 510
                    );
                    _polygon(
                        i, y-270, 510,
                        i-s, y-320, 510,
                        i, y-320, 510,
                        i-s, y-270, 510
                    );
                }
                
                // Lights
                noStroke();
                fill(20);
                for (var s = 100, i = -s*4; i < w+s*4; i += s) {
                    _polygon(
                        i-12, y-322, 510,
                        i+12, y-322, 510,
                        i+12, y-308, 510,
                        i-12, y-308, 510
                    );
                }
                fill(215, 235, 255, 200);
                for (var i = -s*4; i < w+s*4; i += s) {
                    _polygon(
                        i-10, y-320, 510,
                        i+10, y-320, 510,
                        i+10, y-310, 510,
                        i-10, y-310, 510
                    );
                }
                fill(255, 50);
                for (var i = -s*4; i < w+s*4; i += s) {
                    _polygon(
                        i+10, y-310, 510,
                        i-10, y-310, 510,
                        i-40, y-170, 400,
                        i+40, y-170, 400
                    );
                }
                var p = project(300+x, y-170, 400);
                strokeWeight(2);
                for (var i = 0, s = 150; i <= s; i += 2) {
                    stroke(20, i/s*255);
                    line(-300, p[1]-s+i, w+300, p[1]-s+i);
                }
                
                // More Benches
                strokeWeight(3);
                stroke(215, 235, 255);
                noFill();
                for (var s = 300, i = -s*4; i < w+s*4; i += s) {
                    _polygon(
                        i, y-90, 510,
                        i+s, y-90, 510,
                        i+s, y-170, 590,
                        i, y-170, 590
                    );
                }
                
                // Seats
                strokeWeight(2);
                stroke(255, 25);
                for (var s = 300, i = -s*4; i < w+s*4; i += s) {
                    for (var k = 15, j = 0; j < k; j ++) {
                        var Y = map(j, 0, k, y-90, y-170);
                        var Z = map(j, 0, k, 510, 590);
                        _polygon(
                            i+s/1.05, Y, Z,
                            i-s/1.05+s, Y, Z
                        );
                        Y = map(j, 0, k, y-12, y-90);
                        Z = map(j, 0, k, 430, 510);
                        _polygon(
                            i+s/1.05, Y, Z,
                            i-s/1.05+s, Y, Z
                        );
                    }
                }
                
                noStroke();
                fill(237, 208, 59);
                _polygon(
                    0, y-10, 430,
                    w, y-10, 430,
                    w, y-40, 430,
                    0, y-40, 430
                );
                fill(0, 245);
                textAlign(CENTER, CENTER);
                textSize(15);
                for (var s = 100, i = 0; i < w; i += s) {
                    var p = project(i+s/2-x, y-25, 430);
                    text("Blue Leaf", p[0]+x, p[1]);
                }
                
                drawLines(X, color(75, 25), color(215, 235, 255, 200));
            }
        },
        /*{
            name: "Forest",
            display: function(X) {
                var y = Field().y;
                background(220, 200, 150);
                noStroke();
                fill(76, 135, 86);
                rect(0, project(-x, 400-h/2-10, 400+h/2)[1], w, h*2);
                
                
                fill(128, 72, 51);
                _polygon(
                    -500, y-10, 430,
                    w+500, y-10, 430,
                    w+500, y-10, 1000,
                    -500, y-10, 1000
                );
                
                var trunk = function(y, z, sz) {
                    var w = map(sz, -75, 75, 5, 15);
                    fill(lerpColor(color(128, 72, 51), 0, 0.1));
                    var p = project(-x, y, z);
                    ellipse(p[0]+x, p[1], z/5, z/25);
                    
                    fill(lerpColor(color(36, 28, 27), color(12, 11, 10), map(z, 450, 650, 0, 1)));
                    _polygon(
                        -w*1.2, y, z,
                        w*1.2, y, z,
                        w, y-100-sz*2, z,
                        -w, y-100-sz*2, z
                    );
                };
                var tree = function(y, z, sz) {
                    fill(lerpColor(color(199, 124, 44), color(224, 70, 32), map(z, 450, 550, 0, 1)), 240);
                    _polygon(
                        -50, y-100-sz*2, z,
                        50, y-100-sz*2, z,
                        0, y-500-sz*10, z
                    );
                };
                var trunkColor = color(36, 28, 27), treeColor = color(224, 70, 32);
                var loop = function(callback, z) {
                    for (var s = 70, i = -s*2; i < w+s*2; i += s) {
                        var a = noise(i/100)-0.5, b = noise(i/10, z/100)-0.5;
                        b *= 150;
                        pushMatrix();
                        translate(i+b, y+b);
                        rotate(a*5);
                        callback(s, i, a, b, z);
                        popMatrix();
                    }
                };
                loop(function(s, i, a, b, z) {
                    trunk(-175, z-b, b);
                }, 600);
                loop(function(s, i, a, b, z) {
                    tree(-175, z-b, b);
                }, 600);
                loop(function(s, i, a, b, z) {
                    trunk(-125, z-b, b);
                }, 525);
                loop(function(s, i, a, b, z) {
                    tree(-125, z-b, b);
                }, 525);
                loop(function(s, i, a, b, z) {
                    trunk(-75, z-b, b);
                }, 450);
                loop(function(s, i, a, b, z) {
                    tree(-75, z-b, b);
                }, 450);
                
                fill(100, 100);
                strokeWeight(3);
                stroke(200);
                for (var s = 200, i = -s*4; i < w+s*4; i += s) {
                    _polygon(
                        i, y-10, 430,
                        i+s, y-10, 430,
                        i+s, y-140, 430,
                        i, y-140, 430
                    );
                }
                
                drawLines(X, color(125, 230, 150, 25), 255);
            }
        },*/
    ];
    return function(index) {
        if (index !== undefined) {
            return fields[index];
        } else {
            return {
                y: fieldY,
                width: w,
                height: h,
                length: fields.length
            };
        }
    };
})(370, 1200);
var arrow = function(x, y, sz, a) {
    pushMatrix();
    translate(x, y);
    rotate(a);
    line(-sz/1.5, 0, sz/1.5, 0);
    line(0, -sz/1.75, sz/1.5, 0);
    line(0, sz/1.75, sz/1.5, 0);
    popMatrix();
};
var icon = function(type, x, y, sz) {
    switch (type) {
        case "jump":
            stroke(0, 35);
            pushMatrix();
            translate(0, 2);
            strokeWeight(sz/12);
            var w = sz/4, h = sz/1.7, I = 5, s = h/I;
            line(x-w, y-h, x+w, y-h);
            line(x-w, y+h, x+w, y+h);
            for (var i = 0; i < I; i ++) {
                var S = s*i*2+s;
                line(x-w, y-h+S, x+w, y-h+S-s);
                line(x-w, y-h+S, x+w, y-h+S+s);
            }
            popMatrix();
            
            stroke(255);
            strokeWeight(sz/12);
            var w = sz/4, h = sz/1.7, I = 5, s = h/I;
            line(x-w, y-h, x+w, y-h);
            line(x-w, y+h, x+w, y+h);
            for (var i = 0; i < I; i ++) {
                var S = s*i*2+s;
                line(x-w, y-h+S, x+w, y-h+S-s);
                line(x-w, y-h+S, x+w, y-h+S+s);
            }
            break;
        case "speed":
            stroke(0, 35);
            pushMatrix();
            translate(0, 2);
            noFill();
            strokeWeight(sz/8);
            beginShape();
            vertex(x-sz/1.7, y+sz/3.5);
            vertex(x+sz/5, y+sz/3.5);
            vertex(x+sz/5, y+sz/2);
            vertex(x+sz/1.5, y);
            vertex(x+sz/5, y-sz/2);
            vertex(x+sz/5, y-sz/3.5);
            vertex(x-sz/1.7, y-sz/3.5);
            endShape();
            strokeWeight(sz/11);
            line(x-sz/1.9, y-sz/11, x+sz/10, y-sz/11);
            line(x-sz/1.3, y+sz/11, x+sz/10, y+sz/11);
            popMatrix();
            
            noFill();
            stroke(255);
            strokeWeight(sz/8);
            beginShape();
            vertex(x-sz/1.7, y+sz/3.5);
            vertex(x+sz/5, y+sz/3.5);
            vertex(x+sz/5, y+sz/2);
            vertex(x+sz/1.5, y);
            vertex(x+sz/5, y-sz/2);
            vertex(x+sz/5, y-sz/3.5);
            vertex(x-sz/1.7, y-sz/3.5);
            endShape();
            strokeWeight(sz/11);
            line(x-sz/1.9, y-sz/11, x+sz/10, y-sz/11);
            line(x-sz/1.3, y+sz/11, x+sz/10, y+sz/11);
            break;
        case "mass":
            stroke(0, 35);
            pushMatrix();
            translate(0, 2);
            strokeWeight(sz/4);
            fill(255);
            quad(
                x-sz/2.5, y-sz/4,
                x+sz/2.5, y-sz/4,
                x+sz/1.8, y+sz/2.3,
                x-sz/1.8, y+sz/2.3
            );
            strokeWeight(sz/10);
            noFill();
            ellipse(x, y-sz/2.25, sz/4, sz/4);
            
            textAlign(CENTER);
            textSize(sz/2);
            fill(lerpColor(255, 0, 0.3));
            text("kg", x, y+sz/4.5);
            popMatrix();
            
            stroke(255);
            strokeWeight(sz/4);
            fill(255);
            quad(
                x-sz/2.5, y-sz/4,
                x+sz/2.5, y-sz/4,
                x+sz/1.8, y+sz/2.3,
                x-sz/1.8, y+sz/2.3
            );
            strokeWeight(sz/10);
            noFill();
            ellipse(x, y-sz/2.25, sz/4, sz/4);
            
            textAlign(CENTER);
            textSize(sz/2);
            fill(lerpColor(255, 0, 0.3));
            text("kg", x, y+sz/4.5);
            break;
    }
};
var powerup = function(type, x, y, sz) {
    sz += sin(frameCount*5+x*5+y*5)*1.5;
    noStroke();
    fill(0, 68);
    ellipse(x, y+sz/12, sz*2.1, sz*2.1);
    strokeWeight(sz/8);
    switch (type) {
        case "jump":
            stroke(194, 218, 255);
            fill(30, 85, 186);
            ellipse(x, y, sz*2, sz*2);
            
            strokeWeight(sz/12);
            var w = sz/4, h = sz/1.7, I = 5, s = h/I;
            line(x-w, y-h, x+w, y-h);
            line(x-w, y+h, x+w, y+h);
            for (var i = 0; i < I; i ++) {
                var S = s*i*2+s;
                line(x-w, y-h+S, x+w, y-h+S-s);
                line(x-w, y-h+S, x+w, y-h+S+s);
            }
            break;
        case "speed":
            stroke(255, 196, 196);
            fill(184, 31, 31);
            ellipse(x, y, sz*2, sz*2);
            
            strokeWeight(sz/8);
            beginShape();
            vertex(x-sz/1.7, y+sz/3.5);
            vertex(x+sz/5, y+sz/3.5);
            vertex(x+sz/5, y+sz/2);
            vertex(x+sz/1.5, y);
            vertex(x+sz/5, y-sz/2);
            vertex(x+sz/5, y-sz/3.5);
            vertex(x-sz/1.7, y-sz/3.5);
            endShape();
            strokeWeight(sz/11);
            line(x-sz/1.9, y-sz/11, x+sz/10, y-sz/11);
            line(x-sz/1.3, y+sz/11, x+sz/10, y+sz/11);
            break;
        case "size":
            stroke(196, 255, 211);
            fill(52, 145, 60);
            ellipse(x, y, sz*2, sz*2);
            
            strokeWeight(sz/8);
            arrow(x+sz/2, y, sz/2.6, 0);
            arrow(x-sz/2, y, sz/2.7, 180);
            arrow(x, y+sz/2, sz/2.8, 90);
            arrow(x, y-sz/2, sz/2.7, -90);
            break;
        case "mass":
            stroke(255, 249, 196);
            fill(219, 186, 40);
            ellipse(x, y, sz*2, sz*2);
            
            strokeWeight(sz/4);
            fill(255, 249, 196);
            quad(
                x-sz/2.5, y-sz/4,
                x+sz/2.5, y-sz/4,
                x+sz/1.8, y+sz/2.3,
                x-sz/1.8, y+sz/2.3
            );
            strokeWeight(sz/10);
            noFill();
            ellipse(x, y-sz/2.25, sz/4, sz/4);
            
            textAlign(CENTER);
            textSize(sz/2);
            fill(219, 186, 40);
            text("kg", x, y+sz/4.5);
            break;
    }
};
var game = (function() {
    var scene = "menu",
    
    field = 0,
    mode = 0,
    powerupsEnabled = false,
    teams = [6, 7],
    p2 = Player(50, 300, 25, 30, P3_CONTROLS, 0, 3, "goal", -1),
    p0 = Player(250, 300, 25, 30, P1_CONTROLS, 0, 1, "field", -1),
    p1 = Player(350, 300, 25, 30, P2_CONTROLS, 0, 2, "field", 1),
    p3 = Player(550, 300, 25, 30, P4_CONTROLS, 0, 4, "goal", 1),
    players = [
        p2, p0, p1, p3
    ],
    statPresets = [
        {
            name: "Balanced",
            speed: 0.5,
            jump: 0.5,
            power: 0.5,
        }, {
            name: "Fast",
            speed: 0.9,
            jump: 0.3,
            power: 0.3,
        }, {
            name: "Strong",
            speed: 0.3,
            jump: 0.3,
            power: 0.9,
        }, {
            name: "Acrobatic",
            speed: 0.3,
            jump: 0.9,
            power: 0.3,
        }, {
            name: "Weak",
            speed: 0.7,
            jump: 0.7,
            power: 0.1,
        }, {
            name: "Grounded",
            speed: 0.7,
            jump: 0.1,
            power: 0.7,
        }, {
            name: "Slow",
            speed: 0.1,
            jump: 0.7,
            power: 0.7,
        },
    ],
    p0Stats = 0, p1Stats = 0, p2Stats = 0, p3Stats = 0,
    last = 0,
    positions = [650, 850, 950, 1150],
    camera = [300, 200],
    goals = [
        Ball(0, 234, 10, 1000),
        Ball(Field().width, 234, 10, 1000),
    ],
    
    gameover = false,
    score = [0, 0],
    time = 0,
    totalTime = 90, // Seconds
    countdown = 0,
    format = function(a, b, c, d) {
        var x = d ? (a|0) % b : (a / b)|0;
        while (x.toString().length < c) {
            x = "0" + x;
        }
        return x;
    },
    
    ease = 0,
    ease1 = 0,
    
    ai = function(x, team, type, side) {
        return Player(x, Field().y-25, 25, 30, "", team, "AI", type, side);
    },
    invisible = function(x, team, side) {
        return Player(x, Field().y-25, 0, 30, "", team, "AI", "goal", side);
    },
    
    lastPlayers = [ai(0, teams[0], "goal", -1), p0, p1, ai(0, teams[1], "goal", 1)],
    
    addDirt = function(obj) {
        if (abs(obj.vel[0]) > 0.9) {
            particles.dirt.add(
                [obj.pos[0], obj.pos[1]+obj.sz],
                [-obj.vel[0]/5+random(-1, 1), random(-abs(obj.vel[0]/1.5), 0)],
                obj.grav
            );
        }
        if (obj.vel[1] > 0.9) {
            for (var i = 0; i < 20; i ++) {
                particles.dirt.add(
                    [obj.pos[0], obj.pos[1]+obj.sz],
                    [-obj.vel[0]/5+random(-2, 2), random(-obj.vel[1]/2, 0)],
                    obj.grav
                );
            }
        }
    },
    particles = {
        dirt: Particle(20, function(particle) {
            noStroke();
            fill(97, 83, 58, 255-particle.fade*255);
            ellipse(particle.pos[0], particle.pos[1], 4, 4);
        }),
    },
    powerups = [],
    lastPowerup = 0,
    powerupInterval = 8, // Seconds
    powerupDuration = 8, // Also seconds
    applyPowerup = function(player, type, multiplier) {
        switch (type) {
            case "mass":
                multiplier *= 25;
                break;
            case "jump":
                multiplier *= 0.5;
                break;
            case "size":
                multiplier *= 10;
                break;
            case "speed":
                multiplier *= 0.5;
                break;
        }
        if (type === "jump") { type = "jumpPower"; }
        if (type === "size") { type = "sz"; }
        player[type] += multiplier;
    },
    
    transition = (function() {
        var x = 1, target = 0, c;
        return {
            get x() {
                return x;
            },
            run: function() {
                if (abs(target-x) > 0.01) {
                    x += Smooth(target, x, 5);
                } else {
                    target = 0;
                    if (typeof c === "function") {
                        c();
                        c = null;
                    }
                }
                
                noStroke();
                fill(255, 255*transition.x);
                rect(0, 0, 600, 400);
            },
            add: function(callback) {
                c = callback;
                target = 1;
            }
        };
    })(),
    
    
    sliders = [
        Slider(85, 175, 100, function(amount) {
            amount = constrain(amount, 0, 1.5-p0.speed-p0.jumpPower);
            p0.power = amount;
            return amount;
        }),
        Slider(85, 225, 100, function(amount) {
            amount = constrain(amount, 0, 1.5-p0.power-p0.jumpPower);
            p0.speed = amount;
            return amount;
        }),
        Slider(85, 275, 100, function(amount) {
            amount = constrain(amount, 0, 1.5-p0.power-p0.speed);
            p0.jumpPower = amount;
            return amount;
        }),
        Slider(415, 175, 100, function(amount) {
            amount = constrain(amount, 0, 1.5-p1.speed-p1.jumpPower);
            p1.power = amount;
            return amount;
        }),
        Slider(415, 225, 100, function(amount) {
            amount = constrain(amount, 0, 1.5-p1.power-p1.jumpPower);
            p1.speed = amount;
            return amount;
        }),
        Slider(415, 275, 100, function(amount) {
            amount = constrain(amount, 0, 1.5-p1.power-p1.speed);
            p1.jumpPower = amount;
            return amount;
        })
    ],
    _field = Arrow(function(a) {
        field = (field+Field().length+a*2-1)%Field().length;
    }),
    _mode = Arrow(function(a) {
        mode = (mode+a*2+3)%4;
        switch (mode) {
            case 0:
                positions = [650, 850, 950, 1150];
                break;
            case 1:
                positions = [550, 850, 950, 1250];
                break;
            case 2:
                positions = [550, 850, 950, 1150];
                break;
            case 3:
                positions = [650, 850, 950, 1250];
                break;
        }
        if (positions[0] < 600) {
            players[0].number = "AI";
        }
        if (positions[3] > 1200) {
            players[3].number = "AI";
        }
    }),
    _powerups = Arrow(function(a) {
        powerupsEnabled = !powerupsEnabled;
    }),
    team1 = Arrow(function(a) {
        teams[0] = (teams[0]+Teams.length+a*2-1)%Teams.length;
        if (teams[0] === teams[1]) {
            teams[0] = (teams[0]+Teams.length+a*2-1)%Teams.length;
        }
        players[0].team = teams[0];
        players[1].team = teams[0];
    }),
    team2 = Arrow(function(a) {
        var l = Teams.length;
        teams[1] = (teams[1]+Teams.length+a*2-1)%Teams.length;
        if (teams[0] === teams[1]) {
            teams[1] = (teams[1]+Teams.length+a*2-1)%Teams.length;
        }
        players[2].team = teams[1];
        players[3].team = teams[1];
    }),
    _p0Stats = Arrow(function(a) {
        p0Stats = (p0Stats+statPresets.length+a*2-1)%statPresets.length;
        p0.speed = statPresets[p0Stats].speed;
        p0.jumpPower = statPresets[p0Stats].jump;
        p0.power = statPresets[p0Stats].power;
    }),
    _p1Stats = Arrow(function(a) {
        p1Stats = (p1Stats+statPresets.length+a*2-1)%statPresets.length;
        p1.speed = statPresets[p1Stats].speed;
        p1.jumpPower = statPresets[p1Stats].jump;
        p1.power = statPresets[p1Stats].power;
    }),
    _p2Stats = Arrow(function(a) {
        p2Stats = (p2Stats+statPresets.length+a*2-1)%statPresets.length;
        p2.speed = statPresets[p2Stats].speed;
        p2.jumpPower = statPresets[p2Stats].jump;
        p2.power = statPresets[p2Stats].power;
    }),
    _p3Stats = Arrow(function(a) {
        p3Stats = (p3Stats+statPresets.length+a*2-1)%statPresets.length;
        p3.speed = statPresets[p3Stats].speed;
        p3.jumpPower = statPresets[p3Stats].jump;
        p3.power = statPresets[p3Stats].power;
    }),
    
    
    setupMenu = function() {
        score = [0, 0];
        time = 0;
        scene = "menu";
    },
    menu = Button(function() {
        if (scene === "credits") {
            setupMenu();
        } else {
            transition.add(setupMenu);
        }
    }),
    
    setupSetup = function() {
        positions = [50, 250, 350, 550];
        scene = "setup";
        players = [
            p2, p0, p1, p3
        ];
        ball.pos[0] = 300;
        ball.vel[0] = 0;
        for (var i = 0; i < players.length; i ++) {
            players[i].pos[0] = positions[i];
            players[i].vel[0] = 0;
        }
    },
    setup = Button(function() {
        if (scene === "menu") {
            transition.add(setupSetup);
        } else {
            setupSetup();
        }
    }),
    team = Button(function() {
        positions = [650, 850, 950, 1150];
        switch (mode) {
            case 1:
                positions[0] = 550;
                positions[3] = 1250;
                break;
            case 2:
                positions[0] = 550;
                break;
            case 3:
                positions[3] = 1250;
                break;
        }
        
        scene = "team";
        players = lastPlayers;
        ball.pos[0] = 900;
        ball.vel[0] = 0;
        for (var i = 0; i < players.length; i ++) {
            var p = players[i];
            if (!p.sz) {
                players[i] = Player(positions[i], Field().y-25, 25, 30, p.controls, p.team, p.number, p.type, p.side);
            }
            p.pos[0] = positions[i];
            // p.pos[1] = Field().y;
            p.vel[0] = 0;
        }
        players[0].team = teams[0];
        players[1].team = teams[0];
        players[2].team = teams[1];
        players[3].team = teams[1];
    }),
    help = Button(function() {
        scene = "help";
    }),
    credits = Button(function() {
        scene = "credits";
    }),
    resetGame = function() {
        var w = Field().width;
        if (players[0].pos[0] < 600 && scene === "team") {
            players[0] = invisible(60, teams[0], -1);
        }
        if (players[3].pos[0] > 1200 && scene === "team") {
            players[3] = invisible(w-60, teams[1], 1);
        }
        scene = "game";
        positions = [60, w/2-100, w/2+100, w-60];
        for (var i = 0; i < players.length; i ++) {
            players[i].pos = [positions[i], Field().y-players[i].sz/2];
            players[i].vel = [0, 0];
        }
        ball.pos = [w/2, -100];
        ball.vel = [0, 0];
        powerups = powerups
            .filter(function(p) { return p.activated; });
        powerups.forEach(function(p) { p.activated = 1; });
        countdown = millis();
        gameover = false;
    },
    game = Button(function() {
        ease1 = 0;
        score = [0, 0];
        time = 0;
        resetGame();
    }),
    resume = Button(function() {
        scene = "game";
    });
    return {
        stats: function() {
            pushMatrix();
            ease1 += Smooth(1, ease1, 10);
            translate(0, lerp(-50, 0, ease1));
            
            fill(0, 35);
            rect(0, 0, 50, 37);
            
            fill(theme);
            rect(0, 0, 50, 33.5);
            
            fill(0, 35);
            quad(37, 0, 563, 0, 550, 37, 50, 37);
            
            fill(20);
            quad(40, 0, 560, 0, 550, 34, 50, 34);
            fill(Teams[teams[0]].color);
            quad(190, 0, 240, 0, 250, 34, 200, 34);
            fill(Teams[teams[1]].color);
            quad(410, 0, 360, 0, 350, 34, 400, 34);
            fill(255);
            quad(240, 0, 360, 0, 350, 34, 250, 34);
            
            textSize(25);
            
            fill(20);
            var t = map(time, 0, totalTime, 0, 90);
            text(format(t, 60, 2) + ":" + format(t, 60, 2, 1), 300, 17);
            
            txt(score[0], 220, 17);
            txt(score[1], 380, 17);
            txt(Teams[teams[0]].name, 120, 17);
            txt(Teams[teams[1]].name, 480, 17);
            
            
            if (dist(mouseX, mouseY, 21, 19) < 18) {
                cursor("pointer");
                if (mouse.pressed) {
                    scene = "pause";
                    ease = 0;
                }
            }
            fill(0, 35);
            rect(13, 9, 6, 19);
            rect(27, 9, 6, 19);
            fill(255);
            rect(11, 7, 6, 19);
            rect(25, 7, 6, 19);
            popMatrix();
        },
        credits: function() {
            ease += Smooth(0, ease, 10);
            
            menu.display(lerp(-150, 25, 1-ease), 25, 115, 35, "Back", -5);
            textAlign(CENTER, CENTER);
            textSize(30);
            txt("Credits", 300, lerp(-50, 45, 1-ease));
            var names = [
                "𝘉𝘭𝘶𝘦𝘣𝘪𝘳𝘥@Birdwatcher03",
                "Captain Argon@CaptainArgon",
                "xacer@xacer",
                "EWS@Symmetry1",
                "Preetham Sivalingam@Collab",
                "GᴀʟᴀxʏRᴀɴɢᴇʀ ✝ @CedricMCA"
            ];
            noStroke();
            for (var i = 0; i < Teams.length-2; i ++) {
                var x = 100+i * 200 % 600, y = 135+floor(i*200/600)*125,
                    name = names[i].split("@");
                x = lerp(-1000+x*16-y*56, x, 1-ease);
                Teams[i+1].display(x, y, 25, i+1, p0.skins[i*3%p0.skins.length]);
                txt(name[0], x, y+37);
                fill(255, 150);
                textSize(14);
                text("@"+name[1], x, y+53);
            }
            textSize(14);
            txt("Note: These AI were made for an earlier version of the game", 300, lerp(15000, 375, 1-ease), 200);
        },
        menu: function() {
            ease += Smooth(1, ease, 10);
            
            title.display(300, lerp(-100, 110, ease));
            setup.display(lerp(-150, 100, ease), 215, 115, 35, "Play", -5);
            credits.display(lerp(-1500, 100, ease), 300, 115, 35, "Credits", -5);
        },
        setup: function() {
            if (scene === "setup") {
                camera[0] += Smooth(300, camera[0], 10);
            }
            
            noStroke();
            fill(0, 45);
            rect(0, 0, 1200, 400);
            
            textSize(30);
            txt("Player Stats", 300, 45);
            
            menu.display(25, 25, 115, 35, "Menu", -5);
            team.display(460, 25, 115, 35, "Next", 5);
            
            
            textSize(23);
            txt("Player 1", 90, 165);
            txt("Player 2", 230, 165);
            txt("Player 3", 370, 165);
            txt("Player 4", 510, 165);
            
            _p0Stats.display(statPresets[p0Stats].name, 90, 195, 50, 15);
            _p1Stats.display(statPresets[p1Stats].name, 230, 195, 50, 15);
            _p2Stats.display(statPresets[p2Stats].name, 370, 195, 50, 15);
            _p3Stats.display(statPresets[p3Stats].name, 510, 195, 50, 15);
            
            pushMatrix();
            translate(10, 0);
            icon("mass", 35, 230, 11);
            icon("speed", 35, 260, 11);
            icon("jump", 35, 290, 11);
            bar(p0.power, 55, 230, 65);
            bar(p0.speed, 55, 260, 65);
            bar(p0.jumpPower, 55, 290, 65);
            
            translate(140, 0);
            icon("mass", 35, 230, 11);
            icon("speed", 35, 260, 11);
            icon("jump", 35, 290, 11);
            bar(p1.power, 55, 230, 65);
            bar(p1.speed, 55, 260, 65);
            bar(p1.jumpPower, 55, 290, 65);
            
            translate(140, 0);
            icon("mass", 35, 230, 11);
            icon("speed", 35, 260, 11);
            icon("jump", 35, 290, 11);
            bar(p2.power, 55, 230, 65);
            bar(p2.speed, 55, 260, 65);
            bar(p2.jumpPower, 55, 290, 65);
            
            translate(140, 0);
            icon("mass", 35, 230, 11);
            icon("speed", 35, 260, 11);
            icon("jump", 35, 290, 11);
            bar(p3.power, 55, 230, 65);
            bar(p3.speed, 55, 260, 65);
            bar(p3.jumpPower, 55, 290, 65);
            popMatrix();
            
            // Team
            textSize(30);
            txt("Match Settings", 900, 45);
            setup.display(625, 25, 115, 35, "Back", -5);
            game.display(1060, 25, 115, 35, "Start", 5);
            
            textSize(30);
            txt("Field", 745, 120);
            txt("Gamemode", 1055, 120);
            txt("Team 1", 745, 240);
            txt("Team 2", 1055, 240);
            
            _field.display(Field(field).name, 745, 160, 90, 23);
            // _mode.display(["2v2", "1v1", "1v2", "2v1"][mode*1], 1055, 160, 90, 23);
            _powerups.display(powerupsEnabled ? "Powerups" : "Normal", 1055, 160, 90, 23);
            team1.display(Teams[teams[0]].name, 745, 280, 90, 23);
            team2.display(Teams[teams[1]].name, 1055, 280, 90, 23);
            
            noFill();
            stroke(255, 200);
            strokeWeight(2);
            line(804, 357, 817, 362);
            line(815, 377, 817, 362);
            bezier(
                787, 372,
                802, 372,
                812, 367,
                817, 362
            );
            textSize(20);
            txt("Click!", 752, 371, 200);
        },
        team: function() {
            camera[0] += Smooth(-300, camera[0], 10);
            this.setup();
            
            for (var i = 0; i < players.length; i ++) {
                players[i].pos[0] += Smooth(positions[i], players[i].pos[0], 10);
                if (dist(mouse.x, mouse.y, players[i].pos[0], players[i].pos[1]) < players[i].sz) {
                    cursor("pointer");
                    if (mouse.released) {
                        var p = players[i],
                        types = [
                            Player(p.pos[0], p.pos[1], p.sz, p.mass, P1_CONTROLS, p.team, 1, p.type, p.side),
                            Player(p.pos[0], p.pos[1], p.sz, p.mass, P2_CONTROLS, p.team, 2, p.type, p.side),
                            Player(p.pos[0], p.pos[1], p.sz, p.mass, P3_CONTROLS, p.team, 3, p.type, p.side),
                            Player(p.pos[0], p.pos[1], p.sz, p.mass, P4_CONTROLS, p.team, 4, p.type, p.side),
                            ai(p.pos[0], p.team, p.type, p.side),
                        ], numbers = [1, 2, 3, 4, "AI"];
                        players[i] = types[(numbers.indexOf(players[i].number)+1)%types.length];
                        for (var j = 0; j < players.length; j ++) {
                            if (i !== j && players[i].number !== "AI" && players[i].number === players[j].number) {
                                players[i] = types[(numbers.indexOf(players[i].number)+1)%types.length];
                            }
                        }
                    }
                }
            }
        },
        game: function(cameraX, cameraY, bounced) {
            var mils = millis();
            if (mils-countdown < 3000) {
                textSize(125);
                txt(["GO!", "Set", "Ready"][(3-(mils-countdown)/1000)|0], 600, 200);
            }
            if (mils-countdown > 2000) {
                time ++;
            }
            camera[0] += Smooth(Field().width/2-ball.pos[0]-ball.vel[0]*10, camera[0], 10);
            camera[1] += Smooth(225-ball.pos[1]/2+abs(ball.vel[1]*5), camera[1], 10);
            
            for (var i = 0; i < goals.length; i ++) {
                if (goals[i].collide(ball)) {
                    goals[i].bounce(ball);
                }
            }
            
            popMatrix();
            this.stats();
            
            // Minimap
            /*
            pushMatrix();
            translate(255, 55);
            scale(120/1200);
            
            strokeWeight(10);
            stroke(0, 100);
            fill(45, 161, 68);
            rect(0, Field().y, 1200, 40);
            
            for (var i = 0; i < players.length; i ++) {
                fill(Teams[players[i].team].color);
                ellipse(players[i].pos[0], players[i].pos[1], players[i].sz*2, players[i].sz*2);
            }
            
            fill(Teams[teams[0]].color);
            rect(0, 234, 25, Field().y-234);
            
            fill(Teams[teams[1]].color);
            rect(1175, 234, 25, Field().y-234);
            
            fill(255);
            ellipse(ball.pos[0], ball.pos[1], ball.sz*2, ball.sz*2);
            
            noFill();
            stroke(255);
            rectMode(CENTER);
            var s = 200/cameraY;
            rect(600-cameraX, 400-cameraY, 600/s, 400/s);
            rectMode(CORNER);
            popMatrix();
            // */
            pushMatrix();
            
            
            if (time/60 >= totalTime) {
                gameover = true;
            }
            if (ball.pos[0]+ball.sz < 0 || ball.pos[0]-ball.sz > Field().width) {
                scene = "goal";
                ball.vel[0] = 0;
                ball.vel[1] = 0;
                ease = 0;
                score[(ball.pos[0]+ball.sz<0)*1] += 1;
                
                for (var i = 0; i < players.length; i ++) {
                    var a = atan2(players[i].pos[1]-ball.pos[1], players[i].pos[0]-ball.pos[0]),
                        x = cos(a), y = sin(a),
                        d = dist(players[i].pos[0], players[i].pos[1], ball.pos[0], ball.pos[1]);
                    players[i].vel[0] += x / sqrt(d) * 500;
                }
            }
            
            if (bounced && gameover) {
                scene = "over";
                ease = 0;
                ball.pos[0] = 300;
                ball.vel = [0, 0];
                positions = [50, 250, 350, 550];
                for (var i = 0; i < players.length; i ++) {
                    players[i].pos[0] = positions[i];
                    players[i].pos[1] = Field().y-players[i].sz;
                    players[i].vel = [0, 0];
                }
            }
            
            if (powerupsEnabled && mils - lastPowerup > powerupInterval*1000) {
                powerups.push({
                    activated: false,
                    type: ["size", "mass", "jump", "speed"][random(4)|0],
                    pos: [random(50, 1150), random(125, 325)],
                    sz: 12,
                });
                lastPowerup = mils;
            }
        },
        pause: function() {
            camera[0] += Smooth(300, camera[0], 10);
            camera[1] += Smooth(200, camera[1], 10);
            popMatrix();
            (fill)(0, ease*70);
            rect(0, 0, 600, 400);
            ease += Smooth(1, ease, 10);
            textSize(50);
            txt("Paused", 300, lerp(-50, 150, ease));
            menu.display(lerp(-150, 123, ease), 250, 115, 35, "Menu", -5);
            resume.display(lerp(750, 362, ease), 250, 115, 35, "Resume", 5);
            pushMatrix();
        },
        goal: function() {
            var p = players[last];
            camera[0] += Smooth(Field().width/2-p.pos[0]-p.vel[0]*10, camera[0], 10);
            camera[1] += Smooth(225-p.pos[1]/2+abs(p.vel[1]*5), camera[1], 10);
            
            ease += Smooth(1, ease, 10);
            popMatrix();
            (fill)(0, ease*70);
            rect(0, 0, 600, 400);
            this.stats();
            textSize(50);
            txt(Teams[teams[(ball.pos[0]+ball.sz<0)*1]].name+" scored!", lerp(-150, 300, ease), 200);
            textSize(20);
            txt("(Press space to continue)", lerp(-1050, 300, ease), 350);
            pushMatrix();
            
            if (keys[" "]) {
                resetGame();
            }
        },
        over: function() {
            camera[0] += Smooth(300, camera[0], 10);
            camera[1] += Smooth(200, camera[1], 10);
            popMatrix();
            (fill)(0, ease*70);
            rect(0, 0, 600, 400);
            ease += Smooth(1, ease, 10);
            textSize(50);
            txt(score[0] === score[1] ? "Draw" : Teams[teams[(score[0]<score[1])*1]].name+" Won!", lerp(-150, 300, ease), 110);
            textSize(25);
            txt(Teams[teams[0]].name+": "+score[0], lerp(-1050, 300, ease), 180);
            txt(Teams[teams[1]].name+": "+score[1], lerp(-10050, 300, ease), 235);
            menu.display(lerp(-150, 117.5, ease), 275, 115, 35, "Menu", -5);
            game.display(lerp(750, 367.5, ease), 275, 115, 35, "Rematch", 5);
            pushMatrix();
            lastPlayers = players.slice();
        },
        run: function() {
            pushMatrix();
            var cameraY = min(max(camera[1], 200*Y_SCALE), 400);
            if (~["setup", "team"].indexOf(scene)) {
                cameraY = 200;
            }
            var cy = (cameraY-200)*1.5;
            var cameraX = min(max(camera[0], -Field().width/2+300+cy), 300-cy);
            
            var bounced = false;
                
            if (~["menu", "help", "credits"].indexOf(scene)) {
                back.display();
                (fill)(0, 100-ease*100);
                rect(0, 0, 600, 400);
            } else {
                translate(300, 200);
                scale(200/cameraY);
                translate(cameraX-600, cameraY-400);
                if (scene === "team") {
                    mouse.translate(300-cameraX, 0);
                }
                Field(field).display(-cameraX+600);
                
                var x = 600-cameraX, w = Field().width, h = Field().height,
                    p = project(0/120*w-x, Field().y, Field().y+59.5/75*h),
                    p1 = project(0/120*w-x, Field().y-136, Field().y+59.5/75*h),
                    p2 = project(0/120*w-x, Field().y-136, Field().y+15.5/75*h);
                strokeWeight(10);
                stroke(255);
                strokeCap(SQUARE);
                line(p[0]+x, p[1], p1[0]+x, p1[1]);
                strokeCap(ROUND);
                line(p1[0]+x, p1[1], p2[0]+x, p2[1]);
                
                p = project(120/120*w-x, Field().y, Field().y+59.5/75*h);
                p1 = project(120/120*w-x, Field().y-136, Field().y+59.5/75*h);
                p2 = project(120/120*w-x, Field().y-136, Field().y+15.5/75*h);
                strokeWeight(10);
                stroke(255);
                strokeCap(SQUARE);
                line(p[0]+x, p[1], p1[0]+x, p1[1]);
                strokeCap(ROUND);
                line(p1[0]+x, p1[1], p2[0]+x, p2[1]);
                
                noStroke();
                fill(255, 0, 0);
                var mils = millis();
                for (var i = 0; i < powerups.length; i ++) {
                    if (powerups[i].activated && mils-powerups[i].activated > powerupDuration*1000) {
                        applyPowerup(powerups[i].player, powerups[i].type, -1);
                        powerups.splice(i, 1);
                    } else if (!powerups[i].activated) {
                        powerup(powerups[i].type, powerups[i].pos[0], powerups[i].pos[1], powerups[i].sz);
                    }
                }
                
                
                shadow(ball.pos[0], ball.pos[1], ball.sz, Field().y);
                for (var i = 0; i < players.length; i ++) {
                    shadow(players[i].pos[0], players[i].pos[1], players[i].sz, Field().y);
                }
                ball.display();
                particles.dirt.display(Field().y);
                for (var i = 0; i < players.length; i ++) {
                    for (var j = 0; j < powerups.length; j ++) {
                        if (!powerups[j].activated && players[i].collide(powerups[j])) {
                            applyPowerup(players[i], powerups[j].type, 1);
                            powerups[j].activated = millis();
                            powerups[j].player = players[i];
                        }
                    }
                    if (players[i].collide(ball)) {
                        last = i;
                        if (players[i].pos[1]+players[i].sz >= Field().y && ball.pos[1] >= players[i].pos[1]) {
                            ball.vel[1] = -6;
                            ball.vel[0] = (ball.pos[0]-players[i].pos[0]+players[i].vel[0]) / 15;
                        }
                        players[i].bounce(ball);
                    }
                    for (var j = 0; j < players.length; j ++) {
                        if (j !== i && players[i].collide(players[j])) {
                            players[players[i].pos[1] < players[j].pos[1] ? i : j].resetJumps();
                            players[i].bounce(players[j]);
                        }
                    }
                    if (scene !== "team" && millis()-countdown > 2000) {
                        players[i].move(players);
                    }
                    players[i].display();
                }
                
                if (scene !== "pause") {
                    bounced = ball.update(
                        Field().y, ~["setup", "over"].indexOf(scene) ? 600 : Field().width,
                        ~["game", "goal"].indexOf(scene) ? 234 : 400,
                        addDirt
                    );
                    for (var i = 0; i < players.length; i ++) {
                        players[i].update(
                            0, Field().y,
                            ~["setup", "over"].indexOf(scene) ? 600 : scene === "team" ? 1300 : Field().width,
                            addDirt
                        );
                    }
                }
            }
            this[scene](cameraX, cameraY, bounced);
            popMatrix();
            
            transition.run();
        }
    };
})();

draw = function() {
    try {
        cursor("default");
        
        game.run();
        
        textAlign(BOTTOM, LEFT);
        textSize(10);
        txt("FPS: "+~~this.__frameRate, 5, 395, 200);
        
        mouse.update();
    } catch(e) {
        println(e);
    }
};
