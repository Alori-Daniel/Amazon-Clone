import React from "react";
import { StyleSheet, Text, View } from "react-native";

const rufusandroid = () => {
  return (
    <View className="flex-1 items-center justify-center px-6 bg-white">
      <Text className="text-lg font-semibold mb-2">Rufus is unavailable</Text>
      <Text className="text-center text-base text-gray-700">
        This feature is currently supported on iOS only.
      </Text>
    </View>
  );
};

export default rufusandroid;

const styles = StyleSheet.create({});
