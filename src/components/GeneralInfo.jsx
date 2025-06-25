import { useState } from "react";

function GeneralInfo() {
  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setGeneralInfo((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div className="container">
      <h2>General Information</h2>
      <form className="general-info">
        <label>
          Full Name:{" "}
          <input
            type="text"
            name="name"
            value={generalInfo.name}
            onChange={handleChange}
          />
        </label>
        <label>
          Email:{" "}
          <input
            type="email"
            name="email"
            value={generalInfo.email}
            onChange={handleChange}
          />
        </label>
        <label>
          Phone no:{" "}
          <input
            type="tel"
            name="phone"
            value={generalInfo.phone}
            onChange={handleChange}
          />
        </label>
        <button>Save</button>
      </form>
    </div>
  );
}

export default GeneralInfo;
