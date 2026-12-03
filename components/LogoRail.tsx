import Image from "next/image";
import { clients } from "@/lib/site";

export function LogoRail() {
  const row = [...clients, ...clients];
  return (
    <div className="rail" role="region" aria-label="Clients" tabIndex={0}>
      <div className="rail-track">
        {row.map((client, index) => (
          <div
            className={`logo-tile${index >= clients.length ? " is-repeat" : ""}`}
            aria-hidden={index >= clients.length ? true : undefined}
            key={`${client.src}-${index}`}
          >
            <Image
              src={client.src}
              alt={index < clients.length ? client.alt : ""}
              width={280}
              height={120}
              sizes="(max-width: 640px) 280px, 168px"
              loading="eager"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
