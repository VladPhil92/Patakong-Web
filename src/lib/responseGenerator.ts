import type { NLPResult, Intent } from "./nlp";
import type { Product } from "@/types";

export interface ResponseData {
  content: string;
  metadata?: {
    suggestedProducts?: Product[];
    quickReplies?: string[];
    discount?: number;
  };
}

/**
 * Genera respuestas personalizadas basadas en la intención del usuario
 */
export function generateIntelligentResponse(
  nlpResult: NLPResult,
  viewedProducts: Product[],
  cartValue: number,
  cartItemCount: number
): ResponseData {
  const { intent, sentiment, entities, confidence } = nlpResult;

  // Si la confianza es muy baja, pedir aclaración
  if (confidence < 0.3 && intent === "unknown") {
    return generateClarificationResponse(entities, viewedProducts);
  }

  // Generar respuesta según la intención
  switch (intent) {
    case "greeting":
      return generateGreetingResponse(sentiment);
    
    case "menu_inquiry":
      return generateMenuResponse(entities);
    
    case "product_details":
      return generateProductDetailsResponse(viewedProducts, entities);
    
    case "recommendation":
      return generateRecommendationResponse(entities, cartValue);
    
    case "pricing":
      return generatePricingResponse(entities, cartValue);
    
    case "delivery":
      return generateDeliveryResponse(entities);
    
    case "timing":
      return generateTimingResponse();
    
    case "location":
      return generateLocationResponse(entities);
    
    case "discount":
      return generateDiscountResponse(cartValue, entities);
    
    case "help":
      return generateHelpResponse();
    
    case "cart_inquiry":
      return generateCartInquiryResponse(cartValue, cartItemCount);
    
    case "order":
      return generateOrderResponse(cartValue, cartItemCount);
    
    case "complaint":
      return generateComplaintResponse(sentiment);
    
    case "thanks":
      return generateThanksResponse();
    
    case "goodbye":
      return generateGoodbyeResponse(cartValue);
    
    default:
      return generateDefaultResponse(viewedProducts, cartValue);
  }
}

function generateGreetingResponse(sentiment: string): ResponseData {
  const greetings = [
    "¡Hola! 👋 Soy Pat, tu asistente personal de Patakong. Estoy aquí para ayudarte a disfrutar del mejor patacón de Cartagena.",
    "¡Hey! 🌟 Bienvenido a Patakong. Soy Pat y estoy listo para ayudarte a encontrar tu próxima delicia.",
    "¡Qué bueno verte! 😊 Soy Pat. ¿Listo para descubrir nuestros deliciosos patacones?",
  ];

  return {
    content: greetings[Math.floor(Math.random() * greetings.length)],
    metadata: {
      quickReplies: ["Ver menú completo", "Dame recomendaciones", "¿Hay promociones?"],
    },
  };
}

function generateMenuResponse(entities: any): ResponseData {
  if (entities.categories?.length > 0) {
    const category = entities.categories[0];
    return {
      content: `¡Perfecto! Te muestro nuestra categoría de **${category}**. Tenemos opciones clásicas, premium y combos especiales. ¿Qué tipo de experiencia buscas hoy?`,
      metadata: {
        quickReplies: ["Opciones clásicas", "Premium", "Combos", "Ver todo"],
      },
    };
  }

  return {
    content: "¡Tenemos un menú increíble! 🥘 Nuestros **patacones** son el alma del negocio, pero también ofrecemos entradas, combos completos, bebidas artesanales y postres. ¿Qué te gustaría explorar primero?",
    metadata: {
      quickReplies: ["Patacones", "Combos completos", "Entradas", "Ver todo el menú"],
    },
  };
}

