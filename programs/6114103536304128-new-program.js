// Unity Engine on KA. By Mushy Avocado
// Demo program: https://www.khanacademy.org/computer-programming/unity-pjs-edition/6174871636066304
var isEditor = isEditor || false; // Do not change
var Unity = (function() {
    
    // Input module
    var Input = (function() {
        
        var listeners = {};
        var isCaptured = false;
        
        // Stops subsequent event listeners from executing
        function capture() {
            isCaptured = true;
        }
        
        function on(event, callback, thisValue) {
            if (!listeners[event]) {
                listeners[event] = [];
            }
            var listener = {
                event: event,
                callback: callback,
                thisValue: thisValue,
            };  
            listeners[event].push(listener);
            return listener;
        }
        
        function off(listener) {
            if (listeners[listener.event]) {
                var index = listeners[listener.event].indexOf(listener);
                if (index > -1) {
                    listeners[listener.event].splice(index, 1);   
                }
            }
        }
        
        function emit(event, arg1, arg2, arg3, etc) {
            var callbacks = listeners[event];
            if (callbacks) {
                var args = Array.prototype.slice.call(arguments, 1);
                isCaptured = false;
                for (var i = 0; i < callbacks.length; i++) {
                    callbacks[i].callback.apply(callbacks[i].thisValue || null, args);
                    if (isCaptured) {
                        break;
                    }
                }
            }
        }
        
        function inputFunction(name) {
            return function(data) {
                emit(name, data);
            };
        }
        
        mousePressed = inputFunction("mousePressed");
        mouseClicked = inputFunction("mouseClicked");
        mouseReleased = inputFunction("mouseReleased");
        mouseOver = inputFunction("mouseOver");
        mouseMoved = inputFunction("mouseMoved");
        mouseOut = inputFunction("mouseOut");
        keyPressed = inputFunction("keyPressed");
        keyReleased = inputFunction("keyReleased");
        keyTyped = inputFunction("keyTyped");
        touchStart = inputFunction("touchStart");
        touchEnd = inputFunction("touchEnd");
        touchMove = inputFunction("touchMove");
        mouseDragged = inputFunction("mouseDragged");
        
        var keyboard = [];
        var keysDown = [];
        
        var keyCodes = {
            "0": 48,
            "1": 49,
            "2": 50,
            "3": 51,
            "4": 52,
            "5": 53,
            "6": 54,
            "7": 55,
            "8": 56,
            "9": 57,
            "backspace": 8,
            "tab": 9,
            "enter": 13,
            "shift": 16,
            "ctrl": 17,
            "alt": 18,
            "pausebreak": 19,
            "capslock": 20,
            "esc": 27,
            "space": 32,
            "pageup": 33,
            "pagedown": 34,
            "end": 35,
            "home": 36,
            "leftarrow": 37,
            "uparrow": 38,
            "rightarrow": 39,
            "downarrow": 40,
            "print_screen":44,
            "insert": 45,
            "delete": 46,
            "a": 65,
            "b": 66,
            "c": 67,
            "d": 68,
            "e": 69,
            "f": 70,
            "g": 71,
            "h": 72,
            "i": 73,
            "j": 74,
            "k": 75,
            "l": 76,
            "m": 77,
            "n": 78,
            "o": 79,
            "p": 80,
            "q": 81,
            "r": 82,
            "s": 83,
            "t": 84,
            "u": 85,
            "v": 86,
            "w": 87,
            "x": 88,
            "y": 89,
            "z": 90,
            "leftwindowkey": 91,
            "rightwindowkey": 92,
            "selectkey": 93,
            "numpad0": 96,
            "numpad1": 97,
            "numpad2": 98,
            "numpad3": 99,
            "numpad4": 100,
            "numpad5": 101,
            "numpad6": 102,
            "numpad7": 103,
            "numpad8": 104,
            "numpad9": 105,
            "multiply": 106,
            "add": 107,
            "subtract": 109,
            "decimalpoint": 110,
            "divide": 111,
            "f1": 112,
            "f2": 113,
            "f3": 114,
            "f4": 115,
            "f5": 116,
            "f6": 117,
            "f7": 118,
            "f8": 119,
            "f9": 120,
            "f10": 121,
            "f11": 122,
            "f12": 123,
            "numlock": 144,
            "scrolllock": 145,
            "semicolon": 186,
            "equalsign": 187,
            "comma": 188,
            "dash": 189,
            "period": 190,
            "forwardslash": 191,
            "graveaccent": 192,
            "openbracket": 219,
            "backslash": 220,
            "closebracket": 221,
            "singlequote": 222  
        };
        
        function Key(keyCode) {
            this.keyCode = typeof keyCode === "string" ? keyCodes[keyCode] : keyCode;
            this.pressed = false;
            this.justReleased = false;
            this.justPressed = false;
            keyboard.push(this);
        }
        
        var keyPress = false;
        var keyType = false;
        var keyCode2 = 0;
        
        on("keyTyped", function() {
            keyType = true; 
        });
        
        on("keyPressed", function() {
            keyPress = true;
            keyCode2 = keyCode;
            keysDown[keyCode] = true;
        });
        
        on("keyReleased", function() {
            keysDown[keyCode] = false;
        });
        
        var click = false;
        
        on("mouseReleased", function() {
            click = true;
        });
        
        function update() {
            click = false;
            keyboard.forEach(function(key) {
                if (keysDown[key.keyCode]) {
                    key.justPressed = !key.pressed;
                    key.pressed = true;   
                }
                if (!keysDown[key.keyCode]) {
                    key.justReleased = key.pressed;
                    key.pressed = false;   
                }
            });
            keyPress = false;
            keyType = false;
        }
        
        random();
        return {
            addKey: function(keyCode) {
                return new Key(keyCode);
            },
            update: update,
            on: on,
            off: off,
            capture: capture,
            get click() {
                return click;  
            },
            set click(value) {
                click = value;
            },
            get keyPress() {
                return keyPress;  
            },
            get keyType() {
                return keyType;  
            },
            get keyCode() {
                return keyCode2;  
            },
        };
    })();
    
    var ctrl = Input.addKey("ctrl");
    var toggleEditorKey = Input.addKey("forwardslash");
    
    var thumbnail = "";
    var thumbnailPassword = "thumbnail";
    
    function drawLogo(x, y, size) {
        pushMatrix();
        
        translate(x, y);
        scale(size);
        
        var slope = sin(30) / cos(30);
        
        fill(128);
        noStroke();
        
        quad(0, 0, -10, -10 * slope, 0, -20 * slope, 10, -10 * slope);
        
        fill(76);
        quad(0, 0, -10, -10 * slope, -10, 10 * slope, 0, 20 * slope); 
        
        fill(0);
        quad(0, 0, 10, -10 * slope, 10, 10 * slope, 0, 20 * slope); 
        
        var offsetY = 4;
        var whitespaceSize = 4.5;
        
        fill(255);
        quad(0, -offsetY * slope, -whitespaceSize, (-whitespaceSize - offsetY) * slope, 0, (-whitespaceSize * 2 - offsetY) * slope, whitespaceSize, (-whitespaceSize - offsetY) * slope);
        
        rect(-1, -offsetY - 8, 2, 7);
        
        rotate(-120);
        
        quad(0, -offsetY * slope, -whitespaceSize, (-whitespaceSize - offsetY) * slope, 0, (-whitespaceSize * 2 - offsetY) * slope, whitespaceSize, (-whitespaceSize - offsetY) * slope);
        
        rect(-1, -offsetY - 8, 2, 7);
        rotate(-120);
        
        quad(0, -offsetY * slope, -whitespaceSize, (-whitespaceSize - offsetY) * slope, 0, (-whitespaceSize * 2 - offsetY) * slope, whitespaceSize, (-whitespaceSize - offsetY) * slope);
        
        rect(-1, -offsetY - 8, 2, 7);
        
        popMatrix();
    
    }
    
    Input.on("keyTyped", function() {
        thumbnail += key.toString();
        if (thumbnail === thumbnailPassword) {
            background(255);
            drawLogo(width / 2, height / 2, 20);
            noLoop();
        }
    });
    
    var gameObjects = [];
    var selectedGameObject = null;
    var selectedComponent = null;
    var components = {};
    var sceneName = "Unnamed";
    var scenes = {};
    var customInspectors = {};
    var console = (function() { return this.console; })();
    var GameObject;
    var gameObjectNames = {};
    var currentScene = null;
    
    // Theme
    var themes = {
        dark: {
            main: color(240),
            dark: color(100),
            accent: color(150),
        },
    };
    var theme = themes.dark;

    function loadScene(id) {        
        if (!scenes[id]) {
            println("Cannot load scene " + id + ": it has not been created.");
            return;
        }
        function destroyComponent(comp) {
            if (typeof comp.destroy === "function") {
                comp.destroy();
            }
        }
        while (gameObjects.length > 0) {
            gameObjects.pop().components.forEach(destroyComponent);
        }
        sceneName = id;
        var data = scenes[id];
        currentScene = id;
        data.forEach(function(go) {
            try {
                var gameObject = new GameObject(go.name);
                go.components.forEach(function(compData) {
                    if (components[compData._name]) {
                        Object.assign(gameObject.addComponent(components[compData._name]), compData);
                    }
                });
                gameObject.awake();
            } catch(e) {
                console.error(e);
                println(e);
            }
        });   
    }

    var JSON = (function() { 
        return this.JSON;
    })();
    
    // For writing menus easily
    var Inspector = (function() {
        
        // Converts camelCase to spaces and proper capitalization.
        function formatCamelCase(input) {
            if (input.length > 1) {
                var result = input.replace(/([A-Z])/g, ' $1').toLowerCase();
                result = result.charAt(0).toUpperCase() + result.slice(1);
                
                return result;
            } else {
                return input;   
            }
        }
        
        var openInspector = null;
        var selectedLayout = null;
        var currentLayout = null;
        var selectedTextboxValue = null;
        var isCapturing = false;
        
        var scrollUp = Input.addKey("uparrow");
        var scrollDown = Input.addKey("downarrow");
        
        Input.on("mouseClicked", function() {
            if (isCapturing) {
                Input.capture();   
            }
        });
        
        Input.on("mousePressed", function() {
            if (isCapturing) {
                Input.capture();   
            }
        });
        
        Input.on("mouseReleased", function() {
            if (isCapturing) {
                Input.capture();   
            }
        });
        
        Input.on("mouseDragged", function() {
            if (isCapturing) {
                Input.capture();   
            }
        });
        
        function Layout(x, y, width, height, createLayout) {
            this.currentY = 0;
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.createLayout = createLayout;
            this.spacing = 10;
            this.textboxIndex = 0;
            this.selectedTextboxIndex = -1;
            this.previousSelectedTextboxIndex = -1;
            this.scrollY = 0;
        }
        
        Layout.prototype.horizontalLine = function() {
            strokeWeight(3);
            stroke(theme.accent);
            line(this.x + 10, this.currentY + 20, this.x + this.width - 10, this.currentY + 20);
            this.currentY += 35;
        };
        
        // Serializes a boolean property
        Layout.prototype.boolean = function(status, message) {
            stroke(theme.accent);
            strokeWeight(2);
            noFill();
            if (status) {
                fill(theme.light);
            }
            rect(this.x + 30, this.currentY + 15, 15, 15, 3);
            fill(theme.light);
            textSize(15);
            textAlign(LEFT, TOP);
            text(message, this.x + 75, this.currentY + 15);
            var hover = mouseX > 30 && mouseX < this.width - 30 && mouseY > this.currentY + 15 && mouseY < this.currentY + 30;
            this.currentY += 25;
            if (hover) {
                cursor(HAND);
                if (Input.click) {
                    return !status;   
                }
            }
            return status;
        };
        
        // Serializes a string property
        Layout.prototype.string = function(value, message) {
            if (mouseX > this.x + 30 && mouseX < this.x + this.width - 30 && mouseY > this.currentY + 15 && mouseY < this.currentY + 35) {
                if (Input.click) {
                    this.selectedTextboxIndex = this.textboxIndex;   
                }
                cursor(TEXT);
            }
            
            var isSelected = selectedLayout === this && this.selectedTextboxIndex === this.textboxIndex;
            
            fill(theme.light);
            textSize(15);
            textAlign(LEFT, TOP);
            text(message, this.x + 30, this.currentY + 15);
            
            stroke(theme.accent);
            strokeWeight(2);
            noFill();
            rect(this.x + 140, this.currentY + 15, this.width - 170, 20, 3);
            
            textAlign(LEFT, CENTER);
            textSize(12);
            
            text(value.substring(value.length - 20, value.length) + (isSelected && millis() % 1000 < 500 ? "|" : ""), this.x + 150, this.currentY + 15 + 10);
            
            if (isSelected && Input.keyType) {
                if (Input.keyCode !== BACKSPACE) {
                    value += key.toString();
                } else {
                    value = value.slice(0, -1);   
                }
            }
            
            this.currentY += 35;
            this.textboxIndex++;
            
            return value;
        };
        
        // Serializes a number property
        Layout.prototype.number = function(value, message) {
            
            if (mouseX > this.x + 30 && mouseX < this.x + this.width - 30 && mouseY > this.currentY + 15 && mouseY < this.currentY + 35) {
                if (Input.click) {
                    this.previousSelectedTextboxIndex = this.selectedTextboxIndex;
                    this.selectedTextboxIndex = this.textboxIndex; 
                    selectedTextboxValue = JSON.stringify(value);
                }
                cursor(TEXT);
            }
            
            var wasSelected = this.previousSelectedTextboxIndex === this.textboxIndex;
            var isSelected = selectedLayout === this && this.selectedTextboxIndex === this.textboxIndex;
            
            fill(theme.light);
            textSize(15);
            textAlign(LEFT, TOP);
            text(message, this.x + 30, this.currentY + 15);
            
            stroke(theme.accent);
            strokeWeight(2);
            noFill();
            rect(this.x + 140, this.currentY + 15, this.width - 170, 20, 3);
            
            textAlign(LEFT, CENTER);
            textSize(12);
            
            text((selectedTextboxValue !== null && isSelected ? selectedTextboxValue : value) + (isSelected && millis() % 1000 < 500 ? "|" : ""), this.x + 150, this.currentY + 15 + 10);
            
            if (isSelected && Input.keyType) {
                if (Input.keyCode !== BACKSPACE) {
                    try {
                        selectedTextboxValue += key.toString();
                    } catch(e) {
                        
                    }
                } else {
                    if (selectedTextboxValue === null) {
                        selectedTextboxValue = "";   
                    } else {
                        selectedTextboxValue = selectedTextboxValue.slice(0, -1);   
                    }
                }
            }
            
            this.currentY += 35;
            this.textboxIndex++;
            
            var ret;
            if (isSelected) {
                try {
                    ret = JSON.parse(selectedTextboxValue);
                } catch(e){ 
                    ret = value;   
                }
            }
            return ret === 0 || ret ? ret : value;
        };
        
        // Adds a header
        Layout.prototype.header = function(message) {
            fill(theme.light);
            textSize(15);
            textAlign(CENTER, CENTER);
            text(message, this.x + this.width / 2, this.currentY + 25);
            this.currentY += 40;
        };
        
        // Creates a function
        Layout.prototype.button = function(message) {
            fill(theme.accent);
            noStroke();
            var width = this.width - 50;
            var x = this.x + (this.width - width) / 2;
            var y = this.currentY + 10;
            var height = 30;
            rect(x, y, width, height, 5);
            fill(theme.light);
            textSize(15);
            textAlign(CENTER, CENTER);
            text(message, x + width / 2, y + height / 2);
            this.currentY += height + this.spacing;
            var hover = mouseX > x && mouseX < x + width && mouseY > y && mouseY < y + height;
            if (hover) {
                cursor(HAND);
                return Input.click;
            }
            return false;
        };
        
        Layout.prototype.disabledButton = function(message) {
            stroke(theme.accent);
            fill(theme.dark);
            strokeWeight(3);
            var width = this.width - 50;
            var x = this.x + (this.width - width) / 2;
            var y = this.currentY + 10;
            var height = 30;
            rect(x, y, width, height, 5);
            fill(theme.accent);
            textSize(15);
            textAlign(CENTER, CENTER);
            text(message, x + width / 2, y + height / 2);
            this.currentY += height + this.spacing;
            var hover = mouseX > x && mouseX < x + width && mouseY > y && mouseY < y + height;
            if (hover) {
                cursor("not-allowed");
            }
            return false;  
        };
        
        var hasWarnedScroll = false;
        
        Layout.prototype.draw = function() {
            if (Input.click) {
                this.selectedTextboxIndex = -1;   
            }
            this.currentY = this.y - this.scrollY;
            this.textboxIndex = 0;
            fill(theme.dark);
            stroke(theme.accent);
            strokeWeight(3);
            rect(this.x, this.y, this.width, this.height);
            if (mouseX > this.x && mouseX < this.x + this.width && mouseY > this.y && mouseY < this.y + this.height) {
                selectedLayout = this;   
            }
            this.createLayout(this);
            if (selectedLayout === this) {
                if (scrollUp.pressed) {
                    this.scrollY -= 3;   
                } 
        }
            if (this.currentY + this.scrollY > this.y + this.height) {
                if (!hasWarnedScroll) {
                    hasWarnedScroll = true;
                    println("Use the arrow keys to scroll");
                }
                if (selectedLayout === this) {
                    if (scrollUp.pressed) {
                        this.scrollY -= 1.5;   
                    } 
                    if (scrollDown.pressed) {
                        this.scrollY += 3;       
                    }
                }
            }
            this.scrollY = constrain(this.scrollY, 0, max(this.currentY + this.scrollY - this.height + 100, 0));
        };
        
        function CustomInspector(createLayout) {
            Layout.call(this, 0, 0, 300, height, createLayout);
        }
        
        CustomInspector.prototype = Object.create(Layout.prototype);
        
        // Serializes an object. Only serializes strings, numbers, and booleans
        function fromObject(object, header) {
            return new CustomInspector(function(layout) {
                if (header) {
                    layout.header(header);
                }
                Object.keys(object).forEach(function(key) {
                    if (key === "constructor" || key === "__id") {
                        return;   
                    }
                    var value = object[key];
                    var label = formatCamelCase(key);
                    if (key.startsWith("_")) {
                        return;   
                    }
                    switch(typeof value) {
                        case "number":
                            object[key] = layout.number(value, label);
                            break;
                        case "boolean":
                            object[key] = layout.boolean(value, label);
                            break;
                        case "string":
                            object[key] = layout.string(value, label);
                            break;
                        
                    }
                });
            });
        }
        
        return {
            open: function(inspector) {
                openInspector = inspector;  
            },
            draw: function() {
                isCapturing = !!selectedLayout;
                selectedLayout = null; 
                if (openInspector) {
                    openInspector.draw();   
                }
            },
            Layout: Layout,
            CustomInspector: CustomInspector,
            fromObject: fromObject,
            get openInspector() {
                return openInspector;  
            },
        };
        
    })();
    
    // Saving data
    var Save = (function() {
        
        function getSaveString() {
            return JSON.stringify(gameObjects.map(function(go) {
                return {
                    name: go.name,
                    components: go.components.map(function(comp) {
                        var compData = Object.assign({}, comp);
                        Object.keys(compData).forEach(function(key) {
                            if (typeof compData[key] !== "string" && typeof compData[key] !== "number") {
                                delete compData[key];
                            }
                        });
                        delete compData.gameObject;
                        return compData;
                    }),
                };
            }));
        }
        
        return {
            log: function() {
                _clearLogs();
                println("Unity.scene('" + sceneName + "', " + getSaveString() + ");");  
            },
        };
        
    })();
    
    Input.on("keyReleased", function(e) {
        if (toggleEditorKey.pressed) {
            if (isEditor) {
                Inspector.open(new Inspector.CustomInspector(function(layout) {
                    layout.header("Are you sure you want to exit?");
                    layout.header("Unsaved changes will be lost.");
                    if (layout.button("Yes")) {
                        isEditor = !isEditor;
                        Program.restart(); 
                    } 
                    if (layout.button("Cancel")) {
                        Inspector.open(null);   
                    }
                }));
            } else {
                isEditor = !isEditor;
                Program.restart();
            }
        }
    });
    
    var selectComponentMenu;
    var addComponentMenu = new Inspector.CustomInspector(function(layout) {
        layout.header("Select a component to add");
        Object.entries(components).forEach(function(entry) {
            var name = entry[0];
            var comp = entry[1];
            if (layout.button(name)) {
                selectedGameObject.addComponent(comp);
                Inspector.open(selectComponentMenu);
            }
        });
    });
    
    var removeComponentMenu = new Inspector.CustomInspector(function(layout) {
        layout.header("Select a component to remove");
        selectedGameObject.components.forEach(function(comp, i) {
            if (layout.button(comp._name)) {
                selectedGameObject.components.splice(i, 1);
                Inspector.open(selectComponentMenu);
            }
        });
    });
    
    selectComponentMenu = new Inspector.CustomInspector(function(layout) {
        if (selectedGameObject.components.length > 0) {
            layout.header("Select a component to edit");
            selectedGameObject.components.forEach(function(comp) {
                if (layout.button(comp._name)) {
                    selectedComponent = comp;
                    if (customInspectors[comp._name]) {
                        Inspector.open(customInspectors[comp._name]);
                    } else {
                        Inspector.open(Inspector.fromObject(comp, comp._name));   
                    }
                }
            });
            layout.horizontalLine();
        }
        
        layout.header("Modify game object");
        
        selectedGameObject.name = layout.string(selectedGameObject.name, "Name");
        
        var index = gameObjects.indexOf(selectedGameObject);
        if (index > 0) {
            if (layout.button("Move up in hierarchy")) {
                gameObjects.splice(index, 1);
                gameObjects.splice(index - 1, 0, selectedGameObject);
            }
        } else {
            layout.disabledButton("Move up in hierarchy");   
        }
        
        if (index < gameObjects.length - 1) {
            if (layout.button("Move down in hierarchy")) {
                gameObjects.splice(index, 1);
                gameObjects.splice(index + 1, 0, selectedGameObject);
            }
        } else {
            layout.disabledButton("Move down in hierarchy");   
        }
        
        if (layout.button("Delete")) {
            gameObjects.splice(index, 1);
            Inspector.open(null);
        }
        
        if (layout.button("Add component")) {
            Inspector.open(addComponentMenu);
        }
        if (layout.button("Remove component")) {
            Inspector.open(removeComponentMenu);
        }
    });
    
    var toolbar = new Inspector.Layout(width - 250, 0, 250, height, function(layout) {
        layout.header("Edit scene");
        
        sceneName = layout.string(sceneName, "Scene name");
        
        
        if (layout.button("Save scene")) {
            Save.log();
        }
        
        layout.header("Press / to enter play mode");
        
        layout.horizontalLine();
        layout.header("Create game object");
        
        if (layout.button("Create")) {
            var go = new GameObject();
        }
        
        layout.horizontalLine();
        
        layout.header("Edit hierarchy");
        
        gameObjects.forEach(function(go) {
            if (layout.button(go.name)) {
                selectedGameObject = go;
                Inspector.open(selectComponentMenu);
            }
        });
    });
    
    
    function GameObject(name) {
        name = name || "Unnamed";
        gameObjectNames[name] = this;
        Object.defineProperty(this, "name", {
            get: function() {
                return name;
            },
            set: function(value) {
                delete gameObjectNames[name];
                name = value;
                gameObjectNames[name] = this;
            },
        });
        this.components = []; 
        this.hasAwoken = false;
        gameObjects.push(this);
    }
    
    GameObject.prototype.awake = function() {
        this.hasAwoken = true;
        this.components.forEach(function(comp) {
            if (typeof comp.awake === "function") {
                comp.awake();   
            }
        });
    };
    
    GameObject.prototype.addComponent = function(Component) {
        var comp = new Component();
        comp.gameObject = this;
        Object.keys(components).forEach(function(key) {
            if (components[key] === Component) {
                comp._name = key;
            }
        });
        this.components.push(comp);
        if (this.hasAwoken && typeof comp.awake === "function") {
            comp.awake();
        }
        return comp;
    };
    
    GameObject.prototype.getComponent = function(Component) {
        var result = this.components.find(function(comp) {
            return comp instanceof Component; 
        });
        if (!result) {
            println("Failed to getComponent() on game object " + this.name + ": Component not found.");   
        }
        return result;
    };
    
    GameObject.prototype.draw = function() {
        this.components.forEach(function(comp) {
            if (!comp._hasStarted) {
                comp._hasStarted = true;
                if (typeof comp.start === "function") {
                    comp.start();   
                }
            } else if (typeof comp.draw === "function") {
                comp.draw(); 
            }
        });
    };
    
    draw = function() {
        cursor(ARROW);
        background(theme.light);
        if (!isEditor) {
            try {
                for (var i = 0; i < gameObjects.length; i++) {
                    var go = gameObjects[i];
                    if (go.markedForDeath) {
                        go.markedForDeath = false;
                        gameObjects.splice(i, 1);
                        i--;
                        continue;
                    }
                    go.draw();
                }
            } catch(e) {
                println(e.infiniteLoopNodeType ? "Infinite loop or max call stack size exceeded." : (e.message || e));
                noLoop();
            }
        }
        if (isEditor) {
            toolbar.draw();
            Inspector.draw();
        }
        Input.update();
    };
    
    
    return {
        destroy: function(obj) {
            if (obj instanceof GameObject) {
                obj.components.forEach(function(comp) {
                    if (typeof comp.destroy === "function") {
                        comp.destroy();   
                    }
                });
                obj.markedForDeath = true;   
                delete gameObjectNames[obj.name];
            } else if (obj.gameObject) {
                obj.gameObject.components.splice(obj.gameObject.components.indexOf(obj), 1);
            }
        },
        instantiate: function() {
            var go = new GameObject();
            go.awake();
            return go;
        },
        component: function(name, constructor) {
            components[name] = constructor; 
        },
        Input: Input,
        scene: function(id, data) {
            scenes[id] = data;
        },
        load: loadScene,
        reload: function() {
            if (currentScene) {
                this.load(currentScene);  
            }
        },
        inspector: function(name, callback) {
            customInspectors[name] = new Inspector.CustomInspector(function(layout) {
                callback(selectedComponent, layout); 
            });
        },
        find: function(name) {
            return gameObjectNames[name] || null;  
        },
    };
})();

