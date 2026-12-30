
// This story will be G rated for everyone so that all can enjoy it.

// main characters

// Mr. Steven Toddle (a.k.a. Johann Dippel)
// Mr. Arthur Hall





var scene = 0;
var chapter = 0;
var page = 0;
var numOfPages = [7, 3, 3];
var chapterNames = ["The Shop", "The Monster of Frankenstein", "It Ends"];
var selectedChapter = false;
var bookTitle = "Mr. Toddle's Magic\nBook Store";

var goto = function(c, p) {
    chapter = c;
    page = p;
    scene = 2;
};


//goto(1, 1);


rectMode(CENTER);
textAlign(CENTER, CENTER);

var mia = function(arr) {
    return mouseX > arr[0] && mouseY > arr[1] && mouseX < arr[2] && mouseY < arr[3];
};
var titlePage = function() {
    background(184, 184, 184);
    
    stroke(0, 221, 255);
    strokeWeight(3);
    fill(19, 49, 148);
    rect(200, 65, 300, 100, 8);
    strokeWeight(1);
    noStroke();
    
    textSize(30);
    fill(0);
    text(bookTitle, 200, 60);
    fill(255, 255, 255);
    text(bookTitle, 201, 62);
    textSize(12);
};

var tableOfContents = function() {
    background(179, 179, 179);
    
    for (var i = 0; i < numOfPages.length; i++) {
        noStroke();
        if (selectedChapter === i) {stroke(0);}
        pushMatrix();
        translate(200, 10 + i * 20);
        fill(255, 255, 255);
        rect(0, 0, 300, 16);
        fill(0);
        textAlign(LEFT, CENTER);
        text("Chapter " + i, -145, 0);
        textAlign(RIGHT, CENTER);
        text(chapterNames[i], 145, 0);
        popMatrix();
    }
    
    stroke(0);
    textAlign(CENTER, CENTER);
    fill(255, 255, 255);
    rect(200, 385, 50, 20);
    fill(0);
    text("Start", 200, 385);
    
};

var upcomingChapter = function() {
    background(0);
};


