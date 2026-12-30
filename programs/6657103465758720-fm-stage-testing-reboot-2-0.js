/**  UPDATE LOG
 * 05/05/20 - Unfroze the program, realigned background tiles
 * 05/06/20 - Fixed Sliding bug, fixed mets not bouncing bullets
 * 05/07/20 - Added vertical and horizantal tiles, updated collision to only blocks around the player or projectile, various bug fixes, added flashing sprites, added flashing, timed flashing
 * 05/08/20 - Added background object (Bg), added pole sprites and compatability
 * 04/02/21 - Various bugfixes, Rebooted again (it kept crashing lol), worked on updating the backup copy with newer code
**/

/* YOU MAY NEED TO RESTART BECAUSE OF THE WACKY LOADING SYSTEM */


//Change to 1 for the larger map (still in progress)
var testingzone = 0;




var mobile = false;

smooth();

var press = false;
var mousePos = new PVector(0, 0);

var cam, mapSize = 80;

var keys = [];
keyPressed = function(){
    keys[keyCode] = true;
};
keyReleased = function(){
    keys[keyCode] = false;
};

mousePressed = function(){
    press = true;
};
mouseReleased = function(){
    press = false;
    
    keys[RIGHT] = false;
    keys[LEFT] = false;
    keys[DOWN] = false;
    keys[90] = false;
    keys[88] = false;
};

var mouseToKeys = function(){
    if(mousePos.y > 400){
        keys[90] = true;
        keys[DOWN] = true;
    }
    if(mousePos.y < 200){
        keys[90] = true;
    }
    if(mousePos.x > 400){
        keys[RIGHT] = true;
    }
    if(mousePos.x < 200){
        keys[LEFT] = true;
    }
    if((mousePos.x < 400 && mousePos.x > 200) || (mousePos.y < 400 && mousePos.y > 200)){
        keys[88] = true;
    }
};

var pallet = [
    ["O", color(0)], 
    ["b", color(43, 218, 230)], 
    ["B", color(35, 70, 245)], 
    ["f", color(250, 222, 175)], 
    ["w", color(255)]
];
var megaman = [
    // Warp 1
    [
    " ObBBbO",
    " ObBBbO",
    " ObBBbO",
    "ObbBbbO",
    "ObbbbbO",
    "OBbBbbO",
    "OBbBBbO",
    "OBbBBBO",
    " ObBBbO",
    " ObBBbO",
    " ObBBbO",
    "ObbBbbO",
    "ObbbbbO",
    "OBbBbbO",
    "OBbBBbO",
    "OBbBBBO",
    " ObBBbO",
    " ObBBbO",
    " ObBBbO",
    "ObbBbbO",
    "ObbbbbO",
    "OBbBbbO",
    "OBbBBbO",
    "OBbBBBO",
    " ObBBbO",
    " ObBBbO",
    " ObBBbO",
    "ObbBbbO",
    "ObbbbbO",
    "OBbBbbO",
    "OBbBBbO",
    "OBbBBBO",
    ],
    
    //Warp 2
    [
    "         OOOOO",
    "        ObbbbbO",
    "       OBBBBBBb",
    "ObBBBBbBBBBBBbbbBBBBbO",
    " OBBBBbBBBBBBBbbBBBBO",
    "  OOBbbbBbBBbBbbbBOO",
    "    ObbbbbBbbBbbbO",
    "     OBBbbBbbBbBO",
    "    OBbBBBBBbBBbBO",
    "   OBBbBbBBBbBBbBBO",
    "    OOOOOOOOOOOOOO",
    ],
    
    //Warp 3
    [
    "         OOOOO",
    "        ObbbbbO",
    " OOOOOOOBBBBBbBOOOOOO",
    "ObBBBBBbbbbbBBBbBBBBbO",
    "",
    "",
    "",
    "",
    "         OOOOO",
    "        ObbbbbO",
    " OOOOOOOBBBBBbBOOOOOO",
    "ObBBBBBbbbbbBBBbBBBBbO",
    " OBBBBbBBBBBBBbbBBBBO",
    "  OOBbbbBbBBbBbbbBOO",
    "    ObbbbbBbbBbbbO",
    "     OBBbbBbbBbBO",
    "    OBbBBBBBbBBbBO",
    "   OBBbBbBBBbBBbBBO",
    "    OOOOOOOOOOOOOO",
    ],
    
    //Standing 1
    [
    "           OOO",
    "         OOObbO",
    "        OBBBObbO",
    "       OBBBBBOOOO",
    "       OBBBBBObbBO",
    "      ObBBBBBBOOBO",
    "      ObBBfwwwBBwO",
    "      ObBfwwOOfOwO",
    "       OBfwwOOfOwO",
    "      OOBffwwwfwfO",
    "    OObbOBfOOOOfOOO",
    "   OBbbbbOfffffObbBO",
    "   OBBbbbbOOOOObbBBO",
    "  OBBBbObbbbbbbObBBBO",
    "  OBBOOObbbbbbbOOOBBO",
    "  OBBBOObbbbbbbOOBBBO",
    "  OBBBOOBBBBBBBOOBBBO",
    "   OOO OBBBBBBBO OOO",
    "      ObbBBBBbbbO",
    "     OBBbbbObbbbBO",
    "    OOBBBbO ObBBBOO",
    "  OOBBBBBO   OBBBBBOO",
    " OBBBBBBBO   OBBBBBBBO",
    " OOOOOOOOO   OOOOOOOOO",
    ], 
    
    //Standing 2
    [
    "           OOO",
    "         OOObbO",
    "        OBBBObbO",
    "       OBBBBBOOOO",
    "       OBBBBBObbBO",
    "      ObBBBBBBOOBO",
    "      ObBBffffBBfO",
    "      ObBffffffffO",
    "       OBfOOOOfOOO",
    "      OOBffffffffO",
    "    OObbOBfOOOOfOOO",
    "   OBbbbbOfffffObbBO",
    "   OBBbbbbOOOOObbBBO",
    "  OBBBbObbbbbbbObBBBO",
    "  OBBOOObbbbbbbOOOBBO",
    "  OBBBOObbbbbbbOOBBBO",
    "  OBBBOOBBBBBBBOOBBBO",
    "   OOO OBBBBBBBO OOO",
    "      ObbBBBBbbbO",
    "     OBBbbbObbbbBO",
    "    OOBBBbO ObBBBOO",
    "  OOBBBBBO   OBBBBBOO",
    " OBBBBBBBO   OBBBBBBBO",
    " OOOOOOOOO   OOOOOOOOO",
    ], 
    
    //Standing 3 (Starting to walk)
    [
    "           OOO",
    "         OOObbO",
    "        OBBBObbO",
    "       OBBBBBOOOO",
    "       OBBBBBObbBO",
    "      ObBBBBBBOOBO",
    "      ObBBfwwwBBwO",
    "      ObBfwwOOfOwO",
    "       OBfwwOOfOwO",
    "      OOBffwwwfwfO",
    "    OObbOBfOOOOfOOO",
    "   OBbbbbOfffffObbBO",
    "   OBBbbbbOOOOObbBBO",
    "  OBBBbObbbbbbbObBBBO",
    "  OBBOOObbbbbbbOOOBBO",
    "  OBBBOObbbbbbbOOBBBO",
    "  OBBBOOBBBBBBBOOBBBO",
    "   OOO OBBBBBBBO OOO",
    "      ObbBBBBbbbO",
    "     OBBbbbObbbBO",
    "    OOBBBbOOOBBBO",
    "  OOBBBBBO OBBBBBOO",
    " OBBBBBBBO OBBBBBBBO",
    " OOOOOOOOO OOOOOOOOO",
    ], 
    
    //Standing 4 (Shooting)
    [
    "              OOO",
    "            OOObbO",
    "           OBBBObbO",
    "          OBBBBBOOOO",
    "          OBBBBBObbBO",
    "         ObBBBBBBOOBO",
    "       OOObBBfwwwBBwO",
    "     OObbObBfwwOOfOwO",
    "    ObbbbbOBfwwOOfOwO   OOOO",
    "   OBbbbbbOBffwwwfwfOOOOBBBOOO",
    "   OBBBbObbOBfOOOOfOObbOBbbbObO",
    "   OBBBOBObbOfffffObbbbOBBBBOBO",
    "    OBBOBBObbOOOOObbbbbOBBBOOO",
    "     OBBBBObbbbbbbOOOOO OOOO",
    "      OBBObbbbbbbO",
    "       OOBbbbbbbO",
    "        OBBBBBBBO",
    "       ObBBBBBBbO",
    "      ObbbBBBBbbbO",
    "     OBbbbbOObbbBBO",
    "   OOBBBbbO  OBBBBO",
    " OOBBBBBBO   OBBBOOO",
    "OBBBBBBBO   OBBBBBBBO",
    "OOOOOOOOO   OOOOOOOOO",
    ],
    
    //Running 1
    [
    "            OOO",
    "          OOObbO",
    "         OBBBObbO",
    "        OBBBBBOOOO",
    "        OBBBBBObbBO",
    "     OOObBBBBBBOOBO",
    "   OObbObBBfwwwBBwO",
    "  OBObbObBfwwOOfOwO",
    " OBBBObbOBfwwOOfOwO OOO",
    "OBBBBObbOBffwwwfwfOOBBBO",
    "OBBBO ObbOBfOOOOfO OBBBO",
    "OBBBO ObbbOfffffObOOBBBO",
    " OOO  OBbbbOOOOObbbBBBO",
    "   OO OBBBbbbbbObbBBBO",
    "  OBBOOBBBBBBbO ObBBO",
    " OBBBBOOBBbbbO   OOO",
    "OBBBBBbOOBbbbbO",
    "OBBOBBbbbOObbbBO",
    " OOOOBbbO OBBBBO",
    "     OOO  OBBBOOO",
    "         OBBBBBBBO",
    "         OOOOOOOOO",
    ], 
    
    //Running 2
    [
    "         OOO",
    "       OOObbO",
    "      OBBBObbO",
    "     OBBBBBOOOO",
    "     OBBBBBObbBO",
    "    ObBBBBBBOOBO",
    "    ObBBfwwwBBwO",
    "   OObBfwwOOfOwO",
    "  ObbOBfwwOOfOwO",
    " ObbbOBffwwwfwfO",
    "ObbbbbOBfOOOOfO",
    "ObbbObbOfffffO",
    " OBBBObbOOOOOO",
    " OBBBBOObbbbOBO",
    "  OBBOBBObbOBBO",
    "   OBBBBOBOOOO",
    "    OBBOBObO",
    "     OObbObO",
    "    OObbbOO",
    "   OBBBBBO",
    "  OBBBBBO",
    "  OBBBOOO",
    "   OBBBBBO",
    "    OOOOOO",
    ],
    
    //Running 3
    [
    "             OOO",
    "           OOObbO",
    "          OBBBObbO",
    "         OBBBBBOOOO",
    "         OBBBBBObbBO",
    "        ObBBBBBBOOBO",
    "        ObBBfwwwBBwO",
    "      OOObBfwwOOfOwO",
    "    OObbbOBfwwOOfOwO",
    "   OBBBbbbOffwwwfwfO",
    "  OBBBBbbObbfOOOOfO",
    "  OBBBOOObbbbBfffOOO",
    "  OBBBO ObbbbbOOOBBBO",
    "   OOO OBbOBbbBBBBBBO",
    "  OBBOOOBBbOBbBBBBBBO",
    " OBBBBObBBBBOOOOOOOO",
    "OBBBBBbbbBBBBbbbO",
    "OBBOBBbbbOOObbbBBO",
    " OOOOBBbO   OBBBBO",
    "     OOO    OBBBOOO",
    "           OBBBBBBBO",
    "           OOOOOOOOO",
    ],
    
    //Running 4 (Shooting)
    [
    "            OOO",
    "          OOObbO",
    "         OBBBObbO",
    "        OBBBBBOOOO",
    "        OBBBBBObbBO",
    "     OOObBBBBBBOOBO",
    "   OObbObBBfwwwBBwO",
    "  OBObbObBfwwOOfOwO   OOOO",
    " OBBBObbOBfwwOOfOwOOOOBBBOOO",
    "OBBBBObbOBffwwwfwfObbOBbbbObO",
    "OBBBO ObbOBfOOOOfObbbOBBBBOBO",
    "OBBBO ObbbOfffffObbbbOBBBOOO",
    " OOO  OBbbbOOOOO OOOO OOOO",
    "   OO OBBBbbbbbO",
    "  OBBOOBBBBBBbO",
    " OBBBBOOBBbbbO",
    "OBBBBBbOOBbbbbO",
    "OBBOBBbbbOObbbBO",
    " OOOOBbbO OBBBBO",
    "     OOO  OBBBOOO",
    "         OBBBBBBBO",
    "         OOOOOOOOO",
    ], 
    
    //Running 5 (Shooting)
    [
    "         OOO",
    "       OOObbO",
    "      OBBBObbO",
    "     OBBBBBOOOO",
    "     OBBBBBObbBO",
    "    ObBBBBBBOOBO",
    "    ObBBfwwwBBwO",
    "   OObBfwwOOfOwO   OOOO",
    "  ObbOBfwwOOfOwOOOOBBBOOO",
    " ObbbOBffwwwfwfObbOBbbbObO",
    "ObbbbbOBfOOOOfObbbOBBBBOBO",
    "ObbbObbOfffffObbbbOBBBOOO",
    " OBBBObbOOOOOOOOOO OOOO",
    " OBBBBOObbbbO ",
    "  OBBOBBObbO",
    "   OBBBBOBOO",
    "    OBBOBObO",
    "     OObbObO",
    "    OObbbOO",
    "   OBBBBBO",
    "  OBBBBBO",
    "  OBBBOOO",
    "   OBBBBBO",
    "    OOOOOO",
    ],
    
    //Running 6 (Shooting)
    [
    "             OOO",
    "           OOObbO",
    "          OBBBObbO",
    "         OBBBBBOOOO",
    "         OBBBBBObbBO",
    "        ObBBBBBBOOBO",
    "        ObBBfwwwBBwO",
    "        ObBfwwOOfOwO   OOOO",
    "         OBfwwOOfOwOOOOBBBOOO",
    "          OffwwwfwfObbOBbbbObO",
    "         ObbfOOOOfObbbOBBBBOBO",
    "        ObbbbBfffOOObbOBBBOOO",
    "        ObbbbbOOOBBBOO OOO",
    "   OOO OBbOBbbBBBBBBO",
    "  OBBOOOBBbOBbBBBBBBO",
    " OBBBBObBBBBOOOOOOOO",
    "OBBBBBbbbBBBBbbbO",
    "OBBOBBbbbOOObbbBBO",
    " OOOOBBbO   OBBBBO",
    "     OOO    OBBBOOO",
    "           OBBBBBBBO",
    "           OOOOOOOOO",
    ],
    
    //Jumping 1
    [
    "            OOO",
    "  OO      OOObbO      OO",
    " OBBO    OBBBObbO    OBBO",
    "OBBBBO  OBBBBBOOOO  OBBBBO",
    "OBBBOO  OBBBBBObbBO OOBBBO",
    " OBBOBOObBBBBBBOOBOOBOBBO",
    "  OBBBBObBBfwwwBBwOBBBBO",
    "   OBBBObBfwwOOfOwObBBO",
    "    OBbbOBfwwOOfOwObbO",
    "     ObbOBffwwwfwfObO",
    "      ObbOBffOOOfObO",
    "       ObbOfOOOOObO",
    "       ObbbOfOOObbO",
    "        ObbbbbbbbO",
    "        ObbbbbbbbO",
    "        ObbbbbbbbOOO",
    "        OBBBBBBBBbbbO",
    "        OBBBBBBBbbbBBO",
    "        ObbBBBBbbbBBBO",
    "        ObbbbOOOOBBBBO",
    "        ObbbO    OBBBBO",
    "        ObbBO    OBBBBBO",
    "        OBBBO    OOBBBBO",
    "        OBBBBO     OOOO",
    "         OBBBO",
    "         OBBBO",
    "         OBBBO",
    "         OBBBO",
    "         OBBBO",
    "          OOO",
    ],
    
    //Jumping 2 (Shooting)
    [
    "            OOO",
    "  OO      OOObbO",
    " OBBO    OBBBObbO",
    "OBBBBO  OBBBBBOOOO",
    "OBBBOO  OBBBBBObbBO",
    " OBBOBOObBBBBBBOOBO",
    "  OBBBBObBBfwwwBBwO",
    "   OBBBObBfwwOOfOwO   OOOO",
    "    OBbbOBfwwOOfOwOOOOBBBOOO",
    "     ObbOBffwwwfwfObbOBbbbObO",
    "      ObbOBffOOOfObbbOBBBBOBO",
    "       ObbOfOOOOObbbbOBBBOOO",
    "       ObbbOfOOObbOOO OOOO",
    "        ObbbbbbbbO",
    "        ObbbbbbbbO",
    "        ObbbbbbbbOOO",
    "        OBBBBBBBBbbbO",
    "        OBBBBBBBbbbBBO",
    "        ObbBBBBbbbBBBO",
    "        ObbbbOOOOBBBBO",
    "        ObbbO    OBBBBO",
    "        ObbBO    OBBBBBO",
    "        OBBBO    OOBBBBO",
    "        OBBBBO     OOOO",
    "         OBBBO",
    "         OBBBO",
    "         OBBBO",
    "         OBBBO",
    "         OBBBO",
    "          OOO",
    ],
    
    //Slide 1
    [
    "         OOO",
    "       OOObbO  OOOO",
    "      OBBBObbOOBBBBO",
    "     OBBBBBOOOOBBBBO",
    "     OBBBBBObbBOBBBO",
    "    ObBBBBBBOOBOBBO",
    "    ObBBfwwwBBwOOO",
    "    ObBfwwOOfOwO OOO",
    "     OBfwwOOfOwOObbBO",
    "    OOBffwwwfwfObbbBBOOOO",
    "   ObbOBffOOOfOObbBBBOBBBO",
    "  ObbbbOfOOOOObBbbOBBBBBO",
    " OBBbbbbOfOOObbBbOOBBBBO",
    " OBBOObbbbbbbbBBBO OBBO",
    " OBBO OObbbbbbBBBO  OOOO",
    " OBBBO  ObbbbBBBbOOOOOBBO",
    " OOBBO   OObBBBbbbbBBBBBBO",
    "OBBBBBO    OBBBbbbBBBBBBBBO",
    "OBBOOOO     OOOOOOBBBBBBBBO",
    " OO               OOOOOBBBO",
    "                       OOO",
    ],
    
    //Hit
    [
    "            OOO",
    "          OOObbO",
    "         OBBBObbO",
    "        OBBBBBOOOO",
    "        OBBBBBObbBO",
    "       ObBBBBBBOOBO",
    "     OOObBBffffBBfOOO",
    "   OObbObBffffffffObbOO",
    "  OBBbbbOBffOOOfOOObbBBO",
    " OBBBbbbOBffffffffObbBBBO",
    "OBBBBOObbOBffOOOfObOOBBBBO",
    "OBBBO  ObbOfOOOOObO  OBBBO",
    "OBBBO  ObbbOfOOObbO  OBBBO",
    " OOO    ObbbbbbbbO    OOO",
    "        ObbbbbbbbO",
    "        ObbbbbbbbOOO",
    "        OBBBBBBBBbbbO",
    "        OBBBBBBBbbbBBO",
    "        ObbBBBBbbbBBBO",
    "       ObbbbbOOOOBBBBO",
    "       OBbbbO    OBBBBO",
    "       OBBBBO    OBBBBBO",
    "        OBBBBO   OOBBBBO",
    "         OBBBBO    OOOO",
    "         OBBBBO",
    "        OBBBBBO",
    "        OBBBOO",
    "         OOO",
    ],
];

