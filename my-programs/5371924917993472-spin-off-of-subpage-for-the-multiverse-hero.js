<!DOCTYPE html>
<!--For the transforming navbutton, I used this:
https://www.khanacademy.org/computer-programming/cool-transforming-navbutton-with-curtain-menu-to-go-along-with-it/6455856632643584. 

Yes, the CSS could be more effecient, it's just when I tried making the navbutton from scratch, it didn't work, I still have some bits of CSS leftover from that. 

TMH, if you're out there, tell me how I could improve this. Also, no need to add a credit in the comments as long as you keep the footer as is.

I also got the up icon from Gray Wolf. Not the onclick stuff, but the SVG. I also got the getNiceDate function from him. 

Credit to Bertha for the changePage function

Thank you to pamela for 
https://www.khanacademy.org/computer-programming/processingjs-inside-webpages-template/5157014494511104
-->
<html>
<head>
        <link href="https://fonts.googleapis.com/css2?family=Kufam&family=Raleway&display=swap" rel="stylesheet">
	<meta charset="utf-8">
	<title>Spin-off of "Subpage for The Multiverse Hero! "</title>

	<style>
	body{
	    	    font-family:sans-serif;
	    scroll-behaviour:smooth;
	}
	.page{
	    animation:animate 1.5s;
	}
	@keyframes animate{
	    0%{
	        margin-left:-1296px;
	    }
	}
header{
    background:url("https://upload.wikimedia.org/wikipedia/commons/7/27/Newspaper.jpg");
    width:100%;
    height:134px;
    position:absolute;
    left:0;
    top:0;
    color:white;
    font-weight:bold;
    align-items:center;
    text-align:center;
    display:flex;
    font-size:2em;
}
header span{
    margin-left:39px;
}
.nav-holder{
    background:darkblue;
    width:100%;
    height:39px;
    position:absolute;
    top:133px;
    left:0;
}

#opener{
    margin-left:-5px;
    margin-top:3px;
}
.circle{
    cursor:pointer;
    width:100px;
    height:100px;
    position:relative;
    transform:scale(0.3) translate(-48px,-51px);
    transition:0.5s;
    z-index:2;
    top:-19px;
}

.line{
  position:absolute;
  height:12px;
  width:100%;
  background:white;
  transition:all cubic-bezier(0.26, 0.1,0.27,1.55) 0.35s;
  

}
.top{
    top:18%;
}
.middle{
    top:48%;
}
.bottom{
    top:78%;
}
.icon.close .top{
transform:rotate(45deg) ;
top:48%;
}
.icon.close .middle, .icon.close .bottom{
transform:rotate(-45deg);
top:48%;
}
.nav{
    z-index:1000;
    position:fixed;
    top:172px;
    margin-left:-7px;
    background:#006666;
    width:99.6%;
    height:0px;
    overflow:hidden;
    transition:0.35s;
    
}
.nav a{
    
text-decoration:none;
color:white;
width:100%;
font-family:raleway;
margin-left:10px;
}
.nav.fullwidth{
    height:115px;
}
footer{
    position:fixed;
    bottom:-18px;
    left:-1px;
    border:1px solid gray;
    width:99.5%;
    height:50px;
    padding:10px;
    background:white;
}
footer span{
    position:absolute;
    top:19px;
    left:100px;
}
.page{
    position:absolute;
    top:195px;
}


	</style>

</head>

<body>
	<!--This draws the canvas on the webpage -->
    <canvas id="mycanvas"></canvas> 
  </body>
 
  <!-- Include the processing.js library -->
  <!-- See https://khanacademy.zendesk.com/hc/en-us/articles/202260404-What-parts-of-ProcessingJS-does-Khan-Academy-support- for differences -->
  <script src="https://cdn.jsdelivr.net/processing.js/1.4.8/processing.min.js"></script> 
  <script>
  var programCode = function(processingInstance) {
    with (processingInstance) {
      size(600, 148); 
      frameRate(30);
        
      // Paste code from Khan Academy here:
      
textSize(20);
var w = 100;
var x = 200;
var y = 200;
var z = 200;
fill(255, 0, 0);
text("Studios", 250,300);
draw = function() {
    fill(0, 0, 255);
    noStroke( );
    rect(132, x, 59, 20);
    rect(263,y, 59, 20);
    rect(220, z, 20, 20);
    rect(w, 0, 20, 20);
    w = w + 1;
    x = x - 1;
    y = y - 1;
    z = z - 1;
    
};

    }};

  // Get the canvas that ProcessingJS will use
  var canvas = document.getElementById("mycanvas"); 
  // Pass the function to ProcessingJS constructor
  var processingInstance = new Processing(canvas, programCode); 
  </script>
<header>
    <span>The Magnificent Animators of Khan</span>
</header>
<div class = "nav-holder">
<div id = "opener">
    <div class = "circle icon" onclick = "toggleNav();">
        <span class = "line top"></span>
        <span class = "line middle"></span>
        <span class = "line bottom"></span>
    </div>
</div>
</div>
<div class = "nav">

<a href = "javascript:changePage(1)" onclick = "toggleNav();">HOME</a><br>
<a href = "javascript:changePage(2)" onclick = "toggleNav();">ABOUT</a><br>
<a href = "javascript:changePage(3)" onclick = "toggleNav();">JOIN</a><br>
<a href = "javascript:changePage(4)" onclick = "toggleNav();">HOW</a><br>
<a href = "javascript:changePage(5)" onclick = "toggleNav();">Programs</a><br>

