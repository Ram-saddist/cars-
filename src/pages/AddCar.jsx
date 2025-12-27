import { useState } from "react";
import { db } from "../services/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { CLOUDINARY_CONFIG } from "../services/cloudinary";

export default function AddCar() {
  const [car, setCar] = useState({
    brand: "",
    model: "",
    year: "",
    price: "",
    description: ""
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Handle text inputs
  const handleChange = (e) => {
    setCar({ ...car, [e.target.name]: e.target.value });
  };

  // Handle multiple image selection (APPEND, not replace)
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages((prev) => [...prev, ...files]);
  };

  // Upload images to Cloudinary
  const uploadToCloudinary = async () => {
    const urls = [];

    for (let image of images) {
      const data = new FormData();
      data.append("file", image);
      data.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/image/upload`,
        {
          method: "POST",
          body: data
        }
      );

      const result = await res.json();
      urls.push(result.secure_url);
    }

    return urls;
  };

  // Submit car details
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const imageUrls = await uploadToCloudinary();

      await addDoc(collection(db, "cars"), {
        ...car,
        year: Number(car.year),
        price: Number(car.price),
        images: imageUrls,
        status: "available",
        createdAt: serverTimestamp()
      });

      alert("Car added successfully!");

      // Reset form
      setCar({
        brand: "",
        model: "",
        year: "",
        price: "",
        description: ""
      });
      setImages([]);
    } catch (error) {
      console.error(error);
      alert("Error adding car");
    }

    setLoading(false);
  };

  return (
    <div className="container mt-5">
      <h3 className="mb-4">Add New Car</h3>

      <form onSubmit={handleSubmit} className="row g-3">

        <div className="col-md-6">
          <input
            className="form-control"
            name="brand"
            placeholder="Brand"
            value={car.brand}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6">
          <input
            className="form-control"
            name="model"
            placeholder="Model"
            value={car.model}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-4">
          <input
            className="form-control"
            name="year"
            placeholder="Year"
            value={car.year}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-4">
          <input
            className="form-control"
            name="price"
            placeholder="Price"
            value={car.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-12">
          <textarea
            className="form-control"
            name="description"
            placeholder="Description"
            value={car.description}
            onChange={handleChange}
          />
        </div>

        <div className="col-12">
          <input
            type="file"
            multiple
            className="form-control"
            onChange={handleImageChange}
            required
          />
        </div>

        {/* Image Preview */}
        {images.length > 0 && (
          <div className="col-12">
            <div className="row">
              {images.map((img, index) => (
                <div className="col-md-3 mb-2" key={index}>
                  <img
                    src={URL.createObjectURL(img)}
                    alt="preview"
                    className="img-fluid rounded"
                    style={{ height: "120px", objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="col-12">
          <button className="btn btn-success" disabled={loading}>
            {loading ? "Uploading..." : "Add Car"}
          </button>
        </div>

      </form>
    </div>
  );
}
