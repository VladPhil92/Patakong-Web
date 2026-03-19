import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  metadata?: {
    suggestedProducts?: Product[];
    quickReplies?: string[];
    discount?: number;
  };
}

interface UserBehavior {
  visitedPages: string[];
  viewedProducts: Product[];
  timeOnSite: number;
  cartValue: number;
  cartItemCount: number;
  hasAbandoned: boolean;
  lastInteraction: Date;
}

interface ChatStore {
  messages: ChatMessage[];
  isOpen: boolean;
  userBehavior: UserBehavior;
  hasGreeted: boolean;
  
  // Chat actions
  toggleChat: () => void;
  openChat: () => void;
  closeChat: () => void;
  addMessage: (role: "user" | "assistant", content: string, metadata?: any) => void;
  clearMessages: () => void;
  
  // Behavior tracking
  trackPageVisit: (page: string) => void;
  trackProductView: (product: Product) => void;
  updateCartMetrics: (value: number, count: number) => void;
  
  // AI Agent
  getAIResponse: (userMessage: string) => Promise<ChatMessage>;
  sendProactiveMessage: () => void;
}

// Respuestas del agente basadas en contexto
const generateAIResponse = (
  userMessage: string,
  behavior: UserBehavior,
  cartValue: number
): { content: string; metadata?: any } => {
  const msg = userMessage.toLowerCase();

  // Saludos
  if (msg.match(/hola|buenos|buenas|hey|hi/)) {
    return {
      content: "¡Hola! 👋 Soy Pat, tu asistente virtual de Patakong. Estoy aquí para ayudarte a encontrar el patacón perfecto. ¿Qué te gustaría ordenar hoy?",
      metadata: {
        quickReplies: ["Ver menú completo", "Recomendaciones", "Promociones del día"],
      },
    };
  }

  // Consultas sobre menú
  if (msg.match(/menú|menu|carta|productos|qué tienen/)) {
    return {
      content: "¡Tenemos una variedad deliciosa! 🥘 Nuestros patacones clásicos, opciones veggie, combos y más. ¿Te gustaría ver alguna categoría en especial?",
      metadata: {
        quickReplies: ["Patacones", "Combos", "Entradas", "Ver todo"],
      },
    };
  }

  // Recomendaciones
  if (msg.match(/recomienda|sugerir|mejor|popular/)) {
    return {
      content: "¡Excelente pregunta! 🌟 Nuestro **Patacón Clásico** es el favorito de todos (carne desmechada, queso, hogao y aguacate por $18.000). Si buscas algo premium, el **Patacón Costero** con camarones es increíble ($25.000). ¿Cuál te llama más la atención?",
      metadata: {
        quickReplies: ["Patacón Clásico", "Patacón Costero", "Ver más opciones"],
      },
    };
  }

  // Precios y ofertas
  if (msg.match(/precio|costo|cuánto|oferta|descuento|promo/)) {
    if (cartValue === 0) {
      return {
        content: "🎉 ¡Tengo una oferta especial para ti! Si ordenas ahora, te doy **10% de descuento** en tu primer pedido. Nuestros patacones van desde $17.000 hasta $25.000. ¿Te gustaría ver el menú?",
        metadata: {
          discount: 10,
          quickReplies: ["¡Sí, aplicar descuento!", "Ver menú", "¿Qué incluye?"],
        },
      };
    }
    return {
      content: "Los precios varían entre $17.000 y $25.000 por patacón. Los combos empiezan en $28.000 e incluyen bebida y chips. ¿Quieres que te arme un combo especial?",
    };
  }

  // Domicilio y ubicación
  if (msg.match(/domicilio|envío|entreg|dónde|ubicación|sede/)) {
    return {
      content: "📍 Hacemos domicilios a toda Cartagena. También puedes recoger en nuestras 3 sedes: Centro Histórico, Bocagrande y Manga. El envío es **GRATIS** en pedidos mayores a $30.000. ¿Prefieres domicilio o recoger?",
      metadata: {
        quickReplies: ["Domicilio", "Recoger en tienda", "Ver ubicaciones"],
      },
    };
  }

  // Tiempo de entrega
  if (msg.match(/cuánto.*demora|tiempo|rápido|tarda/)) {
    return {
      content: "⚡ Somos súper rápidos! Preparamos tu pedido en 15-20 minutos. Si es domicilio, llega en 30-45 minutos dependiendo de tu zona. ¿Listo para ordenar?",
      metadata: {
        quickReplies: ["Sí, ordenar ahora", "Ver menú primero"],
      },
    };
  }

  // Carrito abandonado
  if (cartValue > 0 && msg.match(/pensando|luego|después|no sé/)) {
    return {
      content: `Veo que tienes ${behavior.cartItemCount} ${behavior.cartItemCount === 1 ? 'producto' : 'productos'} en el carrito (${new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(cartValue)}). 🛍️ ¿Necesitas ayuda con algo? ¡Puedo aplicarte un **5% de descuento** si finalizas ahora!`,
      metadata: {
        discount: 5,
        quickReplies: ["¡Aplicar descuento!", "Agregar algo más", "Finalizar pedido"],
      },
    };
  }

  // Ayuda general
  if (msg.match(/ayuda|help|asistencia|duda/)) {
    return {
      content: "¡Claro! Estoy aquí para ayudarte. Puedo: 📋 Mostrarte el menú, 🎁 Darte recomendaciones personalizadas, 💰 Aplicar descuentos especiales, 📍 Ayudarte con domicilios. ¿Qué necesitas?",
      metadata: {
        quickReplies: ["Ver menú", "Recomendaciones", "Domicilios", "Descuentos"],
      },
    };
  }

  // Agradecimiento
  if (msg.match(/gracias|thank|grax/)) {
    return {
      content: "¡De nada! 😊 Estoy aquí cuando me necesites. ¿Algo más en lo que pueda ayudarte?",
    };
  }

  // Respuesta por defecto con contexto
  if (behavior.viewedProducts.length > 0) {
    return {
      content: `Vi que estabas mirando algunos productos. ¿Te puedo ayudar con alguna duda sobre el ${behavior.viewedProducts[0].name}? También puedo recomendarte combos o aplicarte un descuento. 😊`,
      metadata: {
        quickReplies: ["Más info del producto", "Ver combos", "Aplicar descuento"],
      },
    };
  }

  return {
    content: "Hmm, no estoy seguro de entender. ¿Podrías decirme qué necesitas? Puedo ayudarte con el menú, recomendaciones, domicilios o cualquier duda. 🤔",
    metadata: {
      quickReplies: ["Ver menú", "Ayuda", "Hablar con WhatsApp"],
    },
  };
};

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      messages: [],
      isOpen: false,
      hasGreeted: false,
      userBehavior: {
        visitedPages: [],
        viewedProducts: [],
        timeOnSite: 0,
        cartValue: 0,
        cartItemCount: 0,
        hasAbandoned: false,
        lastInteraction: new Date(),
      },

      toggleChat: () => set((state) => ({ isOpen: !state.isOpen })),
      openChat: () => set({ isOpen: true }),
      closeChat: () => set({ isOpen: false }),

      addMessage: (role, content, metadata) => {
        const message: ChatMessage = {
          id: Date.now().toString(),
          role,
          content,
          timestamp: new Date(),
          metadata,
        };
        set((state) => ({
          messages: [...state.messages, message],
          userBehavior: {
            ...state.userBehavior,
            lastInteraction: new Date(),
          },
        }));
      },

      clearMessages: () => set({ messages: [] }),

      trackPageVisit: (page) => {
        set((state) => ({
          userBehavior: {
            ...state.userBehavior,
            visitedPages: [...new Set([...state.userBehavior.visitedPages, page])],
          },
        }));
      },

      trackProductView: (product) => {
        set((state) => ({
          userBehavior: {
            ...state.userBehavior,
            viewedProducts: [
              ...state.userBehavior.viewedProducts.filter((p) => p.id !== product.id),
              product,
            ].slice(-5),
          },
        }));
      },

      updateCartMetrics: (value, count) => {
        set((state) => ({
          userBehavior: {
            ...state.userBehavior,
            cartValue: value,
            cartItemCount: count,
          },
        }));
      },

      getAIResponse: async (userMessage) => {
        const { userBehavior } = get();
        
        // Simular delay de "typing"
        await new Promise((resolve) => setTimeout(resolve, 800));

        const response = generateAIResponse(
          userMessage,
          userBehavior,
          userBehavior.cartValue
        );

        const assistantMessage: ChatMessage = {
          id: Date.now().toString(),
          role: "assistant",
          content: response.content,
          timestamp: new Date(),
          metadata: response.metadata,
        };

        set((state) => ({
          messages: [...state.messages, assistantMessage],
        }));

        return assistantMessage;
      },

      sendProactiveMessage: () => {
        const { userBehavior, hasGreeted, messages } = get();

        if (hasGreeted || messages.length > 0) return;

        // Mensaje proactivo basado en comportamiento
        let content = "👋 ¡Hola! Soy Pat, tu asistente de Patakong. ¿Necesitas ayuda para elegir?";
        const metadata: any = {
          quickReplies: ["Ver menú", "Recomendaciones", "Promociones"],
        };

        if (userBehavior.viewedProducts.length >= 2) {
          content = "¡Hola! Vi que estás explorando nuestro menú. ¿Te ayudo a elegir o tienes alguna duda? 😊";
        } else if (userBehavior.cartItemCount > 0 && userBehavior.cartValue < 30000) {
          content = `¡Hey! Veo que tienes productos en tu carrito. Si agregas un poco más, el envío es GRATIS (a partir de $30.000). ¿Te muestro algunas opciones? 🎁`;
          metadata.quickReplies = ["Ver entradas", "Ver bebidas", "Finalizar así"];
        }

        get().addMessage("assistant", content, metadata);
        set({ hasGreeted: true });
      },
    }),
    {
      name: "patakong-chat",
      partialize: (state) => ({
        messages: state.messages,
        hasGreeted: state.hasGreeted,
      }),
    }
  )
);
