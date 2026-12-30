// Input
var keys = [];
var mouseWasPressed = false;
var mouseJustClicked = false;
var mx = 0;
var my = 0;

// World
var viewW = 600;
var viewH = 400;
var fieldWidth = 1160;
var fieldHeight = 470;
var groundY = 416;
var goalWidth = 56;
var goalTopY = 224;

// Camera
var cam = {
    x: 580,
    y: 255,
    zoom: 1,
    shake: 0
};

// State
var scene = "menu";
var showControls = false;
var fadeAlpha = 0;
var fadeDir = 0;
var nextScene = "";

// Teams
var teams = [
    {
        name: "Rangers",
        primary: color(24, 62, 168),
        secondary: color(230, 185, 35),
        head: color(214, 168, 52),
        crest: true
    },
    {
        name: "JBOTs",
        primary: color(42, 46, 54),
        secondary: color(135, 145, 160),
        head: color(168, 114, 66),
        crest: false
    },
    {
        name: "Strikers",
        primary: color(195, 38, 45),
        secondary: color(245, 245, 245),
        head: color(232, 188, 148),
        crest: false
    },
    {
        name: "Titans",
        primary: color(28, 130, 72),
        secondary: color(240, 205, 55),
        head: color(120, 82, 54),
        crest: true
    },
    {
        name: "Vipers",
        primary: color(118, 42, 168),
        secondary: color(65, 225, 185),
        head: color(225, 178, 136),
        crest: false
    }
];
var team1Idx = 0;
var team2Idx = 1;

// Fields
var fields = [
    {
        name: "Stadium",
        sky: color(138, 198, 255),
        wall: color(105, 118, 138),
        seatDark: color(88, 148, 218),
        seatLight: color(112, 172, 238),
        aisle: color(215, 226, 238),
        ribbon: color(34, 38, 46),
        turf: color(36, 136, 52),
        turfStripe: color(31, 124, 46),
        turfEdge: color(26, 104, 38)
    },
    {
        name: "Night",
        sky: color(22, 34, 64),
        wall: color(48, 58, 82),
        seatDark: color(36, 56, 98),
        seatLight: color(48, 74, 124),
        aisle: color(130, 148, 178),
        ribbon: color(18, 22, 30),
        turf: color(28, 112, 46),
        turfStripe: color(24, 100, 40),
        turfEdge: color(20, 84, 34)
    },
    {
        name: "Sunset",
        sky: color(248, 156, 98),
        wall: color(118, 86, 96),
        seatDark: color(168, 92, 96),
        seatLight: color(198, 114, 108),
        aisle: color(245, 214, 192),
        ribbon: color(46, 32, 42),
        turf: color(44, 134, 52),
        turfStripe: color(38, 122, 46),
        turfEdge: color(32, 98, 38)
    }
];
var fieldIdx = 0;

// Modes
var modes = [
    { name: "Normal", ballScale: 1.0, gravScale: 1.0, golden: false, war: false, rocket: false, heatseeker: false },
    { name: "Heatseeker", ballScale: 1.05, gravScale: 0.85, golden: false, war: false, rocket: false, heatseeker: true },
    { name: "Big Ball", ballScale: 1.55, gravScale: 1.0, golden: false, war: false, rocket: false, heatseeker: false },
    { name: "Low Gravity", ballScale: 1.0, gravScale: 0.62, golden: false, war: false, rocket: false, heatseeker: false },
    { name: "Golden Goal", ballScale: 1.0, gravScale: 1.0, golden: true, war: false, rocket: false, heatseeker: false },
    { name: "War", ballScale: 1.15, gravScale: 1.0, golden: false, war: true, rocket: false, heatseeker: false },
    { name: "Rocket League", ballScale: 1.25, gravScale: 0.68, golden: false, war: false, rocket: true, heatseeker: false }
];
var modeIdx = 0;

// Levels
var aiLevels = [
    { level: 1, label: "1 - Rookie" },
    { level: 2, label: "2 - Amateur" },
    { level: 3, label: "3 - Casual" },
    { level: 4, label: "4 - Club" },
    { level: 5, label: "5 - Tactical" },
    { level: 6, label: "6 - Pro" },
    { level: 7, label: "7 - Master" },
    { level: 8, label: "8 - Legend" },
    { level: 9, label: "9 - Genius" },
    { level: 10, label: "10 - Insane" },
    { level: 11, label: "11 - Nightmare" },
    { level: 12, label: "12 - Mythic" },
    { level: 13, label: "13 - Titan" },
    { level: 14, label: "14 - Apex" },
    { level: 15, label: "15 - Grandmaster" },
    { level: 16, label: "16 - Overlord" },
    { level: 17, label: "17 - Quantum" },
    { level: 18, label: "18 - Singularity" },
    { level: 19, label: "19 - Godlike" },
    { level: 20, label: "20 - Unbeatable" }
];
var aiLevel1Idx = 4;
var aiLevel2Idx = 4;
var adaptiveMode = true;
var autoContinue = true;

// Story
var storyModeActive = false;
var storyStages = [
    {
        num: 1,
        title: "Back-Alley Tryouts",
        rivalTeam: 1,
        rivalLvl: 2,
        mode: 0,
        field: 0,
        reward: 160,
        coachLine: "Coach: Win your first match to earn upgrade coins!",
        rivalLine: "JBOTs: Fresh rookies? Easy warm-up!"
    },
    {
        num: 2,
        title: "County Cup Qualifiers",
        rivalTeam: 2,
        rivalLvl: 5,
        mode: 0,
        field: 0,
        reward: 240,
        coachLine: "Coach: Upgrade your AI Brain and Speed in the lab!",
        rivalLine: "Strikers: You won't get past our midfield!"
    },
    {
        num: 3,
        title: "Skyline Low-Grav Cup",
        rivalTeam: 4,
        rivalLvl: 8,
        mode: 3,
        field: 2,
        reward: 340,
        coachLine: "Coach: Low gravity ahead! Boost AI Jump & Keeper!",
        rivalLine: "Vipers: We own the skies!"
    },
    {
        num: 4,
        title: "Heatseeker Furnace",
        rivalTeam: 2,
        rivalLvl: 11,
        mode: 1,
        field: 2,
        reward: 460,
        coachLine: "Coach: Curving fireballs! Keep your AI keeper sharp!",
        rivalLine: "Strikers: Feel the heat!"
    },
    {
        num: 5,
        title: "Rocket Turbo Dome",
        rivalTeam: 1,
        rivalLvl: 14,
        mode: 6,
        field: 1,
        reward: 600,
        coachLine: "Coach: Thrusters online! Max out AI Power & Speed!",
        rivalLine: "JBOTs: Supersonic protocols engaged!"
    },
    {
        num: 6,
        title: "Golden Goal Sudden Death",
        rivalTeam: 3,
        rivalLvl: 16,
        mode: 4,
        field: 1,
        reward: 800,
        coachLine: "Coach: First goal wins! Zero mistakes allowed!",
        rivalLine: "Titans: One shot is all we need."
    },
    {
        num: 7,
        title: "11v11 Stadium War",
        rivalTeam: 3,
        rivalLvl: 18,
        mode: 5,
        field: 0,
        reward: 1100,
        coachLine: "Coach: Lead your upgraded 11-player army to glory!",
        rivalLine: "Titans: Our legion will overwhelm you!"
    },
    {
        num: 8,
        title: "World Finale: OMEGA 20",
        rivalTeam: 1,
        rivalLvl: 20,
        mode: 0,
        field: 1,
        reward: 2000,
        coachLine: "Coach: The final boss! Unbeatable Lvl 20 awaits!",
        rivalLine: "OMEGA 20: Perfection online. Zero goals permitted."
    }
];

var storyState = {
    coins: 200,
    unlockedStage: 0,
    selectedStage: 0,
    cleared: [false, false, false, false, false, false, false, false],
    aiBrain: 1,
    aiSpeed: 1,
    aiJump: 1,
    aiPower: 1,
    humanPreset: 0,
    coachOnly: false,
    lastReward: 0,
    lastWon: false
};

var getTeamAiLevel = function(teamNum) {
    if (storyModeActive) {
        if (teamNum === 1) {
            return min(20, 2 + storyState.aiBrain * 2);
        }
        return storyStages[storyState.selectedStage].rivalLvl;
    }
    if (teamNum === 1) {
        return aiLevels[aiLevel1Idx].level;
    }
    return aiLevels[aiLevel2Idx].level;
};

// Presets
var presets = [
    { name: "Balanced", weight: 3, speed: 3, jump: 3 },
    { name: "Speedster", weight: 2, speed: 5, jump: 3 },
    { name: "Heavy", weight: 5, speed: 2, jump: 2 },
    { name: "Jumper", weight: 2, speed: 3, jump: 5 },
    { name: "Striker", weight: 4, speed: 4, jump: 3 }
];

// Slots
var slots = [
    { name: "Player 1", team: 1, role: "AI", preset: 0, skin: color(138, 102, 78), jersey: color(75, 62, 54) },
    { name: "Player 2", team: 1, role: "P1", preset: 0, skin: color(178, 134, 104), jersey: color(92, 74, 62) },
    { name: "Player 3", team: 2, role: "P2", preset: 0, skin: color(166, 116, 74), jersey: color(52, 56, 64) },
    { name: "Player 4", team: 2, role: "AI", preset: 0, skin: color(206, 168, 134), jersey: color(74, 78, 86) }
];

// Profile
var profile = {
    samples: 0,
    airTime: 0,
    jumps: 0,
    slams: 0,
    shots: 0,
    highShots: 0,
    aggressionSum: 0,
    fakeSum: 0,
    airRate: 0.25,
    slamRate: 0.08,
    highShotRate: 0.35,
    aggression: 0.5,
    fakeRate: 0.15,
    lastHumanX: 300,
    lastHumanY: 390,
    lastHumanVx: 0,
    lastHumanVy: 0,
    humanAirborne: false,
    humanSlamming: false,
    humanMoveDir: 0,
    concededHigh: 0,
    concededLow: 0,
    concededRush: 0,
    concededOwnGoal: 0,
    concededSlam: 0,
    cheeseSpotX: -1,
    cheeseSpotCount: 0,
    forbiddenStyle: "",
    kickoffTick: 0,
    adaptCallTimer: 150,
    adaptTag: "Adaptive brain online.",
    touchHistory: [],
    kickoffJumped: [false, false, false],
    kickoffTouched: [false, false, false],
    kickoffPlanUsed: ["", "", ""],
    bannedFaceoffPlans: [[], [], []],
    banKickoffJump: [false, false, false],
    banKickoffRush: [false, false, false],
    stayGroundedSave: [false, false, false],
    extraClearMargin: [0, 0, 0],
    defAirborneNearGoal: [0, 0, 0],
    lastGoalReason: ["", "", ""]
};

// Dialogue
var aiDialogue = {
    start1: ["Where is the ball?", "Which goal is ours?", "I'm ready!", "Here I go!"],
    startMid: ["Let's work together!", "Watch my passes!", "My turf!", "Bring it on!"],
    start9: ["Trajectory solved.", "Zero chance.", "Calculated.", "Prepare to lose."],
    start10: ["Insane speed engaged.", "No mercy!", "Full throttle!", "Try keeping up!"],
    start15: ["Grandmaster online.", "Watch the footwork.", "Ankles about to break.", "Zero errors."],
    start20: ["Zero win probability.", "Every frame predicted.", "Unbeatable lock: ON.", "You cannot score."],
    goalFor1: ["I hit it!", "Wait, I scored?!", "Yay!", "Woohoo!"],
    goalForMid: ["GOOOAL!", "Great teamwork!", "Top bins!", "What a play!"],
    goalFor9: ["99.9% precision.", "Checkmate.", "Inevitability.", "Outplayed."],
    goalFor10: ["Too fast!", "Unstoppable!", "Top corner!", "Total domination!"],
    goalFor15: ["Pure skill.", "Calculated to the pixel.", "Outsmarted!", "Too easy."],
    goalFor20: ["Read every input.", "Inevitability.", "Countered before you moved.", "Zero escape."],
    goalAgainst1: ["Oops...", "My bad!", "What happened?", "Uh oh!"],
    goalAgainstMid: ["Lucky bounce!", "Next one's ours!", "Reset!", "Rotate back!"],
    goalAgainst9: ["Statistical anomaly.", "Recalibrating.", "Won't happen again.", "Interesting."],
    goalAgainst10: ["Switching tactics!", "Nice shot, won't repeat!", "Changing angle!", "New strategy!"],
    goalAgainst15: ["Respect. Adjusting.", "Never falling for that again.", "Counter-model updated.", "Good luck scoring twice."],
    goalAgainst20: ["Fluke patched forever.", "Never happening again.", "Firewall upgraded.", "Angle permanently sealed."],
    save: ["DENIED!", "What a save!", "Brick wall!", "Cleared!"],
    vaultClear: ["Jumping over to clear!", "No own goals!", "Vaulting & clearing!", "Switching sides to clear!"],
    slam: ["SLAM!", "Incoming!", "BOOM!", "Outta the way!"],
    pass: ["Pass!", "Cross incoming!", "Centering!", "Take the shot!"],
    through: ["Through ball!", "Make the run!", "Lead pass!", "Open lane!"],
    backpass: ["Resetting!", "Back to you!", "Switch play!", "Keep possession!"],
    onetwo: ["One-two!", "Give and go!", "Right back!", "Overlap!"],
    rotate: ["I got it!", "Rotating back!", "Covering net!", "Switching!"],
    faceoffRush: ["Speed rush!", "My kickoff!", "Full send!"],
    faceoffFake: ["Faking kickoff!", "Baiting it!", "Hold up!"],
    faceoffChip: ["Chipping high!", "Over the top!", "Lobbing!"],
    faceoffSet: ["Setting you up!", "Teeing it up!", "Back to you!"],
    faceoffAir: ["Going aerial!", "High ball!", "Jumping early!"],
    faceoffGround: ["Grounded counter!", "No kickoff jump!", "Blocking low!"],
    rocket: ["Thrusters hot!", "Supersonic!", "Aerial locked!", "Need boost!"],
    juke: ["Juked!", "Too slow!", "Fake!", "Ankles broken!"],
    trick: ["Top bins!", "Slam dunk!", "Chip shot!", "Read like a book!"]
};

// Match
var score1 = 0;
var score2 = 0;
var matchTicks = 0;
var paused = false;
var phase = "countdown";
var phaseTimer = 0;
var scorerName = "";
var winnerText = "";
var players = [];
var particles = [];
var boostPads = [];
var teamPassTarget = [null, null, null];
var teamPassTimer = [0, 0, 0];
var teamSafeClearer = [null, null, null];
var teamKeeperRef = [null, null, null];
var teamFaceoffPlan = ["speedRush", "speedRush", "speedRush"];
var ballFutureX = [];
var ballFutureY = [];
var ballFutureVx = [];
var ballFutureVy = [];
var ballGoalCrossT = [-1, -1, -1];
var ballGoalCrossY = [0, 0, 0];
var ball = {
    x: 580,
    y: 120,
    vx: 0,
    vy: 0,
    r: 15,
    angle: 0,
    spin: 0,
    seekTeam: 0,
    seekSpeed: 0
};
var demoBall = {
    x: 580,
    y: 220,
    vy: 0,
    angle: 0
};

// Helpers
var setArenaSize = function(modeObj) {
    if (modeObj && modeObj.war) {
        fieldWidth = 25520;
        fieldHeight = 936;
        groundY = 876;
        goalWidth = 96;
        goalTopY = 636;
    } else if (modeObj && modeObj.rocket) {
        fieldWidth = 1320;
        fieldHeight = 490;
        groundY = 432;
        goalWidth = 64;
        goalTopY = 228;
    } else {
        fieldWidth = 1160;
        fieldHeight = 470;
        groundY = 416;
        goalWidth = 56;
        goalTopY = 224;
    }
};

var wrapAngleDiff = function(targetDeg, currentDeg) {
    var diff = (targetDeg - currentDeg) % 360;
    if (diff > 180) {
        diff -= 360;
    }
    if (diff < -180) {
        diff += 360;
    }
    return diff;
};

var triggerFade = function(target) {
    if (fadeDir === 0) {
        nextScene = target;
        fadeDir = 1;
    }
};

var inRect = function(px, py, x, y, w, h) {
    return px >= x && px <= x + w && py >= y && py <= y + h;
};

var drawBannerButton = function(x, y, w, h, label, cutLeft, cutRight) {
    var hover = inRect(mx, my, x, y, w, h);
    noStroke();
    if (hover) {
        fill(255, 224, 92);
    } else {
        fill(242, 204, 58);
    }
    beginShape();
    vertex(x + (cutLeft ? 14 : 0), y);
    vertex(x + w - (cutRight ? 14 : 0), y);
    vertex(x + w, y + h);
    vertex(x, y + h);
    endShape(CLOSE);

    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(18);
    text(label, x + w * 0.5, y + h * 0.5);

    if (hover && mouseJustClicked && fadeDir === 0) {
        return true;
    }
    return false;
};

var drawArrowSelector = function(cx, cy, title, valText, span) {
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(18);
    text(title, cx, cy - 18);

    textSize(14);
    text(valText, cx, cy + 10);

    var leftHover = inRect(mx, my, cx - span - 16, cy - 5, 32, 30);
    var rightHover = inRect(mx, my, cx + span - 16, cy - 5, 32, 30);

    if (leftHover) {
        fill(255, 240, 130);
    } else {
        fill(238, 200, 56);
    }
    textSize(19);
    text("<", cx - span, cy + 10);

    if (rightHover) {
        fill(255, 240, 130);
    } else {
        fill(238, 200, 56);
    }
    text(">", cx + span, cy + 10);

    if (mouseJustClicked && fadeDir === 0) {
        if (leftHover) {
            return -1;
        }
        if (rightHover) {
            return 1;
        }
    }
    return 0;
};

var sayLine = function(p, category) {
    if (p.role !== "AI" || p.speechTimer > 0 || p.speechCooldown > 0) {
        return;
    }
    if (category === "adapt" && adaptiveMode) {
        p.speech = profile.adaptTag;
        p.speechTimer = 105;
        p.speechCooldown = modes[modeIdx].war ? 260 : 180;
        return;
    }
    if (category === "learnedReason" && adaptiveMode) {
        var rMsg = profile.lastGoalReason[p.team];
        if (rMsg !== "") {
            p.speech = rMsg;
            p.speechTimer = 125;
            p.speechCooldown = 160;
            return;
        }
    }
    var lvl = getTeamAiLevel(p.team);
    var keyName = category;
    if (category === "start" || category === "goalFor" || category === "goalAgainst") {
        if (lvl <= 2) {
            keyName = category + "1";
        } else if (lvl === 8 || lvl === 9) {
            keyName = category + "9";
        } else if (lvl >= 10 && lvl <= 14) {
            keyName = category + "10";
        } else if (lvl >= 15 && lvl <= 19) {
            keyName = category + "15";
        } else if (lvl === 20) {
            keyName = category + "20";
        } else {
            keyName = category + "Mid";
        }
    }
    var list = aiDialogue[keyName];
    if (list && list.length > 0) {
        var idx = floor(random(0, list.length));
        p.speech = list[idx];
        p.speechTimer = 95;
        p.speechCooldown = modes[modeIdx].war ? 240 : 145;
    }
};

var rotateAIStyle = function(p, avoidStyle) {
    var styles = ["aggressive", "fakeout", "aerial", "counter", "press"];
    var pick = styles[floor(random(0, styles.length))];
    var guard = 0;
    while ((pick === avoidStyle || (adaptiveMode && pick === profile.forbiddenStyle)) && guard < 10) {
        pick = styles[floor(random(0, styles.length))];
        guard += 1;
    }
    p.aiStyle = pick;
    p.styleTimer = floor(random(65, 150));
    p.aimSeed = random(0, 360);
    p.approachBias = random(-1, 1);
};

var isPlanBanned = function(teamNum, planName) {
    if (!adaptiveMode) {
        return false;
    }
    var list = profile.bannedFaceoffPlans[teamNum];
    var i = 0;
    for (i = 0; i < list.length; i++) {
        if (list[i] === planName) {
            return true;
        }
    }
    return false;
};

var banPlanForTeam = function(teamNum, planName) {
    if (planName !== "" && !isPlanBanned(teamNum, planName)) {
        profile.bannedFaceoffPlans[teamNum].push(planName);
    }
};

var recordTouchEvent = function(pl, isKickoffTouch) {
    profile.touchHistory.push({
        team: pl.team,
        role: pl.role,
        x: pl.x,
        y: pl.y,
        vx: pl.vx,
        vy: pl.vy,
        tick: matchTicks,
        airborne: !pl.onGround,
        slamming: pl.slamming,
        isKickoff: isKickoffTouch
    });
    if (profile.touchHistory.length > 8) {
        profile.touchHistory.shift();
    }
};

var recordAIMistake = function(scoringTeam) {
    var defTeam = scoringTeam === 1 ? 2 : 1;
    var hadAI = false;
    var i = 0;
    for (i = 0; i < players.length; i++) {
        if (players[i].team === defTeam && players[i].role === "AI") {
            hadAI = true;
            if (adaptiveMode) {
                profile.forbiddenStyle = players[i].aiStyle;
            }
            rotateAIStyle(players[i], players[i].aiStyle);
        }
    }
    if (!hadAI || !adaptiveMode) {
        return;
    }

    var hist = profile.touchHistory;
    var lastTouch = hist.length > 0 ? hist[hist.length - 1] : null;
    var lastOppTouch = null;
    var oppTouchesNearGoal = 0;
    var oppSlammed = false;

    for (i = hist.length - 1; i >= 0; i--) {
        if (hist[i].team === scoringTeam) {
            if (lastOppTouch === null) {
                lastOppTouch = hist[i];
            }
            if (matchTicks - hist[i].tick < 150) {
                oppTouchesNearGoal += 1;
                if (hist[i].slamming) {
                    oppSlammed = true;
                }
            }
        }
    }

    var sinceKickoff = matchTicks - profile.kickoffTick;
    var reasonMsg = "";

    if (sinceKickoff < 240 && (profile.kickoffJumped[defTeam] || profile.kickoffTouched[defTeam])) {
        profile.concededRush += 1;
        profile.banKickoffJump[defTeam] = true;
        banPlanForTeam(defTeam, profile.kickoffPlanUsed[defTeam]);
        banPlanForTeam(defTeam, "highChip");
        banPlanForTeam(defTeam, "aerialContest");
        banPlanForTeam(defTeam, "speedRush");
        reasonMsg = "Kickoff jump read! Staying grounded!";
    } else if (sinceKickoff < 220) {
        profile.concededRush += 1;
        profile.banKickoffRush[defTeam] = true;
        banPlanForTeam(defTeam, profile.kickoffPlanUsed[defTeam]);
        banPlanForTeam(defTeam, "speedRush");
        reasonMsg = "Kickoff rush sealed! Holding block!";
    } else if (lastTouch !== null && lastTouch.team === defTeam && lastTouch.role === "AI") {
        profile.concededOwnGoal += 1;
        profile.extraClearMargin[defTeam] = 36;
        reasonMsg = "Own goal fixed! Vault-clearing!";
    } else if (ball.y < goalTopY + 86) {
        profile.concededHigh += 1;
        reasonMsg = "High lob read! Jumping earlier!";
    } else if (ball.y >= groundY - 54 && profile.defAirborneNearGoal[defTeam] > 0) {
        profile.concededLow += 1;
        profile.stayGroundedSave[defTeam] = true;
        reasonMsg = "Jump-bait learned! Staying low!";
    } else if (oppSlammed || oppTouchesNearGoal >= 2) {
        profile.concededSlam += 1;
        reasonMsg = "Dribble/slam read! Challenging fast!";
    } else {
        profile.concededLow += 1;
        reasonMsg = "Low corner locked!";
    }

    if (lastOppTouch !== null) {
        if (profile.cheeseSpotX >= 0 && abs(lastOppTouch.x - profile.cheeseSpotX) < 155) {
            profile.cheeseSpotCount += 1;
            reasonMsg = "Hotspot sealed permanently!";
        } else {
            profile.cheeseSpotX = lastOppTouch.x;
            profile.cheeseSpotCount = 1;
        }
    }

    profile.lastGoalReason[defTeam] = reasonMsg;
    profile.adaptTag = reasonMsg;
};

// Camera
var resetCamera = function() {
    var m = modes[modeIdx];
    cam.x = fieldWidth * 0.5;
    cam.y = m.war ? groundY - 210 : (m.rocket ? groundY - 168 : 262);
    cam.zoom = m.war ? 0.72 : (m.rocket ? 0.9 : 0.96);
    cam.shake = 0;
};

var updateCamera = function() {
    var m = modes[modeIdx];
    var avgX = ball.x;
    var minX = ball.x;
    var maxX = ball.x;
    var i = 0;

    if (players.length > 0 && !m.war) {
        var sumX = 0;
        for (i = 0; i < players.length; i++) {
            sumX += players[i].x;
            if (players[i].x < minX) {
                minX = players[i].x;
            }
            if (players[i].x > maxX) {
                maxX = players[i].x;
            }
        }
        avgX = sumX / players.length;
    }

    var focusX = lerp(ball.x + ball.vx * 8, avgX, m.war ? 0.04 : 0.22);
    var baseFocusY = m.war ? groundY - 210 : (m.rocket ? groundY - 165 : 266);
    var focusY = lerp(baseFocusY, ball.y - 24, m.war ? 0.52 : 0.42);

    var spanX = maxX - minX;
    var heightFactor = constrain((groundY - ball.y) / (m.war ? 560 : 340), 0, 1);
    var spreadFactor = constrain((spanX - 240) / 560, 0, 1);
    var baseZoom = m.war ? 0.72 : (m.rocket ? 0.92 : 0.98);
    var desiredZoom = baseZoom - max(heightFactor, spreadFactor) * 0.1;

    cam.zoom = lerp(cam.zoom, desiredZoom, 0.08);

    var halfW = (viewW * 0.5) / cam.zoom;
    var halfH = (viewH * 0.5) / cam.zoom;
    var targetX = constrain(focusX, halfW, fieldWidth - halfW);
    var targetY = constrain(focusY, halfH, fieldHeight - halfH);

    cam.x = lerp(cam.x, targetX, 0.14);
    cam.y = lerp(cam.y, targetY, 0.14);

    if (cam.shake > 0.1) {
        cam.shake *= 0.84;
    } else {
        cam.shake = 0;
    }
};