var bulletPallet = [
    ["O", color(0)], 
    ["b", color(255, 231, 163)], 
    ["w", color(255)]
];
var bulletSprite = [
    "  OOOO  ",
    " ObbbbO",
    "ObbbwwbO",
    "ObbbbwbO",
    " ObbbbO",
    "  OOOO  ",
];

var metPallet = [
    ["b", color(0)], 
    ["y", color(250, 198, 8)], 
    ["w", color(255)],
    ["g", color(232, 245, 135)]
];
var met = [
    //Neutral
    [
    "      bbbbbb",
    "    bbyyyyyybb",
    "   byyyyyywwwyb",
    "  byyyyyyyywwwyb",
    "  byyyyyyyyywwyb",
    " byyyyyyyyybyyyyb",
    " bbbbbbbbybbbybbb",
    " byyyyyyyyybyyyyb",
    " byyyyyyyyyyyyyyb",
    "byyyyyyyyyyyyyyyyb",
    "bbbbbbbbbbbbbbbbbb",
    ],
    
    //Standing Up 1
    [
    "      bbbbbb",
    "    bbyyyyyybb",
    "   byyyyyywwwyb",
    "  byyyyyyyywwwyb",
    "  byyyyyyyyywwyb",
    " byyyyyyyyybyyyyb",
    " bbbbbbbbybbbybbb",
    " byyyyyyyyybyyyyb",
    " byyyyyyyyyyyyyyb",
    "byyyyyyyyyyyyyyyyb",
    "bbbbbbbbbbbbbbbbbb",
    "  bybwwwwwbwwwwb",
    "  bbbbwwwbbbwwbb",
    " byyybbbbbbbbbbwb",
    "bywwyybbbbybbyyywb",
    "byyyyyybbbbbyyyyyb",
    "bbbbbbb     bbbbbb",
    ],
    
    //Standing Up 2
    [
    "      bbbbbb",
    "    bbyyyyyybb",
    "   byyyyyywwwyb",
    "  byyyyyyyywwwyb",
    "  byyyyyyyyywwyb",
    " byyyyyyyyybyyyyb",
    " bbbbbbbbybbbybbb",
    " byyyyyyyyybyyyyb",
    " byyyyyyyyyyyyyyb",
    "byyyyyyyyyyyyyyyyb",
    "bbbbbbbbbbbbbbbbbb",
    "  bbbwwbbwbwbbwb",
    "  bybwwwwwbwwwwb",
    "  bybbwwwbbbwwb",
    "   bbbbbbbbbbbb",
    "  byyybbbbybbywb",
    " bywwyybbbbbyyywb",
    "byyyyyyybbyyyyyyyb",
    "bbbbbbbb  bbbbbbbb",
    ],
    
    //Bullet
    [
    "  bbbb",
    " bggggb",
    "bggwwggb",
    "bgwwwwgb",
    "bgwwwwgb",
    "bggwwggb",
    " bggggb",
    "  bbbb"
    ]
];

