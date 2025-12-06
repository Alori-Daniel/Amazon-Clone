import {
  SignedIn,
  SignedOut,
  useAuth,
  useSignIn,
  useUser,
} from "@clerk/clerk-expo";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const Page = () => {
  const { isLoaded, isSignedIn, signOut, sessionId: checkID } = useAuth();
  const { isLoaded: isLoadedSignIn, signIn, setActive } = useSignIn();

  const { user } = useUser();
  const router = useRouter();
  const params = useLocalSearchParams<{
    __clerk_status?: string | string[];
    __clerk_created_session?: string | string[];
  }>();
  // console.log("These are params", params);

  const [activating, setActivating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [forceUpdate, setForceUpdate] = useState(0);

  const handledRef = useRef(false);

  const status = Array.isArray(params.__clerk_status)
    ? params.__clerk_status[0]
    : params.__clerk_status;
  const sessionId = Array.isArray(params.__clerk_created_session)
    ? params.__clerk_created_session[0]
    : params.__clerk_created_session;

  useEffect(() => {
    const activateSession = async () => {
      if (!isLoaded || !isLoadedSignIn) return;
      if (handledRef.current) return;

      if (status === "verified" && sessionId) {
        handledRef.current = true;
        console.log("Activating session...");

        setActivating(true);
        setError(null);

        try {
          await setActive({ session: sessionId });
          console.log("✅ Session activated successfully");
        } catch (err: any) {
          console.error("❌ Failed to activate session", err);
          setError(
            "We couldn't finish signing you in. Please request a new link."
          );
        } finally {
          setActivating(false);
        }
      }
    };

    activateSession();
  }, [isLoaded, isLoadedSignIn, router, sessionId, setActive, status]);

  if (!isLoaded || activating) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
        <Text className="mt-3 text-base">
          {activating ? "Finishing sign-in..." : "Loading your session..."}
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <SignedOut>
        {error && (
          <View className="px-8 pt-8">
            <Text className="text-center text-red-500">{error}</Text>
          </View>
        )}
        <View className="pt-10 px-8 items-center">
          <Text className="text-3xl text-center">
            Sign in for the optimal experience
          </Text>
        </View>
        <View className="mt-8 w-full px-8">
          <Link href="/signIn" asChild>
            <TouchableOpacity className="bg-primart py-3 border border-dark rounded-lg">
              <Text className="text-center text-base ">Sign In</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </SignedOut>

      <SignedIn>
        <View className="flex-1 items-center justify-center">
          <Text className="text-xl font-semibold mb-2">
            Hi, {user?.emailAddresses[0].emailAddress || "there"}!
          </Text>
          <TouchableOpacity
            onPress={() => signOut()}
            className="mt-4 bg-yellow-400 rounded-full py-3 px-6"
          >
            <Text className="text-base font-medium text-black">Sign out</Text>
          </TouchableOpacity>
        </View>
      </SignedIn>
    </View>
  );
};

export default Page;

const styles = StyleSheet.create({});
