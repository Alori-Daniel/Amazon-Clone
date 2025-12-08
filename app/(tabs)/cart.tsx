import VapiOverlay from "@/components/VapiOverlay";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useMMKVBoolean } from "react-native-mmkv";

const Page = () => {
  const [showOverlay, setShowOverlay] = useMMKVBoolean("vapi.overlay");

  return (
    <>
      {showOverlay && <VapiOverlay />}

      <View>
        <Text>Page</Text>
      </View>
    </>
  );
};

export default Page;

const styles = StyleSheet.create({});
