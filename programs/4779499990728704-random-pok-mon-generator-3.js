// use the up/down arrow keys to scroll.




/**
 *     -To Do-
 * [ ] randomize types
 * [ ] make the distance walked not constantly changing
 * [ ] add random attacks
 * [ ] make everything up-to-date
 * [ ] fix names
 * [ ] best buddy, shadow, etc
 * [ ] fix shiny
 * [ ] add more images other than bulbasaur
 * [ ] add stats and stuff
**/



// info:
//0 number: the number in the pokedex
//1 cp: combat power, I have yet to figure out how to calculate
//2 hp: health points
//3 fast attack: the attack that takes no energy, adds energy to: charged attack, party power
//4 charged attack: the strong attack that has to charge up
//5 shiny: the alternate color of the pokémon, very rare
//6 best buddy: gives bonus if at full buddy level
//7 lucky: when a pokemon is traded, there is a small chance that it will be lucky
//8 name: the name (e.g. "raquaza")
//9 weight: the weight in kilograms
//10 height: the height in meters
//11 size: normal, xs, xxs, xl, xxl
//12 max cp: the max cp of the pokemon, increases with trainer level
//13 stats: the stats of the pokemon, attack, defense, hp. The max is 15 and min is 0. 15, 15, 15 is perfect. 0, 0, 0 is minimum.
//14 shadow: if rescued from Go Rocket member
//15 mega: if it can mega
//16 mega amount



// number(type), cp, hp, fast attack, charged attack, shiny, best buddy, lucky, name, weight (kg), height (meters), size, max cp, stats, shadow
var pokemon = [];


var pokémon = [];

var clicked;
var starDust = 0;
var y = -30;
var keys = [];
var index = 0;
var candy = [];
var candyXL = [];
var numPok = 1000; // number of pokemon (1000 is an estimate)
var mega = [];
for(var i = 0; i < 1000; i++) {
    candy.push(floor(random(0, 1000))); // this should add the right number of candy
}
for(var j = 0; j < 1000; j++) {
    candyXL.push(floor(random(0, 1000))); // this should add the right number of candy
}
for(var j = 0; j < 1000; j++) {
    mega.push(floor(random(0, 1000))); // this should add the right number of candy
}
rectMode(CENTER);

// [name, type]

// types
// 1 = normal
// 2 = fighting
// 3 = flying
// 4 = poison
// 5 = ground
// 6 = rock
// 7 = bug
// 8 = ghost
// 9 = steel
// 10 = fire
// 11 = water
// 12 = grass
// 13 = electric
// 14 = psychic
// 15 = ice
// 16 = dragon
// 17 = dark
// 18 = fairy

var fast_attacks = [
    ["Pound", 1, 7],
    ["Steel Wing", 9, 0],
    ["Charge Beam", 13, 0],
    ["Shadow Claw", 8, 9],
    ["Volt Switch", 13, 14],
    ["Struggle Bug", 7, 0],
    ["Dragon Tail", 16, 0],
    ["Infestation", 7, 0],
    ["Poison Jab", 4, 10],
    ["Rock Smash", 2, 15],
    ["Snarl", 17, 0],
    ["Cut", 1, 0],
    ["Waterfall", 11, 0],
    ["Fury Cutter", 7, 0],
    ["Force Palm", 2, 9],
    ["Spark", 13, 6],
    ["Bullet seed", 12, 8],
    ["Razor Leaf", 12, 13],
    ["Bug Bite", 7, 5],
    ["Zen Headbutt", 14, 12],
    ["Tackle", 1, 5],
    ["Fire Fang", 10, 12],
    ["Hidden Power", 12, 15],
    ["Astonish", 8, 8],
    ["Bubble", 11, 12],
    ["Ice Fang", 15, 12],
    ["Thunder Shock", 13, 5],
    ["Metal Claw", 9, 8],
    ["Splash", 11, 0],
    ["Confusion", 14, 20],
    ["Psycho Cut", 14, 5],
    ["Fire spin", 10, 14],
    ["Ember", 10, 10],
    ["Scratch", 1, 6],
    ["Incinerate", 10, 29],
    ["Smack Down", 6, 16],
    ["Quick Attack", 1, 8],
    ["Air Slash", 3, 14],
    ["Take Down", 1, 8],
    ["Wing Attack", 3, 8],
    ["Vine Whip", 12, 7],
    ["Mud Shot", 5, 5],
    ["Extrasensory", 14, 12],
    ["Counter", 2, 12],
    ["Poison Sting", 4, 5],
    ["Mud-Slap", 5, 18],
    ["Sucker Punch", 17, 7],
    ["Bite", 17, 6],
    ["Charm", 18, 20],
    ["Rock Throw", 6, 12],
    ["Water Gun", 11, 5],
    ["Fairy Wind", 18, 9], 
    ["Dragon Breath", 16, 6],
    ["Bullet Punch", 1, 9],
    ["Yawn", 1, 0],
    ["Water Gun", 11, 3],
    ["Iron Tail", 9, 15],
    ["Hex", 8, 6],
    ["Rollout", 6, 14],
    ["Low Kick", 2, 4],
    ["Feint Attack", 17, 6],
    ["Hidden Power", 4, 15],
    ["Powder Snow", 15, 6],
    ["Acid", 4, 9],
];

var chargedAttacks = [
    ["Dragon Accent", 3, 140],
    ["Thunderbolt", 13, 80],
    ["Draco Meteor", 16, 150],
    ["Hyper Beam", 1, 150],
    ["Future Sight", 14, 120],
    ["Origin Pulse", 11, 130],
    ["Blizzard", 15, 130],
    ["Sand Tomb", 5, 60],
    ["Earthquake", 5, 140],
    ["Dazzling Gleam", 18, 100],
    ["Percipice Blades", 5, 130],
    ["Sludge Bomb", 4, 80],
    ["Fire Blast", 10, 140],
    ["Skull Bash", 1, 130],
    ["Aura Sphere", 2, 90],
    ["Spacial Rend", 16, 160],
    ["Giga Impact", 1, 200],
    ["Glaciate", 15, 160],
    ["Roar of Time", 16, 160],
    ["Close Combat", 2, 100],
    ["Thunder Punch", 13, 45],
    ["Dark Pulse", 17, 80],
    ["Crunch", 17, 70],
    ["Avalanche", 15, 90],
    ["Rock Slide", 6, 80],
    ["Power Gem", 6, 80],
    ["Rock Tomb", 6, 70],
    ["Body Slam", 1, 50],
    ["Leaf Blade", 12, 70],
    ["Flash Cannon", 9, 100],
    ["Solar Beam", 12, 180],
    ["Psyshock", 14, 65],
    ["Outrage", 16, 110],
    ["Fell Stinger", 7, 50],
    ["Brick Break", 2, 40],
    ["Focus Blast", 2, 140],
    ["Sky Attack", 3, 80],
    ["Nature's Madness", 18, 90],
    ["Hydro Pump", 11, 130],
    ["Thunder", 13, 100],
    ["Heavy Slam", 9, 70],
    ["Psychic Fangs", 14, 30],
    ["Frustration", 1, 10],
    ["Wild Charge", 13, 90],
    ["Discharge", 13, 65],
    ["Ice Beam", 15, 90],
    ["Flamethrower", 10, 70],
    ["Low Sweep", 2, 40],
    ["Shadow Force", 8, 140],
    ["X-Scissor", 7, 45],
    ["Heat Wave", 10, 95],
    ["Lunge", 7, 55],
    ["Fusion Flare", 10, 140],
    ["Psychic", 14, 90],
    ["Return", 1, 35],
    ["Breaking Swipe", 16, 35],
    ["Sandsear Storm", 5, 140],
    ["Sacred Sword", 2, 55],
    ["Stone Edge", 6, 100],
    ["Sacred Fire", 10, 120],
    ["Dynamic Punch", 2, 90],
    ["Blast Burn", 10, 110],
    ["Dragon Claw", 16, 50],
    ["Ancient Power", 6, 70],
    ["Water Pulse", 11, 70],
    ["", 1, 0],
]; // 1234



