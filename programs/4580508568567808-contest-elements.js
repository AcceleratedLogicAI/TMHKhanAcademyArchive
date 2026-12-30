/**
        
                Contest: Elements
                
         I have completed __% of Khan Academy's 
        'Intro to JS' and have been programming 
                    for __ months.
    
          I would prefer to be placed in the
          [Beginner, Intermediate, Advanced]
                       bracket
                       
    
    TODO:
     - Fill out statements above
     - Save your entry as a spin-off of this program
     - Have fun!
     
**/

// Constant types used to identify an element's group
var elementTypes = {
    ALKALI_METAL: "ALKALI_METAL",
    ALKALINE_EARTH_METAL: "ALKALINE_EARTH_METAL",
    TRANSITION_METAL: "TRANSITION_METAL",
    POST_TRANSITION_METAL: "POST_TRANSITION_METAL",
    METALLOID: "METALLOID",
    REACTIVE_NONMETAL: "REACTIVE_NONMETAL",
    NOBLE_GAS: "NOBLE_GAS",
    LANTHANIDE: "LANTHANIDE",
    ACTINIDE: "ACTINIDE",
    UNKNOWN: "UNKNOWN"
};

// Colors for each group of elements
var colors = {
    alkaliMetals: color(197, 244, 250),
    alkalineEarthMetals: color(250, 197, 197),
    transitionMetals: color(224, 197, 250),
    postTransitionMetals: color(197, 250, 218),
    metalloids: color(250, 225, 197),
    reactiveNonmetals: color(197, 205, 250),
    nobleGases: color(250, 197, 215),
    lanthanides: color(250, 245, 197),
    actinides: color(239, 197, 250),
    unknown: color(219, 219, 219)
};

