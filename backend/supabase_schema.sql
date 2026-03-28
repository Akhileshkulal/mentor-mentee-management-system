-- Run this in your Supabase SQL Editor

-- Create Users Table (replaces Mongoose User model)
CREATE TABLE public.users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('Admin', 'Mentor', 'Student')),
    assigned_mentor_id UUID REFERENCES public.users(id),
    year TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS) but allow anon access for now
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all access" ON public.users FOR ALL USING (true);

-- Create Interaction Logs Table (replaces Mongoose InteractionLog model)
CREATE TABLE public.interaction_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    date TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    notes TEXT NOT NULL,
    remarks TEXT NOT NULL,
    mentor_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS but allow anon access for now
ALTER TABLE public.interaction_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all access" ON public.interaction_logs FOR ALL USING (true);
