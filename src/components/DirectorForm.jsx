import { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';

function DirectorForm() {
  const [formData, setFormData] = useState({ name: '', bio: '' });
  const navigate = useNavigate();
  const { addDirector } = useOutletContext();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Add director and get the new ID
    const newDirectorId = addDirector(formData);
    
    // Reset form
    setFormData({ name: '', bio: '' });
    
    // Programmatically navigate to new director's page
    navigate(`/directors/${newDirectorId}`);
  };

  return (
    <form onSubmit={handleSubmit} className="director-form">
      <h3>Add New Director</h3>
      
      <input
        type="text"
        name="name"
        placeholder="Director name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      
      <textarea
        name="bio"
        placeholder="Biography"
        value={formData.bio}
        onChange={handleChange}
        required
      />
      
      <button type="submit">Add Director</button>
    </form>
  );
}

export default DirectorForm;