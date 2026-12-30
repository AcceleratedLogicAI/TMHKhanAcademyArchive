//Reason for making this project can be found here: https://www.khanacademy.org/computer-programming/facts-by-boazondacat/6384305346887680?qa_expand_key=ag5zfmtoYW4tYWNhZGVteXJBCxIIVXNlckRhdGEiHmthaWRfMTE0NDYyODIyMzQ2OTA2ODY3ODczNzMzNgwLEghGZWVkYmFjaxiAgNuyitPbCgw&qa_expand_type=reply (Look at the Top Comment's comment thread) 


var frames = ["Why Oh-Noses is the best animal.", "Has semi-colon on his forhead. What other animal has that??? (Thanks JL for bringing that to my attention-)", "Isn't a rutabaga.", "Smartest animal ever.", "Better then me at code", "Acctaully HELPS me with code-", "Is just better like that", "Smiles", "Wait is Oh-Noses even a anima-", "Oh well whatever.", "Is green.", "CAN CHANGE THE SYMBOL ON HIS FORHEAD TO A '?' AT WILL", "I think I'm done ranting now.", "Accutally, no I'm not.", "Oh-Noses exists outside of KA. Trust. Just don't ask questions." ];
var frame = 0;

var bgCol = bgCol || get(20, 20);
filter(INVERT);

var txtCol = txtCol || get(20, 20);

textFont(createFont('monospace'), 25);
textAlign(CENTER, CENTER);

function catLogo(x, y, s, f, r) {image(getImage("creatures/OhNoes-Happy"), 7, 344, 52,50);}


draw = function() {
    background(180, 217, 198);
    fill(3, 0, 3);
    text(frames[frame] || "👍👍👍", 0, 0, 400, 400);
    catLogo(350, 360, 0.5, frameCount * 3);
    if (dist(mouseX, mouseY, 355, 360 - 20) < 75 / 2) {
        cursor('pointer');
    }
    else {
        cursor('default');
    }
};

mouseClicked = function() {
    if (dist(mouseX, mouseY, 355, 360 - 20) < 75 / 2) {
        println("Sub to me?\nhttps://www.khanacademy.org/computer-programming/boazons-subpage/5046304728596480");
    }
    else {
        frame ++;
    }
};

