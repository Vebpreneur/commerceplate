import { LuX } from "react-icons/lu";

export default function CloseCart({ className }: { className?: string }) {
  return (
    <span className="inline-flex items-center justify-center text-[#171615]">
      <LuX size={20} strokeWidth={1.75} className={className || ""} />
    </span>
  );
}
