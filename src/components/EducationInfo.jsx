import { useState } from "react";
import Icon from "@mdi/react";
import {
  mdiChevronDownCircle,
  mdiChevronUpCircle,
  mdiSchool,
  mdiArrowLeft,
  mdiCheck,
} from "@mdi/js";
import { RenderCards } from "./RenderCards";
import { nanoid } from "nanoid";

function EducationInfo({
  data,
  onSubmit,
  status,
  changeRenderStatus,
  deleteItem,
  saveEdit,
}) {
  const [formData, setFormData] = useState({});
  const [toggleSection, setToggleSection] = useState(false);
  const [toggleForm, setToggleForm] = useState(false);
  const { schoolName, studyTitle, studyDate } = formData;
  const isEditing = status.education === "editing";

  function handleClick() {
    setToggleSection(!toggleSection);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    changeRenderStatus("education", "saved");
    onSubmit({ ...formData, id: nanoid() });
    setFormData({});
    setToggleForm(false);
  }

  function handleEdit(id) {
    const found = data.find((item) => item.id === id);
    changeRenderStatus("education", "editing");
    setFormData(found);
    setToggleForm(true);
  }

  return (
    <div className="container">
      <h2 className="form-header" onClick={handleClick}>
        <Icon className="form-icon" path={mdiSchool} size={"2rem"} />
        Education{" "}
        {toggleSection ? (
          <Icon className="form-chevron" path={mdiChevronUpCircle} size={1} />
        ) : (
          <Icon className="form-chevron" path={mdiChevronDownCircle} size={1} />
        )}
      </h2>
      {toggleSection && (
        <>
          {!toggleForm && (
            <RenderCards
              data={data}
              deleteItem={deleteItem}
              onEdit={handleEdit}
            />
          )}
          {toggleForm && (
            <form onSubmit={handleSubmit} className="education-info">
              <label>
                School Name:
                <input
                  type="text"
                  name="schoolName"
                  value={schoolName || ""}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Title of Study:
                <input
                  type="text"
                  name="studyTitle"
                  value={studyTitle || ""}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Date of study
                <input
                  type="date"
                  name="studyDate"
                  value={studyDate || ""}
                  onChange={handleChange}
                  required
                />
              </label>
              <button
                type={isEditing ? "button" : "submit"}
                onClick={
                  isEditing
                    ? () => {
                        saveEdit(formData.id, formData);
                        setToggleForm(false);
                      }
                    : null
                }
                className="btn action-btn save-btn"
              >
                <Icon className="action-icon" path={mdiCheck} size={1} />
                Save
              </button>
            </form>
          )}
          <button
            className="btn add-item-btn"
            type="button"
            onClick={() => {
              setFormData({});
              setToggleForm(!toggleForm);
            }}
          >
            {toggleForm && <Icon path={mdiArrowLeft} size={1} />}
            {toggleForm ? "Back" : "+ Add Item"}
          </button>
        </>
      )}
    </div>
  );
}

export default EducationInfo;
