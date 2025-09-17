import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  TrendingUp,
  Target,
  Briefcase,
  Award,
  ArrowRight,
  Loader2,
  Lightbulb,
  CheckCircle
} from "lucide-react";
import { toast } from "sonner";

interface CareerPath {
  title: string;
  description: string;
  matchScore: number;
  skillsNeeded: string[];
  salaryRange: string;
  growthPotential: string;
}

export default function CareerPathPrediction() {
  const [isLoading, setIsLoading] = useState(false);
  const [currentRole, setCurrentRole] = useState("");
  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");
  const [experience, setExperience] = useState("");
  const [predictedPaths, setPredictedPaths] = useState<CareerPath[]>([]);

  const handlePredict = async () => {
    if (!currentRole || !skills || !interests) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      // Mock prediction logic based on inputs
      const mockPaths: CareerPath[] = [
        {
          title: "Senior Software Engineer",
          description: "Lead development teams and architect complex systems",
          matchScore: 85,
          skillsNeeded: ["Leadership", "System Design", "Advanced Programming"],
          salaryRange: "$120k - $180k",
          growthPotential: "High"
        },
        {
          title: "Product Manager",
          description: "Drive product strategy and manage cross-functional teams",
          matchScore: 78,
          skillsNeeded: ["Product Strategy", "Data Analysis", "Team Management"],
          salaryRange: "$110k - $160k",
          growthPotential: "High"
        },
        {
          title: "Technical Architect",
          description: "Design and oversee technical infrastructure",
          matchScore: 82,
          skillsNeeded: ["Architecture Design", "Cloud Computing", "Security"],
          salaryRange: "$130k - $190k",
          growthPotential: "Medium"
        }
      ];

      setPredictedPaths(mockPaths);
      setIsLoading(false);
      toast.success("Career paths predicted successfully!");
    }, 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 70) return "text-blue-600";
    return "text-amber-600";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-green-100";
    if (score >= 70) return "bg-blue-100";
    return "bg-amber-100";
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Path Prediction</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover potential career paths based on your current skills, experience, and interests.
          Get personalized recommendations to guide your professional growth.
        </p>
      </div>

      {/* Input Form */}
      <Card className="border border-gray-100 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-500" />
            Tell Us About Yourself
          </CardTitle>
          <CardDescription>
            Provide your current information to get accurate career predictions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="current-role">Current Role/Position *</Label>
              <Input
                id="current-role"
                placeholder="e.g., Software Engineer, Marketing Manager"
                value={currentRole}
                onChange={(e) => setCurrentRole(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="experience">Years of Experience</Label>
              <Select value={experience} onValueChange={setExperience}>
                <SelectTrigger>
                  <SelectValue placeholder="Select experience level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-2">0-2 years</SelectItem>
                  <SelectItem value="3-5">3-5 years</SelectItem>
                  <SelectItem value="6-10">6-10 years</SelectItem>
                  <SelectItem value="10+">10+ years</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="skills">Key Skills *</Label>
            <Textarea
              id="skills"
              placeholder="List your technical and soft skills (e.g., JavaScript, Python, Communication, Leadership)"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="interests">Career Interests *</Label>
            <Textarea
              id="interests"
              placeholder="What areas interest you? (e.g., Technology, Management, Design, Analytics)"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              rows={3}
            />
          </div>

          <Button
            onClick={handlePredict}
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing Your Profile...
              </>
            ) : (
              <>
                Predict Career Paths
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Results */}
      {predictedPaths.length > 0 && (
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Predicted Career Paths</h2>
            <p className="text-gray-600">
              Based on your profile, here are the most suitable career paths for you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {predictedPaths.map((path, index) => (
              <Card key={index} className="border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{path.title}</CardTitle>
                      <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mt-2 ${getScoreBg(path.matchScore)} ${getScoreColor(path.matchScore)}`}>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {path.matchScore}% Match
                      </div>
                    </div>
                    <Briefcase className="h-5 w-5 text-blue-500" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">{path.description}</p>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center">
                      <Award className="h-4 w-4 mr-1 text-green-500" />
                      Key Skills Needed
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {path.skillsNeeded.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-500">Salary Range:</span>
                      <p className="text-gray-900">{path.salaryRange}</p>
                    </div>
                    <div>
                      <span className="font-medium text-gray-500">Growth:</span>
                      <p className="text-gray-900">{path.growthPotential}</p>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tips Section */}
          <Card className="border border-blue-100 shadow-sm bg-blue-50">
            <CardContent className="p-6">
              <div className="flex">
                <div className="p-2 rounded-full bg-blue-100 text-blue-700 mr-3 flex-shrink-0">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium text-blue-900">Career Development Tips</h4>
                  <ul className="text-sm text-blue-700 mt-2 space-y-1">
                    <li>• Focus on developing skills that align with your top predicted paths</li>
                    <li>• Network with professionals in your target roles</li>
                    <li>• Consider additional certifications or courses to bridge skill gaps</li>
                    <li>• Update your resume to highlight relevant experience</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
