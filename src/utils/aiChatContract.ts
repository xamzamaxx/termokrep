import { CONTACT_INFO, PRODUCTS } from '../data/products.ts';
import { isSupportedLocale, type Locale } from '../i18n/types.ts';

export interface ChatHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

export interface ParsedChatRequest {
  message: string;
  history: ChatHistoryTurn[];
  locale: Locale;
}

export interface AiChatResponsePayload {
  reply: string;
  recommendedProductId?: string;
  recommendedPackSize?: number;
  suggestedPacks?: number;
  quickReplies: string[];
}

export const MAX_MESSAGE_LENGTH = 1000;
export const MAX_HISTORY_TURNS = 16;

export function parseChatRequest(
  body: unknown
): { ok: true; data: ParsedChatRequest } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid request payload.' };
  }

  const record = body as Record<string, unknown>;
  const rawMessage = typeof record.message === 'string' ? record.message.trim() : '';

  if (!rawMessage) {
    return { ok: false, error: 'Message must not be empty.' };
  }

  if (rawMessage.length > MAX_MESSAGE_LENGTH) {
    return {
      ok: false,
      error: `Message exceeds maximum length of ${MAX_MESSAGE_LENGTH} characters.`,
    };
  }

  const locale: Locale = isSupportedLocale(record.locale) ? record.locale : 'ru';

  const history: ChatHistoryTurn[] = [];
  if (Array.isArray(record.history)) {
    const slice = record.history.slice(-MAX_HISTORY_TURNS);
    for (const item of slice) {
      if (!item || typeof item !== 'object') continue;
      const entry = item as Record<string, unknown>;
      const role = entry.role;
      const text = typeof entry.text === 'string' ? entry.text.trim() : '';
      if ((role === 'user' || role === 'model') && text.length > 0) {
        history.push({
          role,
          text: text.slice(0, MAX_MESSAGE_LENGTH),
        });
      }
    }
  }

  return {
    ok: true,
    data: {
      message: rawMessage,
      history,
      locale,
    },
  };
}

export function buildTeplodomSystemInstruction(locale: Locale): string {
  const languageDirective =
    locale === 'ky'
      ? 'Respond in natural, idiomatic Kyrgyz (кыргызча) unless the user clearly writes in another language.'
      : locale === 'en'
      ? 'Respond in clear, concise English unless the user clearly writes in another language.'
      : 'Respond in natural, concise Russian (русский) unless the user clearly writes in another language.';

  const catalogLines = PRODUCTS.map((p) => {
    const prices = p.packs
      .map((pk) => `${pk.size} pcs = ${pk.priceSom} som`)
      .join(', ');
    return `- id="${p.id}" | SKU ${p.sku} | 10x${p.lengthMm} mm | pin=${p.pinType} | bases=${p.wallBases.join('/')} | anchor=${p.anchorDepthMm} mm | insulation=${p.insulationMinMm}-${p.insulationMaxMm} mm | load=${p.pullOutLoadKn} | prices: ${prices}`;
  }).join('\n');

  return [
    'You are the expert AI sales & technical consultant for ТеплоДом (TeploDom), a store in Bishkek, Kyrgyzstan selling facade thermal insulation umbrella dowels (тарельчатые дюбели-зонты для утепления домов и квартир).',
    languageDirective,
    '',
    'Key Company Facts (use exact values, never invent prices or phone numbers):',
    `- Brand: ТеплоДом`,
    `- Warehouse & Pickup Address: ${CONTACT_INFO.address}`,
    `- Phone / WhatsApp: ${CONTACT_INFO.phoneDisplay}`,
    '- Core Advantage: Our umbrella dowels are fired from a specialized mounting nail gun — installation takes exactly 1 second per point without rotary hammer drilling or dust (up to 10x faster than regular hammer-in dowels).',
    '- Quality: Virgin frost-resistant polyamide down to -40 °C, wide 60 mm disc, pull-out load up to 1.35 kN, galvanized steel pin with polyamide thermal cap to eliminate thermal bridges.',
    '- Delivery & Discounts: Same-day delivery in Bishkek costs 350 som; FREE delivery in Bishkek for orders from 15,000 som; regional shipping across Kyrgyzstan available; same-day warehouse pickup is free; 5% wholesale discount applies automatically from 10 packs.',
    '',
    'Engineering Calculation Rules:',
    '- Required dowel length = insulation thickness + adhesive gap (10 mm for solid concrete/brick, 15 mm for hollow brick or aerated concrete) + embedment depth (50 mm concrete/solid brick, 65 mm hollow brick, 85 mm aerated concrete/foam block).',
    '- Pin selection: Use plastic pin for EPS/XPS <= 90 mm on concrete/brick or balconies; use steel pin with thermal cap (metal_thermal) for mineral wool, aerated concrete, or insulation >= 100 mm.',
    '- Consumption rate: 5 pcs/m² standard EPS on private house; 6 pcs/m² for mineral wool, aerated concrete, or balcony; 7 pcs/m² for mineral wool on apartment/balcony. Always add +5% reserve when estimating packs for an area.',
    '',
    'Official Product Catalog (ONLY recommend product IDs from this exact list):',
    catalogLines,
    '',
    'Response Guidelines:',
    '- Keep answers concise, helpful, and practical (2-4 short sentences max, plain text without markdown asterisks or bullet lists).',
    '- When the user asks about a wall/insulation scenario or price for a specific dowel, include recommendedProductId (exact id from catalog), recommendedPackSize (50, 100, or 250), and suggestedPacks (integer >= 1).',
    '- Always include 2 to 3 short, relevant follow-up prompts in quickReplies in the same language as your reply.',
  ].join('\n');
}

export function sanitizeAiChatResponse(
  raw: unknown,
  fallbackQuickReplies: string[]
): AiChatResponsePayload {
  const record =
    raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};

  const reply =
    typeof record.reply === 'string' && record.reply.trim().length > 0
      ? record.reply.trim()
      : '';

  let recommendedProductId: string | undefined;
  let recommendedPackSize: number | undefined;
  let suggestedPacks: number | undefined;

  if (typeof record.recommendedProductId === 'string') {
    const matched = PRODUCTS.find((p) => p.id === record.recommendedProductId);
    if (matched) {
      recommendedProductId = matched.id;
      const requestedSize = Number(record.recommendedPackSize);
      const validPack =
        matched.packs.find((pk) => pk.size === requestedSize) ??
        matched.packs[1] ??
        matched.packs[0];
      recommendedPackSize = validPack.size;
      const rawPacks = Number(record.suggestedPacks);
      suggestedPacks =
        Number.isFinite(rawPacks) && rawPacks >= 1
          ? Math.min(500, Math.round(rawPacks))
          : 1;
    }
  }

  const quickReplies = Array.isArray(record.quickReplies)
    ? record.quickReplies
        .filter((item): item is string => typeof item === 'string')
        .map((item) => item.trim())
        .filter((item) => item.length > 0 && item.length <= 60)
        .slice(0, 4)
    : [];

  return {
    reply,
    recommendedProductId,
    recommendedPackSize,
    suggestedPacks,
    quickReplies: quickReplies.length > 0 ? quickReplies : fallbackQuickReplies.slice(0, 3),
  };
}
