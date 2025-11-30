import React from 'react';
import { Text } from 'react-native';

interface HeaderProps {
  title?: string | React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return <Text>Header</Text>;
};

export default Header;
