import "../styles/program.css";
import ProgramCard from "../components/ProgramCard";

function Program() {
  const programs = [
    {
      title: "Bantuan Pendidikan",
      slug: "pendidikan",
      image:
        "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=80",
      description:
        "Membantu anak-anak kurang mampu mendapatkan akses pendidikan yang layak.",
    },
    {
      title: "Bantuan Medis",
      slug: "medis",
      image:
        "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80",
      description:
        "Mendukung biaya pengobatan dan perawatan kesehatan masyarakat.",
    },
    {
      title: "Bantuan Pangan",
      slug: "pangan",
      image:
        "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
      description:
        "Menyalurkan bantuan makanan bagi keluarga yang membutuhkan.",
    },
    {
      title: "Bencana Alam",
      slug: "bencana",
      image:
        "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80",
      description:
        "Membantu korban bencana alam dengan kebutuhan darurat dan pemulihan.",
    },
  ];

  return (
    <div className="page program-page">
      
      {/* HEADER */}
      <header className="program-header">
        <h1>Program Donasi</h1>
        <p>
          Pilih program donasi yang ingin Anda dukung dan bantu mereka
          yang membutuhkan.
        </p>
      </header>

      {/* LIST PROGRAM */}
      <section className="program-grid">
        {programs.map((item) => (
          <ProgramCard
            key={item.slug}
            title={item.title}
            slug={item.slug}
            image={item.image}
            description={item.description}
          />
        ))}
      </section>

    </div>
  );
}

export default Program;
