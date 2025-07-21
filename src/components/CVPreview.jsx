import GeneralInfo from "./GeneralInfo";

function CVPreview({ generalInfo, educationInfo, experienceInfo }) {
  const options = { month: "numeric", year: "numeric" };
  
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
    const studyDate = new Date(educationInfo.studyDate);

    if (
      educationInfo.status === "saved" ||
      educationInfo.status === "editing"
    ) {
      return (
        <>
          <h2 className="cv-header">Education</h2>
          <p>{educationInfo.schoolName}</p>
          <p>{educationInfo.studyTitle}</p>
          <p>{studyDate.toLocaleDateString("en-US", options)}</p>
        </>
      );
    }
    return "";
  }

  function renderExperienceInfo() {
    const startDate = new Date(experienceInfo.startDate);
    const endDate = new Date(experienceInfo.endDate);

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
            {startDate.toLocaleDateString("en-US", options)} -{" "}
            {endDate.toLocaleDateString("en-US", options)}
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
