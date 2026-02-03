import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";

type MentalHealthType = "autism" | "adhd" | "anxiety" | "depression" | "bipolar" | "ptsd" | "anorexia";

interface Question {
  id: number;
  text: string;
  type: MentalHealthType;
}

const mentalHealthTypes = [
  { id: "autism", label: "Autism", description: "Social communication and behavioral patterns" },
  { id: "adhd", label: "ADHD", description: "Attention and hyperactivity concerns" },
  { id: "anxiety", label: "Anxiety", description: "Worry, nervousness, and fear" },
  { id: "depression", label: "Depression", description: "Mood, energy, and interest levels" },
  { id: "bipolar", label: "Bipolar", description: "Mood swings and energy levels" },
  { id: "ptsd", label: "PTSD", description: "Trauma and stress-related symptoms" },
  { id: "anorexia", label: "Anorexia", description: "Eating patterns and body image" },
];

const questionsByType: Record<MentalHealthType, Question[]> = {
  autism: [
    { id: 1, text: "I find it difficult to understand social cues", type: "autism" },
    { id: 2, text: "I prefer routine and feel upset when it changes", type: "autism" },
    { id: 3, text: "I have intense interests in specific topics", type: "autism" },
    { id: 4, text: "I find eye contact uncomfortable", type: "autism" },
    { id: 5, text: "I struggle with sensory sensitivities (sounds, lights, textures)", type: "autism" },
  ],
  adhd: [
    { id: 1, text: "I have difficulty maintaining focus on tasks", type: "adhd" },
    { id: 2, text: "I feel restless or fidgety", type: "adhd" },
    { id: 3, text: "I interrupt others or act impulsively", type: "adhd" },
    { id: 4, text: "I struggle with organizing tasks and activities", type: "adhd" },
    { id: 5, text: "I have trouble completing projects I start", type: "adhd" },
  ],
  anxiety: [
    { id: 1, text: "I feel nervous or anxious", type: "anxiety" },
    { id: 2, text: "I worry about different things", type: "anxiety" },
    { id: 3, text: "I have trouble relaxing", type: "anxiety" },
    { id: 4, text: "I feel restless or on edge", type: "anxiety" },
    { id: 5, text: "I experience physical symptoms like rapid heartbeat", type: "anxiety" },
  ],
  depression: [
    { id: 1, text: "I feel down or hopeless", type: "depression" },
    { id: 2, text: "I have little interest in doing things", type: "depression" },
    { id: 3, text: "I feel tired or have low energy", type: "depression" },
    { id: 4, text: "I have trouble concentrating", type: "depression" },
    { id: 5, text: "I have changes in appetite or sleep patterns", type: "depression" },
  ],
  bipolar: [
    { id: 1, text: "I experience periods of extremely elevated mood", type: "bipolar" },
    { id: 2, text: "I have episodes of very low mood or depression", type: "bipolar" },
    { id: 3, text: "My energy levels fluctuate dramatically", type: "bipolar" },
    { id: 4, text: "I make impulsive decisions during high-energy periods", type: "bipolar" },
    { id: 5, text: "My sleep patterns vary greatly between periods", type: "bipolar" },
  ],
  ptsd: [
    { id: 1, text: "I have intrusive thoughts about traumatic events", type: "ptsd" },
    { id: 2, text: "I avoid situations that remind me of trauma", type: "ptsd" },
    { id: 3, text: "I feel constantly on guard or alert", type: "ptsd" },
    { id: 4, text: "I have nightmares or flashbacks", type: "ptsd" },
    { id: 5, text: "I feel emotionally numb or detached", type: "ptsd" },
  ],
  anorexia: [
    { id: 1, text: "I have an intense fear of gaining weight", type: "anorexia" },
    { id: 2, text: "I restrict my food intake significantly", type: "anorexia" },
    { id: 3, text: "I see myself as overweight despite others' concerns", type: "anorexia" },
    { id: 4, text: "I exercise excessively to control my weight", type: "anorexia" },
    { id: 5, text: "I constantly think about food, calories, and weight", type: "anorexia" },
  ],
};

const options = [
  { value: "0", label: "Never" },
  { value: "1", label: "Rarely" },
  { value: "2", label: "Often" },
  { value: "3", label: "Very Often" },
];

