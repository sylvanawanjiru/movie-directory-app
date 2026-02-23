import { useState } from 'react';
import { useNavigate, useParams, useOutletContext } from 'react-router-dom';

function MovieForm() {
  const [formData, setFormData] = useState({ 
    title: '', 
    year: '', 
    genre: '',
    description: '' 
  });
  const navigate = useNavigate();
  const { directorId } = useParams();
  const { addMovie } = useOutletContext();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Add movie and get the new ID
    const newMovieId = addMovie(formData);
    
    // Reset form
    setFormData({ title: '', year: '', genre: '', description: '' });
    
    // Navigate to new movie's detail page
    navigate(`/directors/${directorId}/movies/${newMovieId}`);
  };

  return (
    <form onSubmit={handleSubmit} className="movie-form">
      <h3>Add New Movie</h3>
      
      <input
        type="text"
        name="title"
        placeholder="Movie title"
        value={formData.title}
        onChange={handleChange}
        required
      />
      
      <input
        type="number"
        name="year"
        placeholder="Year"
        value={formData.year}
        onChange={handleChange}
        required
      />
      
      <select
        name="genre"
        value={formData.genre}
        onChange={handleChange}
        required
      >
        <option value="">Select genre</option>
        <option value="Action">Action</option>
        <option value="Drama">Drama</option>
        <option value="Comedy">Comedy</option>
        <option value="Thriller">Thriller</option>
        <option value="Sci-Fi">Sci-Fi</option>
      </select>
      
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        required
      />
      
      <button type="submit">Add Movie</button>
    </form>
  );
}

export default MovieForm;