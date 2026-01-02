import { AppRegistry } from 'react-native';
import RootNavigator from './src/navigation/RootNavigator.js';

const App = () => {
  return <RootNavigator />;
};

AppRegistry.registerComponent('main', () => App);

export default App;