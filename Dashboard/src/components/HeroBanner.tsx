import heroImg from "../../../assets/hero.jpg";

export function HeroBanner() {
  return (
    <section className="hero-banner" aria-label="Bannière Ville de LudoVille">
      <img
        src={heroImg}
        alt="Rue arborée de la ville"
        className="hero-banner__img"
      />
    </section>
  );
}
