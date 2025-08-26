function CVPreview({
  generalInfo,
  educationInfo,
  experienceInfo,
  renderStatus,
}) {
  function formatDate(dateData) {
    const newDate = new Date(dateData);
    const options = { month: "long", year: "numeric" };

    return newDate.toLocaleDateString("en-US", options);
  }

  function renderGeneralInfo() {
    const isEditing = renderStatus.general === "editing";
    const isSaved = renderStatus.general === "saved";

    if (isSaved || isEditing) {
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
    const isEditing = renderStatus.education === "editing";
    const isSaved = renderStatus.education === "saved";

    const items = educationInfo.map((item) => {
      return (
        <div key={item.id}>
          <p>{item.schoolName}</p>
          <p>{item.studyTitle}</p>
          <p>{formatDate(item.studyDate)}</p>
        </div>
      );
    });

    if (isSaved || isEditing) {
      return (
        <>
          <h2 className="cv-header">Education</h2>
          {items}
        </>
      );
    }
    return "";
  }

  function renderExperienceInfo() {
    const isEditing = renderStatus.experience === "editing";
    const isSaved = renderStatus.experience === "saved";

    if (isSaved || isEditing) {
      return (
        <>
          <h2 className="cv-header">Experience</h2>
          <p>{experienceInfo.company}</p>
          <p>{experienceInfo.position}</p>
          <p>
            {formatDate(experienceInfo.startDate)} -{" "}
            {formatDate(experienceInfo.endDate)}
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
