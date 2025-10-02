import { useNavigate } from 'react-router-dom';
import { logout } from '../../../auth/authApi';
import './profile.css';

const Profile = ({ user }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    try {
      logout();
      navigate("/");
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="profile_container">
      <div className="profile_card">
        <div className="profile_avatar">
          {user.name ? user.name.charAt(0).toUpperCase() : "U"}
        </div>
        <h2 className="profile_name">{user.name}</h2>
        <p className="profile_email">{user.email}</p>

        <div className="profile_details">
          <p><span>Gender:</span> {user.gender}</p>
          <p><span>Role:</span> {user.role}</p>
        </div>
      </div>
      <button className="logout" onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Profile;
