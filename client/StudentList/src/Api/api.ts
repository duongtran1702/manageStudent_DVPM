export const SOAP_API = 'http://localhost:5000';

export interface Student {
    id: number;
    name: string;
    age: number;
    gender: string;
    className: string;
}

export const StudentAPI = {
    getAll: async (): Promise<Student[]> => {
        try {
            console.log('🔍 Fetching students from:', `${SOAP_API}/students`);
            const res = await fetch(`${SOAP_API}/students`);
            if (!res.ok)
                throw new Error(`HTTP ${res.status}: Failed to fetch students`);
            const data = await res.json();
            console.log('✅ Students fetched:', data);
            return data;
        } catch (error) {
            console.error('❌ Fetch error:', error);
            return [];
        }
    },

    add: async (data: Omit<Student, 'id'>): Promise<Student> => {
        try {
            console.log('➕ Adding student:', data);
            const res = await fetch(`${SOAP_API}/students`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!res.ok)
                throw new Error(`HTTP ${res.status}: Failed to add student`);
            const result = await res.json();
            console.log('✅ Student added:', result);
            return result;
        } catch (error) {
            console.error('❌ Add error:', error);
            throw error;
        }
    },

    update: async (id: number, data: Partial<Student>): Promise<Student> => {
        try {
            console.log('✏️ Updating student', id, ':', data);
            const res = await fetch(`${SOAP_API}/students/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            if (!res.ok)
                throw new Error(`HTTP ${res.status}: Failed to update student`);
            const result = await res.json();
            console.log('✅ Student updated:', result);
            return result;
        } catch (error) {
            console.error('❌ Update error:', error);
            throw error;
        }
    },

    delete: async (id: number): Promise<{ status: string }> => {
        try {
            console.log('🗑️ Deleting student:', id);
            const res = await fetch(`${SOAP_API}/students/${id}`, {
                method: 'DELETE',
            });
            if (!res.ok)
                throw new Error(`HTTP ${res.status}: Failed to delete student`);
            const result = await res.json();
            console.log('✅ Student deleted:', result);
            return result;
        } catch (error) {
            console.error('❌ Delete error:', error);
            return { status: 'error' };
        }
    },
};
