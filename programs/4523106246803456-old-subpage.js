<!DOCTYPE html>
<!--
There are easter eggs hidden throughout here...
My subpage! Enjoy!
-->
<html>
    <head>
        <meta charset="utf-8">
        <title>old subpage</title>
         <link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Audiowide&family=Recursive:wght@300&display=swap" rel="stylesheet">
        <script src="https://ajax.googleapis.com/ajax/libs/jquery/2.1.4/jquery.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/animejs@3.0.1/lib/anime.min.js"></script>
       <link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Fira+Sans+Condensed:wght@200" rel="stylesheet">
<link href="https://fonts.googleapis.com/icon?family=Material+Icons"
      rel="stylesheet">
<style> 
    body {
        background-color: rgba(89, 89, 89);
        font-family: "Fira Sans Condensed";
        font-weight: bold;
    }
    
    #usernam {
        text-align: center;
        border: 4px double blue;
        border-bottom-left-radius: 50px;
        border-top-right-radius: 50px;
        background-color: rgba(184, 190, 255,0.5);
        font-size: 50px;
        padding: 10px;
        font-family: "Fira Sans Condensed";
        font-weight: bold;
        text-decoration: none;
        color: black;
        width: 100px;
        padding-left: 70px;
        padding-right: 70px;
        
    }
    a {
        text-decoration: none;
        color: black;
    }
    #heeder {
        text-align: center;
        background-color: rgba(184, 190, 255, 0.2);
        width: 100%;
        
        
    }
    #nav a{
        padding: 5px;
        margin-left: 20px;
        margin-right: 20px;
    }
    #nav a:hover {
        background-color: rgba(184, 190, 255, 0.5);
        cursor: pointer;
    }
    .selected {
        
    }
    .page {
        margin-top: 10px;
        margin-bottom: 10px;
        background-color: rgba(184, 190, 255, 0.4);
    }
    #navBar {
               text-decoration: none; 
               
               font-family: "AudioWide";
               margin: none;
               border: 2px solid black;
               padding-top: 5px;
               background-color: rgb(255, 255, 255);
               position: fixed;
               top: 5px;
               left: -230px;
               height: 30px;
               width: 260px;
               text-align: left;
               text-decoration: none;
                color: black;
               
            }
            .notClickedOnBar, #clickOnBar {
                font-size: 40px;
                position: fixed;
                top: 0px;
                left: 5px;
                cursor: pointer;
            }
            #closeNav {
                position: fixed;
                top: 9px;
                left: 242px;
                cursor: pointer;
            }
            .material-icons {
                position: relative;
                top: 5px;
            }
            #rotating1 {
                position: absolute;
               top: 25px;
               left: 55px;
              
            }
            #rotating2 {
                position: absolute;
                top: 25px;
                left: 475px;
            }
            #navBar a .material-icons {
                padding-left: 10px;
                text-decoration: none;
                color: black;
            }
            #octocat {
                width: 20px;
                position: relative;
                top: 5px;
                padding-left: 12px;
                cursor: pointer;
                text-decoration: none;
                color: black;
            }
            .unlink {
                text-decoration: none;
                color: black;
            }
            #welcome {
                margin: 10px;
                padding: 5px;
                border: 3px double rgba(146, 157, 252, 1);
                box-shadow: 3px 3px 3px 2px rgba(158, 158, 158, 1);
            }
            h1 .material-icons {
                position: relative;
                font-size: 30px;
                background-color: rgba(146, 157, 252, 1);
                border-radius: 50px;
                
                border: 2px solid rgba(146, 157, 252, 1);
            }
            #resume {
                margin-left: 10px;
            }
            #mycanvas {
                margin-right: auto;
                margin-left: auto;
                display: block;
            }
            .project {
              text-decoration: none;
              color: blue;
               
               
            }
            .project td {
                border: 3px ridge rgba(201, 201, 201);
                background-color: rgb(219, 219, 219);
               width: 250px;
               padding: 12px;
              
              
               
               text-align: center;
            }
            .project td:hover {
                border: 3px ridge rgba(201, 201, 201);
                background-color: rgb(166, 166, 166);
               width: 260px;
               text-align: center;
            }
            a .title {
                font-size: 15px;
                text-align: center;
                color: black;
                text-decoration: none;
                
            }
            .project img {
                text-align: center;
                
                
            }
            .project p {
                color: white;
                border-radius: 10px;
                width: 50px;
                text-decoration: none;
                background-color: blue;
                text-align: center;
                margin: 5px;
                display: inline;
                padding: 5px;
            }
            
            #about p {
                padding: 10px;
            }
            .page {
                padding: 5px;
            }
