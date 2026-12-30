/**
 * Darth Maul (Art)
 * 
 * Based on: https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.lego.com%2Fsv-se%2Fproduct%2Fstar-wars-the-sith-31200&psig=AOvVaw0g-ks6GG0gJ3BHHXVV0cDU&ust=1642182704273000&source=images&cd=vfe&ved=0CAsQjRxqFwoTCMjqubilr_UCFQAAAAAdAAAAABAD
 * 
 * 
 * Darth Vader (Art) : https://www.khanacademy.org/computer-programming/darth-vader-art/5589061374885888
 * 
 * Kylo Ren (Art) : https://www.khanacademy.org/computer-programming/kylo-ren-art/5273531572076544
**/

var mode = 0; // 0 is circular, 1 is rectangular

noStroke();
ellipseMode(CORNER);

var x = 8;
var y = 8;
var s = round(400/48);
var data = [
    "6666115615511111111111111111111111111115516bbaa8",
    "666111515511111c61111111116cbcc111111111516bbaa8",
    "6661156551111ccc6661111116cbbbbcc1111111151bbaa8",
    "661115151111ccccc611611666cbbbbbcc111111151baaa8",
    "66111651111ccccccc6616116cbbbbbbbcc111c1155bbaa8",
    "661161511cccccccbc6661666baabbbbbbcc1111115bbaa8",
    "6111651111cccccbbbc66666baaaabb6bbcc1c1c115bbaa8",
    "61616511c6166cbbbbb66666aaa9aa6b61bc111c115bbaa8",
    "11115111ccc666bbbbba666baa9996abbb1cc111c1cbaa88",
    "11615111ccccb66bbbaaa66aaa9966aabbbcc1c111bbaa88",
    "61165111cccca666baaaa6baa999669abbbbc11c1ccbaa88",
    "16161111cccb9666baa996aaa996669aabbbc11ccbcbaa88",
    "1116111c1cca9b66ba9996aa999ccc99abbbc1c1ccbbaa88",
    "1116161cccca996cba9996aa999ccc99abbb111ccccbaa88",
    "11661111cc16bbcc6ac996aa99966699aabb211cccbbaa87",
    "11161111cbbb6bb66a9c91a998666a99aab1111cccbbaa87",
    "61661111cbbaaab666a9c1a9986a6999aab121ccccbbaa87",
    "116611111bbba6abb66aa1a999a69996a611111cbcbbaa87",
    "6166161b1166aa6a9b66a1a9966999666111211cccbbaa87",
    "6666111ba116666669996aa9a699666111111111ccbbaa87",
    "6166111ba118911666996169666691185111111ccbbba887",
    "6161111bc1118984111111cc111489811111111ccbbaa887",
    "6661111c1111111111111bbbb11111111111211ccbbaa887",
    "6661111cc11111111111ca99bb111111661b211cbbbaa877",
    "6161111c11111ba9911cb169abbbaa11111b2111cbaaa877",
    "66611111c1bbba99991ca6969abb999aab11111cbbbaa877",
    "6661111111bbbaa99acba6699aa1198aabb1111cbbaaa877",
    "66611111111bbaaa111baa99991119aabb11111cbbaaa877",
    "66611111111bbbb111bba199991111aab1111c1cbaaaa877",
    "66611611b111bb1111bba1199891111b11a1111bbbaaa877",
    "66111611cb11bb1111bba1919791a11111a11cccbbaa8877",
    "66116611cb11b111116ba1197911aa111aa111cbbbaa8877",
    "661166111bb111111116ba199111aaa1aaa11cccbaaa8877",
    "661166611bb1111a11116b991ba19aaaaa111ccbbbaa8777",
    "661166611bbb11a111111111ba11aa1aaa111cbcbbaa8777",
    "6611661111bbbbb11111abbba11aa11aaa111ccbbaaa8777",
    "6611666111bbbb111111199a1111111aa1b1cccbbaaa8777",
    "66116616111bb11111111111111cc11ab111bcbbbaaa8777",
    "66116616111bb11111b1959952bc111b1111cccbaaa88777",
    "661166111112b111b1bc11122ba111b11111bcbbbaa88777",
    "661166616111b111bb1bb666aa1bc111b11b1ccbaaa88777",
    "66116661111111111bb1111111bb1111b111bcbbaaa88777",
    "611161111111111111bbbb1bbbbb111a11111cbbaaa87777",
    "611111111111211111bb11111aa111ab1211cbbbaaa87777",
    "6111111111211611111bbb1aaa1111a1121b1cbbaaa87777",
    "6111111111211211111bb111aa111121c211cbabaa887777",
    "6111111111b11166111bb111aa111a11221c1cbbaa887777",
    "6111111111bb111211bb11111aa1b11c2211cbbaaa887777"
];
var colors = {
    "1": color(0, 0, 0),
    "2": color(68, 63, 58),
    "3": color(102, 101, 97),
    "4": color(168, 166, 163),
    "5": color(108, 134, 157),
    "6": color(0, 53, 91),
    "7": color(255, 255, 255),
    "8": color(255, 243, 115),
    "9": color(238, 117, 0),
    "a": color(215, 0, 8),
    "b": color(131, 16, 16),
    "c": color(63, 27, 12)
};

background(0);
for (var row = 0; row < data.length; row++) {
    for (var col = 0; col < data[row].length; col++) {
        var char = data[row][col];
        
        if (mode === 0) {
            fill(colors[char]);
            ellipse(x + (col * s), y + (row * s), s, s);
        } else if (mode === 1) {
            fill(colors[char]);
            rect(x + (col * s), y + (row * s), s, s);
        }
    }
}