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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  iconPlaceholder: {
    width: 20,
    height: 20,
  },
  iconPlaceholderSmall: {
    width: 16,
    height: 16,
  },
  headerSpacer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    ...getTypographyStyle("4xl", "bold", "normal"),
    color: lightColors.text.primary,
    marginBottom: 4,
  },
  subtitle: {
    ...getTypographyStyle("xs", "regular", "wider"),
    color: lightColors.text.secondary,
    letterSpacing: 2,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    ...getTypographyStyle("xs", "regular", "wider"),
    color: lightColors.text.secondary,
    letterSpacing: 1,
    marginBottom: 16,
  },
  providerList: {
    gap: 12,
  },
  providerItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: lightColors.background,
    borderWidth: 1,
    borderColor: lightColors.border,
  },
  providerContent: {
    flex: 1,
  },
  providerName: {
    ...getTypographyStyle("base", "semibold", "normal"),
    color: lightColors.text.primary,
    marginBottom: 4,
  },
  providerNameSelected: {
    color: lightColors.primary,
  },
  providerSubtitle: {
    ...getTypographyStyle("xs", "regular", "normal"),
    color: lightColors.text.secondary,
  },
  checkmarkContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: lightColors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  failoverBanner: {
    backgroundColor: lightColors.card.background,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: lightColors.card.border,
  },
  failoverText: {
    ...getTypographyStyle("sm", "medium", "normal"),
    color: lightColors.primary,
  },
  applicationItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: lightColors.background,
    borderWidth: 1,
    borderColor: lightColors.border,
  },
  applicationItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  applicationItemText: {
    ...getTypographyStyle("base", "regular", "normal"),
    color: lightColors.text.primary,
  },
  applicationItemValue: {
    ...getTypographyStyle("sm", "regular", "normal"),
    color: lightColors.text.secondary,
    marginRight: 8,
  },
});

