import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  Paper,
  Typography,
  Box,
  Button,
  LinearProgress,
  TextField,
  Chip,
} from "@mui/material";

import SmartToyIcon from "@mui/icons-material/SmartToy";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import SendIcon from "@mui/icons-material/Send";

import {
  uploadComplaintPDF,
  uploadComplaintText,
  chatWithAI,
} from "../services/api";

import { setComplaintData } from "../redux/complaintSlice";

function AIAssistant() {
  const dispatch = useDispatch();
  const complaint = useSelector((state) => state.complaint);

  const fileInputRef = useRef(null);

  const [progress, setProgress] = useState(0);

  const [status, setStatus] = useState(
    "AI is waiting for complaint upload..."
  );

  const [chat, setChat] = useState("");

  const [complaintText, setComplaintText] = useState("");

  const [reply, setReply] = useState("");

  const handleBrowse = () => {
    fileInputRef.current.click();
  };

  // -----------------------------
  // Upload PDF
  // -----------------------------
  const handleFileChange = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    try {
      setProgress(20);
      setStatus("Uploading PDF...");

      const response = await uploadComplaintPDF(file);

      console.log("FULL RESPONSE:", response);

      // Backend already returned JSON
      if (response.customer_name !== undefined) {
        dispatch(setComplaintData(response));

        setProgress(100);
        setStatus("Complaint extracted successfully.");

        return;
      }

      // Backend returned raw_response
      let data = response.raw_response || "";

      data = data.replace(/```json/gi, "");
      data = data.replace(/```/g, "");
      data = data.trim();

      const firstBrace = data.indexOf("{");
      const lastBrace = data.lastIndexOf("}");

      if (firstBrace === -1 || lastBrace === -1) {
        throw new Error("AI did not return valid JSON.");
      }

      const jsonString = data.substring(firstBrace, lastBrace + 1);

      console.log("JSON STRING:", jsonString);

      const parsedComplaint = JSON.parse(jsonString);

      dispatch(setComplaintData(parsedComplaint));

      setProgress(100);
      setStatus("Complaint extracted successfully.");
    } catch (error) {
      console.error(error);

      setProgress(0);
      setStatus("Upload failed.");
    }
  };
    // -----------------------------
  // Paste Complaint Text
  // -----------------------------
  const handleTextSubmit = async () => {
    if (!complaintText.trim()) {
      alert("Please paste complaint text.");
      return;
    }

    try {
      setProgress(30);
      setStatus("Analyzing complaint...");

      const response = await uploadComplaintText(complaintText);

      console.log("TEXT RESPONSE:", response);

      // Backend already returned JSON
      if (response.customer_name !== undefined) {
        dispatch(setComplaintData(response));

        setProgress(100);
        setStatus("Complaint extracted successfully.");

        return;
      }

      // Backend returned raw_response
      let data = response.raw_response || "";

      data = data.replace(/```json/gi, "");
      data = data.replace(/```/g, "");
      data = data.trim();

      const firstBrace = data.indexOf("{");
      const lastBrace = data.lastIndexOf("}");

      if (firstBrace === -1 || lastBrace === -1) {
        throw new Error("AI did not return valid JSON.");
      }

      const jsonString = data.substring(firstBrace, lastBrace + 1);

      console.log("JSON STRING:", jsonString);

      const parsedComplaint = JSON.parse(jsonString);

      dispatch(setComplaintData(parsedComplaint));

      setProgress(100);
      setStatus("Complaint extracted successfully.");
    } catch (error) {
      console.error(error);

      setProgress(0);
      setStatus("Extraction failed.");

      alert("Extraction failed.");
    }
  };

  // -----------------------------
  // AI Chat
  // -----------------------------
  const handleSend = async () => {
    try {
      if (!chat.trim()) {
        alert("Please enter a question.");
        return;
      }

      const response = await chatWithAI(chat, complaint);

      console.log("CHAT RESPONSE:", response);

      setReply(response.answer);
    } catch (error) {
      console.error(error);

      alert("Failed to get AI response.");
    }
  };

    return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: 3,
        height: "100%",
      }}
    >
      {/* Header */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <SmartToyIcon color="primary" />

          <Typography variant="h6" fontWeight={700}>
            AI Complaint Intake Assistant
          </Typography>
        </Box>

        <Chip
          label="BETA"
          color="primary"
          size="small"
        />
      </Box>

      {/* Upload PDF */}

      <Box
        sx={{
          border: "2px dashed #c7c7c7",
          borderRadius: 2,
          textAlign: "center",
          p: 4,
        }}
      >
        <CloudUploadIcon
          sx={{
            fontSize: 55,
            color: "#1976d2",
          }}
        />

        <Typography
          sx={{
            mt: 2,
            fontWeight: 500,
          }}
        >
          Drag & Drop Complaint PDF Here
        </Typography>

        <input
          type="file"
          hidden
          accept=".pdf"
          ref={fileInputRef}
          onChange={handleFileChange}
        />

        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={handleBrowse}
        >
          Browse PDF
        </Button>

        <Typography
          variant="caption"
          color="success.main"
          sx={{
            display: "block",
            mt: 2,
          }}
        >
          Supported: PDF • DOCX • TXT • Email
        </Typography>
      </Box>

      {/* OR */}

      <Typography
        align="center"
        sx={{
          my: 3,
          fontWeight: 700,
        }}
      >
        OR
      </Typography>

      {/* Paste Complaint Text */}

      <TextField
        fullWidth
        multiline
        rows={5}
        value={complaintText}
        onChange={(e) => setComplaintText(e.target.value)}
        placeholder="Paste Complaint Email / Text..."
      />

      <Button
        fullWidth
        variant="contained"
        sx={{ mt: 2 }}
        onClick={handleTextSubmit}
      >
        Analyze Text
      </Button>

      {/* Progress */}

      <Typography
        sx={{
          mt: 3,
          mb: 1,
          fontWeight: 700,
        }}
      >
        Extraction Progress
      </Typography>

      <LinearProgress
        variant="determinate"
        value={progress}
      />

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: 1 }}
      >
        {status}
      </Typography>

      {/* AI Chat */}

      <TextField
        fullWidth
        value={chat}
        onChange={(e) => setChat(e.target.value)}
        sx={{ mt: 4 }}
        placeholder="Ask AI about this complaint..."
      />

      <Button
        fullWidth
        variant="contained"
        endIcon={<SendIcon />}
        sx={{ mt: 2 }}
        onClick={handleSend}
      >
        Send
      </Button>
            {/* AI Response */}

      {reply && (
        <Paper
          elevation={1}
          sx={{
            mt: 3,
            p: 2,
            bgcolor: "#f5f5f5",
          }}
        >
          <Typography
            variant="subtitle1"
            fontWeight={700}
          >
            AI Response
          </Typography>

          <Typography
            sx={{
              mt: 1,
              whiteSpace: "pre-wrap",
            }}
          >
            {reply.replace(/\*\*/g, "")}
          </Typography>
        </Paper>
      )}
    </Paper>
  );
}

export default AIAssistant;