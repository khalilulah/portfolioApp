import { Image } from "expo-image";
import { FlatList, TouchableOpacity, View } from "react-native";
import styles from "../assets/styles/style";
import { useTheme } from "../utils/theme.js";
import AppText from "./AppText";
const Projects = () => {
  const Projects = [
    {
      id: 1,
      title: "Parent-teacher App",
      cover: require(`../assets/images/Screenshot1.jpg`),
      tools: ["React native", "firebase", "node.js", "mongoDb"],
      likes: Math.floor(Math.random() * 1200),
      views: Math.floor(Math.random() * 20000),
      description:
        "A seamless communication platform connecting teachers with parents",
    },
    {
      id: 2,
      title: "Ryde",
      cover: require(`../assets/images/Screenshot2.jpg`),
      tools: ["React native", "clerk", "node.js", "mongoDb"],
      likes: Math.floor(Math.random() * 1200),
      views: Math.floor(Math.random() * 20000),
      description: "Online taxi platform connecting users with drivers",
    },
    {
      id: 3,
      title: "Shop'nGo",
      cover: require(`../assets/images/Screenshot3.jpg`),
      tools: ["React native", "node.js", "mongoDb"],
      likes: Math.floor(Math.random() * 1200),
      views: Math.floor(Math.random() * 20000),
      description: "E-commerce mobile application for online shopping",
    },
    {
      id: 4,
      title: "Dua list",
      cover: require(`../assets/images/Screenshot4.jpg`),
      tools: ["React native"],
      likes: Math.floor(Math.random() * 1200),
      views: Math.floor(Math.random() * 20000),
      description:
        "A seamless communication platform connecting teachers with parents",
    },
  ];

  const { colors } = useTheme();

  return (
    <View style={styles.section}>
      <AppText
        weight="Bold"
        style={[styles.sectionTitle, { color: colors.text }]}
      >
        Projects
      </AppText>

      <FlatList
        data={Projects}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.card }]}
            activeOpacity={0.8}
          >
            <Image source={item.cover} style={styles.cardImage} />
            <View style={styles.cardBody}>
              <AppText
                numberOfLines={1}
                style={[styles.cardTitle, { color: colors.text }]}
              >
                {item.title}
              </AppText>
              <AppText numberOfLines={1} style={styles.cardTools}>
                {item.tools.join(" • ")}
              </AppText>
              <View style={styles.cardMeta}>
                <AppText style={styles.metaText}>❤ {item.likes}</AppText>
                <AppText style={styles.metaText}>👁 {item.views}</AppText>
              </View>
            </View>
          </TouchableOpacity>
        )}
        scrollEnabled={false}
      />
    </View>
  );
};

export default Projects;
