/*
Welcome to Program Vote Data!
This program collects data from internal KA scratchpads to make graphs of program votes since the first public program, in November 2012.
This program answers the question: "Are programs getting less and less votes?" The answer is that in general yes, they are, but there are also important trends in votes in months. For example, with a few exceptions, programs released in April or May usually get the most votes.
This program also collects data on which users have the most programs in the top 5 of the month each month. Pamela has the most of these programs.

IMPORTANT: if Oh Noes says a for loop is taking too long to run, restart the program. If that doesn't fix it, try to run this in Chrome for best performance.
*/






var graph = 1;
var LEN = 8.6;
var programData = [[[6147, 'image(image; x; y; width*; height*) | ProcessingJS', 'November 2012', 'John (Khan Team)'], [1979, '3D Minecraft Tunnel', 'December 2012', 'John (Khan Team)'], [772, 'editable Minecraft', 'January 2013', 'Brian French'], [1996, 'Magimyne (With Start Menu)', 'February 2013', 'timmydj13™'], [11800, 'doodle jump', 'March 2013', 'nordituck'], [9529, 'Minecraft', 'April 2013', 'Bennimus'], [1150, 'Art Maker 3.1', 'May 2013', 'Timothy Smith'], [2860, 'sphere', 'June 2013', 'Brian French'], [568, 'Button Generator', 'July 2013', 'Bob Lyon'], [1773, 'ImagiNation DEV', 'August 2013', 'Ben F'], [9855, 'Mini Putt', 'September 2013', 'Matt'], [4511, 'Variable Expressions', 'October 2013', 'pamela ❤'], [3385, "Project: What's for Dinner?", 'November 2013', 'pamela ❤'], [1686, 'Project: Greeting Card', 'December 2013', 'pamela ❤'], [3383, 'Flappy Bird ', 'January 2014', 'Kevin23'], [8028, 'Cut The Rope Pre Release ✄----', 'February 2014', 'Snippet Studio'], [1758, 'Geometry Dash', 'March 2014', 'Kevin23'], [3705, 'Zombie Invasion (Friends Helped Me The #1 Propent And Enstine) Improved', 'April 2014', 'Ethan #29 Canvas Size Proponent (2048 Champions)'], [8377, 'Duck Life', 'May 2014', 'Kevin23'], [4159, 'FIFA World Cup Game', 'June 2014', 'вenjaмιn'], [1714, 'A Game', 'July 2014', 'Alwinfy'], [1019, '3D CHUBBY CAT!!', 'August 2014', 'Becky'], [690, 'Asteroid Dodger (With Sound!)', 'September 2014', 'jainm'], [5973, 'The Legend of Zelda', 'October 2014', 'Shivashriganesh Mahato'], [2236, 'Funny... ha ha ha!', 'November 2014', 'Zachary'], [5173, 'i saw her standing there.', 'December 2014', 'Paxixx'], [3607, 'Cubix 2!', 'January 2015', 'Paxixx'], [3084, 'MINI STIX', 'February 2015', 'Ben Rowan'], [2686, 'Crate Ninja', 'March 2015', 'Infiltration'], [1833, 'Mr. Jump', 'April 2015', 'Dragon Slayer'], [3240, 'Escape Plan (New Version!)', 'May 2015', 'Jacob'], [1116, "Speedy's Quest (Finally OUT!)", 'June 2015', '☣-EPIC-DAN-☣'], [807, 'Endless Rider', 'July 2015', 'Phil Fulks'], [1524, "Five Nights at Freddy's | GAME | Gold", 'August 2015', 'Shivashriganesh Mahato'], [1090, 'Star Wars: The Game!', 'September 2015', 'Bryce'], [751, 'Pop the Lock!', 'October 2015', '- Negative Kelvin -'], [2366, 'every time this is voted up i lose an iq point', 'November 2015', 'TemporalFuzz'], [996, 'Agar.io Singleplayer', 'December 2015', 'JakeSteinebronn'], [1436, 'THE CURRENT', 'January 2016', 'ISAAC EMERALD'], [1258, 'Zombie Arena 2', 'February 2016', 'Tegoon'], [2338, 'Super Mario Bros.', 'March 2016', 'Pranav Patil (pranavpatil.com)'], [1635, 'Aurora [Official Version]', 'April 2016', 'Tegoon'], [3412, 'Terra Magma', 'May 2016', 'Matthias (Soli Deo gloria)'], [1110, 'VOLCANO RUN! (my first game)', 'June 2016', 'Lєgσlαs Grєєnlєαf'], [342, 'The Factory', 'July 2016', 'Produk'], [694, 'THE PAMELA MOVIE', 'August 2016', 'Lєgσlαs Grєєnlєαf'], [513, 'The little soldier!', 'September 2016', 'Josiah The Calculus Way'], [357, 'In the Night | Khantober', 'October 2016', 'PotatOS'], [924, 'FLY BIRD', 'November 2016', 'ISAAC EMERALD'], [963, 'Frost: A Winter Adventure', 'December 2016', 'Chester Banks'], [975, 'Platformer with Level Maker!', 'January 2017', 'ScusX'], [3023, 'KhanéMon', 'February 2017', 'Bransford C.'], [1007, 'Go Far', 'March 2017', 'DO NOT COMMENT ON ANY OF MY PROGRAMS!!!!!!!!!! ◄BLITZ►'], [831, 'Samurai Game', 'April 2017', 'LNY'], [820, 'Riddle School - By Python', 'May 2017', 'Ᵽython'], [429, 'Legend of the Last Ninja', 'June 2017', 'Chester Banks'], [392, 'Beet Drop', 'July 2017', 'Weather'], [267, 'A Blank Canvas', 'August 2017', 'Kruxe'], [437, 'Adventure in Dreamland', 'September 2017', 'Ᵽython'], [307, 'Magical Midnight', 'October 2017', 'Lєgσlαs Grєєnlєαf'], [860, "Five Nights at Winston's 2 [OFFICIAL GAME]", 'November 2017', 'Jack S. Gilbert'], [808, 'THE EMOJI GAME', 'December 2017', 'ISAAC EMERALD'], [430, 'NIGHTMARE [DEMO]', 'January 2018', 'Lin Gh.'], [499, 'Hautsa: Escape From the Master', 'February 2018', 'Green Ghost'], [426, 'CONTAMINATION BREACH IV', 'March 2018', 'Tazal'], [778, 'Ballz', 'April 2018', 'Green Ghost'], [612, 'Tank Attack --- XSX Collab', 'May 2018', 'Ӿɛהּσהּ'], [490, 'EON ATTACK -By Tegs & Legos', 'June 2018', 'Lєgσlαs Grєєnlєαf'], [314, 'Snake 2', 'July 2018', 'Green Ghost'], [266, 'Galactic Defender', 'August 2018', 'E4E6'], [295, 'Interactive Bongo Cat', 'September 2018', 'CodeEnthusiast'], [619, 'Relativity', 'October 2018', 'Green Ghost'], [360, 'Color Arena [Official Release]', 'November 2018', 'Plourde27'], [606, 'Chromatic Quadrilaterals', 'December 2018', 'Green Ghost'], [331, 'Tales of the Avatars - Leafers', 'January 2019', 'Green Ghost'], [322, 'Plants VS Zombies V2', 'February 2019', 'Arrowhead Co.'], [213, 'The Hobbit: An Unexpected Journey [Collab with Green Ghost]', 'March 2019', 'Kephas Wallace'], [822, 'Falling Ballz', 'April 2019', 'Arrowhead Co.'], [1514, 'HELIX JUMP! OFFICIAL RELEASE', 'May 2019', 'Arrowhead Co.'], [221, 'FlashBender 3D', 'June 2019', 'Arrowhead Co.']], [[4951, 'Intro to Coloring', 'November 2012', 'Jessica Liu'], [1661, 'Minecraft World', 'December 2012', 'John (Khan Team)'], [278, 'Guess the coin', 'January 2013', 'Peter Collingridge'], [1563, 'Puzzle-Game Challenge', 'February 2013', 'Sal Khan'], [1258, 'Skrealm (new level editor)', 'March 2013', 'nordituck'], [4720, 'Infinity Hall', 'April 2013', 'Ben F'], [720, 'Super Mario Bros. 3: The Game', 'May 2013', 'JstuffJr'], [567, 'Dodge!', 'June 2013', 'diagram1111'], [313, 'Be Safe Around Trains (DWTD)', 'July 2013', 'nordituck'], [462, 'Planning with pseudo-code', 'August 2013', 'pamela ❤'], [2544, 'Challenge: H for Hopper', 'September 2013', 'pamela ❤'], [1667, 'Functions', 'October 2013', 'pamela ❤'], [2569, 'Transcolors – Version 2.5.0 by DY', 'November 2013', 'DY (darryl-yeo.com)'], [1517, 'doodle jump star wars', 'December 2013', 'dean bristow'], [1450, 'Snake Game - Infinity [improved]', 'January 2014', 'Rishabh_Ranjan'], [7012, 'Interactive iPhone 5c (New Sound!)', 'February 2014', 'QuantumParticle'], [1161, 'Spin-off of "Your Joke Book"', 'March 2014', '♥Mahayla Rose♥'], [2639, 'HuskyCraft v0.1.1-INDEV', 'April 2014', 'Loki the Fox'], [7320, 'Lava: The Impossible Game. By Swax97', 'May 2014', '◄▓▒░Swax97░▒▓►'], [2154, 'Pointless Button 1.0', 'June 2014', 'я̿€̿ρ̿Ł̿ɪ̿т̿Ǻ̿ƶ̿'], [1217, 'Khan Academy!!', 'July 2014', 'Ben Rowan'], [821, 'Minecraft - Backup', 'August 2014', 'Bennimus'], [518, 'Doge', 'September 2014', 'Ben Eater'], [1038, 'Building Escape V2.4 -- Added sound!', 'October 2014', 'Max \u202ecileP\u202c'], [1395, 'Cubix!', 'November 2014', 'Paxixx'], [3128, 'Planetoid', 'December 2014', 'Matt'], [3094, "It's a Big World", 'January 2015', 'Paxixx'], [1518, 'Tunneled', 'February 2015', 'Infiltration'], [1745, 'STREET RACING 2.0', 'March 2015', 'Ben Rowan'], [1788, 'Front Line - v8.0.04 DELTA', 'April 2015', 'GoldenApple황금사과'], [3181, 'Doodle Dodge!', 'May 2015', 'Bryce'], [740, 'DIMENSION-2 "The Game"', 'June 2015', 'ISAAC EMERALD'], [750, '"We\'re In A Comic!" – An Animated Story', 'July 2015', 'DY (darryl-yeo.com)'], [535, 'Avatar-In-A-Box', 'August 2015', 'DY (darryl-yeo.com)'], [948, 'Brick by Brick', 'September 2015', 'Chris X.'], [508, 'Scoop It [Khantober]', 'October 2015', 'Chester Banks'], [814, 'MUTEX WARS', 'November 2015', 'Ben Rowan'], [669, 'Project FishTank: GAME', 'December 2015', 'Tegoon'], [1387, 'Exit Path', 'January 2016', 'Lionofgd (#1 τ Proponent)'], [1203, 'Khan Space Program', 'February 2016', 'BoschCode'], [1293, 'Personality Test: Which KA character are you most like?', 'March 2016', 'Quantum'], [1144, 'Steamed Vegetables II: The Forks Awakens', 'April 2016', 'Bransford C.'], [1744, "The Adventurer's Jetpack", 'May 2016', 'Bransford C.'], [654, 'Zombie TD (swapped down file)', 'June 2016', 'Tegoon'], [328, 'Kangaroo', 'July 2016', 'Hope'], [621, "Sniper's Nest 2: Black Rain", 'August 2016', 'ℝ𝕒𝕕𝕚𝕠𝕒𝕔𝕥𝕚𝕧𝕖'], [475, 'Exit Path 2 Part 1', 'September 2016', 'Lionofgd (#1 τ Proponent)'], [297, 'Diep.io', 'October 2016', 'AlexT'], [699, 'Slither.io(Complete!!!!)', 'November 2016', 'FadingPixel'], [527, 'Monument Food 1.0.9_A!', 'December 2016', 'тнe 1# planeт proponenт / keplerteddy'], [564, 'PRISON ESCAPE; A Platformer Game', 'January 2017', 'FadingPixel'], [616, 'YouTuber Life 2! (UPDATE)', 'February 2017', 'FunkyChicken'], [618, 'ESCAPE', 'March 2017', 'Tanyut Sharma'], [550, 'Greyscale World 2: Into Light', 'April 2017', 'ScusX'], [680, 'Portal (Finally Here!!!)', 'May 2017', 'questinmcquilkin'], [414, 'Lakeside Cottage', 'June 2017', 'Lєgσlαs Grєєnlєαf'], [293, 'The Janitor of Glinar TeK', 'July 2017', 'Peter Collingridge'], [203, 'Pac-Man Fall', 'August 2017', 'Chester Banks'], [302, 'WinstonJump 2', 'September 2017', 'Enigma'], [286, 'Ghast Attack!', 'October 2017', 'тнe 1# planeт proponenт / keplerteddy'], [262, 'The Game of Nim', 'November 2017', 'Green Ghost'], [644, 'Life Choices[GAME]', 'December 2017', 'FunkyChicken'], [406, 'Winston Kart 10 [2018 RELEASE]', 'January 2018', 'Porter'], [447, 'NERDS NIGHTMARES', 'February 2018', 'ISAAC EMERALD'], [343, 'DAYLIGHT', 'March 2018', 'PotatOS'], [607, 'Kingdom Defense', 'April 2018', 'Green Ghost'], [375, 'Plants VS Zombies V2', 'May 2018', 'Mo David'], [439, 'Aurora', 'June 2018', 'Tegoon'], [249, 'new Program() [GAME]', 'July 2018', 'Jentacular Gent'], [166, 'The World Of Kapros', 'August 2018', 'Ᵽython'], [289, 'Kingdom Rush', 'September 2018', 'Ӿɛהּσהּ'], [422, 'Apocalypse Simulator', 'October 2018', 'ScusX'], [308, 'Amazon Box Run - Platformer Game', 'November 2018', 'SpiderGames'], [496, 'The Man in the Green Jacket', 'December 2018', 'ѕнєяℓσ¢к нσℓмєѕ'], [295, 'Lines', 'January 2019', 'Green Ghost'], [155, 'Glass ball', 'February 2019', 'Tazal'], [159, 'Wave Simulation', 'March 2019', 'Arrowhead Co.'], [577, 'LAYERZ', 'April 2019', 'Kruxe'], [1390, 'The Secret World', 'May 2019', 'Green Ghost'], [138, 'Quantum - Beta Version', 'June 2019', 'Arrowhead Co.']], [[4802, 'Intro to Variables', 'November 2012', 'Jessica Liu'], [933, 'Triangle Drawing Tool', 'December 2012', 'DillingerLee'], [222, 'Magimyne', 'January 2013', 'timmydj13™'], [915, 'Fonts', 'February 2013', 'Susan Pevensie (Icewind)'], [728, 'Find the Way! A CS Puzzle Game', 'March 2013', '♦Patrick Z.♦'], [614, 'Transcolors – Version 1.7.2 by DY', 'April 2013', 'DY (darryl-yeo.com)'], [396, 'The Grid', 'May 2013', 'Ben F'], [528, 'Squid Reef(18 levels)', 'June 2013', 'Function 97'], [171, 'Fire! Fire! (Now With Wind)', 'July 2013', 'Timothy Smith'], [363, 'keyPressed() | ProcessingJS', 'August 2013', 'pamela ❤'], [1549, 'Challenge: Mickey Mouse Ears', 'September 2013', 'pamela ❤'], [1191, 'Function Parameters', 'October 2013', 'pamela ❤'], [1751, 'Avatar Heroes v1.5', 'November 2013', 'ExoMaster'], [945, 'Art Maker Pro', 'December 2013', 'Timothy Smith'], [895, 'Seasons-The Game', 'January 2014', 'Paxixx'], [4856, "Flappy Bird! I guess it's back? Fixed.", 'February 2014', 'Kazza++'], [950, 'BABY WINSTON SURVIVAL CAMP!!!!', 'March 2014', 'LILLY KOPP'], [2109, 'The worlds hardest game. By Swax97', 'April 2014', '◄▓▒░Swax97░▒▓►'], [6564, 'Mario V.2', 'May 2014', 'ℝ𝕒𝕕𝕚𝕠𝕒𝕔𝕥𝕚𝕧𝕖'], [1840, 'Why NOT to be a fly!', 'June 2014', 'Estelle'], [1135, 'New Program', 'July 2014', '◄▓▒░Swax97░▒▓►'], [750, 'SURVIVORS v2.3', 'August 2014', '💖🐲🐉Damien McNeff🐉🐲(Imagination Incorperation)(BURNING WITH DETERMINATION)💖'], [516, 'Maze Runner', 'September 2014', 'Asdfire'], [677, 'Khan RPG v0.4', 'October 2014', 'jdsutton'], [839, "50 things you don't need to know", 'November 2014', 'Loyαlty'], [2901, 'Planes', 'December 2014', 'Michael Da Boss '], [1914, 'Shooting Stars!', 'January 2015', 'Jacob'], [1505, 'SAVE GOTHAM !! ', 'February 2015', 'KimKiim'], [1641, 'Paper!', 'March 2015', 'Elite Prøgramming'], [1334, 'Khadoom', 'April 2015', 'Phil Fulks'], [1978, 'Backyard Defense 2 RENOVATION', 'May 2015', 'Bl12Rd'], [624, 'Temple Traveler', 'June 2015', 'Laveth the Wolf'], [556, 'Must... have... more... CHEEEEEESE!!!!!', 'July 2015', 'Craig Martin'], [473, 'Homework 101 for Dummies', 'August 2015', '☣The Reckoning☣(OFFLINE)'], [779, 'MINI GAMES', 'September 2015', 'ISAAC EMERALD'], [494, 'Pacman', 'October 2015', 'Infiltration'], [778, 'Doodle Dodge 2: Doodle-Ups!', 'November 2015', 'Bryce'], [577, 'Game About Squares', 'December 2015', 'Matthias (Soli Deo gloria)'], [988, 'Interactive bb-8 now with clean code', 'January 2016', 'av.spark'], [821, '3D Animations!', 'February 2016', '𝒞𝒶𝒾 - IɴɴovSᴛᴜᴅɪo - T#1HP ⬣ (Inac\u202dtive)\u202c'], [1250, 'Simulation 2', 'March 2016', 'DigitalDragon'], [975, 'Frontier Offensive', 'April 2016', 'Tegoon'], [1257, 'Ice and Fire: Official Version', 'May 2016', 'Tegoon'], [587, 'Acid Escape', 'June 2016', 'Produk'], [325, 'Snakes Tower Defense', 'July 2016', 'πceratops'], [543, 'A New Type Of Button', 'August 2016', 'Matthias (Soli Deo gloria)'], [442, 'The Quest For The Mario Bros DEMO', 'September 2016', 'ℝ𝕒𝕕𝕚𝕠𝕒𝕔𝕥𝕚𝕧𝕖'], [296, 'Gumball.io menu for Enigma', 'October 2016', 'Lєgσlαs Grєєnlєαf'], [525, 'Youtuber Life(Saving added!)', 'November 2016', 'FunkyChicken'], [513, 'Fling – Sneak Peek', 'December 2016', 'TheBlueCoder'], [435, 'Switch [Official Release]', 'January 2017', '😲 Coded Genius 🙄'], [548, 'Beach Defense', 'February 2017', 'Tanyut Sharma'], [563, 'INK', 'March 2017', 'Tazal'], [522, 'Monsters University', 'April 2017', 'Chester Banks'], [529, 'Tortilla', 'May 2017', 'avmswimmer'], [340, 'NERVE', 'June 2017', 'Kruxe'], [288, 'Echo', 'July 2017', 'Bennimus'], [203, 'Morning Fishing - My Entry', 'August 2017', 'Chester Banks'], [298, 'Grappling Gun [NEW LEVEL]', 'September 2017', 'Max \u202ecileP\u202c'], [278, 'Enspiralled (Khantober 2017)', 'October 2017', '◄▓▒░Swax97░▒▓►'], [260, 'Graphic 25', 'November 2017', 'DigitalDragon'], [294, 'Khan Space Program Re-mastered', 'December 2017', 'BoschCode'], [255, 'The Program That Never Ends', 'January 2018', 'pamela ❤'], [379, 'Spiral', 'February 2018', 'ISAAC EMERALD'], [308, 'Unicorn Mania', 'March 2018', 'ISAAC EMERALD'], [603, 'Tappy Shots [UPDATED!]', 'April 2018', 'Mike'], [308, 'Eyes Cube', 'May 2018', 'Chester Banks'], [224, 'Wisp', 'June 2018', 'Green Ghost'], [138, 'Galactic Glimpse', 'July 2018', 'Josiah The Calculus Way'], [152, 'Colorama! Official Release.', 'August 2018', 'Mo David'], [249, "Don't touch the RED 2", 'September 2018', 'ISAAC EMERALD'], [384, "Cubie's Little Adventure", 'October 2018', 'Bransford C.'], [267, 'SLAB', 'November 2018', 'Green Ghost'], [240, 'LANDER - [By Python]', 'December 2018', 'Ᵽython'], [229, 'Contamination Breach V', 'January 2019', 'Tazal'], [137, 'Under The Moonlight | Graphic', 'February 2019', 'Lin Gh. (Candlelight)'], [146, 'Beatz [GRAPHIC]', 'March 2019', 'Arrowhead Co.'], [328, 'Chess', 'April 2019', 'Josiah The Calculus Way'], [508, 'Knife Hit [GLITCHES FIXED]', 'May 2019', 'Arrowhead Co.'], [115, 'One Draw', 'June 2019', 'ScusX']], [[4721, 'Intro to Animation', 'November 2012', 'Jessica Liu'], [773, 'Khan Soccer 14 V0.7.3', 'December 2012', 'Brandon Grinnan'], [150, 'Angry Paddled Birds', 'January 2013', 'Bob Lyon'], [240, 'Images 5.2', 'February 2013', 'Bob Lyon'], [474, 'Falling Pixel (Updated!)', 'March 2013', 'JstuffJr'], [550, 'Lego Adventures (choose any color!)', 'April 2013', '♘¢áىŢ£ε ¢øىאŢrú¢tør♘'], [249, 'Khan Academy (Animated)', 'May 2013', 'Timothy Smith'], [453, 'Ants', 'June 2013', 'Maxime Fournes'], [162, 'Happy Independence Day', 'July 2013', 'Troy Cook'], [325, 'mouseMoved() | ProcessingJS', 'August 2013', 'pamela ❤'], [1428, 'Challenge: Bucktooth Bunny', 'September 2013', 'pamela ❤'], [1004, 'Special ProcessingJS Functions', 'October 2013', 'pamela ❤'], [1642, 'Project: Design an Animal', 'November 2013', 'pamela ❤'], [864, 'curveVertex(x; y) | ProcessingJS', 'December 2013', 'pamela ❤'], [633, 'Cut the Rope Animation', 'January 2014', '15tkostolansky'], [2604, 'Redball', 'February 2014', 'diagram1111'], [915, 'Brain Games!', 'March 2014', 'Solo&amp;amp;KMachine2668'], [1490, 'Avatar Power Crane!', 'April 2014', 'вenjaмιn'], [1739, 'Cat got your tongue?', 'May 2014', 'pamela ❤'], [1507, 'Balloon Popper 2!', 'June 2014', 'Wrath Of Academy'], [562, 'Types of Winstons', 'July 2014', 'Lee'], [598, 'HACKER JOKES', 'August 2014', 'samsoniter2301'], [485, 'BLOCK v1.0', 'September 2014', 'Dan'], [532, 'Lava Chase: Full Version', 'October 2014', 'Bl12Rd'], [627, 'Spin-off of "Project: What\'s for Dinner?"', 'November 2014', 'Amalie Watvedt'], [1170, 'Crossy Road', 'December 2014', 'Kevin23'], [1651, 'Windows 2000 Simulation', 'January 2015', 'Laveth the Wolf'], [1309, 'MAZE RUNNER (new levels!)', 'February 2015', '[]PROTOTYPE[]'], [1616, "Don't Touch The Spikes!", 'March 2015', 'Infiltration'], [1122, 'iOS simulation', 'April 2015', 'Indie'], [1178, "Dragon's Gate", 'May 2015', 'Ben Rowan'], [618, 'Virus: The Game (New Character!)', 'June 2015', 'TᖇIᔕTᗩᑎ ᖇ.'], [542, "I'll try... XD", 'July 2015', 'maceden'], [470, 'Hobbes', 'August 2015', 'Blaze'], [597, 'Pool Table', 'September 2015', 'dead memes'], [452, 'The Epic Adventure RPG - Released - Version 1.1', 'October 2015', 'notthemama2015 (working on Adventure game'], [777, 'Misty Planets', 'November 2015', 'Aidaвaιda'], [573, 'Reginald the Purple Sphere', 'December 2015', 'Psyduck725'], [822, '2P Snake (w/ CPU)', 'January 2016', 'Chris X.'], [757, '1K ZX Chess', 'February 2016', 'Bob Lyon'], [1168, 'Stickman Brawl', 'March 2016', 'EruedraithT'], [873, 'Slither.io WIP', 'April 2016', 'Lionofgd (#1 τ Proponent)'], [1094, 'Color Switch! Update coming this FALL!', 'May 2016', 'тнe 1# planeт proponenт / keplerteddy'], [498, 'Coin tycoon 2.3', 'June 2016', 'Tazal'], [318, 'Under the Sea', 'July 2016', 'Produk'], [495, 'Flipside: a Game!', 'August 2016', 'Circle Box'], [434, 'Draw Play [game]', 'September 2016', 'Brains - ButtonTech'], [277, 'Cover of Darkness', 'October 2016', 'Chester Banks'], [455, 'When you tell your friend a story!', 'November 2016', 'FunnyTV'], [346, 'Greyscale World; a 2D puzzle platformer', 'December 2016', 'ScusX'], [411, 'Boxed In', 'January 2017', 'CodeEnthusiast'], [481, 'Color Switch alpha1.2', 'February 2017', 'Nathan Moran'], [561, 'Money Dash', 'March 2017', 'Green Ghost'], [515, 'LIFELESS', 'April 2017', 'PotatOS'], [505, 'ESCAPE 2', 'May 2017', 'Talha Muhib'], [286, 'Texting: The Game', 'June 2017', 'Chester Banks'], [249, 'Plants vs. Zombies the Game (to be finished)', 'July 2017', 'Mo David'], [190, 'Riddle Transfer', 'August 2017', 'AlexT'], [293, 'EDGE', 'September 2017', 'Tanyut Sharma'], [237, 'Dig Deep [Khantober]', 'October 2017', 'Chester Banks'], [237, 'Wonder Woman', 'November 2017', 'Hope'], [274, 'Graphic 26', 'December 2017', 'DigitalDragon'], [253, 'Coinbox Capitalism', 'January 2018', 'CodeEnthusiast'], [243, 'Graphic 28', 'February 2018', 'DigitalDragon'], [289, 'Graphic 32', 'March 2018', 'DigitalDragon'], [392, 'ROLLY', 'April 2018', 'ISAAC EMERALD'], [282, 'Hoot', 'May 2018', 'Green Ghost'], [214, 'Survivalist --- Journey to Bean Mountain', 'June 2018', 'Ӿɛהּσהּ'], [131, 'Loading Pikachu', 'July 2018', 'Chester Banks'], [151, 'Ripple', 'August 2018', 'Green Ghost'], [225, 'Level Editor [GAME]', 'September 2018', 'Brains - ButtonTech'], [288, 'Unhaunted House', 'October 2018', 'Weather'], [237, "A Little Sphere's Big Adventure!", 'November 2018', 'Bransford C.'], [180, 'VISUALIZER COLLECTION', 'December 2018', 'Green Ghost'], [208, 'Life of a Leafer: Seed', 'January 2019', 'Weather'], [91, 'NIGHTMARE | Poster', 'February 2019', 'Lin Gh. (Candlelight)'], [98, 'Trailer for Monument Food II', 'March 2019', 'тнe 1# planeт proponenт'], [249, 'Tunnel', 'April 2019', 'Tazal'], [346, 'POLYJUMP', 'May 2019', 'Green Ghost'], [112, 'SHIPS', 'June 2019', 'Kruxe']], [[4619, 'More on Variables', 'November 2012', 'Jessica Liu'], [585, 'How 3D Works', 'December 2012', 'DillingerLee'], [122, 'Play Monty Hall', 'January 2013', 'Peter Collingridge'], [205, 'Naval assault game(unfinished)', 'February 2013', 'Function 97'], [166, 'minecraft 2D beta', 'March 2013', 'nordituck'], [490, 'Intro to Drawing', 'April 2013', 'Jessica Liu'], [228, 'face-khan', 'May 2013', 'nordituck'], [261, 'Mission #1:The Bomb', 'June 2013', 'Lsrwhyte'], [121, 'Bomb Dodger 1.1', 'July 2013', 'Timothy Smith'], [280, 'WaveRider', 'August 2013', 'Matt'], [1426, 'Challenge: Funky Frog', 'September 2013', 'pamela ❤'], [995, 'Intro to Arrays', 'October 2013', 'pamela ❤'], [845, 'Project: Crazy Painter', 'November 2013', 'pamela ❤'], [726, 'cannon with balls (tilt know works)', 'December 2013', 'Snippet Studio'], [623, 'Go Hawks: The game! [500 VOTES THANK YOU EVERYONE]', 'January 2014', 'Matthew Kestenbaum'], [1269, 'Adjustable 3D Roller Coaster Track', 'February 2014', 'RayMan'], [770, 'Memory Game (Scoring)', 'March 2014', 'pamela ❤'], [1042, 'Bug Run! V4.2 By Swax97', 'April 2014', '◄▓▒░Swax97░▒▓►'], [1305, 'Spin-Off of Bomb Dodger---"CAR RUN 2.0"', 'May 2014', 'SHARVAI PATIL'], [1419, 'Ninja Vs. Computer Programmer', 'June 2014', 'William ✌ ☺✂❤❄☀☁° ͜ʖ ͡° (Owner of Willpower Studios)'], [502, 'Optical illusion!', 'July 2014', '◄▓▒░Swax97░▒▓►'], [516, 'Fruit Ninja! Version(1.4.5) (New mode!)', 'August 2014', '☺☻☺Natth4545☺☻☺'], [477, 'HTML:The table tags', 'September 2014', 'pamela ❤'], [446, '3D surface By Swax97', 'October 2014', '◄▓▒░Swax97░▒▓►'], [617, 'Invert', 'November 2014', 'Michael Da Boss'], [1027, 'Naughty or Nice?', 'December 2014', 'Kellen Vu'], [968, 'Dinner Time!', 'January 2015', 'Piyush'], [1165, "Blobby's Escape", 'February 2015', 'Kenneth R. Smith'], [1518, 'Block world', 'March 2015', 'awk888'], [1070, 'Super Smash Bros Brawl', 'April 2015', 'Kevin23'], [1133, 'Escape! Level seven and eight done!', 'May 2015', 'Baby Dino!'], [560, 'Clone Trooper', 'June 2015', 'Blaze'], [480, 'Farming Game', 'July 2015', 'VMC'], [465, 'Up on the Mountain: The Beginning', 'August 2015', 'Frigid [Founder | Frigid Productions]'], [550, 'animator', 'September 2015', 'Brian French'], [449, 'Ricochet', 'October 2015', 'Chris X.'], [725, 'Super Mario Bros. [WIP]', 'November 2015', '┬──┬ ︵(╯ǝʇʎqoʞǝN）╯'], [550, "King Tut's Tomb: A 3D Archaeological Adventure", 'December 2015', 'First Tiger Hobbes'], [739, 'Mega Mine', 'January 2016', 'Brent Thomson'], [709, "Writer's Block", 'February 2016', 'Michael Da Boss'], [1107, 'Pocket Village', 'March 2016', 'Gabriel Johnathon'], [847, 'A message to the community', 'April 2016', 'pamela ❤'], [912, 'Tower Escape (new game mode)', 'May 2016', 'πceratops'], [459, 'The Lab!', 'June 2016', 'Jentacular Gent'], [284, 'New 3d crossy road!', 'July 2016', 'Josiah The Calculus Way'], [460, 'Sea Turtle', 'August 2016', 'Hope'], [268, 'Interplanetary', 'September 2016', 'ℝ𝕒𝕕𝕚𝕠𝕒𝕔𝕥𝕚𝕧𝕖'], [250, 'Reality [Khantober 2016]', 'October 2016', 'Ƥαηтнєя Ƥяσgяαммιηg Ѽ™'], [442, 'Dubstep : The Game', 'November 2016', 'πceratops (Caleb Winston)'], [345, 'Mints: A Christmas Story', 'December 2016', 'Produk'], [368, 'Snow Boarder 1.0.6', 'January 2017', 'тнe 1# planeт proponenт / keplerteddy'], [459, 'Mini Games 2', 'February 2017', 'ISAAC EMERALD'], [490, 'Traffic Racer 1.3!', 'March 2017', 'тнe 1# planeт proponenт / keplerteddy'], [407, 'Pixel Launch (Now With Altimeter!)', 'April 2017', 'CodeEnthusiast'], [457, 'Simulation 3', 'May 2017', 'DigitalDragon'], [253, 'Nostalgia: A Clickthrough', 'June 2017', 'Lєgσlαs Grєєnlєαf'], [201, 'Riddle School (Pre-Release)', 'July 2017', 'Ᵽython'], [188, 'The Fallen', 'August 2017', 'Ᵽython'], [233, 'CONTAMINATION BREACH - 3.0', 'September 2017', 'Tazal'], [233, 'Fruit Frenzy [Khantober]', 'October 2017', 'Chester Banks'], [235, 'Graphic 24', 'November 2017', 'DigitalDragon'], [242, 'Penguin Slope', 'December 2017', 'ScusX'], [215, 'Snowball Target Practice', 'January 2018', 'Chester Banks'], [236, 'Graphic 30', 'February 2018', 'DigitalDragon'], [289, 'Taco Clicker', 'March 2018', 'Kruxe'], [366, 'The World of Engineers', 'April 2018', 'Pranav Patil (pranavpatil.com)'], [246, 'Horse Attack‼ [UPDATED]', 'May 2018', 'Jack S. Gilbert'], [194, 'Octopi', 'June 2018', 'Green Ghost'], [123, 'Connect 4 (Contest: Board Game)', 'July 2018', 'ISAAC EMERALD'], [148, 'Ninja Slash', 'August 2018', 'Green Ghost'], [180, 'Henry Hedgehog', 'September 2018', 'Kephas Wallace'], [253, 'Password [Khantober]', 'October 2018', 'Chester Banks'], [237, 'Super Freaky Illusion', 'November 2018', 'Ӿɛהּσהּ'], [168, 'The Unbreakable Egg --- My Take', 'December 2018', 'Ӿɛהּσהּ'], [151, 'Water Simulation [plus floating title and fishes]', 'January 2019', 'Arrowhead Co.'], [78, 'Keyboard Dash - A Collaboration (Code Telephone)', 'February 2019', 'тнe 1# planeт proponenт'], [93, 'Color', 'March 2019', 'Green Ghost'], [225, 'this is tom', 'April 2019', 'Chester Banks'], [324, 'BLADE', 'May 2019', 'Green Ghost'], [110, 'Perspective [GRAPHIC]', 'June 2019', 'Arrowhead Co.']]];
var graphColors = [color(217, 15, 42), color(33, 204, 113),  color(76, 76, 230), color(224, 224, 69), color(199, 163, 101)];

