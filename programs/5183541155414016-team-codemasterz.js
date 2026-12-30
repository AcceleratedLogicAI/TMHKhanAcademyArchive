<!DOCTYPE html>
<html>

    <head>
        <meta charset="utf-8">
        <title>Team CodeMasterZ</title>
  
<link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Montserrat|Righteous|Lato|Open+Sans">  
          
          <style>*{overflow-x:hidden;}</style>
          
        <style>
       
            html, body {
                font-family: "Open Sans", sans-serif;
            }
            h2, h1 {
                text-decoration:underline;
            }
            div h1,h2,h3,h4,h5,h6 {
                font-family: "Lato", sans-serif;
            }
            a {
                text-decoration: none;
                color: cornflowerblue;
                cursor: pointer;
            }
            a:hover {
                text-decoration: underline;
            }
            button {
                background:dodgerblue;
               border:none;
                font-size: 17.5px;
                font-family: "Montserrat", sans-serif;
                color: white;
                padding: 10px 20px 10px 20px;
                border-radius: 5px;
                width:200px;
                cursor: pointer;
                box-shadow: 0 5px 5px lightgray;
                margin-left:170px;
            }
            
            button:active {
                transform: translateY(3px);
                box-shadow: 0 2px 5px lightgrey;
            }
            
        </style> <!-- Main Fonts & Styling -->
  
        <style>
            header h1 {
                float: left;
                margin-right: 20px;
                
                margin-top: 5px;
            }
            header {
               margin-left:-8px;
                margin-top: -7px;
                padding: 50px 10px;   
            }
            header img {
               margin-top:-310px;
               margin-left:-10px;
             width:600px;

                z-index:9;
            }
            #ImgHead {
                 margin-top:-310px;
               margin-left:-10px;
             width:600px;
height:400px;
                z-index:9;
            }
            #Title {
                color:black;
                font-family:roboto;
                text-decoration:underline;
                font-size:64px;
                position:absolute;
                text-shadow:white 2px 2px 9px;
                z-index:10;
            }
                      div {
background:white;
margin-top:35px;
z-index:11;
            }
            summary {
                font-size:30px;
            }
            #navTool {
    text-align:right;
                padding: 10px 100px;
                margin-top:40px;
                
                background-color:lightgray;
              
            }
#navTool a {
                color:#444;
                text-decoration: none;
                padding: 5px 10px;
                background:white;
            }
#navTool a:hover {
                background-color:gray;
            }
        </style> <!-- Nav Styling -->
        
    </head> <!-- Title + Meta + Styling -->
    
    <body>
    
<header>
   
           <h1 id="Title"><b>Team CodeMasterZ</b></h1> <img id="ImgHead" src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/animals/retriever.png"  style="position:absolute; z-index:9.9;">
           
            <a href="javascript:changePage(6);"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Windows_Settings_app_icon.png/64px-Windows_Settings_app_icon.png" style="position:fixed; width:40px; top:310px; left:565px; z-index:15;"></a>
            
              <div id = "navTool" style="margin-top:90px; width:380px;">

            <a href="javascript:changePage(1);">Home</a>
            <a href="javascript:changePage(2);">About</a>
            <a href="javascript:changePage(3);">News</a>
            <a href="javascript:changePage(4);">Members</a>
            <a href="javascript:changePage(5);">Projects</a>
        </div><!-- Nav -->
        </header> <!-- Head -->

<div class="page">
<h1>Home</h1>
<p>Welcome to Team CodeMasterZ homepage! Please consider joining the team if you haven't allready! If you are a current member, make shure to check the 'Members' page! It will include the latest projects and TODO list, as well as Members News. Their is also a Visitor News section, along with a Team Blog!</p>
<br>
</div> <!-- Home -->
<div class="page">
    <h1>About</h1>
    <p>Team CodeMasterZ was founded in March of 2020. It started out with four members who 2 where eventually banned, and the others left KA. I re-created the team in late 2020, and have rebuilt it once due to member inactivity.</p>
</div> <!-- About -->
<div class="page">
    <h1>News</h1>
    <p>As of December 30th, there is no current news. Thank You!</p>
</div> <!-- News -->
<div class="page">
    <h1>Members</h1>
    <p>The Members page is still being worked on.</p>
</div> <!-- Members Page -->
<div class="page">
    <h1>Projects</h1>
    <p>This page is still being worked on!</p>
</div> <!-- Projects -->
<div class="page">
    <h1>Settings</h1>
    <p>The Dark Mode feature will change the webpage from lighter colors to darker colors. Reccomended at night!</p>
    <button>Dark Mode</button>
    <p>If you would like to change the language from English to Spanish do so here!</p>
    <button>Language</button>
</div> <!-- Settings -->
        
<script>
          
            var page = document.getElementsByClassName('page');
            function changePage(index) {
                for ( var i = 0; i < page.length; i++ ) {
                    page[i].style.display = 'none';
                }
                
                page[index-1].style.display = 'block';
                window.scroll(0, 0);
            }
            
            
            changePage(1);
        </script><!-- Javascript -->
        
    </body>
    
</html>