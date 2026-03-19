import type { Product } from "@/types";

// Tipos de intención del usuario
export type Intent =
  | "greeting"
  | "menu_inquiry"
  | "product_details"
  | "recommendation"
  | "pricing"
  | "delivery"
  | "timing"
  | "location"
  | "discount"
  | "help"
  | "cart_inquiry"
  | "order"
  | "complaint"
  | "thanks"
  | "goodbye"
  | "unknown";

// Análisis de sentimiento
export type Sentiment = "positive" | "neutral" | "negative";

// Entidades extraídas
export interface Entities {
  products?: string[];
  categories?: string[];
  location?: string;
  priceRange?: { min?: number; max?: number };
  quantity?: number;
  dietary?: string[]; // vegetariano, vegano, sin gluten
}

export interface NLPResult {
  intent: Intent;
  confidence: number;
  sentiment: Sentiment;
  entities: Entities;
  keywords: string[];
}

// Sinónimos y variaciones
const synonyms: Record<string, string[]> = {
  menu: ["menú", "carta", "productos", "qué tienen", "qué hay", "opciones", "catálogo"],
  recommendation: ["recomienda", "sugerir", "mejor", "popular", "favorito", "qué me aconsejas"],
  price: ["precio", "costo", "cuánto", "vale", "cobra", "valor"],
  delivery: ["domicilio", "envío", "entrega", "llevar", "despacho"],
  location: ["dónde", "ubicación", "sede", "dirección", "local", "sucursal"],
  discount: ["descuento", "oferta", "promo", "rebaja", "barato", "económico"],
  vegetarian: ["vegetariano", "veggie", "sin carne", "vegetal"],
  vegan: ["vegano", "plant based", "sin productos animales"],
};

// Palabras clave por intención
const intentPatterns: Record<Intent, string[]> = {
  greeting: ["hola", "buenos", "buenas", "hey", "hi", "saludos", "qué tal"],
  menu_inquiry: [...synonyms.menu, "ver", "mostrar", "enseñar"],
  product_details: ["información", "detalles", "contiene", "ingredientes", "lleva", "qué trae"],
  recommendation: [...synonyms.recommendation, "destaca", "especial"],
  pricing: [...synonyms.price, "económico", "barato", "caro"],
  delivery: [...synonyms.delivery, "enviar", "traer"],
  timing: ["cuánto demora", "tarda", "tiempo", "rápido", "pronto"],
  location: [...synonyms.location, "dónde están"],
  discount: [...synonyms.discount, "cupón"],
  help: ["ayuda", "help", "asistencia", "duda", "pregunta", "no entiendo"],
  cart_inquiry: ["carrito", "pedido actual", "qué tengo", "mi orden"],
  order: ["pedir", "ordenar", "comprar", "quiero", "dame", "agregar"],
  complaint: ["problema", "error", "queja", "mal", "feo", "horrible", "demora"],
  thanks: ["gracias", "thank", "grax", "agradezco"],
  goodbye: ["adiós", "chao", "bye", "nos vemos", "hasta luego"],
  unknown: [],
};

// Palabras de sentimiento
const sentimentWords = {
  positive: ["bueno", "excelente", "perfecto", "genial", "rico", "delicioso", "me encanta", "súper"],
  negative: ["malo", "horrible", "feo", "desagradable", "caro", "tardó", "problema", "error"],
};

/**
 * Normaliza el texto eliminando acentos y convirtiendo a minúsculas
 */
function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

/**
 * Tokeniza el texto en palabras
 */