var tellyPallet = [
    ["b", color(60, 147, 240)],
    ["B", color(0)],
    ["w", color(255)]
];
var telly = [
    //Telly 1
    [
    "  BBBBBBBBBBBB",
    " BbbwbwwwwbwbbB",
    "BbbBbbwwwwbbBbbB",
    "BbbBBbwwwwbBBbbB",
    "BbbbwbwwwwbwbbbB",
    " BBBBBBBBBBBBBB",
    " BBBBBBBBBBBBBB",
    " BBBBBBBBBBBBBB",
    " BBBBBBBBBBBBBB",
    " BBBBBBBBBBBBBB",
    " BBBBBBBBBBBBBB",
    "BbbbwbwwwwbwbbbB",
    "BbbBBbwwwwbBBbbB",
    "BbbBbbwwwwbbBbbB",
    " BbbwbwwwwbwbbB",
    "  BBBBBBBBBBBB",
    ],
    
    //Telly 2
    [
    "  BBBBBBBBBBBB",
    " BbbwbwwwwbwbbB",
    "BbbBbbwwwwbbBbbB",
    "BbbBBbwwwwbBBbbB",
    "BbbbwbwwwwbwbbbB",
    " BBBBBBBBBBBBBB",
    " BBBBBBBBBBBBww",
    " BBBBBBBBBBBwwB",
    " BBBBBBBBBBBwwB",
    " BBBBBBBBBBBBww",
    " BBBBBBBBBBBBBB",
    "BbbbwbwwwwbwbbbB",
    "BbbBBbwwwwbBBbbB",
    "BbbBbbwwwwbbBbbB",
    " BbbwbwwwwbwbbB",
    "  BBBBBBBBBBBB",
    ],
    
    //Telly 3
    [
    "  BBBBBBBBBBBB",
    " BbbwbwwwwbwbbB",
    "BbbBbbwwwwbbBbbB",
    "BbbBBbwwwwbBBbbB",
    "BbbbwbwwwwbwbbbB",
    " BBBBBBBBBBBBBB",
    " BBBBBBBwwwBBBw",
    " BBBBBBWWBBwBwB",
    " BBBBBBWWBBwBwB",
    " BBBBBBBwwwBBBw",
    " BBBBBBBBBBBBBB",
    "BbbbwbwwwwbwbbbB",
    "BbbBBbwwwwbBBbbB",
    "BbbBbbwwwwbbBbbB",
    " BbbwbwwwwbwbbB",
    "  BBBBBBBBBBBB",
    ],
    
    //Telly 4
    [
    "  BBBBBBBBBBBB",
    " BbbwbwwwwbwbbB",
    "BbbBbbwwwwbbBbbB",
    "BbbBBbwwwwbBBbbB",
    "BbbbwbwwwwbwbbbB",
    " BBBBBBBBBBBBBB",
    " BBwwwBBBBwwwBB",
    " BwwBBwBBwBBwwB",
    " BwwBBwBBwBBwwB",
    " BBwwwBBBBwwwBB",
    " BBBBBBBBBBBBBB",
    "BbbbwbwwwwbwbbbB",
    "BbbBBbwwwwbBBbbB",
    "BbbBbbwwwwbbBbbB",
    " BbbwbwwwwbwbbB",
    "  BBBBBBBBBBBB",
    ],
    
    //Telly 5
    [
    "  BBBBBBBBBBBB",
    " BbbwbwwwwbwbbB",
    "BbbBbbwwwwbbBbbB",
    "BbbBBbwwwwbBBbbB",
    "BbbbwbwwwwbwbbbB",
    " BBBBBBBBBBBBBB",
    " wBBBwwwBBBBBBB",
    " BwBwBBwwBBBBBB",
    " BwBwBBwwBBBBBB",
    " wBBBwwwBBBBBBB",
    " BBBBBBBBBBBBBB",
    "BbbbwbwwwwbwbbbB",
    "BbbBBbwwwwbBBbbB",
    "BbbBbbwwwwbbBbbB",
    " BbbwbwwwwbwbbB",
    "  BBBBBBBBBBBB",
    ],
    
    //Telly 6
    [
    "  BBBBBBBBBBBB",
    " BbbwbwwwwbwbbB",
    "BbbBbbwwwwbbBbbB",
    "BbbBBbwwwwbBBbbB",
    "BbbbwbwwwwbwbbbB",
    " BBBBBBBBBBBBBB",
    " wwBBBBBBBBBBBB",
    " BwwBBBBBBBBBBB",
    " BwwBBBBBBBBBBB",
    " wwBBBBBBBBBBBB",
    " BBBBBBBBBBBBBB",
    "BbbbwbwwwwbwbbbB",
    "BbbBBbwwwwbBBbbB",
    "BbbBbbwwwwbbBbbB",
    " BbbwbwwwwbwbbB",
    "  BBBBBBBBBBBB",
    ],
];


// Stage (FM) {
var blocksPallet = [
    ['O', color(0)],
    ['B', color(0, 112, 236)],
    ['b', color(60, 188, 252)],
    ['w', color(252)],
];
var blocksPallet2 = [
    ['O', color(0)],
    ['B', color(72, 205, 222)],
    ['b', color(192, 223, 255)],
    ['w', color(252)],
];
var blocks = [
    //Block 1 (https://www.spriters-resource.com/resources/sheet_icons/18/19413.png)
    [
    "OOOOOOOOOOOOOOOO",
    "OOBBBBBBBBBBBBOO",
    "OBBBwwwBwBbbbBBO",
    "OBBwwBBBBBBBBbBO",
    "OBBwBbbbbbbbbBBO",
    "OBBBBbbbbbbbbbBO",
    "OBBwBbbbbbbbbbBO",
    "OBBBbbbbbbbbbbBO",
    "OBBBBBBBBBBBBwBO",
    "OBbbbbBbbbbbbbBO",
    "OBbbbBbbbbbbbwBO",
    "OBBBBBBbbbbbwwBO",
    "ObbbbbbBBBBBwBBO",
    "OBBBbbbwBwwwBBBO",
    "OOBBBBBBBBBBBBOO",
    "OOOOOOOOBOBOOOOO",
    ],
    
    
    //Block 2 (Left Horiz)
    [
    "OOOOOOOOOOOOOOOO",
    "OOBBBBBBBBBBBBBB",
    "OBBBwwwwwBBwBBBB",
    "OBBwwwBBBBBBBBBb",
    "OBBwwBBBbbbbbbbB",
    "OBBwBBbbbbbbbbbB",
    "OBBwBbbbbbbbbbbB",
    "OBBBBbbbbbbbbbBB",
    "OBBBbBBBBBBBBBbb",
    "OBBwbbBbbbbbbbbb",
    "OBbBbBbbbbbbbbbb",
    "OBBBBBBbbbbbbbbb",
    "ObbbbbbBBBBBBBBB",
    "OBBBbbbbbwbBbwwb",
    "OOBBBBBBBBBBBBBB",
    "OOOOOOOOOOOOOOOO",
    ],
    
    //Block 3 (Right Horiz)
    [
    "OOOOOOOOOOOOOOOO",
    "BBBBBBBBBBBBBBOO",
    "BBBbbbbbBbbbbBBO",
    "bBBBBBBBBBBbbbBO",
    "BbbbbbbbbbbbbwBO",
    "bbbbbbbbbbbbbbBO",
    "bbbbbbbbbbbbbwBO",
    "BbbbbbbbbbbbbwBO",
    "bBBBBBBBBBBBbwBO",
    "bbbbbbBbbbbbwwBO",
    "bbbbbBbbbbbbwwBO",
    "BBBBBBBbbbbwwbBO",
    "bbbbbbbBbwwwwbBO",
    "wwwwwwwwwwwbBBBO",
    "BBBBBBBBBBBBBBOO",
    "OOOOOOOOOOOOOOOO",
    ],
    
    //Block 4 Mid Horiz) (https://images.squarespace-cdn.com/content/5227cd84e4b02515a5badc7f/1378791151625-L8OH13QIYTNP3Z4O52SN/MM2Flash_04.png?content-type=image%2Fpng)
    [
    "OOOOOOOOOOOOOOOO",
    "BBBBBBBBBBBBBBBB",
    "BwwwwBBBBwBBBBBB",
    "bBBBBBBBBBBBbbBB",
    "BbbbbbbbbbbbbbbB",
    "bbbbbbbbbbbbbbbB",
    "bbbbbbbbbbbbbbbB",
    "BbbbbbbbbbbbbbBB",
    "bBBBBBBBBBBBBBbb",
    "bbbbbbBbbbbbbbbb",
    "bbbbbBbbbbbbbbbb",
    "BBBBBBBbbbbbbbbb",
    "bbbbbbbBBBBBBBBB",
    "bbwwbbwwwwwBbwww",
    "BBBBBBBBBBBBBBBB",
    "OOOOOOOOOOOOOOOO",
    ],
    
    //Block 5 (Top Vert)
    [
    "OOOOOOOOOOOOOOOO",
    "OBBBBBBBBBBBBOOO",
    "OBBBwwwwBwbBBBOO",
    "OBBwwwBBBbBBBBBO",
    "OBwwwBBbbbbbbBBO",
    "OBwwBBbbbbbbbbBO",
    "OBwBBbbbbbbbbbBO",
    "OBwBBbbbbbbbbbBO",
    "OBwBBbBBBBBBBBBO",
    "OBwBBbBbbbbbbbBO",
    "OBBBbBbbbbbbbwBO",
    "OBwBBBBbbbbbbbBO",
    "OBBBbbbBBBBBBBBO",
    "OBbbbbbbbbbBbwBO",
    "OBwbbbbbbbbbBwBO",
    "OBbbbbbbbbbbBbBO",
    ],
    
    //Block 6 (Bottom Vert)
    [
    "OBBbbbbbbbbBBBBO",
    "OBBBBBBBBBBBbwBO",
    "OBbbbbbbbbbBbwBO",
    "OBBBBBBBBBBBBwBO",
    "OBBbbbbbbbbbbwBO",
    "OBbbbbbbbbbbbwBO",
    "OBbbbbbbbbbbbwBO",
    "OBBbbbbbbbbbbwBO",
    "OBBBBBBBBBBBbwBO",
    "OBbbbbBbbbbbwwBO",
    "OBbbbBbbbbbbwwBO",
    "OBBBBBBbbbbwwbBO",
    "OBbbbbbBBBwwwbBO",
    "OBBBwbwwwwwbBBBO",
    "OOBBBBBBBBBBBBOO",
    "OOOOOOOOOOOOOOOO",
    ],
    
    //Block 7 (Mid Vert)
    [
    "OBBbbbbbbbbBBBBO",
    "OBBBBBBBBBBBbBBO",
    "OBBbbbbbbbbbbBBO",
    "OBBBBBBBBBBBBBBO",
    "OBBbbbbbbbbbbBBO",
    "OBBbbbbbbbbbbBBO",
    "OBBbbbbbbbbbbBBO",
    "OBBbbbbbbbbbbwBO",
    "OBBBBBBBBBBBBwBO",
    "OBBbbbBbbbbbbwBO",
    "OBBbbBbbbbbbbBBO",
    "OBBBBBBbbbbbbBBO",
    "OBBbbbbBBBBBBBBO",
    "OBBbbbbbbbbbbwBO",
    "OBBbbbbbbbbbbBBO",
    "OBBbbbbbbbbbbwBO",
    ],
]; 

