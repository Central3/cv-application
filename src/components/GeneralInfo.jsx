import Icon from "@mdi/react";
import { mdiAccount, mdiPencil, mdiCheck, mdiClose } from "@mdi/js";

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
        {isEditing ? (
          <div className="edit-action">
            <button className="action-btn save-btn">
              <Icon className="action-icon" path={mdiCheck} size={1} />
              Save
            </button>
            <button
              type="button"
              className="action-btn cancel-btn"
              onClick={handleCancel}
            >
              <Icon className="action-icon" path={mdiClose} size={1} />
              Cancel
            </button>
          </div>
        ) : (
          <button className="action-btn edit-btn">
            <Icon
              className="action-icon"
              path={isSaved ? mdiPencil : mdiCheck}
              size={1}
            />
            {status === "saved" ? "Edit" : "Save"}
          </button>
        )}
      </form>
    </div>
  );
}

export default GeneralInfo;
