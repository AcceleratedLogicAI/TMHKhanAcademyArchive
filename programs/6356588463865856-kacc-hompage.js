<!DOCTYPE html>
<!--<




Hello Everyone!

This is a page I made for when primavera is over we can still be a team and make cool projects.

Other primavera team members can also join :)






<!-->



<html>
    
    <head>
        
        <meta charset="utf-8">
        <title>KACC Hompage</title>
        
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400&display=swap" rel="stylesheet">
        
    <style>
    
    ::-webkit-scrollbar {
            width: 0px;
        }
    
    body {
    width: 98%;
    background: white;
    font-family: "Open Sans",verdana, arial;
    
    } 
    
    h1{
    
    color: black;
    
    }
    
    h2{
    
    color: black;
    text-align: left;
    margin-left: 50px;
    font-size: 30px;
    margin-top: 50px;
    
    }
    
    a:link {
    
    text-decoration: none;
    color: dodgerblue;
    
    }
    
    a:visited {
   
    color: dodgerblue;
    
    }
 
    
 
    .link {
       
        background: dodgerblue;
        border-color: dodgerblue;
        border: solid white 3px;
        color: white;
        border-radius: 30px;
        padding-left: 15px;
        padding-right: 15px;
        padding-top: 7.5px;
        padding-bottom: 7.5px;
        transition: 0.75s;
        margin-top: 45px;
        margin-left: 30px;
       
    }
    
    .link:hover{
       
        cursor: pointer;
        background-color: rgba(124, 228, 235);
        
    }
    
    .link:active {
        
    cursor: default;
      
    }
    
    .logo {
  
        margin-right: 98px;
        margin-bottom: -99px;
        margin-left: 20px;
  
   }
   
    .page {
    
        
        margin-top: -110px;
        color: rgb(90,90,90);
        text-align: center;
        
 
   }
   
    .pageContent {
    
        font-size: 20px;   
        
    
    }
   
    .projectStuff {
   
        color: rgb(90,90,90);
 
    }
    
    .imgoutline {
    
        margin-bottom: -105px;
        margin-right: 30px;
        margin-top: -105px;
        transition: 0.5s;
    
    }
    
    .memberImage {
    
        display: block;
        margin-right: auto;
        margin-left: auto;
        margin-bottom: 20px;
       
    }
    
    
    .projectImage {
    
        transition: 0.5s;
    
    }
    
    .projectImage:hover {
    
        box-shadow: 0px 5px 5px rgba(0,0,0,0.5);
    
    }
    
    .loading {

        font-size: 30px;
    
    }
    
    #menu {
    
    margin-bottom: -148px;
        
    }
    
    
    
    #unreadMessage {
    
    
    margin-top: -145px;
    
        
    }
    
   
   
   
    
    
    </style>
    
    </head>
    
    
    <body>


    <!-- Menu Page -->
    <div id="menu">


    <svg class="logo" width="388">
      
    <rect class="logoBox"  x="148" y="9"width="233"height="73" rx="30" ry="30" style="fill: white; stroke-width:3;stroke:dodgerblue"/>
    
    <text fill="dodgerblue" font-size="52" x="200" y="62">
    
    KACC
    
    </text>
    
