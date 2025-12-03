import React from 'react';
import Pdf from 'react-native-pdf';
import styles from './styles';

interface PdfRenderProps {
  source: { uri: string } | number;
  onPageChange?: (page: number, total: number) => void;
  onLoadProgress?: (progress: number) => void;
}

const PdfRender = ({
  source,
  onPageChange,
  onLoadProgress,
}: PdfRenderProps) => {
  return (
    <Pdf
      source={source}
      onLoadComplete={(page: number) => {
        if (page) onPageChange?.(1, page);
      }}
      onPageChanged={(pages: number, total: number) => {
        onPageChange?.(pages, total);
      }}
      onError={_err => {}}
      onLoadProgress={progress => {
        onLoadProgress?.(progress);
      }}
      style={styles.pdf}
    />
  );
};

export default PdfRender;
