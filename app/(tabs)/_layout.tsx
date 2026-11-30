import "../../global.css";

import { Tabs } from "expo-router";
import { File, MapPin, Scale, UserRound } from "lucide-react-native";

import { LuminaTabBar } from "@/components/lumina-tab-bar";

const TAB_ACTIVE_COLOR = "#3E3E3E";
const TAB_INACTIVE_COLOR = "#A3A3A3";

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <LuminaTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: TAB_ACTIVE_COLOR,
        tabBarInactiveTintColor: TAB_INACTIVE_COLOR,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Mapa",
          tabBarIcon: ({ color }) => <MapPin size={26} color={color} />,
        }}
      />
      <Tabs.Screen
        name="law"
        options={{
          title: "Leis",
          tabBarIcon: ({ color }) => <Scale size={26} color={color} />,
        }}
      />
      <Tabs.Screen
        name="documents"
        options={{
          title: "Documentos",
          tabBarIcon: ({ color }) => <File size={26} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color }) => <UserRound size={26} color={color} />,
        }}
      />
    </Tabs>
  );
}
