from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import get_connection

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Home
@app.get("/")
def home():
    return {"message": "Employee Management Backend is Running"}


# Test Database
@app.get("/test-db")
def test_db():
    try:
        connection = get_connection()
        connection.close()
        return {"message": "Supabase Database Connected Successfully!"}
    except Exception as e:
        return {"error": str(e)}


# ---------------- DEPARTMENTS ----------------

@app.post("/departments")
def add_department(department: dict):
    try:
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute(
            """
            INSERT INTO departments (name, company_type, description)
            VALUES (%s, %s, %s)
            RETURNING id;
            """,
            (
                department["name"],
                department["companyType"],
                department["description"]
            )
        )

        department_id = cursor.fetchone()[0]

        connection.commit()
        cursor.close()
        connection.close()

        return {
            "message": "Department Added Successfully!",
            "id": department_id
        }

    except Exception as e:
        return {"error": str(e)}


@app.get("/departments")
def get_departments():
    try:
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute("SELECT * FROM departments ORDER BY id")

        rows = cursor.fetchall()

        departments = []

        for row in rows:
            departments.append({
                "id": row[0],
                "name": row[1],
                "company_type": row[2],
                "description": row[3]
            })

        cursor.close()
        connection.close()

        return departments

    except Exception as e:
        return {"error": str(e)}


# ---------------- LEAVE MANAGEMENT ----------------

@app.post("/leaves")
def apply_leave(leave: dict):
    try:
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute(
            """
            INSERT INTO leave_requests
            (employee_name, leave_type, from_date, to_date, reason, status)
            VALUES (%s, %s, %s, %s, %s, %s)
            RETURNING id;
            """,
            (
                leave["name"],
                leave["type"],
                leave["fromDate"],
                leave["toDate"],
                leave["reason"],
                "Pending"
            )
        )

        leave_id = cursor.fetchone()[0]

        connection.commit()
        cursor.close()
        connection.close()

        return {
            "message": "Leave Applied Successfully!",
            "id": leave_id
        }

    except Exception as e:
        return {"error": str(e)}


@app.get("/leaves")
def get_leaves():
    try:
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute(
            "SELECT * FROM leave_requests ORDER BY id DESC"
        )

        rows = cursor.fetchall()

        leaves = []

        for row in rows:
            leaves.append({
                "id": row[0],
                "name": row[1],
                "type": row[2],
                "fromDate": str(row[3]) if row[3] else "",
                "toDate": str(row[4]) if row[4] else "",
                "reason": row[5],
                "status": row[6]
            })

        cursor.close()
        connection.close()

        return leaves

    except Exception as e:
        return {"error": str(e)}


# ---------------- TASK MANAGEMENT ----------------

@app.post("/tasks")
def add_task(task: dict):
    try:
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute(
            """
            INSERT INTO tasks
            (title, employee, due_date, priority, status)
            VALUES (%s, %s, %s, %s, %s)
            RETURNING id;
            """,
            (
                task["title"],
                task["employee"],
                task["dueDate"],
                task["priority"],
                task["status"]
            )
        )

        task_id = cursor.fetchone()[0]

        connection.commit()
        cursor.close()
        connection.close()

        return {
            "message": "Task Added Successfully!",
            "id": task_id
        }

    except Exception as e:
        return {"error": str(e)}


@app.get("/tasks")
def get_tasks():
    try:
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute("SELECT * FROM tasks ORDER BY id DESC")

        rows = cursor.fetchall()

        tasks = []

        for row in rows:
            tasks.append({
                "id": row[0],
                "title": row[1],
                "employee": row[2],
                "dueDate": str(row[3]) if row[3] else "",
                "priority": row[4],
                "status": row[5]
            })

        cursor.close()
        connection.close()

        return tasks

    except Exception as e:
        return {"error": str(e)}


# ---------------- EMPLOYEES ----------------

@app.post("/employees")
def add_employee(employee: dict):
    try:
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute(
            """
            INSERT INTO employees
            (name, department, email, status)
            VALUES (%s, %s, %s, %s)
            RETURNING id;
            """,
            (
                employee["name"],
                employee["department"],
                employee["email"],
                employee["status"]
            )
        )

        employee_id = cursor.fetchone()[0]

        cursor.execute(
            """
            UPDATE employees
            SET employee_code = %s
            WHERE id = %s
            """,
            (str(employee_id), employee_id)
        )

        connection.commit()
        cursor.close()
        connection.close()

        return {
            "message": "Employee Added Successfully!",
            "id": employee_id
        }

    except Exception as e:
        return {"error": str(e)}


@app.get("/employees")
def get_employees():
    try:
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute(
            "SELECT * FROM employees ORDER BY id DESC"
        )

        rows = cursor.fetchall()

        employees = []

        for row in rows:
            employees.append({
                "id": row[0],
                "employeeCode": str(row[0]),
                "name": row[2],
                "department": row[3],
                "email": row[4],
                "status": row[5]
            })

        cursor.close()
        connection.close()

        return employees

    except Exception as e:
        return {"error": str(e)}


# ---------------- ATTENDANCE ----------------

@app.post("/attendance")
def add_attendance(data: dict):
    try:
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute(
            """
            INSERT INTO attendance
            (employee_name, attendance_date, status)
            VALUES (%s, %s, %s)
            """,
            (
                data["employeeName"],
                data["attendanceDate"],
                data["status"]
            )
        )

        connection.commit()
        cursor.close()
        connection.close()

        return {"message": "Attendance Added Successfully!"}

    except Exception as e:
        return {"error": str(e)}


@app.get("/attendance")
def get_attendance():
    try:
        connection = get_connection()
        cursor = connection.cursor()

        cursor.execute(
            """
            SELECT id, employee_name, attendance_date, status
            FROM attendance
            ORDER BY id DESC
            """
        )

        rows = cursor.fetchall()

        attendance = []

        for row in rows:
            attendance.append({
                "id": row[0],
                "employeeName": row[1],
                "attendanceDate": str(row[2]),
                "status": row[3]
            })

        cursor.close()
        connection.close()

        return attendance

    except Exception as e:
        return {"error": str(e)}