// import { Image } from "expo-image";
import { Image, ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "../assets/styles/style.js";
import About from "../components/About.jsx";
import AppText from "../components/AppText.js";
import ContactInfo from "../components/ContactInfo.jsx";
import Projects from "../components/Projects.jsx";
import { useTheme } from "../utils/theme.js";

export default function Index() {
  const { theme, toggleTheme, colors } = useTheme();
  const isDark = theme === "dark";
  return (
    <SafeAreaView style={{ backgroundColor: colors.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.coverWrap}>
          <Image
            source={require("../assets/images/coverImage.jpeg")}
            style={styles.cover}
          />
        </View>
        <View style={styles.container}>
          <View>
            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: -40,
              }}
            >
              <View style={styles.profileWrapper}>
                <Image
                  source={require("../assets/images/IMG_0239.jpg")}
                  style={styles.profileImage}
                />
              </View>
              <TouchableOpacity
                onPress={toggleTheme}
                activeOpacity={0.8}
                style={{ paddingTop: 35 }}
              >
                <View
                  style={[
                    styles.toggleContainer,
                    { backgroundColor: isDark ? "#333" : "#ccc" },
                  ]}
                >
                  <View
                    style={[
                      styles.circle,
                      {
                        left: isDark ? 24 : 2,
                        backgroundColor: isDark ? "#000" : "#fff",
                      },
                    ]}
                  />
                </View>
              </TouchableOpacity>
            </View>
            <AppText weight="Medium" style={{ color: colors.text }}>
              Khalilll
            </AppText>
            <AppText weight="Bold" style={{ color: colors.text }}>
              React Native Developer.{"\n"}Let's collaborate.
            </AppText>
          </View>
          {/* <Image source={"../"}/> */}
          <About />
          <Projects />
          <ContactInfo />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
