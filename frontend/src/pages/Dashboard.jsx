import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";

import ComplaintForm from "../components/ComplaintForm";
import AIAssistant from "../components/AIAssistant";

function Dashboard() {
  return (
    <Box
      sx={{
        width: "100%",
        p: 3,
      }}
    >
      <Grid
        container
        spacing={3}
        sx={{
          alignItems: "flex-start",
        }}
      >
        <Grid size={{ xs: 12, lg: 8 }}>
          <ComplaintForm />
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <AIAssistant />
        </Grid>
      </Grid>
    </Box>
  );
}

export default Dashboard;