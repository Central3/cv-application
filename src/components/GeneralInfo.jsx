import Icon from "@mdi/react";
import { mdiAccount } from "@mdi/js";
import RenderActionBtn from "./RenderActionBtn";
import { useState } from "react";

function GeneralInfo({ data, onSubmit, changeRenderStatus, status }) {
  const [formData, setFormData] = useState(data);

  const { name, email, phone } = formData;
  const isSaved = status.general === "saved";
  const isEditing = status.general === "editing";

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    changeRenderStatus("general", "saved");
    onSubmit(formData);
  }

  function handleEdit() {
    changeRenderStatus("general", "editing");
  }

  function handleCancel() {
    setFormData({ ...data });
    changeRenderStatus("general", "saved");
  }

  return (
    <div className="container">
      <h2 className="form-header">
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
          handleEdit={handleEdit}
          handleCancel={handleCancel}
        />
      </form>
    </div>
  );
}

export default GeneralInfo;
