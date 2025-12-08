import { StyledStack } from "@/components/navigation/stack";
import "@/global.css";
import { ClerkLoaded, ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { Ionicons } from "@expo/vector-icons";
import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack, useRouter } from "expo-router";
import { cssInterop } from "nativewind";
import { Text, TouchableOpacity, useColorScheme } from "react-native";

cssInterop(Ionicons, {
  className: {
    target: false,
    nativeStyleToProp: {
      color: true,
    },
  },
});
const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;
if (!publishableKey) {
  throw new Error("Missing publishable key");
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: 60 * 1000,
    },
  },
});
// function VerifyEmailScreen() {}
const InitialLayout = () => {
  const router = useRouter();
  // const { signIn, setActive, isLoaded } = useSignIn();
  // if (isLoaded) {
  //   useEffect(() => {
  //     const handleDeepLink = async (url: any) => {
  //       if (!url.includes("__clerk_status")) {
  //         // This is not a Clerk verification link, so let Expo Router handle it.
  //         return;
  //       }
  //       console.log("Clerk verification url", url);

  //       try {
  //         const { path, queryParams } = Linking.parse(url);
  //         console.log("Path", path);
  //         console.log("QueryParams", queryParams);

  //         const status = queryParams?.__clerk_status;
  //         const createdSessionId =
  //           queryParams?.__clerk_created_session as string;

  //         if (status === "verified" && createdSessionId) {
  //           await setActive({ session: createdSessionId });
  //           console.log("session Created");

  //           // Navigate to the path from the deep link, inside the (tabs) layout
  //           if (path) {
  //             router.push(`/(tabs)/profile`);
  //           }
  //         }
  //       } catch (err) {
  //         console.error(JSON.stringify(err, null, 2));
  //         Alert.alert("Error", "Failed to Sign in");
  //       }
  //     };

  //     // Handle initial URL (if app was closed)
  //     Linking.getInitialURL().then((url) => {
  //       if (url) handleDeepLink(url);
  //     });

  //     // Handle URL when app is already open
  //     const subscription = Linking.addEventListener("url", ({ url }) => {
  //       handleDeepLink(url);
  //     });

  //     return () => subscription.remove();
  //   }, [isLoaded, signIn, setActive, router]);
  // }

  return (
    <StyledStack
      contentClassName="bg-gray-100 dark:bg-dark"
      headerClassName="bg-dark text-white"
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="signIn"
        options={{
          title: "Amazon",
          presentation: "fullScreenModal",
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.dismiss()}>
              <Text className="text-white text-lg">Cancel</Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen
        name="(modal)/rufus"
        options={{
          title: "Rufus",
          headerTintColor: "#000",
          headerStyle: {
            backgroundColor: "#FFF",
          },
          presentation: "formSheet",
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.dismiss()}>
              <Ionicons name="close" size={34} color={"text-gray-400"} />
            </TouchableOpacity>
          ),
          sheetAllowedDetents: [0.45, 0.95],
          sheetInitialDetentIndex: 0,
          sheetGrabberVisible: true,
          contentStyle: {
            backgroundColor: "#fff",
          },
        }}
      />
      <Stack.Screen
        name="(modal)/rufusandroid"
        options={{
          title: "Rufus",
          headerTintColor: "#000",
          headerStyle: {
            backgroundColor: "#FFF",
          },
          presentation: "formSheet",
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.dismiss()}>
              <Ionicons name="close" size={34} color={"text-gray-400"} />
            </TouchableOpacity>
          ),
          sheetAllowedDetents: [0.45, 0.95],
          sheetInitialDetentIndex: 0,
          sheetGrabberVisible: true,
          contentStyle: {
            backgroundColor: "#fff",
          },
        }}
      />
    </StyledStack>
  );
};
export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <ClerkLoaded>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider
            value={colorScheme === "dark" ? DefaultTheme : DefaultTheme}
          >
            <InitialLayout />
          </ThemeProvider>
        </QueryClientProvider>
      </ClerkLoaded>
    </ClerkProvider>
  );
}
