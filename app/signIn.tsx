import {
  isClerkAPIResponseError,
  useSignIn,
  useSignUp,
} from "@clerk/clerk-expo";
import { zodResolver } from "@hookform/resolvers/zod";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { z } from "zod";
const signInSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Please enter your password"),
});
type SignInForm = z.infer<typeof signInSchema>;

const signIn = () => {
  const { isLoaded: isLoadedSignUp, signUp } = useSignUp();
  const { isLoaded, signIn, setActive } = useSignIn();
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "only1stark@gmail.com", password: "L.Tfkfls1r" },
  });

  const onSubmit = async (data: SignInForm) => {
    if (!isLoaded) return;
    try {
      const signInAttempt = await signIn.create({
        identifier: data.email,
        password: data.password,
      });
      if (signInAttempt.status === "complete") {
        await setActive({
          session: signInAttempt.createdSessionId,
        });
        router.dismissTo("/(tabs)/profile");
      } else {
        // console.log();
      }
    } catch (error) {
      console.log(JSON.stringify(error, null, 2));
      if (isClerkAPIResponseError(error)) {
        const errors = error.errors;
        if (errors[0].code === "form_identifier_not_found") {
          createAccount(data);
        } else {
          Alert.alert("Error", "An error occured while signing in");
        }
      }
    }
  };
  const createAccount = async (data: SignInForm) => {
    if (!isLoadedSignUp) return;

    try {
      const createdUser = await signUp.create({
        emailAddress: data.email,
        password: data.password,
      });

      const redirectUrl = Linking.createURL("/profile");
      await signUp.prepareEmailAddressVerification({
        strategy: "email_link",
        redirectUrl,
      });

      router.dismissTo("/(tabs)/profile");
      Alert.alert("Success", "Check your emails to verify account");
    } catch (error) {
      console.error(JSON.stringify(error, null, 2));
    }
  };
  const signInWithPassKey = async () => {};
  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View className="p-4">
        <Text className="text-2xl font-bold mb-2">
          Sign in or create an account
        </Text>
        <Text className="text-base font-bold mb-2">Enter your email</Text>

        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              className="border border-gray-300 mb-1 rounded-md px-3 py-2 bg-white"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Mobile number or email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          )}
        />
        {errors.email && (
          <Text className="text-red-500 mb-2">{errors.email.message}</Text>
        )}

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              className="border border-gray-300 rounded-md px-3 py-2 bg-white"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="your password"
              secureTextEntry={!showPassword}
              keyboardType="email-address"
              autoCapitalize="none"
              textContentType="password"
              autoCorrect={false}
            />
          )}
        />
        {errors.password && (
          <Text className="text-red-500 mb-2">{errors.password.message}</Text>
        )}
        <TouchableOpacity
          className="flex-row items-center mb-4"
          onPress={() => setShowPassword((prev) => !prev)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: showPassword }}
          testID="show-password-checkbox"
        >
          <View
            className={`w-5 h-5 rounded border border-gray-400 mr-2 items-center justify-center ${showPassword ? "bg-green-100 border-green-6000" : "bg-white"}`}
          >
            {showPassword && <View className="w-3 h-3 bg-green-600 rounded" />}
          </View>
          <Text className="text-base">Show password</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleSubmit(onSubmit)}
          className="bg-yellow-400 rounded-full py-3 items-center mb-4"
        >
          <Text className="text-lg font-medium text-black">Sign In</Text>
        </TouchableOpacity>

        <View className="flex-row items-center mb-4">
          <View className="flex-1 h-px bg-gray-300" />
          <Text className="mx-2 text-gray-500 text-base">Or</Text>
          <View className="flex-1 h-px bg-gray-300" />
        </View>

        <TouchableOpacity
          onPress={signInWithPassKey}
          className="border border-gray-400 rounded-full py-3 items-center mb-4"
        >
          <Text className="text-lg font-medium text-black">
            Sign In with PassKey
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default signIn;

const styles = StyleSheet.create({});
