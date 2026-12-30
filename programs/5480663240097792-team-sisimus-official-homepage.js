<!DOCTYPE html>
<html>
    <head>
        <!-- 
        CREDITS:
        First of all, a huge thanks to Quinn and Murray for helping me out with the homepage, I would have never completed it in time without them.
        Quinn wrote most of the JS in the project, from page changing to fetching users from the API.
        Murray helped me out with the design and the font scheme for the project, she also found most of the background images for us.
        -->
        <meta charset="utf-8">
        <title>Team Sisimus [Official Homepage]</title>
        <!--Importing Fonts-->
        <link rel="preconnect" href="https://fonts.gstatic.com">
        <link href="https://fonts.googleapis.com/css2?family=Oxanium:wght@800&display=swap" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css?family=Google+Sans|Lato|Material+Icons|Material+Icons+Outlined" rel="stylesheet">
        <!--CSS Animations-->
        <style>
            @keyframes pageAnimation {
                from {
                    opacity: 0;
                }
                to {
                    opacity: 1;
                }
            }
        </style>
        <!--CSS Variables-->
        <style>
            :root {
                --dark-background-color: linear-gradient(0deg, rgba(0, 0, 0, 40%), rgba(0, 0, 0, 40%));
                --text-color: #EFEFEF;
                --first-font: "Google Sans";
                --second-font: "Oxanium";
                --third-font: "Lato";
                --splash-background: var(--dark-background-color), "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Large_stalagmite_with_straws.jpg/1200px-Large_stalagmite_with_straws.jpg"fixed 0/cover;
            }
        </style>
        <!--CSS reset-->
        <style>
            * {
                box-sizing: border-box;
                margin: 0;
                padding: 0;
            }
            body {
                margin: 0;
                padding: 0;
                width: 100%;
                height: 100%;
                overflow-x: hidden;
                color: #eee;
                background-color: #121212;
            }
            a {
                display: inline-block;
                text-decoration: none;
                position: relative;
                color: #809fff;
            }
            a::after {
                content: "";
                margin-top: -1px;
                width: 0px;
                height: 2px;
                display: block;
                background: #809fff;
                transition: 250ms;
                width: 100%;
                transform: scaleX(0);
            }
            a:hover::after {
                transform: scaleX(1);
            }
            img {
                -moz-user-select: none !important;
                -webkit-user-select: none !important;
                user-select: none !important;
                filter: brightness(.8) contrast(1.2);
            }
            .splash-text {
                display: flex;
                justify-content: center;
                align-items: center;
                background: var(--dark-background-color), url("https://upload.wikimedia.org/wikipedia/commons/3/3b/Devetaki_cave.jpg") fixed 0/cover;
                height: 20vw;
                width: 100%;
                font-family: var(--first-font);
                font-size: 1.3rem;
            }
        </style>
        <!-- Scrollbar(won't work on Firefox) -->
        <style>
            ::-webkit-scrollbar {
                width: 10px;
            }
            ::-webkit-scrollbar-track {
                background: #f7f7f7;
            }
            ::-webkit-scrollbar-thumb {
                background: #aaa;
            }
            ::-webkit-scrollbar-thumb:hover {
                background: #888;
            }
            ::-webkit-scrollbar-thumb:active {
                background: #777;
            }
        </style>
        <!--Navbar-->
        <style>
            .menu-wrap {
                z-index: 1;
                position: fixed;
                top: 0;
                left: 0;
                cursor: pointer;
            }
            .menu-wrap .hamburger {
                position: absolute;
                top: 0;
                left: 0;
                width: 45px;
                height: 45px;
                padding: 0.65rem;
                background-color: rgba(128, 159, 255, 0.75);
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.5s;
            }
            .menu-wrap .hamburger:hover {
                background-color: rgb(128, 159, 255);
            }
            .menu-wrap .hamburger div {
                position: relative;
                width: 100%;
                height: 2px;
                background-color: white;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .menu-wrap .hamburger div:before,
            .menu-wrap .hamburger div:after {
                content: '';
                position: absolute;
                z-index: 1;
                top: -8px;
                width: 100%;
                height: 2px;
                background-color: inherit;
            }
            .menu-wrap .hamburger div:after {
                top: 8px;
            }
            .navmenu {
                display: flex;
                flex-direction: column;
                align-items: center;
                position: fixed;
                top: 0;
                left: -245px;
                z-index: 2;
                height: 100vh;
                width: 245px;
                background: #333333;
                transition: all 0.3s;
            }
            .navmenu.open {
                left: 0;
            }
            .navmenu a:first-child {
                margin-top: 27vh;
            }
            .navmenu a {
                display: flex;
                align-items: center;
                width: 100%;
                line-height: 48px;
                font-family: var(--third-font);
                background-color: #333333;
                color: #eeeeee;
                transition: all 0.3s;
            }
            .navmenu a:hover,
            .navmenu a.selected {
                background-color: rgba(20, 20, 20, 0.5);
                opacity: 0.9;
            }
            .navmenu a:hover::after {
                transform: scaleX(0);
            }
            .navmenu a i {
                margin-left: 20px;
                margin-right: 20px;
            }
            .navmenu a span {
                font-weight: 900;
            }
            .overlay {
                display: none;
                position: fixed;
                z-index: 1;
                background: rgb(0, 0, 0, 0.5);
                width: 100vw;
                height: 100vh;
            }
            .overlay.open {
                display: block;
            }
        </style>
        <!--Home page-->
        <style>
            .page.home .landing {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 100%;
                height: 100vh;
                background: var(--dark-background-color), url("https://upload.wikimedia.org/wikipedia/commons/2/27/Gouffre-v-hdr.jpg") fixed 0/cover;
            }
            .page.home .landing h1 {
                color: var(--text-color);
                font-family: var(--first-font);
                font-size: 4rem;
                letter-spacing: 1px;
                text-shadow: 0px 0px 50px white;
            }
            .page.home .section-text {
                background-color: #333333;
                padding: 20px 0;
            }
            .page.home .section-text h1 {
                font-family: var(--second-font);
                padding-bottom: 10px;
                text-transform: uppercase;
                text-align: center;
                font-weight: bold;
                font-size: 2.5rem;
                letter-spacing: -0.75px;
            }
            .page.home .section-text p {
                font-family: var(--third-font);
                margin: 20px 10vw;
                font-size: 17px;
                line-height: 1.4;
                letter-spacing: 0.1px;
            }
            .page.home .section-text .avatarImgs {
                width: 85%;
                margin: 15px auto 0;
            }
            .page.home .section-text .avatarImgs img {
                width: 20%;
            }
            .page.home .section.members {
                background: var(--dark-background-color), url("https://upload.wikimedia.org/wikipedia/commons/3/3b/Devetaki_cave.jpg") fixed 0/cover;
            }
            .page.home .section.projects {
                background: var(--dark-background-color), url("https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Stalactite_Formation_in_Avshalom_Cave.jpg/1920px-Stalactite_Formation_in_Avshalom_Cave.jpg") fixed 0/cover;
            }
            .page.home .section.subscribe {
                background: var(--dark-background-color), url("https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Κρόνιο_Σπήλαιο_1283.jpg/1280px-Κρόνιο_Σπήλαιο_1283.jpg") fixed 0/cover;
            }
            .page.home .section {
                height: 300px;
                text-align: center;
            }
            .page.home .section h1 {
                padding-top: 80px;
                margin-bottom: 10px;
                font-family: var(--first-font);
            }
            .page.home .section p {
                display: block;
                margin-bottom: 10px;
                font-family: var(--third-font);
                line-height: 1.4;
                font-size: 1.2rem;
            }
            .viewBtn {
                outline: none;
                background: none;
                border: 1px solid white;
                color: white;
                font-family: var(--third-font);
                font-size: 1.2rem;
                padding: 3px 7px;
                cursor: pointer;
                transition: background-color 500ms;
            }
            .viewBtn:hover,
            .viewBtn:focus {
                background-color: #009933;
            }
            .viewBtn:focus {
                transition: none;
            }
            .page.home .section-text.leaderboard table {
                margin: 0 auto;
                width: 85%;
                font-family: var(--first-font) !important;
                text-align: center;
                border-spacing: 0;
                border-collapse: collapse;
            }
            .page.home .section-text.leaderboard table tr {
                height: 31px;
            }
            .page.home .section-text.leaderboard table tr:nth-child(even) {
                background-color: #111111;
            }
            .page.home .section-text.leaderboard table td {
                border-left: 1px solid white;
                border-right: 1px solid white;
            }
            .page.home .section-text.leaderboard table td:first-child {
                border-left: none;
            }
            .page.home .section-text.leaderboard table td:last-child {
                border-right: none;
            }
            .page.home .section-text.showcase .projects {
                display: flex;
                width: 90%;
                margin: 0 auto;
                flex-wrap: wrap;
            }
            .page.home .section-text.showcase .projects .project {
                font-family: var(--third-font);
                background-color: #333333;
                padding: 10px;
                border-radius: 10px;
                display: flex;
                flex-direction: column;
                width: 30%;
                margin-right: 5%;
                margin-bottom: 20px;
            }
            .page.home .section-text.showcase .projects .project:nth-child(3n) {
                margin-right: 0;
            }
            .page.home .section-text.showcase .projects .project a.img:hover::after {
                transform: scaleX(0);
            }
            .page.home .section-text.showcase .projects .project img {
                width: 100%;
            }
            .page.home .section-text.showcase .projects .project a.title {
                display: block;
                width: fit-content;
                font-weight: 900;
                margin-top: 2px;
                margin-bottom: 2px;
                font-size: 13px;
            }
            .page.home .section-text.showcase .projects .project a.creator {
                display: block;
                width: fit-content;
                font-size: 13px;
                margin-bottom: 3px;
            }
            .page.home .section-text.showcase .projects .project p {
                margin: 0;
                font-size: 13px;
                width: 100%;
            }
            .page.home .nothingHere {
                height: 150px;
                display: flex;
                justify-content: center;
                align-items: center;
                font-family: var(--third-font);
            }
        </style>
        <!--Members page-->
        <style>
            .page.members .content {
                width: 80%;
                margin: 5px auto;
            }
            .page.members .content input {
                background-color: #333;
                color: #efefef;
                outline: none;
                border: none;
                font-family: var(--first-font);
                font-size: 1.2rem;
                width: 100%;
                padding: 10px 0 10px 40px;
            }
            .page.members .content .material-icons {
                transform: translate(8px, 37.5px);
            }
            .page.members .member-card {
                display: flex;
                border-radius: 10px;
                margin: 20px 0 10px;
                background-color: #333333;
                font-family: var(--third-font);
            }
            .page.members .member-card img {
                display: inline-block;
                width: 20%;
                padding: 20px 0;
            }
            .page.members .member-card a {
                margin-top: 20px;
                font-weight: 900;
                font-size: 1.4rem;
            }
            .page.members .member-card .username {
                opacity: 0.7;
                margin-top: 4px;
            }
            .page.members .member-card table {
                margin-top: 10px;
                margin-left: -13.5%;
                text-align: center;
            }
            .page.members .member-card table th,
            .page.members .member-card table td {
                width: 200px;
            }
        </style>
        <!--Projects-->
        <style>
            .page.home .section-text.showcase #showcase-content,
            .page.projects .projects-content {
                display: flex;
                width: 85%;
                margin: 0 auto;
                flex-wrap: wrap;
            }
            .project {
                font-family: var(--third-font);
                background-color: #333333;
                padding: 10px;
                border-radius: 10px;
                display: flex;
                flex-direction: column;
                width: 30%;
                margin-right: 5%;
                margin-bottom: 20px;
            }
            .project:nth-child(3n) {
                margin-right: 0;
            }
            .project a.img:hover::after {
                transform: scaleX(0);
            }
            .project img {
                width: 100%;
                height: 120px;
            }
            .project a.title {
                display: block;
                width: fit-content;
                font-weight: 900;
                margin-top: 2px;
                margin-bottom: 2px;
                font-size: 13px;
            }
            .project a.creator {
                display: block;
                width: fit-content;
                font-size: 13px;
                margin-bottom: 3px;
            }
            .project p {
                margin: 0;
                font-size: 13px;
                width: 100%;
            }
        </style>
        <!--Projects page-->
        <style>
            .page.projects .content {
                width: 80%;
                margin: 5px auto;
            }
            .page.projects .content #projectSearch {
                background-color: #333;
                color: #efefef;
                outline: none;
                border: none;
                font-family: var(--first-font);
                font-size: 1.2rem;
                width: 100%;
                padding: 10px 0 10px 40px;
                margin: 0 0 20px;
            }
            .page.projects .content .material-icons {
                transform: translate(8px, 37.5px);
            }
        </style>
        <!--Subscribe page-->
        <style>
            .page.subscribe .section {
                display: block;
                width: 85%;
                margin: 25px auto;
            }
            .page.subscribe .section h1 {
                font-family: var(--first-font);
            }
            .page.subscribe .section p {
                opacity: 0.7;
                font-family: var(--third-font);
                margin: 7px auto 10px;
                font-size: 1.15rem;
            }
        </style>
        <!--Updates page-->
        <style>
            .page.updates .content {
                display: flex;
                height: 35vw;
                font-family: var(--third-font);
                justify-content: center;
                align-items: center;
            }
        </style>
    </head>
    <body>
        <!--Navbar-->
        <div class="navbar">
            <div id="menu-wrap" class="menu-wrap">
                <div class="hamburger">
                    <div></div>
                </div>
            </div>
            <div id="navmenu" class="navmenu">
                <a href="#" onclick="closeMenu();changePage(0);">
                    <i class="material-icons">home</i><span>Home</span>
                </a>
                <a href="#" onclick="closeMenu();changePage(1);">
                    <i class="material-icons">people</i><span>Members</span>
                </a>
                <a href="#" onclick="closeMenu();changePage(2);">
                    <i class="material-icons">code</i><span>Projects</span>
                </a>
                <a href="#" onclick="closeMenu();changePage(3);">
                    <i class="material-icons">insert_link</i><span>Subscribe</span>
                </a>
                <a href="#" onclick="closeMenu();changePage(4);">
                    <i class="material-icons-outlined">info</i><span>Updates</span>
                </a>
            </div>
            <div id="overlay" class="overlay">
            </div>
        </div>
        <!--Home page-->
        <div class="page home">
            <div class="landing">
                <h1>Team Sisimus</h1>
            </div>
            <div class="section-text">
                <h1>About Us</h1>
                <p>Team Sisimus is one of the six teams in the <a target="_blank" href="https://www.khanacademy.org/computer-programming/primavera-2021/4760316467429376">2nd Primavera contest</a> hosted by <a target="_blank" href="https://www.khanacademy.org/profile/ncochran2/">Iron Programming</a>. Primavera was the first and most likely the most popular of many user-held contests on Khan Academy in 2020. It has returned in 2021, bigger than ever and with all new avatars, one of which was Sisimus.</p>
                <div id="avatarImgs" class="avatarImgs">
                </div>
            </div>
            <div style="background-color: #181818;" class="section-text">
                <h1>Our Goal</h1>
                <p>There is one objective which is obvious to most in Primavera: to win. Team Sisimus doesn't look at it that way. Khan Academy has always been here to urge people to learn and help them do it in a fun way. We believe all computer programming contests should reflect that same message, even those held by users.</p>
                <p>Our goal throughout this year's Primavera is to inspire and build each other up, both in confidence and teamwork, and in knowledge and growth. Through this positive attitude, we hope not just to inspire each other, but to inspire our judges and fellow teams in Primavera. There should never be any negativity towards each other but only striving to better oneself.</p>
                <p>And while winning isn't our main goal, we'd be thrilled if we did finish in first place. We're pumped up and ready to go on the adventure together to see what will happen. </p>
            </div>
            <div class="section members">
                <h1>Members</h1>
                <p>Check out our team of amazing programmers!</p>
                <button class="viewBtn" onclick="changePage(1)">View</button>
            </div>
            <div class="section projects">
                <h1>Projects</h1>
                <p>Check out the programs we've made for Primavera!</p>
                <button class="viewBtn" onclick="changePage(2)">View</button>
            </div>
            <div class="section subscribe">
                <h1>Subscribe</h1>
                <p>Subscribe to get notified for all our future releases!</p>
                <button class="viewBtn" onclick="changePage(3)">View</button>
            </div>
            <div class="section-text leaderboard">
                <h1>Leaderboard</h1>
                <table id="leaderboardTable">
                    <tr>
                        <th>Rank</th>
                        <th>Team</th>
                        <th>Points</th>
                    </tr>
                </table>
            </div>
            <div style="background-color: #181818;" class="section-text showcase">
                <h1>Showcase</h1>
                <div id="showcase-content"></div>
            </div>
        </div>
        <!--Members page-->
        <div class="page members">
            <div class="splash-text">
                <h1>Members</h1>
            </div>
            <div class="content">
                <span class="material-icons">search</span>
                <input type="text" id="memberSearch" onkeyup="searchMembers()" placeholder="Member's name" />
                <div id="member-content"></div>
            </div>
        </div>
        <!--Projects page-->
        <div class="page projects">
            <div class="splash-text">
                <h1>Projects</h1>
            </div>
            <div class="content">
                <span class="material-icons">search</span>
                <input type="text" id="projectSearch" onkeyup="searchMembers()" placeholder="Author's name" />
                <div id="projects-content"></div>
            </div>
        </div>
        <!--Subscribe page-->
        <div class="page subscribe">
            <div class="splash-text">
                <h1>Subscribe</h1>
            </div>
            <div class="section">
                <h1>Why Subscribe?</h1>
                <p>So that you get notified whenever we release a new project.</p>
            </div>
            <div class="section">
                <h1>How to subscribe?</h1>
                <p>Subscribe by posting a period (.) or anything less than three characters in the subscribe thread in the Tips and Thanks of this program to subscribe.</p>
                <p>We'll try our best to release quality projects for you guys so stay tuned!</p>
            </div>
            <div class="section">
                <h1>How does subscribing work?</h1>
                <p>Khan Academy auto-hides all comments under three characters. If you post a comment under three characters in a thread, you will get notified every time something is posted in it — but no one except you can see your comment and no one else recieves a notification.</p>
            </div>
        </div>
        <!--Updates page-->
        <div class="page updates">
            <div class="splash-text">
                <h1>Updates</h1>
            </div>
            <div id="updates-content" class="content">
            </div>
        </div>
        <script></script>
        <!--Thumbnail Code - Credit to @birdwatcher03!-->
        <script src="https://cdn.jsdelivr.net/npm/html2canvas@1.0.0-rc.3/dist/html2canvas.min.js"></script>
        <script type>
            var body = document.getElementsByTagName("body")[0];
            window.addEventListener("keydown", function(e) {
                if (e.keyCode === 27) {
                    document.getElementById("menu-wrap").style.display = "none";
                    body.style.pointerEvents = "none";
                } else if (e.keyCode === 65) {
                    body.style.pointerEvents = "all";
                    document.getElementById("menu-wrap").style.display = "block";
                }
            });
            var save = function() {
                html2canvas(document.body, {
                        allowTaint: false,
                        useCORS: true,
                        width: document.documentElement.clientWidth,
                        height: document.documentElement.clientWidth,
                    })
                    .then(function(canvas) {
                        b64Img = canvas.toDataURL();
                        window.top.postMessage(b64Img, "https://www.khanacademy.org/");
                    });
            };
            var handleSave = function(e) {
                if (JSON.parse(e.data)
                    .screenshot) {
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
        <!--Navbar shenanigans-->
        <script type>
            var menuWrap = document.getElementById("menu-wrap");
            var navmenu = document.getElementById("navmenu");
            var overlay = document.getElementById("overlay")
            menuWrap.addEventListener("click", e => {
                e.preventDefault();
                openMenu();
            });
            overlay.addEventListener("click", e => {
                e.preventDefault();
                closeMenu();
            });
            function openMenu() {
                navmenu.classList.add("open");
                overlay.classList.add("open");
            }
            function closeMenu() {
                navmenu.classList.remove("open");
                overlay.classList.remove("open");
            }
        </script>
        <!--API function (credit to Steffan!!!)-->
        <script type>
            function api(s, f) {
                const fname = "apiF" + Date.now().toString(36).slice(2) + Math.random().toString(36).slice(2);
                window[fname] = f;
                const script = document.createElement("script");
                script.src = s + fname;
                script.async = 1;
                document.body.appendChild(script);
            }
        </script>
        <!--Page changing-->
        <script type>
            var pages = document.getElementsByClassName("page");
            var navlinks = document.querySelectorAll("#navmenu a");
            console.log(navlinks);
            var currentPage;
            function changePage(which) {
                if (typeof currentPage === "number") {
                    pages[currentPage].style.display = "none";
                    for (var i = 0; i < navlinks.length; i++) {
                        navlinks[i].classList.remove("selected");
                    }
                } else {
                    for (var i = 0; i < pages.length; i++) {
                        pages[i].style.display = "none";
                    }
                    for (var i = 0; i < navlinks.length; i++) {
                        navlinks[i].classList.remove("selected");
                    }
                }
                currentPage = which;
                pages[currentPage].style.display = "block";
                navlinks[currentPage].classList.add("selected");
                console.log(navlinks[currentPage].innerHTML);
                pages[currentPage].style.animation = "1.3s pageAnimation forwards";
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }
            changePage(0);
        </script>
        <!--Member list filling, noting, etc-->
        <script type>
            var members = [{
                    "level": 2,
                    "kaid": "kaid_1004451013611304326104565",
                    "username": "Perduejamma #SisimusFTW",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_1097652832610880915794364",
                    "username": "DaMasterCoder #Sisimus",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_1158151708046610819094209",
                    "username": "Galaxy027❤#Sisimus",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 3,
                    "kaid": "kaid_1172711673134691260881313",
                    "username": "ℂ𝕎 #SisimusFTW",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_1185133281070480676907321",
                    "username": "Ecko",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_1187118281343951114570173",
                    "username": "Blue Fire 🔥💥🔥💥",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_127763080010332907536767",
                    "username": "Powerledge#SisimusFTW",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_130943294326435548786618",
                    "username": "Warrior Studios",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_17943340250329479986785",
                    "username": "🎑Midnight Studios🎑 (SisimusFTW)",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_19223556717554780257321",
                    "username": "SamtheCoder123#SisimusFTW",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_201004688821985122537481",
                    "username": "ŁąƶƹřŁƹǥƹɲȡ ¥ ȿ #apex",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_22103396394112697712344",
                    "username": "SapphireProgrammer #Sisimus",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_223412511844068059888693",
                    "username": "M. Murray",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_240100485233589936691755",
                    "username": "The Multiverse Hero",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_321161650207363605628912",
                    "username": "ᑕ𝒚𝗀пu𝗦",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_449303972470051469735703",
                    "username": "Hypercube (Sisimus)",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_51339589643237903664373",
                    "username": "Magma",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_516653234585536804028120",
                    "username": "Rake Nightfur #Spread the Gospel",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_517531741897350140129637",
                    "username": "FoxyN🦊",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_576605215535074736397767",
                    "username": "Roland Miller, the Spicy Potato Man",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_591859151354197599750018",
                    "username": "Shanmukha P",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 3,
                    "kaid": "kaid_600198987757497388218405",
                    "username": "Neon Byte",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_601675949132901466330283",
                    "username": "Grink",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_627269625439960593890450",
                    "username": "johnnyboythechamp",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_637598866971821730083293",
                    "username": "Kai Ho #Sisimus",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_678196886326567020762778",
                    "username": "ℤ𝕖𝕍𝕠𝕚𝕚𝕕 [Frostine]",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_681089987425266577892907",
                    "username": "Pants #SisimusFTW",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_835969940210375180625844",
                    "username": "Cypher (𝕊𝕚𝕤𝕚𝕞𝕦𝕤)",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_885884190817427031599904",
                    "username": "᥇ꪶꪊꫀꪑⅈડ𝕥 #Sisimus",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 3,
                    "kaid": "kaid_889538221957342292210697",
                    "username": "Mushy Avocado",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_903966361915125576284278",
                    "username": "aeych",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_961705825143409660098605",
                    "username": "絵　Blazing coder `小寺様 合理lo",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 3,
                    "kaid": "kaid_96558739702575557799545",
                    "username": "Quinn Hardbrook [BANNED]",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 3,
                    "kaid": "kaid_998231220553965557358689",
                    "username": "-ᗪoⲛⲧᗩsKⲘⲉ🌐-[Sisimus]",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_365356536000805634214621",
                    "username": "Shadow #BadPunsArmy",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_1090216355902071349729503",
                    "username": "The Logician #SISIMUS",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_932054068160588945196577",
                    "username": "TheFriend101",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_546044268271192656690182",
                    "username": "Captain Loud Dragon",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_981411569149135670002061",
                    "username": "Rnbean [Sisimus]",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_410186845407578008297959",
                    "username": "Ruby Phoenix #Sisimus",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 1,
                    "kaid": "kaid_414864191595603401877119",
                    "username": "PolishStudios [Sisimus]",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_792426015693917359236204",
                    "username": "𝘽𝙚𝙣x10 | #TeamStealth",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_560582362386235305197391",
                    "username": "Deeeep.io #sisimus",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_923470279309986828488314",
                    "username": "ıllıllı тυρ ıllıllı",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 3,
                    "kaid": "kaid_125546068146291180258877",
                    "username": "Red Arrow",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_770553674524080886285792",
                    "username": "Frost",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_520619588433282991676054",
                    "username": "Bryseany#TeamSisimus",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_1075322271131312408513109",
                    "username": "DC29 #Sisimus",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_1118387647375615687087981",
                    "username": "Ⲧⲏⲉ_Ⲣⲁꞅⲁⲇⲟⲭ",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 4,
                    "kaid": "kaid_1145736347967321566976221",
                    "username": "Phi",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_30369373396536161666048",
                    "username": "𝙏𝙝𝙚 𝙈𝙖𝙣𝙙𝙖𝙡𝙤𝙧𝙞𝙖𝙣®",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 2,
                    "kaid": "kaid_466901598061158732699984",
                    "username": "ӨMΛЯ [YUSSUF] #SismusFTW!",
                    "score": 0,
                    "wins": 0
                },
                {
                    "level": 0,
                    "kaid": "kaid_8286793869746339014583786",
                    "username": "CodingGirl#SISIMUS",
                    "score": 0,
                    "wins": 0
                }
            ].sort(function(a, b) {
                return a.level > b.level ? -1 : 1;
            });
            var avatars = [
                "https://www.khanacademy.org/computer-programming/sisimus-seed/5549972001341440/latest.png",
                "https://www.khanacademy.org/computer-programming/sisimus-seedling/4622647860609024/latest.png",
                "https://www.khanacademy.org/computer-programming/sisimus-sapling/6036546476523520/latest.png",
                "https://www.khanacademy.org/computer-programming/sisimus-tree/4704693882667008/latest.png",
                "https://www.khanacademy.org/computer-programming/sisimus-ultimate/5609450419732480/latest.png"
            ];
            var membersCont = document.getElementById("member-content");
            function finishLoad() {
                //level.addEventListener("input", getUsers);
                nickname.addEventListener("input", getUsers);
                getUsers();
            }
            var loaded = 0;
            var savedNotes = window.localStorage.getItem("team-sisimus-member-notes");
            if (savedNotes !== null) {
                savedNotes = JSON.parse(savedNotes);
            } else {
                savedNotes = [];
            }
            api("https://www.khanacademy.org/api/internal/discussions/ag5zfmtoYW4tYWNhZGVteXJpCxIIVXNlckRhdGEiRnVzZXJfaWRfa2V5X2h0dHA6Ly9pZC5raGFuYWNhZGVteS5vcmcvNTBiYzUyN2M0OWQ3NDYwYTlkZGE2NjQyMTNiYTIzMDgMCxIIRmVlZGJhY2sYgICd_6yP5AsM/replies?format=pretty&callback=", x => {
                var data = x;
                for (var i = 0; i < data.length; i++) {
                    var index = JSON.parse(data[i].content);
                    for (var e = 0; e < index.length; e++) {
                        var score = index[e];
                        for (var u = 0; u < members.length; u++) {
                            if (members[u].kaid === score.kaid) {
                                members[u]["score"] += Number(score.points);
                            }
                        }
                    }
                }
                if (loaded === members.length) {
                    getUsers();
                }
            });
            for (var i = 0; i < members.length; i++) {
                api("https://www.khanacademy.org/api/internal/user/profile?kaid=" + members[i].kaid + "&format=pretty&callback=", x => {
                    var data = x;
                    var index;
                    for (var i = 0; i < members.length; i++) {
                        if (members[i].kaid === data.kaid) {
                            index = i;
                        }
                    }
                    members[index]["nickname"] = data.nickname;
                    members[index]["username"] = data.username;
                    if (savedNotes !== null) {
                        members[index]["note"] = savedNotes[index];
                    }
                    loaded++;
                    if (loaded === members.length) {
                        finishLoad();
                    }
                });
            }
            var nickname = document.getElementById("memberSearch");
            //var level = document.getElementById("level");
            function getUsers() {
                membersCont.innerHTML = "";
                //var selected = [...level.options].filter(option => option.selected).map(option => option.value);
                //for (var i = 0; i < selected.length; i++) {
                //    selected[i] = Number(selected[i]);
                //}
                var name = nickname.value.toLowerCase();
                if (savedNotes === null) {
                    savedNotes = [];
                }
                for (var i = 0; i < members.length; i++) {
                    var index = members[i];
                    if ( /*selected.indexOf(index.level) !== -1 &&*/ index.nickname.toLowerCase().includes(name.toLowerCase()) && !index.removed) {
                        var element = document.createElement("div");
                        element.innerHTML = `<img src="${avatars[index.level]}"/><div class="right"><a target="_blank" href="https://khanacademy.org/profile/${index.kaid}">${index.nickname}</a><div class="username">@${index.username}</div><table><tr><th>Wins</th><th>Level</th><th>Points</th></tr><tr><td>${index.wins}</td><td>${index.level}</td><td>${index.score}</td></tr></table><br><input placeholder = "Type a short note here" style = "display : none;" class = "note-input">${savedNotes[i] === null || savedNotes[i] === undefined || savedNotes === null ? "" : "<p id = \"notes\">Notes: " + savedNotes[i] + "</p>"}</div>`;
                        element.classList.add("member-card")
                        var notes = document.createElement("span");
                        notes.innerHTML = savedNotes[i] === null || savedNotes[i] === undefined ? "Add note" : "Edit note";
                        notes.classList.add("note-add");
                        notes.dataset.index = i;
                        notes.addEventListener("click", function() {
                            var pElement = this.parentElement.getElementsByClassName("right")[0];
                            var note = pElement.getElementsByTagName("input")[0];
                            note.style.display = "block";
                            note.dataset.index = this.dataset.index;
                            var noteElement = pElement.getElementsByTagName("p");
                            if (noteElement.length === 1) {
                                noteElement = noteElement[0];
                                noteElement.innerHTML = "";
                            } else {
                                var noteElement = document.createElement("p");
                                noteElement.classList.add("notes");
                                pElement.appendChild(noteElement);
                            }
                            note.addEventListener("keypress", function(e) {
                                if (e.keyCode === 13) {
                                    if (savedNotes === null) {
                                        savedNotes = [];
                                    }
                                    var value = this.value === "" ? null : this.value;
                                    savedNotes[this.dataset.index] = value;
                                    var pElement = this.parentElement;
                                    pElement.getElementsByTagName("input")[0].style.display = "none";
                                    if (value !== null) {
                                        pElement.getElementsByTagName("p")[0].textContent = "Notes: " + this.value;
                                    } else {
                                        pElement.getElementsByTagName("p")[0].textContent = "";
                                    }
                                    window.localStorage.setItem("team-sisimus-member-notes", JSON.stringify(savedNotes));
                                }
                            });
                        });
                        element.appendChild(notes);
                        membersCont.appendChild(element);
                    }
                }
            }
        </script>
        <!--Leaderboard filling-->
        <script type>
            var teams = [{
                    name: 'Sisimus',
                    homepageId: '5480663240097792',
                    points: 384.1,
                },
                {
                    name: 'Lappa',
                    homepageId: '5748190067245056',
                    points: 388.25,
                },
                {
                    name: 'Frostine',
                    homepageId: '5314429701799936',
                    points: 492.95,
                },
                {
                    name: 'Vortan',
                    homepageId: '6541485458538496',
                    points: 402.63,
                },
                {
                    name: 'Aviconazul',
                    homepageId: '5253399692918784',
                    points: 465.3,
                },
                {
                    name: 'Turtela',
                    homepageId: '5697278741266432',
                    points: 393.55,
                }
            ].sort((a, b) => a.points > b.points ? -1 : 1);
            var leaderboard = document.getElementById("leaderboardTable");
            teams.forEach((team, i) => {
                let tr = document.createElement("tr");
                let j = i + 1;
                tr.innerHTML = `<td>${j}</td><td><a target="_blank" href="https://www.khanacademy.org/computer-programming/-/${team.homepageId}">${team.name}</a></td><td>${team.points}</td>`;
                leaderboard.appendChild(tr);
            });
        </script>
        <!--Project filling-->
        <script type>
            var projects = [{
                    id: "5480663240097792",
                    title: null,
                    kaid: null,
                    author: null,
                    votes: null
                },
                {
                    id: "6705250606989312",
                    title: null,
                    kaid: null,
                    author: null,
                    votes: null
                },
                {
                    id: "4817441772224512",
                    title: null,
                    kaid: null,
                    author: null,
                    votes: null
                },
                {
                    id: "4860739069100032",
                    title: null,
                    kaid: null,
                    author: null,
                    votes: null
                },
                {
                    id: "5075102178689024",
                    title: null,
                    kaid: null,
                    author: null,
                    votes: null
                },
                {
                    id: "6176607786975232",
                    title: null,
                    kaid: null,
                    author: null,
                    votes: null
                },
                {
                    id: "6301352301903872",
                    title: null,
                    kaid: null,
                    author: null,
                    votes: null
                },
                {
                    id: "5244887612997632",
                    title: null,
                    kaid: null,
                    author: null,
                    votes: null
                },
                {
                    id: "5250507032444928",
                    title: null,
                    kaid: null,
                    author: null,
                    votes: null
                },
            ];
            var projectsLoaded = 0;
            var howManySpecialProjectsToShow = 6;
            var showcase = document.getElementById("showcase-content");
            for (var i = 0; i < projects.length; i++) {
                api("https://www.khanacademy.org/api/internal/scratchpads/" + projects[i].id + "?format=pretty&callback=", x => {
                    var data = x;
                    for (var i = 0; i < projects.length; i++) {
                        if (Number(projects[i].id) === data.id) {
                            var index = i;
                        }
                    }
                    projects[index]["kaid"] = data.kaid;
                    projects[index]["votes"] = data.sumVotesIncremented;
                    projects[index]["spinoffs"] = data.spinoffCount;
                    projects[index]["title"] = `${data.title.length < 15 ? data.title : data.title.substr(0, 17) + "..."}`;
                    api("https://www.khanacademy.org/api/internal/user/profile?kaid=" + projects[index].kaid + "&format=pretty&callback=", x => {
                        var data = x;
                        for (var i = 0; i < projects.length; i++) {
                            if (projects[i].kaid === data.kaid) {
                                var index = i;
                            }
                        }
                        projects[index]["author"] = `${data.nickname.length < 15 ? data.nickname : data.nickname.substr(0, 22) + "..."}`;
                        projectsLoaded++;
                        if (projectsLoaded === projects.length) {
                            getProjects();
                            for (var i = 0; i < howManySpecialProjectsToShow; i++) {
                                var element = document.createElement("div");
                                element.innerHTML = `<a href = "https://www.khanacademy.org/computer-programming/i/${projects[i].id}" class = "img"><img src = "https://www.khanacademy.org/computer-programming/i/${projects[i].id}/latest.png" width = "200"></a><a href = "https://www.khanacademy.org/computer-programming/i/${projects[i].id}" class = "title"><h4>${projects[i].title}</h4></a><a href = "https://www.khanacademy.org/profile/${projects[i].kaid}" class = "creator"><h5>${projects[i].author}</h5></a><p style = "margin: 0; font-size: 13px; width: 100%;">${projects[i].votes} votes · ${projects[i].spinoffs} ${projects[i].spinoffs === 1 ? "Spin-Off" : "Spin-Offs"}</p>`;
                                element.classList.add("project");
                                element.style.display = "inline-block";
                                showcase.appendChild(element);
                            }
                        }
                    })
                });
            }
            var authorName = document.getElementById("projectSearch");
            //var sortBy = document.getElementById("sort-by");
            var projectsElement = document.getElementById("projects-content");
            function getProjects() {
                projectsElement.innerHTML = "";
                //var sort = sortBy.value;
                var name = authorName.value;
                //switch(sort) {
                //    case "votes" :
                //        projects.sort(function(a, b) {
                //            return b.votes - a.votes;
                //        });
                //    break;
                //    case "score" :
                projects.sort(function(a, b) {
                    return b.score - a.score;
                });
                //    break;
                //}
                for (var i = 0; i < projects.length; i++) {
                    if (projects[i].author.toLowerCase().includes(name.toLowerCase())) {
                        var element = document.createElement("div");
                        element.innerHTML = `<a href = "https://www.khanacademy.org/computer-programming/i/${projects[i].id}" class = "img"><img src = "https://www.khanacademy.org/computer-programming/i/${projects[i].id}/latest.png" width = "200"></a><a href = "https://www.khanacademy.org/computer-programming/i/${projects[i].id}" class = "title"><h4>${projects[i].title}</h4></a><a href = "https://www.khanacademy.org/profile/${projects[i].kaid}" class = "creator"><h5>${projects[i].author}</h5></a><p>${projects[i].votes} votes · ${projects[i].spinoffs} ${projects[i].spinoffs === 1 ? "Spin-Off" : "Spin-Offs"}</p>`;
                        element.classList.add("project");
                        element.style.display = "inline-block";
                        projectsElement.appendChild(element);
                    }
                }
            }
            authorName.addEventListener("input", function() {
                getProjects();
            });
            //sortBy.addEventListener("input", function() {
            //    getProjects();
            //});
        </script>
        <!--Updates filling-->
        <script type>
            var key = "ag5zfmtoYW4tYWNhZGVteXI_CxIIVXNlckRhdGEiHGthaWRfOTY1NTg3Mzk3MDI1NzU1NTc3OTk1NDUMCxIIRmVlZGJhY2sYgIC9jJ_1tQsM";
            var updatesThread = document.getElementById("updates-content");
            function cleanseText(text) {
                text = text.replace(/</g, "&lt;");
                text = text.replace(/>/g, "&gt;")
                text = "\n" + text;
                text = text.replace(/[^src = \"](https:\/\/[^\s\n]+)/gi, "<a href = \"$1\" target = \"_blank\">$1</a>");
                text = text.replace(/\n([^\n]+)/g, "<p>$1</p>");
                text = text.replace(/([^\\])\_([^\_]+)\_/g, "$1<em>$2</em>");
                text = text.replace(/([^\\])\*([^\*]+)\*/g, "$1<strong>$2</strong>");
                text = text.replace(/([^\\])```([^`]+)```/g, "$1<code style = \"display : block; white-space : pre-wrap;\" class = \"block-code\">$2</code>");
                text = text.replace(/([^\\])`([^\`]+)`/g, "$1<code style = \"display : inline;\">$2</code>");
                return text;
            }
            function timeSince(datePosted) {
                var timePosted = {
                    v: datePosted,
                    year: datePosted.slice(0, 4),
                    month: datePosted.slice(5, 7),
                    day: datePosted.slice(8, 10),
                    hour: datePosted.slice(11, 13),
                    min: datePosted.slice(14, 16),
                    sec: datePosted.slice(17, 19),
                };
                var dateNow = new Date().toUTCString();
                var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                var timeNow = {
                    v: dateNow,
                    year: dateNow.slice(12, 16),
                    month: months.indexOf(dateNow.slice(8, 11)) < 10 ? "0" + (months.indexOf(dateNow.slice(8, 11)) + 1) : String(months.indexOf(dateNow.slice(8, 11)) + 1),
                    day: dateNow.slice(5, 7),
                    hour: dateNow.slice(17, 19),
                    min: dateNow.slice(20, 22),
                    sec: dateNow.slice(23, 25)
                };
                var timeSince = {
                    year: timeNow.year - timePosted.year,
                    month: timeNow.month - timePosted.month,
                    day: timeNow.day - timePosted.day,
                    hour: timeNow.hour - timePosted.hour,
                    min: timeNow.min - timePosted.min,
                    sec: timeNow.sec - timePosted.sec,
                };
                if (timeSince.month < 0) {
                    timeSince.year--;
                    timeSince.month += 12;
                }
                if (timeSince.day < 0) {
                    timeSince.month--;
                    timeSince.day += 30;
                }
                if (timeSince.hour < 0) {
                    timeSince.day--;
                    timeSince.hour += 24;
                }
                if (timeSince.min < 0) {
                    timeSince.hour--;
                    timeSince.min += 60;
                }
                if (timeSince.sec < 0) {
                    timeSince.min--;
                    timeSince.sec += 60;
                }
                var timeSincePosted;
                if (timeSince.year > 0) {
                    timeSincePosted = timeSince.year + (timeSince.year === 1 ? " year ago" : " years ago");
                } else {
                    if (timeSince.month > 0) {
                        timeSincePosted = timeSince.month + (timeSince.month === 1 ? " month ago" : " months ago");
                    } else {
                        if (timeSince.day > 0) {
                            timeSincePosted = timeSince.day + (timeSince.day === 1 ? " day ago" : " days ago");
                        } else {
                            if (timeSince.hour > 0) {
                                timeSincePosted = timeSince.hour + (timeSince.hour === 1 ? " hour ago" : " hours ago");
                            } else {
                                if (timeSince.min > 0) {
                                    timeSincePosted = timeSince.min + (timeSince.min === 1 ? " minute ago" : " minutes ago");
                                } else {
                                    timeSincePosted = "A few seconds ago";
                                }
                            }
                        }
                    }
                }
                return timeSincePosted;
            }
            api("https://www.khanacademy.org/api/internal/discussions/" + key + "/replies?format=pretty&callback=", x => {
                var data = x.reverse();
                for (var i = 0; i < data.length; i++) {
                    var element = document.createElement("div");
                    element.innerHTML = `<h2 class = "title"><a href = "https://www.khanacademy.org/profile/${data[i].authorKaid}">${data[i].authorNickname}</a> <span>${timeSince(data[i].date)}</span></h2><p>${cleanseText(data[i].content)}</p>`;
                    element.classList.add("updates-card");
                    updatesThread.appendChild(element);
                }
            });
        </script>
    </body>
</html>