var backgroundsPallet = [
    ['O', color(0)],
    ['B', color(0, 0, 168)],
    ['b', color(32, 56, 236)],
    ['w', color(252)],
];
var backgrounds = [
    //Background 1 (https://www.spriters-resource.com/resources/sheet_icons/18/19413.png)
    [
    "BOOOOOOOBBOBBBBB",
    "OBbbbbBBOOOOOOOB",
    "BbBBBBBBBBBBBbBO",
    "BbBBBBBBBBBBBbbO",
    "OBbBBBBbBbBbbbOO",
    "BOOOOOOOOOOOOOOB",
    "BBBBBBBObbBBBBBB",
    "BBBBBBOBbBBBBBBB",
    "OOOOOOOObBBBBBBB",
    "bbbbbBbBOOOOOOOO",
    "BBBBBBBBBBbOBBbb",
    "BBBBBBBBBBBbObbB",
    "BBBBBBBBBbbbOBbB",
    "OOOBbBbbbbbOOOOO",
    "BBBOOOOOOOOObbbB",
    "BBBBBBBBBBObBBBB",
    ],
    
    //Block 1 Shadow
    [
    "OOOOOOOOOOOOOOOO",
    "OOOOOOOOOOOOOOOO",
    "OOOOOOOOOOOOOOOO",
    "OOOOOOOOOOOOOOOO",
    "OOOOOOOOOOOOOOOO",
    "OOOOOOOOBbbBBBBB",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ],
    
    // bg Pole
    [
    "BOOOOObbBBOOOOOB",
    "OBbbbObbBBOOBBBO",
    "BbBBBObbBBOOBbBO",
    "BbBBBObbBBOObbBO",
    "OBbBBObbBBOOBBOO",
    "BOOOOObbBBOOOOOB",
    "BBBBBObbBBOObbbB",
    "BBBBBObbBBOOBBBB",
    "OOOOOObbBBOOBBBB",
    "bbbbBObbBBOOOOOO",
    "BBBBBObbBBOOBBbb",
    "BBBBBObbBBOOObbB",
    "BBBBBObbBBOOOBbB",
    "BBBBBObbBBOOOOBB",
    "OOOOOObbBBOOBBOO",
    "BBBBBObbBBOOBBBB",
    ],
    
    // bg Pole (top)
    [
    "OOOOOOOOOOOOOOOO",
    "OOOOOOOOOOOOOOOO",
    "OOOOOOOOOOOOOOOO",
    "OOOOOObbBBOOOOOO",
    "OOOOOObbBBOOOOOO",
    "BBOOOObbBBOOOBBB",
    "BBBBBObbBBOObbBB",
    "BBBBBObbBBOOBBBB",
    "OOOOOObbBBOOBBBB",
    "bbbbBObbBBOOOOOO",
    "BBBBBObbBBOOBBbb",
    "BBBBBObbBBOOObbB",
    "BBBBBObbBBOOOBbB",
    "BBBBBObbBBOOOOBB",
    "OOOOOObbBBOOBBOO",
    "BBBBBObbBBOOBBBB",
    ],
    
    // bg Crystals (from https://images.squarespace-cdn.com/content/5227cd84e4b02515a5badc7f/1378791151581-PEZZG11TDY34LXNCUZR5/MM2Flash_01.png?content-type=image%2Fpng)
    [
    "BOOOOOOBBOBBBBBb",
    "OBbbbBBOObBBBBBb",
    "BbBBBBbBOOBBBbbO",
    "BbBBBBbBOOOOOOOB",
    "BBBBBBbBOBbbBBOB",
    "OBbBbbOOObBBBBBO",
    "BOBbbOBbBOBBBBBO",
    "BBOOOObBBOBBBBbO",
    "BOBBBOBBbOBBBBbO",
    "OBbbBBOOOBbBBbbO",
    "OBbBBBBBOObbbbOB",
    "BbBBBBBbOOOOOOOB",
    "ObBBBBbbOObbbBBO",
    "ObBBBBbbObBBBBBB",
    "OBbbBbbOObBBBBBB",
    "BOObbbOOBOBBBBBB",
    ],
]; 
//}

var createSpriteImage = function(art, colors, pxlsize, x, y, width, height){
    noStroke();
    var w = 0;
    var h = 0;
    
    background(0, 0, 0, 0);
    for(var ypos = 0; ypos < art.length; ypos ++){
        for(var xpos = 0; xpos < art[ypos].split("").length; xpos ++){
            var pos = art[ypos].split("")[xpos];
            noFill();
            fill(0, 0, 0, 0);
            for(var i = 0; i < colors.length; i ++){
                if(pos === colors[i][0]){
                    fill(colors[i][1]);
                }
            }
            
            rect(pxlsize*xpos, pxlsize*ypos, pxlsize, pxlsize);
            
            if(xpos >= w){
                w ++;
            }
        if(ypos >= h){
            h ++;
        }
        
        }
    }
    
    return get((x)?x:0, (y)?y:0, (width)?width:w*pxlsize, (height)?height:h*pxlsize * 2); 
    //The * 2 at the end makes the bottom of the sprite the center
    
};

//Sprite images
//{
var warp1  = warp1 || createSpriteImage(megaman[0], pallet, 5);
var warp2  = warp2 || createSpriteImage(megaman[1], pallet, 5);
var warp3  = warp3 || createSpriteImage(megaman[2], pallet, 5);
var stand1 = stand1 || createSpriteImage(megaman[3], pallet, 5);
var stand2 = stand2 || createSpriteImage(megaman[4], pallet, 5);
var stand3 = stand3 || createSpriteImage(megaman[5], pallet, 5);
var stand4 = stand4 || createSpriteImage(megaman[6], pallet, 5, -110, 0, 320);
var run1   = run1 || createSpriteImage(megaman[7], pallet, 5);
var run2   = run2 || createSpriteImage(megaman[8], pallet, 5);
var run3   = run3 || createSpriteImage(megaman[9], pallet, 5);
var run4   = run4 || createSpriteImage(megaman[10], pallet, 5, -24, 0, 168);
var run5   = run5 || createSpriteImage(megaman[11], pallet, 5, -60, 0, 200);
var run6   = run6 || createSpriteImage(megaman[12], pallet, 5, -48, 0, 200);
var jump1  = jump1 || createSpriteImage(megaman[13], pallet, 5);
var jump2  = jump2 || createSpriteImage(megaman[14], pallet, 5, -35, 0, 200);
var slide  = slide || createSpriteImage(megaman[15], pallet, 5, -55, -10, 200);
var hit    = hit   || createSpriteImage(megaman[16], pallet, 5);

var bullet = bullet || createSpriteImage(bulletSprite, bulletPallet, 5);

var metall1 = metall1 || createSpriteImage(met[0], metPallet, 5);
var metall2 = metall2 || createSpriteImage(met[1], metPallet, 5);
var metall3 = metall3 || createSpriteImage(met[2], metPallet, 5);
var metbullet = metbullet || createSpriteImage(met[3], metPallet, 4);

var telly1 = createSpriteImage(telly[0], tellyPallet, 5);
var telly2 = createSpriteImage(telly[1], tellyPallet, 5);
var telly3 = createSpriteImage(telly[2], tellyPallet, 5);
var telly4 = createSpriteImage(telly[3], tellyPallet, 5);
var telly5 = createSpriteImage(telly[4], tellyPallet, 5);
var telly6 = createSpriteImage(telly[5], tellyPallet, 5);

var fmBlock1 = [createSpriteImage(blocks[0], blocksPallet, 5), createSpriteImage(blocks[0], blocksPallet2, 5)];
var fmBlock2 = [createSpriteImage(blocks[1], blocksPallet, 5), createSpriteImage(blocks[1], blocksPallet2, 5)];
var fmBlock3 = [createSpriteImage(blocks[2], blocksPallet, 5), createSpriteImage(blocks[2], blocksPallet2, 5)];
var fmBlock4 = [createSpriteImage(blocks[3], blocksPallet, 5), createSpriteImage(blocks[3], blocksPallet2, 5)];
var fmBlock5 = [createSpriteImage(blocks[4], blocksPallet, 5), createSpriteImage(blocks[4], blocksPallet2, 5)];
var fmBlock6 = [createSpriteImage(blocks[5], blocksPallet, 5), createSpriteImage(blocks[5], blocksPallet2, 5)];
var fmBlock7 = [createSpriteImage(blocks[6], blocksPallet, 5), createSpriteImage(blocks[6], blocksPallet2, 5)];
var fmBg1 = createSpriteImage(backgrounds[0], backgroundsPallet, 5);
var fmBgShadow = createSpriteImage(backgrounds[1], backgroundsPallet, 5);
var fmBgPole = createSpriteImage(backgrounds[2], backgroundsPallet, 5);
var fmBgPoleTop = createSpriteImage(backgrounds[3], backgroundsPallet, 5);
var fmBgCrystals = createSpriteImage(backgrounds[4], backgroundsPallet, 5);
//}

// Generates 560x560 background tile (to save space)
for(var i = 0; i < 7; i ++){
    for(var j = 0; j < 7; j++){
        image(fmBg1, 80*i, 80*j);
    }
}
var background1 = get(0, 0, 560, 560);


imageMode(CENTER);

//Takes 2 points and 1 hitbox ({x:x, y:y, w:W, h:h})
var CollideWithHitbox = function(x, y, h){
    if(x > h.x && x < h.x+h.w && y > h.y && y < h.y+h.h){
        return true;
    }
    else{
        return false;
    }
};

//Takes 2 hitboxes ({x:x, y:y, w:w, h:h})
var CollideHitboxWithHitbox = function(h1, h2){
    if(h1.x+h1.w > h2.x && h1.x < h2.x+h2.w && h1.y+h1.h > h2.y && h1.y < h2.y+h2.h){
        return true;
    }
    else{
        return false;
    }
};

var Megaman, projectiles, Projectile, mapSize;

var enemies = [];

//Test enemy
/**
var Turret = function(x, y){
    this.x = x;
    this.y = y;
    this.dir = LEFT;
    this.timer = 0;
};
Turret.prototype.draw = function(){
    noStroke();
    fill(0);
    rect(this.x+20, this.y+30, 40, 50);
    
    if(Megaman.x < this.x+40){
        this.dir = LEFT;
        rect(this.x, this.y+10, 60, 20);
    }
    else{
        this.dir = RIGHT;
        rect(this.x+80, this.y+10, -60, 20);
    }
    
    if(this.timer > 250){
        if(this.dir === LEFT){
            projectiles.push(new Projectile(this.x, this.y+35, LEFT, 4, metbullet));
        }
        if(this.dir === RIGHT){
            projectiles.push(new Projectile(this.x+80, this.y+35, RIGHT, 4, metbullet));
        }
        this.timer = 0;
    }
    this.timer ++;
};
**/

var Metall = function(x, y){
    this.x = x;
    this.y = y+mapSize;
    this.dir = LEFT;
    this.timer = 0;
    this.sprite = 1;
    
    this.hitbox = {x: this.x-45, y: this.y-90, w: 90, h: 90};
    
    this.delete = 0;
};
Metall.prototype.draw = function(){
    /**
    stroke(255, 0, 0);
    strokeWeight(15);
    noFill();
    rect(this.x+this.hitbox.x, this.y+this.hitbox.y, this.hitbox.w, this.hitbox.h);
    **/
    
    pushMatrix();
    translate(this.x, this.y);
    
    if(this.dir === LEFT){
        scale(-1, 1);
    }
    
    if(dist(Megaman.x, Megaman.y, this.x, this.y) < 500 || this.timer > 0){
        if(this.timer < 13){
            image(metall2, 0, 0);
        }
        else if(this.timer < 100){
            image(metall3, 0, 0);
        }
        else if(this.timer < 113){
            image(metall2, 0, 0);
        }
        else{
            image(metall1, 0, 0);
            if(Megaman.x < this.x){ this.dir = LEFT; }
            else{ this.dir = RIGHT; }
        }
        
        //Fires 3 bullets
        if(this.timer === 45){
            projectiles.push(new Projectile((this.dir===RIGHT)?this.x+45:this.x-45, this.y-25, new PVector((this.dir===RIGHT)?15:-15, 0), metbullet, 1));
            projectiles.push(new Projectile((this.dir===RIGHT)?this.x+45:this.x-45, this.y-25, new PVector((this.dir===RIGHT)?15*cos(35):-15*cos(35), -15*cos(35)), metbullet, 1));
            projectiles.push(new Projectile((this.dir===RIGHT)?this.x+45:this.x-45, this.y-25, new PVector((this.dir===RIGHT)?15*cos(35):-15*cos(35), 15*cos(35)), metbullet, 1));
        }
        
        this.timer ++;
    }
    else{
        image(metall1, 0, 0);
        this.timer = 240;
    }
    
    if(this.timer > 250){
        this.timer = 0;
    }
    
    popMatrix();
    this.hitbox = {x: this.x-45, y: this.y-90, w: 90, h: 90};
    
    for(var i = 0; i < projectiles.length; i ++){
        if(CollideWithHitbox(projectiles[i].x, projectiles[i].y, this.hitbox) && projectiles[i].bullet === bullet){
            if(this.timer > 13 && this.timer < 100){
                this.delete = true;
                projectiles[i].delete = true;
            }
            else{
                projectiles[i].broken = true;
            }
        }
    }
    
};

