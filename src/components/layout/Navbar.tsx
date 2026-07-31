import React from 'react';
import { Navbar as ModularNavbar } from '../navbar/Navbar';

interface NavbarProps {
  siteName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ siteName = "TarbiyaHub" }) => {
  return <ModularNavbar siteName={siteName} />;
};
