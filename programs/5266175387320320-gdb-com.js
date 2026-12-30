<!DOCTYPE html>
<!--
       _________     _______        ________
      / _______/\   / _____ \      / ______ \
     / /\______\/  / /\____\ \    / /\____/ /\
    / / /_____    / / /    / /\  / /_/___/ / /
   / / //__  /\  / / /    / / / / _______ / /
  / / / \_/ / / / / /   _/ / / / /\_____/ /\
 / /_/___/ / / / /_/___/ _/ / / /_/____/ / /   _  _  _   _ 
/_________/ / /_________/\\/ /__________/ / _ |  | | |\ /|
\_________\/  \_________\/   \__________\/ |_||_ |_| | | | 





Subscribe to me in the T&T.



@Credits
    => All images by GDB @gdbear & KhanAcademy.org
    => FadingPixel @BrightIdeaProgramming for scene transition
    => google (not the company) for screen width & height



-->

























<!-- Welcome to ze Code -->

<html id="html">
    <head>
        <meta charset="utf-8">
        <title>GDB.com</title>
        
        <!-- CSS -->
        <style>
            body {
                background-image: url("https://www.khanacademy.org/computer-programming/cool-background/6337523469533184/4913410779070464.png");
                font-family: cursive;
                font-size: 1.2em;
                color: white;
            }
            button {
                background-color: gold;
                border: none;
                border-radius: 3px;
                box-shadow: none;
                transition: box-shadow 0.3s;
            }
            button:hover {
                box-shadow: gold 0px 0px 20px;
                transition: box-shadow 0.3s;
            }
            #title {
                background-color: rgb(50, 50, 0, 0.9);
                text-align: center;
                color: gold;
                border: solid gold 2px;
                border-radius: 10px;
                margin: 20px 50px 20px 50px;
                font-weight: bold;
                font-size: 1.3em;
                text-shadow: gold 0px 0px 15px, black 0px 0px 3px;
                box-shadow: gold 0px 0px 20px;
            }
            #content {
                border-left: solid rgb(100, 100, 0);
                float: right;
                width: 78.5%;
            }
            .pages {
                position: relative;
                top: 80px;
                color: gold;
                text-align: center;
            }
            .catagory {
                float: right;
            }
            .wrapper {
                display: grid;
                grid-template-columns: 140px 140px 140px;
            }
            .label {
                background-color: gray;
                margin-left: 20px;
                padding: 1px;
                padding-left: 10px;
                color: gold;
                width: 60%;
                border: solid gold 1px;
                border-radius: 10px;
                box-shadow: gold 0px 0px 10px;
                text-align: left;
            }
            .program {
                position: relative;
                border-radius: 7px;
                background-color: rgb(20, 20, 20, 0.9);
                padding: 2px;
                margin-bottom: 15px;
                font-size: 0.9em;
                overflow: hidden;
            }
            .program .pgm-info {
                position: relative;
            }
            .program .pgm-info .pgm-stats {
                position: absolute;
                background: rgb(0, 0, 0, 0.5);
                color: white;
                text-align: left;
                font-size: 0.68em;
                padding: 5px;
                padding-left: 10px;
                transform: translateX(200%);
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                transition: 0.7s;
            }
            .program .pgm-info:hover .pgm-stats {
                transform: translateX(0%);
                transition: 0.7s;
            }
            .java-program {
                border-radius: 7px;
                background-color: rgb(20, 20, 20, 0.9);
                padding: 2px;
                margin: 5px;
                margin-bottom: 15px;
                font-size: 0.8em;
            }
            .java-program p {
                font-size: 0.7em;
            }
            .program a {
                text-decoration: none;
                padding: 1px;
            }
            .program a:hover {
                text-decoration: underline;
            }
            a {
                color: yellow;
                font-size: 0.9em;
                font-weight: bold;
                transition: 0.5s;
            }
            a:hover {
                color: rgb(175, 175, 0);
                font-style: Italic;
                transition: color 0.2s;
            }
            a:active {
                background-color: rgb(5, 120, 120);
            }
            .program-img {
                border: solid gray;
            }
            .navbar {
                background-color: rgb(20, 20, 0, 0.9);
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                z-index: 1;
            }
            .navbar ul {
                list-style: none;
                margin: 0px;
                padding: 0px;
                font-family: Bangers, Trebuchet MS;
            }
            .navbar ul li {
                float: left;
                padding: 10px 20px 10px 20px;
                text-align: center;
                color: white;
                letter-spacing: 1px;
                margin: 0px 2px 0px 2px;
            }
            .active {
                background-color: rgb(50, 50, 0);
                border: solid gold 2px;
                border-radius: 1px;
                box-shadow: gold 0px 0px 7px;
                color: black;
                transition: border-radius 0.5s;
            }
            .navbar ul li:hover:not(.active) {
                background-color: rgb(70, 70, 0, 0.9);
                /*border: solid gold 2px;*/
                border-radius: 15px;
                cursor: pointer;
                transition: background-color 0.5s;
            }
            .navbar ul li:not(.active) {
                background-color: rgb(70, 70, 0, 0);
                border-radius: 15px;
                transition: background-color 0.5s;
            }
            #navigation {
                position: absolute;
                left: 0px;
                top: 0px;
                background-color: gray;
                padding: 4px;
                padding-bottom: 15px;
                float: left;
                font-size: 0.8em;
                border: solid gold 1px;
                border-radius: 10px;
                box-shadow: gold 0px 0px 10px;
                text-align: left;
            }
            #intro-text {
                float: right;
                width: 85%;
                color: gold;
                text-align: left;
            }
            .footer {
                float: right;
                text-align: right;
                font-size: 0.5em;
            }
            .note {
                color: gold;
                text-align: center;
                font-size: 0.7em;
            }
            .text-box {
                background-color: rgb(20, 20, 20, 0.59);
                border-radius: 7px;
                padding: 5px 10px 5px 10px;
                width: 96%;
                border: solid gold 1px;
                box-shadow: gold 0px 0px 7px;
                margin-bottom: 20px;
            }
            .text-box img {
                float: right;
                width: 120px;
                margin: 15px 20px 5px 5px;
            }
            .text-box h3 {
                text-decoration: underline;
            }
            .post {
                background-color: rgb(20, 20, 20, 0.59);
                border-radius: 7px;
                padding: 5px 0px 5px 0px;
                width: 100%;
                border: solid gold 1px;
                box-shadow: gold 0px 0px 7px;
                text-align: center;
                margin-bottom: 30px;
            }
            .post h3 {
                text-align: left;
                padding-left: 30px;
            }
            .post h5 {
                position: relative;
                bottom: 72px;
                padding-right: 30px;
                float: right;
            }
            .post p {
                text-align: left;
                padding-left: 30px;
                padding-right: 30px;
            }
            .post img {
                float: right;
                width: 130px;
                margin-right: -120px;
                margin-left: 20px;
            }
            .post code {
                display: block;
                text-align: left;
                border: solid gold 1px;
                margin-left: 60px;
                width: 78%;
            }
            .post ol {
                text-align: left;
            }
            .qa {
                background-color: rgb(20, 20, 20, 0.59);
                border-radius: 7px;
                padding: 5px 20px 5px 20px;
                width: 93%;
                border: solid gold 1px;
                box-shadow: gold 0px 0px 7px;
                text-align: LEFT;
                margin-bottom: 30px;
            }
            .qa h4 {
                font-style: Italic;
            }
            .quote {
                font-size: 0.8em;
            }
            #sub-notif {
                background-color: rgb(0, 0, 0, 1);
                position: absolute;
                width: 50%;
                left: 25%;
                padding: 5px;
                text-align: center;
                border: solid gold 2px;
                border-radius: 10px;
                box-shadow: 0px 0px 10px gold;
                z-index: 2;
            }
            .sub-notif-inactive {
                position: absolute;
                top: -75%;
                transition: top 1s;
            }
            .sub-notif-active {
                position: absolute;
                top: 30%;
                transition: top 1s;
            }
            #sub-notif .sub-instruct-inactive {
                position: relative;
                top: -2000px;
                font-size: 0.1em;
                color: black;
                transition: font-size 1s;
            }
            #sub-notif .sub-instruct-active {
                font-size: 1em;
                color: white;
                transition: font-size 0.25s;
            }
            #KAishappy {
                font-family: cursive;
                font-family: cursive;
                font-family: cursive;
                font-family: cursive;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                color: white;
                color: white;
                color: white;
                color: white;
                color: white;
                color: white;
                color: white;
                color: white;
                color: white;
                font-family: cursive;
                font-family: cursive;
                font-family: cursive;
                font-family: cursive;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                font-size: 1em;
                color: white;
                color: white;
                color: white;
                color: white;
                color: white;
                color: white;
                color: white;
                color: white;
                color: white;
            }
        </style>
        
    </head>
    <body onScroll="calcScroll();" id="body">
        
        <!-- Sub notificator -->
        <div id="sub-notif" class="sub-notif-inactive">
            <h3>Subscribe!</h3>
            <p>Be notified when I create a new program!</p>
            <button onClick="showSubInstructions();">Yes, Please!</button>
            <button onClick="hideSizeNotif();">No thanks</button>
            <div id="sub-instruct" class="sub-instruct-inactive">
                <h4>You wanna sub, eh?</h4>
                <p STYLE="font-size:0.8em;">Post a single period in the subscription thread in the T&T.</p>
                <button onClick="hideSizeNotif();">Got It!</button>
            </div>
        </div>
        
        <!-- Header -->
        <div id="title">
            <h1>GDB.com</h1>
        </div>
        
        <!-- Navigation Buttons -->
        <div class="navbar" id="navbar">
            <ul>
                <li id="btn1" class="active" onClick='NavUpdate(["btn1","btn2","btn3","btn4","btn5"],"btn1"); SetPage(1);'>Home</li>
                <li id="btn2" class="" onClick='NavUpdate(["btn1","btn2","btn3","btn4","btn5"],"btn2"); SetPage(2);'>Programs</li>
                <li id="btn3" class="" onClick='NavUpdate(["btn1","btn2","btn3","btn4","btn5"],"btn3"); SetPage(3);'>About</li>
                <li id="btn4" class="" onClick='NavUpdate(["btn1","btn2","btn3","btn4","btn5"],"btn4"); SetPage(4);'>Blog</li>
                <li id="btn5" class="" onClick='NavUpdate(["btn1","btn2","btn3","btn4","btn5"],"btn5"); SetPage(5);'>FAQ</li>
            </ul>
        </div>
        
        <!-- Pages -->
        <div class="pages">
            <!-- Home -->
            <div id="page1">
                <div class="text-box">
                    <img src="https://www.kasandbox.org/programming-images/avatars/piceratops-ultimate.png">
                    <h3>Welcome to GDB.com!</h3><br>
                    <p>The world's best website for playing my games.</p>
                    <p>Make sure to subscribe to me in the T&T!</p>
                    <p>Not all my projects are listed here, but you can go to my official KA profile <a href="https://www.khanacademy.org/profile/gdbear/projects">here</a> to view all my KA projects.</p>
                </div>
                <div class="text-box">
                    <h4>Featured program</h4>
                    <p>Our featured program right now is <a href="https://www.khanacademy.org/computer-programming/glib-ultimate-javascript-library/5403094005268480">GLib</a>! Go check it out now!</p>
                </div>
                
                <div class="footer">
                    <p>Page last updated on September 2, 2021<br>Developed by GDB @gdbear</p>
                </div>
            </div>
            
            <!-- Programs -->
            <div id="page2">
            
                <!-- Navigation Bar -->
                <div id="navigation">
                    <h3 STYLE="
                        color: gold;
                        text-align: center;
                        text-decoration: underline;
                    ">Content</h3>
                    <a href="#games">Games</a><br>
                    <a href="#graphics">Graphics</a><br>
                    <a href="#series">Series</a><br>
                    <a href="#libs">Libraries</a><br>
                    <a href="#spinoffs">Spin-offs</a><br>
                    <a href="#simulations">Simulations</a><br>
                    <a href="#tools">Tools</a><br>
                    <a href="#demos">Demo</a><br>
                    <a href="#posters">Posters</a><br>
                    <a href="#wips">WIPs</a><br>
                    <a href="#java">Java</a><br>
                    <br>
                    <a href="#title">Back to Top</a><br>
                </div>
            
                <!-- All Content -->
                <div id="content">
                
                    <!-- Intro Text -->
                    <div id="intro-text"></div>
                    
                    <!-- Games -->
                    <div class="catagory" id="games">
                        <h2 class="label">Games</h2>
                        <p class="note">Log In or Sign Up <a href="https://www.khanacademy.org/login">here</a><br>for better gaming experience</p>
                        <div class="wrapper">
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>The Epic-est Platformer!</strong>
                                        <p>Run and jump through epic levels and race against other player's replays!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/epicformer-ft-aesthetic-angel/5688338140315648/5379860972650496.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/epicformer-ft-aesthetic-angel/5688338140315648">EPICFORMER</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Lava dodging at its best!</strong>
                                        <p>Dodge lava. Shoot enemies. Run away from monsters. So much fun!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/lava-run/5734295200563200/4844110012301312.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/lava-run/5734295200563200">Lava Run</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>The Puzzler...</strong>
                                        <p>Dig, run, and think your way through each exciting, trap-infested level (and get rich on the way).</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/cliff-hanger-final-release/5041155917447168/4864068392075264.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/cliff-hanger-final-release/5041155917447168">Cliff Hanger</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Drip, drip</strong>
                                        <p>The room you are in is slowly filling with acid! Uh oh. Squeeze into cracks and dash for gaps before they're gone forever!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/acid-leak/6271932012445696/4580456104804352.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/acid-leak/6271932012445696">ACID LEAK</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Rambo Time!</strong>
                                        <p>Blast enemies into smithereens with your deadly machine gun in this amazing mob-blasting shooter</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/mobz/5878342011535360/5675723037032448.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/mobz/5878342011535360">Mobz</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Hold Them Back!</strong>
                                        <p>Build up your defenses to beat back the waves of enemies out to steal your cash!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/cash-defense/6028546608676864/5170344119713792.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/cash-defense/6028546608676864">Cash Defense</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Bounce across the galaxy</strong>
                                        <p>Traverse the universe as a photon whose only control is to bounce of pieces of space glass.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/photon/4940717727121408/6002523729838080.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/photon/4940717727121408">PHOTON</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Drip, drip with a buddy!</strong>
                                        <p>The room you are in is slowly filling with acid! Uh oh. Survive the disaster by outlasting your opponent.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/acid-leak-multiplayer/6700079327756288/6632695505436672.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/acid-leak-multiplayer/6700079327756288">ACID LEAK Multiplayer</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Pew, pew in space!</strong>
                                        <p>Fight the invading aliens  in space. Upgrade your ship and fight the alien mothership!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/lunar-battle-game/4699541739683840/4783177006661632.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/lunar-battle-game/4699541739683840">LUNAR</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Oh noes!</strong>
                                        <p>Your pointer has rebelled and is moving in strange directions. Traverse the maze to fix it!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/p-o-i-n-t-e-r-e-r-r-o-r/6042010913292288/5710697471623168.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/p-o-i-n-t-e-r-e-r-r-o-r/6042010913292288">Pointer Error</a>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Graphics -->
                    <div class="catagory" id="graphics">
                        <h2 class="label">Graphics</h2>
                        <div class="wrapper">
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Contest Entry</strong>
                                        <p>A funny click through created for <a href="https://www.khanacademy.org/computer-programming/contest-utopia/6536915735560192">Contest: Utopia</a></p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/what-would-a-utopia-actually-look-like/6127498604855296/6144803465871360.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/what-would-a-utopia-actually-look-like/6127498604855296">What would a Utopia actually look like?</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Even Better!</strong>
                                        <p>New and improved logo! Huge improvement over the old one.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/my-new-logo-finally/4799199604064256/6071892406124544.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/my-new-logo-finally/4799199604064256">My New Logo!</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Contest Entry</strong>
                                        <p>A logo created as an entry to a logo contest for Dragon Blaze.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/logo-for-dragon-blaze/5332762163101696/6487799681728512.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/logo-for-dragon-blaze/5332762163101696">Logo For Dragon Blaze</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Time is ticking...</strong>
                                        <p>A graphic of a golden pocket watch. Includes synchronized hour, minute, and second hands!</p>
                                    </div>
                                <img class="program-img" src="https://www.khanacademy.org/computer-programming/tick-tock/5521952741081088/5415874510536704.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/tick-tock/5521952741081088">Tick Tock...</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Masked!</strong>
                                        <p>A useful demonstration of using CSS to mask text with an image.</p>
                                    </div>
                                <img class="program-img" src="https://www.khanacademy.org/computer-programming/masking-test/4689409778089984/4767979787599872.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/masking-test/4689409778089984">Masking test</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>8-bit in Human Form</strong>
                                        <p>An 8-bit dude with fully functional and animated sprites. Free to use!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/bit-guy/5439667853344768/5377423740059648.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/bit-guy/5439667853344768">Bit Guy</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>The Weirdest!</strong>
                                        <p>Perhaps the strangest rendering engine on KA is featured right here, in the Image Labs!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/image-labs/6244951568105472/5964770177400832.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/image-labs/6244951568105472">Image Labs</a>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Series -->
                    <div class="catagory" id="series">
                        <h2 class="label">Series</h2>
                        <div class="wrapper">
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <a href="https://www.khanacademy.org/computer-programming/limit-jump-30-minute-challenge/5272214922280960">30 minutes</a><br>
                                        <a href="https://www.khanacademy.org/computer-programming/limit-jump-30-minute-challenge/5272214922280960">1 hour</a><br>
                                        <a href="https://www.khanacademy.org/computer-programming/limit-jump-3-hour-challenge/5752815454470144">3 hours</a>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/limit-jump-1-hour-challenge/5588343070867456/5149450328555520.png" width="120px">
                                </div>
                                Limit Jump
                            </div>
                        </div>
                    </div>
                    
                    <!-- Libraries -->
                    <div class="catagory" id="libs">
                        <h2 class="label">Libraries</h2>
                        <div class="wrapper">
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Ultimate JS Library</strong>
                                        <p>This library provides LinkedLists, Cameras, and much more.<br>Check it out!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/glib-ultimate-javascript-library/5403094005268480/5311904746520576.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/glib-ultimate-javascript-library/5403094005268480">GLib</a>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Spin-offs -->
                    <div class="catagory" id="spinoffs">
                        <h2 class="label">Spin-offs</h2>
                        <p class="note"></p>
                        <div class="wrapper">
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Blaster ready?</strong>
                                        <p>Shoot hordes of enemies in the completed version KA's most famous shooter: Front Line Delta!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/front-line-v2-epsilon-ft-hootcode/5368019296403456/5306629248466944.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/front-line-v2-epsilon-ft-hootcode/5368019296403456">Front Line Epsilon</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Bunny Bois!</strong>
                                        <p>Breed the surviving-est bunch of rabbits ever to hop the earth to evade the ever hungry wolves.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/rabbits-vs-wolves-scoring/5288294606405632/4717469850419200.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/rabbits-vs-wolves-scoring/5288294606405632">Rabbits VS Wolves</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>The program everyone wanted...</strong>
                                        <p>...The hacked version of Jacob's platformer is finally here!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/run-hacked/5297797615026176/6227940573003776.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/run-hacked/5297797612026176">Run [Hacked]</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Pong...</strong>
                                        <p>A version of PONG X by Kruxe with improved sound tracks.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/pong-x-better-sounds-by-kruxe/5006464727662592/4778254387658752.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/pong-x-better-sounds-by-kruxe/5006464727662592">PONG X by Kruxe</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Toughest of the Tough</strong>
                                        <p>The hardest couple levels of Exit Path you will ever find are right here. You will never defeat them!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/exit-path-my-levels/5969525156577280/6616881436377088.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/exit-path-my-levels/5969525156577280">Exit Path [My Levels]</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Best Build Ever</strong>
                                        <p>Have fun exploring the tunnels, caverns, machines, and houses of MineKhan's most extensive smuggling lair.</p>
                                    </div>
                                <img class="program-img" src="https://www.khanacademy.org/computer-programming/minekhan-ultimate-smuggling-lair/5441620989132800/5749811048300544.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/minekhan-ultimate-smuggling-lair/5441620989132800">Minecraft Smuggling Lair</a>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Simulations -->
                    <div class="catagory" id="simulations">
                        <h2 class="label">Simulations</h2>
                        <div class="wrapper">
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Mesmerizing Math</strong>
                                        <p>Enjoy an interesting and fascinating simulation of the mathematical Fourier Series!</p>
                                    </div>
                                <img class="program-img" src="https://www.khanacademy.org/computer-programming/fourier-series-simulation/5580929925873664/4562593067384832.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/fourier-series-simulation/5580929925873664">Fourier Series</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>3 Demensions</strong>
                                        <p>A collection of rotatable 3D cuboids with face sorting.</p>
                                    </div>
                                <img class="program-img" src="https://www.khanacademy.org/computer-programming/3-d-cubez-no-p3d/5659244457443328/5481087095881728.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/3-d-cubez-no-p3d/5659244457443328">3-D Cubez</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>y = x^2</strong>
                                        <p>A simple graphing calculator able to calculate simple algebraic equations.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/graphing-calc-4-bro/6125438819844096/6091819711676416.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/graphing-calc-4-bro/6125438819844096">Graphing Calc</a>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Tools -->
                    <div class="catagory" id="tools">
                        <h2 class="label">Tools</h2>
                        <div class="wrapper">
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>The Elite</strong>
                                        <p>Create your very own platforming game using this Elite Platformer Engine!</p>
                                    </div>
                                <img class="program-img" src="https://www.khanacademy.org/computer-programming/gdbs-elite-platformer-engine-v01/6604291272294400/5231982305296384.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/gdbs-elite-platformer-engine-v01/6604291272294400">GDB's Elite Platformer Engine</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Command the Text</strong>
                                        <p>An amazing function that allows the stylization of text mid-string.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/awesome-custom-text-functions/6089572132814848/6668348930146304.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/awesome-custom-text-functions/6089572132814848">Awesome Custom Text Functions</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Speediness</strong>
                                        <p>A fast 2D shadow algorithm with real shadows (unlike most raycasters).</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/extremely-fast-2d-raycaster/5333551313797120/5996538915667968.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/extremely-fast-2d-raycaster/5333551313797120">Extremely Fast 2D Raycaster</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Like a Pro</strong>
                                        <p>Easy to use particle system for juicing up your games! Physics and collisions included! </p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/particle-system-pro-v14-use-with-credit/4637363982123008/5072490572890112.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/particle-system-use-with-credit/4637363982123008">Particle System Pro v1.4</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Searching...</strong>
                                        <p>A script that filters out strings based on an search input. Free to use!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/search-script-only-76-lines/4981890601680896/6408822626205696.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/search-script-only-76-lines/4981890601680896">Search Script</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>A List of the Best</strong>
                                        <p>Quickly and easily find KA's greatest games ever created!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/elite-list-its-out/5315736376934400/5393902790262784.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/elite-list-its-out/5315736376934400">Elite List</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>The Largest Library</strong>
                                        <p>Explore the useful functions in KA's largest library! Even includes amazing rendering functions.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/the-function-library/6321270586818560/5211394707767296.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/the-function-library/5577653992374272">The Function Library</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Confused?</strong>
                                        <p>Does <a href="https://www.khanacademy.org/computer-programming/the-function-library/5577653992374272">The Function Library</a> leave you stumped? Explainations provided here!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/docs-for-the-function-library/6741010770509824/6671883975475200.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/docs-for-the-function-library/6741010770509824">Docs for The Function Library</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Time Saving</strong>
                                        <p>A template that contains the basic code a game needs: image loaders, scene management, etc.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/game-template/4670360134696960/6328898598682624.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/game-template/4670360134696960">Game template</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Done the Right Way</strong>
                                        <p>A brief code example of the correct way to do 2D collisions. It's super easy!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/the-right-way-to-do-collisions-i-honestly-dont-know-why-people-dont-get-this-right-its-sooo-easy/4783576808374272/5775336615395328.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/the-right-way-to-do-collisions-i-honestly-dont-know-why-people-dont-get-this-right-its-sooo-easy/4783576808374272">The RIGHT way to do...</a>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Demos -->
                    <div class="catagory" id="demos">
                        <h2 class="label">Demo</h2>
                        <div class="wrapper">
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Elite, but Better</strong>
                                        <p>A demo of Elite Platformer Engine v2. Includes moving blocks, collectables, positional sound, and more!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/demo-elite-platformer-engine-v2/6479768597250048/5447724329025536.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/demo-elite-platformer-engine-v2/6479768597250048">DEMO | Elite Platformer Engine v2</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Compact and Fast</strong>
                                        <p>A demo of a simple, but fast platformer coded in less than 275 lines with clean and commented code.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/efficient-platformer-in-less-than-275-lines-of-code/6638609002872832/4616558943617024.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/efficient-platformer-in-less-than-275-lines-of-code/6638609002872832">Efficient Platformer...</a>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Posters -->
                    <div class="catagory" id="posters">
                        <h2 class="label">Posters</h2>
                        <div class="wrapper">
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>The Hour is Near!</strong>
                                        <p>Front Line Epsilon is about to be released!!!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/front-line-poster/5552698264879104/5044321468252160.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/front-line-poster/5552698264879104">Front Line Poster</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Upgraded</strong>
                                        <p>Attachements are back!</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/a-front-line-epsilon-announcement/6426924627279872/5684380171780096.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/a-front-line-epsilon-announcement/6426924627279872">A Front Line Epsilon Announcement</a>
                            </div>
                        </div>
                    </div>
                    
                    <!-- WIPs -->
                    <div class="catagory" id="wips">
                        <h2 class="label">WIPs</h2>
                        <p class="note">Work In Progress.<br>May not be playable</p>
                        <div class="wrapper">
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>undefined</strong>
                                        <p>This program has been deleted! This was an early version of <a href="https://www.khanacademy.org/computer-programming/epicformer-ft-aesthetic-angel/5688338140315648">EPICFORMER</a></p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/platform-test/5803661176815616/5095028103266304.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/platform-test/5803661176815616">Platform Test</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Pong on the Y</strong>
                                        <p>An attempted recreation of WarioWare's Tower Tennis game.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/towertennis-wip/6744264181563392/6591242782392320.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/towertennis-wip/6744264181563392">TowerTennis</a>
                            </div>
                            <div class="program">
                                <div class="pgm-info">
                                    <div class="pgm-stats">
                                        <strong>Access Denied!</strong>
                                        <p>An interesting but uncompleted mechanic of hacking the code in order to advance through the game.</p>
                                    </div>
                                    <img class="program-img" src="https://www.khanacademy.org/computer-programming/hacker/6143371132551168/6130281986408448.png" width="120px">
                                </div>
                                <a href="https://www.khanacademy.org/computer-programming/hacker/6143371132551168">Hacker</a>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Java -->
                    <div class="catagory" id="java">
                        <h2 class="label">Java Programs</h2>
                        <p class="note">These programs are in the Java Programming Language.<br>They are currently unavailable to the public.</p>
                        <div class="wrapper">
                            <div class="java-program">
                                <h3>Advanced Platformer</h3>
                                <p>Platformer including extremely advanced block types. Includes shooting, checkpoints, portals, and more! Probably my proudest java game.</p>
                            </div>
                            <div class="java-program">
                                <h3>Crate Man</h3>
                                <p>Physics-based puzzle platformer. Includes moving blocks and crates.</p>
                            </div>
                            <div class="java-program">
                                <h3>Mazer</h3>
                                <p>Randomly generates possible mazes. Extremely slow at times.</p>
                            </div>
                            <div class="java-program">
                                <h3>Junkyard Dash</h3>
                                <p>Dodge game with a jumping mechanic added. My first ever java project!</p>
                            </div>
                            <div class="java-program">
                                <h3>Breakout</h3>
                                <p>Classic Breakout game with items based off of KBreakout. Made mostly because I knew I could make breakout better than by bro.</p>
                            </div>
                            <div class="java-program">
                                <h3>GDBCipher</h3>
                                <p>Cipher created and programmed by myself. Used to encrypt the English language, but can be modified for any language.</p>
                            </div>
                            <div class="java-program">
                                <h3>One More Night</h3>
                                <p>3D murder mystery game developed using JMonkeyEngine. Currently a wip.</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="footer">
                        <p>Page last updated on September 2, 2021<br>Developed by GDB @gdbear</p>
                    </div>
                </div>
            </div>
            
            <!-- About -->
            <div id="page3">
                <div class="text-box" id="about-me">
                    <h3>About</h3>
                    <p>I'm a 15 year-old game developer. I love developing and refining game mechanics and effects. My other interests are Airsoft, shooting, and other gun games.</p>
                </div>
                
                <div class="footer">
                    <p>Page last updated on September 2, 2021<br>Developed by GDB @gdbear</p>
                </div>
            </div>
            
            <!-- Blog -->
            <div id="page4">
                
                <div class="note">
                    <p>Subscribe to this blog by posting one period in the <em>Blog Subscription Thread</em>.<br>Thank You!</p>
                </div>
                
                <!-- <pre><code></code></pre> -->
                
                <!-- Posts -->
                <div class="post" id="new-update-program-descriptions">
                    <h3>Website Update!</h3>
                    <h5>May 22, 2021</h5>
                    <p>Hey, what's up folks? It's really been a while</p>
                    <p>Over the past 3 days, I've been working on a much needed update to the <a href="#title" onClick='NavUpdate(["btn1","btn2","btn3","btn4","btn5"],"btn2"); SetPage(2);'>programs page</a>.</p>
                    <p>The update is about a new bubble attached to each program that pops up when you mouse over the program image. Each bubble contains a description of its program.</p>
                    <p>Go check out the new update!</p>
                </div>
                <div class="post" id="try-catch-finally-throw">
                    <h3>Try, catch, finally, and throw</h3>
                    <h5>October 22, 2020</h5>
                    <p>The try statement tests the code the given block of code for errors. If there is an error, it passes the error along to the catch statement.</p>
                    <p>The catch statement <em>always</em> goes directly after a try statement. When try finds an error, catch runs the given block of code.</p>
                    <p>Here's what it should look like:</p>
                    <pre><code>
    try {
        var a = [0, 0, 0, 0];
        println(a[10]);
    }
    catch (e) {
        // 'e' is the error
        println(e);
    }
                    </code></pre>
                    <p>The finally statement is optional, but it always follows directly after a try/catch pair. The finally statement runs the given block of code, no matter what (even if try finds an error).</p>
                    <p>This is what the finally statement (following try/catch) looks like:</p>
                    <pre><code>
    try {
        var a = [0, 0, 0, 0];
        println(a[10]);
    }
    catch (e) {
        println(e);
    }
    finally {
        println("This will always run");
    }
                    </code></pre>
                    <p>The throw statement "throws" a runtime exception (aka error when program is running). This allows the user to halt the program in its tracks with a customizable error. This has nothing to do with try/catch/finally.</p>
                    <p>This is what it looks like in JS:</p>
                    <pre><code>
    throw{message: "This is an error created
        by the programmer"};
                    </code></pre>
                </div>
                
                <div class="footer">
                    <p>Page last updated on January 12, 2021<br>Developed by GDB @gdbear</p>
                </div>
            </div>
            
            <!-- FAQ -->
            <div id="page5">
                <p class="note">All <em>finished questions</em> will be posted here.</p>
                
                <!-- Q&A -->
                <div class="qa">
                    <h4>Q: Can you in a nutshell tell me how you made the buttons on the top of the page?</h4>
                    <p>A: Here's a great tutorial on making webpage buttons by <a href="https://www.khanacademy.org/profile/kaid_514869299829381522514248">FadingPixel</a>. <a href="https://www.khanacademy.org/computer-programming/simple-webpage-with-explanation/5393678927986688">Tutorial Here</a></p>
                </div>
                <div class="qa">
                    <h4>Q: Are you back due to lockdown..or..?</h4>
                    <p>A: Well, before I was learning Java, and I might go inactive again soon depending on when I can download Unreal Engine 4 (graphics engine).</p>
                </div>
                <div class="qa">
                    <h4>Q: How did you make the background?</h4>
                    <p>A: I made a P.JS project with that design. Then I used the screenshot as my background. <a href="https://www.khanacademy.org/computer-programming/cool-background/6337523469533184">Here's the link</a></p>
                </div>
                <div class="qa">
                    <h4>Q: Are you active again?</h4>
                    <p>A: I'm <em>maybe kinda sorta mostly-not</em> active, and I may go completely inactive soon.</p>
                </div>
                <div class="qa">
                    <h4>Q: Where did Front Line Epsilon go? It's not here!</h4>
                    <p>A: Look in the spin-offs section in programs. Front Line Epsilon is a spin-off of Front Line Delta.</p>
                </div>
                
                <div class="footer">
                    <p>Page last updated on January 28, 2021<br>Developed by GDB @gdbear</p>
                </div>
            </div>
        </div>
        
        <!-- Script -->
        <script>
            
            // constants
            var START_PAGE = 1;
            var PAGE_AMOUNT = 5;
            var TOTAL_PROGRAMS = 47;
            var YEARS_ON = 4;
            
            var body = document.querySelector("body");
            //var programWindowDimentions = body.clientWidth+"  X  "+body.clientHeight;
            
            // some helpful functions
            var HTML = function(ID) {
                return document.getElementById(ID);
            };
            var HTMLclass = function(className) {
                return document.getElementsByClassName(className);
            }
            var CSS = function(ID) {
                return HTML(ID).style;
            };
            var Hide = function(ID) {
                CSS(ID).display = "none";
            };
            var Show = function(ID) {
                CSS(ID).display = "inline";
            };
            
            // calculations
            var SetPage = function(page) {
                for (var i = 0; i < PAGE_AMOUNT; i++) {
                    Hide("page"+(i+1));
                }
                Show("page"+page);
                window.scroll(0,0);
            };
            var NavUpdate = function(navs, setnav) {
                for (var i in navs) {
                    HTML(navs[i]).className = "";
                }
                HTML(setnav).className = "active";
                //console.log(HTML(setnav).className);
            };
            var calcScroll = function() {
                if (HTML("html").scrollTop > 170) {
                    CSS("navigation").position = "fixed";
                    CSS("navigation").top = "80px";
                    CSS("navigation").left = "13px";
                } else {
                    CSS("navigation").position = "absolute";
                    CSS("navigation").top = "0px";
                    CSS("navigation").left = "5px";
                }
                if (HTML("html").scrollTop > 170) {
                    CSS("navbar").position = "fixed";
                    CSS("navbar").top = "0px";
                } else {
                    CSS("navbar").position = "absolute";
                    CSS("navbar").top = "170px";
                }
            };
            var setClassHTML = function(className, text) {
                for (var i = 0; i < HTMLclass(className).length; i++) {
                    HTMLclass(className)[i].innerHTML = text;
                }
            }
            var hideSizeNotif = function() {
                document.getElementById("sub-notif").className = "sub-notif-inactive";
            };
            var showSubInstructions = function() {
                document.getElementById("sub-instruct").className = "sub-instruct-active";
            }
            
            //Hide("sub-notif");
            
            SetPage(START_PAGE);
            calcScroll();
            setClassHTML("yrs-on", YEARS_ON);
            HTML("intro-text").innerHTML = TOTAL_PROGRAMS+" Total Programs!";
            
            document.getElementById("sub-notif").className = "sub-notif-active";
            
        </script>
    </body>
</html>








