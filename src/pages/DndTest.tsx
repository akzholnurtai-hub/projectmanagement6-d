"use client"

import type React from "react"

import { useState } from "react"

const items = [
  { id: 1, content: "Тапсырма 1" },
  { id: 2, content: "Тапсырма 2" },
  { id: 3, content: "Тапсырма 3" },
]

const DndTest = () => {
  const [taskItems, setTaskItems] = useState(items)
  const [draggedItem, setDraggedItem] = useState<(typeof items)[0] | null>(null)

  const handleDragStart = (item: (typeof items)[0]) => {
    setDraggedItem(item)
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()

    if (!draggedItem) return

    // Бұл жерде тапсырманың орнын ауыстыру логикасы болуы мүмкін
    console.log("Dropped item:", draggedItem)

    setDraggedItem(null)
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Drag and Drop Тест</h1>

      <div
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          minHeight: "200px",
          marginTop: "20px",
        }}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <h3>Тапсырмалар</h3>

        {taskItems.map((item) => (
          <div
            key={item.id}
            draggable
            onDragStart={() => handleDragStart(item)}
            style={{
              padding: "10px",
              margin: "10px 0",
              backgroundColor: "white",
              border: "1px solid #ddd",
              cursor: "grab",
            }}
          >
            {item.content}
          </div>
        ))}
      </div>

      <div
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          minHeight: "200px",
          marginTop: "20px",
          backgroundColor: "#f5f5f5",
        }}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <h3>Тапсырмаларды осы жерге сүйреп әкеліңіз</h3>
      </div>
    </div>
  )
}

export default DndTest
