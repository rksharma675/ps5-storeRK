import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Mail, LogIn, AlertTriangle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { toast } from 'sonner';
import { authAPI } from '../services/api';

export function Login() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const [signupData, setSignupData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [signupError, setSignupError] = useState('');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginError('');
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignupChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSignupError('');
    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!emailRegex.test(loginData.email)) {
      setLoginError('Please enter a valid email address before continuing.');
      return;
    }

    if (loginData.password.length < 6) {
      setLoginError('Password must be at least 6 characters long.');
      return;
    }

    setIsLoading(true);
    setLoginError('');

    try {
      const response = await authAPI.login({
        email: loginData.email,
        password: loginData.password,
      });

      if (response.success) {
        toast.success('Login successful!');
        navigate('/');
      }
    } catch (error: any) {
      const apiMessage =
        error?.response?.data?.message ||
        error?.message ||
        'Login failed. Please check your credentials.';
      setLoginError(apiMessage);
      toast.error(apiMessage);
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!emailRegex.test(signupData.email)) {
      setSignupError('Please enter a valid email address before continuing.');
      return;
    }

    if (signupData.password.length < 6) {
      setSignupError('Password must be at least 6 characters long.');
      return;
    }
    
    if (signupData.password !== signupData.confirmPassword) {
      const message = 'Passwords do not match.';
      setSignupError(message);
      toast.error(message);
      return;
    }

    setIsLoading(true);
    setSignupError('');

    try {
      const response = await authAPI.register({
        fullName: signupData.fullName,
        email: signupData.email,
        password: signupData.password,
      });

      if (response.success) {
        toast.success('Account created successfully!');
        navigate('/');
      }
    } catch (error: any) {
      const apiMessage =
        error?.response?.data?.message ||
        error?.message ||
        'Registration failed. Please try again.';
      setSignupError(apiMessage);
      toast.error(apiMessage);
      console.error('Signup error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto min-h-screen bg-[#10141D] px-4 py-20 text-white">
      <Card className="mx-auto max-w-md border-white/10 bg-[#191F2F] p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
            <User className="h-8 w-8 text-primary" />
          </div>
          <h1 className="mb-2">Welcome Back</h1>
          <p className="text-sm text-gray-300">
            Sign in to your account or create a new one
          </p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 border border-white/10 bg-[#191F2F]">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          {/* Login Tab */}
          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="login-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    className="pl-10"
                    value={loginData.email}
                    onChange={handleLoginChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="login-password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    className="pl-10"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <a href="#" className="text-primary hover:underline">
                  Forgot password?
                </a>
              </div>

              {loginError ? (
                <div className="flex items-start gap-2 rounded-lg border border-red-800 bg-red-950/40 p-3 text-sm text-red-300">
                  <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  <span>{loginError}</span>
                </div>
              ) : null}

              <Button type="submit" className="w-full gap-2" size="lg" disabled={isLoading}>
                <LogIn className="h-5 w-5" />
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>

            </form>
          </TabsContent>

          {/* Signup Tab */}
          <TabsContent value="signup">
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="signup-name"
                    name="fullName"
                    placeholder=""
                    className="pl-10"
                    value={signupData.fullName}
                    onChange={handleSignupChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="signup-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    className="pl-10"
                    value={signupData.email}
                    onChange={handleSignupChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="signup-password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    className="pl-10"
                    value={signupData.password}
                    onChange={handleSignupChange}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-confirm">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="signup-confirm"
                    name="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    className="pl-10"
                    value={signupData.confirmPassword}
                    onChange={handleSignupChange}
                    required
                  />
                </div>
              </div>

              {signupError ? (
                <div className="flex items-start gap-2 rounded-lg border border-red-800 bg-red-950/40 p-3 text-sm text-red-300">
                  <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  <span>{signupError}</span>
                </div>
              ) : null}

              <Button type="submit" className="w-full gap-2" size="lg" disabled={isLoading}>
                <User className="h-5 w-5" />
                {isLoading ? 'Creating account...' : 'Create Account'}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}