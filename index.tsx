import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'react-native';
import Contato from '../../src/Telas/Contato';
import Home from '../../src/Telas/Home';
import Portfolio from '../../src/Telas/Portifolio';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="darkblue" />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveBackgroundColor: 'green',
          tabBarActiveTintColor: 'black',
          tabBarLabelPosition: 'beside-icon',
          tabBarLabelStyle: { fontSize: 14 },
        }}
      >
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            headerShown: false,
            tabBarIcon: () => <MaterialIcons name="home" size={20} color="blue" />,
          }}
        />
        <Tab.Screen
          name="Portfolio"
          component={Portfolio}
          options={{
            headerShown: false,
            tabBarIcon: () => <MaterialIcons name="work" size={20} color="blue" />,
          }}
        />
        <Tab.Screen
          name="Contato"
          component={Contato}
          options={{
            headerShown: false,
            tabBarIcon: () => <MaterialIcons name="contact-mail" size={20} color="blue" />,
          }}
        />
      </Tab.Navigator>
    </>
  );
}