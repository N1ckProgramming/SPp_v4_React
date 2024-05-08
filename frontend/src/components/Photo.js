import LikeAndDislike from "./LikeAndDislike";
import UserHeader from "./UserHeader";
import styles from "./photo.module.css";

function Photo(props) {
  console.log(props);

  return (
    <div className={styles.photoContainer}>
      <UserHeader
        username={props.photo.postedBy.username}
        path={props.photo.postedBy.path}
      />
      <img
        className="card-img"
        src={"http://localhost:3001/" + props.photo.path}
        alt={props.photo.name}
      />
      <LikeAndDislike />
      <h4>{props.photo.name}</h4>
      <p>{props.photo.description}</p>
    </div>
  );
}

export default Photo;
