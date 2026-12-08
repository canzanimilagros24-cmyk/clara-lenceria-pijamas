const URL_STOCK_SHEET = "https://script.google.com/macros/s/AKfycbx2rRMIaBvYnLwCz6qhmaKgbvPKYkwT68GmN1lLChfkbN8uLS-WYOmixeDvTV7SsMyXaA/exec";

const PRODUCTOS_RESPALDO = [
  // ================= BIKINIS =================
  {
    id: 1,
    nombre: "Bikini Triángulo Negro",
    categoria: "bikinis",
    precio: 20000,
    descripcion: "Bikini triángulo con tiras regulables y bombacha con lazos laterales en talle 90.",
    imagen: "imgfoto12",
    talles: ["90"],
    colores: [
      { nombre: "Negro", hex: "#1f1f1f", imagen: "imgfoto12" }
    ],
    stockPorVariante: {
      "Negro|90": 1
    }
  },
  {
    id: 2,
    nombre: "Bikini Triángulo Ciruela",
    categoria: "bikinis",
    precio: 20000,
    descripcion: "Bikini en tono bordó con detalle metálico al frente y tiras regulables en talle 90.",
    imagen: "imgfoto11",
    talles: ["90"],
    colores: [
      { nombre: "Ciruela", hex: "#6e2330", imagen: "imgfoto11" }
    ],
    stockPorVariante: {
      "Ciruela|90": 1
    }
  },
  {
    id: 3,
    nombre: "Bikini Triángulo Verde",
    categoria: "bikinis",
    precio: 20000,
    descripcion: "Bikini verde esmeralda de calce regulable con tiras en cuello y cadera en talle 90.",
    imagen: "imgfoto13",
    talles: ["90"],
    colores: [
      { nombre: "Verde", hex: "#1b6b52", imagen: "imgfoto13" }
    ],
    stockPorVariante: {
      "Verde|90": 1
    }
  },
  {
    id: 4,
    nombre: "Bikini triángulo Lunares",
    categoria: "bikinis",
    precio: 23000,
    descripcion: "Bikini blanca estampada con lunares negros, corpiño triángulo para atar al cuello y bombacha vedetina/colaless cavada, en talle 1",
    imagen: "imgfoto58",
    talles: ["1"],
    colores: [
      { nombre: "Blanco con lunares", hex: "#ffffff", imagen: "imgfoto58" }
    ],
    stockPorVariante: {
      "Blanco con lunares|1": 1
    }
  },
  // ================= CONJUNTOS =================
  {
    id: 5,
    nombre: "Conjunto de Encaje",
    categoria: "conjuntos",
    precio: 33500,
    descripcion: "Conjunto con portaligas en color bordo en talle 90, y en negro en talle 100",
    imagen: ["imgfoto44", "imgfoto9"],
    talles: ["90", "100"],
    colores: [
      { nombre: "Bordó", hex: "#6e2330", imagen: "imgfoto44" },
      { nombre: "Negro", hex: "#1e1e1e", imagen: "imgfoto9" }
    ],
    stockPorVariante: {
      "Bordó|90": 1,
      "Negro|100": 1
    }
  },
  {
    id: 6,
    nombre: "Conjunto Blanco Encaje",
    categoria: "conjuntos",
    precio: 19900,
    descripcion: "Corpiño con aro y colaless de encaje blanco delicado en talle 85.",
    imagen: "imgfoto7",
    talles: ["85"],
    colores: [
      { nombre: "Blanco", hex: "#f7f7f7", imagen: "imgfoto7" }
    ],
    stockPorVariante: {
      "Blanco|85": 1
    }
  },
  {
    id: 7,
    nombre: "Conjunto Fucsia de Encaje",
    categoria: "conjuntos",
    precio: 12600,
    descripcion: "Conjunto en tono fucsia con encaje floral y breteles regulables en talle 95.",
    imagen: "imgfoto8",
    talles: ["95"],
    colores: [
      { nombre: "Fucsia", hex: "#e04581", imagen: "imgfoto8" }
    ],
    stockPorVariante: {
      "Fucsia|95": 1
    }
  },
  {
    id: 8,
    nombre: "Conjunto de Encaje",
    categoria: "conjuntos",
    precio: 18900,
    descripcion: "Conjunto de Encaje verde militar en talle 90",
    imagen: "imgfoto61",
    talles: ["90"],
    colores: [
      { nombre: "Verde Militar", hex: "#3b7e26", imagen: "imgfoto61" }
    ],
    stockPorVariante: {
      "Verde Militar|90": 1
    }
  },
  {
    id: 9,
    nombre: "Conjunto Blanco de Encaje",
    categoria: "conjuntos",
    precio: 23000,
    descripcion: "Conjunto con detalles de encaje y con arco en talle 95",
    imagen: "imgfoto14",
    talles: ["95"],
    colores: [
      { nombre: "Blanco", hex: "#f7f7f7", imagen: "imgfoto14" }
    ],
    stockPorVariante: {
      "Blanco|95": 1
    }
  },
  {
    id: 10,
    nombre: "Conjunto Rojo Transparente",
    categoria: "conjuntos",
    precio: 20000,
    descripcion: "Conjunto rojo transparente con detalles de encaje y tiras ajustables en talle 100",
    imagen: "imgfoto15",
    talles: ["100"],
    colores: [
      { nombre: "Rojo", hex: "#c82838", imagen: "imgfoto15" }
    ],
    stockPorVariante: {
      "Rojo|100": 2
    }
  },
  {
    id: 11,
    nombre: "Pijama de Tela suave Negro",
    categoria: "pijamas",
    precio: 16000,
    descripcion: "Pijama de tela suave en color negro en talle 90",
    imagen: ["imgfoto16", "imgfoto68"],
    talles: ["90"],
    colores: [
      { nombre: "Negro", hex: "#000000", imagen: "imgfoto16" },
      { nombre: "Negro", hex: "#000000", imagen: "imgfoto68" }
    ],
    stockPorVariante: {
      "Negro|90": 1
    }
  },
  {
    id: 12,
    nombre: "Pijama de Tela suave Blanco",
    categoria: "pijamas",
    precio: 11000,
    descripcion: "Pijama de tela suave en color blanco en talle 95",
    imagen: "imgfoto17",
    talles: ["95"],
    colores: [
      { nombre: "Blanco", hex: "#f7f7f7", imagen: "imgfoto17" }
    ],
    stockPorVariante: {
      "Blanco|95": 1
    }
  },
  {
    id: 13,
    nombre: "Pijama de Tela suave Rosa",
    categoria: "pijamas",
    precio: 11000,
    descripcion: "Pijama de tela suave en color rosa en talle 95",
    imagen: "imgfoto18",
    talles: ["95"],
    colores: [
      { nombre: "Rosa", hex: "#df80a4", imagen: "imgfoto18" }
    ],
    stockPorVariante: {
      "Rosa|95": 1
    }
  },
  {
    id: 14,
    nombre: "Pijama de Tela suave Amarillo Claro",
    categoria: "pijamas",
    precio: 11000,
    descripcion: "Pijama de tela suave en color amarillo claro en talle 95",
    imagen: "imgfoto19",
    talles: ["95"],
    colores: [
      { nombre: "Amarillo Claro", hex: "#ffdb63", imagen: "imgfoto19" }
    ],
    stockPorVariante: {
      "Amarillo Claro|95": 1
    }
  },
  {
    id: 15,
    nombre: "Conjunto de Encaje",
    categoria: "conjuntos",
    precio: 17900,
    descripcion: "Conjunto de encaje azul marino y verde militar en talle 105",
    imagen: ["imgfoto20", "imgfoto21"],
    talles: ["105"],
    colores: [
      { nombre: "Azul Marino", hex: "#003366", imagen: "imgfoto20" },
      { nombre: "Verde Militar", hex: "#419241", imagen: "imgfoto21" }
    ],
    stockPorVariante: {
      "Azul Marino|105": 1,
      "Verde Militar|105": 1
    }
  },
  {
    id: 17,
    nombre: "Conjunto de Algodon Verde Militar",
    categoria: "conjuntos",
    precio: 16500,
    descripcion: "Conjunto de algodón verde militar con detalles delicados y tiras ajustables en talle 100",
    imagen: "imgfoto22",
    talles: ["100"],
    colores: [
      { nombre: "Verde Militar", hex: "#419241", imagen: "imgfoto22" }
    ],
    stockPorVariante: {
      "Verde Militar|100": 1
    }
  },
  {
    id: 18,
    nombre: "Conjunto de Algodon Negro",
    categoria: "conjuntos",
    precio: 13900,
    descripcion: "Conjunto de algodón negro con detalles delicados y tiras ajustables en talle 95",
    imagen: "imgfoto23",
    talles: ["95"],
    colores: [
      { nombre: "Negro", hex: "#000000", imagen: "imgfoto23" }
    ],
    stockPorVariante: {
      "Negro|95": 1
    }
  },
  {
    id: 19,
    nombre: "Conjunto de Encaje Rosa con detalles Violetas Importado",
    categoria: "conjuntos",
    precio: 32900,
    descripcion: "Conjunto de encaje rosa con detalles violetas en talle 90",
    imagen: "imgfoto24",
    talles: ["90"],
    colores: [
      { nombre: "Rosa", hex: "#e7739f", imagen: "imgfoto24" }
    ],
    stockPorVariante: {
      "Rosa|90": 2
    }
  },
  {
    id: 20,
    nombre: "Pijama de Tela Suave Rosa con detalles Negros",
    categoria: "pijamas",
    precio: 11000,
    descripcion: "Pijama de tela suave en color rosa con detalles negros en talle 95",
    imagen: "imgfoto25",
    talles: ["95"],
    colores: [
      { nombre: "Rosa", hex: "#e7739f", imagen: "imgfoto25" }
    ],
    stockPorVariante: {
      "Rosa|95": 1
    }
  },
  {
    id: 21,
    nombre: "Bombacha de algodon",
    categoria: "conjuntos",
    precio: 2500,
    descripcion: "Culotte de algodón con detalles delicados en talle único",
    imagen: "imgfoto26",
    talles: ["unico"],
    colores: [
      { nombre: "Negro", hex: "#000000", imagen: "imgfoto26" },
      { nombre: "Celeste", hex: "#7ad0e6", imagen: "imgfoto26" },
      { nombre: "Blanco", hex: "#FFFFFF", imagen: "imgfoto26" },
      { nombre: "Rojo", hex: "#ff0000", imagen: "imgfoto26" }
    ],
    stockPorVariante: {
      "Negro|unico": 1,
      "Celeste|unico": 1,
      "Blanco|unico": 1,
      "Rojo|unico": 1
    }
  },
  {
    id: 22,
    nombre: "Conjunto de Encaje Transparente",
    categoria: "conjuntos",
    precio: 14500,
    descripcion: "Conjunto de encaje transparente negro, rojo y blanco en talle 90",
    imagen: "imgfoto27",
    talles: ["90"],
    colores: [
      { nombre: "Negro", hex: "#000000", imagen: "imgfoto27" },
      { nombre: "Rojo", hex: "#ff0000", imagen: "imgfoto27" },
      { nombre: "Blanco", hex: "#FFFFFF", imagen: "imgfoto27" }
    ],
    stockPorVariante: {
      "Negro|90": 1,
      "Rojo|90": 1,
      "Blanco|90": 1
    }
  },
  {
    id: 23,
    nombre: "Pijama Blanco con Flores Rosa Largo",
    categoria: "pijamas",
    precio: 18000,
    descripcion: "Pijama blanco con flores rosa en talle 5",
    imagen: ["imgfoto28", "imgfoto70"],
    talles: ["5"],
    colores: [
      { nombre: "Blanco", hex: "#FFFFFF", imagen: "imgfoto28" },
      { nombre: "Blanco", hex: "#FFFFFF", imagen: "imgfoto70" }
    ],
    stockPorVariante: {
      "Blanco|5": 1
    }
  },
  {
    id: 24,
    nombre: "Conjunto de Encaje Sin Arco Negro",
    categoria: "conjuntos",
    precio: 14900,
    descripcion: "Conjunto de encaje sin arco en color negro en talle 85",
    imagen: "imgfoto29",
    talles: ["85"],
    colores: [
      { nombre: "Negro", hex: "#000000", imagen: "imgfoto29" }
    ],
    stockPorVariante: {
      "Negro|85": 1
    }
  },
  {
    id: 25,
    nombre: "Conjunto de Red Tres Piezas Negro",
    categoria: "conjuntos",
    precio: 21400,
    descripcion: "Conjunto de red tres piezas en color negro en talle 85",
    imagen: "imgfoto30",
    talles: ["85"],
    colores: [
      { nombre: "Negro", hex: "#000000", imagen: "imgfoto30" }
    ],
    stockPorVariante: {
      "Negro|85": 1
    }
  },
  {
    id: 26,
    nombre: "Pijama de Tres Piezas Transparente",
    categoria: "pijamas",
    precio: 34900,
    descripcion: "Pijama transparente en color negro talle 85 y 90",
    imagen: "imgfoto32",
    talles: ["85", "90"],
    colores: [
      { nombre: "Negro", hex: "#000000", imagen: "imgfoto32" }
    ],
    stockPorVariante: {
      "Negro|85": 1,
      "Negro|90": 1
    }
  },
  {
    id: 27,
    nombre: "Conjunto de Encaje",
    categoria: "conjuntos",
    precio: 28000,
    descripcion: "Conjunto de encaje en color rosa y rojo talle 95, y celeste en talle 90",
    imagen: ["imgfoto33", "imgfoto51", "imgfoto59"],
    talles: ["90", "95"],
    colores: [
      { nombre: "Rosa", hex: "#e7739f", imagen: "imgfoto33" },
      { nombre: "Rojo", hex: "#ff0000", imagen: "imgfoto59" },
      { nombre: "Celeste", hex: "#00ffff", imagen: "imgfoto51" }
    ],
    stockPorVariante: {
      "Rosa|95": 1,
      "Rojo|95": 1,
      "Celeste|90": 1
    }
  },
  {
    id: 28,
    nombre: "Conjunto de Algodon",
    categoria: "conjuntos",
    precio: 12000,
    descripcion: "Conjunto de algodón en color blanco en talle 90, y negro en talle 95",
    imagen: "imgfoto34",
    talles: ["90", "95"],
    colores: [
      { nombre: "Blanco", hex: "#FFFFFF", imagen: "imgfoto34" },
      { nombre: "Negro", hex: "#000000", imagen: "imgfoto34" }
    ],
    stockPorVariante: {
      "Blanco|90": 1,
      "Negro|95": 1
    }
  },
  {
    id: 29,
    nombre: "Conjunto de Tres piezas Negro",
    categoria: "conjuntos",
    precio: 24900,
    descripcion: "Conjunto de tres piezas en color negro en talle 85",
    imagen: "imgfoto35",
    talles: ["85"],
    colores: [
      { nombre: "Negro", hex: "#000000", imagen: "imgfoto35" }
    ],
    stockPorVariante: {
      "Negro|85": 1
    }
  },
  {
    id: 30,
    nombre: "Pijama Largo Amarillo con detales Rosas",
    categoria: "pijamas",
    precio: 18000,
    descripcion: "Pijama largo en color amarillo con detalles en color rosa en talle 3, 4 y 6",
    imagen: ["imgfoto36", "imgfoto69"],
    talles: ["3", "4", "6"],
    colores: [
      { nombre: "Amarillo", hex: "#FFFF00", imagen: "imgfoto36" },
      { nombre: "Amarillo", hex: "#ffff00", imagen: "imgfoto69" }
    ],
    stockPorVariante: {
      "Amarillo|3": 1,
      "Amarillo|4": 1,
      "Amarillo|6": 1
    }
  },
  {
    id: 31,
    nombre: "Conjunto de Algodon Celeste Cielo",
    categoria: "conjuntos",
    precio: 11500,
    descripcion: "Conjunto de algodón en color celeste cielo en talle 95",
    imagen: "imgfoto37",
    talles: ["95"],
    colores: [
      { nombre: "Celeste Cielo", hex: "#ADD8E6", imagen: "imgfoto37" }
    ],
    stockPorVariante: {
      "Celeste Cielo|95": 1
    }
  },
  {
    id: 32,
    nombre: "Conjunto de Encaje Celeste Cielo",
    categoria: "conjuntos",
    precio: 28000,
    descripcion: "Conjunto de encaje en color Celeste Cielo en talle 90",
    imagen: "imgfoto38",
    talles: ["90"],
    colores: [
      { nombre: "Celeste Cielo", hex: "#ADD8E6", imagen: "imgfoto38" }
    ],
    stockPorVariante: {
      "Celeste Cielo|90": 1
    }
  },
  {
    id: 33,
    nombre: "Conjunto de Encaje Rojo bordado",
    categoria: "conjuntos",
    precio: 18000,
    descripcion: "Conjunto de Encaje Rojo bordado en talle 95",
    imagen: "imgfoto40",
    talles: ["95"],
    colores: [
      { nombre: "Rojo", hex: "#ff0000", imagen: "imgfoto40" }
    ],
    stockPorVariante: {
      "Rojo|95": 1
    }
  },
  {
    id: 34,
    nombre: "Culotte de Encaje Negro",
    categoria: "conjuntos",
    precio: 18000,
    descripcion: "Culotte de Encaje Negro en talle único",
    imagen: "imgfoto41",
    talles: ["unico"],
    colores: [
      { nombre: "Negro", hex: "#000000", imagen: "imgfoto41" }
    ],
    stockPorVariante: {
      "Negro|unico": 1
    }
  },
  {
    id: 35,
    nombre: "Conjunto sin arco color Rosa",
    categoria: "conjuntos",
    precio: 12900,
    descripcion: "Conjunto sin arco en color rosa en talle 85",
    imagen: "imgfoto42",
    talles: ["85"],
    colores: [
      { nombre: "Rosa", hex: "#FFC0CB", imagen: "imgfoto42" }
    ],
    stockPorVariante: {
      "Rosa|85": 1
    }
  },
  {
    id: 36,
    nombre: "Conjunto Beige",
    categoria: "conjuntos",
    precio: 15600,
    descripcion: "Conjunto beige en talle 90",
    imagen: "imgfoto43",
    talles: ["90"],
    colores: [
      { nombre: "Beige", hex: "#9e9e56", imagen: "imgfoto43" }
    ],
    stockPorVariante: {
      "Beige|90": 1
    }
  },
  {
    id: 37,
    nombre: "Conjunto con Pollera",
    categoria: "conjuntos",
    precio: 22900,
    descripcion: "Corpiño triángulo de encaje, colaless y faldita liviana traslúsida en talle 90",
    imagen: ["imgfoto10", "imgfoto60"],
    talles: ["90"],
    colores: [
      { nombre: "Negro", hex: "#050505" },
      { nombre: "Rojo", hex: "#fa0d0d", imagen: "imgfoto60" },
      { nombre: "Blanco", hex: "#ffffff", imagen: "imgfoto10" }
    ],
    stockPorVariante: {
      "Negro|90": 1,
      "Rojo|90": 1,
      "Blanco|90": 1
    }
  },
  {
    id: 38,
    nombre: "Pijama Blanco con detalles Celestes",
    categoria: "pijamas",
    precio: 16000,
    descripcion: "Pijama blanco con detalles celestes en talle 85 y talle 100",
    imagen: ["imgfoto48", "imgfoto65"],
    talles: ["85", "100"],
    colores: [
      { nombre: "Blanco", hex: "#FFFFFF", imagen: "imgfoto48" },
      { nombre: "Blanco", hex: "#FFFFFF", imagen: "imgfoto65" }
    ],
    stockPorVariante: {
      "Blanco|85": 2,
      "Blanco|100": 1
    }
  },
  {
    id: 39,
    nombre: "Conjunto de Algodon Celeste",
    categoria: "conjuntos",
    precio: 16500,
    descripcion: "Conjunto armado de algodón celeste en talle 85",
    imagen: "imgfoto46",
    talles: ["85"],
    colores: [
      { nombre: "Celeste", hex: "#7ad0e6", imagen: "imgfoto46" }
    ],
    stockPorVariante: {
      "Celeste|85": 1
    }
  },
  {
    id: 40,
    nombre: "Conjunto de Encaje Rojo",
    categoria: "conjuntos",
    precio: 18000,
    descripcion: "Conjunto de Encaje con less regulable rojo en talle 95",
    imagen: "imgfoto47",
    talles: ["95"],
    colores: [
      { nombre: "Rojo", hex: "#ff0000", imagen: "imgfoto47" }
    ],
    stockPorVariante: {
      "Rojo|95": 1
    }
  },
  {
    id: 41,
    nombre: "Pijama largo blanco con detalles azules",
    categoria: "pijamas",
    precio: 18000,
    descripcion: "Pijama de tela suave largo blanco en talle 3, 5, y 6",
    imagen: ["imgfoto50", "imgfoto71"],
    talles: ["3", "5", "6"],
    colores: [
      { nombre: "Blanco", hex: "#FFFFFF", imagen: "imgfoto50" },
      { nombre: "Blanco", hex: "#FFFFFF", imagen: "imgfoto71" }
    ],
    stockPorVariante: {
      "Blanco|3": 1,
      "Blanco|5": 1,
      "Blanco|6": 1
    }
  },
  {
    id: 42,
    nombre: "Pijama corto marron claro estampado con puntilla y moños",
    categoria: "pijamas",
    precio: 16000,
    descripcion: "Pijama corto marron claro con estampado de florcitas, detalles de puntilla y moñitos negros, en talle 95 y 100",
    imagen: ["imgfoto49", "imgfoto67"],
    talles: ["95", "100"],
    colores: [
      { nombre: "Marron claro", hex: "#a0522d", imagen: "imgfoto49" },
      { nombre: "Marron claro", hex: "#a0522d", imagen: "imgfoto67" }
    ],
    stockPorVariante: {
      "Marron claro|95": 1,
      "Marron claro|100": 1
    }
  },
  {
    id: 43,
    nombre: "Conjunto de encaje, con aro y colaless",
    categoria: "conjuntos",
    precio: 28000,
    descripcion: "Conjunto Sigry blanco de puntilla y tul con corpiño con aro y bombacha colaless, en talle 95",
    imagen: "imgfoto52",
    talles: ["95"],
    colores: [
      { nombre: "Blanco", hex: "#ffffff", imagen: "imgfoto52" }
    ],
    stockPorVariante: {
      "Blanco|95": 1
    }
  },
  {
    id: 44,
    nombre: "Conjunto tasa soft de encaje y microfibra",
    categoria: "conjuntos",
    precio: 16500,
    descripcion: "Conjunto verde militar de corpiño taza soft con encaje y bombacha colaless de microfibra con puntilla, en talle 100",
    imagen: "imgfoto53",
    talles: ["100"],
    colores: [
      { nombre: "Verde militar", hex: "#2f3b2c", imagen: "imgfoto53" }
    ],
    stockPorVariante: {
      "Verde militar|100": 1
    }
  },
  {
    id: 45,
    nombre: "Pijama corto blanco estampado con puntilla y moños rojos",
    categoria: "pijamas",
    precio: 16000,
    descripcion: "Conjunto de pijama corto blanco con estampado de florcitas rojas, detalles de puntilla y moñitos rojos, en talle 90 y 95",
    imagen: ["imgfoto54", "imgfoto66"],
    talles: ["90", "95"],
    colores: [
      { nombre: "Blanco con detalles rojos", hex: "#ffffff", imagen: "imgfoto54" },
      { nombre: "Blanco con detalles rojos", hex: "#ffffff", imagen: "imgfoto66" }
    ],
    stockPorVariante: {
      "Blanco con detalles rojos|90": 1,
      "Blanco con detalles rojos|95": 1
    }
  },
  {
    id: 46,
    nombre: "Conjunto animal print con detalles de puntilla negra",
    categoria: "conjuntos",
    precio: 14900,
    descripcion: "Conjunto animal print con corpiño con aro, detalles de encaje negro y bombacha colaless regulable, en talle 85",
    imagen: "imgfoto55",
    talles: ["85"],
    colores: [
      { nombre: "Animal print", hex: "#9c7a54", imagen: "imgfoto55" }
    ],
    stockPorVariante: {
      "Animal print|85": 1
    }
  },
  {
    id: 47,
    nombre: "Conjunto de tul plumeti con aro y colaless regulable",
    categoria: "conjuntos",
    precio: 22500,
    descripcion: "Conjunto verde salvia de tul plumeti con corpiño con aro, detalles de puntilla y bombacha colaless regulable, en talle 90",
    imagen: "imgfoto56",
    talles: ["90"],
    colores: [
      { nombre: "Verde salvia", hex: "#5a7863", imagen: "imgfoto56" }
    ],
    stockPorVariante: {
      "Verde salvia|90": 1
    }
  },
  {
    id: 48,
    nombre: "Conjunto de encaje de 3 piezas con portaligas",
    categoria: "conjuntos",
    precio: 33900,
    descripcion: "Conjunto blanco de 3 piezas en encaje floral con corpiño triángulo sin aro, portaligas regulable con tul y bombacha colaless de tiras, en talle 85",
    imagen: "imgfoto57",
    talles: ["85"],
    colores: [
      { nombre: "Blanco", hex: "#ffffff", imagen: "imgfoto57" }
    ],
    stockPorVariante: {
      "Blanco|85": 1
    }
  },
  {
    id: 49,
    nombre: "Conjunto de encaje fresa",
    categoria: "conjuntos",
    precio: 24000,
    descripcion: "Conjunto de encaje fresa con corpiño con aro y bombacha colaless regulable, en talle 95",
    imagen: "imgfoto6",
    talles: ["95"],
    colores: [
      { nombre: "Fresa", hex: "#ff4d6d", imagen: "imgfoto6" }
    ],
    stockPorVariante: {
      "Fresa|95": 1
    }
  },
  {
    id: 50,
    nombre: "Conjunto de encaje con aro",
    categoria: "conjuntos",
    precio: 20900,
    descripcion: "Conjunto de encaje con aro y bombacha colaless regulable en color negro, en talle 90",
    imagen: "imgfoto62",
    talles: ["90"],
    colores: [
      { nombre: "Negro", hex: "#000000", imagen: "imgfoto62" }
    ],
    stockPorVariante: {
      "Negro|90": 1
    }
  },
  {
    id: 51,
    nombre: "Pijama Rosa con detalles en Amarillo",
    categoria: "pijamas",
    precio: 18000,
    descripcion: "Pijama rosa con detalles en amarillo, en talle 4, 5 y 6",
    imagen: ["imgfoto63", "imgfoto64"],
    talles: ["4", "5", "6"],
    colores: [
      { nombre: "Rosa", hex: "#ff69b4", imagen: "imgfoto63" },
      { nombre: "Rosa", hex: "#ff69b4", imagen: "imgfoto64" }
    ],
    stockPorVariante: {
      "Rosa|4": 1,
      "Rosa|5": 1,
      "Rosa|6": 1
    }
  },
  {
    id: 52,
    nombre: "Conjunto Blanco de encaje transaparente con arco",
    categoria: "conjuntos",
    precio: 18000,
    descripcion: "Conjunto blanco de encaje transaparente con arco, en talle 90",
    imagen: "imgfoto72",
    talles: ["90"],
    colores: [
      { nombre: "Blanco", hex: "#FFFFFF", imagen: "imgfoto72" }
    ],
    stockPorVariante: {
      "Blanco|90": 1
    }
  }
];

