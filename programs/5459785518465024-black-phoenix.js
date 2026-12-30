<!DOCTYPE html>
<!--
Hello, we have a new webpage at: https://www.khanacademy.org/computer-programming/black-phoenix/5719183651291136
-->

<html>

<head>
    <meta charset="utf-8">
    <title>Black Phoenix</title>
    
<link rel="preconnect" href="https://fonts.googleapis.com"> <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin> <link href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@100&family=Maven+Pro&family=Oswald&family=PT+Sans+Narrow&display=swap" rel="stylesheet">


    <!--Style for home-->
    <style>
    
    #scores {
        font-family: 'Maven Pro', sans-serif;
    }
    
    #home {
        font-family: 'Oswald', sans-serif;
        
        
    }
    
    #about {
        font-family: 'Maven Pro', sans-serif;
        
        color: rgb(217, 217, 217);
    }
    
    #members {
        font-family: 'Maven Pro', sans-serif;
        color: rgb(217, 217, 217);
    }
    
    #pro-name {
        font-family: 'Maven Pro', sans-serif;
        color: rgb(217, 217, 217);
    }
    
        #how {
            font-family: 'Maven Pro', sans-serif;
            color: rgb(217, 217, 217);
        }
        .h20 {
            height: 1px;
        }

        h3 {
            
            color: rgb(39, 133, 25);
        }

        /* CSS vars */
        :root {
            /* colors used in the site */
            --background-color: rgb(13, 0, 12);
            --brown-color: rgb(39, 133, 25);
        }

        /* body settings */
        body {
            font-family: sans-serif;
            background-color: var(--background-color);
            margin: 0;
            font-size: 15px;
        }

        header {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            transition: transform 0.6s;
            background-color: var(--brown-color);

            z-index: 10;
            /* ensure that it's layered above the page content */
        }

        header nav ul {
            list-style-type: none;
            margin: 0;
            padding: 0;
        }

        header nav li {
            float: center;
        }

        header nav li a {
            display: block;
            color: black;
            text-align: center;
            padding: 12px 25px;
            text-decoration: none;
        }

        header nav li:hover {
            border-bottom: solid #000000 5px;
            height: 33px;
            transition: 0.3s;
        }

        header nav li.active {
            border-bottom: solid #FFFFFF 5px;
            height: 33px;

        }

        .slider {
            position: fixed;
            top: 20;
            left: 0;
            width: 60%;
            transition: transform 0.6s;
            background-color: var(--brown-color);
            z-index: 10;
        }

        .slider nav ul {
            list-style-type: none;
            margin: 0;
            padding: 0;
        }

        .slider nav ul {
            list-style-type: none;
            margin: 0;
            padding: 0;
        }

        .slider nav li {
            float: center;
        }

        .slider nav li a {
            display: block;
            color: black;
            text-align: center;
            padding: 9px 17px;
            text-decoration: none;
        }

        .slider nav li:hover {
            border-bottom: solid #FFFFFF 5px;
            height: 33px;
        }

        .slider nav li.active {
            border-bottom: solid #FFFFFF 5px;
            height: 33px;

        }

        .slider {
            margin-left: 115px;
        }

        main {
            margin-top: 60px;
        }

        .turtle {
            width: 50px;
        }

        .logo-left {
            display: flex;
            justify-content: left;
            color:  black;
            font-size: 86px;
        }

        .logo {
            display: flex;
            align-items: center;
            justify-content: center;
            color: rgb(200,255,0);
            font-size: 32px;
            background-color: rgb(0, 0, 0);
        }

        .logo-center {
            display: flex;
            align-items: center;
        }

        .h30 {
            height: 27px;
            color: (200,255,0);
        }

        .btns {
            height: 10px;
            display: flex;
            justify-content: center;
        }
        ::-webkit-scrollbar {
            width: 8px;
        }

        /* Track */
        ::-webkit-scrollbar-track {
            box-shadow: inset 0 0 10px rgb(0, 0, 0);
            border-radius: 10px;
        }

        /* Handle */
        ::-webkit-scrollbar-thumb {
            background: rgb(255, 255, 255);
            border-radius: 10px;
        }

        /* Handle on hover */
        ::-webkit-scrollbar-thumb:hover {
            background: rgb(82, 82, 82);
        }
        main {
            margin-top: 60px;
        }

        /* Page content settings */
        .page {
            font-size: 24px;
            padding: 0 10px;
            text-align: center;
            /* call the fadeIn keyframe so the page fades in */
            -webkit-animation: fadeIn 2s ease forwards;
            -moz-animation: fadeIn 2s ease forwards;
            -o-animation: fadeIn 2s ease forwards;
            animation: fadeIn 2s ease forwards;
        }

        @-webkit-keyframes fadeIn {
            from {
                opacity: 0;
            }

            to {
                opacity: 1;
            }
        }

        @-moz-keyframes fadeIn {
            from {
                opacity: 0;
            }

            to {
                opacity: 1;
            }
        }

        @-o-keyframes fadeIn {
            from {
                opacity: 0;
            }

            to {
                opacity: 1;
            }
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
            }

            to {
                opacity: 1;
            }
}


        .join-link {
            text-decoration: none;
            color: rgb(255, 255, 255);
        }
        
        .footer {
            font-family: 'PT Sans Narrow', sans-serif;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: rgb(0, 0, 0);
            height: 43px;
            width: 100%;
            position: fixed;
            bottom: 0px;
            color: rgb(200,255,0);
        }
        .W-20 {
            padding-left: 80px;
        }
    </style>
</head>

<body>
    <header>
        <nav>
            <div class="logo">
                    <b>Black Phoenix</b>
            </div>
            
            <div class="btns">
                <ul class="nav">
                </ul>
            </div>
        </nav>
        <!--Top navigation-->
    </header>
    <main>
        <section id="home" class="page">
            <div class="h30"></div>
            <h3>We have a new webpage: <a class = "join-link"href = "https://www.khanacademy.org/computer-programming/black-phoenix/5719183651291136">Click Me</a></h3>
        </section>
        <!--Home-->
    </main>


    <div class="footer">
        <p id = "footer1">© Black Phoenix<br>Created By: Legendary Inc.</p>
        <div class="W-20"></div>
        <a class="join-link" href="https://www.khanacademy.org/computer-programming/sub-page/4969301599633408">Subpage</a>
    </div>
    <!--Footer-->

</body>

</html>