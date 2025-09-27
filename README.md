# User Explorer App

A simple React app that fetches users from JSONPlaceholder and displays them with search, loading and error states.

## Scripts
- `npm start` — Start dev server at http://localhost:3000
- `npm run build` — Create production build in `dist/`

## Tech
- React 18
- Axios
- Webpack + Babel

## Folder Structure
- `src/` — App.jsx, UserList.jsx, UserCard.jsx, index.js
- `public/` — index.html

## Features
- Fetch users in `useEffect`
- Manage `users`, `loading`, `error`, `search` with `useState`
- Conditional rendering
- Prop drilling: App → UserList → UserCard
- Real-time search