function generateProductDetailsResponse(viewedProducts: Product[], entities: any): ResponseData {
  if (viewedProducts.length > 0) {
    const product = viewedProducts[0];
    return {
      content: `El **${product.name}** es una joya. 🌟 ${product.description}. Precio: **${new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(product.price)}**. ¿Te gustaría agregarlo a tu pedido o ver algo más?`,
      metadata: {
        quickReplies: ["Agregar al carrito", "Ver ingredientes", "Ver opciones similares"],
      },
    };
  }

  return {
    content: "Todos nuestros productos están hechos con ingredientes frescos y de alta calidad. ¿Hay algún producto específico del que quieras saber más? Puedo darte detalles sobre ingredientes, preparación y opciones de personalización.",
    metadata: {
      quickReplies: ["Ver menú", "Patacones clásicos", "Opciones vegetarianas"],
    },
  };
}

function generateRecommendationResponse(entities: any, cartValue: number): ResponseData {
  const recommendations = [];

  if (entities.dietary?.includes("vegetariano")) {
    return {
      content: "¡Excelente! 🌱 Nuestro **Patacón Veggie** es espectacular: champiñones salteados, queso mozzarella, aguacate, hogao casero y vegetales frescos por $19.000. También tenemos ensaladas y entradas 100% vegetarianas. ¿Te lo muestro?",
      metadata: {
        quickReplies: ["Ver Patacón Veggie", "Otras opciones veggie", "Ver menú completo"],
      },
    };
  }

  if (cartValue > 0) {
    return {
      content: "Basándome en tu carrito, te recomendaría agregar unas **Arepas de Chócolo** ($8.000) o una **Limonada de Coco** ($6.000) para completar tu experiencia. ¿Qué dices?",
      metadata: {
        quickReplies: ["Agregar arepas", "Agregar bebida", "Ver postres", "Estoy bien así"],
      },
    };
  }

  return {
    content: "¡Genial! 🌟 Te recomiendo nuestros 3 favoritos:\n\n1. **Patacón Clásico** - El más vendido: carne desmechada, queso, hogao, aguacate ($18.000)\n2. **Patacón Costero** - Premium con camarones frescos ($25.000)\n3. **Combo Familiar** - 2 patacones + 2 bebidas + chips ($45.000)\n\n¿Cuál te llama la atención?",
    metadata: {
      quickReplies: ["Clásico", "Costero", "Combo Familiar", "Ver más opciones"],
    },
  };
}

function generatePricingResponse(entities: any, cartValue: number): ResponseData {
  if (cartValue === 0) {
    return {
      content: "💰 Nuestros precios son súper competitivos:\n\n• Patacones: $17.000 - $25.000\n• Entradas: $8.000 - $15.000\n• Combos: desde $28.000\n• Bebidas: $5.000 - $7.000\n\n🎉 **¡Oferta especial!** 10% de descuento en tu primer pedido. ¿Quieres aplicarlo?",
      metadata: {
        discount: 10,
        quickReplies: ["¡Aplicar descuento!", "Ver menú", "Ver combos"],
      },
    };
  }

  return {
    content: `Tu pedido actual está en **${new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(cartValue)}**. Recuerda que el envío es GRATIS a partir de $30.000. ¿Necesitas agregar algo más?`,
    metadata: {
      quickReplies: cartValue < 30000 ? ["Agregar algo", "Ver bebidas", "Ver entradas"] : ["Finalizar pedido", "Agregar postre"],
    },
  };
}

function generateDeliveryResponse(entities: any): ResponseData {
  if (entities.location) {
    return {
      content: `📍 ¡Perfecto! Hacemos envíos a ${entities.location}. El tiempo estimado es de 30-45 minutos. El envío es **GRATIS** en pedidos mayores a $30.000, de lo contrario tiene un costo de $3.000. ¿Listo para ordenar?`,
      metadata: {
        quickReplies: ["Sí, ordenar", "Ver menú primero", "Recoger en tienda"],
      },
    };
  }

  return {
    content: "🚴‍♂️ Hacemos domicilios a toda Cartagena en 30-45 minutos. También puedes recoger en cualquiera de nuestras 3 sedes:\n\n• Centro Histórico\n• Bocagrande\n• Manga\n\n**Envío GRATIS** en pedidos mayores a $30.000. ¿Prefieres domicilio o recoger?",
    metadata: {
      quickReplies: ["Domicilio", "Recoger en tienda", "Ver ubicaciones"],
    },
  };
}

