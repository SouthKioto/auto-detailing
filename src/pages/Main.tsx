import { AboutUs } from "@/components/AboutUs";
import { Map } from "@/components/Map";
import { Slider } from "@/components/Slider";
import { TitleBar } from "@/components/TitleBar";
import type { imagesProps } from "@/interfaces/imagesProps";

import bmw1 from "../img/photos/bmw1.webp";
import bmw2 from "../img/photos/bmw2.webp";
import bmw3 from "../img/photos/bmw3.webp";
import volkswagen1 from "../img/photos/volkswagen1.webp";
import volkswagen2 from "../img/photos/volkswagen2.webp";
import volkswagen3 from "../img/photos/volkswagen3.webp";
import seat from "../img/photos/seat.webp";
import { ServicesElement } from "@/components/ServicesElement";

const images: imagesProps[] = [
  { imageName: "BMW serii 1 po detailingu", imagePath: bmw1 },
  { imageName: "BMW serii 1 – przód po detailingu", imagePath: bmw2 },
  { imageName: "BMW serii 1 – tył po detailingu", imagePath: bmw3 },
  { imageName: "Volkswagen Golf II po detailingu", imagePath: volkswagen1 },
  {
    imageName: "Volkswagen Golf II – przód po detailingu",
    imagePath: volkswagen2,
  },
  { imageName: "Volkswagen Golf IV po detailingu", imagePath: volkswagen3 },
  { imageName: "Seat Leon po detailingu", imagePath: seat },
];

export const Main = () => {
  return (
    <>
      <div className="w-full overflow-x-clip">
        <Slider images={images} />

        <TitleBar title="O nas" marginTop="mt-10" />

        <div className="mx-auto mt-9 grid max-w-[1180px] grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(360px,420px)]">
          <AboutUs />
          <ServicesElement />
        </div>

        <section id="dojazd" className="scroll-mt-24">
          <TitleBar title="Nasza lokalizacja" marginTop="mt-18" />
          <Map />
        </section>
      </div>
    </>
  );
};
