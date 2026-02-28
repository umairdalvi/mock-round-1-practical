import { useState } from "react"

const InputForm = ({ formData, handleAddUser, setFormData }) => {


    const [errors, setErrors] = useState({})

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        setErrors({ ...errors, [e.target.name]: "" })
    }

    const handleErrors = () => {
        const { name, email, phone, imgUrl } = formData
        let errors = {};
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

        if (name.trim().length < 3) errors = { ...errors, name: "Name should be atleast 3 characters" }
        if (!email.trim() || !emailRegex.test(email)) errors = { ...errors, email: "Please enter a valid email" }
        if (!phone.trim() || phone.length < 10 || phone.length > 10) errors = { ...errors, phone: "Please enter a valid phone number" }
        if (!imgUrl.trim()) errors = { ...errors, imgUrl: "Please enter a valid url" }

        setErrors(errors)

        return Object.keys(errors).length === 0
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const valid = handleErrors();
        if (valid) {
            handleAddUser()
        }
    }

    return (
        <form className="max-w-sm mx-auto mt-8" onSubmit={handleSubmit} noValidate>
            <div className="mb-5">
                <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900">Your email</label>
                <input onChange={handleChange} value={formData.name} type="text" id="name" name="name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="John Doe" required />
                {errors.name && <p className="mt-2 text-sm text-red-600"> {errors.name}.</p>}


            </div>
            <div className="mb-5">
                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900">Your email</label>
                <input onChange={handleChange} value={formData.email} type="email" id="email" name="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="name@flowbite.com" required />
                {errors.email && <p className="mt-2 text-sm text-red-600"> {errors.email}.</p>}

            </div>
            <div className="mb-5">
                <label htmlFor="phone" className="block mb-2 text-sm font-medium text-gray-900">Your Phone No.</label>
                <input onChange={handleChange} value={formData.phone} type="number" id="number" name="phone" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                {errors.phone && <p className="mt-2 text-sm text-red-600"> {errors.phone}.</p>}

            </div>
            <div className="mb-5">
                <label htmlFor="imgUrl" className="block mb-2 text-sm font-medium text-gray-900">Your DP Link</label>
                <input onChange={handleChange} value={formData.imgUrl} type="url" id="imgUrl" name="imgUrl" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                {errors.imgUrl && <p className="mt-2 text-sm text-red-600"> {errors.imgUrl}.</p>}

            </div>

            <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center ">Submit</button>
        </form>

    )
}

export default InputForm
