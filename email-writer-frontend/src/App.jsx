import { useState, useEffect } from 'react';
import {
  Container,
  TextField,
  Typography,
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  CircularProgress,
  Button
} from '@mui/material';
import axios from 'axios';
import './App.css';

// Import background images directly so Vite bundles and verifies them
import bgLightMobile from './assets/backgrounds/bg-light-mobile.png';
import bgLightTablet from './assets/backgrounds/bg-light-tablet.png';
import bgLightDesktop from './assets/backgrounds/bg-light-desktop.png';
import bgDarkMobile from './assets/backgrounds/bg-dark-mobile.png';
import bgDarkTablet from './assets/backgrounds/bg-dark-tablet.png';
import bgDarkDesktop from './assets/backgrounds/bg-dark-desktop.png';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [screenSize, setScreenSize] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setScreenSize(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getBackgroundImage = () => {
    if (screenSize < 600) {
      return darkMode ? bgDarkMobile : bgLightMobile;
    }
    if (screenSize <= 1024) {
      return darkMode ? bgDarkTablet : bgLightTablet;
    }
    return darkMode ? bgDarkDesktop : bgLightDesktop;
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8080";
      const response = await axios.post(`${apiUrl}/api/email/generate`, {
        emailContent,
        tone
      });

      setGeneratedReply(
        typeof response.data === 'string'
          ? response.data
          : JSON.stringify(response.data)
      );
    } catch (error) {
      setError('Failed to generate email reply. Please try again');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      className={darkMode ? 'app dark-mode' : 'app'}
      style={{
        backgroundImage: darkMode
          ? `linear-gradient(rgba(15, 23, 42, 0.30), rgba(15, 23, 42, 0.30)), url(${getBackgroundImage()})`
          : `linear-gradient(rgba(245, 247, 251, 0.20), rgba(245, 247, 251, 0.20)), url(${getBackgroundImage()})`
      }}
    >
      {/* Theme Toggle */}
      <Box className="theme-toggle-container">
        <Button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </Button>
      </Box>

      <Container maxWidth="md" className="email-app-container">
        {/* Header */}
        <Box className="email-header">
          <Typography variant="h3" component="h1">
            AI Email Reply Generator
          </Typography>
          <Typography>
            Generate professional email replies using AI
          </Typography>
        </Box>

        {/* Main Card */}
        <Box className="email-card">
          {/* Email Content */}
          <TextField
            fullWidth
            multiline
            rows={6}
            variant="outlined"
            label="Original Email Content"
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
            sx={{ mb: 2 }}
          />

          {/* Tone */}
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Tone (Optional)</InputLabel>
            <Select
              value={tone}
              label="Tone (Optional)"
              onChange={(e) => setTone(e.target.value)}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="professional">Professional</MenuItem>
              <MenuItem value="casual">Casual</MenuItem>
              <MenuItem value="friendly">Friendly</MenuItem>
            </Select>
          </FormControl>

          {/* Generate Button */}
          <Button
            className="generate-button"
            variant="contained"
            onClick={handleSubmit}
            disabled={!emailContent || loading}
            fullWidth
          >
            {loading ? <CircularProgress size={24} /> : "Generate Reply"}
          </Button>
        </Box>

        {/* Error */}
        {error && (
          <Typography className="error-message">
            {error}
          </Typography>
        )}

        {/* Generated Reply */}
        {generatedReply && (
          <Box className="generated-section">
            <Typography className="generated-title">
              ✦ Generated Reply
              <span className="ai-badge">AI Generated</span>
            </Typography>

            <TextField
              fullWidth
              multiline
              rows={6}
              variant="outlined"
              value={generatedReply}
              inputProps={{ readOnly: true }}
            />

            <Button
              className="copy-button"
              variant="outlined"
              onClick={() => navigator.clipboard.writeText(generatedReply)}
            >
              Copy to Clipboard
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
}

export default App;