var names = ['November 2012', 'December 2012', 'January 2013', 'February 2013', 'March 2013', 'April 2013', 'May 2013', 'June 2013', 'July 2013', 'August 2013', 'September 2013', 'October 2013', 'November 2013', 'December 2013', 'January 2014', 'February 2014', 'March 2014', 'April 2014', 'May 2014', 'June 2014', 'July 2014', 'August 2014', 'September 2014', 'October 2014', 'November 2014', 'December 2014', 'January 2015', 'February 2015', 'March 2015', 'April 2015', 'May 2015', 'June 2015', 'July 2015', 'August 2015', 'September 2015', 'October 2015', 'November 2015', 'December 2015', 'January 2016', 'February 2016', 'March 2016', 'April 2016', 'May 2016', 'June 2016', 'July 2016', 'August 2016', 'September 2016', 'October 2016', 'November 2016', 'December 2016', 'January 2017', 'February 2017', 'March 2017', 'April 2017', 'May 2017', 'June 2017', 'July 2017', 'August 2017', 'September 2017', 'October 2017', 'November 2017', 'December 2017', 'January 2018', 'February 2018', 'March 2018', 'April 2018', 'May 2018', 'June 2018', 'July 2018', 'August 2018', 'September 2018', 'October 2018', 'November 2018', 'December 2018', 'January 2019', 'February 2019', 'March 2019', 'April 2019', 'May 2019', 'June 2019'];

