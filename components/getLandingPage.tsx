'use client'

import React, { FC, useEffect, useState } from 'react'
type pageProps = {
    username: string
}
const GetLandingPage: FC<pageProps> = ({ username }) => {

    const [HTML, setHTML] = useState('')

    useEffect(() => {
        (async () => {
            const request = await fetch(`${process.env.NEXT_PUBLIC_API_URL as string}/landing-page?username=${username}`,
                {
                    method: 'GET',
                    credentials: 'include',
                }
            )

            const response = await request.json()

            if (request.status === 200) {
                return setHTML(response.page && response.page.content || "<div style='text-align:center;padding:30px'>You have not created any landing pages yet</div>")
            }
        })()
    }, [])

    return (
        <>
            <div
                dangerouslySetInnerHTML={{
                    __html: HTML
                }}
            />
        </>
    )
}

export default GetLandingPage