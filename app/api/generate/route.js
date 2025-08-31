// // // app/api/generate/route.js
// // import { NextResponse } from "next/server";

// // export async function POST(req) {
// //   try {
// //     const { topic } = await req.json();

// //     // Call GROQ API / Ollama API here
// //     const response = await fetch("https://api.groq.com/v1/chat/completions", {
// //       method: "POST",
// //       headers: {
// //         "Content-Type": "application/json",
// //         Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
// //       },
// //       body: JSON.stringify({
// //         model: "llama3-8b-8192",
// //         messages: [
// //           {
// //             role: "user",
// //             content: `Give me a motivational quote about ${topic}`,
// //           },
// //         ],
// //       }),
// //     });

// //     const data = await response.json();
// //     return NextResponse.json({ quote: data.choices[0].message.content });
// //   } catch (error) {
// //     return NextResponse.json({ error: error.message }, { status: 500 });
// //   }
// // }

// import { NextResponse } from "next/server";

// export async function POST(req) {
//   try {
//     const { prompt } = await req.json();

//     if (!prompt || prompt.trim() === "") {
//       return NextResponse.json(
//         { error: "Prompt is required" },
//         { status: 400 }
//       );
//     }

//     // Call GROQ API
//     const response = await fetch("https://api.groq.com/v1/chat/completions", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${process.env.GROQ_API_KEY}`, // add your key in .env.local
//       },
//       body: JSON.stringify({
//         model: "llama3-8b-8192",
//         messages: [
//           {
//             role: "user",
//             content: `Give me a short motivational quote about ${prompt}`,
//           },
//         ],
//       }),
//     });

//     const data = await response.json();

//     if (!data.choices || data.choices.length === 0) {
//       return NextResponse.json(
//         { error: "No response from API" },
//         { status: 500 }
//       );
//     }

//     return NextResponse.json({ quote: data.choices[0].message.content });
//   } catch (error) {
//     return NextResponse.json(
//       { error: error.message || "Something went wrong" },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { prompt } = await req.json();

    if (!prompt || prompt.trim() === "") {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    // const response = await fetch("https://api.groq.com/v1/chat/completions", {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama3-8b-8192",
          messages: [
            {
              role: "user",
              content: `Give me a short motivational quote about ${prompt}`,
            },
          ],
        }),
      }
    );

    const data = await response.json();
    console.log("Groq API Response:", data); // 👈 log full response

    if (!data.choices || data.choices.length === 0) {
      return NextResponse.json(
        { error: "No response from API", details: data },
        { status: 500 }
      );
    }

    return NextResponse.json({ quote: data.choices[0].message.content });
  } catch (error) {
    console.error("Server error:", error); // 👈 log error
    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