// MAKE SURE TO ONLY CAPITALLIZE THE FIRST LETTER!!!
// {
pokémon[1] = "BULBASAUR";
pokémon[2] = "IVYSAUR";
pokémon[3] = "VENUSAUR";
pokémon[4] = "CHARMANDER";
pokémon[5] = "CHARMELEON";
pokémon[6] = "CHARIZARD";
pokémon[7] = "SQUIRTLE";
pokémon[8] = "Wartortle";
pokémon[9] = "Blastoise";
pokémon[10] = "Caterpie";
pokémon[11] = "Metapod";
pokémon[12] = "Butterfree";
pokémon[13] = "Weedle";
pokémon[14] = "Kakuna";
pokémon[15] = "Beedrill";
pokémon[16] = "Pidgey";
pokémon[17] = "Pidgeotto";
pokémon[18] = "Pidgeot";
pokémon[19] = "Rattata";
pokémon[20] = "Raticate";
pokémon[21] = "Spearow";
pokémon[22] = "Fearow";
pokémon[23] = "Ekans";
pokémon[24] = "Arbok";
pokémon[25] = "Pikachu";
pokémon[26] = "Raichu";
pokémon[27] = "Sandshrew";
pokémon[28] = "Sandslash";
pokémon[29] = "Nidoran";
pokémon[30] = "Nidorina";
pokémon[31] = "Nidoqueen";
pokémon[32] = "Nidoran";
pokémon[33] = "Nidorino";
pokémon[34] = "Nidoking";
pokémon[35] = "Clefairy";
pokémon[36] = "Clefable";
pokémon[37] = "Vulpix";
pokémon[38] = "Ninetails";
pokémon[39] = "Jigglypuff";
pokémon[40] = "Wigglytuff";
pokémon[41] = "Zubat";
pokémon[42] = "Golbat";
pokémon[43] = "Oddish";
pokémon[44] = "Gloom";
pokémon[45] = "Vileplume";
pokémon[46] = "Paras";
pokémon[47] = "Parasect";
pokémon[48] = "Venonat";
pokémon[49] = "Venomoth";
pokémon[50] = "Diglett";
pokémon[51] = "Dugtrio";
pokémon[52] = "Meowth";
pokémon[53] = "Persian";
pokémon[54] = "Psyduck";
pokémon[55] = "Golduck";
pokémon[56] = "Mankey";
pokémon[57] = "Primeape";
pokémon[58] = "Growlithe";
pokémon[59] = "Arcanine";
pokémon[60] = "Poliwag";
pokémon[61] = "Poliwhirl";
pokémon[62] = "Poliwrath";
pokémon[63] = "Abra";
pokémon[64] = "Kadabra";
pokémon[65] = "Alakazam";
pokémon[66] = "Machop";
pokémon[67] = "Machoke";
pokémon[68] = "Machamp";
pokémon[69] = "Bellsprout";
pokémon[70] = "Weepinbell";
pokémon[71] = "Victreebel";
pokémon[72] = "Tenticool";
pokémon[73] = "Tenticruel";
pokémon[74] = "Geodude";
pokémon[75] = "Graveler";
pokémon[76] = "Golem";
pokémon[77] = "Ponyta";
pokémon[78] = "Rapidash";
pokémon[79] = "Slowpoke";
pokémon[80] = "Slowbro";
pokémon[81] = "Magnemite";
pokémon[82] = "Magneton";
pokémon[83] = "Farfetch'd";
pokémon[84] = "Doduo";
pokémon[85] = "Dodrio";
pokémon[86] = "Seel";
pokémon[87] = "Dewgong";
pokémon[88] = "Grimer";
pokémon[89] = "Muk";
pokémon[90] = "Shellder";
pokémon[91] = "Cloyster";
pokémon[92] = "Ghastly";
pokémon[93] = "Haunter";
pokémon[94] = "Gengar";
pokémon[95] = "Onix";
pokémon[96] = "Drowzee";
pokémon[97] = "Hypno";
pokémon[98] = "Krabby";
pokémon[99] = "Kingler";
pokémon[100] = "Voltorb";
pokémon[101] = "Electrode";
pokémon[102] = "Exeggcute";
pokémon[103] = "Exegguter";
pokémon[104] = "Cubone";
pokémon[105] = "Marowak";
pokémon[106] = "Hitmonlee";
pokémon[107] = "Hitmonchan";
pokémon[108] = "Lickitung";
pokémon[109] = "Koffing";
pokémon[110] = "Weezing";
pokémon[111] = "Rhyhorn";
pokémon[112] = "Rhydon";
pokémon[113] = "Chancey";
pokémon[114] = "Tangela";
pokémon[115] = "Kangaskhan";
pokémon[116] = "Horsea";
pokémon[117] = "Seadra";
pokémon[118] = "Goldeen";
pokémon[119] = "Seaking";
pokémon[120] = "STARYU";
pokémon[121] = "STARMIE";
pokémon[122] = "MR. MIME";
pokémon[123] = "SCYTHER";
pokémon[124] = "JINX";
pokémon[125] = "ELECTABUZZ";
pokémon[126] = "MAGMAR";
pokémon[127] = "PINSIR";
pokémon[128] = "TAUROS";
pokémon[129] = "MAGIKARP";
pokémon[130] = "GYRADOS";
pokémon[131] = "LAPRAS";
pokémon[132] = "DITTO";
pokémon[133] = "EEVEE";
pokémon[134] = "VAPOREON";
pokémon[135] = "JOLTEON";
pokémon[136] = "FLAREON";
pokémon[137] = "PORYGON";
pokémon[138] = "OMANYTE";
pokémon[139] = "OMASTAR";
pokémon[140] = "KABUTO";
pokémon[141] = "KABUTOPS";
pokémon[142] = "AERODACTLY";
pokémon[143] = "SNORLAX";
pokémon[144] = "ARTICUNO";
pokémon[145] = "ZAPDOS";
pokémon[146] = "MOLTRES";
pokémon[147] = "DRATINI";
pokémon[148] = "DRAGONAIR";
pokémon[149] = "DRAGONITE";
pokémon[150] = "Mewtwo";
pokémon[151] = "Mew";

// REGION 2

pokémon[152] = "CHIKORITA";
pokémon[153] = "BAYLEEF";
pokémon[154] = "MEGINUM";
pokémon[155] = "CYNDAQUIL";
pokémon[156] = "QUILAVA";
pokémon[157] = "TYPHLOSION";
pokémon[158] = "TOTODILE";
pokémon[159] = "CROCONAW";
pokémon[160] = "FERALIGATR";
pokémon[161] = "SENTRET";
pokémon[162] = "FURRET";
pokémon[163] = "HOOTHOOT";
pokémon[164] = "NOCTOWL";
pokémon[165] = "LEDYBA";
pokémon[166] = "LEDIAN";
pokémon[167] = "SPINARAK";
pokémon[168] = "ARIADOS";
pokémon[169] = "CROBAT";
pokémon[170] = "CHINCHOU";
pokémon[171] = "LANTURN";
pokémon[172] = "PICHU";
pokémon[173] = "CLEFFA";
pokémon[174] = "IGGLYBUFF";
pokémon[175] = "TOGEPI";
pokémon[176] = "TOGETIC";
pokémon[177] = "NATU";
pokémon[178] = "XATU";
pokémon[179] = "MAREEP";
pokémon[180] = "FLAAFFY";
pokémon[181] = "AMPHAROS";
pokémon[182] = "BELLOSSOM";
pokémon[183] = "MARILL";
pokémon[184] = "AZUMARILL";
pokémon[185] = "SUDOWOODO";
pokémon[186] = "POLITŒD";
pokémon[187] = "HOPPIP";
pokémon[188] = "SKIPLOOM";
pokémon[189] = "JUMPLUFF";
pokémon[190] = "AIPOM";
pokémon[191] = "SUNKERN";
pokémon[192] = "SUNFLORA";
pokémon[193] = "YANMA";
pokémon[194] = "WOOPER";
pokémon[195] = "QUAGSIRE";
pokémon[196] = "ESPEON";
pokémon[197] = "UMBREON";
pokémon[198] = "MURKROW";
pokémon[199] = "SLOWKING";
pokémon[200] = "MISDREAVIUS";
pokémon[201] = "UNOWN";
pokémon[202] = "WOOBUFFET";
pokémon[203] = "GIRAFARIG";
pokémon[204] = "PINECO";
pokémon[205] = "FORRETRESS";
pokémon[206] = "DUNSPARCE";
pokémon[207] = "GLIGAR";
pokémon[208] = "STEELIX";
pokémon[209] = "SNUBBULL";
pokémon[210] = "GRANDBULL";
pokémon[211] = "QWILFISH";
pokémon[212] = "SCIZOR";
pokémon[213] = "SHUCKLE";
pokémon[214] = "HERACROSS";
pokémon[215] = "SNEASEL";
pokémon[216] = "TEDDIURSA";
pokémon[217] = "URSARING";
pokémon[218] = "SLUGMA";
pokémon[219] = "MAGCARGO";
pokémon[220] = "SWINUB";
pokémon[221] = "PILOSWINE";
pokémon[222] = ""; // I DON'T KNOW
pokémon[223] = "REMORIAD";
pokémon[224] = "OCTILLERY";
pokémon[225] = "DELIBIRD";
pokémon[226] = "MANTINE";
pokémon[227] = "SKARMORY";
pokémon[228] = "HOUNDOUR";
pokémon[229] = "HOUNDOOM";
pokémon[230] = ""; // I DON'T KNOW
pokémon[231] = "PHANPY";
pokémon[232] = "DONPHAN";
pokémon[233] = "PORYGON2";
pokémon[234] = "STANTLER";
pokémon[235] = "SMEARGLE";
pokémon[236] = "TYROGUE";
pokémon[237] = "HITMONTOP";
pokémon[238] = "SMOOCHUM";
pokémon[239] = "ELEKID";
pokémon[240] = "MAGBY";
pokémon[241] = "MILTANK";
pokémon[242] = "BLISSEY";
pokémon[243] = "RAIKOU";
pokémon[244] = "ENTEI";
pokémon[245] = "SUICUNE";
pokémon[246] = "LARVITAR";
pokémon[247] = "PUPITAR";
pokémon[248] = "TYRANITAR";
pokémon[249] = "LUGIA";
pokémon[250] = "HO-OH";
pokémon[251] = "CELEBI";

// REGION 3

