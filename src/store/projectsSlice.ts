import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"
import projectsData from "../data/projects.json"

export interface Project {
  id: number
  name: string
  description: string
  status: string
}

interface ProjectsState {
  projects: Project[]
  filteredProjects: Project[]
  status: "idle" | "loading" | "succeeded" | "failed"
  error: string | null
}

const initialState: ProjectsState = {
  projects: [],
  filteredProjects: [],
  status: "idle",
  error: null,
}

export const fetchProjects = createAsyncThunk("projects/fetchProjects", async () => {
  // Шын мәнінде API-ға сұраныс жасар едік
  // Бірақ қазір тек мысал үшін жергілікті деректерді қолданамыз
  return new Promise<Project[]>((resolve) => {
    setTimeout(() => {
      resolve(projectsData)
    }, 500)
  })
})

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    filterProjects: (state, action: PayloadAction<string>) => {
      const searchTerm = action.payload.toLowerCase()
      state.filteredProjects = state.projects.filter(
        (project) =>
          project.name.toLowerCase().includes(searchTerm) || project.description.toLowerCase().includes(searchTerm),
      )
    },
    clearFilter: (state) => {
      state.filteredProjects = state.projects
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.status = "loading"
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.projects = action.payload
        state.filteredProjects = action.payload
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.error.message || "Жобаларды жүктеу кезінде қате орын алды"
      })
  },
})

export const { filterProjects, clearFilter } = projectsSlice.actions
export default projectsSlice.reducer
