var parity = function(x) {
    return (x / Math.abs(x)) || 1;
};
var pools = (function() { 
    
    var n = Object.create(null);
    
    n.assignPool = function(ctor) {
        //constructor has a pool, so don't bother
        if (ctor.hasPool) {
            return;
        }
        
        ctor.hasPool = true;
        
        //haven't decided if I want the pool to be public or private xP I'll leave it public for now...
        var pool = ctor.pool = [];
        var index = -1;
        
        //delayed destruction of objects, might be useful for something
        var destroyQueue = [];
        
        //instance destry method
        var nodeDestroy = function(delayed) {
            if (!delayed) {
                ctor.destroy(this);
            } else {
                ctor.queueDestroy(this);
            }
            return this;
        };
        var nodeOnDestroy = function() {
            
        };
        
        //allocate an empty prototype object to the pool
        ctor.allocate = function(n) {
            n = n || 1;
            while (n--) {
                pool.push(Object.create(ctor.prototype));
            }
        };
        
        //create from existing object or allocate if there is none
        ctor.create = (function() {
            var obj;
            return function() {
                
                //if the new index is greater than the pool size, make a new empty instance
                if (++index >= pool.length) {
                    ctor.allocate();
                }
                
                obj = pool[index];
                
                //Self-destruct
                obj.destroy = nodeDestroy;
                
                //On destroy
                obj.onDestroy = obj.onDestroy || nodeOnDestroy;
                
                //Note that I used "this" instead of ctor. This will allow other constructors to be called, and assumes the role of prototype inheritance.
                this.apply(obj, arguments);
                
                
                
                //Pool ID
                obj._poolID = index;
                obj._isVolitile = false;
                
                //Is this object "alive" flag
                obj._isAlive = true;
                
                return obj;
            };
        })();
        
        //"destroy" an object instance
        ctor.destroy = (function() {
            var i, swap;
            return function(e) {
                //if the instance is passed, get it's ID, if not, just use the argument (should be an ID)
                if (typeof e === "number") {
                    i = e;
                } else {
                    i = e._poolID;
                }
                
                //swap object instances, put the "destroyed" object outside of the indexed pool
                swap = pool[i];
                (pool[i] = pool[index])._poolID = i;
                pool[index--] = swap;
                
                //it be ded naow
                swap._isAlive = false;
                swap.onDestroy();
            };
        })();
        
        //delayed destruction .w.
        ctor.queueDestroy = function(i) {
            if (typeof i === "number") {
                throw {
                    message: "argument must be an object instance, not an ID!"
                };
            }
            i._isVolitile = true;
            
            destroyQueue.push(i);
        };
        
        //clean up the pool. Should be done once a frame.
        ctor.cleanPool = (function() {
            var n;
            return function() {
                n = destroyQueue.length;
                while(n--) {
                    ctor.destroy(destroyQueue[n]);
                }
                destroyQueue.length = 0;
            };
        })();
        
        //add a child constructor
        ctor.addChild = function(bn) {
            
            //bn = beneficiary... probably would just be easier to just type "child"
            
            //If it has a pool, we've got a bit of a problem...
            if (bn.hasPool) {
                throw {
                    message: "Attempted to add a child that already has a pool!"
                };
            }
            
            //If it's already a child, don't bother
            if (bn.isChild) {
                return;
            }
            bn.isChild = true;
            bn.parent = ctor;
            
            //Function wrapper for child constructors.
            bn.create = (function() {
                var ele;
                return function() {
                    //Apply the constructor "bn" to the parent's "create" method. Child constructor is responsible for calling parent constructor
                    ele = ctor.create.apply(bn, arguments);
                    
                    //Assign prototype to object
                    Object.assign(ele, bn.prototype);
                    
                    return ele;
                };
            })();
            
            bn.destroy = ctor.destroy;
        };
        
        this.pooledTypes.push(ctor);
        
    };
    n.pooledTypes = [];
    n.clean = (function() {
        var i, p = n.pooledTypes;
        return function() {
            for (i = 0; i < p.length; i++) {
                p[i].cleanPool();
            }
        };
    })();
    
    return n;
})();

var Vector3D = (function() {
            var V3D = function(x, y, z, v) {
                this.x = x;
                this.y = y;
                this.z = z;

                if (v) {
                    this.destroy(true);
                }
            };
            
            V3D.prototype = {
                copy: function(v) {
                    return V3D.create(this.x, this.y, this.z, v);
                },
                cross: function(b, v) {
                    return V3D.create(
                        this.y * b.z - b.y * this.z, 
                        this.z * b.x - b.z * this.x, 
                        this.x * b.y - b.x * this.y, 
                        v
                    );
                },
                normalize: function() {
                    this.scalarDivide(this.length());
                },
                GetUnit: (function(n) {
                    return function(v) {
                        n = this.length();
                        return V3D.create(this.x / n, this.y / n, this.z / n, v);
                    };
                })(),
                unit: function(v) {
                    return this.copy(v).scalarDivide(this.length());
                },
                scalarDivide: function(e) {
                    if (!e) { return this; }
                    this.x /= e;
                    this.y /= e;
                    this.z /= e;
                    
                    return this;
                },
                scalarMultiply: function(e) {
                    this.x *= e;
                    this.y *= e;
                    this.z *= e;
                },
                ScalarMultiply: function(e, v) {
                    return V3D.create(this.x * e, this.y * e, this.z * e, v);
                },
                length: function() {
                    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
                },
                dot: function(b) {
                    return this.x * b.x + this.y * b.y + this.z * b.z;
                },
                
                VectorAdd: function(b, v) {
                    return V3D.create(this.x + b.x, this.y + b.y, this.z + b.z, v);
                },
                VectorSubtract: function(b, v) {
                    return V3D.create(this.x - b.x, this.y - b.y, this.z - b.z, v);
                },
                vectorAdd: function(b) {
                    this.x += b.x;
                    this.y += b.y;
                    this.z += b.z;
                },
                vectorSubtract: function(b) {
                    this.x -= b.x;
                    this.y -= b.y;
                    this.z -= b.z;
                },
            };
            
            pools.assignPool(V3D);
            
            V3D.Zero = function(k) {
                return V3D.create(0, 0, 0, k);
            };
            
            return V3D;
        })();