pokémon[252] = "TREECKO";
pokémon[253] = "GROVYLE";
pokémon[254] = "SCEPTILE";
pokémon[255] = "TORCHIC";
pokémon[256] = "COMBUSKEN";
pokémon[257] = "BLAZIKEN";
pokémon[258] = "MUDKIP";
pokémon[259] = "MARSHTOMP";
pokémon[260] = "SWAMPERT";
pokémon[261] = "POOCHYENA";
pokémon[262] = "MIGHTYENA";
pokémon[263] = "ZIGZAGOON";
pokémon[264] = "LINOONE";
pokémon[265] = "WURMPLE";
pokémon[266] = "SILCOON";
pokémon[267] = "BEAUTIFLY";
pokémon[268] = "CASCOON";
pokémon[269] = "DUSTOX";
pokémon[270] = "LOTAD";
pokémon[271] = "LOMBRE";
pokémon[272] = "LUDICOLO";
pokémon[273] = "SEEDOT";
pokémon[274] = "NUZLEAF";
pokémon[275] = "SHIFTRY";
pokémon[276] = "TAILLOW";
pokémon[277] = "SWELLOW";
pokémon[278] = "WINGULL";
pokémon[279] = "PELIPPER";
pokémon[280] = "RALTS";
pokémon[281] = "KIRLIA";
pokémon[282] = "GARDEVOIR";
pokémon[283] = "SURSKIT";
pokémon[284] = "MASQUERAIN";
pokémon[285] = "SHROOMISH";
pokémon[286] = "BRELOOM";
pokémon[287] = "SLAKOTH";
pokémon[288] = "VIGOROTH";
pokémon[289] = "SLAKING";
pokémon[290] = "NINCADA";
pokémon[291] = "NINJASK";
pokémon[292] = "SHEDNINJA";
pokémon[293] = "WHISMUR";
pokémon[294] = "LOUDRED";
pokémon[295] = "EXPLOUD";
pokémon[296] = "MAKUHITA";
pokémon[297] = "HARIYAMA";
pokémon[298] = "AZURILL";
pokémon[299] = "NOSEPASS";
pokémon[300] = "SKITTY";
pokémon[301] = "DELCATTY";
pokémon[302] = "SABLEYE";
pokémon[303] = "MAWILE";
pokémon[304] = "ARON";
pokémon[305] = "LAIRON";
pokémon[306] = "AGGRON";
pokémon[307] = "MEDITITE";
pokémon[308] = "MEDICHAM";
pokémon[309] = "ELECTRIKE";
pokémon[310] = "MANECITRIC";
pokémon[311] = "PLUSLE";
pokémon[312] = "MINUN";
pokémon[313] = "VOLBEAT";
pokémon[314] = "ILLUMISE";
pokémon[315] = "ROSELIA";
pokémon[316] = "GULPIN";
pokémon[317] = "SWALOT";
pokémon[318] = "CARVANHA";
pokémon[319] = "SHARPEDO";
pokémon[320] = "WAILMER";
pokémon[321] = "WAILORD";
pokémon[322] = "NUMEL";
pokémon[323] = "CAMERUPT";
pokémon[324] = "TORKOAL";
pokémon[325] = "SPOINK";
pokémon[326] = "GRUMPIG";
pokémon[327] = "SPINDA";
pokémon[328] = "TRAPINCH";
pokémon[329] = "VIBRAVA";
pokémon[330] = "FLYGON";
pokémon[331] = "CACNEA";
pokémon[332] = "CACTURNE";
pokémon[333] = "SWABLU";
pokémon[334] = "ALTARIA";
pokémon[335] = "ZANGOOSE";
pokémon[336] = "SEVIPER";
pokémon[337] = "LUNATONE";
pokémon[338] = "SOLROCK";
pokémon[339] = "BARBOACH";
pokémon[340] = "WHISHCASH";
pokémon[341] = "CORPHISH";
pokémon[342] = "CRAWDAUNT";
pokémon[343] = "BALTOY";
pokémon[344] = "CLAYDOL";
pokémon[345] = "LILEEP";
pokémon[346] = "CRADILY";
pokémon[347] = "ANORITH";
pokémon[348] = "ARMALDO";
pokémon[349] = "FEEBAS";
pokémon[350] = "MILOTIC";
pokémon[351] = "CASTFORM";
pokémon[352] = "KEKLEON";
pokémon[353] = "SHUPPET";
pokémon[354] = "BANETTE";
pokémon[355] = "DUSKULL";
pokémon[356] = "DUSCLOPS";
pokémon[357] = "TROPIUS";
pokémon[358] = "CHIMECHO";
pokémon[359] = "ABSOL";
pokémon[360] = "WYNAUT"; // WHY NOT?
pokémon[361] = "SNORUNT";
pokémon[362] = "GLALIE";
pokémon[363] = "SPHEAL";
pokémon[364] = "SEALEO";
pokémon[365] = "WALREIN";
pokémon[366] = "CLAMPERL";
pokémon[367] = ""; // CLAMPERL EVOLUTION 1
pokémon[368] = ""; // CLAMPERL EVOLUTION 2
pokémon[369] = "REICANTH";
pokémon[370] = "LUVDISC";
pokémon[371] = "BAGON";
pokémon[372] = "SHELGON";
pokémon[373] = "SALAMENCE";
pokémon[374] = "BELDUM";
pokémon[375] = "METANG";
pokémon[376] = "METAGROSS";
pokémon[377] = "REGIROCK";
pokémon[378] = "REGICE";
pokémon[379] = "REGISTEEL";
pokémon[380] = "LATIAS";
pokémon[381] = "LATIOS";
pokémon[382] = "KYOGRE";
pokémon[383] = "GROUDON";
pokémon[384] = "Rayquaza";
pokémon[385] = "JIRACHI";


// REGION 4    
pokémon[386] = "I don't know?"; // not sure of the region

pokémon[387] = "TURTWIG";
pokémon[388] = "GROTLE";
pokémon[389] = "TORTERRA";
pokémon[390] = "CHIMCHAR";
pokémon[391] = "MONFERNO";
pokémon[392] = "INFERNAPE";
pokémon[393] = "PIPLUP";
pokémon[394] = "PRINPLUP";
pokémon[395] = "EMPOLEON";
pokémon[396] = "STARLY";
pokémon[397] = "STARAVIA";
pokémon[398] = "STARAPTOR"; // SCRAPTOR
pokémon[399] = "BIDOOF";
pokémon[400] = "BIBAREL";
pokémon[401] = "KRICKETOT";
pokémon[402] = "KRICKETUNE";
pokémon[403] = "SHINX";
pokémon[404] = "LUXIO";
pokémon[405] = "LUXRAY";
pokémon[406] = "BUDEW";
pokémon[407] = "ROSERADE";
pokémon[408] = "CRANIDOS";
pokémon[409] = "RAMPARDOS";
pokémon[410] = "SHIELDON";
pokémon[411] = "BLASTIODON";
pokémon[412] = "BURMY";
pokémon[413] = "WORMADAM";
pokémon[414] = "MOTHINM";
pokémon[415] = "COMBEE";
pokémon[416] = "VESPIQUEN";
pokémon[417] = "PACHIRISU";
pokémon[418] = "BUZEL";
pokémon[419] = "FLOATZEL";
pokémon[420] = "CERUBI";
pokémon[421] = "CHERRIM";
pokémon[422] = "SHELLOS";
pokémon[423] = "I DON'T KNOW?";
pokémon[424] = "AMBIPOM";
pokémon[425] = "DRIFLOON";
pokémon[426] = "DRIFBLIM";
pokémon[427] = "BUNEARY";
pokémon[428] = "LOPUNNY";
pokémon[429] = "MISMAGIUS";
pokémon[430] = "HONCHKROW";
pokémon[431] = "GLAMEOW";
pokémon[432] = "PURUGLY";
pokémon[433] = "CHIGNLING";
pokémon[434] = "STUNKY";
pokémon[435] = "SKUNTANK"; // SKUNKTANK
pokémon[436] = "BRONZOR";
pokémon[437] = "BRONZONG";
pokémon[438] = "BONSLY";
pokémon[439] = "???";
pokémon[440] = "HAPPINY";
pokémon[441] = "CHATOT";
pokémon[442] = "SPIRITOMB";
pokémon[443] = "GIBLE";
pokémon[444] = "GABITE";
pokémon[445] = "GARCHOMP";
pokémon[446] = "MUNCHLAX";
pokémon[447] = "RIOLU";
pokémon[448] = "LUCARIO";
pokémon[449] = "HIPPOPOTAS";
pokémon[450] = "HIPPOWDON";
pokémon[451] = "Skorupi";
pokémon[452] = "Drapion";
pokémon[453] = "Croagunk"; // actually, I'm just going to capps the first letter
pokémon[454] = "Toxicroak";
pokémon[455] = "Carnivine";
pokémon[456] = "Finneon";
pokémon[457] = "Lumineon";
pokémon[458] = "???";
pokémon[459] = "Snover";
pokémon[460] = "Abomasnow";
pokémon[461] = "Weavile";
pokémon[462] = "Magnezone";
pokémon[463] = "Lickilicki";
pokémon[464] = "Rhyperior";
pokémon[465] = "Tangrowth";
pokémon[466] = "Electivire";
pokémon[467] = "Magmortar";
pokémon[468] = "Togekiss";
pokémon[469] = "Yanmega";
pokémon[470] = "Leafeon";
pokémon[471] = "Glaceon";
pokémon[472] = "Gliscor";
pokémon[473] = "Mamoswine";
pokémon[474] = "Porygon-Z";
pokémon[475] = "Gallade";
pokémon[476] = "Probopass";
pokémon[477] = "Dusknoir";
pokémon[478] = "Froslass";
pokémon[479] = "Rotom";
pokémon[480] = "Uxie";
pokémon[481] = "Mesprit";
pokémon[482] = "Azelf";
pokémon[483] = "Dialga";
pokémon[484] = "Palkia";
pokémon[485] = "Heatran";
pokémon[486] = "Regigigas";
pokémon[487] = "Giratina";
pokémon[488] = "Cresselia";


pokémon[491] = "Darkrai";
pokémon[492] = "Shaymin";
pokémon[493] = "";
pokémon[494] = "Victini"; // 1st law of THERMODYNAMICS!!!!!

// region 5

