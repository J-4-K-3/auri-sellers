import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppTheme } from "../theme/ThemeProvider";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { colors, spacing, typography } from "../theme/tokens";

const SellerRules = () => {
  const navigate = useNavigate();
  const theme = useAppTheme();

  const handleUnderstood = () => {
    // Complete onboarding and navigate to seller portal
    localStorage.setItem('onboardingComplete', 'true');
    // Force page reload to ensure state is updated
    setTimeout(() => {
     navigate('/seller-portal');
    }, 100);
  };

  const styles = {
    container: {
      minHeight: "100vh",
      background: `linear-gradient(135deg, ${theme.background}, rgba(57, 182, 179, 0.1))`,
      padding: spacing.lg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    card: {
      maxWidth: "700px",
      width: "100%",
      padding: spacing.xl,
      boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
      borderRadius: "20px",
      background: theme.card,
      maxHeight: "90vh",
      overflowY: "auto",
      // Hide scrollbar like in App.css
      msOverflowStyle: "none",
      scrollbarWidth: "none",
      WebkitOverflowScrolling: "touch",
    },
    title: {
      fontSize: typography.title.fontSize,
      fontWeight: typography.title.fontWeight,
      color: theme.text,
      textAlign: "center",
      marginBottom: spacing.lg,
    },
    subtitle: {
      fontSize: typography.body.fontSize,
      color: theme.subText,
      textAlign: "center",
      marginBottom: spacing.xl,
      lineHeight: 1.4,
    },
    section: {
      marginBottom: spacing.xl,
    },
    sectionTitle: {
      fontSize: typography.body.fontSize,
      fontWeight: typography.body.fontWeight,
      color: colors.error,
      marginBottom: spacing.md,
      display: "flex",
      alignItems: "center",
      gap: spacing.sm,
    },
    restrictedSectionTitle: {
      fontSize: typography.body.fontSize,
      fontWeight: typography.body.fontWeight,
      color: colors.warn,
      marginBottom: spacing.md,
      display: "flex",
      alignItems: "center",
      gap: spacing.sm,
    },
    icon: {
      fontSize: "18px",
      fontWeight: "bold",
    },
    item: {
      fontSize: typography.body.fontSize,
      color: theme.text,
      marginBottom: spacing.sm,
      lineHeight: 1.4,
      paddingLeft: spacing.md,
      position: "relative",
    },
    itemIcon: {
      position: "absolute",
      left: 0,
      top: "2px",
      fontSize: "12px",
    },
    subItem: {
      fontSize: typography.caption.fontSize,
      color: theme.subText,
      marginLeft: spacing.md,
      marginBottom: spacing.xs,
      paddingLeft: spacing.sm,
    },
    button: {
      width: "100%",
      marginTop: spacing.xl,
    },
  };

  const notAllowedItems = [
    "Guns / firearms",
    "Ammunition",
    "Lethal weapons",
    "Drugs & illegal substances",
    "Alcohol & controlled substances",
    "Cars / large vehicles",
    "Real weapons replicas",
    "Dangerous equipment",
    "Counterfeit goods",
    "Stolen items",
    "Adult content/materials",
    "Tobacco products",
    "Fireworks / explosives",
    "Live animals",
    "Human remains / organs",
    "Hazardous chemicals",
    "Prescription medications",
    "Intellectual property infringing items",
  ];

  return (
    <div style={styles.container}>
      <Card style={styles.card} className="scrollable-card">
        <h1 style={styles.title}>Seller Rules & Guidelines</h1>
        <p style={styles.subtitle}>
          Please read and understand these rules before proceeding with your
          seller account
        </p>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>
            <span style={styles.icon}>🚫</span>
            NOT ALLOWED (Hard Block)
          </h2>
          {notAllowedItems.map((item, index) => (
            <div key={index} style={styles.item}>
              <span style={styles.itemIcon}>•</span>
              {item}
            </div>
          ))}
        </div>

        <div style={styles.section}>
          <h2 style={styles.restrictedSectionTitle}>
            <span style={styles.icon}>⚠️</span>
            RESTRICTED / CONDITIONAL
          </h2>

          <div style={styles.item}>
            <span style={styles.itemIcon}>•</span>
            <strong>Food</strong>
            <div style={styles.subItem}>❌ No homemade meals</div>
            <div style={styles.subItem}>
              ✅ Packaged snacks (chips, candy, etc.)
            </div>
            <div style={styles.subItem}>✅ Local only (no shipping)</div>
          </div>

          <div style={styles.item}>
            <span style={styles.itemIcon}>•</span>
            <strong>Health-related items</strong>
            <div style={styles.subItem}>
              Requires manual review (not available yet)
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <p
            style={{
              ...styles.subItem,
              marginLeft: 0,
              fontSize: typography.body.fontSize,
              color: theme.subText,
              textAlign: "center",
              fontStyle: "italic",
            }}
          >
            Note: This list is not exhaustive. We reserve the right to remove
            any items that violate our community guidelines or local laws. If
            you are confused or have any questions or concerns, please contact
            us at{" "}
            <a
              href="mailto:innoxation.tech@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: colors.peach, fontWeight: "500" }}
            >
              here
            </a>
            .
          </p>
          <p
            style={{
              ...styles.subItem,
              marginLeft: 0,
              fontSize: typography.body.fontSize,
              color: theme.subText,
              textAlign: "center",
              fontStyle: "italic",
              marginTop: spacing.xl,
            }}
          >
            By clicking "Understood" you automatically agree to the{" "}
            <a
              href="https://auri-green.vercel.app/terms"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: colors.peach, fontWeight: "500" }}
            >
              Terms and Conditions
            </a>{" "}
            and this policy.
          </p>
        </div>

        <Button
          title="Understood"
          onPress={handleUnderstood}
          style={styles.button}
        />
      </Card>
    </div>
  );
};

export default SellerRules;
