import VapiOverlay from "@/components/VapiOverlay";
import { getArticles } from "@/utils/api";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "@tanstack/react-query";
import { Link } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useMMKVBoolean } from "react-native-mmkv";
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

const dummyHeros = [
  {
    text: "Home when you are away",
    color: "#000fff",
  },
  {
    text: "New tech, new possibilities",
    color: "#00ff00",
  },
  {
    text: "Fancy tech, good prices",
    color: "#00000f",
  },
];

export default function Index() {
  const {
    data: articles,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["articles"],
    queryFn: async () => await getArticles(),
  });

  // console.log("arti", articles);
  const [showOverlay, setShowOverlay] = useMMKVBoolean("vapi.overlay");
  const scrollOffset = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      console.log(event.contentOffset.y);
      if (event.contentOffset.y > 50) {
        scrollOffset.value = 50 - event.contentOffset.y;
      } else {
        scrollOffset.value = 0;
      }
    },
  });

  const scrollStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: scrollOffset.value }],
    };
  });
  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size={"large"} />
        <Text>Loading...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View>
        <Text>
          Error loading articles:
          {error instanceof Error ? error.message : "Unknown error"}
        </Text>
      </View>
    );
  }

  return (
    <>
      {showOverlay && <VapiOverlay />}
      <Animated.ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="absolute top-[125px] bg-dark h-14 w-full left-0"
        contentContainerClassName={"flex-1 flex-row  items-center p-4 gap-4"}
        style={scrollStyle}
      >
        <View className="flex-row items-center">
          <Ionicons name="location-outline" size={20} className="text-white" />
          <Text className="text-white text-lg font-semibold">48163</Text>
        </View>
        {["Alexa Lists", "Prime", "Video", "Music"].map((item, index) => (
          <TouchableOpacity key={index}>
            <Text className="text-white text-md font-semibold">{item}</Text>
          </TouchableOpacity>
        ))}
      </Animated.ScrollView>

      <Animated.FlatList
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        data={[1]}
        style={{
          zIndex: -1,
        }}
        contentContainerStyle={{
          paddingTop: 170,
        }}
        ListHeaderComponent={
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            className="flex-1 mb-10"
          >
            {dummyHeros.map((hero, index) => (
              <View
                key={index}
                style={{
                  width: Dimensions.get("window").width,
                  height: 250,
                  backgroundColor: hero.color,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text className="text-white text-3xl font-bold ">
                  {hero.text}
                </Text>
              </View>
            ))}
          </ScrollView>
        }
        renderItem={() => (
          <View className="mx-4">
            {articles && (
              <FlatList
                data={articles}
                keyExtractor={(item, index) => index.toString()}
                ListHeaderComponent={() => (
                  <Text className="text-2xl font-bold mb-4">
                    Top picks for you
                  </Text>
                )}
                renderItem={({ item }) => (
                  <Link
                    href={`/(tabs)/${item.id}`}
                    asChild
                    style={{ marginBottom: 10 }}
                  >
                    <TouchableOpacity className="flex-row items-center gap-4 flex-wrap">
                      <Image
                        source={{ uri: item.imageUrl }}
                        className="rounded-lg w-28 h-28"
                      />
                      <View className="flex-1">
                        <Text className="text-lg font-bold">{item.title}</Text>
                        <Text className="text-sm text-gray-500">
                          {item.description}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </Link>
                )}
              />
            )}
          </View>
        )}
      />
    </>
  );
}
