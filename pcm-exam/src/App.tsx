import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Clock, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import './App.css'

interface Question {
  id: number;
  subject: 'Physics' | 'Chemistry' | 'Mathematics';
  question: string;
  options: string[];
  correctAnswer: number;
}

const questions: Question[] = [
  {
    id: 1,
    subject: 'Physics',
    question: 'What is the SI unit of force?',
    options: ['Joule', 'Newton', 'Watt', 'Pascal'],
    correctAnswer: 1
  },
  {
    id: 2,
    subject: 'Physics',
    question: 'The acceleration due to gravity on Earth is approximately:',
    options: ['9.8 m/s²', '10.8 m/s²', '8.8 m/s²', '11.8 m/s²'],
    correctAnswer: 0
  },
  {
    id: 3,
    subject: 'Physics',
    question: 'Which of the following is a vector quantity?',
    options: ['Speed', 'Mass', 'Velocity', 'Temperature'],
    correctAnswer: 2
  },
  {
    id: 4,
    subject: 'Physics',
    question: 'The formula for kinetic energy is:',
    options: ['mgh', '1/2 mv²', 'mv', 'F × d'],
    correctAnswer: 1
  },
  {
    id: 5,
    subject: 'Physics',
    question: 'What is the speed of light in vacuum?',
    options: ['3 × 10⁸ m/s', '3 × 10⁶ m/s', '3 × 10⁷ m/s', '3 × 10⁹ m/s'],
    correctAnswer: 0
  },
  {
    id: 6,
    subject: 'Physics',
    question: 'Ohm\'s law states that V = IR, where V is:',
    options: ['Current', 'Resistance', 'Voltage', 'Power'],
    correctAnswer: 2
  },
  {
    id: 7,
    subject: 'Physics',
    question: 'The unit of electric charge is:',
    options: ['Ampere', 'Coulomb', 'Volt', 'Ohm'],
    correctAnswer: 1
  },
  {
    id: 8,
    subject: 'Physics',
    question: 'Which law states that for every action there is an equal and opposite reaction?',
    options: ['Newton\'s First Law', 'Newton\'s Second Law', 'Newton\'s Third Law', 'Law of Gravitation'],
    correctAnswer: 2
  },
  {
    id: 9,
    subject: 'Physics',
    question: 'The phenomenon of bending of light around corners is called:',
    options: ['Reflection', 'Refraction', 'Diffraction', 'Dispersion'],
    correctAnswer: 2
  },
  {
    id: 10,
    subject: 'Physics',
    question: 'The SI unit of pressure is:',
    options: ['Newton', 'Pascal', 'Joule', 'Watt'],
    correctAnswer: 1
  },
  {
    id: 11,
    subject: 'Chemistry',
    question: 'What is the atomic number of Carbon?',
    options: ['4', '6', '8', '12'],
    correctAnswer: 1
  },
  {
    id: 12,
    subject: 'Chemistry',
    question: 'The chemical formula for water is:',
    options: ['H₂O', 'CO₂', 'O₂', 'H₂O₂'],
    correctAnswer: 0
  },
  {
    id: 13,
    subject: 'Chemistry',
    question: 'Which of the following is a noble gas?',
    options: ['Oxygen', 'Nitrogen', 'Helium', 'Hydrogen'],
    correctAnswer: 2
  },
  {
    id: 14,
    subject: 'Chemistry',
    question: 'The pH value of a neutral solution is:',
    options: ['0', '7', '14', '1'],
    correctAnswer: 1
  },
  {
    id: 15,
    subject: 'Chemistry',
    question: 'What is the molecular formula of glucose?',
    options: ['C₆H₁₂O₆', 'C₁₂H₂₂O₁₁', 'CH₄', 'C₂H₅OH'],
    correctAnswer: 0
  },
  {
    id: 16,
    subject: 'Chemistry',
    question: 'The process of converting a solid directly to gas is called:',
    options: ['Evaporation', 'Condensation', 'Sublimation', 'Melting'],
    correctAnswer: 2
  },
  {
    id: 17,
    subject: 'Chemistry',
    question: 'Which element has the chemical symbol Fe?',
    options: ['Fluorine', 'Iron', 'Francium', 'Fermium'],
    correctAnswer: 1
  },
  {
    id: 18,
    subject: 'Chemistry',
    question: 'The number of electrons in a neutral atom is equal to its:',
    options: ['Mass number', 'Atomic number', 'Neutron number', 'Valency'],
    correctAnswer: 1
  },
  {
    id: 19,
    subject: 'Chemistry',
    question: 'Which of the following is an acid?',
    options: ['NaOH', 'KOH', 'HCl', 'NH₃'],
    correctAnswer: 2
  },
  {
    id: 20,
    subject: 'Chemistry',
    question: 'The most abundant element in Earth\'s atmosphere is:',
    options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Argon'],
    correctAnswer: 1
  },
  {
    id: 21,
    subject: 'Mathematics',
    question: 'What is the value of π (pi) approximately?',
    options: ['3.14', '2.71', '1.41', '1.73'],
    correctAnswer: 0
  },
  {
    id: 22,
    subject: 'Mathematics',
    question: 'The square root of 144 is:',
    options: ['10', '11', '12', '13'],
    correctAnswer: 2
  },
  {
    id: 23,
    subject: 'Mathematics',
    question: 'If a² + b² = c², this represents:',
    options: ['Algebraic identity', 'Pythagorean theorem', 'Quadratic equation', 'Linear equation'],
    correctAnswer: 1
  },
  {
    id: 24,
    subject: 'Mathematics',
    question: 'The derivative of x² is:',
    options: ['x', '2x', 'x²', '2x²'],
    correctAnswer: 1
  },
  {
    id: 25,
    subject: 'Mathematics',
    question: 'What is the value of sin(90°)?',
    options: ['0', '1', '-1', '0.5'],
    correctAnswer: 1
  },
  {
    id: 26,
    subject: 'Mathematics',
    question: 'The integral of 1/x dx is:',
    options: ['x²', 'ln|x|', '1/x²', 'e^x'],
    correctAnswer: 1
  },
  {
    id: 27,
    subject: 'Mathematics',
    question: 'In a right triangle, cos(θ) equals:',
    options: ['opposite/hypotenuse', 'adjacent/hypotenuse', 'opposite/adjacent', 'hypotenuse/adjacent'],
    correctAnswer: 1
  },
  {
    id: 28,
    subject: 'Mathematics',
    question: 'The sum of angles in a triangle is:',
    options: ['90°', '180°', '270°', '360°'],
    correctAnswer: 1
  },
  {
    id: 29,
    subject: 'Mathematics',
    question: 'What is the value of log₁₀(100)?',
    options: ['1', '2', '10', '100'],
    correctAnswer: 1
  },
  {
    id: 30,
    subject: 'Mathematics',
    question: 'The formula for the area of a circle is:',
    options: ['2πr', 'πr²', 'πd', '4πr²'],
    correctAnswer: 1
  }
];