function generateTimingResponse(): ResponseData {
  return {
    content: "⚡ ¡Somos rapidísimos! Tu pedido estará listo en:\n\n• Preparación: 15-20 min\n• Domicilio: 30-45 min (dependiendo de la zona)\n• Recoger en tienda: 15-20 min\n\nPreparamos todo al momento para que disfrutes frescura máxima. ¿Listo para ordenar?",
    metadata: {
      quickReplies: ["Sí, hacer pedido", "Ver menú", "Ver ubicaciones"],
    },
  };
}

function generateLocationResponse(entities: any): ResponseData {
  return {
    content: "📍 Encuéntranos en nuestras 3 sedes en Cartagena:\n\n🏛️ **Centro Histórico** - Calle de la Factoría #35-45\n🏖️ **Bocagrande** - Av. San Martín #8-120\n🌆 **Manga** - Cra. 21 #25-80\n\nTodas con ambiente acogedor y servicio rápido. ¿Cuál te queda más cerca?",
    metadata: {
      quickReplies: ["Centro", "Bocagrande", "Manga", "Pedir domicilio"],
    },
  };
}

function generateDiscountResponse(cartValue: number, entities: any): ResponseData {
  if (cartValue === 0) {
    return {
      content: "🎁 ¡Tengo una oferta especial para ti! **10% de descuento** en tu primer pedido. Solo agrégalo al carrito y el descuento se aplicará automáticamente. ¿Empezamos?",
      metadata: {
        discount: 10,
        quickReplies: ["Ver menú", "¿Qué me recomiendas?", "Ver combos"],
      },
    };
  }

  return {
    content: `¡Perfecto timing! 🎉 Puedo aplicarte un **5% de descuento** en tu pedido actual (ahorrarías ${new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(cartValue * 0.05)}). ¿Te gustaría que lo active?`,
    metadata: {
      discount: 5,
      quickReplies: ["¡Sí, aplicar!", "Ver más promociones", "Finalizar pedido"],
    },
  };
}

function generateHelpResponse(): ResponseData {
  return {
    content: "¡Estoy aquí para ayudarte! 💬 Puedo asistirte con:\n\n📋 Ver y explorar nuestro menú\n🎯 Recomendaciones personalizadas\n💰 Información de precios y descuentos\n📍 Ubicaciones y domicilios\n⏱️ Tiempos de entrega\n🛒 Gestionar tu pedido\n\n¿Qué necesitas?",
    metadata: {
      quickReplies: ["Ver menú", "Recomendaciones", "Info de envío", "Promociones"],
    },
  };
}

function generateCartInquiryResponse(cartValue: number, cartItemCount: number): ResponseData {
  if (cartValue === 0) {
    return {
      content: "Tu carrito está vacío por ahora. 🛒 ¿Te gustaría que te ayude a encontrar algo delicioso? Tengo unas recomendaciones increíbles.",
      metadata: {
        quickReplies: ["Ver recomendaciones", "Ver menú", "Ver promociones"],
      },
    };
  }

  const freeShipping = cartValue >= 30000;
  return {
    content: `Tienes **${cartItemCount} ${cartItemCount === 1 ? "producto" : "productos"}** en tu carrito por **${new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 }).format(cartValue)}**. ${freeShipping ? "¡Envío GRATIS incluido! 🎉" : `Agrega $${new Intl.NumberFormat("es-CO").format(30000 - cartValue)} más para envío gratis.`}`,
    metadata: {
      quickReplies: freeShipping ? ["Finalizar pedido", "Agregar algo más"] : ["Agregar bebida", "Agregar entrada", "Ver carrito"],
    },
  };
}

