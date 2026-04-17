// Initialize Mermaid
mermaid.initialize({ startOnLoad: false, theme: 'neutral' });

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const startupDialog = document.getElementById('startup-dialog');
    const startBtn = document.getElementById('start-btn');
    const mainWindow = document.getElementById('main-window');
    const closeMainBtn = document.getElementById('close-main-btn');
    const chatDisplay = document.getElementById('chat-display');
    const userInput = document.getElementById('user-input');
    const analyzeBtn = document.getElementById('analyze-btn');
    const exportBtn = document.getElementById('export-pdf-btn');

    // Known tech keywords for highlighting
    const techKeywords = ['Python', 'AWS', 'System Design', 'React', 'Node.js', 'JavaScript', 'HTML', 'CSS', 'Docker', 'Kubernetes', 'SQL', 'NoSQL', 'API', 'Backend', 'Frontend', 'Full-Stack', 'GCP', 'Azure', 'Microservices', 'GraphQL'];

    // State
    let isAnalyzing = false;

    // Transition from Startup to Main
    startBtn.addEventListener('click', () => {
        startupDialog.style.display = 'none';
        mainWindow.style.display = 'flex';
    });

    closeMainBtn.addEventListener('click', () => {
        mainWindow.style.display = 'none';
        startupDialog.style.display = 'flex';
        // Reset chat
        chatDisplay.innerHTML = `
            <div class="message ai-message sys-message">
                <p>> SYSTEM INITIALIZED.</p>
                <p>> Welcome to CAREER MENTOR !. I am your TONY STARK (CS based).</p>
                <p>> Enter your current skills and target role below.</p>
            </div>
        `;
        exportBtn.classList.add('hidden');
    });

    // Handle Analyze functionality
    analyzeBtn.addEventListener('click', handleAnalysis);
    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleAnalysis();
        }
    });

    async function handleAnalysis() {
        const text = userInput.value.trim();
        if (!text || isAnalyzing) return;

        isAnalyzing = true;
        analyzeBtn.disabled = true;
        userInput.value = '';

        // Append user message
        appendMessage('user', `> USER: ${text}`);

        // Show processing
        const processingMsg = appendMessage('ai', '> PROCESSING...');
        chatDisplay.scrollTop = chatDisplay.scrollHeight;

        try {
            const res = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: text })
            });
            const data = await res.json();

            processingMsg.remove();

            // Render AI response with typing effect
            renderTypingEffect(data.response, () => {
                isAnalyzing = false;
                analyzeBtn.disabled = false;
                exportBtn.classList.remove('hidden');
                chatDisplay.scrollTop = chatDisplay.scrollHeight;
            });
        } catch (err) {
            console.error(err);
            processingMsg.remove();
            appendMessage('ai', '> ERROR: CONNECTION TO BACKEND FAILED.');
            isAnalyzing = false;
            analyzeBtn.disabled = false;
        }
    }

    function appendMessage(sender, htmlContent) {
        const div = document.createElement('div');
        div.className = `message ${sender}-message`;
        div.innerHTML = htmlContent;
        chatDisplay.appendChild(div);
        return div;
    }

    // Keyword Highlighting logic
    function highlightKeywords(text) {
        let highlighted = text;
        techKeywords.forEach(kw => {
            const regex = new RegExp(`\\b(${kw})\\b`, 'gi');
            // Using a unique token first to avoid double replacement if a keyword is a substring of another
            // But for this simple implementation, direct replace is fine since keywords are mostly unique words
            highlighted = highlighted.replace(regex, `<span class="tech-term">$&</span>`);
        });
        return highlighted;
    }



    async function renderTypingEffect(markdownStyleText, callback) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message ai-message';
        chatDisplay.appendChild(msgDiv);

        // Simple parser for our specific markdown format
        const sections = markdownStyleText.trim().split('\n\n');

        for (const section of sections) {
            let elementHtml = '';

            if (section.startsWith('### ')) {
                const headerText = section.replace('### ', '');
                elementHtml = `<h3>${headerText}</h3>`;

                const tempWrap = document.createElement('div');
                tempWrap.innerHTML = elementHtml;
                msgDiv.appendChild(tempWrap.firstChild);
                chatDisplay.scrollTop = chatDisplay.scrollHeight;
                await new Promise(r => setTimeout(r, 200)); // Pause after header

            } else if (section.startsWith('* ')) {
                const listItems = section.split('\n').filter(s => s.startsWith('* '));
                const ul = document.createElement('ul');
                msgDiv.appendChild(ul);

                for (const item of listItems) {
                    const liText = item.replace('* ', '');
                    const li = document.createElement('li');
                    ul.appendChild(li);

                    // Typing effect for list items
                    await typeText(li, highlightKeywords(liText));
                }
            } else if (section.startsWith('\`\`\`mermaid')) {
                // Mermaid block - No typing effect, just render instantly after a small delay
                await new Promise(r => setTimeout(r, 500));

                // Add "GENERATING VISUAL ROADMAP..." text first to feel more robust
                const genP = document.createElement('p');
                genP.textContent = '> GENERATING VISUAL ROADMAP...';
                msgDiv.appendChild(genP);
                chatDisplay.scrollTop = chatDisplay.scrollHeight;
                await new Promise(r => setTimeout(r, 1000));
                genP.remove();

                const mermaidCode = section.replace('\`\`\`mermaid\n', '').replace('\n\`\`\`', '');
                const mermaidContainer = document.createElement('div');
                mermaidContainer.className = 'mermaid';
                mermaidContainer.textContent = mermaidCode;
                msgDiv.appendChild(mermaidContainer);

                // Render mermaid
                try {
                    await mermaid.run({ nodes: [mermaidContainer] });
                } catch (e) {
                    console.error('Mermaid rendering failed', e);
                }
                chatDisplay.scrollTop = chatDisplay.scrollHeight;
            } else {
                // Regular paragraph
                const p = document.createElement('p');
                msgDiv.appendChild(p);
                await typeText(p, highlightKeywords(section));
            }
            chatDisplay.scrollTop = chatDisplay.scrollHeight;
        }

        if (callback) callback();
    }

    // Advanced but reliable HTML typing effect
    function typeText(element, htmlContent) {
        return new Promise(resolve => {
            element.innerHTML = '';
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = htmlContent;

            async function processNode(node, targetParent) {
                if (node.nodeType === Node.TEXT_NODE) {
                    const text = node.textContent;
                    let j = 0;
                    return new Promise(res => {
                        function typeChar() {
                            if (j < text.length) {
                                targetParent.appendChild(document.createTextNode(text.charAt(j)));
                                j++;
                                chatDisplay.scrollTop = chatDisplay.scrollHeight;
                                setTimeout(typeChar, 10); // typing speed
                            } else {
                                res();
                            }
                        }
                        typeChar();
                    });
                } else if (node.nodeType === Node.ELEMENT_NODE) {
                    const clone = node.cloneNode(false);
                    targetParent.appendChild(clone);
                    for (const child of Array.from(node.childNodes)) {
                        await processNode(child, clone);
                    }
                }
            }

            async function run() {
                for (const node of Array.from(tempDiv.childNodes)) {
                    await processNode(node, element);
                }
                resolve();
            }

            run();
        });
    }

    // PDF Export feature
    exportBtn.addEventListener('click', async () => {
        exportBtn.textContent = 'PRINTING...';
        exportBtn.disabled = true;

        try {
            // Hide elements we don't want in the PDF
            const inputArea = document.querySelector('.input-area');
            inputArea.style.display = 'none';
            closeMainBtn.style.display = 'none';

            // html2canvas capture
            const canvas = await html2canvas(mainWindow, {
                backgroundColor: '#c2cbd1',
                scale: 2 // High res
            });

            const imgData = canvas.toDataURL('image/png');

            // Auto size PDF to canvas dimension preserving aspect ratio
            const pdf = new window.jspdf.jsPDF('l', 'pt', [canvas.width, canvas.height]);
            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save('CAREER_EXE_REPORT.pdf');

        } catch (e) {
            console.error('PDF Export failed', e);
            alert('PRINTER ERROR.');
        } finally {
            // Restore UI
            const inputArea = document.querySelector('.input-area');
            inputArea.style.display = 'flex';
            closeMainBtn.style.display = 'block';
            exportBtn.textContent = 'Print to PDF';
            exportBtn.disabled = false;
        }
    });

});
