"use client"
import { useEffect } from 'react'

const Location = ({onLocation}) => {
    useEffect(() => {
      
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        onLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (err) => {
        console.error("Location error:", err);
      }
    );
  }, [onLocation]);

  return null; 
  
}

export default Location