function tokenize(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

/**
 * Detecta la intención del usuario
 */
function detectIntent(tokens: string[], normalizedText: string): { intent: Intent; confidence: number } {
  const scores: Record<Intent, number> = {
    greeting: 0,
    menu_inquiry: 0,
    product_details: 0,
    recommendation: 0,
    pricing: 0,
    delivery: 0,
    timing: 0,
    location: 0,
    discount: 0,
    help: 0,
    cart_inquiry: 0,
    order: 0,
    complaint: 0,
    thanks: 0,
    goodbye: 0,
    unknown: 0,
  };

  // Calcular scores para cada intención
  for (const [intent, patterns] of Object.entries(intentPatterns)) {
    for (const pattern of patterns) {
      if (normalizedText.includes(pattern)) {
        scores[intent as Intent] += 1;
      }
    }
  }

  // Reglas especiales
  if (normalizedText.match(/qué.*recomienda|mejor.*opción|más.*popular/)) {
    scores.recommendation += 2;
  }
  if (normalizedText.match(/cuánto.*cuesta|precio.*de|valor.*de/)) {
    scores.pricing += 2;
  }
  if (normalizedText.match(/cuánto.*demora|tiempo.*de.*entrega/)) {
    scores.timing += 2;
  }

  // Encontrar la intención con mayor score
  let maxScore = 0;
  let detectedIntent: Intent = "unknown";

  for (const [intent, score] of Object.entries(scores)) {
    if (score > maxScore) {
      maxScore = score;
      detectedIntent = intent as Intent;
    }
  }

  // Calcular confianza (0-1)
  const confidence = Math.min(maxScore / 3, 1);

  return { intent: detectedIntent, confidence };
}

/**
 * Analiza el sentimiento del mensaje
 */
function detectSentiment(normalizedText: string): Sentiment {
  let positiveScore = 0;
  let negativeScore = 0;

  for (const word of sentimentWords.positive) {
    if (normalizedText.includes(word)) positiveScore++;
  }

  for (const word of sentimentWords.negative) {
    if (normalizedText.includes(word)) negativeScore++;
  }

  if (positiveScore > negativeScore) return "positive";
  if (negativeScore > positiveScore) return "negative";
  return "neutral";
}

/**
 * Extrae entidades del texto
 */
function extractEntities(normalizedText: string, tokens: string[]): Entities {
  const entities: Entities = {};

  // Detectar categorías de productos
  const categories = ["patacón", "patacones", "combo", "combos", "entrada", "entradas", "bebida", "bebidas", "postre", "postres"];
  entities.categories = categories.filter((cat) => normalizedText.includes(cat));

  // Detectar preferencias dietéticas
  const dietary: string[] = [];
  if (normalizedText.match(/vegetariano|veggie|sin carne/)) dietary.push("vegetariano");
  if (normalizedText.match(/vegano|plant based/)) dietary.push("vegano");
  if (dietary.length > 0) entities.dietary = dietary;

  // Detectar ubicación mencionada
  const locations = ["centro", "bocagrande", "manga", "getsemaní"];
  const foundLocation = locations.find((loc) => normalizedText.includes(loc));
  if (foundLocation) entities.location = foundLocation;

  // Detectar rango de precio
  const priceMatch = normalizedText.match(/(\d{1,2})[,.]?(\d{3})/);
  if (priceMatch) {
    const price = parseInt(priceMatch[1] + priceMatch[2]);
    entities.priceRange = { max: price };
  }

  // Detectar cantidad
  const quantityMatch = normalizedText.match(/(\d+)\s*(unidad|pedido|orden|patacón|combo)/);
  if (quantityMatch) {
    entities.quantity = parseInt(quantityMatch[1]);
  }

  return entities;
}

/**
 * Extrae palabras clave relevantes
 */
function extractKeywords(tokens: string[]): string[] {
  const stopWords = ["el", "la", "de", "en", "y", "a", "es", "por", "para", "con", "un", "una"];
  return tokens.filter((token) => token.length > 3 && !stopWords.includes(token));
}

/**
 * Analiza el lenguaje natural del usuario
 */
export function analyzeNLP(userMessage: string): NLPResult {
  const normalizedText = normalize(userMessage);
  const tokens = tokenize(normalizedText);

  const { intent, confidence } = detectIntent(tokens, normalizedText);
  const sentiment = detectSentiment(normalizedText);
  const entities = extractEntities(normalizedText, tokens);
  const keywords = extractKeywords(tokens);

  return {
    intent,
    confidence,
    sentiment,
    entities,
    keywords,
  };
}

/**
 * Genera contexto para la respuesta
 */
export function generateContext(nlpResult: NLPResult, viewedProducts: Product[], cartValue: number): string {
  let context = "";

  // Contexto de sentimiento
  if (nlpResult.sentiment === "negative") {
    context += "Usuario parece insatisfecho o frustrado. ";
  } else if (nlpResult.sentiment === "positive") {
    context += "Usuario tiene actitud positiva. ";
  }

  // Contexto de productos vistos
  if (viewedProducts.length > 0) {
    context += `Ha visto: ${viewedProducts.map((p) => p.name).join(", ")}. `;
  }

  // Contexto de carrito
  if (cartValue > 0) {
    context += `Carrito actual: $${new Intl.NumberFormat("es-CO").format(cartValue)}. `;
  }

  // Contexto de entidades
  if (nlpResult.entities.dietary?.includes("vegetariano")) {
    context += "Busca opciones vegetarianas. ";
  }
  if (nlpResult.entities.location) {
    context += `Interesado en sede de ${nlpResult.entities.location}. `;
  }

  return context.trim();
}
