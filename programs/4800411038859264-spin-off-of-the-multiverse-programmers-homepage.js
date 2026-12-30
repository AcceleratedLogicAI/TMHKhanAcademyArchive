<!DOCTYPE html>

<!--
Started 7:55 Aug 10-->
<!--tons of credit to alan for a lot of the style code-->
    

    <head>
        <meta charset="utf-8">
        <title>Spin-off of "The Multiverse Programmers homepage"</title>
    </head>

<h1>The Multiverse Heroes</h1>

<html>
    <head>
        <meta charset="utf-8">
        <title>The Multiverse Heroes</title>
    </head>
    <body>
<div id = "navTool">

            <a href = "javascript:changePage(1);">Home</a>
            <a href = "javascript:changePage(2);">Join</a>
            <a href = "javascript:changePage(3);">About</a>
            <a href="javascript:changePage(4);">Members</a>
            
        </div><!-- Nav -->
<script>
          
            var page = document.getElementsByClassName('page');https://www.khanacademy.org/computer-programming/the-multiverse-heroes-homepage/5032396650921984?qa_expand_key=ag5zfmtoYW4tYWNhZGVteXJBCxIIVXNlckRhdGEiHmthaWRfMTA5MzQ3NDA1OTA2Nzk4NDM2NTM4NDY3NAwLEghGZWVkYmFjaxiAgP2V8LahCww
            function changePage(index) {
                for ( var i = 0; i < page.length; i++ ) {
                    page[i].style.display = 'none';
                }
                
                page[index-1].style.display = 'block';
                window.scroll(0, 0);
            }
            
            
            changePage(1);
        </script>
        <div class="page">
<h1>Home</h1><br>
<p>
Welcome to the Multiverse Heroes Homepage!<br><br>
<div class="note">Join Here!<br><br><a href="javascript:changePage(2);"><button>Join!</button></a><br><br></div></p><p>Click here to find out more about us. <br><br><a href="javascript:changePage(3);"><a href="javascript:changePage(2);"><button>About us</button></a></a></p></div>
<div class="page">
<h1>Join</h1><br>
<p>Simply use this format and put it in the join thread (which is in the T&T).</p>
Username: <input><br>
Skills:
<select>
<option>Select an Option</option>
<option>Beginner</option>
<option>Rookie</option>
<option>Intermediate</option>
<option>Advanced</option>
<option>Semi-Expert</option>
<option>Expert</option>
<option>Legend</option>
<option>God</option>
</select><br>
Preffered Language:
<select>
<option>Select an Option</option>
<option>P5.js</option>
<option>Python</option>
<option>HTML</option>
<option>P5.js, Python, and HTML</option>
<option>P5.js and Python</option>
<option>Python and HTML</option>
<option>P5.js and HTML</option>
</select><br>
Activity Time: <input><br>
Timezone(optional): <input><br>
One or more fact(s) about you(optional):<input><br>
</div><!--  About -->
    </body>
</html>
  <style>
    
    @keyframes fadeIn {
    from {
    opacity: 0;
    
    }
    to {
    opacity: 1;
    }
    }
    ::-webkit-scrollbar {
    width: 0px;
    }
    
    p {
    
    font-size: 20px;
    
    }
    
    a {
    
    font-size: 20px;
    text-decoration: none;
    color: blue;
    
    }
    
    h2 {
    
    font-size: 35px;
    
    }
    
    nav li {
    
    margin-top: -5px;
    margin-left: -15px;
    display: inline-block;
    
    }
    
    body {
    
    background-color: teal;
    
    animation: fadeIn 1s linear;
    background-position: center calc(50%);
    background-repeat: no-repeat;
    background-attachment: fixed;
    background-size: cover;
    text-align: center;
    font-family: "Open Sans";
    color: white;   
    
    }
    
    table,th,td,tr {
    
    background-color: dodgerblue;
    margin-left: 40px;
    border: 1px solid white;
    border-collapse: collapse;
    text-align: center;
    padding: 15px;
    
    }
    
    .page {
    
    z-index: 1;
    
    margin-top: 80px;
    }
    
    .link {
    
    font-family: "Source Sans Pro";
    margin-right: 30px;
    margin-left: 30px;
    font-size: 20px;   
    position: relative; 
    color: white;
    background: none;
    border-radius: 20px;
    border: none;
    transition: 1s;
    z-index: 1;
    margin-top: 10px;
    padding-left: 10px;
    padding-right: 10px;
    
    }
    
    .menu {
    
    position: fixed;
    margin-top: -130px;
    
    }
    
    .info {
    
    background-color: none;
    border: solid white 2px;
    margin: 10px;
    margin-bottom: 20px;
    border-radius: 20px;
    
        
    }
    
    .pButton {
    
    font-family: "Source Sans Pro";
    background: none;
    border: solid white 3px;
    border-radius: 10px;
    
    font-size: 25px;
    color: white;
    margin-top: 33px;
    margin-left: 13px;
    transition: 1s;
    margin-bottom: 75px;
    
    }
    
    .projects {
    
    float: left;
    margin-left: 55px;
    margin-bottom: 20px;
    
    }
    
    .projectInfo {
    
    display: block;
    border: solid 3px white;
    background: none;
    width: 185px;
    margin-right: auto;
    margin-left: auto;
    margin-bottom: 0px;
    margin-top: 2px;
    border-radius: 20px;
    padding-left: 7.5px;
    padding-right: 7.5px;
    
    }
    
    #bkgB {
    
    opacity: 0.9;
    width: 100%;
    position: fixed;
    top: 0px;
    left: 0px;
    z-index: 1;   
    
    }
    
    #pImg {
    
    margin-top: 20px;
    
    border: solid white 2px;
    border-radius: 20px;
    transition: 0.75s;
    width: 200px;
    height: 200px;
    
    }
    
    #intro {
    
    
    position: fixed;
    font-family: "Work Sans";
    
    }
    
    #title {
    
    font-size: 60px;
    margin-top: 140px;
    
    }
    
    #news h2 {
    
    text-align: left;
    margin-left: 50px;
  
    }
     h3 {
    
    border: solid white 2px;
    background-color: none;
    border-radius: 20px;
    padding-bottom: 5px;
    padding-top: 5px;
    text-align: left;
    margin-left: 100px;
    margin-top: -20px;
    
    }
    
    .link:hover {
    
    text-decoration: underline 1;
    background: rgb(255,255,255,0.5);
    cursor: pointer;
    
    }
    
    .pButton:hover {
    
    background: rgb(0);
    cursor: cursor;
    
    }
    
    #pImg:hover {
    
    box-shadow: 0px 10px 10px rgba(0,0,0,0.5);
    
    }
    
    
    
    
    </style>
    