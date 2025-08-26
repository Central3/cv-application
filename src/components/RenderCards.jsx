import { mdiPencil, mdiDeleteOutline } from "@mdi/js";
import Icon from "@mdi/react";

function Card({ title, info, id, deleteItem, onEdit }) {
  return (
    <div className="card">
      <div className="card-info-section">
        <h3>{title}</h3>
        <p>{info}</p>
      </div>
      <div className="card-action-section">
        <button className="btn" type="button" onClick={() => onEdit(id)}>
          <Icon className="action-icon" path={mdiPencil} size={1} />
        </button>
        <button className="btn" type="button" onClick={() => deleteItem(id)}>
          <Icon path={mdiDeleteOutline} size={1} />
        </button>
      </div>
    </div>
  );
}

export function RenderCards({ data, deleteItem, onEdit }) {
  const cards = data.map((item) => {
    return (
      <Card
        key={item.id}
        title={item.schoolName}
        info={item.studyTitle}
        id={item.id}
        deleteItem={deleteItem}
        onEdit={onEdit}
      />
    );
  });

  return (
    <>{data.length > 0 ? cards : <p className="info-text">No Items Added</p>}</>
  );
}