let PRODUCTOS = [...PRODUCTOS_RESPALDO];
let RESENAS_REMOTAS = [];

function normalizarCategoria(valor) {
  return String(valor || "conjuntos")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function agruparFilasDeSheet(filas) {
  if (!Array.isArray(filas) || filas.length === 0) {
    return [...PRODUCTOS_RESPALDO];
  }

  const mapa = new Map();

  filas.forEach((fila) => {
    const id = Number(fila.id);
    const nombre = String(fila.nombre || "").trim();
    if (!id || !nombre) return;

    const categoria = normalizarCategoria(fila.categoria);
    const precio = Number(fila.precio) || 0;
    const colorNombre = String(fila.color || "Único").trim();
    const colorHex = String(fila.colorHex || "#C49994").trim();
    const talle = String(fila.talle || "Único").trim();
    const stock = Math.max(0, Number(fila.stock) || 0);
    const imagen = String(fila.imagen || "").trim();

    if (!mapa.has(id)) {
      const respaldo = PRODUCTOS_RESPALDO.find((p) => p.id === id);
      mapa.set(id, {
        id,
        nombre,
        categoria,
        precio,
        descripcion:
          respaldo?.descripcion ||
          `${nombre} en talle ${talle}, color ${colorNombre}.`,
        imagen: imagen || respaldo?.imagen || "",
        talles: [],
        colores: [],
        stockPorVariante: {}
      });
    }

    const prod = mapa.get(id);
    if (categoria) prod.categoria = categoria;
    if (precio > 0) prod.precio = precio;

    if (imagen) {
      if (Array.isArray(prod.imagen)) {
        if (!prod.imagen.includes(imagen)) prod.imagen.push(imagen);
      } else if (!prod.imagen) {
        prod.imagen = imagen;
      } else if (prod.imagen !== imagen) {
        prod.imagen = [prod.imagen, imagen];
      }
    }

    if (!prod.talles.includes(talle)) {
      prod.talles.push(talle);
    }

    const colorExistente = prod.colores.find(
      (c) => c.nombre.toLowerCase() === colorNombre.toLowerCase()
    );
    if (!colorExistente) {
      prod.colores.push({
        nombre: colorNombre,
        hex: colorHex,
        imagen: imagen || ""
      });
    } else if (imagen && !colorExistente.imagen) {
      colorExistente.imagen = imagen;
    }

    const clave = `${colorNombre}|${talle}`;
    prod.stockPorVariante[clave] = (prod.stockPorVariante[clave] || 0) + stock;
  });

  const listaFinal = Array.from(mapa.values());
  return listaFinal.length > 0 ? listaFinal : [...PRODUCTOS_RESPALDO];
}

async function cargarProductosDesdeSheet() {
  if (!URL_STOCK_SHEET || URL_STOCK_SHEET.includes("PEGA_AQUI")) {
    PRODUCTOS = [...PRODUCTOS_RESPALDO];
    return PRODUCTOS;
  }

  try {
    const respuesta = await fetch(URL_STOCK_SHEET, { cache: "no-store" });
    if (!respuesta.ok) throw new Error("Error al consultar la planilla");
    const datos = await respuesta.json();

    const filasProductos = Array.isArray(datos) ? datos : (datos.productos || []);
    PRODUCTOS = agruparFilasDeSheet(filasProductos);
    RESENAS_REMOTAS = Array.isArray(datos.resenas) ? datos.resenas : [];
  } catch (error) {
    console.warn("No se pudo leer Google Sheets, usando respaldo local:", error);
    PRODUCTOS = [...PRODUCTOS_RESPALDO];
  }

  return PRODUCTOS;
}