</svg>
    

    
    <!-- Buttons -->
    
    <button class="link" onclick = "openPage(0)"> 
    Home
    </button>
    
    <button class="link" onclick = "openPage(1)"> 
    Join
    </button>
    
    <button class="link" onclick = "openPage(2)"> 
    Members 
    </button>
   
    <button class="link" onclick = "openPage(3)"> 
    Projects 
    </button>
    
    <button class="link" onclick="updateNews()" id="newsButton"> 
    News 
    </button>
    
    <svg width="innerWidth">
 
    <line x1="0" y1="27" x2="600" y2="27" style="stroke:dodgerblue; stroke-width:2"/>
   
 </svg>
 
 
    
    </div>
    
    
    <!-- Home Page -->
    <div class="page">
    
    <h1> Khan Academy Coders Club</h1>
    
    <span class = "pageContent">
    
    <p> Hello, welcome to the team KACC homepage. This is a club where we can all work together and make some cool projects. Like Games, Graphics, Tutorials, and Web Pages. Anyone is welcome to join. </p>
    
        
    </span>

    </div>
    
    
    <!-- Join Page -->
    <div class = "page">
    
    <h1> How To Join </h1>
    
    <span class = "pageContent">
    
    <p> All you have to do is say that you would like to join in  the joining thread below, and when I confirm you, you can delete that message to avoid spam from other joiners. After posting your entry comment you can introduce yourself in the current chat thread. </p>
    
        
    </span>
    
    </div>
    
    
    <!-- Members Page -->
    <div class="page" id="membersPage">
    
    <h1 id="membersMessage"> Members </h1>
    <p class="loading">
    
    Loading...
        
    </p>
    
    </div>
    
    
    <!-- Projects Page -->
    <div class="page" id="projectsPage">
    
    <h1> Projects </h1>    
    <p class="loading">
    
    Loading...    
    
    </p>
    
    </div>
    
    
    <!-- News Page -->
    <div class="page">
 
    <h1> News </h1>
    
    <span class = "pageContent" id="newsPage">
    
    
    
 
    </span>
    
    </div>

    </body>
    
    
    
    <!-- Uploading jQuery -->
    <script src = "https://ajax.googleapis.com/ajax/libs/jquery/2.1.3/jquery.min.js"></script>
    
    
    <!-- JavaScript Code -->
    <script>

    //{

    var pages = document.getElementsByClassName('page');
 
    var openPage = function(index) {

    for ( var i = 0; i < pages.length; i++ ) {
    
        pages[i].style.display = 'none';

    }

    window.scroll(0, 0);
    
    pages[index].style.display = 'block';
    
   
    
};

    openPage(0);
    
    //} Page Management
    
    //{
    
    
    var allProjects = [
    
    5610013961699328
  
    ];
    
    var projects = document.getElementById('projectsPage');
    
    
    var loadProjects = function() {
    
    
    for (var i = 0; i < allProjects.length; i ++) {
    
   
    
    $.getJSON("https://www.khanacademy.org/api/internal/scratchpads/"+allProjects[i]+"?format=pretty&callback=?", function(data) {
    console.log(data);
    
 $('.loading').html('');
 
    projects.innerHTML += " <span class = 'projectStuff'> <a href='"+ data.url +"' target=_blank><img class='projectImage' src='"+data.imageUrl+"'> </img> <h3>-"+data.translatedTitle+"- </h3> </a> <br><br><br>";
    
    
   
});
    
    
    
    }
    
    };
    
    loadProjects();
    
    //} Projects Page
    
    //{ 
    
    var getData = [];
    
    var members = [
    
    "kaid_778187702965680607319729",
    "kaid_571183620834508597539982",
    "kaid_4596672738704276021210790",
    "kaid_398337928874950633427602",
    "kaid_614673500784355244651565",
    "kaid_823726153696937025199979",
    "kaid_885046597536516831107286",
    "kaid_21815918665385404677508",
    "kaid_220738795406623058862312",
    "kaid_9961076549694948728748674",
    "kaid_1013407408635137829868294",
    "kaid_604697566021529048874467",
    "kaid_523988888981336150053758"
    
    ];
    
    var loadMembers = function() {
  
    var membersPage = document.getElementById('membersPage');
    

    for (var i = 0; i < members.length; i ++) {
    
    $.getJSON("https://www.khanacademy.org/api/internal/user/profile?kaid="+members[i]+"&format=pretty&callback=?", function(data) {
    
    console.log(data);
   
    getData[i] = [
    
    data.nickname,
    data.username,
    data.avatarSrc,
    data.bio
    
    ];
    
   
    membersPage.innerHTML += "<svg class='imgoutline' width='400' height='173'> <circle cx='215' cy='"+Number(i+110)+"' r='50' style='fill: rgb(253,253,253); stroke: rgb(180,180,200); stroke-width: 4'/> </svg> <a href='https://www.khanacademy.org/profile/" +getData[i][1]+"/' target=_blank> <img class='memberImage' src="+getData[i][2]+" width='90px' height='90px'></img> <p style='font-size: 25px'>"+ getData[i][0]+"</p></a><br><br>";
    
  
   
  
});


    }
    
    document.getElementById('membersMessage').innerHTML +="("+ members.length +")";
    };
    
    loadMembers();
    
    //} Members Page
    
    //{
    
    if (+localStorage.storageID_5798374589 === NaN) {
   
    localStorage.storageID_5798374589 = 0;
   
    }
   
    var news = [
    
    
    {
    
    date: "6/28/21",
    content: "Ok everyone, our first collaboration is <a href='https://www.khanacademy.org/computer-programming/new-program/5760447774932992' target=_blank >Aviconazul's Adventure!</a> We need pixel art and game mechanics, art creator <a href='https://www.khanacademy.org/computer-programming/pixel-master-image-generator/5340753432150016' target=_blank>here</a>. If you have any questions, comments, or additions to the game feel free to join us in the chat thread."
    
    },
    
    {
        
    
    date: "6/26/21",
    content: "Here I will put all the news of KACC. Like current collaborations, finished projects..."
    
    },
    
    {
        
    date: "6/21/21",
    content: "Another example lol, also when I started this"
    
    },
    
    ];
    
    for (var i = 0; i < news.length; i ++) {
        
    document.getElementById('newsPage').innerHTML += "<h2>"+news[i].date+"</h2> <p>"+news[i].content+"</p>";
        
    }
    
    var updateNews = function() {
    
    if (+localStorage.storageID_5798374589 !== news.length) {
    
    localStorage.storageID_5798374589 = news.length;
    
    document.getElementById('newsButton').style.background = "dodgerblue";
    
    document.getElementById('newsButton').textContent = "News"
    
    } 
    
    openPage(4);

    };
    
    if (+localStorage.storageID_5798374589 !== news.length) {
    
    
    
    document.getElementById('newsButton').style.background = "rgb(110, 207, 255)";
    
    document.getElementById('newsButton').textContent = "News(" + (news.length - localStorage.storageID_5798374589) +")"
    

    }
   

    //} News Page
   
    </script>
    
    <script src="https://cdn.jsdelivr.net/npm/html2canvas@1.0.0-rc.3/dist/html2canvas.min.js"></script>
    <script>
        var save = function(){
            html2canvas(document.body,{
                allowTaint : false,
                useCORS: true,
               
                width:600,
                height:400,
                
            })
            .then(function(canvas){
                b64Img = canvas.toDataURL();
                window.top.postMessage(b64Img, "https://www.khanacademy.org/");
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
    
   
    
</html>


