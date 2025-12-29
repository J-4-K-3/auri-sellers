import React, { useState, Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { useAppTheme } from "../theme/ThemeProvider";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { colors, spacing, typography } from "../theme/tokens";

const sellerTypes = [
  {
    id: "local",
    title: "Local",
    description:
      "This option is for people or small stores that sell only in their local area. You can sell to customers in your city, town or nearby suburbs.",
  },
  {
    id: "nationwide",
    title: "Nationwide",
    description:
      "This option is for stores or small businesses that can sell products across the whole country. You can also sell to nearby countries if you are able to ship there.",
  },
  {
    id: "global",
    title: "Global",
    description:
      "This option is for companies that can sell and ship products to many countries around the world. It is best for sellers who handle international shipping and deliveries.",
  },
];

const SellerTypeSelectionScreen = ({ username = "there" }) => {
  const navigate = useNavigate();
  const theme = useAppTheme();
  const [selectedType, setSelectedType] = useState(null);

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: theme.background,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      //padding: spacing.m,
    },
    content: {
      maxWidth: "800px",
      width: "100%",
      textAlign: "center",
    },
    title: {
      fontSize: typography.title.fontSize,
      fontWeight: typography.title.fontWeight,
      marginBottom: spacing.lg,
    },
    introduction: {
      fontSize: typography.body.fontSize,
      lineHeight: 1.2,
      marginBottom: spacing.lg,
      maxWidth: "500px",
      marginLeft: "auto",
      marginRight: "auto",
    },
    options: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.lg,
      justifyContent: "space-between",
      marginBottom: spacing.xxl,
    },
    optionCard: {
      width: "280px",
      minHeight: "300px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      //cursor: 'pointer',
    },
    optionTitle: {
      fontSize: typography.body.fontSize,
      fontWeight: typography.body.fontWeight,
      margin: `${spacing.md}px 0`,
    },
    optionDescription: {
      fontSize: typography.caption.fontSize,
      lineHeight: 1.3,
      marginBottom: spacing.lg,
      flex: 1,
    },
    selectButton: {
      marginTop: "auto",
    },
    vsText: {
      color: theme.subText,
      fontSize: typography.caption.fontSize,
      fontWeight: "bold",
      margin: `0 ${spacing.md}px`,
    },
    continueButton: {
      marginBottom: spacing.lg,
      width: "50%",
    },
    footer: {
      fontSize: typography.caption.fontSize,
      fontStyle: "italic",
    },
  };

  const handleSelect = (typeId) => {
    setSelectedType(typeId);
  };

  const handleContinue = () => {
    if (selectedType) {
      // Navigate to questionnaire screen with selected type
      console.log("Selected:", selectedType);
      navigate("/questionnaire", { state: { sellerType: selectedType } });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={{ ...styles.title, color: theme.text }}>
          Welcome to Auri Shop
        </h1>
        <p style={{ ...styles.introduction, color: theme.subText }}>
          Hey {username}, whether you are a beginner or a professional, we’ve
          got you covered. Just tell us what kind of seller you are and we’ll
          take care of the rest. In the future, you may also get the opportunity
          to work with us as a partner, so keep an eye out.
        </p>

        <div style={styles.options}>
          {sellerTypes.map((type, index) => (
            <Fragment key={type.id}>
              <Card
                style={{
                  ...styles.optionCard,
                  borderColor:
                    selectedType === type.id ? colors.teal : theme.border,
                  borderWidth: selectedType === type.id ? 2 : 1,
                }}
              >
                <h3 style={{ ...styles.optionTitle, color: theme.text }}>
                  {type.title}
                </h3>
                <p
                  style={{ ...styles.optionDescription, color: theme.subText }}
                >
                  {type.description}
                </p>
                <Button
                  title="Select"
                  onPress={() => handleSelect(type.id)}
                  variant={selectedType === type.id ? "primary" : "ghost"}
                  style={styles.selectButton}
                />
              </Card>
              {index < sellerTypes.length - 1 && (
                <div style={styles.vsText}>or</div>
              )}
            </Fragment>
          ))}
        </div>

        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={!selectedType}
          style={styles.continueButton}
        />

        <p style={{ ...styles.footer, color: theme.subText }}>
          No API currently available
        </p>
      </div>
    </div>
  );
};

export default SellerTypeSelectionScreen;
