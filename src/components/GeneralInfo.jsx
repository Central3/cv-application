import Icon from "@mdi/react";
import { mdiAccount } from "@mdi/js";
import RenderActionBtn from "./RenderActionBtn";

function GeneralInfo({ data, handleChange, handleSubmit, handleCancel }) {
  const { name, email, phone, status } = data;
  const isSaved = status === "saved";
  const isEditing = status === "editing";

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
            disabled={isSaved}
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
            disabled={isSaved}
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
            disabled={isSaved}
            required
          />
        </label>
        <RenderActionBtn
          isSaved={isSaved}
          isEditing={isEditing}
          handleCancel={handleCancel}
        />
      </form>
    </div>
  );
}

export default GeneralInfo;
