<!DOCTYPE html>

<!-- 

Khan Academy+ 

Founded: Sat/Oct/9/2020 by LeafersProductions(@Quatro11)

TODO:

    *-* Make links = Done,
    
    *-* Design logo = Done,
    
    *-* Employ members = Done,
    
    *-* Make a script for footer and quote = Done,
    
    *-* Make a script for scene changing - 
    (Credit to LeaferStudios) = Done,

LOG:
Sat 0ct 10 about 12:00pm - 0 votes bottom of HL,

Sat 0ct 10 about 12:30pm - first vote! stiiill bottom of the HL,

Sat 0ct 10 about 1:00pm - turned computer back on o.O 3 votes! 21 page of the HL,

Sat 0ct 10 about 2:00pm - 14 votes! First page of the HL!!!,

Sat 0ct 10 about 4:00pm - 15 votes! Still first page of the HL!,

Sat 0ct 10 5:00pm - 16 votes! Same place on the HL!

Sat 0ct 10 5:49pm - 17 votes! Third line on the first page of the HL! First Spin-off!

-->

<!-- Code -->
<html>

    <!-- Head -->
    <head>
        <meta charset="utf-8">
        
        <!-- Webpage title -->
        <title>Khan Academy+</title>
        
        <!-- Font links -->
        <link href="https://fonts.googleapis.com/css2?family=Josefin+Sans&family=PT+Sans+Caption&family=Roboto+Mono&display=swap" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@700&display=swap" rel="stylesheet">
        
        <!-- Style -->
        <style>
         
            @keyframes pageAnim {
                0%{opacity:0;}
                100% {opacity:1;}
            } 
         
            /*Scroll-bar*/ 
            ::-webkit-scrollbar {
                width: 10px;
            }
            
            ::-webkit-scrollbar-track {
                background: #f7f7f7;
            }
            
            ::-webkit-scrollbar-thumb {
                background: teal;
            }
            
            ::-webkit-scrollbar-thumb:hover {
                background: rgb(22, 145, 129);
            }
            
         
            /*Main*/
            html {
                font-family: 'Roboto Mono', monospace;
                cursor: default;
            }
            
            body {
                background: rgb(230, 230, 230);
            }
            
            nav {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                padding: 14px;
                background: white;
                border: solid lightgrey;
                border-width: 0px 0px 2px 0px;
                z-index: 99;
            }
            
            nav:hover {
                cursor: default;
                color: black;
            }
            
            nav a {
                padding: 8px 28px;
                text-decoration: none;
                color: teal;
                border: solid white;
                border-width: 0px 0px 6px 0px;
                transition-duration: 0.2s;
            }
            
            nav a:hover {
                color: teal; 
                cursor: pointer;
                border: solid teal;
                border-width: 0px 0px 6px 0px;
            }
            
            footer {
                position: absolute;
                bottom: 0;
                left: 0;
                right: 0;
                padding: 10px;
                background: rgb(0, 43, 89);
                color: white;
                border: solid lightgrey;
                border-width: 4px 0px 0px 0px;
                font-size: 13px;
            }
            
            .khan {
                position: absolute;
                top: 27%;
                left: 31%;
                font-size: 5rem;
                color: rgb(0, 43, 89);
            } 
            
            .academy {
                position: absolute;
                top: 77%;
                font-size: 44px;
            }
            
            .plus {
                position: absolute;
                top: -6%;
                left: 99%;
                color: teal;
                font-size: 122px;
            }
            
            .teal {
                color: teal;
            }
            
            .footerLink {
                text-decoration: none;
                color: teal;
            }
            
            .footerLink:hover {
                text-decoration: underline;
            }
            
            #quote {
                padding: 5px 12px;
                position: absolute;
                top: 60%;
                left: 20%;
                font-style: italic;
                color: rgb(0, 43, 89);
                background: white;
                border-radius: 4px;
                box-shadow: 0px 4px lightgrey;
            }
            
            #quote-author {
                position: relative;
                left: 8%;
                color: teal;
            }
            
            #quote-author:before {
                content: "- ";
            }
            
         
            /*About page CSS*/
            .page-header {
                padding: 10px;
                position: absolute;
                left: 3%;
                top: 10%;
                font-size: 30px; 
                border: solid teal;
                border-width: 0px 0px 5px 0px;
            }
            
            #about {
                margin: 10px;
                padding: 10px;
                position: absolute;
                top: 28%;
                left: 4%;
                background: white;
                border-radius: 4px;
                color: teal;
                box-shadow: 0px 2px lightgrey;
            }
            
            
            /*Member page CSS*/
            .member-section {
                margin: 81px;
                position: relative;
                top: 28%;
                left: 2%;
                right: 2%;
                padding: 10px;
                background: white;
                border-radius: 4px;
                box-shadow: 0px 1px lightgrey;
                text-align: center;
            }
            
            .member-section:hover {
                box-shadow: 0px 4px lightgrey;
            }
            
            .total-members {
                position: fixed;
                top: 41%;
                left: 0;
                transform: rotate(90deg);
            }
            
            .member-warning {
                position: fixed;
                z-index: 99;
                top: 10%;
                color: red;
                background: white;
                padding: 2px;
                border-radius: 4px;
                box-shadow: 0px 0px 14px rgba(140, 140, 140);
            }
            
            /*Learn page CSS*/
            .no-article {
                color: grey;
                font-style: italic;
                position: absolute;
                top: 23%;
                left: 4%;
            }
            
            .article {
                margin: 96px;
                position: relative;
                top: 171%;
                left: 2%;
                padding: 15px;
                background: white;
                border-radius: 4px;
                box-shadow: 0px 2px lightgrey;
                display: block;
            }
            
            .article-important {
                padding: 4px;
                background: rgb(240, 240, 240);
                border-radius: 4px;
                color: teal;
            }
            
            .article-author {
                font-style: italic;
                color: teal;
            }
            
            .article-author:before {
                content: "- ";
            }
            
            
            /*Q/A page CSS*/
            .q-a-holder {
                margin: 0px 17px;
                padding: 11px;
                position: absolute;
                top: 28%;
                left: 4%;
                background: white; 
                border-radius: 4px;
                box-shadow: 0px 1px lightgrey; 
                color: teal;
            }
            
            .question:before {
                content: "Q: ";
                color: grey;
                font-size: 20px;
            }
            
            .answer:before {
                content: "A: ";
                color: grey;
                font-size: 20px;
            }
            
            /*Home page(Sub) CSS*/
            .sub {
                text-align: center;
                position: absolute;
                top: 88%;
                left: 5%;
                color: teal;
                text-shadow: 0px 4px lightgrey;
            }
            
            
            
            /*Writers banned CSS*/
            .member-section-banned {
                margin: 81px;
                position: relative;
                top: 28%;
                left: 2%;
                right: 2%;
                padding: 10px;
                background: white;
                border-radius: 4px;
                box-shadow: 0px 1px lightgrey;
                text-align: center;
                opacity: 0.4;
                color: black !important;
                text-decoration: line-through;
            }
            
            .member-section-banned a:hover {
                cursor: default;
                text-decoration: none;
            }
            
            
        </style>
        
    </head>
    
    <!-- Body (Content) -->
    <body>
    
    <!-- Navigation -->
    <nav>
    
        <a href="javascript:changePage(0);">Home</a>
        <a href="javascript:changePage(1);">About</a>
        <a href="javascript:changePage(2);">Writers</a>
        <a href="javascript:changePage(3);">Learn</a>
        <a class="no-hover-border" href="javascript:changePage(4);">Q/A</a>
        
    </nav>
    <br><br>
    
    <!-- Content -->
    <div class="content">

        <!-- Home -->
        <div class="scene">
        
            <!-- Logo (Made by LeafersProductions @Quatro11) -->
            <h1 class="khan">
                KHAN<br><span class="academy"><span class="teal">ACADEMY</span></span><span class="plus">+</span>
            </h1>
            
            <!-- Quote -->
            <p id="quote">
            <span id="quote-text">
                
            </span><br>
            <span id="quote-author">
                
            </span></p>
            
            <!-- Sub -->
            <span class="sub">
                Subscribe in the "<em><strong>Sub Thread</strong></em>"to be notified for updates!   
            </span>
            
            <!-- Footer -->
            <footer id="footer">
                
            </footer>
            
        </div>
        
        <!-- About (simple right?) -->
        <div class="scene">
            <span class="page-header teal">About</span>
            <div id="about">
                
            </div>
        </div>
        
        <!-- Writers -->
        <div class="scene">
            <span class="page-header teal">Writers</span> 
    
            <!-- Members -->
            <div class="member-holder">
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/Quatro11" class="footerLink">LeafersProductions</a></span><br>
                Position: <span class="teal">Founder/Writer</span><br>
                Skill: <span class="teal">HTML/CSS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/RebeccaNel" class="footerLink">Twilight Studios</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">HTML/CSS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/arajesh26" class="footerLink">26𝙖𝙧𝙖𝙟𝙚𝙨𝙝_𝙘𝙤𝙙𝙚𝙨!
