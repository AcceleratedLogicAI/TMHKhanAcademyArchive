<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>StoryHub [READ CODE]</title>
        <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">
        <link rel="preconnect" href="https://fonts.gstatic.com">
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@300&display=swap" rel="stylesheet"><link href="https://fonts.googleapis.com/css2?family=Baloo+2&display=swap" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Fredericka+the+Great&display=swap" rel="stylesheet">
        <style>
            @keyframes fadeIn {
                from {
                    opacity: 0;
                } to {
                    opacity: 1;
                }
            }
            @keyframes open {
                from {
                    left: -50%;
                } to {
                    left: 0px;
                }
            }
            @keyframes close {
                from {
                    left: 0px;
                } to {
                    left: -50%;
                }
            }
            html {
                scroll-behavior: smooth;
            }
            body {
                font-family: "Nunito";
                margin: auto;
                background-color: white;
                overflow-x: hidden;
                overflow-y: auto;
            }
            button {
                cursor: pointer;
                font-family: inherit;
                font-size: inherit;
                background-color: transparent;
                border: none;
                outline: none;
            }
            header {
                position: -webkit-sticky;
                position: sticky;
                z-index: 10;
                top: 0;
                left: 0;
                background-color: rgb(156, 237, 237);
                box-shadow: 0px 2px 10px teal;
                padding: 5px;
                display: flex;
                height: 100%;
                align-items: center;
            }
            header .icons {
                padding-left: 10px;
            }
            p {
                text-indent: 25px;
            }
            h2 {
                text-align: center;
            }
            nav {
                position: fixed;
                top: 0;
                left: -50%;
                z-index: 100;
                white-space: pre-line;
                background-color: rgb(0, 0, 128);
                height: 100%;
                width: 40%;
            }
            input {
                font-family: inherit;
                font-size: inherit;
                height: 17px;
            }
            footer {
                bottom: 0;
                background-color: teal;
                padding: 10px;
                padding-left: 25px;
                color: white;
                transition: background-color 0.2s linear;
            }
            footer button {
                display: block;
                color: white;
                text-decoration: none;
                position: relative;
            }
            footer button::after {
                
                content: "";
                background: white;
                mix-blend-mode: soft-light;
                width: calc(100% + 10px);
                height: 0;
                position: absolute;
                bottom: -3px;
                left: -5px;
                transition: all .3s cubic-bezier(0.445, 0.05, 0.55, 0.95);
            }
            footer button:hover::after, footer button:focus::after {
                height: calc(100% + 6px);
            }
            footer li {
                list-style: none;
                display: inline-block;
                padding: 10px;
            }
            p:last-child {
                margin: 0;
            }
            a {
                position: relative;
                overflow: hidden;
                text-decoration: none;
                color: navy;
            }
            a::after {
                content: "";
                background: rgba(171, 212, 255, 0.25);
                position: absolute;
                left: 5px;
                bottom: -5px;
                width: calc(100% - 2px);
                height: calc(100% - 8px);
                z-index: 1;
                transition: 0.35s cubic-bezier(0.25, 0.1, 0, 2.05);
            }
            a:hover::after, a:focus::after  {
                left: 0;
                bottom: 0px;
                width: 100%;
                height: 100%;
            }
            .navBtn {
                background-color: inherit;
                color: white;
                padding: 10px;
                text-align: center;
                width: 220px;
                display: block;
                margin: auto;
                margin-bottom: -15px;
                transition-property: letter-spacing, background-color;
                transition-duration:  0.2s;
                transition-timing-function: linear;
            }
            .navBtn:hover:not(.active), .navBtn:focus:not(.active) {
                letter-spacing: 2px;
                background-color: teal;
            }
            .active {
                background-color: rgb(0, 166, 166);
                letter-spacing: 2px;
                font-weight: bold;
            }
            .icons {
                font-size: 45px;
            }
            .page {
                animation: fadeIn 500ms linear forwards;
                margin: auto 10px;
                padding: 10px;
            }
            .poem {
                text-align: center;
                font-family: "Baloo 2", cursive;
                font-size: 1.05em;
            }
            .poem p {
                text-indent: 0px !important;
            }
            .parallax {
                position: relative;
                background-attachment: fixed;
                background-position: center;
                background-repeat: no-repeat;
                background-size: cover;
                display: block;
                margin: auto;
            }
            .form {
                box-shadow: 0px 0px 12px gray;
                padding: 10px;
                text-align: center;
                display: block;
                margin: auto;
                width: 300px;
                transition: box-shadow 0.2s linear;
            }
            .form:hover {
                box-shadow: 0px 0px 17px gray;
            }
            .form button {
                background-color: teal;
                border-radius: 10px;
                padding-left: 5px;
                padding-right: 5px;
                transition: background-color 0.2s linear;
                border: 1px solid navy;
                color: white;
            }
            .form button:hover, .form button:focus {
                background-color: rgb(0, 139, 181);
            }
            .mem-div {
                position: relative;
                left: 50%;
                transform: translate(-50%);
                width: 426px;
                height: 110px;
                padding: 30px;
                font-family: inherit;
                font-size: inherit;
                transition-duration: 0.5s;
                background-color: white;
                box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.2);
                display: inline-block;
                margin-bottom: 50px;
            }
            .mem-div img {
                width: 100px;
            }
            .mem-text {
                margin-left: 178px;
                margin-top: -99px;
            }
            .mem-text a {
                text-decoration: none;
                color: blue;
                transition: color 0.1s linear;
            }
            .mem-text a:hover {
                text-decoration: underline;
                color: rgb(0, 0, 168);
            }
            .project {
                float: left;
                width: 42%;
                padding: 10px;
                margin-left: 10px;
            }
            .project-div img {
                width: 200px;
                height: 200px;
                border: 1px solid rgb(0, 0, 0, 0.1);
            }
            .project-div p {
                width: 90%;
            }
            .imgA:after {
                display: none;
            }
            .imgName {
                text-indent: 0px !important;
                width: 80%;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .footer-link {
                color: paleturquoise;
            }
            .footer-link::after {
                background-color: rgba(171, 212, 255, 0.25);
            }
            .chatContent, .newsContent {
                border: 1px solid rgba(153, 153, 153, 0.6);
                padding: 10px 5%;
                margin: 15px auto;
                font-size: 17px;
                line-height: 1.5;
                letter-spacing: 0.1px;
                width: 70%;
                display: block;
            }
            .chatContent a, .newsContent a {
                color: blue;
                word-wrap: break-word;
            }
            .chatContent a::after, .newsContent a::after {
                display: none;
            }
            .chatContent a:hover, .chatContent a:focus, .newsContent a:hover, .newsContent a:focus {
                text-decoration: underline;
            }
            .footnote {
                text-align: center;
            }
            #title {
                position: absolute;
                left: 50%;
                top: 42%;
                transform: translate(-50%, -50%);
                font-weight: 200;
                z-index: 1;
                color: rgb(0, 217, 217);
                font-size: 4em;
                font-family: "Fredericka the Great";
                text-shadow: 0px 0px 5px navy;
            }
            #closeSpan {
                position: absolute;
                top: 5px;
                right: 5px;
                background-color: lightblue;
                border-radius: 100%;
                width: 30px;
                height: 30px;
                transition-property: transform, background-color;
                transition-duration:  500ms;
                transition-timing-function: linear;
            }
            #closeBtn {
                display: inline-block;
                margin-top: -1px;
                margin-left: -6px;
                font-size: 30px;
                font-weight: 500;
            }
            #closeSpan:hover, #closeSpan:focus {
                transform: rotate(360deg);
                background-color: lightskyblue;
            }
            #fullParallax {
                background-image: linear-gradient(to bottom right, rgba(0, 128, 128, 0.5), rgba(0, 0, 128, 0.5)), url(https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Capitole_Toulouse_-_Salle_des_Illustres_-_Toulouse_coop%C3%A9rant_%C3%A0_la_d%C3%A9fense_nationale_1897_-_Jean-Andr%C3%A9_Rixens.jpg/250px-Capitole_Toulouse_-_Salle_des_Illustres_-_Toulouse_coop%C3%A9rant_%C3%A0_la_d%C3%A9fense_nationale_1897_-_Jean-Andr%C3%A9_Rixens.jpg);
                height: 100vh;
            }
            #darken {
                width: 100%;
                height: 600px;
                background: rgb(0, 0, 0, 0.9);
                opacity: 0.8;
                position: fixed;
                z-index: 15;
                top: 0;
                left: 0;
                display: none;
            }
            #type {
                position: absolute;
                left: 50%;
                top: 71%;
                transform: translate(-50%, -50%);
                font-style: italic;
                z-index: 1;
                color: white;
                text-shadow: 0px 0px 5px rgb(0, 153, 153);
                background-color: rgb(0, 0, 99, 0.25);
                padding: 10px;
                padding-bottom: 0;
                width: 50%;
                height: 5%;
                text-align: center;
                line-height: 1;
            }
            #arrow-div {
                position: absolute;
                left: 50%;
                top: 83%;
                transform: translate(-50%, -50%);
                z-index: 1;
                color: white;
            }
            #arrow {
                font-size: 35px;
                background-color: rgba(0, 184, 184, 0.4);
                border-radius: 100%;
            }
            #bckUp {
                margin: auto;
                display: block;
            }
            #bckUp::after {
                display: none;
            }
            #discussion-div, #news-div {
                list-style: none;
            }
            #outputInput {
                width: 90%;
                height: 150px;
                margin: 10px;
                resize: none;
            }
            #workshop-div {
                content: "";
                clear: both;
                display: table;
                width: 100%;
            }
            #member-num {
                font-style: italic;
                padding: 10px; 
                margin: 10px;
            }
            #more {
                text-align: center;
                display: block;
                margin-right: auto;
                margin-left: auto;
                background-color: teal;
                color: white;
                padding: 0px 7px 0px 7px;
                border-radius: 5px;
                box-shadow: 0px 0px 1px white;
                border: 2px white solid;
            }
            #more:hover {
                box-shadow: 0px 0px 0px 1px teal;
                border: 2px white solid;
            }
            ::-webkit-scrollbar {
                width: 7px;
            }
            ::-webkit-scrollbar-track {
                background-color: white;
            }
            ::-webkit-scrollbar-thumb {
                background-color: teal;
            }
            ::-webkit-scrollbar-thumb:hover {
                background-color: rgb(5, 161, 161);
            }
        </style>
    </head>
    <body>
    <div id="darken"></div>
    <header>
        <button onClick="moveNav('open')"><i class="material-icons icons">menu</i></button>
    </header>
    <nav>
        <span id="closeSpan"><button onClick="moveNav('close')"><i class="material-icons" id="closeBtn">close</i></button></span>
        <button class="navBtn" onClick="javascript:changePage(1); moveNav('close')">Home</button>
        <button class="navBtn" onClick="javascript:changePage(2); moveNav('close')">About</button>
        <button class="navBtn" onClick="javascript:changePage(3); moveNav('close')">Joining</button>
        <button class="navBtn" onClick="javascript:changePage(4); moveNav('close')">Members</button>
        <button class="navBtn" onClick="javascript:changePage(5); moveNav('close')">Workshop</button>
    </nav>
    <h1 id="title">StoryHub</h1>
    <div id="type"><span id="typeCursor"></span></div>
    <button id="arrow-div" onClick="downPage();"><i class="material-icons" id="arrow">expand_more</i></button>
    <div id="fullParallax" class="parallax"></div>
    <div class="page">
        <h2>Home</h2>
        <div class="poem">
            <p>
                Heareth, heareth!<br>
                what me hast to sayeth. <br>
                nay, nay!<br>
                prithee cometh near. <br>
            </p>
            <p>
                a lodging wh're we all gath'r,<br>
                f'r excit'ment,<br>
                us all joyous as the travelling lamp,<br>
                'r rath'r:<br>
            </p>
            <p>
                a s'rious w'rkplace<br>
                f'r feedback,<br>
                to seeth if 't be true thou hast a knack,<br>
                to finally embrace. <br>
            </p>
            <p>
                menu top,<br>
                navigation shalt then slideth in. <br>
                about, joining, all th'rein,<br>
                eke the memb'rs, and w'rkshop. <br>
            </p>
            <p>
                and yond just about concludes t,<br>
                thanketh thee f'r reading,<br>
                desire this shall beest succeeding,<br>
                coequal if 't be true t's only did bite by did bite<br>
            </p>
        </div>
        <br>
        <p>And that just about covers what this is all about. (Hope you could understand that XD)</p>
    </div>
    <div class="page">
        <h2>About</h2>
        <p>Subsequent to <a href="https://www.khanacademy.org/computer-programming/important-announcement-plz-read/6048334465679360">this</a> announcement, I began thinking about a group where story-lovers/writers could get together and share their thoughts on a story or ask for feedback on their story.  Thus, StoryHub was born.</p>
        <h3>Our goal</h3>
        <p>The goal was already mentioned in the poem on the Home page, but I'm going to say it again:</p>
        <p>StoryHub is basically where everyone can write ideas for a story of literally just share what they think of a story they've read.  You can also check out the Workshop and see our projects if you like.</p>
        <p>StoryHub is more of a casual hangout place, you could say.  The members aren't really even members; they're more of participants.</p>
        <p>Also one more thing: I firmly believe that <em>we all have a story to tell</em>. No matter where you're from, you all have a unique different perspective of the world you see. Unless you've been living in a world where no activity or adventure happens (much like Jonas's from <em>The Giver</em>) these perspectives are very interesting to hear. They just need to be heard.</p>
        <h3>FAQs</h3>
        <p><strong>How do I join?</strong></p>
        <p>To join go to the Joining page and follow the instructions there.</p>
        <p><strong>What type of programs do you release?</strong></p>
        <p>Mainly webpages with a collection of stories hand-picked by our Director and Assistant Director.</p>
        <p><strong>How do I share a story I wrote to others?</strong></p>
        <p>There will be a Sharing Thread where you can share the stories you have written. It will also be where the Director and Assistant Director will be choosing the stories to go into the collections.</p>
        <p><strong>What does <em>Not available by application</em> mean?</strong></p>
        <p>Good to know you read! This means we will be voting for these positions (except for the Director of course; that's me).</p>
        <p><strong>How do I request a new chat thread for me and other readers to talk in?</strong></p>
        <p>It's simple. Just go to the Thread Request page, fill in the blanks and copy the output to the Tips & Thanks or the Questions section.</p>
        <p><strong>I just submitted my application. Where do I start?</strong></p>
        <p>You can start anytime! What I'd recommend doing first is going to the Sharing Thread and share your stories (if you are a writer) or find a chat thread of series/stories you like and start talking there (if you are a reader). Helpers can do any of these things, but less often.</p>
        <h3>Subbing</h3>
        <p>To sub, you can just post anything less than 3 characters in our <br><a href="https://www.khanacademy.org/computer-programming/storyhub/5138508657147904?qa_expand_key=ag5zfmtoYW4tYWNhZGVteXJACxIIVXNlckRhdGEiHWthaWRfMzYzNjY3Nzc0NzI0Nzg1OTQ5MDMxMDM0DAsSCEZlZWRiYWNrGICAvYmK_p8LDA">News Thread</a> below. This will let you know when the latest news or projects have come out.</p>
        <h3>Positions</h3>
        <p>Here are the current positions:</p>
        <ul>
            <li>Director (1/1) *
                <br>
                <p>Monitors the activity.</p>
            </li>
            <li>Assistant Director (1/1) *
                <br>
                <p>Takes the Director's place if they are inactive or missing.</p>
            </li>
            <li>Web Dev (4/6) <sup>1</sup>
                <br>
                <p>2 HTML devs, 2 PJS devs, and 2 SQL devs</p>
            </li>
            <li>Co-ordinator (2/2) <sup>1</sup>
                <br>
                <p>Encourages the team and pumps them up; they also have permission to discuss any ideas or concerns with the Director or Asisstant Director</p>
            </li>
            <li>Helper (1)
                <br>
                <p>Not really a member; pops in every now and then to help</p>
            </li>
            <li>Reader (8)
                <br>
                <p>Chats with other Readers about any recent stories they've read</p>
            </li>
            <li>Writer (20)
                <br>
                <p>Writes stories and discusses them with other Writers on what they can improve.</p>
            </li>
        </ul>
        <br>
        <div class="footnote">
            <p><em>* Not available by application.</em></p>
            <p><em><sup>1</sup> Please request for <a href="https://www.khanacademy.org/computer-programming/storyhub/5138508657147904?qa_expand_key=ag5zfmtoYW4tYWNhZGVteXJACxIIVXNlckRhdGEiHWthaWRfMzYzNjY3Nzc0NzI0Nzg1OTQ5MDMxMDM0DAsSCEZlZWRiYWNrGICAvbmVtJIKDA">special permission</a>.</em></p>
        </div>
        
    </div>
    <div class="page">
        <h2>Joining</h2>
        <p>Joining is simple.  All you have to do it fill out the following form and then press the submit button.  Afterwards, some text should come out, and then you just copy and paste it into the <a href="https://www.khanacademy.org/computer-programming/storyhub/5138508657147904?qa_expand_key=ag5zfmtoYW4tYWNhZGVteXJACxIIVXNlckRhdGEiHWthaWRfMzYzNjY3Nzc0NzI0Nzg1OTQ5MDMxMDM0DAsSCEZlZWRiYWNrGICAvb2kl48LDA">joining thread</a> below.</p>
        <div class="form">
            <p>1) How active are you on average?</p>
            <input type="text" class="answers">
            <p>2) What job would you like? (Please look in the About section for info on the positions.)</p>
            <input type="text" class="answers">
            <p>3) Would you like to participate in projects?</p>
            <input type="text" class="answers">
            <p>4) Do you promise to follow all KA guidelines,  respect other members, be kind to others, and contribute to our cause?</p>
            <input type="text" placeholder="Yes" class="answers"><br><br>
            <button id="submit" onClick="submit();">Submit</button>
            <div id="result"></div>
        </div>
    </div>
    <div class="page">
        <h2>Members</h2>
        <div id="member-num"></div>
        <div id="member-div"></div>
        <button id = "more"onclick = "javascript:moreMoreNomNom();">Show More</button>
    </div>
    <div class="page">
        <h2>Workshop</h2>
        <p>Here are some projects we have made:</p>
        <div id="workshop-div"></div>
    </div>
    <div class="page">
        <h2>Discussion</h2>
        <p>Here is our current discussion:</p>
        <div id="discussion-div"></div>
    </div>
    <div class="page">
        <h2>News</h2>
        <p>Here is the latest news (beta):</p>
        <div id="news-div"></div>
    </div>
    <div class="page">
        <h2>Thread Request</h2>
        <p>Fill in the blanks to request a new thread:</p>
        <div id="request-div">
            <div class="form" id="request-form">
                <p>I, <input class="request-input">, would like to request a new thread for other Readers and I, who are interested in <input class="request-input">, to chat in. I promise we will follow the KA and will not chat about anything inappropriate in this thread.</p>
                <button id="print" onClick="printRequest();">Print</button>
                <div id="output"></div> 
            </div>
        </div>
    </div>
    <br>
    <footer>
        <h3>Explore</h3>
        <h4>Main Pages</h4>
        <div class="footer-list">
            <ul>
                <li><button onClick="javascript:changePage(1)">Home</button></li>
                <li><button onClick="javascript:changePage(2)">About</button></li>
                <li><button onClick="javascript:changePage(3)">Joining</button></li>
                <li><button onClick="javascript:changePage(4)">Members</button></li>
                <li><button onClick="javascript:changePage(5)">Workshop</button></li>
            </ul>
        </div>
        <h4>Other Pages</h4>
        <div class="footer-list">
            <ul>
                <li><button onClick="javascript:changePage(6)">Discussion</button></li>
                <li><button onClick="javascript:changePage(7)">News</button></li>
                <li><button onClick="javascript:changePage(8)">Thread Request</button></li>
            </ul>
        </div>
        <button onClick="scrollUp();" id="bckUp">Back to Top</button>
        <hr>
        <!--<p style="text-indent: 0px; text-align: center;">Created by <a href="https://www.khanacademy.org/profile/CoraLFernsby/" class="footer-link">CoraL</a> 2021. Do not use code without permission.</p>-->
        <p style="text-indent: 0px; text-align: center;">All code is owned by its respective author (<a href="https://www.khanacademy.org/profile/CoraLFernsby/" class="footer-link">CoraL</a>) and made available under the following license: <a href="http://opensource.org/licenses/mit-license.php" class="footer-link">MIT license</a>
