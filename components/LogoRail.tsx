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
              width={130}
              height={58}
              sizes="130px"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