var AIR_LIGHTING_DECAY = 0.8; // Controls how much light can travel through the air (1 means it lights up everything in the air)
var GROUND_LIGHTING_DECAY = 0.3; // Controls how much light can go through ground (1 means it lights up all the ground

var Level, palette, PlayerLight;

// {

String.prototype.replaceAt = function(index, replacement) {
    return this.substring(0, index) + replacement + this.substring(index + replacement.length);
};

// } Utilities

// {

function Transform() {
    this.x = 0;
    this.y = 0;
}

Unity.component("Transform", Transform);

// } Transform component
// {

function Background() {
    this.r = 0;
    this.g = 0;
    this.b = 0;
}

Background.prototype.draw = function() {
    background(this.r, this.g, this.b);
};

Unity.component("Background", Background);

// } Background component
// {

var mainCamera = null;

function Camera() {   
}

Camera.prototype.awake = function() {
    mainCamera = this.gameObject.getComponent(Transform);  
};

Unity.component("Camera", Camera);

// } Camera component
// {

// Store a list of collider components
var colliders = [];

function Collider() {
    this.width = 50;
    this.height = 50;
    this.transform = null;
    this.body = null;
    this.isTrigger = false;
}

Collider.prototype.start = function() {
    // Gets the Transform attached to the gameObject.
    this.transform = this.gameObject.getComponent(Transform);
    if (!this.isTrigger) {
        colliders.push(this);   
    }
};

