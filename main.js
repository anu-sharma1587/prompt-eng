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
  '<h2 id="basics">1. परिचय — ChatGPT क्या है और डेवलपर के लिए क्यों उपयोगी है</h2>' +
  "<ul>" +
  "<li>ChatGPT = एक LLM (Large Language Model) जो टेक्स्ट पैटर्न सीखकर जवाब बनाता है।</li>" +
  "<li>यह कोड लिख सकता, समझा सकता, रिफैक्टर कर सकता, बग ढूंढने में मदद कर सकता और डॉक्यूमेंटेशन बना सकता है।</li>" +
  '<li><b>महत्वपूर्ण:</b> यह "जानकारी" जनरेट करता है; यह आपका रनटाइम नहीं है — यानी मॉडल को हमेशा सत्य मानकर भरोसा मत कीजिए। कोड को चलाकर वेरिफाई करें।</li>' +
  "</ul>" +
  '<h2 id="steps">2. सबसे पहले कदम — सरल शुरुआत</h2>' +
  "<ol>" +
  "<li>छोटा सवाल के साथ शुरू करें — उदाहरण: <code>C# में string reverse कैसे करें? एक छोटा उदाहरण और समय जटिलता बताइए।</code></li>" +
  "<li>आया हुआ कोड लोकल मशीन पर चलाइए।</li>" +
  '<li>अगर एरर आए तो पूरा एरर और छोटी-सी reproduction जानकारी देकर पूछिए: "यह एरर आ रहा है: &lt;stacktrace&gt;. मेरी मशीन पर .NET 8 है."</li>' +
  "</ol>" +
  "<p>क्यों: छोटे-छोटे इटरेशन से मॉडल आपको बेहतर, प्रैक्टिकल जवाब देता है।</p>" +
  '<h2 id="persona">3. ChatGPT persona (Custom Instructions) कैसे सेट करें</h2>' +
  "<ul>" +
  '<li>ChatGPT में "Custom Instructions" सेट करने से हर जवाब आपकी पसंद के हिसाब से आता है।</li>' +
  "<li>उदाहरण:<pre>मैं एक सॉफ़्टवेयर डेवलपर हूँ, मुख्यतः .NET (C#) और JavaScript पर काम करता/करती हूँ। मैं ChatGPT का उपयोग कोडिंग, डिबगिंग, आर्किटेक्चर और डॉक्यूमेंटेशन के लिए करता/करती हूँ। मुझे छोटे, स्पष्ट उदाहरण और एक-लाइन सारांश पसंद हैं।</pre></li>" +
  '<li>कैसे जवाब चाहिए:<pre>- सरल भाषा और आवश्यक होने पर वास्तविक दुनिया के उदाहरण दें।\n- चलाने योग्य कोड ब्लॉक्स दें (प्राथमिकता C#), और ऊपर एक-लाइन सारांश दें।\n- बगfix में मिनिमल पैच और एक-लाइन कारण बताएं।\n- यदि तथ्य अस्थिर हो सकते हैं, तो "मैं अपडेटेड नहीं हो सकता" बताएं।</pre></li>' +
  "</ul>" +
  '<h2 id="prompting">4. बुनियादी (Basic) प्रॉम्प्ट टेक्निक्स</h2>' +
  "<ul>" +
  '<li><b>स्पष्ट बनें:</b> "C# में यह मेथड NullReferenceException दे रहा है — छोटा फिक्स और 1 लाइन में कारण बताइए।"</li>' +
  "<li><b>Minimal Reproducible Example (MRE) दें:</b> केवल वही कोड दें जो समस्या पैदा कर रहा हो। एरर मैसेज और स्टैक ट्रेस डालें।</li>" +
  '<li><b>आउटपुट फॉर्मैट माँगे:</b> "सिर्फ़ सही किया हुआ मेथड एक C# कोड ब्लॉक में दें।" या "JSON में जवाब दें: {explanation, patch, tests}"</li>' +
  "<li><b>कोड और लॉग्स के लिए डेलिमिटर का उपयोग करें:</b> Triple backticks (```) का प्रयोग करें ताकि मॉडल सही तरह से समझे।</li>" +
  "</ul>" +
  '<h2 id="intermediate">5. मध्य (Intermediate) स्तर — टेस्टेबल और व्यावहारिक प्रॉम्प्ट</h2>' +
  "<ul>" +
  '<li>एक छोटा उदाहरण दिखाएँ कि चाहते हुए स्टाइल क्या है और कहें: "इसी स्टाइल में X बनाइए।"</li>' +
  "<li>हमेशा माँगे: xUnit में यूनिट टेस्ट — happy-path और edge-cases शामिल करें।</li>" +
  '<li>Trade-offs और सुरक्षा: "समय/स्पेस जटिलता बताइए और सुरक्षा चिंताएँ (input validation, injection) लिखिए।"</li>' +
  '<li>नौसिखिए को समझाइए विकल्प: "बदलाव को ज्यूनीयर डेवलपर की तरह समझाइए — एक लाइन सारांश, फिर step-by-step।"</li>' +
  "</ul>" +
  '<h2 id="advanced">6. उन्नत (Advanced) पैटर्न और वर्कफ़्लो</h2>' +
  "<ul>" +
  '<li>Step-by-step decomposition: "एक 5-step plan दें।" फिर: "Step 1 अमल में लाओ और कोड दिखाइए।"</li>' +
  '<li>रोल-प्ले (Personas): "Act as a senior .NET architect and review this microservice design."</li>' +
  '<li>Constraints (बाधाएँ): "Method को 30 lines से कम रखें" या "कोई external library इस्तेमाल न करें"</li>' +
  '<li>Iterative refinement: छोटे-छोटे बदलाव पूछें: "Edge-case जोड़िये" → "बदलाव के बाद टेस्ट चलाइए"।</li>' +
  "<li>Function-calling और structured output (API उपयोगकर्ताओं के लिए): function-calling से JSON आउटपुट लें ताकि आपका प्रोग्राम उसे पार्स कर सके।</li>" +
  "</ul>" +
  '<h2 id="debug">7. Debugging के लिए सही वर्कफ़्लो (स्टेप-बाय-स्टेप)</h2>' +
  "<ol>" +
  "<li>Minimal reproducible example दें (code)।</li>" +
  "<li>एरर मैसेज और स्टैक ट्रेस दे।</li>" +
  "<li>आपने क्या ट्राई किया — बताइए।</li>" +
  "<li>पूछिए: (A) root cause 2 लाइन में, (B) छोटा फ़िक्स, (C) 2 xUnit टेस्ट (null और normal)।</li>" +
  "</ol>" +
  '<h2 id="templates">8. तैयार-इस्तेमाल प्रॉम्प्ट टेम्पलेट्स (Copy & Paste)</h2>' +
  "<ul>" +
  "<li>Feature implement (C#):<br><pre>Implement a method {{MethodSignature}} in C#. Requirements:\n- Inputs: {{inputs}}\n- Behavior: {{behavior}}\n- Performance: target O(n) if possible\nReturn only a C# code block with the method and accompanying small helper if needed. Add one-line explanation.</pre></li>" +
  "<li>Debug & patch:<br><pre>I have this code (in triple backticks). It throws: {{error}} with stack trace: {{stack}}. Provide:\n1) brief root cause, 2) minimal patch (only changed lines in a unified diff), 3) unit tests that fail before patch and pass after.</pre></li>" +
  "<li>Refactor for readability & tests:<br><pre>Refactor the following C# class for clarity, ensure SOLID principles where possible, and add xUnit tests for main behaviors. Return code blocks for refactored class and tests.</pre></li>" +
  "<li>Generate OpenAPI:<br><pre>Here is a controller code. Generate an OpenAPI 3.0 spec for it. Provide only valid YAML.</pre></li>" +
  "</ul>" +
  '<h2 id="tips">9. आगे क्या करें — अभ्यास, टूल्स और संसाधन</h2>' +
  "<ul>" +
  "<li>अभ्यास: रोज़ाना 2 छोटे प्रॉम्प्ट बनाइए और iterate कीजिए।</li>" +
  "<li>टूल्स: dotnet CLI, xUnit, BenchmarkDotNet, Roslyn analyzers</li>" +
  "<li>प्राइवेट/ऑन-प्रेम LLM के लिए: HuggingFace/Local LLM या कम्पनी-ऑन-प्रेम समाधान विचार करें (गोपनीयता के लिए)।</li>" +
  "</ul>" +
  "<hr>" +
  '<p style="font-size:0.95em;color:#aaa;">पूरा गाइड देखें <a href="https://github.com/anu-sharma1587/react-demo/blob/main/gpt-guide.md" target="_blank">यहाँ</a>.</p>';

// --- Tab switching logic ---
console.log("Script is running");
var tabEN = document.getElementById("tab-en");
var tabHI = document.getElementById("tab-hi");
var contentENSection = document.getElementById("content-en");
var contentHISection = document.getElementById("content-hi");
console.log("Elements:", { tabEN, tabHI, contentENSection, contentHISection });

tabEN.addEventListener("click", function () {
  tabEN.classList.add("active");
  tabHI.classList.remove("active");
  contentENSection.style.display = "";
  contentHISection.style.display = "none";
});

tabHI.addEventListener("click", function () {
  tabHI.classList.add("active");
  tabEN.classList.remove("active");
  contentHISection.style.display = "";
  contentENSection.style.display = "none";
});

// Inject content
contentENSection.innerHTML = contentEN;
contentHISection.innerHTML = contentHI;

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
