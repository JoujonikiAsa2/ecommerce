import { generateOAuthSignature } from "@/middlewares/generateOAuthSignature";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const page = searchParams.get("page") || "1";
        const per_page = searchParams.get("per_page") || "10";

        const baseUrl = `${process.env.NEXT_PUBLIC_API_URL}/products`;
        const params = {
            page,
            per_page
        };

        const oauthParams = generateOAuthSignature(baseUrl, 'GET', params);

        const authHeader = 'OAuth ' + Object.entries(oauthParams)
            .map(([key, value]) => `${key}="${value}"`)
            .join(', ');

        const queryString = new URLSearchParams(params).toString();
        const fullUrl = `${baseUrl}?${queryString}`;

        const res = await fetch(fullUrl, {
            headers: {
                Authorization: authHeader,
            },
            cache: "no-store",
        });

        if (!res.ok) {
            const errorData = await res.json();
            return NextResponse.json(errorData, { status: res.status });
        }

        const products = await res.json();
        return NextResponse.json(products);
    } catch (error) {
        console.error("API Route Error:", error);
        return NextResponse.json(
            { message: "Failed to fetch products" },
            { status: 500 }
        );
    }
}