Collider.prototype.overlap = function(other) {
    if (other === this) {
        return false;   
    }
    return other.transform.x + other.width > this.transform.x && other.transform.x < this.transform.x + this.width && other.transform.y + other.height > this.transform.y && other.transform.y < this.transform.y + this.height;   
};

Collider.prototype.destroy = function() {
    colliders.splice(colliders.indexOf(this), 1);
};

Unity.component("Collider", Collider);

// } Collider component
// {

// A simple component that manages collisions with other objects.
function Rigidbody() {
    this.collider = null;
    this.velocityX = 0;
    this.velocityY = 0;
    this.contacts = {};
}

// Called the before this component's first update
Rigidbody.prototype.start = function() {
    this.collider = this.gameObject.getComponent(Collider);
    this.transform = this.gameObject.getComponent(Transform);
    this.collider.body = this;
};

// draw is called every frame
Rigidbody.prototype.draw = function() {
    
    // Resolve collisions with other colliders
    
    this.contacts.left = null;
    this.contacts.right = null;
    this.contacts.top = null;
    this.contacts.bottom = null;
    
    // x axis collisions
    this.transform.x += this.velocityX;
    colliders.forEach(function(other) {
        if (this.collider.overlap(other)) {
            if (this.velocityX > 0) {
                this.transform.x = other.transform.x - this.collider.width;   
                this.contacts.right = other;
            } else {
                this.transform.x = other.transform.x + other.width;
                this.contacts.left = other;
            }
            this.velocityX = 0;
        }
    }.bind(this));
    
    // y axis collisions
    this.transform.y += this.velocityY;
    colliders.forEach(function(other) {
        if (this.collider.overlap(other)) {
            if (this.velocityY > 0) {
                this.transform.y = other.transform.y - this.collider.height; 
                this.contacts.bottom = other;
            } else {
                this.transform.y = other.transform.y + other.height;
                this.contacts.top = other;
            }
            this.velocityY = 0;
        }
    }.bind(this));
    
};

