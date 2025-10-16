import { View } from "react-native";
import AppText from "./AppText";

const About = () => {
  return (
    <View style={{ marginTop: 15 }}>
      <AppText weight="Bold">About</AppText>
      <AppText style={{ fontSize: 13, color: "#686363ff" }}>
        I’m a React Native developer passionate about building smooth,
        user-friendly mobile experiences. I enjoy turning ideas into functional
        apps using modern tools like Expo.
      </AppText>
    </View>
  );
};

export default About;