var applyCamera = function() {
    var sx = 0;
    var sy = 0;
    if (cam.shake > 0) {
        sx = random(-cam.shake, cam.shake);
        sy = random(-cam.shake, cam.shake);
    }
    translate(viewW * 0.5, viewH * 0.5);
    scale(cam.zoom, cam.zoom);
    translate(-cam.x + sx, -cam.y + sy);
};

// Pads
var initBoostPads = function() {
    boostPads = [];
    if (!modes[modeIdx].rocket) {
        return;
    }
    var midX = fieldWidth * 0.5;
    boostPads.push({ x: 175, y: groundY - 14, amount: 100, r: 13, timer: 0, maxTimer: 360 });
    boostPads.push({ x: midX - 210, y: groundY - 10, amount: 45, r: 9, timer: 0, maxTimer: 210 });
    boostPads.push({ x: midX + 210, y: groundY - 10, amount: 45, r: 9, timer: 0, maxTimer: 210 });
    boostPads.push({ x: fieldWidth - 175, y: groundY - 14, amount: 100, r: 13, timer: 0, maxTimer: 360 });
};

var drawBoostPads = function() {
    if (!modes[modeIdx].rocket) {
        return;
    }
    var i = 0;
    for (i = 0; i < boostPads.length; i++) {
        var pad = boostPads[i];
        noStroke();
        fill(36, 42, 54, 210);
        ellipse(pad.x, groundY + 1, pad.r * 2.1, 7);

        if (pad.timer <= 0) {
            var pulse = sin(frameCount * 8 + i * 40) * 2.5;
            fill(255, 168, 34, 75);
            ellipse(pad.x, pad.y, pad.r * 2.5 + pulse, pad.r * 2.5 + pulse);

            pushMatrix();
            translate(pad.x, pad.y + sin(frameCount * 6 + i * 50) * 2.5);
            rotate(frameCount * 3);
            fill(255, 198, 46);
            stroke(255, 245, 180);
            strokeWeight(1.4);
            rect(-pad.r * 0.65, -pad.r * 0.65, pad.r * 1.3, pad.r * 1.3, 3);
            popMatrix();
        } else {
            noFill();
            stroke(255, 190, 60, 90);
            strokeWeight(1.5);
            ellipse(pad.x, groundY + 1, pad.r * 1.7, 5);
        }
    }
};

// Stadium
var drawStadium = function() {
    var f = fields[fieldIdx];
    var m = modes[modeIdx];
    var midX = fieldWidth * 0.5;
    var standTop = groundY - 308;
    var visMinX = 0;
    var visMaxX = fieldWidth;
    if (scene === "game") {
        var halfVis = (viewW * 0.65) / max(0.3, cam.zoom);
        visMinX = max(0, cam.x - halfVis);
        visMaxX = min(fieldWidth, cam.x + halfVis);
    }
    var i = 0;
    noStroke();

    fill(f.sky);
    rect(0, 0, fieldWidth, standTop + 12);

    fill(f.wall);
    rect(0, standTop, fieldWidth, 18);
    fill(38, 44, 54);
    rect(0, standTop - 2, fieldWidth, 3);

    fill(f.seatDark);
    rect(0, standTop + 18, fieldWidth, 30);
    fill(f.seatLight);
    rect(0, standTop + 48, fieldWidth, 34);
    fill(f.seatDark);
    rect(0, standTop + 82, fieldWidth, 30);

    fill(f.aisle);
    var firstAisle = max(0, floor((visMinX - 80) / 104));
    var lastAisle = min(ceil(fieldWidth / 104) + 1, ceil((visMaxX + 80) / 104));
    for (i = firstAisle; i <= lastAisle; i++) {
        var topX = 56 + i * 104;
        var botX = 32 + i * 110;
        quad(topX, standTop + 18, topX + 10, standTop + 18, botX + 12, standTop + 112, botX, standTop + 112);
    }

    fill(84, 94, 110);
    rect(0, standTop + 112, fieldWidth, 5);
    fill(f.ribbon);
    rect(0, standTop + 117, fieldWidth, 18);

    if (m.rocket) {
        fill(64, 214, 255, 190);
    } else if (m.heatseeker) {
        fill(255, 110, 48, 200);
    } else {
        fill(242, 204, 58, 170);
    }
    var firstLight = max(0, floor((visMinX - 80) / 145));
    var lastLight = min(floor(fieldWidth / 145), ceil((visMaxX + 80) / 145));
    for (i = firstLight; i <= lastLight; i++) {
        rect(65 + i * 145, standTop + 123, 48, 5, 2);
    }

    fill(f.seatLight);
    rect(0, standTop + 135, fieldWidth, 38);
    fill(f.seatDark);
    rect(0, standTop + 173, fieldWidth, 40);
    fill(f.seatLight);
    rect(0, standTop + 213, fieldWidth, 39);

    for (i = firstAisle; i <= lastAisle; i++) {
        var lTopX = 30 + i * 110;
        var lBotX = 10 + i * 116;
        quad(lTopX, standTop + 135, lTopX + 12, standTop + 135, lBotX + 14, standTop + 252, lBotX, standTop + 252);
    }

    if (m.rocket) {
        fill(64, 214, 255, 85);
        rect(0, 32, fieldWidth, 4);
    }

    fill(38, 44, 52);
    rect(0, groundY - 56, fieldWidth, 6);
    fill(f.turf);
    rect(0, groundY - 50, fieldWidth, 84);

    fill(f.turfStripe);
    var stripeW = 105;
    var firstStripe = max(0, floor((visMinX - 120) / stripeW));
    var lastStripe = min(floor((fieldWidth - 112) / stripeW), ceil((visMaxX + 120) / stripeW));
    for (i = firstStripe; i <= lastStripe; i++) {
        if (i % 2 === 0) {
            rect(56 + i * stripeW, groundY - 50, stripeW, 84);
        }
    }

    fill(f.turfEdge);
    rect(0, groundY + 34, fieldWidth, fieldHeight - (groundY + 34));

    if (m.rocket) {
        stroke(110, 232, 255, 225);
    } else {
        stroke(235, 245, 238, 215);
    }
    strokeWeight(2.4);
    noFill();

    var topLineY = groundY - 42;
    var botLineY = groundY + 26;
    line(56, topLineY, fieldWidth - 56, topLineY);
    line(18, botLineY, fieldWidth - 18, botLineY);
    line(56, topLineY, 18, botLineY);
    line(fieldWidth - 56, topLineY, fieldWidth - 18, botLineY);

    line(midX, topLineY, midX, botLineY);
    ellipse(midX, groundY - 8, 118, 34);
    fill(235, 245, 238, 215);
    ellipse(midX, groundY - 8, 7, 4);
    noFill();

    if (m.war) {
        var sec = 1;
        for (sec = 1; sec < 8; sec++) {
            if (sec !== 4) {
                var sxLine = (fieldWidth * sec) / 8;
                line(sxLine, topLineY, sxLine, botLineY);
            }
        }
    }

    quad(56, groundY - 32, 178, groundY - 32, 158, groundY + 16, 26, groundY + 16);
    quad(56, groundY - 20, 106, groundY - 20, 94, groundY + 4, 38, groundY + 4);

    quad(fieldWidth - 56, groundY - 32, fieldWidth - 178, groundY - 32, fieldWidth - 158, groundY + 16, fieldWidth - 26, groundY + 16);
    quad(fieldWidth - 56, groundY - 20, fieldWidth - 106, groundY - 20, fieldWidth - 94, groundY + 4, fieldWidth - 38, groundY + 4);

    noStroke();
    if (m.heatseeker && ball.seekTeam === 2) {
        fill(255, 115, 50, 95 + sin(frameCount * 10) * 35);
    } else {
        fill(255, 255, 255, 55);
    }
    quad(0, goalTopY, goalWidth, goalTopY + 8, goalWidth - 7, groundY + 4, 0, groundY + 14);

    if (m.heatseeker && ball.seekTeam === 1) {
        fill(75, 210, 255, 95 + sin(frameCount * 10) * 35);
    } else {
        fill(255, 255, 255, 55);
    }
    quad(fieldWidth, goalTopY, fieldWidth - goalWidth, goalTopY + 8, fieldWidth - goalWidth + 7, groundY + 4, fieldWidth, groundY + 14);

    stroke(220, 228, 235, 160);
    strokeWeight(1);
    var ny = 0;
    for (ny = goalTopY + 16; ny < groundY + 6; ny += 14) {
        line(0, ny, goalWidth - 2, ny + 4);
        line(fieldWidth, ny, fieldWidth - goalWidth + 2, ny + 4);
    }
    var nx = 0;
    for (nx = 12; nx < goalWidth; nx += 12) {
        line(nx, goalTopY + 3, nx - 4, groundY + 8);
        line(fieldWidth - nx, goalTopY + 3, fieldWidth - nx + 4, groundY + 8);
    }

    drawBoostPads();
};

var drawGoalFront = function() {
    if (modes[modeIdx].rocket) {
        stroke(110, 232, 255);
    } else {
        stroke(248, 250, 252);
    }
    strokeWeight(5.5);
    line(0, goalTopY, goalWidth, goalTopY + 6);
    line(goalWidth, goalTopY + 6, goalWidth - 5, groundY + 6);

    line(fieldWidth, goalTopY, fieldWidth - goalWidth, goalTopY + 6);
    line(fieldWidth - goalWidth, goalTopY + 6, fieldWidth - goalWidth + 5, groundY + 6);
};

// Avatars
var drawSpeechBubble = function(x, y, r, msg, alphaVal) {
    textSize(11.5);
    var bw = max(44, textWidth(msg) + 16);
    var bh = 22;
    var bx = constrain(x - bw * 0.5, 8, fieldWidth - bw - 8);
    var by = max(24, y - r - 38);

    noStroke();
    fill(24, 30, 40, alphaVal * 0.9);
    rect(bx, by, bw, bh, 7);
    triangle(x - 4, by + bh, x + 4, by + bh, x, by + bh + 6);

    fill(255, 255, 255, alphaVal);
    textAlign(CENTER, CENTER);
    text(msg, bx + bw * 0.5, by + bh * 0.5);
};

var drawRocketCar = function(r, jerseyCol, trimCol, badgeText, carAngle, thrusting, boosting, boostVal) {
    var upsideRight = cos(carAngle) < 0;

    pushMatrix();
    rotate(carAngle);
    if (upsideRight) {
        scale(1, -1);
    }

    if (boosting) {
        noStroke();
        fill(64, 214, 255, 210);
        triangle(-r * 1.15, -r * 0.02, -r * 1.15, r * 0.48, -r * 2.35 - random(0, 10), r * 0.24);
        fill(255, 245, 175, 240);
        triangle(-r * 1.15, r * 0.08, -r * 1.15, r * 0.38, -r * 1.85, r * 0.24);
    } else if (thrusting) {
        noStroke();
        fill(255, 165, 35, 210);
        triangle(-r * 1.15, r * 0.04, -r * 1.15, r * 0.42, -r * 1.9 - random(0, 7), r * 0.24);
        fill(255, 245, 160, 230);
        triangle(-r * 1.15, r * 0.12, -r * 1.15, r * 0.34, -r * 1.55, r * 0.24);
    }

    noStroke();
    fill(trimCol, 225);
    triangle(r * 1.38, -r * 0.14, r * 1.38, r * 0.14, r * 1.66, 0);

    fill(trimCol);
    rect(-r * 1.18, -r * 0.55, r * 0.22, r * 0.65, 2);
    rect(-r * 1.32, -r * 0.62, r * 0.44, r * 0.16, 2);

    fill(42, 48, 58);
    rect(-r * 1.2, r * 0.05, r * 0.25, r * 0.36, 2);

    fill(jerseyCol);
    stroke(25, 30, 38, 180);
    strokeWeight(1.5);
    beginShape();
    vertex(-r * 1.05, r * 0.48);
    vertex(-r * 1.05, -r * 0.08);
    vertex(-r * 0.45, -r * 0.58);
    vertex(r * 0.35, -r * 0.55);
    vertex(r * 1.12, -r * 0.02);
    vertex(r * 1.15, r * 0.48);
    endShape(CLOSE);

    noStroke();
    fill(trimCol);
    quad(-r * 0.98, r * 0.12, r * 1.04, r * 0.16, r * 1.08, r * 0.3, -r * 0.98, r * 0.26);

    fill(32, 42, 58, 225);
    beginShape();
    vertex(-r * 0.32, -r * 0.12);
    vertex(-r * 0.15, -r * 0.46);
    vertex(r * 0.32, -r * 0.44);
    vertex(r * 0.62, -r * 0.12);
    endShape(CLOSE);

    fill(255, 245, 160);
    ellipse(r * 1.06, r * 0.08, r * 0.2, r * 0.28);

    pushMatrix();
    if (upsideRight) {
        scale(1, -1);
    }
    fill(24, 28, 36, 210);
    ellipse(0, upsideRight ? -r * 0.18 : r * 0.18, r * 0.68, r * 0.62);
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(r * 0.52);
    text(badgeText, 0, upsideRight ? -r * 0.17 : r * 0.17);
    popMatrix();

    var wheelPositions = [-r * 0.62, r * 0.62];
    var w = 0;
    for (w = 0; w < 2; w++) {
        var wx = wheelPositions[w];
        var wy = r * 0.56;
        fill(26, 30, 36);
        stroke(15, 18, 22);
        strokeWeight(1.5);
        ellipse(wx, wy, r * 0.64, r * 0.64);
        noStroke();
        fill(trimCol);
        ellipse(wx, wy, r * 0.28, r * 0.28);
    }

    popMatrix();

    if (boostVal !== null) {
        var bw = r * 1.7;
        noStroke();
        fill(20, 26, 36, 175);
        rect(-bw * 0.5, -r - 12, bw, 4, 2);
        if (boostVal > 30) {
            fill(255, 196, 46);
        } else {
            fill(245, 78, 66);
        }
        rect(-bw * 0.5, -r - 12, bw * constrain(boostVal / 100, 0, 1), 4, 2);
    }
};

var drawPlayerAvatar = function(x, y, r, teamObj, badgeText, sx, sy, rawSkin, rawJersey, slamming, rocketState) {
    var heightAbove = max(0, groundY - (y + r));
    var shadowScale = constrain(1 - heightAbove / 320, 0.35, 1);

    noStroke();
    fill(15, 45, 20, 95 * shadowScale);
    ellipse(x, groundY + 3, r * 1.9 * shadowScale, 11 * shadowScale);

    pushMatrix();
    translate(x, y);
    scale(sx, sy);

    var headCol = teamObj ? teamObj.head : rawSkin;
    var jerseyCol = teamObj ? teamObj.primary : rawJersey;
    var trimCol = teamObj ? teamObj.secondary : color(185, 185, 185);
    var hasCrest = teamObj ? teamObj.crest : false;

    if (rocketState) {
        drawRocketCar(r, jerseyCol, trimCol, badgeText, rocketState.carAngle, rocketState.thrusting, rocketState.boosting, rocketState.boost);
        popMatrix();
        return;
    }

    if (slamming) {
        noFill();
        stroke(255, 232, 110, 200);
        strokeWeight(3);
        arc(0, 0, r * 2.35, r * 2.35, 15, 165);
    }

    noStroke();
    fill(headCol);
    ellipse(0, 0, r * 2, r * 2);

    fill(255, 255, 255, 38);
    arc(0, 0, r * 1.85, r * 1.85, 195, 335);

    if (hasCrest) {
        fill(trimCol);
        rect(-r - 3, -6, 4, 11, 2);
        rect(r - 1, -6, 4, 11, 2);
        stroke(trimCol);
        strokeWeight(2);
        line(-7, -r + 5, -7, -2);
        line(7, -r + 5, 7, -2);
        noStroke();
    }

    fill(jerseyCol);
    arc(0, 0, r * 2, r * 2, 0, 180);

    stroke(trimCol);
    strokeWeight(2.5);
    line(-r + 1, 0, r - 1, 0);
    noStroke();

    if (hasCrest) {
        fill(trimCol);
        ellipse(0, r * 0.44, r * 1.25, r * 0.72);
    }

    fill(28, 32, 40, 210);
    ellipse(0, r * 0.44, r * 0.78, r * 0.72);

    fill(245, 248, 255);
    textAlign(CENTER, CENTER);
    textSize(r * 0.56);
    text(badgeText, 0, r * 0.43);

    noFill();
    stroke(25, 30, 38, 140);
    strokeWeight(1.5);
    ellipse(0, 0, r * 2, r * 2);

    popMatrix();
};

var drawSoccerBall = function(x, y, r, angle, heatTeam, heatSpd) {
    var heightAbove = max(0, groundY - (y + r));
    var shadowScale = constrain(1 - heightAbove / 340, 0.3, 1);

    noStroke();
    fill(15, 45, 20, 90 * shadowScale);
    ellipse(x, groundY + 3, r * 1.8 * shadowScale, 9 * shadowScale);

    if (heatTeam !== undefined && heatTeam !== null && heatTeam > 0) {
        var pulse = sin(frameCount * 14) * 3;
        var hotRatio = constrain((heatSpd - 9) / 12, 0, 1);
        var auraCol = heatTeam === 1 ? lerpColor(color(65, 215, 255), color(210, 95, 255), hotRatio) : lerpColor(color(255, 175, 45), color(255, 55, 55), hotRatio);
        noStroke();
        fill(auraCol, 95);
        ellipse(x, y, r * 3.1 + pulse, r * 3.1 + pulse);
        fill(auraCol, 150);
        ellipse(x, y, r * 2.45, r * 2.45);
    }

    pushMatrix();
    translate(x, y);
    rotate(angle);

    fill(246, 248, 250);
    stroke(32, 36, 44);
    strokeWeight(1.6);
    ellipse(0, 0, r * 2, r * 2);

    fill(30, 34, 42);
    noStroke();
    beginShape();
    var k = 0;
    for (k = 0; k < 5; k++) {
        var a = k * 72 - 90;
        vertex(cos(a) * r * 0.42, sin(a) * r * 0.42);
    }
    endShape(CLOSE);

    for (k = 0; k < 5; k++) {
        var ang = k * 72 - 90;
        var px = cos(ang) * r * 0.86;
        var py = sin(ang) * r * 0.86;
        pushMatrix();
        translate(px, py);
        rotate(ang + 90);
        beginShape();
        vertex(-r * 0.28, 0);
        vertex(r * 0.28, 0);
        vertex(r * 0.18, r * 0.26);
        vertex(-r * 0.18, r * 0.26);
        endShape(CLOSE);
        popMatrix();

        stroke(45, 50, 60);
        strokeWeight(1.2);
        line(cos(ang) * r * 0.42, sin(ang) * r * 0.42, cos(ang) * r * 0.72, sin(ang) * r * 0.72);
        noStroke();
    }

    fill(255, 255, 255, 85);
    ellipse(-r * 0.28, -r * 0.28, r * 0.55, r * 0.4);

    popMatrix();
};

// Particles
var spawnGoalConfetti = function(gx) {
    var i = 0;
    var midX = fieldWidth * 0.5;
    for (i = 0; i < 40; i++) {
        particles.push({
            x: gx,
            y: random(goalTopY + 10, groundY - 10),
            vx: (gx < midX ? random(2, 9) : random(-9, -2)),
            vy: random(-8, -1),
            size: random(5, 9),
            col: color(random(120, 255), random(120, 255), random(80, 255)),
            life: random(45, 80),
            grav: 0.22,
            round: false
        });
    }
};

var spawnJumpPuff = function(jx, jy, boost) {
    var i = 0;
    var count = boost ? 8 : 5;
    for (i = 0; i < count; i++) {
        var ang = map(i, 0, count - 1, 20, 160);
        var spd = boost ? random(2.2, 4.2) : random(1.5, 3.0);
        particles.push({
            x: jx + random(-6, 6),
            y: jy,
            vx: cos(ang) * spd,
            vy: sin(ang) * spd * 0.65,
            size: boost ? random(6, 9) : random(4, 7),
            col: boost ? color(255, 232, 110) : color(245, 250, 255),
            life: random(12, 20),
            grav: 0.04,
            round: true
        });
    }
};

var spawnSlamImpact = function(sx, sy) {
    var i = 0;
    for (i = 0; i < 12; i++) {
        var dir = i % 2 === 0 ? 1 : -1;
        particles.push({
            x: sx + dir * random(4, 14),
            y: sy - 2,
            vx: dir * random(2.5, 7.2),
            vy: random(-3.2, -0.6),
            size: random(5, 9),
            col: color(255, 232, 120),
            life: random(14, 24),
            grav: 0.14,
            round: true
        });
    }
};

var spawnBoostFlame = function(bx, by, vxDir, vyDir, superBoost) {
    particles.push({
        x: bx + random(-3, 3),
        y: by + random(-3, 3),
        vx: vxDir + random(-1.2, 1.2),
        vy: vyDir + random(-1.2, 1.2),
        size: superBoost ? random(7, 12) : random(5, 9),
        col: superBoost ? color(80, 225, 255) : color(255, 175, 42),
        life: random(10, 17),
        grav: 0.02,
        round: true
    });
};

var spawnHeatTrail = function(bx, by, seekTeam, seekSpeed) {
    var hotRatio = constrain((seekSpeed - 9) / 12, 0, 1);
    var trailCol = seekTeam === 1 ? lerpColor(color(75, 220, 255), color(215, 95, 255), hotRatio) : lerpColor(color(255, 185, 50), color(255, 55, 55), hotRatio);
    particles.push({
        x: bx + random(-4, 4),
        y: by + random(-4, 4),
        vx: random(-1.4, 1.4),
        vy: random(-1.4, 1.4),
        size: random(7, 13),
        col: trailCol,
        life: random(12, 20),
        grav: 0,
        round: true
    });
};

var updateParticles = function() {
    var i = 0;
    for (i = particles.length - 1; i >= 0; i--) {
        var pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += pt.grav;
        pt.life -= 1;
        if (pt.life <= 0) {
            particles.splice(i, 1);
        }
    }
};

var drawParticles = function() {
    noStroke();
    var i = 0;
    for (i = 0; i < particles.length; i++) {
        var pt = particles[i];
        fill(pt.col, min(255, pt.life * 9));
        if (pt.round) {
            ellipse(pt.x, pt.y, pt.size, pt.size);
        } else {
            rect(pt.x, pt.y, pt.size, pt.size * 0.65);
        }
    }
};

// Boosters
var updateBoostPads = function() {
    if (!modes[modeIdx].rocket) {
        return;
    }
    var i = 0;
    var j = 0;
    for (i = 0; i < boostPads.length; i++) {
        var pad = boostPads[i];
        if (pad.timer > 0) {
            pad.timer -= 1;
        } else {
            for (j = 0; j < players.length; j++) {
                var p = players[j];
                if (p.boost < 99 && dist(p.x, p.y, pad.x, pad.y) < p.r + pad.r + 8) {
                    p.boost = min(100, p.boost + pad.amount);
                    pad.timer = pad.maxTimer;
                    spawnJumpPuff(pad.x, pad.y, true);
                    break;
                }
            }
        }
    }
};

// Learning
var updateProfile = function() {
    var i = 0;
    var humanCount = 0;
    var airCount = 0;
    var aggSum = 0;
    var fakeCount = 0;
    var closestDist = 99999;

    if (profile.defAirborneNearGoal[1] > 0) {
        profile.defAirborneNearGoal[1] -= 1;
    }
    if (profile.defAirborneNearGoal[2] > 0) {
        profile.defAirborneNearGoal[2] -= 1;
    }

    for (i = 0; i < players.length; i++) {
        var p = players[i];
        if (!p.onGround) {
            if (p.team === 1 && p.x < 280) {
                profile.defAirborneNearGoal[1] = 28;
            } else if (p.team === 2 && p.x > fieldWidth - 280) {
                profile.defAirborneNearGoal[2] = 28;
            }
        }
        if (p.role !== "AI") {
            humanCount += 1;
            if (!p.onGround) {
                airCount += 1;
            }
            var rel = p.team === 1 ? (p.x / fieldWidth) : ((fieldWidth - p.x) / fieldWidth);
            aggSum += rel;
            if (abs(p.x - ball.x) < 160 && abs(p.vx) < 1.2) {
                fakeCount += 1;
            }

            var dBall = abs(p.x - ball.x);
            if (dBall < closestDist) {
                closestDist = dBall;
                profile.lastHumanX = p.x;
                profile.lastHumanY = p.y;
                profile.lastHumanVx = p.vx;
                profile.lastHumanVy = p.vy;
                profile.humanAirborne = !p.onGround;
                profile.humanSlamming = p.slamming;
                if (abs(p.vx) > 0.6) {
                    profile.humanMoveDir = p.vx > 0 ? 1 : -1;
                } else {
                    profile.humanMoveDir = 0;
                }
            }
        }
    }

    if (humanCount > 0) {
        profile.samples += 1;
        profile.airTime += airCount / humanCount;
        profile.aggressionSum += aggSum / humanCount;
        profile.fakeSum += fakeCount / humanCount;

        profile.airRate = lerp(profile.airRate, profile.airTime / profile.samples, 0.06);
        profile.aggression = lerp(profile.aggression, profile.aggressionSum / profile.samples, 0.06);
        profile.fakeRate = lerp(profile.fakeRate, profile.fakeSum / profile.samples, 0.06);

        var jumpPerSec = (profile.jumps * 60) / max(60, profile.samples);
        var slamPerSec = (profile.slams * 60) / max(60, profile.samples);
        profile.slamRate = lerp(profile.slamRate, slamPerSec / max(0.4, jumpPerSec), 0.08);

        if (profile.shots > 0) {
            profile.highShotRate = lerp(profile.highShotRate, profile.highShots / profile.shots, 0.1);
        }
    }

    if (!adaptiveMode || humanCount === 0) {
        return;
    }

    var adaptAI = null;
    for (i = 0; i < players.length; i++) {
        if (players[i].role === "AI") {
            if (adaptAI === null || getTeamAiLevel(players[i].team) > getTeamAiLevel(adaptAI.team)) {
                adaptAI = players[i];
            }
        }
    }

    if (adaptAI !== null) {
        if (profile.adaptCallTimer > 0) {
            profile.adaptCallTimer -= 1;
        } else {
            if (profile.banKickoffJump[adaptAI.team]) {
                profile.adaptTag = "Kickoff jumps disabled!";
            } else if (profile.concededOwnGoal > 0) {
                profile.adaptTag = "Vault-clear protocol ON!";
            } else if (profile.concededRush > 0) {
                profile.adaptTag = "Kickoff rush patched!";
            } else if (profile.cheeseSpotCount >= 2) {
                profile.adaptTag = "Hotspot locked down!";
            } else if (profile.slamRate > 0.2) {
                profile.adaptTag = "Slam baited & dunked!";
            } else if (profile.airRate > 0.34) {
                profile.adaptTag = "Jump habit read -> low laser!";
            } else if (profile.fakeRate > 0.25) {
                profile.adaptTag = "Fake dribble read -> pressing!";
            } else if (profile.aggression > 0.58) {
                profile.adaptTag = "Over-aggression chipped!";
            } else if (profile.aggression < 0.36) {
                profile.adaptTag = "Goal-camp dismantled!";
            } else if (profile.highShotRate > 0.5) {
                profile.adaptTag = "Lob angles sealed!";
            } else {
                profile.adaptTag = "Adaptive model locked!";
            }

            sayLine(adaptAI, "adapt");
            profile.adaptCallTimer = 310;
        }
    }
};

