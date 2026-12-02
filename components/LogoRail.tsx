import { clients } from "@/lib/site";

export function LogoRail() {
  const row = [...clients, ...clients];
  return (
    <div className="rail" aria-label="Clients">
      <div className="rail-track">
        {row.map((client, index) => (
          <div className="logo-tile" key={`${client.src}-${index}`}>
            <img src={client.src} alt={index < clients.length ? client.alt : ""} />
          </div>
        ))}
      </div>
    </div>
  );
}
