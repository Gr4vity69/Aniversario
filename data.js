const QUESTIONS_DB = [
    // LEVEL 1: VARIABLES & TYPES
    {
        id: "v1",
        level: 1,
        type: "fill",
        question: "Declara una variable inmutable",
        snippet: "____ x = 10;",
        options: ["var", "const", "let"],
        answer: "const",
        xp: 10
    },
    {
        id: "v2",
        level: 1,
        type: "fill",
        question: "¿Qué tipo de dato es esto?",
        snippet: "typeof 'Hola Mundo'",
        options: ["String", "Number", "Boolean"],
        answer: "String",
        xp: 10
    },
    {
        id: "v3",
        level: 1,
        type: "debug",
        question: "Encuentra el error",
        snippet: "const x = 10;\nx = 20;",
        options: ["No se puede reasignar const", "Falta punto y coma", "x debe ser mayúscula"],
        answer: "No se puede reasignar const",
        xp: 15
    },

    // LEVEL 2: ARRAYS & OBJECTS
    {
        id: "a1",
        level: 2,
        type: "fill",
        question: "Añadir al final del array",
        snippet: "const arr = [1, 2];\narr.____(3);",
        options: ["push", "pop", "shift"],
        answer: "push",
        xp: 20
    },
    {
        id: "a2",
        level: 2,
        type: "fill",
        question: "Obtener longitud del array",
        snippet: "const arr = [1, 2, 3];\nconsole.log(arr.____);",
        options: ["length", "size", "count"],
        answer: "length",
        xp: 20
    },

    // LEVEL 3: FUNCTIONS & LOOPS
    {
        id: "f1",
        level: 3,
        type: "fill",
        question: "Función flecha",
        snippet: "const suma = (a, b) ____ a + b;",
        options: ["=>", "->", "return"],
        answer: "=>",
        xp: 30
    },
    {
        id: "l1",
        level: 3,
        type: "debug",
        question: "¿Qué pasa aquí?",
        snippet: "while(true) {\n  console.log('Hola');\n}",
        options: ["Bucle Infinito", "Error de Sintaxis", "Se ejecuta una vez"],
        answer: "Bucle Infinito",
        xp: 35
    }
];
