// main.js
// --- Content for both languages (all HTML as string literals, no unescaped backticks) ---
var contentEN =
  "" +
  '<h1 id="title">Effective ChatGPT for Developers — A Beginner → Advanced Guide</h1>' +
  "<p><em>A friendly, practical guide to get the <strong>best answers</strong> from ChatGPT (or any similar LLM) when you're doing software development. Designed for absolute beginners and developers who want to level up their prompt game.</em></p>" +
  "<h2>Why this guide?</h2>" +
  "<p>If you're a developer, ChatGPT can be your rubber-duck, pair-programmer, code reviewer, bug-hunter, and documentation writer — if you ask it the right way. This guide teaches you <strong>how</strong> to ask so you get accurate, actionable, and safe responses.</p>" +
  '<h2 id="basics">1. Very Basics — what is ChatGPT and how it helps developers</h2>' +
  "<ul>" +
  "<li><strong>ChatGPT = a Large Language Model (LLM)</strong> trained on a large set of text. It predicts the next word/token and can produce code, explanations, and structured outputs.</li>" +
  "<li>It does <strong>not</strong> run your code (unless you use tools that execute code). It <strong>generates</strong> code and explanations based on patterns it learned.</li>" +
  "<li><strong>Simple tip:</strong> Treat it like a very knowledgeable engineer who can be mistaken. Always validate results (run tests, review code).</li>" +
  "</ul>" +
  '<h2 id="steps">2. Quick first steps for absolute beginners</h2>' +
  "<ol>" +
  '<li>Open ChatGPT (or your LLM interface) and type a simple question. Example:<br><code>"How do I reverse a string in C#? Show a short example and explain complexity."</code></li>' +
  "<li>Read the answer and <strong>run the code</strong> locally.</li>" +
  "<li>If it's wrong, reply with the error and ask it to fix the code.</li>" +
  "</ol>" +
  "<p><strong>Why this works:</strong> LLMs are stateless by default — each message adds context. Start simple, then iterate.</p>" +
  '<h2 id="persona">3. Set a developer persona in ChatGPT (Custom Instructions)</h2>' +
  "<p>To get consistently helpful answers, set up your ChatGPT <em>persona</em> through the <strong>Custom Instructions</strong> (or system message in API).</p>" +
  "<p><strong>Copy-paste ready (Custom Instructions)</strong></p>" +
  "<p><strong>What I want ChatGPT to know about me:</strong></p>" +
  "<pre>I am a software developer who primarily works in .NET (C#) and JavaScript. I use ChatGPT for coding, debugging, architecture, and documentation. I like short, clear answers with examples and a one-paragraph summary.</pre>" +
  "<p><strong>How I want ChatGPT to respond:</strong></p>" +
  "<pre>- Use simple English, explain with real-world analogies when helpful." +
  '- Provide runnable code snippets (C# by default) and mark them with "```csharp.' +
  "- When suggesting fixes, always add a short explanation of why the change helps." +
  "- If the solution has trade-offs, list them briefly." +
  '- If uncertain about facts that could change (versions, release dates), say "I may be out of date" and offer to check.</pre>' +
  "<p>After adding these to Custom Instructions, ChatGPT will tend to use that style automatically.</p>" +
  '<h2 id="prompting">4. Core prompting techniques (Basic → Effective)</h2>' +
  "<h3>4.1 Be specific</h3>" +
  '<p>Bad: "Fix my code"<br>Better: "Fix this C# method that throws NullReferenceException when list is empty. Show minimal fix and a one-line explanation."</p>' +
  "<h3>4.2 Provide context & minimal reproducible example (MRE)</h3>" +
  "<ul>" +
  "<li>Give the smallest code that reproduces the problem.</li>" +
  "<li>Include the error message and stack trace.</li>" +
  "</ul>" +
  "<p>Example prompt:</p>" +
  '<p>"In this C# snippet I get NullReferenceException at line 12. Here\'s the code: &lt;code&gt;. Please show a fix and explain root cause."</p>' +
  "<h3>4.3 Ask for output format</h3>" +
  "<p>Ask the assistant to respond in a format you can consume. Examples:</p>" +
  "<ul>" +
  "<li>Respond with only the fixed C# method in a single code block.</li>" +
  "<li>Return a JSON with keys: explanation, patch (unified diff), tests.</li>" +
  "</ul>" +
  "<h3>4.4 Use delimiters for code and logs</h3>" +
  "<p>Wrap code or logs with triple backticks to avoid confusion.</p>" +
  "<pre>&lt;code&gt;\nYour code here\n&lt;/code&gt;</pre>" +
  "<p>This prevents the model from misunderstanding your input.</p>" +
  '<h2 id="intermediate">5. Intermediate prompts — make it helpful and testable</h2>' +
  "<h3>5.1 Few-shot examples</h3>" +
  "<p>Show one or two examples of the style you want.</p>" +
  '<p>Example: "Write functions like this sample: [example]. Now implement X with same style."</p>' +
  "<h3>5.2 Ask for tests</h3>" +
  "<p>Always ask: Add unit tests (xUnit/NUnit) that cover happy-path and edge cases.</p>" +
  "<h3>5.3 Ask for complexity/security trade-offs</h3>" +
  "<ul>" +
  "<li>Explain time/space complexity (Big-O).</li>" +
  "<li>List security concerns and mitigations for this endpoint.</li>" +
  "</ul>" +
  "<h3>5.4 Request explanations for novices</h3>" +
  "<p>Explain the change like I'm a junior developer. Include a one-line summary, then a step-by-step explanation.</p>" +
  '<h2 id="advanced">6. Advanced prompting and workflows</h2>' +
  "<h3>6.1 Step-by-step decomposition</h3>" +
  "<p>If the task is big, ask the model to plan first:</p>" +
  "<ul>" +
  "<li>First provide a 5-step plan.</li>" +
  "<li>Then: Execute step 1 and show code.</li>" +
  "</ul>" +
  "<p>This reduces hallucinations and produces structured output.</p>" +
  "<h3>6.2 Role-play / personas</h3>" +
  '<p>Ask the assistant to act as a specific role: "Act as a senior .NET architect reviewing this microservice design."</p>' +
  "<h3>6.3 Use constraints to guide output</h3>" +
  "<ul>" +
  "<li>Make the function < 30 lines.</li>" +
  "<li>Do not use third-party libraries.</li>" +
  "<li>Return only JSON.</li>" +
  "</ul>" +
  "<p>Constraints force concise and usable answers.</p>" +
  "<h3>6.4 Iterative refinement</h3>" +
  "<p>Treat the model like a pair-programmer: ask for a change, review, then ask for a refinement.</p>" +
  "<h3>6.5 Use function calling / tools (API advanced)</h3>" +
  "<p>If using the OpenAI API or an LLM with function calling: define JSON schemas for desired outputs. This makes responses structured and machine-parseable.</p>" +
  "<p>Simple example schema idea (pseudo):</p>" +
  '<pre>{"name":"fix-suggestion","arguments":{"explanation":"string","patch":"string"}}</pre>' +
  "<p>(Implementing function-calling is an API-level feature — consult the provider docs.)</p>" +
  '<h2 id="debug">7. How to ask for debugging help (a step-by-step workflow)</h2>' +
  "<ol>" +
  "<li>Provide the minimal reproducible example (MRE).</li>" +
  "<li>Provide the error message and stack trace.</li>" +
  "<li>Describe what you tried and what you expect.</li>" +
  "<li>Ask for a root cause analysis and then a minimal fix.</li>" +
  "<li>Ask for unit tests that reproduce and verify the fix.</li>" +
  "</ol>" +
  "<p>Example prompt (good):</p>" +
  "<pre>" +
  "I have a C# method that throws NullReferenceException. Code:\n" +
  "\n" +
  'public string JoinNames(List&lt;string&gt; names) { return string.Join(",", names); }\n' +
  "\n" +
  "Error: System.NullReferenceException: Object reference not set to an instance of an object.\n" +
  "Please:\n" +
  "(1) explain the root cause in 2 lines,\n" +
  "(2) provide minimal corrected code,\n" +
  "(3) add two unit tests (xUnit) — one for null input and one for normal input." +
  "</pre>" +
  '<h2 id="code-review">8. Code review and refactor prompts</h2>' +
  "<ul>" +
  "<li>Refactor this method to be thread-safe and explain changes.</li>" +
  "<li>Suggest performance improvements and show a benchmark snippet. (ask for BenchmarkDotNet example if needed)</li>" +
  "<li>Convert this synchronous method to async/await and explain impact.</li>" +
  "</ul>" +
  "<p>Ask for: before/after code, explanation, tests, and a list of trade-offs.</p>" +
  '<h2 id="templates">9. Prompt templates — copy & use</h2>' +
  "<p>Below are ready-to-use prompts. Replace placeholders.</p>" +
  "<p><strong>A. Implement feature (C#)</strong></p>" +
  "<pre>Implement a method `{{MethodSignature}}` in C#. Requirements:\n" +
  "* Inputs: {{inputs}}\n" +
  "* Behavior: {{behavior}}\n" +
  "* Performance: target O(n) if possible\n" +
  "  Return only a C# code block with the method and accompanying small helper if needed. Add one-line explanation.</pre>" +
  "<p><strong>B. Debug & patch</strong></p>" +
  "<pre>I have this code (in triple backticks). It throws: {{error}} with stack trace: {{stack}}. Provide:\n" +
  "1. brief root cause, 2) minimal patch (only changed lines in a unified diff), 3) unit tests that fail before patch and pass after.</pre>" +
  "<p><strong>C. Refactor for readability & tests</strong></p>" +
  "<pre>Refactor the following C# class for clarity, ensure SOLID principles where possible, and add xUnit tests for main behaviors. Return code blocks for refactored class and tests.</pre>" +
  "<p><strong>D. Generate OpenAPI</strong></p>" +
  "<pre>Here is a controller code. Generate an OpenAPI 3.0 spec for it. Provide only valid YAML.</pre>" +
  '<h2 id="working-with-examples">10. Working with examples and logs (best practices)</h2>' +
  "<ul>" +
  "<li>Trim logs to the minimal lines needed for context (error + a few preceding lines).</li>" +
  "<li>Mask sensitive information (API keys, tokens, passwords) before sharing.</li>" +
  "<li>Include environment info: OS, .NET version, package versions.</li>" +
  "</ul>" +
  "<p>Example tail of a good bug report:</p>" +
  "<pre>" +
  "OS: Windows 11\n" +
  ".NET SDK: 8.0.100\n" +
  "App logs:\n" +
  "System.NullReferenceException: Object reference not set to an instance of an object.\n" +
  "at MyApp.Service.DoWork() in /src/Service.cs:line 42" +
  "</pre>" +
  '<h2 id="avoiding-pitfalls">11. Avoiding common pitfalls (hallucinations & ambiguity)</h2>' +
  "<ul>" +
  '<li>Don\'t ask for factual claims (e.g., current release dates) without verification. If you need current facts, ask the model to say "I may be out of date" or use a tool that can browse.</li>' +
  "<li>Avoid vague prompts: include desired language, framework, and version.</li>" +
  "<li>Ask for citations when model states facts that matter (security vulnerabilities, CVE numbers, etc.).</li>" +
  "</ul>" +
  '<h2 id="testing-answers">12. Testing the model answers — how to validate</h2>' +
  "<ul>" +
  "<li>Run the code and write unit tests.</li>" +
  "<li>Use static analysis tools (Roslyn analyzers, dotnet format, SonarCloud) to validate code quality.</li>" +
  "<li>For performance changes, use BenchmarkDotNet.</li>" +
  "</ul>" +
  "<p>Sample validation prompt:</p>" +
  "<pre>Provide three xUnit tests for the function you just wrote. Tests should be runnable with `dotnet test`.</pre>" +
  '<h2 id="security-privacy">13. Security & privacy when using LLMs</h2>' +
  "<ul>" +
  "<li>Never paste secrets (private keys, production connection strings). Replace them with placeholders.</li>" +
  "<li>If sharing logs, redact emails, IPs, tokens.</li>" +
  "<li>Be mindful of sensitive business logic that should not be exposed to third-party services.</li>" +
  "</ul>" +
  '<h2 id="advanced-patterns">14. Advanced patterns for power users</h2>' +
  "<h3>14.1 Chaining calls (Tooling workflow)</h3>" +
  "<ol>" +
  "<li>Ask the LLM to create a small plan.</li>" +
  "<li>Execute step 1 locally.</li>" +
  "<li>Return results to LLM and ask for step 2.</li>" +
  "</ol>" +
  "<p>This is like a tiny REPL where you and the LLM take turns.</p>" +
  "<h3>14.2 Programmatic usage (API tips)</h3>" +
  "<ul>" +
  "<li>Use `system` messages for immutable persona and `user` messages for actual tasks.</li>" +
  "<li>Use function-calling to get structured responses (JSON) and to automatically trigger local functions.</li>" +
  "</ul>" +
  "<h3>14.3 Working with multiple files</h3>" +
  "<p>When asking the model to modify files, provide file names and contents in a structured way, and request patches (unified diff) rather than full rewritten files.</p>" +
  "<p>Example:</p>" +
  "<pre>" +
  "FILE: src/Program.cs &lt;contents&gt;\n" +
  "\n" +
  "FILE: src/Service.cs &lt;contents&gt;\n" +
  "\n" +
  "Please provide a unified diff patch that fixes bug X." +
  "</pre>" +
  '<h2 id="practical-examples">15. Practical .NET-specific examples (copy & paste)</h2>' +
  "<h3>15.1 Debug NullReferenceException (good prompt)</h3>" +
  "<pre>" +
  "I have this C# code: \n" +
  "\n" +
  'public string JoinNames(List names) { return string.join(",", names); }\n' +
  "\n" +
  "When I call JoinNames(null) it throws NullReferenceException. Show minimal fix and add two xUnit tests: one for null input and one normal input." +
  "</pre>" +
  "<h3>15.2 Convert sync to async (good prompt)</h3>" +
  "<pre>Convert this synchronous method to async using Task, keep same behavior, and provide unit tests illustrating use. Explain deadlock avoidance when using .Result/.Wait().</pre>" +
  '<h2 id="practical-iteration">16. Practical iteration examples (how to refine answers)</h2>' +
  "<ul>" +
  '<li>If code is missing edge cases: "Add handling for X and re-run tests."</li>' +
  '<li>If output too verbose: "Return only a minimal code change in a single code block."</li>' +
  '<li>If performance not good: "Suggest faster approach and provide benchmark skeleton."</li>' +
  "</ul>" +
  "<h2 id=\"dos-donts\">17. Do's & Don'ts (cheat sheet)</h2>" +
  "<p><strong>Do</strong></p>" +
  "<ul>" +
  "<li>Provide MRE, error, and environment.</li>" +
  "<li>Ask for tests and complexity analysis.</li>" +
  "<li>Use constraints and ask for structured output.</li>" +
  "</ul>" +
  "<p><strong>Don't</strong></p>" +
  "<ul>" +
  "<li>Share secrets.</li>" +
  "<li>Use the model as the single source of truth for security or legal matters.</li>" +
  "<li>Expect perfect solutions every time — always validate.</li>" +
  "</ul>" +
  '<h2 id="quick-reference">18. Quick-reference prompt templates (one-liners)</h2>' +
  "<ul>" +
  '<li>"Explain this code to me like I\'m a junior dev: &lt;code&gt;."</li>' +
  '<li>"Fix this bug; return only a unified diff."</li>' +
  '<li>"Refactor this class for SOLID principles and add xUnit tests."</li>' +
  '<li>"Create an OpenAPI 3.0 YAML from this ASP.NET controller."</li>' +
  '<li>"Add telemetry and OpenTelemetry hooks to this .NET app; show code snippets."</li>' +
  "</ul>" +
  '<h2 id="tips">19. Final tips — become an efficient prompt engineer</h2>' +
  "<ol>" +
  "<li>Practice — the more you iterate with LLMs, the better prompts you'll write.</li>" +
  "<li>Keep prompts small and focused. Large tasks: break into steps.</li>" +
  "<li>Save prompt templates you use often.</li>" +
  "<li>Use structured outputs (JSON, diffs) when you want machine-consumable results.</li>" +
  "</ol>" +
  "<hr>" +
  '<p style="font-size:0.95em;color:#aaa;">For full details, see <a href="https://github.com/anu-sharma1587/react-demo/blob/main/gpt-guide.md" target="_blank" rel="noopener">the original guide</a>.</p>';

