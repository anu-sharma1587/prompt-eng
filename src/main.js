
// main.js
// --- Content for both languages (all HTML as string literals, no unescaped backticks) ---
var contentEN = "" +
  '<h2 id="basics">1. Very Basics — what is ChatGPT and how it helps developers</h2>' +
  '<ul>' +
    '<li>ChatGPT = a Large Language Model (LLM) trained on a large set of text. It predicts the next word/token and can produce code, explanations, and structured outputs.</li>' +
    '<li>It does not run your code (unless you use tools that execute code). It generates code and explanations based on patterns it learned.</li>' +
    '<li><b>Tip:</b> Treat it like a very knowledgeable engineer who can be mistaken. Always validate results (run tests, review code).</li>' +
  '</ul>' +
  '<h2 id="steps">2. Quick first steps for absolute beginners</h2>' +
  '<ol>' +
    '<li>Open ChatGPT (or your LLM interface) and type a simple question. Example:<br><code>How do I reverse a string in C#? Show a short example and explain complexity.</code></li>' +
    '<li>Read the answer and run the code locally.</li>' +
    '<li>If it\'s wrong, reply with the error and ask it to fix the code.</li>' +
  '</ol>' +
  '<p>Why this works: LLMs are stateless by default — each message adds context. Start simple, then iterate.</p>' +
  '<h2 id="persona">3. Set a developer persona in ChatGPT (Custom Instructions)</h2>' +
  '<ul>' +
    '<li>Set up your ChatGPT persona through Custom Instructions (or system message in API).</li>' +
    '<li>Example: <pre>I am a software developer who primarily works in .NET (C#) and JavaScript. I use ChatGPT for coding, debugging, architecture, and documentation. I like short, clear answers with examples and a one-paragraph summary.</pre></li>' +
    '<li>How I want ChatGPT to respond:<pre>- Use simple English, explain with real-world analogies when helpful.\n- Provide runnable code snippets (C# by default) and mark them with code blocks.\n- When suggesting fixes, always add a short explanation of why the change helps.\n- If the solution has trade-offs, list them briefly.\n- If uncertain about facts that could change (versions, release dates), say "I may be out of date" and offer to check.</pre></li>' +
  '</ul>' +
  '<h2 id="prompting">4. Core prompting techniques (Basic → Effective)</h2>' +
  '<ul>' +
    '<li><b>Be specific:</b> "Fix this C# method that throws NullReferenceException when list is empty. Show minimal fix and a one-line explanation."</li>' +
    '<li><b>Provide context & minimal reproducible example (MRE):</b> Give the smallest code that reproduces the problem. Include the error message and stack trace.</li>' +
    '<li><b>Ask for output format:</b> e.g. "Respond with only the fixed C# method in a single code block."</li>' +
    '<li><b>Use delimiters for code and logs:</b> Wrap code or logs with triple backticks to avoid confusion.</li>' +
  '</ul>' +
  '<h2 id="intermediate">5. Intermediate prompts — make it helpful and testable</h2>' +
  '<ul>' +
    '<li>Show one or two examples of the style you want.</li>' +
    '<li>Always ask: Add unit tests (xUnit/NUnit) that cover happy-path and edge cases.</li>' +
    '<li>Ask for complexity/security trade-offs.</li>' +
    '<li>Request explanations for novices: "Explain the change like I\'m a junior developer. Include a one-line summary, then a step-by-step explanation."</li>' +
  '</ul>' +
  '<h2 id="advanced">6. Advanced prompting and workflows</h2>' +
  '<ul>' +
    '<li>Step-by-step decomposition: "First provide a 5-step plan." Then: "Execute step 1 and show code".</li>' +
    '<li>Role-play / personas: "Act as a senior .NET architect reviewing this microservice design."</li>' +
    '<li>Use constraints to guide output: "Make the function < 30 lines." "Do not use third-party libraries."</li>' +
    '<li>Iterative refinement: ask for a change, review, then ask for a refinement.</li>' +
    '<li>Use function calling / tools (API advanced): define JSON schemas for desired outputs.</li>' +
  '</ul>' +
  '<h2 id="debug">7. How to ask for debugging help (a step-by-step workflow)</h2>' +
  '<ol>' +
    '<li>Provide the minimal reproducible example (MRE).</li>' +
    '<li>Provide the error message and stack trace.</li>' +
    '<li>Describe what you tried and what you expect.</li>' +
    '<li>Ask for a root cause analysis and then a minimal fix.</li>' +
    '<li>Ask for unit tests that reproduce and verify the fix.</li>' +
  '</ol>' +
  '<h2 id="templates">8. Prompt templates — copy & use</h2>' +
  '<ul>' +
    '<li>Implement feature (C#):<br><pre>Implement a method {{MethodSignature}} in C#. Requirements:\n• Inputs: {{inputs}}\n• Behavior: {{behavior}}\n• Performance: target O(n) if possible Return only a C# code block with the method and accompanying small helper if needed. Add one-line explanation.</pre></li>' +
    '<li>Debug & patch:<br><pre>I have this code (in triple backticks). It throws: {{error}} with stack trace: {{stack}}. Provide:\n1) brief root cause, 2) minimal patch (only changed lines in a unified diff), 3) unit tests that fail before patch and pass after.</pre></li>' +
    '<li>Refactor for readability & tests:<br><pre>Refactor the following C# class for clarity, ensure SOLID principles where possible, and add xUnit tests for main behaviors. Return code blocks for refactored class and tests.</pre></li>' +
    '<li>Generate OpenAPI:<br><pre>Here is a controller code. Generate an OpenAPI 3.0 spec for it. Provide only valid YAML.</pre></li>' +
  '</ul>' +
  '<h2 id="tips">9. Final tips — become an efficient prompt engineer</h2>' +
  '<ul>' +
    '<li>Practice — the more you iterate with LLMs, the better prompts you’ll write.</li>' +
    '<li>Keep prompts small and focused. Large tasks: break into steps.</li>' +
    '<li>Save prompt templates you use often.</li>' +
    '<li>Use structured outputs (JSON, diffs) when you want machine-consumable results.</li>' +
  '</ul>' +
  '<hr>' +
  '<p style="font-size:0.95em;color:#aaa;">For full details, see <a href="https://github.com/anu-sharma1587/react-demo/blob/main/gpt-guide.md" target="_blank">the original guide</a>.</p>';

