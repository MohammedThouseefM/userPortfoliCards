import React, { useState } from 'react';
import UserProfileCard from './components/UserProfileCard';
import './App.css';

function App() {
  const [users, setUsers] = useState([
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'Frontend Developer',
    bio: 'Passionate about creating beautiful user interfaces with React and modern CSS.',
    location: 'New York, USA',
    skills: ['React', 'JavaScript', 'CSS', 'HTML'],
    social: {
      twitter: 'https://twitter.com/johndoe',
      github: 'https://github.com/johndoe',
      linkedin: 'https://linkedin.com/in/johndoe'
    }
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    avatar: 'https://jam-aveyron.fr/wp-content/uploads/2017/05/speaker-1.jpg',
    role: 'UX Designer',
    bio: 'Designing user-centered experiences that make a difference. Love working with developers to bring ideas to life.',
    location: 'San Francisco, USA',
    skills: ['Figma', 'UI/UX', 'Prototyping', 'User Research'],
    social: {
      twitter: 'https://twitter.com/janesmith',
      github: 'https://github.com/janesmith',
      linkedin: 'https://linkedin.com/in/janesmith'
    }
  },
  {
    id: 3,
    name: 'Mike Johnson',
    email: 'mike.johnson@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'Backend Developer',
    bio: 'Building scalable backend systems and APIs. Enjoy solving complex problems with elegant solutions.',
    location: 'Austin, USA',
    skills: ['Node.js', 'Python', 'SQL', 'AWS'],
    social: {
      twitter: 'https://twitter.com/mikejohnson',
      github: 'https://github.com/mikejohnson',
      linkedin: 'https://linkedin.com/in/mikejohnson'
    }
  },
  {
    id: 4,
    name: 'Sarah Wilson',
    email: 'sarah.wilson@example.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    role: 'Full Stack Developer',
    bio: 'Love working on both frontend and backend. Always learning new technologies and best practices.',
    location: 'Chicago, USA',
    skills: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
    social: {
      twitter: 'https://twitter.com/sarahwilson',
      github: 'https://github.com/sarahwilson',
      linkedin: 'https://linkedin.com/in/sarahwilson'
    }
  },
  {
    id: 5,
    name: 'Alex Chen',
    email: 'alex.chen@example.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    role: 'Mobile Developer',
    bio: 'Creating amazing mobile experiences for iOS and Android. Passionate about performance and smooth animations.',
    location: 'Seattle, USA',
    skills: ['React Native', 'Swift', 'Kotlin', 'Firebase'],
    social: {
      twitter: 'https://twitter.com/alexchen',
      github: 'https://github.com/alexchen',
      linkedin: 'https://linkedin.com/in/alexchen'
    }
  },
  {
    id: 6,
    name: 'Emily Davis',
    email: 'emily.davis@example.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    role: 'DevOps Engineer',
    bio: 'Automating deployments and ensuring system reliability. Love working with cloud technologies and CI/CD pipelines.',
    location: 'Boston, USA',
    skills: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'Jenkins'],
    social: {
      twitter: 'https://twitter.com/emilydavis',
      github: 'https://github.com/emilydavis',
      linkedin: 'https://linkedin.com/in/emilydavis'
    }
  },
  {
    id: 7,
    name: 'David Kim',
    email: 'david.kim@example.com',
    avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
    role: 'Data Scientist',
    bio: 'Turning data into insights and predictions. Enjoy machine learning and statistical analysis to solve real-world problems.',
    location: 'San Diego, USA',
    skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow', 'Data Visualization'],
    social: {
      twitter: 'https://twitter.com/davidkim',
      github: 'https://github.com/davidkim',
      linkedin: 'https://linkedin.com/in/davidkim'
    }
  },
  {
    id: 8,
    name: 'Lisa Rodriguez',
    email: 'lisa.rodriguez@example.com',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
    role: 'Product Manager',
    bio: 'Bridging the gap between business needs and technical solutions. Passionate about creating products users love.',
    location: 'Miami, USA',
    skills: ['Product Strategy', 'Agile', 'User Stories', 'Market Research', 'Analytics'],
    social: {
      twitter: 'https://twitter.com/lisarodriguez',
      github: 'https://github.com/lisarodriguez',
      linkedin: 'https://linkedin.com/in/lisarodriguez'
    }
  },
  {
    id: 9,
    name: 'Ryan Patel',
    email: 'ryan.patel@example.com',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    role: 'QA Engineer',
    bio: 'Ensuring software quality and delivering bug-free experiences. Detail-oriented with a passion for automation testing.',
    location: 'Denver, USA',
    skills: ['Selenium', 'Jest', 'Cypress', 'Test Automation', 'JIRA'],
    social: {
      twitter: 'https://twitter.com/ryanpatel',
      github: 'https://github.com/ryanpatel',
      linkedin: 'https://linkedin.com/in/ryanpatel'
    }
  }
]);

  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role.toLowerCase().includes(roleFilter);
    
    return matchesSearch && matchesRole;
  });

  return (
    <div className="app">
      <header className="app-header">
        <h1>User Profile Cards</h1>
        <p>Meet our amazing team members</p>
      </header>

      <div className="filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="role-filter">
          <select 
  value={roleFilter} 
  onChange={(e) => setRoleFilter(e.target.value)}
  className="filter-select"
>
  <option value="all">All Roles</option>
  <option value="frontend">Frontend</option>
  <option value="backend">Backend</option>
  <option value="full stack">Full Stack</option>
  <option value="designer">Designer</option>
  <option value="mobile">Mobile</option>
  <option value="devops">DevOps</option>
  <option value="data">Data Science</option>
  <option value="product">Product</option>
  <option value="qa">QA</option>
</select>
        </div>
      </div>

      <div className="users-grid">
        {filteredUsers.map(user => (
          <UserProfileCard key={user.id} user={user} />
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="no-results">
          <p>No users found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}

export default App;