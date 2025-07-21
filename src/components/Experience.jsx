import { useState } from "react";
import Icon from "@mdi/react";
import {
  mdiChevronDownCircle,
  mdiChevronUpCircle,
  mdiBriefcase,
} from "@mdi/js";
import RenderActionBtn from "./RenderActionBtn";

function Experience({ data, handleChange, handleSubmit, handleCancel }) {
  const [toggleForm, setToggleForm] = useState(false);
  const { company, position, startDate, endDate, responsibilities, status } =
    data;
  const isSaved = status === "saved";
  const isEditing = status === "editing";

  function handleClick() {
    setToggleForm(!toggleForm);
  }

  return (
    <div className="container">
      <h2 onClick={handleClick}>
        <Icon className="form-icon" path={mdiBriefcase} size={"2rem"} />
        Experience
        {toggleForm ? (
          <Icon className="form-chevron" path={mdiChevronUpCircle} size={1} />
        ) : (
          <Icon className="form-chevron" path={mdiChevronDownCircle} size={1} />
        )}
      </h2>
      <form
        className={toggleForm ? "experience-info" : "experience-info hidden"}
        onSubmit={handleSubmit}
      >
        <label>
          Company Name:
          <input
            type="text"
            name="company"
            value={company}
            onChange={handleChange}
            disabled={isSaved}
            required
          />
        </label>
        <label>
          Position Title:
          <input
            type="text"
            name="position"
            value={position}
            onChange={handleChange}
            disabled={isSaved}
            required
          />
        </label>
        <label>
          Start Date:
          <input
            type="date"
            name="startDate"
            value={startDate}
            onChange={handleChange}
            disabled={isSaved}
            required
          />
        </label>
        <label>
          End Date:
          <input
            type="date"
            name="endDate"
            value={endDate}
            onChange={handleChange}
            disabled={isSaved}
            required
          />
        </label>
        <label>
          Responsibilites:
          <textarea
            name="responsibilities"
            value={responsibilities}
            onChange={handleChange}
            disabled={isSaved}
          ></textarea>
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

export default Experience;
