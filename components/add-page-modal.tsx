'use client'

import React, { useState } from 'react'
import { Input } from './ui/input'
import { useRouter } from 'next/navigation'

interface params {
    open: boolean,
    setOpen: any
}

interface pageDetails { 
    title: string,
    slug: string
}

const AddPageModal = ({open, setOpen} : params) => {

    const [data, setData] = useState({title: '', slug: ''})
    const [errors, setErrors] = useState<{title? : string, slug? : string}>({})
    const [loading, setLoading] = useState(false)
    const router = useRouter();

    // Close add page modal

    const closeModal = () => {
        setOpen(false)
    }

    // Handle Input change event

    const handleChange = (e: any) => {
        const {name, value} = e.target;

        setData({
            ...data,
            [name]: value.trim()
        })
    }

    // Validate inserted data

    function validateInputs(page: pageDetails) {
        const errors : {title?: string, slug? : string} = {}

        if (!page.title) {
            errors["title"] = "Please add page title"
        }

        if (!page.slug) {
            errors["slug"] = "Please add page slug"
        } else if (page.slug.search(/^[a-z0-9-]+$/) < 0) {
            errors["slug"] = "Slug contains invalid characters"
        }

        setErrors(errors)

        return Object.keys(errors).length === 0
    }

    // Send request to add new page

    const addPage = async () => {
        setLoading(true)
        const request = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pages`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data),
            credentials: 'include'
        })

        const response = await request.json()

        console.log(request.status)

        if(request.status === 201) {
            router.push(`/pages/${response.data.id}/edit`)
        } else if (request.status === 422) {
            setErrors(response.errors)
        }
        setLoading(false)
    }

    // Handle form submit

    const handleSubmit = () => {
        const result = validateInputs(data)

        if (result) {
            addPage()
        }
    }

    return (
        <div className={`fixed inset-0 items-center justify-center bg-[rgba(0,0,0,.5)] ${open ? 'flex' : 'hidden'}`}>
            <div className="bg-white rounded shadow-md max-w-lg w-full relative">
                <div className='py-3 px-6 border-b border-gray-200 flex justify-between items-center'>
                    <h2 className="text-xl font-semibold">Add New Page</h2>
                    <button type='button' className='font-semibold text-lg text-red-500 cursor-pointer' onClick={closeModal}>X</button>
                </div>

                <div className='px-6 py-4'>
                    <div className='mb-4'>
                        <label className='mb-1 block'>Page Slug</label>
                        <Input type='text' className='rounded' onChange={handleChange} name='slug' placeholder="my-landing-page" />
                        <small className='text-slate-500 block'>Can contain only lowercase letters, numbers, and dashs (-)</small>
                        <small className='text-red-500'>{errors['slug']}</small>
                    </div>

                    <div>
                        <label className='mb-1 block'>Page Title</label>
                        <Input type='text' className='rounded' onChange={handleChange} name="title" placeholder="Landing Page" />
                        <small className='text-red-500'>{errors['title']}</small>
                    </div>

                    <div className="flex justify-end mt-6">
                        {
                            loading ? (
                                <button className="px-6 py-2 bg-gray-100 text-slate-500 rounded border border-gray-200">
                                    Sending ...
                                </button>
                            ) : (
                                <button onClick={handleSubmit} className="px-6 py-2 bg-pink-600 border border-pink-600 text-white rounded cursor-pointer hover:bg-pink-700">
                                    Add
                                </button>
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddPageModal