import React, {useCallback, useState} from 'react';
import {SafeAreaView, StatusBar, StyleSheet, View} from 'react-native';
import {BottomNav} from './src/components/BottomNav';
import {properties, Property, ScreenName} from './src/data/demoData';
import {AgentProfileScreen} from './src/screens/AgentProfileScreen';
import {AuthScreen} from './src/screens/AuthScreen';
import {FavoritesScreen} from './src/screens/FavoritesScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {ImageGalleryScreen} from './src/screens/ImageGalleryScreen';
import {InquiryFormScreen} from './src/screens/InquiryFormScreen';
import {MapViewScreen} from './src/screens/MapViewScreen';
import {PropertyDetailsScreen} from './src/screens/PropertyDetailsScreen';
import {PropertyListingScreen} from './src/screens/PropertyListingScreen';
import {SearchFilterScreen} from './src/screens/SearchFilterScreen';
import {SplashScreen} from './src/screens/SplashScreen';
import {UserProfileScreen} from './src/screens/UserProfileScreen';
import {colors} from './src/theme/theme';

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('splash');
  const [selectedProperty, setSelectedProperty] = useState<Property>(properties[0]);

  const navigate = useCallback((next: ScreenName) => setScreen(next), []);
  const openProperty = useCallback((property: Property) => {
    setSelectedProperty(property);
    setScreen('details');
  }, []);

  const content = (() => {
    switch (screen) {
      case 'splash':
        return <SplashScreen onDone={() => navigate('auth')} />;
      case 'auth':
        return <AuthScreen onDone={() => navigate('home')} />;
      case 'home':
        return <HomeScreen navigate={navigate} openProperty={openProperty} />;
      case 'listings':
        return <PropertyListingScreen openProperty={openProperty} />;
      case 'search':
        return <SearchFilterScreen navigate={navigate} />;
      case 'map':
        return <MapViewScreen openProperty={openProperty} />;
      case 'details':
        return <PropertyDetailsScreen property={selectedProperty} navigate={navigate} />;
      case 'gallery':
        return <ImageGalleryScreen property={selectedProperty} navigate={navigate} />;
      case 'favorites':
        return <FavoritesScreen openProperty={openProperty} />;
      case 'agent':
        return (
          <AgentProfileScreen
            property={selectedProperty}
            navigate={navigate}
            openProperty={openProperty}
          />
        );
      case 'inquiry':
        return <InquiryFormScreen property={selectedProperty} navigate={navigate} />;
      case 'profile':
        return <UserProfileScreen navigate={navigate} />;
      default:
        return <HomeScreen navigate={navigate} openProperty={openProperty} />;
    }
  })();

  const showNav = !['splash', 'auth', 'details', 'gallery', 'agent', 'inquiry'].includes(screen);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.app}>{content}</View>
      {showNav ? <BottomNav active={screen} navigate={navigate} /> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: colors.background,
    flex: 1,
  },
  app: {
    flex: 1,
  },
});