function App() {
  const [examStarted, setExamStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [timeLeft, setTimeLeft] = useState(1800);
  const [examFinished, setExamFinished] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<'All' | 'Physics' | 'Chemistry' | 'Mathematics'>('All');

  const filteredQuestions = selectedSubject === 'All' 
    ? questions 
    : questions.filter(q => q.subject === selectedSubject);

  useEffect(() => {
    if (examStarted && !examFinished && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setExamFinished(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [examStarted, examFinished, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (questionId: number, answerIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
  };

  const handleNext = () => {
    if (currentQuestion < filteredQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    setExamFinished(true);
  };

  const calculateScore = () => {
    let correct = 0;
    filteredQuestions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  const getSubjectScore = (subject: 'Physics' | 'Chemistry' | 'Mathematics') => {
    const subjectQuestions = questions.filter(q => q.subject === subject);
    let correct = 0;
    subjectQuestions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return { correct, total: subjectQuestions.length };
  };

  if (!examStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <BookOpen className="w-16 h-16 text-indigo-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-800">PCM Examination Portal</CardTitle>
            <CardDescription className="text-lg mt-2">
              Physics, Chemistry & Mathematics Assessment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-lg mb-3 text-gray-800">Exam Instructions:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Total Questions: 30 (10 Physics + 10 Chemistry + 10 Mathematics)</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Duration: 30 minutes</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Each question carries equal marks</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>You can navigate between questions using Next/Previous buttons</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Submit your exam before time runs out</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <Label className="text-base font-semibold">Select Subject Filter:</Label>
              <RadioGroup value={selectedSubject} onValueChange={(value) => setSelectedSubject(value as any)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="All" id="all" />
                  <Label htmlFor="all" className="cursor-pointer">All Subjects (30 questions)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Physics" id="physics" />
                  <Label htmlFor="physics" className="cursor-pointer">Physics Only (10 questions)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Chemistry" id="chemistry" />
                  <Label htmlFor="chemistry" className="cursor-pointer">Chemistry Only (10 questions)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Mathematics" id="mathematics" />
                  <Label htmlFor="mathematics" className="cursor-pointer">Mathematics Only (10 questions)</Label>
                </div>
              </RadioGroup>
            </div>

            <Button 
              onClick={() => setExamStarted(true)} 
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-6 text-lg"
            >
              Start Exam
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (examFinished) {
    const score = calculateScore();
    const percentage = (score / filteredQuestions.length) * 100;
    const physicsScore = getSubjectScore('Physics');
    const chemistryScore = getSubjectScore('Chemistry');
    const mathScore = getSubjectScore('Mathematics');

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-3xl">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Award className="w-20 h-20 text-yellow-500" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-800">Exam Completed!</CardTitle>
            <CardDescription className="text-lg mt-2">
              Here are your results
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg p-6 text-center">
              <div className="text-5xl font-bold mb-2">{score}/{filteredQuestions.length}</div>
              <div className="text-xl">Score: {percentage.toFixed(1)}%</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-red-50 border-red-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-red-700">Physics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-800">
                    {physicsScore.correct}/{physicsScore.total}
                  </div>
                  <div className="text-sm text-red-600">
                    {((physicsScore.correct / physicsScore.total) * 100).toFixed(1)}%
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-green-700">Chemistry</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-800">
                    {chemistryScore.correct}/{chemistryScore.total}
                  </div>
                  <div className="text-sm text-green-600">
                    {((chemistryScore.correct / chemistryScore.total) * 100).toFixed(1)}%
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-blue-700">Mathematics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-800">
                    {mathScore.correct}/{mathScore.total}
                  </div>
                  <div className="text-sm text-blue-600">
                    {((mathScore.correct / mathScore.total) * 100).toFixed(1)}%
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-gray-800">Answer Review:</h3>
              <div className="max-h-96 overflow-y-auto space-y-3">
                {filteredQuestions.map((q) => {
                  const isCorrect = answers[q.id] === q.correctAnswer;
                  const wasAnswered = answers[q.id] !== undefined;
                  
                  return (
                    <div 
                      key={q.id} 
                      className={`p-4 rounded-lg border-2 ${
                        isCorrect 
                          ? 'bg-green-50 border-green-300' 
                          : wasAnswered 
                          ? 'bg-red-50 border-red-300' 
                          : 'bg-gray-50 border-gray-300'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-sm text-gray-600">{q.subject}</span>
                            {isCorrect && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                          </div>
                          <p className="font-medium text-gray-800 mb-2">Q{q.id}. {q.question}</p>
                          <div className="text-sm">
                            <span className="text-gray-600">Correct Answer: </span>
                            <span className="font-semibold text-green-700">{q.options[q.correctAnswer]}</span>
                          </div>
                          {wasAnswered && !isCorrect && (
                            <div className="text-sm mt-1">
                              <span className="text-gray-600">Your Answer: </span>
                              <span className="font-semibold text-red-700">{q.options[answers[q.id]]}</span>
                            </div>
                          )}
                          {!wasAnswered && (
                            <div className="text-sm mt-1 text-gray-500 italic">Not answered</div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <Button 
              onClick={() => window.location.reload()} 
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-6 text-lg"
            >
              Take Another Exam
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQ = filteredQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / filteredQuestions.length) * 100;
  const answeredCount = Object.keys(answers).filter(key => 
    filteredQuestions.some(q => q.id === parseInt(key))
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-4 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-6 h-6 text-indigo-600" />
            <span className="text-xl font-bold text-gray-800">{formatTime(timeLeft)}</span>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-600">Question {currentQuestion + 1} of {filteredQuestions.length}</div>
            <div className="text-sm text-gray-600">Answered: {answeredCount}/{filteredQuestions.length}</div>
          </div>
          <Button 
            onClick={handleSubmit}
            variant="destructive"
            className="bg-green-600 hover:bg-green-700"
          >
            Submit Exam
          </Button>
        </div>

        <Progress value={progress} className="mb-4 h-2" />

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl">
                <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mr-3">
                  {currentQ.subject}
                </span>
                Question {currentQuestion + 1}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-lg font-medium text-gray-800">{currentQ.question}</p>

            <RadioGroup 
              value={answers[currentQ.id]?.toString()} 
              onValueChange={(value) => handleAnswer(currentQ.id, parseInt(value))}
            >
              {currentQ.options.map((option, index) => (
                <div 
                  key={index} 
                  className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:bg-gray-50 ${
                    answers[currentQ.id] === index 
                      ? 'border-indigo-500 bg-indigo-50' 
                      : 'border-gray-200'
                  }`}
                  onClick={() => handleAnswer(currentQ.id, index)}
                >
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="flex-1 cursor-pointer text-base"
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <div className="flex justify-between pt-4">
              <Button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                variant="outline"
                className="px-8"
              >
                Previous
              </Button>
              <Button
                onClick={handleNext}
                disabled={currentQuestion === filteredQuestions.length - 1}
                className="px-8 bg-indigo-600 hover:bg-indigo-700"
              >
                Next
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="text-lg">Question Navigator</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-10 gap-2">
              {filteredQuestions.map((q, index) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestion(index)}
                  className={`w-10 h-10 rounded-lg font-semibold text-sm transition-all ${
                    currentQuestion === index
                      ? 'bg-indigo-600 text-white'
                      : answers[q.id] !== undefined
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
            <div className="flex gap-4 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-indigo-600 rounded"></div>
                <span>Current</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-200 rounded"></div>
                <span>Not Answered</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default App