Unity.component("Rigidbody", Rigidbody);

// } Rigidbody component
// {

var imageLoader = null;

function drawPixelArt(data, originX, originY, width, height) { var pixels = data.pixels; var palette = data.palette; var pixelWidth = min(width / data.width, height / data.height); var pixelHeight = pixelWidth; originX -= ((data.width * pixelWidth) - width) / 2; originY -= ((data.height * pixelHeight) - height) / 2; for (var y = 0; y < pixels.length; y++) { for (var x = 0; x < pixels[y].length; x++) { if (!palette[pixels[y][x]]) { continue; } fill(palette[pixels[y][x]]); noStroke(); rect(originX + x * pixelWidth, originY + y * pixelHeight, pixelWidth, pixelHeight); } } }

var pixelArt = {
    lava0: {
        "palette": {
            ".": null,
            "a": -65536,
            "b": -34304,
            "c": -18432,
            "d": -6656
          },
          "pixels": [
            "a....aaa......aa",
            "aa..aaaaa...aaaa",
            "aaaaaaabaaaaaaaa",
            "bbaababbaabbaabb",
            "bbbabaabaabbabbb",
            "bbbbbbbbbbbbbbbb",
            "bbccbbcbbccbccbb",
            "bcccccccbcccccbb",
            "ccccccccccccccbc",
            "cccccccccccccccc",
            "ccccccccdccccccc",
            "cdcddccddcddcddc",
            "ddcddddddcdddddd",
            "ddcddddddddddddd",
            "dddddddddddddddd",
            "dddddddddddddddd"
          ],
          "width": 16,
          "height": 16,
          "actualWidth": 32,
          "actualHeight": 32,
    },
    lava1: {
        "palette": {
            ".": null,
            "a": -65536,
            "b": -34304,
            "c": -18432,
            "d": -6656
          },
          "pixels": [
            ".aa.....aa...aa.",
            "aaaaa..aaaa.aaaa",
            "aaaaaaaaabaaaaaa",
            "aabbabaabbbaaabb",
            "bbbbababbbbabbbc",
            "bbbbbbbbbcbbbbcc",
            "cbbbbbbbccbcbbcc",
            "ccbbcbcbccccbccc",
            "cccccccccccccccc",
            "ccccccccccdccccd",
            "dcccccccdcdddcdd",
            "dccddccddddddcdd",
            "ddcddddddddddddd",
            "dddddddddddddddd",
            "dddddddddddddddd",
            "dddddddddddddddd"
          ],
          "width": 16,
          "height": 16,
          "actualWidth": 32,
          "actualHeight": 32,
    },  
    lava2: {
        "palette": {
            ".": null,
            "a": -65536,
            "b": -34304,
            "c": -18432,
            "d": -6656
          },
          "pixels": [
            "...aa......aaa..",
            ".aaaaa...aaaaaa.",
            "aaaabaaaaaabaaaa",
            "baabbbbaaabbbabb",
            "bbbbbbbbabbbbbbb",
            "bbbbbbbbbbbbbbbb",
            "cbbccbbbbbccbbcb",
            "cccccbccbcccbccc",
            "cccccccccccccccc",
            "cccdcccccccccccc",
            "cdcddcddccdccdcc",
            "dddddcddcddcdddc",
            "dddddddddddcdddd",
            "dddddddddddddddd",
            "dddddddddddddddd",
            "dddddddddddddddd"
          ],
          "width": 16,
          "height": 16,
          "actualWidth": 32,
          "actualHeight": 32,  
    },
    star: {
      "palette": {
        ".": null,
        "a": color(176, 111, 0),
        "b": -1336576,
        "c": -10752,
        "d": -6656
      },
      "pixels": [
        ".......aa.......",
        "......abba......",
        ".....abccba.....",
        "....abccccba....",
        ".aaaabccccbaaaa.",
        "abbbbccddccbbbba",
        "bcccccddddcccccb",
        "bcccddbddbddcccb",
        "abbccddddddccbba",
        ".aabccbddbccbaa.",
        "...abcdbbdcba...",
        "..abcddccddcba..",
        ".abccdccccdccba.",
        "abcccccbbcccccba",
        "abcccbbaabbcccba",
        ".abbbaa..aabbba."
      ],
      "width": 16,
      "height": 16,
      "actualWidth": 16 * 5,
      "actualHeight": 16 * 5,
    },  
    stone: {
        "palette": {
            ".": null,
            "a": color(200),
            "b": color(150),
            "c": color(125)
        },
        "pixels": [
            "abacbcaaaaccabcb",
            "caaaabcbbbacaacb",
            "bcccaabaacacccbb",
            "bbbacbbbcccacbaa",
            "acbaabbacaaccbab",
            "bcabbabbcaccacbc",
            "bbbbcbababbcccbb",
            "aabaaaabaaaaccbb",
            "cbbaacabacaacacb",
            "aabbabbaaabccaac",
            "ccabbbbaaaccaabb",
            "aabbcaccbacbaabc",
            "caababcbbcbbaccc",
            "bbabbacbcbbaabcb",
            "ababcabbbbcacbcb",
            "babbbacacbaccbcb"
        ],
        "width": 16,
        "height": 16,
        "actualWidth": 32,
        "actualHeight": 32,
    },
};