// Data from the periodic table
var elements = [
    {symbol: "H", atomicNumber: 1, fullName: "Hydrogen", row: 1, col: 1, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "He", atomicNumber: 2, fullName: "Helium", row: 1, col: 18, type: elementTypes.NOBLE_GAS},
    {symbol: "Li", atomicNumber: 3, fullName: "Lithium", row: 2, col: 1, type: elementTypes.ALKALI_METAL},
    {symbol: "Be", atomicNumber: 4, fullName: "Beryllium", row: 2, col: 2, type: elementTypes.ALKALINE_EARTH_METAL},
    {symbol: "B", atomicNumber: 5, fullName: "Boron", row: 2, col: 13, type: elementTypes.METALLOID},
    {symbol: "C", atomicNumber: 6, fullName: "Carbon", row: 2, col: 14, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "N", atomicNumber: 7, fullName: "Nitrogen", row: 2, col: 15, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "O", atomicNumber: 8, fullName: "Oxygen", row: 2, col: 16, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "F", atomicNumber: 9, fullName: "Fluorine", row: 2, col: 17, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "Ne", atomicNumber: 10, fullName: "Neon", row: 2, col: 18, type: elementTypes.NOBLE_GAS},
    {symbol: "Na", atomicNumber: 11, fullName: "Sodium", row: 3, col: 1, type: elementTypes.ALKALI_METAL},
    {symbol: "Mg", atomicNumber: 12, fullName: "Magnesium", row: 3, col: 2, type: elementTypes.ALKALINE_EARTH_METAL},
    {symbol: "Al", atomicNumber: 13, fullName: "Aluminum", row: 3, col: 13, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Si", atomicNumber: 14, fullName: "Silicon", row: 3, col: 14, type: elementTypes.METALLOID},
    {symbol: "P", atomicNumber: 15, fullName: "Phosphorus", row: 3, col: 15, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "S", atomicNumber: 16, fullName: "Sulfur", row: 3, col: 16, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "Cl", atomicNumber: 17, fullName: "Chlorine", row: 3, col: 17, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "Ar", atomicNumber: 18, fullName: "Argon", row: 3, col: 18, type: elementTypes.NOBLE_GAS},
    {symbol: "K", atomicNumber: 19, fullName: "Potassium", row: 4, col: 1, type: elementTypes.ALKALI_METAL},
    {symbol: "Ca", atomicNumber: 20, fullName: "Calcium", row: 4, col: 2, type: elementTypes.ALKALINE_EARTH_METAL},
    {symbol: "Sc", atomicNumber: 21, fullName: "Scandium", row: 4, col: 3, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ti", atomicNumber: 22, fullName: "Titanium", row: 4, col: 4, type: elementTypes.TRANSITION_METAL},
    {symbol: "V", atomicNumber: 23, fullName: "Vanadium", row: 4, col: 5, type: elementTypes.TRANSITION_METAL},
    {symbol: "Cr", atomicNumber: 24, fullName: "Chromium", row: 4, col: 6, type: elementTypes.TRANSITION_METAL},
    {symbol: "Mn", atomicNumber: 25, fullName: "Manganese", row: 4, col: 7, type: elementTypes.TRANSITION_METAL},
    {symbol: "Fe", atomicNumber: 26, fullName: "Iron", row: 4, col: 8, type: elementTypes.TRANSITION_METAL},
    {symbol: "Co", atomicNumber: 27, fullName: "Cobalt", row: 4, col: 9, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ni", atomicNumber: 28, fullName: "Nickel", row: 4, col: 10, type: elementTypes.TRANSITION_METAL},
    {symbol: "Cu", atomicNumber: 29, fullName: "Copper", row: 4, col: 11, type: elementTypes.TRANSITION_METAL},
    {symbol: "Zn", atomicNumber: 30, fullName: "Zinc", row: 4, col: 12, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ga", atomicNumber: 31, fullName: "Gallium", row: 4, col: 13, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Ge", atomicNumber: 32, fullName: "Germanium", row: 4, col: 14, type: elementTypes.METALLOID},
    {symbol: "As", atomicNumber: 33, fullName: "Arsenic", row: 4, col: 15, type: elementTypes.METALLOID},
    {symbol: "Se", atomicNumber: 34, fullName: "Selenium", row: 4, col: 16, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "Br", atomicNumber: 35, fullName: "Bromine", row: 4, col: 17, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "Kr", atomicNumber: 36, fullName: "Krypton", row: 4, col: 18, type: elementTypes.NOBLE_GAS},
    {symbol: "Rb", atomicNumber: 37, fullName: "Rubidium", row: 5, col: 1, type: elementTypes.ALKALI_METAL},
    {symbol: "Sr", atomicNumber: 38, fullName: "Strontium", row: 5, col: 2, type: elementTypes.ALKALINE_EARTH_METAL},
    {symbol: "Y", atomicNumber: 39, fullName: "Yttrium", row: 5, col: 3, type: elementTypes.TRANSITION_METAL},
    {symbol: "Zr", atomicNumber: 40, fullName: "Zirconium", row: 5, col: 4, type: elementTypes.TRANSITION_METAL},
    {symbol: "Nb", atomicNumber: 41, fullName: "Niobium", row: 5, col: 5, type: elementTypes.TRANSITION_METAL},
    {symbol: "Mo", atomicNumber: 42, fullName: "Molybdenum", row: 5, col: 6, type: elementTypes.TRANSITION_METAL},
    {symbol: "Tc", atomicNumber: 43, fullName: "Technetium", row: 5, col: 7, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ru", atomicNumber: 44, fullName: "Ruthenium", row: 5, col: 8, type: elementTypes.TRANSITION_METAL},
    {symbol: "Rh", atomicNumber: 45, fullName: "Rhodium", row: 5, col: 9, type: elementTypes.TRANSITION_METAL},
    {symbol: "Pd", atomicNumber: 46, fullName: "Palladium", row: 5, col: 10, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ag", atomicNumber: 47, fullName: "Silver", row: 5, col: 11, type: elementTypes.TRANSITION_METAL},
    {symbol: "Cd", atomicNumber: 48, fullName: "Cadmium", row: 5, col: 12, type: elementTypes.TRANSITION_METAL},
    {symbol: "In", atomicNumber: 49, fullName: "Indium", row: 5, col: 13, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Sn", atomicNumber: 50, fullName: "Tin", row: 5, col: 14, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Sb", atomicNumber: 51, fullName: "Antimony", row: 5, col: 15, type: elementTypes.METALLOID},
    {symbol: "Te", atomicNumber: 52, fullName: "Tellurium", row: 5, col: 16, type: elementTypes.METALLOID},
    {symbol: "I", atomicNumber: 53, fullName: "Iodine", row: 5, col: 17, type: elementTypes.REACTIVE_NONMETAL},
    {symbol: "Xe", atomicNumber: 54, fullName: "Xenon", row: 5, col: 18, type: elementTypes.NOBLE_GAS},
    {symbol: "Cs", atomicNumber: 55, fullName: "Cesium", row: 6, col: 1, type: elementTypes.ALKALI_METAL},
    {symbol: "Ba", atomicNumber: 56, fullName: "Barium", row: 6, col: 2, type: elementTypes.ALKALINE_EARTH_METAL},
    {symbol: "La", atomicNumber: 57, fullName: "Lanthanum", row: 6, col: 3, type: elementTypes.LANTHANIDE},
    {symbol: "Ce", atomicNumber: 58, fullName: "Cerium", row: 8, col: 4, type: elementTypes.LANTHANIDE},
    {symbol: "Pr", atomicNumber: 59, fullName: "Praseodymium", row: 8, col: 5, type: elementTypes.LANTHANIDE},
    {symbol: "Nd", atomicNumber: 60, fullName: "Neodymium", row: 8, col: 6, type: elementTypes.LANTHANIDE},
    {symbol: "Pm", atomicNumber: 61, fullName: "Promethium", row: 8, col: 7, type: elementTypes.LANTHANIDE},
    {symbol: "Sm", atomicNumber: 62, fullName: "Samarium", row: 8, col: 8, type: elementTypes.LANTHANIDE},
    {symbol: "Eu", atomicNumber: 63, fullName: "Europium", row: 8, col: 9, type: elementTypes.LANTHANIDE},
    {symbol: "Gd", atomicNumber: 64, fullName: "Gadolinium", row: 8, col: 10, type: elementTypes.LANTHANIDE},
    {symbol: "Tb", atomicNumber: 65, fullName: "Terbium", row: 8, col: 11, type: elementTypes.LANTHANIDE},
    {symbol: "Dy", atomicNumber: 66, fullName: "Dysprosium", row: 8, col: 12, type: elementTypes.LANTHANIDE},
    {symbol: "Ho", atomicNumber: 67, fullName: "Holmium", row: 8, col: 13, type: elementTypes.LANTHANIDE},
    {symbol: "Er", atomicNumber: 68, fullName: "Erbium", row: 8, col: 14, type: elementTypes.LANTHANIDE},
    {symbol: "Tm", atomicNumber: 69, fullName: "Thulium", row: 8, col: 15, type: elementTypes.LANTHANIDE},
    {symbol: "Yb", atomicNumber: 70, fullName: "Ytterbium", row: 8, col: 16, type: elementTypes.LANTHANIDE},
    {symbol: "Lu", atomicNumber: 71, fullName: "Lutetium", row: 8, col: 17, type: elementTypes.LANTHANIDE},
    {symbol: "Hf", atomicNumber: 72, fullName: "Hafnium", row: 6, col: 4, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ta", atomicNumber: 73, fullName: "Tantalum", row: 6, col: 5, type: elementTypes.TRANSITION_METAL},
    {symbol: "W", atomicNumber: 74, fullName: "Tungsten", row: 6, col: 6, type: elementTypes.TRANSITION_METAL},
    {symbol: "Re", atomicNumber: 75, fullName: "Rhenium", row: 6, col: 7, type: elementTypes.TRANSITION_METAL},
    {symbol: "Os", atomicNumber: 76, fullName: "Osmium", row: 6, col: 8, type: elementTypes.TRANSITION_METAL},
    {symbol: "Ir", atomicNumber: 77, fullName: "Iridium", row: 6, col: 9, type: elementTypes.TRANSITION_METAL},
    {symbol: "Pt", atomicNumber: 78, fullName: "Platinum", row: 6, col: 10, type: elementTypes.TRANSITION_METAL},
    {symbol: "Au", atomicNumber: 79, fullName: "Gold", row: 6, col: 11, type: elementTypes.TRANSITION_METAL},
    {symbol: "Hg", atomicNumber: 80, fullName: "Mercury", row: 6, col: 12, type: elementTypes.TRANSITION_METAL},
    {symbol: "Tl", atomicNumber: 81, fullName: "Thallium", row: 6, col: 13, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Pb", atomicNumber: 82, fullName: "Lead", row: 6, col: 14, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Bi", atomicNumber: 83, fullName: "Bismuth", row: 6, col: 15, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Po", atomicNumber: 84, fullName: "Polonium", row: 6, col: 16, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "At", atomicNumber: 85, fullName: "Astatine", row: 6, col: 17, type: elementTypes.POST_TRANSITION_METAL},
    {symbol: "Rn", atomicNumber: 86, fullName: "Radon", row: 6, col: 18, type: elementTypes.NOBLE_GAS},
    {symbol: "Fr", atomicNumber: 87, fullName: "Francium", row: 7, col: 1, type: elementTypes.ALKALI_METAL},
    {symbol: "Ra", atomicNumber: 88, fullName: "Radium", row: 7, col: 2, type: elementTypes.ALKALINE_EARTH_METAL},
    {symbol: "Ac", atomicNumber: 89, fullName: "Actinium", row: 7, col: 3, type: elementTypes.ACTINIDE},
    {symbol: "Th", atomicNumber: 90, fullName: "Thorium", row: 9, col: 4, type: elementTypes.ACTINIDE},
    {symbol: "Pa", atomicNumber: 91, fullName: "Protactinium", row: 9, col: 5, type: elementTypes.ACTINIDE},
    {symbol: "U", atomicNumber: 92, fullName: "Uranium", row: 9, col: 6, type: elementTypes.ACTINIDE},
    {symbol: "Np", atomicNumber: 93, fullName: "Neptunium", row: 9, col: 7, type: elementTypes.ACTINIDE},
    {symbol: "Pu", atomicNumber: 94, fullName: "Plutonium", row: 9, col: 8, type: elementTypes.ACTINIDE},
    {symbol: "Am", atomicNumber: 95, fullName: "Americium", row: 9, col: 9, type: elementTypes.ACTINIDE},
    {symbol: "Cm", atomicNumber: 96, fullName: "Curium", row: 9, col: 10, type: elementTypes.ACTINIDE},
    {symbol: "Bk", atomicNumber: 97, fullName: "Berkelium", row: 9, col: 11, type: elementTypes.ACTINIDE},
    {symbol: "Cf", atomicNumber: 98, fullName: "Californium", row: 9, col: 12, type: elementTypes.ACTINIDE},
    {symbol: "Es", atomicNumber: 99, fullName: "Einsteinium", row: 9, col: 13, type: elementTypes.ACTINIDE},
    {symbol: "Fm", atomicNumber: 100, fullName: "Fermium", row: 9, col: 14, type: elementTypes.ACTINIDE},
    {symbol: "Md", atomicNumber: 101, fullName: "Mendelevium", row: 9, col: 15, type: elementTypes.ACTINIDE},
    {symbol: "No", atomicNumber: 102, fullName: "Nobelium", row: 9, col: 16, type: elementTypes.ACTINIDE},
    {symbol: "Lr", atomicNumber: 103, fullName: "Lawrencium", row: 9, col: 17, type: elementTypes.ACTINIDE},
    {symbol: "Rf", atomicNumber: 104, fullName: "Rutherfordium", row: 7, col: 4, type: elementTypes.TRANSITION_METAL},
    {symbol: "Db", atomicNumber: 105, fullName: "Dubnium", row: 7, col: 5, type: elementTypes.TRANSITION_METAL},
    {symbol: "Sg", atomicNumber: 106, fullName: "Seaborgium", row: 7, col: 6, type: elementTypes.TRANSITION_METAL},
    {symbol: "Bh", atomicNumber: 107, fullName: "Bohrium", row: 7, col: 7, type: elementTypes.TRANSITION_METAL},
    {symbol: "Hs", atomicNumber: 108, fullName: "Hassium", row: 7, col: 8, type: elementTypes.TRANSITION_METAL},
    {symbol: "Mt", atomicNumber: 109, fullName: "Meitnerium", row: 7, col: 9, type: elementTypes.UNKNOWN},
    {symbol: "Ds", atomicNumber: 110, fullName: "Darmstadtium", row: 7, col: 10, type: elementTypes.UNKNOWN},
    {symbol: "Rg", atomicNumber: 111, fullName: "Roentgenium", row: 7, col: 11, type: elementTypes.UNKNOWN},
    {symbol: "Cn", atomicNumber: 112, fullName: "Copernicium", row: 7, col: 12, type: elementTypes.UNKNOWN},
    {symbol: "Nh", atomicNumber: 113, fullName: "Nihonium", row: 7, col: 13, type: elementTypes.UNKNOWN},
    {symbol: "Fl", atomicNumber: 114, fullName: "Flerovium", row: 7, col: 14, type: elementTypes.UNKNOWN},
    {symbol: "Mc", atomicNumber: 115, fullName: "Moscovium", row: 7, col: 15, type: elementTypes.UNKNOWN},
    {symbol: "Lv", atomicNumber: 116, fullName: "Livermorium", row: 7, col: 16, type: elementTypes.UNKNOWN},
    {symbol: "Ts", atomicNumber: 117, fullName: "Tennessine", row: 7, col: 17, type: elementTypes.UNKNOWN},
    {symbol: "Og", atomicNumber: 118, fullName: "Oganesson", row: 7, col: 18, type: elementTypes.UNKNOWN}
];

// Returns the color for a specific element type
function getColorForElementType(elementType) {
    switch (elementType) {
        case elementTypes.ALKALI_METAL:
            return colors.alkaliMetals;
        case elementTypes.ALKALINE_EARTH_METAL:
            return colors.alkalineEarthMetals;
        case elementTypes.TRANSITION_METAL:
            return colors.transitionMetals;
        case elementTypes.POST_TRANSITION_METAL:
            return colors.postTransitionMetals;
        case elementTypes.METALLOID:
            return colors.metalloids;
        case elementTypes.REACTIVE_NONMETAL:
            return colors.reactiveNonmetals;
        case elementTypes.NOBLE_GAS:
            return colors.nobleGases;
        case elementTypes.LANTHANIDE:
            return colors.lanthanides;
        case elementTypes.ACTINIDE:
            return colors.actinides;
        case elementTypes.UNKNOWN:
            return colors.unknown;
        default:
            return color(255, 255, 255);
    }
}


rectMode(CENTER);
ellipseMode(CENTER);
textAlign(CENTER, CENTER);

background(230, 230, 230);

// Draw a single element's square
function drawElement(x, y, symbol, atomicNumber, fullName, color){
    fill(color);
    stroke(0);
    rect(x, y, 60, 60, 10);

    // Atomic number (above the symbol)
    fill(0);
    textSize(12);
    text(atomicNumber, x, y - 20);

    // Element symbol
    textSize(16);
    text(symbol, x, y);

    // Element full name (below the symbol)
    textSize(10);
    text(fullName, x, y + 20);
}

// Draw the entire periodic table
function drawTable(x, y, spacing, scaleInput){
    pushMatrix();
    translate(x, y);
    scale(scaleInput);

    for (var i = 0; i < elements.length; i++){
        var element = elements[i];
        var x = (element.col - 1) * spacing;
        var y = (element.row - 1) * spacing;

        drawElement(x, y, element.symbol, element.atomicNumber, element.fullName, getColorForElementType(element.type));
    }
    
    popMatrix();
}

drawTable(35, 145, 80, 0.53);

fill(33, 24, 0);
textSize(60);
textFont(createFont('Arial Black'));
text("Contest:", 400, 57);

textSize(45);
textFont(createFont('Arial'));
text("E L E M E N T S", 400, 117);

textSize(30);
text("Deadline: February 28, 2025", 400, 554);
