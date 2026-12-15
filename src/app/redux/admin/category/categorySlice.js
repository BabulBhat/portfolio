import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Base Url from env file.
const baseurl = process.env.NEXT_PUBLIC_BASE_API_URL;
export const addcategory = createAsyncThunk(
  "category",
  async (userdata, thunkApi) => {
    try {
      const res = await fetch(`${baseurl}/api/admin/category`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userdata),
      });

      const result = await res.json();
      return result;
    } catch (error) {
      return thunkApi.rejectWithValue(error.message);
    }
  },
);

export const getcategory = createAsyncThunk(
  "getcategory",
  async (_, thunkApi) => {
    try {
      const res = await fetch(`${baseurl}/api/admin/category`, {
        method: "GET",
      });
      const result = await res.json();
      return result;
    } catch (error) {
      return thunkApi.rejectWithValue(error.message);
    }
  },
);

export const updatecategory = createAsyncThunk(
  "updatecategory",
  async (userdata, thunkAPI) => {
    console.log(userdata);
    
    try {
      const res = await fetch(`${baseurl}/api/admin/category/${userdata.editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userdata.category),
      });

      const result = await res.json();

      if (!res.ok) {
        return thunkAPI.rejectWithValue(
          result.message || "Category Update Failed"
        );
      }

      return result;

    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const CategorySlice = createSlice({
  name: "Category",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // Add Category
      .addCase(addcategory.pending, (state) => {
        state.loading = true;
      })
      .addCase(addcategory.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(addcategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get Category
      .addCase(getcategory.pending, (state) => {
        state.loading = true;
      })
      .addCase(getcategory.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data ? action.payload : action.payload.data || action.payload;
      })
      .addCase(getcategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update Cateogory
      .addCase(updatecategory.pending, (state) => {
        state.loading = true;
      })
      .addCase(updatecategory.fulfilled, (state, action) => {
        state.loading = false;
      })
      .addCase(updatecategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  },
});

export const {} = CategorySlice.actions;
export default CategorySlice.reducer;
