import React from 'react';
import { Text } from 'react-native';

interface FooterProps {
  shouldHideFooter?: boolean;
  children: React.ReactNode;
}

const Footer: React.FC<FooterProps> = ({ shouldHideFooter, children }) => {
  return <Text>Footer</Text>;
};

export default Footer;