// Collisions
var resolveBallSegment = function(x1, y1, x2, y2, pad, bounce) {
    var abx = x2 - x1;
    var aby = y2 - y1;
    var abLenSq = abx * abx + aby * aby;
    var t = 0;
    if (abLenSq > 0.0001) {
        t = constrain(((ball.x - x1) * abx + (ball.y - y1) * aby) / abLenSq, 0, 1);
    }
    var cx = x1 + abx * t;
    var cy = y1 + aby * t;
    var dx = ball.x - cx;
    var dy = ball.y - cy;
    var minDist = ball.r + pad;

    if (abs(dx) < minDist && abs(dy) < minDist) {
        var d = sqrt(dx * dx + dy * dy);
        if (d < minDist) {
            var nx = 0;
            var ny = -1;
            if (d > 0.0001) {
                nx = dx / d;
                ny = dy / d;
            }
            ball.x = cx + nx * minDist;
            ball.y = cy + ny * minDist;
            var vDot = ball.vx * nx + ball.vy * ny;
            if (vDot < 0) {
                ball.vx -= (1 + bounce) * vDot * nx;
                ball.vy -= (1 + bounce) * vDot * ny;
                cam.shake = max(cam.shake, 3.5);
                if (modes[modeIdx].heatseeker && ball.seekTeam !== 0) {
                    ball.seekSpeed = min(21.5, ball.seekSpeed + 0.9);
                }
            }
        }
    }
};

var triggerSlamLand = function(p) {
    p.slamming = false;
    p.sx = 1.38;
    p.sy = 0.66;
    cam.shake = max(cam.shake, 4.5);
    spawnSlamImpact(p.x, groundY);
    sayLine(p, "slam");

    var bdx = ball.x - p.x;
    var bdy = ball.y - p.y;
    if (abs(bdx) < 105 && abs(bdy) < 105) {
        var bDist = sqrt(bdx * bdx + bdy * bdy);
        if (bDist < 105 && bDist > 0.01) {
            var pushDir = bdx >= 0 ? 1 : -1;
            var falloff = 1 - bDist / 105;
            if (p.role === "AI" && getTeamAiLevel(p.team) === 20) {
                pushDir = p.team === 1 ? 1 : -1;
                ball.vx = pushDir * max(16.5, abs(ball.vx) + 6);
                ball.vy = min(ball.vy, -8.5);
            } else {
                ball.vx += pushDir * (4.2 * falloff);
                ball.vy = min(ball.vy, -6.5 * falloff - 2.2);
            }
            if (modes[modeIdx].heatseeker) {
                ball.seekTeam = p.team;
                ball.seekSpeed = min(21.5, max(ball.seekSpeed + 1.1, 10.2));
            }
        }
    }

    var k = 0;
    for (k = 0; k < players.length; k++) {
        var other = players[k];
        if (other !== p && other.onGround) {
            var odx = other.x - p.x;
            if (abs(odx) < 90) {
                var oDir = odx >= 0 ? 1 : -1;
                other.vx += oDir * 4.5;
                other.vy = -5.2;
                other.onGround = false;
                if (other.role === "AI") {
                    rotateAIStyle(other, other.aiStyle);
                }
            }
        }
    }
};

var clampPlayerBounds = function(p) {
    var isRocket = modes[modeIdx].rocket;
    if (p.y + p.r >= groundY) {
        p.y = groundY - p.r;
        if (p.slamming) {
            triggerSlamLand(p);
        } else if (!p.onGround && p.vy > 3) {
            p.sx = 1.16;
            p.sy = 0.84;
        }
        if (p.vy > 0) {
            p.vy = 0;
        }
        p.onGround = true;
        p.jumpsLeft = 2;
        p.surfaceJumpTimer = 0;
        if (isRocket && p.carAngle > 0) {
            if (p.carAngle < 90) {
                p.carAngle = 0;
            } else {
                p.carAngle = -180;
            }
        }
    }
    if (p.y - p.r < 34) {
        p.y = 34 + p.r;
        if (p.vy < 0) {
            p.vy = isRocket ? abs(p.vy) * 0.25 : 0;
        }
    }
    if (p.x - p.r < 16) {
        p.x = 16 + p.r;
        if (p.vx < 0) {
            p.vx = isRocket ? -p.vx * 0.4 : 0;
        }
    }
    if (p.x + p.r > fieldWidth - 16) {
        p.x = fieldWidth - 16 - p.r;
        if (p.vx > 0) {
            p.vx = isRocket ? -p.vx * 0.4 : 0;
        }
    }
};

var clampBallBounds = function(inGoal) {
    var m = modes[modeIdx];
    var wallBounce = m.rocket ? 0.84 : (m.heatseeker ? 0.85 : 0.76);
    if (ball.y + ball.r > groundY) {
        ball.y = groundY - ball.r;
        if (ball.vy > 0) {
            ball.vy = -ball.vy * wallBounce;
            ball.vx *= 0.96;
            if (abs(ball.vy) < 1.1) {
                ball.vy = 0;
            }
        }
    }
    if (ball.y - ball.r < 34) {
        ball.y = 34 + ball.r;
        if (ball.vy < 0) {
            ball.vy = -ball.vy * (m.rocket || m.heatseeker ? 0.82 : 0.65);
        }
    }

    resolveBallSegment(0, goalTopY, goalWidth, goalTopY + 6, 4, 0.78);
    resolveBallSegment(fieldWidth, goalTopY, fieldWidth - goalWidth, goalTopY + 6, 4, 0.78);

    if (inGoal) {
        if (ball.x - ball.r < 4) {
            ball.x = 4 + ball.r;
            if (ball.vx < 0) {
                ball.vx = -ball.vx * 0.45;
            }
        }
        if (ball.x + ball.r > fieldWidth - 4) {
            ball.x = fieldWidth - 4 - ball.r;
            if (ball.vx > 0) {
                ball.vx = -ball.vx * 0.45;
            }
        }
    } else {
        if (ball.y <= goalTopY + 4 && ball.x - ball.r < 0) {
            ball.x = ball.r;
            if (ball.vx < 0) {
                ball.vx = -ball.vx * wallBounce;
                if (m.heatseeker && ball.seekTeam !== 0) {
                    ball.seekSpeed = min(21.5, ball.seekSpeed + 0.85);
                }
            }
        }
        if (ball.y <= goalTopY + 4 && ball.x + ball.r > fieldWidth) {
            ball.x = fieldWidth - ball.r;
            if (ball.vx > 0) {
                ball.vx = -ball.vx * wallBounce;
                if (m.heatseeker && ball.seekTeam !== 0) {
                    ball.seekSpeed = min(21.5, ball.seekSpeed + 0.85);
                }
            }
        }
    }
};

var executeJump = function(p) {
    if (p.onGround || p.surfaceJumpTimer > 0) {
        if (p.role !== "AI") {
            profile.jumps += 1;
        } else if (matchTicks - profile.kickoffTick < 95) {
            profile.kickoffJumped[p.team] = true;
        }
        var offSurface = !p.onGround && p.surfaceJumpTimer > 0;
        p.vy = -p.jumpForce;
        p.onGround = false;
        p.slamming = false;
        p.jumpsLeft = 1;
        p.sx = 0.84;
        p.sy = 1.18;
        if (offSurface) {
            spawnJumpPuff(p.x, p.y + p.r, true);
            if (p.surfaceType === "ball") {
                ball.vy = max(ball.vy + 4.5, 5);
            } else if (p.surfaceType === "player" && p.surfaceOther) {
                p.surfaceOther.vy += 3;
            }
        }
        p.surfaceJumpTimer = 0;
        p.surfaceType = "";
        p.surfaceOther = null;
    } else if (p.jumpsLeft > 0) {
        if (p.role !== "AI") {
            profile.jumps += 1;
        }
        p.vy = -p.jumpForce * 0.92;
        p.slamming = false;
        p.jumpsLeft -= 1;
        p.sx = 0.82;
        p.sy = 1.2;
        spawnJumpPuff(p.x, p.y + p.r, false);
    }
};

var executeSlam = function(p) {
    if (!p.onGround && !p.slamming) {
        if (p.role !== "AI") {
            profile.slams += 1;
        }
        p.slamming = true;
        p.vy = max(p.vy + 11.5, 16);
        p.vx *= 0.45;
        p.sx = 0.76;
        p.sy = 1.28;
        spawnJumpPuff(p.x, p.y - p.r * 0.5, true);
    }
};

// Trajectory
var applyHeatseekerSteer = function(bx, by, bvx, bvy, seekTeam, seekSpeed, tickRef, dt) {
    var tx = seekTeam === 1 ? fieldWidth - 18 : 18;
    var wave = sin(tickRef * 3.2) * 34;
    var ty = constrain((goalTopY + groundY) * 0.5 + wave, goalTopY + 24, groundY - 22);
    var dx = tx - bx;
    var dy = ty - by;
    var d = max(1, sqrt(dx * dx + dy * dy));
    var desVx = (dx / d) * seekSpeed;
    var desVy = (dy / d) * seekSpeed;
    var turn = constrain(0.058 + seekSpeed * 0.0022, 0.058, 0.115) * dt;
    bvx = lerp(bvx, desVx, turn);
    bvy = lerp(bvy, desVy, turn);
    var spd = sqrt(bvx * bvx + bvy * bvy);
    if (spd > 0.01) {
        var targetSpd = lerp(spd, seekSpeed, 0.08 * dt);
        bvx = (bvx / spd) * targetSpd;
        bvy = (bvy / spd) * targetSpd;
    }
    return { vx: bvx, vy: bvy };
};

var simPredSegment = function(bx, by, bvx, bvy, x1, y1, x2, y2, pad, bounce) {
    var abx = x2 - x1;
    var aby = y2 - y1;
    var abLenSq = abx * abx + aby * aby;
    var t = 0;
    if (abLenSq > 0.0001) {
        t = constrain(((bx - x1) * abx + (by - y1) * aby) / abLenSq, 0, 1);
    }
    var cx = x1 + abx * t;
    var cy = y1 + aby * t;
    var dx = bx - cx;
    var dy = by - cy;
    var minDist = ball.r + pad;
    var hit = false;
    if (abs(dx) < minDist && abs(dy) < minDist) {
        var d = sqrt(dx * dx + dy * dy);
        if (d < minDist) {
            var nx = 0;
            var ny = -1;
            if (d > 0.0001) {
                nx = dx / d;
                ny = dy / d;
            }
            bx = cx + nx * minDist;
            by = cy + ny * minDist;
            var vDot = bvx * nx + bvy * ny;
            if (vDot < 0) {
                bvx -= (1 + bounce) * vDot * nx;
                bvy -= (1 + bounce) * vDot * ny;
                hit = true;
            }
        }
    }
    return { x: bx, y: by, vx: bvx, vy: bvy, hit: hit };
};

var computeBallTrajectory = function(grav) {
    var m = modes[modeIdx];
    var fx = ball.x;
    var fy = ball.y;
    var fvx = ball.vx;
    var fvy = ball.vy;
    var fSeekSpd = ball.seekSpeed;
    var bounce = m.rocket ? 0.84 : (m.heatseeker ? 0.85 : 0.76);
    var ceilBounce = (m.rocket || m.heatseeker) ? 0.82 : 0.65;
    var t = 0;
    var s = 0;
    var goalLocked = false;

    ballGoalCrossT[1] = -1;
    ballGoalCrossT[2] = -1;
    ballGoalCrossY[1] = 0;
    ballGoalCrossY[2] = 0;

    for (t = 0; t < 180; t++) {
        if (goalLocked) {
            ballFutureX[t] = fx;
            ballFutureY[t] = fy;
            ballFutureVx[t] = 0;
            ballFutureVy[t] = 0;
            continue;
        }
        fvx *= 0.995;
        for (s = 0; s < 2; s++) {
            if (m.heatseeker && ball.seekTeam !== 0) {
                var steered = applyHeatseekerSteer(fx, fy, fvx, fvy, ball.seekTeam, fSeekSpd, matchTicks + t, 0.5);
                fvx = steered.vx;
                fvy = steered.vy + grav * 0.25 * 0.5;
            } else {
                fvy += grav * 0.92 * 0.5;
            }
            fx += fvx * 0.5;
            fy += fvy * 0.5;
            if (fy + ball.r > groundY) {
                fy = groundY - ball.r;
                fvy = -fvy * bounce;
                fvx *= 0.96;
                if (abs(fvy) < 1.1) {
                    fvy = 0;
                }
            }
            if (fy - ball.r < 34) {
                fy = 34 + ball.r;
                fvy = -fvy * ceilBounce;
            }
            var seg1 = simPredSegment(fx, fy, fvx, fvy, 0, goalTopY, goalWidth, goalTopY + 6, 4, 0.78);
            fx = seg1.x;
            fy = seg1.y;
            fvx = seg1.vx;
            fvy = seg1.vy;
            if (seg1.hit && m.heatseeker && ball.seekTeam !== 0) {
                fSeekSpd = min(21.5, fSeekSpd + 0.9);
            }
            var seg2 = simPredSegment(fx, fy, fvx, fvy, fieldWidth, goalTopY, fieldWidth - goalWidth, goalTopY + 6, 4, 0.78);
            fx = seg2.x;
            fy = seg2.y;
            fvx = seg2.vx;
            fvy = seg2.vy;
            if (seg2.hit && m.heatseeker && ball.seekTeam !== 0) {
                fSeekSpd = min(21.5, fSeekSpd + 0.9);
            }
            if (fx - ball.r < 0 && fy <= goalTopY + 4) {
                fx = ball.r;
                fvx = -fvx * bounce;
                if (m.heatseeker && ball.seekTeam !== 0) {
                    fSeekSpd = min(21.5, fSeekSpd + 0.85);
                }
            }
            if (fx + ball.r > fieldWidth && fy <= goalTopY + 4) {
                fx = fieldWidth - ball.r;
                fvx = -fvx * bounce;
                if (m.heatseeker && ball.seekTeam !== 0) {
                    fSeekSpd = min(21.5, fSeekSpd + 0.85);
                }
            }
            if (fx + ball.r * 0.35 < goalWidth && fy > goalTopY + 4) {
                if (ballGoalCrossT[1] === -1) {
                    ballGoalCrossT[1] = t;
                    ballGoalCrossY[1] = fy;
                }
                goalLocked = true;
                break;
            }
            if (fx - ball.r * 0.35 > fieldWidth - goalWidth && fy > goalTopY + 4) {
                if (ballGoalCrossT[2] === -1) {
                    ballGoalCrossT[2] = t;
                    ballGoalCrossY[2] = fy;
                }
                goalLocked = true;
                break;
            }
        }
        ballFutureX[t] = fx;
        ballFutureY[t] = fy;
        ballFutureVx[t] = fvx;
        ballFutureVy[t] = fvy;
    }
};

// Teamwork
var isPassLaneClear = function(x1, y1, x2, y2, teamNum) {
    var abx = x2 - x1;
    var aby = y2 - y1;
    var lenSq = abx * abx + aby * aby;
    if (lenSq < 1) {
        return true;
    }
    var j = 0;
    for (j = 0; j < players.length; j++) {
        var opp = players[j];
        if (opp.team !== teamNum) {
            var t = constrain(((opp.x - x1) * abx + (opp.y - y1) * aby) / lenSq, 0, 1);
            var cx = x1 + abx * t;
            var cy = y1 + aby * t;
            if (dist(opp.x, opp.y, cx, cy) < opp.r + ball.r + 22) {
                return false;
            }
        }
    }
    return true;
};

var findPassTarget = function(p) {
    var lvl = getTeamAiLevel(p.team);
    if (lvl < 3) {
        return null;
    }
    var dirSign = p.team === 1 ? 1 : -1;
    var enemyGoalX = p.team === 1 ? fieldWidth - 20 : 20;
    var myGoalDist = abs(enemyGoalX - p.x);
    var bestMate = null;
    var bestScore = -9999;
    var i = 0;
    var j = 0;

    var shotBlocked = false;
    var pressedHard = false;
    for (j = 0; j < players.length; j++) {
        var opp = players[j];
        if (opp.team !== p.team) {
            var betweenX = (p.team === 1 && opp.x > p.x + 12 && opp.x < p.x + 260) || (p.team === 2 && opp.x < p.x - 12 && opp.x > p.x - 260);
            if (betweenX && abs(opp.y - ball.y) < 88) {
                shotBlocked = true;
            }
            if (dist(opp.x, opp.y, p.x, p.y) < 105) {
                pressedHard = true;
            }
        }
    }

    var minPassDist = modes[modeIdx].war ? 150 : 80;
    var maxPassDist = modes[modeIdx].war ? 2400 : 680;

    for (i = 0; i < players.length; i++) {
        var mate = players[i];
        if (mate !== p && mate.team === p.team) {
            var forwardGain = (mate.x - p.x) * dirSign;
            var span = abs(mate.x - p.x);
            var allowBackPass = (shotBlocked || pressedHard || myGoalDist < 220) && forwardGain > -480 && span > minPassDist;
            if ((forwardGain > minPassDist && forwardGain < maxPassDist) || allowBackPass) {
                var leadX = mate.x + mate.vx * 14 + dirSign * 30;
                var leadY = mate.y - 18;
                var laneOpen = isPassLaneClear(ball.x, ball.y, leadX, leadY, p.team);
                var loftPossible = lvl >= 4 && span > 170;
                if (laneOpen || loftPossible) {
                    var nearestOpp = 9999;
                    for (j = 0; j < players.length; j++) {
                        var def = players[j];
                        if (def.team !== p.team) {
                            var dOpp = dist(def.x, def.y, leadX, mate.y);
                            if (dOpp < nearestOpp) {
                                nearestOpp = dOpp;
                            }
                        }
                    }
                    if (nearestOpp > 58) {
                        var distToGoal = abs(enemyGoalX - leadX);
                        var supportBonus = mate.tacticalRole === "support" ? 110 : 0;
                        var oneTwoBonus = mate.giveAndGoTimer > 0 ? 185 : 0;
                        var loftPenalty = laneOpen ? 0 : -45;
                        var passScore = forwardGain * 0.58 - distToGoal * 0.28 + min(nearestOpp, 260) * 0.48 + supportBonus + oneTwoBonus + loftPenalty + (shotBlocked ? 190 : 0) + (pressedHard ? 125 : 0);
                        if (passScore > bestScore && passScore > 32) {
                            bestScore = passScore;
                            bestMate = mate;
                        }
                    }
                }
            }
        }
    }
    return bestMate;
};

// Reach
var canReachBallAt = function(p, bx, by, t, grav) {
    var lvl = p.role === "AI" ? getTeamAiLevel(p.team) : 10;
    var speedMult = lvl === 20 ? 2.15 : (lvl >= 15 ? 1.24 + (lvl - 15) * 0.08 : 1.0);
    var lagFrames = lvl === 20 ? 0 : (lvl >= 15 ? 0.5 : 1.2);
    var horizTravel = p.maxSpeed * speedMult * max(0, t - lagFrames) + abs(p.vx) * 1.3 + p.r + 18;
    if (abs(bx - p.x) > horizTravel) {
        return false;
    }
    var groundCenterY = groundY - p.r;
    if (by >= groundCenterY - 12) {
        return true;
    }
    var v0 = p.jumpForce + (lvl === 20 ? 3.2 : (lvl >= 15 ? 1.2 : 0));
    var v1 = v0 * 0.94;
    var tPeak1 = v0 / max(0.05, grav);
    var h1 = (v0 * v0) / (2 * max(0.05, grav));
    var tPeak2 = tPeak1 + v1 / max(0.05, grav);
    var h2 = h1 + (v1 * v1) / (2 * max(0.05, grav));
    var reachH = 0;
    if (p.onGround) {
        if (t <= tPeak1) {
            reachH = v0 * t - 0.5 * grav * t * t;
        } else if (t <= tPeak2) {
            var dt2 = t - tPeak1;
            reachH = h1 + v1 * dt2 - 0.5 * grav * dt2 * dt2;
        } else {
            var dtFall = t - tPeak2;
            reachH = h2 - 0.5 * grav * dtFall * dtFall;
        }
        return groundCenterY - reachH <= by + p.r * 0.9;
    }
    var estY = p.y + p.vy * min(t, 12) + 0.5 * grav * min(t, 12) * min(t, 12);
    if (p.jumpsLeft > 0) {
        estY -= h1 * 0.92;
    }
    return estY <= by + p.r * 0.92;
};

var findOptimalShotTarget = function(p, predX, predY, grav) {
    var enemyGoalX = p.team === 1 ? fieldWidth - 18 : 18;
    var bestX = enemyGoalX;
    var bestY = goalTopY + 16;
    var bestScore = -99999;
    var shotSpeed = 23.0;
    var candY = goalTopY + 16;
    var k = 0;

    for (candY = goalTopY + 16; candY <= groundY - 15; candY += 11) {
        var flightDist = dist(predX, predY, enemyGoalX, candY);
        var tArr = max(1, flightDist / shotSpeed);
        var abx = enemyGoalX - predX;
        var aby = candY - predY;
        var lenSq = abx * abx + aby * aby;
        var blocked = false;
        var minOppGap = 999;

        for (k = 0; k < players.length; k++) {
            var opp = players[k];
            if (opp.team !== p.team) {
                var u = lenSq > 1 ? constrain(((opp.x - predX) * abx + (opp.y - predY) * aby) / lenSq, 0, 1) : 0;
                var lineX = predX + abx * u;
                var lineY = predY + aby * u;
                var tLine = max(1, dist(predX, predY, lineX, lineY) / shotSpeed);
                if (canReachBallAt(opp, lineX, lineY, tLine, grav)) {
                    blocked = true;
                }
                var oppPredY = opp.onGround ? (groundY - opp.r) : constrain(opp.y + opp.vy * min(tArr, 10) + 0.5 * grav * min(tArr, 10) * min(tArr, 10), 40, groundY - opp.r);
                var gap = dist(opp.x, oppPredY, enemyGoalX, candY);
                if (gap < minOppGap) {
                    minOppGap = gap;
                }
            }
        }

        var cornerBonus = abs(candY - (goalTopY + groundY) * 0.5) * 0.45;
        var score = (blocked ? -650 : 500) + minOppGap * 3.2 + cornerBonus;
        if (score > bestScore) {
            bestScore = score;
            bestX = enemyGoalX;
            bestY = candY;
        }
    }

    if (bestScore < 0 && abs(enemyGoalX - predX) > 220) {
        bestX = lerp(predX, enemyGoalX, 0.52);
        bestY = 44;
    }

    return { x: bestX, y: bestY };
};

