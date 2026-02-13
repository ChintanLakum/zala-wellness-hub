import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCertificateById, updateCertificate } from "../api/certificates.api";
import { toast } from "react-hot-toast";
import { ArrowLeft } from "lucide-react";

interface CertificateForm {
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  image: File | null;
  preview: string;
}

const EditCertificate = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<CertificateForm>({
    title: "",
    description: "",
    priority: "medium",
    image: null,
    preview: "",
  });

  /* ================= FETCH DATA ================= */

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getCertificateById(id!);
        const data = res.data.data;

        setForm({
          title: data.title,
          description: data.description || "",
          priority: data.priority || "medium",
          image: null,
          preview: data.image,
        });
      } catch {
        toast.error("Failed to load certificate");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, navigate]);

  /* ================= HANDLE CHANGE ================= */

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;

    const file = e.target.files[0];
    setForm({
      ...form,
      image: file,
      preview: URL.createObjectURL(file),
    });
  };

  /* ================= SUBMIT ================= */

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("priority", form.priority);
    if (form.image) formData.append("image", form.image);

    try {
      setSaving(true);
      await updateCertificate(id!, formData);

      toast.success("Certificate updated successfully 🎉");

      setTimeout(() => navigate("/#gallery"), 1200);
    } catch {
      toast.error("Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return <p className="text-center py-32 text-lg">Loading certificate...</p>;

  /* ================= UI ================= */

  return (
    <div className="min-h-screen bg-secondary/30 py-16 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-10">

        {/* HEADER */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <ArrowLeft />
          </button>

          <h1 className="text-2xl md:text-3xl font-bold">
            Edit Certificate
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* TITLE */}
          <div>
            <label className="font-medium">Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="font-medium">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          {/* PRIORITY */}
          <div>
            <label className="font-medium">Priority</label>
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="w-full mt-2 border rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              <option value="high">High (Top)</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          {/* IMAGE */}
          <div>
            <label className="font-medium">Replace Image (optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="mt-2"
            />

            {form.preview && (
              <img
                src={form.preview}
                className="mt-4 rounded-xl shadow-md max-h-64 object-contain"
              />
            )}
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold text-lg transition"
          >
            {saving ? "Updating..." : "Update Certificate"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default EditCertificate;
