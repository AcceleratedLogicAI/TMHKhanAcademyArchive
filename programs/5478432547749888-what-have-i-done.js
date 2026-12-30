<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8">
        <title>what have I done</title>
        
    </head>
    <body>

    <img src = "https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/avatars/avatar-team.png">
    <img src = "https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/animals/horse.png" width = "400px">
    <img src = "https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/animals/birds_rainbow-lorakeets.png" width = "400px">
    <script>
        alert("WARNING: contains violent color changes")
        var imgs = document.querySelectorAll("img");
        var count = 0;
        var intervalId = setInterval(function() {
                for(var i = 0; i < imgs.length; i++) {
                    imgs[i].style.filter = "hue-rotate(" + count + "turn)";
                }
                count += 0.01;
            }, 1000/60)
    </script>
    </body>
</html>