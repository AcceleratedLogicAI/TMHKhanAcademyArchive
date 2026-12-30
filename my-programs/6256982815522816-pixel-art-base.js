background(240, 240, 240);

noStroke();



var artGridSize = 32;

var artCellSize = 400 / artGridSize; 



var artPalette = [

];



var artData = [



];



// --- 2. RENDER LOOP ---

for (var i = 0; i < artData.length; i++) {

    if (artData[i] !== 1) { 

        var cIdx = artData[i];

        fill(artPalette[cIdx].r, artPalette[cIdx].g, artPalette[cIdx].b);

        

        var col = i % artGridSize;

        var row = floor(i / artGridSize);

        

        rect(col * artCellSize, row * artCellSize, artCellSize, artCellSize);

    }

}