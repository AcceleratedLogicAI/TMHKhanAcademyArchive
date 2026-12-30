<!DOCTYPE html>
<!-- 
New Year Countdown by @LeaferStudios 

EDIT: 
fixed the text overflow, thanks Fer Fer@D7D7D7D7
-->
<html>
<head>
    <meta charset="utf-8">
    <title>Countdown</title>
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500&family=Fira+Sans:wght@500&&family=Material+Icons&display=swap" rel="stylesheet">
    <style>
        html,
        body {
            background-color: #FFF;
            font-family: "Roboto", arial;
            margin: 0;
            user-select: none;
            animation: 1.5s forwards os;
        }

        @keyframes os {
            0% {
                opacity: 0;
            }

            50% {
                opacity: 0;
            }

            100% {
                opacity: 1;
            }
        }

        h1 {
            font-family: "Fira Sans", arial;
            font-weight: 400;
            font-size: 63px;
        }

        #ed {
            display: block;
        }

        #ed.on {
            display: none;
        }

        #txt {
            position: fixed;
            bottom: 0;
            left: 0;
            padding-left: 25px;
            color: rgb(89, 89, 89);
        }

        :focus {
            outline: none;
        }

        input {
            height: 36px;
            font-family: "Roboto", arial;
            padding: 0 16px;
            border: 2px solid gainsboro;
            width: 200px;
            transition: all 0.1s;
            margin-right: 5px;
        }

        button {
            background-color: rgb(109, 186, 78);
            color: #FFF;
            font-family: "Roboto", arial;
            padding: 0 15px;
            height: 38px;
            border: 2px solid rgb(109, 186, 78);
            cursor: pointer;
            transition: all 0.1s;
        }

        button:hover {
            background-color: rgb(74, 163, 36);
            border: 2px solid rgb(74, 163, 36);
        }

        #de {
            display: none;
        }

        input[data-state="invalid"] {
            border-color: rgb(237, 55, 0);
        }

        input[data-state="valid"] {
            border-color: rgb(3, 219, 89);
        }

        #ct {
            width: 250px;
        }

        a {
            color: rgb(21, 184, 9);
            text-decoration: underline;
        }

        a:hover {
            color: rgb(18, 140, 7);
            cursor: pointer;
        }

        #iz {
            position: absolute;
            top: 110px;
            right: 40px;
            width: 190px;
            z-index: 0;
        }
    </style>
</head>

<body>
    <div id="de" style="overflow:hidden; padding: 50px;">
        <h1 id="ct">Loading...</h1>

        <p id="txt"></p>

        <img src="https://upload.wikimedia.org/wikipedia/commons/3/37/Clock.gif" id="iz">
    </div>
    <div id="ed" style="text-align: center;overflow: hidden;padding: 96px 0;">
        <h1 style="margin-bottom: 16px;" onclick="save();">Countdown</h1>
        <input id="yearInput" placeholder="Enter countdown year here..." />
        <button onclick="submit();">Submit</button>
    </div>
    <script type="application/javascript">
        function runDate(year) {
            var countDownDate = new Date(`Jan 1, ${year} 00:00:00`).getTime();
            var x = setInterval(function() {
                var now = new Date().getTime(),
                    distance = countDownDate - now,
                    days = Math.floor(distance / (1000 * 60 * 60 * 24)),
                    hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds = Math.floor((distance % (1000 * 60)) / 1000);

                document.getElementById("ct").innerHTML = `D<span style="color:rgb(69, 156, 31);">${days}</span> H<span style="color:rgb(23, 186, 42);">${hours}</span><br/>M<span style="color:rgb(56, 189, 70);">${minutes}</span> S<span style="color:rgb(26, 212, 35);">${seconds}</span>`;


                if (distance < 0) {
                    clearInterval(x);
                    document.getElementById("ct").innerHTML = `Time's up!`;
                }
            }, 1000);
            document.getElementById("txt").innerHTML = `Countdown <span onclick="save();">to</span> ${year} by <a href="https://www.khanacademy.org/profile/kaid_553656479258879622339276/projects" target="_blank">LeaferStudios</a>`;
        }

        var input = document.querySelector('input')

        input.addEventListener('input', function(evt) {
            var value = input.value;
            if (!value) {
                input.dataset.state = '';
                return;
            }

            var trimmed = value.trim();

            if (!isNaN(trimmed) && trimmed) {
                input.dataset.state = 'valid';
            } else if (isNaN(trimmed)) {
                input.dataset.state = 'invalid';
            } else {
                input.dataset.state = 'invalid;'
            }
        });

        function submit() {
            if (input.dataset.state === "valid") {
                document.getElementById("de").style.display = "block";
                document.getElementById("ed").classList.toggle("on");
                runDate(document.getElementById("yearInput").value);
            } else {
                alert("Please submit a number.");
            }
        }
    </script>
    <script>
        /**(^^)**/
    </script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/0.4.1/html2canvas.js"></script>
    <script type>
        /** 
         *   Save function by Bluebird@Birdwatcher03 
         **/
        //{
    var save = function(){
        html2canvas(document.body,{
            onrendered: function(canvas) {
                b64Img = canvas.toDataURL();
                window.top.postMessage(b64Img, "https://www.khanacademy.org/");
            },
            allowTaint : false,
            useCORS: true,
            width:450,
            height:450,
        });
    };
    
        //}
    </script>
</body>

</html>