function generateOrderResponse(cartValue: number, cartItemCount: number): ResponseData {
  if (cartValue === 0) {
    return {
      content: "¡Perfecto! Vamos a armar tu pedido. 🎉 ¿Qué te gustaría ordenar? Puedo recomendarte nuestros bestsellers o mostrarte el menú completo.",
      metadata: {
        quickReplies: ["Ver bestsellers", "Ver menú completo", "Dame recomendaciones"],
      },
    };
  }

  return {
    content: "¡Excelente! Ya tienes productos en tu carrito. ¿Listo para finalizar tu pedido? Solo necesito que elijas si prefieres domicilio o recoger en tienda.",
    metadata: {
      quickReplies: ["Finalizar pedido", "Agregar algo más", "Ver carrito"],
    },
  };
}

function generateComplaintResponse(sentiment: string): ResponseData {
  return {
    content: "Lamento mucho escuchar eso. 😔 Tu satisfacción es muy importante para nosotros. ¿Podrías contarme qué sucedió? Me gustaría ayudarte a resolver cualquier inconveniente. También puedo conectarte directamente con nuestro equipo de atención.",
    metadata: {
      quickReplies: ["Explicar el problema", "Hablar con WhatsApp", "Ver menú"],
    },
  };
}

function generateThanksResponse(): ResponseData {
  const responses = [
    "¡De nada! 😊 Estoy aquí para ayudarte siempre que lo necesites.",
    "¡Un placer ayudarte! 🌟 Si necesitas algo más, aquí estoy.",
    "¡Para eso estoy! 💚 ¿Hay algo más en lo que pueda ayudarte?",
  ];

  return {
    content: responses[Math.floor(Math.random() * responses.length)],
    metadata: {
      quickReplies: ["Ver menú", "Hacer pedido", "Nada más, gracias"],
    },
  };
}

function generateGoodbyeResponse(cartValue: number): ResponseData {
  if (cartValue > 0) {
    return {
      content: "¡Hasta pronto! 👋 Recuerda que tienes productos en tu carrito esperándote. Cuando estés listo, aquí estaré para ayudarte a finalizar. ¡Que tengas un excelente día!",
    };
  }

  return {
    content: "¡Hasta luego! 👋 Fue un placer ayudarte. Cuando quieras disfrutar de un delicioso patacón, aquí estaré. ¡Que tengas un excelente día!",
  };
}

function generateDefaultResponse(viewedProducts: Product[], cartValue: number): ResponseData {
  if (viewedProducts.length > 0) {
    return {
      content: `Veo que estuviste mirando algunos productos como el **${viewedProducts[0].name}**. ¿Te gustaría saber más sobre este o explorar otras opciones? Estoy aquí para ayudarte a encontrar lo perfecto. 😊`,
      metadata: {
        quickReplies: ["Más info del producto", "Ver similares", "Ver menú completo"],
      },
    };
  }

  return {
    content: "Interesante pregunta. 🤔 Para ayudarte mejor, ¿podrías ser un poco más específico? Puedo ayudarte con información sobre nuestro menú, precios, ubicaciones, tiempos de entrega o cualquier otra duda.",
    metadata: {
      quickReplies: ["Ver menú", "Ayuda", "Hablar con un humano"],
    },
  };
}

function generateClarificationResponse(entities: any, viewedProducts: Product[]): ResponseData {
  return {
    content: "No estoy completamente seguro de entender. 🤔 ¿Podrías reformular tu pregunta? Puedo ayudarte con:\n\n• Información del menú\n• Recomendaciones\n• Precios y promociones\n• Domicilios y ubicaciones\n• Tu pedido actual",
    metadata: {
      quickReplies: ["Ver menú", "Ayuda", "Contactar WhatsApp"],
    },
  };
}