var userData = [[66, 6, 21, 'Green Ghost'], [57, 3, 22, 'pamela ❤'], [39, 3, 12, 'ISAAC EMERALD'], [39, 2, 15, 'Chester Banks'], [36, 4, 10, 'Arrowhead Co.'], [28, 4, 7, 'Lєgσlαs Grєєnlєαf'], [28, 2, 7, 'Tegoon'], [21, 2, 5, 'Paxixx'], [20, 1, 7, 'Tazal'], [19, 2, 6, 'Ᵽython'], [19, 1, 6, 'ScusX'], [19, 1, 5, 'Ben Rowan'], [18, 3, 5, 'Kevin23'], [18, 1, 5, 'Bransford C.'], [16, 0, 7, '◄▓▒░Swax97░▒▓►'], [15, 1, 5, 'nordituck'], [15, 1, 5, 'Kruxe'], [15, 0, 8, 'DigitalDragon'], [15, 0, 4, 'DY (darryl-yeo.com)'], [14, 2, 3, 'John (Khan Team)'], [14, 1, 5, 'Timothy Smith'], [14, 1, 4, 'Infiltration'], [13, 1, 5, 'Ӿɛהּσהּ'], [12, 1, 4, 'Josiah The Calculus Way'], [12, 1, 3, 'Bryce'], [12, 1, 3, 'Bennimus'], [12, 1, 3, 'Ben F'], [12, 0, 5, 'тнe 1# planeт proponenт / keplerteddy'], [11, 2, 3, 'Brian French'], [11, 1, 4, 'Produk'], [11, 1, 4, 'Bob Lyon'], [11, 1, 3, 'PotatOS'], [11, 1, 3, 'Matthias (Soli Deo gloria)'], [11, 0, 5, 'Jessica Liu'], [11, 0, 4, 'ℝ𝕒𝕕𝕚𝕠𝕒𝕔𝕥𝕚𝕧𝕖'], [11, 0, 3, 'FunkyChicken'], [10, 2, 2, 'Shivashriganesh Mahato'], [10, 1, 4, 'CodeEnthusiast'], [10, 1, 3, 'Matt'], [10, 0, 3, 'Lionofgd (#1 τ Proponent)'], [9, 1, 3, 'Weather'], [9, 0, 3, 'Tanyut Sharma'], [9, 0, 3, 'Peter Collingridge'], [9, 0, 3, 'Mo David'], [8, 1, 2, 'timmydj13™'], [8, 1, 2, 'Phil Fulks'], [8, 1, 2, 'Jacob'], [8, 0, 2, 'FadingPixel'], [7, 1, 2, 'вenjaмιn'], [7, 0, 3, 'Hope'], [7, 0, 3, 'Chris X.'], [7, 0, 2, 'Max \u202ecileP\u202c'], [7, 0, 2, 'BoschCode'], [6, 1, 2, 'Snippet Studio'], [6, 1, 2, 'Pranav Patil (pranavpatil.com)'], [6, 1, 2, 'Kephas Wallace'], [6, 1, 2, 'Jack S. Gilbert'], [6, 0, 2, 'diagram1111'], [6, 0, 2, 'JstuffJr'], [6, 0, 2, 'AlexT'], [5, 1, 1, '☣-EPIC-DAN-☣'], [5, 1, 1, 'jainm'], [5, 1, 1, 'Zachary'], [5, 1, 1, 'TemporalFuzz'], [5, 1, 1, 'Plourde27'], [5, 1, 1, 'Lin Gh.'], [5, 1, 1, 'LNY'], [5, 1, 1, 'JakeSteinebronn'], [5, 1, 1, 'Ethan #29 Canvas Size Proponent (2048 Champions)'], [5, 1, 1, 'E4E6'], [5, 1, 1, 'Dragon Slayer'], [5, 1, 1, 'DO NOT COMMENT ON ANY OF MY PROGRAMS!!!!!!!!!! ◄BLITZ►'], [5, 1, 1, 'Becky'], [5, 1, 1, 'Alwinfy'], [5, 1, 1, '- Negative Kelvin -'], [5, 0, 2, 'Lin Gh. (Candlelight)'], [5, 0, 2, 'Laveth the Wolf'], [5, 0, 2, 'Jentacular Gent'], [5, 0, 2, 'Bl12Rd'], [4, 0, 2, 'πceratops'], [4, 0, 2, 'Function 97'], [4, 0, 2, 'DillingerLee'], [4, 0, 2, 'Brains - ButtonTech'], [4, 0, 1, '♥Mahayla Rose♥'], [4, 0, 1, 'ѕнєяℓσ¢к нσℓмєѕ'], [4, 0, 1, 'я̿€̿ρ̿Ł̿ɪ̿т̿Ǻ̿ƶ̿'], [4, 0, 1, 'questinmcquilkin'], [4, 0, 1, 'dean bristow'], [4, 0, 1, 'SpiderGames'], [4, 0, 1, 'Sal Khan'], [4, 0, 1, 'Rishabh_Ranjan'], [4, 0, 1, 'QuantumParticle'], [4, 0, 1, 'Quantum'], [4, 0, 1, 'Porter'], [4, 0, 1, 'Loki the Fox'], [4, 0, 1, 'GoldenApple황금사과'], [4, 0, 1, 'Enigma'], [4, 0, 1, 'Ben Eater'], [3, 0, 2, 'тнe 1# planeт proponenт'], [3, 0, 2, 'Blaze'], [3, 0, 1, '😲 Coded Genius 🙄'], [3, 0, 1, '💖🐲🐉Damien McNeff🐉🐲(Imagination Incorperation)(BURNING WITH DETERMINATION)💖'], [3, 0, 1, '𝒞𝒶𝒾 - IɴɴovSᴛᴜᴅɪo - T#1HP ⬣ (Inac\u202dtive)\u202c'], [3, 0, 1, '♦Patrick Z.♦'], [3, 0, 1, '☣The Reckoning☣(OFFLINE)'], [3, 0, 1, 'jdsutton'], [3, 0, 1, 'avmswimmer'], [3, 0, 1, 'av.spark'], [3, 0, 1, 'TheBlueCoder'], [3, 0, 1, 'Susan Pevensie (Icewind)'], [3, 0, 1, 'Mike'], [3, 0, 1, 'Michael Da Boss '], [3, 0, 1, 'Loyαlty'], [3, 0, 1, 'LILLY KOPP'], [3, 0, 1, 'KimKiim'], [3, 0, 1, 'Kazza++'], [3, 0, 1, 'ExoMaster'], [3, 0, 1, 'Estelle'], [3, 0, 1, 'Elite Prøgramming'], [3, 0, 1, 'Craig Martin'], [3, 0, 1, 'Asdfire'], [2, 0, 2, 'Michael Da Boss'], [2, 0, 1, '♘¢áىŢ£ε ¢øىאŢrú¢tør♘'], [2, 0, 1, 'samsoniter2301'], [2, 0, 1, 'maceden'], [2, 0, 1, 'dead memes'], [2, 0, 1, '[]PROTOTYPE[]'], [2, 0, 1, 'Wrath Of Academy'], [2, 0, 1, 'TᖇIᔕTᗩᑎ ᖇ.'], [2, 0, 1, 'Troy Cook'], [2, 0, 1, 'Talha Muhib'], [2, 0, 1, 'Solo&amp;amp;KMachine2668'], [2, 0, 1, 'Psyduck725'], [2, 0, 1, 'Nathan Moran'], [2, 0, 1, 'Maxime Fournes'], [2, 0, 1, 'Indie'], [2, 0, 1, 'FunnyTV'], [2, 0, 1, 'EruedraithT'], [2, 0, 1, 'Dan'], [2, 0, 1, 'Circle Box'], [2, 0, 1, 'Brandon Grinnan'], [2, 0, 1, 'Amalie Watvedt'], [2, 0, 1, 'Aidaвaιda'], [2, 0, 1, '15tkostolansky'], [2, 0, 1, ' JongHyun (JOHN LƎƎ) [Kiff Clan]'], [2, 0, 1, ' I would appreciate recommendations)'], [1, 0, 1, '☺☻☺Natth4545☺☻☺'], [1, 0, 1, '┬──┬ ︵(╯ǝʇʎqoʞǝN）╯'], [1, 0, 1, 'πceratops (Caleb Winston)'], [1, 0, 1, 'Ƥαηтнєя Ƥяσgяαммιηg Ѽ™'], [1, 0, 1, 'awk888'], [1, 0, 1, 'William ✌ ☺✂❤❄☀☁° ͜ʖ ͡° (Owner of Willpower Studios)'], [1, 0, 1, 'VMC'], [1, 0, 1, 'SHARVAI PATIL'], [1, 0, 1, 'RayMan'], [1, 0, 1, 'Piyush'], [1, 0, 1, 'Matthew Kestenbaum'], [1, 0, 1, 'Lsrwhyte'], [1, 0, 1, 'Kenneth R. Smith'], [1, 0, 1, 'Kellen Vu'], [1, 0, 1, 'Gabriel Johnathon'], [1, 0, 1, 'Frigid [Founder | Frigid Productions]'], [1, 0, 1, 'First Tiger Hobbes'], [1, 0, 1, 'Brent Thomson'], [1, 0, 1, 'Baby Dino!']];

