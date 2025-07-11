function CVPreview({ generalInfo, educationInfo, experienceInfo }) {
  function renderGeneralInfo() {
    if (generalInfo.saved) {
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
    if (educationInfo.saved) {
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
    if (experienceInfo.saved) {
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
      <h1 className="cv-header">
        {renderGeneralInfo() === "" &&
        renderEducationInfo() === "" &&
        renderExperienceInfo() === ""
          ? "CV Preview"
          : ""}
      </h1>
      <section>{renderGeneralInfo()}</section>
      <section>{renderEducationInfo()}</section>
      <section>{renderExperienceInfo()}</section>
    </div>
  );
}

export default CVPreview;
