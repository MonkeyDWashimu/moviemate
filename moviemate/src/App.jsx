import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css';
import Fire from './assets/fire.png'
import Star from './assets/glowing-star.png'
import Party from './assets/partying-face.png'
import Navbar from './components/Navbar/Navbar';
import MovieList from "./components/MovieList/MovieList";
import MovieDetails from "./components/Pages/MovieDetails";
import SearchResults from "./components/Pages/SearchResults"; 
import Login from "./components/Pages/Login";       
import Register from "./components/Pages/Register";
import MovieListLaravel from './components/Pages/MovieListLaravel';
import MovieDetailLaravel from './components/Pages/MovieDetailLaravel';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from "./components/Pages/AdminDashboard";
import SuperAdminDashboard from "./components/Pages/SuperAdminDashboard";
import ClientHome from "./components/Pages/ClientHome"; 
import FilmBloque from "./components/Pages/FilmBloque";
import Abonnements from "./components/Pages/Abonnements";
import MonCompte from "./components/Pages/MonCompte";
import MesListes from "./components/Pages/MesListes";

const App = () => {
  return (
      <BrowserRouter>
      <Routes>
         <Route path="/login" element={<Login />} /> 
        <Route path="/register" element={<Register />} />

        <Route path="/" element={
    <div className='app'>
      <Navbar />
      <MovieList type="popular" title="Popular" emoji={Fire} />
      <MovieList type="top_rated" title="Top Rated" emoji={Star} />
      <MovieList type="upcoming" title="Upcoming" emoji={Party} />
    </div>
  } />
        <Route path="/moviedetails/:id" element={<MovieDetails />} />
        <Route path="/search" element={<SearchResults />} />
        
        <Route path="/myfilms" element={
          <ProtectedRoute>
          <MovieListLaravel />
           </ProtectedRoute>
        } />
        <Route path="/laravelmovie/:id" element={
          <ProtectedRoute>
          <MovieDetailLaravel />
          </ProtectedRoute>
        } />

        <Route path="/superadmin" element={
          <ProtectedRoute adminOnly={true}>
          <SuperAdminDashboard />
          </ProtectedRoute>
       } />

        <Route path="/admin" element={
          <ProtectedRoute adminOnly={true}>
          <AdminDashboard />
          </ProtectedRoute>
        } />

        <Route path="/client" element={
          <ProtectedRoute>
          <ClientHome />
          </ProtectedRoute>
        } />

        <Route path="/bloque/:id" element={
          <ProtectedRoute>
          <FilmBloque />
          </ProtectedRoute>
        } />

        <Route path="/abonnements" element={
           <ProtectedRoute>
           <Abonnements />
           </ProtectedRoute>
         } />

         <Route path="/compte" element={
           <ProtectedRoute>
           <MonCompte />
           </ProtectedRoute>
          } />

          <Route path="/meslistes" element={
            <ProtectedRoute>
            <MesListes />
            </ProtectedRoute>
          } />

      </Routes>
    </BrowserRouter>
    
  );
};
export default App;