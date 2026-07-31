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

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import { saveComplaint } from "../services/api";
import { clearComplaintData } from "../redux/complaintSlice";

function ComplaintForm() {

  const dispatch = useDispatch();

  const complaint = useSelector((state) => state.complaint);

  const [mfgDate, setMfgDate] = useState(null);
  const [expDate, setExpDate] = useState(null);
  const [complaintDate, setComplaintDate] = useState(null);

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

      console.log("Sending:", complaintData);

      const response = await saveComplaint(complaintData);

      console.log(response);

      alert("Complaint Saved Successfully!");

    } catch (error) {

      console.error(error);

      alert("Failed to save complaint.");
    }
  };

  return (

    <LocalizationProvider dateAdapter={AdapterDayjs}>

      <Paper
        elevation={3}
        sx={{
          p: 4,
          borderRadius: 3,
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

            <Typography
              variant="h5"
              fontWeight={700}
            >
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
          />

        </Box>

        <Grid container spacing={3}>

          <Grid size={{ xs:12, md:6 }}>
            <TextField
              fullWidth
              label="Complaint Source"
              value={complaint.complaint_source || ""}
              size="small"
            />
          </Grid>

          <Grid size={{ xs:12, md:6 }}>
            <TextField
              fullWidth
              label="Customer Name"
              value={complaint.customer_name || ""}
              size="small"
            />
          </Grid>

          <Grid size={{ xs:12, md:6 }}>
            <TextField
              fullWidth
              label="Product Name"
              value={complaint.product_name || ""}
              size="small"
            />
          </Grid>

          <Grid size={{ xs:12, md:6 }}>
            <TextField
              fullWidth
              label="Product Strength / Grade"
              value={complaint.product_strength || ""}
              size="small"
            />
          </Grid>

          <Grid size={{ xs:12, md:6 }}>
            <TextField
              fullWidth
              label="Batch / Lot Number"
              value={complaint.batch_number || ""}
              size="small"
            />
          </Grid>

          <Grid size={{ xs:12, md:6 }}>
            <DatePicker
              label="Manufacturing Date"
              value={mfgDate}
              onChange={(value)=>setMfgDate(value)}
              slotProps={{
                textField:{
                  fullWidth:true,
                  size:"small"
                }
              }}
            />
          </Grid>

          <Grid size={{ xs:12, md:6 }}>
            <DatePicker
              label="Expiry Date"
              value={expDate}
              onChange={(value)=>setExpDate(value)}
              slotProps={{
                textField:{
                  fullWidth:true,
                  size:"small"
                }
              }}
            />
          </Grid>

          <Grid size={{ xs:12, md:6 }}>
            <TextField
              fullWidth
              label="Quantity Affected"
              value={complaint.quantity_affected || ""}
              size="small"
            />
          </Grid>

          <Grid size={{ xs:12, md:6 }}>
            <TextField
              fullWidth
              label="Complaint Type"
              value={complaint.complaint_type || ""}
              size="small"
            />
          </Grid>

          <Grid size={{ xs:12, md:6 }}>
            <DatePicker
              label="Complaint Date"
              value={complaintDate}
              onChange={(value)=>setComplaintDate(value)}
              slotProps={{
                textField:{
                  fullWidth:true,
                  size:"small"
                }
              }}
            />
          </Grid>
                    <Grid size={12}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Detailed Complaint Description"
              value={complaint.complaint_description || ""}
              placeholder="Awaiting AI extraction..."
            />
          </Grid>

          {/* Initial Severity */}

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              select
              fullWidth
              label="Initial Severity"
              value={complaint.severity || ""}
              size="small"
            >
              <MenuItem value="">
                Select Severity
              </MenuItem>

              <MenuItem value="Low">
                Low
              </MenuItem>

              <MenuItem value="Moderate">
                Moderate
              </MenuItem>

              <MenuItem value="High">
                High
              </MenuItem>

              <MenuItem value="Critical">
                Critical
              </MenuItem>
            </TextField>
          </Grid>

          {/* Priority */}

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              select
              fullWidth
              label="Priority"
              value={complaint.priority || ""}
              size="small"
            >
              <MenuItem value="">
                Select Priority
              </MenuItem>

              <MenuItem value="Low">
                Low
              </MenuItem>

              <MenuItem value="Medium">
                Medium
              </MenuItem>

              <MenuItem value="High">
                High
              </MenuItem>

              <MenuItem value="Urgent">
                Urgent
              </MenuItem>
            </TextField>
          </Grid>

          {/* Buttons */}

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
                onClick={() => {

                  dispatch(clearComplaintData());

                  setMfgDate(null);
                  setExpDate(null);
                  setComplaintDate(null);

                }}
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