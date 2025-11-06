# Riyadh Metro — Frontend (React + Vite)

This is the frontend for the *Riyadh Metro* project.  
It’s a responsive web app built with React that lets users explore metro lines, stations, nearby places, and community posts — all connected to the Django backend.  
The goal was to create a clean, easy-to-use interface that works smoothly on both laptop and mobile screens.

---

## Tech Stack
- React (Vite)
- React Router v6
- HTML, CSS, and basic JavaScript
- Fetch API for backend calls
- JWT Authentication
- Leaflet (used for map & location features)

---

## Backend Repository
[Riyadh Metro Backend ](https://git.generalassemb.ly/nawaalqahtani/RUH-Metro-frontend)

---

## Routing Table

*Main Routes*

| Path | Page | Description |
|------|------|-------------|
| / | Welcome Page | Intro animation + "Get Started" |
| /home | Home Page | Main dashboard with metro options |
| /login | Login Page | Sign in using JWT |
| /register | Register Page | Create a new account |
| /lines | Lines Page | List of metro lines |
| /lines/:lineId/stations | Line Stations | Stations belonging to a specific line |
| /stations | Stations Page | All stations with filter and nearest station |
| /stations/:stationId | Station Detail | Details about a specific station |
| /categories | Categories Page | List of place categories |
| /categories/:id | Category Detail | Places under that category |
| /places | Places Page | Explore all places |
| /places/add | Add Place | Add a new place (Auth) |
| /places/:id | Place Detail | Details of a specific place |
| /posts | Posts Page | List of community posts |
| /posts/add | Add Post | Add a post (Auth) |
| /posts/:id | Post Detail | Post details and comments |
| /explore | Explore Feed | Main feed (posts + likes + comments) |
| /explore/:id | Explore Detail | Single post detail view |
| * | 404 Page | Not found |

---

## IceBox Features

- *Profile Page* — where users can see their posts, saved places, and info.  
- *Notification System* — alerts about new posts, crowded stations, or updates.  
- *AI Chatbot* — helps users with questions like “Which station should I stop at?” or “What’s near me right now?”.  
- *Dark/Light Mode* — option for user theme preferences.  
- *Search & Filters* — smarter explore section for posts and places.  
- *Map Enhancements* — live route tracking and nearby attractions.  
- *Multi-language Support (AR/EN)* — full bilingual interface in the future.  

