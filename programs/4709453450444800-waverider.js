//JETSKI and SPEEDBOAT and RAFT 
    //Press RIGHT to move forward
    //Press UP to JUMP
    //Press SHIFT to use TURBO
    //gain speed for a larger jump

//HELICOPTER
    //Press UP to elevate
    //Press RIGHT to elevate and move forward
    //Press SHIFT to use TURBO

//AIRCRAFTCARRIER
    //CARRIER
        //Press RIGHT to move forward
        //Press SHIFT to launch aircraft
    //JET
        //Press RIGHT to gain speed
        //Press UP and DOWN to change altitude
        //Press SHIFT to use TURBO

//SUBMARINE
    //Press RIGHT to move forward
    //Press UP and DOWN to change depth
    //Press SHIFT to use TURBO

//SEAPLANE
    //Press RIGHT to gain speed
    //Press UP and DOWN to change altitude
    //Press SHIFT to use TURBO
    
//HOVERCRAFT
    //Press RIGHT to move forward
    //Press UP to JUMP
    //Press CTRL to hover
    //Press SHIFT to use TURBO
    
//Press "P" to Pause

//More vehicles coming in future updates!!!

//Settings//
var MaxSpeed = 100; 
var WaveHeight = 40;
var DisplayData = true;
var SpeedRunGoal = 800;
var TimeSelectRandom = true;
    var Morning = false;
    var Day = false;
    var Evening = false;
    var Night = false;
//



var SpeedRunGold = 50;
var SpeedRunSilver = 55;
var SpeedRunBronze = 65;
var pP = 300;
var pH = 300;
var grav = 1;
var jG = 1;
var pB = 0;
var pos = 0;
var speed = 0;
var air = false;
var jump = 0;
var wM = 400;
var StartHealth = 1;
var Health = 1;
var Damage = 0;
var score = 0;
var jUP = false;
var jDOWN = false;
var HS = 0;
var HH = 0;
var mH = 0;
var turbo = 0;
var boost = false;
var time = 0;
var d = 0;
var menu = true;
var titleScreen = true;
var Jetski = false;
var SpeedBoat = false;
var Helicopter = false;
var AircraftCarrier = false;
var Submarine = false;
var SeaPlane = false;
var Raft = false; 
var HoverCraft = false;
var Custom = false;
var Main = true;
var Trim = false;
var Hover = false;
var h = false;
var hC = 0;
var obstacles = false;
var oN = 0;
var buoyPOS = 420;
var buoy = false;
var buoyDestroyed = false;
var buoyP = false;
var buoyPT = false;
var birdPOS = 410;
var bird = false;
var birdDestroyed = false;
var birdLow = 0;
var birdP = false;
var birdPT = false;
var minePOS = 450;
var mine = 0;
var mineDestroyed = false;
var mineLow = false;
var mineP = false;
var minePT = false;
var HLxA = 0;
var HLxB = 0;
var HLyA = 0;
var HLyB = 0;
var versionHistory = false;
var vHonoff = false;
var versionHistory2 = false;
var water = true;
var acc = 2;
var jM = 30;
var jH = 0;
if (TimeSelectRandom === true) {
var tD = round(random(0, 3));
}
var textFlash = 0;
var textDiminish = 255;
var textDiminishA = 255;
var textDiminishB = 255;
var textDiminishC = 255;
var textDiminishD = 255;
var HealthFlash = 0;
var redH = 345;
var greenH = 345;
var blueH = 345;
var mRED = 0;
var mGREEN = 0;
var mBLUE = 0;
var tRED = 0;
var tGREEN = 0;
var tBLUE = 0;
var Style1 = true;
var Style2 = false;
var Style3 = false;
var light = false;
var lightonoff = false;
var lightColor = 1;
var Clouds = false;
var cPosA = 450;
var cPosB = 450;
var Carrier = false;
var Jet = false;
var SpeedRun = false;
var barrelonoff = false;
var barrels = false;
var bP = 0; 
var AC = 30;
var pE = 0;
var tSoff = 0;
var EndGame = false;
var PauseGame = false;
var Pauseonoff = false;
var keys = [];

var keyPressed = function(){keys[keyCode] = true;};
var keyReleased = function(){keys[keyCode] = false;};

