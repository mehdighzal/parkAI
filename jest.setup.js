// jest.setup.js
import 'react-native-gesture-handler/jestSetup';

// Mock per react-native-reanimated
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

// Mock per react-native-maps
jest.mock('react-native-maps', () => {
  const React = require('react');
  const { View } = require('react-native');
  
  const MockMapView = (props) => React.createElement(View, props);
  const MockMarker = (props) => React.createElement(View, props);
  const MockCallout = (props) => React.createElement(View, props);
  const MockPolyline = (props) => React.createElement(View, props);
  
  return {
    __esModule: true,
    default: MockMapView,
    Marker: MockMarker,
    Callout: MockCallout,
    Polyline: MockPolyline,
  };
});

// Mock per expo-location
jest.mock('expo-location', () => ({
  requestForegroundPermissionsAsync: jest.fn(() => Promise.resolve({ status: 'granted' })),
  getCurrentPositionAsync: jest.fn(() => Promise.resolve({
    coords: {
      latitude: 43.7230,
      longitude: 10.3966,
    },
  })),
}));

// Mock per expo-camera
jest.mock('expo-camera', () => ({
  requestCameraPermissionsAsync: jest.fn(() => Promise.resolve({ status: 'granted' })),
}));

// Mock per @react-navigation
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: jest.fn(),
    goBack: jest.fn(),
  }),
  useRoute: () => ({
    params: {},
  }),
}));

// Mock per react-native-paper
jest.mock('react-native-paper', () => {
  const React = require('react');
  const { View, Text } = require('react-native');
  
  return {
    Provider: ({ children }) => React.createElement(View, {}, children),
    Card: ({ children, ...props }) => React.createElement(View, props, children),
    Title: ({ children, ...props }) => React.createElement(Text, props, children),
    Paragraph: ({ children, ...props }) => React.createElement(Text, props, children),
    Button: ({ children, ...props }) => React.createElement(View, props, children),
    Searchbar: ({ ...props }) => React.createElement(View, props),
    Chip: ({ children, ...props }) => React.createElement(View, props, children),
    FAB: ({ ...props }) => React.createElement(View, props),
    Snackbar: ({ ...props }) => React.createElement(View, props),
    TextInput: ({ ...props }) => React.createElement(View, props),
    RadioButton: ({ ...props }) => React.createElement(View, props),
    Divider: ({ ...props }) => React.createElement(View, props),
    List: {
      Item: ({ children, ...props }) => React.createElement(View, props, children),
    },
    Avatar: {
      Image: ({ ...props }) => React.createElement(View, props),
      Icon: ({ ...props }) => React.createElement(View, props),
    },
    Switch: ({ ...props }) => React.createElement(View, props),
    Surface: ({ children, ...props }) => React.createElement(View, props),
    IconButton: ({ ...props }) => React.createElement(View, props),
    ProgressBar: ({ ...props }) => React.createElement(View, props),
  };
});

// Mock per @expo/vector-icons
jest.mock('@expo/vector-icons', () => ({
  Ionicons: 'Ionicons',
}));

// Mock per expo-status-bar
jest.mock('expo-status-bar', () => ({
  StatusBar: 'StatusBar',
}));

// Silence the warning: Animated: `useNativeDriver` is not supported
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
