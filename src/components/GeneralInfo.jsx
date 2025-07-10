import Icon from "@mdi/react";
import { mdiAccount } from "@mdi/js";

function GeneralInfo({
  name,
  email,
  phone,
  saved,
  handleChange,
  handleSubmit,
}) {
  return (
    <div className="container">
      <h2>
        <Icon className="form-icon" path={mdiAccount} size={"2rem"} />
        General Information
      </h2>
      <form onSubmit={handleSubmit} className="general-info">
        <label>
          Full Name:{" "}
          <input
            type="text"
            name="name"
            value={name}
            onChange={handleChange}
            disabled={saved}
            required
          />
        </label>
        <label>
          Email:{" "}
          <input
            type="email"
            name="email"
            value={email}
            onChange={handleChange}
            disabled={saved}
            required
          />
        </label>
        <label>
          Phone no:{" "}
          <input
            type="tel"
            name="phone"
            value={phone}
            onChange={handleChange}
            disabled={saved}
            required
          />
        </label>
        <button className="save-btn">Save</button>
      </form>
    </div>
  );
}

export default GeneralInfo;