// Aiming
var computeShotAim = function(p, predX, predY, predVx, predVy, passTarget, isInsane, isUnbeatable, grav) {
    var lvl = getTeamAiLevel(p.team);
    var dirSign = p.team === 1 ? 1 : -1;
    var enemyGoalX = p.team === 1 ? fieldWidth - 18 : 18;
    var targetX = enemyGoalX;
    var jitterY = sin(p.aimSeed) * (isUnbeatable ? 0 : max(3, 24 - lvl));
    var midGoalY = (goalTopY + groundY) * 0.5;
    var targetY = midGoalY + jitterY;

    if (passTarget !== null) {
        var span = abs(passTarget.x - p.x);
        var laneClear = isPassLaneClear(predX, predY, passTarget.x + dirSign * 28, passTarget.y - 16, p.team);
        targetX = passTarget.x + passTarget.vx * 14 + dirSign * 36;
        if (!laneClear || span > 260) {
            targetY = min(passTarget.y - 68, groundY - 125);
        } else {
            targetY = min(passTarget.y - 26, groundY - 62);
        }
        if (dist(p.x, p.y, ball.x, ball.y) < p.r + ball.r + 42) {
            teamPassTarget[p.team] = passTarget;
            teamPassTimer[p.team] = 68;
            p.giveAndGoTimer = 85;
            if (random(0, 1) < 0.09) {
                if (passTarget.giveAndGoTimer > 0) {
                    sayLine(p, "onetwo");
                } else if ((passTarget.x - p.x) * dirSign < 0) {
                    sayLine(p, "backpass");
                } else if (abs(passTarget.x - p.x) > 260) {
                    sayLine(p, "through");
                } else {
                    sayLine(p, "pass");
                }
            }
        }
    } else if (isUnbeatable) {
        var optShot = findOptimalShotTarget(p, predX, predY, grav);
        targetX = optShot.x;
        targetY = optShot.y;
    } else if (lvl >= 5) {
        var oppKeeper = null;
        var minGoalDist = 380;
        var blockerClose = false;
        var stackedWall = false;
        var k = 0;
        for (k = 0; k < players.length; k++) {
            var opp = players[k];
            if (opp.team !== p.team) {
                var gd = abs(opp.x - enemyGoalX);
                if (gd < minGoalDist) {
                    minGoalDist = gd;
                    oppKeeper = opp;
                }
                if (abs(opp.x - predX) < 130 && ((p.team === 1 && opp.x > predX) || (p.team === 2 && opp.x < predX))) {
                    blockerClose = true;
                }
                if (gd < 175 && opp.y < groundY - 42) {
                    stackedWall = true;
                }
            }
        }
        if (adaptiveMode && lvl >= 12) {
            if (oppKeeper !== null) {
                if ((oppKeeper.y < groundY - 44 || oppKeeper.vy < -1.5) && !stackedWall) {
                    targetY = groundY - 15;
                } else {
                    targetY = goalTopY + 17;
                }
            } else if (adaptiveMode && (profile.humanAirborne || profile.concededLow > profile.concededHigh)) {
                targetY = groundY - 15;
            } else {
                targetY = goalTopY + 17;
            }
        } else if (stackedWall || blockerClose) {
            targetY = goalTopY + 20;
        } else if (oppKeeper !== null) {
            if (oppKeeper.y < groundY - 48 || oppKeeper.vy < -2) {
                targetY = groundY - 20;
            } else {
                targetY = goalTopY + 22;
            }
        } else if (p.aiStyle === "aerial" || isInsane) {
            targetY = goalTopY + 24;
        } else if (p.aiStyle === "counter") {
            targetY = groundY - 24;
        }
    }

    var dx = targetX - predX;
    var dy = targetY - predY;
    var dLen = max(1, sqrt(dx * dx + dy * dy));
    var nx = dx / dLen;
    var ny = dy / dLen;

    if (lvl >= 6) {
        var leadFactor = isUnbeatable ? 0.046 : (isInsane ? 0.036 : 0.03);
        nx -= predVx * leadFactor;
        ny -= predVy * leadFactor;
        var nLen = max(0.01, sqrt(nx * nx + ny * ny));
        nx /= nLen;
        ny /= nLen;
    }

    var contactDist = p.r + ball.r * 0.78;
    return {
        x: predX - nx * contactDist,
        y: predY - ny * contactDist,
        nx: nx,
        ny: ny
    };
};

// Sync
var assignTeamRoles = function(grav) {
    var isRocket = modes[modeIdx].rocket;
    var isWar = modes[modeIdx].war;
    var teamNum = 1;
    var i = 0;
    var j = 0;

    for (teamNum = 1; teamNum <= 2; teamNum++) {
        var lvl = getTeamAiLevel(teamNum);
        teamSafeClearer[teamNum] = null;
        teamKeeperRef[teamNum] = null;

        if (teamPassTimer[teamNum] > 0) {
            teamPassTimer[teamNum] -= 1;
            if (teamPassTimer[teamNum] <= 0) {
                teamPassTarget[teamNum] = null;
            }
        }

        var ownGoalX = teamNum === 1 ? 30 : fieldWidth - 30;
        var squad = [];
        var bestSafeClearer = null;
        var bestSafeScore = 999999;

        for (i = 0; i < players.length; i++) {
            if (players[i].team === teamNum) {
                var p = players[i];
                var safeSide = (teamNum === 1 && p.x <= ball.x - p.r * 0.3) || (teamNum === 2 && p.x >= ball.x + p.r * 0.3);
                var wrongSide = (teamNum === 1 && p.x > ball.x - p.r * 0.3) || (teamNum === 2 && p.x < ball.x + p.r * 0.3);
                var horizTime = abs(ballFutureX[10] - p.x) / max(3.5, p.maxSpeed);
                var tti = horizTime + (wrongSide ? 42 : 0);

                if (safeSide) {
                    var clearCost = abs(ball.x - p.x) / max(3.5, p.maxSpeed);
                    if (clearCost < bestSafeScore) {
                        bestSafeScore = clearCost;
                        bestSafeClearer = p;
                    }
                }

                if (teamPassTarget[teamNum] === p && teamPassTimer[teamNum] > 0) {
                    tti -= 48;
                }
                if (isRocket) {
                    var angToBall = atan2(ballFutureY[10] - p.y, ballFutureX[10] - p.x);
                    var turnCost = abs(wrapAngleDiff(angToBall, p.carAngle)) * 0.07;
                    tti = dist(p.x, p.y, ballFutureX[10], ballFutureY[10]) / 11.5 + turnCost - p.boost * 0.04;
                }
                squad.push({
                    player: p,
                    tti: tti,
                    goalDist: abs(p.x - ownGoalX)
                });
            }
        }

        teamSafeClearer[teamNum] = bestSafeClearer;

        if (squad.length === 0) {
            continue;
        }

        for (i = 1; i < squad.length; i++) {
            var cur = squad[i];
            j = i - 1;
            while (j >= 0 && squad[j].tti > cur.tti) {
                squad[j + 1] = squad[j];
                j -= 1;
            }
            squad[j + 1] = cur;
        }

        var ballDanger = (teamNum === 1 && ballFutureX[18] < fieldWidth * 0.42) || (teamNum === 2 && ballFutureX[18] > fieldWidth * 0.58) || ballGoalCrossT[teamNum] !== -1;
        var keeperIdx = -1;

        if (squad.length >= 2) {
            var furthestBack = -1;
            var bestKeeperIdx = -1;
            for (i = 0; i < squad.length; i++) {
                if (squad[i].player.role === "AI") {
                    if (bestKeeperIdx === -1 || squad[i].goalDist < furthestBack) {
                        furthestBack = squad[i].goalDist;
                        bestKeeperIdx = i;
                    }
                }
            }
            if (bestKeeperIdx !== -1 && (bestKeeperIdx > 0 || !ballDanger || lvl >= 3)) {
                keeperIdx = bestKeeperIdx;
                teamKeeperRef[teamNum] = squad[bestKeeperIdx].player;
            }
        }

        var challengersLeft = isWar ? 2 : 1;
        var supportAssigned = false;
        var coverAssigned = false;

        for (i = 0; i < squad.length; i++) {
            var pl = squad[i].player;
            if (i === keeperIdx) {
                pl.tacticalRole = "keeper";
            } else if (challengersLeft > 0) {
                pl.tacticalRole = "challenger";
                challengersLeft -= 1;
            } else if (!coverAssigned && !isWar) {
                pl.tacticalRole = "cover";
                coverAssigned = true;
            } else if (!supportAssigned) {
                pl.tacticalRole = "support";
                supportAssigned = true;
            } else if (pl.zone === "def") {
                pl.tacticalRole = "def";
            } else if (pl.zone === "mid") {
                pl.tacticalRole = "mid";
            } else {
                pl.tacticalRole = "fwd";
            }
        }
    }
};

// Keeper
var getOwnGoalClearance = function(p, topSpeed, isUnbeatable) {
    var dirSign = p.team === 1 ? 1 : -1;
    var ownGoalX = p.team === 1 ? 26 : fieldWidth - 26;
    var wrongSide = (p.team === 1 && p.x >= ball.x - p.r * 0.35) || (p.team === 2 && p.x <= ball.x + p.r * 0.35);
    var safeSide = (p.team === 1 && p.x < ball.x - p.r * 0.35) || (p.team === 2 && p.x > ball.x + p.r * 0.35);
    var defZoneLimit = modes[modeIdx].war ? 2200 : fieldWidth * 0.46;
    var ballInDefZone = (p.team === 1 && ball.x < defZoneLimit) || (p.team === 2 && ball.x > fieldWidth - defZoneLimit);
    var ballHeadingOwn = (p.team === 1 && (ball.vx < -1.0 || ballFutureX[18] < defZoneLimit)) || (p.team === 2 && (ball.vx > 1.0 || ballFutureX[18] > fieldWidth - defZoneLimit));
    var distBallX = abs(p.x - ball.x);
    var extraMargin = (adaptiveMode ? profile.extraClearMargin[p.team] : 0) + (isUnbeatable ? 28 : 0);
    var safeMate = teamSafeClearer[p.team];
    var mateHasClear = safeMate !== null && safeMate !== p && dist(safeMate.x, safeMate.y, ball.x, ball.y) < 260;

    if (wrongSide && (ballInDefZone || ballHeadingOwn || distBallX < p.r + ball.r + 74 + extraMargin)) {
        var behindBallX = constrain(ball.x - dirSign * (p.r + ball.r + 34 + extraMargin * 0.4), 22, fieldWidth - 22);
        if (mateHasClear) {
            behindBallX = constrain(ownGoalX + dirSign * 44, 22, fieldWidth - 22);
        }
        var vaultTriggerDist = p.r + ball.r + (isUnbeatable ? 115 : 86) + extraMargin * 0.5;
        var ballLowEnoughToVault = ball.y > groundY - 128 && ballFutureY[5] > groundY - 132;
        var wJump = false;
        var wDouble = false;

        if (distBallX < vaultTriggerDist && ballLowEnoughToVault) {
            if (p.onGround || p.surfaceJumpTimer > 0) {
                wJump = true;
                sayLine(p, "vaultClear");
            } else if (p.jumpsLeft > 0 && p.y + p.r > ball.y - ball.r - 24) {
                wDouble = true;
            }
        }

        return {
            active: true,
            targetX: behindBallX,
            targetY: groundY - p.r,
            wantJump: wJump,
            wantDoubleJump: wDouble,
            wantSlam: false,
            speed: topSpeed * 1.25
        };
    }

    if (safeSide && (ballInDefZone || ballHeadingOwn) && distBallX < 250) {
        if (mateHasClear && safeMate.tacticalRole === "keeper" && p.tacticalRole !== "keeper" && abs(safeMate.x - ball.x) < distBallX - 18) {
            return { active: false };
        }
        var kickPointX = ball.x - dirSign * (p.r + ball.r * 0.65);
        var wClearJump = false;
        var wClearSlam = false;
        if (ball.y < groundY - 26 && ball.y > groundY - 225 && distBallX < 98 && p.onGround) {
            wClearJump = true;
        }
        if (!p.onGround && ball.y >= groundY - 40 && distBallX < 78 && p.y < groundY - 58) {
            wClearSlam = true;
        }
        return {
            active: true,
            targetX: kickPointX,
            targetY: ball.y - 6,
            wantJump: wClearJump,
            wantDoubleJump: false,
            wantSlam: wClearSlam,
            speed: topSpeed * 1.24
        };
    }

    return { active: false };
};

var computeKeeperPlan = function(p, grav, topSpeed) {
    var lvl = getTeamAiLevel(p.team);
    var dirSign = p.team === 1 ? 1 : -1;
    var lineX = p.team === 1 ? goalWidth + 2 : fieldWidth - goalWidth - 2;
    var horizon = lvl >= 12 ? 179 : min(175, 56 + lvl * 12);
    var dangerPad = lvl === 20 ? 190 : (lvl >= 15 ? 145 : (82 + lvl * 5));

    var shotOnTarget = false;
    var crossT = ballGoalCrossT[p.team];
    var t = 0;

    if (crossT > 0 && crossT < horizon) {
        shotOnTarget = true;
    } else {
        for (t = 1; t < horizon; t++) {
            var sfx = ballFutureX[t];
            var sfy = ballFutureY[t];
            var inMouth = (p.team === 1 && sfx <= goalWidth + ball.r + dangerPad && sfy > goalTopY - ball.r - 28) || (p.team === 2 && sfx >= fieldWidth - goalWidth - ball.r - dangerPad && sfy > goalTopY - ball.r - 28);
            if (inMouth) {
                shotOnTarget = true;
                crossT = t;
                break;
            }
        }
    }

    if (shotOnTarget && crossT > 0) {
        var bestSaveT = crossT;
        var lastLineT = crossT;
        var foundReach = false;
        var searchLimit = lvl === 20 ? min(horizon - 1, crossT + 4) : min(horizon - 1, crossT + 2);
        for (t = 1; t <= searchLimit; t++) {
            var bx = ballFutureX[t];
            var by = ballFutureY[t];
            var inCreaseZone = (p.team === 1 && bx >= goalWidth - 2 && bx <= goalWidth + 85) || (p.team === 2 && bx <= fieldWidth - goalWidth + 2 && bx >= fieldWidth - goalWidth - 85);
            var safeOutOfNet = (p.team === 1 && bx >= goalWidth - 2) || (p.team === 2 && bx <= fieldWidth - goalWidth + 2);
            if (safeOutOfNet) {
                lastLineT = t;
                if (canReachBallAt(p, bx, by, t, grav) && (inCreaseZone || lvl < 20)) {
                    bestSaveT = t;
                    foundReach = true;
                    break;
                }
            }
        }
        if (!foundReach) {
            bestSaveT = lastLineT;
        }

        var saveX = ballFutureX[bestSaveT];
        var saveY = ballFutureY[bestSaveT];
        var minSaveX = p.team === 1 ? goalWidth + 1 : fieldWidth - goalWidth - 68;
        var maxSaveX = p.team === 1 ? goalWidth + 68 : fieldWidth - goalWidth - 1;
        var interceptX = constrain(saveX - dirSign * (p.r * 0.72), minSaveX, maxSaveX);
        var interceptY = saveY;
        var wJump = false;
        var wDouble = false;
        var wSlam = false;
        var isHighShot = interceptY < groundY - p.r - 12;
        var isLowShot = interceptY >= groundY - p.r - 12;

        if (isHighShot) {
            var jumpTriggerX = lvl === 20 ? 240 : (lvl >= 15 ? 185 : (115 + lvl * 5));
            var jumpTriggerT = lvl === 20 ? 42 : 30;
            if (abs(saveX - p.x) < jumpTriggerX && bestSaveT <= jumpTriggerT) {
                if (p.onGround || p.surfaceJumpTimer > 0) {
                    wJump = true;
                } else if (p.jumpsLeft > 0 && interceptY < p.y - 10) {
                    if (lvl === 20 || p.vy >= -3.8 || bestSaveT <= 18) {
                        wDouble = true;
                    }
                }
            }
        } else if (isLowShot) {
            if (!p.onGround && p.y < interceptY - 12 && lvl >= 2) {
                wSlam = true;
            }
        }

        var saveSpd = topSpeed * (lvl === 20 ? 2.25 : (lvl >= 15 ? 1.58 : 1.35));
        return {
            shotIncoming: true,
            crossT: crossT,
            predX: saveX,
            predY: saveY,
            targetX: interceptX,
            targetY: interceptY,
            wantJump: wJump,
            wantDoubleJump: wDouble,
            wantSlam: wSlam,
            speed: saveSpd
        };
    }

    var creaseMax = lvl === 20 ? 44 : 36;
    var bisectorRatio = lvl === 20 ? 0.24 : 0.3;
    var bisectorX = lerp(lineX, ballFutureX[8], bisectorRatio);
    var trackX = constrain(bisectorX, min(lineX, lineX + dirSign * creaseMax), max(lineX, lineX + dirSign * creaseMax));
    var trackY = ballFutureY[8];
    var wSweepJump = false;
    var wSweepDouble = false;
    var ballNearCrease = (p.team === 1 && ballFutureX[6] < goalWidth + 95) || (p.team === 2 && ballFutureX[6] > fieldWidth - goalWidth - 95);
    if (ballNearCrease && trackY < groundY - p.r - 16 && trackY > goalTopY - 24) {
        if (p.onGround) {
            wSweepJump = true;
        } else if (p.jumpsLeft > 0 && trackY < p.y - 14) {
            wSweepDouble = true;
        }
    }

    return {
        shotIncoming: false,
        crossT: -1,
        predX: ballFutureX[8],
        predY: trackY,
        targetX: trackX,
        targetY: trackY,
        wantJump: wSweepJump,
        wantDoubleJump: wSweepDouble,
        wantSlam: (!p.onGround && ballNearCrease && trackY >= groundY - p.r - 12 && p.y < trackY - 14),
        speed: topSpeed * (lvl === 20 ? 2.05 : 1.38)
    };
};

// Defense
var computeDefenseHolePosition = function(p, grav, topSpeed, keeperPlan) {
    var lvl = getTeamAiLevel(p.team);
    var dirSign = p.team === 1 ? 1 : -1;
    var ownGoalX = p.team === 1 ? 26 : fieldWidth - 26;
    var lineX = p.team === 1 ? goalWidth + 2 : fieldWidth - goalWidth - 2;
    var midX = fieldWidth * 0.5;
    var keeper = teamKeeperRef[p.team];
    var crossT = ballGoalCrossT[p.team];
    var fX16 = ballFutureX[16];
    var fY16 = ballFutureY[16];

    if (crossT > 0 && crossT < 165) {
        var goalX = ballFutureX[crossT];
        var goalY = ballFutureY[crossT];
        var keeperCanSave = keeper !== null && canReachBallAt(keeper, goalX, goalY, crossT, grav);
        if (!keeperCanSave || keeper === null || lvl >= 15) {
            var minBlockX = p.team === 1 ? goalWidth + 1 : fieldWidth - goalWidth - 52;
            var maxBlockX = p.team === 1 ? goalWidth + 52 : fieldWidth - goalWidth - 1;
            var blockX = constrain(goalX - dirSign * (p.r * 0.75), minBlockX, maxBlockX);
            var wBlockJump = false;
            var wBlockDouble = false;
            if (goalY < groundY - p.r - 14 && abs(blockX - p.x) < 175) {
                if (p.onGround || p.surfaceJumpTimer > 0) {
                    wBlockJump = true;
                } else if (p.jumpsLeft > 0 && goalY < p.y - 10) {
                    wBlockDouble = true;
                }
            }
            return {
                active: true,
                targetX: blockX,
                targetY: goalY,
                wantJump: wBlockJump,
                wantDoubleJump: wBlockDouble,
                speed: topSpeed * (lvl === 20 ? 2.15 : 1.42)
            };
        }
    }

    var dangerOpp = null;
    var dangerScore = 99999;
    var i = 0;
    for (i = 0; i < players.length; i++) {
        var opp = players[i];
        if (opp.team !== p.team) {
            var distOwnGoal = abs(opp.x - ownGoalX);
            if (distOwnGoal < dangerScore) {
                dangerScore = distOwnGoal;
                dangerOpp = opp;
            }
        }
    }

    if (p.tacticalRole === "cover") {
        var keeperSteppedOut = keeper !== null && (abs(keeper.x - lineX) > 42 || !keeper.onGround);
        if (keeperSteppedOut) {
            return {
                active: true,
                targetX: lineX + dirSign * 4,
                targetY: groundY - p.r,
                wantJump: false,
                wantDoubleJump: false,
                speed: topSpeed * 1.45
            };
        }

        var goalMidRef = lerp(lineX + dirSign * 36, fX16, 0.32);
        if (dangerOpp !== null) {
            var oppGoalSide = dangerOpp.x - dirSign * (p.r + 22);
            if ((p.team === 1 && oppGoalSide < goalMidRef) || (p.team === 2 && oppGoalSide > goalMidRef)) {
                goalMidRef = oppGoalSide;
            }
        }

        if (keeper !== null && abs(goalMidRef - keeper.x) < p.r * 3.2) {
            goalMidRef = keeper.x + dirSign * (p.r * 3.4);
        }

        var maxCoverX = p.team === 1 ? fieldWidth * 0.44 : fieldWidth - goalWidth - 4;
        var minCoverX = p.team === 1 ? goalWidth + 4 : fieldWidth * 0.56;
        goalMidRef = constrain(goalMidRef, minCoverX, maxCoverX);

        var wCoverJump = false;
        if (keeperPlan.shotIncoming && keeper !== null && !keeper.onGround && fY16 >= groundY - p.r - 22) {
            wCoverJump = false;
        } else if (abs(fX16 - goalMidRef) < 82 && fY16 < groundY - p.r - 22 && fY16 > groundY - 235 && p.onGround) {
            wCoverJump = true;
        }

        return {
            active: true,
            targetX: goalMidRef,
            targetY: fY16,
            wantJump: wCoverJump,
            wantDoubleJump: false,
            speed: topSpeed * 1.24
        };
    }

    if (p.tacticalRole === "support") {
        var ballInEnemyHalf = (p.team === 1 && fX16 > midX + 35) || (p.team === 2 && fX16 < midX - 35);
        if (ballInEnemyHalf) {
            var runLead = modes[modeIdx].war ? 520 : 215;
            var crossSpot = constrain(fX16 + dirSign * runLead, 120, fieldWidth - 120);
            return {
                active: true,
                targetX: crossSpot + p.slotOffset * 0.25,
                targetY: groundY - p.r,
                wantJump: false,
                wantDoubleJump: false,
                speed: topSpeed
            };
        }
        var midHoleX = constrain(fX16 - dirSign * 165, goalWidth + 24, fieldWidth - goalWidth - 24);
        if (dangerOpp !== null && abs(dangerOpp.x - ownGoalX) < fieldWidth * 0.55) {
            var blockLaneX = dangerOpp.x - dirSign * (p.r + 24);
            if ((p.team === 1 && blockLaneX < midHoleX) || (p.team === 2 && blockLaneX > midHoleX)) {
                midHoleX = max(goalWidth + 24, blockLaneX);
            }
        }
        return {
            active: true,
            targetX: midHoleX,
            targetY: groundY - p.r,
            wantJump: false,
            wantDoubleJump: false,
            speed: topSpeed * 1.15
        };
    }

    return { active: false };
};

// HighAI
var findClosestDefenderAhead = function(p, bx) {
    var bestOpp = null;
    var bestDist = 99999;
    var i = 0;
    for (i = 0; i < players.length; i++) {
        var opp = players[i];
        if (opp.team !== p.team) {
            var ahead = (p.team === 1 && opp.x > bx - 18) || (p.team === 2 && opp.x < bx + 18);
            var d = abs(opp.x - bx);
            if (ahead && d < bestDist) {
                bestDist = d;
                bestOpp = opp;
            }
        }
    }
    return bestOpp;
};

var getHumanInputVector = function(h) {
    var ix = 0;
    var iy = 0;
    if (h.role === "P1") {
        if (keys[65]) {
            ix -= 1;
        }
        if (keys[68]) {
            ix += 1;
        }
        if (keys[87]) {
            iy -= 1;
        }
        if (keys[83]) {
            iy += 1;
        }
    } else if (h.role === "P2") {
        if (keys[37]) {
            ix -= 1;
        }
        if (keys[39]) {
            ix += 1;
        }
        if (keys[38]) {
            iy -= 1;
        }
        if (keys[40]) {
            iy += 1;
        }
    } else if (h.role === "P3") {
        if (keys[74]) {
            ix -= 1;
        }
        if (keys[76]) {
            ix += 1;
        }
        if (keys[73]) {
            iy -= 1;
        }
        if (keys[75]) {
            iy += 1;
        }
    } else if (h.role === "P4") {
        if (keys[70]) {
            ix -= 1;
        }
        if (keys[72]) {
            ix += 1;
        }
        if (keys[84]) {
            iy -= 1;
        }
        if (keys[71]) {
            iy += 1;
        }
    }
    return { x: ix, y: iy };
};

