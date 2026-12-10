import React, { useState } from 'react';
import { usePlacePath } from '../context/PlacePathContext';
import { 
  Sparkles, 
  Send, 
  BrainCircuit, 
  Bot
} from 'lucide-react';

interface ChatMessage {
  sender: 'ai' | 'user';
  text: string;
  roadmap?: { week: string; topic: string; details: string }[];
}

export const AIAssistant: React.FC = () => {
  const { profile } = usePlacePath();
  const { user } = profile;

  const [activeTab, setActiveTab] = useState<'chat' | 'simulator'>('chat');

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: `Hello ${user.name}! I am your PlacePath AI Career & Placement Assistant. Ask me anything about career roadmaps, skill gaps, target company interview patterns, or resume improvements!`
    }
  ]);
  const [inputMsg, setInputMsg] = useState('');

  const [simRound, setSimRound] = useState<'Technical' | 'HR' | 'Behavioral'>('Technical');
  const [simStarted, setSimStarted] = useState(false);
  const [simIndex, setSimIndex] = useState(0);
  const [studentAnswer, setStudentAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ score: number; strengths: string; improvements: string } | null>(null);

  const mockSimQuestions = {
    Technical: [
      'Explain the difference between primary key, candidate key, and unique key in DBMS.',
      'How would you detect a cycle in a Singly Linked List using Floyd Cycle Detection Algorithm?',
      'What is the difference between Process and Thread in Operating Systems?'
    ],
    HR: [
      'Tell me about yourself and why you are interested in campus placements at our company.',
      'Describe a situation where you faced a conflict in a team project and how you resolved it.',
      'Where do you see yourself 3 years from now in your career?'
    ],
    Behavioral: [
      'Give an example of a time when you had to adapt quickly to a major project change.',
      'How do you prioritize urgent tasks when managing multiple tight deadlines?'
    ]
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const userText = inputMsg;
    const updatedMsgs: ChatMessage[] = [...messages, { sender: 'user', text: userText }];
    setMessages(updatedMsgs);
    setInputMsg('');

    setTimeout(() => {
      let aiResponseText = `Here is my recommendation for "${userText}": Focus on building strong projects in SQL and Python while maintaining a 5-day daily quiz streak!`;
      let roadmapData = undefined;

      if (userText.toLowerCase().includes('data analyst')) {
        aiResponseText = `To become a Data Analyst, follow this 4-week structured preparation roadmap:`;
        roadmapData = [
          { week: 'Week 1', topic: 'Excel & Advanced SQL', details: 'Master VLOOKUP, Pivot tables, SQL GROUP BY, and Window Functions.' },
          { week: 'Week 2', topic: 'Python Data Libraries', details: 'Practice NumPy, Pandas data cleaning, and Matplotlib visualizations.' },
          { week: 'Week 3', topic: 'Power BI / Tableau', details: 'Build an interactive dashboard visualizing business performance metrics.' },
          { week: 'Week 4', topic: 'Case Studies & Mock Interviews', details: 'Solve 10 real analytical case studies and polish your ATS resume.' }
        ];
      } else if (userText.toLowerCase().includes('infosys') || userText.toLowerCase().includes('tcs')) {
        aiResponseText = `For Infosys and TCS campus drives, focus heavily on Quantitative Aptitude, Pseudocode debugging, and core SQL Joins. Take our Infosys Prep Mock Quiz!`;
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiResponseText, roadmap: roadmapData }]);
    }, 600);
  };

  const evaluateAnswer = () => {
    if (!studentAnswer.trim()) return;
    setFeedback({
      score: 85,
      strengths: 'Clear explanation of core concepts with proper terminology.',
      improvements: 'Add a specific real-world example or time complexity metric to make your response stand out.'
    });
  };

  const nextSimQuestion = () => {
    setStudentAnswer('');
    setFeedback(null);
    const questions = mockSimQuestions[simRound];
    if (simIndex < questions.length - 1) {
      setSimIndex(simIndex + 1);
    } else {
      setSimStarted(false);
      setSimIndex(0);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Placement Guidance & Interview Simulator</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-slate-100">
            PlacePath AI Career Assistant
          </h2>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'chat' ? 'bg-[#FF4F87] text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            AI Career Chat
          </button>
          <button
            onClick={() => setActiveTab('simulator')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'simulator' ? 'bg-[#FF4F87] text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Mock Interview Simulator
          </button>
        </div>
      </div>

      {activeTab === 'chat' && (
        <div className="glass-card rounded-3xl border border-pink-100 dark:border-slate-800 overflow-hidden flex flex-col h-[550px]">
          <div className="flex-grow p-6 overflow-y-auto space-y-4 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex space-x-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="w-8 h-8 rounded-full bg-placepath-gradient text-white flex items-center justify-center font-bold shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`p-4 rounded-2xl max-w-lg space-y-3 ${
                    m.sender === 'user'
                      ? 'bg-[#FF4F87] text-white rounded-br-none'
                      : 'bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700 rounded-bl-none'
                  }`}
                >
                  <p className="leading-relaxed font-medium">{m.text}</p>

                  {m.roadmap && (
                    <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                      {m.roadmap.map((step, sIdx) => (
                        <div key={sIdx} className="bg-white dark:bg-slate-900 p-2.5 rounded-xl text-[11px] text-slate-800 dark:text-slate-200">
                          <strong className="text-[#FF4F87] block">{step.week}: {step.topic}</strong>
                          <span className="text-slate-500">{step.details}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {m.sender === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold shrink-0">
                    {user.name.charAt(0)}
                  </div>
                )}
              </div>
            ))}
          </div>

          <form onSubmit={handleSendChat} className="p-4 border-t border-pink-100 dark:border-slate-800 flex gap-2">
            <input
              type="text"
              placeholder="Ask AI: 'How do I become a Data Analyst?' or 'Tips for Infosys interview'..."
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              className="flex-grow px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#FF4F87]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-placepath-gradient text-white rounded-xl font-bold text-xs shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {activeTab === 'simulator' && (
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-pink-100 dark:border-slate-800 space-y-6 text-xs">
          {!simStarted ? (
            <div className="text-center max-w-xl mx-auto space-y-6 py-6">
              <div className="w-16 h-16 rounded-full bg-pink-100 dark:bg-pink-950 text-[#FF4F87] flex items-center justify-center mx-auto shadow-lg shadow-pink-500/20">
                <BrainCircuit className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">AI Mock Interview Simulator</h3>
                <p className="text-slate-500">Practice realistic campus technical and HR interview rounds with instant feedback.</p>
              </div>

              <div className="space-y-3 text-left">
                <label className="block font-bold text-slate-700 dark:text-slate-300">Select Interview Round</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Technical', 'HR', 'Behavioral'] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => setSimRound(r)}
                      className={`py-2.5 rounded-xl font-bold border ${
                        simRound === r ? 'bg-[#FF4F87] text-white border-[#FF4F87]' : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {r} Round
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setSimStarted(true);
                  setSimIndex(0);
                  setFeedback(null);
                }}
                className="w-full py-3.5 rounded-2xl bg-placepath-gradient text-white font-extrabold text-sm shadow-xl shadow-pink-500/30"
              >
                Start {simRound} Mock Interview
              </button>
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
                <span className="font-bold text-[#FF4F87] uppercase tracking-wider">{simRound} Round Question {simIndex + 1}</span>
                <button onClick={() => setSimStarted(false)} className="text-slate-400 hover:text-slate-600">End Interview</button>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {mockSimQuestions[simRound][simIndex]}
              </h3>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Your Answer</label>
                <textarea
                  rows={4}
                  placeholder="Type your response here as if speaking to the interviewer..."
                  value={studentAnswer}
                  onChange={(e) => setStudentAnswer(e.target.value)}
                  className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-[#FF4F87]"
                />
              </div>

              {!feedback ? (
                <button
                  onClick={evaluateAnswer}
                  className="px-6 py-2.5 rounded-xl bg-placepath-gradient text-white font-bold text-xs shadow-md"
                >
                  Submit & Evaluate Response
                </button>
              ) : (
                <div className="bg-pink-50/60 dark:bg-pink-950/30 p-5 rounded-2xl border border-pink-100 dark:border-pink-900/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#FF4F87]">AI Evaluation Score</span>
                    <span className="text-lg font-black text-emerald-600">{feedback.score} / 100</span>
                  </div>
                  <div><strong className="text-slate-800 dark:text-slate-200">Strengths:</strong> {feedback.strengths}</div>
                  <div><strong className="text-slate-800 dark:text-slate-200">Suggested Improvement:</strong> {feedback.improvements}</div>
                  
                  <button
                    onClick={nextSimQuestion}
                    className="mt-2 px-5 py-2 rounded-xl bg-[#FF4F87] text-white font-bold text-xs"
                  >
                    Next Interview Question →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
