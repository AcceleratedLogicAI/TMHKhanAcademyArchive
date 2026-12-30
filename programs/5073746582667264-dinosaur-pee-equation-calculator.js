
// Ammount of water in F
var Fw = 1260000000000000000000 * 0.01;

// Percent of Pee in F
var Fp = 0;

// Ammount of water in S
var Sw = 1260000000000000000000 * 0.99;

// Percent of Pee in S
var Sp = 0;

// Ammount of water traded between F and S daily
var T = 1182751540041.068;

// Ammount of water Dinosaurs drink in a day
var Dw = 848000000000;

// Total percentage of pee in all water
var Zp = 0;

/*************************************************************/
/*************************************************************/

// Starting point of the summation
var sumStart = 0;

// Ending point of the summation
var sumEnd = 100; //67936500000;

// What number turn you're on
var step = sumStart;

// Skip-counting factor
var skip = 10;

/*************************************************************/
/*************************************************************/

// Equation
var equation = function () {
    var newFp = (((Fw - T) / Fw) * Fp) + ((T / Fw) * Sp);
        newFp = (newFp * ((Fw - Dw) / Fw)) + ((Dw * 100) / Fw);
    
    var newSp = (((Sw - T) / Sw) * Sp) + ((T / Sw) * Fp);
    
    Fp = newFp;
    Sp = newSp;
    
    Zp = (Fp * (Fw / (Fw + Sw))) + (Sp * (Sw / (Fw + Sw)));
    
    println ("Turn: " + step + "\n   FP: " + Fp + "\n   SP: " + Sp + "\n   ZP: " + Zp);
    step ++;
};

/*************************************************************/
/*************************************************************/

draw = function() {
    background(135, 217, 255);
    
    fill(0);
    textSize(20);
    
    text("Turns:", 30,30, 300, 300);
    text(step-1, 50,50, 300, 300);
    
    text("Fresh Water Percent:", 30,100, 300, 300);
    text("" + Fp, 50,120, 300, 300);
    
    text("Salt Water Percent:", 30,170, 300, 300);
    text("" + Sp, 50,190, 300, 300);
    
    text("Total Water Percent:", 30,240, 300, 300);
    text("" + Zp, 50,260, 300, 300);
    
    
    if (step < sumEnd + 1) {
        
        if (step + skip < sumEnd + 1) {
            for (var i = 0; i < skip; i++) {
                equation ();
            }
        } else {
            equation ();
        }
        
    }
};


