import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Scene from './Scene.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <>
    {/* Marquee */}
      <div
        style={{
          position: 'fixed',
          top: '0px',
          left: 0,
          width: '100vw',
          pointerEvents: 'none',
          zIndex: 10,
          overflow: 'hidden',
          backgroundColor:"white",
          padding: '2.5vh',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 'max-content',
            whiteSpace: 'nowrap',
            fontSize: '2rem',
            color: "#006be8",
            animation: 'marquee 20s linear infinite',
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontWeight: 'bold',
            verticalAlign: 'middle',
          }}
        >
          {Array(3).fill(0).map((_, i) => (
            <span key={i}>
              &nbsp; MeRT &nbsp;
              <div
                style={{
                  width: '4rem',
                  height: '4rem',
                  backgroundColor: "#006be8",
                  WebkitMaskImage: 'url(/logo.png)',
                  maskImage: 'url(/logo.png)',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  display: 'inline-block',
                  margin: '0 1rem',
                  marginRight: '2rem',
                  verticalAlign: 'middle',
                }}
              />
              EYE MASK &nbsp;
              <div
                style={{
                  width: '4rem',
                  height: '4rem',
                  backgroundColor: "#006be8",
                  WebkitMaskImage: 'url(/logo.png)',
                  maskImage: 'url(/logo.png)',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  display: 'inline-block',
                  margin: '0 1rem',
                  marginRight: '2rem',
                  verticalAlign: 'middle',
                }}
              />
              VISUAL AND AUDIO &nbsp;
              <div
                style={{
                  width: '4rem',
                  height: '4rem',
                  backgroundColor: "#006be8",
                  WebkitMaskImage: 'url(/logo.png)',
                  maskImage: 'url(/logo.png)',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  display: 'inline-block',
                  margin: '0 1rem',
                  marginRight: '2rem',
                  verticalAlign: 'middle',
                }}
              />
            </span>
          ))}
        </div>
      </div>
          <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-33.333%); }
          }
        `}
      </style>
    </>
    <Scene />
  </StrictMode>,
)
