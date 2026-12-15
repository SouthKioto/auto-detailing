import fotelIco from "../img/icons/fotel.svg";
import skoraIco from "../img/icons/skora.svg";
import fotel2Ico from "../img/icons/fotel2.svg";
import autoIco from "../img/icons/auto.svg";
import szlifierkaIco from "../img/icons/szlifierka.svg";
import woskiIco from "../img/icons/woski.svg";
import powlokiIco from "../img/icons/powloki.svg";
import lampaIco from "../img/icons/lampa.svg";
import odkurzaczIco from "../img/icons/odkurzacz.svg";

export type CarSize = "small" | "medium" | "large";
export type PricePerCar = Partial<Record<CarSize, number>>;

export interface PricingItem {
  icon: string;
  title: string;
  /** Krótki opis pokazywany po kliknięciu kafelka w „Nasze usługi” */
  desc: string;
  price: number | PricePerCar;
}

export const CAR_LABELS: Record<CarSize, string> = {
  small: "Małe",
  medium: "Średnie",
  large: "Duże",
};

export const pricingArr: PricingItem[] = [
  {
    icon: fotelIco,
    title: "Detailing wnętrza",
    desc: "Dokładne czyszczenie wszystkich elementów kabiny, dzięki czemu wnętrze odzyskuje świeżość i zadbany wygląd.",
    price: 350,
  },
  {
    icon: skoraIco,
    title: "Czyszczenie oraz impregnacja skór",
    desc: "Pomaga utrzymać skórzaną tapicerkę w dobrej kondycji i chroni ją przed codziennym użytkowaniem.",
    price: 200,
  },
  {
    icon: fotel2Ico,
    title: "Pranie tapicerki materiałowej",
    desc: "Profesjonalne pranie tapicerki materiałowej – usuwamy zabrudzenia i odświeżamy wnętrze samochodu.",
    price: 150,
  },
  {
    icon: autoIco,
    title: "Detailing zewnętrzny",
    desc: "Kompleksowa pielęgnacja karoserii.",
    price: 400,
  },
  {
    icon: szlifierkaIco,
    title: "Korekta lakieru",
    desc: "Poprawia wygląd lakieru, redukuje widoczne zarysowania i przywraca mu połysk. Cena zależy od wielkości auta.",
    price: { small: 700, medium: 900, large: 1100 },
  },
  {
    icon: woskiIco,
    title: "Woski",
    desc: "Woskowanie daje dodatkową ochronę lakieru i efekt wizualny.",
    price: 250,
  },
  {
    icon: powlokiIco,
    title: "Powłoki ceramiczne",
    desc: "Aplikacja powłok ceramicznych dla dodatkowej ochrony i efektu wizualnego.",
    price: 700,
  },
  {
    icon: lampaIco,
    title: "Polerowanie lamp",
    desc: "Poprawiamy wygląd lamp i przywracamy im przejrzystość.",
    price: 150,
  },
  {
    icon: odkurzaczIco,
    title: "Odkurzanie wnętrza",
    desc: "Dokładne odkurzanie całego wnętrza samochodu.",
    price: 120,
  },
];
