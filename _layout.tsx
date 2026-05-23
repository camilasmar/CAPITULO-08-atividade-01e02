import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveBackgroundColor: 'green',
        tabBarActiveTintColor: 'black',
        tabBarLabelPosition: 'below-icon',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: () => <MaterialIcons name="home" size={24} color="blue" />,
        }}
      />
      <Tabs.Screen
        name="Portfolio"
        options={{
          title: 'Portfolio',
          headerShown: false,
          tabBarIcon: () => <MaterialIcons name="work" size={24} color="purple" />,
        }}
      />
      <Tabs.Screen
        name="Contato"
        options={{
          title: 'Contato',
          headerShown: false,
          tabBarIcon: () => <MaterialIcons name="person" size={24} color="green" />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{ href: null }}
      />
    </Tabs>
  );
}