var updateUltraRocketAI = function(p, grav, isUnbeatable) {
    var lvl = getTeamAiLevel(p.team);
    var dirSign = p.team === 1 ? 1 : -1;
    var enemyGoalX = p.team === 1 ? fieldWidth - 18 : 18;
    var ownGoalX = p.team === 1 ? 34 : fieldWidth - 34;

    if (p.jukeCooldown > 0) {
        p.jukeCooldown -= 1;
    }

    var bestT = 170;
    var t = 0;
    var maxCruise = isUnbeatable ? 28.0 : (lvl >= 15 ? 17.5 : (p.boost > 20 ? 15.2 : 12.2));
    for (t = 1; t < 175; t++) {
        var fx = ballFutureX[t];
        var fy = ballFutureY[t];
        var dFuture = dist(p.x + p.vx * min(t, 5), p.y + p.vy * min(t, 5), fx, fy);
        if (dFuture <= maxCruise * t + p.r + 24) {
            bestT = t;
            break;
        }
    }

    var predX = ballFutureX[bestT];
    var predY = ballFutureY[bestT];
    var predVx = ballFutureVx[bestT];
    var predVy = ballFutureVy[bestT];

    var shotIncoming = false;
    for (t = 1; t < 175; t++) {
        var sfx = ballFutureX[t];
        var sfy = ballFutureY[t];
        if ((p.team === 1 && sfx < goalWidth + ball.r + 95 && sfy > goalTopY - 32) || (p.team === 2 && sfx > fieldWidth - goalWidth - ball.r - 95 && sfy > goalTopY - 32)) {
            shotIncoming = true;
            predX = sfx;
            predY = sfy;
            break;
        }
    }

    if (isUnbeatable) {
        p.boost = 100;
    }

    var passMate = (p.tacticalRole === "challenger" && !shotIncoming) ? findPassTarget(p) : null;
    var aim = computeShotAim(p, predX, predY, predVx, predVy, passMate, true, isUnbeatable, grav);
    var targetX = aim.x;
    var targetY = aim.y;

    var wrongSide = (p.team === 1 && p.x >= ball.x - 4) || (p.team === 2 && p.x <= ball.x + 4);
    var ballInDefZone = (p.team === 1 && ball.x < fieldWidth * 0.45) || (p.team === 2 && ball.x > fieldWidth * 0.55);

    if (wrongSide && ballInDefZone) {
        targetX = constrain(ball.x - dirSign * (p.r + ball.r + 32), 24, fieldWidth - 24);
        targetY = min(ball.y - ball.r - p.r - 44, groundY - 125);
    } else if (shotIncoming) {
        var minSaveRX = p.team === 1 ? goalWidth - p.r * 0.25 : 22;
        var maxSaveRX = p.team === 1 ? fieldWidth - 22 : fieldWidth - goalWidth + p.r * 0.25;
        targetX = constrain(predX - dirSign * (p.r * 0.8), minSaveRX, maxSaveRX);
        targetY = predY;
    } else if (p.tacticalRole === "keeper") {
        var watchZone = p.team === 1 ? predX < fieldWidth * 0.48 : predX > fieldWidth * 0.52;
        if (watchZone) {
            targetX = constrain(predX - dirSign * 14, 48, fieldWidth - 48);
            if (p.team === 1) {
                targetX = min(targetX, fieldWidth * 0.36);
            } else {
                targetX = max(targetX, fieldWidth * 0.64);
            }
            targetY = min(predY, groundY - p.r);
        } else {
            targetX = ownGoalX + dirSign * 56;
            targetY = groundY - p.r - 48;
        }
    } else if (p.tacticalRole === "cover") {
        targetX = constrain(lerp(ownGoalX + dirSign * 64, ball.x, 0.36), 44, fieldWidth - 44);
        targetY = groundY - p.r - 36;
    } else if (p.tacticalRole === "support") {
        var weAttack = (p.team === 1 && ball.x > fieldWidth * 0.44) || (p.team === 2 && ball.x < fieldWidth * 0.56);
        if (weAttack) {
            targetX = constrain(enemyGoalX - dirSign * 210, 120, fieldWidth - 120);
            targetY = groundY - p.r - 95;
        } else {
            targetX = constrain(ball.x - dirSign * 160, 90, fieldWidth - 90);
            targetY = groundY - p.r - 32;
        }
    } else {
        var defAhead = findClosestDefenderAhead(p, predX);
        if (defAhead !== null && abs(defAhead.x - predX) < 115 && p.jukeCooldown <= 0 && abs(predX - p.x) < 150) {
            targetY = predY - 34;
            targetX = predX - dirSign * 22;
            p.jukeCooldown = 55;
            sayLine(p, "juke");
        } else if (!isUnbeatable && p.boost < 28 && dist(p.x, p.y, ball.x, ball.y) > 270) {
            var bestPadDist = 99999;
            var bi = 0;
            for (bi = 0; bi < boostPads.length; bi++) {
                if (boostPads[bi].timer <= 0) {
                    var pd = dist(p.x, p.y, boostPads[bi].x, boostPads[bi].y);
                    if (pd < bestPadDist) {
                        bestPadDist = pd;
                        targetX = boostPads[bi].x;
                        targetY = boostPads[bi].y;
                    }
                }
            }
        }
    }

    var dx = targetX - p.x;
    var dy = targetY - p.y;
    var distTarget = sqrt(dx * dx + dy * dy);
    var pdGain = isUnbeatable ? 0.68 : (lvl >= 15 ? 0.34 : 0.25);
    var dampGain = isUnbeatable ? 0.96 : 0.8;
    var desVx = dx * pdGain - p.vx * dampGain;
    var desVy = dy * pdGain - p.vy * dampGain - grav * 8.4;
    var desiredAngle = atan2(desVy, desVx);
    var turnRate = isUnbeatable ? 75.0 : (lvl >= 15 ? 16.0 : (5.5 + (lvl - 10) * 1.4));
    var angleDiff = wrapAngleDiff(desiredAngle, p.carAngle);

    p.carAngle += constrain(angleDiff, -turnRate, turnRate);
    if (p.onGround && p.carAngle > 0) {
        if (p.carAngle < 90) {
            p.carAngle = 0;
        } else {
            p.carAngle = -180;
        }
    }

    var needHover = !p.onGround && (targetY < p.y + 6 || p.vy > 1.2) && p.carAngle < -14 && p.carAngle > -166;
    var wantThrust = (abs(angleDiff) < (isUnbeatable ? 95 : 46) && distTarget > 4) || needHover;

    if (wantThrust) {
        var thrustAcc = (isUnbeatable ? 1.35 : (lvl >= 15 ? 0.72 : 0.58)) + (p.maxSpeed - 4.1) * 0.045;
        var wantSuper = p.boost > 0 && abs(angleDiff) < 55 && (distTarget > 45 || shotIncoming || isUnbeatable || dist(p.x, p.y, ball.x, ball.y) < 145);
        if (wantSuper) {
            p.boosting = true;
            p.thrusting = true;
            p.boost = max(0, p.boost - (isUnbeatable ? 0 : 0.75));
            thrustAcc *= isUnbeatable ? 2.35 : 1.68;
            spawnBoostFlame(p.x - cos(p.carAngle) * p.r * 1.15, p.y - sin(p.carAngle) * p.r * 1.15, -cos(p.carAngle) * 4.8, -sin(p.carAngle) * 4.8, true);
        } else {
            p.thrusting = true;
            spawnBoostFlame(p.x - cos(p.carAngle) * p.r * 1.15, p.y - sin(p.carAngle) * p.r * 1.15, -cos(p.carAngle) * 3.4, -sin(p.carAngle) * 3.4, false);
        }
        p.vx += cos(p.carAngle) * thrustAcc;
        p.vy += sin(p.carAngle) * thrustAcc;
        if (sin(p.carAngle) < -0.22 && p.onGround) {
            p.onGround = false;
        }
    }
};

var updateUltraAI = function(p, grav, isUnbeatable) {
    if (modes[modeIdx].rocket) {
        updateUltraRocketAI(p, grav, isUnbeatable);
        return;
    }

    var lvl = getTeamAiLevel(p.team);
    var midX = fieldWidth * 0.5;
    var dirSign = p.team === 1 ? 1 : -1;
    var enemyGoalX = p.team === 1 ? fieldWidth - 16 : 16;
    var ownGoalX = p.team === 1 ? 26 : fieldWidth - 26;

    if (p.jukeCooldown > 0) {
        p.jukeCooldown -= 1;
    }
    if (p.ultraTimer > 0) {
        p.ultraTimer -= 1;
        if (p.ultraTimer <= 0) {
            p.ultraTrick = "none";
        }
    }

    if (matchTicks % 12 === 0) {
        if (abs(p.x - p.lastCheckX) < 12 && abs(ball.x - p.x) < p.r + ball.r + 36) {
            p.stuckTicks += 12;
        } else {
            p.stuckTicks = 0;
        }
        p.lastCheckX = p.x;
    }

    if (p.stuckTicks >= 24) {
        p.stuckTicks = 0;
        if (p.onGround) {
            executeJump(p);
            p.vx = lerp(p.vx, -dirSign * p.maxSpeed, 0.35);
        } else {
            executeSlam(p);
        }
        return;
    }

    var bestT = 170;
    var t = 0;
    for (t = 1; t < 175; t++) {
        if (canReachBallAt(p, ballFutureX[t], ballFutureY[t], t, grav)) {
            bestT = t;
            break;
        }
    }

    var predX = ballFutureX[bestT];
    var predY = ballFutureY[bestT];
    var predVx = ballFutureVx[bestT];
    var predVy = ballFutureVy[bestT];

    var oppHuman = null;
    var hi = 0;
    for (hi = 0; hi < players.length; hi++) {
        if (players[hi].role !== "AI" && players[hi].team !== p.team) {
            if (oppHuman === null || abs(players[hi].x - ball.x) < abs(oppHuman.x - ball.x)) {
                oppHuman = players[hi];
            }
        }
    }

    if ((isUnbeatable || (adaptiveMode && lvl >= 12)) && oppHuman !== null) {
        var hKeys = getHumanInputVector(oppHuman);
        var humanFutX = oppHuman.x + (oppHuman.vx + hKeys.x * 2.5) * min(bestT, 12);
        var humanFutY = oppHuman.y + (oppHuman.vy + hKeys.y * 4.5) * min(bestT, 8);
        var humanDistBall = dist(humanFutX, humanFutY, predX, predY);
        if (humanDistBall < 115 && abs(predX - p.x) > 28) {
            var shotDirX = predX - humanFutX;
            var shotDirY = predY - humanFutY;
            var sLen = max(1, sqrt(shotDirX * shotDirX + shotDirY * shotDirY));
            predX += (shotDirX / sLen) * 70;
            predY = constrain(predY + (shotDirY / sLen) * 56, goalTopY - 24, groundY - p.r);
        }
    }

    var topSpeed = isUnbeatable ? p.maxSpeed * 2.15 : (lvl >= 15 ? p.maxSpeed * (1.22 + (lvl - 15) * 0.07) : p.maxSpeed * (1.06 + (lvl - 10) * 0.025));
    var keeperPlan = computeKeeperPlan(p, grav, topSpeed);
    var shotIncoming = keeperPlan.shotIncoming;
    var holePos = computeDefenseHolePosition(p, grav, topSpeed, keeperPlan);
    var isSolo = p.tacticalRole === "challenger" && teamKeeperRef[p.team] === null;
    var oppThreatening = false;
    var oi = 0;
    for (oi = 0; oi < players.length; oi++) {
        var oppCh = players[oi];
        if (oppCh.team !== p.team) {
            var oppCloseToBall = dist(oppCh.x, oppCh.y, ball.x, ball.y) < abs(p.x - ball.x) + 32;
            var oppHasShotAngle = (p.team === 1 && oppCh.x > ball.x - 16) || (p.team === 2 && oppCh.x < ball.x + 16);
            if (oppCloseToBall && oppHasShotAngle) {
                oppThreatening = true;
            }
        }
    }
    var ballInOwnHalf = (p.team === 1 && ball.x < midX + 35) || (p.team === 2 && ball.x > midX - 35);
    var soloDanger = isSolo && (shotIncoming || ballInOwnHalf || oppThreatening);

    var passMate = (p.tacticalRole === "challenger" && !shotIncoming) ? findPassTarget(p) : null;
    var aim = computeShotAim(p, predX, predY, predVx, predVy, passMate, true, isUnbeatable, grav);
    var targetX = aim.x;
    var targetY = aim.y;
    var wantJump = false;
    var wantDoubleJump = false;
    var wantSlam = false;
    var desiredSpeed = topSpeed;

    var defAhead = findClosestDefenderAhead(p, predX);
    var distToEnemyGoal = abs(enemyGoalX - predX);
    var inFaceoff = (matchTicks - profile.kickoffTick < 85) && abs(ball.x - midX) < 190 && !shotIncoming;
    var fPlan = teamFaceoffPlan[p.team];
    var clearCmd = getOwnGoalClearance(p, topSpeed, isUnbeatable);

    if (clearCmd.active && (p.tacticalRole === "challenger" || p.tacticalRole === "keeper" || p.tacticalRole === "cover" || shotIncoming)) {
        targetX = clearCmd.targetX;
        targetY = clearCmd.targetY;
        wantJump = clearCmd.wantJump;
        wantDoubleJump = clearCmd.wantDoubleJump;
        wantSlam = clearCmd.wantSlam;
        desiredSpeed = clearCmd.speed;
    } else if (shotIncoming && (p.tacticalRole === "keeper" || soloDanger)) {
        predX = keeperPlan.predX;
        predY = keeperPlan.predY;
        targetX = keeperPlan.targetX;
        targetY = keeperPlan.targetY;
        wantJump = keeperPlan.wantJump;
        wantDoubleJump = keeperPlan.wantDoubleJump;
        wantSlam = keeperPlan.wantSlam;
        desiredSpeed = keeperPlan.speed;
    } else if (isSolo && soloDanger && isUnbeatable && !shotIncoming) {
        var lineGuardX = p.team === 1 ? goalWidth + 6 : fieldWidth - goalWidth - 6;
        var shadowX = constrain(lerp(lineGuardX, ball.x, 0.22), min(lineGuardX, lineGuardX + dirSign * 54), max(lineGuardX, lineGuardX + dirSign * 54));
        targetX = shadowX;
        targetY = ball.y;
        desiredSpeed = topSpeed * 2.1;
        if (abs(ball.x - p.x) < 130 && ball.y < groundY - p.r - 14 && p.onGround) {
            wantJump = true;
        }
    } else if (p.tacticalRole === "keeper") {
        predX = keeperPlan.predX;
        predY = keeperPlan.predY;
        targetX = keeperPlan.targetX;
        targetY = keeperPlan.targetY;
        wantJump = keeperPlan.wantJump;
        wantDoubleJump = keeperPlan.wantDoubleJump;
        wantSlam = keeperPlan.wantSlam;
        desiredSpeed = keeperPlan.speed;
    } else if (holePos.active && (p.tacticalRole === "cover" || p.tacticalRole === "support")) {
        targetX = holePos.targetX;
        targetY = holePos.targetY;
        wantJump = holePos.wantJump;
        wantDoubleJump = holePos.wantDoubleJump;
        desiredSpeed = holePos.speed;
    } else if (inFaceoff && p.tacticalRole === "challenger" && (!isUnbeatable || (adaptiveMode && profile.banKickoffJump[p.team]))) {
        var elapsed = matchTicks - profile.kickoffTick;
        if (fPlan === "groundedCounter") {
            targetX = midX - dirSign * 64;
            targetY = groundY - p.r;
        } else if (fPlan === "delayedFake" && elapsed < 28) {
            targetX = midX - dirSign * 145;
            desiredSpeed = topSpeed * 0.45;
        } else if (fPlan === "highChip") {
            targetX = predX - dirSign * (p.r + ball.r * 0.45);
            targetY = predY + 8;
            if (abs(predX - p.x) < 76 && p.onGround && !(adaptiveMode && profile.banKickoffJump[p.team])) {
                wantJump = true;
            }
        } else if (fPlan === "backPassSet") {
            targetX = predX + dirSign * (p.r * 0.5);
            if (abs(predX - p.x) < 62 && p.onGround && !(adaptiveMode && profile.banKickoffJump[p.team])) {
                wantJump = true;
            }
        } else if (fPlan === "aerialContest") {
            targetX = predX - dirSign * (p.r + ball.r * 0.65);
            targetY = predY - 24;
            if (abs(predX - p.x) < 95 && p.onGround && !(adaptiveMode && profile.banKickoffJump[p.team])) {
                wantJump = true;
            }
        }
    } else if (p.giveAndGoTimer > 0 && teamPassTarget[p.team] !== p && teamPassTimer[p.team] > 0) {
        var runSpan = modes[modeIdx].war ? 480 : 250;
        targetX = constrain(ball.x + dirSign * runSpan, 110, fieldWidth - 110);
        targetY = groundY - p.r;
    } else if (p.tacticalRole === "def") {
        var defendZone = p.team === 1 ? predX < midX + 800 : predX > midX - 800;
        if (defendZone) {
            targetX = lerp(aim.x, ownGoalX + dirSign * (fieldWidth * 0.18) + p.slotOffset, 0.55);
        } else {
            targetX = ownGoalX + dirSign * (fieldWidth * 0.22) + p.slotOffset;
        }
    } else if (p.tacticalRole === "mid") {
        var shiftMid = constrain(ball.x - dirSign * 260, fieldWidth * 0.2, fieldWidth * 0.8);
        targetX = lerp(aim.x, shiftMid, 0.55) + p.slotOffset * 0.4;
    } else if (p.tacticalRole === "fwd") {
        var shiftFwd = constrain(ball.x + dirSign * 240, fieldWidth * 0.25, fieldWidth * 0.88);
        targetX = lerp(aim.x, shiftFwd, 0.45) + p.slotOffset * 0.35;
    } else {
        if ((p.team === 1 && ball.x < p.x - 14) || (p.team === 2 && ball.x > p.x + 14)) {
            if (defAhead !== null && abs(defAhead.x - ball.x) < 120 && abs(ball.x - p.x) < 48 && ball.y < groundY - 26 && ((p.team === 1 && ball.x > midX) || (p.team === 2 && ball.x < midX))) {
                targetX = predX + dirSign * (p.r * 0.65);
                targetY = predY - 12;
                wantJump = true;
                sayLine(p, "trick");
            } else {
                targetX = predX - dirSign * (p.r + ball.r + 22);
                if (abs(ball.x - p.x) < p.r + ball.r + 75 && ball.y > groundY - 115 && p.onGround) {
                    wantJump = true;
                }
            }
        } else if (p.ultraTrick === "none" && p.jukeCooldown <= 0 && defAhead !== null && abs(defAhead.x - predX) < 125 && abs(predX - p.x) < 125) {
            if (!defAhead.onGround || abs(defAhead.vx) > 2.4 || (adaptiveMode && profile.airRate > 0.34)) {
                p.ultraTrick = "bait";
                p.ultraTimer = isUnbeatable ? 7 : 13;
                p.jukeCooldown = 55;
                sayLine(p, "juke");
            } else if (defAhead.onGround && predY > groundY - 58) {
                p.ultraTrick = "chip";
                p.ultraTimer = 22;
                p.jukeCooldown = 55;
                sayLine(p, "juke");
            }
        }

        if (p.ultraTrick === "bait") {
            targetX = predX - dirSign * (p.r + ball.r + 34);
            desiredSpeed = topSpeed * 0.52;
        } else if (p.ultraTrick === "chip") {
            targetX = predX - dirSign * (p.r + ball.r * 0.42);
            targetY = predY + ball.r * 0.55;
            desiredSpeed = topSpeed * 0.8;
            if (abs(ball.x - p.x) < p.r + ball.r + 14 && p.onGround) {
                wantJump = true;
            }
        } else if (defAhead === null && distToEnemyGoal > 290 && predY > groundY - 52 && abs(predX - p.x) < 85) {
            targetX = predX - dirSign * (p.r + ball.r * 0.62);
            targetY = predY + 6;
            desiredSpeed = topSpeed * 0.85;
        }
    }

    var k = 0;
    for (k = 0; k < players.length; k++) {
        var mate = players[k];
        if (mate !== p && mate.team === p.team && abs(mate.x - targetX) < p.r * 3.2 && p.tacticalRole !== "challenger") {
            targetX += (p.x >= mate.x ? 1 : -1) * (p.r * 3.4);
        }
    }
    targetX = constrain(targetX, 20, fieldWidth - 20);

    var horizReach = isUnbeatable ? 132 : (90 + (lvl - 10) * 3);
    var horizClose = abs(predX - p.x) < horizReach;
    var onAttackSide = (p.team === 1 && predX >= p.x - 20) || (p.team === 2 && predX <= p.x + 20);

    if (!clearCmd.active && !shotIncoming && p.tacticalRole === "challenger" && horizClose && onAttackSide) {
        if (targetY < p.y - 8 && targetY > p.y - 340) {
            wantJump = true;
        }
        if (!p.onGround && p.jumpsLeft > 0 && p.vy >= -1.5 && targetY < p.y - 16 && abs(predX - p.x) < horizReach) {
            wantDoubleJump = true;
        }
    }

    if (adaptiveMode && inFaceoff && profile.banKickoffJump[p.team] && !clearCmd.active) {
        wantJump = false;
        wantDoubleJump = false;
    }

    if (adaptiveMode && profile.stayGroundedSave[p.team] && shotIncoming && predY > groundY - 54 && !clearCmd.active) {
        wantJump = false;
        wantDoubleJump = false;
    }

    if (!p.onGround && !p.slamming && !shotIncoming) {
        var overBall = abs(ball.x - p.x) < 28 && ball.y > p.y + 14 && p.y < groundY - 56;
        var inSlamRange = (p.team === 1 && p.x <= ball.x + 8 && ball.x > midX - 40) || (p.team === 2 && p.x >= ball.x - 8 && ball.x < midX + 40);
        if (overBall && inSlamRange) {
            wantSlam = true;
            sayLine(p, "trick");
        }
        if (oppHuman !== null && abs(oppHuman.x - p.x) < 84 && oppHuman.onGround && abs(ball.x - p.x) < 92 && p.y < groundY - 56) {
            wantSlam = true;
        }
    }

    var deadzone = isUnbeatable ? 0.05 : max(0.3, 1.4 - (lvl - 10) * 0.12);
    var accel = isUnbeatable ? 1.0 : (0.35 + (lvl - 10) * 0.055);
    var moveDir = 0;
    if (p.x < targetX - deadzone) {
        moveDir = 1;
    } else if (p.x > targetX + deadzone) {
        moveDir = -1;
    }

    if (!p.slamming) {
        p.vx = lerp(p.vx, moveDir * desiredSpeed, accel);
    }

    if (wantSlam && p.aiJumpDelay <= 0) {
        executeSlam(p);
        p.aiJumpDelay = isUnbeatable ? 0 : 2;
    } else if (wantJump && (p.onGround || p.surfaceJumpTimer > 0) && p.aiJumpDelay <= 0) {
        executeJump(p);
        if (isUnbeatable) {
            var desiredLift = constrain(abs(targetY - p.y) * 0.13 + 7.2, p.jumpForce, p.jumpForce + 3.4);
            p.vy = -desiredLift;
        }
        p.aiJumpDelay = 0;
    } else if (wantDoubleJump && p.aiJumpDelay <= 0) {
        executeJump(p);
        if (isUnbeatable) {
            var desiredLift2 = constrain(abs(targetY - p.y) * 0.13 + 7.0, p.jumpForce * 0.92, p.jumpForce + 3.0);
            p.vy = -desiredLift2;
        }
        p.aiJumpDelay = 0;
    }

    if (p.aiJumpDelay > 0) {
        p.aiJumpDelay -= 1;
    }
};

// Rocket
var updateRocketAI = function(p, grav) {
    var lvl = getTeamAiLevel(p.team);
    var dirSign = p.team === 1 ? 1 : -1;
    var enemyGoalX = p.team === 1 ? fieldWidth - 20 : 20;
    var ownGoalX = p.team === 1 ? 34 : fieldWidth - 34;

    p.styleTimer -= 1;
    p.aimSeed += random(2.5, 6.0);
    if (p.styleTimer <= 0) {
        rotateAIStyle(p, p.aiStyle);
    }

    var horizon = min(140, 24 + lvl * 12);
    var bestT = min(horizon, 138);
    var t = 0;
    var maxCarReach = 9.5 + lvl * 0.7;

    for (t = 2; t <= horizon; t++) {
        var fx = ballFutureX[t];
        var fy = ballFutureY[t];
        if (dist(p.x, p.y, fx, fy) <= maxCarReach * t + p.r + 22) {
            bestT = t;
            break;
        }
    }

    var predX = ballFutureX[bestT];
    var predY = ballFutureY[bestT];
    var predVx = ballFutureVx[bestT];
    var predVy = ballFutureVy[bestT];

    var passMate = p.tacticalRole === "challenger" ? findPassTarget(p) : null;
    var aim = computeShotAim(p, predX, predY, predVx, predVy, passMate, false, false, grav);
    var targetX = aim.x + p.approachBias * 10;
    var targetY = aim.y + sin(p.aimSeed) * 9;

    if (p.aiStyle === "fakeout" && abs(predX - p.x) > 130) {
        targetY -= 16;
    }

    var shotIncoming = false;
    for (t = 1; t <= min(horizon, 120); t++) {
        var sfx = ballFutureX[t];
        var sfy = ballFutureY[t];
        if ((p.team === 1 && sfx < goalWidth + ball.r + 42 && sfy > goalTopY - 16) || (p.team === 2 && sfx > fieldWidth - goalWidth - ball.r - 42 && sfy > goalTopY - 16)) {
            shotIncoming = true;
            targetX = sfx + dirSign * (p.r + ball.r * 0.5);
            targetY = sfy;
            break;
        }
    }

    var wrongSide = (p.team === 1 && p.x >= ball.x - 4) || (p.team === 2 && p.x <= ball.x + 4);
    var ballInDefZone = (p.team === 1 && ball.x < fieldWidth * 0.42) || (p.team === 2 && ball.x > fieldWidth * 0.58);

    if (wrongSide && ballInDefZone) {
        targetX = constrain(ball.x - dirSign * (p.r + ball.r + 32), 24, fieldWidth - 24);
        targetY = min(ball.y - ball.r - p.r - 42, groundY - 120);
    } else if (!shotIncoming) {
        if (p.tacticalRole === "keeper") {
            var watchZone = p.team === 1 ? predX < fieldWidth * 0.45 : predX > fieldWidth * 0.55;
            if (watchZone) {
                targetX = constrain(predX - dirSign * 14, 52, fieldWidth - 52);
                if (p.team === 1) {
                    targetX = min(targetX, fieldWidth * 0.36);
                } else {
                    targetX = max(targetX, fieldWidth * 0.64);
                }
                targetY = min(predY, groundY - p.r);
            } else {
                targetX = ownGoalX + dirSign * 62;
                targetY = groundY - p.r - 40;
            }
        } else if (p.tacticalRole === "cover") {
            targetX = constrain(lerp(ownGoalX + dirSign * 66, ball.x, 0.36), 44, fieldWidth - 44);
            targetY = groundY - p.r - 36;
        } else if (p.tacticalRole === "support") {
            var weAttack = (p.team === 1 && ball.x > fieldWidth * 0.42) || (p.team === 2 && ball.x < fieldWidth * 0.58);
            if (weAttack) {
                targetX = constrain(enemyGoalX - dirSign * 220, 120, fieldWidth - 120);
                targetY = groundY - p.r - 85;
            } else {
                targetX = constrain(ball.x - dirSign * 165, 90, fieldWidth - 90);
                targetY = groundY - p.r - 28;
            }
        } else if (p.boost < 26 && dist(p.x, p.y, ball.x, ball.y) > 260 && lvl >= 4) {
            var bestPadDist = 99999;
            var bi = 0;
            for (bi = 0; bi < boostPads.length; bi++) {
                if (boostPads[bi].timer <= 0) {
                    var pd = dist(p.x, p.y, boostPads[bi].x, boostPads[bi].y);
                    if (pd < bestPadDist) {
                        bestPadDist = pd;
                        targetX = boostPads[bi].x;
                        targetY = boostPads[bi].y;
                    }
                }
            }
        }
    }

    var dx = targetX - p.x;
    var dy = targetY - p.y;
    var distTarget = sqrt(dx * dx + dy * dy);
    var pdGain = 0.13 + lvl * 0.009;
    var dampGain = 0.64;
    var desVx = dx * pdGain - p.vx * dampGain;
    var desVy = dy * pdGain - p.vy * dampGain - grav * 7.8;
    var desiredAngle = atan2(desVy, desVx);
    var turnSpeed = 3.4 + lvl * 0.8;
    var angleDiff = wrapAngleDiff(desiredAngle, p.carAngle);

    p.carAngle += constrain(angleDiff, -turnSpeed, turnSpeed);
    if (p.onGround && p.carAngle > 0) {
        if (p.carAngle < 90) {
            p.carAngle = 0;
        } else {
            p.carAngle = -180;
        }
    }

    var alignTol = 40 + lvl * 2.5;
    var needHover = !p.onGround && (targetY < p.y + 8 || p.vy > 1.5) && p.carAngle < -12 && p.carAngle > -168;
    var wantThrust = (abs(angleDiff) < alignTol && distTarget > 12) || needHover;

    if (wantThrust) {
        var thrustAcc = 0.54 + (p.maxSpeed - 4.1) * 0.04;
        var wantSuper = lvl >= 3 && p.boost > 8 && abs(angleDiff) < 34 && (distTarget > 110 || shotIncoming);
        if (wantSuper) {
            p.boosting = true;
            p.thrusting = true;
            p.boost = max(0, p.boost - 0.8);
            thrustAcc *= 1.58;
            spawnBoostFlame(p.x - cos(p.carAngle) * p.r * 1.15, p.y - sin(p.carAngle) * p.r * 1.15, -cos(p.carAngle) * 4.5, -sin(p.carAngle) * 4.5, true);
            if (p.boost < 18 && random(0, 1) < 0.03) {
                sayLine(p, "rocket");
            }
        } else {
            p.thrusting = true;
            spawnBoostFlame(p.x - cos(p.carAngle) * p.r * 1.15, p.y - sin(p.carAngle) * p.r * 1.15, -cos(p.carAngle) * 3.2, -sin(p.carAngle) * 3.2, false);
        }
        p.vx += cos(p.carAngle) * thrustAcc;
        p.vy += sin(p.carAngle) * thrustAcc;
        if (sin(p.carAngle) < -0.22 && p.onGround) {
            p.onGround = false;
        }
    }
};

