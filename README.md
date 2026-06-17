# Ayursutra : An Ayurveda Scheduling Application.

Ayursutra is a Patient Scheduling Application to allot patients the optimal AYUSH centres to recieve their ayurveda treatment.
This project was developed under my team of 5 during SIH'25 where we cleared the Internal College Presentation rounds.

The application factors in key parameters and constraints like distance, overall centre rating, user preference scores and 
centre-wise procedure ratings to allot suitable AYUSH centres to patients.

The scheduling system called AyurAI is responsible for running the Scheduling engine responsible for alloting AYUSH centres.
Backing this we have developed an NLP powered Chatbot to answer FAQs by patients and handle questions based on individual  treatment plans and patient specific queries to optimize the overall Ayurveda experience.

The NLP based chatbot utilizes Groq's API ,genkit ai from google utilizing gemini 2.5 flash 
to follow up and provide information on treatment plans,
allowing consultation as well as symptom tracking and side effect 
resolutions for patients.

Ayursutra Utilizes Reinforcement learning and NLP to schedule appoinments.
