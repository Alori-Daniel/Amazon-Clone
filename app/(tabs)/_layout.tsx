import CustomTabBar from "@/components/navigation/CustomTabBar";
import { StyledTabs } from "@/components/navigation/tabs";
import SearchBar from "@/components/SearchBar";
import { Ionicons } from "@expo/vector-icons";
import { Tabs, useRouter } from "expo-router";
import React from "react";
import { Platform, StyleSheet } from "react-native";

const Layout = () => {
  const router = useRouter();
  return (
    <StyledTabs
      headerClassName="bg-dark "
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen
        name="(index)"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          header: () => <SearchBar />,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="more"
        options={{
          title: "More",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="menu-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="rufus"
        listeners={() => ({
          tabPress: (e) => {
            e.preventDefault();
            router.push(
              `${Platform.OS === "ios" ? "/(modal)/rufus" : "/(modal)/rufusandroid"}`
            );
          },
        })}
      />
    </StyledTabs>
  );
};

export default Layout;

const styles = StyleSheet.create({});
