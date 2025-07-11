import "./App.css";
import GeneralInfo from "./components/GeneralInfo";
import EducationInfo from "./components/EducationInfo";
import Experience from "./components/Experience";
import CVPreview from "./components/CVPreview";
import { useState } from "react";

function App() {
  const [generalInfo, setGeneralInfo] = useState({
    name: "",
    email: "",
    phone: "",
    saved: false,
  });
  const [educationInfo, setEducationInfo] = useState({
    schoolName: "",
    studyTitle: "",
    studyDate: "",
    saved: false,
  });
  const [experienceInfo, setExperienceInfo] = useState({
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    responsibilities: "",
    saved: false,
  });

  function handleGeneralInfoChange(event) {
    const { name, value } = event.target;
    setGeneralInfo((prev) => ({ ...prev, [name]: value }));
  }

  function handleEducationInfoChange(event) {
    const { name, value } = event.target;
    setEducationInfo((prev) => ({ ...prev, [name]: value }));
  }

  function handleExperienceInfoChange(event) {
    const { name, value } = event.target;
    setExperienceInfo((prev) => ({ ...prev, [name]: value }));
  }

  function handleGeneralInfoSubmit(event) {
    event.preventDefault();
      setGeneralInfo((prev) => ({ ...prev, saved: true }));
    }

  function handleEducationInfoSubmit(event) {
    event.preventDefault();
    setEducationInfo((prev) => ({ ...prev, saved: true }));
  }

  function handleExperienceInfoSubmit(event) {
    event.preventDefault();
    setExperienceInfo((prev) => ({ ...prev, saved: true }));
  }

  return (
    <div className="app-container">
      <div className="forms-container">
        <GeneralInfo
          name={generalInfo.name}
          email={generalInfo.email}
          phone={generalInfo.phone}
          saved={generalInfo.saved}
          handleChange={handleGeneralInfoChange}
          handleSubmit={handleGeneralInfoSubmit}
        />
        <EducationInfo
          schoolName={educationInfo.schoolName}
          studyTitle={educationInfo.studyTitle}
          studyDate={educationInfo.studyDate}
          saved={educationInfo.saved}
          handleChange={handleEducationInfoChange}
          handleSubmit={handleEducationInfoSubmit}
        />
        <Experience
          company={experienceInfo.company}
          position={experienceInfo.position}
          startDate={experienceInfo.startDate}
          endDate={experienceInfo.endDate}
          responsibilities={experienceInfo.responsibilities}
          saved={experienceInfo.saved}
          handleChange={handleExperienceInfoChange}
          handleSubmit={handleExperienceInfoSubmit}
        />
      </div>
      <CVPreview
        generalInfo={generalInfo}
        educationInfo={educationInfo}
        experienceInfo={experienceInfo}
      />
    </div>
  );
}

export default App;
