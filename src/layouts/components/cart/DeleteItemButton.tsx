"use client";

import { CartItem } from "@/lib/shopify/types";
import { removeItem } from "@/lib/utils/cartActions";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { FaXmark } from "react-icons/fa6";
import LoadingDots from "../loadings/LoadingDots";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      aria-label="Ta bort produkt"
      title="Ta bort produkt"
      aria-disabled={pending}
      disabled={pending}
      className={`ease flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 hover:border-[#a9210c] hover:bg-[#a9210c]/5 hover:text-[#a9210c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171615] transition-colors duration-200 ${pending ? "cursor-not-allowed px-0" : ""
        }`}
    >
      {pending ? (
        <LoadingDots className="bg-neutral-800" />
      ) : (
        <FaXmark className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}

export function DeleteItemButton({ item }: { item: CartItem }) {
  const [message, formAction] = useActionState(removeItem, null);
  const itemId = item.id;
  const actionWithVariant = formAction.bind(null, itemId);

  return (
    <form action={actionWithVariant}>
      <SubmitButton />
      <p aria-live="polite" className={message ? "text-xs text-black mt-1 max-w-[160px]" : "sr-only"} role="status">
        {message}
      </p>
    </form>
  );
}
