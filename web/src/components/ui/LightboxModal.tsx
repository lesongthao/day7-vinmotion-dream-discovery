import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImageItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  meta: string;
}

interface LightboxModalProps {
  items: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const canNavigate = items.length > 1;

  useEffect(() => {
    if (activeIndex === null || items.length === 0) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (!canNavigate) return;
      if (event.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
      if (event.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, canNavigate, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="neo-box relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden bg-white"
      >
        <div className="flex items-center justify-between gap-3 border-b-2 border-black bg-[#eef4ff] px-4 py-3">
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-700">{current.meta}</p>
            <h3 className="truncate text-base font-extrabold text-black sm:text-lg">
              {current.title}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="neo-tag bg-white text-black">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng ảnh phóng to"
              className="neo-btn bg-[#ff4d50] px-2.5 py-1.5 text-white"
            >
              <X className="h-4 w-4" />
              <span className="hidden sm:inline">Đóng</span>
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-[#0b1220] p-3">
          <img
            src={current.src}
            alt={current.title}
            className="max-h-[65vh] w-auto max-w-full border-2 border-black object-contain"
          />
        </div>

        <div className="flex flex-col gap-3 border-t-2 border-black bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-slate-800">{current.caption}</p>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              disabled={!canNavigate}
              onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
              className="neo-btn bg-white px-3 py-1.5 text-sm text-black"
            >
              <ChevronLeft className="h-4 w-4" />
              Trước
            </button>
            <button
              type="button"
              disabled={!canNavigate}
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              className="neo-btn bg-[#5294ff] px-3 py-1.5 text-sm text-black"
            >
              Tiếp
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