var draw = function() {


    //Define Time of Day
    if (tD === 0) {
        Morning = true;
        Clouds = true;
    }
    if (tD === 1) {
        Day = true;
        Clouds = true;
    }
    if (tD === 2) {
        Evening = true;
        Clouds = true;
    }
    if (tD === 3) {
        Night = true;
        Clouds = true;
    }
    
    //Draw Time of Day
    noStroke();
    if (Morning === true) {
        background(119, 161, 161);
        fill(249, 250, 225);
        ellipse(75, 237, 70, 70);
        fill(89, 135, 96);
        ellipse(200, 500 + pE, 1000, 500);
        fill(255, 255, 255, 180);
    }
    if (Day === true) {
        background(189, 255, 255);
        fill(255, 242, 0);
        ellipse(250, 100, 70, 70);
        fill(2, 115, 19);
        ellipse(200, 500 + pE, 1000, 500);
        fill(255, 255, 255, 180);
    }
    if (Evening === true) {
        background(250, 136, 42);
        fill(250, 199, 45);
        ellipse(300, 245, 70, 70);
        fill(74, 102, 74);
        ellipse(200, 500 + pE, 1000, 500);
        fill(255, 150, 150, 180);
    }
    if (Night === true) {
        background(5, 4, 41);
        fill(252, 252, 252);
        ellipse(200, 150, 75, 75);
        ellipse(68, 200, 2, 2);
        ellipse(100, 100, 3, 3);
        ellipse(127, 193, 4, 4);
        ellipse(184, 68, 2, 2);
        ellipse(26, 184, 3, 3);
        ellipse(284, 91, 3, 3);
        ellipse(358, 148, 4, 4);
        ellipse(86, 272, 2, 2);
        ellipse(221, 203, 3, 3);
        ellipse(130, 100, 3, 3);
        ellipse(337, 193, 4, 4);
        ellipse(284, 78, 2, 2);
        ellipse(276, 284, 3, 3);
        ellipse(24, 91, 3, 3);
        ellipse(158, 248, 4, 4);
        ellipse(36, 212, 2, 2);
        ellipse(241, 3, 3, 3);
        fill(2, 79, 13);
        ellipse(200, 500 + pE, 1000, 500);
        fill(100, 100, 100, 180);
    }

    //Draw Clouds
    if (Clouds === true) {
        ellipse(cPosA, 100 + pE/4, 60, 60);
        ellipse(cPosA + 25, 100 + pE/4, 60, 60);
        ellipse(cPosA + 50, 100 + pE/4, 60, 60);
        ellipse(cPosA + 75, 100 + pE/4, 60, 60);
        
        ellipse(cPosB, 200 + pE/4, 60, 60);
        ellipse(cPosB + 25, 200 + pE/4, 60, 60);
        ellipse(cPosB + 50, 200 + pE/4, 60, 60);
        
       cPosA -= 0.1 + speed/150;
       cPosB -= 0.08 + speed/175;
       if (cPosA < -100) {
           cPosA = 450;
       }
       if (cPosB < -200) {
           cPosB = 450;
       }
    }
    
    //Sea Color
    strokeWeight(1);
    if (Morning === true) {
        stroke(80, 153, 153);
    }
    if (Day === true) {
        stroke(64, 72, 230);
    }
    if (Evening === true) {
        stroke(30, 40, 184);
    }
    if (Night === true) {
        stroke(25, 28, 84);
    }
    
    
    
    //Draw Sea
    for(var wR = 0; wR < 1301; wR += 1) {
        line(wR + pos, (sin(wR/2.5) * WaveHeight + 285 - random(0, 1)) + pE, wR + pos, 10000 + pE);
    }
   
    fill(0, 0, 20);
    rect(0, 1250 + pE, 400, 400);
   
   //Define Position
    if (Health > 0 && PauseGame === false) {
        pos -= 1 + speed/2;
        if (menu === false && EndGame === false && Custom === false) {
        d += 1 + speed/2;
        }
    }
     var wH = sin((pos + 360)/2.5) * WaveHeight + 285 + pB + pE;
     if (wM > wH) {
         wM = wH;
     }
    if (pos < -900) {
         pos = 0;
         if (obstacles === true) {
             oN += 1;
         }
     }
     
     if (textFlash < 255) {
        textFlash += 10;
    } else {
        textFlash = 0;
    }
textSize(13);
if (PauseGame === false) {
//Controls and Movement - Jetski and SpeedBoat and Raft and HoverCraft
if (Helicopter === true) {
    water = false;
}
if (Jet === true) {
    water = false;
}
if (Submarine === true) {
    water = false;
}
if (SeaPlane === true) {
    water = false;
}
if (water === true) {
     
     //Define Bouyancy
     if (speed === 0) {
         pB = cos(8 * pos) * 2;
     } else {
         pB = 1;
     }

     if (SpeedBoat === true) {
         acc = 1;
         jM = 0;
     } 
     if (Jetski === true) {
         acc = 2;
         jM = 30;
     }
     if (Raft === true) {
         acc = 2.5;
         jM = 60;
     }
     if (HoverCraft === true) {
         acc = 2;
         jM = 25;
     }
        //Controls -- Forward
        if (keys[RIGHT] && air === false && Hover === false && EndGame === false && Custom === false) {
         if (speed < MaxSpeed/(4 * acc)) {
             speed += 1;
         }
         if (speed >= MaxSpeed/(4 * acc) && speed < MaxSpeed/(2 * acc)) {
             speed += 0.75;
         }
         if (speed >= MaxSpeed/(2 * acc) && speed < MaxSpeed/acc){
             speed += 0.5;
         }
         if (speed >= MaxSpeed/acc && speed < MaxSpeed) {
             speed += 0.25;
         }
     } else {
         if (air === false) {
         if (speed > 0) {
             speed -= 1;
         }
     }
     if (speed < 0) {
         speed = 0;
     }
     if (air === true) {
            speed -= 0.1;  
         }
     }
     fill(0, 0, 0);
    if (pH >= wH) {
        pH = wH;
    }
    if (jump > 0) {
        if (wM > wH) {
         wM = wH;
     }
        pP = wM - jump;
    } else {
         pP = pH;
         wM = wH;
    }
    
    //Define jump
    jH = jM + speed/MaxSpeed * 100;

    
    if (keys[UP] && air === false && AircraftCarrier === false && Hover === false && EndGame === false && Custom === false) {
        jUP = true;
    }

    if (jUP === true) {
        if (jump >= 0 && jump < jH) {
            jump += jH/4;
        }
        if (jump >= jH && jump < (5 * jH)/3) {
            jump += jH/6;
        }
        if (jump >= (5 * jH)/3 && jump < 2 * jH) {
            jump += jH/12;
        }
        if (jump >= 2 * jH) {
            jDOWN = true;
        }
    }
    if (jDOWN === true && Hover === false) {
        jUP = false;
        jump -= jG;
        if (Raft === false) {
        jG *= 1.2;
        } else {
            jG = 5;
        }
    } else {
        jG = 1;
    }
    if (jump <= 0) {
        jump = 0;
        jDOWN = false;
    }
    if (HoverCraft === true) {
       if (keys[17] && EndGame === false) {
        hC -= 3;
        h = true;
    } else { 
        if (hC < 250 && menu === false && EndGame === false) {
           hC += 1; 
        }
        h = false;
    }
    if (hC > 0  && h === true) {
        Hover = true;
    } else {
        Hover = false;
    }
    if (hC < 0) {
        hC = 0;
    } 
    }
    if (Jetski === true && DisplayData === true && Custom === false) {
        textDiminish -= 1;
        fill(0, 0, 0, textDiminish);
        text("Press RIGHT to move forward\nPress UP to JUMP", 100, 100);
    }
    if (SpeedBoat === true && DisplayData === true && Custom === false) {
        textDiminish -= 1;
        fill(0, 0, 0, textDiminish);
        text("Press RIGHT to move forward\nPress UP to JUMP", 100, 100);
    }
    if (Raft === true && DisplayData === true) {
        textDiminish -= 1;
        fill(0, 0, 0, textDiminish);
        text("Press RIGHT to move forward\nPress UP to JUMP", 100, 100);
    }
    if (HoverCraft === true && DisplayData === true) {
        textDiminish -= 1;
        fill(0, 0, 0, textDiminish);
        text("Press RIGHT to move forward\nPress UP to JUMP\nPress CTRL to hover", 100, 100);
    }
    if (Jetski === true) {
        HLxA = 75;
        HLxB = 123;
        HLyA = pP - 18;
        HLyB = pP + 3;
        StartHealth = 300;
    }
    if (SpeedBoat === true) {
        HLxA = 75;
        HLxB = 120;
        HLyA = pP - 14;
        HLyB = pP + 4;
        StartHealth = 350;
    }
    if (Raft === true) {
        HLxA = 72;
        HLxB = 128;
        HLyA = pP - 9;
        HLyB = pP + 3;
        StartHealth = 200;
    }
    if (HoverCraft === true) {
        HLxA = 70;
        HLxB = 130;
        HLyA = pP - 18;
        HLyB = pP + 5;
        StartHealth = 300;
    }
}
    if (obstacles === true) {
        mH = 36;
    }
    //Controls and Movement -- Helicopter
    if (Helicopter === true) {
        if (keys[RIGHT] && EndGame === false) {
            if (speed < MaxSpeed) {
                speed += 0.4; 
            } else {
                speed -= 0.1;
            }
            if (pP > 100 + mH) {
               pP -= 2; 
            } else {
                pE += 4;
            }
            jG = 1;
        } else {
            if (pP < wH) {
                if (pP > 320) {
                    pP = 320;
                    pE -= jG;
                }
                pP += jG;
                if (jG < 20) {
                jG *= 1.2;
                }
            } else {
                pP = wH;
                jG = 1;
            }
            if (speed > 0) {
                if (air === true) {
                   speed -= 0.25;
                } else {
                    speed -= 5;
                }
            }
        }
        if (keys[UP] && EndGame === false) {
            if (pP > 100 + mH) {
                pP -= 4;
            } else {
                pE += 4;
            }
            jG = 1;
        }
        if (speed < 0) {
            speed = 0;
        }
        if (Helicopter === true && DisplayData === false) {
        textDiminish -= 1;
        fill(0, 0, 0, textDiminish);
        text("Press UP to elevate\nPress RIGHT to elevate and move forward", 100, 100);
        }
        if (Helicopter === true) {
            HLxA = 50;
            HLxB = 145;
            HLyA = pP - 45;
            HLyB = pP - 10;
            StartHealth = 375;
            if (air === false) {
                Damage += 1;
            }
        }
    }
    
    //Controls and Movement - AircraftCarrier/Jet
if (AircraftCarrier === true) {
    if (bP > -270) {
        Carrier = true;
    } else {
        Carrier = false;
        Jet = true;
    }
    if (Carrier === true && speed > 2) {
        speed = 2;
    }
    if (Jet === true && AC > 0) {
        AC -= 1;
    }
    if (Jet === true && keys[RIGHT] && EndGame === false) {
        if (speed < MaxSpeed) {
        speed += 1;
        }
    } else {
        speed -= 0.25;
    }
    if (speed < 0) {
        speed = 0;
    }
    if (Carrier === true && keys[16] && EndGame === false) {
        bP -= acc;
        acc *= 1.1 ;
    }
    if (keys[UP] && speed >= 25 && EndGame === false) {
        pP -= 2;
    }
    if (speed < 25) {
        pP += 2;
    }
    if (keys[DOWN] && PauseGame === false) {
        pP += 2;
    }
    if (pP > wH) {
        pP = wH;
    }
    if (pP < 75 + mH) {
        pP = 75 + mH;
        pE += 2;
    }
    if (pP > 325) {
        pP = 325;
        pE -= 2;
    }
    if (Jet === false) {
        fill(0, 0, 0, textFlash);
        text("Hold SHIFT to take-off", 120, 100);
    }
    if (Jet === true && DisplayData === false) {
        textDiminish -= 1;
        fill(0, 0, 0, textDiminish);
        text("Press RIGHT to gain speed\nPress UP and DOWN to change altitude", 100, 100);
    }
    StartHealth = 150;
    if (Jet === true) {
        HLxA = 30;
        HLxB = 110;
        HLyA = pP - 12;
        HLyB = pP - 2;
        if (air === false) {
            Damage += 2;
        }
    }
}


    //Controls and Movement - Submarine
if (Submarine === true) {
    if (pE >= -100) {
        pE = -100;
    } 
    if (pP + 20 < wH) {
        pP += jG;
        jG *= 1.2;
    } else {
        jG = 1;
    }
    acc = 4;
    if (keys[RIGHT] && speed < MaxSpeed/acc && EndGame === false) {
         if (speed < MaxSpeed/(8 * acc)) {
             speed += 0.5;
         }
         if (speed >= MaxSpeed/(8 * acc) && speed < MaxSpeed/(4 * acc)) {
             speed += 0.375;
         }
         if (speed >= MaxSpeed/(4 * acc) && speed < MaxSpeed/acc){
             speed += 0.25;
         }
         if (speed >= MaxSpeed/(2 *acc) && speed < MaxSpeed/acc) {
             speed += 0.1;
         }
     } else {
         if (speed > 0) {
         speed -= 0.5;
         }
    if (keys[UP] && pP >= wH && pP >= 50 + mH && EndGame === false) {
        pP -= 1.5;
    }
    if (keys[UP] && pP <= 50 + mH && EndGame === false) {
        pP = 50 + mH;
        pE += 1.5;
    }
    }
    if (keys[DOWN] && pP <= 310 && EndGame === false) {
        pP += 1.5;
    }
    if (keys[DOWN] && pP >= 310 && pP <= 1213 + pE && EndGame === false) {
        pP = 310;
        pE -= 1.5;
    }
        if (Submarine === true && DisplayData === false) {
        textDiminish -= 1;
        fill(0, 0, 0, textDiminish);
        text("Press RIGHT to move forward\nPress UP and DOWN to change depth", 100, 100);
        }
        if (keys[17] && pE <= -700 && light === false && lightonoff === false && EndGame === false) {
            light = true;
            lightColor = 2;
        }
        if (keys[17] && pE <= -700 && light === true && lightonoff === true && EndGame === false) {
            light = false;
            lightColor = 1;
        }
        if (light === true && keyIsPressed !== true) {
            lightonoff = true;
        }
        if (light === false && keyIsPressed !== true) {
            lightonoff = false;
        }
        if (pE > -700) {
            light = false;
        }
        StartHealth = 400;
        HLxA = 50;
        HLxB = 220;
        HLyA = pP + 5;
        HLyB = pP + 35;
}

    //Controls and Movement - SeaPlane
    if (SeaPlane === true) {
        if (pP >= wH) {
            pP = wH;
        }
        if (pP < wH && speed < 20) {
            pP += jG;
            jG *= 1.2;
        } else {
            jG = 1;
        }
        acc = 2;
        if (keys[RIGHT] && EndGame === false && air === false) {
            if (speed < MaxSpeed/(4 * acc)) {
             speed += 1;
         }
         if (speed >= MaxSpeed/(4 * acc) && speed < MaxSpeed/(2 * acc)) {
             speed += 0.75;
         }
         if (speed >= MaxSpeed/(2 * acc) && speed < MaxSpeed/acc){
             speed += 0.5;
         }
         if (speed >= MaxSpeed/acc && speed < MaxSpeed) {
             speed += 0.25;
         }
     } else {
         if (air === false) {
            if (speed > 0) {
                speed -= 1;
            }
         }
        if (speed < 0) {
            speed = 0;
        }
        if (air === true) {
            if (keys[RIGHT] && EndGame === false && speed < MaxSpeed) {
                speed += 0.25;
            }
            speed -= 0.1;
        }
        }
        if (keys[UP] && speed >= 40 && EndGame === false) {
        pP -= 2;
    }
    if (speed < 40) {
        pP += 4;
    }
    if (keys[DOWN] && PauseGame === false) {
        pP += 2;
    }
    if (pP < 90 + mH) {
        pP = 90 + mH;
        pE += 2;
    }
    if (pP > 325) {
        pP = 325;
        pE -= 2;
    }
    if (speed > MaxSpeed) {
        speed -= 0.1;
    }
    HLxA = 30;
    HLxB = 128;
    HLyA = pP - 26;
    HLyB = pP + 4;
    StartHealth = 400;
    if (SeaPlane === true && DisplayData === true) {
        textDiminish -= 1;
        fill(0, 0, 0, textDiminish);
        text("Press RIGHT to gain speed\nPress UP and DOWN to change altitude", 100, 100);
    }
    }
    
    //Define Obstacle - Buoy
    if (oN === 4 && buoyDestroyed === false) {
        buoy = true;
    } else {
        buoyDestroyed = false;
    }
    if (oN === 7 && buoyDestroyed === false) {
        buoy = true;
    } else {
         buoyDestroyed = false;
    }
    if (oN > 8) {
        oN = 0;
    }
    if (buoy === true) {
        buoyPOS -= speed/3;
    }
    var buoyH = sin((pos + 460 - buoyPOS)/2.5) * WaveHeight + 285 + pB + pE;
    if (buoyPOS <= -1000) {
        buoy = false;
        buoyPOS = 410;
    }
    if (HLxA < buoyPOS + 8 && HLxB > buoyPOS - 8 && HLyA < buoyH + 5 && HLyB > buoyH - 25) {
        Damage += 100;
        buoyPOS = 410;
        buoy = false;
        buoyDestroyed = true;
    }
    if (buoyP === false && buoyPOS <= 0 && EndGame === false) {
        score += 100;
        buoyP = true;
        buoyPT = true;
    }
    if (buoyPOS > 0) {
        buoyP = false;
    } 
    
    //Define Obstacle - Bird
    if (oN === 2 && birdDestroyed === false) {
        bird = true;
    } else {
        birdDestroyed = false;
    }
    if (oN === 4 && birdDestroyed === false) {
        bird = true;
    } else {
        birdDestroyed = false;
    }
    if (oN === 6 && birdDestroyed === false) {
        bird = true;
    } else {
        birdDestroyed = false;
    }
    if (oN === 8 && birdDestroyed === false) {
        bird = true;
    } else {
        birdDestroyed = false;
    }
    if (bird === true) {
        birdPOS -= 5 + speed/3;
    }
    if (birdPOS < -800) {
        bird = false;
        birdPOS = 410;
    }
    if ((2 * WaveHeight)/5 + 285 + pE < 400) {
        birdLow = (2 * WaveHeight)/5 + 285 + pE;
    } else {
        birdLow = 400;
    }
    var birdH = birdLow/2 + 20 - oN * 10;
    if (HLxA < birdPOS + 18 && HLxB > birdPOS - 6 && HLyA < birdH + 2 && HLyB > birdH - 8) {
        Damage += 75;
        birdPOS = 410;
        bird = false;
        birdDestroyed = true;
    }
    if (birdP === false && birdPOS <= 0 && EndGame === false) {
        score += 75;
        birdP = true;
        birdPT = true;
    }
    if (birdPOS > 0) {
        birdP = false;
    } 
    
    //Define Obstacle - Undersea Mine
    if (oN === 1 && mineDestroyed === false) {
        mine = true;
    } else {
        mineDestroyed = false;
    }
    if (oN === 3 && mineDestroyed === false) {
        mine = true;
    } else {
        mineDestroyed = false;
    }
    if (oN === 5 && mineDestroyed === false) {
        mine = true;
    } else {
        mineDestroyed = false;
    }
    if (oN === 7 && mineDestroyed === false) {
        mine = true;
    } else {
        mineDestroyed = false;
    }
    if (mine === true && pE <= -100) {
        minePOS -= speed/3;
    }
    if (minePOS < -800) {
        mine = false;
        minePOS = 450;
    }
    if ((-2 * WaveHeight)/5 + 285 + pE > 400) {
        mineLow = (-2 * WaveHeight)/5 + 285 + pE;
    } else {
        mineLow = 0;
    }
    var mineH = (400 + mineLow)/2 + (oN * 10);
    if (HLxA < minePOS + 25 && HLxB > minePOS - 25 && HLyA < mineH + 25 && HLyB > mineH - 25) {
        Damage += 150;
        minePOS = 410;
        mine = false;
        mineDestroyed = true;
    }
    if (mineP === false && minePOS <= 0 && EndGame === false) {
        score += 150;
        mineP = true;
        minePT = true;
    }
    if (minePOS > 0) {
        mineP = false;
    }

    
    //Define Gravity
    if (pH < wH && menu === false && Jet === false && Hover === false) {
        pH += grav;
        grav *= 1.2;
    } else {
        grav = 1;
    }
    if (pP + 5 > wH && pP - 5 < wH) {
        air = false;  
    } else {
        if (pP <= wH) {
            air = true;
        } else {
            air = false;
        }
    }
    
    //Define Turbo
if (Carrier === false) {
     if (keys[16] && EndGame === false && Custom === false) {
        turbo -= 4;
        boost = true;
    } else { 
        if (turbo < 250 && menu === false && EndGame === false && Custom === false) {
           turbo += 0.3; 
        }
        boost = false;
    }
    if (turbo > 0  && boost === true) {
        speed += 1.5;
    }
    if (turbo < 0) {
        turbo = 0;
    } 
}
    
    noStroke();
    
    //Draw Buoy
    if (buoy === true) {
        fill(255, 0, 0);
        ellipse(buoyPOS - 10, buoyH, 10, 10);
        ellipse(buoyPOS + 10, buoyH, 10, 10);
        rect(buoyPOS - 10, buoyH - 5, 20, 10);
        fill(255);
        rect(buoyPOS - 5, buoyH - 5, 10, 10);
        ellipse(buoyPOS - 5, buoyH, 4, 10);
        ellipse(buoyPOS + 5, buoyH, 4, 10);
        stroke(100);
        strokeWeight(2);
        line(buoyPOS - 8, buoyH - 5, buoyPOS - 4, buoyH - 25);
        line(buoyPOS + 8, buoyH - 5, buoyPOS + 4, buoyH - 25);
        line(buoyPOS - 7, buoyH - 10, buoyPOS + 7, buoyH - 10);
        line(buoyPOS - 5, buoyH - 20, buoyPOS + 5, buoyH - 20);
        line(buoyPOS - 8, buoyH - 25, buoyPOS + 8, buoyH - 25);
        strokeWeight(1);
        noStroke();
    }
    
    //Draw Bird
    if (bird === true) {
        noStroke();
        fill(50);
        rect(birdPOS, birdH - 5, 15, 5);
        triangle(birdPOS + 4, birdH - 4, birdPOS + 10, birdH - 4, birdPOS + 14, birdH - 12);
        triangle(birdPOS + 2, birdH - 4, birdPOS + 8, birdH - 4, birdPOS + 8, birdH - 11);
        triangle(birdPOS + 15, birdH - 5, birdPOS + 15, birdH - 1, birdPOS + 18, birdH - 4);
        ellipse(birdPOS - 2, birdH - 2, 7, 7);
        fill(255, 153, 0);
        triangle(birdPOS - 6, birdH - 2, birdPOS - 2, birdH + 1, birdPOS - 6, birdH + 4);
        stroke(255, 153, 0);
        line(birdPOS + 12, birdH, birdPOS + 15, birdH + 3);
        noStroke();
    }
    
    //Draw Mine
    if (mine === true) {
        noStroke();
        fill(60);
        ellipse(minePOS, mineH, 50, 50);
        stroke(50);
        strokeWeight(3);
        line(minePOS - 15, mineH - 15, minePOS - 22, mineH - 22);
        line(minePOS - 15, mineH + 15, minePOS - 22, mineH + 22);
        line(minePOS + 15, mineH - 15, minePOS + 22, mineH - 22);
        line(minePOS + 15, mineH + 15, minePOS + 22, mineH + 22);
        strokeWeight(1);
        line(minePOS, mineH + 25, minePOS, 1500);
        for(var chain = 0; chain < 500; chain += 1){
            strokeWeight(2);
            line(minePOS, mineH + 25 + chain * 10, minePOS, mineH + 30 + chain * 10);
            strokeWeight(1);
            noStroke();
        }
    }
    
    //Draw Jetski
    if (Jetski === true && barrels === false && Health > 0) {
    noStroke();
     fill(0);
     rect(75, pP - 3, 36, 6);
     ellipse(111, pP - 3, 24, 12);
     fill(tRED, tGREEN, tBLUE);
     rect(75, pP - 9, 44, 6);
     fill(0);
     triangle(107, pP - 2, 123, pP - 2, 123, pP - 6);
     rect(81, pP - 9, 20, 3);
     fill(mRED, mGREEN, mBLUE);
     triangle(103, pP - 6, 103, pP - 18, 123, pP - 6);
     rect(101, pP - 18, 2, 12);
     fill(0);
     rect(99, pP - 18, 3, 2);
     stroke(0);
     line(105, pP - 12, 113, pP - 8);
     if (Style2 === true) {
         noStroke();
         fill(mRED, mGREEN, mBLUE);
         triangle(75, pP - 9, 81, pP - 9, 81, pP - 6);
         triangle(81, pP - 6, 87, pP - 6, 87, pP - 3);
         triangle(87, pP - 6, 87, pP - 3, 93, pP - 3);
         triangle(93, pP - 6, 99, pP - 6, 99, pP - 3);
         triangle(99, pP - 6, 99, pP - 3, 105, pP - 3);
         fill(tRED, tGREEN, tBLUE);
         triangle(113, pP - 8, 105, pP - 6, 116, pP - 6);
     }
     if (Style3 === true) {
         noStroke();
         fill(tRED, tGREEN, tBLUE);
         rect(101, pP - 12, 4, 6);
         rect(101, pP - 8, 12, 3);
         triangle(105, pP - 11, 104, pP - 7, 113, pP - 7);
         fill(mRED, mGREEN, mBLUE);
         rect(81, pP - 6, 20, 3);
         triangle(81, pP - 6, 81, pP - 3, 75, pP - 3);
         triangle(101, pP - 6, 101, pP - 3, 107, pP - 3);
         triangle(81, pP - 6, 81, pP - 9, 75, pP - 9);
         triangle(101, pP - 6, 101, pP - 12, 105, pP - 12);
     }
    }
    
    //Draw SpeedBoat
    if (SpeedBoat === true && barrels === false && Health > 0) {
        fill(mRED, mGREEN, mBLUE);
        triangle(65, pP + 4, 65, pP - 8, 135, pP - 8);
        fill(tRED, tGREEN, tBLUE);
        triangle(65, pP + 4, 105, pP + 3, 135, pP - 8);
        fill(123, 185, 219);
        triangle(105, pP - 8, 105, pP - 14, 115, pP - 8);
        rect(95, pP - 14, 10, 6);
        stroke(130);
        line(115, pP - 8, 105, pP - 14);
        line(95, pP - 14, 105, pP - 14);
        line(95, pP - 14, 95, pP - 9);
        fill(110);
        rect(85, pP - 12, 4, 3);
        fill(200);
        rect(62, pP - 6, 3, 8);
        if (Style2 === true) {
            noStroke();
            fill(tRED, tGREEN, tBLUE);
            triangle(65, pP + 4, 72, pP + 3, 76, pP - 8);
            triangle(72, pP + 3, 75, pP - 8, 82, pP - 8);
            triangle(79, pP + 4, 86, pP + 3, 90, pP - 8);
            triangle(86, pP + 3, 89, pP - 8, 96, pP - 8);
            fill(mRED, mGREEN, mBLUE);
            triangle(72, pP + 4, 79, pP + 4, 85, pP - 8);
            triangle(79, pP + 3, 84, pP - 8, 89, pP - 8);
            triangle(80, pP, 112, pP, 135, pP - 8);
            fill(tRED, tGREEN, tBLUE);
            triangle(112, pP, 135, pP - 8, 120, pP - 8);
            triangle(112, pP + 1, 102, pP, 121, pP - 8);    
        }
        if (Style3 === true) {
            noStroke();
            fill(mRED, mGREEN, mBLUE);
            triangle(65, pP + 4, 105, pP + 3, 135, pP - 8);
            fill(tRED, tGREEN, tBLUE);
            rect(65, pP - 4, 35, 4);
            triangle(95, pP - 4, 100, pP - 4, 100, pP + 3);
            triangle(100, pP - 4, 100, pP + 3, 105, pP + 3);
            triangle(94, pP + 3, 105, pP + 3, 135, pP - 8);
            triangle(95, pP + 3, 125, pP - 8, 136, pP - 8);
            triangle(135, pP - 8, 125, pP - 4, 105, pP - 8);
        }
    }
    
    //Draw Helicopter
    if (Helicopter === true && barrels === false && Health > 0) {
        noStroke();
        fill(0, 5, 107);
        triangle(110, pP - 20, 145, pP - 20, 110, pP - 45);
        triangle(135, pP - 10, 135, pP - 21, 145, pP - 20);
        rect(95, pP - 21, 40, 11);
        rect(85, pP - 45, 25, 25);
        triangle(85, pP - 20, 95, pP - 21, 95, pP - 10);
        rect(45, pP - 39, 55, 8);
        rect(38, pP - 40, 7, 10);
        triangle(38, pP - 39, 38, pP - 45, 45, pP - 40);
        fill(100, 100, 100, 100);
        ellipse(41, pP - 40, 17, 17);
        ellipse(97, pP - 49, 100, 5);
        fill(123, 185, 219);
        triangle(115, pP - 38, 115, pP - 27, 131, pP - 27);
        rect(102, pP - 38, 11, 11);
        stroke(0);
        line(85, pP - 25, 70, pP - 31);
        line(97, pP - 45, 97, pP - 50);
        line(97, pP - 11, 97, pP - 5);
        line(124, pP - 11, 124, pP - 5);
        line(92, pP - 5, 129, pP - 5);
    }
    
    //Draw AircraftCarrier
    if (AircraftCarrier === true && barrels === false && Health > 0) {
        if (Carrier === true) {
        fill(170, 171, 184);
        rect(bP + 30, pP - 25, 180, 25);
        triangle(bP + 200, pP, bP + 200, pP - 25, bP + 250, pP - 25);
        rect(bP + 20, pP - 30, 40, 15);
        rect(bP + 110, pP - 60, 20, 30);
        rect(bP + 100, pP - 45, 20, 15);
        fill(75);
        rect(bP + 60, pP - 30, 200, 5);
        stroke(75);
        line(bP + 40, pP - 12, bP + 200, pP - 12);
        line(bP + 30, pP - 15, bP + 60, pP - 15);
        line(bP + 60, pP - 15, bP + 60, pP - 25);
        line(bP + 70, pP - 15, bP + 210, pP - 15);
        line(bP + 120, pP - 45, bP + 120, pP - 30);
        line(bP + 114, pP - 55, bP + 114, pP - 75);
        line(bP + 115, pP - 55, bP + 115, pP - 70);
        line(bP + 120, pP - 55, bP + 120, pP - 65);
        line(bP + 105, pP - 40, bP + 105, pP - 55);
        stroke(0);
        line(bP + 110, pP - 45, bP + 120, pP - 45);
        line(bP + 18, pP - 30, bP + 270, pP - 30);
        }
        //Draw Jet
        fill(0, 0, 0, 150);
        ellipse(75, pP - AC - 12, 20, 10);
        noStroke();
        fill(204, 204, 212);
        rect(30, pP - AC - 12, 60, 10);
        triangle(90, pP - AC - 12, 90, pP - AC - 2, 110, pP - AC - 7);
        triangle(35, pP - AC - 12, 30, pP - AC - 24, 50, pP - AC - 11);
        fill(100);
        rect(40, pP - AC - 8, 45, 2);
        stroke(75);
        line(30, pP - AC - 3, 30, pP - AC - 12);
        line(75, pP - AC - 13, 75, pP - AC - 17);
    }
    
    //Draw Submarine
    if (Submarine === true && barrels === false && Health > 0) {
        if (light === true) {
            fill(255, 239, 64, 200);
            triangle(210, pP + 25, 400, pP - 100, 400, pP + 150);
        }
        noStroke();
        fill(110);
        triangle(60, pP + 3, 60, pP + 38, 75, pP + 20);
        rect(50, pP + 3, 10, 35);
        rect(140, pP - 10, 20, 15);
        triangle(130, pP + 6, 140, pP + 5, 140, pP - 10);
        fill(120);
        triangle(35, pP + 20, 100, pP + 5, 100, pP + 35);
        rect(100, pP + 5, 100, 30);
        ellipse(200, pP + 20, 40, 30);
        stroke(90);
        line(50, pP + 20, 69, pP + 20);
        line(140, pP - 2, 154, pP - 2);
        strokeWeight(3);
        stroke(175);
        fill(90, 101, 133);
        ellipse(118, pP + 20, 10, 10);
        ellipse(143, pP + 20, 10, 10);
        ellipse(168, pP + 20, 10, 10);
        strokeWeight(1);    
    }
    
    //Draw Raft
    if (Raft === true && barrels === false && Health > 0) {
        fill(230, 230, 3);
        ellipse(75, pP, 6, 6);
        ellipse(125, pP, 6, 6);
        rect(75, pP - 3, 50, 6);
        ellipse(75, pP - 6, 6, 6);
        ellipse(125, pP - 6, 6, 6);
        rect(75, pP - 9, 50, 6);
        stroke(217, 199, 3);
        line(75, pP - 3, 125, pP - 3);
        noStroke();
        fill(255, 255, 0);
        rect(90, pP - 9, 20, 12);
        ellipse(90, pP, 6, 6);
        ellipse(110, pP, 6, 6);
        ellipse(90, pP - 6, 6, 6);
        ellipse(110, pP - 6, 6, 6);
        noFill();
        stroke(125);
        bezier(75, pP - 9, 78, pP - 6, 82, pP - 6, 85, pP - 9);
        bezier(85, pP - 9, 88, pP - 6, 92, pP - 6, 95, pP - 9);
        bezier(95, pP - 9, 98, pP - 6, 102, pP - 6, 105, pP - 9);
        bezier(105, pP - 9, 108, pP - 6, 112, pP - 6, 115, pP - 9);
        bezier(115, pP - 9, 118, pP - 6, 122, pP - 6, 125, pP - 9);
        stroke(235, 223, 3);
        line(90, pP - 3, 110, pP - 3);
    }
    
    //Draw SeaPlane
    if (SeaPlane === true && barrels === false && Health > 0) {
        fill(240, 240, 209);
        triangle(55, pP - 4, 75, pP - 4, 75, pP + 4);
        rect(75, pP - 4, 30, 8);
        triangle(105, pP - 4, 105, pP + 4, 125, pP - 4);
        rect(70, pP - 26, 40, 14);
        rect(30, pP - 26, 40, 6);
        triangle(30, pP - 20, 70, pP - 21, 70, pP - 12);
        triangle(50, pP - 20, 40, pP - 20, 40, pP - 40);
        rect(30, pP - 40, 10, 20);
        rect(110, pP - 21, 18, 4);
        triangle(110, pP - 26, 110, pP - 20, 128, pP - 21);
        triangle(110, pP - 12, 110, pP - 18, 128, pP - 17);
        fill(79, 143, 166);
        triangle(112, pP - 24, 112, pP - 20, 128, pP - 20);
        strokeWeight(3);
        stroke(220, 220, 189);
        line(78, pP - 4, 80, pP - 10);
        line(102, pP - 4, 100, pP - 10);
        line(80, pP - 12, 100, pP - 12);
        line(75, pP - 22, 105, pP - 22);
    }
    
    //Draw HoverCraft
    if (HoverCraft === true && barrels === false && Health > 0) {
        fill(75);
        ellipse(75, pP, 10, 10);
        ellipse(125, pP, 10, 10);
        rect(75, pP - 5, 50, 10);
        fill(125);
        rect(75, pP - 15, 10, 10);
        fill(110);
        rect(75, pP - 15, 10, 3);
        rect(75, pP - 8, 45, 3);
        triangle(125, pP - 5, 108, pP - 5, 108, pP - 18);
        rect(104, pP - 18, 4, 13);
        fill(95);
        rect(75, pP - 18, 10, 3);
        rect(88, pP - 15, 4, 7);
        stroke(75);
        line(110, pP - 13, 118, pP - 7);
        noStroke();
        if (Hover === true) {
            fill(255, 0, 0, 100);
            rect(80, pP + 5, 10, 2);
            rect(110, pP + 5, 10, 2);
            fill(255, 0, 0, 70);
            rect(80, pP + 7, 10, 2);
            rect(110, pP + 7, 10, 2);
            fill(255, 0, 0, 40);
            rect(80, pP + 9, 10, 2);
            rect(110, pP + 9, 10, 2);
            fill(255, 0, 0, 10);
            rect(80, pP + 11, 10, 2);
            rect(110, pP + 11, 10, 2);
        }
    }
    
    //Draw Barrel
    if (barrels === true && Health > 0) {
        noStroke();
        fill(107, 59, 1);
        ellipse(100, pP, 4, 30);
        ellipse(120, pP, 4, 30);
        rect(100, pP - 15, 20, 30);
        stroke(82, 43, 2);
        line(102, pP - 15, 102, pP + 14);
        line(107, pP - 15, 107, pP + 14);
        line(112, pP - 15, 112, pP + 14);
        line(117, pP - 15, 117, pP + 14);
        noStroke();
        fill(175);
        rect(98, pP - 8, 24, 4);
        rect(98, pP + 4, 24, 4);
    }
    
     noStroke();
    for(var wDR = 0; wDR < 1000; wDR += 1) {
        fill(0, 0, 0, wDR/(2 * lightColor));
        rect(0, 400 + (2 * wDR) + pE, 400, 3);
    }
    
    if (pE <= -800) {
            fill(textFlash);
            text("Press CTRL to use lights", 130, 60);
        }
    
    //Draw Health
if (obstacles === true && menu === false) {
    Health = StartHealth - Damage;
    if (Health <= 0) {
        Health = 0;
        EndGame = true;
    }
    fill(100);
    rect(20, 50, StartHealth/2 + 4, 24);
    if (Carrier === false){
        fill(255, 0, 0, HealthFlash);
        rect(22, 52, Health/2, 20);
        if (Health <= 100) {
            HealthFlash = textFlash;
        } else {
            HealthFlash = 255;
        }
    }
}
    
    //Draw Turbo
    noStroke();
    fill(100);
    rect(20, 366, 254, 24);
    if (Carrier === false) {
        if (turbo >= 250) {
            fill(textFlash);
        } else {
            fill(0);
        }
        if (DisplayData === true) {
        textSize(10);
        text("Press SHIFT to use TURBO", 22, 362);
        }
        fill(235, 141, 26);
        rect(22, 368, turbo, 20);
    }
    fill(100);
    textSize(10);
    
    //Draw Hover
    if (HoverCraft === true) {
        fill(100);
        rect(20, 390, 254, 4);
        fill(196, 2, 2);
        rect(22, 390, hC, 2);
    }
    
    //Define Points
    if (DisplayData === true) {
    textSize(13);
    if (buoyPT === true) {
        fill(0, 0, 0, textDiminishA);
        text("+100", 20, 110);
        textDiminishA -= 10;
        if(textDiminishA <= 0) {
            buoyPT = false;
        }
    } else {
        textDiminishA = 255;
    }
    if (birdPT === true) {
        fill(0, 0, 0, textDiminishB);
        text("+75", 20, 130);
        textDiminishB -= 10;
        if(textDiminishB <= 0) {
            birdPT = false;
        }
    } else {
        textDiminishB = 255;
    }
    if (minePT === true) {
        fill(0, 0, 0, textDiminishC);
        text("+150", 20, 150);
        textDiminishC -= 10;
        if(textDiminishC <= 0) {
            minePT = false;
        }
    } else {
        textDiminishC = 255;
    }
    var SpeedBonus = round((speed - 12.5)/25) * 25;
    if (SpeedBonus > 0 && EndGame === false && obstacles === true) {
        fill(0);
        text("SpeedBonus", 65, 90); 
        if (textDiminishD > 0) {
            textDiminishD -= 7;
        } else {
            textDiminishD = 255;
            score += SpeedBonus;
        }
        fill(0, 0, 0, textDiminishD);
        text("+" + SpeedBonus, 145, 90);        
    }
     textSize(10);
    }
    
    //Define data
     if (HS < speed) {
         HS = speed;
     }
    if (HH < 400 -pP) {
        HH = 400 -pP;
    }
    if (menu === false && PauseGame === false && EndGame === false && Custom === false) {
       time += 0.04;
    }
    
    //Draw Data Display
    strokeWeight(1);
   if (DisplayData === true && menu === false) {
    if (Night === true) {
        fill(255);
    } else {
    fill(0);
    }
    text("Speed   " + round(speed), 20, 20);
    text("Air  =  " + air, 100, 20);
    text("Highest  Speed  " + round(HS), 200, 20);
    text("Highest  Jump   " + round(HH), 200, 40); 
    text(round(400 - pP), 338, 50);
    if (Night === true) {
        stroke(255);
    } else {
      stroke(0);
    }
    line(375, 45,  375, 365);
    line(362, 45, 388, 45);
    line(362, 365, 388, 365);
    for(var nL = 0; nL < 32; nL += 1) {
      line(371, 45 + 10 * nL, 379, 45 + 10 * nL);
    }
    strokeWeight(2);
    line(362, pP, 388, pP);
    strokeWeight(3);
    line(362, 400 - HH, 388, 400 - HH);
    text("Distance  " + (round(d)/100) + " m", 20, 40);
    if (obstacles === true) {
        textSize(13);
        fill(255, 0, 0);
        text(Health, StartHealth/2 + 36, 67);
        if (Night === true) {
            fill(255);
        } else {
            fill(0);
        }
        text(score, 20, 90);
        textSize(10);    
    }
    if (Morning === true) {
        text("Morning", 350, 20);
    }
    if (Day === true) {
        text("Day", 350, 20);
    }
    if (Evening === true) {
        text("Evening", 350, 20);
    }
    if (Night === true) {
        text("Night", 350, 20);
    }
    fill(255);
    textSize(13);
    text(time, 300, 382);
   }
}
   //Draw Custom Menu
   if (Custom === true) {
       strokeWeight(3);
       stroke(150, 150, 150, 240);
       fill(175, 175, 175, 240);
       rect(170, 55, 180, 300);
       stroke(125);
       line(260, 90, 260, 345);
       line(290, 90, 290, 345);
       line(320, 90, 320, 345);
       strokeWeight(1);
       stroke(255, 0, 0);
       line(260, 90, 260, 345);
       stroke(0, 255, 0);
       line(290, 90, 290, 345);
       stroke(0, 0, 255);
       line(320, 90, 320, 345);
       if (Main === true) {
           strokeWeight(2);
           stroke(150);
           fill(mRED, mGREEN, mBLUE);
           rect(180, 282, 64, 64);
           noStroke();
           strokeWeight(1);
           fill(25);
           text("MAIN", 273, 79);
           if (mouseX >= 313 && mouseX <= 321 && mouseY >= 69 && mouseY <= 79) {
              stroke(0);
              if (mouseIsPressed) {
                  Trim = true;
                  Main = false;
              }
           }
           triangle(314, 78, 314, 70, 320, 74);
           redH = 345 - mRED;
           greenH = 345 - mGREEN;
           blueH = 345 - mBLUE;
       }
       if (Trim === true) {
           strokeWeight(2);
           stroke(150);
           fill(tRED, tGREEN, tBLUE);
           rect(180, 282, 64, 64);
           noStroke();
           strokeWeight(1);
           fill(25);
           text("TRIM", 273, 79);
           if (mouseX >= 251 && mouseX <= 259 && mouseY >= 69 && mouseY <= 79) {
              stroke(0);
              if (mouseIsPressed) {
                  Main = true;
                  Trim = false;
              }
           }
           triangle(258, 78, 258, 70, 252, 74);
           redH = 345 - tRED;
           greenH = 345 - tGREEN;
           blueH = 345 - tBLUE;
       }
       fill(200);
       strokeWeight(2);
       stroke(125);
       rect(250, redH - 4, 20, 8);
       rect(280, greenH - 4, 20, 8);
       rect(310, blueH - 4, 20, 8);
       strokeWeight(1);
       stroke(165);
       line(254, redH, 265, redH);
       line(284, greenH, 295, greenH);
       line(314, blueH, 325, blueH);
       if (mouseY >= 90 && mouseY <= 345 && mouseIsPressed && Main === true) {
           if (mouseX >= 250 && mouseX <= 270) {
           if (mRED >= 255) {
               mRED = 255;
           }
           if (mRED <= 0) {
               mRED = 0;
           }
           mRED = 345 - mouseY;
           }
           if (mouseX >= 280 && mouseX <= 300) {
           if (mGREEN >= 255) {
               mGREEN = 255;
           }
           if (mGREEN <= 0) {
               mGREEN = 0;
           }
           mGREEN = 345 - mouseY;
           }
           if (mouseX >= 310 && mouseX <= 330) {
           if (mBLUE >= 255) {
               mBLUE = 255;
           }
           if (mBLUE <= 0) {
               mBLUE = 0;
           }
           mBLUE = 345 - mouseY;
           }
       }
       if (mouseY >= 90 && mouseY <= 345 && mouseIsPressed && Trim === true) {
           if (mouseX >= 250 && mouseX <= 270) {
           if (tRED >= 255) {
               tRED = 255;
           }
           if (tRED <= 0) {
               tRED = 0;
           }
           tRED = 345 - mouseY;
           }
           if (mouseX >= 280 && mouseX <= 300) {
           if (tGREEN >= 255) {
               tGREEN = 255;
           }
           if (tGREEN <= 0) {
               tGREEN = 0;
           }
           tGREEN = 345 - mouseY;
           }
           if (mouseX >= 310 && mouseX <= 330) {
           if (tBLUE >= 255) {
               tBLUE = 255;
           }
           if (tBLUE <= 0) {
               tBLUE = 0;
           }
           tBLUE = 345 - mouseY;
           }
       }
       fill(25);
       text("STYLE", 191, 115);
       fill(100);
       text(1, 191, 148);
       text(2, 191, 183);
       text(3, 191, 218);
       fill(175);
       strokeWeight(2);
       stroke(150);
       if (mouseX > 204 && mouseX < 219 && mouseY > 135 && mouseY < 150) {
           fill(160);
           if (mouseIsPressed) {
               Style1 = true;
               Style2 = false;
               Style3 = false;
           }
       }
       if (Style1 === true) {
           fill(125);
       }
       rect(204, 135, 15, 15);
       fill(175);
       if (mouseX > 204 && mouseX < 219 && mouseY > 170 && mouseY < 185) {
           fill(160);
           if (mouseIsPressed) {
               Style1 = false;
               Style2 = true;
               Style3 = false;
           }
       }
       if (Style2 === true) {
           fill(125);
       }
       rect(204, 170, 15, 15);
       fill(175);
       if (mouseX > 204 && mouseX < 219 && mouseY > 205 && mouseY < 220) {
           fill(160);
           if (mouseIsPressed) {
               Style1 = false;
               Style2 = false;
               Style3 = true;
           }
       }
       if (Style3 === true) {
           fill(125);
       }
       rect(204, 205, 15, 15);
       fill(175);
       rect(188, 240, 45, 22);
       fill(25);
       text("PLAY", 194, 256);
       if (mouseX >= 188 && mouseX <= 233 && mouseY >= 240 && mouseY <= 262) {
           noFill();
           rect(190, 242, 41, 18);
           if (mouseIsPressed) {
               Custom = false;
           }
           
       }
       fill(150);
       noStroke();
       triangle(184, 246, 184, 256, 176, 251);
   }
   //Define Pause Game
   if (menu === false && EndGame === false && Custom === false) {
   if (keys[80] && PauseGame === false && Pauseonoff === false) {
            PauseGame = true;
        }
        if (keys[80] && PauseGame === true && Pauseonoff === true) {
            PauseGame = false;
        }
        if (PauseGame === true && keyIsPressed !== true) {
            Pauseonoff = true;
        }
        if (PauseGame === false && keyIsPressed !== true) {
            Pauseonoff = false;
        }
   }
        
   //Draw Pause Menu
   if (PauseGame === true && EndGame === false && Custom === false) {
        noStroke();
        fill(0, 0, 0, 150);
        rect(0, 0, 400, 400);
        strokeWeight(3);
        stroke(80);
        fill(100);
        rect(125, 170, 150, 60);
        fill(255);
        textSize(30);
        text("Paused", 148, 210);
        textSize(13);
        }
   
   //Draw End Game
   if (SpeedRun === true && d >= 100 * SpeedRunGoal) {
        noStroke();
        fill(0, 0, 0, 150);
        rect(0, 0, 400, 400);
        EndGame = true;
        strokeWeight(3);
        stroke(80);
        fill(100);
        rect(100, 75, 200, 250);
        fill(255);
        textSize(30);
        text("Game Over", 120, 115);
        textSize(18);
        text("Speed Run Complete", 115, 137);
        textSize(15);
        text("Time = " + (round(time * 100))/100 + " s", 149, 157);
        text("Average Speed = " + round(((SpeedRunGoal)/((round(time * 100))/100)) * 100)/100 + " m/s", 110, 177);
        text("Distance = " + (round(d))/100, 135, 197);
        text("Highest Speed = " + (round(HS * 100))/100, 130, 217);
        text("Highest Jump = "  + (round(HH * 100))/100, 130, 237);
        if (time <= SpeedRunGold) {
            fill(224, 187, 4);
        }
        if (time <= SpeedRunSilver && time > SpeedRunGold) {
            fill(195, 196, 201);
        }
        if (time <= SpeedRunBronze && time > SpeedRunSilver) {
            fill(138, 83, 2);
        }
        if (time > SpeedRunBronze) {
            fill(120);
        }
        noStroke();
        ellipse(200, 280, 72, 72);
        noFill();
        stroke(0, 0, 0, 60);
        strokeWeight(4);
        ellipse(200, 280, 68, 68);
        fill(0, 0, 0, 60);
        textSize(15);
        if (time <= SpeedRunGold) {
            text("GOLD", 179, 284);
        } 
        if (time <= SpeedRunSilver && time > SpeedRunGold) {
            text("SILVER", 175, 284);
        }
        if (time <= SpeedRunBronze && time > SpeedRunSilver) {
            text("BRONZE", 170, 284);
        }
   }
   
   if (obstacles === true && Health <= 0 && menu === false) {
       noStroke();
        fill(0, 0, 0, 150);
        rect(0, 0, 400, 400);
        EndGame = true;
        strokeWeight(3);
        stroke(80);
        fill(100);
        rect(100, 100, 200, 200);
        fill(255);
        textSize(30);
        text("Game Over", 120, 140);
        textSize(18);
        text("You Died", 160, 162);
        textSize(15);
        text("Time = " + (round(time * 100))/100 + " s", 149, 182);
        text("Average Speed = " + round(((d/100)/((round(time * 100))/100)) * 100)/100 + " m/s", 110, 202);
        text("Distance = " + (round(d))/100 + " m", 135, 222);
        text("Highest Speed = " + (round(HS * 100))/100, 130, 242);
        text("Highest Jump = "  + (round(HH * 100))/100, 130, 262);
        fill(255, 221, 0);
        text("Score = " + score, 155, 282);
   }
   
   
   //Draw Menu
    if (menu === true && titleScreen === false) {
        noStroke();
        fill(0, 0, 0, 150);
        rect(0, 0, 400, 400);
        strokeWeight(3);
        stroke(80);
        fill(100);
        rect(10, 25, 185, 50);
        rect(10, 100, 185, 50);
        rect(10, 175, 185, 50);
        rect(10, 250, 185, 50);
        rect(10, 325, 185, 50);
        rect(205, 25, 185, 50);
        rect(205, 100, 185, 50);
        rect(205, 175, 185, 50);
        rect(205, 250, 185, 50);
        rect(205, 325, 185, 50);
        fill(255);
        textSize(20);
        text("JETSKI", 66, 58);
        text("SPEEDBOAT", 42, 133);
        text("HELICOPTER", 39, 208);
        textSize(17);
        text("AIRCRAFT CARRIER", 20, 283);
        textSize(20);
        text("SUBMARINE", 42, 358);
        text("RAFT", 272, 58);
        text("SEAPLANE", 244, 133);
        text("HOVERCRAFT", 229, 208);
        textSize(18);
        text("JETSKI (CUSTOM)", 220, 283);
        textSize(15);
        text("SPEEDBOAT (CUSTOM)", 215, 356);
        textSize(13);
        noFill();
        stroke(255);
        if (tSoff >= 5) {
        if (mouseX > 10 && mouseX < 195 && mouseY > 25 && mouseY < 75) {
            rect(14, 29, 177, 42);
            if(mouseIsPressed) {
                Jetski = true;
                mRED = 57;
                mGREEN = 204;
                mBLUE = 57;
                tRED = 255;
                tGREEN = 255;
                tBLUE = 255;
                menu = false;
            }
        }
        if (mouseX > 10 && mouseX < 195 && mouseY > 100 && mouseY < 150) {
            rect(14, 104, 177, 42);
            if(mouseIsPressed) {
                SpeedBoat = true;
                mRED = 57;
                mGREEN = 204;
                mBLUE = 57;
                tRED = 255;
                tGREEN = 255;
                tBLUE = 255;
                menu = false;
            }
        }
        if (mouseX > 10 && mouseX < 195 && mouseY > 175 && mouseY < 225) {
            rect(14, 179, 177, 42);
            if(mouseIsPressed) {
                Helicopter = true;
                menu = false;
            }
        }
        if (mouseX > 10 && mouseX < 195 && mouseY > 250 && mouseY < 300) {
            rect(14, 254, 177, 42);
            if(mouseIsPressed) {
                AircraftCarrier = true;
                menu = false;
            }
        }
        if (mouseX > 10 && mouseX < 195 && mouseY > 325 && mouseY < 375) {
            rect(14, 329, 177, 42);
            if(mouseIsPressed) {
                Submarine = true;
                menu = false;
            }
        }
        if (mouseX > 205 && mouseX < 390 && mouseY > 25 && mouseY < 75) {
            rect(209, 29, 177, 42);
            if(mouseIsPressed) {
                Raft = true;
                menu = false;
            }
        }
        if (mouseX > 205 && mouseX < 390 && mouseY > 100 && mouseY < 150) {
            rect(209, 104, 177, 42);
            if(mouseIsPressed) {
                SeaPlane = true;
                menu = false;
            }
        }
        if (mouseX > 205 && mouseX < 390 && mouseY > 175 && mouseY < 225) {
            rect(209, 179, 177, 42);
            if(mouseIsPressed) {
                HoverCraft = true;
                menu = false;
            }
        }
        if (mouseX > 205 && mouseX < 390 && mouseY > 250 && mouseY < 300) {
            rect(209, 254, 177, 42);
            if(mouseIsPressed) {
                Jetski = true;
                Custom = true;
                mRED = 57;
                mGREEN = 204;
                mBLUE = 57;
                tRED = 255;
                tGREEN = 255;
                tBLUE = 255;
                menu = false;
            }
        }
        if (mouseX > 205 && mouseX < 390 && mouseY > 325 && mouseY < 375) {
            rect(209, 329, 177, 42);
            if(mouseIsPressed) {
                SpeedBoat = true;
                Custom = true;
                mRED = 163;
                mGREEN = 3;
                mBLUE = 3;
                tRED = 130;
                tGREEN = 130;
                tBLUE = 130;
                menu = false;
            }
        }
        }
    }
    if (titleScreen === true) {
        noStroke();
        fill(0, 0, 0, 150);
        rect(0, 0, 400, 400);
        strokeWeight(3);
        fill(175);
        stroke(100);
        rect(75, 25, 250, 350);
        fill(0);
        textSize(45);
        text("WaveRider", 90, 75);
        line(75, 85, 325, 85);
        fill(100);
        textSize(10);
        text("Version 4.0", 100, 350);
        text("by Matt", 261, 350);
        fill(225);
        rect(125, 100, 150, 50);
        rect(125, 175, 150, 50);
        fill(75);
        textSize(25);
        text("Free Play", 146, 133);
        text("Speed Run", 138, 208);
        noFill();
        if (mouseX > 125 && mouseX < 275 && mouseY > 100 && mouseY < 150) {
            rect(128, 103, 144, 44);
            if (mouseIsPressed) {
            titleScreen = false;
            }
        }
        if (mouseX > 125 && mouseX < 275 && mouseY > 175 && mouseY < 225) {
            rect(128, 178, 144, 44);
            if (mouseIsPressed) {
            titleScreen = false;
            SpeedRun = true;
            }
        }
        stroke(100);
        fill(175);
        rect(90, 270, 95, 30);
        if (obstacles === true) {
            fill(150);
        } else {
            fill(175);
        }
        rect(195, 270, 50, 30);
        if (obstacles === false) {
            fill(150);
        } else {
            fill(175);
        }
        rect(255, 270, 50, 30);
        fill(100);
        textSize(19);
        text("Obstacles", 95, 292);
        textSize(21);
        text("ON", 204, 292);
        text("OFF", 260, 292);
        if (mouseX > 195 && mouseX < 245 && mouseY > 270 && mouseY < 300 && mouseIsPressed) {
            obstacles = true;
        }
        if (mouseX > 255 && mouseX < 305 && mouseY > 270 && mouseY < 300 && mouseIsPressed) {
            obstacles = false;
        }
        if (mouseX > 90 && mouseX < 160 && mouseY > 330 && mouseY < 360 && mouseIsPressed) {
            barrelonoff = true;
        }
        if (barrelonoff === true) {
            noStroke();
            fill(175);
            rect(85, 320, 220, 40);
            stroke(100);
            fill(100);
            textSize(10);
            text("http://xkcd.com/1/", 90, 320);
            fill(175);
            rect(90, 330, 70, 30);
            if (barrels === true) {
                fill(150);
            } else {
                fill(175);
            }
            rect(170, 330, 50, 30);
            if (barrels === false) {
                fill(150);
            } else {
                fill(175);
            }
            rect(230, 330, 50, 30);
            fill(100);
            textSize(19);
            text("Barrels", 95, 352);
            textSize(21);
            text("ON", 179, 352);
            text("OFF", 235, 352);
            if (mouseX > 170 && mouseX < 220 && mouseY > 330 && mouseY < 360 && mouseIsPressed) {
                barrels = true;
            }
            if (mouseX > 230 && mouseX < 280 && mouseY > 330 && mouseY < 360 && mouseIsPressed) {
                barrels = false;
            }
        }
    }
    if (titleScreen === false) {
        tSoff += 1;
    }
    if (keys[86] && versionHistory === false && vHonoff === false) {
            versionHistory = true;
        }
        if (keys[86] && versionHistory === true && vHonoff === true) {
            versionHistory = false;
        }
        if (versionHistory === true && keyIsPressed !== true) {
            vHonoff = true;
        }
        if (versionHistory === false && keyIsPressed !== true) {
            vHonoff = false;
        }
    if (versionHistory === true) {
        fill(175);
        stroke(100);
        rect(75, 25, 250, 350);
        textSize(10);
        fill(0);
        text("VERSION HISTORY\n\n8/8/13 Jetski - \n\n8/10/13 1.0 - added SpeedBoat and Helicopter as\nwell as different times of day including: Morning, \nDay, Evening, and Night.\n\n8/12/13 2.0 - added AircraftCarrier and Submarine\nas well as a title screen and Speed Run. Screen\nwill now follow changes in elevation of flying and\nunderwater vehicles.\n\n8/13/13 2.1 - secret barrel update.\n\n8/13/13 2.2 - added lights for Submarine and \nVersion History.\n\n8/16/13 3.0 - added Health and obstacles including\nbuoys, birds, and undersea mines. Also added a \npause menu.\n\n8/17/13 3.1 - added Raft.\n\n8/17/13 3.2 - added SeaPlane and Medals for\nSpeed Run.", 83, 38);
        text("page 1 of 2", 83, 363);
        if (keys[RIGHT]) {
            versionHistory2 = true;
        }
        if (keys[LEFT]) {
            versionHistory2 = false;
        }
        if (versionHistory2 === true) {
            fill(175);
        stroke(100);
        rect(75, 25, 250, 350);
        textSize(10);
        fill(0);
        text("VERSION HISTORY\n\n8/20/13 3.3 - added scoring system for obstacles \nand HoverCraft.\n\n8/22/13 - added customization add-on for certain\nvehicles including Jetski Custom and SpeedBoat\nCustom.", 83, 38);
        text("page 2 of 2", 83, 363);
        }
    }
}; 

//Hi
//By Matt