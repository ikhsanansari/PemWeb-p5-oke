// 1. Definisikan tipe data untuk struktur Props menggunakan TypeScript interface
interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
}

// 2. Menerima props sebagai parameter fungsi dengan implementasi destructuring objek
function ProjectCard({ title, description, image }: ProjectCardProps) {
  return (
    <div className="project-card">
      {/* Tambahkan loading="lazy" untuk optimasi pemuatan gambar CDN */}
      <img src={image} alt={title} className="project-card-image" loading="lazy" />
      <div className="project-card-content">
        <h3 className="project-card-title">{title}</h3>
        <p className="project-card-description">{description}</p>
        <button className="project-card-button">View Details</button>
      </div>
    </div>
  );
}

export default ProjectCard;