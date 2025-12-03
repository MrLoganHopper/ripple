import React from 'react';
import { Canvas } from '@react-three/fiber';
import { DirectionalLight, AmbientLight } from 'three';
import Header from './headers.jsx';
import './App.css';




export default function DigiCache() {
   
     return (
              
                  <main
                      style={{
                          margin: 0,
                          padding: 0,
                          boxSizing: 'border-box',
                          background: '#006be8',
                          width: '100vw',
                          minHeight: '100vh',
                          position: 'relative',
                      }}
                  >
                      {/* Background div */}
                      <div
                          style={{
                              zIndex: -2,
                              position: 'fixed',
                              top: 0,
                              left: 0,
                              width: '100vw',
                              height: '200vh', // covers extra scroll
                              backgroundColor: '#006be8',
                          }}
                      ></div>
          
                      {/* Fixed header canvas */}
                      <div
                          style={{
                              position: 'fixed',
                              top: 0,
                              left: 0,
                              width: '100vw',
                              height: '100vh',
                              zIndex: 1,
                          }}
                      >
                          <Canvas
                              camera={{ position: [0, 0.3, 7], fov: 50 }}
                              style={{ width: '100vw', height: '100vh', background: '#006be8' }}
                              
                          >
                              <directionalLight position={[0, 3, 2]} intensity={3} />
                              <ambientLight intensity={0.5} />
                              <Header text="Ripple" color="white" background="#006be8" fontSizing={3} istransparent={true} />
                          </Canvas>
                      </div>
                      
          
                      {/* Scrollable content */}
                      
                      <div
                          style={{
                              color: '#006be8',
                              marginTop: '90vh', // same as canvas height
                              backgroundColor: 'white',
                              width: '100vw',
                              zIndex: 2,
                              padding : '2rem',
                              position: 'relative',
                              fontFamily: 'Helvetica, Arial, sans-serif',
                                  
                              }}
                          >
                              <div style={{ maxWidth: '60vw', margin: '0 auto' }}>
                              <h1 style={{fontWeight: 'bold'}}>RIPPLE IS THE FIRST AND ONLY MeRT TREATMENT ASSISTANCE DEVICE </h1>
                              <br/>
                              <br/>
                              <br/>
                              <br/>
                          
          
            <div style={{ fontWeight: 'bold',  }}><img src='./treatment.png' alt="Treatment" style={{width: '100%', border: '20px solid #006be8', borderRadius: '30px'}}/></div>
            
            <br/><br/>
            <div style={{ textAlign: 'left', fontSize: '2rem' }}>The MeRT Eye Mask enhances each session with precise strobe stimulation and complementary auditory cues to support optimal brainwave engagement. Designed for maximum comfort, its lightweight, cushioned fit helps users relax and get the most out of every treatment.</div>
            <br/><br/>
              <br/><br/>
                <br/><br/>
                  <br/><br/>
              <div style={{ fontWeight: 'bold',  }}><img src='./phone.png' alt="Treatment" style={{width: '100%',  rotate: '270deg'}}/></div>
              <br/><br/>
                <br/><br/>
                  <br/><br/>
              <br/><br/>
              

<div style={{ textAlign: 'left', fontSize: '2rem' }}>For clinics administering MeRT treatment who are looking for ways to maximize treatment effectiveness while minimizing patient stress, Ripple is a wearable eye mask that provides audio/visual supplemental therapies.</div>
            

          
          
         
          
          
                         </div>
                          <br/>
                              <br/>
                              <br/>
                              
                              <br/>
                              
                        
                      </div>
                       <div
                          style={{
                              color: '#006be8',
                              marginTop: '90vh', // same as canvas height
                              backgroundColor: 'white',
                              width: '100vw',
                              zIndex: 2,
                              padding : '2rem',
                              position: 'relative',
                              fontFamily: 'Helvetica, Arial, sans-serif',
                            flexDirection: 'row',
                            display: 'flex',
                              }}
          
                          >
                             <div
                style={{
                  width: '6rem',
                  height: '6rem',
                  backgroundColor: "#006be8",
                  WebkitMaskImage: 'url(/logo.png)',
                  maskImage: 'url(/logo.png)',
                  WebkitMaskRepeat: 'no-repeat',
                  maskRepeat: 'no-repeat',
                  WebkitMaskSize: 'contain',
                  maskSize: 'contain',
                  display: 'inline-block',
                  margin: '0rem',
                  marginRight: '0rem',
                }}
              />
                            <div style={{ marginLeft: '1vw', textAlign: 'left', fontSize: '4rem', fontFamily: 'BankGothic', fontWeight: 'bold'  }}>
                                Ripple
                            </div>
          
                              <div style={{height: '100%', margin: '0 auto' }}>
                                
                                  
                                   </div>
          
                           
                            
                          
                             
                        
          
          
                          </div>
                  </main>
              );
          }