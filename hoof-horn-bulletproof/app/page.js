
async function getRams() {
  try {
    const base =
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000";

    const res = await fetch(base + "/api/rams", {
      cache: "no-store",
    });

    return res.json();
  } catch {
    return [];
  }
}

export default async function Home() {
  const rams = await getRams();

  return (
    <main>
      <section className="hero">
        <h1>Hoof & Horn Collective</h1>
        <p>Premium Rams for Eid</p>
      </section>

      <section className="grid">
        {rams.map(r => (
          <div key={r._id} className="card">
            <img src={r.image} />
            <h2>{r.name}</h2>
            <p>{r.price}</p>
            <a href={`https://wa.me/2340000000000?text=Reserve ${r.name}`} className="btn" target="_blank">
              Reserve Now
            </a>
          </div>
        ))}
      </section>
    </main>
  );
}
