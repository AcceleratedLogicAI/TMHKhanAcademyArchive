<!DOCTYPE html>
<html>

    <!-- 
    
    Welcome to Team Wolf Legends' homepage! This team is lead by Chloe148. It consists of coders beginners-expert, and anyone is welcome! We always try our best and never give up.
    
    -->




    <head>
        <meta charset="utf-8">
        <title>Team Wolf Legends Homepage</title>
        
        <link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Ubuntu&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Unica+One&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Inline+Text:wght@700&display=swap" rel="stylesheet">
    </head>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        p, a, span, h1, h2, h3, h4, h5, h6, footer, ul, li {
            color: white;
        }
        
        h1 {
            font-family: 'Big Shoulders Inline Text', cursive;
            font-size: 3.8rem;
            position: relative;
            margin-left: auto;
            margin-right: auto;
            top: 20%;
            width: 16rem;
            padding: 10px;
            background: rgb(0, 0, 0, 0.4);
        }
        
        h2, h3, h4 {
            font-family: 'Unica One', cursive;
        }
        
        h3 {
            font-size: 21px;
            margin-bottom: 0.8em;
            padding: 0% 5%;
        }
        
        p, a, span, footer, ul, li {
            font-family: 'Ubuntu', sans-serif;
            font-size: 17px;
            line-height: 21px;
        }
        
        p {
            margin-bottom: 2em;
            padding: 0% 5%;
        }
        
        ul {
            margin-left: 10%;
        }
        
        li {
            margin-bottom: 1.2rem;
        }
        
        a {
            text-decoration: none;
        }
        
        .page a {
            display: inline-block;
        }
        
        .page a::before {
            content: "";
            display: block;
            width: 100%;
            height: 2px;
            margin-bottom: -22px;
            background: #ff6363;
            transition: 300ms;
        }
        
        .page a:hover::before {
            height: 1.3rem;
        }
        
        .page a:hover {
            color: #202040;
        }
         
        nav {
            position: sticky;
            top: 0;
            left: 0;
            right: 0;
            padding: 0px;
            margin-bottom: 20x solid;
        }
        
        .nav-link {
            float: right;
            padding: 20px 8.2px;
            background: rgb(0, 0, 0, 0.5);
        }
        
        .nav-link-active, .nav-link:active {
            background-color: #ff6363;
            color: white;
        }
        
        .nav-link:hover {
            background-color: rgb(0, 0, 0, 0.2);
        }
        
        .page {
            margin-top: 58px;
            width: 100%;
            min-height: 90vh;
            background-color: rgb(89, 1, 1);
        }
        
        .page h2 {
            padding: 5%;
            font-size: 2.5em;
            margin-top: 1em;
            margin-bottom: 1em;
        }
        
        #cover {
            width: 100%;
            height: 120vh;
            background: linear-gradient(to bottom, rgba(0, 0, 0, 0.6) , rgba(0,0,0,0.3), rgba(0,0,0,0.6)),
            url("https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Mexican_Wolf_2_yfb-edit_1.jpg/536px-Mexican_Wolf_2_yfb-edit_1.jpg");
            overflow: hidden;
            background-repeat: no-repeat;
            background-position: center;
            background-attachment: fixed;
            background-size: cover;
            margin-bottom: -58px;
        }
        
        #cover span {
            font-family: 'Big Shoulders Inline Text', cursive;
            font-size: 22px;
            position: relative;
            left: 31vw;
            top: 24.0vh;
            letter-spacing: 5.3px;
        }
        
        #champs {
            font-family: 'Big Shoulders Inline Text', cursive;
            font-size: 16px;
            padding: 20px 23px;
        }
        
        .box {
            width: 70%;
            border: 1px solid #543864;
            box-shadow: 3px 3px 0px #543864;
            padding: 10px;
            margin-left: auto;
            margin-right: auto;
            margin-bottom: 5%;
            overflow: auto;
        }
        
        .box .header {
            padding-bottom: 1px;
            border-bottom: 1px dashed;
        }
        
        .box .member-position {
            font-size: 14px;
        }
        
        .box img {
            height: 100px;
            float: right;
            
        }
        
        footer {
            position: relative;
            margin-top: 4rem;
            bottom: 0em;
            background: rgb(41, 0, 0);
            height: 35px;
            width: 100%;
        }
        
        footer a {
            font-size: 16px;
        }
        
        footer p {
            font-size: 16px;
            padding: 5px 0 0 0 ;
            width: 50%;
            margin-left: auto;
            margin-right: auto;
        }
        
        ::-webkit-scrollbar-track {
            background-color: #1a1a36;
        }

        ::-webkit-scrollbar {
            width: 12px;
            background-color: #F5F5F5;
        }

        ::-webkit-scrollbar-thumb {
            background-color: #ff6363;
            background-image: -webkit-linear-gradient(90deg,rgba(0, 0, 0, 0) -10%, #543864);
        }
        
        ::-webkit-scrollbar-thumb:hover {
            background-image: -webkit-linear-gradient(90deg,rgba(0, 0, 0, 0.3) 29%, #543864);
        }
        
        .tag {
            display: inline-block;
            margin: 8px 3px;
            padding: 1px 3px;
            font-size: 14px;
            color: #543864;
            background: #ff6363;
            border-radius: 20px;
        }
    </style>
    
    <body>
    
    <!-- cover page -->
    <div id="cover">
        <h1 id ="title">Team Wolf Legends</h1>
        <span><br>Becoming leaders</span>
    </div>
    
    <!-- navigation -->
    <nav>
        <a class="nav-link" href = "javascript:changePage(1);">Credits</a>
        <a class="nav-link" href = "javascript:changePage(2);">Members</a>
        <a class="nav-link "href = "javascript:changePage(3);">Join</a>
        <a class="nav-link" href = "javascript:changePage(4);">Blog</a>
        <a class="nav-link" href = "javascript:changePage(5);">Programs</a>
        <a class="nav-link" href = "javascript:changePage(6);">Subscribe</a>
        <a class="nav-link" href = "javascript:changePage(7);">Home</a>
        <a class="nav-link" id="champs" href = "#title">Team Wolf Legends</a>
        
    </nav>
    
    <!-- main pages -->
    
    <!-- credits -->
    <div class="page">
        <h2>CREDITS</h2>
        <p>Lots of credit given to Totoro and Josiah Westendorf for helping me in the making of this webpage!</p>
        
        <ul>
        <li>
            Big thanks to <a href="https://www.khanacademy.org/profile/trArittra"><strong>Totoro</strong></a> for the webpage design!
        </li>
        <li> Another big thanks to <a href="https://www.khanacademy.org/profile/kaid_258756185573910764264460"><strong>Josiah Westendorf</strong></a> for helping with some of the designs! </li>
        </ul>
        
        <footer><p>© 2021, Team Wolf Legends and <a href="https://www.khanacademy.org/profile/trArittra/">Totoro!</a></p></footer>    
    </div>
    
    <!-- Members -->
    <div class="page">
        <h2>MEMBERS</h2>
        <p>All of our members are hard-working coders who never give up and push beyond their limits to become leaders! We currently have <strong>10 members</strong> in our team. The members are sorted by most recent (from the bottom).<br><br>Levels have been removed. <a href="javascript:changePage(4);"><strong>Read more.</strong></a><br><br>About <strong>🔥Hot Streaks🔥</strong>: Hot streaks can be achieved when a particular member is consistently making programs for the team.</p>
        <div class="box">
<span class="member-name"><a href="https://www.khanacademy.org/profile/kaid_405562338449650525480837/">Chloe148</a></span>
<br>
<span class="member-position">Team Creator</span>
        </div>
        <div class="box">
<span class="member-name"><a href="https://www.khanacademy.org/profile/kaid_22066598582888909424832">Malycia | Peace</a></span>
<br>
<span class="member-position">Persistent Programmer</span>
        </div>
        <div class="box">
<span class="member-name"><a href="https://www.khanacademy.org/profile/kaid_258756185573910764264460/discussion">Josiah Westendorf</a></span>
<br>
<span class="member-position">Co-Founder</span>
        </div>
        <div class="box">
<span class="member-name"><a href="https://khanacademy.org/profile/kaid_240100485233589936691755/discussion">The Multiverse Hero</a></span>
<br>
<span class="member-position">Persistent Programmer</span>
        </div>
        <div class="box">
<span class="member-name"><a href="https://www.khanacademy.org/profile/kaid_335279540512177885166674/discussion">Winter</a></span>
<br>
<span class="member-position">Co-Founder & Visitor</span>
        </div>
        <div class="box">
<span class="member-name"><a href="https://www.khanacademy.org/profile/kaid_955317332814737652495722/discussion">Simon Saltfindεr</a></span>
<br>
<span class="member-position">Persistent Programmer</span>
        </div>
        <div class="box">
<span class="member-name"><a href="https://www.khanacademy.org/profile/kaid_521021988990825765895486/discussion">Kittycat3349(2)</a></span>
<br>
<span class="member-position">Visitor</span>
        </div>
        <div class="box">
<span class="member-name"><a href="https://www.khanacademy.org/profile/kaid_358475375796371680589382/discussion">DittoGirl</a></span>
<br>
<span class="member-position">Member</span>
        </div>
        <div class="box">
<span class="member-name"><a href="https://www.khanacademy.org/profile/kaid_870128532626617952019875/discussion">Psychic FOX Productions</a></span>
<br>
<span class="member-position">Persistent Programmer</span>
        </div>
        <div class="box">
            <span class="member-name"><a href="https://www.khanacademy.org/profile/kaid_581653165173668356315172/discussion">🌽 pudding 🌻</a></span>
            <br>
            <span class="member-position">Member</span>
        </div>
        
        <footer><p>© 2021, Team Wolf Legends and <a href="https://www.khanacademy.org/profile/trArittra/">Totoro!</a></p></footer>
    </div>

    <!-- join -->
    <div class="page">
        <h2>JOIN US</h2>
        <p><strong>\_(U . U)_/</strong><br><br>
        Sorry, joining is now <strong>closed</strong>.</p>
        
        <footer><p>© 2021, Team Wolf Legends and <a href="https://www.khanacademy.org/profile/trArittra/">Totoro!</a></p></footer>
    </div>
    
    <!-- blog -->
    <div class="page">
        <h2>BLOG</h2>
        <h3>This follows the PST (Pacific Standard Time) timezone and is sorted by NEWEST.</h3>
        
        <div class="box">
            <span class="header">Sunday, April 18, 2021</span>
            <br>
            <br>
            <span class="news">Fixed some content in the members section and the credits section.</span>
        </div>
        
        <div class="box">
            <span class="header">Friday, April 16, 2021</span>
            <br>
            <br>
            <span class="news">Debate about removing levels was started on April somethingth, 2021, and ended today. Removing levels got the majority of votes, so as you can see in the Members Section, the levels were removed.</span>
        </div>
        
        <div class="box">
            <span class="header">Thursday, April 1, 2021</span>
            <br>
            <br>
            <span class="news">The <strong>Members Section</strong> has an update! We've added <strong>Hot Streaks</strong>! Hot streaks are achieved when a member is consistently making programs and gaining levels by the minute. Check out the <strong>Members Section</strong> to see who has the hot streak this week!</span>
        </div>
        
        <div class="box">
            <span class="header">Sunday, March 21, 2021</span>
            <br>
            <br>
            <span class="news">Team Wolf Legends has released their very first game, called <strong>A Wolf of Time</strong>!<br>It's a big accomplishment for all of us!</span>
        </div>
        
        <div class="box">
            <span class="header">Tuesday, March 16, 2021</span>
            <br>
            <br>
            <span class="news">By 10:00 A.M., we have 9 members! Check the Members section to see all our members.<br><br>We have now closed joining. Sorry! Maybe you can keep in touch with us to see whenever we release a new program.</span>
        </div>
        
        <div class="box">
        <span class="header">Monday, March 15, 2021</span>
        <br>
        <br>
        <span class="news">This subpage was created and written by Chloe148! Thanks to Totoro for the subpage design, and also thanks to Josiah Westendorf for the wolf background! </span>
    </div>
    
         <footer><p>© 2021, Team Wolf Legends and <a href="https://www.khanacademy.org/profile/trArittra/">Totoro!</a></p></footer>
    </div>
    
    <!-- Programs -->
    <div class="page">
        <h2>PROGRAMS</h2>
        <p>These incredible programs made by the members of<br> <strong>Team Wolf Legends</strong> were made with lots of love and effort!</p>
        <div class="box">
        <img src="https://www.khanacademy.org/computer-programming/pjs/5809713527603200/5246763574181888.png" alt="Golf Mole png">
        <a href="https://www.khanacademy.org/computer-programming/pjs/5809713527603200">𝙂𝙤𝙡𝙛 𝙈𝙤𝙡𝙚 - By Chloe148</a>
        <br><br>
        <span class="tag">Graphic</span>
        </div>
        <div class="box">
        <img src="https://www.khanacademy.org/computer-programming/fox-thumbnail/6741414005129216/4625500279357440.png" alt="Fox Thumbnail png">
        <a href="https://www.khanacademy.org/computer-programming/fox-thumbnail/6741414005129216"><strong>Fox Thumbnail</strong></a>
        <br><span class="news">By Psychic FOX Productions</span>
        <br><br>
        <span class="tag">Graphic</span>
        <span class="tag">Team-Related</span>
        </div>
        <div class="box">
            <img src="https://www.khanacademy.org/computer-programming/our-gift-to-you/6551977795207168/4722390446587904.png" alt="Our Gift to You png">
            <a href="https://www.khanacademy.org/computer-programming/our-gift-to-you/6551977795207168"><strong>Our Gift to You!</strong> - By Chloe148</a>
            <br><br>
            <span class="tag">Graphic</span>
            <span class="tag">Animation</span>
        </div>
        <div class="box">
            <img src="https://www.khanacademy.org/computer-programming/wolves-twl/4538084809981952/5663984716824576.png" alt="Wolves TWL png">
            <a href="https://khanacademy.org/computer-programming/wolves-twl/4538084809981952"><strong>Wolves TWL</strong> - By Malycia | Peace</a>
            <br><br>
            <span class="tag">Webpage</span>
            <span class="tag">Informative</span>
        </div>
        <div class="box">
        <img src="https://www.khanacademy.org/computer-programming/ufo-thumbnail/4717508712939520/5964709367857152.png" alt="UFO Thumbnail png">
            <a href="https://www.khanacademy.org/computer-programming/FOX/4717508712939520"><strong>UFO Thumbnail</strong></a>
            <br><span class="news"> - By Psychic FOX Productions</span><br><br>
            <span class="tag">Graphic</span>
            <span class="tag">Team-Related</span>
        </div>
        <div class="box">
            <img src="https://www.khanacademy.org/computer-programming/team-wolf-legends-logo/5651657212772352/5088707259351040.png" alt="TWL Logo png">
            <a href="https://www.khanacademy.org/computer-programming/team-wolf-legends-logo/5651657212772352"><strong>Team Wolf Legends Logo</strong></a>
            <br><span class="news"> - By Chloe148</span>
            <br><br>
            <span class="tag">Animation</span>
            <span class="tag">Team-Related</span>
        </div>
        <div class="box">
            <img src="https://www.khanacademy.org/computer-programming/game-a-w-t/6196917135425536/6232469834514432.png" alt="A Wolf of Time png">
            <a href="https://www.khanacademy.org/computer-programming/game-a-w-t/6196917135425536"><strong>A Wolf of Time</strong></a>
            <br><span class="news"> - By the entire team!</span>
        <br><br>
        <span class="tag">Game</span>
        </div>
        <div class="box">
            <img src="https://www.khanacademy.org/computer-programming/interactive-petey/6267896251498496/4860521367945216.png" alt="Interactive Petey png">
            <a href="https://www.khanacademy.org/computer-programming/interactive-petey/6267896251498496"><strong>Interactive Petey</strong> - By Chloe148</a>
            <br><br>
            <span class="tag">Interactive</span>
            <span class="tag">Graphic</span>
        </div>
        <div class="box">
            <img src="https://www.khanacademy.org/computer-programming/stories-poems-and-quotes/6060901040865280/4506760850128896.png" alt="Stories poems and quotes png">
            <a href="https://www.khanacademy.org/computer-programming/stories-poems-and-quotes/6060901040865280"><strong>Stories, Poems and Quotes</strong></a>
            <br><span class="news"> - By Kittycat3349(2)</span>
            <br><br>
            <span class="tag">Webpage</span>
        </div>
        <div class="box">
            <img src="https://www.khanacademy.org/computer-programming/khanu/5418762137190400/5453254616891392.png" alt="KhanU png">
            <a href="https://www.khanacademy.org/computer-programming/khanu/5418762137190400"><strong>KhanU</strong> - By Chloe148</a>
            <br><br>
            <span class="tag">Interactive</span>
            <span class="tag">Console</span>
        </div>
        <div class="box">
            <img src="https://www.khanacademy.org/computer-programming/chinese-lunar-new-year/5382583278845952/6508483185688576.png" alt="Chinese Lunar New Year png">
            <a href="https://www.khanacademy.org/computer-programming/chinese-lunar-new-year/5382583278845952"><strong>Chinese Lunar New Year</strong></a>
            <br><span class="news"> - By Chloe148</span>
            <br><br>
            <span class="tag">Graphic</span>
        </div>
        <div class="box">
            <img src="https://www.khanacademy.org/computer-programming/my-first-graphic/6089908222377984/6681902002946048.png" alt="My First Graphic png">
            <a href="https://www.khanacademy.org/computer-programming/my-first-graphic/6089908222377984"><strong>My First Graphic</strong></a>
            <br>
            <span class="news"> - By Kittycat3349(2)</span>
            <br><br>
            <span class="tag">Graphic</span>
        </div>
        
        <p>The "<strong>Program of the Week</strong>" is the first program that was created in the week you are in. <strong>Program of the Weeks</strong> will be changed every week, and will not be featured if a single program has not been created during the week.</p>
        
        <p><strong>PROGRAM OF THE WEEK:</strong></p>
        <div class="box">
        <span class="news">No recent programs yet.</span>
        </div>
        
        <footer><p>© 2021, Team Wolf Legends and <a href="https://www.khanacademy.org/profile/trArittra/">Totoro!</a></p></footer>
    </div>
    
    <!-- subscribe -->
    <div class="page">
        <h2>SUBSCRIBE</h2>
        <h3>Why Should I Subscribe?</h3>
        <p>Subscribe to get notified everytime we release a high-quality program.</p>
        <h3>How Can I Subscribe?</h3>
        <p>To subscribe, post a period ( . ) in Subscription Thread in the 'Tips and Thanks' section. <br><br>Please do not post anything more than 3 characters long, beacuse you will unintentionally notify all subscribers.</p>
        
        <footer><p>© 2021, Team Wolf Legends and <a href="https://www.khanacademy.org/profile/trArittra/">Totoro!</a></p></footer>
    </div>
    
    <!-- home -->
    <div class="page">
        <h2>HOME</h2>
        <p>Welcome to <strong>Team Wolf Legends'</strong> Home Page!</p>
        <p><strong>Team Wolf Legends</strong> is a team that never gives up and pushes beyond their limits to become leaders! We mainly create programs to enhance our understanding of the world of <em>coding.</em> Besides making programs, we always help our teammates out when they have help requests, regardless of how much help they need. Sometimes, team members may perform a collaboration. Also, if <strong>you</strong> have any help requests, feel free to request help in the <strong>Help Requests Thread</strong> in the Tips & Thanks section!</p>
        <p>
            Regardless of what level our members are placed at, we will always consider them amazing coders! We never bully, plagiarize, or break Khan Academy guidelines. Always be a role model!
        </p>
        <p><strong>Our motto is:</strong>
        <br>
        <br>
        <em>"Never give up, no matter what challenges you'll face. Always be a role model to others around you.<br><br><strong>Become a leader of your own pack!</strong>"</em>
        </p>
        <p>We always work hard, and we would appreciate it if you subscribed to us! <a href="javascript:changePage(6);"><strong>Subsribe here</strong></a>!</p>
        
        <footer><p>© 2021, Team Wolf Legends and <a href="https://www.khanacademy.org/profile/trArittra/">Totoro!</a></p></footer>
    </div>
    
    
    

    <script>

        var page = document.getElementsByClassName('page');
        var navLink = document.getElementsByClassName("nav-link");
        function changePage(index) {
            for ( var i = 0; i < page.length; i++ ) {
                page[i].style.display = 'none';
            }
            page[index-1].style.display = 'block';
            for (var i = 0; i < navLink.length; i++) {
                navLink[i].classList.remove("nav-link-active");
                navLink[index-1].classList.add("nav-link-active");
            }
        }
        changePage(7);
        
    </script>
    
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
    </body>
</html>
