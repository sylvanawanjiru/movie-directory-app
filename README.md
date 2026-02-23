# 🎬 Movie Directory App

## Project Overview
A modern, single-page application built with React and React Router v6 that allows users to browse film directors and their movies with seamless client-side routing.

## Features
- ✅ View all directors
- ✅ Add new directors with automatic redirection
- ✅ View detailed director pages with their movie collections
- ✅ Add new movies to directors' collections
- ✅ Seamless client-side navigation without page reloads
- ✅ Modern, gradient-based UI with hover effects
- ✅ Responsive grid layouts for directors and movies
- ✅ Error handling for invalid routes

## Technology Stack
- **Frontend Framework**: React 18+
- **Routing**: React Router v6
- **Styling**: CSS3 (Flexbox, Grid, Gradients)
- **State Management**: React Hooks (useState, useEffect, useOutletContext)

## Project Structure
```
src/
├── components/
│   ├── NavBar.jsx              # Main navigation bar
│   ├── DirectorContainer.jsx   # Root container for directors
│   ├── DirectorCard.jsx        # Individual director detail page
│   ├── DirectorList.jsx        # List of all directors
│   ├── DirectorForm.jsx        # Form to add new directors
│   ├── MovieList.jsx           # Movies for a director
│   ├── MovieCard.jsx           # Individual movie detail
│   ├── MovieForm.jsx           # Form to add new movies
│   └── ErrorPage.jsx           # 404 error page
├── data/
│   └── directors.json          # Sample data
├── App.jsx                     # Main routing configuration
├── App.css                     # App styling
└── index.js                    # Entry point
```

## Routing Structure
```
/directors                          → DirectorList (view all directors)
/directors/:directorId              → DirectorCard (individual director)
/directors/:directorId/movies       → MovieList (director's movies)
/directors/:directorId/movies/:movieId → MovieCard (individual movie)
```

## Key Concepts Implemented

### 1. React Router v6 Setup
- `<BrowserRouter>` wraps the entire app
- `<Routes>` and `<Route>` define URL mappings
- `index` routes handle default paths

### 2. Nested Routing
- Directors route has nested routes for individual directors
- Director detail has nested routes for movies
- Hierarchical URL structure mirrors component hierarchy

### 3. Outlet Context
- Parent components share state via `useOutletContext`
- Eliminates prop drilling through multiple levels
- Enables child components to access and modify parent state

### 4. Programmatic Navigation
- `useNavigate()` hook redirects after form submissions
- Users are taken to newly created director/movie pages automatically
- Improves user experience and workflow

### 5. Navigation Components
- `<NavLink>` highlights active routes
- `<Link>` provides client-side navigation
- Smooth transitions without full-page reloads

## Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd lab-react-routing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open browser**
   Navigate to `http://localhost:3000`

## Usage

### Viewing Directors
1. Navigate to the "Directors" page
2. Browse all directors in a grid layout
3. Click any director card to view details

### Adding a Director
1. Scroll to the "Add New Director" form
2. Enter director name and biography
3. Click "Add Director"
4. Automatically redirected to new director's page

### Viewing Movies
1. On a director's detail page, see their movie collection
2. Click any movie to view full details

### Adding a Movie
1. Scroll to "Add New Movie" form on director's page
2. Enter movie title, year, genre, and description
3. Click "Add Movie"
4. Automatically redirected to new movie's detail page

## Testing

Run the test suite:
```bash
npm run test
```

Tests cover:
- Route navigation
- Component rendering
- Form submissions
- Outlet context functionality
- Error page display

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Notes
- Components use React hooks for efficient state management
- Context API with useOutletContext prevents unnecessary re-renders
- Client-side routing eliminates server requests for navigation

## Future Enhancements
- Add authentication system
- Integrate with backend API
- Add movie ratings and reviews
- Implement search functionality
- Add director image uploads
- Create favorites/watchlist feature

## Troubleshooting

### Routes not working
- Ensure `<BrowserRouter>` wraps the entire app
- Check route paths match component links
- Clear browser cache and restart dev server

### Data not displaying
- Verify directors.json exists and is valid
- Check component console for errors
- Ensure state is being passed via Outlet context

### Forms not redirecting
- Confirm `useNavigate()` is imported and used
- Verify route paths in navigate() call match defined routes
- Check browser console for navigation errors

---

**Last Updated**: 2026-02-23
**Status**: ✅ Complete & Tested