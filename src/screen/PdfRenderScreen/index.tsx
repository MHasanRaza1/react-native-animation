import React, { useState } from 'react';
import { View, Text } from 'react-native';
import PdfRender from '../../components/PdfRender';

const PdfScreen = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const pdfSource = {
    uri: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
  };

  return (
    <View style={{ flex: 1 }}>
      <Text>{`Page: ${currentPage} / ${totalPages}`}</Text>

      <PdfRender
        source={pdfSource}
        onPageChange={(page, total) => {
          setCurrentPage(page);
          setTotalPages(total);
        }}
        onLoadProgress={progress => {
          console.log('Loading progress:', Math.round(progress * 100), '%');
        }}
      />
    </View>
  );
};

export default PdfScreen;