pokémon[495] = "Snivy";
pokémon[496] = "Servine";
pokémon[497] = "Serperior";
pokémon[498] = "Tepig";
pokémon[499] = "Pignite";
pokémon[500] = "Embroar";
pokémon[501] = "Oshawott";
pokémon[502] = "Dewott";
pokémon[503] = "Samurott";
pokémon[504] = "Patrat";
pokémon[505] = "Whatchog";
pokémon[506] = "Lillipup";
pokémon[507] = "Herdier";
pokémon[508] = "Stoutland";
pokémon[509] = "Purrloin";
pokémon[510] = "Liepard";
pokémon[511] = "Pansage";
pokémon[512] = "Simmisage";
pokémon[513] = "Pansear";
pokémon[514] = "???"; // Simisear???
pokémon[515] = "Panpour";
pokémon[516] = "Simipour";
pokémon[517] = "Munna";
pokémon[518] = "Musharna";
pokémon[519] = "Pidove";
pokémon[520] = "Tranquill";
pokémon[521] = "Unfezant"; // Unfreezant
pokémon[522] = "Blitzle";
pokémon[523] = "Zeebstrika";
pokémon[524] = "Roggenrola";
pokémon[525] = "Boldore";
pokémon[526] = "Gigalith";
pokémon[527] = "Woobat"; // Wombat
pokémon[528] = "Swoobat";
pokémon[529] = "Drillbur";
pokémon[530] = "Excadrill";
pokémon[531] = "Audino";
pokémon[532] = "Timburr";
pokémon[533] = "Gurdurr";
pokémon[534] = "Conkeldurr";
pokémon[535] = "Tympole";
pokémon[536] = "Plapitoad";
pokémon[537] = "Sismitoad";
pokémon[538] = "Throh";
pokémon[539] = "Sawk";
pokémon[540] = "Sewaddle";
pokémon[541] = "Swadloon";
pokémon[542] = "Leavanny"; // Giovanni???
pokémon[543] = "Venipede";
pokémon[544] = "Whirlipede";
pokémon[545] = "???";
pokémon[546] = "Cottonee";
pokémon[547] = "Whimsicott";
pokémon[548] = "Ptilil";
pokémon[549] = "Lilligant";
pokémon[550] = "Basculin";
pokémon[551] = "Sandile";
pokémon[552] = "Krokorok";
pokémon[553] = "Krookodile";
pokémon[554] = "Darumaka";
pokémon[555] = "Darmanitan";
pokémon[556] = "Maractus";
pokémon[557] = "Dwebble";
pokémon[558] = "Crustle";
pokémon[559] = "Scraggy"; // Mr. Pants ;)
pokémon[560] = "Scrafty";
pokémon[561] = "Sigilyph";
pokémon[562] = "Yamask";
pokémon[563] = "Cofarigus";
pokémon[564] = "Tirtouga";
pokémon[565] = "Carrcosta";
pokémon[566] = "Achen";
pokémon[567] = "Archeops";
pokémon[568] = "Trubbish";
pokémon[569] = "Garbodor";
pokémon[570] = "Zorua"; // Oh!? Ditto was caught!
pokémon[571] = "Zoroark";
pokémon[572] = "Minccino";
pokémon[573] = "Cinccino";
pokémon[574] = "Gothita";
pokémon[575] = "Gothorita";
pokémon[576] = "Gothitelle";
pokémon[577] = "Solosis";
pokémon[578] = "Duosion";
pokémon[579] = "Reuniclus";
pokémon[580] = "Ducklett";
pokémon[581] = "Swanna";
pokémon[582] = "Vanillite";
pokémon[583] = "Vanillish";
pokémon[584] = "Vanilluxe";
pokémon[585] = "Deerling";
pokémon[586] = "Sawsbuck";
pokémon[587] = "Emolga";
pokémon[588] = "Karrablast";
pokémon[589] = "Escavalier";
pokémon[590] = "Foongus";
pokémon[591] = "Amoongus";
pokémon[592] = "Frillish";
pokémon[593] = "Jellicent";
pokémon[594] = "Alomomola";
pokémon[595] = "Joltic";
pokémon[596] = "Galvantula";
pokémon[597] = "Ferroseed";
pokémon[598] = "Ferrothorn";
pokémon[599] = "Klink";
pokémon[600] = "Klang"; // Gearon
pokémon[601] = "Klinklang";
pokémon[602] = "Tynamo";
pokémon[603] = "Eelektrik";
pokémon[604] = "Eelektross";
pokémon[605] = "Elgyem";
pokémon[606] = "Beheeyem";
pokémon[607] = "Litwick";
pokémon[608] = "Lampent";
pokémon[609] = "Chandelure";
pokémon[610] = "Axew";
pokémon[611] = "Fraxure";
pokémon[612] = "Haxorus";
pokémon[613] = "Cubchoo";
pokémon[614] = "Beartic";
pokémon[615] = "Cryogonal";
pokémon[616] = "Shelmet";
pokémon[617] = "Accelgor";
pokémon[618] = "Stunfisk";
pokémon[619] = "Meinfoo";
pokémon[620] = "Meinshao";
pokémon[621] = "Druddigon";
pokémon[622] = "Golett";
pokémon[623] = "Golurk"; // Gol-urk
pokémon[624] = "Pawniard";
pokémon[625] = "Bisharp";
pokémon[626] = "Bouffalant";
pokémon[627] = "Rufflet";
pokémon[628] = "Braviary";
pokémon[629] = "Vullaby";
pokémon[630] = "Mandibuzz";
pokémon[631] = "Heatmor";
pokémon[632] = "Durant";
pokémon[633] = "Deino";
pokémon[634] = "Zweilous";
pokémon[635] = "Hydeigon"; // Hydrogen
pokémon[636] = "Larvesta";
pokémon[637] = "Volcarona";
pokémon[638] = "???"; // cobalian???
pokémon[639] = "Terrakion";
pokémon[640] = "Virizion";
pokémon[641] = "Tornadus";
pokémon[642] = "Thunderus";
pokémon[643] = "Reshiram";
pokémon[644] = "Zekrom";
pokémon[645] = "Landourus";
pokémon[646] = "Kyurem";
pokémon[647] = "???";
pokémon[648] = "Meloetta"; // Meltan
pokémon[649] = "Genesect";

// region 6

pokémon[650] = "Chespin";
pokémon[651] = "Quilladin";
pokémon[652] = "Chesnaught";
pokémon[653] = "Fennekin";
pokémon[654] = "Braixen";
pokémon[655] = "Delphox";
pokémon[656] = "Froakie";
pokémon[657] = "Frogadier";
pokémon[658] = "Greninja"; // Radiant!
pokémon[659] = "Bunnelby";
pokémon[660] = "Diggersby";
pokémon[661] = "Fletchling";
pokémon[662] = "Fletchinder";
pokémon[663] = "Talonflame"; // Fire bird! Hmmmm...
pokémon[664] = "Scatterbug";
pokémon[665] = "Spewpa";
pokémon[666] = "Vivillon"; // see medals
pokémon[667] = "Litleo";
pokémon[668] = "Pyroar";
pokémon[669] = "Flabébé";
pokémon[670] = "Floette";
pokémon[671] = "Florges";
pokémon[672] = "???";
pokémon[673] = "???";
pokémon[674] = "Pancham";
pokémon[675] = "Pangoro";
pokémon[676] = "Furfrou";
pokémon[677] = "Esperr";
pokémon[678] = "Meowstic";
pokémon[679] = "???";
pokémon[680] = "???";
pokémon[681] = "???";
pokémon[682] = "Spritzee";
pokémon[683] = "Aromatisse";
pokémon[684] = "Swirlix";
pokémon[685] = "Slurpuff";
pokémon[686] = "Inkay";
pokémon[687] = "Malamar";
pokémon[688] = "Binacle";
pokémon[689] = "Barbaracle";
pokémon[690] = "Skrelp";
pokémon[691] = "Dragalge";
pokémon[692] = "Clauncher";
pokémon[693] = "???";
pokémon[694] = "Helioptile";
pokémon[695] = "Heliolisk";
pokémon[696] = "Tyrunt";
pokémon[697] = "Tyrantrum";
pokémon[698] = "Amaura";
pokémon[699] = "Aurorus";
pokémon[700] = "Sylveon";
pokémon[701] = "Hawlucha";
pokémon[702] = "Dedenne";
pokémon[703] = "Carbink";
pokémon[704] = "Goomy";
pokémon[705] = "Sliggoo";
pokémon[706] = "Goodra";
pokémon[707] = "???";
pokémon[708] = "Phantump";
pokémon[709] = "Trevenant";
pokémon[710] = "Pumpkaboo"; // Pikaboo?
pokémon[711] = "Gourgeist";
pokémon[712] = "Bergmite";
pokémon[713] = "Avalugg";
pokémon[714] = "Noibat";
pokémon[715] = "Noivern";
pokémon[716] = "Xerneas";
pokémon[717] = "Yvetal"; // yu-vet-al
pokémon[718] = "Zygarde";
pokémon[719] = "Diancie";
pokémon[720] = "Hoopa"; // UNBOUND!!!

// region 7

pokémon[721] = "???";

pokémon[722] = "Rowlet";
pokémon[723] = "Dartrix";
pokémon[724] = "Decidueye"; // The deciguous tree!
pokémon[725] = "Litten";
pokémon[726] = "Torracat";
pokémon[727] = "Incineroar";
pokémon[728] = "Popplio";
pokémon[729] = "Brionne";
pokémon[730] = "Primarina";
pokémon[731] = "Pikipek"; // Bane of grammar
pokémon[732] = "Trumbeak";
pokémon[733] = "Toucannon";
pokémon[734] = "Yungoos";
pokémon[735] = "Gumshoos"; // gum shoes?
pokémon[736] = "Grubbin";
pokémon[737] = "Charjabug";
pokémon[738] = "Vikavolt"; // Volt Switch + Crunch = GOOD!!!
pokémon[739] = "Crabrawler";
pokémon[740] = "Crabominable";
pokémon[741] = "Oricorio";
pokémon[742] = "Cuitiefly"; // XXS!!!
pokémon[743] = "Ribombee";
pokémon[744] = "Rockruff";
pokémon[745] = "Lycanroc";
pokémon[746] = "???";
pokémon[747] = "Mareanie";
pokémon[748] = "Toxapex";
pokémon[749] = "???";
pokémon[750] = "???";
pokémon[751] = "Dewpider";
pokémon[752] = "Araquanid";
pokémon[753] = "Fomantis";
pokémon[754] = "Lurantis";
pokémon[755] = "Morelull";
pokémon[756] = "Shiinotic";
pokémon[757] = "Salandit";
pokémon[758] = "???";
pokémon[759] = "Stufful";
pokémon[760] = "Bewear"; // bare-ware
pokémon[761] = "Bounsweet";
pokémon[762] = "Steenee";
pokémon[763] = "Tsareena";
pokémon[764] = "???";
pokémon[765] = "Oranguru";
pokémon[766] = "Passimian";
pokémon[767] = "Wimpod"; // Beat a Latias?!?!
pokémon[768] = "Golisopod";
pokémon[769] = "Sandygast";
pokémon[770] = "Palossand";
pokémon[771] = "???";
pokémon[772] = "???";
pokémon[773] = "???";
pokémon[774] = "???";
pokémon[775] = "Komala";
pokémon[776] = "Turtonator";
pokémon[777] = "Togedemaru";
pokémon[778] = "???";
pokémon[779] = "Bruxish";
pokémon[780] = "Drampa";
pokémon[781] = "???";
pokémon[782] = "Jangmmo-o";
pokémon[783] = "Hakamo-o";
pokémon[784] = "Kommo-o";
pokémon[785] = "Tapu Koko"; // sourkrout
pokémon[786] = "Tapu Lele";
pokémon[787] = "Tapu Bulu";
pokémon[788] = "Tapu Fini";
pokémon[789] = "Cosmog";
pokémon[790] = "Cosmoem";
pokémon[791] = "Solgaleo";
pokémon[792] = "Lunala";
pokémon[793] = "Nihilego"; // nehigo
pokémon[794] = "Buzzwole";
pokémon[795] = "Pheromosa";
pokémon[796] = "Xurkitree";
pokémon[797] = "Celesteela"; // XXL!!!
pokémon[798] = "Kartana";
pokémon[799] = "Guzlord";
pokémon[800] = "Necrozma"; // FOOZ
pokémon[801] = "???";
pokémon[802] = "???";
pokémon[803] = "Poipole";
pokémon[804] = "*thing that poipole evolves into*";
pokémon[805] = "Stakataka";
pokémon[806] = "Blacephalon";
pokémon[807] = "???";

