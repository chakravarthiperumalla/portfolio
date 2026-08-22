import type { Project } from '../types'

/**
 * Ordered by engineering depth and AI relevance. Every claim below is drawn
 * from the project's own README or the résumé — no invented metrics, and no
 * demo links that do not exist.
 */
export const projects: Project[] = [
  {
    id: 'rag-assistant',
    name: 'Grounded Résumé & JD Assistant',
    tagline: 'Retrieval that refuses to bluff.',
    blurb:
      'A document assistant where every sentence of the answer carries a citation you can click to open the exact passage it came from — and where the language model is never called at all if the documents do not support an answer.',
    problem:
      'Ask a language model to compare a résumé against a job description and it will happily narrate an overlap that is not there. The answer reads well, nothing ties it back to a line in either document, and there is no way to tell an inference from a quotation. For a decision that matters, fluency is not the useful property.',
    solution:
      'The retrieval layer carries provenance all the way through instead of bolting citations on at the end. Documents are chunked by semantic section, so a passage is labelled Skills or Requirements rather than chunk 7. Retrieval fuses dense vector search with BM25 through reciprocal rank fusion, applies a similarity floor, then diversifies with MMR and a per-document-type quota. If nothing clears the floor, the model is never invoked — the system says it does not have the evidence. That path exists so the product cannot bluff.',
    features: [
      'Hybrid retrieval — dense embeddings and BM25 fused by reciprocal rank fusion',
      'A similarity floor that short-circuits the model rather than letting it guess',
      'MMR diversity and per-document-type quotas, so one file cannot flood the context',
      'Clickable citations showing filename, section, page, chunk id and similarity score',
      'JWT auth with every query filtered by user id at a single choke point',
      'Embeddings computed locally on CPU — document text never leaves the machine',
    ],
    tech: ['Python', 'FastAPI', 'ChromaDB', 'MySQL', 'Groq', 'Hugging Face', 'React', 'JWT'],
    architecture: {
      summary:
        'Ingestion writes vectors to ChromaDB and chunk text to MySQL; retrieval fuses two search strategies, gates on similarity, and only then reaches the model.',
      lanes: [
        {
          caption: 'Ingestion',
          nodes: [
            { id: 'up', label: 'Upload', kind: 'edge', note: 'PDF · DOCX · TXT · MD' },
            { id: 'parse', label: 'Parse & clean' },
            { id: 'chunk', label: 'Section-aware chunking', note: '800 chars / 150 overlap' },
            { id: 'embed', label: 'Embeddings', kind: 'model', note: 'Hugging Face, local CPU' },
            { id: 'store', label: 'ChromaDB + MySQL', kind: 'store', note: 'vectors · chunk text' },
          ],
        },
        {
          caption: 'Retrieval',
          nodes: [
            { id: 'q', label: 'Question', kind: 'edge' },
            { id: 'hy', label: 'Dense + BM25' },
            { id: 'rrf', label: 'Rank fusion' },
            { id: 'floor', label: 'Similarity floor', note: 'below it, stop here' },
            { id: 'mmr', label: 'MMR + quota' },
          ],
        },
        {
          caption: 'Answer',
          nodes: [
            { id: 'llm', label: 'Groq', kind: 'model', note: 'retrieved passages only' },
            { id: 'ans', label: 'Grounded answer', kind: 'edge', note: 'with clickable citations' },
          ],
        },
      ],
    },
    contribution:
      'Sole author — the data model, ingestion, the retrieval pipeline, the auth and isolation layer, and the React client with its source panel.',
    status:
      'Slice A. Documents, retrieval, grounded chat with citations and the dashboard are built and tested. Job-match scoring, the ATS analyser and interview-question generation are designed but not yet implemented, and one known retrieval gap is written down openly in the README rather than papered over.',
    repo: 'https://github.com/chakravarthiperumalla/RAG_PRO',
  },
  {
    id: 'roadmap-generator',
    name: 'AI Learning-Roadmap Generator',
    tagline: 'One form submission becomes a book.',
    blurb:
      'An n8n workflow that turns a topic and a number of days into a complete day-by-day course handbook — lessons, practice sets, assignments and module quizzes — assembled into a styled PDF and delivered as a link in the learner’s inbox.',
    problem:
      '“Teach me Python in thirty days” is a request no single prompt can answer. The output is far longer than one context window, too structured to be prose, and useless to a learner unless it arrives as something they can actually sit down with. Prompting harder fixes none of those three problems.',
    solution:
      'The workflow decomposes the request rather than escalating the prompt. A planner model returns the whole roadmap as structured JSON, which is split into one item per day. Each day is generated on its own turn inside a batched loop with a pause between calls, so rate limits are respected and a failure costs one day rather than the whole run. Every six days form a module, and a second, cheaper model writes that module’s quiz with an answer key. The pieces are aggregated into a single Markdown handbook, styled with print CSS, converted through Google Docs into a PDF, and emailed as a shared link.',
    features: [
      'Structured output parsers on every generation, so each stage stays machine-parseable',
      'Two models chosen by cost — a stronger one plans and teaches, a cheaper one writes quizzes',
      'Per-day and per-module loops with rate-limit pauses instead of one giant prompt',
      'Invalid input is answered with an email, not a silent failure',
      'Every submission logged to a data table as an audit trail',
      'Markdown → styled HTML → Google Doc → PDF → shared link → inbox',
    ],
    tech: [
      'n8n',
      'LLM APIs',
      'Structured output parsing',
      'Google Drive & Docs API',
      'Gmail',
      'JavaScript',
    ],
    architecture: {
      summary:
        'A planner call produces JSON; two batched loops generate the day content and the module quizzes; the results are reassembled into one document and delivered.',
      lanes: [
        {
          caption: 'Intake',
          nodes: [
            {
              id: 'form',
              label: 'Course request form',
              kind: 'edge',
              note: 'topic · days · level · hours',
            },
            { id: 'norm', label: 'Normalize & validate' },
            { id: 'log', label: 'Request log', kind: 'store' },
          ],
        },
        {
          caption: 'Generation',
          nodes: [
            { id: 'plan', label: 'Planner model', kind: 'model', note: 'roadmap as JSON' },
            { id: 'split', label: 'Split into days' },
            {
              id: 'day',
              label: 'Day generator loop',
              kind: 'model',
              note: 'one day per turn, then pause',
            },
            { id: 'quiz', label: 'Module quiz loop', kind: 'model', note: 'every six days' },
          ],
        },
        {
          caption: 'Delivery',
          nodes: [
            { id: 'asm', label: 'Assemble handbook', note: 'Markdown → HTML + print CSS' },
            { id: 'pdf', label: 'Google Doc → PDF' },
            { id: 'mail', label: 'Link emailed', kind: 'edge' },
          ],
        },
      ],
    },
    contribution:
      'Designed and built the whole workflow — the decomposition strategy, the prompt and schema for each stage, the loop and rate-limit handling, and the document assembly and delivery path.',
    repo: 'https://github.com/chakravarthiperumalla/n8n-learning-roadmap-generator',
    relatedRepo: {
      label: 'Earlier Gemini-based version',
      url: 'https://github.com/chakravarthiperumalla/n8nlearningroadmap',
    },
  },
  {
    id: 'multi-agent',
    name: 'Multi-Agent E-Commerce Assistant',
    tagline: 'A supervisor, and workers that finish the job.',
    blurb:
      'A LangGraph supervisor–worker system attached to a real e-commerce backend, where the assistant searches the catalogue, manages the cart and completes checkout by calling the same REST endpoints the storefront uses.',
    problem:
      'A shopping assistant that can only talk is a worse search box. To be worth opening it has to actually find the product, put it in the cart and complete the checkout — which means calling real APIs, holding state across turns, and knowing which step it is on.',
    solution:
      'A LangGraph graph in the supervisor–worker shape sits on top of a FastAPI e-commerce service. The supervisor decomposes the request and routes each part to a worker that owns its own tools; those workers call the same REST endpoints the React storefront calls, so the agent has exactly the authority a signed-in user has and no more. State lives in the graph, so a multi-turn purchase survives clarifying questions.',
    features: [
      'Supervisor–worker orchestration in LangGraph, not one monolithic prompt',
      'Workers for conversational search, cart management, checkout and order tracking',
      'Tool calls go through the application’s own REST API — no privileged back door',
      'A shared PostgreSQL (Neon) store behind both the storefront and the agent',
      'React + Tailwind chat interface alongside the normal browse-and-buy flow',
    ],
    tech: [
      'Python',
      'FastAPI',
      'LangGraph',
      'LangChain',
      'PostgreSQL (Neon)',
      'React',
      'Tailwind CSS',
    ],
    architecture: {
      summary:
        'The supervisor routes a decomposed request to specialised workers; every worker acts through the same REST surface the storefront uses.',
      lanes: [
        {
          caption: 'Entry',
          nodes: [
            { id: 'user', label: 'Shopper', kind: 'edge' },
            { id: 'chat', label: 'React chat UI' },
            { id: 'api', label: 'FastAPI' },
          ],
        },
        {
          caption: 'Orchestration',
          nodes: [
            { id: 'sup', label: 'Supervisor', kind: 'model', note: 'decompose · route' },
            { id: 'w1', label: 'Search worker' },
            { id: 'w2', label: 'Cart worker' },
            { id: 'w3', label: 'Checkout worker' },
            { id: 'w4', label: 'Order worker' },
          ],
        },
        {
          caption: 'Backing services',
          nodes: [
            { id: 'rest', label: 'REST endpoints', note: 'the storefront’s own surface' },
            { id: 'db', label: 'PostgreSQL · Neon', kind: 'store' },
            { id: 'out', label: 'Reply + completed action', kind: 'edge' },
          ],
        },
      ],
    },
    contribution:
      'Built the agent layer and its integration — the graph topology, the worker tool definitions, the API surface they act through, and the chat interface.',
    repo: 'https://github.com/chakravarthiperumalla/Multiagent',
  },
]
