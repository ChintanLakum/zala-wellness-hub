import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addCertificate } from "../api/certificates.api";
import { successToast, errorToast } from "../utils/toast";

const AddCertificate = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    image: null as File | null,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setForm({ ...form, image: e.target.files[0] });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.title || !form.image) {
      errorToast("Title and image required");
      return;
    }

    const data = new FormData();
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("priority", form.priority);
    data.append("image", form.image);

    try {
      setLoading(true);
      await addCertificate(data);

      successToast("Certificate added successfully");
      navigate("/gallery");

    } catch (err) {
      errorToast("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-semibold text-center">
          Add Certificate
        </h2>

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg"
        />

        <select
          name="priority"
          value={form.priority}
          onChange={handleChange}
          className="w-full border px-3 py-2 rounded-lg"
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <input type="file" accept="image/*" onChange={handleFile} />

        <button
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2 rounded-lg"
        >
          {loading ? "Uploading..." : "Upload Certificate"}
        </button>
      </form>
    </div>
  );
};

export default AddCertificate;
