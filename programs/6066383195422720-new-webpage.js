<!DOCTYPE html>
<html>
<!--Credit to Quinn Hardbrook for the timeSince function, and Gray Wolf for the getNiceDate function, and anything to do with that function.

I got the tooltip CSS from W3Schools. Very helpful site for HTML, you should check it out!

Credit to Bertha for the changePage function, which I added a few lines of code to, so I could add that "current" effect. 
-->
             <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">
                    <link href="https://fonts.googleapis.com/css2?family=Montserrat&display=swap" rel="stylesheet">
<head>
<style> 
.tooltip {
  position: relative;
  display: inline-block;

}
.page{
    animation:animate 1s;
    margin:20px;
}
@keyframes animate{
    from{
        margin-left:-1026px;
    }
}
.tooltip .tooltiptext {
  visibility: hidden;
  width: 215px;
  background-color: #555;
  color: #fff;
  text-align: center;
  padding: 5px 0;
  border-radius: 6px;

  position: absolute;
  z-index: 1;
  bottom: 97%;
  left: -19%;
  margin-left: -60px;

  opacity: 0;
  transition: opacity 0.3s;
}


.tooltip .tooltiptext::after {
  content: "";
  position: absolute;
  top: 100%;
  left: 50%;
  margin-left: -5px;
  border-width: 5px;
  border-style: solid;
  border-color: #555 transparent transparent transparent;
}


.tooltip:hover .tooltiptext {
  visibility: visible;
  opacity: 1;
}
body{
    background:gray;
    margin-top:92px;
    font-family:"Montserrat";
    text-align:center;
    color:white;
    
}
a{
    text-decoration:none;
    color:lightgreen;
}

#navbar {
    
  z-index:1000;
  overflow: hidden;
  position:fixed;
  width:102.7%;
  left:0;
  top:0;
  background:white;
}

#navbar a {
    transition:0.5s;
  float: left;
  display: block;
  color: gray;
  text-align: center;
  padding: 14px 16px;
  text-decoration: none;
  font-size: 10px;
  border-radius:10px 9px 0px 0px;
}

#navbar a:hover {
  background-color: #ddd;
  color: black;
}

#navbar a.active {
  background-color: gray;
  color: white;
}

</style>
</head>
<body>

<br>
<div id="navbar">
  <a  href="javascript:changePage(1);" class = "link">General</a>
  <a href="javascript:changePage(2);" class = "link">Programs</a>
  <a href="javascript:changePage(3);" class = "link">Discussion</a>
  <a href="javascript:changePage(4);" class = "link">Badges</a>
  <a href="javascript:changePage(5);" class = "link">Other</a>
  
</div>
<div id = "info" class = "page">

</div>
<div id = "programs" class = "page"></div>
<div id = "discussion" class = "page"></div>
<div id = "badges" class = "page"></div> 
<div class = "page"><br><br>
<h2>Other</h2>
    If you would like the link to my subpage, here it is: <a href = "https://www.khanacademy.org/computer-programming/sub-to-cool-coding/5212473868632064" class = "tooltip">My Subpage
        <div class = "tooltiptext">What are you waiting for? Click on the link, and sub already!</div>
    </a>. What else should I add to this page? I'd prefer to add more stuff relating to me which uses API. 
