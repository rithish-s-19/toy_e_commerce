import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toySchema from "../lib/toySchema";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Products({ toys, onAddToy, onUpdateToy }) {
  const [editingToy, setEditingToy] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(toySchema),
    defaultValues: { name: "", emoji: "🧸" }
  });

  function handleEditClick(toy) {
    setEditingToy(toy);
    reset({ name: toy.name, emoji: toy.emoji });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCancelEdit() {
    setEditingToy(null);
    reset({ name: "", emoji: "🧸" });
  }

  function submitToy(values) {
    if (editingToy) {
      onUpdateToy(editingToy.id, values);
      setEditingToy(null);
    } else {
      onAddToy(values);
    }
    reset({ name: "", emoji: "🧸" });
  }

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        <div className="dashboard-content">
          <div className="page-heading">
            <h1>Products</h1>
            <p>Add new toys or edit existing ones in your catalog.</p>
          </div>

          <section className="dashboard-card">
            <div className="card-heading">
              <h3>{editingToy ? "✏️ Edit Toy" : "➕ Add a Toy"}</h3>
              {editingToy && (
                <span className="editing-badge">Editing Mode</span>
              )}
            </div>

            <form
              className="product-form"
              onSubmit={handleSubmit(submitToy)}
              noValidate
            >
              <div className="product-form-field">
                <label htmlFor="toy-name">Toy name</label>
                <input
                  id="toy-name"
                  {...register("name")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "toy-name-error" : undefined}
                  placeholder="e.g. Wooden Train"
                />
                {errors.name && (
                  <p className="product-form-error" id="toy-name-error">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="product-form-field">
                <label htmlFor="toy-emoji">Toy emoji</label>
                <input
                  id="toy-emoji"
                  {...register("emoji")}
                  aria-invalid={Boolean(errors.emoji)}
                  aria-describedby={
                    errors.emoji ? "toy-emoji-error" : undefined
                  }
                  placeholder="🧸"
                />
                {errors.emoji && (
                  <p className="product-form-error" id="toy-emoji-error">
                    {errors.emoji.message}
                  </p>
                )}
              </div>

              <div className="form-buttons-group">
                <button className="product-submit-button" type="submit">
                  {editingToy ? "Update toy" : "Add toy"}
                </button>
                {editingToy && (
                  <button
                    type="button"
                    className="product-cancel-button"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="dashboard-card">
            <div className="card-heading">
              <h3>Toy inventory</h3>
              <span>{toys.length} toys</span>
            </div>
            {toys.map((toy) => (
              <div
                className={`toy-item ${
                  editingToy?.id === toy.id ? "toy-item-editing" : ""
                }`}
                key={toy.id}
              >
                <div className="toy-image">{toy.emoji}</div>
                <div className="toy-info">
                  <h4>{toy.name}</h4>
                  <p>{toy.sold}</p>
                </div>
                <div className="toy-actions">
                  <button
                    type="button"
                    className="toy-edit-btn"
                    onClick={() => handleEditClick(toy)}
                  >
                    ✏️ Edit
                  </button>
                </div>
              </div>
            ))}
          </section>
        </div>
        <Footer />
      </main>
    </div>
  );
}

export default Products;
