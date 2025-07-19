import GeneralInfo from "./GeneralInfo";

function CVPreview({ generalInfo, educationInfo, experienceInfo }) {
  function renderGeneralInfo() {
    if (generalInfo.status === "saved" || generalInfo.status === "editing") {
      return (
        <>
          <h1 className="cv-header">{generalInfo.name}</h1>
          <p>{generalInfo.email}</p>
          <p>{generalInfo.phone}</p>
        </>
      );
    }
    return "";
  }

  function renderEducationInfo() {
    if (
      educationInfo.status === "saved" ||
      educationInfo.status === "editing"
    ) {
      return (
        <>
          <h2 className="cv-header">Education</h2>
          <p>{educationInfo.schoolName}</p>
          <p>{educationInfo.studyTitle}</p>
          <p>{educationInfo.studyDate}</p>
        </>
      );
    }
    return "";
  }

  function renderExperienceInfo() {
    if (
      experienceInfo.status === "saved" ||
      experienceInfo.status === "editing"
    ) {
      return (
        <>
          <h2 className="cv-header">Experience</h2>
          <p>{experienceInfo.company}</p>
          <p>{experienceInfo.position}</p>
          <p>
            {experienceInfo.startDate} - {experienceInfo.endDate}
          </p>
          <p>{experienceInfo.responsibilities}</p>
        </>
      );
    }
    return "";
  }

  return (
    <div className="cv-container">
      {renderGeneralInfo() === "" &&
      renderEducationInfo() === "" &&
      renderExperienceInfo() === "" ? (
        <h1 className="cv-header">CV Preview</h1>
      ) : null}
      <section>{renderGeneralInfo()}</section>
      <section>{renderEducationInfo()}</section>
      <section>{renderExperienceInfo()}</section>
    </div>
  );
}

export default CVPreview;
