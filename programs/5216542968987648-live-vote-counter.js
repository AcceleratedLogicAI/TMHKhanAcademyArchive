<!DOCTYPE html>
<!--
this has cool animation so it's not too bad...
-->
<html>
    <head>
        <meta charset="utf-8">
        <title>Live vote counter</title>
        <link rel="preconnect" href="https://fonts.gstatic.com">
        <link href="https://fonts.googleapis.com/css2?family=Roboto+Mono:wght@500&display=swap" rel="stylesheet">
        <style>
            body {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 100vw;
                height: 100vh;
                background: black;
                overflow: hidden;
            }
            
            .counter {
                font-family: 'Roboto Mono', monospace;
                font-size: 200px;
                color: white;
            }
        </style>
    </head>
    <body>
        <div class="counter"></div>
    </body>
    <script type>
        var id = "5216542968987648";
        var url = "https://www.khanacademy.org/api/internal/scratchpads/" + id + "?projection={\"sumVotesIncremented\":1}";
        
        function getJSON(url, callback) {
            if (!getJSON.index) getJSON.index = 0;
            getJSON.index++;
            const script = document.createElement("script");
            function realCallback() {
                callback(...arguments);
                script.remove();
            }
            getJSON["c" + getJSON.index] = realCallback;
            script.src = url + (url.match(/\?/) ? "&" : "?") + "callback=getJSON.c" + getJSON.index;
            document.body.appendChild(script);
        }
        
        var counter = document.querySelectorAll(".counter")[0];
        
        var updateAnimation = [
            { fontSize: '200px' },
            { fontSize: '250px', offset: 0.5 },
            { fontSize: '200px' },
        ];
        
        var updateAnimationTiming = {
            duration: 700,
            easing: 'ease',
        };
        
        getJSON(url, function(data) {
            counter.textContent = data.sumVotesIncremented - 1;
        });
        
        var interval = setInterval(getJSON, 4000, url, (data) => {
            if (counter.textContent == data.sumVotesIncremented) return;
            counter.textContent = data.sumVotesIncremented;
            counter.animate(
                updateAnimation,
                updateAnimationTiming,
            );
        });
        
        // <script> restart button
    </script>
</html>
