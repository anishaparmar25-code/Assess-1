import users from './data.js'
function use(user) {
  return (
    <>
      <div id="main" >
        <h1>{user.name}</h1>
        <h2>{user.role}</h2>
        <h3>{user.bio}</h3>
        <p>{user.isAvailable}</p>
      </div>
    </>
  )
};
export default use;