var Telly = function(x, y){
    this.x = x;
    this.y = y;
    this.timer = 0;
    this.lineAngle = round((180-atan2(this.y-Megaman.y, this.x-Megaman.x))*8/360)*45;
    
    this.hitbox = {x:0, y:0, w:0, h:0};
};
Telly.prototype.draw = function() {
    if(this.timer < 1)     { image(telly1, this.x, this.y); }
    else if(this.timer < 2){ image(telly2, this.x, this.y); }
    else if(this.timer < 3){ image(telly3, this.x, this.y); }
    else if(this.timer < 4){ image(telly4, this.x, this.y); }
    else if(this.timer < 5){ image(telly5, this.x, this.y); }
    else if(this.timer < 6){ image(telly6, this.x, this.y); }
        
    this.timer += 0.075;
    if(this.timer >= 6){
        this.timer = 0;
    }
    
    //Determines angle relative to Megaman
    if(frameCount % 20 < 1){
        this.lineAngle = round((180-atan2(this.y-Megaman.y, this.x-Megaman.x))*8/360)*45;
    
    }
    
    this.x += cos(this.lineAngle);
    this.y -= sin(this.lineAngle);
    
    this.hitbox = {x:this.x-40, y:this.y-40, w:80, h:80};
    
    for(var i = 0; i < projectiles.length; i ++){
        if(CollideWithHitbox(projectiles[i].x, projectiles[i].y, this.hitbox) && projectiles[i].bullet === bullet){
            this.delete = true;
            projectiles[i].delete = true;
        }
    }
};

/**
//var blockvars = ['█', '[', ']', '=', 'A', 'V', 'H'];
var MAP = [
    "A                    █",
    "H                    █",
    "H                    A",
    "V            ██      V",
    "█   ██           █   A",
    "A       []█        []H",
    "V               █    V",
    "[=]█                 █",
    "█             █[]█   █",
    "█                    A",
    "█                  ██H",
    "A                    H",
    "H             A█[]   V",
    "V             V  A   █",
    "██[==]████[=]██  V██[]"
];
**/

var MAP, BgMAP;

if(!testingzone){
MAP = [
    "╦                    █",
    "║                    █",
    "║                    ╦",
    "╩            ██      ╩",
    "█   ██   m       █  m╦",
    "╦       ╠╣█        ╠╣║",
    "╩m              █    ╩",
    "╠═╣█                 █",
    "█             █╠╣█   █",
    "█                    ╦",
    "█               t  ██║",
    "╦                    ║",
    "║             ╦█╠╣   ╩",
    "╩             ╩  ╦   █",
    "██╠══╣████╠═╣██  ╩██╠╣"
];
}
///*
else{
var MAP = [
    "                     ╦       ╦     ╦                                                                            ",
    "█╠═╣╠╣╠╣█╠══╣█╠╣█    ╩       ╩     ╩           █╠═╣█╠╣█╠══╣█╠══╣╠═╣█╠═╣█╠╣╠══╣█╠══╣█╠╣█╠══╣█  █╠══╣██╠╣█╠╣╠═╣█╠╣",
    "╦               ╠╣╠═╣█╠═╣█╠═══╣█╠╣╠═╣█╠═╣█╠═╣█╠╣                     ╦                     ╦  ╦                ╦",
    "╩               █                              █                     ╩                     ╩  ╩                ╩",
    "╦               ╦█╠╣╠═╣█╠╣██╠╣╠╣█╠═╣█╠═╣╠╣█╠══╣█  ╠╣█╠═╣╠╣█╠═╣╠╣███  ╦  █╠═╣█╠╣██╠══╣█╠╣╦  █  ╦   ╦█╠══╣█╠═╣█  ╦",
    "║               ╩        █     █                         █        ╦  ║                  ║  █╠╣╩   ╩         ╦  ╩",
    "╩               █        ╦     ╦                         ╦        ║  ║                  ╩         █         ║  █",
    "█               ╠═╣█╠═╣██╩╠═╣██╩  ╠═╣██╠═╣╠╣█╠══╣█╠═╣██  ╩╠╣█╠╣█╠╣╩  ╩        █╠═╣█╠═╣  █         ╦  █╠═╣█  ║  █",
    "╦                                                                             ╦      ╦  ╠╣██╠╣╠╣  ║      ╦  ╩  ╦",
    "╩                                                                             ╩      ╩  █      █  ╩      ╩  █  ║",
    "╠══╣█╠═╣╠╣╠═╣██╠═╣╠╣╠═╣█╠╣█╠═╣██╠══╣█  █╠═╣█╠╣█╠══╣█╠╣╠═══╣██╠══╣██╠═╣  ╠═╣█╠══╣╠╣█╦ ╦  ╠╣╠═╣█╠╣  █╠═╣█  █  ╦  ╩",
    "                                    █                                           █  ╩ ║                   █  ╩  █",
    "██╠╣╠╣█╠═╣█╦╠╣██╠╣█╦╠══╣██╠╣╠══╣╠╣█ █                                           ╦  ╦ ║                   ╦  ╦  ╦",
    "     █     ╩       ╩       █      ╦ ╠═╣█╠══╣█╠══╣██╠══╣█╠╣██╠╣█╠═╣╠═╣█╠╣█╠═╣█╠═╣╩  ║ ╩█╠═╣█╠══╣██╠══╣█╠╣█╩  ║  ║",
    "     ╦     ╦       ╦       ╦      ║       ╦      ╦         ╦        ╦        ╦     ║    ╦                █  ║  ╩",
];
}
//*/

var blockvars = ['█', '╠', '╣', '═', '╦', '╩', '║'];
var blockimgs = [fmBlock1[0], fmBlock2[0], fmBlock3[0], fmBlock4[0], fmBlock5[0], fmBlock6[0], fmBlock7[0]];
var blockimgs2 = [fmBlock1[1], fmBlock2[1], fmBlock3[1], fmBlock4[1], fmBlock5[1], fmBlock6[1], fmBlock7[1]];

if(!testingzone){
BgMAP = [
    "█                    █",
    "█                    █",
    "█                    █",
    "█            ██      █",
    "█   ██           █   █",
    "█       ███        ███",
    "█       ┰ ┰     █    █",
    "████ ∴ ∴│∴│     ┰    █",
    "█ ∴┰∴ ∴ │ │   ████   █",
    "█∴ │ ∴ ∴│∴│   ┰  ┰   █",
    "█ ∴│∴ ∴ │ │   │  │ ███",
    "█∴ │ ∴ ∴│∴│   │  │   █",
    "█ ∴│∴ ∴ │ │   ████   █",
    "█∴ │ ∴ ∴│∴│   █  █   █",
    "███████████████  █████"
];
}
///*
else{
var BgMAP = [
    "    ┰┰             ┰ ╦     ┰ ╦┰  ┰ ╦ ┰ ┰┰                          ┰    ┰┰          ┰┰     ┰            ┰┰    ┰┰",
    "█╠═╣╠╣╠╣█╠══╣█╠╣█  │ ╩     │ ╩│  │ ╩ │ ││      █╠═╣█╠╣█╠══╣█╠══╣╠═╣█╠═╣█╠╣╠══╣█╠══╣█╠╣█╠══╣█  █╠══╣██╠╣█╠╣╠═╣█╠╣",
    "╦               ╠╣╠═╣█╠═╣█╠═══╣█╠╣╠═╣█╠═╣█╠═╣█╠╣                     ╦                     ╦  ╦                ╦",
    "╩ ≡ ≡ ≡ ≡ ≡ ≡ ≡ █                              █                     ╩                     ╩  ╩                ╩",
    "╦  ≡ ≡ ≡ ≡ ≡ ≡ ≡╦█╠╣╠═╣█╠╣██╠╣╠╣█╠═╣█╠═╣╠╣█╠══╣█  ╠╣█╠═╣╠╣█╠═╣╠╣███  ╦  █╠═╣█╠╣██╠══╣█╠╣╦  █  ╦   ╦█╠══╣█╠═╣█  ╦",
    "║ ≡ ≡ ≡ ≡ ≡ ≡ ≡ ╩        █     █                         █     ┰  ╦  ║                  ║  █╠╣╩   ╩         ╦  ╩",
    "╩  ≡ ≡ ≡ ≡ ≡ ≡ ≡█        ╦     ╦ ≡                       ╦     │  ║  ║                  ╩         █         ║  █",
    "█ ≡ ≡ ≡ ≡ ≡ ≡ ≡ ╠═╣█╠═╣██╩╠═╣██╩≡ ╠═╣██╠═╣╠╣█╠══╣█╠═╣██  ╩╠╣█╠╣█╠╣╩  ╩        █╠═╣█╠═╣  █         ╦  █╠═╣█  ║  █",
    "╦  ≡ ≡ ≡ ≡ ≡ ≡ ≡                 ≡                                            ╦  ┰ ┰ ╦  ╠╣██╠╣╠╣  ║      ╦  ╩  ╦",
    "╩ ≡ ≡ ≡ ≡ ≡ ≡ ≡ ≡ ≡ ≡ ≡ ≡ ≡ ≡ ≡ ≡                                             ╩  │ │ ╩  █    ┰ █  ╩      ╩  █  ║",
    "╠══╣█╠═╣╠╣╠═╣██╠═╣╠╣╠═╣█╠╣█╠═╣██╠══╣█  █╠═╣█╠╣█╠══╣█╠╣╠═══╣██╠══╣██╠═╣  ╠═╣█╠══╣╠╣█╦ ╦  ╠╣╠═╣█╠╣  █╠═╣█  █  ╦  ╩",
    "                                    █                                           █  ╩ ║                   █  ╩  █",
    "██╠╣╠╣█╠═╣█╦╠╣██╠╣█╦╠══╣██╠╣╠══╣╠╣█ █                                           ╦  ╦ ║                   ╦  ╦  ╦",
    "   ┰ █     ╩ ┰     ╩       █     ┰╦ ╠═╣█╠══╣█╠══╣██╠══╣█╠╣██╠╣█╠═╣╠═╣█╠╣█╠═╣█╠═╣╩  ║ ╩█╠═╣█╠══╣██╠══╣█╠╣█╩  ║  ║",
    "   │ ╦     ╦ │     ╦       ╦     │║   ┰   ╦  ┰ ┰ ╦  ┰   ┰  ╦      ┰ ╦ ┰  ┰┰  ╦     ║  ┰ ╦  ┰ ╦┰      ┰   █  ║  ╩",
];
}
//*/

var bgvars = ['┰', '│', '∴'];
var bgimgs = [fmBgPoleTop, fmBgPole, fmBgCrystals];