// AI
var updateAI = function(p, grav) {
    var lvl = getTeamAiLevel(p.team);
    if (lvl >= 10) {
        updateUltraAI(p, grav, lvl === 20);
        return;
    }
    if (modes[modeIdx].rocket) {
        updateRocketAI(p, grav);
        return;
    }

    var midX = fieldWidth * 0.5;
    var dirSign = p.team === 1 ? 1 : -1;
    var ownGoalX = p.team === 1 ? 26 : fieldWidth - 26;

    p.styleTimer -= 1;
    p.aimSeed += random(2.5, 6.5);
    if (p.styleTimer <= 0) {
        rotateAIStyle(p, p.aiStyle);
    }

    if (matchTicks % 15 === 0) {
        if (abs(p.x - p.lastCheckX) < 12 && abs(ball.x - p.x) < p.r + ball.r + 38) {
            p.stuckTicks += 15;
        } else {
            p.stuckTicks = 0;
        }
        p.lastCheckX = p.x;
    }

    if (p.stuckTicks >= 30) {
        p.stuckTicks = 0;
        rotateAIStyle(p, p.aiStyle);
        if (p.onGround) {
            executeJump(p);
            p.vx = -dirSign * p.maxSpeed * 0.9;
        } else {
            executeSlam(p);
        }
        return;
    }

    if (lvl === 1) {
        var rClear = getOwnGoalClearance(p, p.maxSpeed * 0.85, false);
        var rTarget = ball.x - dirSign * (14 + p.approachBias * 8);
        var rWantJump = false;
        if (rClear.active) {
            rTarget = rClear.targetX;
            rWantJump = rClear.wantJump;
        } else if (p.tacticalRole === "keeper") {
            if ((p.team === 1 && ball.x < fieldWidth * 0.36) || (p.team === 2 && ball.x > fieldWidth * 0.64)) {
                rTarget = ball.x - dirSign * 16;
                if (abs(ball.x - p.x) < 62 && ball.y < groundY - p.r - 22 && p.onGround) {
                    rWantJump = true;
                }
            } else {
                rTarget = ownGoalX + dirSign * (52 + sin(p.aimSeed) * 10);
            }
        }
        var rDir = 0;
        if (p.x < rTarget - 10) {
            rDir = 1;
        } else if (p.x > rTarget + 10) {
            rDir = -1;
        }
        p.vx = lerp(p.vx, rDir * p.maxSpeed * 0.78, 0.2);
        if ((rWantJump || (abs(ball.x - p.x) < 55 && ball.y < p.y - 12 && ball.y > p.y - 120)) && p.aiJumpDelay <= 0) {
            if (p.onGround) {
                executeJump(p);
                p.aiJumpDelay = rWantJump ? 3 : floor(random(14, 26));
            }
        }
        if (p.aiJumpDelay > 0) {
            p.aiJumpDelay -= 1;
        }
        return;
    }

    var horizon = min(155, 24 + lvl * 14);
    var bestT = min(horizon, 150);
    var t = 0;
    var maxReachY = 195 + lvl * 13;
    var speedMult = min(1.03, 0.8 + lvl * 0.025);
    var effSpeed = p.maxSpeed * speedMult;

    for (t = 1; t <= horizon; t++) {
        var fx = ballFutureX[t];
        var fy = ballFutureY[t];
        var reachX = effSpeed * t + p.r + 14;
        if (abs(fx - p.x) <= reachX && fy >= groundY - maxReachY) {
            bestT = t;
            break;
        }
    }

    var predX = ballFutureX[bestT];
    var predY = ballFutureY[bestT];
    var predVx = ballFutureVx[bestT];
    var predVy = ballFutureVy[bestT];

    var keeperPlan = computeKeeperPlan(p, grav, effSpeed);
    var shotIncoming = keeperPlan.shotIncoming;
    var holePos = computeDefenseHolePosition(p, grav, effSpeed, keeperPlan);
    var isSolo = p.tacticalRole === "challenger" && teamKeeperRef[p.team] === null;
    var soloDanger = isSolo && lvl >= 2 && (shotIncoming || ((p.team === 1 && ball.x < fieldWidth * 0.42 && ball.vx < -0.2) || (p.team === 2 && ball.x > fieldWidth * 0.58 && ball.vx > 0.2)));

    var passMate = (p.tacticalRole === "challenger" && !shotIncoming) ? findPassTarget(p) : null;
    var aim = computeShotAim(p, predX, predY, predVx, predVy, passMate, false, false, grav);
    var targetX = aim.x + p.approachBias * 8;
    var targetY = aim.y;
    var wantJump = false;
    var wantDoubleJump = false;
    var wantSlam = false;
    var desiredSpeed = effSpeed;

    var inFaceoff = (matchTicks - profile.kickoffTick < 85) && abs(ball.x - midX) < 190 && !shotIncoming && lvl >= 3;
    var fPlan = teamFaceoffPlan[p.team];
    var clearCmd = getOwnGoalClearance(p, effSpeed, false);

    if (p.aiStyle === "fakeout" && abs(predX - p.x) > 85 && abs(predX - p.x) < 175 && !shotIncoming) {
        targetX = predX - dirSign * (p.r + ball.r + 28);
    }

    if (clearCmd.active && (p.tacticalRole === "challenger" || p.tacticalRole === "keeper" || p.tacticalRole === "cover" || shotIncoming)) {
        targetX = clearCmd.targetX;
        targetY = clearCmd.targetY;
        wantJump = clearCmd.wantJump;
        wantDoubleJump = clearCmd.wantDoubleJump;
        wantSlam = clearCmd.wantSlam;
        desiredSpeed = clearCmd.speed;
    } else if (shotIncoming && (p.tacticalRole === "keeper" || soloDanger)) {
        predX = keeperPlan.predX;
        predY = keeperPlan.predY;
        targetX = keeperPlan.targetX;
        targetY = keeperPlan.targetY;
        wantJump = keeperPlan.wantJump;
        wantDoubleJump = keeperPlan.wantDoubleJump;
        wantSlam = keeperPlan.wantSlam;
        desiredSpeed = keeperPlan.speed;
    } else if (p.tacticalRole === "keeper") {
        predX = keeperPlan.predX;
        predY = keeperPlan.predY;
        targetX = keeperPlan.targetX;
        targetY = keeperPlan.targetY;
        wantJump = keeperPlan.wantJump;
        wantDoubleJump = keeperPlan.wantDoubleJump;
        wantSlam = keeperPlan.wantSlam;
        desiredSpeed = keeperPlan.speed;
    } else if (holePos.active && (p.tacticalRole === "cover" || p.tacticalRole === "support")) {
        targetX = holePos.targetX;
        targetY = holePos.targetY;
        wantJump = holePos.wantJump;
        wantDoubleJump = holePos.wantDoubleJump;
        desiredSpeed = holePos.speed;
    } else if (inFaceoff && p.tacticalRole === "challenger") {
        var elapsed = matchTicks - profile.kickoffTick;
        if (fPlan === "groundedCounter") {
            targetX = midX - dirSign * 64;
            targetY = groundY - p.r;
        } else if (fPlan === "delayedFake" && elapsed < 28) {
            targetX = midX - dirSign * 145;
            desiredSpeed = effSpeed * 0.45;
        } else if (fPlan === "highChip") {
            targetX = predX - dirSign * (p.r + ball.r * 0.45);
            targetY = predY + 8;
            if (abs(predX - p.x) < 76 && p.onGround && !(adaptiveMode && profile.banKickoffJump[p.team])) {
                wantJump = true;
            }
        } else if (fPlan === "backPassSet") {
            targetX = predX + dirSign * (p.r * 0.5);
            if (abs(predX - p.x) < 62 && p.onGround && !(adaptiveMode && profile.banKickoffJump[p.team])) {
                wantJump = true;
            }
        } else if (fPlan === "aerialContest") {
            targetX = predX - dirSign * (p.r + ball.r * 0.65);
            targetY = predY - 24;
            if (abs(predX - p.x) < 95 && p.onGround && !(adaptiveMode && profile.banKickoffJump[p.team])) {
                wantJump = true;
            }
        }
    } else if (p.giveAndGoTimer > 0 && teamPassTarget[p.team] !== p && teamPassTimer[p.team] > 0) {
        var runSpan = modes[modeIdx].war ? 480 : 250;
        targetX = constrain(ball.x + dirSign * runSpan, 110, fieldWidth - 110);
        targetY = groundY - p.r;
    } else if (p.tacticalRole === "def") {
        var defendZone = p.team === 1 ? predX < midX + 800 : predX > midX - 800;
        if (defendZone) {
            targetX = lerp(aim.x, ownGoalX + dirSign * (fieldWidth * 0.18) + p.slotOffset, 0.55);
        } else {
            targetX = ownGoalX + dirSign * (fieldWidth * 0.22) + p.slotOffset;
        }
    } else if (p.tacticalRole === "mid") {
        var shiftMid = constrain(ball.x - dirSign * 260, fieldWidth * 0.2, fieldWidth * 0.8);
        targetX = lerp(aim.x, shiftMid, 0.55) + p.slotOffset * 0.5;
    } else if (p.tacticalRole === "fwd") {
        var shiftFwd = constrain(ball.x + dirSign * 240, fieldWidth * 0.25, fieldWidth * 0.88);
        targetX = lerp(aim.x, shiftFwd, 0.45) + p.slotOffset * 0.4;
    } else if ((p.team === 1 && ball.x < p.x - 14) || (p.team === 2 && ball.x > p.x + 14)) {
        targetX = predX - dirSign * (p.r + ball.r + 22);
        if (abs(ball.x - p.x) < p.r + ball.r + 75 && ball.y > groundY - 115 && p.onGround) {
            wantJump = true;
        }
    }

    var k = 0;
    for (k = 0; k < players.length; k++) {
        var mate = players[k];
        if (mate !== p && mate.team === p.team && abs(mate.x - targetX) < p.r * 3.2 && p.tacticalRole !== "challenger") {
            targetX += (p.x >= mate.x ? 1 : -1) * (p.r * 3.4);
        }
    }
    targetX = constrain(targetX, 20, fieldWidth - 20);

    var horizReach = 62 + lvl * 3;
    var horizClose = abs(predX - p.x) < horizReach;
    var onAttackSide = (p.team === 1 && predX >= p.x - 18) || (p.team === 2 && predX <= p.x + 18);
    var jumpCeiling = 195 + lvl * 13;

    if (!clearCmd.active && !shotIncoming && p.tacticalRole === "challenger" && horizClose && onAttackSide) {
        if (targetY < p.y - 8 && targetY > p.y - jumpCeiling) {
            wantJump = true;
        }
        if (p.aiStyle === "aerial" && p.onGround && abs(predX - p.x) < 62 && predY < groundY - 26) {
            wantJump = true;
        }
        if (!p.onGround && p.jumpsLeft > 0 && p.vy >= -1.5 && targetY < p.y - 18 && abs(predX - p.x) < horizReach) {
            wantDoubleJump = true;
        }
    }

    if (adaptiveMode && inFaceoff && profile.banKickoffJump[p.team] && !clearCmd.active) {
        wantJump = false;
        wantDoubleJump = false;
    }

    if (adaptiveMode && profile.stayGroundedSave[p.team] && shotIncoming && predY > groundY - 54 && !clearCmd.active) {
        wantJump = false;
        wantDoubleJump = false;
    }

    if (lvl >= 4 && !p.onGround && !p.slamming && !shotIncoming) {
        var overBall = abs(ball.x - p.x) < 30 && ball.y > p.y + 18 && p.y < groundY - 62;
        var goodSlamSide = (p.team === 1 && p.x <= ball.x + 10 && ball.x > midX - 90) || (p.team === 2 && p.x >= ball.x - 10 && ball.x < midX + 90);
        if (overBall && goodSlamSide) {
            wantSlam = true;
        }
    }

    var accel = (shotIncoming || p.tacticalRole === "keeper" || p.tacticalRole === "cover") ? (0.42 + lvl * 0.035) : (0.2 + lvl * 0.02);
    var deadzone = (shotIncoming || p.tacticalRole === "keeper" || p.tacticalRole === "cover") ? 1.0 : max(2, 10 - lvl);
    var moveDir = 0;

    if (p.x < targetX - deadzone) {
        moveDir = 1;
    } else if (p.x > targetX + deadzone) {
        moveDir = -1;
    }

    if (!p.slamming) {
        p.vx = lerp(p.vx, moveDir * desiredSpeed, accel);
    }

    var cd = (shotIncoming || clearCmd.active || holePos.active || p.tacticalRole === "keeper") ? 0 : max(1, 13 - lvl);
    if (wantSlam && p.aiJumpDelay <= 0) {
        executeSlam(p);
        p.aiJumpDelay = cd + 3;
    } else if (wantJump && (p.onGround || p.surfaceJumpTimer > 0) && p.aiJumpDelay <= 0) {
        executeJump(p);
        p.aiJumpDelay = cd;
    } else if (wantDoubleJump && p.aiJumpDelay <= 0) {
        executeJump(p);
        p.aiJumpDelay = cd;
    }

    if (p.aiJumpDelay > 0) {
        p.aiJumpDelay -= 1;
    }
};

// Match
var resetKickoff = function() {
    var m = modes[modeIdx];
    setArenaSize(m);
    initBoostPads();
    teamPassTarget = [null, null, null];
    teamPassTimer = [0, 0, 0];
    teamSafeClearer = [null, null, null];
    teamKeeperRef = [null, null, null];
    profile.kickoffJumped = [false, false, false];
    profile.kickoffTouched = [false, false, false];
    profile.defAirborneNearGoal = [0, 0, 0];

    var allPlans = ["speedRush", "delayedFake", "highChip", "backPassSet", "aerialContest", "groundedCounter"];
    var tNum = 1;
    for (tNum = 1; tNum <= 2; tNum++) {
        if (adaptiveMode && (profile.banKickoffJump[tNum] || profile.banKickoffRush[tNum])) {
            teamFaceoffPlan[tNum] = "groundedCounter";
        } else {
            var allowed = [];
            var pi = 0;
            for (pi = 0; pi < allPlans.length; pi++) {
                if (!isPlanBanned(tNum, allPlans[pi])) {
                    allowed.push(allPlans[pi]);
                }
            }
            if (allowed.length === 0) {
                allowed = ["groundedCounter"];
            }
            var nextPlan = allowed[floor(random(0, allowed.length))];
            if (allowed.length > 1 && nextPlan === teamFaceoffPlan[tNum]) {
                nextPlan = allowed[(floor(random(1, allowed.length))) % allowed.length];
            }
            teamFaceoffPlan[tNum] = nextPlan;
        }
        profile.kickoffPlanUsed[tNum] = teamFaceoffPlan[tNum];
    }

    var midX = fieldWidth * 0.5;
    ball.r = 15 * m.ballScale;
    ball.x = midX;
    ball.y = m.war ? groundY - 290 : 115;
    ball.vx = 0;
    ball.vy = 0;
    ball.angle = 0;
    ball.spin = 0;
    ball.seekTeam = 0;
    ball.seekSpeed = 0;

    var i = 0;
    for (i = 0; i < players.length; i++) {
        var p = players[i];
        var sIdx = p.spawnSlot;
        p.vx = 0;
        p.vy = 0;
        p.y = groundY - p.r;
        p.onGround = true;
        p.jumpsLeft = 2;
        p.prevJump = false;
        p.prevDown = false;
        p.slamming = false;
        p.thrusting = false;
        p.boosting = false;
        p.boost = 100;
        p.carAngle = p.team === 1 ? 0 : 180;
        p.surfaceJumpTimer = 0;
        p.surfaceType = "";
        p.surfaceOther = null;
        p.sx = 1;
        p.sy = 1;
        p.speech = "";
        p.speechTimer = 0;
        p.stuckTicks = 0;
        p.ultraTrick = "none";
        p.ultraTimer = 0;
        p.jukeCooldown = 0;
        p.giveAndGoTimer = 0;
        rotateAIStyle(p, p.aiStyle);

        if (m.war) {
            if (p.team === 1) {
                if (sIdx === 0) {
                    p.x = 180;
                    p.zone = "keeper";
                } else if (sIdx <= 3) {
                    p.x = 2200 + (sIdx - 1) * 1850;
                    p.zone = "def";
                } else if (sIdx <= 7) {
                    p.x = 7600 + (sIdx - 4) * 1250;
                    p.zone = "mid";
                } else {
                    p.x = midX - 220 - (sIdx - 8) * 440;
                    p.zone = "fwd";
                }
                p.slotOffset = (sIdx % 4) * 260 - 390;
            } else {
                if (sIdx === 0) {
                    p.x = fieldWidth - 180;
                    p.zone = "keeper";
                } else if (sIdx <= 3) {
                    p.x = fieldWidth - 2200 - (sIdx - 1) * 1850;
                    p.zone = "def";
                } else if (sIdx <= 7) {
                    p.x = fieldWidth - 7600 - (sIdx - 4) * 1250;
                    p.zone = "mid";
                } else {
                    p.x = midX + 220 + (sIdx - 8) * 440;
                    p.zone = "fwd";
                }
                p.slotOffset = (sIdx % 4) * 260 - 390;
            }
        } else {
            if (p.team === 1) {
                if (sIdx === 0) {
                    p.x = midX - 125;
                    p.zone = "fwd";
                } else {
                    p.x = 130;
                    p.zone = "keeper";
                }
                p.slotOffset = 0;
            } else {
                if (sIdx === 0) {
                    p.x = midX + 125;
                    p.zone = "fwd";
                } else {
                    p.x = fieldWidth - 130;
                    p.zone = "keeper";
                }
                p.slotOffset = 0;
            }
        }
        p.lastCheckX = p.x;
        p.tacticalRole = p.zone;
    }

    var talked1 = false;
    var talked2 = false;
    for (i = 0; i < players.length; i++) {
        if (players[i].role === "AI") {
            var pTalk = players[i];
            var plan = teamFaceoffPlan[pTalk.team];
            var callCat = "start";
            if (matchTicks > 0 && getTeamAiLevel(pTalk.team) >= 3) {
                if (adaptiveMode && profile.lastGoalReason[pTalk.team] !== "") {
                    callCat = "learnedReason";
                } else if (plan === "groundedCounter") {
                    callCat = "faceoffGround";
                } else if (plan === "delayedFake") {
                    callCat = "faceoffFake";
                } else if (plan === "highChip") {
                    callCat = "faceoffChip";
                } else if (plan === "backPassSet") {
                    callCat = "faceoffSet";
                } else if (plan === "aerialContest") {
                    callCat = "faceoffAir";
                } else {
                    callCat = "faceoffRush";
                }
            }
            if (pTalk.team === 1 && !talked1) {
                pTalk.speechCooldown = 0;
                sayLine(pTalk, callCat);
                talked1 = true;
            } else if (pTalk.team === 2 && !talked2) {
                pTalk.speechCooldown = 0;
                sayLine(pTalk, callCat);
                talked2 = true;
            }
        }
    }

    profile.kickoffTick = matchTicks;
    phase = "countdown";
    phaseTimer = 0;
    resetCamera();
};

var makePlayerObj = function(teamNum, roleStr, badgeStr, presetIdx, radius, spawnSlotIdx) {
    var pr = presets[presetIdx];
    var styles = ["aggressive", "fakeout", "aerial", "counter", "press"];
    var warBoost = modes[modeIdx].war ? 1.65 : 1.0;
    var upgWeight = (storyModeActive && teamNum === 1 && roleStr === "AI") ? (storyState.aiPower - 1) * 0.12 : 0;
    var upgSpeed = (storyModeActive && teamNum === 1 && roleStr === "AI") ? (storyState.aiSpeed - 1) * 0.36 : 0;
    var upgJump = (storyModeActive && teamNum === 1 && roleStr === "AI") ? (storyState.aiJump - 1) * 0.44 : 0;
    return {
        team: teamNum,
        spawnSlot: spawnSlotIdx,
        role: roleStr,
        badge: badgeStr,
        hasMoved: false,
        x: fieldWidth * 0.5,
        y: groundY - radius,
        vx: 0,
        vy: 0,
        r: radius,
        weight: 0.78 + pr.weight * 0.14 + upgWeight,
        maxSpeed: (4.1 + pr.speed * 0.65 + upgSpeed) * warBoost,
        jumpForce: (9.2 + pr.jump * 0.9 + upgJump) * (modes[modeIdx].war ? 1.1 : 1.0),
        onGround: true,
        jumpsLeft: 2,
        prevJump: false,
        prevDown: false,
        slamming: false,
        thrusting: false,
        boosting: false,
        boost: 100,
        carAngle: teamNum === 1 ? 0 : 180,
        surfaceJumpTimer: 0,
        surfaceType: "",
        surfaceOther: null,
        zone: "fwd",
        tacticalRole: "fwd",
        slotOffset: 0,
        sx: 1,
        sy: 1,
        aiJumpDelay: floor(random(0, 8)),
        aiStyle: styles[floor(random(0, styles.length))],
        styleTimer: floor(random(65, 150)),
        aimSeed: random(0, 360),
        approachBias: random(-1, 1),
        stuckTicks: 0,
        lastCheckX: fieldWidth * 0.5,
        ultraTrick: "none",
        ultraTimer: 0,
        jukeCooldown: 0,
        giveAndGoTimer: 0,
        speech: "",
        speechTimer: 0,
        speechCooldown: floor(random(20, 120))
    };
};

var startMatch = function() {
    players = [];
    var m = modes[modeIdx];
    setArenaSize(m);
    var pRadius = m.war ? 20 : 22;
    var order = [1, 0, 2, 3];
    var t1Added = 0;
    var t2Added = 0;
    var k = 0;

    if (storyModeActive) {
        if (storyState.coachOnly) {
            players.push(makePlayerObj(1, "AI", "AI", 0, pRadius, 0));
            players.push(makePlayerObj(1, "AI", "GK", 0, pRadius, 1));
            t1Added = 2;
        } else {
            players.push(makePlayerObj(1, "P1", "1", storyState.humanPreset, pRadius, 0));
            players.push(makePlayerObj(1, "AI", "AI", 0, pRadius, 1));
            t1Added = 2;
        }
        players.push(makePlayerObj(2, "AI", "AI", 4, pRadius, 0));
        players.push(makePlayerObj(2, "AI", "GK", 2, pRadius, 1));
        t2Added = 2;
    } else {
        for (k = 0; k < order.length; k++) {
            var idx = order[k];
            var s = slots[idx];
            if (s.role !== "OFF") {
                var badge = "AI";
                if (s.role === "P1") {
                    badge = "1";
                } else if (s.role === "P2") {
                    badge = "2";
                } else if (s.role === "P3") {
                    badge = "3";
                } else if (s.role === "P4") {
                    badge = "4";
                }
                if (s.team === 1) {
                    players.push(makePlayerObj(1, s.role, badge, s.preset, pRadius, t1Added));
                    t1Added += 1;
                } else {
                    players.push(makePlayerObj(2, s.role, badge, s.preset, pRadius, t2Added));
                    t2Added += 1;
                }
            }
        }
    }

    if (m.war) {
        var w = 0;
        for (w = t1Added; w < 11; w++) {
            var pr1 = (w * 2) % presets.length;
            players.push(makePlayerObj(1, "AI", "" + (w + 1), pr1, pRadius, w));
        }
        for (w = t2Added; w < 11; w++) {
            var pr2 = (w * 3 + 1) % presets.length;
            players.push(makePlayerObj(2, "AI", "" + (w + 1), pr2, pRadius, w));
        }
    } else if (players.length === 0) {
        players.push(makePlayerObj(1, "P1", "1", 0, pRadius, 0));
        players.push(makePlayerObj(2, "AI", "AI", 0, pRadius, 0));
    }

    profile.touchHistory = [];
    profile.bannedFaceoffPlans = [[], [], []];
    profile.banKickoffJump = [false, false, false];
    profile.banKickoffRush = [false, false, false];
    profile.stayGroundedSave = [false, false, false];
    profile.extraClearMargin = [0, 0, 0];
    profile.lastGoalReason = ["", "", ""];
    profile.concededOwnGoal = 0;
    profile.concededSlam = 0;
    profile.adaptCallTimer = 180;
    score1 = 0;
    score2 = 0;
    matchTicks = 0;
    paused = false;
    particles = [];
    resetKickoff();
};

