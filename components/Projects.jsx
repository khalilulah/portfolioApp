import { Image } from "expo-image";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import styles from "../assets/styles/style";
const Projects = () => {
  const Projects = [
    {
      id: 1,
      title: "parent-teacher App",
      cover: `https://picsum.photos/seed/behance1/600/400`,
      tools: ["React native", "firebase", "node.js", "mongoDb"],
      likes: Math.floor(Math.random() * 1200),
      views: Math.floor(Math.random() * 20000),
      description:
        "A seamless communication platform connecting teachers with parents",
    },
    {
      id: 2,
      title: "Ryde",
      cover: `https://picsum.photos/seed/behance2/600/400`,
      tools: ["React native", "clerk", "node.js", "mongoDb"],
      likes: Math.floor(Math.random() * 1200),
      views: Math.floor(Math.random() * 20000),
      description: "Online taxi platform connecting users with drivers",
    },
    {
      id: 3,
      title: "Shop'nGo",
      cover: `https://picsum.photos/seed/behance3/600/400`,
      tools: ["React native", "node.js", "mongoDb"],
      likes: Math.floor(Math.random() * 1200),
      views: Math.floor(Math.random() * 20000),
      description: "E-commerce mobile application for online shopping",
    },
    {
      id: 4,
      title: "Dua list",
      cover: `https://picsum.photos/seed/behance4/600/400`,
      tools: ["React native"],
      likes: Math.floor(Math.random() * 1200),
      views: Math.floor(Math.random() * 20000),
      description:
        "A seamless communication platform connecting teachers with parents",
    },
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Projects</Text>
      <FlatList
        data={Projects}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => openProject(item)}
          >
            <Image source={{ uri: item.cover }} style={styles.cardImage} />
            <View style={styles.cardBody}>
              <Text numberOfLines={1} style={styles.cardTitle}>
                {item.title}
              </Text>
              <Text numberOfLines={1} style={styles.cardTools}>
                {item.tools.join(" • ")}
              </Text>
              <View style={styles.cardMeta}>
                <Text style={styles.metaText}>❤ {item.likes}</Text>
                <Text style={styles.metaText}>👁 {item.views}</Text>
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