const MentalHealth = () => {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<MentalHealthType | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const questions = selectedType ? questionsByType[selectedType] : [];
  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScores = () => {
    let totalScore = 0;
    let maxScore = questions.length * 3;

    questions.forEach((q) => {
      const answer = parseInt(answers[q.id] || "0");
      totalScore += answer;
    });

    const overall = (totalScore / maxScore) * 100;

    return { overall };
  };

  const getRecommendation = (score: number) => {
    if (score < 33) return { level: "Low", color: "text-secondary", advice: "You're doing well!" };
    if (score < 66)
      return {
        level: "Moderate",
        color: "text-warning",
        advice: "Consider stress management techniques",
      };
    return {
      level: "High",
      color: "text-destructive",
      advice: "We recommend consulting a mental health professional",
    };
  };

  // Type selection screen
  if (!selectedType) {
    return (
      <div className="min-h-screen bg-gradient-hero py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <Button variant="ghost" onClick={() => navigate("/")} className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold mb-3">Mental Health Screening</h1>
            <p className="text-muted-foreground text-lg">
              Select the type of mental health assessment you'd like to take
            </p>
          </div>

          <div className="space-y-3">
            {mentalHealthTypes.map((type) => (
              <Card
                key={type.id}
                className="cursor-pointer hover:border-primary hover:shadow-md transition-all"
                onClick={() => setSelectedType(type.id as MentalHealthType)}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="text-xl text-primary">{type.label}</CardTitle>
                  <CardDescription>{type.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
            
            <Card
              className="cursor-pointer hover:border-primary hover:shadow-md transition-all bg-muted/50"
              onClick={() => navigate("/")}
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-xl text-primary">See all tests</CardTitle>
                <CardDescription>View comprehensive mental health screening options</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    const scores = calculateScores();
    const overall = getRecommendation(scores.overall);
    const selectedTypeLabel = mentalHealthTypes.find(t => t.id === selectedType)?.label || "";

    return (
      <div className="min-h-screen bg-gradient-hero py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <CheckCircle2 className="h-16 w-16 text-secondary" />
              </div>
              <CardTitle className="text-3xl">{selectedTypeLabel} Assessment</CardTitle>
              <CardDescription>Here are your results</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center p-6 bg-accent rounded-xl">
                <div className="text-5xl font-bold mb-2" style={{ color: overall.color }}>
                  {Math.round(scores.overall)}%
                </div>
                <div className="text-xl font-semibold mb-2">Overall Score</div>
                <div className={`text-lg ${overall.color}`}>{overall.level} Level</div>
                <p className="text-muted-foreground mt-2">{overall.advice}</p>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{selectedTypeLabel} Indicators</span>
                  <span className="text-muted-foreground">{Math.round(scores.overall)}%</span>
                </div>
                <Progress value={scores.overall} className="h-2" />
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Remember:</h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• This is a screening tool, not a diagnosis</li>
                  <li>• Results can help you understand your mental health</li>
                  <li>• Consider professional help if you're struggling</li>
                  <li>• Mental health is as important as physical health</li>
                </ul>
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={() => {
                    setSelectedType(null);
                    setCurrentQuestion(0);
                    setAnswers({});
                    setShowResults(false);
                  }} 
                  variant="outline"
                  className="flex-1"
                >
                  Take Another Test
                </Button>
                <Button onClick={() => navigate("/")} className="flex-1">
                  Back to Home
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const selectedTypeLabel = mentalHealthTypes.find(t => t.id === selectedType)?.label || "";

  return (
    <div className="min-h-screen bg-gradient-hero py-12">
      <Header />
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => {
              setSelectedType(null);
              setCurrentQuestion(0);
              setAnswers({});
            }} 
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold mb-2">{selectedTypeLabel} Screening</h1>
          <p className="text-muted-foreground">
            Question {currentQuestion + 1} of {questions.length}
          </p>
          <Progress value={progress} className="mt-3 h-2" />
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl">{questions[currentQuestion].text}</CardTitle>
            <CardDescription>How often do you experience this?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <RadioGroup
              value={answers[questions[currentQuestion].id]}
              onValueChange={handleAnswer}
              className="space-y-3"
            >
              {options.map((option) => (
                <div
                  key={option.value}
                  className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-primary transition-colors cursor-pointer"
                >
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className="flex-1 cursor-pointer text-base">
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="flex-1"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              <Button
                onClick={handleNext}
                disabled={!answers[questions[currentQuestion].id]}
                className="flex-1 bg-gradient-primary"
              >
                {currentQuestion === questions.length - 1 ? "See Results" : "Next"}
                {currentQuestion !== questions.length - 1 && (
                  <ArrowRight className="h-4 w-4 ml-2" />
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MentalHealth;