var triggerGoalScored = function(scoringTeam) {
    recordAIMistake(scoringTeam);
    ball.seekTeam = 0;
    teamPassTarget = [null, null, null];
    teamPassTimer = [0, 0, 0];
    if (scoringTeam === 2) {
        score2 += 1;
        scorerName = teams[team2Idx].name;
        spawnGoalConfetti(28);
    } else {
        score1 += 1;
        scorerName = teams[team1Idx].name;
        spawnGoalConfetti(fieldWidth - 28);
    }
    phase = "goal";
    phaseTimer = 0;
    cam.shake = 8;

    if (storyModeActive && modes[modeIdx].golden) {
        storyState.lastWon = scoringTeam === 1;
        if (storyState.lastWon) {
            var gStage = storyStages[storyState.selectedStage];
            var gEarned = gStage.reward + score1 * 25 + (score2 === 0 ? 75 : 0);
            storyState.coins += gEarned;
            storyState.lastReward = gEarned;
            storyState.cleared[storyState.selectedStage] = true;
            if (storyState.selectedStage >= storyState.unlockedStage && storyState.unlockedStage < storyStages.length - 1) {
                storyState.unlockedStage += 1;
            }
        } else {
            storyState.lastReward = 35;
            storyState.coins += 35;
        }
    }

    var spokeWin = false;
    var spokeLose = false;
    var i = 0;
    for (i = 0; i < players.length; i++) {
        var pl = players[i];
        if (pl.role === "AI") {
            if (pl.team === scoringTeam && !spokeWin) {
                pl.speechTimer = 0;
                pl.speechCooldown = 0;
                sayLine(pl, "goalFor");
                spokeWin = true;
            } else if (pl.team !== scoringTeam && !spokeLose) {
                pl.speechTimer = 0;
                pl.speechCooldown = 0;
                if (adaptiveMode && profile.lastGoalReason[pl.team] !== "") {
                    sayLine(pl, "learnedReason");
                } else {
                    sayLine(pl, "goalAgainst");
                }
                spokeLose = true;
            }
        }
    }
};

var handleRocketInput = function(p, leftKey, rightKey, upKey, downKey) {
    var turnDir = 0;
    if (keys[leftKey]) {
        turnDir -= 1;
    }
    if (keys[rightKey]) {
        turnDir += 1;
    }

    var turnRate = 4.6 + (p.maxSpeed - 4.1) * 0.45;
    p.carAngle += turnDir * turnRate;

    if (p.onGround && p.carAngle > 0) {
        if (p.carAngle < 90) {
            p.carAngle = 0;
        } else {
            p.carAngle = -180;
        }
    }

    var thrustHeld = keys[upKey] ? true : false;
    var boostHeld = keys[downKey] ? true : false;

    if (thrustHeld && !p.prevJump) {
        profile.jumps += 1;
    }
    p.prevJump = thrustHeld;

    if (boostHeld && !p.prevDown) {
        profile.slams += 1;
    }
    p.prevDown = boostHeld;

    if (thrustHeld || boostHeld) {
        var thrustAcc = 0.56 + (p.maxSpeed - 4.1) * 0.045;
        var superActive = boostHeld && p.boost > 0;
        if (superActive) {
            p.boosting = true;
            p.thrusting = true;
            p.boost = max(0, p.boost - 0.85);
            thrustAcc *= 1.62;
            spawnBoostFlame(p.x - cos(p.carAngle) * p.r * 1.15, p.y - sin(p.carAngle) * p.r * 1.15, -cos(p.carAngle) * 4.8, -sin(p.carAngle) * 4.8, true);
        } else {
            p.thrusting = true;
            spawnBoostFlame(p.x - cos(p.carAngle) * p.r * 1.15, p.y - sin(p.carAngle) * p.r * 1.15, -cos(p.carAngle) * 3.4, -sin(p.carAngle) * 3.4, false);
        }

        p.vx += cos(p.carAngle) * thrustAcc;
        p.vy += sin(p.carAngle) * thrustAcc;

        if (sin(p.carAngle) < -0.22 && p.onGround) {
            p.onGround = false;
        }
    }
};

var handleHumanInput = function(p, leftKey, rightKey, upKey, downKey, isRocket) {
    if (keys[leftKey] || keys[rightKey] || keys[upKey] || keys[downKey]) {
        p.hasMoved = true;
    }

    if (isRocket) {
        handleRocketInput(p, leftKey, rightKey, upKey, downKey);
        return;
    }

    var dir = 0;
    if (keys[leftKey]) {
        dir -= 1;
    }
    if (keys[rightKey]) {
        dir += 1;
    }

    var jumpHeld = keys[upKey] ? true : false;
    var downHeld = keys[downKey] ? true : false;

    if (!p.slamming) {
        p.vx = lerp(p.vx, dir * p.maxSpeed, 0.26);
    }

    if (jumpHeld && !p.prevJump) {
        executeJump(p);
    }
    p.prevJump = jumpHeld;

    if (downHeld && !p.prevDown) {
        executeSlam(p);
    }
    p.prevDown = downHeld;
};

var updateMatch = function() {
    updateParticles();
    if (paused) {
        return;
    }

    var i = 0;
    for (i = 0; i < players.length; i++) {
        if (players[i].speechTimer > 0) {
            players[i].speechTimer -= 1;
        }
        if (players[i].speechCooldown > 0) {
            players[i].speechCooldown -= 1;
        }
        if (players[i].giveAndGoTimer > 0) {
            players[i].giveAndGoTimer -= 1;
        }
    }

    var m = modes[modeIdx];
    var grav = 0.54 * m.gravScale;
    var subSteps = 2;
    var dt = 0.5;
    var step = 0;

    if (phase === "countdown") {
        phaseTimer += 1;
        for (step = 0; step < subSteps; step++) {
            ball.vy += grav * 0.85 * dt;
            ball.y += ball.vy * dt;
            clampBallBounds(false);
        }
        updateCamera();
        if (phaseTimer >= 92) {
            phase = "playing";
            phaseTimer = 0;
            profile.kickoffTick = matchTicks;
        }
        return;
    }

    if (phase === "goal") {
        phaseTimer += 1;
        ball.vx *= 0.94;
        for (step = 0; step < subSteps; step++) {
            ball.vy += grav * dt;
            ball.x += ball.vx * dt;
            ball.y += ball.vy * dt;
            clampBallBounds(true);
        }
        ball.angle += ball.vx * 3.5;

        updateCamera();

        if (keys[32] || (autoContinue && phaseTimer >= 90)) {
            if (m.golden) {
                winnerText = scorerName + " Win!";
                phase = "ended";
                phaseTimer = 0;
            } else {
                resetKickoff();
            }
        }
        return;
    }

    if (phase === "ended") {
        phaseTimer += 1;
        updateCamera();
        if (!storyModeActive && (keys[32] || (autoContinue && phaseTimer >= 165))) {
            startMatch();
        }
        return;
    }

    if (phaseTimer < 38) {
        phaseTimer += 1;
    }

    matchTicks += 1;
    if (matchTicks === 300) {
        for (i = 0; i < players.length; i++) {
            if (players[i].role !== "AI" && !players[i].hasMoved) {
                players[i].role = "AI";
                players[i].badge = "AI";
                players[i].speech = "AI takeover!";
                players[i].speechTimer = 95;
                players[i].speechCooldown = 140;
            }
        }
    }

    var endTicks = m.war ? 10800 : 5400;
    if (matchTicks >= endTicks) {
        if (score1 > score2) {
            winnerText = teams[team1Idx].name + " Win!";
        } else if (score2 > score1) {
            winnerText = teams[team2Idx].name + " Win!";
        } else {
            winnerText = "Draw Game!";
        }
        if (storyModeActive) {
            storyState.lastWon = score1 > score2;
            var stObj = storyStages[storyState.selectedStage];
            if (storyState.lastWon) {
                var earned = stObj.reward + score1 * 25 + (score2 === 0 ? 75 : 0);
                storyState.coins += earned;
                storyState.lastReward = earned;
                storyState.cleared[storyState.selectedStage] = true;
                if (storyState.selectedStage >= storyState.unlockedStage && storyState.unlockedStage < storyStages.length - 1) {
                    storyState.unlockedStage += 1;
                }
            } else {
                storyState.lastReward = 35 + score1 * 15;
                storyState.coins += storyState.lastReward;
            }
        }
        phase = "ended";
        phaseTimer = 0;
        return;
    }

    updateBoostPads();
    updateProfile();
    computeBallTrajectory(grav);
    assignTeamRoles(grav);

    var pCount = players.length;
    for (i = 0; i < pCount; i++) {
        var p = players[i];
        p.sx = lerp(p.sx, 1, 0.2);
        p.sy = lerp(p.sy, 1, 0.2);
        p.thrusting = false;
        p.boosting = false;
        if (p.surfaceJumpTimer > 0) {
            p.surfaceJumpTimer -= 1;
        }

        if (p.role === "P1") {
            handleHumanInput(p, 65, 68, 87, 83, m.rocket);
        } else if (p.role === "P2") {
            handleHumanInput(p, 37, 39, 38, 40, m.rocket);
        } else if (p.role === "P3") {
            handleHumanInput(p, 74, 76, 73, 75, m.rocket);
        } else if (p.role === "P4") {
            handleHumanInput(p, 70, 72, 84, 71, m.rocket);
        } else {
            updateAI(p, grav);
        }

        if (m.rocket) {
            if (p.onGround && !p.thrusting) {
                p.vx *= 0.9;
            } else {
                p.vx *= 0.972;
                p.vy *= 0.98;
            }
            var maxRocketV = p.boosting ? 18.5 : 13.0;
            var curSpd = sqrt(p.vx * p.vx + p.vy * p.vy);
            if (curSpd > maxRocketV) {
                p.vx = (p.vx / curSpd) * maxRocketV;
                p.vy = (p.vy / curSpd) * maxRocketV;
            }
            if (!p.boosting && p.boost < 35) {
                p.boost = min(35, p.boost + 0.12);
            }
        }
    }

    ball.vx *= 0.995;
    ball.angle += ball.vx * 3.8 + ball.spin;
    ball.spin *= 0.95;

    if (m.heatseeker && ball.seekTeam !== 0) {
        spawnHeatTrail(ball.x, ball.y, ball.seekTeam, ball.seekSpeed);
    }

    var j = 0;
    for (step = 0; step < subSteps; step++) {
        for (i = 0; i < pCount; i++) {
            var pm = players[i];
            pm.vy += grav * dt;
            pm.x += pm.vx * dt;
            pm.y += pm.vy * dt;
            clampPlayerBounds(pm);
        }

        if (m.heatseeker && ball.seekTeam !== 0) {
            var steered = applyHeatseekerSteer(ball.x, ball.y, ball.vx, ball.vy, ball.seekTeam, ball.seekSpeed, matchTicks, dt);
            ball.vx = steered.vx;
            ball.vy = steered.vy + grav * 0.25 * dt;
        } else {
            ball.vy += grav * 0.92 * dt;
        }
        ball.x += ball.vx * dt;
        ball.y += ball.vy * dt;
        clampBallBounds(false);

        for (i = 1; i < pCount; i++) {
            var keyP = players[i];
            j = i - 1;
            while (j >= 0 && players[j].x > keyP.x) {
                players[j + 1] = players[j];
                j -= 1;
            }
            players[j + 1] = keyP;
        }

        for (i = 0; i < pCount; i++) {
            var a = players[i];
            for (j = i + 1; j < pCount; j++) {
                var b = players[j];
                var dx = b.x - a.x;
                var minDist = a.r + b.r;
                if (dx >= minDist) {
                    break;
                }
                var dy = b.y - a.y;
                if (abs(dy) < minDist) {
                    var dSq = dx * dx + dy * dy;
                    if (dSq < minDist * minDist) {
                        var d = sqrt(dSq);
                        var nx = 1;
                        var ny = 0;
                        if (d > 0.0001) {
                            nx = dx / d;
                            ny = dy / d;
                        }
                        var overlap = minDist - d;
                        var wA = a.weight * (a.role === "AI" && getTeamAiLevel(a.team) === 20 ? 2.4 : 1.0);
                        var wB = b.weight * (b.role === "AI" && getTeamAiLevel(b.team) === 20 ? 2.4 : 1.0);
                        var invA = 1 / wA;
                        var invB = 1 / wB;
                        var invSum = invA + invB;
                        a.x -= nx * overlap * (invA / invSum);
                        a.y -= ny * overlap * (invA / invSum);
                        b.x += nx * overlap * (invB / invSum);
                        b.y += ny * overlap * (invB / invSum);

                        if (ny > 0.42) {
                            a.jumpsLeft = 2;
                            a.surfaceJumpTimer = 8;
                            a.surfaceType = "player";
                            a.surfaceOther = b;
                            if (a.slamming) {
                                a.slamming = false;
                                a.vy = -8.5;
                                b.vy += 6;
                                spawnSlamImpact(b.x, b.y - b.r);
                                sayLine(a, "slam");
                            } else if (a.vy > 0) {
                                a.vy *= 0.35;
                            }
                        } else if (ny < -0.42) {
                            b.jumpsLeft = 2;
                            b.surfaceJumpTimer = 8;
                            b.surfaceType = "player";
                            b.surfaceOther = a;
                            if (b.slamming) {
                                b.slamming = false;
                                b.vy = -8.5;
                                a.vy += 6;
                                spawnSlamImpact(a.x, a.y - a.r);
                                sayLine(b, "slam");
                            } else if (b.vy > 0) {
                                b.vy *= 0.35;
                            }
                        }

                        var rvx = b.vx - a.vx;
                        var rvy = b.vy - a.vy;
                        var push = rvx * nx + rvy * ny;
                        if (push < 0) {
                            var imp = -1.35 * push / invSum;
                            a.vx -= nx * imp * invA;
                            a.vy -= ny * imp * invA * 0.35;
                            b.vx += nx * imp * invB;
                            b.vy += ny * imp * invB * 0.35;
                        }
                        clampPlayerBounds(a);
                        clampPlayerBounds(b);
                    }
                }
            }
        }

        for (i = 0; i < pCount; i++) {
            var pl = players[i];
            var bdx = ball.x - pl.x;
            var bdy = ball.y - pl.y;
            var sumR = ball.r + pl.r;
            if (abs(bdx) < sumR && abs(bdy) < sumR) {
                var bdSq = bdx * bdx + bdy * bdy;
                if (bdSq < sumR * sumR) {
                    var bd = sqrt(bdSq);
                    var bnx = 0;
                    var bny = -1;
                    if (bd > 0.0001) {
                        bnx = bdx / bd;
                        bny = bdy / bd;
                    }

                    var isKickoffTouch = (matchTicks - profile.kickoffTick < 110);
                    if (isKickoffTouch && pl.role === "AI") {
                        profile.kickoffTouched[pl.team] = true;
                    }
                    var nearOwnGoal = (pl.team === 1 && ball.x < 360) || (pl.team === 2 && ball.x > fieldWidth - 360);
                    var inGoalMouth = (pl.team === 1 && ball.x < goalWidth + 68) || (pl.team === 2 && ball.x > fieldWidth - goalWidth - 68);
                    var plLvl = getTeamAiLevel(pl.team);
                    var isUnbeatableShooter = pl.role === "AI" && plLvl === 20;
                    var storyPowerBonus = (storyModeActive && pl.team === 1 && pl.role === "AI") ? (1 + (storyState.aiPower - 1) * 0.045) : 1.0;

                    if (m.heatseeker) {
                        ball.seekTeam = pl.team;
                        ball.seekSpeed = min(21.5, max(ball.seekSpeed + 1.15, 9.8));
                    }

                    if (pl.slamming) {
                        pl.slamming = false;
                        pl.jumpsLeft = 2;
                        pl.vy = -7.5;
                        ball.x = pl.x + bnx * (sumR + 1);
                        ball.y = pl.y + bny * (sumR + 1);
                        var kickDir = pl.team === 1 ? 1 : -1;
                        ball.vx += bnx * 8.5 + kickDir * 5.5;
                        ball.vy += max(bny * 9, 4.5);
                        if (isUnbeatableShooter || (pl.role === "AI" && (nearOwnGoal || pl.tacticalRole === "keeper"))) {
                            ball.vx = kickDir * max(isUnbeatableShooter ? 23.5 : 15.5, abs(ball.vx));
                            ball.vy = min(ball.vy, -7.2);
                        }
                        cam.shake = max(cam.shake, 5);
                        spawnSlamImpact(ball.x, ball.y);
                        sayLine(pl, "slam");
                    } else if (bny > 0.42 && !m.rocket && !isUnbeatableShooter && !(pl.role === "AI" && (nearOwnGoal || pl.tacticalRole === "keeper"))) {
                        pl.y = ball.y - bny * (sumR + 0.5);
                        pl.jumpsLeft = 2;
                        pl.surfaceJumpTimer = 9;
                        pl.surfaceType = "ball";
                        pl.surfaceOther = null;
                        if (pl.vy > 0) {
                            pl.vy = -max(2.2, pl.vy * 0.35);
                        }
                        ball.vy = max(ball.vy, 3.2);
                        clampPlayerBounds(pl);
                    } else {
                        ball.x = pl.x + bnx * (sumR + 0.5);
                        ball.y = pl.y + bny * (sumR + 0.5);

                        var relVx = ball.vx - pl.vx;
                        var relVy = ball.vy - pl.vy;
                        var sepVel = relVx * bnx + relVy * bny;
                        if (sepVel < 1.2) {
                            var boostMult = pl.boosting ? 1.35 : (pl.thrusting ? 1.12 : 1.0);
                            var bossPower = isUnbeatableShooter ? 1.65 : (pl.role === "AI" && plLvl >= 15 ? 1.28 : 1.0);
                            var power = 7.4 * pl.weight * boostMult * bossPower * storyPowerBonus * (m.war ? 1.3 : 1.0);
                            if (sepVel < 0) {
                                ball.vx -= (1.55 * sepVel) * bnx;
                                ball.vy -= (1.55 * sepVel) * bny;
                            }
                            ball.vx += bnx * power + pl.vx * 0.58;
                            ball.vy += bny * power + pl.vy * 0.45 - (m.rocket ? 0.6 : 1.4);

                            if (isUnbeatableShooter) {
                                var optTarget = findOptimalShotTarget(pl, ball.x, ball.y, grav);
                                var sdx = optTarget.x - ball.x;
                                var sdy = optTarget.y - ball.y;
                                var sDist = max(1, sqrt(sdx * sdx + sdy * sdy));
                                var laserSpd = (nearOwnGoal || pl.tacticalRole === "keeper") ? 24.2 : 23.5;
                                ball.vx = (sdx / sDist) * laserSpd;
                                ball.vy = (sdy / sDist) * laserSpd - 1.45;
                                if (nearOwnGoal || pl.tacticalRole === "keeper") {
                                    sayLine(pl, "save");
                                }
                            } else if (pl.role === "AI" && (nearOwnGoal || pl.tacticalRole === "keeper") && plLvl >= 2) {
                                var minClearSpd = inGoalMouth ? (15.5 + plLvl * 0.32) : (12.5 + plLvl * 0.32);
                                if (pl.team === 1 && ball.vx < minClearSpd) {
                                    ball.vx = minClearSpd;
                                } else if (pl.team === 2 && ball.vx > -minClearSpd) {
                                    ball.vx = -minClearSpd;
                                }
                                ball.vy = min(ball.vy, -6.2);
                                sayLine(pl, "save");
                            }

                            if (m.heatseeker) {
                                ball.vy = min(ball.vy, -3.5);
                            }
                            ball.spin = bnx * 4;
                            pl.sx = 1.12;
                            pl.sy = 0.88;
                            cam.shake = max(cam.shake, pl.boosting || m.heatseeker ? 4.2 : 2.5);
                            if (pl.boosting || m.heatseeker) {
                                spawnSlamImpact(ball.x, ball.y);
                            }
                            if (pl.role !== "AI") {
                                profile.shots += 1;
                                if (ball.vy < -4.5 || bny < -0.35) {
                                    profile.highShots += 1;
                                }
                            }
                        }
                    }

                    var maxBallV = (m.rocket || m.heatseeker || m.war || isUnbeatableShooter) ? 24.5 : 18.5;
                    ball.vx = constrain(ball.vx, -maxBallV, maxBallV);
                    ball.vy = constrain(ball.vy, -18, 18);
                    clampBallBounds(false);
                }
            }
        }

        if (ball.x + ball.r * 0.35 < goalWidth && ball.y > goalTopY + 4) {
            triggerGoalScored(2);
            break;
        }
        if (ball.x - ball.r * 0.35 > fieldWidth - goalWidth && ball.y > goalTopY + 4) {
            triggerGoalScored(1);
            break;
        }
    }

    updateCamera();
};

// Screens
var drawTitleScreen = function() {
    pushMatrix();
    translate(-280 + sin(frameCount * 0.6) * 140, -65);
    drawStadium();
    popMatrix();

    noStroke();
    fill(255, 255, 255, 195);
    rect(0, 0, viewW, viewH);

    drawSoccerBall(455, 225, 128, frameCount * 0.35, 0, 0);
    noStroke();
    fill(255, 255, 255, 125);
    ellipse(455, 225, 265, 265);

    fill(36, 44, 58);
    textAlign(LEFT, CENTER);
    textSize(64);
    text("Head Soccer", 48, 88);

    fill(90, 102, 120);
    textSize(18);
    text("Levels 1-20, Story Campaign, 11v11 War & Rocket", 52, 134);

    if (drawBannerButton(52, 174, 200, 44, "Story Mode", false, true)) {
        storyModeActive = true;
        triggerFade("story");
    }

    if (drawBannerButton(52, 232, 200, 44, "Quick Match", false, true)) {
        storyModeActive = false;
        triggerFade("stats");
    }

    var ctrlLabel = showControls ? "Hide Controls" : "Controls";
    if (drawBannerButton(52, 290, 200, 44, ctrlLabel, false, true)) {
        showControls = !showControls;
    }

    if (showControls) {
        fill(32, 38, 48, 228);
        rect(256, 148, 312, 232, 10);
        fill(242, 204, 58);
        textAlign(LEFT, TOP);
        textSize(18);
        text("Controls (Up to 4 Players)", 274, 162);

        fill(240, 244, 250);
        textSize(13.5);
        text("P1: W/A/S/D  |  P2: Arrow Keys", 274, 192);
        text("P3: I/J/K/L   |  P4: T/F/G/H", 274, 214);
        text("Double Jump: Tap Up in mid-air", 274, 240);
        text("Slam: Press Down in mid-air", 274, 262);
        text("Heatseeker: Touch to home & speed up", 274, 286);
        text("Rocket: Left/Right, Up Thrust, Down Boost", 274, 306);
        text("Space: Skip Wait  |  P: Pause", 274, 330);
    }
};

var drawStatBars = function(cx, presetIdx) {
    var pr = presets[presetIdx];
    var vals = [pr.weight, pr.speed, pr.jump];
    var r = 0;
    for (r = 0; r < 3; r++) {
        var ry = 212 + r * 24;
        var iconX = cx - 48;

        fill(240, 244, 250);
        noStroke();
        if (r === 0) {
            quad(iconX - 5, ry + 5, iconX + 5, ry + 5, iconX + 3, ry - 3, iconX - 3, ry - 3);
            noFill();
            stroke(240, 244, 250);
            strokeWeight(1.5);
            arc(iconX, ry - 3, 5, 5, 180, 360);
        } else if (r === 1) {
            rect(iconX - 6, ry - 2, 7, 4);
            triangle(iconX + 1, ry - 5, iconX + 7, ry, iconX + 1, ry + 5);
        } else {
            rect(iconX - 2, ry - 1, 4, 7);
            triangle(iconX - 5, ry - 1, iconX + 5, ry - 1, iconX, ry - 7);
        }

        noStroke();
        fill(165, 174, 188, 175);
        rect(cx - 32, ry - 3, 82, 6, 3);
        fill(242, 204, 58);
        rect(cx - 32, ry - 3, (82 * vals[r]) / 5, 6, 3);
    }
};

var drawStatsScreen = function() {
    var midX = fieldWidth * 0.5;
    pushMatrix();
    translate(viewW * 0.5 - midX, viewH * 0.5 - 264);
    drawStadium();

    demoBall.x = midX;
    demoBall.vy += 0.35;
    demoBall.y += demoBall.vy;
    demoBall.angle += 2.2;
    if (demoBall.y + 15 > groundY) {
        demoBall.y = groundY - 15;
        demoBall.vy = -8.4;
    }

    var i = 0;
    for (i = 0; i < 4; i++) {
        var px = midX - 218 + i * 145;
        drawPlayerAvatar(px, groundY - 22, 22, null, "" + (i + 1), 1, 1, slots[i].skin, slots[i].jersey, false, null);
    }
    drawSoccerBall(demoBall.x, demoBall.y, 15, demoBall.angle, 0, 0);
    popMatrix();

    noStroke();
    fill(24, 34, 52, 65);
    rect(0, 0, viewW, viewH);

    if (drawBannerButton(0, 14, 128, 38, "Menu", false, true)) {
        triggerFade("menu");
    }
    if (drawBannerButton(472, 14, 128, 38, "Next", true, false)) {
        triggerFade("settings");
    }

    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(30);
    text("Player Stats", 300, 33);

    fill(32, 36, 44);
    rect(0, 184, viewW, 10);

    var j = 0;
    for (j = 0; j < 4; j++) {
        var cx = 82 + j * 145;
        var ch = drawArrowSelector(cx, 150, slots[j].name, presets[slots[j].preset].name, 54);
        if (ch !== 0) {
            slots[j].preset = (slots[j].preset + ch + presets.length) % presets.length;
        }
        drawStatBars(cx, slots[j].preset);
    }
};

