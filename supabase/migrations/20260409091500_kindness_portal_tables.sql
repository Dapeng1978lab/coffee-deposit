-- Reward redemption records
CREATE TABLE public.reward_redemptions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reward_code TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.reward_redemptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own reward redemptions"
ON public.reward_redemptions
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own reward redemptions"
ON public.reward_redemptions
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Kindness contribution records
CREATE TABLE public.kindness_contributions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reward_type TEXT NOT NULL,
  code TEXT NOT NULL,
  description TEXT NOT NULL,
  encouragement_note TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.kindness_contributions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own kindness contributions"
ON public.kindness_contributions
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own kindness contributions"
ON public.kindness_contributions
FOR INSERT
WITH CHECK (auth.uid() = user_id);
