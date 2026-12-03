import Image from "next/image";
import { clients } from "@/lib/site";

export function LogoRail() {
  const row = [...clients, ...clients];
  return (
    <div className="rail" aria-label="Clients">
      <div className="rail-track">
        {row.map((client, index) => (
          <div className="logo-tile" key={`${client.src}-${index}`}>
            <Image
              src={client.src}
              alt={index < clients.length ? client.alt : ""}
              width={180}
              height={78}
              sizes="(max-width: 640px) 180px, 148px"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
