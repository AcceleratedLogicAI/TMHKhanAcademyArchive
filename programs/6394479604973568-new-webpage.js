<!DOCTYPE html>
<html>
    <head>
    <link href="https://fonts.googleapis.com/css?family=Material+Icons|Oswald|EB+Garamond|Bangers|Lato|" rel="stylesheet">
        <meta charset="utf-8">
        <title></title>
            <style>
             header {
                background-color: rgb(250, 164, 5);
                position: -webkit-sticky; 
                position:sticky;
                z-index: 10;
            }
             header nav {
                list-style-type: none;
                margin: 0;
                padding: 0;
                overflow: hidden;
                display:flex;
                justify-content:center;
            }
            
            header nav a {
                display: block;
                color: rgb(255, 255, 255);
                text-align: center;
                padding: 8px 30px 4px 30px;
                text-decoration: none;
                transition: background-color 0.5s linear;
            }
            
            header nav a:hover {
                background-color: rgb(0, 0, 0);
            }
            </style> <!-- Nav Styling -->
            <style>
    * {
        overflow-x:hidden;
    }
    .GeoImg {
        position:absolute;
        margin-top:-240px;
        margin-left:330px;
        border-radius:30px;
    }
    .GeoImg:hover {
        border-radius:50px;
    }
    .background2 {
        background:lightblue;
        position:absolute;
        width:100%;
        height:469px;
        padding-top:10px;
        margin-left:-7px;
        font-family:roboto;
        padding-bottom:10px;
    }
    .background2 h1,p {
        text-align:center;
    }
      button {
        
                background:dodgerblue;
               border:none;
                font-size: 15px;
                font-family: "Montserrat", sans-serif;
                color: white;
                padding: 10px 20px 10px 20px;
                border-radius: 5px;
                width:200px;
                height:40px;
                cursor: pointer;
                box-shadow: 0 4px 4px lightgray;
    }
    #prem-buy {
        background:rgb(224, 224, 224);
        width:250px;
        margin:10px;
        height:200px;
        border-radius:15px;
        
    }
      .big-num {
          font-family:roboto;
          font-size:25px;
      }
      ::-webkit-scrollbar {
        width:15px;
        background:lightgray;
      }
       ::-webkit-scrollbar-thumb {
         background:rgb(79, 79, 79);
      }
        ::-webkit-scrollbar-thumb:hover {
         background:black;
      }
      .header {
        width: 32%;
        text-align: center;
        padding: 0px;
      }
       #header-info {
        position: absolute;
        top: 75%;
        left: 50%;
        transform: translate(-50%, -30%);
        width: 70%;
        background-color: rgba(250, 250, 250, 0.5);
        border-radius: 10px;
        box-shadow: 0px 0px 30px rgba(0, 0, 0, 0.1);
        padding: 3% 0px;
         display:flex;
        
      }
      .Head-Text {
          font-family:mono;
          text-align:center;
          position:absolute;
          margin-top:-380px;
          color:black;
          background:white;
      }
      .features {
                width:100%;
                padding-right:16px;
                padding-bottom:5px;
                background:orange;
                margin-top:-35px;
                margin-left:-8px;
                text-align:center;
                font-family:sans;
                position:absolute;
                padding-bottom:15px;
            }
            #features-custom-1 {
                background:black;
                color:white;
                  position:absolute;
                  margin-top:140px;
            }
            .premium {
                text-align:center;
                  margin-top:350px;
                  color:black;
                  
            }
              #navTool {
    text-align:right;
                padding: 10px 100px;
                background-color:lightgray;
              
            }
#navTool a {
                color:#444;
                text-decoration: none;
                padding: 5px 34px;
                background:ghostWhite;
            }
#navTool a:hover {
                background-color:orange;
            }
            .pricing {
        text-align: center;
        font-size: 3em;
        font-family:arial black;
      }
      .back-white {
          background:white;
      }
    </style> <!-- Page 1 -->
    </head>
    <body>
    <header>
  <nav>
