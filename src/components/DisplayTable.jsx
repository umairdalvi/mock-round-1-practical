import axios from "axios";
import { useEffect, useState } from "react";

const DisplayTable = () => {

    const [users, setUsers] = useState([])
    const [query, setQuery] = useState("")
    const [filteredArray, setFilteredArray] = useState([])

    useEffect(() => {
        const fetchAllUsers = async () => {
            try {
                const { data } = await axios.get("http://localhost:3000/users")
                setUsers(data)
                return
            } catch (error) {
                console.log(error)
                return
            }
        }

        fetchAllUsers()
    }, [])

    const handleChange = (e) => {
        setQuery(e.target.value)
    }

    const handleSearch = () => {
        let arr = users.filter(user => {
            return user.name.includes(query) || user.email.includes(query) || user.phone.includes(query)
        })
        setFilteredArray(arr)
    }
    useEffect(() => {

        handleSearch()
    }, [query])



    return (
        <>
            <div>
                <h3 className='text-center text-2xl font font-semibold mt-12'>Users</h3>
                <div className="mb-5">
                    <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900">Search</label>
                    <input onChange={handleChange} type="text" id="name" name="name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" placeholder="Search with name, email or phone number" required />
                </div>
            </div>

            <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-8">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                DP
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Email
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Phone
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            (filteredArray.length > 0) ? (filteredArray.map((user) => {
                                return <tr key={user.id} className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">

                                    <td className="px-6 py-4">
                                        <div className="max-w-10">
                                            <img src={`${user.imgUrl}`} alt="avatar" />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {user.name}
                                    </td>
                                    <td className="px-6 py-4">
                                        {user.email}
                                    </td>
                                    <td className="px-6 py-4">
                                        {user.phone}
                                    </td>
                                    <td className="px-6 py-4 flex gap-2">
                                        <a href="#" className="font-medium text-blue-600">Edit</a>
                                        <a href="#" className="font-medium text-red-600">Delete</a>
                                    </td>
                                </tr>
                            })) :

                                (users.map((user) => {
                                    return <tr key={user.id} className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">

                                        <td className="px-6 py-4">
                                            <div className="max-w-10">
                                                <img src={`${user.imgUrl}`} alt="avatar" />
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {user.name}
                                        </td>
                                        <td className="px-6 py-4">
                                            {user.email}
                                        </td>
                                        <td className="px-6 py-4">
                                            {user.phone}
                                        </td>
                                        <td className="px-6 py-4 flex gap-2">
                                            <a href="#" className="font-medium text-blue-600">Edit</a>
                                            <a href="#" className="font-medium text-red-600">Delete</a>
                                        </td>
                                    </tr>
                                }))
                        }

                    </tbody>
                </table>

            </div>
        </>

    )
}

export default DisplayTable
