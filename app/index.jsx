// import { Image } from "expo-image";
import { Image, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "../assets/styles/style.js";
import About from "../components/About.jsx";
import AppText from "../components/AppText.js";
import ContactInfo from "../components/ContactInfo.jsx";
import Projects from "../components/Projects.jsx";

export default function Index() {
  return (
    <SafeAreaView>
      <ScrollView>
        <View style={styles.coverWrap}>
          <Image
            source={require("../assets/images/coverImage.jpeg")}
            style={styles.cover}
          />
        </View>
        <View style={styles.container}>
          <View>
            <View style={styles.profileWrapper}>
              <Image
                source={require("../assets/images/IMG_0239.jpg")}
                style={styles.profileImage}
              />
            </View>
            <AppText weight="Medium">Khalilll</AppText>
            <AppText weight="Bold">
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
