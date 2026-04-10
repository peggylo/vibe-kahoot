const QUESTIONS = [
  {
    id: 0,
    text: "Claude Opus 4.6 API 的輸出費用是多少（每百萬 tokens）？",
    options: ["$2", "$46", "$25", "$1,000"],
    correct: 2,
    timeLimit: 20,
    explain: "$25 per million output tokens，輸入是 $5。"
  },
  {
    id: 1,
    text: "「Vibe coding」這個詞是誰提出的？",
    options: [
      "Andrej Karparthy",
      "Andrej Karpahty",
      "Andrej Karpathy",
      "Andrej Kaprathy"
    ],
    correct: 2,
    timeLimit: 20,
    explain: "Andrej Karpathy，注意拼法！其他三個都是故意拼錯的陷阱。"
  },
  {
    id: 2,
    text: "這個 logo 局部是哪間 AI 公司的？（提示：就是你現在用的 AI）",
    options: ["OpenAI", "Mistral", "Anthropic", "Perplexity"],
    correct: 2,
    timeLimit: 20,
    image: "anthropic-logo-crop.png",
    explain: "Anthropic，Claude 的母公司，logo 是一個幾何「A」字型。"
  },
  {
    id: 3,
    text: "以下三間私人 AI 公司，估值由高到低的正確排序是？",
    options: [
      "Anthropic > OpenAI > Cursor",
      "Cursor > Anthropic > OpenAI",
      "OpenAI > Cursor > Anthropic",
      "OpenAI > Anthropic > Cursor"
    ],
    correct: 3,
    timeLimit: 25,
    explain: "OpenAI ~$840B > Anthropic ~$350B > Cursor ~$60B（2025–2026 年數據）"
  },
  {
    id: 4,
    text: "台灣 AI 圈最強 Podcast 的主持人是誰？",
    options: ["Vivi", "Fox 跟 Mia", "李慕約", "小海哥"],
    correct: 1,
    timeLimit: 20,
    explain: "Fox 跟 Mia！答錯的去補課。"
  }
];
