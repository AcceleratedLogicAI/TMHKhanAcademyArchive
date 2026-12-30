<!DOCTYPE html>
<html>
    <link rel="preconnect" href="https://fonts.gstatic.com">
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700&display=swap" rel="stylesheet">
    <script src="https://code.jquery.com/jquery-3.2.1.min.js"></script>
    <meta name="description" content="Reply Fetcher"/>
    <head>
        <meta charset="utf-8">
        <title>Marvel Vs. DC Debate</title>
        <style>
            a {
                text-decoration: none;
                color: rgb(250, 250, 250);
                background: rgb(200, 70, 200);
                border-radius: 17px;
                padding: 2px 10px;
            }
            ::-webkit-scrollbar {
                width: 5px;
            }
            
            ::-webkit-scrollbar-track {
                background: #222222;
            }
            
            ::-webkit-scrollbar-thumb {
                background: #777777;
            }
            
            ::-webkit-scrollbar-thumb:hover {
                background: #555555;
            }

            html body {
                margin: 0px;
                padding: 0px;
                width: 100%;
                height: 100%;
                background-color: rgb(20, 20, 20);
                font-family: Lato, Helvetica, Corbel, sans-serif;
            }
            .btn-outline-light {
                transition-duration: 0.3s;
                box-shadow: 0 8px 16px 0 rgba(0,0,0,0.2), 0 6px 20px 0 rgba(25,25,25,25.19);
                color: #dddddd;
                background-color: #111111;
                width: 200px;
            }
            
            .btn-outline-light:hover {
                box-shadow: 0 12px 16px 0 rgba(0,0,0,0.24), 0 17px 50px 0 rgba(75,75,75,75.19);
                color: #ffffff;
                background-color: #555555;
            }
            .button2 {
                width: 100px;
                height: 40px;
                border-radius: 10px;
                border: none;
                background-color: rgb(74, 140, 255);
                color: white;
                box-shadow: 0px 3px 10px 0px rgba(0, 0, 0, 0.3);
                cursor: pointer;
                transition: 0.1s;
                font-size: 15px;
                margin: 10px;
                text-align: center;
            }
            .button2:hover {
                box-shadow: 0px 3px 12px 0px rgba(0, 0, 0, 0.5);
                margin: 8px;
                width: 104px;
                height: 44px;
                font-size: 16px;
            }
            .button2:active {
                box-shadow: 0px 0px 5px 0px rgba(0, 0, 0, 0.5);
                margin: 12px;
                width: 96px;
                height: 36px;
                font-size: 14px;
            }
            .over {
                position: fixed;
                left: 0px;
                top: 0px;
            }
            .popup {
                background-color: rgb(0, 0, 0, 0.25);
                box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.5);
                color: white;
                border-radius: 40px;
                display: inline-box;
                position: fixed;
                float: center;
                overflow: auto;
                width: 560px;
                height: 200px;
                margin: calc(50% - 300px);
                margin-top: calc(30% - 100px);
                text-align: center;
                background-color: rgb(51, 51, 51);
                padding: 20px;
            }
            #programs{
                background-color: #444444;
                text-align: center;
            }
            #program{
                border: 0px solid white;
                word-wrap: break-word;
                width: 150px; 
            }

            h1{
                color: #dddddd;
            }
            
            h3{
                color: #dddddd;
            }
            .loading {
                position: fixed;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
                z-index: 1;
                width: 120px;
                height: 120px;
                margin: -70px 0 0 -70px;
                border: 16px solid #999999;
                border-radius: 50%;
                border-top: 16px solid #333333;
                -webkit-animation: spin 2s linear infinite;
                animation: spin 2s linear infinite;
            }
            @-webkit-keyframes spin {
                0% { -webkit-transform: rotate(0deg); }
                100% { -webkit-transform: rotate(360deg); }
            }
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            textarea {
                background-color: #111111;
                color: #cccccc;
            }
            .reply {
                text-align: left;
                transform: translate(10%, 0%);
                box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.5);
                color: white;
                border-radius: 20px;
                display: inline-box;
                float: center;
                overflow: auto;
                width: 75%;
                text-align: center;
                background-color: rgb(51, 51, 51);
                padding: 20px;
                margin-bottom: 1.5em;
            }
    </style>
    </head>
    <body>
    
    <div style='text-align: center;'>
    <h1>Marvel Vs. DC Debate</h1>
    <h3>To chat, go to the t&t and reply to the chat thread. This will probably cause spam.<br>Thanks to <a target="_blank" href="https://www.khanacademy.org/profile/kaid_5393994931926556917210542/projects">Lunar Wolf</a> for sanitized text and <a href="https://www.khanacademy.org/profile/kaid_263757447839460315925031/projects">Red Panda</a> for link enhance and last but not least, <a href="https://www.khanacademy.org/profile/TheGenuineGenius/projects">TheGenuineGenius</a> for auto-update<br><br><a target="_blank" href="https://d.ethanwolv.repl.co">Full Screen</a></h3>
    </div>
    
    <div style="text-align: left;" id='replies'>
        
    </div>

    <div class="loading" id="loading" style='text-align:center;display:none;">'></div>
        <script src="https://ajax.googleapis.com/ajax/libs/jquery/2.1.4/jquery.min.js"></script>
        <script>
            var key = "ag5zfmtoYW4tYWNhZGVteXJACxIIVXNlckRhdGEiHWthaWRfMTU4OTc5OTk3NjE1NDcxNTg1MzY3MTEyDAsSCEZlZWRiYWNrGICA_aztxswLDA";
            
            function sanitizeHTML(text) {
                var element = document.createElement('div');
                element.innerText = text;
                return element.innerHTML;
            }

            var lengthOfData = 0;
            function checkSystem() {
                $.getJSON("https://www.khanacademy.org/api/internal/discussions/" + key + "/replies?format=pretty&callback=?", function(data) {
                    if (lengthOfData !== data.length) {
                        getInfo();
                        lengthOfData = data.length;
                    }
                });
            };
            function getInfo() {
                document.getElementById("replies").innerHTML = "";
                $.getJSON("https://www.khanacademy.org/api/internal/discussions/" + key + "/replies?format=pretty&callback=?", function(data) {
                    var newPost, username, theContent, realUsername;
                    for (var i = 0; i < data.length; i++) {  
                        username = data[i].authorNickname;
                        if (username.length > 15) {
                            username = username.slice(0, 15) + "...";
                        }
                        theContent = data[i].content;
                        theContent = sanitizeHTML(theContent);
                        newPost = document.createElement("div");
                        newPost.classList.add("reply");
                        $(newPost).html('<pre><div id="' + data[i].expandKey + '" style="text-align: left;"><a href="https://www.khanacademy.org/profile/' + data[i].authorKaid + '/" target=\"_blank\" title="' + data[i].authorNickname + '">' + username +'</a></pre><br><div style="text-align: left;">' + theContent + '</div></div>');
                        if (data[i].authorKaid !== "") {
                            document.getElementById("replies").prepend(newPost);
                        }
                    };
                });
            };
            window.setInterval(checkSystem, 1000);
        </script>
    </body>
</html>
