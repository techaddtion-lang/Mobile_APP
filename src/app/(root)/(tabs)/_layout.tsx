
import { Platform, Text } from "react-native";
import { Tabs } from "expo-router";
import { useUserStore } from "../../../../store/userStore";
import { NativeTabs } from "expo-router/native-tabs";
import { useUserSync } from "../../../../hooks/useUserSync";

function AndroidTabs() {
  const isAdmin = useUserStore((state) => state.isAdmin);

  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: "#2563eb",
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>⌂</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>⌕</Text>
          ),
        }}
      />

      {isAdmin && (
        <Tabs.Screen
          name="create"
          options={{
            title: "Add Property",
            tabBarIcon: ({ color, size }) => (  
              <Text style={{ color, fontSize: size }}>＋</Text>
            ),
          }}
        />
      )}

      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>♥</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Text style={{ color, fontSize: size }}>●</Text>
          ),
        }}
      />
    </Tabs>
  )
}

    // <NativeTabs>

    //   <NativeTabs.Trigger name="index">
    //     <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
    //     <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
    //   </NativeTabs.Trigger>


    //   <NativeTabs.Trigger name="search">
    //     <NativeTabs.Trigger.Icon sf="magnifyingglass" md="search" />
    //     <NativeTabs.Trigger.Label>Search</NativeTabs.Trigger.Label>
    //   </NativeTabs.Trigger>

    //   {/* create property  */}
    //   {isAdmin && (
    //     <NativeTabs.Trigger name="create">
    //       <NativeTabs.Trigger.Icon sf="gearshape.fill" md="settings" />
    //       <NativeTabs.Trigger.Label>Add Property</NativeTabs.Trigger.Label>
    //     </NativeTabs.Trigger>
    //   )}


    //   <NativeTabs.Trigger name="saved">
    //     <NativeTabs.Trigger.Icon sf="heart.fill" md="favorite" />
    //     <NativeTabs.Trigger.Label>Saved</NativeTabs.Trigger.Label>
    //   </NativeTabs.Trigger>

    //   <NativeTabs.Trigger name="profile">
    //     <NativeTabs.Trigger.Icon sf="person.fill" md="person" />
    //     <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
    //   </NativeTabs.Trigger>


    // </NativeTabs>
  



function IOSTabs() {

  const isAdmin = useUserStore((state) => state.isAdmin);
  return (
    <NativeTabs>

      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon sf="house.fill" md="home" />
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>


      <NativeTabs.Trigger name="search">
        <NativeTabs.Trigger.Icon sf="magnifyingglass" md="search" />
        <NativeTabs.Trigger.Label>Search</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      {/* create property  */}
      {isAdmin && (
        <NativeTabs.Trigger name="create">
          <NativeTabs.Trigger.Icon sf="gearshape.fill" md="settings" />
          <NativeTabs.Trigger.Label>Add Property</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      )}


      <NativeTabs.Trigger name="saved">
        <NativeTabs.Trigger.Icon sf="heart.fill" md="favorite" />
        <NativeTabs.Trigger.Label>Saved</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Icon sf="person.fill" md="person" />
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>


    </NativeTabs>
  );
}


export default function TabsLayout() {
  useUserSync();

  return Platform.OS === "android" ? <AndroidTabs /> : <IOSTabs />;
}