// region ...

pokémon[808] = "Meltan";
pokémon[809] = "Melmetal";

// region 8

pokémon[810] = "???"; // I'm sorry, I don't know most of these...
pokémon[811] = "???";
pokémon[812] = "???";
pokémon[813] = "???";
pokémon[814] = "???";
pokémon[815] = "???";
pokémon[816] = "???";
pokémon[817] = "???";
pokémon[818] = "???";
pokémon[819] = "Skwovet";
pokémon[820] = "???";
pokémon[821] = "???";
pokémon[822] = "???";
pokémon[823] = "???";
pokémon[824] = "???";
pokémon[825] = "???";
pokémon[826] = "???";
pokémon[827] = "???";
pokémon[828] = "???";
pokémon[829] = "???";
pokémon[830] = "???";
pokémon[831] = "Wooloo";
pokémon[832] = "Dubwool";
pokémon[833] = "???";
pokémon[834] = "???";
pokémon[835] = "???";
pokémon[836] = "???";
pokémon[837] = "???";
pokémon[838] = "???";
pokémon[839] = "???";
pokémon[840] = "???";
pokémon[841] = "???";
pokémon[842] = "???";
pokémon[843] = "???";
pokémon[844] = "???";
pokémon[845] = "???";
pokémon[846] = "???";
pokémon[847] = "???";
pokémon[848] = "???";
pokémon[849] = "???";
pokémon[850] = "???";
pokémon[851] = "???";
pokémon[852] = "???";
pokémon[853] = "???";
pokémon[854] = "???";
pokémon[855] = "???";
pokémon[856] = "???";
pokémon[857] = "???";
pokémon[858] = "???";
pokémon[859] = "???";
pokémon[860] = "???";
pokémon[861] = "???";
pokémon[862] = "Obstagoon";
pokémon[863] = "Perrzerker";
pokémon[864] = "???";
pokémon[865] = "Sirfetch'd";
pokémon[866] = "Mr. Rime";
pokémon[867] = "???";
pokémon[868] = "???";
pokémon[869] = "???";
pokémon[870] = "Falinks";
pokémon[871] = "???";
pokémon[872] = "???";
pokémon[873] = "???";
pokémon[874] = "???";
pokémon[875] = "???";
pokémon[876] = "???";
pokémon[877] = "???";
pokémon[878] = "???";
pokémon[879] = "???";
pokémon[880] = "???";
pokémon[881] = "???";
pokémon[882] = "???";
pokémon[883] = "???";
pokémon[884] = "???";
pokémon[885] = "???";
pokémon[886] = "???";
pokémon[887] = "???";
pokémon[888] = "???";
pokémon[889] = "???";
pokémon[890] = "???";
pokémon[891] = "???";
pokémon[892] = "???";
pokémon[893] = "???";
pokémon[894] = "Regieleke";
pokémon[895] = "Regidrago";
pokémon[896] = "???";
pokémon[897] = "???";
pokémon[898] = "???";

// region 9

pokémon[899] = "Wyrdeer";
pokémon[900] = "Kleavor";
pokémon[901] = "Ursaluna";
pokémon[902] = "???";
pokémon[903] = "???";
pokémon[904] = "???";
pokémon[905] = "Enamorus";

// region 11

pokémon[906] = "Sprigatito";
pokémon[907] = "Florgato";
pokémon[908] = "Meowscarada";
pokémon[909] = "Fuecoco";
pokémon[910] = "Crocalor";
pokémon[911] = "Skeledridge";
pokémon[912] = "Quaxly";
pokémon[913] = "Quaxwell";
pokémon[914] = "Quaquaval";
pokémon[915] = "Lechonk";
pokémon[916] = "Oinkologne";
pokémon[917] = "???";
pokémon[918] = "???";
pokémon[919] = "Nymble";
pokémon[920] = "Lokix";
pokémon[921] = "Pawmi";
pokémon[922] = "Pawmo";
pokémon[923] = "???";
pokémon[924] = "Tandemaus";
pokémon[925] = "???";
pokémon[926] = "???";
pokémon[927] = "???";
pokémon[928] = "Smoliv";
pokémon[929] = "Doliv";
pokémon[930] = "Arboliva";
pokémon[931] = "???";
pokémon[932] = "???";
pokémon[933] = "???";
pokémon[934] = "???";
pokémon[935] = "Charcadet";
pokémon[936] = "???";
pokémon[937] = "Ceruledge";
pokémon[938] = "Tadbulb";
pokémon[939] = "Bellibolt";
pokémon[940] = "???";
pokémon[941] = "???";
pokémon[942] = "???";
pokémon[943] = "???";
pokémon[944] = "???";
pokémon[945] = "???";
pokémon[946] = "???";
pokémon[947] = "???";
pokémon[948] = "???";
pokémon[949] = "???";
pokémon[950] = "???";
pokémon[951] = "???";
pokémon[952] = "???";
pokémon[953] = "???";
pokémon[954] = "???";
pokémon[955] = "???";
pokémon[956] = "???";
pokémon[957] = "???";
pokémon[958] = "???";
pokémon[959] = "???";
pokémon[960] = "???";
pokémon[961] = "???";
pokémon[962] = "Bombirdier";
pokémon[963] = "???";
pokémon[964] = "???";
pokémon[965] = "";
pokémon[966] = "Revavroom";
pokémon[967] = "???";
pokémon[968] = "???";
pokémon[969] = "???";
pokémon[970] = "???";
pokémon[971] = "Greavard";
pokémon[972] = "Houndstone";
pokémon[973] = "???";
pokémon[974] = "Cetoddle";
pokémon[975] = "Cetitan";
pokémon[976] = "???";
pokémon[977] = "???";
pokémon[978] = "???";
pokémon[979] = "Annihilape";
pokémon[980] = "Clodsire"; // CLOD
pokémon[981] = "???";
pokémon[982] = "???";
pokémon[983] = "???";
pokémon[984] = "???";
pokémon[985] = "???";
pokémon[986] = "???";
pokémon[987] = "???";
pokémon[988] = "???";
pokémon[989] = "???";
pokémon[990] = "???";
pokémon[991] = "???";
pokémon[992] = "???";
pokémon[993] = "???";
pokémon[994] = "???";
pokémon[995] = "???";
pokémon[996] = "Frigibax";
pokémon[997] = "???";
pokémon[998] = "???";
pokémon[999] = "Gimigoul";
pokémon[1000] = "???";
// }



var rt = floor(random(0, 2));
for(var t = 0; t < 50; t++) {
    
    rt = floor(random(1, 1000));
    
    pokemon.push([rt, floor(random(10, 6000)), floor(random(10, 400)), floor(random(0, fast_attacks.length)), floor(random(0, chargedAttacks.length)), /*shiny, best, luck, false, false, false*/floor(random(0, 2)), floor(random(0, 2)), floor(random(0, 2)), pokémon[rt], floor(random(0.1, 15)) + "." + floor(random(0.1, 100)), floor(random(0.1, 20)) + "." + floor(random(0.1, 100)), "", floor(random(10, 6000)), [floor(random(0, 16)), floor(random(0, 16)), floor(random(0, 16))], false]);
    starDust+=floor(random(0, 10000000));
}
var n = 384;
// my custom pokemon for thumbnail
    pokemon.push([n, 3412, 320, 37, 0, /*shiny, best, luck, false, false, false*/1, 1, 1, pokémon[n], 134 + "." + 21, 10 + "." + 2, "", 4325, [15, 15, 15], false]);