// Blocks
var Block = function(x, y, w, h, t){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.t = t;
};
Block.prototype.draw = function(){
    imageMode(CORNER);
    
    if(this.w === 1 && this.h === 1){
        if(this.t < 33){
            image(blockimgs2[0], this.x, this.y, mapSize+1, 2*mapSize+1);
        }
        else{
            image(blockimgs[0], this.x, this.y, mapSize+1, 2*mapSize+1);
        }
    }
    else{
        if(this.w === 1){
            if(this.t < 33){
                image(blockimgs2[4], this.x, this.y, mapSize+1, 2*mapSize+1);
                for(var i = 1; i < this.h-1; i++){
                    image(blockimgs2[6], this.x, mapSize*i+this.y, mapSize+1, 2*mapSize+1);
                }
                image(blockimgs2[5], this.x, mapSize*(this.h-1)+this.y, mapSize+1, 2*mapSize+1);
            }
            else{
                image(blockimgs[4], this.x, this.y, mapSize+1, 2*mapSize+1);
                for(var i = 1; i < this.h-1; i++){
                    image(blockimgs[6], this.x, mapSize*i+this.y, mapSize+1, 2*mapSize+1);
                }
                image(blockimgs[5], this.x, mapSize*(this.h-1)+this.y, mapSize+1, 2*mapSize+1);
            }
        }
        if(this.h === 1){
            if(this.t < 33){
                image(blockimgs2[1], this.x, this.y, mapSize+1, 2*mapSize+1);
                for(var i = 1; i < this.w-1; i++){
                    image(blockimgs2[3], mapSize*i+this.x, this.y, mapSize+1, 2*mapSize+1);
                }
                image(blockimgs2[2], mapSize*(this.w-1)+this.x, this.y, mapSize+1, 2*mapSize+1);
            }
            else{
                image(blockimgs[1], this.x, this.y, mapSize+1, 2*mapSize+1);
                for(var i = 1; i < this.w-1; i++){
                    image(blockimgs[3], mapSize*i+this.x, this.y, mapSize+1, 2*mapSize+1);
                }
                image(blockimgs[2], mapSize*(this.w-1)+this.x, this.y, mapSize+1, 2*mapSize+1);
            }
        }
    }
    
    this.t ++;
    if(this.t >= 99){
        this.t = 0;
    }
    if(this.t < 0){
        this.t +=99;
    }
    
    imageMode(CENTER);
};
var Blocks = [];

// Background decals
var Bg = function(x, y, w, h, type){
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.type = type;
    //this.t = t;
};
Bg.prototype.draw = function(){
    imageMode(CORNER);
    
    if(this.type === 'pole'){
        image(fmBgPoleTop, this.x, this.y, mapSize+1, 2*mapSize+1);
        if(this.h > 1){
            for(var i = 1; i < this.h; i++){
                image(fmBgPole, this.x, mapSize*i+this.y, mapSize+1, 2*mapSize+1);
            }
        }
    }
    if(this.type === 'crystals'){
        image(fmBgCrystals, this.x, this.y, mapSize+1, 2*mapSize+1);
    }
    
    imageMode(CENTER);
};
/*var Bgs = [
    new Bg(3*mapSize, 8*mapSize, 1, 6, 'pole'), 
    new Bg(8*mapSize, 6*mapSize, 1, 8, 'pole'),  
    new Bg(10*mapSize, 6*mapSize, 1, 8, 'pole'),
    new Bg(14*mapSize, 9*mapSize, 1, 3, 'pole'),
    new Bg(17*mapSize, 9*mapSize, 1, 3, 'pole'),
    new Bg(16*mapSize, 7*mapSize, 1, 1, 'pole'),
    new Bg(4*mapSize, 13*mapSize, 1, 1, 'crystals'),
    new Bg(5*mapSize, 12*mapSize, 1, 1, 'crystals'),
    new Bg(6*mapSize, 11*mapSize, 1, 1, 'crystals'),
    new Bg(7*mapSize, 10*mapSize, 1, 1, 'crystals'),
];*/
var Bgs = [];

// Generates the displayed map
for(var y = 0; y < MAP.length; y ++){
    for(var x = 0; x < MAP[y].split('').length; x ++){
        if(MAP[y].split('')[x] === '█'){
            Blocks.push(new Block(x*mapSize, y*mapSize, 1, 1, 33*floor(random(0, 3))));
            for(var k = 0; k < blockvars.length; k++){
                // Timer based on previous block (x)
                if(x > 0 && MAP[y].split('')[x-1] === blockvars[k]){
                    Blocks[Blocks.length-1].t = Blocks[Blocks.length-2].t-33;
                }
                // Timer based on previous block (y)
                if(y > 0 && MAP[y-1].split('')[x] === blockvars[k]){
                    if(blockvars[k] === '█' || blockvars[k] === '╠' || blockvars[k] === '╣' || blockvars[k] === '═'){
                        for(var b = 0; b < Blocks.length; b++){
                            if(Blocks[b].y === (y-1)*mapSize && Blocks[b].x === x*mapSize){
                                Blocks[Blocks.length-1].t = Blocks[b].t-33;
                            }
                        }
                    }
                    else{
                        for(var s = y-1; s >= 0; s--){
                            if(MAP[s].split('')[x] === '╦'){
                                for(var b = 0; b < Blocks.length; b++){
                                    if(Blocks[b].y === s*mapSize && Blocks[b].x === x*mapSize){
                                        Blocks[Blocks.length-1].t = Blocks[b].t-33;
                                    }
                                }
                            s = -1;
                            }
                        }
                    }
                }
            }
        }
        if(MAP[y].split('')[x] === '╠'){
            for(var search = 0; search < MAP[y].split('').length-x; search++){
                if(MAP[y].split('')[x+search] === '╣'){
                    Blocks.push(new Block(x*mapSize, y*mapSize, search+1, 1, 33*floor(random(0, 3))));
                    for(var k = 0; k < blockvars.length; k++){
                        // Timer based on previous block (x)
                        if(x > 0 && MAP[y].split('')[x-1] === blockvars[k]){
                            Blocks[Blocks.length-1].t = Blocks[Blocks.length-2].t-33;
                        }
                        
                        // Timer based on previous block (y)
                        if(y > 0 && MAP[y-1].split('')[x] === blockvars[k]){
                            if(blockvars[k] === '█' || blockvars[k] === '╠' || blockvars[k] === '╣' || blockvars[k] === '═'){
                                for(var b = 0; b < Blocks.length; b++){
                                    if(Blocks[b].y === (y-1)*mapSize && Blocks[b].x === x*mapSize){
                                        Blocks[Blocks.length-1].t = Blocks[b].t-33;
                                    }
                                }
                            }
                            else{
                                for(var s = y-1; s >= 0; s--){
                                    if(MAP[s].split('')[x] === '╦'){
                                        for(var b = 0; b < Blocks.length; b++){
                                            if(Blocks[b].y === s*mapSize && Blocks[b].x === x*mapSize){
                                                Blocks[Blocks.length-1].t = Blocks[b].t-33;
                                            }
                                        }
                                    s = -1;
                                    }
                                }
                            }
                        }
                    }
                    search = 1000;
                }
            }
        }
        if(MAP[y].split('')[x] === '╦'){
            for(var search = 0; search < MAP.length-y; search++){
                if(MAP[y+search].split('')[x] === '╩'){
                    Blocks.push(new Block(x*mapSize, y*mapSize, 1, search+1, 33*floor(random(0, 3))));
                    for(var k = 0; k < blockvars.length; k++){
                        // Timer based on previous block (x)
                        if(x > 0 && MAP[y].split('')[x-1] === blockvars[k]){
                            Blocks[Blocks.length-1].t = Blocks[Blocks.length-2].t-33;
                        }
                        // Timer based on previous block (y)
                        if(y > 0 && MAP[y-1].split('')[x] === blockvars[k]){
                            if(blockvars[k] === '█' || blockvars[k] === '╠' || blockvars[k] === '╣' || blockvars[k] === '═'){
                                for(var b = 0; b < Blocks.length; b++){
                                    if(Blocks[b].y === (y-1)*mapSize && Blocks[b].x === x*mapSize){
                                        Blocks[Blocks.length-1].t = Blocks[b].t-33;
                                    }
                                }
                            }
                            else{
                                for(var s = y-1; s >= 0; s--){
                                    if(MAP[s].split('')[x] === '╦'){
                                        for(var b = 0; b < Blocks.length; b++){
                                            if(Blocks[b].y === s*mapSize && Blocks[b].x === x*mapSize){
                                                Blocks[Blocks.length-1].t = Blocks[b].t-33;
                                            }
                                        }
                                    s = -1;
                                    }
                                }
                            }
                        }
                    }
                    search = 1000;
                }
            }
        }
    }
}


// Generates the background tiles
for(var y = 0; y < BgMAP.length; y ++){
    for(var x = 0; x < BgMAP[y].split('').length; x ++){
        if(BgMAP[y].split('')[x] === '┰'){
            Bgs.push(new Bg(x*mapSize, y*mapSize, 1, 1, 'pole'));
            for(var search = 1; search < BgMAP.length-y; search++){
                for(var testblocks = 0; testblocks < blockvars.length; testblocks ++){
                    if(BgMAP[y+search].split('')[x] === blockvars[testblocks] || search === BgMAP.length){
                        Bgs[Bgs.length-1].h = search;
                        
                        search = 1000;
                        testblocks = 1000;
                    }
                }
            } 
        }
        if(BgMAP[y].split('')[x] === '∴'){
            Bgs.push(new Bg(x*mapSize, y*mapSize, 1, 1, 'crystals'));
        }
    }
}

//Spawns the Enemies (COULD UPDATE/COMBINE WITH ABOVE)
for(var y = 0; y < MAP.length; y ++){
    for(var x = 0; x < MAP[y].split('').length; x ++){
        if(MAP[y].split('')[x] === "m"){
            enemies.push(new Metall((x+0.5)*mapSize, y*mapSize));
            //println(enemies[enemies.length-1].y);
            MAP[y] = MAP[y].replace('m', 'h');
        }
        else if(MAP[y].split('')[x] === "t"){
            //println(enemies[enemies.length-1].y);
            //enemies.push(new Telly((x+0.5)*mapSize, (y+0.5)*mapSize));
            MAP[y] = MAP[y].replace('t', 'h'); 
        }
    }
}

// "Fixes" the map for collision (could also combine)
for(var y = 0; y < MAP.length; y ++){
    for(var x = 0; x < MAP[y].split('').length; x ++){
        for(var k = 1; k < blockvars.length; k ++){
            if(MAP[y].split('')[x] === blockvars[k]){
                MAP[y] = MAP[y].replace(blockvars[k], '█');
            }
        }
    }
}

var mapSize = 80;
var MapDraw = function(){
    noStroke();
    fill(0);
    imageMode(CORNER);

    //Background
    for(var i = 0; i < ceil(MAP.length/7); i ++){
        for(var j = 0; j < ceil(MAP[0].split('').length/7); j++){
            image(background1, j*560, i*560);
        }
    }
    
    if(!testingzone){
        
        //Shadows
        for(var y = 0; y < MAP.length-1; y ++){
            for(var x = 0; x < MAP[y].split('').length; x ++){
                if(MAP[y].split('')[x] === '█' && MAP[y+1].split('')[x] !== '█'){
                    image(fmBgShadow, x*mapSize, (y+1)*mapSize);
                }
            }
        }
        
        //Background decals
        for(var i = 0; i < Bgs.length; i++){
            Bgs[i].draw();
        }
        
        //Blocks
        for(var i = 0; i < Blocks.length; i ++){
            Blocks[i].draw();
        }
    }
    else{
        //Shadows
        //for(var y = constrain(floor(-cam.y/mapSize)-1, 0, MAP.length-18); y < constrain(floor(-cam.y/mapSize)-1, 0, MAP.length-18)+17; y++){
        for(var y = 0; y < MAP.length-1; y ++){
            //for(var x = 0; x < MAP[y].split('').length; x ++){
            for(var x = constrain(floor((Megaman.x-600)/mapSize)-32, 0, 999); x < constrain(floor((Megaman.x-600)/mapSize), 0, 999)+32; x ++){
                if(MAP[y].split('')[x] === '█' && MAP[y+1].split('')[x] !== '█'){
                    image(fmBgShadow, x*mapSize, (y+1)*mapSize);
                }
            }
        }
        
        //Background decals
        for(var i = 0; i < Bgs.length; i++){
            if(Bgs[i].x > Megaman.x-1350 && Bgs[i].x < Megaman.x +1350 && Bgs[i].y > -cam.y-350 && Bgs[i].y < -cam.y+1350){
                Bgs[i].draw();
            }
        }
        
        
        //Blocks
        for(var i = 0; i < Blocks.length; i ++){
            if(Blocks[i].x > Megaman.x-1350 && Blocks[i].x < Megaman.x +1350 && Blocks[i].y > -cam.y-350 && Blocks[i].y < -cam.y+1350){
                Blocks[i].draw();
            }
        }
    }
    
    imageMode(CENTER);
};

