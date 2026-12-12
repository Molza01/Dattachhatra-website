import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import manifest from "../../../public/frames/hero/manifest.json";
import { HeroMotion } from "@/components/interactive/hero-motion";
import { project } from "@/data/project";

export function CinematicHero() {
  const poster = (
    <picture>
      <source media="(max-width: 767px)" srcSet={manifest.mobilePoster.src} />
      <Image
        alt="Architectural rendering of Dattachhatra Commercial Tower at dusk"
        className="hero-poster"
        fetchPriority="high"
        fill
        loading="eager"
        src={manifest.poster.src}
        unoptimized
      />
    </picture>
  );

  return (
    <HeroMotion frames={manifest.desktop} poster={poster}>
      <div className="hero-inner">
        <div className="hero-editorial">
          <p className="hero-kicker">{project.name}</p>
          <div className="hero-headlines">
            <h1 className="hero-headline hero-headline-opening" id="hero-title">
              <span>Rooted in Heritage.</span>
              <em>Rising with Ambition.</em>
            </h1>
            <p className="hero-headline hero-headline-approach">
              <span>A new perspective on</span>
              <em>commercial excellence.</em>
            </p>
            <p className="hero-headline hero-headline-office">
              <span>Spaces designed for</span>
              <em>the future of business.</em>
            </p>
          </div>
          <p className="hero-location">{project.city}, {project.region}</p>
          <Link className="hero-cta" href="/explore-tower">
            Explore the Tower <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.6} />
          </Link>
        </div>
        <div className="hero-utility">
          <a className="hero-scroll" href="#overview">
            <ArrowDown aria-hidden="true" size={16} strokeWidth={1.65} />
            <span className="hero-scroll-still">Discover the project</span>
            <span className="hero-scroll-film">Scroll to discover</span>
          </a>
          <div className="hero-meter" aria-hidden="true"><span /></div>
          <p className="hero-caption">
            <span className="hero-caption-exterior">Architectural visualisation</span>
            <span className="hero-caption-interior">Conceptual office interior</span>
          </p>
        </div>
        <p className="hero-loading">Loading the cinematic sequence</p>
      </div>
    </HeroMotion>
  );
}
