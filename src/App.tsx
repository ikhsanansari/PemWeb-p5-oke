import Navbar from './components/Navbar';
import ProjectCard from './components/ProjectCard';

// Struktur data dinamis berupa Array of Objects sebagai mock data
const projectData = [
  {
    id: 1,
    title: "Analisis Performa Berbasis Arsitektur Model Transformer IndoBART dan BART",
    description: "Evaluasi performa untuk peringkasan abstrak pada data teks ber-noise.",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 2,
    title: "Analisis Generalisasi Model YOLOv8",
    description: "Pengujian model berbasis dataset global terhadap kondisi jalan lokal di Kota Pekanbaru.",
    image: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: 3,
    title: "Klasifikasi Sayuran Menggunakan Transfer Learning MobileNetV2",
    description: "Implementasi metode Transfer Learning pada arsitektur MobileNetV2.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=500&q=80"
  }
];

function App() {
  return (
    <div className="app-container">
      {/* Memanggil Komponen Navbar */}
      <Navbar />
      
      <main className="main-content">
        <h2 className="section-title">Featured Projects</h2>
        
        {/* Container bertipe Grid Layout */}
        <div className="project-grid">
          {/* Implementasi List Rendering dinamis dengan .map() */}
          {projectData.map((project) => (
            <ProjectCard
              key={project.id} // Atribut unik 'key' wajib disematkan demi efisiensi rekonsiliasi DOM React
              title={project.title}
              description={project.description}
              image={project.image}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;