</div>
</body>
    <script src = 'https://ajax.googleapis.com/ajax/libs/jquery/2.1.4/jquery.min.js'> </script>
    <script>
        var page = document.getElementsByClassName('page')
        var link = document.getElementsByClassName('link')
        function changePage(pageNum) {
            for(var i = 0; i < page.length; i++) {
                page[i].style.display = 'none'
            }
            page[pageNum-1].style.display = 'block'
            window.scroll(0, 0)
            for(var i = 0; i<link.length; i++){
                link[i].classList.remove("active");
            }
            link[pageNum-1].classList.add("active")
        }
        changePage(1);
      function timeSince(dateupdated) {
                var timeupdated = {
                    v : dateupdated,
                    year : dateupdated.slice(0, 4),
                    month : dateupdated.slice(5, 7),
                    day : dateupdated.slice(8, 10),
                    hour : dateupdated.slice(11, 13),
                    min : dateupdated.slice(14, 16),
                    sec : dateupdated.slice(17, 19),
                };
                
                
                var dateNow = new Date().toUTCString();
                var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                
                var timeNow = {
                    v : dateNow,
                    year : dateNow.slice(12, 16),
                    month : months.indexOf(dateNow.slice(8, 11)) < 10 ? "0" + (months.indexOf(dateNow.slice(8, 11)) + 1) : String(months.indexOf(dateNow.slice(8, 11)) + 1),
                    day : dateNow.slice(5, 7),
                    hour : dateNow.slice(17, 19),
                    min : dateNow.slice(20, 22),
                    sec : dateNow.slice(23, 25)
                };
                    
                    
                var timeSince = {
                    year : timeNow.year - timeupdated.year,
                    month : timeNow.month - timeupdated.month,
                    day : timeNow.day - timeupdated.day,
                    hour : timeNow.hour - timeupdated.hour,
                    min : timeNow.min - timeupdated.min,
                    sec : timeNow.sec - timeupdated.sec,
                };
                
                
                if(timeSince.month < 0) {
                    timeSince.year --;
                    timeSince.month += 12;
                }
                if(timeSince.day < 0) {
                    timeSince.month--;
                    timeSince.day += 30;
                }
                if(timeSince.hour < 0) {
                    timeSince.day--;
                    timeSince.hour += 24;
                }
                if(timeSince.min < 0) {
                    timeSince.hour--;
                    timeSince.min += 60;
                }
                if(timeSince.sec < 0) {
                    timeSince.min--;
                    timeSince.sec += 60;
                }
                
                
                var timeSinceupdated;
                
                
                if(timeSince.year > 0) {
                    timeSinceupdated = timeSince.year + (timeSince.year === 1 ? " year ago" : " years ago");
                } else {
                    if(timeSince.month > 0) {
                        timeSinceupdated = timeSince.month + (timeSince.month === 1 ? " month ago" : " months ago");
                    } else {
                        if(timeSince.day > 0) {
                            timeSinceupdated = timeSince.day + (timeSince.day === 1 ? " day ago" : " days ago");
                        } else {
                            if(timeSince.hour > 0) {
                                timeSinceupdated = timeSince.hour + (timeSince.hour === 1 ? " hour ago" : " hours ago");
                            } else {
                                if(timeSince.min > 0) {
                                    timeSinceupdated = timeSince.min + (timeSince.min === 1 ? " minute ago" : " minutes ago");
                                } else {
                                    timeSinceupdated = "A few seconds ago";
                                }
                            }
                        }
                    }
                }
                
                return timeSinceupdated;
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
            
        var el = $("#info");
         $.getJSON('https://www.khanacademy.org/api/internal/user/profile?kaid=kaid_368807217514435885544200&format=pretty&callback=?', function(data) {
     var changeAvatar;
     if(data.hasChangedAvatar){
         changeAvatar = "Yes";
     }
     else{
         changeAvatar = "No"; 
     }

   el.html("<br><br><h2>General info:</h2><span class = 'tooltip'><img src = '"+ data.avatar.thumbnailSrc +"' width = '70'><div class = 'tooltiptext'>My avatar, " + data.avatar.translatedDisplayName + "</div></span><br> Nickname: "+data.nickname+"<br>Username: " + data.username+  "<br>Bio: "+data.bio+"<br>Avatar name: " + data.avatar.translatedDisplayName + "<br>Kaid: "+data.kaid + "<br>Has changed avatar: "+changeAvatar+"<br><h2>Now, for some info not retrived by API.</h2>I like to solve rubik's cubes, type, code, and play video games. I had one time typed 90 words per minute for over 7 seconds! I can also play guitar. ");
   var m1 = data.publicBadges[0];
    var m2 = data.publicBadges[1];
     var m3 = data.publicBadges[2];
 var m4 = data.publicBadges[3];
      var m5= data.publicBadges[4];
             $("#badges").html("<br><br><br><br><h2>My badges</h2><p>Hover over the image of the badges for a description!</p><div class = 'tooltip'><p class = 'tooltiptext'>" + m1.translatedSafeExtendedDescription +"</p><img src = '" + m1.icons.email+ "'></div><div class = 'tooltip'><p class = 'tooltiptext'>" + m2.translatedSafeExtendedDescription +"</p><img src = '" + m2.icons.email+ "'></div><div class = 'tooltip'><p class = 'tooltiptext'>" + m3.translatedSafeExtendedDescription +"</p><img src = '" + m3.icons.email+ "'></div><div class = 'tooltip'><p class = 'tooltiptext'>" + m4.translatedSafeExtendedDescription +"</p><img src = '" + m4.icons.email+ "'></div><div class = 'tooltip'><p class = 'tooltiptext'>" + m5.translatedSafeExtendedDescription +"</p><img src = '" + m5.icons.email+ "'></div>")
         });
         var el2=$("#programs");
         $.getJSON("https://www.khanacademy.org/api/internal/user/scratchpads?username=KryptoniteCoder&format=pretty&callback=?",function(data){
var main = data.scratchpads[0];
var main2 = data.scratchpads[1];
var main3 = data.scratchpads[2];
            el2.html(
                "<h2>Programs</h2>My most voted-up program:<br> <img src = '"+main.url+"/latest.png'><br>It has "+main.sumVotesIncremented+" votes.<br>It also has "+main.spinoffCount+" spin-offs.<br> It is called "+main.title+ " .<br> If you would like to see it, go here : <a href = '"+main.url+"'>Click me to go to the project!</a><br>It was updated "+timeSince(main.created)+" , or on "+getNiceDate(main.created)+".<br> <br>My second-most voted-up program:<br> <img src = '"+main2.url+"/latest.png'><br>It has "+main2.sumVotesIncremented+" votes.<br>It also has "+main2.spinoffCount+" spin-offs.<br> It is called "+main2.title+ " .<br> If you would like to see it, go here : <a href = '"+main2.url+"'>Click me to go to the project!</a><br>It was updated "+timeSince(main2.created)+" , or on "+getNiceDate(main2.created)+".<br> <br>My third-most voted-up program:<br> <img src = '"+main3.url+"/latest.png'><br>It has "+main3.sumVotesIncremented+" votes.<br>It also has "+main3.spinoffCount+" spin-offs.<br> It is called "+main3.title+ " .<br> If you would like to see it, go here : <a href = '"+main3.url+"'>Click me to go to the project!</a><br>It was updated "+timeSince(main3.created)+" , or on "+getNiceDate(main3.created)+"."
            
            );
             

         });
         $.getJSON("https://www.khanacademy.org/api/internal/user/discussion/statistics?username=KryptoniteCoder&callback=?", function(data){
             $('#discussion').html("<h2>Discussion stats</h2>Votes: "+data.votes+"<br>Comments: "+data.comments+"<br>Questions: "+data.questions+"<br>Replies: "+data.replies)
         })
    </script>
</html>
