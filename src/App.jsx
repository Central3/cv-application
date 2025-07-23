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
    status: "typing",
  });
  const [educationInfo, setEducationInfo] = useState({
    schoolName: "",
    studyTitle: "",
    studyDate: "",
    status: "typing",
  });
  const [experienceInfo, setExperienceInfo] = useState({
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    responsibilities: "",
    status: "typing",
  });
  const [originalFormData, setOriginalFormData] = useState(null);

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
    if (generalInfo.status === "saved") {
      handleEditCancel();
      setOriginalFormData(generalInfo);
      setGeneralInfo((prev) => ({ ...prev, status: "editing" }));
    } else {
      setGeneralInfo((prev) => ({ ...prev, status: "saved" }));
    }
  }

  function handleEducationInfoSubmit(event) {
    event.preventDefault();
    if (educationInfo.status === "saved") {
      handleEditCancel();
      setOriginalFormData(educationInfo);
      setEducationInfo((prev) => ({ ...prev, status: "editing" }));
    } else {
      setEducationInfo((prev) => ({ ...prev, status: "saved" }));
    }
  }

  function handleExperienceInfoSubmit(event) {
    event.preventDefault();
    if (experienceInfo.status === "saved") {
      handleEditCancel();
      setOriginalFormData(experienceInfo);
      setExperienceInfo((prev) => ({ ...prev, status: "editing" }));
    } else {
      setExperienceInfo((prev) => ({ ...prev, status: "saved" }));
    }
  }

  function handleEditCancel() {
    if (generalInfo.status === "editing")
      setGeneralInfo({ ...originalFormData, status: "saved" });
    if (educationInfo.status === "editing")
      setEducationInfo({ ...originalFormData, status: "saved" });
    if (experienceInfo.status === "editing")
      setExperienceInfo({ ...originalFormData, status: "saved" });

    setOriginalFormData(null);
  }

  return (
    <div className="app-container">
      <div className="forms-container">
        <GeneralInfo
          data={generalInfo}
          handleChange={handleGeneralInfoChange}
          handleSubmit={handleGeneralInfoSubmit}
          handleCancel={handleEditCancel}
        />
        <EducationInfo
          data={educationInfo}
          handleChange={handleEducationInfoChange}
          handleSubmit={handleEducationInfoSubmit}
          handleCancel={handleEditCancel}
        />
        <Experience
          data={experienceInfo}
          handleChange={handleExperienceInfoChange}
          handleSubmit={handleExperienceInfoSubmit}
          handleCancel={handleEditCancel}
        />
      </div>
      <CVPreview
        generalInfo={generalInfo}
        educationInfo={educationInfo}
        experienceInfo={experienceInfo}
        originalFormData={originalFormData}
      />
    </div>
  );
}

export default App;