var contentHI =
  "" +
  '<h1 id="title">डेवलपर्स के लिए प्रभावी ChatGPT — एक शुरुआती → उन्नत मार्गदर्शिका</h1>' +
  "<p><em>एक मित्रवत, व्यावहारिक मार्गदर्शिका जो आपको ChatGPT (या किसी समान LLM) से <strong>सर्वोत्तम उत्तर</strong> प्राप्त करने में मदद करेगी जब आप सॉफ्टवेयर विकास कर रहे हों। बिल्कुल नए शुरुआती और उन डेवलपर्स के लिए डिज़ाइन किया गया है जो अपने प्रॉम्प्ट कौशल को बढ़ाना चाहते हैं।</em></p>" +
  "<h2>यह मार्गदर्शिका क्यों?</h2>" +
  "<p>अगर आप एक डेवलपर हैं, तो ChatGPT आपका रबर-डक, पेयर-प्रोग्रामर, कोड समीक्षक, बग-शिकारी और दस्तावेज़ लेखक बन सकता है — अगर आप इससे सही तरीके से पूछें। यह मार्गदर्शिका आपको सिखाएगी <strong>कैसे</strong> पूछना है ताकि आपको सटीक, कार्रवाई योग्य और सुरक्षित प्रतिक्रियाएँ मिलें।</p>" +
  '<h2 id="basics">1. परिचय — ChatGPT क्या है और डेवलपर के लिए क्यों उपयोगी है</h2>' +
  "<ul>" +
  "<li><strong>ChatGPT = एक LLM (Large Language Model)</strong> जो टेक्स्ट पैटर्न सीखकर जवाब बनाता है। यह अगले शब्द/टोकन की भविष्यवाणी करता है और कोड, स्पष्टीकरण और संरचित आउटपुट उत्पन्न कर सकता है।</li>" +
  "<li>यह कोड <strong>नहीं</strong> चलाता है (जब तक आप ऐसे टूल का उपयोग नहीं करते जो कोड निष्पादित करते हैं)। यह सीखे गए पैटर्न के आधार पर कोड और स्पष्टीकरण <strong>जनरेट</strong> करता है।</li>" +
  "<li><strong>सरल सुझाव:</strong> इसे एक बहुत जानकार इंजीनियर के रूप में देखें जो गलत हो सकता है। हमेशा परिणामों को सत्यापित करें (परीक्षण चलाएं, कोड की समीक्षा करें)।</li>" +
  "</ul>" +
  '<h2 id="steps">2. सबसे पहले कदम — सरल शुरुआत</h2>' +
  "<ol>" +
  '<li>ChatGPT (या अपने LLM इंटरफेस) को खोलें और एक सरल प्रश्न टाइप करें। उदाहरण:<br><code>"C# में स्ट्रिंग को रिवर्स कैसे करें? एक छोटा उदाहरण दिखाएं और जटिलता बताएं।"</code></li>' +
  "<li>उत्तर पढ़ें और कोड को <strong>स्थानीय रूप से चलाएं</strong>।</li>" +
  "<li>अगर यह गलत है, तो त्रुटि के साथ जवाब दें और इसे कोड को ठीक करने के लिए कहें।</li>" +
  "</ol>" +
  "<p><strong>यह क्यों काम करता है:</strong> LLM डिफ़ॉल्ट रूप से स्टेटलेस होते हैं — प्रत्येक संदेश संदर्भ जोड़ता है। सरल शुरू करें, फिर आगे बढ़ें।</p>" +
  '<h2 id="persona">3. ChatGPT में डेवलपर पर्सोना सेट करें (कस्टम निर्देश)</h2>' +
  "<p>लगातार सहायक उत्तर प्राप्त करने के लिए, <strong>कस्टम निर्देश</strong> (या API में सिस्टम संदेश) के माध्यम से अपना ChatGPT <em>पर्सोना</em> सेट करें।</p>" +
  "<p><strong>कॉपी-पेस्ट के लिए तैयार (कस्टम निर्देश)</strong></p>" +
  "<p><strong>मैं चाहता हूं कि ChatGPT मेरे बारे में क्या जाने:</strong></p>" +
  "<pre>मैं एक सॉफ्टवेयर डेवलपर हूं जो मुख्य रूप से .NET (C#) और JavaScript में काम करता है। मैं कोडिंग, डिबगिंग, आर्किटेक्चर और दस्तावेज़ीकरण के लिए ChatGPT का उपयोग करता हूं। मुझे उदाहरणों के साथ छोटे, स्पष्ट उत्तर और एक-पैराग्राफ सारांश पसंद हैं।</pre>" +
  "<p><strong>मैं चाहता हूं कि ChatGPT कैसे जवाब दे:</strong></p>" +
  "<pre>- सरल हिंदी/अंग्रेजी का उपयोग करें, जब सहायक हो तो वास्तविक दुनिया के उदाहरणों के साथ समझाएं।\n" +
  '- चलाने योग्य कोड स्निपेट प्रदान करें (डिफ़ॉल्ट रूप से C#) और उन्हें "```csharp" के साथ चिह्नित करें।\n' +
  "- जब फिक्स सुझाते हैं, तो हमेशा एक संक्षिप्त स्पष्टीकरण जोड़ें कि परिवर्तन कैसे मदद करता है।\n" +
  "- यदि समाधान में ट्रेड-ऑफ़ हैं, तो उन्हें संक्षेप में सूचीबद्ध करें।\n" +
  '- यदि ऐसे तथ्यों के बारे में अनिश्चित हैं जो बदल सकते हैं (संस्करण, रिलीज तिथियां), तो कहें "मैं अप टू डेट नहीं हो सकता" और जांचने की पेशकश करें।</pre>' +
  "<p>इन्हें कस्टम निर्देशों में जोड़ने के बाद, ChatGPT स्वचालित रूप से उस शैली का उपयोग करने की प्रवृत्ति रखेगा।</p>" +
  '<h2 id="prompting">4. मुख्य प्रॉम्प्टिंग तकनीकें (बेसिक → प्रभावी)</h2>' +
  "<h3>4.1 स्पष्ट रहें</h3>" +
  '<p>बुरा: "मेरा कोड ठीक करें"<br>बेहतर: "इस C# मेथड को ठीक करें जो सूची खाली होने पर NullReferenceException फेंकता है। न्यूनतम फिक्स और एक-लाइन स्पष्टीकरण दिखाएं।"</p>' +
  "<h3>4.2 संदर्भ और न्यूनतम पुनरुत्पादन योग्य उदाहरण (MRE) प्रदान करें</h3>" +
  "<ul>" +
  "<li>समस्या को पुनरुत्पादित करने वाला सबसे छोटा कोड दें।</li>" +
  "<li>त्रुटि संदेश और स्टैक ट्रेस शामिल करें।</li>" +
  "</ul>" +
  "<p>उदाहरण प्रॉम्प्ट:</p>" +
  '<p>"इस C# स्निपेट में मुझे लाइन 12 पर NullReferenceException मिलता है। यहां कोड है: &lt;code&gt;। कृपया एक फिक्स दिखाएं और मूल कारण बताएं।"</p>' +
  "<h3>4.3 आउटपुट फॉर्मेट के लिए पूछें</h3>" +
  "<p>सहायक से एक ऐसे प्रारूप में प्रतिक्रिया देने के लिए कहें जिसे आप उपभोग कर सकें। उदाहरण:</p>" +
  "<ul>" +
  "<li>केवल एक कोड ब्लॉक में फिक्स्ड C# मेथड के साथ जवाब दें।</li>" +
  "<li>कुंजियों के साथ एक JSON वापस करें: स्पष्टीकरण, पैच (एकीकृत अंतर), परीक्षण।</li>" +
  "</ul>" +
  "<h3>4.4 कोड और लॉग के लिए सीमांकक का उपयोग करें</h3>" +
  "<p>भ्रम से बचने के लिए ट्रिपल बैकटिक्स के साथ कोड या लॉग लपेटें।</p>" +
  "<pre>&lt;code&gt;\nआपका कोड यहां\n&lt;/code&gt;</pre>" +
  "<p>यह मॉडल को आपके इनपुट को गलत समझने से रोकता है।</p>" +
  '<h2 id="intermediate">5. मध्यवर्ती प्रॉम्प्ट — इसे सहायक और परीक्षण योग्य बनाएं</h2>' +
  "<h3>5.1 कुछ-शॉट उदाहरण</h3>" +
  "<p>आप जिस शैली को चाहते हैं उसके एक या दो उदाहरण दिखाएं।</p>" +
  '<p>उदाहरण: "इस नमूने की तरह फ़ंक्शन लिखें: [उदाहरण]। अब उसी शैली में X को लागू करें।"</p>' +
  "<h3>5.2 परीक्षणों के लिए पूछें</h3>" +
  "<p>हमेशा पूछें: हैप्पी-पाथ और एज केस को कवर करने वाले यूनिट टेस्ट (xUnit/NUnit) जोड़ें।</p>" +
  "<h3>5.3 जटिलता/सुरक्षा ट्रेड-ऑफ के लिए पूछें</h3>" +
  "<ul>" +
  "<li>समय/स्थान जटिलता (बिग-ओ) समझाएं।</li>" +
  "<li>इस एंडपॉइंट के लिए सुरक्षा चिंताओं और उपशमन को सूचीबद्ध करें।</li>" +
  "</ul>" +
  "<h3>5.4 नौसिखिए के लिए स्पष्टीकरण का अनुरोध करें</h3>" +
  "<p>परिवर्तन को इस तरह समझाएं जैसे मैं एक जूनियर डेवलपर हूं। एक-लाइन सारांश शामिल करें, फिर एक कदम-दर-कदम स्पष्टीकरण।</p>" +
  '<h2 id="advanced">6. उन्नत प्रॉम्प्टिंग और वर्कफ़्लो</h2>' +
  "<h3>6.1 चरण-दर-चरण विघटन</h3>" +
  "<p>यदि कार्य बड़ा है, तो मॉडल से पहले योजना बनाने के लिए कहें:</p>" +
  "<ul>" +
  "<li>पहले एक 5-चरण योजना प्रदान करें।</li>" +
  "<li>फिर: चरण 1 को निष्पादित करें और कोड दिखाएं।</li>" +
  "</ul>" +
  "<p>यह भ्रम को कम करता है और संरचित आउटपुट उत्पन्न करता है।</p>" +
  "<h3>6.2 रोल-प्ले / पर्सोनाज</h3>" +
  '<p>सहायक से एक विशिष्ट भूमिका निभाने के लिए कहें: "एक वरिष्ठ .NET आर्किटेक्ट के रूप में कार्य करें और इस माइक्रोसर्विस डिज़ाइन की समीक्षा करें।"</p>' +
  "<h3>6.3 आउटपुट को निर्देशित करने के लिए बाधाओं का उपयोग करें</h3>" +
  "<ul>" +
  "<li>फ़ंक्शन को < 30 लाइनों तक सीमित करें।</li>" +
  "<li>तृतीय-पक्ष लाइब्रेरी का उपयोग न करें।</li>" +
  "<li>केवल JSON लौटाएं।</li>" +
  "</ul>" +
  "<p>बाधाएँ संक्षिप्त और उपयोगी उत्तरों को बाध्य करती हैं।</p>" +
  "<h3>6.4 पुनरावृत्त सुधार</h3>" +
  "<p>मॉडल को एक पेयर-प्रोग्रामर की तरह व्यवहार करें: एक परिवर्तन के लिए पूछें, समीक्षा करें, फिर सुधार के लिए पूछें।</p>" +
  "<h3>6.5 फ़ंक्शन कॉलिंग / टूल्स का उपयोग करें (API उन्नत)</h3>" +
  "<p>यदि OpenAI API या फ़ंक्शन कॉलिंग वाले LLM का उपयोग कर रहे हैं: वांछित आउटपुट के लिए JSON स्कीमा परिभाषित करें। यह प्रतिक्रियाओं को संरचित और मशीन-पार्सेबल बनाता है।</p>" +
  "<p>सरल उदाहरण स्कीमा विचार (छद्म):</p>" +
  '<pre>{"name":"fix-suggestion","arguments":{"explanation":"string","patch":"string"}}</pre>' +
  "<p>(फ़ंक्शन-कॉलिंग को लागू करना एक API-स्तरीय सुविधा है — प्रदाता दस्तावेज़ों को देखें।)</p>" +
  '<h2 id="debug">7. डीबगिंग सहायता के लिए कैसे पूछें (एक चरण-दर-चरण वर्कफ़्लो)</h2>' +
  "<ol>" +
  "<li>न्यूनतम पुनरुत्पादन योग्य उदाहरण (MRE) प्रदान करें।</li>" +
  "<li>त्रुटि संदेश और स्टैक ट्रेस प्रदान करें।</li>" +
  "<li>आपने क्या कोशिश की और आप क्या उम्मीद करते हैं, इसका वर्णन करें।</li>" +
  "<li>मूल कारण विश्लेषण और फिर एक न्यूनतम फिक्स के लिए पूछें।</li>" +
  "<li>यूनिट टेस्ट के लिए पूछें जो फिक्स को पुनरुत्पादित और सत्यापित करते हैं।</li>" +
  "</ol>" +
  "<p>उदाहरण प्रॉम्प्ट (अच्छा):</p>" +
  "<pre>" +
  "मेरे पास एक C# मेथड है जो NullReferenceException फेंकता है। कोड:\n" +
  "\n" +
  'public string JoinNames(List&lt;string&gt; names) { return string.Join(",", names); }\n' +
  "\n" +
  "त्रुटि: System.NullReferenceException: Object reference not set to an instance of an object.\n" +
  "कृपया:\n" +
  "(1) 2 लाइनों में मूल कारण बताएं,\n" +
  "(2) न्यूनतम सुधारित कोड प्रदान करें,\n" +
  "(3) दो यूनिट टेस्ट (xUnit) जोड़ें — एक null इनपुट के लिए और एक सामान्य इनपुट के लिए।" +
  "</pre>" +
  '<h2 id="code-review">8. कोड समीक्षा और रिफैक्टर प्रॉम्प्ट</h2>' +
  "<ul>" +
  "<li>इस मेथड को थ्रेड-सेफ बनाने के लिए रिफैक्टर करें और परिवर्तनों को समझाएं।</li>" +
  "<li>प्रदर्शन सुधार सुझाएं और एक बेंचमार्क स्निपेट दिखाएं। (आवश्यकतानुसार BenchmarkDotNet उदाहरण के लिए पूछें)</li>" +
  "<li>इस सिंक्रोनस मेथड को async/await में बदलें और प्रभाव समझाएं।</li>" +
  "</ul>" +
  "<p>पूछें: पहले/बाद में कोड, स्पष्टीकरण, परीक्षण, और ट्रेड-ऑफ की सूची।</p>" +
  '<h2 id="templates">9. प्रॉम्प्ट टेम्पलेट — कॉपी और उपयोग करें</h2>' +
  "<p>नीचे उपयोग के लिए तैयार प्रॉम्प्ट हैं। प्लेसहोल्डर्स को बदलें।</p>" +
  "<p><strong>A. फीचर लागू करें (C#)</strong></p>" +
  "<pre>C# में एक मेथड `{{MethodSignature}}` लागू करें। आवश्यकताएँ:\n" +
  "* इनपुट: {{inputs}}\n" +
  "* व्यवहार: {{behavior}}\n" +
  "* प्रदर्शन: यदि संभव हो तो O(n) लक्ष्य रखें\n" +
  "  केवल मेथड और आवश्यकतानुसार छोटे हेल्पर के साथ एक C# कोड ब्लॉक लौटाएं। एक-लाइन स्पष्टीकरण जोड़ें।</pre>" +
  "<p><strong>B. डीबग और पैच</strong></p>" +
  "<pre>मेरे पास यह कोड है (ट्रिपल बैकटिक्स में)। यह फेंकता है: {{error}} स्टैक ट्रेस के साथ: {{stack}}। प्रदान करें:\n" +
  "1. संक्षिप्त मूल कारण, 2) न्यूनतम पैच (केवल एकीकृत अंतर में बदली गई लाइनें), 3) यूनिट टेस्ट जो पैच से पहले विफल होते हैं और बाद में पास होते हैं।</pre>" +
  "<p><strong>C. पठनीयता और परीक्षणों के लिए रिफैक्टर</strong></p>" +
  "<pre>स्पष्टता के लिए निम्नलिखित C# क्लास को रिफैक्टर करें, जहां संभव हो SOLID सिद्धांतों को सुनिश्चित करें, और मुख्य व्यवहारों के लिए xUnit परीक्षण जोड़ें। रिफैक्टर्ड क्लास और परीक्षणों के लिए कोड ब्लॉक लौटाएं।</pre>" +
  "<p><strong>D. OpenAPI जनरेट करें</strong></p>" +
  "<pre>यहां एक कंट्रोलर कोड है। इसके लिए एक OpenAPI 3.0 स्पेक जनरेट करें। केवल वैध YAML प्रदान करें।</pre>" +
  '<h2 id="working-with-examples">10. उदाहरण और लॉग के साथ काम करना (सर्वोत्तम प्रथाएं)</h2>' +
  "<ul>" +
  "<li>लॉग को न्यूनतम लाइनों तक ट्रिम करें जो संदर्भ के लिए आवश्यक हैं (त्रुटि + कुछ पूर्ववर्ती लाइनें)।</li>" +
  "<li>साझा करने से पहले संवेदनशील जानकारी (API कुंजियां, टोकन, पासवर्ड) को मास्क करें।</li>" +
  "<li>पर्यावरण की जानकारी शामिल करें: OS, .NET संस्करण, पैकेज संस्करण।</li>" +
  "</ul>" +
  "<p>एक अच्छी बग रिपोर्ट के अंत का उदाहरण:</p>" +
  "<pre>" +
  "OS: Windows 11\n" +
  ".NET SDK: 8.0.100\n" +
  "ऐप लॉग:\n" +
  "System.NullReferenceException: Object reference not set to an instance of an object.\n" +
  "at MyApp.Service.DoWork() in /src/Service.cs:line 42" +
  "</pre>" +
  '<h2 id="avoiding-pitfalls">11. सामान्य पिटफॉल से बचना (भ्रम और अस्पष्टता)</h2>' +
  "<ul>" +
  '<li>सत्यापन के बिना तथ्यात्मक दावों (जैसे, वर्तमान रिलीज तिथियां) के लिए न पूछें। यदि आपको वर्तमान तथ्यों की आवश्यकता है, तो मॉडल से कहें कि "मैं अप टू डेट नहीं हो सकता" या ऐसे टूल का उपयोग करें जो ब्राउज़ कर सकता है।</li>' +
  "<li>अस्पष्ट प्रॉम्प्ट से बचें: वांछित भाषा, फ्रेमवर्क और संस्करण शामिल करें।</li>" +
  "<li>जब मॉडल महत्वपूर्ण तथ्य बताता है (सुरक्षा कमजोरियां, CVE नंबर, आदि) तो उद्धरणों के लिए पूछें।</li>" +
  "</ul>" +
  '<h2 id="testing-answers">12. मॉडल उत्तरों का परीक्षण — कैसे सत्यापित करें</h2>' +
  "<ul>" +
  "<li>कोड चलाएं और यूनिट टेस्ट लिखें।</li>" +
  "<li>कोड गुणवत्ता का सत्यापन करने के लिए स्थिर विश्लेषण टूल (Roslyn analyzers, dotnet format, SonarCloud) का उपयोग करें।</li>" +
  "<li>प्रदर्शन परिवर्तनों के लिए, BenchmarkDotNet का उपयोग करें।</li>" +
  "</ul>" +
  "<p>नमूना सत्यापन प्रॉम्प्ट:</p>" +
  "<pre>आपके द्वारा लिखे गए फ़ंक्शन के लिए तीन xUnit परीक्षण प्रदान करें। परीक्षण `dotnet test` के साथ चलाने योग्य होने चाहिए।</pre>" +
  '<h2 id="security-privacy">13. LLM का उपयोग करते समय सुरक्षा और गोपनीयता</h2>' +
  "<ul>" +
  "<li>कभी भी रहस्य (निजी कुंजियां, उत्पादन कनेक्शन स्ट्रिंग्स) पेस्ट न करें। उन्हें प्लेसहोल्डर से बदलें।</li>" +
  "<li>यदि लॉग साझा कर रहे हैं, तो ईमेल, आईपी, टोकन को रिडैक्ट करें।</li>" +
  "<li>संवेदनशील व्यापार तर्क के बारे में सावधान रहें जिसे तृतीय-पक्ष सेवाओं को उजागर नहीं किया जाना चाहिए।</li>" +
  "</ul>" +
  '<h2 id="advanced-patterns">14. पावर यूजर्स के लिए उन्नत पैटर्न</h2>' +
  "<h3>14.1 कॉल को श्रृंखलाबद्ध करना (टूलिंग वर्कफ़्लो)</h3>" +
  "<ol>" +
  "<li>LLM से एक छोटी योजना बनाने के लिए कहें।</li>" +
  "<li>स्थानीय रूप से चरण 1 निष्पादित करें।</li>" +
  "<li>परिणाम LLM को वापस करें और चरण 2 के लिए पूछें।</li>" +
  "</ol>" +
  "<p>यह एक छोटा REPL की तरह है जहां आप और LLM बारी-बारी से भाग लेते हैं।</p>" +
  "<h3>14.2 प्रोग्रामेटिक उपयोग (API टिप्स)</h3>" +
  "<ul>" +
  "<li>अपरिवर्तनीय पर्सोना के लिए `system` संदेशों और वास्तविक कार्यों के लिए `user` संदेशों का उपयोग करें।</li>" +
  "<li>संरचित प्रतिक्रियाएँ (JSON) प्राप्त करने और स्थानीय फ़ंक्शन को स्वचालित रूप से ट्रिगर करने के लिए फ़ंक्शन-कॉलिंग का उपयोग करें।</li>" +
  "</ul>" +
  "<h3>14.3 कई फ़ाइलों के साथ काम करना</h3>" +
  "<p>जब मॉडल से फ़ाइलों को संशोधित करने के लिए कहते हैं, तो फ़ाइल नाम और सामग्री को संरचित तरीके से प्रदान करें, और पूरी फिर से लिखी गई फ़ाइलों के बजाय पैच (एकीकृत अंतर) का अनुरोध करें।</p>" +
  "<p>उदाहरण:</p>" +
  "<pre>" +
  "FILE: src/Program.cs &lt;contents&gt;\n" +
  "\n" +
  "FILE: src/Service.cs &lt;contents&gt;\n" +
  "\n" +
  "कृपया बग X को ठीक करने के लिए एक एकीकृत अंतर पैच प्रदान करें।" +
  "</pre>" +
  '<h2 id="practical-examples">15. व्यावहारिक .NET-विशिष्ट उदाहरण (कॉपी और पेस्ट)</h2>' +
  "<h3>15.1 NullReferenceException डीबग (अच्छा प्रॉम्प्ट)</h3>" +
  "<pre>" +
  "मेरे पास यह C# कोड है: \n" +
  "\n" +
  'public string JoinNames(List names) { return string.join(",", names); }\n' +
  "\n" +
  "जब मैं JoinNames(null) कॉल करता हूं तो यह NullReferenceException फेंकता है। न्यूनतम फिक्स दिखाएं और दो xUnit परीक्षण जोड़ें: एक null इनपुट के लिए और एक सामान्य इनपुट के लिए।" +
  "</pre>" +
  "<h3>15.2 सिंक्रोनस को एसिंक्रोनस में बदलें (अच्छा प्रॉम्प्ट)</h3>" +
  "<pre>इस सिंक्रोनस मेथड को Task का उपयोग करके एसिंक्रोनस में बदलें, समान व्यवहार रखें, और उपयोग को दर्शाने वाले यूनिट टेस्ट प्रदान करें। .Result/.Wait() का उपयोग करते समय डेडलॉक से बचने के बारे में समझाएं।</pre>" +
  '<h2 id="practical-iteration">16. व्यावहारिक इटरेशन उदाहरण (उत्तरों को कैसे परिष्कृत करें)</h2>' +
  "<ul>" +
  '<li>यदि कोड में एज केस गायब हैं: "X के लिए हैंडलिंग जोड़ें और परीक्षण फिर से चलाएं।"</li>' +
  '<li>यदि आउटपुट बहुत वर्बोस है: "केवल एक कोड ब्लॉक में न्यूनतम कोड परिवर्तन लौटाएं।"</li>' +
  '<li>यदि प्रदर्शन अच्छा नहीं है: "तेज़ दृष्टिकोण सुझाएं और बेंचमार्क स्केलेटन प्रदान करें।"</li>' +
  "</ul>" +
  '<h2 id="dos-donts">17. क्या करें और क्या न करें (चीट शीट)</h2>' +
  "<p><strong>करें</strong></p>" +
  "<ul>" +
  "<li>MRE, त्रुटि और पर्यावरण प्रदान करें।</li>" +
  "<li>परीक्षण और जटिलता विश्लेषण के लिए पूछें।</li>" +
  "<li>बाधाओं का उपयोग करें और संरचित आउटपुट के लिए पूछें।</li>" +
  "</ul>" +
  "<p><strong>न करें</strong></p>" +
  "<ul>" +
  "<li>रहस्य साझा करें।</li>" +
  "<li>सुरक्षा या कानूनी मामलों के लिए मॉडल को एकमात्र सत्य स्रोत के रूप में उपयोग करें।</li>" +
  "<li>हर बार परिपूर्ण समाधान की उम्मीद करें — हमेशा सत्यापित करें।</li>" +
  "</ul>" +
  '<h2 id="quick-reference">18. त्वरित-संदर्भ प्रॉम्प्ट टेम्पलेट (एक-लाइनर)</h2>' +
  "<ul>" +
  '<li>"मुझे इस कोड को समझाएं जैसे मैं एक जूनियर डेव हूं: &lt;code&gt;।"</li>' +
  '<li>"इस बग को ठीक करें; केवल एक एकीकृत डिफ़ वापस करें।"</li>' +
  '<li>"SOLID सिद्धांतों के लिए इस क्लास को रिफैक्टर करें और xUnit परीक्षण जोड़ें।"</li>' +
  '<li>"इस ASP.NET कंट्रोलर से एक OpenAPI 3.0 YAML बनाएं।"</li>' +
  '<li>"इस .NET ऐप में टेलीमेट्री और OpenTelemetry हुक जोड़ें; कोड स्निपेट दिखाएं।"</li>' +
  "</ul>" +
  '<h2 id="tips">19. अंतिम सुझाव — एक कुशल प्रॉम्प्ट इंजीनियर बनें</h2>' +
  "<ol>" +
  "<li>अभ्यास — जितना अधिक आप LLM के साथ इटरेट करेंगे, उतने बेहतर प्रॉम्प्ट आप लिखेंगे।</li>" +
  "<li>प्रॉम्प्ट को छोटा और केंद्रित रखें। बड़े कार्य: चरणों में विभाजित करें।</li>" +
  "<li>अक्सर उपयोग किए जाने वाले प्रॉम्प्ट टेम्पलेट सहेजें।</li>" +
  "<li>जब आप मशीन-उपभोग्य परिणाम चाहते हैं तो संरचित आउटपुट (JSON, diffs) का उपयोग करें।</li>" +
  "</ol>" +
  "<hr>" +
  '<p style="font-size:0.95em;color:#aaa;">पूरा गाइड देखें <a href="https://github.com/anu-sharma1587/react-demo/blob/main/gpt-guide.md" target="_blank">यहाँ</a>.</p>';