<a class='material-icons' alt="Home" href="javascript:changePage(1);">home</a>
      <a class='material-icons' href="javascript:changePage(2);">book
      </a>
      <a class='material-icons' href="javascript:changePage(3);">leaderboard</a>
      <a class='material-icons' href="javascript:changePage(4);">photo</a>
    <a class='material-icons'>chair</a>
          <a class='material-icons' href="javascript:changePage(5);">map</a>
                <a class='material-icons' href="javascript:changePage(6);">more</a>
  </nav>
</header>
<div class="page">
<div>
<img src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/animals/retriever.png" class="head-img" style="width:111%; height:100%; margin-left:0px;"></div> <!-- Dog-Img [Header] -->
  
    <div class="Head-Text">
    <h1 style="font-family:georgia;">Welcome</h1><p>Explore templates to help you develope the perfect website while using the free lessons to expand your knowledge on Web Development!</p></div>  <!-- Header-Text -->
    <div id="header-info"><br>
<div class="head-info display header">Over<div class="big-num">1+</div>Templates</div>
<div class="head-info display header">Trusted by over<div class="big-num">5</div>Developers</div>
<div class="head-info display header">More than<div class="big-num">5+</div>Lessons</div>
</div> <!-- Header-Info -->
    <div>
<div class="features"><h2>Templates</h2><p>Discover templates for footers, headers, and even full webpages to customize your site and make it look amazing, all for free!</p><a href="javascript:changePage(2);"><button title="NightwavesCoding.com/templates">Templates</button></a></div>
    <div class="features" id="features-custom-1"><h2>Lessons</h2><p>Expand your knowledge on Web Developmet and discover more things to improve your website.</p><a href="javascript:changePage(1);"><button title="NightwavesCoding.com/learn">Lessons</button></a></div>
</div><!-- Features -->

<div class="premium back-white"><h1 style="font-family:georgia;">Discover Premium</h1><p style="font-family:mono;">Bored of the old features? Well your in luck! Get premium to unlock more templates, more lessons, and more tools!</p>
 <div style=" display:flex; margin:10px;">   <div> <div class='pricing-item' id="prem-buy">
          <div class='pricing'>
            $5<span style="font-size: 0.45em; font-family:sans;">/mo</span>
          </div>
          <div style="margin-left:0px;">
            <br>Get acess to all templates and<br>lessons, plus more features!
          </div>
          <br><button title="NightwavesCoding.com/premium">BUY NOW</button></div>
        </div>
        <div> <div class='pricing-item' id="prem-buy">
          <div class='pricing'>
            $55<span style="font-size: 0.45em; font-family:sans;">/yr</span>
          </div>
          <div style="margin-left:0px;">
            <br>Get acess to all templates and<br>lessons, plus more features!
          </div>
          <br><button title="NightwavesCoding.com/premium">BUY NOW</button></div>
        </div><br>
        </div>
</div><!-- Premium -->
<div class="background2">
<h1>Feeling bored?</h1>
<p>Discover a list of things to do outside of screens and your house!</p><br><br>
<li>Go Geocaching</li>
<li>Train and enter a race/event</li>
<li>Write a story/book</li>
<li>Learn A New Sport</li>
<li>Create a Card or Board Game</li>
<li>Have a Game Night</li>
<li>Make a Firepit/Fire and Invite People</li>
<li>Train Your Pet</li>
<li>Make Something...</li><br>
<em>- Nightwaves Coding</em><br><br>
<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Classic_Geocache.jpg/225px-Classic_Geocache.jpg" class="GeoImg" alt="Geocache Ammo Can Box">
<button style="margin-left:30%;" title="NightwavesCoding.com/bored-list">View The Full List</button>
</div><!-- Bored List -->
</div> <!-- Home [1] -->

<script src="https://ajax.googleapis.com/ajax/libs/jquery/2.1.4/jquery.min.js"></script>
<script>
        document.querySelector('.burger').addEventListener('click', function() {
            document.querySelector('.buttons').classList.toggle('buttons-active');
        });
    </script>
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
