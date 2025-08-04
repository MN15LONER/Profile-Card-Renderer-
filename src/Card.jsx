export default function Card(props) {
  return (
    <div className='container'>
      <div className='image'>
        <img className='picture' src={props.img} alt="profile" />
      </div>
      <div className='heading'>
        <h2>{props.name}</h2>
      </div>
      <div className="job">
        <p>Job Title: {props.job}</p>
      </div>
      <div className='description'>
        <p>{props.description}</p>
      </div>
      <div className="delete-button">
         <button className="btn" onClick={props.onDelete}>
        Delete
      </button>
      </div>
    </div>
  );
}
