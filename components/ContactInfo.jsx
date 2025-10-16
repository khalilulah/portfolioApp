import { Ionicons } from "@expo/vector-icons";
import { Linking, Text, View } from "react-native";
import styles from "../assets/styles/style";

const ContactInfo = () => {
  const handlePress = (url) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.contactContainer}>
      <Text style={styles.header}>Contact Me</Text>

      <View style={styles.infoBox}>
        <Ionicons name="mail-outline" size={20} color="#555" />
        <Text
          style={styles.link}
          onPress={() => handlePress("mailto:alausakhalil@email.com")}
        >
          alausakhalil@email
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Ionicons name="logo-linkedin" size={20} color="#555" />
        <Text
          style={styles.link}
          onPress={() =>
            handlePress(
              "https://www.linkedin.com/in/khalilulahi-alausa-897756323/"
            )
          }
        >
          linkedin.com/in/khalilulahi-alausa
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Ionicons name="logo-github" size={20} color="#555" />
        <Text
          style={styles.link}
          onPress={() => handlePress("https://github.com/khalilulah")}
        >
          github.com/khalilulah
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Ionicons name="call-outline" size={20} color="#555" />
        <Text
          style={styles.link}
          onPress={() => handlePress("tel:+2348012345678")}
        >
          +234 80 101 359 828
        </Text>
      </View>
    </View>
  );
};

export default ContactInfo;
