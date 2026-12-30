<!DOCTYPE html>
<!-- 

LOG: {
    Video System Started - Leafers
    Basic Video System Completed - Liftoff
    Basic User System - Liftoff
    Browse System: Liftoff
    Intro & Style Edit - Leafers
    Search System - Liftoff
    Logo - Liftoff
    Sub System - Liftoff
    Basic Design - Leafers
    Menu - Leafers

    Todo:
    User posting page to guide user
}

Any people copying other's stuff as their own will be banned
Any videos that are not videos will be banned

-->
<html lang="en">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>KhanTube ft. LeaferStudios</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Google+Sans&family=Montserrat:wght@400&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/font-awesome/4.6.3/css/font-awesome.min.css" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <style rel="stylesheet">
        /* Setup CSS [@LeaferStudios] */

        /*Variables*/
        * {
            --white: rgb(255, 255, 255);
            --black: rgb(28, 28, 28);
        }

        html,
        body {
            background-color: var(--white);
            color: var(--black);
            margin: 0;
            width: 100%;
            height: 100%;
            /*SETUP Liftoff*/
            font-family: 'Google Sans', sans-serif;
        }

        h1,
        h2,
        h3,
        h4,
        h5,
        h6 {
            font-weight: 500;
        }

        :focus {
            outline: none;
        }

        #video-player-holder {
            background-color: var(--black);
            width: 100%;
        }

        canvas {
            border: 1px solid gainsboro;
            display: block;
            margin: auto;
        }

        @keyframes fade {
            0% {
                opacity: 0;
            }

            100% {
                opacity: 1;
            }
        }

        /*SETUP Liftoff (edited by LeaferStudios) */
        .fa-arrow-left {
            font-size: 20px;
            padding-right: 50px;
            cursor: pointer;
        }

        .browse-panel img {
            border: 1px solid var(--white);
            width: 200px;
        }
        .browse-panel:hover img {
            border: 1px solid var(--black);
        }

        .browse {}

        .browse-panel {
            width: 200px;
            cursor: pointer;
            box-shadow: 0px 1px 5px rgba(0, 0, 0, 0.2);
            display: inline-block;
            margin-left: 20px;
            margin-top: 25px;
            transition: all 0.1s;
            margin-bottom: 0px;
            padding: 10px;
        }

        .browse-panel:hover {
            background-color: rgb(240, 240, 240, 0.1);
            box-shadow: 0px 1px 5px rgba(0, 0, 0, 0.4);
        }

        .logo {
            clip-path: inset(15.5% 22.5% 47.6% 22.5%);
            border: 1px black solid;
            padding: 0px;
            margin: 0px;
            width: 92px;
        }

        hr {
            border: 2px rgb(130, 129, 131) solid;
            border-radius: 2px;
        }

        /* LOGO [Leafers] */
        #intro {
            background-image: linear-gradient(49deg, rgb(242, 242, 242), rgb(209, 209, 209));
            box-shadow: inset 0px 39px 200px rgba(0, 0, 0, 0.6);
            overflow: hidden;
            height: 100%;
            width: 100%;
            text-align: center;
        }

        #leafers {
            font-family: "Google Sans", arial;
            font-weight: 500;
            animation: a1 forwards 2s;
            font-size: 50px;
            color: rgb(17, 99, 0);
        }

        #liftoff {
            font-family: "Google Sans", arial;
            font-weight: 400;
            animation: a1 forwards 2s;
            transform: translate(0, 700px);
            animation-delay: 1s;
            font-size: 50px;
            color: rgb(219, 123, 40);
        }

        #ktube {
            font-family: "Google Sans", arial;
            font-weight: 400;
            animation: a1 forwards 2s;
            transform: translate(0, 700px);
            animation-delay: 2s;
            font-size: 70px;
        }

        @keyframes a1 {
            0% {
                transform: translate(0, 700px);
            }

            60% {
                transform: translate(0, 0px);
            }

            90% {
                transform: translate(0, 0px);
                opacity: 1;
            }

            100% {
                transform: translate(0, -70px);
                opacity: 0;
            }
        }


        .sub-button {
            background-color: rgb(149, 0, 255);
            cursor: pointer;
            border: 2px rgb(149, 0, 255) solid;
            padding: 0 16px;
            height: 36px;
            border-radius: 5px;
            letter-spacing: 0.3px;
        }

        .sub-button a {
            color: white;
            font-family: 'Google Sans', sans-serif;
            text-decoration: none;
            font-weight: bold;

        }

        #video-information {
            margin-left: 5px;
        }
    </style>

    <!--For all Generic stuff-->
    <style>
        /*SETUP Liftoff*/
        .center {
            text-align: center;
        }
    </style>

    <!-- Navbar [Leafers] -->
    <style>
        /* NAVCSS [Leafers] */
        nav {
            background-color: var(--white);
            height: 65px;
            box-shadow: 0px 0px 6px rgba(0, 0, 0, 0.24);
            display: flex;
            justify-content: space-between;
            wrap: no-wrap;
        }

        nav img.logo {
            width: 92px;
            height: 100px;
        }

        nav img.logo:hover {
            cursor: pointer;
        }

        nav a {
            line-height: 65px;
            padding: 0 25px;
            transition: all 0.1s;
            cursor: pointer;
            color: #000;
        }

        nav a:hover {
            background-color: rgb(0, 0, 0, 0.05);
        }

        #search-box {
            background-color: rgb(255, 255, 255);
            height: 30px;
            font-family: 'Google Sans', sans-serif;
            font-size: 16px;

            border: 2px rgb(189, 195, 240) solid;
            position: relative;
            top: 10px;
            width: 300px;
            border-radius: 5px;
            transition-duration: 0.4s;
            padding: 5px 15px;
        }

        #search-box:hover {
            background-color: rgb(255, 255, 255);
        }

        #search-box:focus {
            background-color: rgb(226, 233, 252);
            width: 350px;
            transition-duration: 0.25s;
        }


        @media (max-width:400px) {
            #search-box {
                width: 200px;
            }
            #search-box:focus {
                width: 200px;
                transition-duration: 0.4s;
            }

        }

        @media (max-width:550px) {
            #ktube {
                font-size: 50px;
            }

        }
        
        #lbar {
            display: none;
            height:100vh;
            position: fixed;
            color:rgb(0, 132, 255);
            right: 0px;
            top: -500px;
            background-color: #FFF;
            z-index: 999;
            box-shadow: -10px 0px 30px rgba(0, 0, 0, 0.2);
            transition: all 1s;
        }
        #lbar:nth-child(0){
            text-align:right;
        }
        #lbar a {
            display:  block;
            padding: 16px;
            height: 36px;
            color: rgb(15, 53, 219);
            text-decoration: none;
            border-bottom: 2px dotted rgb(219, 219, 219);
            font-size: 15.5px;
            line-height: 35px;
            transition: all 0.3s;
        }
        #lbar a:hover {
            
        }
        #lbar a:active {
            background-color: rgb(166, 202, 255);
        }
        #lbar.open {
            display: block;
            top: 0;
        }
    </style>
