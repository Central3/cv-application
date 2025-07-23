function CVPreview({
  generalInfo,
  educationInfo,
  experienceInfo,
  originalFormData,
}) {
  function formatDate(dateData) {
    const newDate = new Date(dateData);
    const options = { month: "long", year: "numeric" };

    return newDate.toLocaleDateString("en-US", options);
  }

  function renderGeneralInfo() {
    const isEditing = generalInfo.status === "editing";

    if (generalInfo.status === "saved" || isEditing) {
      return (
        <>
          <h1 className="cv-header">
            {isEditing ? originalFormData.name : generalInfo.name}
          </h1>
          <p>{isEditing ? originalFormData.email : generalInfo.email}</p>
          <p>{isEditing ? originalFormData.phone : generalInfo.phone}</p>
        </>
      );
    }
    return "";
  }

  function renderEducationInfo() {
    const isEditing = educationInfo.status === "editing";

    if (educationInfo.status === "saved" || isEditing) {
      return (
        <>
          <h2 className="cv-header">Education</h2>
          <p>
            {isEditing ? originalFormData.schoolName : educationInfo.schoolName}
          </p>
          <p>
            {isEditing ? originalFormData.studyTitle : educationInfo.studyTitle}
          </p>
          <p>
            {formatDate(
              isEditing ? originalFormData.studyDate : educationInfo.studyDate
            )}
          </p>
        </>
      );
    }
    return "";
  }

  function renderExperienceInfo() {
    const isEditing = experienceInfo.status === "editing";
    if (experienceInfo.status === "saved" || isEditing) {
      return (
        <>
          <h2 className="cv-header">Experience</h2>
          <p>{isEditing ? originalFormData.company : experienceInfo.company}</p>
          <p>
            {isEditing ? originalFormData.position : experienceInfo.position}
          </p>
          <p>
            {formatDate(
              isEditing ? originalFormData.startDate : experienceInfo.startDate
            )}{" "}
            -{" "}
            {formatDate(
              isEditing ? originalFormData.endDate : experienceInfo.endDate
            )}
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
