import React, { useState } from "react";

export default function CardCreator({ onSubmit }) {
  const [name, setName] = useState("");
  const [job, setJob] = useState("")
  const [description, setDescription] = useState("");
  const [hasPicture, setHasPicture] = useState(false);
  const [imageLink, setImageLink] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (name === "" || job === "" || description === "" || imageLink === "" ) 
      {
        alert("Please fill out all required fields.");
        return;
      }

    const newCard = {
      name,
      job,
      description,
      img: hasPicture ? imageLink : null,
    };

    onSubmit(newCard);

    setName("");
    setJob("");
    setDescription("");
    setHasPicture(false);
    setImageLink("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <label className="label">Enter your  name:</label>
      <input
        className="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />

      <label className="label">Enter your Job Title </label>
      <input
        className="name"
        type="text"
        value={job}
        onChange={(e) => setJob(e.target.value)}
      />
      <br />

      <label className="label">Fill in a small bio:</label>
      <textarea
        className="bio"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br />

      <label className="label">Do you have a picture?</label>
      <input
        type="checkbox"
        checked={hasPicture}
        onChange={(e) => setHasPicture(e.target.checked)}
      />
      <br />

      {hasPicture && (
        <>
          <label className="label">Enter image link:</label>
          <input
            className="image-link"
            type="text"
            value={imageLink}
            onChange={(e) => setImageLink(e.target.value)}
          />
          <br />
        </>
      )}

      <button type="submit" className="submit-btn">Create Card</button>
    </form>
  );
}
