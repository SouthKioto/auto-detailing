import { Fragment, useState } from "react";
import { Modal } from "@/components/Modal";
import { CAR_LABELS, pricingArr } from "@/interfaces/pricingItem";
import type { CarSize, PricingItem } from "@/interfaces/pricingItem";

const PHONE = "+48730265338";
const COLS = 2; // kafelki zawsze w 2 kolumnach – panel wstawiamy pod wierszem klikniętego kafelka
const SIZES = Object.keys(CAR_LABELS) as CarSize[];

const ServicePanel = ({
  item,
  onClose,
  onOpenPricing,
}: {
  item: PricingItem;
  onClose: () => void;
  onOpenPricing: () => void;
}) => (
  <div
    id="usluga-szczegoly"
    role="region"
    aria-live="polite"
    aria-label={item.title}
    className="col-span-full flex flex-col gap-3.5 rounded-xl border border-primary-400 bg-[linear-gradient(135deg,rgba(8,145,178,0.18),rgba(8,51,68,0.25))] p-4.5"
  >
    <div className="flex items-center gap-3">
      <span className="grid size-11 shrink-0 place-items-center rounded-[10px] bg-primary-600/20">
        <img src={item.icon} alt="" className="size-7.5 object-contain" />
      </span>
      <h4 className="m-0 min-w-0 flex-1 text-[17px] font-bold">{item.title}</h4>
      <button
        type="button"
        onClick={onClose}
        aria-label="Zamknij opis"
        className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-[#A9B4C0] transition-colors hover:bg-white/10 hover:text-white"
      >
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>

    <p className="m-0 text-[15px] leading-relaxed text-[#C9D3DC]">
      {item.desc}
    </p>

    {typeof item.price === "number" ? (
      <p className="m-0">
        <span className="text-sm text-[#8FA0AF]">od </span>
        <span className="text-3xl font-extrabold tabular-nums text-primary-300">
          {item.price}
        </span>
        <span className="text-base text-[#A9B4C0]"> zł</span>
      </p>
    ) : (
      <div className="grid grid-cols-3 gap-2">
        {SIZES.filter(
          (size) => (item.price as Record<CarSize, number>)[size] !== undefined,
        ).map((size) => (
          <div
            key={size}
            className="rounded-lg bg-white/5 px-1 py-2 text-center ring-1 ring-white/12"
          >
            <p className="m-0 text-xs text-[#A9B4C0]">{CAR_LABELS[size]}</p>
            <p className="m-0 mt-0.5 text-base font-extrabold tabular-nums text-primary-300">
              od {(item.price as Record<CarSize, number>)[size]} zł
            </p>
          </div>
        ))}
      </div>
    )}

    <div className="flex flex-wrap items-center gap-x-4.5 gap-y-2 pl-1.5">
      <div className="-skew-x-12 rounded-md bg-[linear-gradient(90deg,#22D3EE,#0891B2)] shadow-[0_6px_22px_rgba(34,211,238,.22)]">
        <a
          href={`tel:${PHONE}`}
          className="flex min-h-12 items-center justify-center px-5.5 text-[15px] font-extrabold tracking-wide text-[#04212A] no-underline hover:brightness-110"
        >
          <span className="inline-flex skew-x-12">Umów się</span>
        </a>
      </div>
      <button
        type="button"
        onClick={onOpenPricing}
        className="min-h-11 cursor-pointer border-0 bg-transparent p-0 text-[15px] font-semibold text-primary-400 hover:text-primary-300"
      >
        Cały cennik →
      </button>
    </div>
  </div>
);

export const ServicesElement = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const [pricingOpen, setPricingOpen] = useState(false);

  const selectedItem = selected === null ? undefined : pricingArr[selected];
  // indeks ostatniego kafelka w wierszu, w którym jest zaznaczony kafelek
  const rowEnd =
    selected === null
      ? -1
      : Math.min(
          Math.floor(selected / COLS) * COLS + COLS - 1,
          pricingArr.length - 1,
        );

  return (
    <aside
      aria-labelledby="h-uslugi"
      className="flex min-w-0 flex-col gap-3.5 rounded-[14px] border border-primary-600/30 bg-[rgba(10,16,22,0.7)] p-4 text-[#E2E8EE] sm:p-5.5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 id="h-uslugi" className="m-0 text-lg font-bold">
          Nasze usługi:
        </h3>
        <span className="text-[13px] text-[#8FA0AF]">
          kliknij, aby zobaczyć opis i cenę
        </span>
      </div>

      <ul className="m-0 grid list-none grid-cols-2 gap-2.5 p-0">
        {pricingArr.map((item, index) => {
          const active = index === selected;
          return (
            <Fragment key={item.title}>
              <li className="min-w-0">
                <button
                  type="button"
                  onClick={() => setSelected(active ? null : index)}
                  aria-expanded={active}
                  aria-controls={active ? "usluga-szczegoly" : undefined}
                  className={`flex h-full min-h-16 w-full cursor-pointer flex-col items-start gap-2.5 rounded-[10px] border bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0))] p-3 text-left text-sm font-medium text-[#E2E8EE] transition-[border-color,transform,background-color] duration-200 hover:-translate-y-0.5 hover:border-primary-400 sm:flex-row sm:items-center sm:gap-3.5 sm:text-[15px] ${
                    active
                      ? "border-primary-400 bg-primary-400/12"
                      : "border-primary-600/35"
                  }`}
                >
                  <span className="grid size-9.5 shrink-0 place-items-center rounded-lg bg-primary-600/15">
                    <img
                      src={item.icon}
                      alt=""
                      className="size-6.5 object-contain"
                    />
                  </span>
                  <span className="min-w-0 break-words">{item.title}</span>
                </button>
              </li>

              {index === rowEnd && selectedItem && (
                <li className="col-span-full">
                  <ServicePanel
                    item={selectedItem}
                    onClose={() => setSelected(null)}
                    onOpenPricing={() => setPricingOpen(true)}
                  />
                </li>
              )}
            </Fragment>
          );
        })}
      </ul>

      <div className="mt-1.5 -skew-x-12 rounded-md bg-gradient-primary p-0.5">
        <button
          type="button"
          onClick={() => setPricingOpen(true)}
          className="flex min-h-11 w-full cursor-pointer items-center justify-center rounded-[5px] border-0 bg-navy px-5.5 font-semibold text-primary-500 [text-shadow:0_1.2px_1.2px_rgba(0,0,0,.8)] transition-colors hover:bg-[#16293B] hover:text-primary-300"
        >
          <span className="skew-x-12">Zobacz pełny cennik</span>
        </button>
      </div>

      <Modal
        isOpen={pricingOpen}
        onClose={() => setPricingOpen(false)}
        title="Cennik"
      />
    </aside>
  );
};
