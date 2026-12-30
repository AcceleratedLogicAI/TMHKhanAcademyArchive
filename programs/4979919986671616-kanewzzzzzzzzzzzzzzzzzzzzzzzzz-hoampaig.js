<!DOCTYPE html>


<html>
    <head>
        <meta charset="utf-8">
        <title>KANEWZZZZZZZZZZZZZZZZZZZZZZZZZ Hoampaig</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Lato:wght@700&family=Open+Sans:wght@500&family=Roboto:wght@500&display=swap" rel="stylesheet">
        <div class = "sass-style">
            $bg-1: #202020;
            $bg-2: #303030;
            $bg-3: #404040;
            $accent-1: #FFC000;
            $accent-2: #FAC000;
            $accent-3: #F0A000;
            $text-main: #EFEFEF;
            $font-main: 'Lato', sans-serif;
            $font-title: 'Open Sans', sans-serif;
            $font-accent: 'Roboto', sans-serif;
            
            * {
                margin: 0;
                padding: 0;
            }
            
            body {
                width: 100vw;
                min-height: 100xh;
                    height: auto;
                overflow-x: hidden;
                background-color: $bg-2;
            }
            
            #navbar {
                position: sticky;
                top: 0;
                width: 100vw - 50px;
                padding: 0 25px;
                display: flex;
                flex-direction: row;
                align-items: center;
                justify-content: space-between;
                height: 50px;
                z-index: 1000;
                background: linear-gradient(0.2turn, $accent-1, $accent-3);
                box-shadow: 0 3px 5px #000000;
                
                h1 {
                    font-family: $font-title;
                    font-size: 1.5rem;
                    color: $bg-1;
                    cursor: pointer;
                    transition: 0.1s all;
                }
                h1:hover {
                    color: $bg-2;
                    transition: 0.1s all;
                }
                
                #page-links {
                    display: flex;
                    flex-direction: row;
                    justify-content: center;
                    list-style: none;
                    
                    .page-link {
                        position: relative;
                        height: 0;
                        line-height: 0;
                        padding: 25px 10px;
                        font-family: $font-accent;
                        font-size: 1rem;
                        color: $bg-1;
                        cursor: pointer;
                    }
                    .page-link::after {
                        content: "";
                        position: absolute;
                        bottom: 0;
                        left: 0;
                        right: 0;
                        height: 0;
                        background-color: $bg-2;
                        border-radius: 5px 5px 0 0;
                        transition: 0.15s all;
                    }
                    .page-link:hover {
                        color: $bg-2;
                        transition: 0.1s all;
                    }
                    .page-link:hover::after {
                        height: 5px;
                        transition: 0.15s all;
                    }
                    .page-link.active::after{
                        height: 5px;
                    }
                }
            }
            
            
            .page {
                width: 100vw;
                min-height: 100vh - 200px;
                
                h1 {
                    margin: 50px 8vw 25px;
                    padding: 25px 2vw;
                    width: 80vw;
                    line-height: 0;
                    color: $accent-2;
                    font-family: $font-title;
                    font-size: 1.5rem;
                    border-bottom: 3px solid $accent-2;
                }
                
                p {
                    margin: 25px 10vw;
                    line-height: 1.4;
                    color: $text-main;
                    font-family: $font-main;
                    font-size: 1.2rem;
                }
                
                a {
                    color: $accent-1;
                }
                
                img {
                    margin: 25px calc(40vw - 50px);
                }
                
                #staff-cont {
                    display: flex;
                    flex-direction: row;
                    flex-wrap: wrap;
                    justify-content: space-between;
                    width: 80vw;
                    margin: 25px calc(10vw - 10px);
                    
                    a {
                        text-decoration: none;
                        
                        .staff-card {
                            margin: 10px 10px;
                            display: flex;
                            flex-direction: row;
                            box-shadow: 3px 2px 5px #000000A0;
                            min-width: 200px;
                            max-width: 450px;
                            
                            img {
                                margin: 0;
                                width: 100px;
                                height: 100px;
                                background-color: $bg-3;
                                border: none;
                            }
                            
                            #text {
                                display: flex;
                                flex-direction: column;
                                width: 80vw - 100px;
                                background-color: $bg-1;
                                
                                h2 {
                                    margin: 10px 20px;
                                    color: $accent-2;
                                    font-family: $font-title;
                                    font-size: 1.3rem;
                                }
                                p {
                                    margin: 0 20px;
                                }
                            }
                        }
                    }
                }
                #issuez-cont {
                    display: flex;
                    flex-direction: row;
                    flex-wrap: wrap;
                    justify-content: space-between;
                    width: 80vw;
                    margin: 25px 10vw;
                    
                    .issuez-card {
                        margin: 10px 0;
                        display: flex;
                        flex-direction: row;
                        box-shadow: 3px 2px 5px #000000A0;
                        min-width: 300px;
                        max-width: 450px;
                        
                        img {
                            margin: 0;
                            width: 100px;
                            height: 100px;
                            background-color: $bg-3;
                            border: none;
                        }
                        
                        #text {
                            display: flex;
                            flex-direction: column;
                            width: 80vw - 100px;
                            background-color: $bg-1;
                            
                            h2 {
                                margin: 10px 20px;
                                color: $accent-2;
                                font-family: $font-title;
                                font-size: 1.3rem;
                            }
                            h3 {
                                margin: 0px 20px;
                                color: $accent-2;
                                font-family: $font-title;
                                font-size: 1.1rem;
                            }
                            p {
                                margin: 0 20px;
                            }
                        }
                    }
                }
                #quotes-cont {
                    display: flex;
                    flex-direction: row;
                    flex-wrap: wrap;
                    justify-content: space-between;
                    width: 80vw;
                    margin: 25px 10vw;
                    
                    .quotes-card {
                        margin: 10px 0;
                        box-shadow: 3px 2px 5px #000000A0;
                        background-color: $bg-1;
                        width: 100vw;
                        
                        h2 {
                            margin: 10px 20px 20px;
                            color: $accent-2;
                            font-family: $font-title;
                            font-size: 1.3rem;
                        }
                        blockquote {
                            margin: 0px 20px;
                            color: $text-main;
                            font-family: $font-title;
                            font-size: 1.1rem;
                            background-color: $bg-2;
                            padding: 15px 5px 15px 20px;
                            border-left: 5px solid $bg-3;
                            font-weight: 400;
                            font-style: italic;
                        }
                    }
                }
            }
            
            
            .page.home h1 {
                margin: 0 0;
                padding: 100px 0;
                width: 100vw;
                text-align: center;
                border-bottom: none;
                position: relative;
                z-index: 1;
                
                :after {
                    content: "";
                    position: absolute;
                    top: 0;
                    left: 0;
                    bottom: 0;
                    right: 0;
                    z-index: -2;
                    background-image: url("https://upload.wikimedia.org/wikipedia/commons/7/77/Newspapers.png");
                    background-size: cover;
                    filter: grayscale(100%);
                }
                :before {
                    content: "";
                    position: absolute;
                    width: 150px;
                    height: 50px;
                    top: 50% - 25px;
                    left: 50vw - 75px;
                    border-radius: 5px;
                    z-index: -1;
                    background-color: #00000080;
                    filter: blur(w0px);
                }
            }
            
            
            footer {
                margin: 50px 0 0;
                padding: 0 10vw;
                width: 80vw;
                height: 100px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                background-color: $bg-3;
                border-top: 5px solid $accent-3;
                
                p {
                    font-family: $font-accent;
                    font-size: 0.9rem;
                    color: $text-main;
                }
                
                svg {
                    width: 50px;
                    margin: 0 5px;
                    
                    #main {
                        fill: $accent-2;
                    }
                    
                    #other {
                        fill: $accent-3;
                    }
                }
            }
        </div>
    </head>
    <body>
        <nav id = "navbar">
            <h1 onclick = "page('.home');">KA Newz</h1>
            <ul id = "page-links">
                <li class = "page-link" id = "about-link" onclick = "page('.about');">About</li>
                <li class = "page-link" id = "staff-link" onclick = "page('.staff');">Our Staff</li>
                <li class = "page-link" id = "ego-link" onclick = "page('.ego');">Our Ego</li>
                <li class = "page-link" id = "sub-link" onclick = "page('.sub');">Sub</li>
                <li class = "page-link" id = "issuez-link" onclick = "page('.issuez');">Issuez</li>
            </ul>
        </nav>
        
        <div class = "page home">
            <h1>Home</h1>
            <p>Welcome back to another homepage of the KA NEWZ !!!1!11!1!! Hi</p>
        </div>
        
        <div class = "page about" data-link = "#about-link">
            <h1>About</h1>
            <p>The KA NEWZ is the longest running newzpaper on Khan Academy. We boast two issues with this as our third and about fifty votes across our issues !!1!1!!1</p>
            <h1>We are the best</h1>
            <p>We are obviously the best newzpaper on Khan Academy so ignore the others and smash that like button rn don't forget Khan Academy might have unsubscribed you so make sure to post punctuation in our favorite place ehehe.</p>
            <h1>We are the greatest</h1>
            <p>We currently have no competition because no other newzpapers could be as awesome as us. We are the greatest newzpaper on Khan Academy. We have the greatest articlez and the greatest newz and the greatest staff and the most greatest moto. Just ask anyone they'll tell you.</p>
            <h1>Expanding</h1>
            <p>We are now expanding our influence so every single newzpaper on Khan Academy will be the greatest because we will control them all. Khan Academy as no laws against monopolies so we will make one uwu just contact us to learn more. We will become your newzpaper's CEO and will probably fire you and all your employees ehehe.</p>
            <h1>Hiring</h1>
            <p>We will hire you but we need a fake recommendation and a fake article and a thingy saying you ain't forty but you can be older or younger as long as you're older than fourteen no thirteen year olds and you need to be in uppper highskewl level Inglish becuase we write hi kwalitee newz. We do a little discriminiton and head over to our staff page its the thingy up there and click it for more.</p>
        </div>
        
        <div class = "page staff" data-link = "#staff-link">
            <h1>Staff</h1>
            <div id = "staff-cont"></div>
            <h1>Applying</h1>
            <p>We will hire you but we need a fake recommendation and a fake article and a thingy saying you ain't forty but you can be older or younger as long as you're older than fourteen no thirteen year olds and you need to be in uppper highskewl level Inglish becuase we write hi kwalitee newz. Send whatever else too idc meybe a fake position.</p>
        </div>
        
        <div class = "page ego" data-link = "#ego-link">
            <h1>Moto</h1>
            <p>"<em>It's a dog eat dog world but we can eat more dog.</em>"</p>
            <h1>Quotes from About Us</h1>
            <div id = "quotes-cont"></div>
        </div>
        
        <div class = "page sub" data-link = "#sub-link">
            <h1>Sub</h1>
            <p>Post a punctuation in our thingy to get thingies. Don't post other stuffs or else !!!</p>
        </div>
        
        <div class = "page issuez" data-link = "#issuez-link">
            <h1>Issuez</h1>
            <p>We have sirius issuez. Here are some of them.</p>
            <div id = "issuez-cont"></div>
        </div>
        
        <footer>
            <p>Credit to @stranothus for stuff</p>
            <div id = "icons">
                <svg id = "svg" viewBox="0 0 28 28">
                    <path id = "main" d = "M2.31,5.8A3.56,3.56,0,0,0,.66,8.6V19.4a3.56,3.56,0,0,0,1.65,2.8L12,27.62a3.75,3.75,0,0,0,3.3,0L25,22.2a3.56,3.56,0,0,0,1.65-2.8V8.6A3.56,3.56,0,0,0,25,5.8L15.31.38a3.75,3.75,0,0,0-3.3,0Z" />
                    <path id = "other" d = "M23.61,11.32c-5.38,0-9.4,4.46-9.4,9.93v.23H13.13v-.23c0-5.47-4-9.91-9.42-9.93,0,.34,0,.69,0,1a9.91,9.91,0,0,0,6.4,9.32,10.47,10.47,0,0,0,3.59.64,10.64,10.64,0,0,0,3.62-.64,9.92,9.92,0,0,0,6.39-9.32C23.66,12,23.64,11.66,23.61,11.32Z" />
                    <circle id = "other" cx = "13.66" cy = "8.74" r = "3" />
                </svg>
                <svg viewbox = "0 0 100 100">
                    <path d = "M 0 25 C 0 25 0 20 5 20 L 5 20 L 95 20 C 95 20 100 20 100 25 L 100 25 L 100 75 C 100 75 100 80 95 80 L 95 80 L 5 80 C 5 80 0 80 0 75 L 0 75" id = "main" />
                    <path d = "M 5 25 L 50 50 L 95 25 v 5 l -45 25 l -45 -25" id = "other" stroke-width = "2" />
                </svg>
            </div>
        </footer>
        
        
        <!-- KASASS from @stranothus/KASASS on GitHub but copy/pasted for accessibility -->
        <script type ="module">
            function Sassify(style) {
                style = style.replace(/[^:]\/\/([^\n]+)/gm, "\/*$1*/");
                style = style.replace(/@keyframes\s+([^\s{]+)\s+{/gi, "@keyframes $1 CURLYBRACKET_HERE");
                style = style.replace(/@media\s*([^{]+){/gi, "@media $1 CURLYBRACKET_HERE");
                
                let variables = style.match(/(?:[^:]|^)\s*\$[^\s:]+\s*:\s*[^;]+/g);
                style = style.replace(/(?:[^:]|^)\s*\$[^\s:]+\s*:\s*[^;]+;/g, "");
                if(variables) {
                    variables = variables.map(v => v.replace(/^;/, "").trim().split(/\s*:\s*/));
                
                    for (var i = 0; i < variables.length; i++) {
                        style = style.replace(new RegExp("(:[^;]*)\\" + variables[i][0], "g"), "$1" + variables[i][1]).replace(new RegExp("(,\\s*)\\" + variables[i][0], "g"), "$1" + variables[i][1]).replace(new RegExp("(\\(\\s*)\\" + variables[i][0], "g"), "$1" + variables[i][1]);
                    }
                }
                
                let inheritances = style.match(/%([^\s{]+)\s*{\s*([^}]+)}/g);
            
                if(inheritances) {
                    inheritances = inheritances.map(v => v.split(/\s*{\s*/).map(v => v.replace(/\s*}/, "")));
                    style = style.replace(/%[^{\s]+[\s]*{[^}]+}/g, "");
                    for (var i = 0; i < inheritances.length; i++) {
                        style = style.replace(new RegExp("@extend\\s*" + inheritances[i][0] + "\\s*;", "g"), inheritances[i][1]);
                    }
                }
                
                style = style.replace(/:(\s*)(-?\d+[a-z%]+\s*[+-\/*][^;]+)\s*/gi, ":$1calc($2)");
            
                function nest(txt) {
                    let matched = txt.match(/[^}\/]+{[^{}]+{[^}]+}/g);
                    let parentSelector = matched.map(v => v.match(/(^|;)[^{;]+{/g).slice(0, -1).join(" ").replace(/;|{/g, "").replace(/\s+/g, " ").trim());
                    let nested = matched.map(v => v.replace(/^[^{]+{[\s\S]+;\s*([^{;]+){/g, "$1{"));
                    
                    let without = txt;
                    for (let i = 0; i < nested.length; i++) {
                        without = without.replace(new RegExp(nested[i].replace(/([\?\*\$\(\)\/])/g, "\\$1")), "");
                    }
                    
                    let full = parentSelector.map((v, i) => v + " " + nested[i]);
                    let final = without + full.join("");
                    
                    return final.replace(/\s+:/g, ":");
                }
                
                let nestLimit = 100;
                while (style.match(/[^}]+{[^{}]+{[^}]+}/g) && nestLimit) {
                    style = nest(style);
                    nestLimit--;
                }
            
                let mixin_at = /@mixin\s*(\w+)(\s|\s\(.+\)|\(.+\))\s*{([^}]+)}/gms;
                let mixMatch = style.match(mixin_at);
                if(!!mixMatch) {
                    let mixMatch_2 = mixMatch.map(x => x.split(/\s*{\s*/gms).toString().split(/\s*}/).map(x => x.replace(/\s*}/, "")));
                    let x = mixMatch_2.toString().split(",");
                    let names = x.filter(v => v.includes("@mixin")).map(v => v.replace(/@mixin\s*/, "").replace(/\([^\)]+\)/, "").trim());
                    
                    for(let i = 0; i < names.length; i++) {
                        let includes = style.match(new RegExp("@include\\s+" + names[i] + "[^;]+;"));
                        let mixin = style.match(new RegExp("@mixin\\s+" + names[i] + "[^}]+}"))[0];
                        let variables = mixin.match(/\([^\)]*\)/)[0].replace(/(?:\(|\))/g, "").split(/\.\s*/);
                        if(includes) {
                            for(let e = 0; e < includes.length; e++) {
                                let include = includes[e];
                                let parameters = include.match(/\([^\)]*\)/)[0].replace(/(?:\(|\))/g, "").split(/\.\s*/);
                                let replaceWith = mixin.match(/{[^{]*}/)[0].replace(/(?:{|})/g, "").trim();
                                for(let j = 0; j < variables.length; j++) {
                                    replaceWith = replaceWith.replace(new RegExp(variables[j].replace(/\$/g, "\\$"), "g"), parameters[j]);
                                }
                                style = style.replace(new RegExp(include.replace(/(\.|\(|\))/g, "\\$1")), replaceWith);
                            }
                        }
                        style = style.replace(new RegExp(mixin.replace(/(\.|\(|\)|\$)/g, "\\$1")), "");
                    }
                }
                
                const find_abs = /:\s*abs\((-|\+|)\s*(\d+)(px|cm|mm|in|pt|pc|em|ex|ch|rem|vw|vh|vmin|vmax|%)\s*\);/gi;
                style = style.replace(find_abs, ": $2$3;");
                
                style = style.replace(/CURLYBRACKET_HERE/g, "{");
                
                return style;
            }
            
            var SassStyles = document.querySelectorAll(".sass-style");
            
            SassStyles.forEach(element => {
                let sassified = Sassify(element.innerHTML);
                
                let style = document.createElement("style");
                style.innerText = sassified;
                
                element.parentElement.removeChild(element);
                document.head.appendChild(style);
            });
        </script>
        
        
        <!-- Page changing -->
        <script type = "application/javascript">
            function page(which) {
                let pages = document.querySelectorAll(".page");
                
                pages.forEach(e => e.style.display = "none");
                
                if(typeof which === "string") {
                    var active = document.querySelector(which);
                } else {
                    var active = pages[which];
                }
                
                active.style.display = "block";
                
                active.animate([{
                    opacity: 0
                }, {
                    opacity: 1
                }], {
                    duration: 1000,
                    fill: "forwards",
                    ease: "ease-out"
                });
                
                let link = document.querySelector(".active");
                
                if(link) link.classList.remove("active");
                
                if(!active.dataset.link) return;
                let newActive = document.querySelector(active.dataset.link)
                if(newActive) newActive.classList.add("active");
                
                window.scroll(0, 0);
            }
            
            window.page = page;
        </script>
        
        
        <!-- Populate staff pages -->
        <script type = "module">
            const staffCont = document.querySelector("#staff-cont");
            const staffMembers = [
                {
                    title: "CEO",
                    username: "Quinn Hardbrook",
                    KAID: "kaid_96558739702575557799545",
                    avatar: "leaf-grey"
                },
                {
                    title: "Vice President",
                    username: "Kendra Walters",
                    KAID: "kaid_253504727823910475668598",
                    avatar: "duskpin-sapling"
                },
                {
                    title: "wah ful ovah lorde (waffle overlord)",
                    username: "ski",
                    KAID: "kaid_1037904081391187080498507",
                    avatar: "starky-sapling"
                },
                {
                    title: "Life Gaurd😀, Journalist",
                    username: "RazzRack",
                    KAID: "kaid_157697076862987796014963",
                    avatar: "robot_female_3"
                },
                {
                    title: "Best Surfer",
                    username: "Loki",
                    KAID: "kaid_236573507149240289749047",
                    avatar: "starky-sapling"
                },
                {
                    title: "Chief Limo Refueler",
                    username: "Joe News",
                    KAID: "kaid_876199164329894845281542",
                    avatar: "cacteye-yellow"
                },
                {
                    title: "Employee of the month =]",
                    username: "JSCoder",
                    KAID: "kaid_1098732080926856236545461",
                    avatar: "leaf-orange"
                },
                {
                    title: "Official Rickroller",
                    username: "Eisa S.",
                    KAID: "kaid_118200642580684707997327",
                    avatar: "leaf-blue"
                },
                {
                    title: "Story writr tha'ts not usingg an AI to do his worrk for him",
                    username: "Electric Dolphin ‮🐬⚡️",
                    KAID: "kaid_1188776231699286995947997",
                    avatar: "cs-hopper-cool"
                },
                {
                    title: "The Eye Candy",
                    username: "CowboysFan Creations",
                    KAID: "kaid_838836130659786741993223",
                    avatar: "leafers-ultimate"
                },
                {
                    title: "Stori Riter Extraordinaire",
                    username: "Samwise #JesusIsKing",
                    KAID: "kaid_659800661397715681487277",
                    avatar: "leafers-tree"
                },
                {
                    title: "Pyromaniac Member Manager",
                    username: "ΛlphaSierra",
                    KAID: "kaid_416980035745037811001271",
                    avatar: "leaf-red"
                },
                {
                    title: "da chezzzzz",
                    username: "SydtheDolphin",
                    KAID: "kaid_753421057607052800722151",
                    avatar: "robot_female_1"
                },
                {
                    title: "That Guy",
                    username: "𝚃𝚊𝚢𝚢𝚊𝚋𝚁‮",
                    KAID: "kaid_696445332218771331031472",
                    avatar: "spunky-sam"
                },
                {
                    title: "annoying orange",
                    username: "քʀօӼɨʍǟ",
                    KAID: "kaid_238990032949026595662836",
                    avatar: "duskpin-sapling"
                },
                {
                    title: "Reporter",
                    username: "Via",
                    KAID: "kaid_663696035260426906943917",
                    avatar: "aqualine-ultimate"
                },
                {
                    title: "The Cafeteria Lady Writes",
                    username: "Virtuosa",
                    KAID: "kaid_1077077685654678878412920",
                    avatar: "duskpin-seedling"
                },
                {
                    title: "Ur mom",
                    username: "NL#Midsane",
                    KAID: "kaid_101904269317089495055459",
                    avatar: "duskpin-seedling"
                }
            ];
            
            staffMembers.forEach(v => {
                staffCont.innerHTML += `
                    <a href = "https://www.khanacademy.org/profile/${v.KAID}" target = "_blank">
                        <div class = "staff-card">
                            <img src = "https://cdn.kastatic.org/images/avatars/svg/${v.avatar}.svg">
                            <div id = "text">
                                <h2>${v.title}</h2>
                                <p>${v.username}<p>
                            </div>
                        </div>
                    </a>
                `;
            });
        </script>
        
        
        <!-- Populate issuez pages -->
        <script type = "module">
            const issuezCont = document.querySelector("#issuez-cont");
            const issuez = [
                {
                    id: 5633078265331712,
                    votes: 43
                },
                {
                    id: 4813474890825728,
                    votes: 21
                },
                {
                    id: 5297487281700864,
                    votes: 101
                }
            ];
            
            issuez.forEach((v, i) => {
                issuezCont.innerHTML += `
                    <a href = "https://www.khanacademy.org/computer-programming/i/${v.id}" target = "_blank">
                        <div class = "issuez-card">
                            <img src = "https://www.khanacademy.org/computer-programming/i/${v.id}/latest.png">
                            <div id = "text">
                                <p>
                                    <h2>Issue ${i + 1}</h2>
                                    <h3>${v.votes} Votes<h3>
                                <p>
                            </div>
                        </div>
                    </a>
                `;
            });
        </script>
        
        
        <!-- Populate issuez pages -->
        <script type = "module">
            const quotesCont = document.querySelector("#quotes-cont");
            const quotes = [
                {
                    user: "Bob Tyler Toyota",
                    quote: "They give me free advertizing"
                },
                {
                    user: "Sanitation employee",
                    quote: "They speak politically correctness"
                },
                {
                    user: "Spanish Professor",
                    quote: "Why are you doing this instead of your homework?"
                },
                {
                    user: "Mom",
                    quote: "Have you thought about getting your own place before you're thirty?"
                },
            ];
            
            quotes.forEach((v, i) => {
                quotesCont.innerHTML += `
                    <div class = "quotes-card">
                        <p>
                            <h2>${v.user}:</h2>
                            <blockquote>${v.quote}</blockquote>
                        <p>
                    </div>
                `;
            });
        </script>
        
        
        <script>page(".home");</script>
    </body>
</html>
































