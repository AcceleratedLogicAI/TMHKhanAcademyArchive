<!DOCTYPE html>
<!--Credit to w3schools.com for the buttons DESIGN ONLY NOT THE JAVASCRIPT FOR THE BUTTONS. I also changed it. Like I put the transition in a different place.
If Oh-Noes bothers you, just press the X on the top right corner of Oh-Noes's comment and continue reading.
PLEASE ADD ?width=700 TO THE END OF YOUR URL-->
<html>
    <head>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@300&display=swap" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@1,300&display=swap" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Exo+2:wght@100&display=swap" rel="stylesheet">
        <meta charset="utf-8">
        <title>The Middle and Golden Ages</title>
        <style>
            * {
                transition: 0.3s;
            }
            ::-webkit-scrollbar{
                width: 10px;
            }
            ::-webkit-scrollbar-thumb{
                border-radius: 3px;
                height: 20%;
                background: rgba(0, 0, 0);
            }
            ::-webkit-scrollbar-thumb:hover{
                background: rgba(100, 100, 100);
            }
            ::-webkit-scrollbar-track{
                background-color: lightgrey;
            }
            #Sidenav a {
              position: fixed;
              left: -126px;
              padding: 15px;
              width: 120px;
              text-decoration: none;
              font-size: 13px;
              color: white;
              border-radius: 0 5px 5px 0;
              font-family: 'Nunito', sans-serif;
            }
            #Sidenav a:hover {
              left: 0;
            }
            #home {
              top: 20px;
              background-color: rgba(230, 230, 230);
            }
            #medieval-europe {
              top: 80px;
              background-color: rgba(200, 200, 200);
            }
            #medieval-asia {
              top: 140px;
              background-color: rgba(150, 150, 150);
            }
            #islamic-golden-age {
              top: 200px;
              background-color: rgba(100, 100, 100);
            }
            #glossary {
              top: 260px;
              background-color: rgba(50, 50, 50);
            }
            #info {
              top: 320px;
              background-color: rgba(0, 0, 0);
            }
            .title{
                text-align: center;
                font-family: 'Montserrat', sans-serif;
            }
            body{
                background-color: gray;
                font-family: 'Exo 2', sans-serif;
                color: white;
            }
            p{
                margin: 25px;
                line-height: 1.5;
            }
            p a{
                color: rgba(100, 0, 0);
                text-decoration: none;
                font-family: 'Exo 2 Bold', sans-serif;
            }
            a:hover{
                text-decoration: underline;
            }
            .leaf{
                transform: translate(275px, 0%);
            }
            #footer{
                background: black;
                color: white;
                text-align: center;
                padding: 20px;
                margin: 20px;
            }
            #footer a{
                color: rgba(200, 200, 200);
                text-decoration: none;
            }
            #footer a:hover{
                text-decoration: underline;
            }
            .glossary-words{
                background: yellow;
                color: rgba(0, 0, 0);
                font-family: 'Exo 2 Bold', sans-serif;
            }
            #mongolia_image{
                display: block;
                margin-left: auto;
                margin-right: auto;
                width: 75%;
            }
            table{
                margin: 25px;
                padding: 10px;
            }
            thead, th, td{
                border: solid black 2px;
                text-align: center;
            }
            .invention_images{
                width: 100%;
            }
            #profile_info{
                text-align: center;
            }
