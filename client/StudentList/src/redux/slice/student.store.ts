import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Student, initialStudentState } from '../../type/interface';
import { StudentAPI } from '../../Api/api';

export const fetchStudents = createAsyncThunk('students/fetch', async () => {
    const response = await StudentAPI.getAll();
    console.log("Fetched students:", response);
    return response;
});

export const addStudent = createAsyncThunk(
    'students/add',
    async (data: Omit<Student, 'id'>) => {
        return await StudentAPI.add(data);
    }
);

export const updateStudent = createAsyncThunk(
    'students/update',
    async ({ id, data }: { id: number; data: Partial<Student> }) => {
        return await StudentAPI.update(id, data);
    }
);

export const deleteStudent = createAsyncThunk(
    'students/delete',
    async (id: number) => {
        await StudentAPI.delete(id);
        return id;
    }
);

const initialState: initialStudentState = {
    status: 'idle',
    data: [],
    error: null,
};

const StudentList = createSlice({
    name: 'student',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Fetch Students
        builder
            .addCase(fetchStudents.pending, (state) => {
                state.status = 'pending';
            })
            .addCase(fetchStudents.fulfilled, (state, action) => {
                state.status = 'success';
                state.data = action.payload;
            })
            .addCase(fetchStudents.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || null;
            });

        // Add Student
        builder
            .addCase(addStudent.pending, (state) => {
                state.status = 'pending';
            })
            .addCase(addStudent.fulfilled, (state, action) => {
                state.status = 'success';
                state.data.push(action.payload);
            })
            .addCase(addStudent.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || null;
            });

        // Update Student
        builder
            .addCase(updateStudent.pending, (state) => {
                state.status = 'pending';
            })
            .addCase(updateStudent.fulfilled, (state, action) => {
                state.status = 'success';
                const { id, data } = action.meta.arg;
                const index = state.data.findIndex((s) => s.id === id);
                if (index !== -1)
                    state.data[index] = { ...state.data[index], ...data };
            })
            .addCase(updateStudent.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || null;
            });

        // Delete Student
        builder
            .addCase(deleteStudent.pending, (state) => {
                state.status = 'pending';
            })
            .addCase(deleteStudent.fulfilled, (state, action) => {
                state.status = 'success';
                state.data = state.data.filter((s) => s.id !== action.payload);
            })
            .addCase(deleteStudent.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || null;
            });
    },
});

export default StudentList.reducer;
