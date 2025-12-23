import { lightColors } from "../../constants/colors";
import { getTypographyStyle } from "../../constants/typography";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: lightColors.background,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  headerSpacer: {
    flex: 1,
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: lightColors.card.background,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: lightColors.border,
  },
  iconPlaceholder: {
    width: 20,
    height: 20,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 64,
    alignItems: "center",
    justifyContent: "space-around",
  },
  searchContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
    gap: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: lightColors.background,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: lightColors.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    flex: 1,
  },
  searchInput: {
    flex: 1,
    ...getTypographyStyle("base", "regular", "normal"),
    color: lightColors.text.primary,
    padding: 0,
    margin: 0,
  },
  locationButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  locationButtonActive: {
    backgroundColor: lightColors.primary,
  },
  locationButtonInactive: {
    backgroundColor: lightColors.card.background,
  },
  weatherInfoContainer: {
    alignItems: "center",
  },
  cityName: {
    ...getTypographyStyle("2xl", "bold", "normal"),
    color: lightColors.text.primary,
    marginBottom: 8,
  },
  weatherCondition: {
    ...getTypographyStyle("lg", "regular", "normal"),
    color: lightColors.text.secondary,
    letterSpacing: 1,
  },
  temperatureContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  temperatureRow: {
    position: "relative",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  temperature: {
    ...getTypographyStyle("7xl", "bold", "normal"),
    color: lightColors.text.primary,
    lineHeight: 96,
  },
  degreeSymbol: {
    ...getTypographyStyle("4xl", "regular", "normal"),
    color: lightColors.text.primary,
    position: "absolute",
    top: -8,
    right: -12,
  },
  unitSymbol: {
    ...getTypographyStyle("4xl", "regular", "normal"),
    color: lightColors.text.primary,
    position: "absolute",
    top: -8,
    right: -40,
  },
  minMaxContainer: {
    flexDirection: "row",
    gap: 16,
    marginTop: 40,
    width: "80%",
  },
  minMaxCard: {
    flex: 1,
    backgroundColor: lightColors.card.background,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: lightColors.card.border,
    alignItems: "center",
  },
  minMaxLabel: {
    ...getTypographyStyle("sm", "black", "normal"),
    color: lightColors.text.secondary,
    marginBottom: 8,
  },
  minMaxValueContainer: {
    position: "relative",
    alignItems: "center",
  },
  minMaxValue: {
    ...getTypographyStyle("2xl", "bold", "normal"),
    color: lightColors.text.primary,
  },
  minMaxDegreeSymbol: {
    ...getTypographyStyle("lg", "regular", "normal"),
    color: lightColors.text.primary,
    position: "absolute",
    top: -4,
    right: -8,
  },
  minMaxUnitSymbol: {
    ...getTypographyStyle("lg", "regular", "normal"),
    color: lightColors.text.primary,
    position: "absolute",
    top: -4,
    right: -20,
  },
});

