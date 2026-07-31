import {
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  MenuItem,
  Box,
  Chip,
} from "@mui/material";
import { saveComplaint } from "../services/api";
import { useState } from "react";
import { useSelector } from "react-redux";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

function ComplaintForm() {
  const [mfgDate, setMfgDate] = useState(null);
  const [expDate, setExpDate] = useState(null);
  const [complaintDate, setComplaintDate] = useState(null);
  const complaint = useSelector((state) => state.complaint);
  const handleSaveComplaint = async () => {
  try {
    const complaintData = {
      ...complaint,

      manufacturing_date:
        complaint.manufacturing_date &&
        complaint.manufacturing_date !== "Not Provided"
          ? complaint.manufacturing_date
          : null,

      expiry_date:
        complaint.expiry_date &&
        complaint.expiry_date !== "Not Provided"
          ? complaint.expiry_date
          : null,

      complaint_date:
        complaint.complaint_date &&
        complaint.complaint_date !== "Not Provided"
          ? complaint.complaint_date
          : null,
    };

    console.log("Sending to backend:", complaintData);

    const response = await saveComplaint(complaintData);

    console.log(response);

    alert("Complaint Saved Successfully!");
  } catch (error) {
    console.error(error);

    alert("Failed to save complaint.");
  }
};
  console.log("Complaint from Redux:", complaint);
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Paper
        elevation={3}
        sx={{
          borderRadius: 3,
          p: 4,
          height: "fit-content",
        }}
      >
        <Box
         sx={{
             display: "flex",
             justifyContent: "space-between",
             alignItems: "center",
             mb: 3,
         }}
>
          <Box>
            <Typography variant="h5" fontWeight={700}>
              Log Customer Complaint
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              API & FDF Quality Assurance Module
            </Typography>
          </Box>

          <Chip
            label="Pending Triage"
            color="warning"
            sx={{
              fontWeight: 600,
            }}
          />
        </Box>

        <Grid
          container
          spacing={3}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              variant="outlined"
              label="Complaint Source"
              value={complaint.complaint_source || ""}
              placeholder="Awaiting AI extraction..."
              size="small"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              variant="outlined"
              label="Customer Name"
              value={complaint.customer_name || ""}
              placeholder="Awaiting AI extraction..."
              size="small"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              variant="outlined"
              label="Product Name"
              value={complaint.product_name || ""}
              placeholder="Awaiting AI extraction..."
              size="small"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              variant="outlined"
              label="Product Strength / Grade"
              value={complaint.product_strength || ""}
              placeholder="Awaiting AI extraction..."
              size="small"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              variant="outlined"
              label="Batch / Lot Number"
              value={complaint.batch_number || ""}
              placeholder="Awaiting AI extraction..."
              size="small"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <DatePicker
              label="Manufacturing Date"
              value={mfgDate}
              onChange={(value) => setMfgDate(value)}
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: "small",
                },
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <DatePicker
              label="Expiry Date"
              value={expDate}
              onChange={(value) => setExpDate(value)}
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: "small",
                },
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              variant="outlined"
              label="Quantity Affected"
              value={complaint.quantity_affected || ""}
              placeholder="Enter Quantity"
              size="small"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              variant="outlined"
              label="Complaint Type"
              value={complaint.complaint_type || ""}
              placeholder="Awaiting AI extraction..."
              size="small"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <DatePicker
              label="Complaint Date"
              value={complaintDate}
              onChange={(value) => setComplaintDate(value)}
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: "small",
                },
              }}
            />
          </Grid>
                    <Grid size={12}>
            <TextField
              fullWidth
              variant="outlined"
              multiline
              rows={4}
              label="Detailed Complaint Description"
              value={complaint.complaint_description || ""}
              placeholder="Awaiting AI extraction..."
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              select
              fullWidth
              variant="outlined"
              label="Initial Severity"
              value={complaint.severity || ""}
              size="small"
            >
              <MenuItem value="">Select Severity</MenuItem>
              <MenuItem value="Low">Low</MenuItem>
              
              <MenuItem value="Moderate">Moderate</MenuItem>
              <MenuItem value="High">High</MenuItem>
              <MenuItem value="Critical">Critical</MenuItem>
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              select
              fullWidth
              variant="outlined"
              label="Priority"
              value={complaint.priority || ""}
              size="small"
            >
              <MenuItem value="">Select Priority</MenuItem>
              <MenuItem value="Low">Low</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="High">High</MenuItem>
              <MenuItem value="Urgent">Urgent</MenuItem>
            </TextField>
          </Grid>

          <Grid size={12}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mt: 3,
              }}
            >
              <Button
                variant="outlined"
                color="inherit"
                size="medium"
              >
                Reset Form
              </Button>

              <Button
                variant="contained"
                size="medium"
                onClick={handleSaveComplaint}
              >
                Save Complaint
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </LocalizationProvider>
  );
}

export default ComplaintForm;