var rat = floor(random(0, fast_attacks.length));
var melmetalImage = function(xp, yp, type, shadow) {
    if(type === "normal") {
        if(shadow) {
            fill(0, 0, 0);
        }
        fill(0, 0, 0);
        rect(xp, yp, 10, 10);
    }
    if(type === "shiny") {
        if(shadow) {
            fill(0, 0, 0);
            rect(xp, yp, 10, 10);
        }
        fill(0, 0, 0);
        rect(xp, yp, 10, 10);
    }
};
var images = function(number, shiny, shadow) {
    rectMode(CENTER);
    if(number === 1) { // bulbasaur
        if(!shadow && !shiny) {
            pushMatrix();
            translate(0, -20);
            fill(63, 204, 108);
            rect(192, 234, 10, 30);
            fill(63, 204, 108);
            rect(233, 234, 10, 30);
            fill(56, 189, 98);
            ellipse(200, 200, 90, 70);
            fill(55, 145, 82);
            ellipse(199, 150, 90, 60);
            fill(63, 204, 108);
            ellipse(180, 190, 90, 70);
            fill(63, 204, 108);
            rect(217, 234, 10, 30);
            fill(63, 204, 108);
            rect(177, 234, 10, 30);
            fill(255, 255, 255);
            triangle(170, 200, 150, 200, 150, 180);
            fill(255, 255, 255);
            triangle(190, 200, 210, 200, 210, 180);
            fill(97, 90, 45);
            triangle(170, 200, 155, 200, 155, 185);
            fill(97, 90, 45);
            triangle(190, 200, 205, 200, 205, 185);
            popMatrix();
        }
        if(!shadow && shiny) {
            pushMatrix();
            translate(0, -20);
            fill(63, 204, 108);
            rect(192, 234, 10, 30);
            fill(63, 204, 108);
            rect(233, 234, 10, 30);
            fill(56, 189, 98);
            ellipse(200, 200, 90, 70);
            fill(55, 145, 82);
            ellipse(199, 150, 90, 60);
            fill(63, 204, 108);
            ellipse(180, 190, 90, 70);
            fill(63, 204, 108);
            rect(217, 234, 10, 30);
            fill(63, 204, 108);
            rect(177, 234, 10, 30);
            fill(255, 255, 255);
            triangle(170, 200, 150, 200, 150, 180);
            fill(255, 255, 255);
            triangle(190, 200, 210, 200, 210, 180);
            fill(97, 90, 45);
            triangle(170, 200, 155, 200, 155, 185);
            fill(97, 90, 45);
            triangle(190, 200, 205, 200, 205, 185);
            popMatrix();
        }
    }
    if(number === 2) { // ivysaur
        if(!shadow && !shiny) {
            pushMatrix();
            translate(0, -20);
            fill(76, 142, 255);
            rect(187, 240, 10, 28);
            rect(234, 240, 10, 28);
            fill(102, 156, 255);
            ellipse(200, 200, 100, 70);
            fill(0, 179, 72);
            rect(137, 170, 100, 10);
            rect(228, 170, 100, 10);
            fill(255, 0, 0);
            ellipse(190, 138, 70, 90);
            fill(74, 140, 255);
            ellipse(179, 186, 90, 60);
            fill(102, 156, 255);
            rect(171, 240, 10, 28);
            rect(220, 240, 10, 28);
            popMatrix();
        }
        if(!shadow && shiny) {
            pushMatrix();
            translate(0, -20);
            fill(76, 142, 255);
            rect(187, 240, 10, 28);
            rect(234, 240, 10, 28);
            fill(102, 156, 255);
            ellipse(200, 200, 100, 70);
            fill(0, 179, 72);
            rect(137, 170, 100, 10);
            rect(228, 170, 100, 10);
            fill(255, 0, 0);
            ellipse(190, 138, 70, 90);
            fill(74, 140, 255);
            ellipse(179, 186, 90, 60);
            fill(102, 156, 255);
            rect(171, 240, 10, 28);
            rect(220, 240, 10, 28);
            popMatrix();
        }
    }
};