</div>
<div class = "page">
Welcome the MAoK(Magnificent Animators of Khan)
</div>
<div class = "page">
We make movies and shows.
</div>
<div class = "page">
I make programs every so often and I don't want you to miss them.
</div>
<div class = "page">
Just post a period in the sub thread in the tips and thanks.
</div>
<div class = "page">
Here's a list of our programs:
<a href="https://www.khanacademy.org/computer-programming/the-zombie-survivor-2-game/4773294661648384"><img src="https://www.khanacademy.org/computer-programming/the-zombie-survivor-2-game/4773294661648384/latest.png" alt="The Zombie Survivor 2"></a>
<a href="https://www.khanacademy.org/computer-programming/battlebots-arena-v11/6279643262304256"><img src="https://www.khanacademy.org/computer-programming/battlebots-arena-v11/6279643262304256/latest.png" alt="Battlebots Arena v1.1"></a>
<a href="https://www.khanacademy.org/computer-programming/avatar-sniper-sht/4637435243741184"><img src="https://www.khanacademy.org/computer-programming/avatar-sniper-sht/4637435243741184/latest.png" alt="Avatar Sniper Shot"></a>
<a href="https://www.khanacademy.org/computer-programming/mine-11-game/4649764289200128"><img src="https://www.khanacademy.org/computer-programming/mine-11-game/4649764289200128/latest.png" alt="Avatar Sniper Shot"></a>


</div>

<div class = "page" id = "something"></div>
<footer>
      <svg width="2em" height="2em" viewBox="0 0 16 16" class="bi bi-arrow-up-circle" fill="black" xmlns="http://www.w3.org/2000/svg" onclick = "window.scroll(0,0);">
                    <path fill-rule="evenodd" d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                    <path fill-rule="evenodd" d="M4.646 8.354a.5.5 0 0 0 .708 0L8 5.707l2.646 2.647a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 0 0 0 .708z"/>
                    <path fill-rule="evenodd" d="M8 11.5a.5.5 0 0 0 .5-.5V6a.5.5 0 0 0-1 0v5a.5.5 0 0 0 .5.5z"/>
                </svg>
                <span>
                &copy; The Multiverse Hero, this page was created by <a href = "https://www.khanacademy.org/computer-programming/sub-to-cool-coding/5212473868632064">Cool Coding</a>.
                </span>
</footer>

<script src = 'https://ajax.googleapis.com/ajax/libs/jquery/2.1.4/jquery.min.js'> </script>
<script>
        function toggleNav(){
         $(".icon").toggleClass('close')
             $(".nav").toggleClass("fullwidth")
     

    }
     function getPrettyDate(dt) {
                var arr = dt.split('-');
                var y = arr[0];
                var m = arr[1];
                var d = arr[2].substring(0, 2);
                
                var month = "";
                
                switch(m) {
                    case "01":
                        month = "Jan";
                        break;
                    case "02":
                        month = "Feb";
                        break;
                    case "03":
                        month = "Mar";
                        break;
                    case "04":
                        month = "Apr";
                        break;
                    case "05":
                        month = "May";
                        break;
                    case "06":
                        month = "Jun";
                        break;
                    case "07":
                        month = "Jul";
                        break;
                    case "08":
                        month = "Aug";
                        break;
                    case "09":
                        month = "Sep";
                        break;
                    case "10":
                        month = "Oct";
                        break;
                    case "11":
                        month = "Nov";
                        break;
                    case "12":
                        month = "Dec";
                        break;
                }
                
                return d + " " + month + " " + y;
            }
    	    //get formatted month
            function getMonth(m) {
                switch(m) {
                    case "01":
                        return "January";
                    case "02":
                        return "February";
                    case "03":
                        return "March";
                    case "04":
                        return "April";
                    case "05":
                        return "May";
                    case "06":
                        return "June";
                    case "07":
                        return "July";
                    case "08":
                        return "August";
                    case "09":
                        return "September";
                    case "10":
                        return "October";
                    case "11":
                        return "November"
                    case "12":
                        return "December";
                }
            }
    	    //get formatted date
            function getNiceDate(date) {
                var d = new Date(date);
                
                var year = d.getFullYear();
                var day = ("0" + d.getDate()).slice(-2);
                var month = ("0" + (d.getMonth() + 1)).slice(-2);
                month = getMonth(month);
    
                return day + " " + month + ", " + year;
            }
    	    
    var results = $("#something")
     $.getJSON('https://www.khanacademy.org/api/internal/user/profile?username=MohidMirza5&format=pretty&callback=?', function(data) {
results.html("<h2>My showcase</h2><img src = '" + data.publicBadges[0].icons.email + "'><img src = '" + data.publicBadges[1].icons.email + "'><img src = '" + data.publicBadges[2].icons.email + "'><img src = '" + data.publicBadges[3].icons.email + "'><img src = '" + data.publicBadges[4].icons.email + "'><br> <h2>General info about me</h2><img src = '" +data.avatar.thumbnailSrc+"' width = '70' height = '70'><br>Joined: " + getNiceDate(data.dateJoined) + "<br>Avatar: " + data.avatar.displayName +"<br><br><br><br>")
    });
</script>
<script>
            var page = document.getElementsByClassName('page')
        function changePage(pageNum) {
            for(var i = 0; i < page.length; i++) {
                page[i].style.display = 'none'
            }
            page[pageNum-1].style.display = 'block'
            window.scroll(0, 0)
        }
        changePage(1);
</script>
<script src="https://cdn.jsdelivr.net/processing.js/1.4.8/processing.min.js"></script> 
 
</html>
