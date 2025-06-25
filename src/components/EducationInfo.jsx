import { useState } from "react";

function EducationInfo() {
  const [educationInfo, setEducationInfo] = useState({
    schoolName: "",
    studyTitle: "",
    studyDate: "",
  });
  const [toggleForm, setToggleForm] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setEducationInfo((prev) => ({ ...prev, [name]: value }));
  }

  function handleClick() {
    setToggleForm(!toggleForm);
  }

  return (
    <div className="container">
      <h2 onClick={handleClick}>Education</h2>
      <form className={toggleForm ? "education-info" : "education-info hidden"}>
        <label>
          School Name:
          <input
            type="text"
            name="schoolName"
            value={educationInfo.schoolName}
            onChange={handleChange}
          />
        </label>
        <label>
          Title of Study:
          <input
            type="text"
            name="studyTitle"
            value={educationInfo.studyTitle}
            onChange={handleChange}
          />
        </label>
        <label>
          Date of study
          <input
            type="date"
            name="studyDate"
            value={educationInfo.studyDate}
            onChange={handleChange}
          />
        </label>
        <button>Save</button>
      </form>
    </div>
  );
}

export default EducationInfo;