function ImageLoader() {
    this.images = {};
    this.queuedImages = [];
    imageLoader = this;  
    
    // Load "red" image
    this.queue("red", 50, 50, function() {
        fill(255, 0, 0);
        noStroke();
        rect(0, 0, 50, 50);
    });
    
    this.queue("torch", 50, 50, function() {
        fill(255, 119, 0);
        noStroke();
        rect(0, 0, 50, 50);
    });
    
    this.queuePixelArt(pixelArt);
}

ImageLoader.prototype.queuePixelArt = function(pixelArt) {
    Object.keys(pixelArt).forEach(function(id) {
        var art = pixelArt[id];
        this.queue(id, art.actualWidth, art.actualHeight, function() {
            drawPixelArt(art, 0, 0, art.actualWidth, art.actualHeight); 
        });
    }.bind(this));
};

ImageLoader.prototype.queue = function(id, width, height, callback) {
    this.queuedImages.push({
        id: id,
        width: width,
        height: height,
        callback: callback,
    });
};

ImageLoader.prototype.draw = function() {
    if (this.queuedImages.length > 0) {
        background(0, 0);
        pushStyle();
        var img = this.queuedImages[0];
        img.callback();
        this.images[img.id] = get(0, 0, img.width, img.height);
        popStyle();
        this.queuedImages.splice(0, 1);
        background(255);
    }
};