</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS/HTML/CSS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/therealpromisedcoder" class="footerLink">ᴛʜᴇ ᴘʀᴏᴍɪꜱᴇᴅ ᴄᴏᴅᴇʀツ</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/boboboboboboboboboobooboboboboboobobob" class="footerLink">montythemolex2</a></span><br>
                Position: <span class="teal">Writer/Council</span><br>
                Skill: <span class="teal">PJS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/TreyTrey2023" class="footerLink">( ͡° ͜ʖ ͡°) Dr. Phil ( ͡° ͜ʖ ͡°)</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">HTML/PJS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/hspheresqrd" class="footerLink">ⱧɆ₥ł₴₱ⱧɆⱤɆᄅ</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/TikiTakiWikiWo" class="footerLink">xDiamondKhightx</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS/HTML/CSS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/Marvel456" class="footerLink">ᴍᴀʀᴠᴇʟ456</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS/HTML/CSS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/kaid_453294766634000180234946" class="footerLink">abhijitbiswas07</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">HTML/jQuery</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/tanaynv" class="footerLink">MoonLight Studios</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS/HTML</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/NormalSchoolGirl" class="footerLink">hyunjinsong5</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS/HTML/CSS/HTML/JavaScript/HTML/jQeury</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/apexstudios" class="footerLink">Apex</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/Springboklaaitie" class="footerLink">Springboklaaitie</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">Unknown</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/KhanLives" class="footerLink">CodingForever</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">HTML</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/Animikiiaanikwad" class="footerLink">ϟ†αɼĻɩǥḥ† G-M</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS/JS/HTML/CSS/JQuery/Bootstrap/SQL</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/boazon" class="footerLink">Boazon</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/CaptainRakeNightfur" class="footerLink">Rake Nightfur</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS</span>
            </div>
            
            <div class="member-section-banned">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/MashedSaltyPotato" class="footerLink">Potato De Bato</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/danielr21114" class="footerLink">Daniel R</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">JavaScript</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/KyProgramming" class="footerLink">KY</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">ES6</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/UltraNMD" class="footerLink">UltraNMD</a></span><br>
                Position: <span class="teal">Council</span><br>
                Skill: <span class="teal">PJS/HTML/CSS/Javascript</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/Pheonix841" class="footerLink">Phoenix</a></span><br>
                Position: <span class="teal">Council</span><br>
                Skill: <span class="teal">PJS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/stranothus" class="footerLink">Quinn Hardbrook</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">HTML/CSS/JavaScript/SVG</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/ParadoxCoding" class="footerLink">Ⲧⲏⲉ_Ⲣⲁꞅⲁⲇⲟⲭ</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/DreamBirdie" class="footerLink">DreamyBird</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">null</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/IamAminah" class="footerLink">Aminah Lawrence</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">HTML/CSS/JavaScript/Python</span>
            </div>
            
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/CodeXRed" class="footerLink">CodeXRed ッ</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">PJS</span>
            </div>
            
            <!-- New member:
            <div class="member-section">
                Name: <span class="teal"><a href="https://www.khanacademy.org/profile/INSERT USERNAME HERE" class="footerLink">INSERT NICKNAME HERE</a></span><br>
                Position: <span class="teal">Writer</span><br>
                Skill: <span class="teal">INSERT SKILL HERE</span>
            </div>
            -->
            
            </div>
            
        </div>
        
        <!-- Learn -->
        <div class="scene">
            <span class="page-header teal">Learn</span> 
            
            <!--<span class="no-article">No articles yet! Join to make one!</span>-->
            
            <div class="article">
                Drawing tutorial & practice: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/drawing-tutorial/4944481018396672" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    Potato De Batoッ 
                </span>
            </div>
            
            <div class="article">
                How to construct a level: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/how-to-construct-a-level/5229598748131328" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    Potato De Batoッ 
                </span>
            </div>
            
            <div class="article">
                Gravity tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/gravity-tutorial/5202162195054592" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    Daniel R 
                </span>
            </div>
            
            <div class="article">
                Shapes tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/shapes-for-ka-in-javascriptpjs/5114430055727104" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    Springboklaaitie
                </span>
            </div>
            
            <div class="article">
                Recursion tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/recursion-tutorial/6658072188764160" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    Daniel R 
                </span>
            </div>
            
            <div class="article">
                Collison tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/collision-tutorial/5404853079457792" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    Daniel R 
                </span>
            </div>
            
            <div class="article">
                Object tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/new-program/6201968283566080" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    montythemolex2 
                </span>
            </div>
            
            <div class="article">
                Colored Code tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/coloring-code-tutorial/6643187623084032" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    KY 
                </span>
            </div>
            
            <div class="article">
                HTML Page Change tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/tutorial-1/5926908880699392" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    Quinn Hardbrook 
                </span>
            </div>
            
            <div class="article">
                Gradient tutorial <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/how-to-make-gradient-with-lerpcolor/4551450672054272" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    hyunjinsong5
                </span>
            </div>
            
            <div class="article">
                Translate tutorial(VIDEO): <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/video-the-function-translatex-y/5596545885093888" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    Daniel R 
                </span>
            </div>
            
            <div class="article">
                Grid tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/grid/5462812394733568" class="footerLink">TUTORIAL</a></span>,<br><br>
                G.A.T. tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/gradually-appearing-text/6052751752773632