</style>
    </head>
    <body>
<!--Oooh! You found an easter egg! 
|*****************************************|
|AMONG US DASH 2, RELEASING JUNE 10, 2021!|
|*****************************************|
-->
<div id = "heeder">
<a id = "usernam" href = "https://www.khanacademy.org/profile/MorrowMath/projects" target = "blank">
    <div id = "rotating1">🌀</div> Cøder'𝔰 DigƐst ٩11<div id = "rotating2">🌀</div>
    
    </a>

<br>
</div>
<br>
<div class = "page" id = "home">
<br>
    <div id = "welcome"><p>Welcome to 
        Coder's Digest 911 HQ! Here you'll find everything from my projects, a few fun facts, and me just showing off in general! Enjoy!
    </div>
    <div id = "resume">
        <h1><span class = "material-icons">summarize </span> Top Projects</h1>
        
        <div id = "topProjects"></div>
        <h1> <span class = "material-icons">visibility</span> Logo</h1>
        <h1></h1>
        <canvas id="mycanvas"></canvas> 
    </div>
</div>
<div class = "page" id = "projects">
    <h1><span class = "material-icons">summarize</span> Projects</h1>
    <div id = "allProjects"></div>
</div>
<div class = "page" id = "about">
    <h1><span class = "material-icons">person</span> About</h1>
    <p>Q: What coding skills do you have?<br>A: I currently know HTML, CSS, jQuery, and I'm learning Bootstrap, Java, and C#, and I hope to learn Angular/React/Vue (not sure yet which one I'll choose!)<br><br>Q: Who are you, and where do you live? My name is {REDACTED} and I live in {REDACTED}. I'm {REDACTED} years old my phone number is &lt;error type = "redaction-failure"> (661) 797-1282 &lt;/error> Y'all give me a call!<br><br>Q: Why did you learn to code?<br>A: At the beginning of quarintine, I was wandering around the KA servers and I discovered coding, and I went through all of their courses in like a month. (took a lot of time to do it!)<br><br>Q:What's your favorite project? <br>A: Hard question, self. I would say my favorite project is <a href = "https://www.khanacademy.org/computer-programming/smash-kas-dungeon-crawler/5424750605582336" target = "_blank">SMASH!</a>Doesn't show all of my skills, but it was super fun to make.<br><br>DID YOU KNOW? My favorite kind of pizza is pesto-pineapple-sausage-pepporoni. (I can have my own opinions, right?<br>DID YOU KNOW? I play piano.<br>DID YOU KNOW? I have my own bass chanel on Youtube (no link... find it!)<br>DID YOU KNOW? Yes.</p>
</div>
<div class = "page" id = "sub">
    <h1><span class = "material-icons">mail</span> Sub</h1>
    <p>Put a "." in the sub thread in the Tips and Thanks. That way, nobody can see your comment, and you get a notification every time I post a project!<br>NOBODY GETS TO POST ANYTHING IN THAT THREAD BUT A .!!! It really annoys me when people comment inside of it. If you need to reach me or have a comment about my newest project, put it in the Tips and Thanks of that project, not in this thread.</p>
</div>



    <div id = "navBar"><div id="closeNav">
     </div>
     <br>
     <a href = 'javascript: changePage("home")'>
         <span class = "material-icons">home</span> Home
     </a>
     <br>
     <a href = "javascript: changePage('projects')">
         <span class = "material-icons">article</span> Projects
     </a>
     <br>
     <a href = "javascript: changePage('about')">
         <span class = "material-icons">person</span> About
     </a>
     <br>
     <a href = "javascript: changePage('sub')">
         <span class = "material-icons">mail</span> Sub
     </a>
     
     <br>
     <a class = "unlink" href = "https://github.com/Coders-Digest911" target = "_blank">
        <img id = "octocat" src = "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Octicons-mark-github.svg/2048px-Octicons-mark-github.svg.png">  Github
     </a>
     <span   class = "notClickedOnBar">≡</span>
         
     </div>
     
     
     
     
  <script>
    
    $(".notClickedOnBar").on("click", function(){
        
        $("#navBar").animate({left: "0px",height: "180px"}, function(){
            
            $("#closeNav").text("X")
            $(".notClickedOnBar").html("")
        })
    })
    $("#closeNav").on("click", function(){
        $("#closeNav").text("")
       
        $("#navBar").animate({left: "-230px", height: "30px", width: "260px"}, 400, function(){
             $(".notClickedOnBar").html("<span   class = 'notClickedOnBar'>≡</span>")
        })
    })
var pages = ["home", "projects", "about", "sub"];
    function changePage(page){
        for(var i = 0; i < pages.length; i++){
        $("#"+pages[i]).hide();
    }
        $("#"+ page).fadeIn(1500)
    }
    for(var i = 0; i < pages.length; i++){
        $("#"+pages[i]).hide();
    }
    $("#home").fadeIn();
</script>
  <script>
     anime({
    targets: "#rotating1",
    
        rotate: "2turn",
        scale: 0.5,
        duration: 2000,
        direction: "alternate",
        loop: true,
        easing: "easeInOutSine",
        
    
})
anime({
    targets: "#rotating2",
      rotate: "-2turn",
      scale: 0.5,
        duration: 2000,
        direction: "alternate",
        loop: true,
        easing: "easeInOutSine"
})

  </script>
  <script>
  var kaid = "kaid_39139942234684826012211";
  var projects = [];
  var current;
  var project; 
      $.getJSON("https://www.khanacademy.org/api/internal/user/scratchpads?kaid=" + kaid + "&limit=100&callback=?", function(data){
          
          
          for(var i = 0; i < data.scratchpads.length; i++){
              current = data.scratchpads[i];
              projects.push({})
              projects[i].id = current.url.substr(current.url.length-16, 16)
              projects[i].url = current.url;
              projects[i].title = current.translatedTitle;
              projects[i].thumb = "https://www.khanacademy.org"+ current.thumb;
              projects[i].spins = current.spinoffCount;
              projects[i].votes = current.sumVotesIncremented;
          }
          //alert(projects[0].id)
          for(var c = 0; c <1; c++){
          project = $("<div class = 'project'>")
          project.html("<table><tbody><tr><td><a target = '_blank'href = '"+ projects[c].url+"' class = 'project'><div> <img src = '"+projects[c].thumb+"'class = 'thumb'><h5 class = 'title'>"+projects[c].title+"</h5><p>Votes: "+projects[c].votes+"</p><p>Spin Offs: "+ projects[c].spins+ "</p></div></a></td><td><a target = '_blank'href = '"+ projects[c+1].url+"' class = 'project'><div> <img src = '"+projects[c+1].thumb+"'class = 'thumb'><h5 class = 'title'>"+projects[c+1].title+"</h5><p>Votes: "+projects[c+1].votes+"</p><p>Spin Offs: "+ projects[c+1].spins+ "</p></div></a></tr></tbody></table>")
          $("#topProjects").append(project)
          }
           for(var c = 0; c <20; c+=2){
          project = $("<div class = 'project'>")
          project.html("<table><tbody><tr><td><a target = '_blank'href = '"+ projects[c].url+"' class = 'project'><div> <img src = '"+projects[c].thumb+"'class = 'thumb' width = '200'><h5 class = 'title'>"+projects[c].title+"</h5><p>Votes: "+projects[c].votes+"</p><p>Spin Offs: "+ projects[c].spins+ "</p></div></a></td><td><a target = '_blank'href = '"+ projects[c+1].url+"' class = 'project'><div> <img src = '"+projects[c+1].thumb+"'class = 'thumb' width = '200'><h5 class = 'title'>"+projects[c+1].title+"</h5><p>Votes: "+projects[c+1].votes+"</p><p>Spin Offs: "+ projects[c+1].spins+ "</p></div></a></tr></tbody></table>")
          $("#allProjects").append(project)
          
      }
          //alert(data.scratchpads[0].key)
      })
      //alert("a")
      
      
      
     
  </script>
  <script src="https://cdn.jsdelivr.net/npm/p5@1.3.1/lib/p5.js"></script>
 
 <script>
    var sketchProc = function(processingInstance) {
     with (processingInstance) {
        size(400, 400); 
        frameRate(30);
        
        // ProgramCodeGoesHere
       noStroke();
var b = get();
var c = createGraphics(width, height, OPENGL);
var l = 0;
var y = 0;
var whar = 300;
var vari = -1.4;
var pix = [
    "",
    "",
    "",
     "",
    "",
    "",
     "",
    "",
   

    "---||---||--|||---||--||-|---",
    "-||||-|-||-|-||-||||-|-|-|-",
    "-||||-|-||-|-||---||---|||---",
    "-||||-|-||-|-||-||||-|-|||||-",
    "---||---||--|||---||-||-||---",
    "",
    "",
    "--|||---|||--||---||---|||---",
    "-|-|||-|||-||||-||||-||||||-|",
    "-|-|||-|||-|-||---||---||||-|",
    "-|-|||-|||-|-||-||||||-||||-|",
    "--|||---||---||---||---||||-|",
    "",
    "",
    "||||||||---||--|||--",
    "||||||||-|-|||-||||-",
    "||||||||---|||-||||-",
    "||||||||||-|||-||||-",
    "||||||||||-||---||---",
];
c.lights();
var back = 0;
var coolio = 0;
draw = function() {
   // println(this.__frameRate.toFixed(1));
    background(0,0, 0, 0)
    c.pushMatrix();
    c.stroke(back);
  c.background(0, 0, 0, 0);
c.camera(0, 0, 0, 0, 0, 1, 0, 1, 0); 
//c.stroke(0, 0, 0);
  c.background(0, 0, 0, 0);
c.fill(255, 0, 0);
c.scale(0.56);
c.translate(2, 0, whar);
c.rotateX(vari);
c.rotateY(l-1.5555555555555555555555555555555555555555555555555555555555555555555555555555555555555555555555555555);
c.rotateZ(y);
c.fill(224, 188, 188);
//c.pushMatrix()
if(coolio <18){
whar-=9.5;
vari+=0.075;
}
if(coolio< 100){
coolio++;
}else{
    coolio+=0.01;
}
if(coolio > 38 && coolio < 58){
    l+=0.33;
}
if(coolio > 100){
   l+=0.05;
}


for(var i =0; i < pix.length; i++){
    for(var j =0; j < pix[i].length;j++){
  //  println("cool");
    switch(pix[i][j]){
        case "-":
            c.pushMatrix();
            c.fill(156, 221, 237);
            c.translate(0, (i*4)-65, (j*4)-56);
            c.box(4, 4, 4);
            c.popMatrix();
        break;
        case "|":
            
        break;
    }
    }
}
image(c, 0, 0, width, height);

};
    }};

    // Get the canvas that Processing-js will use
    var canvas = document.getElementById("mycanvas"); 
    // Pass the function sketchProc (defined in myCode.js) to Processing's constructor.
    var processingInstance = new Processing(canvas, sketchProc); 
 </script>
    </body>
</html>