Unity.component("ImageLoader", ImageLoader);

// } ImageLoader component
// {

// A component that renders an image at the transform
function SpriteRenderer() { 
    this.spriteId = "undefined";
    this.width = 50;
    this.height = 50;
    this.offsetX = 0;
    this.offsetY = 0;
    this.transform = null;
}

SpriteRenderer.prototype.start = function() {
    this.transform = this.gameObject.getComponent(Transform);  
};

SpriteRenderer.prototype.draw = function() {
    if (imageLoader.images[this.spriteId]) {
        image(imageLoader.images[this.spriteId], -mainCamera.x + this.transform.x + this.offsetX, -mainCamera.y + this.transform.y + this.offsetY, this.width, this.height);
    }
};

Unity.component("SpriteRenderer", SpriteRenderer);

// } SpriteRenderer component
// {

function TextRenderer() {
    this.text = "undefined";   
    this.moveWithCamera = false;
}

TextRenderer.prototype.start = function() {
    this.transform = this.gameObject.getComponent(Transform);
};

TextRenderer.prototype.draw = function() {
    fill(0);
    textSize(20);
    textAlign(LEFT, TOP);
    if (this.moveWithCamera) {
        text(this.text, this.transform.x, this.transform.y);
    } else {
        text(this.text, -mainCamera.x + this.transform.x, -mainCamera.y + this.transform.y);
    }
};

Unity.component("TextRenderer", TextRenderer);

// } TextRenderer component
// {

var moveLeft = Unity.Input.addKey("leftarrow");
var moveRight = Unity.Input.addKey("rightarrow");
var moveUp = Unity.Input.addKey("uparrow");

// A component that controls player movement
function PlayerMovement() {
    this.walkForce = 2;
    this.jumpForce = 10;
    this.gravityForce = 0.1;
    this.frictionX = 0.1;
    this.frictionY = 0.01;
    this.rigidbody = null;
}

PlayerMovement.prototype.start = function() {
    this.rigidbody = this.gameObject.getComponent(Rigidbody);
};

