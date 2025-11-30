import React from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import style from './style';
import Header from './Header';
import Footer from './Footer';

interface ScreenProps {
  useScrollView?: boolean;
  showHeader?: boolean;
  headerTitle?: string | React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  shouldHideFooter?: boolean;
  children: React.ReactNode;
  keyboardBehavior?: 'padding' | 'height';
  edges?: Array<'top' | 'right' | 'bottom' | 'left'>;
}

const Screen = ({
  useScrollView = false,
  showHeader = false,
  headerTitle,
  header,
  footer,
  shouldHideFooter = false,
  children,
  ...props
}: ScreenProps) => {
  const inset = useSafeAreaInsets();
  const ContentWrapper = useScrollView ? ScrollView : View;
  return (
    <>
      {showHeader ? header ? header : <Header title={headerTitle} /> : null}
      <SafeAreaView
        mode={Platform.OS === 'ios' ? 'margin' : 'padding'}
        edges={props.edges || ['bottom', 'right', 'left']}
        style={style.safeArea}
      >
        <KeyboardAvoidingView
          behavior={
            props.keyboardBehavior ||
            (Platform.OS === 'ios' ? 'padding' : undefined)
          }
          style={style.contentWrapper}
        >
          <ContentWrapper style={style.scrollContent}>
            {children}
          </ContentWrapper>
          {footer ? (
            <Footer shouldHideFooter={shouldHideFooter}>{footer}</Footer>
          ) : null}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
};

export default Screen;
