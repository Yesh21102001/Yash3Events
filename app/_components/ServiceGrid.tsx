import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./Icons";
import { services } from "../_lib/content";
import { serviceHref } from "../_lib/servicePages";
import { stagger } from "../_lib/site";

/** Grid of service cards. Pass `limit` to show only the first N services. */
export default function ServiceGrid({ limit }: { limit?: number }) {
  const shown = limit ? services.slice(0, limit) : services;

  return (
    <div className="service-grid">
      {shown.map((service, index) => (
        <Link
          className="service-card"
          href={serviceHref(service.name)}
          key={service.name}
          data-reveal="image"
          // Stagger by column so cards further down the list don't wait longer.
          style={stagger(index % 3)}
        >
          <Image
            className={`service-bg ${service.image}`}
            src={`/images/${service.image.startsWith("svc-") ? service.image.replace("svc-", "service-") : service.image}.webp`}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 420px"
          />
          <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
          <div className="service-copy">
            <h3>{service.name}</h3>
            <p>{service.detail}</p>
            <span className="service-link">LEARN MORE <ArrowRight /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}
