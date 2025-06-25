import { useState } from "react";

function Experience() {
  const [experienceInfo, setExperienceInfo] = useState({
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    responsibilities: "",
  });
  const [toggleForm, setToggleForm] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setExperienceInfo((prev) => ({ ...prev, [name]: value }));
  }

  function handleClick() {
    setToggleForm(!toggleForm);
  }

  return (
    <div className="container">
      <h2 onClick={handleClick}>Experience</h2>
      <form
        className={toggleForm ? "experience-info" : "experience-info hidden"}
      >
        <label>
          Company Name:
          <input
            type="text"
            name="company"
            value={experienceInfo.company}
            onChange={handleChange}
          />
        </label>
        <label>
          Position Title:
          <input
            type="text"
            name="position"
            value={experienceInfo.position}
            onChange={handleChange}
          />
        </label>
        <label>
          Start Date:
          <input
            type="date"
            name="startDate"
            value={experienceInfo.startDate}
            onChange={handleChange}
          />
        </label>
        <label>
          End Date:
          <input
            type="date"
            name="endDate"
            value={experienceInfo.endDate}
            onChange={handleChange}
          />
        </label>
        <label>
          Responsibilites:
          <textarea
            name="responsibilities"
            value={experienceInfo.responsibilities}
            onChange={handleChange}
          ></textarea>
        </label>
        <button>Save</button>
      </form>
    </div>
  );
}

export default Experience;
