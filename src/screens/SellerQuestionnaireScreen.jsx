import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAppTheme } from "../theme/ThemeProvider";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { colors, spacing, typography } from "../theme/tokens";

const SellerQuestionnaireScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useAppTheme();
  const sellerType = location.state?.sellerType || "unknown";

  const [formData, setFormData] = useState({
    storeName: "",
    deliverGoods: "",
    whatMakeSell: "",
    productPricing: "",
    productionCost: "",
    businessScenario: "",
    ownLaptop: "",
    itemsProduced: "",
    storeVision: "",
    newsletter: "",
  });

  const questions = [
    {
      id: "storeName",
      label: "Store name (create one or use last name)",
      type: "text",
      placeholder: "Enter your store name",
    },
    {
      id: "deliverGoods",
      label: "Do you deliver your goods?",
      type: "select",
      options: ["Yes", "No"],
    },
    {
      id: "whatMakeSell",
      label: "What do you make/sell?",
      type: "text",
      placeholder: "Describe your products",
    },
    {
      id: "productPricing",
      label: "Product pricing (budget friendly, pricey, or depends)",
      type: "select",
      options: ["Budget friendly", "Pricey", "Depends"],
    },
    {
      id: "productionCost",
      label: "Production cost amount",
      type: "number",
      placeholder: "Enter amount",
    },
    {
      id: "businessScenario",
      label: "You have 10 laptops that cost $700 each, but their value has dropped to $550. 4 clients want to exchange items with added cash, while 6 want to negotiate R400 each. What will you do?",
      sublabel: "Your answer helps us recommend the best options for your store. There are no right or wrong answers.",
      type: "textarea",
      placeholder: "Enter your response",
    },
    {
      id: "ownLaptop",
      label: "Do you currently own a laptop?",
      type: "select",
      options: ["Yes", "No"],
    },
    {
      id: "itemsProduced",
      label: "How many items do you produce? (specific number)",
      type: "number",
      placeholder: "Enter number",
    },
    {
      id: "storeVision",
      label: "Vision for your store (glimpse description)",
      type: "textarea",
      placeholder: "Describe your vision",
    },
    {
      id: "newsletter",
      label: "Newsletter subscription preference",
      type: "select",
      options: ["Subscribe", "No thanks"],
    },
  ];

  const handleInputChange = (id, value) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = () => {
    // Navigate to rules page
    console.log("Questionnaire submitted:", formData, "Seller type:", sellerType);
    navigate("/rules");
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
      maxWidth: "600px",
      width: "100%",
      padding: spacing.xl,
      boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
      borderRadius: "20px",
      background: theme.card,
    },
    title: {
      fontSize: typography.title.fontSize,
      fontWeight: typography.title.fontWeight,
      color: theme.text,
      textAlign: "center",
      marginBottom: spacing.lg,
    },
    subtitle: {
      fontSize: typography.caption.fontSize,
      color: theme.subText,
      textAlign: "center",
      marginBottom: spacing.xl,
    },
    questionGroup: {
      marginBottom: spacing.lg,
    },
    label: {
      fontSize: typography.body.fontSize,
      fontWeight: typography.body.fontWeight,
      color: theme.text,
      marginBottom: spacing.sm,
      display: "block",
    },
    sublabel: {
      fontSize: typography.caption.fontSize,
      color: theme.subText,
      marginBottom: spacing.sm,
    },
    input: {
      width: "100%",
      padding: spacing.md,
      borderRadius: "16px",
      border: `1px solid ${theme.border}`,
      backgroundColor: theme.card,
      color: theme.text,
      fontSize: typography.body.fontSize,
      marginBottom: spacing.md,
      outline: 'none',
    },
    textarea: {
      width: "100%",
      padding: spacing.md,
      borderRadius: "12px",
      border: `1px solid ${theme.border}`,
      backgroundColor: theme.card,
      color: theme.text,
      fontSize: typography.body.fontSize,
      minHeight: "80px",
      resize: "vertical",
      marginBottom: spacing.md,
    },
    select: {
      width: "100%",
      padding: spacing.md,
      borderRadius: "12px",
      border: `1px solid ${theme.border}`,
      backgroundColor: theme.card,
      color: theme.text,
      fontSize: typography.body.fontSize,
      marginBottom: spacing.md,
    },
    button: {
      width: "100%",
      marginTop: spacing.lg,
    },
  };

  return (
    <div style={styles.container}>
      <Card style={styles.card}>
        <h1 style={styles.title}>Tell us more about your business</h1>
        <p style={styles.subtitle}>
          Help us customize your seller experience for {sellerType} customers
        </p>
        {questions.map((question) => (
          <div key={question.id} style={styles.questionGroup}>
            <label style={styles.label}>{question.label}</label>
            {question.sublabel && (
              <p style={styles.sublabel}>{question.sublabel}</p>
            )}
            {question.type === "text" && (
              <input
                type="text"
                placeholder={question.placeholder}
                value={formData[question.id]}
                onChange={(e) => handleInputChange(question.id, e.target.value)}
                style={styles.input}
              />
            )}
            {question.type === "number" && (
              <input
                type="number"
                placeholder={question.placeholder}
                value={formData[question.id]}
                onChange={(e) => handleInputChange(question.id, e.target.value)}
                style={styles.input}
              />
            )}
            {question.type === "textarea" && (
              <textarea
                placeholder={question.placeholder}
                value={formData[question.id]}
                onChange={(e) => handleInputChange(question.id, e.target.value)}
                style={styles.textarea}
              />
            )}
            {question.type === "select" && (
              <select
                value={formData[question.id]}
                onChange={(e) => handleInputChange(question.id, e.target.value)}
                style={styles.select}
              >
                <option value="">Select an option</option>
                {question.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            )}
          </div>
        ))}
        <Button
          title="Submit Questionnaire"
          onPress={handleSubmit}
          style={styles.button}
        />
      </Card>
    </div>
  );
};

export default SellerQuestionnaireScreen;