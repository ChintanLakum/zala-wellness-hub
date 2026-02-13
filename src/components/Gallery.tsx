import { useEffect, useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";
import { getCertificates, deleteCertificate } from "../api/certificates.api";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import { successToast, errorToast } from "../utils/toast";

interface Certificate {
  _id: string;
  title: string;
  image: string;
  description?: string;
  priority?: "high" | "medium" | "low";
}

const Gallery = () => {
  const navigate = useNavigate();
  const { admin } = useAuth();

  const [images, setImages] = useState<Certificate[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await getCertificates();
        setImages(res.data.data);
      } catch {
        errorToast("Failed to load certificates");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this certificate?")) return;

    try {
      await deleteCertificate(id);
      setImages((prev) => prev.filter((img) => img._id !== id));
      successToast("Certificate deleted");
    } catch {
      errorToast("Delete failed");
    }
  };

  return (
    <div id="gallery" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold">
            Photo <span className="text-gradient-gold">Gallery</span>
          </h2>

          {admin && (
            <button
              onClick={() => navigate("/admin/add-certificate")}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg shadow-md"
            >
              <Plus size={18} />
              Add
            </button>
          )}
        </div>

        {loading && (
          <p className="text-center text-muted-foreground">Loading images...</p>
        )}

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <div
              key={image._id}
              className="group relative overflow-hidden rounded-xl cursor-pointer aspect-[4/3]"
            >
              <img
                src={image.image}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onClick={() => setSelectedImage(image.image)}
              />

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition" />

              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-semibold">{image.title}</h3>
              </div>

              {admin && (
                <div
                  className="
        absolute top-3 right-3 flex gap-2
        opacity-100 md:opacity-0 md:group-hover:opacity-100
        transition duration-300 z-10
      "
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* EDIT */}
                  <button
                    onClick={() =>
                      navigate(`/admin/edit-certificate/${image._id}`)
                    }
                    className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full shadow-lg backdrop-blur-md"
                  >
                    ✏️
                  </button>

                  {/* DELETE */}
                  <button
                    onClick={() => handleDelete(image._id)}
                    className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-full shadow-lg"
                  >
                    🗑️
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* LIGHTBOX */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-5 right-5 text-white">
              <X size={32} />
            </button>

            <img
              src={selectedImage}
              className="max-w-full max-h-[90vh] rounded-lg"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
