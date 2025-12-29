import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAppTheme } from "../theme/ThemeProvider";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { colors, spacing, typography } from "../theme/tokens";
import { motion, AnimatePresence } from "framer-motion";
import { IoArrowBack } from "react-icons/io5";
import Webcam from "react-webcam";

const SellerSignInScreen = () => {
  const navigate = useNavigate();
  const theme = useAppTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [option1Data, setOption1Data] = useState({
    username: "",
    emails: [],
    country: "",
    post: "",
    description: "",
  });
  const [recordedVideo, setRecordedVideo] = useState(null);
  const webcamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const [recording, setRecording] = useState(false);
  const [recordedChunks, setRecordedChunks] = useState([]);
  const [connectionsInput, setConnectionsInput] = useState("");
  const [submitStatus, setSubmitStatus] = useState("");

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: theme.background,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: spacing.xl,
    },
    content: {
      maxWidth: "400px",
      width: "100%",
      textAlign: "center",
    },
    title: {
      fontSize: typography.display.fontSize,
      fontWeight: typography.display.fontWeight,
      marginBottom: spacing.sm,
    },
    subtitle: {
      fontSize: typography.body.fontSize,
      marginBottom: spacing.xxl,
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: spacing.lg,
      marginBottom: spacing.xxl,
    },
    error: {
      color: colors.error,
      fontSize: typography.caption.fontSize,
      textAlign: "center",
    },
    button: {
      marginTop: spacing.md,
    },
    note: {
      fontSize: typography.caption.fontSize,
    },
    modal: {
      overlay: {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      },
      container: {
        backgroundColor: theme.background,
        padding: spacing.xl,
        borderRadius: "8px",
        maxWidth: "500px",
        width: "90%",
        maxHeight: "100vh",
        overflowY: "auto",
      },
      header: {
        display: "flex",
        alignItems: "center",
        marginBottom: spacing.lg,
      },
      backButton: {
        background: "none",
        border: "none",
        cursor: "pointer",
        marginRight: spacing.md,
      },
      modalTitle: {
        fontSize: typography.display.fontSize,
        fontWeight: typography.display.fontWeight,
        color: theme.text,
      },
      body: {
        marginBottom: spacing.lg,
      },
      options: {
        display: "flex",
        flexDirection: "column",
        gap: spacing.md,
      },
      optionButton: {
        //padding: spacing.lg,
        backgroundColor: theme.surface,
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        textAlign: "left",
        marginTop: 20,
      },
      optionTitle: {
        fontSize: typography.body.fontSize,
        fontWeight: "500",
        color: theme.text,
      },
      optionDesc: {
        fontSize: typography.caption.fontSize,
        color: theme.subText,
      },
      form: {
        display: "flex",
        flexDirection: "column",
        gap: spacing.md,
      },
      warning: {
        color: colors.error,
        fontSize: typography.caption.fontSize,
        fontWeight: "bold",
        marginTop: spacing.md,
        marginBottom: spacing.lg,
      },
    },
  };

  const handleSignIn = async () => {
    setLoading(true);
    setError("");
    // TODO: Implement sign in logic
    // For now, just simulate
    setTimeout(() => {
      setLoading(false);
      navigate("/select-type");
    }, 2000);
  };

  const handleSubmitOption1 = () => {
    if (!option1Data.username || !option1Data.country) {
      setSubmitStatus("Please fill in required fields.");
      return;
    }
    setSubmitStatus(
      "Submission successful. We will review and get back to you."
    );
    // Reset or close
  };

  const startRecording = () => {
    setRecording(true);
    const stream = webcamRef.current.stream;
    mediaRecorderRef.current = new MediaRecorder(stream, {
      mimeType: "video/webm",
    });
    mediaRecorderRef.current.addEventListener("dataavailable", (event) => {
      if (event.data.size > 0) {
        setRecordedChunks((prev) => prev.concat(event.data));
      }
    });
    mediaRecorderRef.current.start();
    setTimeout(() => {
      stopRecording();
    }, 3000); // Auto stop after 3 seconds
  };

  const stopRecording = () => {
    setRecording(false);
    mediaRecorderRef.current.stop();
  };

  const handleSubmitVideo = () => {
    const blob = new Blob(recordedChunks, { type: "video/webm" });
    setRecordedVideo(blob);
    setSubmitStatus("Video submitted successfully.");
  };

  const handleSubmitConnections = () => {
    const lines = connectionsInput
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line);
    if (lines.length < 3) {
      setSubmitStatus("Please provide at least 3 connections.");
      return;
    }
    const hasFamily = lines.some((line) =>
      line.toLowerCase().includes("family")
    );
    if (!hasFamily) {
      setSubmitStatus("Please include at least 1 family member.");
      return;
    }
    // Simulate
    setSubmitStatus(
      "Notifications sent to connections. You will be notified of confirmations."
    );
  };

  const renderModalBody = () => {
    if (!selectedOption) {
      return (
        <>
          <p style={{ marginBottom: 10 }}>
            Select one of the 3 options below that you prefer so we can help you
            get back into your account. All submissions are human reviewed and
            may take up to 48 hours, so bear with us.
          </p>
          <div style={styles.modal.options}>
            <button
              style={styles.modal.optionButton}
              onClick={() => setSelectedOption(1)}
            >
              <div style={styles.modal.optionTitle}>
                OPTION 1 — Describe your account
              </div>
              <div style={styles.modal.optionDesc}>
                Provide details to help locate your account.
              </div>
            </button>
            <button
              style={styles.modal.optionButton}
              onClick={() => setSelectedOption(2)}
            >
              <div style={styles.modal.optionTitle}>
                OPTION 2 — Video-based recovery
              </div>
              <div style={styles.modal.optionDesc}>
                Record a short video to verify your identity.
              </div>
            </button>
            <button
              style={styles.modal.optionButton}
              onClick={() => setSelectedOption(3)}
            >
              <div style={styles.modal.optionTitle}>
                OPTION 3 — Friends & family confirmation
              </div>
              <div style={styles.modal.optionDesc}>
                Get confirmation from your connections.
              </div>
            </button>
          </div>
        </>
      );
    }
    if (selectedOption === 1) {
      return (
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
        >
          <h3>Describe your account</h3>
          <div style={styles.modal.form}>
            <Input
              label="Name in the account (if remembered)"
              value={option1Data.username}
              onChange={(e) =>
                setOption1Data({ ...option1Data, username: e.target.value })
              }
            />
            <Input
              label="Possible email(s)"
              value={option1Data.emails.join(", ")}
              onChange={(e) =>
                setOption1Data({
                  ...option1Data,
                  emails: e.target.value.split(",").map((s) => s.trim()),
                })
              }
              placeholder="email1@example.com, email2@example.com"
            />
            <Input
              label="Country / region"
              value={option1Data.country}
              onChange={(e) =>
                setOption1Data({ ...option1Data, country: e.target.value })
              }
            />
            <textarea
              placeholder="One public post OR activity they remember"
              value={option1Data.post}
              onChange={(e) =>
                setOption1Data({ ...option1Data, post: e.target.value })
              }
              style={{
                padding: spacing.md,
                borderRadius: "12px",
                border: `1px solid ${theme.border}`,
                backgroundColor: theme.card,
                color: theme.text,
                fontSize: typography.body.fontSize,
                minHeight: "100px",
                resize: "vertical",
                marginBottom: spacing.md,
                width: "100%",
              }}
            />
            <p
              style={{
                fontSize: typography.caption.fontSize,
                color: theme.subText,
              }}
            >
              Describe your account as best as you can. A real person will help
              locate it. We don't access private messages or sensitive content.
            </p>
            <Button title="Submit" onPress={handleSubmitOption1} />
          </div>
        </motion.div>
      );
    }
    if (selectedOption === 2) {
      return (
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
        >
          <h3>Video-based recovery</h3>
          <p style={styles.modal.warning}>
            Hard rule (non-negotiable): Make it explicit and unavoidable: 2 or 3
            seconds only
          </p>
          <p style={styles.modal.warning}>
            Say exactly: "Hey Auri, I lost my account."
          </p>
          <p style={styles.modal.warning}>
            {" "}
            Anything longer will not be reviewed. If it's longer than 2-3
            seconds → auto-reject, no human review needed.
          </p>
          {!recordedVideo ? (
            <>
              <Webcam
                ref={webcamRef}
                style={{ width: "100%", borderRadius: "8px" }}
              />
              <Button
                title={recording ? "Stop Recording" : "Start Recording"}
                onPress={recording ? stopRecording : startRecording}
              />
              {recordedChunks.length > 0 && (
                <Button title="Submit Video" onPress={handleSubmitVideo} />
              )}
            </>
          ) : (
            <p>Video recorded and submitted.</p>
          )}
        </motion.div>
      );
    }
    if (selectedOption === 3) {
      return (
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
        >
          <h3>Friends & family confirmation</h3>
          <p style={{ marginBottom: 20 }}>
            Minimum 3 connections, at least 1 marked as family. Confirmation
            must come from in-app notifications, not just email.
          </p>
          <div style={styles.modal.form}>
            <textarea
              placeholder="List at least 3 friends or family members you know on Auri. Enter their names or emails, one per line, followed by ' - friend' or ' - family'. Example:
Jacob - friend
mary@example.com - family"
              value={connectionsInput}
              onChange={(e) => setConnectionsInput(e.target.value)}
              style={{
                padding: spacing.md,
                borderRadius: "12px",
                border: `1px solid ${theme.border}`,
                backgroundColor: theme.card,
                color: theme.text,
                fontSize: typography.body.fontSize,
                minHeight: "150px",
                resize: "vertical",
                marginBottom: spacing.md,
                width: "100%",
              }}
            />
            <Button
              title="Notify Connections"
              onPress={handleSubmitConnections}
            />
          </div>
        </motion.div>
      );
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={{ ...styles.title, color: theme.text }}>Seller Portal</h1>
        <p style={{ ...styles.subtitle, color: theme.subText }}>
          Sign in with your Auri account
        </p>

        <div style={styles.form}>
          <Input
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            keyboardType="email-address"
          />
          <Input
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            secureTextEntry
          />
          <p
            onClick={() => setIsModalOpen(true)}
            style={{
              textAlign: "left",
              color: theme.subText,
              marginBottom: spacing.sm,
              fontWeight: "400",
              cursor: "pointer",
            }}
          >
            Trouble signing in?
          </p>
          {error && <p style={styles.error}>{error}</p>}
          <Button
            title="Sign in"
            //onPress={handleSignIn}
            loading={loading}
            style={[styles.button, { opacity: 0.75 }]}
          />
        </div>

        <p style={{ ...styles.note, color: theme.subText }}>
          Only existing Auri app users can access the seller portal. If you
          don't have an account yet, please download the{" "}
          <a
            href="https://auri-green.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: colors.peach, fontWeight: "500" }}
          >
            Auri app
          </a>{" "}
          first and create an account there.
        </p>
      </div>

      {isModalOpen && (
        <AnimatePresence>
          <motion.div
            style={styles.modal.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              key="modal"
              className="modal-container"
              style={styles.modal.container}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-labelledby="modal-title"
              aria-modal="true"
            >
              <div style={styles.modal.header}>
                {selectedOption && (
                  <button
                    style={styles.modal.backButton}
                    onClick={() => setSelectedOption(null)}
                  >
                    <IoArrowBack size={24} color={theme.text} />
                  </button>
                )}
                <h2 id="modal-title" style={styles.modal.modalTitle}>
                  Can't sign in?
                </h2>
              </div>
              <div style={styles.modal.body}>{renderModalBody()}</div>
              {submitStatus && <p style={styles.error}>{submitStatus}</p>}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default SellerSignInScreen;
