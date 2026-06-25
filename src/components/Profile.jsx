import { useParams, Link } from 'react-router-dom';
import { users, mainUser } from '../data/users';
import './Profile.css';

function Profile() {
  const { userId } = useParams();
  const currentUser = userId ? users[userId] : mainUser;
  
  if (!currentUser) {
    return <div>User not found</div>;
  }

  // Get all friends except the current user
  const friendsList = Object.values(users).filter(user => user.id !== currentUser.id);

  return (
    <div className="myspace-container">
      <div className="myspace-header">
        <div className="myspace-logo">MySpace.com</div>
        <div className="myspace-nav">
          <Link to="/">Home</Link> | 
          <a href="#"> Browse</a> | 
          <a href="#"> Search</a> | 
          <a href="#"> Invite</a> | 
          <a href="#"> Film</a> | 
          <a href="#"> Mail</a> | 
          <a href="#"> Blog</a> | 
          <a href="#"> Favorites</a> | 
          <a href="#"> Forum</a> | 
          <a href="#"> Groups</a> | 
          <a href="#"> Events</a> | 
          <a href="#"> Videos</a> | 
          <a href="#"> Music</a> | 
          <a href="#"> Comedy</a> | 
          <a href="#"> Classifieds</a>
        </div>
      </div>

      <div className="profile-container">
        <div className="profile-header">
          <h1>{currentUser.name}</h1>
          <div className="profile-links">
            <a href="#">Send Message</a> | 
            <a href="#"> Forward to Friend</a> | 
            <a href="#"> Add to Friends</a> | 
            <a href="#"> Add to Favorites</a> | 
            <a href="#"> Block User</a> | 
            <a href="#"> Add to Group</a> | 
            <a href="#"> Rank User</a>
          </div>
        </div>

        <div className="profile-content">
          <div className="profile-main">
            <div className="profile-pic-section">
              <div className="profile-pic">{currentUser.profilePic}</div>
              <div className="profile-name">{currentUser.name}</div>
            </div>

            <div className="profile-info-box">
              <div className="info-header">About Me:</div>
              <div className="info-content">{currentUser.bio}</div>
            </div>

            <div className="profile-info-box">
              <div className="info-header">Details:</div>
              <div className="info-content">
                <table>
                  <tbody>
                    <tr>
                      <td className="label">Status:</td>
                      <td>Online</td>
                    </tr>
                    <tr>
                      <td className="label">Here for:</td>
                      <td>Friends, Networking</td>
                    </tr>
                    <tr>
                      <td className="label">Hometown:</td>
                      <td>Los Angeles, CA</td>
                    </tr>
                    <tr>
                      <td className="label">Zodiac Sign:</td>
                      <td>Gemini</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="profile-sidebar">
            <div className="friends-box">
              <div className="friends-header">
                {currentUser.name}'s Friend Space
              </div>
              <div className="friends-count">
                {currentUser.name} has {friendsList.length} friends.
              </div>
              <div className="friends-grid">
                {friendsList.map(friend => (
                  <Link to={`/profile/${friend.id}`} key={friend.id} className="friend-item">
                    <div className="friend-pic">{friend.profilePic}</div>
                    <div className="friend-name">{friend.name}</div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="comments-box">
              <div className="comments-header">
                {currentUser.name}'s Blurbs
              </div>
              <div className="comments-content">
                <p><strong>About me:</strong></p>
                <p>{currentUser.bio}</p>
                <p><strong>Who I'd like to meet:</strong></p>
                <p>Cool people who like to have fun!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

// Made with Bob
