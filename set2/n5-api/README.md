# N5 - Student API

From this folder, run `node index.js`. The API starts on `http://127.0.0.1:8000`.

| Method | Endpoint | Result |
| --- | --- | --- |
| GET | /api/students | List all students (200). |
| GET | /api/students/1 | Find one student (200), or get an error if the ID does not exist (404). |
| POST | /api/students | Create a student (201). |
| PUT | /api/students/1 | Replace a student's name and course (200). |
| DELETE | /api/students/1 | Delete a student and return the deleted record (200). |

Replace `1` with the student ID. For POST and PUT, send a JSON body such as:

```json
{"name": "Maki Reyes", "course": "BSIT"}
```

The server stores the records in an array. Restarting the server restores the three sample students.
