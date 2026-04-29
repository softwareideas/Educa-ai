import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function Onboarding() {
  const router = useRouter();

  return (
    <View style={styles.container} testID="onboarding-screen">
      <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
        <View style={styles.headerWrap}>
          <Text style={styles.headline} testID="onboarding-headline">
            Build healthy{"\n"}habits with us
          </Text>
        </View>

        <View style={styles.illustrationWrap}>
          <View style={styles.greenPodium} />
          <Image
            source={{
              uri: "https://static.prod-images.emergentagent.com/jobs/a420d124-3f74-4590-a7cf-a7d05cf59cba/images/5787cb7dcb983eff545782b6e8d641d5d3bf2e36ecc97b9782f92b48a1bf82da.png",
            }}
            style={styles.mascot}
            resizeMode="contain"
          />
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.cta}
            onPress={() => router.push("/home")}
            testID="onboarding-get-started-button"
            activeOpacity={0.85}
          >
            <Text style={styles.ctaText}>Get started</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/home")}
            testID="onboarding-have-account-link"
          >
            <Text style={styles.link}>I have an account</Text>
          </TouchableOpacity>

          <Text style={styles.terms}>
            By starting or signing in, you agree{"\n"}to our{" "}
            <Text style={styles.termsLink}>Terms of use</Text>
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0A2463" },
  safe: { flex: 1, paddingHorizontal: 28 },
  headerWrap: { paddingTop: 24 },
  headline: {
    color: "#FFFFFF",
    fontSize: 40,
    fontWeight: "900",
    lineHeight: 46,
    letterSpacing: -1,
  },
  illustrationWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  greenPodium: {
    position: "absolute",
    bottom: 30,
    width: width * 0.7,
    height: 60,
    borderRadius: 200,
    backgroundColor: "#06D6A0",
    opacity: 0.9,
  },
  mascot: {
    width: width * 0.75,
    height: width * 0.75,
  },
  footer: { paddingBottom: 12, alignItems: "center" },
  cta: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 20,
    borderRadius: 999,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  ctaText: {
    color: "#0A2463",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  link: {
    color: "#FFFFFF",
    marginTop: 18,
    fontSize: 15,
    textDecorationLine: "underline",
    fontWeight: "600",
  },
  terms: {
    color: "#C7CEEA",
    fontSize: 12,
    textAlign: "center",
    marginTop: 18,
    lineHeight: 18,
  },
  termsLink: {
    color: "#FFFFFF",
    textDecorationLine: "underline",
    fontWeight: "700",
  },
});