var spanData = [[54, 'Peter Collingridge', 2, 56, 'Guess the coin', 'The Janitor of Glinar TeK'], [51, 'pamela ❤', 11, 62, 'Variable Expressions', 'The Program That Never Ends'], [51, 'Bennimus', 5, 56, 'Minecraft', 'Echo'], [41, '◄▓▒░Swax97░▒▓►', 18, 59, 'Lava: The Impossible Game. By Swax97', 'Enspiralled (Khantober 2017)'], [35, 'Max \u202ecileP\u202c', 23, 58, 'Building Escape V2.4 -- Added sound!', 'Grappling Gun [NEW LEVEL]'], [32, 'ISAAC EMERALD', 38, 70, 'THE CURRENT', "Don't touch the RED 2"], [32, 'Brian French', 2, 34, 'editable Minecraft', 'animator'], [31, 'Josiah The Calculus Way', 46, 77, 'The little soldier!', 'Chess'], [31, 'Bob Lyon', 8, 39, 'Button Generator', '1K ZX Chess'], [29, 'ScusX', 50, 79, 'Platformer with Level Maker!', 'One Draw'], [28, 'Tegoon', 39, 67, 'Zombie Arena 2', 'Aurora'], [28, 'Chester Banks', 49, 77, 'Frost: A Winter Adventure', 'this is tom'], [25, 'Pranav Patil (pranavpatil.com)', 40, 65, 'Super Mario Bros.', 'The World of Engineers'], [24, 'Lєgσlαs Grєєnlєαf', 43, 67, 'VOLCANO RUN! (my first game)', 'EON ATTACK -By Tegs & Legos'], [24, 'DigitalDragon', 40, 64, 'Simulation 2', 'Graphic 32'], [24, 'Brains - ButtonTech', 46, 70, 'Draw Play [game]', 'Level Editor [GAME]'], [22, 'Kruxe', 57, 79, 'A Blank Canvas', 'SHIPS'], [22, 'BoschCode', 39, 61, 'Khan Space Program', 'Khan Space Program Re-mastered'], [21, 'DY (darryl-yeo.com)', 12, 33, 'Transcolors – Version 2.5.0 by DY', 'Avatar-In-A-Box'], [21, 'Bransford C.', 51, 72, 'KhanéMon', "A Little Sphere's Big Adventure!"], [19, 'Ᵽython', 54, 73, 'Riddle School - By Python', 'LANDER - [By Python]'], [18, 'Weather', 56, 74, 'Beet Drop', 'Life of a Leafer: Seed'], [17, 'PotatOS', 47, 64, 'In the Night | Khantober', 'DAYLIGHT'], [16, 'Hope', 44, 60, 'Kangaroo', 'Wonder Woman'], [15, 'Michael Da Boss', 24, 39, 'Invert', "Writer's Block"], [15, 'Matt', 10, 25, 'Mini Putt', 'Planetoid'], [15, 'Kevin23', 14, 29, 'Flappy Bird ', 'Super Smash Bros Brawl'], [15, 'Green Ghost', 63, 78, 'Hautsa: Escape From the Master', 'The Secret World'], [13, 'Tazal', 64, 77, 'CONTAMINATION BREACH IV', 'Tunnel'], [10, 'тнe 1# planeт proponenт / keplerteddy', 49, 59, 'Monument Food 1.0.9_A!', 'Ghast Attack!'], [10, 'Shivashriganesh Mahato', 23, 33, 'The Legend of Zelda', "Five Nights at Freddy's | GAME | Gold"], [10, 'FunkyChicken', 51, 61, 'YouTuber Life 2! (UPDATE)', 'Life Choices[GAME]'], [10, 'AlexT', 47, 57, 'Diep.io', 'Riddle Transfer'], [9, 'Ben Rowan', 27, 36, 'MINI STIX', 'MUTEX WARS'], [8, 'diagram1111', 7, 15, 'Dodge!', 'Redball'], [8, 'Lionofgd (#1 τ Proponent)', 38, 46, 'Exit Path', 'Exit Path 2 Part 1'], [7, 'Ӿɛהּσהּ', 66, 73, 'Tank Attack --- XSX Collab', 'The Unbreakable Egg --- My Take'], [7, 'Timothy Smith', 6, 13, 'Art Maker 3.1', 'Art Maker Pro'], [7, 'Infiltration', 28, 35, 'Crate Ninja', 'Pacman'], [6, 'Tanyut Sharma', 52, 58, 'ESCAPE', 'EDGE'], [6, 'Jack S. Gilbert', 60, 66, "Five Nights at Winston's 2 [OFFICIAL GAME]", 'Horse Attack‼ [UPDATED]'], [5, 'Produk', 44, 49, 'The Factory', 'Mints: A Christmas Story'], [5, 'Jessica Liu', 0, 5, 'Intro to Coloring', 'Intro to Drawing'], [4, 'nordituck', 4, 8, 'doodle jump', 'Be Safe Around Trains (DWTD)'], [4, 'Chris X.', 34, 38, 'Brick by Brick', '2P Snake (w/ CPU)'], [4, 'Arrowhead Co.', 75, 79, 'Plants VS Zombies V2', 'FlashBender 3D'], [3, 'Mo David', 66, 69, 'Plants VS Zombies V2', 'Colorama! Official Release.'], [3, 'Matthias (Soli Deo gloria)', 42, 45, 'Terra Magma', 'A New Type Of Button'], [2, 'FadingPixel', 48, 50, 'Slither.io(Complete!!!!)', 'PRISON ESCAPE; A Platformer Game'], [2, 'Bryce', 34, 36, 'Star Wars: The Game!', 'Doodle Dodge 2: Doodle-Ups!'], [1, 'ℝ𝕒𝕕𝕚𝕠𝕒𝕔𝕥𝕚𝕧𝕖', 45, 46, "Sniper's Nest 2: Black Rain", 'The Quest For The Mario Bros DEMO'], [1, 'Paxixx', 25, 26, 'i saw her standing there.', 'Cubix 2!'], [1, 'John (Khan Team)', 0, 1, 'image(image; x; y; width*; height*) | ProcessingJS', '3D Minecraft Tunnel'], [0, '😲 Coded Genius 🙄', 50, 50, 'Switch [Official Release]', 'Switch [Official Release]'], [0, '💖🐲🐉Damien McNeff🐉🐲(Imagination Incorperation)(BURNING WITH DETERMINATION)💖', 21, 21, 'SURVIVORS v2.3', 'SURVIVORS v2.3'], [0, '𝒞𝒶𝒾 - IɴɴovSᴛᴜᴅɪo - T#1HP ⬣ (Inac\u202dtive)\u202c', 39, 39, '3D Animations!', '3D Animations!'], [0, '♦Patrick Z.♦', 4, 4, 'Find the Way! A CS Puzzle Game', 'Find the Way! A CS Puzzle Game'], [0, '♥Mahayla Rose♥', 16, 16, 'Spin-off of "Your Joke Book"', 'Spin-off of "Your Joke Book"'], [0, '♘¢áىŢ£ε ¢øىאŢrú¢tør♘', 5, 5, 'Lego Adventures (choose any color!)', 'Lego Adventures (choose any color!)'], [0, '☺☻☺Natth4545☺☻☺', 21, 21, 'Fruit Ninja! Version(1.4.5) (New mode!)', 'Fruit Ninja! Version(1.4.5) (New mode!)'], [0, '☣The Reckoning☣(OFFLINE)', 33, 33, 'Homework 101 for Dummies', 'Homework 101 for Dummies'], [0, '☣-EPIC-DAN-☣', 31, 31, "Speedy's Quest (Finally OUT!)", "Speedy's Quest (Finally OUT!)"], [0, '┬──┬ ︵(╯ǝʇʎqoʞǝN）╯', 36, 36, 'Super Mario Bros. [WIP]', 'Super Mario Bros. [WIP]'], [0, 'ѕнєяℓσ¢к нσℓмєѕ', 73, 73, 'The Man in the Green Jacket', 'The Man in the Green Jacket'], [0, 'я̿€̿ρ̿Ł̿ɪ̿т̿Ǻ̿ƶ̿', 19, 19, 'Pointless Button 1.0', 'Pointless Button 1.0'], [0, 'тнe 1# planeт proponenт', 76, 76, 'Trailer for Monument Food II', 'Trailer for Monument Food II'], [0, 'вenjaмιn', 19, 19, 'FIFA World Cup Game', 'FIFA World Cup Game'], [0, 'πceratops (Caleb Winston)', 48, 48, 'Dubstep : The Game', 'Dubstep : The Game'], [0, 'πceratops', 44, 44, 'Snakes Tower Defense', 'Snakes Tower Defense'], [0, 'Ƥαηтнєя Ƥяσgяαммιηg Ѽ™', 47, 47, 'Reality [Khantober 2016]', 'Reality [Khantober 2016]'], [0, 'timmydj13™', 3, 3, 'Magimyne (With Start Menu)', 'Magimyne (With Start Menu)'], [0, 'samsoniter2301', 21, 21, 'HACKER JOKES', 'HACKER JOKES'], [0, 'questinmcquilkin', 54, 54, 'Portal (Finally Here!!!)', 'Portal (Finally Here!!!)'], [0, 'notthemama2015 (working on Adventure game', 35, 35, 'The Epic Adventure RPG - Released - Version 1.1', 'The Epic Adventure RPG - Released - Version 1.1'], [0, 'maceden', 32, 32, "I'll try... XD", "I'll try... XD"], [0, 'jdsutton', 23, 23, 'Khan RPG v0.4', 'Khan RPG v0.4'], [0, 'jainm', 22, 22, 'Asteroid Dodger (With Sound!)', 'Asteroid Dodger (With Sound!)'], [0, 'dean bristow', 13, 13, 'doodle jump star wars', 'doodle jump star wars'], [0, 'dead memes', 34, 34, 'Pool Table', 'Pool Table'], [0, 'awk888', 28, 28, 'Block world', 'Block world'], [0, 'avmswimmer', 54, 54, 'Tortilla', 'Tortilla'], [0, 'av.spark', 38, 38, 'Interactive bb-8 now with clean code', 'Interactive bb-8 now with clean code'], [0, '[]PROTOTYPE[]', 27, 27, 'MAZE RUNNER (new levels!)', 'MAZE RUNNER (new levels!)'], [0, 'Zachary', 24, 24, 'Funny... ha ha ha!', 'Funny... ha ha ha!'], [0, 'Wrath Of Academy', 19, 19, 'Balloon Popper 2!', 'Balloon Popper 2!'], [0, 'William ✌ ☺✂❤❄☀☁° ͜ʖ ͡° (Owner of Willpower Studios)', 19, 19, 'Ninja Vs. Computer Programmer', 'Ninja Vs. Computer Programmer'], [0, 'VMC', 32, 32, 'Farming Game', 'Farming Game'], [0, 'TᖇIᔕTᗩᑎ ᖇ.', 31, 31, 'Virus: The Game (New Character!)', 'Virus: The Game (New Character!)'], [0, 'Troy Cook', 8, 8, 'Happy Independence Day', 'Happy Independence Day'], [0, 'TheBlueCoder', 49, 49, 'Fling – Sneak Peek', 'Fling – Sneak Peek'], [0, 'TemporalFuzz', 36, 36, 'every time this is voted up i lose an iq point', 'every time this is voted up i lose an iq point'], [0, 'Talha Muhib', 54, 54, 'ESCAPE 2', 'ESCAPE 2'], [0, 'Susan Pevensie (Icewind)', 3, 3, 'Fonts', 'Fonts'], [0, 'SpiderGames', 72, 72, 'Amazon Box Run - Platformer Game', 'Amazon Box Run - Platformer Game'], [0, 'Solo&amp;amp;KMachine2668', 16, 16, 'Brain Games!', 'Brain Games!'], [0, 'Snippet Studio', 15, 15, 'Cut The Rope Pre Release ✄----', 'Cut The Rope Pre Release ✄----'], [0, 'Sal Khan', 3, 3, 'Puzzle-Game Challenge', 'Puzzle-Game Challenge'], [0, 'SHARVAI PATIL', 18, 18, 'Spin-Off of Bomb Dodger---"CAR RUN 2.0"', 'Spin-Off of Bomb Dodger---"CAR RUN 2.0"'], [0, 'Rishabh_Ranjan', 14, 14, 'Snake Game - Infinity [improved]', 'Snake Game - Infinity [improved]'], [0, 'RayMan', 15, 15, 'Adjustable 3D Roller Coaster Track', 'Adjustable 3D Roller Coaster Track'], [0, 'QuantumParticle', 15, 15, 'Interactive iPhone 5c (New Sound!)', 'Interactive iPhone 5c (New Sound!)'], [0, 'Quantum', 40, 40, 'Personality Test: Which KA character are you most like?', 'Personality Test: Which KA character are you most like?'], [0, 'Psyduck725', 37, 37, 'Reginald the Purple Sphere', 'Reginald the Purple Sphere'], [0, 'Porter', 62, 62, 'Winston Kart 10 [2018 RELEASE]', 'Winston Kart 10 [2018 RELEASE]'], [0, 'Plourde27', 72, 72, 'Color Arena [Official Release]', 'Color Arena [Official Release]'], [0, 'Piyush', 26, 26, 'Dinner Time!', 'Dinner Time!'], [0, 'Phil Fulks', 32, 32, 'Endless Rider', 'Endless Rider'], [0, 'Nathan Moran', 51, 51, 'Color Switch alpha1.2', 'Color Switch alpha1.2'], [0, 'Mike', 65, 65, 'Tappy Shots [UPDATED!]', 'Tappy Shots [UPDATED!]'], [0, 'Michael Da Boss ', 25, 25, 'Planes', 'Planes'], [0, 'Maxime Fournes', 7, 7, 'Ants', 'Ants'], [0, 'Matthew Kestenbaum', 14, 14, 'Go Hawks: The game! [500 VOTES THANK YOU EVERYONE]', 'Go Hawks: The game! [500 VOTES THANK YOU EVERYONE]'], [0, 'Lsrwhyte', 7, 7, 'Mission #1:The Bomb', 'Mission #1:The Bomb'], [0, 'Loyαlty', 24, 24, "50 things you don't need to know", "50 things you don't need to know"], [0, 'Loki the Fox', 17, 17, 'HuskyCraft v0.1.1-INDEV', 'HuskyCraft v0.1.1-INDEV'], [0, 'Lin Gh. (Candlelight)', 75, 75, 'Under The Moonlight | Graphic', 'Under The Moonlight | Graphic'], [0, 'Lin Gh.', 62, 62, 'NIGHTMARE [DEMO]', 'NIGHTMARE [DEMO]'], [0, 'Lee', 20, 20, 'Types of Winstons', 'Types of Winstons'], [0, 'Laveth the Wolf', 31, 31, 'Temple Traveler', 'Temple Traveler'], [0, 'LNY', 53, 53, 'Samurai Game', 'Samurai Game'], [0, 'LILLY KOPP', 16, 16, 'BABY WINSTON SURVIVAL CAMP!!!!', 'BABY WINSTON SURVIVAL CAMP!!!!'], [0, 'KimKiim', 27, 27, 'SAVE GOTHAM !! ', 'SAVE GOTHAM !! '], [0, 'Kephas Wallace', 76, 76, 'The Hobbit: An Unexpected Journey [Collab with Green Ghost]', 'The Hobbit: An Unexpected Journey [Collab with Green Ghost]'], [0, 'Kenneth R. Smith', 27, 27, "Blobby's Escape", "Blobby's Escape"], [0, 'Kellen Vu', 25, 25, 'Naughty or Nice?', 'Naughty or Nice?'], [0, 'Kazza++', 15, 15, "Flappy Bird! I guess it's back? Fixed.", "Flappy Bird! I guess it's back? Fixed."], [0, 'JstuffJr', 6, 6, 'Super Mario Bros. 3: The Game', 'Super Mario Bros. 3: The Game'], [0, 'Jentacular Gent', 68, 68, 'new Program() [GAME]', 'new Program() [GAME]'], [0, 'JakeSteinebronn', 37, 37, 'Agar.io Singleplayer', 'Agar.io Singleplayer'], [0, 'Jacob', 30, 30, 'Escape Plan (New Version!)', 'Escape Plan (New Version!)'], [0, 'Indie', 29, 29, 'iOS simulation', 'iOS simulation'], [0, 'GoldenApple황금사과', 29, 29, 'Front Line - v8.0.04 DELTA', 'Front Line - v8.0.04 DELTA'], [0, 'Gabriel Johnathon', 40, 40, 'Pocket Village', 'Pocket Village'], [0, 'FunnyTV', 48, 48, 'When you tell your friend a story!', 'When you tell your friend a story!'], [0, 'Function 97', 7, 7, 'Squid Reef(18 levels)', 'Squid Reef(18 levels)'], [0, 'Frigid [Founder | Frigid Productions]', 33, 33, 'Up on the Mountain: The Beginning', 'Up on the Mountain: The Beginning'], [0, 'First Tiger Hobbes', 37, 37, "King Tut's Tomb: A 3D Archaeological Adventure", "King Tut's Tomb: A 3D Archaeological Adventure"], [0, 'ExoMaster', 12, 12, 'Avatar Heroes v1.5', 'Avatar Heroes v1.5'], [0, 'Ethan #29 Canvas Size Proponent (2048 Champions)', 17, 17, 'Zombie Invasion (Friends Helped Me The #1 Propent And Enstine) Improved', 'Zombie Invasion (Friends Helped Me The #1 Propent And Enstine) Improved'], [0, 'Estelle', 19, 19, 'Why NOT to be a fly!', 'Why NOT to be a fly!'], [0, 'EruedraithT', 40, 40, 'Stickman Brawl', 'Stickman Brawl'], [0, 'Enigma', 58, 58, 'WinstonJump 2', 'WinstonJump 2'], [0, 'Elite Prøgramming', 28, 28, 'Paper!', 'Paper!'], [0, 'E4E6', 69, 69, 'Galactic Defender', 'Galactic Defender'], [0, 'Dragon Slayer', 29, 29, 'Mr. Jump', 'Mr. Jump'], [0, 'DillingerLee', 1, 1, 'Triangle Drawing Tool', 'Triangle Drawing Tool'], [0, 'Dan', 22, 22, 'BLOCK v1.0', 'BLOCK v1.0'], [0, 'DO NOT COMMENT ON ANY OF MY PROGRAMS!!!!!!!!!! ◄BLITZ►', 52, 52, 'Go Far', 'Go Far'], [0, 'Craig Martin', 32, 32, 'Must... have... more... CHEEEEEESE!!!!!', 'Must... have... more... CHEEEEEESE!!!!!'], [0, 'CodeEnthusiast', 70, 70, 'Interactive Bongo Cat', 'Interactive Bongo Cat'], [0, 'Circle Box', 45, 45, 'Flipside: a Game!', 'Flipside: a Game!'], [0, 'Brent Thomson', 38, 38, 'Mega Mine', 'Mega Mine'], [0, 'Brandon Grinnan', 1, 1, 'Khan Soccer 14 V0.7.3', 'Khan Soccer 14 V0.7.3'], [0, 'Blaze', 33, 33, 'Hobbes', 'Hobbes'], [0, 'Bl12Rd', 30, 30, 'Backyard Defense 2 RENOVATION', 'Backyard Defense 2 RENOVATION'], [0, 'Ben F', 9, 9, 'ImagiNation DEV', 'ImagiNation DEV'], [0, 'Ben Eater', 22, 22, 'Doge', 'Doge'], [0, 'Becky', 21, 21, '3D CHUBBY CAT!!', '3D CHUBBY CAT!!'], [0, 'Baby Dino!', 30, 30, 'Escape! Level seven and eight done!', 'Escape! Level seven and eight done!'], [0, 'Asdfire', 22, 22, 'Maze Runner', 'Maze Runner'], [0, 'Amalie Watvedt', 24, 24, 'Spin-off of "Project: What\'s for Dinner?"', 'Spin-off of "Project: What\'s for Dinner?"'], [0, 'Alwinfy', 20, 20, 'A Game', 'A Game'], [0, 'Aidaвaιda', 36, 36, 'Misty Planets', 'Misty Planets'], [0, '15tkostolansky', 14, 14, 'Cut the Rope Animation', 'Cut the Rope Animation'], [0, '- Negative Kelvin -', 35, 35, 'Pop the Lock!', 'Pop the Lock!']];

