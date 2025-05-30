import React, { useState, useEffect } from 'react';
import axios from 'axios';  // Import axios
import { Link } from 'react-router-dom';
import moment from 'moment';
import { Users, Star, GitBranch, MapPin, Calendar, ExternalLink } from 'lucide-react';
import '../styles/Home.css';

const Home = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get('https://api.github.com/users/Abdul-zaki');
        setUser(response.data);
        setLoading(false);
      } catch (err) {
        setError('Error fetching user data');
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) {
    return <div className="loading">Loading profile data...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="home-container">
      {user && (
        <>
          <div className="profile-card">
            <div className="profile-header">
              <div className="avatar-container">
                <img 
                  src={user.avatar_url} 
                  alt={`${user.name}'s avatar`} 
                  className="avatar" 
                />
              </div>
              <div className="profile-info">
                <h1 className="profile-name">{user.name}</h1>
                <h2 className="profile-username">@{user.login}</h2>
                {user.location && (
                  <p className="profile-location">
                    <MapPin size={16} />
                    <span>{user.location}</span>
                  </p>
                )}
                <p className="profile-joined">
                  <Calendar size={16} />
                  <span>Joined on {moment(user.created_at).format('MMMM D, YYYY')}</span>
                </p>
              </div>
            </div>
            
            <div className="profile-bio">
              <p>{user.bio || 'No bio available'}</p>
            </div>

            <div className="profile-stats">
              <div className="stat-item">
                <GitBranch size={18} />
                <div className="stat-details">
                  <span className="stat-value">{user.public_repos}</span>
                  <span className="stat-label">Repositories</span>
                </div>
              </div>
              <div className="stat-item">
                <Users size={18} />
                <div className="stat-details">
                  <span className="stat-value">{user.followers}</span>
                  <span className="stat-label">Followers</span>
                </div>
              </div>
              <div className="stat-item">
                <Star size={18} />
                <div className="stat-details">
                  <span className="stat-value">{user.following}</span>
                  <span className="stat-label">Following</span>
                </div>
              </div>
            </div>

            <div className="profile-actions">
              <a 
                href={user.html_url} 
                className="btn btn-secondary"
                target="_blank" 
                rel="noopener noreferrer"
              >
                Visit GitHub
              </a>
              <Link to="/projects" className="btn">
                View Projects
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Home;