draw = function() {
    if(keys[DOWN]) {
        y-=5;
    }
    if(keys[UP]) {
        y+=5;
    }
    /*// { I did this first...
    if(index === 0) {
        background(100);
        melmetalImage(200, 200 + y, "normal", false);
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 0, pokemon[0][1]);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 500 + y, 380, 500, 10);
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[0][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[0][1], 200, 40 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[0][2] + " / " + pokemon[0][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[0][9] + "kg", 100, 400 + y);
        text(pokemon[0][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(150);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("STEEL", 200, 420 + y);
        
        if(pokemon[0][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[0][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[0][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[0][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[808], 200, 450 + y);
        fill(200);
        textSize(10);
        text("MELTAN CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[808], 300, 450 + y);
        fill(200);
        textSize(10);
        text("MELTAN CANDY XL", 300, 470 + y);
        if(pokemon[0][1] < pokemon[0][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[0][1] >= pokemon[0][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        
        
    }
    
    if(index === 1) {
        background(100);
        melmetalImage(200, 200 + y, "normal", false);
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 0, pokemon[0][1]);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 500 + y, 380, 500, 10);
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[1][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[1][1], 200, 40 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[1][2] + " / " + pokemon[1][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[1][9] + "kg", 100, 400 + y);
        text(pokemon[1][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(150);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("STEEL", 200, 420 + y);
        
        if(pokemon[1][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[1][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[1][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[1][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[808], 200, 450 + y);
        fill(200);
        textSize(10);
        text("RAQUAZA CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[808], 300, 450 + y);
        fill(200);
        textSize(10);
        text("RAYQUAZA CANDY XL", 300, 470 + y);
        if(pokemon[1][1] < pokemon[1][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[1][1] >= pokemon[1][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        
        
    }
    
    if(index === 2) {
        background(100);
        melmetalImage(200, 200 + y, "normal", false);
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 0, pokemon[2][1]);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 500 + y, 380, 500, 10);
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[2][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[2][1], 200, 40 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[2][2] + " / " + pokemon[2][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[2][9] + "kg", 100, 400 + y);
        text(pokemon[2][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(0, 0, 255);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("WATER", 200, 420 + y);
        
        if(pokemon[2][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[2][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[2][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[2][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[808], 200, 450 + y);
        fill(200);
        textSize(10);
        text("KYOGRE CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[808], 300, 450 + y);
        fill(200);
        textSize(10);
        text("KYOGRE CANDY XL", 300, 470 + y);
        if(pokemon[2][1] < pokemon[2][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[2][1] >= pokemon[2][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        
        
    }
    
    if(index === 3) {
        background(100);
        melmetalImage(200, 200 + y, "normal", false);
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 0, pokemon[3][1]);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 500 + y, 380, 500, 10);
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[3][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[3][1], 200, 40 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[3][2] + " / " + pokemon[3][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[3][9] + "kg", 100, 400 + y);
        text(pokemon[3][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(208, 0, 255);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("DRAGON", 200, 420 + y);
        
        if(pokemon[3][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[3][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[3][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[3][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[808], 200, 450 + y);
        fill(200);
        textSize(10);
        text("SALAMENCE CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[808], 300, 450 + y);
        fill(200);
        textSize(10);
        text("SALAMENCE CANDY XL", 300, 470 + y);
        if(pokemon[3][1] < pokemon[3][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[3][1] >= pokemon[3][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        
        
    }
    
    if(index === 4) {
        background(100);
        melmetalImage(200, 200 + y, "normal", false);
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 0, pokemon[4][1]);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 500 + y, 380, 500, 10);
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[4][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[4][1], 200, 40 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[4][2] + " / " + pokemon[4][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[4][9] + "kg", 100, 400 + y);
        text(pokemon[4][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(156, 156, 156);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("NORMAL", 200, 420 + y);
        
        if(pokemon[4][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[4][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[4][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[4][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[808], 200, 450 + y);
        fill(200);
        textSize(10);
        text("SLAKING CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[808], 300, 450 + y);
        fill(200);
        textSize(10);
        text("SLAKING CANDY XL", 300, 470 + y);
        if(pokemon[4][1] < pokemon[4][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[4][1] >= pokemon[4][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        
        
    }
    
    if(index === 5) {
        background(100);
        melmetalImage(200, 200 + y, "normal", false);
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 0, pokemon[5][1]);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 500 + y, 380, 500, 10);
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[5][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[5][1], 200, 40 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[5][2] + " / " + pokemon[5][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[5][9] + "kg", 100, 400 + y);
        text(pokemon[5][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(238, 0, 255);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("DRAGON", 200, 420 + y);
        
        if(pokemon[5][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[5][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[5][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[5][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[808], 200, 450 + y);
        fill(200);
        textSize(10);
        text("DRAGONITE CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[808], 300, 450 + y);
        fill(200);
        textSize(10);
        text("DROGONITE CANDY XL", 300, 470 + y);
        if(pokemon[5][1] < pokemon[5][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[5][1] >= pokemon[5][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        
        
    }
    
    if(index === 6) {
        background(100);
        melmetalImage(200, 200 + y, "normal", false);
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 0, pokemon[6][1]);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 500 + y, 380, 500, 10);
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[6][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[6][1], 200, 40 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[6][2] + " / " + pokemon[6][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[6][9] + "kg", 100, 400 + y);
        text(pokemon[6][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(238, 0, 255);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("ICE / ROCK", 200, 420 + y);
        
        if(pokemon[6][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[6][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[6][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[6][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[808], 200, 450 + y);
        fill(200);
        textSize(10);
        text("AVALUGG CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[808], 300, 450 + y);
        fill(200);
        textSize(10);
        text("AVALUGG CANDY XL", 300, 470 + y);
        if(pokemon[6][1] < pokemon[6][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[6][1] >= pokemon[6][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        
        
    }
    
    if(index === 7) {
        background(100);
        melmetalImage(200, 200 + y, "normal", false);
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 0, pokemon[7][1]);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 500 + y, 380, 500, 10);
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[7][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[7][1], 200, 40 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[7][2] + " / " + pokemon[7][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[7][9] + "kg", 100, 400 + y);
        text(pokemon[7][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(238, 0, 255);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("ICE / ROCK", 200, 420 + y);
        
        if(pokemon[7][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[7][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[7][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[7][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[808], 200, 450 + y);
        fill(200);
        textSize(10);
        text("GARCHOMP CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[808], 300, 450 + y);
        fill(200);
        textSize(10);
        text("GARCHOMP CANDY XL", 300, 470 + y);
        if(pokemon[7][1] < pokemon[7][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[7][1] >= pokemon[7][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        
        
    }
    
    if(index === 8) {
        background(100);
        melmetalImage(200, 200 + y, "normal", false);
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 0, pokemon[8][1]);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 500 + y, 380, 500, 10);
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[8][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[8][1], 200, 40 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[8][2] + " / " + pokemon[8][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[8][9] + "kg", 100, 400 + y);
        text(pokemon[8][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(238, 0, 255);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("GROUND", 200, 420 + y);
        
        if(pokemon[8][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[8][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[8][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[8][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[808], 200, 450 + y);
        fill(200);
        textSize(10);
        text("RHYPERIOR CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[808], 300, 450 + y);
        fill(200);
        textSize(10);
        text("RHYPERIOR CANDY XL", 300, 470 + y);
        if(pokemon[8][1] < pokemon[8][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[8][1] >= pokemon[8][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        
        
    }
    
    if(index === 9) {
        background(100);
        melmetalImage(200, 200 + y, "normal", false);
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 0, pokemon[9][1]);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 500 + y, 380, 500, 10);
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[9][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[9][1], 200, 40 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[9][2] + " / " + pokemon[9][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[9][9] + "kg", 100, 400 + y);
        text(pokemon[9][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(238, 0, 255);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("FAIRY / PSYCHIC", 200, 420 + y);
        
        if(pokemon[9][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[9][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[9][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[9][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[808], 200, 450 + y);
        fill(200);
        textSize(10);
        text("GARDEVOIR CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[808], 300, 450 + y);
        fill(200);
        textSize(10);
        text("GARDEVOIR CANDY XL", 300, 470 + y);
        if(pokemon[9][1] < pokemon[9][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[9][1] >= pokemon[9][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        
        
    }
    
    if(index === 10) {
        background(100);
        melmetalImage(200, 200 + y, "normal", false);
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 0, pokemon[10][1]);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 500 + y, 380, 500, 10);
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[10][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[10][1], 200, 40 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[10][2] + " / " + pokemon[10][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[10][9] + "kg", 100, 400 + y);
        text(pokemon[10][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(238, 0, 255);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("GROUND", 200, 420 + y);
        
        if(pokemon[10][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[10][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[10][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[10][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[808], 200, 450 + y);
        fill(200);
        textSize(10);
        text("GROUDON CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[808], 300, 450 + y);
        fill(200);
        textSize(10);
        text("GROUDON CANDY XL", 300, 470 + y);
        if(pokemon[10][1] < pokemon[10][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[10][1] >= pokemon[10][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        
        
    }
    
    if(index === 11) {
        background(100);
        melmetalImage(200, 200 + y, "normal", false);
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 0, pokemon[11][1]);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 500 + y, 380, 500, 10);
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[11][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[11][1], 200, 40 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[11][2] + " / " + pokemon[11][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[11][9] + "kg", 100, 400 + y);
        text(pokemon[11][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(238, 0, 255);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("POISON", 200, 420 + y);
        
        if(pokemon[11][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[11][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[11][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[11][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[808], 200, 450 + y);
        fill(200);
        textSize(10);
        text("NIHILEGO CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[808], 300, 450 + y);
        fill(200);
        textSize(10);
        text("NIHILEGO CANDY XL", 300, 470 + y);
        if(pokemon[11][1] < pokemon[11][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[11][1] >= pokemon[11][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(20);
            text("POWER UP", 140, y + 530);
        }
        
        
    }
    // }*/
    
    
    // { ...then I did this.
    for(var d = 0; d < pokemon.length; d++) {
        
    if(index === d) {
        if(pokemon[d][7] === 0) {
            background(100);
        }
        if(pokemon[d][7] === 1) {
            background(232, 240, 0);
            fill(250, 250, 0);
            for(var sd = 0; sd < 1; sd++) {
                ellipse(floor(random(0, 400)), floor(random(0, 400)), floor(random(0, 100)), floor(random(0, 100)));
            }
            
        }
        if(pokemon[d][10] >= 10 && pokemon[d][10] <= 15) {
            pokemon[d][11] = "xl";
        }
        if(pokemon[d][10] <= 7 && pokemon[d][10] >= 4) {
            pokemon[d][11] = "xs";
        }
        if(pokemon[d][10] >= 15) {
            pokemon[d][11] = "xxl";
        }
        if(pokemon[d][10] <= 4) {
            pokemon[d][11] = "xxs";
        }
        /*
        if(pokemon[d][5] === 0) {
            melmetalImage(200, 200 + y, "normal", false);
        }
        if(pokemon[d][5] === 1) {
            melmetalImage(200, 200 + y, "shiny", false);
            var xx = floor(random(0, 400));
            var yy = floor(random(0, 400));
            fill(255);
            ellipse(xx, yy, 5, 5);
        }
        */
        noFill();
        strokeWeight(5);
        stroke(200);
        arc(200, 250 + y, 350, 350, 0, 360);
        stroke(250);
        arc(200, 250 + y, 350, 350, 180, pokemon[d][1]/5);
        noStroke();
        noStroke();
        fill(250);
        rect(200, 750 + y, 380, 1000, 10);
        
        pushMatrix();
        translate(0, y + 30);
        images(pokemon[d][0], false, false);
        popMatrix();
        
        
        fill(40);
        textAlign(CENTER, CENTER);
        textSize(30);
        text(pokemon[d][8], 200, 280 + y);
        fill(250);
        text("cp" + pokemon[d][1], 200, 52 + y);
        fill(0, 255, 0);
        stroke(0, 255, 0);
        line(100, 305 + y, 300, 305 + y);
        fill(40);
        textSize(10);
        text(pokemon[d][2] + " / " + pokemon[d][2] + " HP", 200, 320 + y);
        fill(40);
        textSize(20);
        text(pokemon[d][9] + "kg", 100, 400 + y);
        text(pokemon[d][10] + "m", 300, 400 + y);
        fill(200);
        textSize(10);
        text("WEIGHT", 100, 420 + y);
        text("HEIGHT", 300, 420 + y);
        strokeWeight(1);
        stroke(200);
        line(150, 390 + y, 150, 420 + y);
        line(250, 390 + y, 250, 420 + y);
        noStroke();
        fill(150);
        ellipse(200, 400 + y, 25, 25);
        fill(200);
        textSize(10);
        text("STEEL", 200, 420 + y);
        
        if(pokemon[d][11] === "xxl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXL", 320, y + 380);
        }
        if(pokemon[d][11] === "xxs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XXS", 320, y + 380);
        }
        if(pokemon[d][11] === "xl") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XL", 320, y + 380);
        }
        if(pokemon[d][11] === "xs") {
            fill(150);
            rect(320, y + 380, 30, 20, 10);
            textSize(12);
            fill(255);
            text("XS", 320, y + 380);
        }
        
        
        stroke(200);
        line(50, y + 430, 350, y + 430);
        
        fill(40);
        textSize(20);
        text(starDust, 100, 450 + y);
        fill(200);
        textSize(10);
        text("STARDUST", 100, 470 + y);
        
        fill(40);
        textSize(20);
        text(candy[pokemon[d][0]], 200, 450 + y);
        fill(200);
        textSize(10);
        
        text(pokémon[pokemon[d][0]] + " CANDY", 200, 470 + y);
        
        fill(40);
        textSize(20);
        text(candyXL[pokemon[d][0]], 300, 450 + y);
        fill(200);
        textSize(10);
        
        text(pokémon[pokemon[d][0]] + " CANDY XL", 300, 470 + y);
        
        
        
        if(pokemon[d][1] < pokemon[d][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(100, 200, 100);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(16);
            text("POWER UP", 140, y + 530);
        }
        if(pokemon[d][1] >= pokemon[d][12]) {
            noStroke();
            fill(200, 250, 200);
            rect(210, 530 + y, 250, 50, 3);
            fill(200);
            rect(140, 530 + y, 150, 50, 50);
            fill(255);
            textSize(16);
            text("POWER UP", 140, y + 530);
        }
        fill(0);
        text("| " + round(pokemon[d][1]*1.5), 250, 530 + y);
        if(pokemon[d][0] === 3) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 6) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 9) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 15) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 18) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 65) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 80) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 94) {
            pokemon[d][15] = "mega";
        } else if(pokemon[d][0] === 115) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 127) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 130) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 142) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 181) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 208) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 212) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 214) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 229) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 248) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 254) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 257) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 260) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 282) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 302) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 306) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 308) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 310) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 134) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 354) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 159) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 362) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 373) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 380) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 381) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 382) {
            pokemon[d][15] = "primal";
        } else if (pokemon[d][0] === 383) {
            pokemon[d][15] = "primal";
        } else if (pokemon[d][0] === 384) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 428) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 445) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 448) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 460) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 719) {
            pokemon[d][15] = "mega";
        } else if (pokemon[d][0] === 800) {
            pokemon[d][15] = "fuse";
        } else {
            pokemon[d][15] = "";
        }
        pokemon[d][16] = 0;
        
        if(pokemon[d][15] === "mega") {
            noStroke();
            fill(200, 250, 200);
            rect(210, 590 + y, 250, 50, 3);
            fill(255, 84, 187);
            rect(140, 590 + y, 150, 50, 50);
            fill(255);
            textSize(16);
            text("MEGA EVOLVE", 140, y + 590);
            
            // attacks and stuff
            fill(0);
            textSize(10);
            text("GYMS & RAIDS", 150, 650 + y);
            fill(150);
            text("TRAINER BATTLES", 260, 650 + y);
            fill(0);
            rect(150, 660 + y, 100, 1);
            
            fill(200, 200, 255);
            ellipse(80, 700 + y, 30, 30);
            
            textAlign(LEFT, CENTER);
            fill(0);
            textSize(20);
            text(fast_attacks[pokemon[d][3]][0], 100, 700 + y);
            
            textAlign(RIGHT, CENTER);
            fill(0);
            textSize(20);
            text(fast_attacks[pokemon[d][3]][2], 330, 700 + y);
            
            
            
            fill(200, 200, 255);
            ellipse(80, 750 + y, 30, 30);
            
            textAlign(LEFT, CENTER);
            fill(0);
            textSize(20);
            text(chargedAttacks[pokemon[d][3]][0], 100, 750 + y);
            
            textAlign(RIGHT, CENTER);
            fill(0);
            textSize(20);
            text(chargedAttacks[pokemon[d][3]][2], 330, 750 + y);
            
            
            
            textAlign(CENTER, CENTER);
            if(candy[pokemon[d][0]] >= 300) {
                fill(200, 250, 200);
                rect(210, 800 + y, 250, 50, 3);
                fill(255, 84, 187);
                rect(140, 800 + y, 150, 50, 50);
                fill(255);
                textSize(16);
                text("NEW ATTACK", 140, y + 800);
            }
            if(candy[pokemon[d][0]] < 300) {
                fill(200, 250, 200);
                rect(210, 800 + y, 250, 50, 3);
                fill(200);
                rect(140, 800 + y, 150, 50, 50);
                fill(255);
                textSize(16);
                text("NEW ATTACK", 140, y + 800);
            }
            fill(200);
            rect(200, 860 + y, 300, 1);
            fill(0);
            text(floor(random(0, 1000)) + "." + floor(random(0, 100)).toString() + " km total\nwalked!", 200, 890 + y);
            
            
            fill(240);
            rect(200, y + 990, 350, 100, 25);
            fill(0);
            text("Caught in the wild.", 200, 990 + y);
            
        }
        else if(pokemon[d][15] === "primal") {
            noStroke();
            fill(200, 250, 200);
            rect(210, 590 + y, 250, 50, 3);
            fill(255, 84, 187);
            rect(140, 590 + y, 150, 50, 50);
            fill(255);
            textSize(15);
            text("PRIMAL\nREVERSION", 140, y + 590);
            
            
            
            // attacks and stuff
            fill(0);
            textSize(10);
            text("GYMS & RAIDS", 150, 650 + y);
            fill(150);
            text("TRAINER BATTLES", 260, 650 + y);
            fill(0);
            rect(150, 660 + y, 100, 1);
            
            fill(200, 200, 255);
            ellipse(80, 700 + y, 30, 30);
            
            textAlign(LEFT, CENTER);
            fill(0);
            textSize(20);
            text(fast_attacks[pokemon[d][3]][0], 100, 700 + y);
            
            textAlign(RIGHT, CENTER);
            fill(0);
            textSize(20);
            text(fast_attacks[pokemon[d][3]][2], 330, 700 + y);
            
            
            fill(200, 200, 255);
            ellipse(80, 750 + y, 30, 30);
            
            textAlign(LEFT, CENTER);
            fill(0);
            textSize(20);
            text(chargedAttacks[pokemon[d][3]][0], 100, 750 + y);
            
            textAlign(RIGHT, CENTER);
            fill(0);
            textSize(20);
            text(chargedAttacks[pokemon[d][3]][2], 330, 750 + y);
            
            
            
            textAlign(CENTER, CENTER);
            if(candy[pokemon[d][0]] >= 300) {
                fill(200, 250, 200);
                rect(210, 800 + y, 250, 50, 3);
                fill(255, 84, 187);
                rect(140, 800 + y, 150, 50, 50);
                fill(255);
                textSize(16);
                text("NEW ATTACK", 140, y + 800);
            }
            if(candy[pokemon[d][0]] < 300) {
                fill(200, 250, 200);
                rect(210, 800 + y, 250, 50, 3);
                fill(200);
                rect(140, 800 + y, 150, 50, 50);
                fill(255);
                textSize(16);
                text("NEW ATTACK", 140, y + 800);
            }
            fill(200);
            rect(200, 860 + y, 300, 1);
            fill(0);
            text(floor(random(0, 1000)) + "." + floor(random(0, 100)).toString() + " km total\nwalked!", 200, 890 + y);
            
            
            fill(240);
            rect(200, y + 990, 350, 100, 25);
            fill(0);
            text("Caught in the wild.", 200, 990 + y);
            
        }
        else if(pokemon[d][15] === "fuse") {
            noStroke();
            fill(0);
            text("This Pokémon can fuse with Solgaleo to\nbecome Dusk Mane " +  pokémon[pokemon[d][0]] + " or Lunala to\nbecome Dawn Wings " +  pokémon[pokemon[d][0]], 200, 600 + y);
            fill(200, 250, 200);
            rect(210, 670 + y, 250, 50, 3);
            fill(255, 84, 187);
            rect(140, 670 + y, 150, 50, 50);
            fill(255);
            textSize(15);
            text("FUSE", 160, y + 670);
            fill(200, 250, 200);
            rect(210, 730 + y, 250, 50, 3);
            fill(255, 84, 187);
            rect(140, 730 + y, 150, 50, 50);
            fill(255);
            textSize(15);
            text("FUSE", 160, y + 730);
            
            
            fill(0, 0, 0);
            ellipse(260, 670 + y, 15, 15);
            text("30", 280, 670 + y);
            ellipse(260, 730 + y, 15, 15);
            text("30", 280, 730 + y);
            
            fill(255, 0, 255);
            ellipse(300, 670 + y, 15, 15);
            
            fill(0, 0, 0);
            text("30", 320, 670 + y);
            
            fill(255, 0, 255);
            ellipse(300, 730 + y, 15, 15);
            
            fill(0);
            text("30", 320, 730 + y);
            textSize(10);
            text("1000", 235, 730 + y);
            text("1000", 235, 670 + y);
            
            
            pushMatrix();
            translate(0, 160);
            // attacks and stuff
            fill(0);
            textSize(10);
            text("GYMS & RAIDS", 150, 650 + y);
            fill(150);
            text("TRAINER BATTLES", 260, 650 + y);
            fill(0);
            rect(150, 660 + y, 100, 1);
            
            fill(200, 200, 255);
            ellipse(80, 700 + y, 30, 30);
            
            textAlign(LEFT, CENTER);
            fill(0);
            textSize(20);
            text(fast_attacks[pokemon[d][3]][0], 100, 700 + y);
            
            textAlign(RIGHT, CENTER);
            fill(0);
            textSize(20);
            text(fast_attacks[pokemon[d][3]][2], 330, 700 + y);
            
            
            fill(200, 200, 255);
            ellipse(80, 750 + y, 30, 30);
            
            textAlign(LEFT, CENTER);
            fill(0);
            textSize(20);
            text(chargedAttacks[pokemon[d][3]][0], 100, 750 + y);
            
            textAlign(RIGHT, CENTER);
            fill(0);
            textSize(20);
            text(chargedAttacks[pokemon[d][3]][2], 330, 750 + y);
            
            
            
            textAlign(CENTER, CENTER);
            if(candy[pokemon[d][0]] >= 300) {
                fill(200, 250, 200);
                rect(210, 800 + y, 250, 50, 3);
                fill(255, 84, 187);
                rect(140, 800 + y, 150, 50, 50);
                fill(255);
                textSize(16);
                text("NEW ATTACK", 140, y + 800);
            }
            if(candy[pokemon[d][0]] < 300) {
                fill(200, 250, 200);
                rect(210, 800 + y, 250, 50, 3);
                fill(200);
                rect(140, 800 + y, 150, 50, 50);
                fill(255);
                textSize(16);
                text("NEW ATTACK", 140, y + 800);
            }
            fill(200);
            rect(200, 860 + y, 300, 1);
            fill(0);
            text(floor(random(0, 1000)) + "." + floor(random(0, 100)).toString() + " km total\nwalked!", 200, 890 + y);
            
            
            fill(240);
            rect(200, y + 990, 350, 100, 25);
            fill(0);
            text("Caught in the wild.", 200, 990 + y);
            
            popMatrix();
        }
        else {
            pushMatrix();
            translate(0, -60);
            // attacks and stuff
            fill(0);
            textSize(10);
            text("GYMS & RAIDS", 150, 650 + y);
            fill(150);
            text("TRAINER BATTLES", 260, 650 + y);
            fill(0);
            rect(150, 660 + y, 100, 1);
            
            fill(200, 200, 255);
            ellipse(80, 700 + y, 30, 30);
            
            textAlign(LEFT, CENTER);
            fill(0);
            textSize(20);
            text(fast_attacks[pokemon[d][3]][0], 100, 700 + y);
            
            textAlign(RIGHT, CENTER);
            fill(0);
            textSize(20);
            text(fast_attacks[pokemon[d][3]][2], 330, 700 + y);
            
            
            fill(200, 200, 255);
            ellipse(80, 750 + y, 30, 30);
            
            textAlign(LEFT, CENTER);
            fill(0);
            textSize(20);
            text(chargedAttacks[pokemon[d][3]][0], 100, 750 + y);
            
            textAlign(RIGHT, CENTER);
            fill(0);
            textSize(20);
            text(chargedAttacks[pokemon[d][3]][2], 330, 750 + y);
            
            
            
            textAlign(CENTER, CENTER);
            if(candy[pokemon[d][0]] >= 300) {
                fill(200, 250, 200);
                rect(210, 800 + y, 250, 50, 3);
                fill(255, 84, 187);
                rect(140, 800 + y, 150, 50, 50);
                fill(255);
                textSize(16);
                text("NEW ATTACK", 140, y + 800);
            }
            if(candy[pokemon[d][0]] < 300) {
                fill(200, 250, 200);
                rect(210, 800 + y, 250, 50, 3);
                fill(200);
                rect(140, 800 + y, 150, 50, 50);
                fill(255);
                textSize(16);
                text("NEW ATTACK", 140, y + 800);
            }
            fill(200);
            rect(200, 860 + y, 300, 1);
            fill(0);
            text(floor(random(0, 1000)) + "." + floor(random(0, 100)).toString() + " km total\nwalked!", 200, 890 + y);
            
            
            fill(240);
            rect(200, y + 990, 350, 100, 25);
            fill(0);
            text("Caught in the wild.", 200, 990 + y);
            
            popMatrix();
        }
       
    }
    }
    // }
    
    
    
    for(var f = 0; f < pokemon.length; f++) {
        if(pokemon[f][1] >= pokemon[f][12]){
            pokemon[f][1] = pokemon[f][12];
        }
    }
    if(clicked && mouseX >= 300 && index < 50) {
        rat = floor(random(0, fast_attacks.length));
        index++;
    }
    if(clicked && mouseX <= 100 && index > 0) {
        rat = floor(random(0, fast_attacks.length));
        index--;
    }
    if(index <= 0) {
        index = 0;
    }
    if(index >= pokemon.length - 1) {
        index = pokemon.length - 1;
    }
    clicked = false;
};
keyPressed = function() {
    keys[keyCode] = true;
};

keyReleased = function() {
    keys[keyCode] = false;
};
mousePressed = function() {
    clicked = true;
};
if(height !== 500) {
    throw {
        message: "Please set the height to 500!"
    };
}
