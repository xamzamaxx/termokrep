import { Loader2, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CONTACT_INFO, PRODUCTS, type Product } from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedProduct, TRANSLATIONS } from '../i18n/translations';
import type { Locale } from '../i18n/types';
import type {
  AiChatResponsePayload,
  ChatHistoryTurn,
} from '../utils/aiChatContract';
import { formatSom } from '../utils/fastenerCalculator';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  recommendedProductId?: string;
  recommendedPackSize?: number;
  suggestedPacks?: number;
  quickReplies?: string[];
  isError?: boolean;
  retryQuery?: string;
}

interface BotChatWidgetProps {
  onAddToCart: (product: Product, packSize: number, quantity: number) => void;
  onSelectProduct: (product: Product) => void;
}

function buildWelcomeMessage(locale: Locale): ChatMessage {
  const botCopy = TRANSLATIONS[locale].bot;
  return {
    id: 'welcome',
    sender: 'bot',
    text: botCopy.welcomeText,
    quickReplies: botCopy.defaultQuickReplies,
  };
}

export function BotChatWidget({
  onAddToCart,
  onSelectProduct,
}: BotChatWidgetProps) {
  const { locale, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    buildWelcomeMessage(locale),
  ]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [buildWelcomeMessage(locale)];
      }
      return prev;
    });
  }, [locale]);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleResetChat = () => {
    abortRef.current?.abort();
    setIsLoading(false);
    setInputValue('');
    setMessages([buildWelcomeMessage(locale)]);
  };

  const sendQuery = async (queryText: string, isRetry = false) => {
    const trimmed = queryText.trim();
    if (!trimmed || isLoading) return;

    const nonErrorMessages = messages.filter(
      (m) => m.id !== 'welcome' && !m.isError
    );
    const historySource =
      isRetry &&
      nonErrorMessages.length > 0 &&
      nonErrorMessages[nonErrorMessages.length - 1].sender === 'user' &&
      nonErrorMessages[nonErrorMessages.length - 1].text === trimmed
        ? nonErrorMessages.slice(0, -1)
        : nonErrorMessages;

    const history: ChatHistoryTurn[] = historySource.map((m) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      text: m.text,
    }));

    if (isRetry) {
      setMessages((prev) => prev.filter((m) => !m.isError));
    } else {
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}-${Math.random()}`,
        sender: 'user',
        text: trimmed,
      };
      setMessages((prev) => [...prev.filter((m) => !m.isError), userMsg]);
      setInputValue('');
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history,
          locale,
        }),
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => ({}))) as Partial<
        AiChatResponsePayload & { error?: string; code?: string }
      >;

      if (!response.ok || !data.reply) {
        let errorText = t.bot.errorGeneric;
        if (data.code === 'MISSING_API_KEY' || data.code === 'AUTH_ERROR') {
          errorText = t.bot.errorKey;
        } else if (response.status === 429 || data.code === 'RESOURCE_EXHAUSTED') {
          errorText = t.bot.errorQuota;
        }

        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            sender: 'bot',
            text: errorText,
            isError: true,
            retryQuery: trimmed,
          },
        ]);
        return;
      }

      const botMsg: ChatMessage = {
        id: `b-${Date.now()}-${Math.random()}`,
        sender: 'bot',
        text: data.reply,
        recommendedProductId: data.recommendedProductId,
        recommendedPackSize: data.recommendedPackSize,
        suggestedPacks: data.suggestedPacks,
        quickReplies: data.quickReplies,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'bot',
          text: t.bot.errorGeneric,
          isError: true,
          retryQuery: trimmed,
        },
      ]);
    } finally {
      if (abortRef.current === controller) {
        setIsLoading(false);
      }
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuery(inputValue);
  };

  const latestQuickReplies =
    [...messages]
      .reverse()
      .find((m) => m.sender === 'bot' && !m.isError && m.quickReplies?.length)
      ?.quickReplies ?? [];

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {isOpen ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={t.bot.dialogAria}
          className="w-[calc(100vw-2rem)] sm:w-96 max-h-[78vh] bg-white border border-[#D4D4CF] rounded-xl shadow-2xl flex flex-col overflow-hidden"
        >
          <div className="px-4 py-3.5 bg-[#181A1F] text-white flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-sm font-bold leading-tight flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#D9531E] shrink-0" aria-hidden="true" />
                <span className="truncate">{t.bot.headerTitle}</span>
              </div>
              <a
                href={CONTACT_INFO.phoneHref}
                className="text-xs font-mono text-[#D4D4CF] hover:text-white"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleResetChat}
                  aria-label={t.bot.clearChatAria}
                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.bot.closeAria}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F7F7F5]"
          >
            {messages.map((msg) => {
              const baseProduct = msg.recommendedProductId
                ? PRODUCTS.find((p) => p.id === msg.recommendedProductId)
                : undefined;
              const recommended = baseProduct
                ? getLocalizedProduct(baseProduct, locale)
                : undefined;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] px-3.5 py-2.5 rounded-xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'bg-[#181A1F] text-white'
                        : msg.isError
                        ? 'bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]'
                        : 'bg-white text-[#181A1F] border border-[#E2E2DE]'
                    }`}
                  >
                    {msg.text}
                    {msg.isError && msg.retryQuery && (
                      <div className="mt-2">
                        <button
                          type="button"
                          onClick={() => void sendQuery(msg.retryQuery!, true)}
                          className="px-2.5 py-1 text-xs font-semibold text-white bg-[#D9531E] hover:bg-[#B84315] rounded-md cursor-pointer"
                        >
                          {t.bot.retryButton}
                        </button>
                      </div>
                    )}
                  </div>

                  {recommended && (
                    <div className="mt-2 w-[88%] bg-white border border-[#D4D4CF] rounded-xl p-3 space-y-2.5">
                      <div className="text-xs font-bold text-[#181A1F]">
                        {recommended.shortTitle}
                      </div>
                      <div className="text-xs text-[#5C6068] tabular-nums">
                        {t.bot.packInfo(
                          msg.recommendedPackSize ?? 100,
                          formatSom(
                            (
                              recommended.packs.find(
                                (p) => p.size === (msg.recommendedPackSize ?? 100)
                              ) ?? recommended.packs[0]
                            ).priceSom,
                            locale
                          )
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onAddToCart(
                              recommended,
                              msg.recommendedPackSize ?? 100,
                              msg.suggestedPacks ?? 1
                            )
                          }
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-[#D9531E] hover:bg-[#B84315] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {t.bot.addToCartButton(msg.suggestedPacks ?? 1)}
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(recommended)}
                          className="px-3 py-1.5 text-xs font-medium text-[#181A1F] bg-[#F7F7F5] hover:bg-[#ECECE9] border border-[#D4D4CF] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {t.bot.specsButton}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E2DE] text-xs text-[#5C6068]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D9531E]" aria-hidden="true" />
                  <span>{t.bot.thinkingLabel}</span>
                </div>
              </div>
            )}

            {!isLoading && latestQuickReplies.length > 0 && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {latestQuickReplies.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => void sendQuery(option)}
                    className="px-2.5 py-1.5 text-xs font-medium text-[#181A1F] bg-white hover:bg-[#ECECE9] border border-[#D4D4CF] rounded-md transition-colors cursor-pointer text-left"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#E2E2DE] flex items-center gap-2"
          >
            <label htmlFor="bot-chat-input" className="sr-only">
              {t.bot.inputLabel}
            </label>
            <input
              id="bot-chat-input"
              type="text"
              value={inputValue}
              disabled={isLoading}
              maxLength={1000}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t.bot.inputPlaceholder}
              className="flex-1 px-3 py-2 text-xs sm:text-sm bg-[#F7F7F5] border border-[#D4D4CF] rounded-lg text-[#181A1F] placeholder:text-[#787D87] focus:outline-2 focus:outline-[#D9531E] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              aria-label={t.bot.sendAria}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#D9531E] hover:bg-[#B84315] disabled:opacity-50 text-white transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={t.bot.openAria}
          className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#181A1F] hover:bg-[#2B2F38] border border-white/15 rounded-xl shadow-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9531E]"
        >
          <Sparkles className="w-4 h-4 text-[#D9531E]" aria-hidden="true" />
          <span className="whitespace-nowrap">{t.bot.launcherLabel}</span>
        </button>
      )}
    </div>
  );
}
