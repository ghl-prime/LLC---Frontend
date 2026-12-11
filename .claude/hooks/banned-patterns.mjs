// PostToolUse hook: runs the AGENTS.md "Design Completion Checklist" banned-pattern grep on the
// file Claude just edited (.tsx / .css only) and feeds any hits back to Claude as context.
// Keep BANNED in sync with the regex in AGENTS.md (Design Completion Checklist, step 1).
import { readFileSync } from 'node:fs';

const BANNED =
    /border-[lrtb]-[2-8]|border-[lrtb]-(coral|navy|crimson)|hover:(scale|-?translate|shadow|rotate)|transition-all|bg-gradient|bg-clip-text|text-transparent|animate-(pulse|bounce|ping)|backdrop-blur|shadow-(lg|xl|2xl)|rounded-full.*px-|text-white.*bg-coral|bg-coral.*text-white|text-coral|(text|bg|border)-(gray|slate|zinc|neutral|blue|indigo|purple|violet|pink)-[0-9]|#[0-9a-fA-F]{3,6}\b|opacity-[0-9]+.*text-|text-[a-z-]+\/[0-9]+|Sparkles|Zap|Rocket|Wand|Brain|Lightbulb|Target|TrendingUp|CheckCircle|uppercase/;

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
    let file;
    try {
        const payload = JSON.parse(input);
        file = payload.tool_input?.file_path ?? payload.tool_response?.filePath;
    } catch {
        return;
    }
    if (!file || !/\.(tsx|css)$/.test(file) || /[\\/]src[\\/]__registry__[\\/]/.test(file)) return;

    let lines;
    try {
        lines = readFileSync(file, 'utf8').split(/\r?\n/);
    } catch {
        return;
    }

    const hits = [];
    // Token definitions (`--color-x: #hex;`) and comments are where raw values belong; skip them.
    const TOKEN_OR_COMMENT = /^\s*(--[\w-]+\s*:|\/\*|\*|\/\/)/;
    lines.forEach((line, i) => {
        if (TOKEN_OR_COMMENT.test(line)) return;
        if (BANNED.test(line)) hits.push(`${i + 1}: ${line.trim().slice(0, 200)}`);
    });
    if (!hits.length) return;

    const shown = hits.slice(0, 40);
    const more = hits.length > shown.length ? `\n…and ${hits.length - shown.length} more` : '';
    process.stdout.write(
        JSON.stringify({
            hookSpecificOutput: {
                hookEventName: 'PostToolUse',
                additionalContext:
                    `AGENTS.md banned-pattern check: ${hits.length} hit(s) in ${file}. ` +
                    `Remove each, or justify it with an explicit user request (AGENTS.md Design Rules):\n` +
                    shown.join('\n') +
                    more
            }
        })
    );
});
