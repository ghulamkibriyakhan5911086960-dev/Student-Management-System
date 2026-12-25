
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd

# FastAPI application
app = FastAPI()

# React connection

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Reading dataset

df = pd.read_csv("StudentsPerformance.csv")

df = df[["gender", "math score", "reading score", "writing score"]]

# converting dataset into dictionaries 

students = []

for index, row in df.iterrows():
    students.append({
        "id": index + 1,
        "gender": row["gender"],
        "math_score": int(row["math score"]),
        "reading_score": int(row["reading score"]),
        "writing_score": int(row["writing score"])
    })


# creating basemodel for students

class Student(BaseModel):
    gender: str
    math_score: int
    reading_score: int
    writing_score: int


# Home endpoint

@app.get("/home")

def home():

    return {"Message" : "Welcome to student management system" }

# Get API

@app.get("/get_all_students")
def get_students():
    return students


#Post api

@app.post("/add_new_student")
def add_student(student: Student):

    new_student = student.model_dump()

    new_student["id"] = max(
        [s["id"] for s in students],
        default=0
    ) + 1

    students.append(new_student)

    return {
        "message": "Student added successfully",
        "student": new_student
    }


# update api
@app.put("/update_students/{student_id}")
def update_student(student_id: int, student: Student):

    for existing_student in students:

        if existing_student["id"] == student_id:

            existing_student.update(student.model_dump())

            return {
                "message": "Student updated successfully",
                "student": existing_student
            }

    raise HTTPException(
        status_code=404,
        detail="Student not found"
    )


# delete api

@app.delete("/delete_students/{student_id}")
def delete_student(student_id: int):

    for student in students:

        if student["id"] == student_id:

            students.remove(student)

            return {
                "message": "Student deleted successfully"
            }

    raise HTTPException(
        status_code=404,
        detail="Student not found"
    )