" class="footerLink">TUTORIAL</a></span>,<br>
                <br>
                Bitmap tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/bitmap-thing/6389219596648448" class="footerLink">TUTORIAL</a></span>,<br>
                <br>
                Line tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/line-dragging-and-help/5276674413510656" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                <br>
                <span class="article-author">
                    CodeXRed 
                </span>
            </div>
            
            <div class="article">
                HTML Buttons tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/html-buttons/5037216006094848" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    abhijitbiswas07
                </span>
            </div>
            
            <div class="article">
                Button Function tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/good-button-function-and-examples-without-using-this-or-return/4827099373453312" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    CodeXRed 
                </span>
            </div>
            
            <div class="article">
                OOP Button tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/oop-buttons-tutorial/4719216172810240" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    hyunjinsong5 
                </span>
            </div>
            
            <div class="article">
                Rotation tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/rotation-help/4720999051509760" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    CodeXRed 
                </span>
            </div>
            
            <div class="article">
                HTML Transition 2 tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/tutorial-2/6642109292691456" class="footerLink">TUTORIAL</a></span>
                <br><br>
                <span class="article-author">
                    Quinn Hardbrook 
                </span>
            </div>
            
            <div class="article">
                <code>switch, case, break</code> tutorial:<span class="article-important"><a href="https://www.khanacademy.org/computer-programming/scene-switching-tutorial-with-switch-case-and-break/5361649652547584" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    CodeXRed 
                </span>
            </div>
            
            <div class="article">
                Encrypted password, username tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/encrypted-username-and-password-read-code/6114337738670080" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    CodeXRed 
                </span>
            </div>
            
            
            <div class="article">
                Timer tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/timer-tutorial/5735739005681664" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    CodeXRed 
                </span>
            </div>
            
            
            <div class="article">
                Textbox tutorial 1/2: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/processingjs-textbox-tutorial-22/5254467485384704" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    KY 
                </span>
            </div>
             
            <div class="article">
                Textbox tutorial 2/2: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/processingjs-textbox-tutorial-22/5254467485384704" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    KY 
                </span>
            </div>  
             
            <div class="article">
                Colorful Text Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/colorful-text/5735307803312128" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                Ellipse Button Hovering Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/ellipse-button-hovering/4867247160639488" class="footerLink">TUTORIAL</a></span>
                <br><br>
                Multible Keys at Once Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/use-multiple-keys-at-once/4999326349344768" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                Another typing function - this time with creating new lines: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/typing-on-canvas-new-line-function/6127172723621888" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                Underlined Text - PJS: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/underlined-text/5223695784820736" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                <code>.typeof</code> Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/colorful-text/5735307803312128" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                Better Button Function Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/still-trying-to-make-a-button-function-i-like/6042287359082496" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                Polygons Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/polygons/4536257718468608" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                <code>// jshint ingore: start</code> Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/new-program/5334956852854784" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                Animated Rainbow Background Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/changing-rainbow-colors-background/5077387662802944" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                throw message if arguments in a function aren't a certain length Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/throw-message-if-arguments-in-a-function-isnt-a-certain-amount/4551329879638016" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                <code>get();</code> Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/get-tutorial/5905122135326720" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                Image Mirroring Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/image-mirroring/6446168275632128" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                <code>.join</code> Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/join-tutorial/5083231508185088" class="footerLink">TUTORIAL</a></span>
                <br>
                <br>
                <br>
                <span class="article-author">
                    CodeXRed 
                </span>
            </div> 
            
            <div class="article">
                Include Function Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/javascript-include-function-tutorial/4685295614640128" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    abhijitbiswas07
                </span>
            </div>
             
            <div class="article">
                Save-code Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/save-code-tutorial/4767981276446720" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    KY 
                </span>
            </div> 
            
            <div class="article">
                Parallax effect example: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/parallax-scrolling-effect/6511022994833408" class="footerLink">EXAMPLE</a></span>
                <br>
                <span class="article-author">
                    abhijitbiswas07 
                </span>
            </div>
            
            <div class="article">
                Split function Tutorial: <span class="article-important"><a href="https://www.khanacademy.org/computer-programming/javascript-split-function-tutorial/4710067887095808" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    abhijitbiswas07 
                </span>
            </div>
             
            <!-- New article:
            
            <div class="article">
                ARTICLE <span class="article-important"><a href="LINK" class="footerLink">TUTORIAL</a></span>
                <br>
                <span class="article-author">
                    NICKNAME 
                </span>
            </div>
            
            -->
            
        </div>
        
        <!-- Q/A -->
        <div class="scene">
            <span class="page-header teal">Q/A</span> 
            
            <!--<span class="no-article">No Q/As yet! Ask one in the "<strong>Question Thread</strong>" in <br>the <em>T&T</em></span>-->
            <div class="q-a-holder">
                    <span class="question">
                        Is there any way to have an editor <em>on</em> the webpage? That would be cool!
                    </span>
                <br>
                    <span class="answer">
                        That might be made in a later version! Great idea!    
                    </span>
                
            </div>
            
            <!-- New question:
            <div class="q-a-holder">
                    <span class="question">
                        QUESTION
                    </span>
                <br>
                    <span class="answer">
                        ANSWER    
                    </span>
                
            </div>
            -->
            
        </div>
    
    </div>
    
    <!-- Script -->
    <script>
    
    //Footer
    var footer_text = document.getElementById("footer");
    footer_text.innerHTML = "<em>90% of code by LeafersProductions(<a href=\"https://www.khanacademy.org/profile/Quatro11\" class=\"footerLink\">@Quatro11</a>) other 10% by LeaferStudios(<a href=\"https://www.khanacademy.org/profile/LeaferStudios\" class=\"footerLink\">@LeaferStudios</a>)</em>"
    footer_text.style.fontFamily = "Roboto", "sans";

    //Quote 
    
    var num = ~~(Math.random() * 3);
    
    var quotes = [
        "A program a day keeps Oh noes away!", 
        "A program a day keeps Oh noes at bay!", 
        "Java is to JavaScript what car is to carpet"
    ];
    var quote = document.getElementById("quote-text");
    quote.innerHTML = quotes[num];
    var quotes = [
        "Khan Academy+", 
        "xacer", 
        "Bob Lyon"
    ];
    var quote_author = document.getElementById("quote-author");
    quote_author.innerHTML = quotes[num];

    //About 
    var about_text = document.getElementById("about");
    about_text.innerHTML = "<b>KA+</b> is a coding site for learning developers and developers that already know and need to get refreshed with it. Our writers are <em>pretty darn</em> familiar with developing. Learn about <b>HTML, CSS, JavaScript, jQuery,</b> and more! Become a writer today and <em>join the movement</em> in helping others learn!";
    
    </script>
    
    <!-- Scene script -->
    <script>
    
    var scenes = document.getElementsByClassName('scene');
            //var navLink = document.getElementsByClassName('navLink');

   	        function changePage(index) {
   	            window.scroll(0, 0);
       	        for (var i = 0; i < scenes.length; i++) {
       	            //navLink[i].classList.remove('active');
                    scenes[i].style.display = 'none';
                    scenes[i].style.animation = '0.5s pageAnim forwards';
       	        }
       	        //navLink[index].classList.add('active');
       	        scenes[index].style.display = 'block';
   	        }
   	  
   	        changePage(0);
   	        
   	        
   
    </script>
    
    </body>
</html>


<!-- 900+ lines of code!?!?!? That is the longest webpage I have ever made! :O -->