PlayerMovement.prototype.draw = function() {
    if (moveLeft.pressed) {
        this.rigidbody.velocityX -= this.walkForce;
    }
    if (moveRight.pressed) {
        this.rigidbody.velocityX += this.walkForce;
    }
    if (moveUp.pressed && this.rigidbody.contacts.bottom) {
        this.rigidbody.velocityY -= this.jumpForce;
    }
    this.rigidbody.velocityY += this.gravityForce;
    this.rigidbody.velocityX *= 1 - this.frictionX;
    this.rigidbody.velocityY *= 1 - this.frictionY;
    mainCamera.x = this.rigidbody.collider.transform.x + this.rigidbody.collider.width / 2 - width / 2;
    mainCamera.y = this.rigidbody.collider.transform.y + this.rigidbody.collider.height / 2- height / 2;
};

Unity.component("PlayerMovement", PlayerMovement);

// } PlayerMovement component
// {

function Coin() {
       
}

Coin.prototype.start = function() {
    this.playerCollider = Unity.find("Player").getComponent(Collider);
    this.playerSprite = Unity.find("Player").getComponent(SpriteRenderer);
    this.playerMovement = Unity.find("Player").getComponent(PlayerMovement);
    this.level = Unity.find("Level").getComponent(Level);
    this.collider = this.gameObject.getComponent(Collider);
};

Coin.prototype.draw = function() {
    if (this.collider.overlap(this.playerCollider)) {
        var cellX = this.level.worldToCell(this.collider.transform.x);
        var cellY = this.level.worldToCell(this.collider.transform.y);
        this.level.destroyBlock(cellX, cellY);
        
        var growAmount = 5;
        this.playerMovement.jumpForce *= (this.playerCollider.width + growAmount) / this.playerCollider.width;
        this.playerCollider.transform.x -= growAmount / 2;
        this.playerCollider.transform.y -= growAmount;
        this.playerCollider.width += growAmount;
        this.playerCollider.height += growAmount;
        this.playerSprite.width += growAmount;
        this.playerSprite.height += growAmount;
        
    }
};

// } Coin component
// {

function Hazard() {
    
}

Hazard.prototype.start = function() {
    var player = Unity.find("Player");
    this.playerCollider = player.getComponent(Collider);
    this.playerRigidbody = player.getComponent(Rigidbody);
    this.playerMovement = player.getComponent(PlayerMovement);
    this.playerSprite = player.getComponent(SpriteRenderer);
    this.collider = this.gameObject.getComponent(Collider);
};

Hazard.prototype.draw = function() {
    if (this.collider.overlap(this.playerCollider)) {
        
        this.playerRigidbody.velocityY = -5;
        
        if (this.playerCollider.width > 10) {
            var growAmount = 5;
            this.playerMovement.jumpForce *= this.playerCollider.width/ (this.playerCollider.width + growAmount);
            this.playerCollider.transform.x += growAmount / 2;
            this.playerCollider.transform.y += growAmount;
            this.playerCollider.width -= growAmount;
            this.playerCollider.height -= growAmount;
            this.playerSprite.width -= growAmount;
            this.playerSprite.height -= growAmount;
        } else {
            Unity.reload();   
        }
    }
};



// } Hazard component

var palette = {
    "#": {
        spriteId: "stone",
    },
    "T": {
        get lightLevel() {
            return map(noise(frameCount * 0.05), 0, 1, 0.5, 1);  
        },
        hasCollider: false,
        spriteId: "torch",
    },
    "@": {
        hasCollider: false,
        callback: function(x, y) {
            var player = Unity.find("Player");
            if (player) {
                var playerTransform = player.getComponent(Transform);
                playerTransform.x = x;
                playerTransform.y = y;
            }
        },
    },
    ".": {
        hasCollider: false,
    },
    "C": {
        spriteId: "star",
        addComponents: [Coin],
        hasCollider: false,
        isTrigger: true,
        lightLevel: 1,
        
    },
    "~": {
        lightLevel: 5,
        isTrigger: true,
        addComponents: [Hazard],
        get spriteId() {
            if (frameCount % 30 < 10) {
                return "lava0";
            } else if (frameCount % 30 < 20) {
                return "lava1";
            } else {
                return "lava2";
            }
        },
    },
};

// {

function Level() {
    this.bitmap = [];
    this.cellSize = 32;
    this.lighting = [];
    this.blocks = [];
}

Level.prototype.awake = function() {
    
};

Level.prototype.getPrecalculatedLightLevel = function(x, y) {
    try {
        return this.lighting[y][x] || 0;  
    } catch(e) {
        return 0;   
    }
};

Level.prototype.setLightLevel = function(x, y, value) {
    try {
        if (!this.lighting[y]) {
            this.lighting[y] = [];   
        }
        this.lighting[y][x] = value;
    } catch(e) {
        
    }
};

Level.prototype.calculateLightLevel = function(x, y) {
    var symbol = this.getBitmap(x, y);
    var light = 0;
    if (!symbol) {
        return 0;   
    }
    if (palette[symbol].lightLevel === void 0) {
        var left = this.getPrecalculatedLightLevel(x - 1, y);
        var right = this.getPrecalculatedLightLevel(x + 1, y);
        var top = this.getPrecalculatedLightLevel(x, y - 1);
        var bottom = this.getPrecalculatedLightLevel(x, y + 1);
        light = Math.max(left, right, top, bottom) * (symbol === "." ? AIR_LIGHTING_DECAY : GROUND_LIGHTING_DECAY);
    } else {
        light = palette[symbol].lightLevel;   
    }  
    this.setLightLevel(x, y, light);
    return light;
};

Level.prototype.getBitmap = function(x, y) {
    try {
        return this.bitmap[y][x];
    } catch(e) {
        return null;   
    }
};

Level.prototype.snap = function(x) {
    return round(x / this.cellSize) * this.cellSize;  
};

