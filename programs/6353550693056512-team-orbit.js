<!DOCTYPE html>
<html>
<meta charset = "UTF-8">
<head>
<title>Team ORBIT</title>
</head>
<link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Orbitron&display=swap" rel="stylesheet">
<style>

body {
font-family: Roboto;
background-image: url("https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/UGC_12158.jpg/700px-UGC_12158.jpg");
background-attachment: fixed;
}

.title {
font-size: 50px;
margin-left: 50px;
color: gray;
}

p,
h2 {
color: white;
}

#name {
font-family: Orbitron;
font-style: italic;
}

input {
height: 20px;
border: none;
overflow-x: none;
}

button {
background-color: white;
text-align: center;
width: 100px;
}

button:hover {
background-color: gray;
cursor: POINTER;
}

#members-list h2 {
background-color: white;
color: black;
}
</style>
<body>

<span id = "home">
<h1 class = "title">TEAM <span id = "name">ORBIT</span></h1>
<button id = "mb">Members</button>
<button id = "jb">Join</button>
<p>Team Orbit is a programming club that is made up of web designers. We are made  up of 1 member and we are awaiting more. If you are a web developer that loves to code, Team Orbit is just right for you!</p>
</span>
<span id = "members">
<h1 class = "title">TEAM <span id = "name">ORBIT</span></h1>
<button class = "eb">Exit</button>
<h2>Members: 1</h2>
<span id = "members-list">
<h2 style = "background-color: cyan;">NAME: HOLLY REBBECK<br>STATUS: LEADER<br>RANK: 3<br>JOB: HTML/JQUERY/CSS DEVELOPER</h2>
<h2 style = "background-color: blue;">NAME: MILA SULTHANA<br>STATUS: VICE LEADER<br>RANK: 2.5<br>JOB: HTML DEVELOPER</h2>
</span>
</span>
<span id = "join">
<h1 class = "title">TEAM <span id = "name">ORBIT</span></h1>
<button class = "eb">Exit</button>
<p>Joining is easy-peasy lemon-squesy. Simply comment in the join thread and answer the questions, and you will be added! Once you are added, you will get notifications saying 'We are making a new webpage at _____. Want to help?' and then everybody will make spin-offs and we will merge them.</p>
</span>
<!-- JQuery -->
<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js"></script>
<script>

$(document).ready(function() {
  $("button.not-ready").click(function () {
      alert("This feature is not avalible yet.");
  });
  $("#members").hide();
  $("#join").hide();
  $("#mb").click(function () {
      $("#members").show();
      $("#join").hide();
      $("#home").hide();
  });
  $(".eb").click(function () {
      $("#members").hide();
      $("#join").hide();
      $("#home").show();
  });
  $("#jb").click(function () {
      $("#members").hide();
      $("#join").show();
      $("#home").hide();
  });
  
});


</script>
</body>
</html>