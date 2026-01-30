import React from 'react';
import Logo from '../assets/Logo.svg';

interface QRCodeProps {
  data: string;
}

const QRCode: React.FC<QRCodeProps> = () => {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative">
        <div className="">
         <img src={Logo} alt="" className="" />
        </div>
      </div>
    </div>
  );
};

export default QRCode;