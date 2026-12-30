<!DOCTYPE html>
<!-- Chat in the chat thread! -->
<html>
    <head>
        <meta charset="utf-8">
        <title>a noanonymous conversation with API</title>
        <link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Akaya+Telivigala&display=swap" rel="stylesheet">
        <style>
            body {
                font-family: 'Akaya Telivigala', cursive;
            }
        </style>
    </head>
    <body>
        <div id = "text"></div>
        <script src = "https://ajax.googleapis.com/ajax/libs/jquery/2.1.3/jquery.min.js"></script>
        
        <script>
            var text = document.getElementById('text');
            $.getJSON('https://www.khanacademy.org/api/internal/discussions/ag5zfmtoYW4tYWNhZGVteXJACxIIVXNlckRhdGEiHWthaWRfOTMxMzUyODU4MDE0MjcxNzM0MjMyMjkwDAsSCEZlZWRiYWNrGICA3f_Qzd4KDA/replies?format=pretty&callback=?', function(data) {
                for (var i = 0; i < data.length; i++) {
                    text.innerHTML += 'On <strong>'+data[i].date.substring(0, 10) + ", at "+data[i].date.substring(11, 16)+"</strong>, "+data[i].authorNickname+" Posted<br>"
                    text.innerHTML += "<em>"+data[i].content+"</em><br><br>";
                }
            });
        </script>

    </body>
</html>
