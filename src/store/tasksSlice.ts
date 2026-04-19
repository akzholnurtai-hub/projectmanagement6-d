import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"
import tasksData from "../data/tasks.json"

export interface Task {
  id: number
  projectId: number
  title: string
  description?: string
  status: string
}

interface TasksState {
  tasks: Task[]
  status: "idle" | "loading" | "succeeded" | "failed"
  error: string | null
  nextId: number
}

const initialState: TasksState = {
  tasks: [],
  status: "idle",
  error: null,
  nextId: 1000, // Start with a high ID to avoid conflicts with mock data
}

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  // In a real app, we would make an API request
  // But for this example, we're using local data
  console.log("Fetching tasks...")
  return new Promise<Task[]>((resolve) => {
    setTimeout(() => {
      console.log("Tasks fetched:", tasksData)
      resolve(tasksData)
    }, 500)
  })
})

export const updateTaskStatus = createAsyncThunk(
  "tasks/updateTaskStatus",
  async ({ taskId, newStatus }: { taskId: number; newStatus: string }) => {
    // In a real app, we would make an API request
    // But for this example, we're just simulating an API call
    console.log(`Updating task ${taskId} status to ${newStatus}`)
    return new Promise<{ id: number; status: string }>((resolve) => {
      setTimeout(() => {
        console.log(`Task ${taskId} status updated to ${newStatus}`)
        resolve({ id: taskId, status: newStatus })
      }, 300)
    })
  },
)

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    // Direct status update reducer
    updateTaskStatusDirectly: (state, action: PayloadAction<{ taskId: number; newStatus: string }>) => {
      const { taskId, newStatus } = action.payload
      const taskIndex = state.tasks.findIndex((task) => task.id === taskId)
      if (taskIndex !== -1) {
        state.tasks[taskIndex].status = newStatus
      }
    },
    // Add a new task
    addTask: (
      state,
      action: PayloadAction<{ title: string; description?: string; status: string; projectId: number }>,
    ) => {
      const { title, description, status, projectId } = action.payload
      const newTask: Task = {
        id: state.nextId,
        projectId,
        title,
        description,
        status,
      }
      state.tasks.push(newTask)
      state.nextId += 1
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = "loading"
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.tasks = action.payload
        // Find the highest ID to set nextId properly
        const maxId = Math.max(...action.payload.map((task) => task.id), 0)
        state.nextId = maxId + 1
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.error.message || "Failed to load tasks"
      })
      .addCase(updateTaskStatus.fulfilled, (state, action) => {
        const { id, status } = action.payload
        const taskIndex = state.tasks.findIndex((task) => task.id === id)
        if (taskIndex !== -1) {
          state.tasks[taskIndex].status = status
        }
      })
  },
})

export const { updateTaskStatusDirectly, addTask } = tasksSlice.actions
export default tasksSlice.reducer