var fonts = [createFont("Avenir"), createFont("AvenirNext-UltraLight")];
textAlign(CENTER, CENTER);
textFont(fonts[0]);
var x;
var select, m;

var tf = 0;

var keys = [];
keyPressed = function() {
    keys[keyCode] = true;
};
keyReleased = function() {
    keys[keyCode] = false;
};

var message;

var clicked = false;
mouseClicked = function() {
    clicked = true;
};

draw = function() {
    cursor(ARROW);
    background(255, 255, 255);
    fill(0, 0, 0);
    textFont(fonts[0]);
    textSize(50);
    textAlign(CENTER, CENTER);
    text("Program Vote Data", 300, 50);
    
    textAlign(LEFT, TOP);
    textSize(14);
    text("This program collects data from internal KA scratchpads to make graphs of program votes since the first public program, in November 2012. Hover over a point the graph to view what program it is.\nThis program also collects data on which users have the most programs in the top 5 of the month each month. Pamela has the most of these programs.", 20, 90, 560, 600);
    switch (graph) {
        case 1:
            textAlign(CENTER, CENTER);
            textSize(35);
            text("Votes for monthly Top 5 programs", 300, 200);
            textSize(15);
            stroke(125, 125, 125, 100);
            strokeWeight(1);
            line(50, 300, 50, 500);
            line(50, 500, 550, 500);
            textAlign(RIGHT, CENTER);
            fill(125, 125, 125, 100);
            textSize(8);
            for (var i = 0 ; i < 11000 ; i += 1000) {
                line(50, 500 - i / 50, 40, 500 - i / 50);
                text(i, 38, 500 - i / 50);
            }
            resetMatrix();
            pushMatrix();
            translate(10, 390);
            rotate(-90);
            translate(-10, -390);
            textSize(15);
            text("Votes", 10, 390);
            fill(0, 0, 0);
            strokeWeight(5);
            textAlign(LEFT, TOP);
            m = 5;
            select = false;
            for (var i = 0 ; i < programData[0].length ; i++) {
                x = 50 + i * 6.3;
                resetMatrix();
                pushMatrix();
                translate(x + 3, 510);
                rotate(46);
                translate(-x - 3, -510);
                textAlign(LEFT, CENTER);
                if (i % 5 === 0) {
                    text(names[i], x + 3, 510);
                }
                textAlign(CENTER, CENTER);
                popMatrix();
                for (var j = 0 ; j < programData.length ; j++) {
                    stroke(graphColors[j]);
                    point(x, 500 - programData[j][i][0] / 50);
                    if (dist(mouseX, mouseY, x, 500 - programData[j][i][0] / 50) < m) {
                        cursor(HAND);
                        select = [i, j];
                        m = dist(mouseX, mouseY, x, 500 - programData[j][i][0] / 50);
                    }
                }
            }
            strokeWeight(2);
            for (var j = 0 ; j < programData.length ; j++) {
                stroke(graphColors[j]);
                noFill();
                beginShape();
                for (var i = 0 ; i < programData[j].length ; i++) {
                    x = 50 + i * 6.3;
                    vertex(x, 500 - programData[j][i][0] / 50);
                }
                endShape();
            }
            textAlign(LEFT, CENTER);
            textSize(14);
            textFont(createFont("monospace"));
            if (select) {
                fill(255, 255, 255);
                stroke(0, 0, 0);
                strokeWeight(1);
                i = select[0];
                j = select[1];
                
                message = programData[j][i][1] + " (Votes: " + programData[j][i][0] + ")";
                if (mouseX < 300) {
                    rect(mouseX, mouseY - 20, message.length * LEN, 20);
                    fill(0, 0, 0);
                    text(message, mouseX + 5, mouseY - 10);
                }
                else {
                    rect(mouseX - message.length * LEN, mouseY - 20, message.length * LEN, 20);
                    fill(0, 0, 0);
                    text(message, mouseX - message.length * LEN + 5, mouseY - 10);
                }
            }
            break;
        case 2:
            textAlign(CENTER, CENTER);
            textSize(35);
            text("Votes for monthly Top 5 programs\nsince November 2017", 300, 230);
            textSize(15);
            stroke(125, 125, 125, 100);
            strokeWeight(1);
            line(50, 300, 50, 500);
            line(50, 500, 550, 500);
            textAlign(RIGHT, CENTER);
            fill(125, 125, 125, 100);
            textSize(8);
            for (var i = 0 ; i < 1800 ; i += 100) {
                line(50, 500 - i / 8.5, 40, 500 - i / 8.5);
                text(i, 38, 500 - i / 8.5);
            }
            resetMatrix();
            pushMatrix();
            translate(10, 390);
            rotate(-90);
            translate(-10, -390);
            textSize(15);
            text("Votes", 10, 390);
            textSize(15);
            strokeWeight(5);
            textAlign(LEFT, TOP);
            m = 5;
            select = false;
            fill(0, 0, 0);
            for (var i = programData[0].length - 20 ; i < programData[0].length ; i++) {
                x = 50 + (i - (programData[0].length - 20)) * 25;
                resetMatrix();
                pushMatrix();
                translate(x + 3, 510);
                rotate(46);
                translate(-x - 3, -510);
                textAlign(LEFT, CENTER);
                if (i % 2 === 0) {
                    text(names[i], x + 3, 510);
                }
                textAlign(CENTER, CENTER);
                popMatrix();
                for (var j = 0 ; j < programData.length ; j++) {
                    stroke(graphColors[j]);
                    point(x, 500 - programData[j][i][0] / 8.5);
                    if (dist(mouseX, mouseY, x, 500 - programData[j][i][0] / 8.5) < m) {
                        cursor(HAND);
                        select = [i, j];
                        m = dist(mouseX, mouseY, x, 500 - programData[j][i][0] / 8.5);
                    }
                }
            }
            strokeWeight(2);
            for (var j = 0 ; j < programData.length ; j++) {
                stroke(graphColors[j]);
                noFill();
                beginShape();
                for (var i = programData[0].length - 20 ; i < programData[0].length ; i++) {
                    x = 50 + (i - (programData[0].length - 20)) * 25;
                    vertex(x, 500 - programData[j][i][0] / 8.5);
                }
                endShape();
            }
            
            textAlign(LEFT, CENTER);
            textSize(14);
            textFont(createFont("monospace"));
            if (select) {
                fill(255, 255, 255);
                stroke(0, 0, 0);
                strokeWeight(1);
                i = select[0];
                j = select[1];
                
                message = programData[j][i][1] + " (Votes: " + programData[j][i][0] + ")";
                if (mouseX < 300) {
                    rect(mouseX, mouseY - 20, message.length * LEN, 20);
                    fill(0, 0, 0);
                    text(message, mouseX + 5, mouseY - 10);
                }
                else {
                    rect(mouseX - message.length * LEN, mouseY - 20, message.length * LEN, 20);
                    fill(0, 0, 0);
                    text(message, mouseX - message.length * LEN + 5, mouseY - 10);
                }
            }
            break;
        case 3:
            fill(0, 0, 0);
            textAlign(CENTER, CENTER);
            textSize(35);
            text("Users with the most\nmonthly Top 5 programs", 300, 240);
            userData = userData.sort(function(a, b) { 
                if (b[2] === a[2]) {
                    if (b[0] === a[0]) {
                        return b[1] - a[1];
                    }
                    else {
                        return b[0] - a[0];
                    }
                }
                else {
                    return b[2] - a[2];
                }
            });
            textSize(20);
            textAlign(LEFT, CENTER);
            for (var i = 0 ; i < 10 ; i++) {
                text("#" + (i + 1) + ": " + userData[i][3] + " with " + userData[i][2] + " monthly top 5 programs", 60, 320 + i * 25);
            }
            break;
        case 4:
            fill(0, 0, 0);
            textAlign(CENTER, CENTER);
            textSize(35);
            text("Users with the most\nmonthly #1 programs", 300, 240);
            userData = userData.sort(function(a, b) { 
                if (b[1] === a[1]) {
                    if (b[2] === a[2]) {
                        return b[0] - a[0];
                    }
                    else {
                        return b[2] - a[2];
                    }
                }
                else {
                    return b[1] - a[1];
                }
            });
            textSize(20);
            textAlign(LEFT, CENTER);
            for (var i = 0 ; i < 10 ; i++) {
                text("#" + (i + 1) + ": " + userData[i][3] + " with " + userData[i][1] + " monthly #1 programs", 60, 320 + i * 25);
            }
            break;
        case 5:
            fill(0, 0, 0);
            textAlign(CENTER, CENTER);
            textSize(27);
            text("Users with the most monthly points\n(5 for 1st, 4 for 2nd, etc.)", 300, 240);
            userData = userData.sort(function(a, b) { 
                if (b[2] === a[2] && b[0] === a[0]) {
                    return b[1] - a[1];
                }
                else if (b[0] === a[0]) {
                    return b[2] - a[2];
                }
                else {
                    return b[0] - a[0];
                }
            });
            textSize(20);
            textAlign(LEFT, CENTER);
            for (var i = 0 ; i < 10 ; i++) {
                text("#" + (i + 1) + ": " + userData[i][3] + " with " + userData[i][0] + " monthly points", 60, 320 + i * 25);
            }
            break;
        case 6:
            fill(0, 0, 0);
            textAlign(CENTER, CENTER);
            textSize(27);
            text("Users with longest span between\nmonthly Top 5 programs", 300, 240);
            
            textSize(11);
            textAlign(LEFT, TOP);
            for (var i = 0 ; i < 10 ; i++) {
                text("#" + (i + 1) + ": " + spanData[i][1] + " between " + spanData[i][4] + " and " + spanData[i][5] + " (" + spanData[i][0] + " months)", 60, 290 + i * 32, 520, 600);
            }
            break;
    }
    noStroke();
    rectMode(CENTER);
    if (graph > 1) {
        fill(0, 0, 0, 50);
        if (mouseX > 25 && mouseX < 45 && mouseY > 377.5 && mouseY < 422.5) {
            cursor(HAND);
            fill(0, 0, 0, 70);
            if (clicked) {
                graph --;
            }
        }
        rect(35, 400, 20, 45);
        fill(255, 255, 255, 150);
        triangle(41, 390, 29, 400, 41, 410);
    }
    if (graph < 6) {
        fill(0, 0, 0, 50);
        if (mouseX > 555 && mouseX < 575 && mouseY > 377.5 && mouseY < 422.5) {
            cursor(HAND);
            fill(0, 0, 0, 70);
            if (clicked) {
                graph ++;
            }
        }
        rect(565, 400, 20, 45);
        fill(255, 255, 255, 150);
        triangle(559, 390, 571, 400, 559, 410);
    }
    rectMode(LEFT);
    clicked = false;
};
