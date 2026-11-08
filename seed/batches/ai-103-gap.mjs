// Original scenario items for five AI-103 lessons, written from the
// published lesson content in seed/courses/ai-103.json. No item reproduces
// an existing lesson or bank question. Shape: prompt, options[4], correct (0-3),
// difficulty 2-3, explanation, optionReasons[4] ("Correct:"/"Wrong:" prefixes
// are stripped at seed time), source (lesson doc_url verbatim).
export const BATCH = {
  "AI-103-d3s1": [
    {
      "prompt": "A design team expects traffic spikes for its image-generation app and wants multi-reference editing with up to ten reference images, applied through the API rather than the playground. Which FLUX model fits?",
      "options": [
        "FLUX.2 [flex]",
        "FLUX.2 [pro]",
        "FLUX.1 Kontext [pro]",
        "FLUX1.1 [pro]"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "FLUX.2 [flex] supports text-to-image generation, multi-reference editing with up to ten reference images, and graceful throughput degradation under load; multi-reference editing is available through the API but not the Foundry playground.",
      "optionReasons": [
        "Correct: FLUX.2 [flex] supports multi-reference editing with up to ten reference images via the API and degrades throughput gracefully under load.",
        "Wrong: FLUX.2 [pro] supports up to eight reference images, not ten.",
        "Wrong: FLUX.1 Kontext [pro] takes one reference image for in-context editing.",
        "Wrong: FLUX1.1 [pro] accepts text input only and has no reference-image editing."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-flux"
    },
    {
      "prompt": "A team is deploying FLUX models in Microsoft Foundry. Which role must be assigned on the Foundry resource for the deployment?",
      "options": [
        "Reader",
        "Contributor",
        "Cognitive Services Contributor",
        "Cognitive Services OpenAI Contributor"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "FLUX models deploy through global standard deployment in all regions and require the Cognitive Services Contributor role on the Foundry resource.",
      "optionReasons": [
        "Wrong: Reader only permits viewing; it does not allow deploying models.",
        "Wrong: Contributor is too broad and is not the named requirement for FLUX deployments.",
        "Correct: FLUX deployments require the Cognitive Services Contributor role on the Foundry resource.",
        "Wrong: Cognitive Services OpenAI Contributor applies to Azure OpenAI resources, not FLUX models in Foundry."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-flux"
    },
    {
      "prompt": "A company wants its FLUX deployment available in every Azure region. Which Foundry deployment type should it choose?",
      "options": [
        "Developer deployment",
        "Global Batch async deployment",
        "Data Zone Standard deployment",
        "Global Standard deployment"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "FLUX models deploy through global standard deployment in all regions, which matches a requirement for region-wide availability.",
      "optionReasons": [
        "Wrong: Developer deployments are short-lived, 24-hour evaluation deployments with no data residency guarantee.",
        "Wrong: Global Batch is discounted asynchronous processing, not region-wide model serving.",
        "Wrong: Data Zone Standard is restricted to a Microsoft-specified data zone rather than all regions.",
        "Correct: Global Standard deployment serves FLUX models in all regions."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-flux"
    },
    {
      "prompt": "A team is capacity-planning FLUX.2 [pro] throughput. Which statement about FLUX rate limits is true?",
      "options": [
        "FLUX models have unlimited requests per minute.",
        "Rate limits are measured in requests per minute by tier.",
        "Rate limits are measured in tokens per day.",
        "Rate limits apply only in the Foundry playground."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "FLUX rate limits are measured in requests per minute by tier; for example, FLUX.2 [pro] allows 15, 30 or 100 requests per minute for the low, medium and high tiers.",
      "optionReasons": [
        "Wrong: FLUX rate limits are capped by tier, not unlimited.",
        "Correct: Rate limits are measured in requests per minute by tier (for example, FLUX.2 [pro] at 15/30/100 RPM for low/medium/high tiers).",
        "Wrong: Limits are requests per minute, not tokens per day.",
        "Wrong: Rate limits govern deployed model calls; the playground also does not offer multi-reference editing."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-flux"
    },
    {
      "prompt": "An e-commerce site publishes AI-generated product images. What does the Foundry responsible-AI guidance say about transparency?",
      "options": [
        "Be transparent with customers that the media is AI-generated and follow the provider's terms of service.",
        "Present the images as conventional photography.",
        "No disclosure is needed because Foundry generated the images.",
        "The service automatically adds a provenance watermark to every FLUX image."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Teams should follow Black Forest Labs terms and be transparent with customers that the media is AI-generated; Foundry does not apply built-in content filtering or automatic watermarking to FLUX at deployment time.",
      "optionReasons": [
        "Correct: Teams should follow Black Forest Labs terms and be transparent with customers that the media is AI-generated.",
        "Wrong: Presenting AI-generated media as photography misleads customers.",
        "Wrong: Transparency about AI-generated content is expected when sharing or publishing.",
        "Wrong: Foundry does not apply built-in content filtering or automatic watermarking to FLUX at deployment time."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-flux"
    },
    {
      "prompt": "Which FLUX generation control sets the shape of the frame the model writes into?",
      "options": [
        "guidance",
        "aspect_ratio",
        "seed",
        "safety_tolerance"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The BFL provider-specific API exposes generation controls including guidance, steps, seed, aspect_ratio, safety_tolerance and output_format; aspect_ratio sets the shape of the frame.",
      "optionReasons": [
        "Wrong: Guidance controls how closely the image follows the prompt, not the frame shape.",
        "Correct: The aspect_ratio parameter sets the shape of the frame the model writes into.",
        "Wrong: The seed fixes the starting point of the generation so the same run repeats.",
        "Wrong: The safety tolerance decides how strictly the result is filtered before it returns."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-flux"
    },
    {
      "prompt": "Which FLUX generation control decides how strictly a generated result is filtered before it is returned?",
      "options": [
        "steps",
        "safety_tolerance",
        "seed",
        "aspect_ratio"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The safety tolerance parameter decides how strictly the generated result is filtered before it returns; seed, aspect ratio and steps control other aspects of generation.",
      "optionReasons": [
        "Wrong: Steps control the number of inference steps.",
        "Correct: The safety tolerance controls how strictly the generated result is filtered before it returns.",
        "Wrong: The seed fixes the starting point of the generation so the same run repeats.",
        "Wrong: The aspect ratio sets the shape of the frame."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-flux"
    },
    {
      "prompt": "A team wants to tune how closely a FLUX.2 [flex] image follows the prompt, using the parameter with a 1.5-10 range and a 4.5 default. Which parameter is it?",
      "options": [
        "steps",
        "seed",
        "safety_tolerance",
        "guidance"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Guidance ranges from 1.5 to 10 with a default of 4.5 and controls how closely the image follows the prompt; steps max out at 50 for FLUX.2 [flex].",
      "optionReasons": [
        "Wrong: Steps control the number of inference steps (maximum 50 for FLUX.2 [flex]).",
        "Wrong: The seed fixes the starting point of the generation so the same run repeats.",
        "Wrong: Safety tolerance controls filtering strictness, not prompt adherence.",
        "Correct: Guidance ranges from 1.5 to 10 with a default of 4.5 and controls prompt adherence."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-flux"
    }
  ],
  "AI-103-d3s2": [
    {
      "prompt": "A team is planning to standardize on Image Analysis 4.0 for a long-term product. What should they know about its support status?",
      "options": [
        "It is generally available with no retirement date.",
        "It is deprecated and retires on September 25, 2028.",
        "It is preview-only and never reaches general availability.",
        "It retired in 2024."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Azure Vision Image Analysis 4.0 is deprecated and retires on September 25, 2028; version 3.2 remains available in all Azure Vision regions.",
      "optionReasons": [
        "Wrong: Image Analysis 4.0 is deprecated, so it is not a stable long-term standard.",
        "Correct: Image Analysis 4.0 is deprecated and retires on September 25, 2028.",
        "Wrong: 4.0 is a released (though deprecated) version, not preview-only.",
        "Wrong: The retirement date is September 25, 2028, not 2024."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-image-analysis"
    },
    {
      "prompt": "A 25 MB TIFF file needs image analysis. Which statement about Image Analysis 4.0 input limits is true?",
      "options": [
        "It would be rejected because 4.0 accepts files under 20 MB.",
        "It is accepted because 4.0 accepts files up to 4 MB.",
        "It is accepted because 4.0 has no file size limit.",
        "It must be processed with version 3.2 because 4.0 does not support TIFF."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Image Analysis 4.0 accepts JPEG, PNG, GIF, BMP, WEBP, ICO, TIFF and MPO files under 20 MB, so a 25 MB TIFF exceeds the limit.",
      "optionReasons": [
        "Correct: Image Analysis 4.0 accepts images under 20 MB, so a 25 MB TIFF exceeds the limit.",
        "Wrong: Version 3.2, not 4.0, is limited to 4 MB files.",
        "Wrong: 4.0 has a 20 MB file size limit.",
        "Wrong: 4.0 supports TIFF; the file is simply too large."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-image-analysis"
    },
    {
      "prompt": "A 5 MB PNG image must be analyzed, but the Vision resource can only use Image Analysis 3.2. What happens?",
      "options": [
        "Version 3.2 accepts it because PNG is supported.",
        "Version 3.2 rejects it because it accepts only files under 4 MB.",
        "Version 4.0 must be used because it is the only version that accepts PNG.",
        "Version 3.2 resizes it automatically to fit the limit."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Image Analysis 3.2 accepts JPEG, PNG, GIF and BMP files under 4 MB, so a 5 MB PNG is rejected by 3.2.",
      "optionReasons": [
        "Wrong: PNG is supported, but the 4 MB limit still applies.",
        "Correct: Image Analysis 3.2 accepts JPEG, PNG, GIF and BMP files under 4 MB.",
        "Wrong: Version 4.0 also accepts PNG; it is not the only option.",
        "Wrong: 3.2 does not resize files to fit; it rejects oversized input."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-image-analysis"
    },
    {
      "prompt": "A retailer must detect brand logos and celebrity faces in promotional photos. Which Image Analysis version provides those features?",
      "options": [
        "Image Analysis 3.2",
        "Image Analysis 4.0",
        "Multimodal embeddings",
        "OCR read"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Image Analysis 3.2 supports tags, objects, descriptions, brands, faces, image type, color scheme, landmarks, celebrities, adult-content detection and smart crop; version 4.0's list does not include brands, faces, celebrities or landmarks.",
      "optionReasons": [
        "Correct: Version 3.2 supports brand, face, celebrity and landmark detection.",
        "Wrong: Version 4.0's feature list does not include brands, faces, celebrities or landmarks.",
        "Wrong: Multimodal embeddings support semantic image search, not logo or face detection.",
        "Wrong: OCR read extracts printed text, not visual brands or faces."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-image-analysis"
    },
    {
      "prompt": "Which Image Analysis 4.0 feature returns a region of interest from an image rather than a text description?",
      "options": [
        "Captions",
        "Smart crop",
        "Dense captions",
        "OCR read"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Smart crop returns a region of interest; captions describe the whole image, dense captions describe individual objects with bounding boxes, and OCR reads printed text.",
      "optionReasons": [
        "Wrong: Captions describe the whole image in sentences.",
        "Correct: Smart crop returns a region of interest.",
        "Wrong: Dense captions describe individual objects with bounding boxes.",
        "Wrong: OCR read extracts printed text, not a region."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-image-analysis"
    },
    {
      "prompt": "A support workflow must reason over multiple contracts in one run and make complex decisions. Which Content Understanding pipeline mode fits?",
      "options": [
        "Single-task pipeline",
        "Pro-mode pipeline",
        "Semantic ranker",
        "Hybrid search"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Pro-mode Content Understanding pipelines support multi-step reasoning over multiple documents for complex decisions, while single-task pipelines handle focused, predefined extraction.",
      "optionReasons": [
        "Wrong: Single-task pipelines handle focused, predefined extraction tasks.",
        "Correct: Pro-mode pipelines support multi-step reasoning over multiple documents for complex decisions.",
        "Wrong: The semantic ranker re-orders search results; it is not a Content Understanding pipeline mode.",
        "Wrong: Hybrid search merges full-text and vector queries in Azure AI Search."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-image-analysis"
    },
    {
      "prompt": "A product catalogue must be searchable by shoppers typing queries in 102 languages. Which Image Analysis capability enables that?",
      "options": [
        "Dense captions",
        "Visual feature tagging",
        "Image captioning",
        "The 2024-02-01 multilingual embeddings model"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "The 2024-02-01 multimodal embeddings API includes a multilingual model supporting text search in 102 languages, enabling text-to-image search across languages.",
      "optionReasons": [
        "Wrong: Dense captions describe objects; they do not multilingually index a catalogue.",
        "Wrong: Tagging assigns labels; it is not multilingual text-to-image search.",
        "Wrong: Captioning describes images; it is not a multilingual search index.",
        "Correct: The 2024-02-01 API includes a multilingual model supporting text search in 102 languages."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-image-analysis"
    },
    {
      "prompt": "Which Image Analysis 4.0 capability counts the people shown in a picture?",
      "options": [
        "Tags",
        "People detection",
        "Captions",
        "Brands"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "People detection counts the people in a picture; tags assign labels, captions describe the image, and brand detection finds logos.",
      "optionReasons": [
        "Wrong: Tags assign labels such as objects or scenes.",
        "Correct: People detection counts the people in a picture.",
        "Wrong: Captions describe the image in sentences.",
        "Wrong: Brand detection finds logos, not people."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-image-analysis"
    }
  ],
  "AI-103-d3s3": [
    {
      "prompt": "A trust team wants category confidence scores for hate, self-harm, sexual and violence content in user-uploaded images. Which Azure service provides them?",
      "options": [
        "Azure AI Content Safety image analysis",
        "Azure AI Vision brand detection",
        "Azure Translator document translation",
        "Azure AI Search vector queries"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Azure AI Content Safety scores images across harm categories such as hate, self-harm, sexual and violence, with confidence scores and blocklists for custom terms.",
      "optionReasons": [
        "Correct: Azure AI Content Safety scores images across hate, self-harm, sexual and violence categories with confidence scores.",
        "Wrong: Brand detection finds logos, not safety categories.",
        "Wrong: Translator converts text between languages.",
        "Wrong: Search retrieves documents; it does not classify image safety."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview"
    },
    {
      "prompt": "A support agent processes user-submitted images, and the team wants the Foundry guardrail to inspect the user's own prompt text for hidden attacks before the model sees it. Which input intervention point applies?",
      "options": [
        "Output intervention point",
        "User prompt attack control",
        "Tool response intervention point",
        "Conversation-level evaluation"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Foundry guardrails include user prompt attack and indirect attack controls at input and output intervention points; the user prompt attack control scans the prompt before the model sees it.",
      "optionReasons": [
        "Wrong: Output checks the final completion, not the incoming prompt.",
        "Correct: The user prompt attack control scans the user's prompt at the input intervention point.",
        "Wrong: Tool response scans tool-returned content such as retrieved images, not the user prompt.",
        "Wrong: Conversation evaluation scores the whole chat; it does not block inbound attacks."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview"
    },
    {
      "prompt": "An app receives user-uploaded images and needs unsafe visual content flagged so it can block or route items for review. What does Content Safety image moderation do?",
      "options": [
        "It flags unsafe visual content so the application can block or route it for review.",
        "It automatically deletes every flagged image.",
        "It rewrites the image to remove unsafe content.",
        "It translates unsafe images into safe text descriptions."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Image moderation flags unsafe or disallowed visual content so applications can block it or route it for review; the application decides what to do with flagged content.",
      "optionReasons": [
        "Correct: Image moderation flags unsafe visual content so applications can block it or route it for human review.",
        "Wrong: Moderation flags content; automatic deletion is the application's decision.",
        "Wrong: Moderation does not alter image pixels.",
        "Wrong: Moderation is not a translation capability."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview"
    },
    {
      "prompt": "Harmful content is detected during Content Understanding analysis under a Foundry guardrail with blocking enabled. What is the effect?",
      "options": [
        "Blocking can limit field extraction or prevent the analysis from completing.",
        "Blocking raises every confidence score to 1.",
        "Blocking switches the analyzer to pro-mode automatically.",
        "Blocking deletes the source document."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Content Understanding inherits Foundry guardrails; detections can appear as warnings or errors, and blocking can limit field extraction or prevent analysis from completing.",
      "optionReasons": [
        "Correct: With blocking enabled, guardrail detections can limit field extraction or prevent analysis from completing.",
        "Wrong: Blocking does not alter confidence scores.",
        "Wrong: Blocking does not change the pipeline mode.",
        "Wrong: Blocking does not delete source documents."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview"
    },
    {
      "prompt": "A team deploys a custom open-weight model on Foundry managed compute. Do Foundry guardrails apply to this deployment?",
      "options": [
        "Guardrails apply to every Foundry deployment.",
        "Guardrails apply only to batch deployments.",
        "Guardrails apply to Foundry Models sold by Azure.",
        "Guardrails apply only when Content Understanding is used."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Foundry guardrails apply to Foundry Models sold by Azure and include user prompt attack and indirect attack controls at input and output intervention points.",
      "optionReasons": [
        "Wrong: Guardrails are not universal across all deployment types.",
        "Wrong: Batch is not the only covered deployment type.",
        "Correct: Foundry guardrails apply to Foundry Models sold by Azure, not necessarily to every managed-compute deployment.",
        "Wrong: Content Understanding inherits guardrails for model deployments, but guardrails are not exclusive to it."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview"
    },
    {
      "prompt": "An organization publishes AI-generated images. What transparency practice does the guidance recommend?",
      "options": [
        "Claim the images were taken by a photographer.",
        "Publish without any disclosure.",
        "Register each image with a regulator before sharing.",
        "Be open about the content being AI-generated and follow the provider's terms of service."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Responsible AI for multimodal content includes transparency: be open about AI-generated content when sharing or publishing, and follow provider terms of service.",
      "optionReasons": [
        "Wrong: Claiming AI-generated media as photography is misleading.",
        "Wrong: Transparency about AI-generated content is expected when sharing or publishing.",
        "Wrong: No regulator registration is required by the guidance.",
        "Correct: Be open about the content being AI-generated and follow the provider's terms of service."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview"
    },
    {
      "prompt": "A Content Understanding analyzer returns guardrail detections. How do those detections appear in the response?",
      "options": [
        "As warnings or errors in the response.",
        "They are silently dropped.",
        "They cause automatic approval of all fields.",
        "They are translated into a blocklist."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Guardrail detections in Content Understanding can appear as warnings or errors in the response; annotate-only approval can retain detections for human review instead of blocking.",
      "optionReasons": [
        "Correct: Guardrail detections can appear as warnings or errors in the response.",
        "Wrong: Detections are surfaced, not silently dropped.",
        "Wrong: Detections do not grant automatic approval of fields.",
        "Wrong: Detections are not translated into a blocklist."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview"
    },
    {
      "prompt": "An organization wants to block custom prohibited terms, such as internal project codenames, appearing in images. Which Content Safety feature supports this?",
      "options": [
        "Custom blocklists",
        "Dense captions",
        "Semantic ranker",
        "Multi-reference editing"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Content Safety assessments include blocklists for custom prohibited terms, alongside severity scores for harm categories such as hate, self-harm, sexual and violence.",
      "optionReasons": [
        "Correct: Content Safety blocklists support custom terms the organization wants to block.",
        "Wrong: Dense captions describe objects in an image with bounding boxes.",
        "Wrong: The semantic ranker orders search results.",
        "Wrong: Multi-reference editing is a FLUX image-generation feature."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview"
    }
  ],
  "AI-103-d4s2": [
    {
      "prompt": "A team wants captions generated from spoken audio. Which Azure AI Speech capability provides this?",
      "options": [
        "Pronunciation assessment",
        "Speaker recognition",
        "Batch transcription",
        "Captioning"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Azure AI Speech services include speaker recognition, pronunciation assessment for language learning, captioning, and call center analytics; captioning produces captions from spoken audio.",
      "optionReasons": [
        "Wrong: Pronunciation assessment scores a learner's speech.",
        "Wrong: Speaker recognition identifies who is speaking.",
        "Wrong: Batch transcription converts recordings to text after the fact.",
        "Correct: Captioning produces captions from spoken audio."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/overview"
    },
    {
      "prompt": "A call center needs analytics across its recorded support calls. Which Speech service capability fits?",
      "options": [
        "Call center analytics",
        "Custom speech model",
        "Language identification",
        "Voice activity detection"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Speech services support call center analytics alongside speaker recognition, pronunciation assessment and captioning; custom speech models improve recognition for accents and domain vocabulary.",
      "optionReasons": [
        "Correct: Speech services include call center analytics.",
        "Wrong: Custom speech models improve recognition for accents, dialects and domain vocabulary.",
        "Wrong: Language identification detects the spoken language being used.",
        "Wrong: Voice activity detection marks when speech starts and ends."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/overview"
    },
    {
      "prompt": "An application must combine speech recognition with a language model to reason over audio input. Which Speech capability describes this?",
      "options": [
        "Cascaded architecture",
        "Multimodal audio reasoning",
        "Speaker diarization",
        "Smart crop"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Multimodal reasoning from audio inputs combines speech recognition with language models; cascaded architectures chain recognition, a text model and synthesis as separate stages.",
      "optionReasons": [
        "Wrong: Cascaded architectures chain recognition, a text model and synthesis in sequence.",
        "Correct: Multimodal audio reasoning combines speech recognition with language models.",
        "Wrong: Speaker diarization separates who spoke and when.",
        "Wrong: Smart crop is an image capability, not a speech capability."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/overview"
    },
    {
      "prompt": "A design chains speech recognition, a text model and speech synthesis in sequence. Which architecture is this?",
      "options": [
        "Voice Live session",
        "Batch transcription job",
        "Cascaded architecture",
        "Semantic ranker"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Cascaded architectures chain recognition, a text model, and synthesis; Voice Live provides low-latency speech-to-speech interaction in a single modality.",
      "optionReasons": [
        "Wrong: Voice Live provides low-latency speech-to-speech interaction, not separate chained stages.",
        "Wrong: Batch transcription processes recordings offline.",
        "Correct: Cascaded architectures chain recognition, a text model and synthesis.",
        "Wrong: The semantic ranker is an Azure AI Search feature."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/overview"
    },
    {
      "prompt": "A team is migrating batch speech-to-text workloads. Which REST API version is the migration target?",
      "options": [
        "2024-02-01",
        "2025-11-01",
        "2026-06-01-preview",
        "2025-10-15"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Batch transcription REST API version 2025-10-15 is the migration target for speech-to-text workloads.",
      "optionReasons": [
        "Wrong: 2024-02-01 is the multimodal embeddings API version.",
        "Wrong: 2025-11-01 is the Content Understanding GA API version.",
        "Wrong: 2026-06-01-preview is a Content Understanding preview version.",
        "Correct: Batch transcription REST API version 2025-10-15 is the migration target for speech-to-text workloads."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/overview"
    },
    {
      "prompt": "A brand needs synthesized speech tailored to its own voice identity. Which capability should it use?",
      "options": [
        "Custom speech model",
        "Custom neural voice",
        "Speech translation",
        "Pronunciation assessment"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Custom neural voices tailor text-to-speech output to a brand or scenario, while custom speech models improve recognition accuracy for accents, dialects and domain vocabulary.",
      "optionReasons": [
        "Wrong: A custom speech model improves recognition accuracy, not synthesis.",
        "Correct: Custom neural voices tailor text-to-speech output to a brand or scenario.",
        "Wrong: Speech translation converts spoken audio between languages.",
        "Wrong: Pronunciation assessment scores spoken language for language learners."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/overview"
    },
    {
      "prompt": "A developer needs the regional Speech to Text endpoint. Which URL pattern is it?",
      "options": [
        "https://<region>.tts.speech.microsoft.com",
        "https://<region>.cognitiveservices.azure.com",
        "https://<region>.stt.speech.microsoft.com",
        "https://<region>.search.windows.net"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The Speech to Text endpoint is https://<region>.stt.speech.microsoft.com and the Text to Speech endpoint is https://<region>.tts.speech.microsoft.com.",
      "optionReasons": [
        "Wrong: That pattern is the Text to Speech endpoint.",
        "Wrong: That is the generic cognitive endpoint pattern, not the Speech to Text endpoint.",
        "Correct: The Speech to Text endpoint is https://<region>.stt.speech.microsoft.com.",
        "Wrong: That is Azure AI Search, not Speech."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/overview"
    },
    {
      "prompt": "Which speech-to-text mode processes audio faster than real time but is not a live conversation?",
      "options": [
        "Real-time speech-to-text",
        "Voice Live",
        "Language identification",
        "Fast transcription"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Azure AI Speech supports real-time, fast and batch transcription; fast transcription processes audio quicker than real time, while real-time and Voice Live serve live conversations.",
      "optionReasons": [
        "Wrong: Real-time speech-to-text serves live audio streams.",
        "Wrong: Voice Live hosts real-time spoken conversations.",
        "Wrong: Language identification detects the spoken language being used.",
        "Correct: Fast transcription processes audio faster than real time without being a live conversation."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/overview"
    }
  ],
  "AI-103-d5s2": [
    {
      "prompt": "A RAG pipeline must ingest documents into a search index. Which Content Understanding output format suits search and retrieval?",
      "options": [
        "Markdown",
        "Structured JSON matching a schema",
        "Plain audio transcript",
        "Video edit decision list"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Content Understanding outputs Markdown for search and retrieval scenarios such as RAG, or structured JSON matching a schema for automation and analytics.",
      "optionReasons": [
        "Correct: Markdown output is intended for search and retrieval scenarios such as RAG.",
        "Wrong: Structured JSON matches a schema for automation and analytics, not retrieval text.",
        "Wrong: Plain audio transcripts are not a Content Understanding output format.",
        "Wrong: Edit decision lists are video production artifacts, not analyzer output."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
    },
    {
      "prompt": "An automation workflow needs schema-aligned key-value fields. Which output format should the analyzer produce?",
      "options": [
        "Markdown",
        "Images",
        "Plain text log",
        "Structured JSON matching the defined schema"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Structured JSON matching a defined schema suits automation and analytics workflows that need key-value fields, while Markdown suits search and retrieval.",
      "optionReasons": [
        "Wrong: Markdown suits search and retrieval, not schema-driven automation.",
        "Wrong: Images are inputs, not an analyzer output format for fields.",
        "Wrong: Plain text logs do not match a defined schema.",
        "Correct: Structured JSON matching your schema suits automation and analytics workflows."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
    },
    {
      "prompt": "A scanned invoice pipeline runs OCR, layout analysis and field extraction together to produce grounded output for agents. Which Content Understanding concept is this?",
      "options": [
        "Speech-to-text batch transcription",
        "Semantic ranker",
        "Multimodal pipeline",
        "Vector index"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Content Understanding multimodal pipelines combine OCR, layout analysis and field extraction to produce clean, grounded representations for agents and RAG.",
      "optionReasons": [
        "Wrong: Batch transcription converts audio, not documents.",
        "Wrong: The semantic ranker re-orders search results.",
        "Correct: Multimodal pipelines combine OCR, layout analysis and field extraction into grounded representations.",
        "Wrong: A vector index stores embeddings; it does not extract document fields."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
    },
    {
      "prompt": "A call center wants to analyze recorded support calls. Which prebuilt analyzer scenario applies?",
      "options": [
        "Smart crop",
        "Image tagging",
        "Call center analytics",
        "Multimodal embeddings"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Prebuilt Content Understanding analyzers cover industry scenarios including tax, procurement, contracts, call center analytics and media.",
      "optionReasons": [
        "Wrong: Smart crop is an image analysis feature.",
        "Wrong: Image tagging labels visual features in photos.",
        "Correct: Prebuilt analyzers include call center analytics.",
        "Wrong: Multimodal embeddings support image-text search, not call analysis."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
    },
    {
      "prompt": "A team wants to improve a custom analyzer using labeled training examples of its own documents. Which capability applies?",
      "options": [
        "Semantic chunking",
        "Analyzer improvement",
        "Reciprocal rank fusion",
        "Instant access"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Analyzer improvement distills labeled training examples into a custom analyzer; semantic chunking and RRF are search features, and instant access evaluates Foundry models without a deployment.",
      "optionReasons": [
        "Wrong: Semantic chunking splits documents into passages for search.",
        "Correct: Analyzer improvement distills labeled training examples into the custom analyzer.",
        "Wrong: Reciprocal rank fusion merges hybrid search results.",
        "Wrong: Instant access evaluates supported models by name without a deployment."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
    },
    {
      "prompt": "Extracted invoice values must appear exactly as they are written in the PDF. Which field extraction method applies?",
      "options": [
        "Generate",
        "Extract",
        "Classify",
        "Segment"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Extract pulls direct values as they appear in the input (documents only); Classify assigns values from a predefined set of categories, and Generate produces free-form values such as summaries.",
      "optionReasons": [
        "Wrong: Generate produces free-form values such as summaries or scene descriptions.",
        "Correct: Extract pulls direct values as they appear in the input document.",
        "Wrong: Classify assigns values from a predefined category set.",
        "Wrong: Segment divides content into sections; it is not a field extraction method."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
    },
    {
      "prompt": "What is the range of the confidence scores Content Understanding assigns to extracted field values?",
      "options": [
        "0 to 1",
        "0 to 100",
        "1 to 10",
        "Pass or fail only"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Confidence scores from 0 to 1 estimate the reliability of each extracted field value, enabled with estimateFieldSourceAndConfidence together with grounding.",
      "optionReasons": [
        "Correct: Confidence scores run from 0 to 1, estimating each value's reliability.",
        "Wrong: Scores are not percentages on a 0-100 scale.",
        "Wrong: Scores are not on a 1-10 scale.",
        "Wrong: Scores are numeric, not a binary pass/fail."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
    },
    {
      "prompt": "Harmful content is detected during a Content Understanding analysis governed by Foundry model-deployment guardrails. How can the detections appear?",
      "options": [
        "Automatic approval of every field",
        "Silent success with no notice",
        "Translation into another language",
        "As warnings or errors in the response"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Guardrails from the Foundry model deployment apply to analysis, with detections able to appear as warnings or errors in the response; blocking can limit field extraction or prevent analysis from completing.",
      "optionReasons": [
        "Wrong: Guardrails do not auto-approve flagged content.",
        "Wrong: Detections are surfaced, not suppressed silently.",
        "Wrong: Guardrails do not translate responses.",
        "Correct: Detections can appear as warnings or errors in the response."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview"
    }
  ]
};