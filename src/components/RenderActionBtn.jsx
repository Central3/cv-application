import Icon from "@mdi/react";
import { mdiPencil, mdiCheck, mdiClose } from "@mdi/js";

function RenderActionBtn({ isSaved, isEditing, handleEdit, handleCancel }) {
  return isEditing ? (
    <div className="edit-action">
      <button className="action-btn save-btn">
        <Icon className="action-icon" path={mdiCheck} size={1} />
        Save
      </button>
      <button
        type="button"
        className="action-btn cancel-btn"
        onClick={handleCancel}
      >
        <Icon className="action-icon" path={mdiClose} size={1} />
        Cancel
      </button>
    </div>
  ) : (
    <button
      className="action-btn edit-btn"
      onClick={isSaved ? handleEdit : null}
    >
      <Icon
        className="action-icon"
        path={isSaved ? mdiPencil : mdiCheck}
        size={1}
      />
      {isSaved ? "Edit" : "Save"}
    </button>
  );
}

export default RenderActionBtn;
