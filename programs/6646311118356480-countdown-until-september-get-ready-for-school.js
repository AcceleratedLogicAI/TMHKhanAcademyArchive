size(400,400,P2D);smooth();enableContextMenu();frameRate(10);
/**
 * Countdown until September (School)
 * by LeaferStudios (https://www.khanacademy.org/profile/kaid_553656479258879622339276/projects)
 * 
 * Maximize your summer break and wow your peers when you return.
 * 
 * Tags: Productivity, Maximize, Motivation, GetReadyForSchool, Workout, Schedule, Plan
 * 
 * Make a spin-off and edit the editableDays variable and put a 0-5 range on how well your day went based on factors up to you (e.g. study, productivity, workout, schedule, and success).
**/

var editableDays = [
    5, 5, 5, 5, 4, 5, 5,
    5, 
    5, 
    1, // 7:30 PM - 8:10 PM, 9:40 PM - 10:30 PM
    1, // 9:10 AM - 10:38 AM
    5, 
    5, 
    0,
    0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0,
    0, 0, 0
]; // 59 days, add more as needed

/**
 * Your days are...
 * 0 - Horrible
 * 1 - Bad
 * 2 - Okay
 * 3 - Good
 * 4 - Great
 * 5 - Amazing (followed everything maximally 100%)
**/

var todayDate = day();
var todayMonth = month();
var todayYear = year();

var endMonth = 9; // September
var endDay = 1; // 1st day of September
var endYear = 2024;

// Days in each month
var daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function daysUntilFutureDate(currentDay, currentMonth, futureDay, futureMonth) {
    var daysRemaining = 0;
    if (currentMonth === futureMonth) {
        daysRemaining = futureDay - currentDay;
    } else {
        daysRemaining += daysInMonth[currentMonth - 1] - currentDay;
        for (var m = currentMonth; m < futureMonth - 1; m++) {
            daysRemaining += daysInMonth[m];
        }
        daysRemaining += futureDay;
    }
    return daysRemaining;
}

var totalDaysUntilSeptember = daysUntilFutureDate(todayDate, todayMonth, endDay, endMonth);

var daysUntilSeptember = [];
for (var i = 0; i < totalDaysUntilSeptember; i++) {
    daysUntilSeptember.push(0); // Fill with default color (white)
}

var streakUntilSeptember = 0;
var maxStreakUntilSeptember = 0;

for (var i = 0; i < daysUntilSeptember.length; i++) {
    if (daysUntilSeptember[i] === 0) { 
        streakUntilSeptember++;
        if (streakUntilSeptember > maxStreakUntilSeptember) {
            maxStreakUntilSeptember = streakUntilSeptember;
        }
    } else {
        streakUntilSeptember = 0;
    }
}

function drawUntilSeptember() {
    background(255);

    var cellSize = 20;
    var startX = 20;
    var startY = 20;
    
    for (var i = 0; i < daysUntilSeptember.length; i++) {
        var x = startX + (i % 7) * cellSize;
        var y = startY + Math.floor(i / 7) * cellSize;

        stroke(150);
        strokeWeight(1);
        fill(255); // White color for days until September 1st

        rect(x, y, cellSize, cellSize);
    }

    fill(99, 99, 99);
    textAlign(LEFT, LEFT);
    textSize(12);textFont(createFont('Trebuchet MS'));

    text("Days Until September 1st: " + maxStreakUntilSeptember, 6, 220);
}

var streakEditable = 0;
var maxStreakEditable = 0;

for (var i = 0; i < editableDays.length; i++) {
    if (editableDays[i] !== 0) { // Count streaks for colored days
        streakEditable++;
        if (streakEditable > maxStreakEditable) {
            maxStreakEditable = streakEditable;
        }
    } else {
        streakEditable = 0;
    }
}

function drawEditable() {
    pushMatrix();
    translate(205,0);
    var cellSize = 20;
    var startX = 20;
    var startY = 20;
    
    // Draw calendar
    for (var i = 0; i < editableDays.length; i++) {
        var x = startX + (i % 7) * cellSize;
        var y = startY + Math.floor(i / 7) * cellSize;

        stroke(150);
        strokeWeight(1);
        if (editableDays[i] === 1) {
            fill(7, 79, 0, 50); 
        } else if (editableDays[i] === 2) {
            fill(7, 79, 0, 100); 
        } else if (editableDays[i] === 3) {
            fill(7, 79, 0, 150); 
        } else if (editableDays[i] === 4) {
            fill(7, 79, 0, 200); 
        } else if (editableDays[i] === 5) {
            fill(7, 79, 0); 
        } else {
            fill(255, 255, 255); 
        }

        rect(x, y, cellSize, cellSize);
    }

    fill(99);
    textAlign(LEFT, LEFT);
    textSize(12);
    text("Current Editable Streak: " + streakEditable, -199, 239);
    text("Longest Editable Streak: " + maxStreakEditable, -199, 260);
    popMatrix();
}

function draw() {
    background(255);

    // Display the calendar until September 1st, 2024
    drawUntilSeptember();

    // Display the editable calendar
    drawEditable();
    
    textSize(30);
    fill(163, 98, 0);
    text("Countdown until SEPTEMBER\nGet Ready for SCHOOL!", 2, 349);

}

// Released 4 July 2024
// All code by LeaferStudios (https://www.khanacademy.org/profile/kaid_553656479258879622339276/projects)

