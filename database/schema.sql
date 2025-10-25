-- Create users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  clerk_id TEXT UNIQUE NOT NULL,
  is_subscribed BOOLEAN DEFAULT FALSE,
  free_trial_used BOOLEAN DEFAULT FALSE,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create submissions table
CREATE TABLE submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  essay_text TEXT NOT NULL,
  essay_type TEXT NOT NULL,
  overall_band DECIMAL(2,1) NOT NULL,
  task_achievement DECIMAL(2,1) NOT NULL,
  coherence_cohesion DECIMAL(2,1) NOT NULL,
  lexical_resource DECIMAL(2,1) NOT NULL,
  grammatical_accuracy DECIMAL(2,1) NOT NULL,
  feedback JSONB,
  strengths JSONB,
  weaknesses JSONB,
  suggestions JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create indexes
CREATE INDEX idx_users_clerk_id ON users(clerk_id);
CREATE INDEX idx_submissions_user_id ON submissions(user_id);
CREATE INDEX idx_submissions_created_at ON submissions(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;

-- Create policies for users table
CREATE POLICY "Users can view their own data"
  ON users FOR SELECT
  USING (clerk_id = auth.jwt() ->> 'sub');

-- Create policies for submissions table
CREATE POLICY "Users can view their own submissions"
  ON submissions FOR SELECT
  USING (user_id = auth.jwt() ->> 'sub');

CREATE POLICY "Users can insert their own submissions"
  ON submissions FOR INSERT
  WITH CHECK (user_id = auth.jwt() ->> 'sub');
