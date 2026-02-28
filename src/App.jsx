import { useState } from "react"
import InputForm from "./components/InputForm"
import axios from "axios"
import DisplayTable from "./components/DisplayTable"

const App = () => {
  const defaultFormData = {
    name: "",
    email: "",
    phone: "",
    imgUrl: "https://images.icon-icons.com/3446/PNG/512/profile_user_avatar_people_icon_219228.png"
  }

  const [formData, setFormData] = useState(defaultFormData)

  const handleAddUser = async () => {
    try {
      await axios.post("http://localhost:3000/users", formData)
      return;
    } catch (error) {
      return error;
    }
  }



  return (
    <div className="px-4">
      {/* App */}
      <InputForm formData={formData} handleAddUser={handleAddUser} setFormData={setFormData} />
      <DisplayTable />
    </div>
  )
}

export default App