</style>
        <script src = "https://ajax.googleapis.com/ajax/libs/jquery/2.1.3/jquery.min.js"></script>
    </head>
    <body>
    
    <!--Nav Bar-->
    <div id="Sidenav" class="sidenav">
        <a href="javascript: changePage(1);" id="home">Home</a>
        <a href="javascript: changePage(2);" id="medieval-europe">Medieval Europe</a>
        <a href="javascript: changePage(3);" id="medieval-asia">Medieval Asia</a>
        <a href="javascript: changePage(4);" id="islamic-golden-age">Islamic Golden Age</a>
        <a href="javascript: changePage(5);" id="glossary">Glossary</a>
        <a href="javascript: changePage(6);" id="info">Info</a>
    </div>

    <!--Home-->
    <div class="page">
        <h1 class="title">Home</h1>
        <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;So you've come to see this webpage of mine have you? Well don't expect it to be good or anything cause I'm not an expert at coding. Anywho I made this for <a href="https://www.khanacademy.org/computer-programming/the-code-wars-2021/4875604866416640">The Code Wars</a>, challenge 2. Any questions you have  please post them down below in the questions tab. If you have any feedback please post in the Tips and Thanks tab.<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;So what do you wanna explore? I recommend the <a href="javascript: changePage(4);">Islamic Golden Age</a>. But its up to you. Just hover over those tabson the left and click them to explore someplace else.</p>
        <img class="leaf" src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/avatars/leaf-blue.png">
    </div>
    
    <!--Medieval Europe-->
    <div class="page">
        <h1 class="title">Medieval Europe</h1>
        <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Welcome to Medieval Europe! You might find we talk a little different here. Like we don't say program and color, we say programme and colour like you silly Americans. Pardon me, I forgot there's no America yet.<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;So! Where to start? Oh yes I remember. The European <span class="glossary-words"><a href="javascript: changePage(5);">middle ages</a></span> began and ended between the fall of Rome in 456 CE and the beginning of the<span class="glossary-words"><a href="javascript: changePage(5);">Renaissance</a></span> in the 14th century. Although once regarded as a time of uninterrupted ignorance, superstition, and social oppression, the Middle Ages are now understood as a <span class="glossary-words"><a href="javascript: changePage(5);">dynamic period</a></span> during which the idaea of Europe as a distinct cultural unit emerged. During late <span class="glossary-words"><a href="javascript: changePage(5);">antiquity</a></span> and the early Middle Ages, political, social, economic, and cultural structures were profoundly reorganised, as Roman imperial traditions gave way to those of the Germanic peoples who established kingdoms in the former Western Empire. New forms of political leadership were introduced, the population of Europe was gradually Christianised, and <span class="glossary-words"><a href="javascript: changePage(5);">monasticism</a></span> was established as the ideal form of religious life. These developments reached their mature form in the 9th century during the reign of Charlemagne and other rulers of the Carolingian dynasty, who oversaw a broad cultural revival known as the Carolingian renaissance.<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;In the central, or high, Middle Ages, even more dramatic growth occurred. The period was marked by economic and territorial expansion, demographic and urban growth, the emergence of national identity, and the restructuring of secular and ecclesiastical institutions. It was the era of the Crusades, Gothic art and architecture, the papal monarchy, the birth of the university, the recovery of ancient Greek thought, and the soaring intellectual achievements of St. Thomas Aquinas (c. 1224–74).<br><br>It has been traditionally held that by the 14th century the dynamic force of medieval civilisation had been spent and that the late Middle Ages were characterised by decline and decay. Europe did indeed suffer disasters of war, famine, and <span class="glossary-words"><a href="javascript: changePage(5);">pestilence</a></span> in the 14th century, but many of the underlying social, intellectual, and political structures remained intact. In the 15th and 16th centuries, Europe experienced an intellectual and economic revival, conventionally called the Renaissance, that laid the foundation for the subsequent expansion of European culture throughout the world.<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Many historians have questioned the conventional dating of the beginning and end of the Middle Ages, which were never precise in any case and cannot be located in any year or even century. Some scholars have advocated extending the period defined as late antiquity (c. 250–c. 750 CE) into the 10th century or later, and some have proposed a Middle Ages lasting from about 1000 to 1800. Still others argue for the inclusion of the old periods Middle Ages, Renaissance, and Reformation into a single period beginning in late antiquity and ending in the second half of the 16th century. <a href="https://www.britannica.com/topic/history-of-Europe/The-Middle-Ages">Source</a></p>
    </div>
    
    <!--Medieval Asia-->
    <div class="page">
        <h1 class="title">Medieval Asia</h1>
        <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Welcome to Medieval Asia! Medieval Asia was mainly dominated by the Khans from Mongolia. The <span class="glossary-words"><a href="javascript: changePage(5);">Mongolian Empire</a></span> was so big when it was at its peak it was more than 12 million square miles! North America itself is 9.54 million square miles. Here's a picture showing you how big it was:</p>
        <img id="mongolia_image" src="https://upload.wikimedia.org/wikipedia/commons/3/34/Mongol_Empireaccuratefinal.png">
        <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;As you can see, it was pretty big. They even controlled all of China!<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="glossary-words"><a href="javascript: changePage(5);">Marco Polo</a></span> was not the first Westerner to travel to the Orient and return with amazing stories of this different culture, but his accounts published in the late 13th and early 14th centuries were the first to be widely read throughout Europe.<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Medieval Asia had far surpassed the West in the development of warfare, communication and science. Gunpowder was widely used as early as the 11th century and they were using moveable type printing five hundred years before <span class="glossary-words"><a href="javascript: changePage(5);">Gutenberg</a></span> created his press. Buddhism, Taoism, Confucianism were the dominant philosophies of the Far East during the Middle Ages.<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Medieval Asia was the kingdom of the Khans. Never before had any person controlled as much land as <span class="glossary-words"><a href="javascript: changePage(5);">Genghis Khan</a></span>. He built his power unifying separate Mongol tribes before expanding his kingdom south and west. He and his grandson, Kublai Khan, controlled lands in China, Burma, Central Asia, Russia, Iran, the Middle East, and Eastern Europe. Estimates are that the Mongol armies reduced the population of China by nearly a third. Genghis Khan was a pagan who tolerated nearly every religion except <span class="glossary-words"><a href="javascript: changePage(5);">Islam</a></span>, and their culture often suffered the harshest treatment from Mongol armies. The Khan armies pushed as far west as Jerusalem before being defeated in 1260.<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;The Middle Ages were an unsurpassed era for Chinese ceramics and painting. Medieval architectural masterpieces such as <span class="glossary-words"><a href="javascript: changePage(5);">Angkor Wat</a></span> in Cambodia, the <span class="glossary-words"><a href="javascript: changePage(5);">Great South Gate</a></span> in Todaiji, Japan, and the <span class="glossary-words"><a href="javascript: changePage(5);">Tien-ning Temple</a></span> in Peking, China are some of the surviving constructs from this era. <a href="http://www.medieval-life.net/asia.htm">Source</a></p>
    </div>
    
    <!--Islamic Golden Age-->
    <div class="page">
        <h1 class="title">Islamic Golden Age</h1>
        <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;The Islamic Golden Ages were dominated by <span class="glossary-words"><a href="javascript: changePage(5);">muslims</a></span>.<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;The <span class="glossary-words"><a href="javascript: changePage(5);">Islamic Golden Age</a></span> was a period of cultural, economic, and scientific flourishing in the history of Islam, traditionally dated from the 8th century to the 14th century. This period is traditionally understood to have begun during the reign of the Abbasid caliph <span class="glossary-words"><a href="javascript: changePage(5);">Harun al-Rashid</a></span> (786 to 809) with the <span class="glossary-words"><a href="javascript: changePage(5);">inauguration</a></span> of the House of Wisdom in Baghdad, the world's largest city by then, where Islamic scholars and polymaths from various parts of the world with different cultural backgrounds were mandated to gather and translate all of the known world's classical knowledge into Syriac and Arabic.<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;The period is traditionally said to have ended with the collapse of the Abbasid caliphate due to Mongol invasions and the <span class="glossary-words"><a href="javascript: changePage(5);">Siege</a></span> of Baghdad in 1258. A few scholars date the end of the golden age around 1350 linking with the Timurid Renaissance, while several modern historians and scholars place the end of the Islamic Golden Age as late as the end of 15th to 16th centuries meeting with the Age of the Islamic Gunpowders. (The medieval period of Islam is very similar if not the same, with one source defining it as 900–1300 CE.) <a href="https://en.wikipedia.org/wiki/Islamic_Golden_Age">Source</a></p>
        <h2 class="title">Inventions</h2>
        <p>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;The Golden Ages are very famous for their inventions. Almost all of the things we use in everyday life's most important parts were invented by muslims in the Golden Ages.</p>
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Inventor</th>
                    <th>Description</th>
                    <th>Photo</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Surgery</td>
                    <td>Al Zahrawi</td>
                    <td>Around the year 1,000, the celebrated doctor Al Zahrawi published a 1,500 page illustrated encyclopedia of surgery that was used in Europe as a medical reference for the next 500 years.</td>
                    <td><img class="invention_images" src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Various_scalpels.png/220px-Various_scalpels.png"></td>
                </tr>
                <tr>
                    <td>Coffee</td>
                    <td>No inventor</td>
                    <td>Now the Western world's drink du jour, coffee was first brewed in Yemen around the 9th century.</td>
                    <td><img class="invention_images" src="https://upload.wikimedia.org/wikipedia/commons/4/45/A_small_cup_of_coffee.JPG"></td>
                </tr>
                <tr>
                    <td>Flying Machine</td>
                    <td>Abbas ibn Firnas</td>
                    <td>Abbas ibn Firnas was the first person to make a real attempt to construct a flying machine and fly. In the 9th century he designed a winged apparatus, roughly resembling a bird costume. In his most famous trial near Cordoba in Spain, Firnas flew upward for a few moments, before falling to the ground and partially breaking his back. His designs would undoubtedly have been an inspiration for famed Italian artist and inventor Leonardo da Vinci's hundreds of years later.</td>
                    <td><img class="invention_images" src="https://upload.wikimedia.org/wikipedia/commons/d/d1/Ibn_Firnas%27_statue.jpg"></td>
                </tr>
                <tr>
                    <td>University</td>
                    <td>No inventor</td>
                    <td>In 859 a young princess named Fatima al-Firhi founded the first degree-granting university in Fez, Morocco. Her sister Miriam founded an adjacent mosque and together the complex became the al-Qarawiyyin Mosque and University. Still operating almost 1,200 years later, Hassani says he hopes the center will remind people that learning is at the core of the Islamic tradition and that the story of the al-Firhi sisters will inspire young Muslim women around the world today.</td>
                    <td><img class="invention_images" src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/University_of_Al_Qaraouiyine.jpg/200px-University_of_Al_Qaraouiyine.jpg"></td>
                </tr>
                <tr>
                    <td>Algebra</td>
                    <td>Al-Khwarizmi</td>
                    <td>The word algebra comes from the title of a Persian mathematician's famous 9th century treatise "Kitab al-Jabr Wa l-Mugabala" which translates roughly as "The Book of Reasoning and Balancing." Built on the roots of Greek and Hindu systems, the new algebraic order was a unifying system for rational numbers, irrational numbers and geometrical magnitudes. The same mathematician, Al-Khwarizmi, was also the first to introduce the concept of raising a number to a power.</td>
                    <td><img class="invention_images" src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Image-Al-Kit%C4%81b_al-mu%E1%B8%ABta%E1%B9%A3ar_f%C4%AB_%E1%B8%A5is%C4%81b_al-%C4%9Fabr_wa-l-muq%C4%81bala.jpg/180px-Image-Al-Kit%C4%81b_al-mu%E1%B8%ABta%E1%B9%A3ar_f%C4%AB_%E1%B8%A5is%C4%81b_al-%C4%9Fabr_wa-l-muq%C4%81bala.jpg"></td>
                </tr>
                <tr>
                    <td>Optics</td>
                    <td>Ibn al-Haitham</td>
                    <td>Many of the most important advances in the study of optics come from the Muslim world. Around the year 1000 Ibn al-Haitham proved that humans see objects by light reflecting off of them and entering the eye, dismissing Euclid and Ptolemy's theories that light was emitted from the eye itself. This great Muslim physicist also discovered the camera obscura phenomenon, which explains how the eye sees images upright due to the connection between the optic nerve and the brain.</td>
                    <td><img class="invention_images" src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Lens3b.svg/360px-Lens3b.svg.png"></td>
                </tr>
                <tr>
                    <td>Music</td>
                    <td>No inventor</td>
                    <td>Muslim musicians have had a profound impact on Europe, dating back to Charlemagne tried to compete with the music of Baghdad and Cordoba, according to Hassani. Among many instruments that arrived in Europe through the Middle East are the lute and the rahab, an ancestor of the violin. Modern musical scales are also said to derive from the Arabic alphabet.</td>
                    <td><img class="invention_images" src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Had%C3%AEth_Bay%C3%A2d_wa_Riy%C3%A2d_-_BAV_Ar368_f10r_-_Garden_scene.jpg"></td>
                </tr>
                <tr>
                    <td>Miswak</td>
                    <td>I don't really know but Prophet Muhammed (PBUH) popularized the use of it.</td>
                    <td>The miswak is a teeth cleaning twig made from the Salvadora persica tree.</td>
                    <td><img class="invention_images" src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Miswak_2014.jpg/220px-Miswak_2014.jpg"></td>
                </tr>
                <tr>
                    <td>The Crank</td>
                    <td>Al-Jazari</td>
                    <td>Many of the basics of modern automatics were first put to use in the Muslim world, including the revolutionary crank-connecting rod system. By converting rotary motion to linear motion, the crank enables the lifting of heavy objects with relative ease. This technology, discovered by Al-Jazari in the 12th century, exploded across the globe, leading to everything from the bicycle to the internal combustion engine.</td>
                    <td><img class="invention_images" src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/R%C3%B6mische_S%C3%A4gem%C3%BChle.svg/220px-R%C3%B6mische_S%C3%A4gem%C3%BChle.svg.png"></td>
                </tr>
                <tr>
                    <td>Hospitals</td>
                    <td>A bunch of people founded hospitals</td>
                    <td>Hospitals as we know them today, with wards and teaching centers, come from 9th century Egypt. One of the first such medical center was the Ahmad ibn Tulun Hospital, founded in 872 in Cairo. Tulun hospital provided free care for anyone who needed it -- a policy based on the Muslim tradition of caring for all who are sick. From Cairo, such hospitals spread around the Muslim world.</td>
                    <td><img class="invention_images" src="https://upload.wikimedia.org/wikipedia/commons/1/1a/The_Arab_hospital-Granada_Bimarstan.jpg"></td>
                </tr>
            </tbody>
        </table>
        <p><a href="http://www.cnn.com/2010/WORLD/meast/01/29/muslim.inventions/index.html">Source</a><br><br>So, as you can see there is a good amount of inventions that were discovered. There are a lot more but I can't list all of them.</p>
    </div>
    
    <!--Glossary-->
    <div class="page">
        <h1 class="title">Glossary</h1>
        <p><span class="glossary-words">Middle Ages:</span> The period of European history from the fall of the Roman Empire in the West (5th century) to the fall of Constantinople (1453), or, more narrowly, from c. 1100 to 1453.<br><br><span class="glossary-words">Renaissance:</span> The revival of art and literature under the influence of classical models in the 14th–16th centuries.<br><br><span class="glossary-words">Dynamic Period:</span> A period that is characterized by constant change, activity, or progress.<br><br><span class="glossary-words">Antiquity:</span> The ancient past, especially the period before the Middle Ages.<br><br><span class="glossary-words">Monasticism:</span> A religious way of life in which one renounces worldly pursuits to devote oneself fully to spiritual work.<br><br><span class="glossary-words">Pestilence:</span> A fatal epidemic disease, especially bubonic plague.<br><br><span class="glossary-words">Mongolian Empire:</span> An empire founded in the 12th century by Genghis Khan.<br><br><span class="glossary-words">Marco Polo:</span> Marco Polo was a Venetian merchant, explorer, and writer who travelled through Asia along the Silk Road between 1271 and 1295.<br><br><span class="glossary-words">Gutenberg:</span> Johannes Gensfleisch zur Laden zum Gutenberg was a German inventor, printer, publisher, and goldsmith who introduced printing to Europe with his mechanical movable-type printing press.<br><br><span class="glossary-words">Genghis Khan:</span> Genghis Khan, born Temüjin, was the founder and first Great Khan of the Mongol Empire, which became the largest contiguous empire in history after his death.<br><br><span class="glossary-words">Islam:</span> Islam is an Abrahamic monotheistic religion teaching that Muhammad is a messenger of God. It is the world's second-largest religion with 1.9 billion followers, or 24.9% of the world's population, known as Muslims.<br><br><span class="glossary-words">Angkor Wat:</span> Angkor Wat, located in northwest Cambodia, is the largest religious structure in the form of a temple complex in the world by land area, measuring 162.6 hectares.<br><br><span class="glossary-words">Great South Gate:</span> South Great Gate, officially known as the Sungnyemun, is one of the Eight Gates in the Fortress Wall of Seoul, South Korea, which surrounded the city in the Joseon dynasty.<br><br><span class="glossary-words">Tien-ning Temple:</span> The Tianning Temple is a Buddhist temple complex located in Xicheng District of Beijing, in northern China.<br><br><span class="glossary-words">Muslims:</span> Muslims are people who follow or practice Islam, an Abrahamic monotheistic religion.<br><br><span class="glossary-words">Islamic Golden Age:</span> The Islamic Golden Age was a period of cultural, economic, and scientific flourishing in the history of Islam, traditionally dated from the 8th century to the 14th century.<br><br><span class="glossary-words">Harun al-Rashid:</span> Harun al-Rashid was the fifth Abbasid Caliph. His birth date is debated, with various sources giving dates from 763 to 766. His epithet "al-Rashid" translates to "the Orthodox", "the Just", "the Upright", or "the Rightly-Guided".<br><br><span class="glossary-words">Inauguration:</span> The beginning or introduction of a system, policy, or period.<br><br><span class="glossary-words">Siege:</span> A military operation in which enemy forces surround a town or building, cutting off essential supplies, with the aim of compelling the surrender of those inside.</p>
    </div>
    
    <!--Info-->
    <div class="page">
        <h1 class="title">Info</h1>
        <p>My name is <a href="https://www.khanacademy.org/profile/kaid_335279540512177885166674/">Winter</a> and I am 3/4s Syrian and 1/4s Palestinian. I am an intermediate coder who has joined a ton of contests in the past. Speaking of contests, this webpage is an entry for a contest. The contest is called <a href="https://www.khanacademy.org/computer-programming/the-code-wars-2021/4875604866416640">The Code Wars 2021</a> which is run by <a href="https://www.khanacademy.org/profile/kaid_682972421482671044758972/">TDJ</a>. I enjoy programming, math, and playing io games.</p>
        <img class="leaf" src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/avatars/leaf-blue.png">
    </div>

    <footer id="footer">
        <a href="https://www.khanacademy.org/profile/kaid_335279540512177885166674/">©Winter</a><br>2021-current
    </footer>

    <script>
        var page = document.getElementsByClassName('page')
        
        function changePage(index) {
        for(var i = 0; i < page.length; i++) {
        page[i].style.display = 'none'
        }
        page[index-1].style.display = 'block'
        window.scroll(0, 0)
        }
        changePage(1)
        
        if(innerWidth<700){
            alert("Please add ?width=700 to the end of your url or go here:                                                                                                          https://www.khanacademy.org/computer-programming/the-middle-and-golden-ages/5327671766597632?width=700")
        }
        
        /**
         * credit to bluebird for the thumbnail
         * https://www.khanacademy.org/computer-programming/i/5687287288905728
        */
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