// --- Tab switching logic ---
console.log("Script is running");
var tabEN = document.getElementById("tab-en");
var tabHI = document.getElementById("tab-hi");
var contentENSection = document.getElementById("content-en");
var contentHISection = document.getElementById("content-hi");
var pageTitle = document.querySelector("h1");
var footer = document.querySelector("footer p");
var navLinks = document.querySelectorAll(".nav-link");
console.log("Elements:", { tabEN, tabHI, contentENSection, contentHISection });

// Define navigation text for both languages
const navTextHI = {
  basics: "बुनियादी",
  steps: "पहले कदम",
  persona: "पर्सोना",
  prompting: "प्रॉम्प्टिंग",
  intermediate: "मध्यवर्ती",
  advanced: "उन्नत",
  debug: "डीबगिंग",
  templates: "टेम्पलेट",
  tips: "सुझाव",
};

const navTextEN = {
  basics: "Basics",
  steps: "First Steps",
  persona: "Persona",
  prompting: "Prompting",
  intermediate: "Intermediate",
  advanced: "Advanced",
  debug: "Debugging",
  templates: "Templates",
  tips: "Tips",
};

// Update UI elements based on language
function updateUIForLanguage(isEnglish) {
  // Update page title
  pageTitle.textContent = isEnglish
    ? "Effective ChatGPT for Developers — A Beginner → Advanced Guide"
    : "डेवलपर्स के लिए प्रभावी ChatGPT मार्गदर्शिका";

  // Update navigation links
  navLinks.forEach(function (link) {
    const section = link.getAttribute("data-section");
    link.textContent = isEnglish ? navTextEN[section] : navTextHI[section];
  });

  // Update footer
  footer.innerHTML = isEnglish
    ? '© 2025 Effective ChatGPT Guide | <a href="https://github.com/anu-sharma1587/react-demo/blob/main/gpt-guide.md" target="_blank" rel="noopener">Source</a>'
    : '© 2025 प्रभावी ChatGPT मार्गदर्शिका | <a href="https://github.com/anu-sharma1587/react-demo/blob/main/gpt-guide.md" target="_blank" rel="noopener">स्रोत</a>';
}

tabEN.addEventListener("click", function () {
  tabEN.classList.add("active");
  tabHI.classList.remove("active");
  contentENSection.classList.remove("content-hidden");
  contentHISection.classList.add("content-hidden");
  updateUIForLanguage(true);
});

tabHI.addEventListener("click", function () {
  tabHI.classList.add("active");
  tabEN.classList.remove("active");
  contentHISection.classList.remove("content-hidden");
  contentENSection.classList.add("content-hidden");
  updateUIForLanguage(false);
});

// Inject content
contentENSection.innerHTML = contentEN;
contentHISection.innerHTML = contentHI;

// Initialize UI with Hindi language (since Hindi is the default)
updateUIForLanguage(false);

// --- Navigation scroll logic ---
function scrollToSection(sectionId, lang) {
  var section = lang === "en" ? contentENSection : contentHISection;
  var el = section.querySelector("#" + sectionId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

document.querySelectorAll(".nav-link").forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    var sectionId = link.getAttribute("data-section");
    var lang = tabEN.classList.contains("active") ? "en" : "hi";
    scrollToSection(sectionId, lang);
  });
});
