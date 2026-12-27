"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { Icon } from "@/components/ui/Icon";
import {
  orderMessage,
  whatsappUrl,
  type OrderModalVariant,
} from "@/lib/whatsapp";

export type { OrderModalVariant };

interface OrderModalContextValue {
  openOrder: (
    service: string,
    price?: string,
    variant?: OrderModalVariant,
  ) => void;
}

const OrderModalContext = createContext<OrderModalContextValue | null>(null);

export function useOrderModal(): OrderModalContextValue {
  const context = useContext(OrderModalContext);
  if (!context) {
    throw new Error("useOrderModal harus dipakai di dalam OrderModalProvider");
  }
  return context;
}

interface OrderRequest {
  id: number;
  service: string;
  price: string;
  variant: OrderModalVariant;
}

let requestCounter = 0;

export function OrderModalProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<OrderRequest | null>(null);

  const openOrder = useCallback(
    (service: string, price = "Konsultasi", variant: OrderModalVariant = "home") => {
      requestCounter += 1;
      setRequest({ id: requestCounter, service, price, variant });
    },
    [],
  );

  const closeOrder = useCallback(() => setRequest(null), []);
  const value = useMemo(() => ({ openOrder }), [openOrder]);

  return (
    <OrderModalContext.Provider value={value}>
      {children}
      {request ? (
        <OrderModal key={request.id} request={request} onClose={closeOrder} />
      ) : null}
    </OrderModalContext.Provider>
  );
}

function OrderModal({
  request,
  onClose,
}: {
  request: OrderRequest;
  onClose: () => void;
}) {
  const { service, price, variant } = request;
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const message = orderMessage(variant, service, price, name, note);
  const waLink = whatsappUrl(message);

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      toast.success("Pesan berhasil disalin.");
    } catch {
      toast.error("Pesan gagal disalin. Salin manual dari pratinjau.");
    }
  };

  const closeButton = (
    <button
      type="button"
      onClick={onClose}
      aria-label="Tutup modal"
      className="w-9 h-9 shrink-0 rounded-sm border-2 border-ink bg-surface hover:bg-accent flex items-center justify-center"
    >
      <Icon name="close" className="text-title-md" />
    </button>
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-lg max-h-[calc(100vh-2rem)] overflow-y-auto rounded-lg border-2 border-ink bg-surface p-6 shadow-[6px_6px_0px_#000000] flex flex-col gap-4 outline-none"
      >
        {variant === "category" ? (
          <div className="flex items-start justify-between gap-3 border-b border-ink/20 pb-3">
            <div>
              <span className="font-label text-label-sm text-primary">
                PESAN LAYANAN
              </span>
              <h3
                id="wa-modal-title"
                className="font-headline text-headline-md text-on-surface mt-0.5"
              >
                {service} ({price})
              </h3>
            </div>
            {closeButton}
          </div>
        ) : (
          <div className="flex items-start justify-between gap-3 border-b border-ink/20 pb-3">
            <div>
              <span className="font-label text-label-sm text-primary">
                ALUR PEMESANAN WHATSAPP
              </span>
              <h3
                id="wa-modal-title"
                className="font-headline text-headline-md text-on-surface mt-0.5"
              >
                Pesan Layanan AYSIE
              </h3>
            </div>
            {closeButton}
          </div>
        )}

        {variant === "category" ? (
          <pre className="whitespace-pre-wrap rounded-sm border border-ink/30 bg-surface-subtle p-3 font-body text-body-sm text-on-surface">
            {message}
          </pre>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="rounded-sm border border-ink bg-primary-soft p-3">
              <p className="font-label text-label-sm text-on-primary-soft">
                Layanan dipilih: <strong>{service}</strong> (<span>{price}</span>)
              </p>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-body text-body-sm text-on-surface">
                Nama kamu (opsional)
              </span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Contoh: Raka"
                className="rounded-sm border-2 border-ink bg-surface px-3 py-2 font-body text-body-md focus:border-primary focus:ring-0"
              />
            </label>
            {variant === "home" && (
              <label className="flex flex-col gap-1">
                <span className="font-body text-body-sm text-on-surface">
                  Catatan singkat kebutuhan
                </span>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Contoh: Butuh selesai hari Jumat untuk 15 slide."
                  className="rounded-sm border-2 border-ink bg-surface px-3 py-2 font-body text-body-md focus:border-primary focus:ring-0"
                />
              </label>
            )}
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-muted">
                Pratinjau pesan otomatis:
              </span>
              <pre className="whitespace-pre-wrap rounded-sm border border-ink/30 bg-surface-subtle p-3 font-body text-body-sm text-on-surface">
                {message}
              </pre>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          {variant === "home" && (
            <button
              type="button"
              onClick={copyMessage}
              className="px-4 py-2.5 rounded border-2 border-ink bg-surface text-on-surface font-body text-label-lg hover:bg-surface-subtle"
            >
              Salin Pesan
            </button>
          )}
          {variant === "list" && (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded border-2 border-ink bg-surface text-on-surface font-body text-label-lg"
            >
              Batal
            </button>
          )}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded border-2 border-ink bg-primary text-on-primary font-body text-label-lg shadow-[3px_3px_0px_#000000]"
          >
            <span>Lanjut ke WhatsApp</span>
            {variant !== "category" && (
              <Icon name="open_in_new" className="text-title-md" />
            )}
          </a>
        </div>
      </div>
    </div>
  );
}
