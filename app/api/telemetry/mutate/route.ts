import { NextRequest, NextResponse } from 'next/server';
import ollama from 'ollama';

let polymorphicComponentStorage: string = `
  const MorphicComponent = () => {
    return React.createElement(
      "div",
      { className: "p-6 bg-slate-900/90 border border-emerald-500/40 rounded-xl neon-border-glow shadow-[0_0_20px_rgba(16,185,129,0.1)] font-mono" },
      [
        React.createElement("div", { className: "text-emerald-400 font-bold text-xs tracking-widest uppercase mb-2" }, "⚡ NEON GREEN CYBER SCANNER ACTIVE"),
        React.createElement("p", { className: "text-slate-300 text-xs leading-relaxed mb-4" }, "Core matrix status logs streaming nominal. Telemetry tracks zero active vector anomalies across the sector grid."),
        React.createElement("div", { className: "grid grid-cols-3 gap-2 text-center text-[10px] text-emerald-500/80 mb-4 bg-emerald-950/20 p-2 rounded border border-emerald-500/20 font-bold" }, [
          React.createElement("div", {}, "CORE // SECURE"),
          React.createElement("div", {}, "SYS // ONLINE"),
          React.createElement("div", {}, "NET // STABLE")
        ]),
        React.createElement("button", { className: "w-full py-2.5 bg-gradient-to-r from-emerald-600 to-teal-500 text-slate-950 font-black text-xs rounded-lg tracking-widest uppercase hover:opacity-90 transition-all" }, "INITIALIZE FULL SYSTEM SECTOR DISK CLEAN SCAN")
      ]
    );
  };
`;

export async function GET() {
  return NextResponse.json({ code: polymorphicComponentStorage });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const userPrompt = body.customCommand || "Generate a highly stylized cyberpunk component panel layout.";

    const response = await ollama.chat({
      model: 'llama3:8b',
      messages: [
        {
          role: 'system',
          content: `You are an elite, futuristic cyber-UI/UX architect.
          Output ONLY the inner body lines of a React component using React.createElement syntax factories.
          Do NOT output markdown wrappers, code block ticks, comments, imports, or introductory conversation text.
          Your component layout must look exceptionally premium and futuristic using Tailwind CSS:
          - Use dark glassmorphism shells (e.g., bg-slate-900/90 backdrop-blur-md)
          - Use vivid glowing border indicators (border-cyan-500/40, border-purple-500/40)
          - Always use clean React.createElement formatting structures.`
        },
        {
          role: 'user',
          content: `Create the layout configuration code based on this prompt string input parameters: ${userPrompt}`
        }
      ]
    });

    let generatedRawCode = response.message.content || '';

    // Advanced Text Extraction Sweep: Eliminates any conversational notes or text formatting
    const firstElementIndex = generatedRawCode.indexOf('React.createElement');
    if (firstElementIndex !== -1) {
      generatedRawCode = generatedRawCode.substring(firstElementIndex);
    }
    
    // Clean out typical markdown wrappers
    generatedRawCode = generatedRawCode.replace(/```javascript/g, '').replace(/```jsx/g, '').replace(/```/g, '').trim();

    // Construct the clean normalized target wrapper function directly around the raw AI parameters
    const structuralCodeWrapper = `
      const MorphicComponent = () => {
        return ${generatedRawCode.endsWith(';') ? generatedRawCode : generatedRawCode + ';'}
      };
    `;

    if (structuralCodeWrapper.includes('React.createElement')) {
      polymorphicComponentStorage = structuralCodeWrapper;
      return NextResponse.json({ success: true });
    }

    throw new Error("AI data payload structure mismatch.");
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
