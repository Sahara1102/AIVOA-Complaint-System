# AIVOA AI-Powered Customer Complaint Management System

## Overview
This project is an AI-powered Customer Complaint Management System for pharmaceutical manufacturing. It extracts complaint details from PDFs or complaint text using AI, auto-fills the complaint form, stores complaints in MySQL, and provides an AI Copilot for complaint analysis.

## Technology Stack
- Frontend: React + Redux
- Backend: FastAPI
- AI Framework: LangGraph
- LLM: Groq (Llama 3.3 70B Versatile)
- Database: MySQL

## Features
- Upload complaint PDF
- Paste complaint text/email
- AI extraction of complaint details
- Auto-fill complaint form
- AI Summary
- AI Risk Assessment
- Save complaint to MySQL
- AI Copilot Chat

## How to Run

### Backend
```bash
cd backend
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```