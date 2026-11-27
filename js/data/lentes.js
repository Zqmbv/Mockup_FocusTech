export const lentes = [
    // LENTES - SONY
    { 
        id: 23, 
        title: "Sony E 11mm f/1.8", 
        category: "Lentes", 
        price: 499.00, 
        tag: "POPULAR", 
        stock: 18,
        img: "./img/Catalog/Sony_11mm_f1_8.png",
        description: "El rey del vlogging. Un lente ultra gran angular, sumamente ligero y con una apertura muy luminosa.",
        specs: ["Para sensores APS-C de Sony", "Apertura máxima brillante f/1.8", "Doble motor lineal para enfoque silencioso"]
    },
    { 
        id: 24, 
        title: "Sony E 35mm f/1.8 OSS", 
        category: "Lentes", 
        price: 349.00, 
        tag: "", 
        stock: 13,
        img: "./img/Catalog/Sony_35mm_1_8.png",
        description: "El equivalente al lente normal para viajar. Compacto, nítido y dotado de estabilizador de imagen integrado.",
        specs: ["Estabilización óptica de imagen OSS", "Ideal para fotografía de viajes y retratos", "Distancia focal equivalente de 52.5mm"]
    },
    { 
        id: 25, 
        title: "Sony FE 24-105mm f/4 G OSS", 
        category: "Lentes", 
        price: 1099.00, 
        tag: "", 
        stock: 15,
        img: "./img/Catalog/Sony_24-105mm_4.png",
        description: "El lente todo-terreno definitivo para la Sony a7 IV. Rango focal versátil que cubre desde paisajes a retratos.",
        specs: ["Línea profesional G de Sony", "Apertura constante f/4", "Estabilización óptica Optical SteadyShot"]
    },
    { 
        id: 26, 
        title: "Sony FE 24-70mm f/2.8 GM II", 
        category: "Lentes", 
        price: 2299.00, 
        tag: "POPULAR", 
        stock: 13,
        img: "./img/Catalog/Sony_24-70mm_2.8.png",
        description: "El lente profesional indispensable de eventos y bodas. Nitidez extrema, cuerpo liviano y enfoque instantáneo.",
        specs: ["Gama insignia G Master II", "Enfoque de motor XD lineal cuádruple", "Anillo de apertura física desactivable"]
    },
    { 
        id: 27, 
        title: "Sony FE 70-200mm f/2.8 GM OSS II", 
        category: "Lentes", 
        price: 2799.00, 
        tag: "", 
        stock: 12,
        img: "./img/Catalog/Sony_70-200mm_2.8.png",
        description: "El teleobjetivo estándar para prensa, deportes de acción y retratos comerciales premium de alta calidad.",
        specs: ["Distancia focal de 70-200mm f/2.8", "Doble grupo de enfoque flotante lineal XD", "Reducción dramática de peso"]
    },

    // LENTES - CANON
    { 
        id: 28, 
        title: "Canon RF 50mm f/1.8 STM", 
        category: "Lentes", 
        price: 195.00, 
        tag: "NUEVO", 
        stock: 24,
        img: "./img/Catalog/Canon_50mm.webp",
        description: "El lente más vendido de Canon por ser el más accesible y ofrecer retratos espectaculares por una fracción del costo habitual.",
        specs: ["Montura nativa Canon RF", "Motor de enfoque paso a paso STM", "Anillo de control configurable"]
    },
    { 
        id: 29, 
        title: "Canon RF-S 18-45mm f/4.5-6.3 IS STM", 
        category: "Lentes", 
        price: 149.00, 
        tag: "SALE", 
        stock: 10,
        img: "./img/Catalog/Canon_18-45mm.png",
        description: "El lente zoom básico de inicio para mantener el peso y el presupuesto de tu equipo al mínimo absoluto.",
        specs: ["Diseño ultra compacto retráctil", "Estabilizador óptico de 4 pasos integrado", "Ideal para viajes e iniciación"]
    },
    { 
        id: 30, 
        title: "Canon RF 35mm f/1.8 Macro IS STM", 
        category: "Lentes", 
        price: 479.00, 
        tag: "", 
        stock: 16,
        img: "./img/Catalog/Canon_35mm.png",
        description: "Excelente para fotografía callejera, video vloggers y macrofotografía de producto.",
        specs: ["Ampliación macro real de 1:2", "Estabilización de imagen híbrida", "Excelente rendimiento en baja luz"]
    },
    { 
        id: 31, 
        title: "Canon RF 24-105mm f/4 L IS USM", 
        category: "Lentes", 
        price: 1299.00, 
        tag: "POPULAR", 
        stock: 15,
        img: "./img/Catalog/Canon_24-105mm.png",
        description: "La puerta de entrada a la mítica serie L profesional con anillo rojo. Fiable en cualquier situación.",
        specs: ["Perteneciente a la línea profesional L", "Apertura constante f/4", "Sellado avanzado contra la intemperie"]
    },
    { 
        id: 32, 
        title: "Canon RF 24-70mm f/2.8 L IS USM", 
        category: "Lentes", 
        price: 2399.00, 
        tag: "", 
        stock: 13,
        img: "./img/Catalog/Canon_24-70mm.png",
        description: "El caballo de batalla indispensable para el fotógrafo comercial serio que trabaja en prensa y bodas.",
        specs: ["Apertura máxima de f/2.8", "Estabilizador de imagen de hasta 5 pasos", "Revestimiento de flúor contra suciedad"]
    },
    { 
        id: 33, 
        title: "Canon RF 85mm f/1.2 L USM", 
        category: "Lentes", 
        price: 2799.00, 
        tag: "POPULAR", 
        stock: 12,
        img: "./img/Catalog/Canon_85mm.png",
        description: "El rey indiscutible de los retratos a nivel mundial, ofreciendo una nitidez brutal y un desenfoque cremoso.",
        specs: ["Apertura récord de f/1.2", "Óptica de espectro azul (BR)", "Calidad soberbia desde máxima apertura"]
    },

    // LENTES - NIKON
    { 
        id: 34, 
        title: "Nikon AF-S 50mm f/1.8G (Montura F)", 
        category: "Lentes", 
        price: 219.00, 
        tag: "", 
        stock: 19,
        img: "./img/Catalog/Nikon_50mm.png",
        description: "El legendario lente de retratos que todo estudiante con cámara réflex DSLR busca para dar el salto de calidad.",
        specs: ["Para cámaras Réflex montura F", "Óptica nítida y ligera de 50mm", "Perfecto para retratos de personas"]
    },
    { 
        id: 35, 
        title: "Nikon Z DX 16-50mm f/3.5-6.3 VR", 
        category: "Lentes", 
        price: 299.00, 
        tag: "", 
        stock: 14,
        img: "./img/Catalog/Nikon_16-50mm.png",
        description: "Lente zoom tipo pancake extremadamente plano, ideal para llevar tu cámara Z50 II a cualquier viaje.",
        specs: ["Lente estilo pancake ultra plano", "Estabilización por reducción de vibración (VR)", "Diseño retráctil muy ligero"]
    },
    { 
        id: 36, 
        title: "Nikon Z 40mm f/2", 
        category: "Lentes", 
        price: 299.00, 
        tag: "POPULAR", 
        stock: 17,
        img: "./img/Catalog/Nikon_40mm.png",
        description: "Lente compacto con estética retro y bokeh sumamente artístico. Gran definición en un tamaño de bolsillo.",
        specs: ["Apertura rápida f/2", "Diseño compacto resistente a salpicaduras", "Perfecto para fotografía urbana"]
    },
    { 
        id: 37, 
        title: "Nikon Z 24-70mm f/4 S", 
        category: "Lentes", 
        price: 999.00, 
        tag: "", 
        stock: 12,
        img: "./img/Catalog/Nikon_24-70mm.png",
        description: "Lente perteneciente a la 'Línea S' premium de Nikon. Ofrece una nitidez increíble en un cuerpo compacto.",
        specs: ["Perteneciente a la prestigiosa Línea S", "Apertura constante f/4", "Revestimiento de nanocristal"]
    },
    { 
        id: 38, 
        title: "Nikon Z 24-120mm f/4 S", 
        category: "Lentes", 
        price: 1099.00, 
        tag: "POPULAR", 
        stock: 16,
        img: "./img/Catalog/Nikon_24-120mm.png",
        description: "El lente favorito de fotógrafos de eventos y paisajistas por su versatilidad inigualable y nitidez excepcional.",
        specs: ["Rango focal ampliado versátil", "Relación de reproducción de 0.39x", "Enfoque rápido por motores duales"]
    },
    { 
        id: 39, 
        title: "Nikon Z 70-200mm f/2.8 VR S", 
        category: "Lentes", 
        price: 2599.00, 
        tag: "POPULAR", 
        stock: 11,
        img: "./img/Catalog/Nikkon_70-200mm.png",
        description: "El teleobjetivo profesional imprescindible de Nikon para trabajar sin esfuerzo en condiciones adversas de iluminación.",
        specs: ["Apertura constante f/2.8", "Panel de información OLED integrado", "Estabilización VR de alto rendimiento"]
    },

    // LENTES - FUJIFILM
    { 
        id: 40, 
        title: "Fujifilm XF 27mm f/2.8 R WR", 
        category: "Lentes", 
        price: 399.00, 
        tag: "", 
        stock: 15,
        img: "./img/Catalog/Fujifilm_27mm.png",
        description: "Lente ultraplano tipo pancake. Convierte a cualquier cámara Fuji en una compacta de bolsillo para fotografía callejera.",
        specs: ["Grosor de solo 23 mm", "Anillo de control de apertura física", "Sellado contra el clima"]
    },
    { 
        id: 41, 
        title: "Fujifilm XF 35mm f/2 R WR", 
        category: "Lentes", 
        price: 399.00, 
        tag: "", 
        stock: 10,
        img: "./img/Catalog/Fujifilm_35mm.png",
        description: "Lente de distancia normal muy nítido y rápido, sellado para soportar climas adversos en exteriores.",
        specs: ["Equivalente a 53mm en Full Frame", "Enfoque ultra veloz en 0.08s", "Diseño compacto y elegante de metal"]
    },
    { 
        id: 42, 
        title: "Fujifilm XF 16-80mm f/4 R OIS WR", 
        category: "Lentes", 
        price: 799.00, 
        tag: "", 
        stock: 14,
        img: "./img/Catalog/Fujifilm_16-80mm.png",
        description: "El todo-terreno para viajes por excelencia en Fuji. Rango muy versátil acompañado de gran estabilización.",
        specs: ["Estabilización óptica de 6 pasos", "Rango zoom equivalente a 24-122mm", "Apertura constante f/4"]
    },
    { 
        id: 43, 
        title: "Fujifilm XF 16-55mm f/2.8 R LM WR II", 
        category: "Lentes", 
        price: 1199.00, 
        tag: "NUEVO", 
        stock: 13,
        img: "./img/Catalog/Fujifilm_16-55mm.png",
        description: "La nueva generación del zoom estándar profesional de Fuji. Mucho más ligero y optimizado para sensores de 40 megapíxeles.",
        specs: ["Más ligero y compacto que la V1", "Apertura f/2.8 constante", "Motor lineal de enfoque silencioso"]
    },
    { 
        id: 44, 
        title: "Fujifilm XF 56mm f/1.2 R WR", 
        category: "Lentes", 
        price: 999.00, 
        tag: "POPULAR", 
        stock: 12,
        img: "./img/Catalog/Fujifilm_56mm.png",
        description: "La óptica de retratos por excelencia en Fuji. Destaca por su desenfoque (bokeh) sumamente artístico y nitidez brutal.",
        specs: ["Apertura extrema f/1.2", "Fórmula óptica avanzada resistente al clima", "Desenfoque artístico de 11 láminas"]
    },

    // LENTES - SIGMA
    { 
        id: 45, 
        title: "Sigma 24-70mm f/2.8 DG DN Art", 
        category: "Lentes", 
        price: 1099.00, 
        tag: "POPULAR", 
        stock: 17,
        img: "./img/Catalog/Sigma_24-70mm.png",
        description: "La alternativa profesional número uno a los lentes nativos. Nitidez extrema a un precio muy competitivo.",
        specs: ["Línea prestigiosa Sigma Art", "Disponible para Sony E y Nikon Z", "Apertura constante de f/2.8"]
    },
    { 
        id: 46, 
        title: "Sigma 18-50mm f/2.8 DC DN Contemporary", 
        category: "Lentes", 
        price: 549.00, 
        tag: "NUEVO", 
        stock: 15,
        img: "./img/Catalog/Sigma_18-50mm.png",
        description: "Zoom f/2.8 ultra compacto y liviano, ideal para mejorar instantáneamente el lente básico de kit.",
        specs: ["Solo pesa 290 gramos", "Para sensores APS-C", "Distancia de enfoque de solo 12cm"]
    },
    { 
        id: 47, 
        title: "Sigma 16mm f/1.4 DC DN Contemporary", 
        category: "Lentes", 
        price: 399.00, 
        tag: "POPULAR", 
        stock: 18,
        img: "./img/Catalog/Sigma_16mm.png",
        description: "El favorito de streamers, youtubers y vloggers por su imponente ángulo de visión y gran luminosidad.",
        specs: ["Apertura extrema f/1.4", "Ángulo amplio ideal para interiores", "Enfoque rápido para video"]
    },
    { 
        id: 48, 
        title: "Sigma 30mm f/1.4 DC DN Contemporary", 
        category: "Lentes", 
        price: 329.00, 
        tag: "", 
        stock: 13,
        img: "./img/Catalog/Sigma_30mm.png",
        description: "Perspectiva clásica y natural similar a la del ojo humano. Excelente para fotografía de calle o documental.",
        specs: ["Apertura brillante f/1.4", "Cuerpo sumamente compacto", "Excelente bokeh y nitidez a f/1.4"]
    },
    { 
        id: 49, 
        title: "Sigma 56mm f/1.4 DC DN Contemporary", 
        category: "Lentes", 
        price: 429.00, 
        tag: "",
        stock: 14,
        img: "./img/Catalog/Sigma_56mm.png",
        description: "Teleobjetivo corto para retratos, famoso por su nitidez sobresaliente y precio accesible en formato APS-C.",
        specs: ["Lente de retrato económico", "Apertura f/1.4 de alta luminosidad", "Compatible con AF de seguimiento ocular"]
    },

    // LENTES - TAMRON
    { 
        id: 50, 
        title: "Tamron 17-28mm f/2.8 Di III RXD", 
        category: "Lentes", 
        price: 799.00, 
        tag: "", 
        stock: 12,
        img: "./img/Catalog/Tamron_28-70mm.png",
        description: "Gran angular ultra compacto con enfoque interno rápido, ideal para su uso en estabilizadores gimbal.",
        specs: ["Excelente para video en gimbals", "Apertura constante f/2.8", "Disponible para Sony E y Nikon Z"]
    },
    { 
        id: 51, 
        title: "Tamron 70-180mm f/2.8 Di III VC VXD G2", 
        category: "Lentes", 
        price: 1299.00, 
        tag: "NUEVO", 
        stock: 14,
        img: "./img/Catalog/Tamron_70-180mm.png",
        description: "Teleobjetivo profesional estabilizado, un 40% más ligero y compacto que los lentes tradicionales 70-200mm.",
        specs: ["Estabilizador de imagen VC integrado", "Tamaño extremadamente recortado", "Nitidez soberbia de borde a borde"]
    },
    { 
        id: 52, 
        title: "Tamron 17-70mm f/2.8 Di III-A VC RXD", 
        category: "Lentes", 
        price: 699.00, 
        tag: "", 
        stock: 11,
        img: "./img/Catalog/Tamron_17-70mm.png",
        description: "El zoom todoterreno de gran apertura con estabilizador para cámaras APS-C de Sony y Fujifilm.",
        specs: ["Estabilizador óptico VC integrado", "Apertura f/2.8 constante", "Rango focal ideal para video y bodas"]
    },
];