var Camera = function(){
    this.x = 0;
    this.y = 0;
};
Camera.prototype.draw = function(){
    this.x = -Megaman.x+600;
    this.y = -Megaman.y+600;
    
    this.x = constrain(this.x, -MAP[1].split('').length*mapSize+1200, 0);
    this.y = constrain(this.y, -MAP.length*mapSize+1200, 0);
    
    translate(this.x, this.y);
};
var cam = new Camera();


var projectiles = [];

var Projectile = function(x, y, vel, bullet, throughwalls){
    this.x = x;
    this.y = y;
    this.vel = vel;
    this.speed = sqrt(vel.x*vel.x+vel.y*vel.y);
    this.bullet = bullet;
    this.damage = 1;
    this.throughwalls = throughwalls;
    
    this.delete = 0;
    this.broken = 0;
};
Projectile.prototype.draw = function(){
    image(this.bullet, this.x, this.y);
    
    if(this.broken && this.speed < 9999){
        this.throughwalls = 1;
        if(this.vel.x < 0){
            this.vel = new PVector(20*cos(30), -20*sin(30));
        }
        else if(this.vel.x >= 0){
            this.vel = new PVector(-20*cos(30), -20*sin(30));
        }
        this.speed = 9999;
    }
    
    this.x += this.vel.x;
    this.y += this.vel.y;
    
    //Deletes projectiles offscreen
    if(this.x > 1220-cam.x || this.x < -20-cam.x || this.y > 1220-cam.y || this.y < -20-cam.y){
        this.delete = 1;
    }
    
    //Wall collision
    if(!this.throughwalls){
        this.collidex = round(this.x/mapSize);
        this.collidey = round(this.y/mapSize);
        
        for(var i = constrain(this.collidey-2, 0, MAP.length); i < this.collidey+2 && i < MAP.length; i ++){
            for(var j = constrain(this.collidex-2, 0, MAP[i].split('').length); j < this.collidex+2 && j < MAP[i].split('').length; j ++){
                if(MAP[i].split('')[j] === '█'){
                    //Left Wall
                    if(this.x > j*mapSize && this.x-20 < j*mapSize && this.y > i*mapSize && this.y < (i+1)*mapSize){
                        this.delete = 1;
                    }
                    
                    //Right Wall
                    if(this.x < (j+1)*mapSize && this.x+20 > (j+1)*mapSize && this.y > i*mapSize && this.y < (i+1)*mapSize){
                        this.delete = 1;
                    }
                }
            }
        }
    }
    
};


var mm = function(){
    this.health = 28;
    this.weaponNRG = 0;
    this.weapon = 0;
    
    this.x = 600;
    this.y = -300;
    this.state = 'warp';
    this.dir = RIGHT;
    this.shoot = false;
    this.collidefloor = false;
    
    this.yvel = 0;
    this.accel = 0;
    this.grav = 0.75;
    
    this.checkRun = 0;
    this.checkShoot = 0;
    this.checkJump = 0;
    
    this.jumping = false;
    this.fall = false;
    this.sliding = false;
    
    this.warpTimer = 0;
    this.startRunTimer = 0;
    this.runTimer = 0;
    this.jumpTimer = 0;
    this.hitTimer = 0;
    this.iFrames = 0;
    
    this.busterPos = new PVector(0, 0);
    this.shootTimer = 0;
    this.bulletCount = 0;
    
    this.slidetimer = 0;
    this.deathtimer = 0;
    
    this.hitbox = {
        x: 0,
        y: 0,
        w: 0,
        h: 0
    };
};

mm.prototype.checkPos = function(){
    if(this.state !== 'warp'){
        this.collide();
    }
    
    //Debug Position Reset
    /**
    if(this.x > 1280){
        this.x = -80;
    }
    
    if(this.x < -80){
        this.x = 1280;
    }
    
    if(this.y > 1280){
        this.y = -80;
    }
    **/
};

mm.prototype.resetTimers = function(){
    if(!keys[LEFT] && !keys[RIGHT]){
        this.checkRun = 0;
    }
    
    if(!this.shooting){
        this.checkShoot = 0;
        this.shootTimer = 0;
        this.bulletCount = 0;
    }
    
    if(!this.jumping){
        this.checkJump = 0;
    }
    
    if(!this.sliding && !(keys[DOWN] && keys[90])){
        this.checkSlide = 0;
    }
    
    this.warpTimer = 0;
    this.startRunTimer = 0;
    this.runTimer = 0;
    
};

mm.prototype.move = function(){
    if(this.state !== 'warp' && this.state !== 'dead'){
        if(this.collidefloor){
            if(this.state !== 'hit'){
                this.state = 'stand';
            }
            this.jumping = false;
            this.checkJump = 0;
            this.jumpTimer = 0;
            this.fall = false;
            this.yvel = 0;
        }
    }
    
    if(this.state !== 'warp' && this.state !== 'hit' && this.state !== 'dead'){
        
        if(keys[RIGHT] && !keys[LEFT]){
            this.dir = RIGHT;
        }
        if(keys[LEFT] && !keys[RIGHT]){
            this.dir = LEFT;
        }
        
        if(keys[LEFT] || keys[RIGHT]){
            if(this.collidefloor){
                this.checkRun ++;
                if(this.checkRun < 6 && (this.state === 'stand' || this.state === 'startrun')){
                    this.state = 'startrun';
                }
                else if(this.checkRun > 6){
                    this.state = 'run';
                }
            }
            else{
                if(keys[RIGHT]){
                    this.x += 6;
                }
                if(keys[LEFT]){
                    this.x -= 6;
                }
            }
        }
        else if(!this.jumping){
            this.state = 'stand';
        }
        
        if(!this.sliding){    
            if(keys[88]){
                this.shooting = true;
                this.checkShoot = 0;
                if(this.shootTimer%5 === 1 && this.bulletCount < 3){
                    projectiles.push(new Projectile((this.dir === RIGHT)?this.x-this.busterPos.x:this.x+this.busterPos.x, this.y-this.busterPos.y, (this.dir === RIGHT)?new PVector(15, 0) : new PVector(-15, 0), bullet));
                    this.bulletCount ++;
                }
            }
            else{
                this.checkShoot ++;
                if(this.checkShoot > 10){
                    this.shooting = false;
                }
            }
        }
        
        if(keys[90] && !this.fall && !keys[DOWN]){
            this.jumping = true;
            if(this.checkJump < 8){
                this.yvel = (this.jumpTimer < 8)?-20+this.jumpTimer:-10;
            }
            if(this.jumpTimer < 10){
                this.checkJump = 0;
            }
            this.jumpTimer ++;
        }
        else{
            this.fall = true;
            this.yvel += this.grav;
        }
        
        if(this.checkJump > 7){
            this.yvel += this.grav;
        }
        
        if(this.jumping){
            this.state = 'jump';
            this.checkJump ++;
        }
        
        if(this.checkSlide > 25){
            this.sliding = false;
            this.checkSlide ++;
        }
        else if(keys[DOWN] && keys[90] && this.collidefloor){
            this.sliding = true;
        }
        else if(!this.underBlock){
            this.sliding = false;
        }
        
        if(this.sliding){
            this.state = 'slide';
            this.checkSlide ++;
            
            if(this.dir === RIGHT){
                this.x += 12;
            }
            if(this.dir === LEFT){
                this.x -= 12;
            }
        }
    }
    
    if(this.state === 'stand'){
        this.yvel = 0;
    }
    
    if(this.state === 'jump' || this.state === 'hit'){
        if(this.yvel > 50){
            this.yvel = 50;
        }
        this.y += this.yvel;
    }
    
    if(this.state === 'hit'){
        //For downward acceleration
        if(!this.collideFloor){
            if(this.yvel < 0){
                this.yvel = 0;
            }
            this.yvel += this.grav;
        }
        
        
        if(this.dir === LEFT){
            this.x += 2;
        }
        if(this.dir === RIGHT){
            this.x -= 2;
        }
        
        if(this.hitTimer > 18){
            this.state = 'stand';
            this.hitTimer = 0;
        }
        
        if(this.hitTimer === 1){
            this.iFrames = 75;
        }
        
        this.hitTimer ++;
    }
    
    if(this.shooting){
        this.shootTimer ++;
        if(this.shootTimer > 40){
            this.shootTimer = 0;
            this.bulletCount = 0;
        }
    }
    
    if(this.health <= 0){
        this.state = 'dead';
    }
    
    if(this.iFrames > 0){
        this.iFrames --;
    }
    
    this.collidefloor = false;
    this.underBlock = 0;
};

mm.prototype.act = function(){
    switch(this.state){
        case 'warp':
            this.warpIn();
        break;
        case 'stand':
            this.stand();
            this.busterPos = new PVector(-120, 50);
        break;
        case 'startrun':
            this.startRun();
        break;
        case 'run':
            this.run();
            this.busterPos = new PVector(-100, 45);
        break;
        case 'jump':
            this.jump();
            this.busterPos = new PVector(-95, 85);
        break;
        case 'slide':
            this.slide();
        break;
        case 'hit':
            this.hit();
        break;
        case 'dead':
            this.die();
        break;
    }
};

mm.prototype.warpIn = function(){
    if(!testingzone && this.y < (MAP.length-1)*mapSize-20 || testingzone && this.y < 10*mapSize-20){
        if(frameCount % 2 === 0){
            this.y += 50;
        }
        image(warp1, this.x, this.y);
    }
    else{
        this.y = (MAP.length-1)*mapSize;
        if(testingzone){
            this.y = 10*mapSize;
        }
        this.warpTimer ++;
        
        if(this.warpTimer < 5){
            image(warp2, this.x, this.y);
        }
        else if(this.warpTimer < 12){
            image(warp3, this.x, this.y);
        }
        else if(this.warpTimer < 15){
            image(warp1, this.x, this.y);
        }
        else{
            this.state = 'stand';
        }
    }
    
    
    
};

mm.prototype.stand = function(){
    pushMatrix();
    translate(this.x, this.y);
    if(this.dir === LEFT){
        scale(-1, 1);
    }
    if(!this.shooting){
        if(frameCount % 500 > 10){
            image(stand1, 0, 0);
        }
        else{
            image(stand2, 0, 0);
        }
    }
    else{
        image(stand4, 0, 0);
    }
    popMatrix();
    
    this.resetTimers();
};

mm.prototype.startRun = function(){
    pushMatrix();
    translate(this.x, this.y);
    if(this.dir === LEFT){
        scale(-1, 1);
    }
    image(stand3, 0, 0);
    popMatrix();
    
    this.startRunTimer ++;
    
    if(this.startRunTimer > 2){
        this.state = 'run';
    }
    
    if(this.dir === RIGHT){
        this.x += 2;
    }
    else{
        this.x -= 2;
    }
};

