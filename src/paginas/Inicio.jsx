import { BannerPrincipal } from "../components/inicio/BannerPrincipal";
import { SeccionTemporada } from "../components/inicio/SeccionTemporada";
import { SeccionPersonalizados } from "../components/inicio/SeccionPersonalizados";

export function Inicio() {
  return (
    <div className="bg-[#FAF9F6] flex flex-col">
      <BannerPrincipal />
      <SeccionTemporada />
      <SeccionPersonalizados />
    </div>
  );
}