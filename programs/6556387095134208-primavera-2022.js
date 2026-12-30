<!DOCTYPE html>
<!--
Hello, and Welcome to Primavera 2022

Huge thanks to CoraL for creating the homepage
Huge thanks to Iron Programming for the original contest.

******* ABOUT 
*Primavera was originally hosted by Iron Programming @ncochran2, but Liam K was given permission to host this year
*Primavera means spring in Spanish. As so, Primavera will last most of Spring 2022, so it will likely be a commitment. 
*Primavera consists of 6 individual CHALLENGES, each of which lasts between 2 - 3 weeks. For each challenge, contestants will enter a program into a entry thread. 
*More info about CHALLENGES can be found in the ABOUT page.

******* JOINING
* Want to join? Fill out the JOINING FORM in the program and then go to the tips & thanks of this program and post your code in it. I use the Khan Academy API to grab your comment which automatically adds you to the contest.
* After you do this, make SURE TO SUBSCRIBE TO THE NEWS THREAD IN THE Tips & Thanks as well!
* If you don't subscribe to the NEWS THREAD then you won't get notified when new challenges come out!!!
* IMPORTANT: NOT ALL TEAMS WILL BE AVAILABLE AT ALL TIMES! Depending on what level you sign up as, I use an algorithm to make the teams be roughly fair so just choose from our favorite remaining team(s). IF YOU DON'T like your options, please check back later!

******* Homepages
PYROACH: https://www.khanacademy.org/computer-programming/p/4666576358916096
CLOUDLARK: https://www.khanacademy.org/computer-programming/c/4997254480969728
MOUNTAINTOP: https://www.khanacademy.org/computer-programming/-/5131286787178496
TERRATRICE: https://www.khanacademy.org/computer-programming/t/5839019484168192
BUZZAW: https://www.khanacademy.org/computer-programming/t/4599259457437696
ICICLE: https://www.khanacademy.org/computer-programming/i/5450136602853376

******* Avatars
PYROACH: https://www.khanacademy.org/computer-programming/i/6666600824586240
CLOUDLARK: https://www.khanacademy.org/computer-programming/i/5015008664764416
ICICLE: https://www.khanacademy.org/computer-programming/i/5150326508371968
BUZZAW: https://www.khanacademy.org/computer-programming/i/5792255105449984
TERRATRICE: https://www.khanacademy.org/computer-programming/i/5461615638102016
MOUNTAINTOP:https://www.khanacademy.org/computer-programming/i/5675541818654720

******* Judges & Judging
*Each CHALLENGE, not including the final round or the mini challenges, will be worth up to 10 points.
*Nobody is expected to score a perfect 10. A beginner scoring a 3-4 is expected, while an expert scoring a 7-8 is also expected
*Everybody will be judged on the same scale, so some beginners may score higher than experts.
*If you score well, we may promote you to a higher level

******* Q&A
Can I join any team?
Fill out the JOINING FORM, and the available teams will auto populate. Check back again later if you dont like your selection

Can I get started on the Homepage Challenge now?
Yes you may, in fact, it is recommended!

