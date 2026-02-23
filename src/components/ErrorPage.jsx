import { Link } from 'react-router-dom';

function ErrorPage() {
  return (
    <div className="error-page">
      <h1>404 - Page Not Found</h1>
      <p>Sorry, the page you're looking for doesn't exist.</p>
      
      <Link to="/directors" className="error-link">
        Go back to Directors
      </Link>
    </div>
  );
}

export default ErrorPage;