import { useState } from "react";
import Icon from "@mdi/react";
import { mdiChevronDownCircle, mdiChevronUpCircle, mdiSchool } from "@mdi/js";
import RenderActionBtn from "./RenderActionBtn";

function EducationInfo({ data, handleChange, handleSubmit, handleCancel }) {
  const [toggleForm, setToggleForm] = useState(false);
  const { schoolName, studyTitle, studyDate, status } = data;
  const isSaved = status === "saved";
  const isEditing = status === "editing";

  function handleClick() {
    setToggleForm(!toggleForm);
  }

  return (
    <div className="container">
      <h2 onClick={handleClick}>
        <Icon className="form-icon" path={mdiSchool} size={"2rem"} />
        Education{" "}
        {toggleForm ? (
          <Icon className="form-chevron" path={mdiChevronUpCircle} size={1} />
        ) : (
          <Icon className="form-chevron" path={mdiChevronDownCircle} size={1} />
        )}
      </h2>
      <form
        onSubmit={handleSubmit}
        className={toggleForm ? "education-info" : "education-info hidden"}
      >
        <label>
          School Name:
          <input
            type="text"
            name="schoolName"
            value={schoolName}
            onChange={handleChange}
            disabled={isSaved}
            required
          />
        </label>
        <label>
          Title of Study:
          <input
            type="text"
            name="studyTitle"
            value={studyTitle}
            onChange={handleChange}
            disabled={isSaved}
            required
          />
        </label>
        <label>
          Date of study
          <input
            type="date"
            name="studyDate"
            value={studyDate}
            onChange={handleChange}
            disabled={isSaved}
            required
          />
        </label>
        <RenderActionBtn
          isEditing={isEditing}
          isSaved={isSaved}
          handleCancel={handleCancel}
        />
      </form>
    </div>
  );
}

export default EducationInfo;