All non-code (such as writing, drawings, images, etc.) are also owned by their respective author and made available under the following license: <a href="https://creativecommons.org/licenses/by/4.0/" class="footer-link">Creative Commons Attribution License</a><br>
For more information please see: <a href="https://www.khanacademy.org/about/tos#5" class="footer-link">Terms of Service</a></p>
    </footer>
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/2.1.4/jquery.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/typed.js@2.0.11"></script>
    <script src="https://cdn.jsdelivr.net/npm/html2canvas@1.0.0-rc.3/dist/html2canvas.min.js"></script>
    <script>
        var navBtn = document.getElementsByClassName("navBtn");
        var page = document.getElementsByClassName("page");
        function changePage(index) {
            for (var i = 0; i < page.length; i++) {
                page[i].style.display = "none";
                page[index-1].style.display = "block";
            }
            for (var i=0; i < navBtn.length; i++) {
                if (index < 5) {
                    navBtn[i].classList.remove("active");
                    navBtn[index - 1].classList.add("active");
                }
                else if (index > 5) {
                    navBtn[i].classList.remove("active");
                }
            }
            window.scroll(0, 0);
        }
        changePage(1);
    </script>
    <script>
        function moveNav(dir) {
            if (dir === "open") {
                $("nav").css("animation-name", "open")
                    .css("animation-duration", "700ms")
                    .css("animation-fill-mode", "forwards");
                $("#darken").fadeIn();
                $("body").css("overflow-y", "hidden");
            } else if (dir === "close") {
                $("nav").css("animation-name", "close")
                    .css("animation-duration", "700ms")
                    .css("animation-fill-mode", "forwards");
                $("#darken").fadeOut();
                $("body").css("overflow-y", "auto")
            }
        }
    </script>
    <script>
        var typingOptions = {
            strings: ["Each story is great", "Each story is unique", "Each story is different", "Each story is individual", "Each story is uncommon", "Each story is remarkable", "Each story is original", "Each story is distinct", "Each story is unlike the other", "Each story is exceptional", "", "", "Because we all have a story to tell"],
            typeSpeed: 80,
            backSpeed: 60,
            loop: !0
        }
            new Typed('#typeCursor', typingOptions)
    </script>
    <script>
        var submitBtn = document.getElementById("submit");
        var result = document.getElementById("result");
        var answers = document.getElementsByClassName("answers");
        function submit() {
            var values = [
                answers[0].value,
                answers[1].value,
                answers[2].value,
                answers[3].value
            ]
            result.style.animation = "fadeIn 0.2s linear";
            result.innerHTML = "<br>Active: " + values[0] + "<br>Job: " + values[1] + "<br>Participation: " + values[2] + "<br>Promise: " + values[3];
        }
    </script>
    <script>
        function downPage() {
            window.scrollTo(0, 500);
        }
        function scrollUp() {
            window.scrollTo(0, 0);
        }
    </script>
    <script>
        var members = [
            {
                job: "Director",
                kaid: "363667774724785949031034",
                position: 10
            },
            {
                job: "Writer",
                kaid: "931629234333611742874958",
                position: 2
            },
            {
                job: "Reader",
                kaid: "1140468037740861634522242",
                position: 1
            },
            {
                job: "Writer",
                kaid: "770637110045903658602197",
                position: 2
            }, 
            {
                job: "Helper, Reader",
                kaid: "1105915718566268518646116",
                position: 3
            }, 
            {
                job: "Writer",
                kaid: "546205135843777431062822",
                position: 2
            }, 
            {
                job: "Reader, Writer",
                kaid: "870128532626617952019875",
                position: 2
            }, 
            {
                job: "Writer",
                kaid: "240100485233589936691755",
                position: 2
            }, 
            {
                job: "Reader, Writer",
                kaid: "19694525332174876078959",
                position: 2
            },
            {
                job: "Web Dev, Writer",
                kaid: "81047926734476551074734",
                position: 4
            },
            {
                job: "Web Dev",
                kaid: "39139942234684826012211",
                position: 4
            }, 
            {
                job: "Writer",
                kaid: "570997232625755419991440",
                position: 2
            },
            {
                job: "Co-ordinator",
                kaid: "238990032949026595662836",
                position: 5
            },
            {
                job: "Reader",
                kaid: "979617999234011996406365",
                position: 1
            },
            {
                job: "Writer",
                kaid: "832848248767765805004146",
                position: 2
            },
            {
                job: "Co-ordinator",
                kaid: "885046597536516831107286",
                position: 5
            },
            {
                job: "Reader/Writer",
                kaid: "416980035745037811001271",
                position: 2
            }, 
            {
                job: "Reader/Writer",
                kaid: "444393368263265950743090",
                position: 2
            },
            {
                job: "Writer",
                kaid: "26029315328988650611189",
                position: 2
            },
            {
                job: "Writer",
                kaid: "944328560450783974001636",
                position: 2
            },
            {
                job: "Reader/Writer",
                kaid: "985312794443966623537699",
                position: 2
            },
            {
                job: "Writer",
                kaid: "781746756869696525691736",
                position: 2
            },
            {
                job: "Writer",
                kaid: "533978982937476630790970",
                position: 2
            },
            {
                job: "Writer",
                kaid: "19223556717554780257321",
                position: 2
            },
            {
                job: "Reader/Writer",
                kaid: "606767708556141539622602",
                position: 2
            },
            {
                job: "Writer",
                kaid: "1138948578306842084047418",
                position: 2
            },
            {
                job: "Writer",
                kaid: "939314181437820701729981",
                position: 2
            },
            {
                job: "Writer",
                kaid: "488869176020615601711773",
                position: 2
            },
            {
                job: "JS Dev",
                kaid: "409077526433134404167088",
                position: 4
            },
            {
                job: "SQL Dev",
                kaid: "6137073592662588829612688",
                position: 4
            },
            {
                job: "Reader/Writer",
                kaid: "604697566021529048874467",
                position: 2
            },
            {
                job: "Writer",
                kaid: "231441990880042410943816",
                position: 2
            },
            {
                job: "Writer",
                kaid: "6706554786292045389230309",
                position: 2
            },
            {
                job: "Writer",
                kaid: "228228900024455151299925",
                position: 2
            },
            {
                job: "Reader/Writer",
                kaid: "686403727677926180646100",
                position: 2
            },
            {
                job: "Writer",
                kaid: "820973418573396384849806",
                position: 2
            },
            {
                job: "Writer",
                kaid: "59942628258369728657758",
                position: 2
            },
            {
                job: "Reader, Writer",
                kaid: "932678471504385733065588",
                position: 2
            },
            {
                job: "Writer",
                kaid: "523988888981336150053758",
                position: 2
            },
            {
                job: "Writer",
                kaid: "954236773670303485743175", 
                position: 2
            },
            {
                job: "Reader/Writer",
                kaid: "289056554647042900842484",
                position: 2
            },
            {
                job: "Writer",
                kaid: "7033685149252557475787835",
                position: 2
            },
            {
                job: "Writer",
                kaid: "861370572428449009937307",
                position: 2
            },
            {
                job: "Writer",
                kaid: "1196118987593362697148629",
                position: 2
            }, 
            {
                job: "Reader",
                kaid: "105464825690381880034145",
                position: 1
            }
        ].sort(function(a, b) {
            return b.position - a.position;
        });
        var memberIndex = 0;
        var memberNum = document.getElementById("member-num")
        var shown = 6;//determines the number of shown members
        function createMember(member, kaid, avatar, job) {
            var memDiv = document.createElement("div");
            memDiv.classList.add("mem-div");
            var memberDiv = document.getElementById("member-div");
            memDiv.innerHTML = "<a href = " + kaid + "  target='_blank' class='imgA'><img src = " + avatar + "><div class='mem-text'><p>Name: " + member + "</p></a><p class = 'member-text'> Job: " + job + "</p></div>";
            memberDiv.appendChild(memDiv)
        }
        function get_member(func) {
            $.getJSON("https://www.khanacademy.org/api/internal/user/profile?kaid=kaid_" + members[memberIndex].kaid + "&format=pretty&callback=?", function(data) {
                createMember(data.nickname, "https://www.khanacademy.org/profile/" + data.kaid + "/", data.avatarSrc, members[memberIndex].job);
                memberNum.innerHTML = "Total members: " + members.length;
                memberIndex++;
                if (memberIndex < shown) {//quits the loop at the members shown
                    func(func);
                }
            });
        }
        function moreMoreNomNom(){
            shown+=7;
            get_member(get_member);
        }
        get_member(get_member);
    </script>
    <script>
        var projects = [
            // Template
            /*{
                id: "6620816745119744"
            }*/
            {
                id: "5613330965151744"
            },
            {
                id: "4858413975552000"
            }
            
        ]
        var workshopDiv = document.getElementById("workshop-div");
        function createProject(name, path, alt) {
            var projectDiv = document.createElement("div");
            projectDiv.classList.add("project-div");
            projectDiv.innerHTML = "<div class='project'><a href='" + path.slice(0, -21) + "' target='_blank' class='imgA'><img src='" + path + "' alt='"+ alt + "'></a><p class='imgName'><a href='" + path.slice(0, -21) + "' target='_blank'>" + name +"</p></a></div>";
            workshopDiv.appendChild(projectDiv);
        }
        function get_project(func) {
            for (var projectIndex=0; projectIndex < projects.length; projectIndex++) {
                $.getJSON("https://www.khanacademy.org/api/internal/scratchpads/" + projects[projectIndex].id +"?format=pretty&callback=?", function(data) {
                    createProject(data.translatedTitle, data.imageUrl, data.translatedTitle);
                    projectIndex++;
                    if (projectIndex < projects.length) {
                        func(func);
                    }
                });
            }
        }
        if (projects.length == 0) {
            workshopDiv.innerHTML = "None yet!"
            workshopDiv.style.textAlign = "center";
            workshopDiv.style.fontWeight = "bold";
        } else {
            get_project(get_project);
        }
    </script>
    <script>
        var links = document.getElementsByTagName("a");
        var len = links.length;
        for(var a=0; a < len; a++){
           links[a].target = "_blank";
        }
    </script>
    <!--Quinn's cleanseText function. I modified it though so it can link to discussion threads.-->
    <script>
        function cleanseText(text) {
            text = text.replace(/</g, "&lt");
                
            text = text.replace(/(https:\/\/[^\s\n]+)/gi, "<a href = \"$1\" target = \"_blank\" class=\"postA\">$1</a>");
            
            text = text.replace(/\n/g, "<br>");
                
            text = text.replace(/\_([^\_]+)\_/g, "<em>$1</em>");
                
            text = text.replace(/\*([^\*]+)\*/g, "<strong>$1</strong>");
                
            text = text.replace(/```([^`]+)```/g, "<code>$1</code>");
                
            text = text.replace(/\`([^\`]+)\`/g, "<code style = \"display : inline;\">$1</code>");
            
            text = text.replaceAll("<em>expand</em>", "_expand_");
            
            text = text.replace(/\<em>([^]+)/g, "_$1");
            
            return text;
        }
    </script>
    <script>
        var currentDisThread = "https://www.khanacademy.org/computer-programming/storyhub/5138508657147904?qa_expand_key=ag5zfmtoYW4tYWNhZGVteXJACxIIVXNlckRhdGEiHWthaWRfMzYzNjY3Nzc0NzI0Nzg1OTQ5MDMxMDM0DAsSCEZlZWRiYWNrGICA_azuh50IDA";
        var discussion = document.getElementById("discussion-div");
        console.log(currentDisThread.slice(89))
        function get_chat() {
            $.getJSON("https://www.khanacademy.org/api/internal/discussions/" + currentDisThread.slice(89) + "/replies?format=pretty&callback=?", function(data) {
                for (var chatIndex=0; chatIndex < data.length; chatIndex++) {
                    var chatDateDay = data[chatIndex].date.slice(0, -10);
                    var chatDateTime = data[chatIndex].date.slice(11, -1);
                    var disElement = document.createElement("li");
                    disElement.innerHTML = "<div class='chatContent'><p><a href = \"https://www.khanacademy.org/profile/" + data[chatIndex].authorKaid + "\" target = \"_blank\">" + data[chatIndex].authorNickname + "</a> <em>" + chatDateDay + ", " + chatDateTime + "</em></p><p>" + cleanseText(data[chatIndex].content) + "</p></div>";
                    discussion.appendChild(disElement);
                }
            });
        }
        if (currentDisThread == "") {
            discussion.innerHTML = "None yet!"
            discussion.style.textAlign = "center";
            discussion.style.fontWeight = "bold";
        } else {
            get_chat();
        }
    </script>
    <script>
        var currentNewsThread = "https://www.khanacademy.org/computer-programming/storyhub/5138508657147904?qa_expand_key=ag5zfmtoYW4tYWNhZGVteXJACxIIVXNlckRhdGEiHWthaWRfMzYzNjY3Nzc0NzI0Nzg1OTQ5MDMxMDM0DAsSCEZlZWRiYWNrGICAvYmK_p8LDA";
        var news = document.getElementById("news-div");
        function get_news() {
            console.log(currentNewsThread.slice(89))
            $.getJSON("https://www.khanacademy.org/api/internal/discussions/" + currentNewsThread.slice(89) + "/replies?format=pretty&callback=?", function(data) {
                for (var newsIndex=0; newsIndex < data.length; newsIndex++) {
                    var postDateDay = data[newsIndex].date.slice(0, -10);
                    var postDateTime = data[newsIndex].date.slice(11, -1);
                    var newsElement = document.createElement("li");
                    newsElement.innerHTML = "<div class='newsContent'><p><a href = \"https://www.khanacademy.org/profile/" + data[newsIndex].authorKaid + "\" target = \"_blank\">" + data[newsIndex].authorNickname + "</a> <em>" + postDateDay + ", " + postDateTime + "</em></p><p>" + cleanseText(data[newsIndex].content) + "</p></div>";
                    news.appendChild(newsElement);
                }
            });
        }
        if (currentNewsThread == "") {
            news.innerHTML = "None yet!"
            news.style.textAlign = "center";
            news.style.fontWeight = "bold";
        } else {
            get_news();
        }
    </script>
    <script>
        var printBtn = document.getElementById("print");
        var outputDiv = document.getElementById("output");
        var inputVals = document.getElementsByClassName("request-input");
        function printRequest() {
            var input = [
                inputVals[0].value,
                inputVals[1].value
            ]
            outputDiv.style.animation = "fadeIn 0.2s linear";
            outputDiv.innerHTML = "<br><textarea id='outputInput'>I, " + input[0] + ", would like to request a new thread for other Readers and I, who are interested in " + input[1] + ", to chat in. I promise we will follow the KA and will not chat about anything inappropriate in this thread.'</textarea><br><button id='copy' onClick='copy();'>Copy</button>";
        }
    </script>
    <script>
        function copy() {
            var copyText = document.getElementById("outputInput");
            copyText.select();
            copyText.setSelectionRange(0, 99999);
            document.execCommand("copy");
            alert("Copied the text: " + copyText.value);
        }
    </script>
    <!--Save function. All code in the tag below belongs to Bluebird @BirdWatcher03. All credit goes to him.-->
    <script>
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
        <script>
            alert("A few people are starting this up again! Go to this link: https://www.khanacademy.org/computer-programming/storyhub-revived/5542745295863808");
        </script>
    </body>
</html>
<!--Sub to see more like this:
https://www.khanacademy.org/computer-programming/subpage-20/4880578721038336
-->
<!--EDIT: A few people are starting this up again! Go to this link: https://www.khanacademy.org/computer-programming/storyhub-revived/5542745295863808-->
<!--I'm really sorry to everyone viewing this, but this is dead, if you couldn't tell already. I just haven't had the time to keep up with it... I do love the concept, so I would appreciate if anyone would want to start it up again. However, there is the risk of it being flagged; the only way this hasn't been yet is because it hasn't exactly been super popular. (It's just gotten more votes over time. :P

I am currently still active, squeezing in as much time as possible for KA, but I can barely manage it. (Stay up until 11 at night; don't judge.) I really should take a break, but I really love coding and seeing all the quality programs that the 30% of users on here produce. (Hopefully, that number can grow over time.)

You can still sub if you want... :P My programs only get better from her.
-->