</head>

<body>

    <!--Intro Tags-->
    <div id="intro">
        <h1 id="leafers">LeaferStudios</h1>
        <h1 id="liftoff">LiftoffStudios</h1>
        <h1 id="ktube">Khantube<br>Collaboration</h1>
    </div>

    <!--Main Application-->
    <div id="app">
    
        <div id="lbar">
            <a href="javascript:openMBAR();"><i class="fa fa-times"></i></a>
            <a href="javascript:changePage(0);">Browse Videos</a>
            <a href="javascript:changePage(2);">About</a>
            <a href="javascript:changePage(6);">Help</a>
        </div>

        <!--Navigation Panel-->
        <nav>

            <!--Logo-->
            <img src="https://www.khanacademy.org/computer-programming/kt-logo/5317767213400064/latest.png" class="logo" onclick="changePage(0);">

            <!--Form for the search box-->
            <form id="search-box-form">
                <input id="search-box" type="text" placeholder="Search for videos..." />
            </form>


            <!--Sidebars (Not completely implemented yet)-->
            <a id="mbar" href="javascript:openMBAR();">
                <i class="fa fa-bars"></i>
            </a>

        </nav>

        <!--Browse List for the videos-->
        <div class="scene" id="browse">

        </div>


        <!--Video Player Tag-->
        <div class="scene" id="video-player-scene">

            <h1 class="center">
                <small><i class="fa fa-arrow-left" onclick="changePage(0);"></i></small> <span id="video-title"> Player (Title here)</span>
            </h1>




            <div id='video-player-holder'>
                <canvas id='video'></canvas>
            </div>
            <br />
            <div id="video-information">
                <b>Made By: </b><span id="video-author"></span>
                <br>
                <b>Votes: </b><span id="vote-count"></span>
                <br>
                <button class="sub-button" id="go-to-profile"><a>Go To Author Profile</a></button>
            </div>
        </div>

        <div class="scene" id="about">
            <center><h1>About</h1></center><br><br>
            <div class="center">
                KhanTube was an endeavour to bring the true youtube to Khan Academy. Many users had previously made YT clones but that is not what we have here..... this is a real almost fully functional YT powered by KA's now going to be old API.....<br>
                <br>

                <h3>So please enjoy a real YT experience on Khan Academy!</h3>
                <h1>Presenting...... curtain rolls... KhanTube</h1>
            </div>
        </div>

        <div class="scene" id="others-profile">
            <i class="fa fa-arrow-left" onclick="changePage(0)"></i>
            <h2 id="profile-name">vv
                <hr>
            </h2>
            <h2>Videos Created:
                <hr>
            </h2>
            <div id="profile-videos">

            </div>
        </div>


        <div class="scene" id="search-results" style="padding: 45px;">

        </div>

        <div class="scene">
            <h1>W</h1>
        </div>

        <div class="scene" style="margin:10px;">
            <center><h1>FAQ Center</h1></center>
            <details>
                <summary>How do I browse videos here</summary>
                Simply go to the home tab and browse some videos...<br>
                For more personalised results use the searchbar to type keywords
            </details>
            <details>
                <summary>How do I add my own videos</summary>
                You can add your own videos by posting a comment in the T&T in the following format: "$add program-number width height name-of-video"<br>
                The height and width should be less than 600 <br><br>
                You can even link a sub page in your own author profile on KhanTube with the command in the T&T: "$sub subpage_number"
            </details>

            <details>
                <summary>What happens to plagiarisers</summary>
                You can request the moderators to hide the videos or ban the user posting plagiarised content :D
            </details>

            <details>
                <summary>Any Guidelines for Videos?</summary>
                <ul>
                    <li>No plagiarising
                    <li>No usage of functionality such as mouseclicked etc. This could get you banned on KT
                </ul>
            </details>
        </div>
    </div>

    <!--jQuery-->
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.4.1/jquery.min.js"></script>

    <!--Processing.js-->
    <script src="https://cdn.jsdelivr.net/processing.js/1.4.8/processing.min.js"></script>

    <!--DOMPurify.js (lightweight and fast)-->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/dompurify/2.3.3/purify.min.js"></script>

    <script type>
        /**SETUP Liftoff**/
        var scenes = document.getElementsByClassName('scene');

        function changePage(index) {
            for (var i = 0; i < scenes.length; i++) {
                scenes[i].style.display = 'none';
                scenes[i].style.animation = "1s forwards fade";
            }
            scenes[index].style.display = 'block';
            window.scrollTo(0, 0)
        };
        changePage(0);
        var dev = false;
            
        var mbar = document.getElementById("mbar");
        var lbar = document.getElementById("lbar");
            
        function openMBAR() {
            // toggles Links bar
                lbar.classList.toggle("open");
                
        }
        
        /** IIFE ported here for system purposes **/
        (function() {
            /** Intro [LeaferStudios] **/
            if (!dev) {
                var done = false;

                function runIntro() {
                    //document.getElementById("");
                }
                document.getElementById("intro").style.display = "block";
                document.getElementById("app").style.display = "none";

                function finishIntro() {
                    document.getElementById("app").style.display = "block";
                    document.getElementById("intro").style.display = "none";
                }

                setTimeout(() => {
                    finishIntro();
                }, 5000);
            } else {
                document.getElementById("intro").style.display = "none";
            }

            /**
                VIDEO System by LeaferStudios (slightly modified by Liftoff)
                
                adapted from To13@epophoney13 with permission
            **/
            var processingInstance;
            //var main_id = "";
            function runVid(id, w, h, author, authorKaid) {

                if (document.getElementById("lolScript") != null) {
                    let useless = document.getElementById("lolScript");

                    useless.remove(); // removes the script
                    document.getElementById("video").remove()
                    let vids = document.createElement("canvas")
                    vids.id = "video"
                    document.getElementById("video-player-holder").appendChild(vids)

                }
                $.getJSON('https://www.khanacademy.org/api/labs/scratchpads/' + id + '?callback=?', function(data) {
                    /**SETUP Liftoff**/
                    console.log(id)
                    if (data.kaid != authorKaid) {
                        //changePage(0);
                        //alert("This user copied and pasted someone elses work. Please report in the T&T of this program")
                        //return false;
                    }
                    document.getElementById("video-author").textContent = author;
                    document.getElementById("video-title").textContent = data.title;
                    document.getElementById("vote-count").textContent = data.sumVotesIncremented;
                    document.getElementById("go-to-profile").onclick = function() {
                        profileChanger(author, authorKaid);
                        changePage(3)
                    }

                    var progScr = document.createElement('SCRIPT');
                    progScr.id = "lolScript";
                    progScr.innerHTML = `
                    var sketchProc = function(processingInstance) {
                        with (processingInstance) {  
                            size(${w}, ${h});
                            ${data.revision.code}
                        }
                    };
                    var canvas = document.getElementById('video');
                    processingInstance = new Processing(canvas, sketchProc);    
                    `;
                    document.body.appendChild(progScr);
                });
            }

            /**SETUP Liftoff**/
            //Array of programs available (updated using api)
            let videosAdded = [
                /*{
                    id:5801617106452481,
                    width:400,
                    height:400,
                    author: "Powerledge",
                    votes: 0,
                    name:"KhanTube :D",
                    kaid:"48759348579348"
                }*/
            ];


            let subpages = [
                // ["kaid","subpage link"]
            ]
            /*
                
            */

            // $add number width height name <= This code is easier 
            // $sub subpageKaid
            //and doesn't need to be encrypted, we can reject codes that do not match this format
            // alright. reject the same codes too, ok



            /**
             * Scans the tips and thanks of KhanTube
             */
            function scanTNT() {
                $.getJSON("https://www.khanacademy.org/api/internal/discussions/scratchpad/6057267747143680/comments?format=pretty&callback=?&limit=10000", function(d) {
    console.log(d)
                    /**SETUP Liftoff**/
                    // loop through feedback
                    for (var i = 0; i < d.feedback.length; i++) {

                        // check if includes "$add"
                        if (d.feedback[i].content.includes("$add")) {
                            let code = d.feedback[i].content.split(" ");

                            if (code[4] == undefined) {
                                code[4] = "No Name Given"
                            }


                            if (code[1].match(/[^0-9]/gmi) != null || code[2].match(/[^0-9]/gmi) != null || code[3].match(/[^0-9]/gmi) != null || parseFloat(code[3]) > 600 || parseFloat(code[2]) > 600) {

                                continue; //leaves this loop
                            }

                            addVideo(code[1], code[2], code[3], d.feedback[i].authorNickname, 0, code[4], d.feedback[i].authorKaid)


                        }

                        if (d.feedback[i].content.includes("$sub")) {
                            let code = d.feedback[i].content.split(" ");

                            if (code[1].match(/[^0-9]/gmi) != null) {
                                continue;
                            }

                            subpages.push([d.feedback[i].authorKaid, code[1]])
                        }
                    }


                });
            }

            var banned_ids = ["4678702933786624","4872024176508928"] //holds all programs banned
            var banned_kaids = [] //holds all kaids banned
            /**SETUP Liftoff**/
            function addVideo(number, width, height, author, votes, name, authorKaid) {
                let arrs = videosAdded.find((prev) => {

                    return prev.id == number;
                })

                //Prevents duplicated codes
                if (arrs == undefined && !banned_ids.includes(number) && !banned_kaids.includes(authorKaid)) {



                    videosAdded = [...videosAdded,
                        {
                            id: number,
                            width: width,
                            height: height,
                            author: author,
                            votes: votes,
                            name: name,
                            kaid: authorKaid
                        }
                    ];

                    let panel_append = document.createElement("div");
                    panel_append.classList.add("browse-panel");
                    panel_append.onclick = function() {
                        runVid(number, width, height, author, authorKaid);
                        changePage(1);
                    }
                    panel_append.innerHTML =
                        `
                        <img src="https://www.khanacademy.org/computer-programming/i/${number}/latest.png"/>
                        <div class="browse-panel-name center">${DOMPurify.sanitize(name)}</div>
                    `

                    document.getElementById("browse").appendChild(panel_append)
                }
            }

            function profileChanger(author, authorKaid) {
                document.getElementById("profile-videos").innerHTML = "";


                let author_vids = videosAdded.filter((prev) => {
                    return prev.author == author;
                })

                let author_subpage = subpages.filter((prev) => {
                    return prev[0] == authorKaid;
                })


                document.getElementById("profile-name").innerHTML = `Content Creator: ${author}&nbsp; <button class="sub-button"><a href="https://www.khanacademy.org/computer-programming/kt/${author_subpage[0][1]}" target="_blank">Subscribe</a></button><hr>`;

                for (let j = 0; j < author_vids.length; j++) {

                    let panel_append = document.createElement("div");
                    panel_append.classList.add("browse-panel");
                    panel_append.onclick = function() {

                        runVid(author_vids[j].id, author_vids[j].width, author_vids[j].height, author_vids[j].author, author_vids[j].kaid);
                        changePage(1);
                    }
                    panel_append.innerHTML =
                        `
                        <img src="https://www.khanacademy.org/computer-programming/i/${author_vids[j].id}/latest.png"/>
                        <div class="browse-panel-name center">${DOMPurify.sanitize(author_vids[j].name)}</div>
                    `
                    document.getElementById("profile-videos").appendChild(panel_append)


                }

            }

            $("#search-box-form").on("submit", function(e) {
                e.preventDefault();

                let search_query = $("#search-box").val();

                document.getElementById("search-results").innerHTML = `<br><i style="margin-left:5px;" class="fa fa-arrow-left" onclick="changePage(0)"></i><h3 style="margin-left:5px;">Search Results For: "${search_query}"</h3>`

                $("#search-box").val("")

                let assorted_list = videosAdded.filter((prev) => {
                    return prev.name.toLowerCase().includes(search_query.toLowerCase())
                })



                for (let j = 0; j < assorted_list.length; j++) {
                    let panel_append = document.createElement("div");
                    panel_append.classList.add("browse-panel");
                    panel_append.onclick = function() {

                        runVid(assorted_list[j].id, assorted_list[j].width, assorted_list[j].height, assorted_list[j].author);
                        changePage(1);
                    }
                    panel_append.innerHTML =
                        `
                        <img src="https://www.khanacademy.org/computer-programming/i/${assorted_list[j].id}/latest.png"/>
                        <div class="browse-panel-name center">${DOMPurify.sanitize(assorted_list[j].name)}</div>
                    `

                    document.getElementById("search-results").appendChild(panel_append)
                }
                changePage(4)
            })


            scanTNT();
        })();
    </script>
    <script>
        if(window.innerWidth!=700){
            alert("Add ?width=700 to the end of your url");
        }
    </script>
</body>

</html>
