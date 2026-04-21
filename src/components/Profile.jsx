
function profile({name,role,bio,isAvailable}) {
  return (
    <>
      <div id="main" >
        <h1>{name}</h1>
        <h2>{role}</h2>
        <h3>{bio}</h3>
        <p>{isAvailable}</p>
      </div>
    </>
  )
};

export default profile;