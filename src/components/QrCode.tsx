import React from 'react';
import Logo from '../assets/Logo.svg';

interface QRCodeProps {
  data: string;
}

const QRCode: React.FC<QRCodeProps> = () => {
  // Simple QR-like visual representation with logo
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative">
        {/* QR Code Pattern */}
        {/* <svg width="180" height="180" viewBox="0 0 180 180" fill="none"> */}
          {/* Top-left position marker
          <rect x="0" y="0" width="50" height="50" fill="black" />
          <rect x="10" y="10" width="30" height="30" fill="white" />
          <rect x="20" y="20" width="10" height="10" fill="black" />
          
          {/* Top-right position marker */}
          {/* <rect x="130" y="0" width="50" height="50" fill="black" />
          <rect x="140" y="10" width="30" height="30" fill="white" />
          <rect x="150" y="20" width="10" height="10" fill="black" /> */}
          
          {/* Bottom-left position marker */}
          {/* <rect x="0" y="130" width="50" height="50" fill="black" />
          <rect x="10" y="140" width="30" height="30" fill="white" />
          <rect x="20" y="150" width="10" height="10" fill="black" /> */}
          {/* Data pattern (simplified) */}
          {/* {Array.from({ length: 12 }).map((_, row) => 
            Array.from({ length: 12 }).map((_, col) => {
              const shouldFill = (row + col + data.charCodeAt((row * 12 + col) % data.length)) % 3 === 0;
              return shouldFill ? (
                <rect 
                  key={`${row}-${col}`}
                  x={60 + col * 10} 
                  y={10 + row * 10} 
                  width="8" 
                  height="8" 
                  fill="black" 
                />
              ) : null;
            })
          )} */}
          
          {/* {Array.from({ length: 5 }).map((_, row) => 
            Array.from({ length: 12 }).map((_, col) => {
              const shouldFill = (row + col + data.charCodeAt((row * 12 + col + 50) % data.length)) % 2 === 0;
              return shouldFill ? (
                <rect 
                  key={`bottom-${row}-${col}`}
                  x={10 + col * 10} 
                  y={60 + row * 10} 
                  width="8" 
                  height="8" 
                  fill="black" 
                />
              ) : null;
            })
          )} */}
        {/* </svg> */}
        
        {/* Logo in center */}
        <div className="">
         <img src={Logo} alt="" className="" />
        </div>
      </div>
    </div>
  );
};

export default QRCode;