{
    
{
var c0p0 = function() {
    text("The air was cold and brisk this Winter morning. I didn't mind it much as I had felt so compelled to come and explore this section of town. I passed a aromatic cafe on the corner and deeply inhaled enjoying the rich smell of freshly ground beans. For a moment I even considered stopping there, but inside I knew that was not my destination this morning.\n\nWalking past the tables outside I passed a woman in a red coat. She was enjoying her coffee and a pastry and gave me a polite smile. I smiled back wondering what was supposed to be so important today. Walking past I pulled my overcoat tighter around myself. Hastily I walked along looking and searching for something pulling at me. I had not been in this part of town before, but I knew this was definitely where I was supposed to be.\n\nI turned and looked at my reflection in a store window, and that's when I saw it. Across the street behind me was an older looking building. It seemed about two or three stories high with large windows. In the window nearest the door it held a help wanted sign, but in the reflection the door appeared to be something entirely different. I could make out little bits of light floating around and entering the door, almost like a magical energy.", 10, 20, 380, 390);
    textAlign(CENTER, CENTER);
    
};
var c0p1 = function() {
    text('I knew at once that this must be the place and I looked at the shops name above the door. In a large fancy sign, it read, Mr. Toddles Book Store. I felt the warmth of the shop embrace me as I made my way inside. Large shelves of books towered above me, the scent of old parchment tickled my nose. As I noticed the high ceilings I started to wonder how they managed to keep such a place warm in temperature. Suddenly a voice seemed to boom from behind me.\n\n"Oh good, you must be a customer. It has been awhile since my last visitor." A smaller gentleman had appeared behind me and had seemed to mistake me for a customer. He wore a plain dark blue hoodie embroidered with gold trim, and a pair of matching dark blue sweat pants. His face was weathered, yet vibrant, with a bright twinkle in his eyes, and a warm knowing smile on his lips. "What type of book might you be interested in today", he asked. Instinctively my hand went to my pocket where I kept my wallet. I knew I did not have much money, and was in truth not an actual customer, so I let him know.\n\n"I am sorry sir, I do not have much money today, but I just felt drawn to your book store today. It is a fantastic looking shop, I wish I had more time and money to check it out." I stated. "Oh ho," he said with the twinkle in his eye truly sparkling like a brilliant light bulb.', 10, -15, 380, 390);
    textAlign(CENTER, CENTER);
};
var c0p2 = function() {
    text('"My friend I think you may indeed be in the right place." He looked me from head to toe slowly studying me far closer than even a doctor might. I could feel him scrutinizing so many details about myself, his smile never wavering. "Yes, you will do quite nicely." As he walked to the front of the shop, I heard him ask, "So Mr. Hall, would you indeed like to have more time? I believe that can be done along with helping to increase your finances." As he took down his window sign, I realized I had not yet told him my name. My head swam with more questions than it had ever before and I was truly feeling quite out of my depth. I did not wish to appear foolish before him so I simply played along.\n\n"Oh yes sir, I have always enjoyed reading and learning new things through books. I guess I have always been a bit of a bookworm." I admitted. As he had turned back to face me, I could detect a small wrinkle of detest at the mention of the word, "bookworm." Still, his smile sat calmly upon his face as he looked at me with kind eyes. "Is that so?" he asked. "I believe I may have just the thing that could help us both out. Providing you are willing to work hard and learn things you had not known about before." he said.', 10, -15, 380, 390);
    textAlign(CENTER, CENTER);
};
var c0p3 = function() {
    text('As I pondered the idea, I wondered what exactly he had in mind for me to earn the extra money, and how exactly I was supposed to have more time by working at his shop. "First we must attend to the matter of hiring you to work for me. I have not had many apprentices over the years, but you look worthy." he said. Walking back to the stores front counter he reached underneath the desk and pulled out a large roll of old parchment.\n\n"Just a formality mind you. I wish to hire you Arthur to help me repair some of my older books which have fallen apart over their many years. My name is Steven Toddle and I have spent many years writing and collecting these books. Some of them are of a more sensative nature, but I trust you can be discreet."\n\nI said something my grandfather has used to say to me when I was such a young lad. "I give my word as a scholar and a gentleman." At once the hiring paper began to glow with a white light. My jaw popped open in shock as it grew in brilliance and radiance. "Oh my, I see you are perceptive." he said quickly grabbing my hand and pulling it over the paper. Swiftly he jabbed a sharp small lancet type device into my finger drawing a single drop of blood.', 10, -20, 380, 390);
    textAlign(CENTER, CENTER);
};
var c0p4 = function() {
    text('"That is quite good. Many people can barely see the true world around them, and that is something that can never be taught." I gasped in disbelief as the drop of blood fell onto the parchment. "Oh my, what have I gotten myself into this time?" I wondered. I watched astonished as the drop of blood flared up in a small flame, and when the flame had burned out, my name was written upon the parchment.\n\n"How, " I began before he interupted. "You will work in the back room for now helping to keep it tidy and to hunt down some of the bookworms within. Terrible creatures always crawling through my old books and removing many of the words within. For now you will be hired on a temporary basis, but as you prove yourself to be trustworthy I will gladly pay you more." I realized we had not yet negotiated anything like a rate of pay and I immediately hoped to be getting a decent wage. He reached into his hoodie and withdrew a small pouch. He shook it a little and an emerald the size of a small stone yet perfectly cut fell from within.\n\n"This should cover your first week I think. Now if you would follow me to the room you will be working in." I did a quick calculation in my head on the approximate value of the gem and quickly nodded.', 10, -20, 380, 390);
    textAlign(CENTER, CENTER);
};
var c0p5 = function() {
    text('As he smiled his charming smile he began discussing the duties that would be expected of me. "Some of the words within the books have been chewed a bit, so you will need to fill them in again. Also any bookworms you come across must be dealt with." Opening a large heavy door in the back he ushered me within. I began to wonder how exactly I was supposed to know how to fill them in, when I entered the most fantastic store room I had ever seen.\n\nOn one side sat a large writing desk complete with an ancient ink and quill set that looked almost brand new. It also had some sort of jar full of all manner of plants trees and even tiny farm crops. That was when I saw him. A tiny ape like figure. He was wearing some sort of clothing perhaps made out of the tiny plants within. He seemed to be walking through these plants with familiarity.\n\nJust then a broom passed me by and grabbed my attention. It was sweeping up the floor with much vigor. Also, sitting upon this desk were x small stacks of books. Instinctively Mr. Toddle broke the silence. Pointing to one of the stacks he said, "These books here will need to be organized into their proper catagories. First you will have to inspect them for missing words. While you inspect them you are to be on the lookout for the bookworms that are eating those words off the pages. If you find one you will have to remove it from my store." "How exactly would you like me to remove them sir?" I asked. "Well they are not dangerous to the touch. While they can bite, they only eat the words off the pages, and sometimes a few pages or portions of them." he stated.', 10, -5, 380, 390);
    textAlign(CENTER, CENTER);
};
var c0p6 = function() {
    text('Pointing to the next stack of books he looked me in the eye. "This will be some simple required reading. You are to read on part of your break, and then take an extra long break of 2 hours. You can read them in any order you choose. Any questions you have will be answered but you have to put in the study."\n\nI nodded without hesitation wanting more than anything to be able to work in such a fanciful place. Eyeing the book titles a few of them I knew and had already read, some were new, and a few of the titles were entirely blurry. They were blurred intentionally as to guide the reader as their understanding in complex topics became greater. It all felt so exciting I could hardly wait to get to work.\n\n"Now after you have inspected the books for damages you are to classify them by genre. You fill out the form accordingly and register it within the book. Do you have any questions about the job?" He asked. Looking over the large stack of books that needed sorting, along with the hefty pile of required reading, I did not see how I could have enough time.\n\n"How much exactly am I expected to do each day? I am a studious worker, but even I have my limits." I inquired. "Time will flow quite differently within this room. What you may experience as hours may simply be a few moments outside of the room. Rest assured you will be paid quite well for all of your time." He answered.', 10, -5, 380, 390);
    textAlign(CENTER, CENTER);
};
    } // chapter 0
    
{
var c1p0 = function() {
    text('He left me to my desk assuring me that if I needed any help he would just be nearby working on his own endeavors. I then directed my attention to some required reading. The title on the front said "How To". Nothing more which I found incredibly odd. When I opened it up I found a few chapters named "Stop Bookworms" and "Sort books".\n\nI quickly thumbed to the portion on bookworms. The standard silverfish has a diet consisting of starches and sugars often found in books. It ranges 13-25 mm in length. After a silverfish has fed on enhanced books there is always the chance it can change. If that is the case they can become quite troublesome. Words are their natural weakness. Speaking loudly and firmly the word "Death" will exterminate them. You can then pick them up and dispose of them. It then went on to list ways to spot them within enhanced books. Each book was given a sensor allowing it to detect the certain number of worms within a book. You can then work to repair the damage by replacing the missing words correctly.\n\nWell that seemed easy enough I thought. Putting the "How To" book down close at hand I looked at the first book. It was an enhanced version of Mary Shelly' + "'"+ 's Frankenstein "This should be easy." I mistakenly thought.', 10, 25, 380, 380);
};
var c1p1 = function() {
    text('Looking at the form I quickly filled out the title and began reading and scanning the storybook. The book let me know that a bookworm was detected within and that multiple words were missing, but that a copy of them had been placed within a word bank on the side. I read on and on for what seemed like hours about Frankensteins creation, a life rekindled after its time. It had gone into the village and scared many of the townsfolk. ', 10, 25, 380, 380);
};
var c1p2 = function() {
    
};
} // chapter 1

{
var c2p0 = function() {
    fill(0, 0, 0);
    textSize(12);
    text("This is how it all begins.", 10, 10, 380, 380);
};
var c2p1 = function() {
    
};
var c2p2 = function() {
    
};
} // chapter 2

}

