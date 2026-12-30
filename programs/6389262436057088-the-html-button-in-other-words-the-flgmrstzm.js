<!DOCTYPE html>
<!--
Ladies and Gents, I present to you.....

MY MOST INEFFICIENT PROGRAM I HAVE EVER MADE

Please give me feedback and suggestions in the Tips & Thanks. (IK THIS IS VERY INEFFICIENT CODE)
Please consider subscribing to me:

https://khanacademy.org/cs/i/4602333877977088

(Try finding the easter egg!)
-->
<html>
    <head>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Roboto&display=swap" rel="stylesheet">
        <meta charset="utf-8">
        <title>The HTML Button (In other words, the flgmrstzm)</title>
        <style>
            *{
                transition: 0.3s;
            }
            body{
                background-color: black;
            }
            #button{
                background-color: black;
                color: white;
                border: 3px white solid;
                width: 200px;
                height: 50px;
                font-size: 20px;
                transform: translate(215px, 160px);
                cursor: pointer;
            }
            #message{
                color: white;
                font-size: 20px;
                text-align: center;
                transform: translate(0px, 100px);
                font-family: 'Roboto', sans-serif;
            }
        </style>
    </head>
    <body id="body">

    <p id="message"></p>
    <button id="button">Click Me!</button>
    
    <script>
        var clicks = 0;
        var message = document.getElementById('message')
        var button = document.getElementById('button')
        var body = document.getElementById('body')
        
        function whenClicked(){
            clicks++;
            if(clicks === 1){
                message.innerHTML = "This is a button program"
            } else if(clicks === 2){
                message.innerHTML = "but you probably already knew that."
            } else if(clicks === 3){
                message.innerHTML = "If you did not notice yet, this button program was made in HTML, CSS, and JS. (No, not PJS)"
            } else if(clicks === 4){
                message.innerHTML = "Why did I make this, you ask?"
            } else if(clicks === 5){
                message.innerHTML = "Well I don't know."
            } else if(clicks === 6){
                message.innerHTML = "Wanna see some of things I can do?"
            } else if(clicks === 7){
                message.innerHTML = "I'll take that as a yes."
            } else if(clicks === 8){
                message.innerHTML = "Cool, right?"
                alert('Yes, I can do this and no, this is not against the guidelines.')
            } else if(clicks === 9){
                message.innerHTML = "Well I haven't even gotten started."
            } else if(clicks === 10){
                message.innerHTML = "<i>This is italic </i>and <b>this is bold.</b>"
            } else if(clicks === 11){
                message.innerHTML = "You want more?"
            } else if(clicks === 12){
                message.innerHTML = "<i>Inverted</i>"
                button.style.background = "white"
                button.style.color = "black"
            } else if(clicks === 13){
                message.innerHTML = "Go away. Haven't you had enough?"
                button.style.background = "black"
                button.style.color = "white"
            } else if(clicks === 14){
                message.innerHTML = "Ooh I know what to do."
            } else if(clicks === 15){
                message.innerHTML = ">:)"
                button.style.transform = "translate(-100px, -100px)"
            } else if(clicks === 16){
                message.innerHTML = "Exsqueeze me... THAT WAS SUPPOSED TO GET RID OF YOU."
                button.style.transform = "translate(215px, 160px)"
            } else if(clicks === 17){
                message.innerHTML = "Well since I'm here, I suppose I'll just have to entertain you."
                message.style.color = "red"
            } else if(clicks === 18){
                message.style.color = "orange"
            } else if(clicks === 19){
                message.style.color = "yellow"
            } else if(clicks === 20){
                message.style.color = "green"
            } else if(clicks === 21){
                message.style.color = "lightblue"
            } else if(clicks === 22){
                message.style.color = "blue"
            } else if(clicks === 23){
                message.style.color = "purple"
            } else if(clicks === 24){
                message.style.color = "white"
                message.innerHTML = "<i>Still </i>not enough."
            } else if(clicks === 25){
                message.innerHTML = "Ima count to 50."
            } else if(clicks === 26){
                message.innerHTML = "1"
                body.style.background = "rgba(10, 10, 0)"
                message.style.color = "rgba(10, 0, 10)"
            } else if(clicks === 27){
                message.innerHTML = "2"
                body.style.background = "rgba(20, 20, 0)"
                message.style.color = "rgba(20, 0, 20)"
            } else if(clicks === 28){
                message.innerHTML = "3"
                body.style.background = "rgba(30, 30, 0)"
                message.style.color = "rgba(30, 0, 30)"
            } else if(clicks === 29){
                message.innerHTML = "4"
                body.style.background = "rgba(40, 40, 0)"
                message.style.color = "rgba(40, 0, 40)"
            } else if(clicks === 30){
                message.innerHTML = "5"
                body.style.background = "rgba(50, 50, 0)"
                message.style.color = "rgba(50, 0, 50)"
            } else if(clicks === 31){
                message.innerHTML = "6"
                body.style.background = "rgba(60, 60, 0)"
                message.style.color = "rgba(60, 0, 60)"
            } else if(clicks === 32){
                message.innerHTML = "7"
                body.style.background = "rgba(70, 70, 0)"
                message.style.color = "rgba(70, 0, 70)"
            } else if(clicks === 33){
                message.innerHTML = "8"
                body.style.background = "rgba(80, 80, 0)"
                message.style.color = "rgba(90, 0, 90)"
            } else if(clicks === 34){
                message.innerHTML = "9"
                body.style.background = "rgba(100, 100, 0)"
                message.style.color = "rgba(100, 0, 100)"
            } else if(clicks === 35){
                message.innerHTML = "10"
                body.style.background = "rgba(110, 110, 0)"
                message.style.color = "rgba(110, 0, 110)"
            } else if(clicks === 36){
                message.innerHTML = "11"
                body.style.background = "rgba(120, 120, 0)"
                message.style.color = "rgba(120, 0, 120)"
            } else if(clicks === 37){
                message.innerHTML = "12"
                body.style.background = "rgba(130, 130, 0)"
                message.style.color = "rgba(130, 0, 130)"
            } else if(clicks === 38){
                message.innerHTML = "13"
                body.style.background = "rgba(140, 140, 0)"
                message.style.color = "rgba(140, 0, 140)"
            } else if(clicks === 39){
                message.innerHTML = "14"
                body.style.background = "rgba(150, 150, 0)"
                message.style.color = "rgba(150, 0, 150)"
            } else if(clicks === 40){
                message.innerHTML = "15"
                body.style.background = "rgba(160, 160, 0)"
                message.style.color = "rgba(160, 0, 160)"
            } else if(clicks === 41){
                message.innerHTML = "16"
                body.style.background = "rgba(170, 170, 0)"
                message.style.color = "rgba(170, 0, 170)"
            } else if(clicks === 42){
                message.innerHTML = "17"
                body.style.background = "rgba(180, 180, 0)"
                message.style.color = "rgba(180, 0, 180)"
            } else if(clicks === 43){
                message.innerHTML = "18"
                body.style.background = "rgba(190, 190, 0)"
                message.style.color = "rgba(190, 0, 190)"
            } else if(clicks === 44){
                message.innerHTML = "19"
                body.style.background = "rgba(200, 200, 0)"
                message.style.color = "rgba(200, 0, 200)"
            } else if(clicks === 45){
                message.innerHTML = "20"
                body.style.background = "rgba(210, 210, 0)"
                message.style.color = "rgba(210, 0, 210)"
            } else if(clicks === 46){
                message.innerHTML = "21"
                body.style.background = "rgba(220, 220, 0)"
                message.style.color = "rgba(220, 0, 220)"
            } else if(clicks === 47){
                message.innerHTML = "22"
                body.style.background = "rgba(230, 230, 0)"
                message.style.color = "rgba(230, 0, 230)"
            } else if(clicks === 48){
                message.innerHTML = "23"
                body.style.background = "rgba(240, 240, 0)"
                message.style.color = "rgba(240, 0, 240)"
            } else if(clicks === 49){
                message.innerHTML = "24"
                body.style.background = "rgba(255, 255, 0)"
                message.style.color = "rgba(255, 0, 255)"
            } else if(clicks === 50){
                message.innerHTML = "25"
                body.style.background = "rgba(240, 240, 0)"
                message.style.color = "rgba(240, 0, 240)"
            } else if(clicks === 51){
                message.innerHTML = "26"
                body.style.background = "rgba(230, 230, 0)"
                message.style.color = "rgba(230, 0, 230)"
            } else if(clicks === 52){
                message.innerHTML = "27"
                body.style.background = "rgba(220, 220, 0)"
                message.style.color = "rgba(220, 0, 220)"
            } else if(clicks === 53){
                message.innerHTML = "28"
                body.style.background = "rgba(210, 210, 0)"
                message.style.color = "rgba(210, 0, 210)"
            } else if(clicks === 54){
                message.innerHTML = "29"
                body.style.background = "rgba(200, 200, 0)"
                message.style.color = "rgba(200, 0, 200)"
            } else if(clicks === 55){
                message.innerHTML = "30"
                body.style.background = "rgba(190, 190, 0)"
                message.style.color = "rgba(190, 0, 190)"
            } else if(clicks === 56){
                message.innerHTML = "31"
                body.style.background = "rgba(180, 180, 0)"
                message.style.color = "rgba(180, 0, 180)"
            } else if(clicks === 57){
                message.innerHTML = "32"
                body.style.background = "rgba(170, 170, 0)"
                message.style.color = "rgba(170, 0, 170)"
            } else if(clicks === 58){
                message.innerHTML = "33"
                body.style.background = "rgba(160, 160, 0)"
                message.style.color = "rgba(160, 0, 160)"
            } else if(clicks === 59){
                message.innerHTML = "34"
                body.style.background = "rgba(150, 150, 0)"
                message.style.color = "rgba(150, 0, 150)"
            } else if(clicks === 60){
                message.innerHTML = "35"
                body.style.background = "rgba(140, 140, 0)"
                message.style.color = "rgba(140, 0, 140)"
            } else if(clicks === 61){
                message.innerHTML = "36"
                body.style.background = "rgba(130, 130, 0)"
                message.style.color = "rgba(130, 0, 130)"
            } else if(clicks === 62){
                message.innerHTML = "37"
                body.style.background = "rgba(120, 120, 0)"
                message.style.color = "rgba(120, 0, 120)"
            } else if(clicks === 63){
                message.innerHTML = "38"
                body.style.background = "rgba(110, 110, 0)"
                message.style.color = "rgba(110, 0, 110)"
            } else if(clicks === 64){
                message.innerHTML = "39"
                body.style.background = "rgba(100, 100, 0)"
                message.style.color = "rgba(100, 0, 100)"
            } else if(clicks === 65){
                message.innerHTML = "40"
                body.style.background = "rgba(90, 90, 0)"
                message.style.color = "rgba(90, 0, 90)"
            } else if(clicks === 66){
                message.innerHTML = "41"
                body.style.background = "rgba(80, 80, 0)"
                message.style.color = "rgba(80, 0, 80)"
            } else if(clicks === 67){
                message.innerHTML = "42"
                body.style.background = "rgba(70, 70, 0)"
                message.style.color = "rgba(70, 0, 70)"
            } else if(clicks === 68){
                message.innerHTML = "43"
                body.style.background = "rgba(60, 60, 0)"
                message.style.color = "rgba(60, 0, 60)"
            } else if(clicks === 69){
                message.innerHTML = "44"
                body.style.background = "rgba(50, 50, 0)"
                message.style.color = "rgba(50, 0, 50)"
            } else if(clicks === 70){
                message.innerHTML = "45"
                body.style.background = "rgba(40, 40, 0)"
                message.style.color = "rgba(40, 0, 40)"
            } else if(clicks === 71){
                message.innerHTML = "46"
                body.style.background = "rgba(30, 30, 0)"
                message.style.color = "rgba(30, 0, 30)"
            } else if(clicks === 72){
                message.innerHTML = "47"
                body.style.background = "rgba(20, 20, 0)"
                message.style.color = "rgba(20, 0, 20)"
            } else if(clicks === 73){
                message.innerHTML = "48"
                body.style.background = "rgba(10, 10, 0)"
                message.style.color = "rgba(10, 0, 10)"
            } else if(clicks === 74){
                message.innerHTML = "49"
                body.style.background = "rgba(20, 20, 0)"
                message.style.color = "rgba(20, 0, 20)"
            } else if(clicks === 75){
                message.innerHTML = "50"
                body.style.background = "rgba(30, 30, 0)"
                message.style.color = "rgba(30, 0, 30)"
            } else if(clicks === 76){
                message.innerHTML = "So."
                body.style.background = "black"
                message.style.color = "white"
            } else if(clicks === 77){
                message.innerHTML = "Your still here are you?"
            } else if(clicks === 78){
                message.innerHTML = "WHY ARE YOU HERE."
            } else if(clicks === 79){
                message.innerHTML = "I was kinda hoping you'd get bored and leave after the bad color scheme change >:("
            } else if(clicks === 80){
                message.innerHTML = "*cries*"
            } else if(clicks === 81){
                message.innerHTML = "Bye :)"
            } else if(clicks === 120){
                message.innerHTML = "You found the easter egg! Type in the Tips and Thanks, 'I am an icicle' if you are reading this."
            }
        }
        
        document.getElementById("button").addEventListener('click', function() {
            whenClicked();
        });
    </script>
    
    <!--Credit to @Birdwatcher03 for this HTML thumnail save function-->
    <script>
        var saveThumbnail = (function(){
    document.body.appendChild(Object.assign(document.createElement('script'),{
      src:'https://cdn.jsdelivr.net/npm/html2canvas@1.0.0-rc.3/dist/html2canvas.min.js',
      onload:init
    })); 
    function save(c){
        window.html2canvas(c.el||document.body,{
            allowTaint:false,
            useCORS:true,
            width:c.width||document.documentElement.clientWidth,
            height:c.height||c.width||document.documentElement.clientWidth
        })
        .then(function(canvas){
            b64Img=canvas.toDataURL();
            if(b64Img.length > 1033500){
                alert('html-thumbnail error: Thumbnail too large.');
            }
            else{
                window.top.postMessage(b64Img, 'https://www.khanacademy.org/');
            }
        });
    }
    function init(){
        var wp=window.parent;
        wp.hasSaver=wp.hasSaver||false;
        if(!wp.hasSaver){
            wp.addEventListener('message',function(e){
                if(JSON.parse(e.data).screenshot){
                    setTimeout(save,1e3);
                } 
            });
            wp.hasSaver=true;
        }
    }
    return save;
})();
    </script>
    
    </body>
</html>
