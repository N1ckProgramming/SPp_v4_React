function UserHeader({ username, path }) {
  return (
    <div>
      <img className="card-img" src={"http://localhost:3001/" + path} alt="" />
      <h4>{username}</h4>
    </div>
  );
}

export default UserHeader;
