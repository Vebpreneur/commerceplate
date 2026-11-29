import { BsCart3 } from "react-icons/bs";

export default function OpenCart({
  className,
  quantity,
}: {
  className?: string;
  quantity?: number;
}) {
  return (
    <div className="pawlira-cart-icon relative text-xl text-white hover:text-neutral-300 dark:border-darkmode-border dark:text-white">
      <BsCart3
        className={`dark:hover:text-darkmode-primary ${className}`}
      />

      {quantity ? (
        <span className="pawlira-cart-count" aria-hidden="true">
          {quantity > 99 ? "99+" : quantity}
        </span>
      ) : null}
    </div>
  );
}
