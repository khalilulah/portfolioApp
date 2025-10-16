import { Ionicons } from "@expo/vector-icons";
import { Linking, View } from "react-native";
import styles from "../assets/styles/style";
import { useTheme } from "../utils/theme.js";
import AppText from "./AppText";

const ContactInfo = () => {
  const handlePress = (url) => {
    Linking.openURL(url);
  };
  const { colors } = useTheme();

  return (
    <View style={styles.contactContainer}>
      <AppText style={[styles.header, { color: colors.text }]}>
        Contact Me
      </AppText>

      <View style={styles.infoBox}>
        <Ionicons name="mail-outline" size={20} color="#555" />
        <AppText
          style={[styles.link, { color: colors.text }]}
          onPress={() => handlePress("mailto:alausakhalil@email.com")}
        >
          alausakhalil@email
        </AppText>
      </View>

      <View style={styles.infoBox}>
        <Ionicons name="logo-linkedin" size={20} color="#555" />
        <AppText
          style={[styles.link, { color: colors.text }]}
          onPress={() =>
            handlePress(
              "https://www.linkedin.com/in/khalilulahi-alausa-897756323/"
            )
          }
        >
          linkedin.com/in/khalilulahi-alausa
        </AppText>
      </View>

      <View style={styles.infoBox}>
        <Ionicons name="logo-github" size={20} color="#555" />
        <AppText
          style={[styles.link, { color: colors.text }]}
          onPress={() => handlePress("https://github.com/khalilulah")}
        >
          github.com/khalilulah
        </AppText>
      </View>

      <View style={styles.infoBox}>
        <Ionicons name="call-outline" size={20} color="#555" />
        <AppText
          style={[styles.link, { color: colors.text }]}
          onPress={() => handlePress("tel:+2348012345678")}
        >
          +234 80 101 359 828
        </AppText>
      </View>
    </View>
  );
};

export default ContactInfo;
