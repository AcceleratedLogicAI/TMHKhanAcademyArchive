/*


Generate random information to begin building a city/state.

Random results and possibilities taken from WotC's Dungeon Master's Guide

Because rolling dice over and over for my DM homework is tedious and JS objects are fun

Don't look at the poor-practice variable names please


*/


println("\n\n");

var tables = {
    "Race relations": {
        "Harmony": 10,
        "Tension or rivalry": 4,
        "Racial majority are conquerors": 3,
        "Racial minorities are refugees": 1,
        "Racial majority oppresss minority": 1,
        "Racial minority oppresses majority": 1
    },
    "Ruler's status": {
        "Respected, fair, and just": 5,
        "Feared tyrant": 3,
        "Weakling manipulated by others": 1,
        "Illegitimate ruler, simmering civil war": 1,
        "Ruled or controlled by a powerful monster": 1,
        "Mysterious, anonymous cabal": 1,
        "Contested leadership, open fighting": 1,
        "Cabal seized power openly": 1,
        "Doltish lout": 1,
        "On deathbed, claimants compete for power": 1,
        "Iron-willed but respected": 2,
        "Religious leader": 2
    },
    "Notable traits": {
        "Canals in place of streets": 1,
        "Massive statue or monument": 1,
        "Grand temple": 1,
        "Large fortress": 1,
        "Verdant parks and orchards": 1,
        "River divides town": 1,
        "Major trade center": 1,
        "Headquarters of a powerful family or guild": 1,
        "Population mostly wealthy": 1,
        "Destitute, rundown": 1,
        "Awful smell (tanneries, open sewers)": 1,
        "Center of trade for one specific good": 1,
        "Site of many battles": 1,
        "Site of a mythic or magical event": 1,
        "Important library or archive": 1,
        "Worship of all gods banned": 1,
        "Sinister reputation": 1,
        "Notable library or academy": 1,
        "Site of important tomb or graveyard": 1,
        "Built atop ancient ruins": 1
    },
    "Known for its": {
        "Delicious cuisine": 1,
        "Rude people": 1,
        "Greedy merchants": 1,
        "Artists and writers": 1,
        "Great hero/savior": 1,
        "Flowers": 1,
        "Hordes of beggars": 1,
        "Tough warriors": 1,
        "Dark magic": 1,
        "Decadence": 1,
        "Piety": 1,
        "Gambling": 1,
        "Godlessness": 1,
        "Education": 1,
        "Wines": 1,
        "High fashion": 1,
        "Political intrigue": 1,
        "Powerful guilds": 1,
        "Strong drink": 1,
        "Patriotism": 1
    },
    "Current calamity": {
        "Suspected vampire infestation": 1,
        "New cult seeks converts": 1,
        "Important figure died (murder suspected)": 1,
        "War between rival thieves’ guilds": 1,
        "Plague or famine (sparks riots)": 2,
        "Corrupt officials": 1,
        "Marauding monsters": 2,
        "Powerful wizard has moved into town": 1,
        "Economic depression (trade disrupted)": 1,
        "Flooding": 1,
        "Undead stirring in cemeteries": 1,
        "Prophecy of doom": 1,
        "Brink of war": 1,
        "Internal strife (leads to anarchy)": 1,
        "Besieged by enemies": 1,
        "Scandal threatens powerful families": 1,
        "Dungeon discovered (adventurers flock to town)": 1,
        "Religious sects struggle for power": 1
    },
    "Type of government": {
        "Autocracy - One hereditary ruler wields absolute power. The autocrat either is supported by a well-developed bureaucracy or military or stands as the only authority in an otherwise anarchic society. The dynastic ruler could be immortal or undead. Aundair and Karrnath, two kingdoms in the Eberron campaign setting, have autocrats with royal blood in their veins. Whereas Queen Aurala of Aundair relies on wizards and spies to enforce her will, Kaius, the vampire king of Karrnath, has a formidable army of living and undead soldiers under his command.": 8,
        "Bureaucracy - Various departments compose the government, each responsible for an aspect of rule. The department heads, ministers, or secretaries answer to a figurehead autocrat or council.": 5,
        "Confederacy - Each individual city or town within the confederacy governs itself, but all contribute to a league or federation that promotes (at least in theory) the common good of all member states. Conditions and attitudes toward the central government vary from place to place within the confederacy. The Lords’ Alliance in the Forgotten Realms setting is a loose confederacy of cities, while the Mror Holds in the Eberron campaign setting is a confederacy of allied dwarf clans.": 6,
        "Democracy - Citizens or their elected representatives determine the laws in a democracy. A bureaucracy or military carries out the day-to-day work of government, with positions filled through open elections.": 3,
        "Dictatorship - One supreme ruler holds absolute authority, but his or her rule isn’t necessarily dynastic. In other respects this resembles an autocracy. In the Greyhawk campaign setting, a half-demon named Iuz is the dictator of a conquered land that bears his name.": 5,
        "Feudalism - The typical government of Europe in the Middle Ages, a feudalistic society consists of layers of lords and vassals. The vassals provide soldiers or scutage (payment in lieu of military service) to the lords, who in turn promise protection to their vassals.": 15,
        "Gerontocracy - Elders preside over this society. In some cases, long-lived races such as elves or dragons are entrusted with the leadership of the land.": 2,
        "Hierarchy - A feudal or bureaucratic government where every member, except one, is subordinate to another member. In the Dragonlance campaign setting, the dragonarmies of Krynn form a military hierarchy, with the Dragon Highlords as leaders under the dragon queen Takhisis.": 9,
        "Magocracy - The governing body is composed of spellcasters who rule directly as oligarchs or feudal lords, or participate in a democracy or bureaucracy. Examples include the Red Wizards of Thay in the Forgotten Realms campaign setting and the sorcerer-kings of Athas in the Dark Sun campaign setting.": 3,
        "Matriarchy - This society is governed by the eldest or most important members of one gender. Drow cities are examples of theocratic matriarchies, for each is ruled by a council of drow high priestesses who answer to Lolth, the Demon Queen of Spiders.": 2,
        "Militocracy - Military leaders run the nation under martial law, using the army and other armed forces. A militocracy might be based on an elite group of soldiers, an order of dragon riders, or a league of sea princes. Solamnia, a nation ruled by knights in the Dragonlance campaign setting, falls into this category.": 6,
        "Monarchy - A single hereditary sovereign wears the crown. Unlike the autocrat, the monarch’s powers are limited by law, and the ruler serves as the head of a democracy, feudal state, or militocracy. The kingdom of Breland, in the Eberron campaign setting, has both a parliament that makes laws and a monarch who enforces them.": 10,
        "Oligarchy - A small number of absolute rulers share power, possibly dividing the land into districts or provinces under their control, or jointly ruling together. A group of adventurers who take control of a nation together might form an oligarchy. The Free City of Greyhawk is an oligarchy composed of various faction leaders, with a Lord Mayor as its figurehead.": 4,
        "Patriarchy - This society is governed by the eldest or most important members of one gender. Drow cities are examples of theocratic matriarchies, for each is ruled by a council of drow high priestesses who answer to Lolth, the Demon Queen of Spiders.": 2,
        "Meritocracy - The most intelligent and educated people oversee the society, often with a bureaucracy to handle the day-to-day work of government. In the Forgotten Realms, scholarly monks preside over the fortress-library of Candlekeep, overseen by a master of lore called the Keeper.": 3,
        "Plutocracy - Society is governed by the wealthy. The elite form a ruling council, purchase representation at the court of a figurehead monarch, or rule by default because money is the true power in the realm. Many cities in the Forgotten Realms campaign setting, including Waterdeep and Baldur’s Gate, are plutocracies.": 2,
        "Republic - Government is entrusted to representatives of an established electorate who rule on behalf of the electors. Any democracy in which only landowners or certain classes can vote could be considered a republic.": 7,
        "Satrapy - Conquerors and representatives of another government wield power, ruling the settlement or region as part of a larger empire. The satraps are bureaucrats and military officers, or unusual characters or monsters. The cities of Highport and Suderham in the Greyhawk campaign setting are satrapies controlled by agents of a vicious gang of marauders.": 2,
        "Kleptocracy - This government is composed of groups or individuals primarily seeking wealth for themselves, often at the expense of their subjects. The grasping Bandit Kingdoms in the Greyhawk campaign setting are prime examples. A kingdom run by thieves’ guilds would also fall into this category.": 1,
        "Theocracy - Rulership falls to a direct representative or a collection of agents of a deity. The centers of power in a theocracy are usually located on sacred sites. In the Eberron campaign setting, the nation of Thrane is a theocracy devoted to the Silver Flame, a divine spirit that resides in Thrane’s capital of Flamekeep.": 5
    }
};

var tablesKeys = Object.keys(tables);

for(var i = 0; i < tablesKeys.length; i++) {
    var table = tables[tablesKeys[i]];
    var tableKeys = Object.keys(table);
    var dice = 0;
    var chances = [];
    
    for(var e = 0; e < tableKeys.length; e++) {
        dice += table[tableKeys[e]];
        
        for(var o = 0; o < table[tableKeys[e]]; o++) {
            chances.push(tableKeys[e]);
        }
    }
    
    var diceRoll = Math.floor(random(0, dice));
    println(tablesKeys[i] + ": " + chances[diceRoll] + " (" + (diceRoll + 1) + ")");
}





















