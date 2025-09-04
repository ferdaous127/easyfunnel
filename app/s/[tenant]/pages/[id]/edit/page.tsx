'use client'

import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef } from 'react'

const EditPage = () => {

    const router = useRouter();
    
    const {id} = useParams()

    const iframeRef = useRef(null)

    useEffect(() => {

        (async () => {
            const request = await fetch(`http://lvh.me:3000/api/pages/${id}`, {
                headers: {
                    'Accept': 'application/json'
                },
                credentials: 'include'
            });
            const response = await request.json();

            const iframe = iframeRef.current as any;

            iframe?.contentWindow?.postMessage(
                { content: response.content },
                'http://lvh.me:3001'
            );
        })()

    }, []);

    const sendRequest = async (event: MessageEvent) => {
        const request = await fetch('http://lvh.me:3000/api/pages/' + id, {
            method: 'PUT',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                content: event.data.content
            }),
            credentials: "include"
        })

        const response = await request.json()

        if (request.status === 200) {
            router.push('/pages/' + id)
        }
    } 

    useEffect(() => {
        const handleMessage = (event: MessageEvent) => {
            if (event.origin !== 'http://lvh.me:3001') return;

            sendRequest(event);

        };

        window.addEventListener('message', handleMessage);
    }, [])

    return (
        <>
            {
                <iframe id="myFrame" ref={iframeRef} src="http://lvh.me:3001/hello" className='h-screen w-full'></iframe>
            }
        </>
    )
}

export default EditPage