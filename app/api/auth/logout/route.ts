import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { sessionOptions, SessionData } from "@/lib/session";
import { addCorsHeaders } from "@/lib/cors";

export async function POST(request: NextRequest) {

    let response = new NextResponse();

    const session = await getIronSession<SessionData>(
        request,
        response,
        sessionOptions
    );

    const apiRequest = await fetch(`${process.env.BACKEND_API_URL}/auth/logout`, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + session.token
        }
    })

    if (apiRequest.status === 200) {
        session.destroy();
    }

    return addCorsHeaders(request, response)

    

    // const apiResponse = await apiRequest.json()
    
    // if (apiRequest.ok) {
    //     const res = NextResponse.json({username: apiResponse.user.username});

    //     const session = await getIronSession<SessionData>(
    //     req,
    //     res,
    //     sessionOptions
    //     );

    //     session.token = apiResponse.token;
    //     session.user = apiResponse.user
    //     await session.save();

    //     return res;
    // }

    // return NextResponse.json({ errors: apiResponse.errors }, { status: 401 });
}