Level.prototype.load = function(bitmap) {
    this.blocks = [];
    this.lighting = [];
    this.bitmap = bitmap;
    this.bitmap.forEach(function(row, y) {
        this.lighting[y] = [];
        this.blocks[y] = [];
        row.split("").forEach(function(symbol, x) {
            var paletteItem = palette[symbol];
            
            if (paletteItem.callback) {
                paletteItem.callback(x * this.cellSize, y * this.cellSize);
            }
            
            var left = this.getBitmap(x - 1, y);
            var right = this.getBitmap(x + 1, y);
            var top = this.getBitmap(x, y - 1);
            var bottom = this.getBitmap(x, y + 1);
            
            if (paletteItem.hasCollider === void 0 || paletteItem.hasCollider || paletteItem.isTrigger === true) {
                var gameObject = Unity.instantiate();
                var transform = gameObject.addComponent(Transform);
                if (paletteItem.addComponents) {
                    paletteItem.addComponents.forEach(function(comp) {
                        gameObject.addComponent(comp);
                    });
                }
                transform.x = x * this.cellSize + (paletteItem ? paletteItem.offsetX || 0 : 0);
            transform.y = y * this.cellSize + (paletteItem ? paletteItem.offsetY || 0 : 0);
                var leftPalette = palette[left] || {};
                var rightPalette = palette[right] || {};
                var topPalette = palette[top] || {};
                var bottomPalette = palette[bottom] || {};
                var leftCollider = leftPalette.hasCollider !== false;
                var rightCollider = rightPalette.hasCollider !== false;
                var topCollider = topPalette.hasCollider !== false;
                var bottomCollider = bottomPalette.hasCollider !== false;
                if (!bottomCollider || !topCollider || !leftCollider || !rightCollider) {
                    var collider = gameObject.addComponent(Collider);
                    collider.width = paletteItem.width || this.cellSize;
                    collider.height = paletteItem.height || this.cellSize;
                    if (paletteItem.isTrigger) {
                        collider.isTrigger = true;
                    }
                }
                this.blocks[y][x] = gameObject;
            }
            
        }.bind(this));
    }.bind(this));
};

Level.prototype.cellToWorld = function(x) {
    return x * this.cellSize;  
};

Level.prototype.worldToCell = function(x) {
    return floor(x / this.cellSize);  
};

Level.prototype.destroyBlock = function(x, y) {
    if (this.blocks[y] && this.blocks[y][x]) {
        Unity.destroy(this.blocks[y][x]);
        delete this.blocks[y][x];
    }
    if (this.bitmap[y]) {
        this.bitmap[y] = this.bitmap[y].replaceAt(x, ".");
    }
};

Unity.component("Level", Level);

// } Level component
// {

function LevelRenderer() {
    this.level = null;  
}

LevelRenderer.prototype.start = function() {
    this.level = this.gameObject.getComponent(Level); 
};

LevelRenderer.prototype.draw = function() {
    var cellSize = this.level.cellSize;
    for (var x = this.level.snap(mainCamera.x) - cellSize; x < ceil(mainCamera.x + width + cellSize); x += cellSize) {
        for (var y = this.level.snap(mainCamera.y) - cellSize; y < mainCamera.y + height + cellSize; y += cellSize) {
            try {
                var cellX = this.level.worldToCell(x);
                var cellY = this.level.worldToCell(y);
                var symbol = this.level.getBitmap(cellX, cellY);
                var paletteItem = palette[symbol];
                var lightLevel = this.level.calculateLightLevel(cellX, cellY);
                
                var cameraPosX = -mainCamera.x + x;
                var cameraPosY = -mainCamera.y + y;
                var width = paletteItem.width || cellSize;
                var height = paletteItem.height || cellSize;
                if (imageLoader.images[paletteItem.spriteId]) {
                    image(imageLoader.images[paletteItem.spriteId], cameraPosX, cameraPosY, width, height);
                }   
                fill(0, 255 - lightLevel * 255);
                noStroke();
                rect(cameraPosX, cameraPosY, width, height);
            } catch(e) {}
        }
    }
};

Unity.component("LevelRenderer", LevelRenderer);

// } LevelRenderer component
// {

function LevelList() {
    this.bitmaps = [
        [
"###############################################################",
"###############################################################",
"###############################################################",
"###############################################################",
"###############################################################",
"###############################################################",
"###############################################################",
"########........##..................###########################",
"########........##..................###########################",
"########........##.....................########################",
"############....##.CCCCCCCC............########################",
"############....#################......########################",
"############....################.#....#########################",
"############....###############........########################",
"############........########.........##########################",
"############........#######..........##########################",
"############........######..........###########################",
"################....#####.......##############################",
"################...............################################",
"################....@........##################################",
"################.............##################################",
"################.............##################################",
"##########################~~~##################################",
"###############################################################",
"###############################################################",
"###############################################################",
"###############################################################",
"###############################################################",
"###############################################################",
"###############################################################",
"###############################################################",
        ]
    ];
    this.levelIndex = 0;
}

LevelList.prototype.start = function() {
    this.gameObject.getComponent(Level).load(this.bitmaps[this.levelIndex]);
};

Unity.component("LevelList", LevelList);

// } Level1 component
// {

function PlayerLight() {
    this.transform = null;
    this.collider = null;
    this.lightLevel = 4;
    this.deathFactor = 0.003;
}

PlayerLight.prototype.start = function() {
    this.previousLightLevel = 0;
    this.transform = this.gameObject.getComponent(Transform);
    this.collider = this.gameObject.getComponent(Collider);
    this.level = Unity.find("Level").getComponent(Level);
};

PlayerLight.prototype.draw = function() {
    var newCellX = this.level.worldToCell(this.transform.x + this.collider.width / 2);
    var newCellY = this.level.worldToCell(this.transform.y + this.collider.height / 2);
    
    this.level.setLightLevel(this.cellX, this.cellY, this.previousLightLevel);
    
    this.cellX = newCellX;
    this.cellY = newCellY;
    
    this.level.setLightLevel(this.cellX, this.cellY, this.lightLevel);
    this.previousLightLevel = this.level.getPrecalculatedLightLevel(this.cellX, this.cellY);
};

Unity.component("PlayerLight", PlayerLight);

// } PlayerLight component

Unity.scene('Play', [{"name":"Background","components":[{"r":0,"g":0,"b":0,"_name":"Background"}]},{"name":"Player","components":[{"x":0,"y":0,"_name":"Transform"},{"width":48,"height":48,"_name":"Collider"},{"velocityX":0,"velocityY":0,"_name":"Rigidbody"},{"spriteId":"star","width":48,"height":48,"offsetX":0,"offsetY":0,"_name":"SpriteRenderer"},{"walkForce":1,"jumpForce":10,"gravityForce":0.3,"frictionX":0.1,"frictionY":0.01,"_name":"PlayerMovement"},{"_name":"PlayerLight"}]},{"name":"Level","components":[{"_name":"LevelRenderer"},{"cellSize":32,"_name":"Level"},{"_name":"LevelList"}]},{"name":"Image loader","components":[{"_name":"ImageLoader"}]},{"name":"Camera","components":[{"x":0,"y":0,"_name":"Transform"},{"_name":"Camera"}]}]);

function loadLevel(index) {
    Unity.load("Play");
    Unity.find("Level").getComponent(LevelList).levelIndex = 0;
}

loadLevel(0);

