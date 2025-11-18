import React from 'react'
import { NavLink } from 'react-router-dom'
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Paper,
  useTheme
} from '@mui/material'

const AboutPreview = () => {
  const theme = useTheme()
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, background: 'linear-gradient(180deg, #f7fbff 0%, #eef6ff 100%)' }}>
      <Container maxWidth="lg">
        <Paper
          elevation={6}
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: 3,
            overflow: 'hidden',
            background: `linear-gradient(135deg, ${theme.palette.primary.light}20 0%, rgba(255,255,255,0.6) 60%)`
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  mb: 2,
                  color: theme.palette.text.primary
                }}
              >
                We build fintech & digital infrastructure that connects businesses with the future.
              </Typography>

              <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, maxWidth: 680 }}>
                Pivora develops payment infrastructure and financial products designed for scale, security,
                and developer-first integration. Trusted by businesses aiming to modernize payments
                and expand globally.
              </Typography>

              <Button
                component={NavLink}
                to="/about"
                variant="contained"
                size="large"
                sx={{
                  textTransform: 'none',
                  fontWeight: 700,
                  borderRadius: 2,
                  boxShadow: '0 8px 24px rgba(25,118,210,0.18)'
                }}
              >
                Learn More
              </Button>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-end' } }}>
                <Box
                  sx={{
                    width: { xs: 220, md: 260 },
                    height: { xs: 140, md: 180 },
                    borderRadius: 3,
                    background: 'linear-gradient(135deg,#fff,#f3f6ff)',
                    boxShadow: '0 12px 40px rgba(16,24,40,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 2
                  }}
                >
                  <svg width="86" height="86" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="3" width="22" height="14" rx="2" stroke="#3b82f6" strokeWidth="1.5" />
                    <path d="M3 21h18" stroke="#93c5fd" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="8" cy="10" r="1" fill="#3b82f6" />
                    <circle cx="16" cy="10" r="1" fill="#3b82f6" />
                  </svg>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  )
}

export default AboutPreview