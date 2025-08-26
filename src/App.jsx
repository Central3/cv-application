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
  });
  const [educationInfo, setEducationInfo] = useState([]);
  const [experienceInfo, setExperienceInfo] = useState({
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    responsibilities: "",
  });
  const [renderStatus, setRenderStatus] = useState({
    general: "typing",
    education: "typing",
    experience: "typing",
  });

  function changeRenderStatus(sectionName, status) {
    setRenderStatus((prev) => ({ ...prev, [sectionName]: status }));
  }

  return (
    <div className="app-container">
      <div className="forms-container">
        <GeneralInfo
          data={generalInfo}
          onSubmit={(data) => {
            setGeneralInfo(data);
          }}
          status={renderStatus}
          changeRenderStatus={changeRenderStatus}
        />
        <EducationInfo
          data={educationInfo}
          onSubmit={(data) => {
            setEducationInfo((prev) => [...prev, data]);
          }}
          deleteItem={(id) =>
            setEducationInfo(educationInfo.filter((item) => item.id !== id))
          }
          saveEdit={(id, data) => {
            setEducationInfo((prev) => {
              return prev.map((item) => {
                if (item.id === id) return data;
                return item;
              });
            });
            setRenderStatus((prev) => ({ ...prev, education: "saved" }));
          }}
          status={renderStatus}
          changeRenderStatus={changeRenderStatus}
        />
        <Experience
          data={experienceInfo}
          onSubmit={(data) => {
            setExperienceInfo(data);
          }}
          status={renderStatus}
          changeRenderStatus={changeRenderStatus}
        />
      </div>
      <CVPreview
        generalInfo={generalInfo}
        educationInfo={educationInfo}
        experienceInfo={experienceInfo}
        renderStatus={renderStatus}
      />
    </div>
  );
}

export default App;
