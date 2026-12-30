<!DOCTYPE html>

<!--
@IMPORTANT! Development ceased for now, with a new idea coming up!
-->
<!--
Topics To-Do:
for and while loops while explaining in
API and JSON
Session and Local Storage
OOP
get and how to use get
switch, case, and break
Obscure CSS
Buttons using else if determined on mouseY and mouseX in mouseClicked function, and buttons using OOP
CSS variables
Google Fonts and Icons
Canvas tag without processing js
Creating good graphics
Creating well-designed strategy games
Creating a platformer
Becoming a legend
-->
<!--
Font Credit: I used some of the fonts from Coral L's StoryHub: https://www.khanacademy.org/computer-programming/storyhub-pre-release/6241475871326208
-->
<html>
    <head>
        <meta charset="utf-8">
        <title>The Big Idea</title>
        <link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Audiowide&family=Recursive:wght@300&display=swap" rel="stylesheet">
        <script src="https://ajax.googleapis.com/ajax/libs/jquery/2.1.4/jquery.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/animejs@3.0.1/lib/anime.min.js"></script>
       <link href="https://fonts.googleapis.com/css2?family=Fredericka+the+Great&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=B612&display=swap" rel="stylesheet">
        <style>
        :root {
             --standard: rgb(255, 255, 255);       
            --outline: 3px dashed var(--standard);
           
            }
        body {
            background-color: rgb(148, 148, 148);
            overflow-x: hidden;
        }
            #homeHeader {
                
                text-align: center;
                font-family:"AudioWide";
                color: var(--standard);
                border: var(--outline);
                position: relative;
                top: -17px;
            }
            #welcoming {
                text-align: center;
                font-family: "AudioWide";
                color: var(--standard);
                border: var(--outline);
                display: block;
                margin-right: auto;
                margin-left: auto;
                width: 300px;
                position: relative;
                top: -25px;
              
            }
            #loginText {
                text-align: center;
                font-family: "AudioWide";
                color: rgb( 0, 184, 184);
                border: 3px dashed rgb(0, 184, 184);
                height: 171px;
                
            
            }
            #logi {
                text-align: center;
                font-family: "AudioWide";
                color: rgb( 0, 184, 184);
                border: 3px dashed rgb(0, 184, 184);
                display: block;
                margin-right: auto;
                margin-left: auto;
                width: 310px;
                font-size: 21px;
                position: relative;
                top: -20px;
            }
            #logi:hover {
                background-color: red;
            }
            .norm {
                font-family: "AudioWide";
                color: rgb(0, 184, 184);
                padding: 10px;
            }
            #what {
                background-image: url("https://upload.wikimedia.org/wikipedia/commons/6/62/Starsinthesky.jpg");
                background-repeat: no-repeat;
                background-attachment: fixed;
                width: 600px;
                height: 300px;
                position: relative;
                left: -7px;
                top: 0px;
                padding-bottom: 30px;
                border-bottom: 40px solid rgb(148, 148, 148);
}
    #whatText {
    
        text-align: center;
        font-family: "AudioWide";
        color:rgb(255, 255, 255);
        padding-top: 10px;
        background-color: rgba(0, 0, 0, 0.4);
    }
    #whatPara {
       font-family: "AudioWide";
        color:rgb(255, 255, 255);
        padding: 10px;
        background-color: rgba(0, 0, 0, 0.4);
    }
     #how {
                background-image: url("https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/2015-06-19_Glacier_National_Park_%28U.S.%29_8633.jpg/1024px-2015-06-19_Glacier_National_Park_%28U.S.%29_8633.jpg");
                background-repeat: no-repeat;
                background-attachment: fixed;
                width: 600px;
                height: 300px;
                position: relative;
                left: -7px;
                top: 0px;
}
 #howText {
    
        text-align: center;
        font-family: "AudioWide";
        color:rgb(255, 255, 255);
        padding-top: 10px;
        background-color: rgba(0, 0, 0, 0.4);
    }
     #howPara {
       font-family: "AudioWide";
        color:rgb(255, 255, 255);
        padding: 10px;
        background-color: rgba(0, 0, 0, 0.4);
    }
    .nav {
         
        display: inline;
        
        margin-left: 15px;
        padding: 6px;
        color: white;
        font-weight: bold;
        font-family:"b612" ;
        text-decoration: none;
        
    }
    @keyframes fade {
        from{
            background-color: rgb(196, 196, 196);
        }to {
            background-color: grey;
        }
    }
    @keyframes bright {
        from {
            background-color: grey;
        }to {
            background-color: rgb(196, 196, 196);
        }
    }
    
    .nav:hover {
        animation-name: fade;
        animation-duration: 0.5s;
        animation-fill-mode: forwards;
    }
    .nav:not(:hover) {
        animation-name: bright;
        animation-duration:0.5s;
        animation-fill-mode: forwards;
    }
    #navBar {
        animation-name: bright;
        animation-duration: 0.5s;
        animation-fill-mode: forwards;
        position: -webkit-sticky; /* Safari */
        position: sticky;
        top: 0px;
        margin-left: 0px;
        z-index: 100;
       background-color: rgb(196, 196, 196);
        width: 584px;
        padding-bottom: 10px;
        padding-top: 10px;
        
        
    }
    .footerNav {
        margin: 10px;
        padding: 10px;
        display:inline;
        text-align: center;
    }
    
        </style>
    </head>
    <body>
    

    <h1 id = "homeHeader">The Big Idea</h1>
    
        <div id = "loginTo"></div>
        <div id = "navBar">
           <a href = "javascript:loadPage()"class ="nav">Home</a>
        <a href = "javascript:loadPage()"class ="nav">View Lessons</a> 
        <a href = "javascript:loadPage()"class ="nav">Write your Own Lesson</a>
        
        <a href = "javascript:loadPage()"class ="nav">Other Resources</a> 
        </div>
        
