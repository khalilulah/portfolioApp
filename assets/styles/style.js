import { Dimensions, StyleSheet } from "react-native";
import { heightPixel, widthPixel } from "../../utils/responsive";
const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

const imageMargin = widthPixel(2);

const imageWidth = (screenWidth - widthPixel(40) - imageMargin * 4) / 2;
const imageheight = (screenWidth - heightPixel(18) - imageMargin * 4) / 2;
const imageBorderRadius = imageheight / 2;
const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  coverWrap: { height: 160, backgroundColor: "#eee" },

  cover: { width: "100%", height: "100%", resizeMode: "cover" },

  profileWrapper: {
    width: imageWidth,
    height: imageheight,
    borderRadius: imageBorderRadius,
    marginVertical: imageMargin,

    backgroundColor: "white",
    justifyContent: "center",
  },

  profileImage: {
    width: "90%",
    height: "90%",
    alignSelf: "center",
    borderRadius: imageBorderRadius,
  },

  section: { marginTop: 15 },

  sectionTitle: { fontSize: 16, marginBottom: 8 },

  columnWrapper: { justifyContent: "space-between" },

  card: {
    width: (screenWidth - 48) / 2,
    marginBottom: 16,
    borderRadius: 8,
    overflow: "hidden",
    elevation: 2,
  },

  cardImage: { width: "100%", height: 120, resizeMode: "stretch" },

  cardBody: { padding: 10 },

  cardTitle: { fontWeight: "700" },

  cardTools: { color: "#666", fontSize: 12, marginTop: 4 },

  cardMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  metaText: { color: "#666", fontSize: 12 },
  contactContainer: {
    paddingTop: 20,
  },

  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#222",
  },

  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 8,
  },

  link: {
    color: "#007AFF",
    fontSize: 16,
  },
  toggleContainer: {
    width: 50,
    height: 28,
    borderRadius: 20,
    justifyContent: "center",
    position: "relative",
  },
  circle: {
    position: "absolute",
    width: 22,
    height: 22,
    borderRadius: 11,
    top: 3,
  },
});

export default styles;
