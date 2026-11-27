export const camaras = [
    // CÁMARAS - PRINCIPIANTES
    { 
        id: 1, 
        title: "Sony ZV-E10 (Cuerpo)", 
        category: "Cámaras", 
        price: 699.00, 
        tag: "POPULAR", 
        stock: 18,
        img: "./img/Catalog/Sony_ZVE10.png",
        description: "La cámara ideal para vloggers y creadores de contenido que se inician. Sensor APS-C de 24.2 MP, video 4K sin recortes y pantalla táctil abatible.",
        specs: ["Categoría: Principiantes", "Sensor APS-C de 24.2 megapíxeles", "Pantalla táctil abatible 180°", "Enfoque automático híbrido rápido"]
    },
    { 
        id: 2, 
        title: "Sony a6100 (Cuerpo)", 
        category: "Cámaras", 
        price: 599.00, 
        tag: "", 
        stock: 13,
        img: "./img/Catalog/Sony_A6100.png",
        description: "Perfecta para aficionados a la fotografía de viajes y retratos cotidianos. Enfoque automático al ojo en tiempo real ultrarrápido.",
        specs: ["Categoría: Principiantes", "Enfoque automático al ojo en tiempo real", "Video 4K interno", "Sensor CMOS Exmor de 24.2 MP"]
    },
    { 
        id: 3, 
        title: "Canon EOS R50", 
        category: "Cámaras", 
        price: 579.00, 
        tag: "NUEVO", 
        stock: 21,
        img: "./img/Catalog/Canon_R50.png",
        description: "Cámara compacta de lentes intercambiables con manejo intuitivo. Excelente para creadores de contenido híbridos.",
        specs: ["Categoría: Principiantes", "Sensor APS-C de 24.2 MP", "Video 4K a 30fps sobremuestreado", "Detección automática de sujetos"]
    },
    { 
        id: 4, 
        title: "Canon EOS R100", 
        category: "Cámaras", 
        price: 479.00, 
        tag: "SALE", 
        stock: 14,
        img: "./img/Catalog/Canon_R100.png",
        description: "La opción de entrada más económica del sistema EOS R de Canon. Compacta, ligera y fácil de transportar.",
        specs: ["Categoría: Principiantes", "Sensor CMOS de 24.1 megapíxeles", "Modo ráfaga de hasta 6.5 fps", "Conectividad Wi-Fi y Bluetooth"]
    },
    { 
        id: 5, 
        title: "Nikon Z50 II", 
        category: "Cámaras", 
        price: 849.00, 
        tag: "NUEVO", 
        stock: 16,
        img: "./img/Catalog/Nikon_Z50II.png",
        description: "La evolución de la cámara sin espejo compacta de Nikon. Increíble rendimiento con poca luz y ergonomía sobresaliente.",
        specs: ["Procesador de imagen EXPEED 7", "Video 4K UHD sin recorte", "Enfoque inteligente de sujetos"]
    },
    { 
        id: 6, 
        title: "Nikon D3500 (Kit 18-55mm)", 
        category: "Cámaras", 
        price: 449.00, 
        tag: "", 
        stock: 12,
        img: "./img/Catalog/Nikon_D3500.png",
        description: "La legendaria cámara réflex para estudiantes. Autonomía de batería sin rival y una curva de aprendizaje sumamente didáctica.",
        specs: ["Sensor DX de 24.2 MP sin filtro OLPF", "Hasta 1550 disparos por carga", "Modo guía para principiantes incorporado"]
    },
    { 
        id: 7, 
        title: "Fujifilm X-M5", 
        category: "Cámaras", 
        price: 799.00, 
        tag: "NUEVO", 
        stock: 14,
        img: "./img/Catalog/Fujifilm_XM5.png",
        description: "Cámara ultraligera con un exquisito diseño retro. Incorpora las famosas simulaciones de película analógica de Fujifilm.",
        specs: ["Sensor X-Trans CMOS 4", "Dial dedicado de simulación de película", "Cuerpo compacto estilo telémetro"]
    },

    // CÁMARAS - ENTUSIASTAS
    { 
        id: 8, 
        title: "Sony a6400 (Cuerpo)", 
        category: "Cámaras", 
        price: 749.00, 
        tag: "POPULAR", 
        stock: 19,
        img: "./img/Catalog/Sony_A6400.png",
        description: "La cámara de referencia para fotógrafos aficionados avanzados. Construcción de aleación de magnesio y sellado parcial.",
        specs: ["Enfoque en 0.02 segundos", "Pantalla LCD inclinable 180°", "Excelente rendimiento ISO"]
    },
    { 
        id: 9, 
        title: "Canon EOS R10", 
        category: "Cámaras", 
        price: 879.00, 
        tag: "", 
        stock: 11,
        img: "./img/Catalog/Canon_R10.png",
        description: "Un demonio de la velocidad para fotógrafos de acción y naturaleza en formato recortado APS-C.",
        specs: ["Ráfaga mecánica de hasta 15 fps", "Video 4K UHD a 60p", "AF Dual Pixel CMOS II avanzado"]
    },
    { 
        id: 10, 
        title: "Nikon Z5 II", 
        category: "Cámaras", 
        price: 1199.00, 
        tag: "NUEVO", 
        stock: 15,
        img: "./img/Catalog/Nikon_Z5II.png",
        description: "La puerta de entrada ideal al formato Full Frame. Estabilización en el cuerpo y doble ranura para tarjetas.",
        specs: ["Sensor Full Frame de 24.3 MP", "Estabilización de imagen VR de 5 ejes", "Visor electrónico ultranítido"]
    },
    { 
        id: 11, 
        title: "Fujifilm X-S20", 
        category: "Cámaras", 
        price: 1299.00, 
        tag: "NUEVO", 
        stock: 13,
        img: "./img/Catalog/Fujifilm_XS20.png",
        description: "La híbrida perfecta con un gran agarre, batería de larga duración y estabilización integrada de hasta 7 pasos.",
        specs: ["Grabación de video interna en 6.2K", "Batería NP-W235 de alta duración", "Estabilización IBIS de 7 pasos"]
    },
    { 
        id: 12, 
        title: "Fujifilm X-T50", 
        category: "Cámaras", 
        price: 1399.00, 
        tag: "NUEVO", 
        stock: 10,
        img: "./img/Catalog/Fujifilm_XT50.png",
        description: "La combinación perfecta de sensor de alta resolución (40 MP) y diales mecánicos tradicionales en un cuerpo compacto.",
        specs: ["Sensor X-Trans CMOS 5 HR de 40 MP", "Dial físico de simulación de película", "Procesamiento de IA para autoenfoque"]
    },

    // CÁMARAS - AVANZADO / PROFESIONAL
    { 
        id: 13, 
        title: "Sony a6700 (Cuerpo)", 
        category: "Cámaras", 
        price: 1399.00, 
        tag: "POPULAR", 
        stock: 17,
        img: "./img/Catalog/Sony_A6700.png",
        description: "La reina de la línea APS-C de Sony, equipada con chip dedicado de Inteligencia Actor para el autoenfoque.",
        specs: ["Sensor de 26 megapíxeles retroiluminado", "Procesador de IA dedicado para AF", "Video 4K a 120fps"]
    },
    { 
        id: 14, 
        title: "Sony FX3 (Cinema Line)", 
        category: "Cámaras", 
        price: 3899.00, 
        tag: "POPULAR", 
        stock: 12,
        img: "./img/Catalog/Sony_FX3.png",
        description: "La cámara de cine de bolsillo aprobada por Netflix. Cuenta con ventilador activo integrado para grabaciones ilimitadas.",
        specs: ["Grabación de video en 4K 120p de 10 bits", "Ventilador de refrigeración integrado", "S-Cinetone para un look cinematográfico"]
    },
    { 
        id: 15, 
        title: "Sony Alpha 7 IV (Cuerpo)", 
        category: "Cámaras", 
        price: 2450.00, 
        tag: "SALE", 
        stock: 22,
        img: "./img/Catalog/Sony_A7IV.png",
        description: "La cámara mirrorless todoterreno por excelencia de fotógrafos de bodas y eventos comerciales.",
        specs: ["Sensor Full-Frame de 33 MP", "Grabación 4K a 60p de 10 bits", "Estabilización de imagen de 5 ejes"]
    },
    { 
        id: 16, 
        title: "Canon EOS R8", 
        category: "Cámaras", 
        price: 1499.00, 
        tag: "POPULAR", 
        stock: 14,
        img: "./img/Catalog/Canon_R8.png",
        description: "La cámara Full-Frame profesional más ligera y accesible, con un rendimiento de enfoque asombroso.",
        specs: ["Sensor Full-Frame de 24.2 MP", "Video 4K 60p sin recorte", "AF inteligente con detección de personas"]
    },
    { 
        id: 17, 
        title: "Canon EOS R5 Mk II", 
        category: "Cámaras", 
        price: 4299.00, 
        tag: "NUEVO", 
        stock: 11,
        img: "./img/Catalog/Canon_R5MKII.png",
        description: "La bestia de resolución y velocidad de Canon. Sensor apilado retroiluminado y enfoque controlado por el ojo del fotógrafo.",
        specs: ["Sensor Full-Frame de 45 MP", "Video interno RAW de 8K a 60p", "Enfoque controlado por el movimiento del ojo"]
    },
    { 
        id: 18, 
        title: "Canon EOS R6 Mk II", 
        category: "Cámaras", 
        price: 2299.00, 
        tag: "", 
        stock: 18,
        img: "./img/Catalog/Canon_R6MKII.png",
        description: "La cámara de bodas e híbrida comercial definitiva para Canonistas, equilibrada y sumamente veloz.",
        specs: ["Ráfaga electrónica de hasta 40 fps", "Video 4K 60p sin límite de tiempo", "Estabilización IBIS de hasta 8 pasos"]
    },
    { 
        id: 19, 
        title: "Nikon Z6 III", 
        category: "Cámaras", 
        price: 2499.00, 
        tag: "NUEVO", 
        stock: 15,
        img: "./img/Catalog/Nikon_Z6III.png",
        description: "Primer sensor parcialmente apilado del mercado, ofreciendo un visor ultra brillante y enfoque instantáneo.",
        specs: ["Sensor parcialmente apilado de 24.5 MP", "Video interno RAW de 6K", "Visor HDR ultra brillante de 4000 nits"]
    },
    { 
        id: 20, 
        title: "Nikon Z8", 
        category: "Cámaras", 
        price: 3799.00, 
        tag: "POPULAR", 
        stock: 12,
        img: "./img/Catalog/Nikon_Z8.png",
        description: "La cámara híbrida profesional definitiva del sistema Z. Sin obturador mecánico para ráfagas silenciosas.",
        specs: ["Sensor apilado de 45.7 megapíxeles", "Video interno 8.3K N-RAW a 60p", "Detección inteligente de 9 sujetos en escena"]
    },
    { 
        id: 21, 
        title: "Fujifilm X-T5", 
        category: "Cámaras", 
        price: 1699.00, 
        tag: "POPULAR", 
        stock: 14,
        img: "./img/Catalog/Fujifilm_XT5.png",
        description: "Cámara centrada en la fotografía pura con un imponente sensor de 40.2 megapíxeles y controles mecánicos de antaño.",
        specs: ["Sensor X-Trans CMOS 5 HR de 40.2 MP", "Simulaciones de película analógica", "Pantalla inclinable en tres direcciones"]
    },
    { 
        id: 22, 
        title: "Fujifilm X-H2", 
        category: "Cámaras", 
        price: 1999.00, 
        tag: "", 
        stock: 10,
        img: "./img/Catalog/Fujifilm_XH2.png",
        description: "El buque insignia híbrido de Fujifilm optimizado para flujos de trabajo de alta resolución y video profesional.",
        specs: ["Video nativo interno en 8K a 30fps", "Soporte ProRes integrado", "Sensor APS-C de 40 megapíxeles"]
    },
];
