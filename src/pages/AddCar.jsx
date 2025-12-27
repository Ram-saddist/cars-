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

  const handleChange = e =>
    setCar({ ...car, [e.target.name]: e.target.value });

  const uploadToCloudinary = async () => {
    const urls = [];

    for (let image of images) {
      const data = new FormData();
      data.append("file", image);
      data.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/image/upload`,
        { method: "POST", body: data }
      );

      const result = await res.json();
      urls.push(result.secure_url);
    }

    return urls;
  };

  const handleSubmit = async e => {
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
      setCar({ brand: "", model: "", year: "", price: "", description: "" });
      setImages([]);
    } catch (err) {
      console.error(err);
      alert("Error adding car");
    }

    setLoading(false);
  };

  return (
    <div className="container mt-5">
      <h3>Add New Car</h3>

      <form onSubmit={handleSubmit} className="row g-3">

        <div className="col-md-6">
          <input className="form-control" name="brand" placeholder="Brand"
            onChange={handleChange} value={car.brand} required />
        </div>

        <div className="col-md-6">
          <input className="form-control" name="model" placeholder="Model"
            onChange={handleChange} value={car.model} required />
        </div>

        <div className="col-md-4">
          <input className="form-control" name="year" placeholder="Year"
            onChange={handleChange} value={car.year} required />
        </div>

        <div className="col-md-4">
          <input className="form-control" name="price" placeholder="Price"
            onChange={handleChange} value={car.price} required />
        </div>

        <div className="col-12">
          <textarea className="form-control" name="description"
            placeholder="Description"
            onChange={handleChange} value={car.description} />
        </div>

        <div className="col-12">
          <input type="file" multiple className="form-control"
            onChange={e => setImages([...e.target.files])} required />
        </div>

        <button className="btn btn-success" disabled={loading}>
          {loading ? "Uploading..." : "Add Car"}
        </button>

      </form>
    </div>
  );
}