<div id = "home">
    <div id = "what">
            <h1 id = "whatText">What?</h1>
            <br>
            <div id = "whatPara">
                <p>
                Khan Academy is a great learning resource, and The Big Idea is a supplementary and advanced learning resource to teach you how to efficently and effectively use Khan Academy's coding environment! We'll go through everything from managing scenes to learning booleans, and from OOP to for loops. Use this to advance your coding skills to a new height! But, there's more! The Big Idea also has challenges, just like KA, for you to complete, and has a help request area for quicker responses!
                </p>
            </div>
            
        </div>
        
        <div id="how">
            <h1 id = "howText">How?</h1>
            <br><div id = "howPara"><p>Go check out the lessons. After reading and completing, it will be marked as complete and saved. You can use the code from the lessons without credit, and any skill that you learned is your own! </p></div>
        </div>

        
</div>
<div id = "viewLessons">
 
</div>
<footer>
    <p class = "footerNav">Pages:</p> <a class = "footerNav">Whatevs</a>
</footer>
<script>
function loadPage (){
   /* window.scrollTo({
        top: 0,
        behavior: "smooth",
    })*/ 
    $("#home").hide().fadeIn(1500);
}
function clearPage (){
    $("#home").hide();
}
</script>
<script>
$("document").ready(function(){
    clearPage();
    var loggedin = false;
    //localStorage.setItem("login8853ae32", JSON.stringify({name: "John",}))
      //localStorage.removeItem("login8853ae32")
    var loginInfo = localStorage.getItem("login8853ae32");
    if(loginInfo){
        var loginData =JSON.parse(localStorage.getItem("login8853ae32"));
        $("#loginTo").attr("id", "welcoming").text("Welcome, "+loginData.name+"!");
        loadPage();
    }else {
    
        var textBoxForLogin = $("<h1 id = 'loginText'>Put in any username to get started!</p><input id = 'login'><button href = 'https://www.khanacademy.org/computer-programming/the-big-idea/4957244293595136'id = 'logi'>Submit</button>")
        .attr("type", "text")
        .attr("value", "???")
        $("#loginTo").append(textBoxForLogin)
    }
    $("#logi").on("click", function(){
        var inputted = document.getElementById("login").value;
        localStorage.setItem("login8853ae32", JSON.stringify({name: inputted,}))
        $("body").hide();
        window.open("https://www.khanacademy.org/computer-programming/the-big-idea/4957244293595136","_blank")
        
        
    })
   
})
</script>

<script>
    function changePage(current, to){
        window.scrollTo({
            top: 0,
        })
    }
</script>
    </body>
</html>