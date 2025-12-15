import React from 'react';
import BasicCSS from './components/BasicCSS';
import CSSModules from './components/CSSModules';
import StyledComponents from './components/StyledComponents';
import TailwindCSS from './components/TailwindCSS';
import ConditionalStyling from './components/ConditionalStyling';
import MaterialUI from './components/MaterialUI';
import './App.css';
import { Typography, Container } from '@mui/material';

function App() {
  return (
    <div className="app">
      <Container maxWidth="lg">
        <Typography 
          variant="h3" 
          component="h1" 
          gutterBottom 
          align="center"
          sx={{ 
            fontWeight: 'bold', 
            color: '#2c3e50',
            marginBottom: '40px',
            paddingTop: '20px'
          }}
        >
          Demo Berbagai Metode Styling di React
        </Typography>

        <div className="demo-section">
          <Typography variant="h4" component="h2" gutterBottom>
            1. Basic CSS
          </Typography>
          <BasicCSS />
        </div>

        <div className="demo-section">
          <Typography variant="h4" component="h2" gutterBottom>
            2. CSS Modules
          </Typography>
          <CSSModules />
        </div>

        <div className="demo-section">
          <Typography variant="h4" component="h2" gutterBottom>
            3. Styled Components
          </Typography>
          <StyledComponents />
        </div>

        <div className="demo-section">
          <Typography variant="h4" component="h2" gutterBottom>
            4. Tailwind CSS
          </Typography>
          <TailwindCSS />
        </div>

        <div className="demo-section">
          <Typography variant="h4" component="h2" gutterBottom>
            5. Conditional Styling
          </Typography>
          <ConditionalStyling />
        </div>

        <div className="demo-section">
          <Typography variant="h4" component="h2" gutterBottom>
            6. Material UI
          </Typography>
          <MaterialUI />
        </div>
      </Container>
    </div>
  );
}

export default App;