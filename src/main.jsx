import { useEffect } from 'react'; import { useLocation } from 'react-router-dom';
import React from 'react';import{createRoot}from'react-dom/client';import{HashRouter}from'react-router-dom';import'bootstrap/dist/css/bootstrap.min.css';import'./App.css';import App from'./App.jsx';import{CareerProvider}from'./context/CareerContext.jsx';
createRoot(document.getElementById('root')).render(<React.StrictMode><HashRouter><ScrollToSection/><CareerProvider><App/></CareerProvider></HashRouter></React.StrictMode>);

function ScrollToSection(){ const location = useLocation(); useEffect(() => { const section = location.state?.section; if(section) requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })); }, [location]); return null; }
