import { useState } from "react";
import { Text, View } from "react-native";

export default function Index() {
  const [data, setData] = useState();

  // useEffect(() => {
  //   console.log(process.env.EXPO_PUBLIC_API_URL);
  //   fetch(`${process.env.EXPO_PUBLIC_API_URL}/articles`)
  //     .then((res) => res.json())
  //     .then((data) => setData(data));
  //   console.log(data);
  // }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text className="text-red-500 ">
        Edit app/index.tsx to edit this screen.
        {process.env.EXPO_PUBLIC_API_URL}
      </Text>
      <Text>{data && JSON.stringify(data, null, 2)}</Text>
    </View>
  );
}
