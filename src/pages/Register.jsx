import { useState } from "react";
import { auth, db } from "../services/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    address: "",
    license: ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();

    const userCred = await createUserWithEmailAndPassword(
      auth,
      form.email,
      form.password
    );

    await setDoc(doc(db, "users", userCred.user.uid), {
      name: form.name,
      email: form.email,
      contact: form.contact,
      address: form.address,
      drivingLicense: form.license,
      role: "customer",
      createdAt: new Date()
    });

    alert("Registration successful!");
  };

  return (
    <div className="container mt-5">
      <h3>Customer Registration</h3>
      <form onSubmit={handleSubmit} className="row g-3">

        <div className="col-md-6">
          <input className="form-control" name="name" placeholder="Full Name" onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <input className="form-control" name="email" type="email" placeholder="Email" onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <input className="form-control" name="password" type="password" placeholder="Password" onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <input className="form-control" name="contact" placeholder="Contact Number" onChange={handleChange} required />
        </div>

        <div className="col-12">
          <input className="form-control" name="address" placeholder="Address" onChange={handleChange} required />
        </div>

        <div className="col-12">
          <input className="form-control" name="license" placeholder="Driving License Number" onChange={handleChange} required />
        </div>

        <button className="btn btn-primary">Register</button>
      </form>
    </div>
  );
}
