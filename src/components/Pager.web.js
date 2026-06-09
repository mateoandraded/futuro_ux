import React, { forwardRef, useState, useImperativeHandle, useEffect } from 'react';
import { View } from 'react-native';

const PagerView = forwardRef(({ children, initialPage = 0, style, onPageSelected, onPageScroll }, ref) => {
  const [page, setPage] = useState(initialPage);
  
  useImperativeHandle(ref, () => ({
    setPage: (idx) => {
      setPage(idx);
      if (onPageScroll) {
        onPageScroll({ nativeEvent: { position: idx, offset: 0 } });
      }
      if (onPageSelected) {
        onPageSelected({ nativeEvent: { position: idx } });
      }
    }
  }));
  
  const childArray = React.Children.toArray(children);
  
  return (
    <View style={style}>
      {childArray[page]}
    </View>
  );
});

export default PagerView;
