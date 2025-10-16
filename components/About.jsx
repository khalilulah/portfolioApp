import { View } from "react-native";
import { useTheme } from "../utils/theme.js";
import AppText from "./AppText";

const About = () => {
  const { colors } = useTheme();
  return (
    <View
      style={{
        marginTop: 15,
        paddingVertical: 10,
      }}
    >
      <AppText weight="Bold" style={{ color: colors.text }}>
        About
      </AppText>
      <AppText
        style={{
          fontSize: 13,
          color: "#666",
        }}
      >
        I’m a React Native developer passionate about building smooth,
        user-friendly mobile experiences. I enjoy turning ideas into functional
        apps using modern tools like Expo.{"\n"}
      </AppText>
    </View>
  );
};

export default About;
