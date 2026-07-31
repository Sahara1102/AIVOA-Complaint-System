import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  complaint_source: "",
  customer_name: "",
  product_name: "",
  product_strength: "",
  batch_number: "",
  manufacturing_date: "",
  expiry_date: "",
  quantity_affected: "",
  complaint_type: "",
  complaint_date: "",
  complaint_description: "",
  severity: "",
  priority: "",
  ai_summary: "",
  ai_risk: "",
};

const complaintSlice = createSlice({
  name: "complaint",
  initialState,

  reducers: {
    setComplaintData: (state, action) => {
      return {
        ...state,
        ...action.payload,
      };
    },

    clearComplaintData: () => {
      return {
        ...initialState,
      };
    },
  },
});

export const {
  setComplaintData,
  clearComplaintData,
} = complaintSlice.actions;

export default complaintSlice.reducer;