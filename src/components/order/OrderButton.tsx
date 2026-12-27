"use client";

import type { ReactNode } from "react";
import {
  useOrderModal,
  type OrderModalVariant,
} from "./OrderModalProvider";

interface OrderButtonProps {
  service: string;
  price?: string;
  variant?: OrderModalVariant;
  className?: string;
  children: ReactNode;
  /** Optional extra handler (e.g. close the mobile menu before opening the modal). */
  onClick?: () => void;
}

/** Button that opens the shared WhatsApp order modal with the given service. */
export function OrderButton({
  service,
  price = "Konsultasi",
  variant = "home",
  className,
  children,
  onClick,
}: OrderButtonProps) {
  const { openOrder } = useOrderModal();
  return (
    <button
      type="button"
      onClick={() => {
        onClick?.();
        openOrder(service, price, variant);
      }}
      className={className}
    >
      {children}
    </button>
  );
}