mm.prototype.run = function(){
    pushMatrix();
    translate(this.x, this.y);
    if(this.dir === LEFT){
        scale(-1, 1);
    }
    if(!this.shooting){
        if(this.runTimer < 10){
            image(run1, 0, 0);
        }
        else if(this.runTimer < 20 || 30 < this.runTimer && this.runTimer < 40){
            image(run2, 0, 0);
        }
        else if(this.runTimer <= 30){
            image(run3, 0, 0);
        }
    }
    else{
        if(this.runTimer < 10){
            image(run4, 0, 0);
        }
        else if(this.runTimer < 20 || 30 < this.runTimer && this.runTimer < 40){
            image(run5, 0, 0);
        }
        else if(this.runTimer <= 30){
            image(run6, 0, 0);
        }
    }
    
    if(this.runTimer >= 39){
        this.runTimer = 0;
    }
    
    popMatrix();
    
    this.runTimer ++;
    
    
    if(this.dir === RIGHT){
        this.x += 6;
    }
    else{
        this.x -= 6;
    }
};

mm.prototype.jump = function(){
    pushMatrix();
    translate(this.x, this.y);
    if(this.dir === LEFT){
        scale(-1, 1);
    }
    if(!this.shooting){
        image(jump1, 0, 0);
    }
    else{
        image(jump2, 0, 0);
    }
    popMatrix();
    
};

mm.prototype.slide = function(){
    pushMatrix();
    translate(this.x, this.y);
    if(this.dir === LEFT){
        scale(-1, 1);
    }
    image(slide, 0, 0);
    popMatrix();
};

mm.prototype.hit = function(){
    pushMatrix();
    translate(this.x, this.y+25);
    if(this.dir === LEFT){
        scale(-1, 1);
    }
    image(hit, 0, 0);
    popMatrix();
};

mm.prototype.die = function(){
    noStroke();
    fill(pallet[2][1]);
    for(var i = 0; i < 8; i++){
        ellipse(this.x+this.deathtimer*cos(360/8 * i), this.y+this.hitbox.y/2+this.deathtimer*sin(360/8 * i), (cos(this.deathtimer)+1.5)*50, (cos(this.deathtimer)+1.5)*50);
    }
    
    this.deathtimer += 7;
    if(this.deathtimer > 1500){
        var state = 0;
        Program.restart();
        
        this.deathtimer = 0;
        this.y = -300;
        
        this.state = 'warp';
    }
};

mm.prototype.reset = function(){
        this.deathtimer = 0;
        this.health = 28;
        this.weaponNRG = 0;
        this.weapon = 0;
        
        this.x = 600;
        this.y = -300;
        
        this.state = 'warp';
};

mm.prototype.collide = function(){
    
    //Setup for Map Collision
    this.hitbox = {x: -28, y: -118, w: 55, h: 115};
    if(this.state === 'warp'){
        this.hitbox = {x:0, y: 0, w: 0, h: 0};
    }
    if(this.state === 'slide'){
        this.hitbox = {x: -28, y: -80, w: 55, h: 80};
    }
    
    this.collidefloor = false;
    this.jumping = true;
    this.fall = true;
    
    this.collidex = round(this.x/mapSize);
    this.collidey = round(this.y/mapSize);
    
    for(var i = constrain(this.collidey-2, 0, MAP.length); i < this.collidey+2 && i < MAP.length; i ++){
        for(var j = constrain(this.collidex-2, 0, MAP[i].split('').length); j < this.collidex+2 && j < MAP[i].split('').length; j ++){
            if(MAP[i].split('')[j] === '█'){
                
                //Ceiling
                if(this.x+this.hitbox.x+this.hitbox.w-7 > j*mapSize && this.x+this.hitbox.x+7 < (j+1)*mapSize && this.y+this.hitbox.y < (i+1)*mapSize & this.y+this.hitbox.y > (i+0.5)*mapSize+mapSize*1/4){
                    this.y = (i+1)*mapSize-this.hitbox.y;
                    this.yvel = 0;
                    this.accel = 0;
                }
                else if(this.x-28+115-7 > j*mapSize && this.x-21 < (j+1)*mapSize && this.y-118 < (i+1)*mapSize & this.y+this.hitbox.x > (i+0.5)*mapSize+mapSize*1/4 && this.state === 'slide'){
                    this.underBlock = true;
                }
                
                //Left Wall
                if(this.x+this.hitbox.x+this.hitbox.w > j*mapSize && this.x+this.hitbox.x+this.hitbox.w < (j+0.5)*mapSize && this.y > i*mapSize && this.y+this.hitbox.y < (i+1)*mapSize){
                    this.x = j*mapSize-this.hitbox.x-this.hitbox.w;
                }
                
                //Right Wall
                if(this.x+this.hitbox.x < (j+1)*mapSize && this.x+this.hitbox.x > (j+0.5)*mapSize && this.y > i*mapSize && this.y+this.hitbox.y < (i+1)*mapSize){
                    this.x = (j+1)*mapSize-this.hitbox.x;
                }
                
                //Floor
                if(this.x+this.hitbox.x+this.hitbox.w > j*mapSize && this.x+this.hitbox.x < (j+1)*mapSize && ((this.y >= i*mapSize && this.y < (i+0.5)*mapSize) || (this.y+this.yvel >= i*mapSize && this.y+this.yvel < (i+1)*mapSize)) ){
                    this.y = i*mapSize;
                    this.collidefloor = true;
                    this.jumping = false;
                    this.fall = false;
                }
                
            }
            
        }
    }
    
    //Old laggy collision lol
    /**
    //Map Collision
    for(var i = 0; i < MAP.length; i ++){
        for(var j = 0; j < MAP[i].split('').length; j ++){
            for(var k = 0; k < blockvars.length; k++){
                if(MAP[i].split('')[j] === blockvars[k]){
                    
                    //Ceiling
                    if(this.x+this.hitbox.x+this.hitbox.w-7 > j*mapSize && this.x+this.hitbox.x+7 < (j+1)*mapSize && this.y+this.hitbox.y < (i+1)*mapSize & this.y+this.hitbox.y > (i+0.5)*mapSize+mapSize*1/4){
                        this.y = (i+1)*mapSize-this.hitbox.y;
                        this.yvel = 0;
                        this.accel = 0;
                    }
                    else if(this.x-28+115-7 > j*mapSize && this.x-21 < (j+1)*mapSize && this.y-118 < (i+1)*mapSize & this.y+this.hitbox.x > (i+0.5)*mapSize+mapSize*1/4 && this.state === 'slide'){
                        this.underBlock = true;
                    }
                    
                    //Left Wall
                    if(this.x+this.hitbox.x+this.hitbox.w > j*mapSize && this.x+this.hitbox.x+this.hitbox.w < (j+0.5)*mapSize && this.y > i*mapSize && this.y+this.hitbox.y < (i+1)*mapSize){
                        this.x = j*mapSize-this.hitbox.x-this.hitbox.w;
                    }
                    
                    //Right Wall
                    if(this.x+this.hitbox.x < (j+1)*mapSize && this.x+this.hitbox.x > (j+0.5)*mapSize && this.y > i*mapSize && this.y+this.hitbox.y < (i+1)*mapSize){
                        this.x = (j+1)*mapSize-this.hitbox.x;
                    }
                    
                    //Floor
                    if(this.x+this.hitbox.x+this.hitbox.w > j*mapSize && this.x+this.hitbox.x < (j+1)*mapSize && ((this.y >= i*mapSize && this.y < (i+0.5)*mapSize) || (this.y+this.yvel >= i*mapSize && this.y+this.yvel < (i+1)*mapSize)) ){
                        this.y = i*mapSize;
                        this.collidefloor = true;
                        this.jumping = false;
                        this.fall = false;
                    }
                    
                }
            }
        }
    }
    **/
    
    //Hitbox Reset
    switch(this.state){
        case 'stand':
            this.hitbox = {x: this.x-18, y: this.y-118, w: 55, h: 115};
            if(this.dir === LEFT){
                this.hitbox = {x: this.x-38, y: this.y-118, w: 55, h: 115};
            }
        break;
        case 'run':
            this.hitbox = {x: this.x-18, y: this.y-118, w: 55, h: 115};
            if(this.dir === LEFT){
                this.hitbox = {x: this.x-38, y: this.y-118, w: 55, h: 115};
            }
        break;
        case 'jump':
            this.hitbox = {x: this.x-28, y: this.y-148, w: 55, h: 115};
            if(this.dir === LEFT){
                this.hitbox = {x: this.x-28, y: this.y-148, w: 55, h: 115};
            }
        break;
        case 'slide':
            //this.hitbox = {x: -23, y: -93, w: 110, h: 100};
            this.hitbox = {x: this.x-23, y: this.y-93, w: 55, h: 100};
            if(this.dir === LEFT){
                this.hitbox = {x: this.x-32, y: this.y-93, w: 55, h: 100};
            }
        break;
        case 'warp':
            this.hitbox = {x:0, y: 0, W: 0, h: 0};
        break;
        
    }
    
    if(!this.iFrames){ //Checks for invincibility
        //Projectile Collision
        for(var i = 0; i < projectiles.length; i ++){
            if(!projectiles[i].broken && CollideWithHitbox(projectiles[i].x, projectiles[i].y, this.hitbox)){
                this.health -= projectiles[i].damage;
                projectiles.splice(i, 1);
                this.state = 'hit';
            }
        }
        
        //Enemy Collision
        for(var i = 0; i < enemies.length; i ++){
            if(CollideHitboxWithHitbox(this.hitbox, enemies[i].hitbox)){
                this.health -= 1;
                this.state = 'hit';
                if(enemies[i].x > this.x){
                    this.dir = RIGHT;
                }
                else{
                    this.dir = LEFT;
                }
            }
        }
    }
    //Box
    /**
    noFill();
    strokeWeight(10);
    stroke(255, 0, 0);
    rect(this.x+this.hitbox.x, this.y+this.hitbox.y, this.hitbox.w, this.hitbox.h);
    **/
    
};

mm.prototype.bars = function(){
    //Health Bar
    noStroke();
    fill(0);
    rect(140, 140, 50, 310);
    
    for(var i = 0; i < this.health; i ++){
        fill(255, 248, 175);
        rect(145, 438-11*i, 40, 8);
        
        fill(255, 255, 235);
        rect(160, 439-11*i, 10, 6);
    }
    
    //Weapon Bar
    if(this.weapon){
        noStroke();
        fill(0);
        rect(90, 140, 50, 310);
        
        for(var i = 0; i < this.health; i ++){
            fill(255, 248, 175);
            rect(95, 438-11*i, 40, 8);
            
            fill(255, 255, 235);
            rect(110, 439-11*i, 10, 6);
        }
    }
};

var Megaman = new mm();

if(!loadPixels){Program.restart();}

var state = 0;
draw = function(){
    pushMatrix();
    scale(0.5);
    
    mousePos = new PVector(mouseX, mouseY);
    if(mobile && press){
        mouseToKeys();
    }
    
    background(255);
    
    cam.draw();
    MapDraw();
    
    if(state === 1){
        
        Megaman.checkPos();
        
        Megaman.act();
        
        Megaman.move();
        
        
        for(var i = 0; i < enemies.length; i ++){
            enemies[i].draw();
            if(enemies[i].delete){
                enemies.splice(i, 1);
            }
        }
        
        for(var i = 0; i < projectiles.length; i ++){
            projectiles[i].draw();
            
            if(projectiles[i].delete){
                projectiles.splice(i, 1);
                i --;
            }
        }
    }
    else{
        Megaman.y = -600;
        textAlign(CENTER);
        fill(0);
        textFont(createFont('IMPACT'), 100);
        if(frameCount%30 < 15 && frameCount < 150){
            text('READY', 600, 600);
        }
        if(frameCount > 250){
            state = 1;
        }
    }
    
    press = false;
    popMatrix();
    
    
    // On-screen items that don't move
    pushMatrix();
    scale(0.5);
    if(state === 1){
        Megaman.bars();
    }
    popMatrix();
};


