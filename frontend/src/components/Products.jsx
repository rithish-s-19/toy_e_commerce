import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toySchema from "../lib/toySchema";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Products({
  toys,
  isLoading,
  loadError,
  onAddToy,
  onUpdateToy,
  onDeleteToy
}) {
  const [editingToy, setEditingToy] = useState(null);
  const [mutationError, setMutationError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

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

  async function submitToy(values) {
    setMutationError("");
    setIsSaving(true);
    try {
      if (editingToy) {
        await onUpdateToy(editingToy.id, values);
        setEditingToy(null);
      } else {
        await onAddToy(values);
      }
      reset({ name: "", emoji: "🧸" });
    } catch (error) {
      setMutationError(
        error.response?.data?.message ||
          error.friendlyMessage ||
          "Unable to save this toy. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(toy) {
    if (!window.confirm(`Delete "${toy.name}" from the catalog?`)) {
      return;
    }
    setMutationError("");
    try {
      await onDeleteToy(toy.id);
    } catch (error) {
      setMutationError(
        error.response?.data?.message ||
          error.friendlyMessage ||
          "Unable to delete this toy. Please try again."
      );
    }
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

            {mutationError && (
              <p className="product-form-error" role="alert">
                {mutationError}
              </p>
            )}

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
                <button
                  className="product-submit-button"
                  type="submit"
                  disabled={isSaving}
                >
                  {isSaving
                    ? "Saving..."
                    : editingToy
                      ? "Update toy"
                      : "Add toy"}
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
            {loadError && (
              <p className="product-form-error" role="alert">
                Unable to load the MongoDB catalog: {loadError}
              </p>
            )}
            {isLoading ? (
              <p>Loading toys...</p>
            ) : toys.length === 0 && !loadError ? (
              <p>No toys in the catalog yet. Add one above to get started.</p>
            ) : (
              toys.map((toy) => (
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
                    <button
                      type="button"
                      className="toy-delete-btn"
                      onClick={() => handleDelete(toy)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>
        </div>
        <Footer />
      </main>
    </div>
  );
}

export default Products;