var sceneRunner = function() {
    if (scene === 0) {
        titlePage();
    } else if (scene === 1) {
        tableOfContents();
    } else if (scene === 2) {
        background(255, 255, 255);
        fill(0, 0, 0);
        textAlign(LEFT, CENTER);
        textSize(11);
        if (chapter === 0) {
            switch(page) {
                case 0: c0p0(); break;
                case 1: c0p1(); break;
                case 2: c0p2(); break;
                case 3: c0p3(); break;
                case 4: c0p4(); break;
                case 5: c0p5(); break;
                case 6: c0p6(); break;
            }
        } else if (chapter === 1) {
            switch(page) {
                case 0: c1p0(); break;
                case 1: c1p1(); break;
                case 2: c1p2(); break;
            }
        } else if (chapter === 2) {
            switch(page) {
                case 0: c2p0(); break;
                case 1: c2p1(); break;
                case 2: c2p2(); break;
            }
        }
        if (page === 0) {
            fill(0, 0, 0);
            text(chapterNames[chapter], 200, 30);
        }
        fill(0, 0, 0);
        text("Chapter " + chapter + ", Page " + page, 200, 385);
    } else if (scene === 3) {
        upcomingChapter();
    }
};

draw = function() {
    sceneRunner();
};

mouseClicked = function() {
    if (scene === 0) {
        scene = 1;
    } else if (scene === 1) {
        // println(mouseX + " / " + mouseY);
        for (var i = 0; i < numOfPages.length; i++) {
            if (mia([50, 0 + i * 20, 350, 20 + i * 20])) {
                selectedChapter = i;
            }
        }
        
        if (selectedChapter !== false && mia([175, 375, 225, 395])) {
            chapter = selectedChapter;
            scene = 2;
            page = 0;
        }
    } else if (scene === 2) {
        if (mouseButton === LEFT) {
            if (page < -1 + numOfPages[chapter]) {
                page++;
            } else if (chapter < numOfPages.length-1) {
                page = 0;
                chapter++;
            } else {
                scene = 3;
            }
        } else if (mouseButton === RIGHT) {
            println("goto(" + chapter + ", " + page + ");");
        }
    }
};



































