****** Notes to self
Set up News, judges, and team threads.
Change which program it gets comments from
Everything is going to be all right
-->
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Primavera 2022</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Alegreya+Sans&family=Hubballi&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons+Round">
        
        <!-- Header Styling -->
        <style>
            html {
                font-size: 23px;
            }
            h1, h2, h3 {
                font-family: "Alegreya Sans", "Segoe UI", sans-serif;
            }
            body {
                font-family: "Hubballi", "Segoe UI", sans-serif;
                margin: auto;
                background-color: rgb(250, 250, 250);
                color: rgb(69, 69, 69);
                overflow-x: hidden;
            }
            button {
                font-family: inherit;
                font-size: inherit;
                cursor: pointer;
            }           
            .content {
                padding: 45px 65px;
            }
            .content-box {
                background-color: rgb(250, 250, 250);
                width: 65%;
                margin: 50px auto;
                border-radius:10px;
                border:1px solid gray;
                box-shadow: 2px 10px 10px rgba(50,50,100,0.5);
            }
            .icons {
                font-family: "Material Icons Round";
            }
        </style>
        
        <!-- Parallax Styling -->
        <style>
            .parallax {
                background-size: cover;
                background-repeat: no-repeat;
                display: flex;
                flex-direction: column;
                overflow-x: hidden;
                margin: auto;
            }
            #full-parallax {
                width: 100%; 
                height: 90vh;
                background-image: linear-gradient(to right, rgb(235, 235, 148, 0.5), transparent 50%);
            }
            .full-parallax-img {
                width: 100%;
                height: 90vh;
                position: absolute;
                mix-blend-mode: soft-light;
            }
            #parallax-text {
                position: absolute;
                transform: translate(0%, -50%);
                top: 50%;
                left: 45px;
                width: 180px;
                color: rgb(250, 250, 250);
                text-shadow: 0 0 7px rgb(74, 74, 74);
                z-index: 1;
            }
            #parallax-text hr {
                box-shadow: 0 0 7px rgb(74, 74, 74);
            }
            .mini-parallax {
                background-size: cover;
                background-repeat: no-repeat;
                background-attachment: fixed;
                display: flex;
                flex-direction: column;
                overflow-x: hidden;
                margin:0px;
            }
        </style>
        
        <!-- Menu styling -->
        <style>
            .menu {
                padding: 10px 15px;
                background-image: linear-gradient(to right, transparent, rgb(227, 227, 227, 0.5), rgb(204, 204, 204, 0.7), rgb(227, 227, 227, 0.5), transparent);
                background-color: white;
                display: flex;
                justify-content: space-between;
                position: relative;
                z-index: 15;
            }
            .menu button {
                background-color: transparent;
                border: none;
                color: inherit;
            }
        </style>
        
        <!-- Nav styling -->
        <style>
            #nav-wrapper {
                transform: translate(355px, -61px);
                position: relative;
                z-index: 100;
                transition: 0.7s;
            }
            nav {
                position: fixed;
                top: 0;
                right: 0;
                z-index: 100;
                width: 50%;
                height: 100vh;
                display: flex;
                flex-direction: column;
                align-items: stretch;
                justify-content: space-around;
                background-color: rgb(250, 250, 250, 0.9);
                overflow: hidden;
            }
            nav button {
                background-color: transparent;
                border: none;
                width: 100%;
                height: 100%;
                color: rgb(69, 69, 69);
                transition: 0.5s;
            }
            #close {
                position: fixed;
                top: 0;
                right: 50%;
                z-index: 110;
                background-color: rgb(250, 250, 250, 0.9);
                border: none;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 15px;
                transition: 0.5s;
            }
            #close:hover {
                background-color: rgb(227, 227, 227, 0.9);
            }
            #home-btn:hover {
                background-color: rgb(181, 181, 181, 0.9);
            }
            #joining-btn:hover {
                background-color: rgb(12, 112, 12);
                color: rgb(250, 250, 250);
            }
            #about-btn:hover {
                background-color: rgb(199, 74, 32);
                color: rgb(250, 250, 250);
            }
            #participants-btn:hover {
                background-color: rgb(163, 163, 91);
                color: rgb(250, 250, 250);
            }
            #judges-btn:hover {
                background-color: rgb(15, 159, 161);
                color: rgb(250, 250, 250);
            }
            #scores-btn:hover {
                background-color: rgb(146, 94, 219);
                color: rgb(250, 250, 250);
            }
            #darken {
                background-color: rgb(0, 0, 0, 0.6);
                position: absolute;
                z-index: 25;
                width: 100%;
                height: 100vh;
                display: none;
                opacity: 0;
                transition: 0.7s;
            }
        </style>
        
        <!-- Join form styling -->
        <style>
            .step {
                background-color:white;
                padding:28px;
                transform:scale(1,1);
                transition:transform 0.5s;
                border-radius:20px;
                border: 1px solid rgb(240,240,240);
                box-shadow: 2px 2px 10px rgba(45, 89, 21,0.5);
            }
            .step h2{
                font-size: 1.7rem;
                position:relative;
                top:0px;
                left:0px;
                text-align:center;
                margin:0px;
                margin-bottom:10px;
                color:rgb(27, 107, 27);
            }
            .step p{
                font-size:20px;
                margin:0px;
                text-align:center;
            }
            .step form{
                font-family:Alegreya Sans;
                font-size:20px;
                text-align:center;
                margin-top:10px;
                padding: 10px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
            }
            .step form input, .step form select, #step2Sub, #team{
                font-family:Alegreya Sans;
                text-align:center;
                border:1px solid rgb(15, 159, 161);
                outline: none;
                color:AliceBlue;
                background-color:rgb(59, 156, 111);
                border-radius:5px;
                transform:scale(1,1);
                box-shadow: 2px 2px 10px rgba(72,61,139,0.5);
                transition:transform 0.5s;
                margin: 10px;
                padding: 10px;
                font-size: 1rem;
                cursor: pointer;
            }
            .step form input:hover, #step2Sub:hover, .step:hover, #team:hover{
                transform:scale(1.05);
            }
        </style>
        
        <!-- Thumbnail styling -->
        <style>
            .thumbnails {
                height: 100vh;
                display: flex;
                flex-direction: column;
                justify-content: center;
                padding: 45px 45px;
                color: rgb(250, 250, 250);
            }
            .thumbnails h3, .thumbnails p {
                width: 70%;
                margin: 10px;
            }
            .thumbnails:nth-child(odd) {
                align-items: flex-end;
            }
            .thumbnails h3, .thumbnails p {
                width: 70%;
                margin: 10px;
            }
            .thumbnails a {
                color: inherit;
                text-decoration: none;
            }
            .thumbnails a:after, .back-link:after {
                content: "chevron_right";
                font-family: "Material Icons Round";
                position: absolute;
                padding-left: 0;
                transition: 0.3s;
                font-size: 1.15rem;
            }
            .thumbnails a:hover:after, .back-link:hover:after {
                padding-left: 5px;
            }
            .back-link:after {
                content: "chevron_left";
                padding-left: 5px;
            }
            .back-link:hover:after {
                padding-left: 0;
            }
        </style>
        
        <!-- Participants Styling -->
        <style>
            table{
                width: 85vw;
                justify-content:center;
                display:flex;
                flex-direction:column;
                margin-left: -26px;
            }
            tr{
                height:50px;
                background-image:linear-gradient(to bottom right, rgba(235, 204, 171),rgba(235, 226, 195));
                display:grid;
                grid-template-columns: auto auto auto auto;
                align-items: center;
                align-content: center;
                border: 1px solid rgba(214,169,107);
                padding:20px;
                box-shadow:2px 2px 5px rgba(89, 60, 21,0.5);
                color:rgb(100,50,50);
                margin-bottom:15px;
                font-size:0.8em;
                border-radius:3px;
            }
            tr td img {
                margin-right: 15px;
                background-image:linear-gradient(to bottom right, rgba(247, 234, 188),white);
                padding:10px;
                border: 1px solid rgba(214, 169, 107);
                box-shadow:2px 2px 5px rgba(89, 60, 21,0.5);
                border-radius:100px;
            }
            tr td a{
                text-decoration:none;
            }
            td:first-child{
                justify-content:center;
                display:flex;
                width:60px;
                padding:10px 0px;
                margin:0;
                
            }
            td{
                padding: 25px;
                text-align:center;
                padding-top:15px;
                border-right:1px solid rgba(214, 169, 107);
            }
            td:last-child{
                border-right:none;
            }
            tr:first-child{
                background-image:none;
                border:none;
                box-shadow:none;
                margin:0px;
                padding-top:-5px;
                height:1em;
                font-size:1em;
                width:100vw;
                text-align:center;
                margin-left:-10vw;
                
            }
            th{
                width:22vw;
            }
        </style>
        
        <!-- Page Header styling -->
        <style>
            .page-title {
                width: 100%;
                height: 60vh;
                display: flex;
                justify-content: center;
                align-items: center;
                background-attachment: fixed;
            }
            .circle-div {
                position: absolute;
                border-radius: 100%;
            }
        </style>
        
        <!-- Judge styling -->
        <style>
            .judge-div {
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .judge-div img{
                width:20vw;
            }
            .judge-div a{
                color:darkblue;
            }
            .judge-text {
                margin: 10px;
            }
        </style>
        
        <!-- Leaderoard styling -->
        <style>
            #leaderboard {
                display: grid;
                grid-template-columns: auto auto auto auto auto auto;
                height: 300px;
                align-items: end;
                border-radius: 10px;
            }
            .points-bar {
                width: 90%;
                height: 1px;
                background-color: black;
                position: relative;
            }
            .team {
                display: flex;
                flex-direction: column; 
                align-items: center;
            }
            .team img {
                width: 70px;
            }
        </style>
        
        <!-- Avatars styling -->
        <style>
            .avatars-cont{
                display:flex;
                flex-direction:row;
                width:100vw;
                margin-left:-5.5vw;
            }
            .av-flex{
                 backdrop-filter: blur(5px);
                -webkit-backdrop-filter: blur(5px);
                width:31vw;
                display:flex;
                flex-direction:column;
                background-color:rgba(230,238,245,0.5);
                border-radius:5px;
                margin-right:10px;
                margin-bottom:10px;
                text-align:center;

            }
            .av-flex p{
                text-align:center;
                width:27vw;
                
                
                
            }
            .av-flex img{
                width:15vw;
                margin-left:8vw;
            }
        </style>
        
        <!-- Footer Styling -->
        <style>
            footer {
                background-image: linear-gradient(to right, transparent, rgb(227, 227, 227, 0.5), rgb(204, 204, 204, 0.7), rgb(227, 227, 227, 0.5), transparent);
                min-height: 50vh;
                margin: auto;
                display: grid;
                grid-template-columns: 50% 10% 40%;
                padding: 45px;
            }
            .col {
                margin: 20px;
            }
            .footer-list {
                display: flex;
                flex-direction: column;
            }
            #container {
                margin: auto;
                padding: 0;
                min-height: 100vh;
            }
            .important {
                font-weight: bold;
            }
        </style>
    </head>
    <body>
        <div id="darken"></div>
        
        <!-- Menu Header -->
        <div class="menu">
            <button style="font-size: 1.2rem;" onClick="changePage(1)">Primavera 2022</button>
            <button style="font-size: 1.45rem;" onClick="moveNav('open')"><span class="icons">menu</span></button>
        </div>
        
        <!-- Navigation -->
        <div id="nav-wrapper">
            <button id="close" style="font-size: 1.45rem;" onClick="moveNav('close')"><span class="icons">close</span></button>
            <nav>
                <button id="home-btn" onClick="changePage(1); moveNav('close')">Home</button>
                <button id="about-btn" onClick="changePage(6); moveNav('close')">About</button>
                <button id="joining-btn" onClick="changePage(2); moveNav('close')">Joining</button>
                <button id="participants-btn" onClick="changePage(3); moveNav('close')">Participants</button>
                <button id="judges-btn" onClick="changePage(4); moveNav('close')">Judges</button>
                <button id="scores-btn" onClick="changePage(5); moveNav('close')">Scores</button>
            </nav>
        </div>
        
        <!-- Landing Page -->
        <div class="page">
            <div id="full-parallax" class="parallax">
                <div class="parallax full-parallax-img" style="background-image: url(https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Greta_oto_qtl2.jpg/640px-Greta_oto_qtl2.jpg); transform: scaleX(-1); background-position: 62%;"></div>
                <div class="parallax full-parallax-img" style="background-image: url(https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Pexels-luis-gomes-546819.jpg/640px-Pexels-luis-gomes-546819.jpg)"></div>
                <div id="parallax-text">
                    <h1>Primavera 2022</h1>
                    <hr>
                    <h3>Coding made fun</h3>
                </div>
                <div style="transform: translateY(-100px);">
                    <div style="background-image: linear-gradient(to bottom right, transparent, rgb(135, 135, 51, 0.5), rgb(179, 179, 43, 0.7), rgb(99, 99, 1, 0.5), transparent); width: 103px; height: 101px; position: absolute; top: 233px; left: 45px;"></div>
                    <div style="background-color: rgb(50, 16, 71); width: 163px; height: 159px; position: absolute; top: 389px; left: 17px;"></div>
                    <div style="background-color: rgb(12, 112, 12); width: 163px; height: 143px; position: absolute; top: 172px; left: 130px;"></div>
                    <div style="background-image: linear-gradient(to bottom right, transparent, rgb(137, 214, 197, 0.5), rgb(15, 159, 161, 0.7), rgb(59, 191, 151, 0.5), transparent); width: 103px; height: 101px; position: absolute; top: 396px; left: 134px;"></div>
                    <div style="background-image: linear-gradient(to bottom right, transparent, rgb(255, 255, 255, 0.5), rgb(255, 255, 255, 0.7), rgb(255, 255, 255, 0.5), transparent); width: 193px; height: 185px; position: absolute; top: 269px; left: 71px;"></div>
                </div>
            </div>
            <div class="content">
                <h3>Welcome</h3>
                <p>Primavera is the annual spring coding competition. Originally hosted by Iron Programming, Primavera is the <em>perfect</em> way to improve your coding skills.</p>
            </div>
            <div class="thumbnails mini-parallax" style="background-image: linear-gradient(to bottom right, rgba(227, 79, 79,0.3),rgba(176, 86, 72,1.2)), url(https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Red_Tulips_in_Bloom.JPG/640px-Red_Tulips_in_Bloom.JPG)">
                <h3>About</h3>
                <p>Get up to date on all challenges, dates and deadlines. Be in the know, and help take your team to victory</p>
                <p><a href="javascript:changePage(6)">Learn more</a></p>
            </div>
            <div class="thumbnails mini-parallax" style="background-image: linear-gradient(to bottom right, rgba(178, 207, 178,0.3),rgba(44, 158, 116,1.2)), url(https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Grass_%28field_in_Kstovsky_District%29.jpg/640px-Grass_%28field_in_Kstovsky_District%29.jpg)">
                <h3>Joining</h3>
                <p>Join of six awesome teams made out of programmers ranging from beginners to experts. Teamwork makes the dreamwork!</p>
                <p><a href="javascript:changePage(2)">Join the Fun</a></p>
            </div>
            <div class="thumbnails mini-parallax" style="background-image: linear-gradient(to bottom right, rgba(186, 85, 11,0.3),rgba(18, 43, 255,0.5)), url(https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Amingholamali_Sunflowers_at_sunset_Ormiyeh.JPG/640px-Amingholamali_Sunflowers_at_sunset_Ormiyeh.JPG)">
                <h3>Participants</h3>
                <p>View your personal scores, and look at the participants leaderboard. View the top coders, and see how your scores affect the competition.</p>
                <p><a href="javascript:changePage(3)">Gawk at the Lineup</a></p>
            </div>
            <div class="thumbnails mini-parallax" style="background-image: linear-gradient(to bottom right, rgba(72,61,139,0.3),rgba(86, 173, 164,1.2)), url(https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Caribbean_Sea_-_Long_Exposure.jpg/640px-Caribbean_Sea_-_Long_Exposure.jpg)">
                <h3>Judges</h3>
                <p>With a lineup of top Khan Academy programs, the judges are ready to scrutinize your projects, and declare a victor.</p>
                <p><a href="javascript:changePage(4)">Judge the Judges</a></p>
            </div>
            <div class="thumbnails mini-parallax" style="background-image: linear-gradient(to bottom right, rgba(186, 85, 211,0.3),rgba(18, 43, 255,0.6)), url(https://upload.wikimedia.org/wikipedia/commons/0/0b/Clouds_desktop_background.jpg);" >
                <h3>Scores</h3>
                <p>In the end, only one team can come up on top. See who is in the lead, and learn how much it is going to take, to earn a victory.</p>
                <p><a href="javascript:changePage(5)">Check it out</a></p>
            </div>
            <div class="thumbnails mini-parallax" style="background-image: linear-gradient(to bottom right, rgba(209, 86, 174,0.3),rgba(208, 20, 255,0.6)), url(https://upload.wikimedia.org/wikipedia/commons/d/d3/Bougainvillea_flowers_%28shot_by_Stanley_Bloom%29.jpg);" >
                <h3>Avatars</h3>
                <div class = 'avatars-cont'>
                    <div class='av-flex'>
                    <p>Terratrice</p>
                    <img src = 'https://www.khanacademy.org/computer-programming/i/6237346366373888/latest.png'>
                    </div>
                    <div class='av-flex'>
                    <p>Mountaintop</p>
                    <img src = 'https://www.khanacademy.org/computer-programming/i/4910470125469696/latest.png'>
                    </div>
                    <div class='av-flex'>
                    <p>Buzzaw</p>
                    <img src = 'https://www.khanacademy.org/computer-programming/i/4623661504020480/latest.png'>
                    </div>
                </div>
                <div class = 'avatars-cont'>
                    <div class='av-flex'>
                    <p>Icicle</p>
                    <img src = 'https://www.khanacademy.org/computer-programming/i/5092526457503744/latest.png'>
                    </div>
                    <div class='av-flex'>
                    <p>Pyroach</p>
                    <img src = 'https://www.khanacademy.org/computer-programming/i/4755975929118720/latest.png'>
                    </div>
                    <div class='av-flex'>
                    <p>Cloudlark</p>
                    <img src = 'https://www.khanacademy.org/computer-programming/i/4837012729380864/latest.png'>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Join Page -->
        <div class="page">
            <div class="page-title" style="background-image: linear-gradient(to bottom right, transparent, rgb(39, 171, 24, 0.5), rgb(95, 148, 95, 0.7), rgb(78, 158, 69, 0.5), transparent);">
                <h3 style="position: absolute; left: 25%; font-size: 2.1rem; z-index: 2; color: rgb(220, 255, 214); text-shadow: 0 0 12px rgb(29, 110, 0);">Joining</h3>
                <div class="circle-div" style="width: 70px; height: 70px; background-color: rgb(0, 105, 19); top: 290px; left: 227px;"></div>
                <div class="circle-div mini-parallax" style="width: 200px; height: 200px; top: 143px; left: 228px; background-image: linear-gradient(to bottom right, transparent, rgb(7, 112, 0, 0.5), rgb(70, 156, 46, 0.7), rgb(24, 84, 20, 0.5), transparent), url(https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Computer_developer.jpg/640px-Computer_developer.jpg);"></div>
                <div class="circle-div" style="width: 100px; height: 100px; background-color: rgb(11, 156, 38); top: 171px; left: 204px;"></div>
                <div class="circle-div mini-parallax" style="width: 50px; height: 50px; top: 171px; left: 183px; background-image: url(https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Grass_%28field_in_Kstovsky_District%29.jpg/640px-Grass_%28field_in_Kstovsky_District%29.jpg);"></div>
            </div>
            <div class="content">
                <p>Joining is closed to all unless you have been in prior contact with Liam K.</p>
                <br><br>
                <!--
                <div class='step' id='step-1'>
                    <h2>Step 1</h2>
                    <br>
                    <p>
                        What is your level of expertise?
                    </p>
                    <br>
                    <form action='javascript:findTeams();'>
                        <select id='level'>
                            <option value='0'>Beginner</option>
                            <option value='1'>Familiar</option>
                            <option value='2'>Intermediate</option>
                            <option value='3'>Advanced</option>
                            <option value='4'>Expert</option>
                            
                        </select>
                        <input type="submit" value="Submit">
                    </form>
                </div>
                -->
                
            </div>
        </div>
        
        <!-- Participants Page -->
        <div class="page">
            <div class="page-title" style="background-image: linear-gradient(to bottom right, transparent, rgb(171, 156, 25, 0.5), rgb(186, 162, 77, 0.7), rgb(191, 183, 74, 0.5), transparent);">
                <h3 style="position: absolute; top: 20%;  font-size: 2.1rem; z-index: 2; color: rgb(255, 241, 207); text-shadow: 0 0 12px rgb(110, 99, 0);">Participants</h3>
                <div class="circle-div" style="width: 120px; height: 120px; top: 198px; left: 140px; background-color: rgb(237, 183, 35)"></div>
                <div class="circle-div mini-parallax" style="background-image: linear-gradient(to bottom right, rgba(214, 196, 133,0.5),rgba(130, 93, 24,0.7)), url(https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/ComputerProgrammer.jpg/640px-ComputerProgrammer.jpg); width: 170px; height: 170px; top: 206px; left: 259px"></div>
                <div class="circle-div mini-parallax" style="background-image: linear-gradient(to bottom right, rgba(186, 85, 11,0.3),rgba(18, 43, 255,0.5)), url(https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Amingholamali_Sunflowers_at_sunset_Ormiyeh.JPG/640px-Amingholamali_Sunflowers_at_sunset_Ormiyeh.JPG); width: 70px; height: 70px; top: 190px; left: 103px"></div>
                <div class="circle-div" style="width: 50px; height: 50px; top: 249px; left: 236px; background-color: rgb(150, 118, 36)"></div>
                <div class="circle-div" style="width: 80px; height: 80px; top: 181px; left: 391px; background-color: rgb(240, 212, 141)"></div>
            </div>
            <div class="content">
                <p>Click on the headers to sort the participants. You can view your individual scores here.</p>
                <table id='participants'>
                     <tr>
                        <th onClick = 'javascript:sortByTeam()'>Team</th>
                        <th onClick = 'javascript:void 0'>Name</th>
                        <th onClick = 'javascript:void 0'>Level</th>
                        <th onClick = 'javascript:void 0'>Points</th>
                    </tr>
                </table>
            </div>
        </div>
        
        <!-- Judges Page -->
        <div class="page">
            <div class="page-title" style="background-image: linear-gradient(to bottom right, transparent, rgb(25, 52, 171, 0.5), rgb(77, 136, 184, 0.7), rgb(73, 91, 189, 0.5), transparent);">
                <div class="circle-div" style="width: 100px; height: 100px; top: 249px; left: 207px; background-color: rgb(30, 74, 140)"></div>
                <div class="circle-div mini-parallax" style="background-image: linear-gradient(to bottom right, rgba(145, 147, 255,0.3),rgba(18, 43, 255,0.5)), url(https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Caribbean_Sea_-_Long_Exposure.jpg/640px-Caribbean_Sea_-_Long_Exposure.jpg); width: 70px; height: 70px; top: 212px; left: 184px"></div>
                <div class="circle-div" style="width: 100px; height: 100px; top: 131px; left: 207px; background-color: rgb(141, 179, 240)"></div>>
                <div class="circle-div mini-parallax" style="background-image: linear-gradient(to bottom right, rgba(11, 71, 184,0.3),rgba(18, 43, 255,0.5)), url(https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Programming_code.jpg/640px-Programming_code.jpg); width: 150px; height: 150px; top: 162px; left: 246px"></div>
                <h3 style="position: absolute; right: 30%; font-size: 2.1rem; z-index: 2; color: rgb(209, 240, 255); text-shadow: 0 0 12px rgb(0, 20, 110);">Judges</h3>
            </div>
            <div class="content">
                <p>Take a look at our <em>AMAZING</em> judges.</p>
                <div class="judge-div">
                    <img src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/avatars/leaf-orange.png" alt="judge's avatar">
                    <div class="judge-text">
                        <p><a href="https://www.khanacademy.org/profile/SpencerKuan" target='_blank'>SpencerKuan</a></p>
                        <p>Best known for his awesome 3D programs, Spencer is an expert at computer programming</p>
                    </div>
                </div>
                <div class="judge-div">
                    <img src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/avatars/leaf-orange.png" alt="judge's avatar">
                    <div class="judge-text">
                        <p><a href="https://www.khanacademy.org/profile/JSCoder16" target='_blank'>JSCoder</a></p>
                        <p>JSCoder is great at many things, including 3D games, PJS, and HTML =]</p>
                    </div>
                </div>
                <div class="judge-div">
                    <img src="https://cdn.kastatic.org/images/avatars/svg/area-52-yellow.svg" alt="judge's avatar">
                    <div class="judge-text">
                        <p><a href="https://www.khanacademy.org/profile/wasis77" target='_blank'>LC</a></p>
                        <p>Having already hosted a competition of his own, LC is ready to take on Primavera</p>
                    </div>
                </div>
                <div class="judge-div">
                    <img src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/avatars/primosaur-tree.png" alt="judge's avatar">
                    <div class="judge-text">
                        <p><a href="https://www.khanacademy.org/profile/corinfist" target='_blank'>Corin Fist</a></p>
                        <p>Red hot after a close second place CoC finish, Corin is one of the greatest Khan coders of all time.</p>
                    </div>
                </div>
                <div class="judge-div">
                    <img src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/avatars/starky-ultimate.png" alt="judge's avatar">
                    <div class="judge-text">
                        <p><a href="https://www.khanacademy.org/profile/abhijitbiswas07" target='_blank'>Liftoff Studios</a></p>
                        <p>An experienced judge, Liftoff has been a part of many previous competitions.</p>
                    </div>
                </div>
                <div class="judge-div">
                    <img src="https://cdn.kastatic.org/images/avatars/svg/sneak-peak-purple.svg" alt="judge's avatar">
                    <div class="judge-text">
                        <p><a href="https://www.khanacademy.org/profile/kaid_363667774724785949031034" target='_blank'>CoraL</a></p>
                        <p>In addition to designing the homepage, Cora is one of the top KA web devs.</p>
                    </div>
                </div>
                <div class="judge-div">
                    <img src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/avatars/starky-ultimate.png" alt="judge's avatar">
                    <div class="judge-text">
                        <p><a href="https://www.khanacademy.org/profile/Multiverse12" target='_blank'>Multiverse</a></p>
                        <p>Multiverse is an amazing graphics designer.</p>
                    </div>
                </div>
                <div class="judge-div">
                    <img src="https://cdn.kastatic.org/images/avatars/svg/scuttlebug-blue.svg" alt="judge's avatar">
                    <div class="judge-text">
                        <p><a href="https://www.khanacademy.org/profile/MuhamedFazl" target='_blank'>CtmGamer</a></p>
                        <p>CtmGamer is a great game dev with a diverse skillset. </p>
                    </div>
                </div>
                <div class="judge-div">
                    <img src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/avatars/aqualine-seedling.png" alt="judge's avatar">
                    <div class="judge-text">
                        <p><a href="https://www.khanacademy.org/profile/bhavjitChauhan" target='_blank'>Aliquis</a></p>
                        <p>Aliquis is an all around great programmer, with the skills to be a great judge.</p>
                    </div>
                </div>
                <div class="judge-div">
                    <img src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/avatars/starky-seedling.png" alt="judge's avatar">
                    <div class="judge-text">
                        <p><a href="https://www.khanacademy.org/profile/fluxxflexx" target='_blank'>Flux</a></p>
                        <p>Flux, who mainly works in PJS, is an expert coder.</p>
                    </div>
                </div>
                <div class="judge-div">
                    <img src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/avatars/leaf-blue.png" alt="judge's avatar">
                    <div class="judge-text">
                        <p><a href="https://www.khanacademy.org/profile/FifthStateOfMatter" target='_blank'>FifthStateOfMatter</a></p>
                        <p>FifthStateOfMatter is proficient at many things, including advanced 3D raytracing.</p>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Leaderboard Page -->
        <div class="page">
            <div class="page-title" style="background-image: linear-gradient(to bottom right, transparent, rgb(86, 25, 171, 0.5), rgb(140, 77, 184, 0.7), rgb(112, 73, 189, 0.5), transparent);">
                <div class="circle-div" style="width: 100px; height: 100px; top: 189px; left: 129px; background-color: rgb(72, 30, 138)"></div>
                <div class="circle-div" style="width: 100px; height: 100px; top: 103px; left: 226px; background-color: rgb(210, 141, 240)"></div>>
                <div class="circle-div mini-parallax" style="background-image: linear-gradient(to bottom right, rgba(186, 85, 211,0.3),rgba(18, 43, 255,0.6)), url(https://upload.wikimedia.org/wikipedia/commons/0/0b/Clouds_desktop_background.jpg); width: 70px; height: 70px; top: 158px; left: 184px"></div>
                <div class="circle-div mini-parallax" style="background-image: linear-gradient(to bottom right, rgba(118, 11, 184,0.3),rgba(91, 20, 255,0.5)), url(https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Program.png/640px-Program.png); width: 150px; height: 150px; top: 134px; left: 303px"></div>
                <h3 style="position: absolute; font-size: 2.1rem; z-index: 2; color: rgb(233, 224, 255); text-shadow: 0 0 12px rgb(55, 0, 110);">Scores</h3>
            </div>
            <div class="content">
                <p >Check out the rankings of the current challenge.</p>
                <div id="leaderboard"></div>
            </div>
        </div>
        
        <!-- About Page -->
        <div class="page parallax" style="width: 100%; min-height: 100vh; background-image: linear-gradient(to bottom right, rgba(224, 194, 45,0.3),rgba(199, 94, 37,1.2)), url(https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Red_Tulips_in_Bloom.JPG/640px-Red_Tulips_in_Bloom.JPG);">
            <div class="content content-box">
                <h3 style='color:rgb(105, 0, 0);'>About</h3>
                <p>Welcome to Primavera 2022!</p>
                <p>Iron Programming may be gone, but the competition that you love is back for business.</p>
                <p> If you haven't done it already, <a href="javascript:changePage(2)" style="text-decoration: none; color: rgb(105, 0, 0)">Sign up</a> now to get started!</p>
                <p>All themes are optional, but we would prefer if they are followed. All entries are worth up to 10 points.</p>
                <h3 style='color:rgb(105, 0, 0)'>Deadlines & Challenges</h3>
                
                <p><b>Homepage Challenge</b><br><br>
                    Every great team needs a leader. Create a homepage for your team, and the creator of the best one will become the Team Captain. <em>15/10/5</em> points will be handed out for the top 3 entries.<br><br><em> Deadline: 3/21/22 </em>
                </p>
                <p><b>Coding is Magic Challenge</b><br><br>Coding is magical, and your goal for this challenge is to bring some magic to the hotlist. Maybe make a magically themed game, or experiment with a new concept. However you interpret it, let's make some magic!<br><br><em> Deadline: 4/4/22 </em>
                </p>
                <p><b>Team Themed</b><br><br>This challenge is a repeat from last year, but we decided to bring it back. Create a program based on your teams avatar. Maybe you make a webpage explaining it's origins, or a game with it as the main character. Now is the time to show your team spirit!<br><br><em> Deadline: 4/18/22 </em>
                </p>
                <p><b>Languages of Learning</b><br><br>Are you a game developer? In this challenge, we ask that you learn  some html. Are you a great web dev? Play around in pjs! The goal of this challenge is to use a language or library that you normally would not use!<br><br><em> Deadline: 5/2/22 </em>
                </p>
                <p><b>3 Week Marathon</b><br><br>This challenge is a week longer than the rest, because we want you to create something with pizazz! Along the way, you can also enter into 3 mini challenges, each worth half points of normal.<br><br><em> Deadline: 5/23/22 </em>
                </p>
                <p><b>Grand Finale</b><br><br>Part of being a team means working together. In this challenge, your entire team will collaborate to create 5 projects. We hope to see you demonstrate whether or not you have what it takes to win!<br><br><em> Deadline: 6/8/22 </em>
                </p>
                
                <p><b><a href="javascript:changePage(1)" class="back-link" style="text-decoration: none; color: rgb(105, 0, 0)">Back</a></b></p>
            </div>
        </div>
        
        <!-- Footer -->
        <footer>
            <div class="col">
                <p><span class="important">Primavera</span> was originally hosted by <a href="https://www.khanacademy.org/profile/kaid_1167371439589851086940548/">Iron Programming</a>, but is currently being hosted by <a href="https://www.khanacademy.org/profile/kaid_160653079463992085090428/">Liam K.</a> The page was created by <a href="https://www.khanacademy.org/profile/kaid_363667774724785949031034/">CoraL</a>.</p>
            </div>
            <hr>
            <div class="col">
                <h4>Pages</h4>
                <div class="footer-list">
                    <a href="javascript:changePage(1)">Home</a>
                    <a href="javascript:changePage(6)">About</a>
                    <a href="javascript:changePage(2)">Joining</a>
                    <a href="javascript:changePage(3)">Participants</a>
                    <a href="javascript:changePage(4)">Judges</a>
                    <a href="javascript:changePage(5)">Scores</a>
                    <a href="javascript:createParticipantsList();">For Liam</a>
                </div>
            </div>
        </footer>
        
        <script src="https://ajax.googleapis.com/ajax/libs/jquery/2.1.4/jquery.min.js"></script>
        
        <!-- Change Page script -->
        <script>
            var page = document.getElementsByClassName("page");
            function changePage(index) {
                for(var i=0; i < page.length; i++) {
                    page[i].style.display = "none";
                    page[index-1].style.display = "block";
                }
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                })
            }
            changePage(1);
        </script>
        
        <!-- Parallax Script - Credit to Quinn Hardbrook -->
        <script>
            /*Credit to Quinn Hardbrook (@stranothus) for this. All credit in the tag below goes to him.*/
            var parallax = document.querySelectorAll(".parallax");
            function scrollParallax() {
                parallax.forEach(function(e) {
                    if (-e.getBoundingClientRect().top > 0) {
                        e.style.backgroundPositionY = (-e.getBoundingClientRect().top) + "px";
                    } else {
                        e.style.backgroundPositionY = "0px"
                    }
                });
            }
            window.addEventListener("scroll", scrollParallax);
            scrollParallax();
        </script>
        
        <!-- Navigation script -->
        <script>
            var nav = document.getElementById("nav-wrapper");
            var darken = document.getElementById("darken")
            function moveNav(direction) {
                if (direction == 'open') {
                    nav.style.transform = "translate(0, -61px)";
                    darken.style.display = "block";
                    setTimeout(function() {
                        darken.style.opacity = "1";
                    }, 1)
                    document.body.style.overflow = "hidden";
                } else if (direction == 'close') {
                    nav.style.transform = "translate(355px, -61px)"
                    darken.style.opacity = "0";
                    setTimeout(function() {
                        darken.style.display = "none";
                    }, 700)
                    document.body.style.overflowY = "auto";
                } else {
                    alert("Oops, that is not a valid parameter for this function!")
                }
            }
        </script>
        
        <!-- Join Form -->
        <script type>
            var lvl;
            var team;
            function copyStringToClipboard (str) {
               // Create new element
               var el = document.createElement('textarea');
               // Set value (string to be copied)
               el.value = str;
               // Set non-editable to avoid focus and move outside of view
               el.setAttribute('readonly', '');
               el.style = {position: 'absolute', left: '-9999px'};
               document.body.appendChild(el);
               // Select text inside element
               el.select();
               // Copy text to clipboard
               document.execCommand('copy');
               // Remove temporary element
               document.body.removeChild(el);
            }
            var findTeams = function(){
                lvl = document.getElementById('level').value;
                var possibleTeams = ['Terratrice','Mountaintop','Buzzaw','Icicle','Pyroach','Cloudlark']
                
                var possibleTeams = [{name:'Terratrice',npt:0},{name:'Mountaintop',npt:0}, {name:'Buzzaw',npt:0},{name:'Icicle',npt:0},{name:'Pyroach',npt:0},{name:'Cloudlark' ,npt:0}];
                var yourLevel = [];
                var numContestants = [];
                for(var i = 0; i < comments.length; i ++){
                    if(comments[i][2].toString() === lvl.toString()){
                        yourLevel.push(comments[i]);
                        
                    }
                }
                for(var i = 0; i < yourLevel.length; i ++){
                    var ind;
                    switch(yourLevel[i][1]){
                        case 'Terratrice':
                            ind = 0;
                        break;
                        case 'Mountaintop':
                            ind = 1;
                        break;
                        case 'Buzzaw':
                            ind = 2;
                        break;
                        case 'Icicle':
                            ind = 3;
                        break;
                        case 'Pyroach':
                            ind = 4;
                        break;
                        case 'Cloudlark':
                            ind = 5;
                        break;
                    }
                    
                    possibleTeams[ind].npt ++;
                }
                

                var n = Infinity;
                for(var i = 0; i < possibleTeams.length; i ++){
                    if(possibleTeams[i].npt < n  ){
                        n = possibleTeams[i].npt;
                    }
                }
                for(var i = possibleTeams.length - 1; i >= 0; i --){
                    if(/*possibleTeams[i].npt !== n || */( possibleTeams[i].name === 'Terratrice' || possibleTeams[i].name === 'Buzzaw' || possibleTeams[i].name === 'Mountaintop' || possibleTeams[i].name === 'Pyroach'  )){
                        possibleTeams.splice(i,1);
                    
                    }
                }
                
                var step = document.getElementById('step-1');
                step.innerHTML = "<h2>Step 2</h2>";
                step.innerHTML += "<br><p>Choose your team.</p><br>";
                var o = "";
                for(let i = 0; i < possibleTeams.length; i ++){
                    o += "<option>"+possibleTeams[i].name+"</option>";
                }
                step.innerHTML += "";
                
                step.innerHTML +=""
                step.innerHTML += "<form action='javascript:copied();'><select id='team'>"+o+"</select><input id='step2Sub'type='submit' value='Submit' onClick='javascript:copied()'></form>";
                
                
            };
            var copied = function(){
                team = document.getElementById('team').value;
                var step = document.getElementById('step-1');
                step.innerHTML = '<h2 class="linearGrad">Step 3</h2>';
                
                step.innerHTML += '<br><p style="text-align:left; margin:0px 25px;"><b>Copied your join code to your clipboard.</b> Now go paste it anywhere in the tips and thanks, and post a comment in your teams chat thread. You can get started on the first challenge anytime you like.</p>'
                
                var string = '~["","' + team + '",'+ lvl +']~'
                copyStringToClipboard(string);
            };
            
        </script>
        
        <!-- Create an Object of paThrticipants-->
        <script type>
            var at = 0;
            var comments = [];
            
            
            var participants = {
    kaid_639291037700385781852565:{
        name:"Gray Wolf 🐺",
        level:4,
        points:49.45,
        team:"Buzzaw"
    },
kaid_1075322271131312408513109:{
        name:"DC29",
        level:1,
        points:22.9,
        team:"Terratrice"
    },
kaid_505781336464369123733962:{
        name:"M&M",
        level:1,
        points:11.55,
        team:"Cloudlark"
    },
kaid_1161636173501911064328685:{
        name:"Paperwad",
        level:3,
        points:18.950000000000003,
        team:"Terratrice"
    },
kaid_964737915837336217746208:{
        name:"VEXCESS #BringBackBackgrounds",
        level:4,
        points:5.1,
        team:"Cloudlark"
    },
kaid_1166193792198469906754627:{
        name:"Doctor137",
        level:4,
        points:41.87499999999999,
        team:"Icicle"
    },
kaid_327391748191379359037953:{
        name:"TheDoughSmith",
        level:3,
        points:7.75,
        team:"Cloudlark"
    },
kaid_51518766668545629580011:{
        name:"ΛGΞПТ Ж",
        level:3,
        points:22.700000000000003,
        team:"Pyroach"
    },
kaid_261723798353502715735166:{
        name:"angel",
        level:2,
        points:14.05,
        team:"Cloudlark"
    },
kaid_0134784703475458041734319:{
        name:"M-M-123 #PyroachFTW #SaveEarth",
        level:0,
        points:21.65,
        team:"Pyroach"
    },
kaid_1011083102106667074179175:{
        name:"ᕈΞRςΨJ𝚫CϏSΩΠ",
        level:1,
        points:0,
        team:"Buzzaw"
    },
kaid_1016773668644199674986973:{
        name:"Anton Logathro #Cloudlark",
        level:1,
        points:11.25,
        team:"Cloudlark"
    },
kaid_101904269317089495055459:{
        name:"NL#Midsane",
        level:2,
        points:23.65,
        team:"Buzzaw"
    },
kaid_103000698141866290580261:{
        name:"Jake K.",
        level:2,
        points:31.249999999999996,
        team:"Mountaintop"
    },
kaid_1032245658252166961795925:{
        name:"BirdySparrowCatcher",
        level:2,
        points:16.25,
        team:"Terratrice"
    },
kaid_1034915575939308229240686:{
        name:"The Blue Axolotl #Pyroach",
        level:2,
        points:14.450000000000001,
        team:"Pyroach"
    },
kaid_1037904081391187080498507:{
        name:"ski",
        level:4,
        points:13.25,
        team:"Mountaintop"
    },
kaid_1038216459244716453782701:{
        name:"Whitefox",
        level:1,
        points:0,
        team:"Terratrice"
    },
kaid_1042119038101192699910361:{
        name:"Number Ghost ✝︎",
        level:3,
        points:17.85,
        team:"Buzzaw"
    },
kaid_104406289574754649887559:{
        name:"Canada Goose",
        level:2,
        points:35.800000000000004,
        team:"Terratrice"
    },
kaid_1048065318533539730287122:{
        name:"Fer Fer",
        level:1,
        points:19,
        team:"Mountaintop"
    },
kaid_1077077685654678878412920:{
        name:"Virtuosa ✝",
        level:2,
        points:30.65,
        team:"Cloudlark"
    },
kaid_1091820158849429237197523:{
        name:"nathanTiPrograming",
        level:3,
        points:21.15,
        team:"Mountaintop"
    },
kaid_1113615413281215230618280:{
        name:"TΞMPΞST",
        level:1,
        points:0,
        team:"Pyroach"
    },
kaid_179150728161371935159799:{
        name:"SecretCoder",
        level:2,
        points:30.15,
        team:"Icicle"
    },
kaid_1118387647375615687087981:{
        name:"Ⲧⲏⲉ_Ⲣⲁꞅⲁⲇⲟⲭ",
        level:3,
        points:0,
        team:"Icicle"
    },
kaid_1122358641061010013832844:{
        name:"No Name",
        level:2,
        points:13.85,
        team:"Mountaintop"
    },
    kaid_375460112550893828689953:{
        name:"Bearkirb",
        level:2,
        points:9.4,
        team:"Mountaintop"
    },
kaid_1131966501475413360362808:{
        name:"pkumar.2028",
        level:0,
        points:0,
        team:"Pyroach"
    },
kaid_3550040499775075061747637:{
        name:"bravo bravo",
        level:4,
        points:10.0,
        team:"Mountaintop"
    },
kaid_1132017775335041436514412:{
        name:"Vall Hasak",
        level:1,
        points:0,
        team:"Cloudlark"
    },
kaid_1132918232235089180604181:{
        name:"Safi'Jiiva",
        level:1,
        points:7.85,
        team:"Mountaintop"
    },
kaid_1133012011033041084117305:{
        name:"Chernobyl",
        level:1,
        points:2.75,
        team:"Pyroach"
    },
kaid_1133908027650575637966236:{
        name:"TheNerd #Cloudlark",
        level:2,
        points:5.55,
        team:"Cloudlark"
    },
kaid_1134019163347153256848806:{
        name:"Epic Coder",
        level:0,
        points:12.274999999999999,
        team:"Icicle"
    },
kaid_1147203686851293375515766:{
        name:"Kestron",
        level:4,
        points:17.7,
        team:"Terratrice"
    },
kaid_1150482214735950166694957:{
        name:"stuff",
        level:0,
        points:2.8,
        team:"Icicle"
    },
kaid_1154433418082391458150393:{
        name:"SP",
        level:3,
        points:6.85,
        team:"Mountaintop"
    },
kaid_1158151708046610819094209:{
        name:"Galaxy027❤",
        level:2,
        points:0,
        team:"Buzzaw"
    },
kaid_736607703047525558741282:{
        name:"Henry",
        level:2,
        points:15.7,
        team:"Cloudlark"
    },
kaid_1163855360819977242112806:{
        name:"CalvinatorIA",
        level:0,
        points:4.6,
        team:"Mountaintop"
    },
kaid_1169025940501780065143252:{
        name:"JacenFo",
        level:2,
        points:4.1,
        team:"Buzzaw"
    },
kaid_1186023841189292010723563:{
        name:"DudeCoolDJE",
        level:0,
        points:2.7,
        team:"Mountaintop"
    },
kaid_1186999891368828698495082:{
        name:"Aqualiner",
        level:1,
        points:0,
        team:"Icicle"
    },
kaid_1191657490399007636732524:{
        name:"ʙ.ᴄ ꜱᴛᴜᴅɪᴏ",
        level:3,
        points:14.15,
        team:"Pyroach"
    },
kaid_1191832568232610683566773:{
        name:"Vortex #Mountaintop",
        level:2,
        points:26.5,
        team:"Mountaintop"
    },
kaid_1203892401328020435206185:{
        name:"🌕Ͼαs϶y🌑",
        level:2,
        points:0,
        team:"Mountaintop"
    },
kaid_1207229355258650606722553:{
        name:"⅃ɅᑕΩᗷ SᗯɅΠTΩΠ",
        level:1,
        points:3.9,
        team:"Buzzaw"
    },
kaid_152001697594491596315653:{
        name:"proGamer194",
        level:2,
        points:12.25,
        team:"Pyroach"
    },
kaid_152917881906477482126765:{
        name:"Dominic R. [BIO]",
        level:2,
        points:30.974999999999998,
        team:"Terratrice"
    },
kaid_16165259528380007032964:{
        name:"Stephen Killillay",
        level:2,
        points:0,
        team:"Cloudlark"
    },
kaid_1627777750684705970324977:{
        name:"NinjaX",
        level:2,
        points:0,
        team:"Mountaintop"
    },
kaid_171325869999745991736082:{
        name:":/",
        level:3,
        points:18.299999999999997,
        team:"Pyroach"
    },
kaid_174620599098233073374167:{
        name:"ÐoɠIovɛɼ",
        level:1,
        points:22.6,
        team:"Mountaintop"
    },
kaid_1757984878963275457143602:{
        name:"BoredBetryedme#MountainTopFTW",
        level:2,
        points:0,
        team:"Mountaintop"
    },
kaid_181347277586755253749920:{
        name:"Kineto #Buzzaw",
        level:1,
        points:5,
        team:"Buzzaw"
    },
kaid_187601883110082399903630:{
        name:"HappyElephants",
        level:2,
        points:3.45,
        team:"Cloudlark"
    },
kaid_30369373396536161666048:{
        name:"Mandalore",
        level:2,
        points:1.7,
        team:"Buzzaw"
    },
kaid_194923392893158063997634:{
        name:"Mojo1000",
        level:3,
        points:18.3,
        team:"Buzzaw"
    },
kaid_19721081897200672399859:{
        name:"21262",
        level:3,
        points:34.15,
        team:"Pyroach"
    },
kaid_200170237971001069479684:{
        name:"Classified",
        level:2,
        points:0,
        team:"Mountaintop"
    },
kaid_201004688821985122537481:{
        name:"ŁąƶƹřŁƹǥƹɲȡ ¥ ȿ #Rl #TM",
        level:2,
        points:0,
        team:"Mountaintop"
    },
kaid_211838678972294429517313:{
        name:"Fire Wolf #Terratrice [Offline]",
        level:2,
        points:6.3,
        team:"Terratrice"
    },
kaid_21815918665385404677508:{
        name:"Ace",
        level:2,
        points:27.65,
        team:"Pyroach"
    },
kaid_2551374668998316968030309:{
        name:"ΞΠd乇ʀ#ENDER HΛVEN",
        level:0,
        points:8.375,
        team:"Icicle"
    },
kaid_21958308040404516414315:{
        name:"Noisy  #goMountaintop",
        level:1,
        points:0,
        team:"Mountaintop"
    },
kaid_220177803434047925387028:{
        name:"Nemo",
        level:0,
        points:0,
        team:"Cloudlark"
    },
kaid_222717187751906000454764:{
        name:"☢MR. NUCLEAR RETURNS!☢",
        level:1,
        points:0,
        team:"Icicle"
    },
kaid_2298263796310006197020196:{
        name:"Digitsofpi #teamBuzzaw",
        level:1,
        points:0,
        team:"Buzzaw"
    },
kaid_3217940365306026165172647:{
        name:"TheWriteTale",
        level:1,
        points:8.1,
        team:"Icicle"
    },
kaid_2405678303754383680442419:{
        name:"Kushie Bun #CloudiesFTW",
        level:1,
        points:0,
        team:"Cloudlark"
    },
kaid_506552554538419290213769:{
        name:"Raymondarian",
        level:2,
        points:1.5,
        team:"Icicle"
    },
kaid_247309153820624482456131:{
        name:"🔥 🔥丂ﾑ√ﾑム乇🔥🔥",
        level:1,
        points:0,
        team:"Buzzaw"
    },
kaid_266680190552408079395027:{
        name:"Dark Feather #Cloudlark",
        level:1,
        points:11.05,
        team:"Cloudlark"
    },
kaid_279939673354625726885274:{
        name:"Pacotheflareon",
        level:0,
        points:0,
        team:"Terratrice"
    },
kaid_287661105799232762144759:{
        name:"RedSus #Buzzaw",
        level:3,
        points:24.85,
        team:"Buzzaw"
    },
kaid_291975009102844517362394:{
        name:"Mr. Winston™",
        level:2,
        points:8.5,
        team:"Icicle"
    },
kaid_309100338019298071185179:{
        name:"DRAGON KING",
        level:0,
        points:3.3499999999999996,
        team:"Buzzaw"
    },
kaid_3114238858252695899113181:{
        name:"Progress Productions #Buzzaw",
        level:1,
        points:8.15,
        team:"Buzzaw"
    },
kaid_315137898193864138207596:{
        name:"0.001 chance of activity Clara#IciceFTW",
        level:2,
        points:17.15,
        team:"Icicle"
    },
kaid_315790871707087124079950:{
        name:"Speedy",
        level:1,
        points:8.85,
        team:"Cloudlark"
    },
kaid_316226667831893513878388:{
        name:"phrog",
        level:2,
        points:0,
        team:"Icicle"
    },
kaid_317222614333275516765464:{
        name:"Lemon Games",
        level:2,
        points:23.75,
        team:"Pyroach"
    },
kaid_324470260632729522008699:{
        name:"Frog Productions #CLOUDLARK",
        level:1,
        points:26.549999999999997,
        team:"Cloudlark"
    },
kaid_333534297788735128142174:{
        name:"Samurai Warrior #GalaxyTeam",
        level:1,
        points:0,
        team:"Buzzaw"
    },
kaid_335279540512177885166674:{
        name:"VanadiumDev",
        level:2,
        points:0,
        team:"Icicle"
    },
kaid_336884561727810616466311:{
        name:"Mιɳԃϙυҽ Bʅαʂƚ",
        level:3,
        points:0,
        team:"Buzzaw"
    },
kaid_341286534728748342670323:{
        name:"Sugar Glider",
        level:0,
        points:5.8,
        team:"Icicle"
    },
kaid_343744285298618744329896:{
        name:"DauntlessStudios",
        level:3,
        points:0,
        team:"Cloudlark"
    },
kaid_34490734199394240755206:{
        name:"Bookworm14 #BringBackBackgrounds",
        level:2,
        points:7.9,
        team:"Buzzaw"
    },
kaid_346330657930767355356676:{
        name:"Mine300 [semi-inactive]",
        level:2,
        points:4.800000000000001,
        team:"Pyroach"
    },
kaid_347301546298190728990763:{
        name:"jmtyk",
        level:3,
        points:0,
        team:"Mountaintop"
    },
kaid_3540182857491526381992432:{
        name:"ᕹєລՇ_ᕹ𐌀ﮑꚔєґ [offline]",
        level:2,
        points:0,
        team:"Icicle"
    },
kaid_3642116685045429829951183:{
        name:"SkyCloud #IcicleFTW",
        level:1,
        points:19.575,
        team:"Icicle"
    },
kaid_382593464627602862031612:{
        name:"SilverCatLover",
        level:0,
        points:0,
        team:"Pyroach"
    },
kaid_258052325119406786636975:{
        name:"Kyleigh the Mountaintop",
        level:0,
        points:0,
        team:"Mountaintop"
    },
kaid_3867640913812239523092:{
        name:"Three of Spades",
        level:3,
        points:0,
        team:"Terratrice"
    },
kaid_4143276599000244195168337:{
        name:"Bombano",
        level:1,
        points:0,
        team:"Pyroach"
    },
kaid_418666300479562138474460:{
        name:"Ivan   #TeamBuzzaw",
        level:0,
        points:8,
        team:"Buzzaw"
    },
kaid_4246200821194462415393115:{
        name:"slimey(active)",
        level:2,
        points:0,
        team:"Terratrice"
    },
kaid_444393368263265950743090:{
        name:"Darth Pastry #TeamPyroach",
        level:1,
        points:7.25,
        team:"Pyroach"
    },
kaid_44571398790888573672582:{
        name:"Chase L.",
        level:2,
        points:12.35,
        team:"Buzzaw"
    },
kaid_460330406411328152379375:{
        name:"Captain Longtreader",
        level:3,
        points:26.900000000000002,
        team:"Cloudlark"
    },
kaid_464036545140493160818164:{
        name:"Caige",
        level:2,
        points:21.1,
        team:"Cloudlark"
    },
kaid_4659077742500682985507190:{
        name:"Abacaba",
        level:0,
        points:0,
        team:"Mountaintop"
    },
kaid_468321686915402618794474:{
        name:"bkirby5944",
        level:1,
        points:0,
        team:"Pyroach"
    },
kaid_476752594316567608620776:{
        name:"Blue Monkey Productions",
        level:2,
        points:0,
        team:"Mountaintop"
    },
kaid_481697903688181525808339:{
        name:"Leaf",
        level:3,
        points:21.6,
        team:"Cloudlark"
    },
kaid_4840176946637165683177326:{
        name:"Λ𝗖𝗘𝗥",
        level:0,
        points:0,
        team:"Mountaintop"
    },
kaid_490733484445561441832728:{
        name:"𝕊𝕡𝕒𝕣𝕜𝕝𝕖 𝕎𝕠𝕝𝕗",
        level:0,
        points:0,
        team:"Pyroach"
    },
kaid_4977756849462380705743011:{
        name:"JackCheesecake#Pyroach",
        level:2,
        points:0,
        team:"Pyroach"
    },
kaid_5054816954999166688177835:{
        name:"BlasterMaXBoss",
        level:1,
        points:0,
        team:"Cloudlark"
    },
kaid_511094058262119781468576:{
        name:"tzviofen #Buzzaw",
        level:2,
        points:29.599999999999994,
        team:"Buzzaw"
    },
kaid_516999099902887380647003:{
        name:"notDaxy (i support 🇺🇦)",
        level:2,
        points:0,
        team:"Buzzaw"
    },
kaid_520381678003086805717516:{
        name:"marci (read bio)",
        level:0,
        points:12.399999999999999,
        team:"Buzzaw"
    },
kaid_52680714417544061435218:{
        name:"Aussie Audra#Buzzaw",
        level:1,
        points:0,
        team:"Buzzaw"
    },
kaid_535280972690256616153645:{
        name:"K2",
        level:0,
        points:4.05,
        team:"Terratrice"
    },
kaid_5431427212391178732009387:{
        name:"𝕭𝐥𝐚𝐝𝐞𝐬𝐦𝐢𝐭𝐡",
        level:2,
        points:22.049999999999997,
        team:"Terratrice"
    },
kaid_553656479258879622339276:{
        name:"LeaferStudios",
        level:4,
        points:34.199999999999996,
        team:"Terratrice"
    },
kaid_557982554352365840904427:{
        name:"BC#TheSpringChallenges #Terratice",
        level:1,
        points:13.700000000000001,
        team:"Terratrice"
    },
kaid_558078960110866425977944:{
        name:"GamerZ3000",
        level:1,
        points:8,
        team:"Icicle"
    },
kaid_562164626395914568934257:{
        name:"Kirby Kid",
        level:0,
        points:8.850000000000001,
        team:"Pyroach"
    },
kaid_562858394328809117549434:{
        name:"~The Wolf~",
        level:2,
        points:9.15,
        team:"Terratrice"
    },
kaid_567782721025930693177898:{
        name:"Hurtin",
        level:4,
        points:8.6,
        team:"Pyroach"
    },
kaid_572162445297461577426497:{
        name:"WalkWorthy",
        level:4,
        points:39.1,
        team:"Terratrice"
    },
kaid_574037184378166956634785:{
        name:"Triston",
        level:0,
        points:0,
        team:"Cloudlark"
    },
kaid_584750405769157517422572:{
        name:"Amber(not my irl name)",
        level:1,
        points:0,
        team:"Mountaintop"
    },
kaid_589190998998344013950109:{
        name:"∫ŠÄÄÇ-Š⨈ÄŇŤ⨀Ň🧊",
        level:1,
        points:23.7,
        team:"Icicle"
    },
kaid_593544968571856603333851:{
        name:"THEIMPOSTER#ICICLE❄🧊",
        level:1,
        points:1.575,
        team:"Icicle"
    },
kaid_595297406293280256720850:{
        name:"Chromium",
        level:2,
        points:0,
        team:"Terratrice"
    },
kaid_596027547310293525018296:{
        name:"The Serpent§ #BringBackBackgrounds",
        level:1,
        points:0,
        team:"Icicle"
    },
kaid_60316406737312096397696:{
        name:"ッ Coder ッ",
        level:2,
        points:0,
        team:"Icicle"
    },
kaid_604185015553843455987612:{
        name:"sgh07#cloudlark",
        level:0,
        points:12.25,
        team:"Cloudlark"
    },
kaid_6137073592662588829612688:{
        name:"🐔ƬHƎ CHICKƎӤ LOƦD🐔",
        level:3,
        points:0,
        team:"Mountaintop"
    },
kaid_642724739436458588628575:{
        name:"SomeRandomUsername",
        level:2,
        points:0,
        team:"Cloudlark"
    },
kaid_652016162371950958604401:{
        name:"Incognito_AI",
        level:1,
        points:0,
        team:"Pyroach"
    },
kaid_655398416823513266822284:{
        name:"Colorful Feather😜",
        level:1,
        points:0,
        team:"Terratrice"
    },
kaid_659537936886221005379922:{
        name:"alfordalvin1#bussaw",
        level:0,
        points:0,
        team:"Buzzaw"
    },
kaid_6776820901948503135214173:{
        name:"Vfd Ftgcykg",
        level:2,
        points:0,
        team:"Mountaintop"
    },
kaid_678196886326567020762778:{
        name:"ᴱᶜˡⁱᵖˢᵉ",
        level:0,
        points:0,
        team:"Terratrice"
    },
kaid_681089987425266577892907:{
        name:"𝔹𝕠𝕠𝕞𝕤𝕝𝕒𝕟𝕘",
        level:1,
        points:4.25,
        team:"Buzzaw"
    },
kaid_684833401615453910684755:{
        name:"𝙳𝙰 𝚂𝚝𝚞𝚍𝚒𝚘𝚜",
        level:2,
        points:5.8,
        team:"Terratrice"
    },
kaid_693661413396782522804495:{
        name:"Kopter Coding",
        level:2,
        points:14.149999999999999,
        team:"Cloudlark"
    },
kaid_693763055742960827086832:{
        name:"WinstonWinner000 #IcicleFTW",
        level:2,
        points:24.9,
        team:"Icicle"
    },
kaid_701855056246665520276831:{
        name:"Winter Falcon #Icicle",
        level:2,
        points:28.200000000000003,
        team:"Icicle"
    },
kaid_7063807133708579591783671:{
        name:"Developer",
        level:1,
        points:28.049999999999997,
        team:"Buzzaw"
    },
kaid_708743935980106201881873:{
        name:"Andrew Killillay",
        level:2,
        points:4.5,
        team:"Cloudlark"
    },
kaid_714276242204949021450419:{
        name:"Ace Rogers",
        level:1,
        points:26.85,
        team:"Mountaintop"
    },
kaid_720231245930693650041325:{
        name:"Pingu007",
        level:1,
        points:4.85,
        team:"Terratrice"
    },
kaid_730147943205844101905386:{
        name:"zandercoc #pyroach",
        level:2,
        points:4.5,
        team:"Pyroach"
    },
kaid_7325449744382414841048646:{
        name:"Alex M. #pyroach",
        level:0,
        points:18.85,
        team:"Pyroach"
    },
kaid_7326799793200237427903308:{
        name:"luwagga",
        level:1,
        points:5.6,
        team:"Cloudlark"
    },
kaid_735009445265260366483035:{
        name:"✶Aleena!✶",
        level:0,
        points:0,
        team:"Terratrice"
    },
kaid_735923010151319935385518:{
        name:"owooo-wolf🐺",
        level:0,
        points:13.9,
        team:"Cloudlark"
    },
kaid_737385504675789227153695:{
        name:"lexi",
        level:1,
        points:23.099999999999998,
        team:"Terratrice"
    },
kaid_740849243583436106357148:{
        name:"🐼PandaProgram🐼",
        level:1,
        points:31.450000000000003,
        team:"Terratrice"
    },
kaid_752132731342922929858439:{
        name:"Kil0",
        level:1,
        points:0,
        team:"Mountaintop"
    },
kaid_757923585508538158300054:{
        name:"ɮʀօռȶɛ ッ",
        level:1,
        points:22.200000000000003,
        team:"Cloudlark"
    },
kaid_772881423091489107206678:{
        name:"Kim, Gavin",
        level:2,
        points:4.35,
        team:"Cloudlark"
    },
kaid_80710011086149831327935:{
        name:"Polar",
        level:2,
        points:37.65,
        team:"Mountaintop"
    },
kaid_8089786880704233867251045:{
        name:"ΡΙΧΕLBlΘΧ-STשDIOS#Go Team 🧊",
        level:1,
        points:4.475,
        team:"Icicle"
    },
kaid_814190095768052185752691:{
        name:"Ameer Nahhas #Pyroach",
        level:1,
        points:0,
        team:"Pyroach"
    },
kaid_8345040057281136994412:{
        name:"Sunny Starlight ッ",
        level:3,
        points:0,
        team:"Icicle"
    },
kaid_838836130659786741993223:{
        name:"CowboysFan232 Creations",
        level:1,
        points:20.299999999999997,
        team:"Terratrice"
    },
kaid_8432412617471612516854736:{
        name:"Hanna",
        level:1,
        points:3.45,
        team:"Mountaintop"
    },
kaid_859192443075709615041758:{
        name:"🔥Fire Falchion🔥",
        level:1,
        points:13.5,
        team:"Buzzaw"
    },
kaid_874944755395678105267495:{
        name:"ℍ𝕪𝕡𝕖𝕣#IcicleFTW",
        level:4,
        points:15.65,
        team:"Icicle"
    },
kaid_885046597536516831107286:{
        name:"PiCera",
        level:2,
        points:0,
        team:"Mountaintop"
    },
kaid_888430478984465976164714:{
        name:"The No-Sock Guy(alt)",
        level:2,
        points:22.9,
        team:"Buzzaw"
    },
kaid_888675628530045012271842:{
        name:"Jay6000",
        level:2,
        points:0,
        team:"Pyroach"
    },
kaid_890328369205205180299809:{
        name:"ami-ari",
        level:2,
        points:19.9,
        team:"Terratrice"
    },
kaid_891889292570639298903483:{
        name:"Masqueet",
        level:2,
        points:20.25,
        team:"Cloudlark"
    },
kaid_895153030663451325908868:{
        name:"-core-",
        level:2,
        points:5.8,
        team:"Mountaintop"
    },
kaid_903966361915125576284278:{
        name:"aeych",
        level:1,
        points:0,
        team:"Icicle"
    },
kaid_91136639049812399155969:{
        name:"rconteh-15",
        level:0,
        points:0,
        team:"Cloudlark"
    },
kaid_919595558905245115204:{
        name:"⭐Finn_Pb🔥#icicleFTW",
        level:2,
        points:7.6,
        team:"Icicle"
    },
kaid_93439301896755796245279:{
        name:"NormalCoderDay",
        level:1,
        points:0,
        team:"Buzzaw"
    },
kaid_940507189327300225794871:{
        name:"Loco",
        level:0,
        points:2.2,
        team:"Buzzaw"
    },
kaid_9449791873288322364115123:{
        name:"𝕄𝕒𝕣𝕚𝕠𝕏 😀 #pyroach",
        level:1,
        points:0,
        team:"Pyroach"
    },
kaid_982644517699547961306907:{
        name:"Crystal #pyroach",
        level:2,
        points:24.25,
        team:"Pyroach"
    },
kaid_988411186401701354116585:{
        name:"BrenErso",
        level:2,
        points:29.424999999999994,
        team:"Terratrice"
    },
kaid_9910656571521753318600034:{
        name:"⛄",
        level:2,
        points:0,
        team:"Pyroach"
    },
kaid_997742609203000277959447:{
        name:"QuasarBlast",
        level:3,
        points:0,
        team:"Icicle"
    },
kaid_9978762725509504216306217:{
        name:"novastar studios",
        level:1,
        points:0,
        team:"Mountaintop"
    },
kaid_998231220553965557358689:{
        name:"ᑭᴇɴᴅiᴎɢ... #Cloudies",
        level:3,
        points:5.3,
        team:"Cloudlark"
    },
kaid_787534676066097534114056:{
        name:"The Blue Pineapple",
        level:2,
        points:0,
        team:"Buzzaw"
    },
kaid_365356536000805634214621:{
        name:"Shadow #BadPunsArmy#BringBackBackrounds",
        level:2,
        points:0,
        team:"Icicle"
    },
kaid_991298191001554933180552:{
        name:"𝗧𝗵𝗲 𝗟𝗶𝗰𝗵 𝗞𝗶𝗻𝗴",
        level:2,
        points:21.125,
        team:"Icicle"
    },
kaid_1105797304971817256581275:{
        name:"FlowerPetals",
        level:2,
        points:0,
        team:"Terratrice"
    },
kaid_728514641729495075218217:{
        name:"CanonRouge24",
        level:0,
        points:3.0999999999999996,
        team:"Icicle"
    },
kaid_154605635905555420140323:{
        name:"VVhiteTiger",
        level:1,
        points:15.2,
        team:"Buzzaw"
    },
kaid_932054068160588945196577:{
        name:"Candle🕯️Light Studios",
        level:1,
        points:27.625,
        team:"Icicle"
    },
kaid_831514467982366908226735:{
        name:"deepulachu",
        level:0,
        points:23.599999999999998,
        team:"Pyroach"
    },
kaid_1007254215278267494550608:{
        name:"PT [inactive]",
        level:3,
        points:10.4,
        team:"Buzzaw"
    },
kaid_123102469128561509531031:{
        name:"𝓛𝓾𝓷𝓪𝓻 𝓦𝓸𝓵𝓯𝓲𝓮 ",
        level:1,
        points:6.1,
        team:"Pyroach"
    },
kaid_110960321266482795332482:{
        name:"PK",
        level:2,
        points:7.199999999999999,
        team:"Mountaintop"
    },
kaid_894231804283605928544556:{
        name:"Sinalle",
        level:1,
        points:8.649999999999999,
        team:"Terratrice"
    },
kaid_734400195783650113649572:{
        name:"Blaze Programming",
        level:4,
        points:0,
        team:"Icicle"
    },
kaid_550346113466496832565531:{
        name:"‮νєятєχ иιиנα(NV)",
        level:1,
        points:0,
        team:"Terratrice"
    },
kaid_674613775011687949030848:{
        name:"WitherGaming001",
        level:1,
        points:0,
        team:"Icicle"
    },
kaid_560301867060771425464144:{
        name:"Blind Scribe",
        level:2,
        points:17.4,
        team:"Buzzaw"
    },
kaid_313232624660631773604189:{
        name:"𝙕𝙚 𝙍𝙚𝙙 𝘽𝙖𝙧𝙧𝙤𝙣",
        level:3,
        points:19.925,
        team:"Terratrice"
    },
kaid_1188776231699286995947997:{
        name:"Electric Dolphin ⚡️🐬",
        level:3,
        points:29.200000000000003,
        team:"Pyroach"
    },
kaid_680719391411159793115436:{
        name:"Dream",
        level:4,
        points:0,
        team:"Cloudlark"
    },
kaid_1088601017819310502988695:{
        name:"𝔽𝕒𝕚𝕥𝕙",
        level:2,
        points:13.700000000000001,
        team:"Mountaintop"
    },
kaid_1125549683037931037833467:{
        name:"🎺doot doot🎺#cloudlark",
        level:1,
        points:3.6500000000000004,
        team:"Cloudlark"
    },
kaid_1013407408635137829868294:{
        name:"вℓαzιηg мєтєσя",
        level:2,
        points:0,
        team:"Cloudlark"
    },
kaid_254874366276367664019592:{
        name:"Golden Orange #MountaintopFTW",
        level:1,
        points:24.65,
        team:"Mountaintop"
    },
kaid_84187285729891590181332:{
        name:"‏(PzS)PzSchnitter‏",
        level:2,
        points:8.5,
        team:"Terratrice"
    },
kaid_287255995013641113247464:{
        name:"XRWatkins",
        level:3,
        points:0,
        team:"Icicle"
    },
kaid_523988888981336150053758:{
        name:"𝔗𝔐ℌ #MountaintopFTW",
        level:3,
        points:2,
        team:"Mountaintop"
    },
kaid_1037716969837394583867868:{
        name:"ComputerDude",
        level:2,
        points:3.95,
        team:"Cloudlark"
    },
kaid_682972421482671044758972:{
        name:"TDJ",
        level:2,
        points:33.625,
        team:"Terratrice"
    },
kaid_1167519667246960589137349:{
        name:"Steel Coder {Pyroach}",
        level:2,
        points:5.2,
        team:"Pyroach"
    },
kaid_554176229321865066468414:{
        name:"Prometheus",
        level:2,
        points:5.3,
        team:"Icicle"
    },
kaid_114585470331020100763556:{
        name:"F4stB01 #Pyroach",
        level:2,
        points:22.55,
        team:"Pyroach"
    },
kaid_1047850145173767920841145:{
        name:"Triumvirate Softworks",
        level:3,
        points:5.7,
        team:"Pyroach"
    },
kaid_659800661397715681487277:{
        name:"Samwise #JesusIsKing",
        level:1,
        points:22.9,
        team:"Cloudlark"
    },
kaid_574576985099042639713735:{
        name:"Gᴀʟᴀxʏ Rᴀɴɢᴇʀ ✝",
        level:3,
        points:9.15,
        team:"Buzzaw"
    },
kaid_144278575740896718517182:{
        name:"Blue Pickle",
        level:2,
        points:0,
        team:"Cloudlark"
    },
kaid_29002786364239503240680:{
        name:"Diamond Programmer",
        level:2,
        points:13.55,
        team:"Buzzaw"
    },
kaid_499081851368909873885673:{
        name:"Duckster",
        level:3,
        points:0,
        team:"Pyroach"
    },
kaid_652619832726543125878883:{
        name:"6ProUp4 #icicle #AviconazulForever",
        level:2,
        points:14.375,
        team:"Icicle"
    },
kaid_1140468037740861634522242:{
        name:"NHBubba#JesusIsKing",
        level:1,
        points:26.349999999999994,
        team:"Mountaintop"
    },
kaid_1199570899304626334656405:{
        name:"XEC32 #pyroach",
        level:2,
        points:13.5,
        team:"Pyroach"
    },
kaid_183396682773276269128769:{
        name:"Fade#IcicleFTW",
        level:0,
        points:0,
        team:"Icicle"
    },
kaid_143192776335748939516654:{
        name:"Prachi Pati",
        level:3,
        points:0,
        team:"Pyroach"
    },
kaid_237083676758406019090383:{
        name:"NamenotFound404",
        level:2,
        points:0,
        team:"Terratrice"
    },
kaid_2675097681579039205114710:{
        name:"Sparky Studio🎇🎇🎇",
        level:0,
        points:0,
        team:"Terratrice"
    },
kaid_3886238215093093067654746:{
        name:"▪Dipper98▪",
        level:2,
        points:25.25,
        team:"Buzzaw"
    },
kaid_441689230806964707466345:{
        name:"Annabanana07",
        level:0,
        points:5.949999999999999,
        team:"Icicle"
    },
};
            var createParticipantsList = function(){
                var str = '';
                for(var i = 0; i < comments.length; i ++){
                    var c = comments[i];
                    str +=  comments[i][3];
                    str += ':{\n    name:"';
                    str += comments[i][0];
                    str += '",';
                    str += '\n    level:'+comments[i][2]+',';
                    str += '\n    points:0,';
                    str += '\n    team:"'+comments[i][1]+'"\n},\n';
                }
                copyStringToClipboard(str);
                
            };
        </script>
        
        <!-- Load Comments -->
        <script type>
            var imagePaths = {
                'Terratrice':[
                    '4645032092024832',
                    '5874240637255680',
                    '4614231651663872',
                    '5469850524860416',
                    '6237346366373888'
                ],
                'Mountaintop':[
                    '6128197042225152',
                    '5727328982417408',
                    '4699711751733248',
                    '6578058588995584',
                    '4910470125469696',
                ],
                'Buzzaw':[
                    '5126267406958592',
                    '6206856175435776',
                    '4660240666738688',
                    '5157957381799936',
                    '4623661504020480',
                ],
                'Icicle':[
                    '5272173827637248',
                    '5861691464237056',
                    '6728436869644288',
                    '5400751413280768',
                    '5092526457503744',
                ],
                'Pyroach':[
                    '5623441144201216',
                    '6550138991460352',
                    '6372164572856320',
                    '4896713417474048',
                    '4755975929118720',
                ],
                'Cloudlark':[
                    "4734686648647680",
                    "4763131591147520",
                    "6008228769054720",
                    "6333225337241600",
                    "4837012729380864",
                ],
            };
            function createTable(){
                var table = document.getElementById("participants");
                table.innerHTML = "<tr>"+
                "<th onClick = 'javascript:sortByTeam()'>Team</th>"+"<th onClick = 'javascript:sortByName()'>Name</th>"+ "<th onClick = 'javascript:sortByLevel()'>Level</th>"+"<th onClick = 'javascript:sortByPoints()'>Points</th>"+"</tr>";
                table.innerHTML += "<tbody id = 'participants'></tbody>"
                //
                for(var i = 0; i < comments.length; i ++){
                    
                    var row = document.createElement("tr");
                    for(var j = 0; j < comments[i].length-1; j ++){
                        var c = comments[i][j];
                        var td = document.createElement("td");
                        
                        
                        var textnode = document.createTextNode(c);
                        
                        if(j === 0){
                            textnode = document.createTextNode('');
                            var imgPath;
                            /*switch(comments[i][1]){
                                case 'Terratrice':
                                    imgPath = 'https://cdn.kastatic.org/images/avatars/svg/leaf-red.svg';
                                    
                                break;
                                case 'Buzzaw':
                                    imgPath = 'https://cdn.kastatic.org/images/avatars/svg/leaf-orange.svg';
                                break;
                                case 'Icicle':
                                    imgPath = 'https://cdn.kastatic.org/images/avatars/svg/leaf-yellow.svg';
                                break;
                                case 'Pyroach':
                                    imgPath = 'https://cdn.kastatic.org/images/avatars/svg/leaf-green.svg';;
                                break;
                                case 'Mountaintop':
                                    imgPath = 'https://cdn.kastatic.org/images/avatars/svg/leaf-blue.svg';
                                break;
                                case 'Cloudlark':
                                    imgPath = 'https://cdn.kastatic.org/images/avatars/svg/leaf-grey.svg';
                                break;
                            }*/
                            imgPath = "https://www.khanacademy.org/computer-programming/i/" + imagePaths[comments[i][1]][comments[i][2]] + "/latest.png";
                            //alert(imgPath)
                            td.innerHTML = '<img src ="'+imgPath+'" style="width:30px">';
                            
                            
                        }
                        if(j === 1){
                            textnode = document.createTextNode('');
                            td.innerHTML = '<a href="https://www.khanacademy.org/profile/'+comments[i][3]+'" target = "_blank" class="link" style="color:black;">'+comments[i][0].replace(/</g, "&lt;").replace(/>/g, "&gt;")+'</a>';
                            if (comments[i][0].length > 25) {
                                td.innerHTML = '<a href="https://www.khanacademy.org/profile/'+comments[i][3]+'" target = "_blank" class="link" style="color:black;">'+comments[i][0].slice(0, 25).replace(/</g, "&lt;").replace(/>/g, "&gt;")+'...</a>';
                            }
                        }
                        if(j === 2){
                            switch(comments[i][2]){
                                case 0:
                                    textnode = document.createTextNode('Beginner');
                                break;
                                case 1:
                                    textnode = document.createTextNode('Familiar');
                                break;
                                case 2:
                                    textnode = document.createTextNode('Intermediate');
                                break;
                                case 3:
                                    textnode = document.createTextNode('Advanced');
                                break;
                                case 4:
                                    textnode = document.createTextNode('Expert');
                                break;
                            }
                        }
                        if(j === 3){
        
                            textnode = document.createTextNode(Math.round(comments[i][4]*100)/100);
                        }
                        
                        
                        td.appendChild(textnode);
                        
                        row.appendChild(td);
                    }
                    
                    document.getElementById("participants").appendChild(row);
                    
                }
            
            }
            function sortByTeam(){
            var array = [[],[],[],[],[],[]];
            
            for(var i = 0; i < comments.length; i ++){
                switch(comments[i][1]){
                    case 'Terratrice':
                        array[0].push(comments[i]);
                    break;
                    case 'Mountaintop':
                        array[1].push(comments[i]);
                    break;
                    case 'Icicle':
                        array[2].push(comments[i]);
                    break;
                    case 'Buzzaw':
                        array[3].push(comments[i]);
                    break;
                    case 'Pyroach':
                        array[4].push(comments[i]);
                    break;
                    case 'Cloudlark':
                        array[5].push(comments[i]);
                    break;
            }
            }
            
            comments = [];
            for(var i = 0; i < array.length; i ++){
                for(var j = 0; j < array[i].length; j ++){
                    comments.push(array[i][j]);
                }
            }
            createTable();
        }
            function sortByName(){
                comments.sort(function(a,b){
                    var nameA = a[0].toUpperCase(); 
                    var nameB = b[0].toUpperCase(); 
                    if (nameA < nameB) {
                        return -1;
                    }
                    if (nameA > nameB) {
                        return 1;
                    }
                    return 0;
                })
                createTable();
            }
            function sortByLevel(){
                comments.sort(function(a,b){
                    return(b[2]-a[2]);
                })
                createTable();
            }
            function sortByPoints(){
                //Currently not going to have any affect.
                comments.sort(function(a,b){
                    return(b[4]-a[4]);
                })
                createTable();
            }
            var loadComments = function(){
                $.getJSON("https://www.khanacademy.org/api/internal/discussions/scratchpad/6556387095134208/comments?limit=1000&callback=?", function(data){  
                var feedback = data['feedback'];
                var addComment = function(i) {
                    try{
                        var Data = feedback[i];
                        
                        var cont = Data.content;
                        console.log(cont);
                        if(cont.includes('~')){
                            
                            var indices = [];
                            for(var i = 0; i < cont.length; i ++){
                                if(cont[i] === '~'){
                                    indices.push(i);
                                }
                            }
                            cont = cont.substring(indices[0] + 1, indices[1]);
                            //Code stolen above from IP to fix a type error                   
                            
                            var author = Data.authorNickname;
                            var kaid = Data.authorKaid;
                            cont = JSON.parse(cont);
                            cont[0] = author;
                            cont[3] = kaid;
                            var add = true; 
                            /*Anti mango code*/
                            for(var j = 0; j < comments.length; j ++){
                                if(author === comments[j][0]){
                                    add = false;
                                }
                                else if(cont[3] === comments[j][3]){
                                    add = false
                                }
                            }
                            if(author === 'SWIFT'){
                                add = false;
                            }
                            
                            var teams ='Terratrice,Mountaintop,Buzzaw,Icicle,Pyroach,Cloudlark'.split(',');
                            var ad = false;
                            for(var k= 0;k < teams.length;k ++){
                                if(teams[k] === cont[1]){
                                    ad = true;
                                }
                            }
                            if(!ad){
                                add = false;
                            }
                            ad = false;
                            var levels = [0,1,2,3,4]
                            for(var k= 0;k < levels.length;k ++){
                                if(levels[k] === cont[2]){
                                    ad = true;
                                }
                            }
                            if(!ad){
                                add = false;
                            }
        
                            if(participants[kaid] !== undefined){
                                cont.push(participants[kaid].points);
                                cont[1] = participants[kaid].team;
                                cont[2] = participants[kaid].level;
                                if(add){
                                    //cont.push(0);
                                    comments.push(cont);
                                    //console.log(cont);
                                }
                            }
                        }
                    }
                    catch(e){}
                    
                    
                }; 
                function loop() {
                    addComment(at);
                    at++;
                    if (at < feedback.length) {
                        loop();
                    }
                };
                loop();
                
                
                createTable();
                }); 
            };
            loadComments();
        </script>
        
        <!-- Leaderboard script -->
        <script>
            var leaderboard = {
                Terratrice:{
                    avatar: "https://www.khanacademy.org/computer-programming/spin-off-of-terratrice-team-image/6237346366373888/latest.png",
                    points: 5+22.75+19.2+23.63+9,
                    color: "orange"
                },
                Mountaintop:{
                    avatar: "https://www.khanacademy.org/computer-programming/spin-off-of-mountaintop-team-image/4910470125469696/latest.png",
                    points: 5+24+22.2+25.2+21.3,
                    color: "gray"
                },
                Buzzaw:{
                    avatar: "https://www.khanacademy.org/computer-programming/spin-off-of-buzzaw-team-image/4623661504020480/latest.png",
                    points: 15+21.3+18+20.7+22.5,
                    color: "black"
                },
                Icicle:{
                    avatar: "https://www.khanacademy.org/computer-programming/spin-off-of-icicle-team-image/5092526457503744/latest.png",
                    points: 19.2+19.5+18.3+20.4,
                    color: "lightblue"
                },
                Pyroach:{
                    avatar: "https://www.khanacademy.org/computer-programming/spin-off-of-pyroach-team-image/4755975929118720/latest.png",
                    points: 10+21.9+6+7.5+20.1,
                    color: "red"
                },
                Cloudlark:{
                    avatar: "https://www.khanacademy.org/computer-programming/spin-off-of-pyroach-team-image/4837012729380864/latest.png",
                    points: 21.9+21.9+24+16.5,
                    color: "beige"
                }
            };
            var leaderboardDiv = document.getElementById("leaderboard")
            function create_leaderboard(avatar, points, color) {
                var css_height = points/3 + 1;
                var teamDiv = document.createElement("div");
                teamDiv.classList.add("team");
                teamDiv.innerHTML = "<h4>" + points.toString() + "</h4><div class=\"points-bar\" style=\"height: " + css_height.toString() + "px; background-color: " + color + "\"></div><img src=\"" + avatar + "\">";
                leaderboardDiv.appendChild(teamDiv)
            }
            for(var i in participants){
                var t = participants[i].team;
                leaderboard[t].points += participants[i].points;
            }
            for (var l in leaderboard) {
                create_leaderboard(leaderboard[l].avatar, leaderboard[l].points.toFixed(1), leaderboard[l].color)
            }
        </script>
        
        <!-- Save Code - Credit to Bluebird -->
        <script src="https://cdn.jsdelivr.net/npm/html2canvas@1.0.0-rc.3/dist/html2canvas.min.js"></script>
        <script>
            /*Save function. All code in the tag below belongs to Bluebird @BirdWatcher03. All credit goes to him.*/
            var save = function(){
                html2canvas(document.body,{
                    allowTaint : false,
                    useCORS: true,
                    width:document.documentElement.clientWidth,
                    height:document.documentElement.clientWidth
                })
                .then(function(canvas){
                    b64Img = canvas.toDataURL();
                    if(b64Img.length > 1033500){//
                        alert("Oh no, the thumbnail is to big!\nTry making your webpage display size smaller.");
                    }
                    else{
                        window.top.postMessage(b64Img, "https://www.khanacademy.org/");
                    }
                });
            };
            var handleSave = function(e) {
                if (JSON.parse(e.data).screenshot) {
                    setTimeout(function() {
                        console.log("Saving...");
                        save();
                    }, 1000)
                }
            };
            window.parent.savers = window.parent.savers || 0;
            window.parent.addEventListener('message', handleSave);
            window.parent.savers += 1;
            for (window.parent.savers; window.parent.savers > 1; window.parent.savers -= 1) {
            window.parent.removeEventListener('message', handleSave)
            }
        </script>
        
    </body>
</html>