var drawSettingsScreen = function() {
    var midX = fieldWidth * 0.5;
    var camOffX = viewW * 0.5 - midX;
    var camOffY = viewH * 0.5 - 264;

    pushMatrix();
    translate(camOffX, camOffY);
    drawStadium();
    drawSoccerBall(midX, groundY - 15, 15, 0, modes[modeIdx].heatseeker ? 1 : 0, 14);
    popMatrix();

    noStroke();
    fill(24, 34, 52, 70);
    rect(0, 0, viewW, viewH);

    if (drawBannerButton(0, 14, 128, 38, "Back", false, true)) {
        triggerFade("stats");
    }
    if (drawBannerButton(472, 14, 128, 38, "Start", true, false)) {
        startMatch();
        triggerFade("game");
    }

    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(30);
    text("Match Settings", 300, 33);

    var dField = drawArrowSelector(165, 82, "Field", fields[fieldIdx].name, 78);
    if (dField !== 0) {
        fieldIdx = (fieldIdx + dField + fields.length) % fields.length;
    }

    var dMode = drawArrowSelector(435, 82, "Gamemode", modes[modeIdx].name, 82);
    if (dMode !== 0) {
        modeIdx = (modeIdx + dMode + modes.length) % modes.length;
    }

    var dTeam1 = drawArrowSelector(150, 132, "Team 1", teams[team1Idx].name, 78);
    if (dTeam1 !== 0) {
        team1Idx = (team1Idx + dTeam1 + teams.length) % teams.length;
    }

    var dTeam2 = drawArrowSelector(450, 132, "Team 2", teams[team2Idx].name, 78);
    if (dTeam2 !== 0) {
        team2Idx = (team2Idx + dTeam2 + teams.length) % teams.length;
    }

    var dAi1 = drawArrowSelector(150, 182, "Team 1 AI", aiLevels[aiLevel1Idx].label, 88);
    if (dAi1 !== 0) {
        aiLevel1Idx = (aiLevel1Idx + dAi1 + aiLevels.length) % aiLevels.length;
    }

    var dAi2 = drawArrowSelector(450, 182, "Team 2 AI", aiLevels[aiLevel2Idx].label, 88);
    if (dAi2 !== 0) {
        aiLevel2Idx = (aiLevel2Idx + dAi2 + aiLevels.length) % aiLevels.length;
    }

    var adaptLabel = adaptiveMode ? "ON (Smart)" : "OFF";
    var dAdapt = drawArrowSelector(150, 232, "Adaptive Mode", adaptLabel, 78);
    if (dAdapt !== 0) {
        adaptiveMode = !adaptiveMode;
    }

    var autoLabel = autoContinue ? "ON (Nonstop)" : "OFF (Space)";
    var dAuto = drawArrowSelector(450, 232, "Auto Continue", autoLabel, 78);
    if (dAuto !== 0) {
        autoContinue = !autoContinue;
    }

    var lvl1 = aiLevels[aiLevel1Idx].level;
    var lvl2 = aiLevels[aiLevel2Idx].level;

    if (modes[modeIdx].heatseeker) {
        fill(255, 165, 75);
        textAlign(CENTER, CENTER);
        textSize(13.5);
        text("Heatseeker! Touch the ball to curve it at the enemy goal!", 300, 268);
    } else if (modes[modeIdx].rocket) {
        fill(110, 235, 255);
        textAlign(CENTER, CENTER);
        textSize(13.5);
        text("Rocket League! Left/Right to point, Up to thrust, Down to boost", 300, 268);
    } else if (modes[modeIdx].war) {
        fill(242, 204, 58);
        textAlign(CENTER, CENTER);
        textSize(13.5);
        text("11v11 Mega Stadium (22x Bigger)! Full passing formations", 300, 268);
    } else if (lvl1 === 20 || lvl2 === 20) {
        fill(255, 110, 110);
        textAlign(CENTER, CENTER);
        textSize(13.5);
        text("LVL 20 UNBEATABLE: Frame-perfect physics, 10x keeper & zero-loss lock!", 300, 268);
    } else if (lvl1 >= 15 || lvl2 >= 15) {
        fill(120, 245, 255);
        textAlign(CENTER, CENTER);
        textSize(13.5);
        text("LVL 15-19 BOSS TIER: Elite goalkeeping, jukes & predictive reads!", 300, 268);
    } else if (adaptiveMode) {
        fill(135, 255, 175);
        textAlign(CENTER, CENTER);
        textSize(13.5);
        text("Adaptive ON: AI studies your jumps, shots & kickoffs to counter you!", 300, 268);
    } else {
        fill(255, 255, 255, 225);
        textAlign(CENTER, CENTER);
        textSize(13.5);
        text("Click any player to toggle AI / Human (P1-P4) / OFF", 300, 268);
    }

    var slotX = [88, 232, 368, 512];
    var roleCycle = ["AI", "P1", "P2", "P3", "P4", "OFF"];
    var avatarY = groundY + camOffY - 22;
    var i = 0;
    for (i = 0; i < 4; i++) {
        var s = slots[i];
        var tObj = s.team === 1 ? teams[team1Idx] : teams[team2Idx];
        var badge = s.role;
        var tagText = "AI";
        var keyHint = "";
        if (s.role === "P1") {
            badge = "1";
            tagText = "Human 1";
            keyHint = "W A S D";
        } else if (s.role === "P2") {
            badge = "2";
            tagText = "Human 2";
            keyHint = "Arrows";
        } else if (s.role === "P3") {
            badge = "3";
            tagText = "Human 3";
            keyHint = "I J K L";
        } else if (s.role === "P4") {
            badge = "4";
            tagText = "Human 4";
            keyHint = "T F G H";
        } else if (s.role === "OFF") {
            tagText = "OFF";
        }

        fill(255, 255, 255, 220);
        textAlign(CENTER, CENTER);
        textSize(12);
        text(s.name, slotX[i], avatarY - 34);

        var pillW = 74;
        var pillH = 20;
        var pillX = slotX[i] - pillW * 0.5;
        var pillY = avatarY + 26;
        var hover = dist(mx, my, slotX[i], avatarY) < 26 || inRect(mx, my, pillX, pillY, pillW, pillH);

        if (s.role === "OFF") {
            fill(255, 255, 255, hover ? 185 : 140);
            ellipse(slotX[i], avatarY, 42, 42);
            fill(40, 45, 55);
            textAlign(CENTER, CENTER);
            textSize(14);
            text("OFF", slotX[i], avatarY);
        } else if (modes[modeIdx].rocket) {
            var previewState = {
                carAngle: s.team === 1 ? 0 : 180,
                thrusting: false,
                boosting: false,
                boost: null
            };
            drawPlayerAvatar(slotX[i], avatarY, 22, tObj, badge, hover ? 1.08 : 1, hover ? 1.08 : 1, null, null, false, previewState);
        } else {
            drawPlayerAvatar(slotX[i], avatarY, 22, tObj, badge, hover ? 1.08 : 1, hover ? 1.08 : 1, null, null, false, null);
        }

        noStroke();
        if (s.role === "AI") {
            fill(40, 52, 70, hover ? 235 : 200);
        } else if (s.role === "OFF") {
            fill(70, 76, 86, hover ? 210 : 170);
        } else {
            fill(238, 198, 52, hover ? 255 : 225);
        }
        rect(pillX, pillY, pillW, pillH, 10);

        if (s.role === "AI" || s.role === "OFF") {
            fill(255, 255, 255);
        } else {
            fill(28, 34, 44);
        }
        textAlign(CENTER, CENTER);
        textSize(12);
        text(tagText, slotX[i], pillY + pillH * 0.5);

        if (keyHint !== "") {
            fill(255, 242, 165);
            textSize(11);
            text(keyHint, slotX[i], pillY + pillH + 10);
        }

        if (hover && mouseJustClicked && fadeDir === 0) {
            var curIdx = 0;
            var rIdx = 0;
            for (rIdx = 0; rIdx < roleCycle.length; rIdx++) {
                if (roleCycle[rIdx] === s.role) {
                    curIdx = rIdx;
                }
            }
            s.role = roleCycle[(curIdx + 1) % roleCycle.length];
        }
    }
};

// StoryScreen
var startStoryStage = function() {
    var st = storyStages[storyState.selectedStage];
    storyModeActive = true;
    team1Idx = 0;
    team2Idx = st.rivalTeam;
    modeIdx = st.mode;
    fieldIdx = st.field;
    startMatch();
    triggerFade("game");
};

var drawStoryUpgradeCard = function(cx, cy, w, h, label, rankVal, maxRank, desc) {
    var cost = 80 + rankVal * 65;
    var maxed = rankVal >= maxRank;
    var canBuy = !maxed && storyState.coins >= cost;

    noStroke();
    fill(28, 36, 50, 220);
    rect(cx, cy, w, h, 8);

    fill(242, 204, 58);
    textAlign(LEFT, TOP);
    textSize(13.5);
    text(label, cx + 10, cy + 8);

    fill(220, 230, 245);
    textAlign(RIGHT, TOP);
    textSize(12);
    text("Lv " + rankVal + "/" + maxRank, cx + w - 10, cy + 9);

    fill(175, 188, 205);
    textAlign(LEFT, TOP);
    textSize(10.5);
    text(desc, cx + 10, cy + 27);

    var barW = w - 20;
    fill(55, 66, 84);
    rect(cx + 10, cy + 44, barW, 6, 3);
    fill(115, 245, 175);
    rect(cx + 10, cy + 44, (barW * rankVal) / maxRank, 6, 3);

    var btnX = cx + 10;
    var btnY = cy + 56;
    var btnW = w - 20;
    var btnH = 22;
    var hover = inRect(mx, my, btnX, btnY, btnW, btnH);

    if (maxed) {
        fill(70, 82, 98);
    } else if (canBuy) {
        fill(hover ? color(255, 224, 92) : color(242, 204, 58));
    } else {
        fill(52, 60, 74);
    }
    rect(btnX, btnY, btnW, btnH, 5);

    if (maxed) {
        fill(200, 215, 230);
    } else if (canBuy) {
        fill(24, 30, 40);
    } else {
        fill(140, 152, 168);
    }
    textAlign(CENTER, CENTER);
    textSize(11.5);
    var btnLabel = maxed ? "MAXED" : ("Upgrade (" + cost + "c)");
    text(btnLabel, btnX + btnW * 0.5, btnY + btnH * 0.5);

    if (hover && canBuy && mouseJustClicked && fadeDir === 0) {
        storyState.coins -= cost;
        return 1;
    }
    return 0;
};

var drawStoryScreen = function() {
    var st = storyStages[storyState.selectedStage];
    var rivalObj = teams[st.rivalTeam];
    var midX = fieldWidth * 0.5;

    pushMatrix();
    translate(viewW * 0.5 - midX, viewH * 0.5 - 264);
    drawStadium();
    popMatrix();

    noStroke();
    fill(18, 24, 36, 175);
    rect(0, 0, viewW, viewH);

    if (drawBannerButton(0, 12, 118, 36, "Menu", false, true)) {
        storyModeActive = false;
        triggerFade("menu");
    }

    fill(242, 204, 58);
    rect(462, 12, 126, 36, 8);
    fill(24, 30, 40);
    textAlign(CENTER, CENTER);
    textSize(15);
    text("Coins: " + storyState.coins, 525, 30);

    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(26);
    text("Story Campaign", 290, 30);

    noStroke();
    fill(28, 36, 52, 230);
    rect(24, 58, 552, 118, 10);

    var stageHeader = "Chapter " + st.num + "/8: " + st.title;
    var dStage = drawArrowSelector(300, 78, stageHeader, "vs " + rivalObj.name + " (AI Lvl " + st.rivalLvl + ") | " + modes[st.mode].name + " | Reward: " + st.reward + "c", 248);
    if (dStage !== 0) {
        var nextIdx = (storyState.selectedStage + dStage + storyStages.length) % storyStages.length;
        storyState.selectedStage = nextIdx;
    }

    var isLocked = storyState.selectedStage > storyState.unlockedStage;
    var isCleared = storyState.cleared[storyState.selectedStage];

    fill(135, 255, 175);
    textAlign(LEFT, TOP);
    textSize(12);
    text(st.coachLine, 42, 108);

    fill(255, 175, 120);
    text(st.rivalLine, 42, 127);

    if (isCleared) {
        fill(115, 245, 175);
        textAlign(RIGHT, TOP);
        textSize(12);
        text("CLEARED!", 558, 108);
    } else if (isLocked) {
        fill(255, 110, 110);
        textAlign(RIGHT, TOP);
        textSize(12);
        text("LOCKED (Beat Ch." + storyState.selectedStage + ")", 558, 108);
    }

    fill(255, 255, 255);
    textAlign(LEFT, CENTER);
    textSize(14);
    text("AI Squad Upgrade Lab (Your Team AI: Lvl " + min(20, 2 + storyState.aiBrain * 2) + ")", 26, 190);

    var cardW = 132;
    var cardH = 86;
    storyState.aiBrain += drawStoryUpgradeCard(24, 204, cardW, cardH, "AI Brain", storyState.aiBrain, 9, "+2 AI IQ Levels");
    storyState.aiSpeed += drawStoryUpgradeCard(164, 204, cardW, cardH, "AI Speed", storyState.aiSpeed, 9, "Faster Sprint/GK");
    storyState.aiJump += drawStoryUpgradeCard(304, 204, cardW, cardH, "AI Jump/GK", storyState.aiJump, 9, "Higher Aerial Saves");
    storyState.aiPower += drawStoryUpgradeCard(444, 204, cardW, cardH, "AI Power", storyState.aiPower, 9, "Stronger Shots");

    noStroke();
    fill(28, 36, 52, 225);
    rect(24, 300, 344, 42, 8);
    fill(240, 245, 255);
    textAlign(LEFT, CENTER);
    textSize(12.5);
    var roleText = storyState.coachOnly ? "Mode: AI Coach (2 AIs)" : ("You: " + presets[storyState.humanPreset].name + " + AI");
    text(roleText, 36, 321);

    var togHover = inRect(mx, my, 242, 307, 116, 28);
    fill(togHover ? color(85, 110, 148) : color(58, 76, 104));
    rect(242, 307, 116, 28, 6);
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(11.5);
    text(storyState.coachOnly ? "Play Yourself" : "Change Class", 300, 321);
    if (togHover && mouseJustClicked && fadeDir === 0) {
        if (storyState.coachOnly) {
            storyState.coachOnly = false;
        } else if (storyState.humanPreset < presets.length - 1) {
            storyState.humanPreset += 1;
        } else {
            storyState.humanPreset = 0;
            storyState.coachOnly = true;
        }
    }

    if (isLocked) {
        noStroke();
        fill(75, 82, 96);
        rect(382, 300, 194, 42, 8);
        fill(190, 200, 215);
        textAlign(CENTER, CENTER);
        textSize(15);
        text("Stage Locked", 479, 321);
    } else {
        if (drawBannerButton(382, 300, 194, 42, "Play Chapter " + st.num, true, true)) {
            startStoryStage();
        }
    }

    fill(185, 200, 220);
    textAlign(CENTER, CENTER);
    textSize(11.5);
    text("Win chapters to earn coins, unlock bosses, and defeat OMEGA Lvl 20!", 300, 365);
};

var drawAiBadgeTag = function(bx, by, bw, bh, lvlNum) {
    noStroke();
    fill(28, 34, 46, 215);
    rect(bx, by, bw, bh, 4);
    if (lvlNum === 20) {
        fill(255, 110, 110);
    } else if (lvlNum >= 15) {
        fill(115, 245, 255);
    } else if (lvlNum >= 10) {
        fill(255, 190, 90);
    } else {
        fill(255, 232, 120);
    }
    textAlign(CENTER, CENTER);
    textSize(10);
    var tag = "AI: LVL " + lvlNum;
    if (lvlNum === 20) {
        tag = "LVL 20 UNBEATABLE";
    } else if (lvlNum >= 15) {
        tag = "LVL " + lvlNum + " BOSS";
    }
    text(tag, bx + bw * 0.5, by + bh * 0.5);
};

var drawScoreboard = function() {
    var t1 = teams[team1Idx];
    var t2 = teams[team2Idx];

    var pauseHover = inRect(mx, my, 8, 4, 28, 28);
    noStroke();
    if (pauseHover) {
        fill(255, 240, 140);
    } else {
        fill(245, 248, 252, 210);
    }
    rect(14, 8, 5, 18, 1);
    rect(23, 8, 5, 18, 1);
    if (pauseHover && mouseJustClicked && fadeDir === 0) {
        paused = !paused;
    }

    fill(t1.primary);
    rect(46, 0, 144, 30);
    fill(255, 255, 255);
    textAlign(CENTER, CENTER);
    textSize(18);
    text(t1.name, 118, 15);

    fill(236, 194, 48);
    rect(190, 0, 42, 30);
    fill(255, 255, 255);
    textSize(20);
    text(score1, 211, 15);

    fill(246, 248, 250);
    rect(232, 0, 136, 30);
    var totalSec = floor(matchTicks / 60);
    var mins = floor(totalSec / 60);
    var secs = totalSec % 60;
    var minStr = (mins < 10 ? "0" : "") + mins;
    var secStr = (secs < 10 ? "0" : "") + secs;
    fill(32, 38, 48);
    textSize(20);
    text(minStr + ":" + secStr, 300, 15);

    fill(236, 194, 48);
    rect(368, 0, 42, 30);
    fill(255, 255, 255);
    textSize(20);
    text(score2, 389, 15);

    fill(t2.primary);
    rect(410, 0, 144, 30);
    fill(255, 255, 255);
    textSize(18);
    text(t2.name, 482, 15);

    drawAiBadgeTag(46, 32, 144, 15, aiLevels[aiLevel1Idx].level);
    drawAiBadgeTag(410, 32, 144, 15, aiLevels[aiLevel2Idx].level);

    if (adaptiveMode) {
        fill(28, 34, 46, 200);
        rect(254, 32, 92, 15, 4);
        fill(135, 255, 175);
        textSize(9.5);
        text("ADAPTIVE AI", 300, 39.5);
    }

    if (modes[modeIdx].war) {
        var rLeft = max(2, cam.x - (viewW * 0.5) / cam.zoom);
        var rRight = min(fieldWidth - 2, cam.x + (viewW * 0.5) / cam.zoom);
        var arrowY = 58;
        if (ball.x < rLeft) {
            fill(242, 204, 58, 225);
            triangle(14, arrowY, 26, arrowY - 7, 26, arrowY + 7);
            textAlign(LEFT, CENTER);
            textSize(12);
            text("BALL", 30, arrowY);
        } else if (ball.x > rRight) {
            fill(242, 204, 58, 225);
            triangle(586, arrowY, 574, arrowY - 7, 574, arrowY + 7);
            textAlign(RIGHT, CENTER);
            textSize(12);
            text("BALL", 570, arrowY);
        }

        var mmW = 240;
        var mmH = 12;
        var mmX = (viewW - mmW) * 0.5;
        var mmY = viewH - 18;
        fill(24, 30, 40, 185);
        rect(mmX, mmY, mmW, mmH, 4);

        var visX = mmX + (rLeft / fieldWidth) * mmW;
        var visW = max(6, ((rRight - rLeft) / fieldWidth) * mmW);
        noFill();
        stroke(255, 255, 255, 130);
        strokeWeight(1);
        rect(visX, mmY, visW, mmH, 3);
        noStroke();

        var k = 0;
        for (k = 0; k < players.length; k++) {
            var pl = players[k];
            var dotX = mmX + (pl.x / fieldWidth) * mmW;
            if (pl.team === 1) {
                fill(t1.primary);
            } else {
                fill(t2.primary);
            }
            ellipse(dotX, mmY + mmH * 0.5, 4, 4);
        }
        var bx = mmX + (ball.x / fieldWidth) * mmW;
        fill(242, 204, 58);
        ellipse(bx, mmY + mmH * 0.5, 6, 6);
    }
};

var drawGameScreen = function() {
    updateMatch();

    var m = modes[modeIdx];
    pushMatrix();
    applyCamera();
    drawStadium();

    var i = 0;
    for (i = 0; i < players.length; i++) {
        var p = players[i];
        var tObj = p.team === 1 ? teams[team1Idx] : teams[team2Idx];
        var rocketState = m.rocket ? {
            carAngle: p.carAngle,
            thrusting: p.thrusting,
            boosting: p.boosting,
            boost: p.boost
        } : null;
        drawPlayerAvatar(p.x, p.y, p.r, tObj, p.badge, p.sx, p.sy, null, null, p.slamming, rocketState);
    }

    drawSoccerBall(ball.x, ball.y, ball.r, ball.angle, m.heatseeker ? ball.seekTeam : 0, ball.seekSpeed);
    drawParticles();
    drawGoalFront();

    for (i = 0; i < players.length; i++) {
        var sp = players[i];
        if (sp.speechTimer > 0 && sp.speech !== "") {
            var alpha = min(255, sp.speechTimer * 12);
            drawSpeechBubble(sp.x, sp.y, sp.r, sp.speech, alpha);
        }
    }
    popMatrix();

    drawScoreboard();

    textAlign(CENTER, CENTER);
    if (phase === "countdown") {
        var countNum = 3 - floor(phaseTimer / 30);
        if (countNum < 1) {
            countNum = 1;
        }
        if (storyModeActive) {
            var curSt = storyStages[storyState.selectedStage];
            noStroke();
            fill(24, 30, 42, 205);
            rect(85, 62, 430, 56, 8);
            fill(242, 204, 58);
            textSize(15);
            text("Chapter " + curSt.num + ": " + curSt.title, 300, 79);
            fill(255, 255, 255);
            textSize(12);
            text(curSt.rivalLine, 300, 100);
        }
        fill(30, 36, 48, 120);
        textSize(68);
        text(countNum, 303, 183);
        fill(255, 255, 255);
        text(countNum, 300, 180);
    } else if (phase === "playing" && phaseTimer < 34) {
        fill(30, 36, 48, 120);
        textSize(56);
        text("GO!", 303, 183);
        fill(242, 204, 58);
        text("GO!", 300, 180);
    } else if (phase === "goal") {
        fill(30, 36, 48, 135);
        textSize(54);
        text("GOAL!", 303, 168);
        fill(242, 204, 58);
        text("GOAL!", 300, 165);

        fill(255, 255, 255);
        textSize(20);
        text(scorerName + " score!", 300, 210);
        if (!autoContinue && phaseTimer > 22) {
            textSize(14);
            text("Press Space to continue", 300, 238);
        }
    } else if (phase === "ended") {
        noStroke();
        fill(24, 30, 42, 215);
        rect(120, 110, 360, 190, 10);
        fill(242, 204, 58);
        textSize(32);
        text(winnerText, 300, 148);
        fill(255, 255, 255);
        textSize(18);
        text("Final: " + score1 + " - " + score2, 300, 182);
        if (storyModeActive) {
            fill(135, 255, 175);
            textSize(14.5);
            var rewardMsg = storyState.lastWon ? ("Chapter Cleared! +" + storyState.lastReward + " Coins!") : ("Tough Loss! +" + storyState.lastReward + " Training Coins");
            text(rewardMsg, 300, 212);
            if (drawBannerButton(138, 238, 152, 42, "Story Hub", true, true)) {
                triggerFade("story");
            }
            if (drawBannerButton(310, 238, 152, 42, storyState.lastWon ? "Next Stage" : "Retry", true, true)) {
                if (storyState.lastWon && storyState.selectedStage < storyState.unlockedStage) {
                    storyState.selectedStage += 1;
                }
                startStoryStage();
            }
        } else {
            textSize(14);
            text(autoContinue ? "Auto-restarting..." : "Press Space for Rematch", 300, 245);
        }
    }

    if (paused) {
        noStroke();
        fill(20, 26, 36, 175);
        rect(0, 0, viewW, viewH);

        fill(255, 255, 255);
        textSize(36);
        text("Paused", 300, 125);

        if (drawBannerButton(205, 168, 190, 40, "Resume", true, true)) {
            paused = false;
        }
        if (drawBannerButton(205, 222, 190, 40, "Restart Match", true, true)) {
            startMatch();
        }
        if (drawBannerButton(205, 276, 190, 40, storyModeActive ? "Story Hub" : "Main Menu", true, true)) {
            paused = false;
            triggerFade(storyModeActive ? "story" : "menu");
        }
    }
};

// Events
keyPressed = function() {
    keys[keyCode] = true;
    if (keyCode === 80 && scene === "game" && fadeDir === 0) {
        paused = !paused;
    }
};

keyReleased = function() {
    keys[keyCode] = false;
};

draw = function() {
    mx = mouseX;
    my = mouseY;
    mouseJustClicked = mouseIsPressed && !mouseWasPressed;
    mouseWasPressed = mouseIsPressed;

    if (scene === "menu") {
        drawTitleScreen();
    } else if (scene === "story") {
        drawStoryScreen();
    } else if (scene === "stats") {
        drawStatsScreen();
    } else if (scene === "settings") {
        drawSettingsScreen();
    } else if (scene === "game") {
        drawGameScreen();
    }

    if (fadeDir !== 0) {
        fadeAlpha += fadeDir * 28;
        if (fadeDir === 1 && fadeAlpha >= 255) {
            fadeAlpha = 255;
            scene = nextScene;
            fadeDir = -1;
        } else if (fadeDir === -1 && fadeAlpha <= 0) {
            fadeAlpha = 0;
            fadeDir = 0;
        }
        noStroke();
        fill(20, 26, 36, fadeAlpha);
        rect(0, 0, viewW, viewH);
    }
};