var contentHI = "" +
  '<h2 id="basics">1. परिचय — ChatGPT क्या है और डेवलपर के लिए क्यों उपयोगी है</h2>' +
  '<ul>' +
    '<li>ChatGPT = एक LLM (Large Language Model) जो टेक्स्ट पैटर्न सीखकर जवाब बनाता है।</li>' +
    '<li>यह कोड लिख सकता, समझा सकता, रिफैक्टर कर सकता, बग ढूंढने में मदद कर सकता और डॉक्यूमेंटेशन बना सकता है।</li>' +
    '<li><b>महत्वपूर्ण:</b> यह "जानकारी" जनरेट करता है; यह आपका रनटाइम नहीं है — यानी मॉडल को हमेशा सत्य मानकर भरोसा मत कीजिए। कोड को चलाकर वेरिफाई करें।</li>' +
  '</ul>' +
  '<h2 id="steps">2. सबसे पहले कदम — सरल शुरुआत</h2>' +
  '<ol>' +
    '<li>छोटा सवाल के साथ शुरू करें — उदाहरण: <code>C# में string reverse कैसे करें? एक छोटा उदाहरण और समय जटिलता बताइए।</code></li>' +
    '<li>आया हुआ कोड लोकल मशीन पर चलाइए।</li>' +
    '<li>अगर एरर आए तो पूरा एरर और छोटी-सी reproduction जानकारी देकर पूछिए: "यह एरर आ रहा है: &lt;stacktrace&gt;. मेरी मशीन पर .NET 8 है."</li>' +
  '</ol>' +
  '<p>क्यों: छोटे-छोटे इटरेशन से मॉडल आपको बेहतर, प्रैक्टिकल जवाब देता है।</p>' +
  '<h2 id="persona">3. ChatGPT persona (Custom Instructions) कैसे सेट करें</h2>' +
  '<ul>' +
    '<li>ChatGPT में "Custom Instructions" सेट करने से हर जवाब आपकी पसंद के हिसाब से आता है।</li>' +
    '<li>उदाहरण:<pre>मैं एक सॉफ़्टवेयर डेवलपर हूँ, मुख्यतः .NET (C#) और JavaScript पर काम करता/करती हूँ। मैं ChatGPT का उपयोग कोडिंग, डिबगिंग, आर्किटेक्चर और डॉक्यूमेंटेशन के लिए करता/करती हूँ। मुझे छोटे, स्पष्ट उदाहरण और एक-लाइन सारांश पसंद हैं।</pre></li>' +
    '<li>कैसे जवाब चाहिए:<pre>- सरल भाषा और आवश्यक होने पर वास्तविक दुनिया के उदाहरण दें।\n- चलाने योग्य कोड ब्लॉक्स दें (प्राथमिकता C#), और ऊपर एक-लाइन सारांश दें।\n- बगfix में मिनिमल पैच और एक-लाइन कारण बताएं।\n- यदि तथ्य अस्थिर हो सकते हैं, तो "मैं अपडेटेड नहीं हो सकता" बताएं।</pre></li>' +
  '</ul>' +
  '<h2 id="prompting">4. बुनियादी (Basic) प्रॉम्प्ट टेक्निक्स</h2>' +
  '<ul>' +
    '<li><b>स्पष्ट बनें:</b> "C# में यह मेथड NullReferenceException दे रहा है — छोटा फिक्स और 1 लाइन में कारण बताइए।"</li>' +
    '<li><b>Minimal Reproducible Example (MRE) दें:</b> केवल वही कोड दें जो समस्या पैदा कर रहा हो। एरर मैसेज और स्टैक ट्रेस डालें।</li>' +
    '<li><b>आउटपुट फॉर्मैट माँगे:</b> "सिर्फ़ सही किया हुआ मेथड एक C# कोड ब्लॉक में दें।" या "JSON में जवाब दें: {explanation, patch, tests}"</li>' +
    '<li><b>कोड और लॉग्स के लिए डेलिमिटर का उपयोग करें:</b> Triple backticks (```) का प्रयोग करें ताकि मॉडल सही तरह से समझे।</li>' +
  '</ul>' +
  '<h2 id="intermediate">5. मध्य (Intermediate) स्तर — टेस्टेबल और व्यावहारिक प्रॉम्प्ट</h2>' +
  '<ul>' +
    '<li>एक छोटा उदाहरण दिखाएँ कि चाहते हुए स्टाइल क्या है और कहें: "इसी स्टाइल में X बनाइए।"</li>' +
    '<li>हमेशा माँगे: xUnit में यूनिट टेस्ट — happy-path और edge-cases शामिल करें।</li>' +
    '<li>Trade-offs और सुरक्षा: "समय/स्पेस जटिलता बताइए और सुरक्षा चिंताएँ (input validation, injection) लिखिए।"</li>' +
    '<li>नौसिखिए को समझाइए विकल्प: "बदलाव को ज्यूनीयर डेवलपर की तरह समझाइए — एक लाइन सारांश, फिर step-by-step।"</li>' +
  '</ul>' +
  '<h2 id="advanced">6. उन्नत (Advanced) पैटर्न और वर्कफ़्लो</h2>' +
  '<ul>' +
    '<li>Step-by-step decomposition: "एक 5-step plan दें।" फिर: "Step 1 अमल में लाओ और कोड दिखाइए।"</li>' +
    '<li>रोल-प्ले (Personas): "Act as a senior .NET architect and review this microservice design."</li>' +
    '<li>Constraints (बाधाएँ): "Method को 30 lines से कम रखें" या "कोई external library इस्तेमाल न करें"</li>' +
    '<li>Iterative refinement: छोटे-छोटे बदलाव पूछें: "Edge-case जोड़िये" → "बदलाव के बाद टेस्ट चलाइए"।</li>' +
    '<li>Function-calling और structured output (API उपयोगकर्ताओं के लिए): function-calling से JSON आउटपुट लें ताकि आपका प्रोग्राम उसे पार्स कर सके।</li>' +
  '</ul>' +
  '<h2 id="debug">7. Debugging के लिए सही वर्कफ़्लो (स्टेप-बाय-स्टेप)</h2>' +
  '<ol>' +
    '<li>Minimal reproducible example दें (code)।</li>' +
    '<li>एरर मैसेज और स्टैक ट्रेस दे।</li>' +
    '<li>आपने क्या ट्राई किया — बताइए।</li>' +
    '<li>पूछिए: (A) root cause 2 लाइन में, (B) छोटा फ़िक्स, (C) 2 xUnit टेस्ट (null और normal)।</li>' +
  '</ol>' +
  '<h2 id="templates">8. तैयार-इस्तेमाल प्रॉम्प्ट टेम्पलेट्स (Copy & Paste)</h2>' +
  '<ul>' +
    '<li>Feature implement (C#):<br><pre>Implement a method {{MethodSignature}} in C#. Requirements:\n- Inputs: {{inputs}}\n- Behavior: {{behavior}}\n- Performance: target O(n) if possible\nReturn only a C# code block with the method and accompanying small helper if needed. Add one-line explanation.</pre></li>' +
    '<li>Debug & patch:<br><pre>I have this code (in triple backticks). It throws: {{error}} with stack trace: {{stack}}. Provide:\n1) brief root cause, 2) minimal patch (only changed lines in a unified diff), 3) unit tests that fail before patch and pass after.</pre></li>' +
    '<li>Refactor for readability & tests:<br><pre>Refactor the following C# class for clarity, ensure SOLID principles where possible, and add xUnit tests for main behaviors. Return code blocks for refactored class and tests.</pre></li>' +
    '<li>Generate OpenAPI:<br><pre>Here is a controller code. Generate an OpenAPI 3.0 spec for it. Provide only valid YAML.</pre></li>' +
  '</ul>' +
  '<h2 id="tips">9. आगे क्या करें — अभ्यास, टूल्स और संसाधन</h2>' +
  '<ul>' +
    '<li>अभ्यास: रोज़ाना 2 छोटे प्रॉम्प्ट बनाइए और iterate कीजिए।</li>' +
    '<li>टूल्स: dotnet CLI, xUnit, BenchmarkDotNet, Roslyn analyzers</li>' +
    '<li>प्राइवेट/ऑन-प्रेम LLM के लिए: HuggingFace/Local LLM या कम्पनी-ऑन-प्रेम समाधान विचार करें (गोपनीयता के लिए)।</li>' +
  '</ul>' +
  '<hr>' +
  '<p style="font-size:0.95em;color:#aaa;">पूरा गाइड देखें <a href="https://github.com/anu-sharma1587/react-demo/blob/main/gpt-guide.md" target="_blank">यहाँ</a>.</p>';

// --- Tab switching logic ---
var tabEN = document.getElementById('tab-en');
var tabHI = document.getElementById('tab-hi');
var contentENSection = document.getElementById('content-en');
var contentHISection = document.getElementById('content-hi');

tabEN.addEventListener('click', function() {
  tabEN.classList.add('active');
  tabHI.classList.remove('active');
  contentENSection.style.display = '';
  contentHISection.style.display = 'none';
});

tabHI.addEventListener('click', function() {
  tabHI.classList.add('active');
  tabEN.classList.remove('active');
  contentHISection.style.display = '';
  contentENSection.style.display = 'none';
});

// Inject content
contentENSection.innerHTML = contentEN;
contentHISection.innerHTML = contentHI;

// --- Navigation scroll logic ---
function scrollToSection(sectionId, lang) {
  var section = (lang === 'en' ? contentENSection : contentHISection);
  var el = section.querySelector('#' + sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

document.querySelectorAll('.nav-link').forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    var sectionId = link.getAttribute('data-section');
    var lang = tabEN.classList.contains('active') ? 'en' : 'hi';
    scrollToSection(sectionId, lang);
  });
});
