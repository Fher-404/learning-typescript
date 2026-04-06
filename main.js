define("generics", ["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
});
define("index", ["require", "exports", "generics"], function (require, exports, generics_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    (0, generics_1.printObject)(123);
    (0, generics_1.printObject)(new Date());
    (0, generics_1.printObject)({ a: 1, d: 2, c: 3 });
    (0, generics_1.printObject)([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    (0, generics_1.printObject)("Hola Mundo");
    console.log((0, generics_1.genericFunction)(3.141618).toFixed(2));
    console.log((0, generics_1.genericFunction)("Hola mundo").toFixed(2));
});
define("interface2", ["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
});
define("interfaces", ["require", "exports"], function (require, exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
});
//# sourceMappingURL=main.js.map